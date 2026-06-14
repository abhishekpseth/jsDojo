import { useState, useRef, useEffect } from "react";
import { useDojo } from "../state/DojoContext.jsx";
import { QS, TOPIC_BY_ID } from "../lib/questions.js";
import { DB, card, saveDB } from "../lib/db.js";
import { DIFF_MULT, shuffle } from "../lib/util.js";
import { matchAnswer, normalize, errorOf } from "../lib/match.js";
import { grade, nextReviewLabel, beltFor, idxAll } from "../lib/srs.js";
import { SFX } from "../lib/sounds.js";
import { CodeBlock } from "../components/common.jsx";

const FMT_LABEL = { type: "⌨️ Type", mcq: "🔤 Choice", error: "💥 Error", order: "🔢 Order", flash: "🃏 Flash" };

/* ---- MCQ option builders (ported) ---- */
function buildOutputOptions(q) {
  const seen = new Set([normalize(q.ans)]);
  const distract = [];
  const same = shuffle(QS.filter((x) => x.topic === q.topic && normalize(x.ans) !== normalize(q.ans)));
  const other = shuffle(QS.filter((x) => x.topic !== q.topic));
  for (const x of same.concat(other)) {
    const n = normalize(x.ans);
    if (seen.has(n)) continue;
    seen.add(n);
    distract.push(x.ans);
    if (distract.length >= 3) break;
  }
  const opts = distract.map((t) => ({ text: t, correct: false }));
  opts.push({ text: q.ans, correct: true });
  return shuffle(opts);
}
function buildErrorOptions(q) {
  const correct = errorOf(q);
  const all = ["No error / runs fine", "ReferenceError", "TypeError", "SyntaxError", "RangeError"];
  const opts = [{ text: correct, correct: true }];
  shuffle(all.filter((a) => a !== correct)).slice(0, 3).forEach((a) => opts.push({ text: a, correct: false }));
  return shuffle(opts);
}

export default function Quiz() {
  const { session: cfg, navigate, toast, setEndReport } = useDojo();

  /* mutable session aggregates + working queue */
  const queueRef = useRef(cfg.queue.slice());
  const sessRef = useRef({
    correct: 0, partial: 0, wrong: 0, score: 0, streak: 0, maxStreak: 0,
    total: cfg.queue.length, xpStart: DB.xp, results: [],
  });
  const perTimerRef = useRef(null);
  const blitzTimerRef = useRef(null);
  const blitzLeftRef = useRef(60);
  const answeredRef = useRef(false);
  const hintUsedRef = useRef(false);
  const confidenceRef = useRef("med");
  const posRef = useRef(0);
  const orderCorrectRef = useRef([]);

  /* render state */
  const [pos, setPos] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeText, setTimeText] = useState(cfg.time + "s");
  const [timerWidth, setTimerWidth] = useState(100);
  const [reveal, setReveal] = useState(null); // {kind, result, q}
  const [typed, setTyped] = useState("");
  const [hintUsed, setHintUsed] = useState(false);
  const [hintText, setHintText] = useState("");
  const [confidence, setConfidenceState] = useState("med");
  const [bookmarked, setBookmarked] = useState(false);
  const [mcqOptions, setMcqOptions] = useState([]);
  const [mcqChosen, setMcqChosen] = useState(-1);
  const [orderBuilt, setOrderBuilt] = useState([]);
  const [orderPool, setOrderPool] = useState([]);

  const q = QS[queueRef.current[pos]];
  const showConf = DB.settings.confidence && ["type", "mcq", "error"].includes(cfg.format);

  posRef.current = pos;

  function setConf(c) {
    confidenceRef.current = c;
    setConfidenceState(c);
  }

  /* ---- blitz: one global 60s timer for the whole session ---- */
  useEffect(() => {
    if (!cfg.blitz) return;
    blitzLeftRef.current = 60;
    setTimeText("60s");
    setTimerWidth(100);
    const id = setInterval(() => {
      blitzLeftRef.current--;
      setTimeText(blitzLeftRef.current + "s");
      setTimerWidth((blitzLeftRef.current / 60) * 100);
      if (blitzLeftRef.current <= 5 && blitzLeftRef.current > 0) SFX.tick();
      if (blitzLeftRef.current <= 0) {
        clearInterval(id);
        endSession();
      }
    }, 1000);
    blitzTimerRef.current = id;
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- per-question load + timer ---- */
  useEffect(() => {
    const cq = QS[queueRef.current[pos]];
    answeredRef.current = false;
    hintUsedRef.current = false;
    confidenceRef.current = "med";
    setAnswered(false);
    setHintUsed(false);
    setHintText("");
    setConfidenceState("med");
    setReveal(null);
    setTyped("");
    setBookmarked(card(cq.id).bookmarked);
    setMcqChosen(-1);

    if (cfg.format === "mcq") setMcqOptions(buildOutputOptions(cq));
    else if (cfg.format === "error") setMcqOptions(buildErrorOptions(cq));
    else if (cfg.format === "order") setupOrder(cq);

    if (!cfg.blitz && cfg.format !== "flash") {
      let tl = cfg.time;
      setTimeText(tl + "s");
      setTimerWidth(100);
      const id = setInterval(() => {
        tl--;
        setTimeText(tl + "s");
        setTimerWidth((tl / cfg.time) * 100);
        if (tl <= 5 && tl > 0) SFX.tick();
        if (tl <= 0) {
          clearInterval(id);
          if (!answeredRef.current) answer("timeout");
        }
      }, 1000);
      perTimerRef.current = id;
      return () => clearInterval(id);
    } else if (cfg.format === "flash") {
      setTimeText("∞");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pos]);

  /* ---- order helpers ---- */
  function setupOrder(cq) {
    const tokens = cq.ans.trim().split(/\s+/);
    orderCorrectRef.current = tokens;
    setOrderBuilt([]);
    setOrderPool(shuffle(tokens.map((t, i) => ({ t, key: i }))));
  }
  function moveToBuild(item) {
    if (answeredRef.current) return;
    setOrderPool((p) => p.filter((x) => x.key !== item.key));
    setOrderBuilt((b) => [...b, item]);
  }
  function backToPool(item) {
    if (answeredRef.current) return;
    setOrderBuilt((b) => b.filter((x) => x.key !== item.key));
    setOrderPool((p) => [...p, item]);
  }
  function checkOrder() {
    if (answeredRef.current) return;
    if (orderBuilt.length !== orderCorrectRef.current.length) {
      toast("Use all the lines first!");
      return;
    }
    const got = orderBuilt.map((x) => x.t.toLowerCase());
    const exp = orderCorrectRef.current.map((x) => x.toLowerCase());
    let hit = 0;
    for (let i = 0; i < exp.length; i++) if (got[i] === exp[i]) hit++;
    const res = hit === exp.length ? "correct" : hit >= Math.ceil(exp.length / 2) ? "partial" : "wrong";
    answer(res);
  }

  /* ---- scoring ---- */
  function awardXP(result, mult) {
    const S = sessRef.current;
    let g = 0;
    if (result === "correct" || result === "easy") {
      g = Math.round(10 * mult);
      S.correct++;
      S.streak++;
      if (S.streak === 3) { g += 5; toast("🔥 3-streak! +5"); SFX.streak(); }
      else if (S.streak === 5) { g += 15; toast("🔥🔥 5-streak! +15"); SFX.streak(); }
      else if (S.streak > 5 && S.streak % 5 === 0) { g += 15; toast("🔥 Streak x" + S.streak + "! +15"); SFX.streak(); }
      else SFX.correct();
    } else if (result === "partial") {
      g = Math.round(5 * mult);
      S.partial++;
      S.streak = 0;
      SFX.partial();
    } else {
      S.wrong++;
      S.streak = 0;
      if (result === "timeout") SFX.timeout();
      else SFX.wrong();
    }
    if (hintUsedRef.current) g = Math.max(0, g - 3);
    S.score += g;
    S.maxStreak = Math.max(S.maxStreak, S.streak);
    const before = beltFor(DB.xp)[2];
    DB.xp += g;
    saveDB();
    const after = beltFor(DB.xp)[2];
    if (after !== before) setTimeout(() => { toast("🥋 New belt: " + after + "!"); SFX.belt(); }, 600);
    setScore(S.score);
    setStreak(S.streak);
  }

  /* ---- shared answer pipeline ---- */
  function answer(result) {
    if (answeredRef.current) return;
    answeredRef.current = true;
    setAnswered(true);
    clearInterval(perTimerRef.current);
    const cq = QS[queueRef.current[posRef.current]];
    const mult = DIFF_MULT[cq.d];
    if (DB.settings.confidence && confidenceRef.current === "high" && (result === "wrong" || result === "timeout")) {
      toast("⚠️ Confident but wrong — flagged");
      const c = card(cq.id);
      c.ease = Math.max(1.3, c.ease - 0.1);
    }
    if (result !== "skip") awardXP(result, mult);
    grade(cq.id, result);
    sessRef.current.results.push({ id: cq.id, result, topic: cq.topic });

    if (cfg.blitz) {
      setTimeout(() => {
        let np = posRef.current + 1;
        if (np >= queueRef.current.length) queueRef.current = queueRef.current.concat(shuffle(idxAll()));
        setPos(np);
      }, 650);
      return;
    }
    if (cfg.format !== "flash") setReveal({ kind: "normal", result, q: cq });
  }

  /* ---- format actions ---- */
  function submit() {
    if (answeredRef.current) return;
    answer(matchAnswer(typed, q.ans));
  }
  function skip() {
    if (!answeredRef.current) answer("skip");
  }
  function hint() {
    if (answeredRef.current || hintUsedRef.current) return;
    hintUsedRef.current = true;
    setHintUsed(true);
    const parts = normalize(q.ans).split(" ").filter(Boolean);
    setHintText(`💡 Expected output has ${parts.length} part(s); starts with "${q.ans.trim()[0]}". (−3 pts)`);
  }
  function next() {
    SFX.click();
    const np = posRef.current + 1;
    if (np >= queueRef.current.length) {
      endSession();
      return;
    }
    setPos(np);
  }
  function chooseMCQ(opt, i) {
    if (answeredRef.current) return;
    setMcqChosen(i);
    answer(opt.correct ? "correct" : "wrong");
  }
  function flashReveal() {
    if (answeredRef.current) return;
    SFX.reveal();
    clearInterval(perTimerRef.current);
    setReveal({ kind: "flash-reveal", q });
  }
  function flashGrade(g) {
    if (answeredRef.current) return;
    answer(g);
    setReveal({ kind: "flash-graded", result: g, q });
  }
  function toggleBookmark() {
    const c = card(q.id);
    c.bookmarked = !c.bookmarked;
    saveDB();
    setBookmarked(c.bookmarked);
    SFX.bookmark();
    toast(c.bookmarked ? "⭐ Bookmarked" : "Removed bookmark");
  }

  function endSession() {
    clearInterval(perTimerRef.current);
    clearInterval(blitzTimerRef.current);
    SFX.complete();
    const S = sessRef.current;
    const acc = S.total ? Math.round((100 * S.correct) / (S.correct + S.partial + S.wrong || 1)) : 0;
    const [, emoji, name] = beltFor(DB.xp);
    const xpGain = DB.xp - S.xpStart;
    let weak = [];
    if (cfg.exam) {
      const bt = {};
      S.results.forEach((r) => {
        bt[r.topic] = bt[r.topic] || { c: 0, t: 0 };
        bt[r.topic].t++;
        if (r.result === "correct") bt[r.topic].c++;
      });
      weak = Object.entries(bt).filter(([, v]) => v.c < v.t).map(([k]) => TOPIC_BY_ID[k].name);
    }
    setEndReport({
      exam: cfg.exam, blitz: cfg.blitz, correct: S.correct, partial: S.partial,
      wrong: S.wrong, score: S.score, xpGain, maxStreak: S.maxStreak, acc, emoji, name, weak,
    });
    navigate("end");
  }

  function confirmEnd(force) {
    if (force || answeredRef.current || window.confirm("End this session now?")) endSession();
  }

  /* ---- reveal sub-view ---- */
  function renderReveal() {
    if (!reveal) return null;
    const { kind, result, q: cq } = reveal;
    const isFlash = kind !== "normal";
    const cls =
      "reveal " +
      (isFlash ? "" : result === "correct" ? "correct" : result === "timeout" ? "timeout" : "wrong");
    const title = isFlash
      ? "👁️ Answer"
      : result === "correct" ? "✅ Correct!"
      : result === "partial" ? "🔶 Partially correct!"
      : result === "timeout" ? "⏰ Time's up!"
      : result === "skip" ? "⏭️ Skipped"
      : "❌ Not quite!";
    const showDeep = isFlash || result !== "correct";
    const srs = kind === "flash-reveal" ? "" : nextReviewLabel(card(cq.id));
    const showGrade = kind === "flash-reveal";
    const showNav = kind !== "flash-reveal";
    return (
      <div className={cls.trim()} style={{ display: "block" }}>
        <h3>{title}</h3>
        <div>
          Answer: <span className="ans">{cq.ans}</span>
        </div>
        <div className="why">{cq.why}</div>
        {showDeep && (
          <div className="deepbox" style={{ display: "block" }}>
            <span style={{ fontSize: 11, fontWeight: 800, color: "var(--accent)", letterSpacing: 1 }}>
              🔍 DEEP DIVE
            </span>
            <br />
            <span dangerouslySetInnerHTML={{ __html: cq.deep }} />
          </div>
        )}
        {srs && <div className="srshint">{srs}</div>}

        {showGrade && (
          <div>
            <div className="muted small" style={{ margin: "10px 0 6px" }}>
              How well did you recall it?
            </div>
            <div className="row">
              <button className="btn-ghost" onClick={() => flashGrade("wrong")}>❌ Again</button>
              <button className="btn-ghost" onClick={() => flashGrade("partial")}>🟡 Hard</button>
              <button className="btn-good" onClick={() => flashGrade("correct")}>🟢 Good</button>
              <button className="btn-accent" onClick={() => flashGrade("easy")}>⭐ Easy</button>
            </div>
          </div>
        )}

        {showNav && (
          <div className="row" style={{ marginTop: 16 }}>
            <button className="btn-good" onClick={next}>Next ➡️</button>
            <button
              className="btn-ghost btn-sm"
              onClick={() => { SFX.click(); navigate("rule", { topicId: cq.topic, fromQuiz: true }); }}
            >
              📖 Read the rule
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <section>
      <div className="hud">
        <div className="chip">Score<b>{score}</b></div>
        <div className="chip">Streak<b>{streak} 🔥</b></div>
        <div className="chip">Q<b>{cfg.blitz ? "#" + (pos + 1) : pos + 1 + " / " + sessRef.current.total}</b></div>
        <div className="chip"><span>{cfg.label} · </span><b>{FMT_LABEL[cfg.format] || ""}</b></div>
        <div className="chip">Time<b>{timeText}</b></div>
      </div>
      <div className="timerbar">
        <div className="timerfill" style={{ width: timerWidth + "%" }} />
      </div>

      <div className="card">
        <span className="cat">{q.cat.toUpperCase()}</span>
        <span className={"diff " + q.d}>{q.d.toUpperCase() + " ×" + DIFF_MULT[q.d]}</span>
        <span
          className={"bookmark" + (bookmarked ? " on" : "")}
          title="Bookmark this question"
          onClick={toggleBookmark}
        >
          {bookmarked ? "★" : "☆"}
        </span>
        <CodeBlock code={q.code} />
        <div className="qtext">
          {cfg.format === "type" ? "What is the output?"
            : cfg.format === "mcq" ? "Pick the correct output:"
            : cfg.format === "error" ? "Does this code throw? If so, which error?"
            : cfg.format === "order" ? "Put the output in order:"
            : "Predict the output in your head, then reveal."}
        </div>

        {showConf && !reveal && (
          <div className="confrow">
            <span className="muted small">How sure are you?</span>
            {[["low", "😬 Low"], ["med", "🙂 Medium"], ["high", "😎 High"]].map(([c, lbl]) => (
              <button
                key={c}
                className={"conf" + (confidence === c ? " sel" : "")}
                onClick={() => { SFX.click(); setConf(c); }}
              >
                {lbl}
              </button>
            ))}
          </div>
        )}

        {/* FORMAT: type */}
        {cfg.format === "type" && (
          <div>
            <input
              type="text"
              value={typed}
              disabled={answered}
              placeholder="Type your prediction… (e.g. undefined, ReferenceError, 1 4 3 2)"
              autoComplete="off"
              autoFocus
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  if (answered) next();
                  else submit();
                }
              }}
            />
            <div className="row">
              <button className="btn-primary" disabled={answered} onClick={submit}>Submit ✅</button>
              {!cfg.exam && (
                <button className="btn-ghost" disabled={answered || hintUsed} onClick={hint}>Hint 💡 (−3)</button>
              )}
              <button className="btn-ghost" disabled={answered} onClick={skip}>Skip ⏭️</button>
              <button className="btn-ghost" onClick={() => confirmEnd(false)}>⏹️ End</button>
            </div>
            {hintText && <div className="small" style={{ marginTop: 10 }}>{hintText}</div>}
          </div>
        )}

        {/* FORMAT: mcq / error */}
        {(cfg.format === "mcq" || cfg.format === "error") && (
          <div>
            <div className="mcq">
              {mcqOptions.map((o, i) => {
                let cls = "opt";
                if (answered && o.correct) cls += " correct";
                if (answered && i === mcqChosen && !o.correct) cls += " wrong";
                return (
                  <button key={i} className={cls} disabled={answered} onClick={() => chooseMCQ(o, i)}>
                    <span className="key">{String.fromCharCode(65 + i)}</span>
                    {o.text}
                  </button>
                );
              })}
            </div>
            <div className="row" style={{ marginTop: 6 }}>
              <button className="btn-ghost" disabled={answered} onClick={skip}>Skip ⏭️</button>
              <button className="btn-ghost" onClick={() => confirmEnd(true)}>⏹️ End</button>
            </div>
          </div>
        )}

        {/* FORMAT: order */}
        {cfg.format === "order" && (
          <div>
            <div className="muted small">Click the lines in the order they're logged:</div>
            <div className="orderbuild">
              {orderBuilt.map((item, i) => (
                <button key={item.key} className="otok" onClick={() => backToPool(item)}>
                  <span className="num">{i + 1}.</span>
                  {item.t}
                </button>
              ))}
            </div>
            <div className="orderpool">
              {orderPool.map((item) => (
                <button key={item.key} className="otok" onClick={() => moveToBuild(item)}>
                  {item.t}
                </button>
              ))}
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <button className="btn-primary" disabled={answered} onClick={checkOrder}>Check ✅</button>
              <button className="btn-ghost" disabled={answered} onClick={() => setupOrder(q)}>↺ Reset</button>
              <button className="btn-ghost" disabled={answered} onClick={skip}>Skip ⏭️</button>
              <button className="btn-ghost" onClick={() => confirmEnd(true)}>⏹️ End</button>
            </div>
          </div>
        )}

        {/* FORMAT: flash */}
        {cfg.format === "flash" && (
          <div>
            <div className="muted">Predict the output in your head, then reveal.</div>
            <div className="row" style={{ marginTop: 10 }}>
              <button className="btn-primary" disabled={!!reveal} onClick={flashReveal}>Reveal answer 👁️</button>
              <button className="btn-ghost" onClick={() => confirmEnd(true)}>⏹️ End</button>
            </div>
          </div>
        )}

        {renderReveal()}
      </div>
    </section>
  );
}

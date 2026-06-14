import { useDojo } from "../state/DojoContext.jsx";
import { Mastery } from "../components/common.jsx";
import { SFX } from "../lib/sounds.js";
import { DB } from "../lib/db.js";
import { QS } from "../lib/questions.js";
import { todayStr } from "../lib/util.js";
import {
  beltFor, dailyQueue, masteredCount, mistakeQueue, bookmarkQueue, orderQueue,
} from "../lib/srs.js";

const CORE_MODES = [
  { mode: "daily", ic: "🗓️", title: "Daily Review", p: "Spaced repetition: revise exactly the cards you're about to forget." },
  { mode: "learn", ic: "📚", title: "Learn a Topic", p: "Read the rule, then drill questions on that single topic.", badge: "21 topics" },
  { mode: "practice", ic: "🎮", title: "Practice", p: "Free play across the bank. Filter by topic or difficulty." },
  { mode: "mistakes", ic: "🩹", title: "Fix My Mistakes", p: "Only the questions you've gotten wrong before." },
  { mode: "bookmarks", ic: "⭐", title: "Bookmarked", p: "Questions you've starred for later." },
  { mode: "daily-challenge", ic: "🌟", title: "Daily Challenge", p: "One hand-picked hard problem each day. Keep the streak alive." },
];

const FORMAT_MODES = [
  { mode: "mcq", ic: "🔤", title: "Multiple Choice", p: "Pick the right output from 4 options. Low friction, fast reps.", badge: "choose" },
  { mode: "error", ic: "💥", title: "Predict the Error", p: "Does it throw? If so, which error? Sharpen your error intuition.", badge: "throws?" },
  { mode: "order", ic: "🔢", title: "Order the Output", p: "Reorder the log lines — perfect for the event loop & async." },
  { mode: "flash", ic: "🃏", title: "Flashcard Recall", p: "Think it through, reveal, then rate yourself (Anki-style).", badge: "self-grade" },
  { mode: "blitz", ic: "⚡", title: "Speed Blitz", p: "60-second multiple-choice marathon. How many can you clear?", badge: "60s" },
  { mode: "exam", ic: "📝", title: "Mock Exam", p: "15 timed questions, no hints, graded report at the end.", badge: "15 Q" },
];

function ModeCard({ m, badge, onClick }) {
  return (
    <div className="mode" onClick={onClick}>
      <div className="ic">{m.ic}</div>
      <h3>{m.title}</h3>
      <p>{m.p}</p>
      {badge}
    </div>
  );
}

export default function Home() {
  const { navigate, launch } = useDojo();
  const [, emoji, name] = beltFor(DB.xp);
  const due = dailyQueue().length;
  const mis = mistakeQueue().length;
  const bm = bookmarkQueue().length;

  function handleMode(mode) {
    SFX.click();
    if (mode === "learn") navigate("topics");
    else if (mode === "practice") navigate("filter");
    else launch(mode);
  }

  function dynBadge(mode) {
    if (mode === "daily")
      return <span className={"badge" + (due === 0 ? " zero" : "")}>{due} due</span>;
    if (mode === "practice") return <span className="badge">{QS.length} cards</span>;
    if (mode === "mistakes")
      return <span className={"badge" + (mis === 0 ? " zero" : "")}>{mis} to fix</span>;
    if (mode === "bookmarks")
      return <span className={"badge" + (bm === 0 ? " zero" : "")}>{bm} saved</span>;
    if (mode === "daily-challenge")
      return <span className="badge">{DB.lastChallenge === todayStr() ? "done ✓" : "today"}</span>;
    if (mode === "order") return <span className="badge">{orderQueue().length} seq</span>;
    return null;
  }

  return (
    <section>
      <h1>JavaScript Output Dojo</h1>
      <div className="sub">
        A spaced-repetition revision system for confusing JS — many formats, one memory.
      </div>

      <div className="hud">
        <div className="chip">Belt<b>{emoji} {name}</b></div>
        <div className="chip">XP<b>{DB.xp}</b></div>
        <div className="chip">Day streak<b>{DB.streak || 0} 🔥</b></div>
        <div className="chip">Due today<b>{due}</b></div>
        <div className="chip">Mastered<b>{masteredCount()} / {QS.length}</b></div>
      </div>

      <div className="card">
        <h2>🧠 Core revision</h2>
        <div className="modegrid">
          {CORE_MODES.map((m) => (
            <ModeCard
              key={m.mode}
              m={m}
              badge={m.badge ? <span className="badge">{m.badge}</span> : dynBadge(m.mode)}
              onClick={() => handleMode(m.mode)}
            />
          ))}
        </div>
      </div>

      <div className="card">
        <h2>🎲 Question formats</h2>
        <div className="modegrid">
          {FORMAT_MODES.map((m) => (
            <ModeCard
              key={m.mode}
              m={m}
              badge={m.badge ? <span className="badge">{m.badge}</span> : dynBadge(m.mode)}
              onClick={() => handleMode(m.mode)}
            />
          ))}
        </div>
      </div>

      <div className="card" style={{ cursor: "pointer" }} onClick={() => { SFX.click(); navigate("theory"); }}>
        <h2>📖 Theory Library</h2>
        <p className="muted" style={{ margin: 0 }}>
          Read-and-revise notes covering the whole language — variables, hoisting, <kbd>this</kbd>,
          the event loop, promises, prototypes, ES6+, storage, and more. Your single source to revise.
        </p>
      </div>

      <div className="card" style={{ cursor: "pointer" }} onClick={() => { SFX.click(); navigate("practice"); }}>
        <h2>🏋️ Practice Problems</h2>
        <p className="muted" style={{ margin: 0 }}>
          A hands-on coding checklist — strings, arrays, closures, currying, recursion, promises,
          prototypes, DOM and interview classics. Each problem hides its solution until you ask. 📁 from
          your files · ✨ added.
        </p>
      </div>

      <div className="card">
        <h2>Topic mastery</h2>
        <Mastery clickable onPick={(id) => navigate("rule", { topicId: id, fromQuiz: false })} />
      </div>
    </section>
  );
}

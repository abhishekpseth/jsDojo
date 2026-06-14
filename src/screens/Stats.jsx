import { useDojo } from "../state/DojoContext.jsx";
import { Mastery } from "../components/common.jsx";
import { DB } from "../lib/db.js";
import { QS, TOPICS } from "../lib/questions.js";
import { SFX } from "../lib/sounds.js";
import { beltFor, masteredCount, bookmarkQueue, mistakeQueue, topicAccuracy } from "../lib/srs.js";

export default function Stats() {
  const { navigate, launch } = useDojo();

  const seen = QS.filter((q) => DB.cards[q.id] && DB.cards[q.id].seen > 0).length;
  let totC = 0, totW = 0;
  QS.forEach((q) => {
    const c = DB.cards[q.id];
    if (c) { totC += c.correct; totW += c.wrong; }
  });
  const acc = totC + totW ? Math.round((100 * totC) / (totC + totW)) : 0;
  const [, emoji, name] = beltFor(DB.xp);

  const stats = [
    [DB.xp, "Total XP"],
    [emoji + " " + name.split(" ")[0], "Belt"],
    [(DB.streak || 0) + " 🔥", "Day streak"],
    [seen + "/" + QS.length, "Seen"],
    [masteredCount() + "/" + QS.length, "Mastered"],
    [acc + "%", "Accuracy"],
    [bookmarkQueue().length, "Bookmarked"],
    [mistakeQueue().length, "To fix"],
  ];

  const weak = TOPICS.map((t) => ({ t, ...topicAccuracy(t.id) }))
    .filter((x) => x.seen > 0)
    .sort((a, b) => a.acc - b.acc)
    .slice(0, 3);

  return (
    <section>
      <h2>📊 Your stats</h2>
      <div className="statgrid">
        {stats.map((s, i) => (
          <div className="stat" key={i}>
            <div className="num">{s[0]}</div>
            <div className="lbl">{s[1]}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <h3>Topic mastery</h3>
        <Mastery clickable onPick={(id) => navigate("rule", { topicId: id, fromQuiz: false })} />
      </div>
      <div className="card">
        <h3>Weakest topics</h3>
        <div className="muted">
          {weak.length ? (
            weak.map((w) => (
              <div key={w.t.id}>
                {w.t.icon} <b>{w.t.name}</b> — {w.acc}%{" "}
                <a className="weakLink" onClick={() => { SFX.click(); launch("topic", w.t.id); }}>
                  drill →
                </a>
              </div>
            ))
          ) : (
            "Play a few rounds to see your weak spots."
          )}
        </div>
      </div>
      <div className="center">
        <button className="btn-ghost" onClick={() => { SFX.click(); navigate("home"); }}>⬅️ Back home</button>
      </div>
    </section>
  );
}

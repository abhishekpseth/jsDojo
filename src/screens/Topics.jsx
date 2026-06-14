import { useDojo } from "../state/DojoContext.jsx";
import { TOPICS } from "../lib/questions.js";
import { topicAccuracy } from "../lib/srs.js";
import { SFX } from "../lib/sounds.js";

export default function Topics() {
  const { navigate } = useDojo();
  return (
    <section>
      <h2>📚 Pick a topic to learn</h2>
      <div className="sub">Read the rule card, then drill that topic's questions.</div>
      <div className="modegrid">
        {TOPICS.map((t) => {
          const { acc, seen, n } = topicAccuracy(t.id);
          return (
            <div
              key={t.id}
              className="mode"
              onClick={() => { SFX.click(); navigate("rule", { topicId: t.id, fromQuiz: false }); }}
            >
              <div className="ic">{t.icon}</div>
              <h3>{t.name}</h3>
              <p>
                {n} question{n !== 1 ? "s" : ""}
                {seen ? ` · ${acc}% mastery` : ""}
              </p>
              <span className={"badge" + (seen ? "" : " zero")}>{seen ? acc + "%" : "new"}</span>
            </div>
          );
        })}
      </div>
      <div className="center" style={{ marginTop: 14 }}>
        <button className="btn-ghost" onClick={() => { SFX.click(); navigate("home"); }}>
          ⬅️ Back home
        </button>
      </div>
    </section>
  );
}

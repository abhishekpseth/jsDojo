import { useDojo } from "../state/DojoContext.jsx";
import { TOPIC_BY_ID, RULES } from "../lib/questions.js";
import { Html } from "../components/common.jsx";
import { SFX } from "../lib/sounds.js";

export default function Rule() {
  const { route, navigate, launch } = useDojo();
  const { topicId, fromQuiz } = route.params;
  const t = TOPIC_BY_ID[topicId];
  const r = RULES[topicId];

  return (
    <section>
      <div className="card rulecard">
        <span className="cat">{(t.icon + " " + t.name).toUpperCase()}</span>
        <h2>Rule: {t.name}</h2>
        <Html className="golden" html={"💡 " + r.golden} />
        <Html className="rulebody" html={r.body} />
        <div className="row" style={{ marginTop: 18 }}>
          {!fromQuiz && (
            <button className="btn-primary" onClick={() => { SFX.click(); launch("topic", topicId); }}>
              Start drilling ➡️
            </button>
          )}
          <button
            className="btn-ghost"
            onClick={() => {
              SFX.click();
              fromQuiz ? navigate("quiz") : navigate("topics");
            }}
          >
            {fromQuiz ? "⬅️ Back to question" : "⬅️ Back"}
          </button>
        </div>
      </div>
    </section>
  );
}

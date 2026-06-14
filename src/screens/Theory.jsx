import { useDojo } from "../state/DojoContext.jsx";
import { THEORY } from "../lib/questions.js";
import { SFX } from "../lib/sounds.js";

export default function Theory() {
  const { navigate } = useDojo();
  return (
    <section>
      <h2>📖 Theory Library</h2>
      <div className="sub">
        Pick a chapter. Code samples are syntax-highlighted; use ◀ ▶ to move between chapters.
      </div>
      <div className="modegrid">
        {THEORY.map((ch, i) => (
          <div
            key={ch.id}
            className="mode"
            onClick={() => {
              SFX.click();
              navigate("chapter", { idx: i });
            }}
          >
            <div className="ic">{ch.icon}</div>
            <h3>{ch.title}</h3>
            <p>{ch.summary}</p>
          </div>
        ))}
      </div>
      <div className="center" style={{ marginTop: 14 }}>
        <button className="btn-ghost" onClick={() => { SFX.click(); navigate("home"); }}>
          ⬅️ Back home
        </button>
      </div>
    </section>
  );
}

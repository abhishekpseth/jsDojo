import { useDojo } from "../state/DojoContext.jsx";
import { SFX } from "../lib/sounds.js";

export default function End() {
  const { endReport, navigate, replayLast } = useDojo();
  const r = endReport;
  if (!r) {
    navigate("home");
    return null;
  }

  const title = r.exam
    ? r.acc >= 70 ? "📝 Exam passed!" : "📝 Exam complete"
    : r.blitz ? "⚡ Blitz over!"
    : "🎉 Session complete!";

  return (
    <section>
      <div className="card end">
        <h2>{title}</h2>
        <div className="belt-big">{r.emoji}</div>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{r.name}</div>

        <div>
          {r.exam && (
            <>
              <p style={{ fontSize: 30, fontWeight: 800, margin: "6px 0" }} className={r.acc >= 70 ? "" : "danger"}>
                {r.acc}%
              </p>
              {r.weak.length > 0 && <p className="muted">Revisit: {r.weak.slice(0, 5).join(", ")}</p>}
            </>
          )}
          {r.blitz && (
            <p style={{ fontSize: 30, fontWeight: 800, margin: "6px 0" }}>{r.correct} correct</p>
          )}
        </div>

        <p className="muted">
          ✅ {r.correct} correct · 🔶 {r.partial} partial · ❌ {r.wrong} wrong
          <br />
          Session score <b>{r.score}</b> · XP earned <b>+{r.xpGain}</b> · Best streak <b>{r.maxStreak} 🔥</b>
        </p>

        <div className="row" style={{ justifyContent: "center", marginTop: 14 }}>
          <button className="btn-primary" onClick={() => { SFX.click(); navigate("home"); }}>🏠 Home</button>
          <button className="btn-ghost" onClick={() => { SFX.click(); replayLast(); }}>🔄 Again</button>
        </div>
      </div>
    </section>
  );
}

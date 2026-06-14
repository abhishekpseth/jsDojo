import { useDojo } from "../state/DojoContext.jsx";
import { resetDB } from "../lib/db.js";
import { SFX } from "../lib/sounds.js";

export default function TopBar() {
  const { navigate, toast } = useDojo();

  function reset() {
    if (window.confirm("Reset ALL progress (XP, streak, SRS, bookmarks)? Can't be undone.")) {
      resetDB();
      toast("Progress reset.");
      navigate("home");
    }
  }

  return (
    <div className="topbar">
      <div className="brand" onClick={() => navigate("home")}>
        🥋 JS <span>Dojo</span>
      </div>
      <div className="topbtns">
        <button className="btn-ghost btn-sm" onClick={() => { SFX.click(); navigate("home"); }}>🏠 Home</button>
        <button className="btn-ghost btn-sm" onClick={() => { SFX.click(); navigate("theory"); }}>📖 Theory</button>
        <button className="btn-ghost btn-sm" onClick={() => { SFX.click(); navigate("practice"); }}>🏋️ Practice</button>
        <button className="btn-ghost btn-sm" onClick={() => { SFX.click(); navigate("stats"); }}>📊 Stats</button>
        <button className="btn-ghost btn-sm" onClick={() => { SFX.click(); navigate("help"); }}>❓ How it works</button>
        <button className="btn-ghost btn-sm" onClick={reset}>♻️ Reset</button>
      </div>
    </div>
  );
}

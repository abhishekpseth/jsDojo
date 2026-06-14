import { useDojo } from "../state/DojoContext.jsx";
import { DB, saveDB } from "../lib/db.js";
import { BELTS } from "../lib/srs.js";
import { SFX } from "../lib/sounds.js";

export default function Help() {
  const { navigate, soundOn, setSound, toast } = useDojo();

  function toggleConfidence(e) {
    DB.settings.confidence = e.target.checked;
    saveDB();
    toast(e.target.checked ? "Confidence prompts on" : "Confidence prompts off");
  }

  return (
    <section>
      <h2>❓ How the Dojo works</h2>

      <div className="card">
        <h3>🥋 Belts &amp; XP</h3>
        <p className="muted">
          You earn <b>XP</b> for every correct answer; XP is permanent and decides your belt. Harder
          questions are worth more.
        </p>
        <div className="mastery">
          {[...BELTS].reverse().map(([xp, em, nm]) => {
            const reached = DB.xp >= xp;
            const w = reached ? 100 : Math.min(100, Math.round((100 * DB.xp) / (xp || 1)));
            return (
              <div className="mrow" key={nm}>
                <div className="lbl">{em} {nm}</div>
                <div className="bar"><span style={{ width: w + "%" }} /></div>
                <div className="pct">{xp} XP{reached ? " ✓" : ""}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3>💯 Scoring per question</h3>
        <table className="rulebody">
          <tbody>
            <tr><td>✅ Correct</td><td><b>10 × difficulty</b> (easy ×1 = 10, medium ×1.5 = 15, hard ×2 = 20)</td></tr>
            <tr><td>🔶 Partial</td><td>Half credit: <b>5 × difficulty</b></td></tr>
            <tr><td>❌ Wrong / ⏰ Timeout</td><td>0 points</td></tr>
            <tr><td>💡 Hint used</td><td>−3 from that question</td></tr>
            <tr><td>🔥 Streak bonus</td><td>+5 at a 3-streak, +15 at 5 (and every 5 after)</td></tr>
          </tbody>
        </table>
        <p className="muted small">
          A “partial” means you got most of the expected output tokens but not all of it.
        </p>
      </div>

      <div className="card">
        <h3>🔁 Spaced repetition (how scheduling works)</h3>
        <ul className="rulebody">
          <li>Every question is a <b>card</b> with its own schedule (an SM-2-style algorithm).</li>
          <li><b>Get it right</b> → the gap before you see it again grows: ~1 day → 3 → 8 → longer.</li>
          <li><b>Get it wrong</b> → it resets and <b>resurfaces this session / today</b>.</li>
          <li><b>Daily Review</b> serves the cards whose gap has elapsed — revise exactly what you're about to forget.</li>
          <li>A card counts as <b>Mastered</b> once you've answered it correctly twice in a row.</li>
        </ul>
      </div>

      <div className="card">
        <h3>🎲 The formats</h3>
        <table className="rulebody">
          <tbody>
            <tr><td>🗓️ Daily Review</td><td>Your spaced-repetition queue — the main loop.</td></tr>
            <tr><td>📚 Learn a Topic</td><td>Read the rule card, then drill that topic.</td></tr>
            <tr><td>🎮 Practice</td><td>Free play; filter by topic/difficulty.</td></tr>
            <tr><td>🩹 Fix My Mistakes</td><td>Only questions you've missed before.</td></tr>
            <tr><td>⭐ Bookmarked</td><td>Questions you starred (tap ☆ in any question).</td></tr>
            <tr><td>🌟 Daily Challenge</td><td>One hard problem, the same for the whole day.</td></tr>
            <tr><td>🔤 Multiple Choice</td><td>Pick the output from 4 options.</td></tr>
            <tr><td>💥 Predict the Error</td><td>Does it throw, and which error?</td></tr>
            <tr><td>🔢 Order the Output</td><td>Reorder log lines (event loop / async).</td></tr>
            <tr><td>🃏 Flashcard Recall</td><td>Reveal, then self-grade (Again/Hard/Good/Easy) — feeds the scheduler directly.</td></tr>
            <tr><td>⚡ Speed Blitz</td><td>60-second multiple-choice marathon.</td></tr>
            <tr><td>📝 Mock Exam</td><td>15 timed questions, no hints, graded report.</td></tr>
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>⚙️ Settings</h3>
        <label className="setting">
          <input type="checkbox" defaultChecked={!!DB.settings.confidence} onChange={toggleConfidence} /> Ask my{" "}
          <b>confidence</b> before answering (flags “confident but wrong” — your most dangerous gaps).
        </label>
        <label className="setting">
          <input type="checkbox" checked={soundOn} onChange={(e) => setSound(e.target.checked)} /> Sound effects
        </label>
        <p className="muted small">
          All progress is saved in your browser (localStorage). Use ♻️ Reset to wipe it.
        </p>
      </div>

      <div className="center">
        <button className="btn-ghost" onClick={() => { SFX.click(); navigate("home"); }}>⬅️ Back home</button>
      </div>
    </section>
  );
}

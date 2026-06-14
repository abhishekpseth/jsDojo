import { useState } from "react";
import { useDojo } from "../state/DojoContext.jsx";
import { TOPICS, QS } from "../lib/questions.js";
import { idxAll } from "../lib/srs.js";
import { SFX } from "../lib/sounds.js";

const DIFFS = [
  ["All", "all"],
  ["🟢 Easy", "easy"],
  ["🟡 Medium", "medium"],
  ["🔴 Hard", "hard"],
];

function Chip({ label, active, onClick }) {
  return (
    <div className={"fchip" + (active ? " active" : "")} onClick={() => { SFX.click(); onClick(); }}>
      {label}
    </div>
  );
}

export default function Filter() {
  const { navigate, launch } = useDojo();
  const [topic, setTopic] = useState("all");
  const [diff, setDiff] = useState("all");

  const matches = idxAll().filter((i) => {
    const q = QS[i];
    return (topic === "all" || q.topic === topic) && (diff === "all" || q.d === diff);
  });

  return (
    <section>
      <div className="card">
        <h2>🎮 Practice setup</h2>
        <h3>Topic</h3>
        <div className="filterbar">
          <Chip label="All topics" active={topic === "all"} onClick={() => setTopic("all")} />
          {TOPICS.map((t) => (
            <Chip
              key={t.id}
              label={t.icon + " " + t.name}
              active={topic === t.id}
              onClick={() => setTopic(t.id)}
            />
          ))}
        </div>
        <h3>Difficulty</h3>
        <div className="filterbar">
          {DIFFS.map(([label, val]) => (
            <Chip key={val} label={label} active={diff === val} onClick={() => setDiff(val)} />
          ))}
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <button className="btn-primary" onClick={() => { SFX.click(); launch("practice", matches); }}>
            Start ▶️
          </button>
          <button className="btn-ghost" onClick={() => { SFX.click(); navigate("home"); }}>
            ⬅️ Back
          </button>
        </div>
        <div className="small" style={{ marginTop: 10 }}>
          {matches.length} questions match.
        </div>
      </div>
    </section>
  );
}

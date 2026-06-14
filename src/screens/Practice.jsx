import { useState } from "react";
import { useDojo } from "../state/DojoContext.jsx";
import { PRACTICE } from "../data/practice.js";
import { DB, togglePracticeDone } from "../lib/db.js";
import { CodeBlock } from "../components/common.jsx";
import { SFX } from "../lib/sounds.js";

const DIFF_LABEL = { easy: "🟢 EASY", medium: "🟡 MEDIUM", hard: "🔴 HARD" };

function Problem({ p }) {
  const [open, setOpen] = useState(false);
  const done = !!DB.practiceDone[p.id];

  return (
    <div className={"pitem" + (done ? " done" : "")}>
      <div className="prow">
        <input
          type="checkbox"
          className="pcheck"
          checked={done}
          onChange={() => { SFX.click(); togglePracticeDone(p.id); }}
        />
        <span className={"diff " + p.d}>{DIFF_LABEL[p.d]}</span>
        <span className="psrc" title={p.src === "file" ? "Already in your files" : "Added solution"}>
          {p.src === "file" ? "📁" : "✨"}
        </span>
        <span className="ptitle">{p.title}</span>
        <button
          className="btn-ghost btn-sm pshow"
          onClick={() => { SFX.click(); setOpen((o) => !o); }}
        >
          {open ? "Hide solution 🙈" : "Show solution 👁️"}
        </button>
      </div>
      {p.prompt && <div className="pprompt">{p.prompt}</div>}
      {open && <CodeBlock code={p.solution} />}
    </div>
  );
}

export default function Practice() {
  const { navigate } = useDojo();

  const total = PRACTICE.reduce((n, s) => n + s.problems.length, 0);
  const doneCount = PRACTICE.reduce(
    (n, s) => n + s.problems.filter((p) => DB.practiceDone[p.id]).length,
    0
  );

  return (
    <section>
      <h2>🏋️ Practice Problems</h2>
      <div className="sub">
        A coding-practice checklist — implement these, don't just read. Solutions are hidden;
        reveal one only after you've tried.
      </div>
      <div className="hud">
        <div className="chip">Done<b>{doneCount} / {total}</b></div>
        <div className="chip">Sections<b>{PRACTICE.length}</b></div>
        <div className="chip">Legend<b>📁 yours · ✨ added</b></div>
      </div>

      {PRACTICE.map((section) => {
        const sectionDone = section.problems.filter((p) => DB.practiceDone[p.id]).length;
        return (
          <div className="card" key={section.id}>
            <h3>
              {section.icon} {section.name}{" "}
              <span className="muted small">
                ({sectionDone}/{section.problems.length})
              </span>
            </h3>
            <div className="plist">
              {section.problems.map((p) => (
                <Problem key={p.id} p={p} />
              ))}
            </div>
          </div>
        );
      })}

      <div className="center" style={{ marginTop: 14 }}>
        <button className="btn-ghost" onClick={() => { SFX.click(); navigate("home"); }}>
          ⬅️ Back home
        </button>
      </div>
    </section>
  );
}

import { useDojo } from "../state/DojoContext.jsx";
import { THEORY } from "../lib/questions.js";
import { CodeBlock, Html } from "../components/common.jsx";
import { SFX } from "../lib/sounds.js";

/* Render the authored block list of a theory chapter. */
function Blocks({ blocks }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "p") return <Html key={i} as="p" html={b.html} />;
        if (b.t === "h") return <Html key={i} as="h3" html={b.html} />;
        if (b.t === "ul")
          return (
            <ul key={i}>
              {b.items.map((it, j) => (
                <Html key={j} as="li" html={it} />
              ))}
            </ul>
          );
        if (b.t === "code") return <CodeBlock key={i} className="code" code={b.code} />;
        if (b.t === "table")
          return (
            <table key={i}>
              <tbody>
                {b.rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((cell, ci) => (
                      <Html
                        key={ci}
                        as="td"
                        html={cell}
                        style={ri === 0 ? { fontWeight: 700 } : undefined}
                      />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        return null;
      })}
    </>
  );
}

export default function Chapter() {
  const { route, navigate } = useDojo();
  const idx = ((route.params.idx || 0) + THEORY.length) % THEORY.length;
  const ch = THEORY[idx];
  const prev = THEORY[(idx - 1 + THEORY.length) % THEORY.length];
  const next = THEORY[(idx + 1) % THEORY.length];

  return (
    <section>
      <div className="card rulecard">
        <span className="cat">
          {(ch.icon + "  Chapter " + (idx + 1) + " / " + THEORY.length).toUpperCase()}
        </span>
        <h2>{ch.title}</h2>
        <div className="rulebody">
          <Blocks blocks={ch.blocks} />
        </div>
        <div className="row" style={{ marginTop: 18 }}>
          <button
            className="btn-ghost"
            onClick={() => { SFX.click(); navigate("chapter", { idx: idx - 1 }); }}
          >
            ◀ {prev.title}
          </button>
          <button className="btn-ghost" onClick={() => { SFX.click(); navigate("theory"); }}>
            📚 All chapters
          </button>
          <button
            className="btn-primary"
            onClick={() => { SFX.click(); navigate("chapter", { idx: idx + 1 }); }}
          >
            {next.title} ▶
          </button>
        </div>
      </div>
    </section>
  );
}

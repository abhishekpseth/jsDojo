/* Small shared presentational helpers. */
import { highlightJS } from "../lib/highlight.js";
import { TOPICS } from "../lib/questions.js";
import { topicAccuracy } from "../lib/srs.js";
import { SFX } from "../lib/sounds.js";

/* Render trusted HTML (rule bodies / theory blocks authored in data.js). */
export function Html({ html, as: Tag = "div", ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}

/* Syntax-highlighted code block. */
export function CodeBlock({ code, className }) {
  return (
    <pre className={className}>
      <code dangerouslySetInnerHTML={{ __html: highlightJS(code) }} />
    </pre>
  );
}

/* Topic mastery bars. */
export function Mastery({ clickable, onPick }) {
  return (
    <div className="mastery">
      {TOPICS.map((t) => {
        const { acc, seen, n } = topicAccuracy(t.id);
        return (
          <div
            key={t.id}
            className={"mrow" + (clickable ? " clickable" : "")}
            onClick={
              clickable
                ? () => {
                    SFX.click();
                    onPick && onPick(t.id);
                  }
                : undefined
            }
          >
            <div className="lbl">
              {t.icon} {t.name}
            </div>
            <div className="bar">
              <span style={{ width: (seen ? acc : 0) + "%" }} />
            </div>
            <div className="pct">
              {seen ? acc + "%" : "—"} <span className="muted">({seen}/{n})</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

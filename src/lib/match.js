/* ============================================================
   Answer normalisation + matcher (ported from the original v2).
   ============================================================ */

export function normalize(s) {
  return String(s)
    .toLowerCase()
    .replace(/["'`“”‘’]/g, "")
    .replace(/[\[\]\(\)\{\}<>]/g, " ")
    .replace(/[→•:;!?.,|]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\breference error\b/g, "referenceerror")
    .replace(/\btype error\b/g, "typeerror")
    .replace(/\bsyntax error\b/g, "syntaxerror")
    .replace(/\brange error\b/g, "rangeerror");
}

const FILLERS = new Set([
  "output", "is", "are", "the", "will", "be", "prints", "print", "printed",
  "logs", "log", "logged", "then", "result", "results", "gives", "returns",
  "return", "a", "an", "it", "value", "values", "of", "on", "line", "lines",
  "each", "throws", "throw",
]);

function toks(s) {
  return normalize(s)
    .split(" ")
    .filter((t) => t && !FILLERS.has(t));
}
function nospace(s) {
  return normalize(s).replace(/ /g, "");
}

export function matchAnswer(user, correct) {
  const rawU = String(user).trim().toLowerCase().replace(/\s+/g, "");
  if (!rawU) return "wrong";
  const rawC = String(correct).trim().toLowerCase().replace(/\s+/g, "");
  if (rawU === rawC) return "correct";
  if (!normalize(correct)) return "wrong";
  if (normalize(user) === normalize(correct)) return "correct";
  if (nospace(user) === nospace(correct)) return "correct";
  const ut = toks(user), ct = toks(correct);
  if (!ct.length) return "wrong";
  if (ut.join(" ") === ct.join(" ")) return "correct"; // same tokens, SAME ORDER
  if (ut.join("") === ct.join("")) return "correct";
  // NOTE: output is ordered — do NOT accept reordered tokens as fully correct.
  const cErr = ct.find((t) => t.endsWith("error"));
  if (cErr && ut.some((t) => t.includes("error"))) {
    const others = ct.filter((t) => t !== cErr);
    if (ut.includes(cErr) && others.every((t) => ut.includes(t))) return "correct";
    return "partial";
  }
  const setC = new Set(ct);
  const hits = ut.filter((t) => setC.has(t)).length;
  if (hits >= Math.ceil(ct.length / 2)) return "partial";
  return "wrong";
}

export function errorOf(q) {
  const a = q.ans.toLowerCase();
  if (a.includes("referenceerror")) return "ReferenceError";
  if (a.includes("typeerror")) return "TypeError";
  if (a.includes("syntaxerror")) return "SyntaxError";
  if (a.includes("rangeerror")) return "RangeError";
  return "No error / runs fine";
}

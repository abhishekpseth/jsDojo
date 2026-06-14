/* ============================================================
   SRS engine (SM-2 lite), queues, mastery & belts.
   ============================================================ */
import { DAY, DIFF_MULT, shuffle } from "./util.js";
import { DB, card, saveDB } from "./db.js";
import { QS } from "./questions.js";
import { errorOf } from "./match.js";

export { DIFF_MULT };

/* ---------- grade a card ---------- */
export function grade(id, result) {
  const c = card(id);
  c.seen++;
  const now = Date.now();
  if (result === "correct" || result === "easy") {
    c.correct++;
    c.reps++;
    c.ease = Math.min(2.7, c.ease + (result === "easy" ? 0.15 : 0.1));
    c.interval =
      c.reps === 1
        ? result === "easy" ? 2 : 1
        : c.reps === 2
        ? result === "easy" ? 5 : 3
        : Math.round(c.interval * c.ease);
    c.due = now + c.interval * DAY;
    c.last = "correct";
  } else if (result === "partial") {
    c.correct++;
    c.reps++;
    c.ease = Math.max(1.3, c.ease - 0.05);
    c.interval = Math.max(1, Math.round((c.interval || 1) * 1.3));
    c.due = now + c.interval * DAY;
    c.last = "partial";
  } else if (result === "wrong" || result === "timeout") {
    c.wrong++;
    c.lapses++;
    c.reps = 0;
    c.ease = Math.max(1.3, c.ease - 0.2);
    c.interval = 0;
    c.due = now;
    c.last = result;
  } else {
    c.last = "skip";
  }
  saveDB();
  return c;
}

export function nextReviewLabel(c) {
  if (c.last === "wrong" || c.last === "timeout") return "🔁 Will resurface this session";
  if (c.last === "skip") return "";
  return "🗓️ Next review in " + (c.interval === 1 ? "1 day" : c.interval + " days");
}

/* ---------- queues ---------- */
export function idxAll() {
  return QS.map((q, i) => i);
}
export function dueCards() {
  const now = Date.now();
  const seenDue = [], fresh = [];
  QS.forEach((q, i) => {
    const c = DB.cards[q.id];
    if (c && c.seen > 0) {
      if (c.due <= now) seenDue.push(i);
    } else fresh.push(i);
  });
  seenDue.sort((a, b) => DB.cards[QS[a].id].due - DB.cards[QS[b].id].due);
  return { seenDue, fresh };
}
export function dailyQueue() {
  const { seenDue, fresh } = dueCards();
  return seenDue.concat(shuffle(fresh).slice(0, 12));
}
export function mistakeQueue() {
  return idxAll().filter((i) => {
    const c = DB.cards[QS[i].id];
    return c && (c.wrong > 0 || c.lapses > 0);
  });
}
export function bookmarkQueue() {
  return idxAll().filter((i) => {
    const c = DB.cards[QS[i].id];
    return c && c.bookmarked;
  });
}
export function errorQueue() {
  const errs = idxAll().filter((i) => errorOf(QS[i]) !== "No error / runs fine");
  const ok = shuffle(
    idxAll().filter((i) => errorOf(QS[i]) === "No error / runs fine")
  ).slice(0, Math.max(errs.length, 8));
  return shuffle(errs.concat(ok));
}
export function isOrderable(q) {
  return (
    ["eventloop", "async"].includes(q.topic) &&
    !q.ans.includes(":") &&
    q.ans.trim().split(/\s+/).length >= 2
  );
}
export function orderQueue() {
  return shuffle(idxAll().filter((i) => isOrderable(QS[i])));
}

/* ---------- mastery / stats ---------- */
export function topicAccuracy(topicId) {
  let cor = 0, tot = 0, seen = 0, n = 0;
  QS.forEach((q) => {
    if (q.topic !== topicId) return;
    n++;
    const c = DB.cards[q.id];
    if (c && c.seen > 0) {
      seen++;
      cor += c.correct;
      tot += c.correct + c.wrong;
    }
  });
  return { acc: tot ? Math.round((100 * cor) / tot) : 0, seen, n };
}
export function masteredCount() {
  return QS.filter((q) => {
    const c = DB.cards[q.id];
    return c && c.reps >= 2;
  }).length;
}

/* ---------- belts ---------- */
export const BELTS = [
  [3000, "⚫", "Black Belt"],
  [1500, "🟤", "Brown Belt"],
  [750, "🟢", "Green Belt"],
  [250, "🟡", "Yellow Belt"],
  [0, "⚪", "White Belt"],
];
export function beltFor(xp) {
  for (const b of BELTS) if (xp >= b[0]) return b;
  return BELTS[BELTS.length - 1];
}

/* ============================================================
   Persistence layer — a singleton DB backed by localStorage.
   Mirrors the mutation-heavy design of the original app, with a
   tiny pub/sub so React can re-render when the DB changes.
   ============================================================ */
import { DAY, dateStr, todayStr } from "./util.js";

const KEY = "jsDojoDB_v1";

export function freshCard() {
  return {
    ease: 2.5,
    interval: 0,
    due: 0,
    reps: 0,
    lapses: 0,
    seen: 0,
    correct: 0,
    wrong: 0,
    last: null,
    bookmarked: false,
  };
}

function loadDB() {
  let d = null;
  try {
    d = JSON.parse(localStorage.getItem(KEY));
  } catch {
    /* ignore */
  }
  if (!d || !d.cards) d = { cards: {}, xp: 0, streak: 0, lastPlayed: null };
  if (!d.settings) d.settings = { confidence: false, sound: true };
  if (!d.practiceDone) d.practiceDone = {};
  return d;
}

export let DB = loadDB();

/* ---- pub/sub: React subscribes to know when to re-render ---- */
const listeners = new Set();
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function notify() {
  listeners.forEach((fn) => fn());
}

export function saveDB() {
  try {
    localStorage.setItem(KEY, JSON.stringify(DB));
  } catch {
    /* ignore */
  }
  notify();
}

export function card(id) {
  if (!DB.cards[id]) DB.cards[id] = freshCard();
  return DB.cards[id];
}

export function bumpStreak() {
  const t = todayStr();
  if (DB.lastPlayed === t) return;
  const ys = dateStr(new Date(Date.now() - DAY));
  DB.streak = DB.lastPlayed === ys ? (DB.streak || 0) + 1 : 1;
  DB.lastPlayed = t;
  saveDB();
}

export function resetDB() {
  DB = { cards: {}, xp: 0, streak: 0, lastPlayed: null, settings: DB.settings, practiceDone: {} };
  saveDB();
}

export function togglePracticeDone(id) {
  if (!DB.practiceDone) DB.practiceDone = {};
  if (DB.practiceDone[id]) delete DB.practiceDone[id];
  else DB.practiceDone[id] = true;
  saveDB();
}

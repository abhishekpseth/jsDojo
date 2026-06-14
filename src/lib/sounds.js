/* ============================================================
   Web-Audio sound effects. `sound` state is mutable module-level,
   kept in sync with DB.settings.sound.
   ============================================================ */
import { DB } from "./db.js";

let soundOn = DB.settings.sound !== false;
let actx = null;

export function isSoundOn() {
  return soundOn;
}
export function setSoundOn(v) {
  soundOn = v;
}

export function ensureAudio() {
  if (!actx) {
    try {
      actx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      /* ignore */
    }
  }
  if (actx && actx.state === "suspended") actx.resume();
}

function tone(f, start, dur, type = "sine", vol = 0.18) {
  if (!soundOn || !actx) return;
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type;
  o.frequency.value = f;
  const t0 = actx.currentTime + start;
  o.connect(g);
  g.connect(actx.destination);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}
function slide(f1, f2, start, dur, type = "sine", vol = 0.16) {
  if (!soundOn || !actx) return;
  const o = actx.createOscillator(), g = actx.createGain();
  const t0 = actx.currentTime + start;
  o.type = type;
  o.frequency.setValueAtTime(f1, t0);
  o.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
  o.connect(g);
  g.connect(actx.destination);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}

export const SFX = {
  correct() { ensureAudio(); tone(660, 0, 0.12, "triangle"); tone(880, 0.1, 0.16, "triangle"); },
  partial() { ensureAudio(); tone(520, 0, 0.16, "sine"); tone(620, 0.12, 0.14, "sine"); },
  wrong() { ensureAudio(); tone(220, 0, 0.18, "sawtooth", 0.13); tone(160, 0.14, 0.22, "sawtooth", 0.13); },
  timeout() { ensureAudio(); slide(300, 120, 0, 0.4, "square", 0.12); },
  streak() { ensureAudio(); tone(660, 0, 0.09, "triangle"); tone(880, 0.08, 0.09, "triangle"); tone(1175, 0.16, 0.18, "triangle"); },
  levelup() { ensureAudio(); [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.14, "triangle", 0.16)); },
  belt() { ensureAudio(); [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.2, "sine", 0.17)); },
  complete() { ensureAudio(); [523, 659, 784].forEach((f, i) => tone(f, i * 0.12, 0.2, "triangle", 0.16)); },
  tick() { ensureAudio(); tone(900, 0, 0.04, "square", 0.05); },
  click() { ensureAudio(); tone(420, 0, 0.05, "square", 0.08); },
  bookmark() { ensureAudio(); tone(740, 0, 0.07, "triangle", 0.12); tone(988, 0.06, 0.09, "triangle", 0.12); },
  reveal() { ensureAudio(); tone(500, 0, 0.1, "sine", 0.1); },
};

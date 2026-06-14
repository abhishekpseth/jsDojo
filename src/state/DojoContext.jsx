/* ============================================================
   Central app state: navigation, toast, sound, DB re-render
   signal, and session launching.
   ============================================================ */
import { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { subscribe, bumpStreak } from "../lib/db.js";
import { isSoundOn, setSoundOn, ensureAudio, SFX } from "../lib/sounds.js";
import { shuffle, todayStr } from "../lib/util.js";
import { TOPIC_BY_ID } from "../lib/questions.js";
import {
  dailyQueue, mistakeQueue, bookmarkQueue, errorQueue, orderQueue, idxAll,
} from "../lib/srs.js";
import { QS } from "../lib/questions.js";
import { DB, saveDB } from "../lib/db.js";

const DojoContext = createContext(null);

export function useDojo() {
  return useContext(DojoContext);
}

export function DojoProvider({ children }) {
  const [route, setRoute] = useState({ name: "home", params: {} });
  const [, setDbVersion] = useState(0);
  const [toastMsg, setToastMsg] = useState("");
  const [soundOn, setSoundState] = useState(isSoundOn());
  const [session, setSession] = useState(null); // config for the running quiz
  const [endReport, setEndReport] = useState(null);
  const lastLaunch = useRef(null);
  const toastTimer = useRef(null);

  /* re-render whenever the DB changes */
  useEffect(() => subscribe(() => setDbVersion((v) => v + 1)), []);

  const navigate = useCallback((name, params = {}) => {
    setRoute({ name, params });
    window.scrollTo(0, 0);
  }, []);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 1500);
  }, []);

  const toggleSound = useCallback(() => {
    const v = !isSoundOn();
    setSoundOn(v);
    DB.settings.sound = v;
    saveDB();
    setSoundState(v);
    if (v) {
      ensureAudio();
      SFX.click();
    }
  }, []);

  const setSound = useCallback((v) => {
    setSoundOn(v);
    DB.settings.sound = v;
    saveDB();
    setSoundState(v);
    if (v) {
      ensureAudio();
      SFX.click();
    }
  }, []);

  /* ---- session launchers (ported from the original launch()) ---- */
  const startSession = useCallback(
    (opts) => {
      if (!opts.queue || !opts.queue.length) {
        toast("Nothing to practice here yet!");
        return;
      }
      bumpStreak();
      setEndReport(null);
      setSession({
        queue: opts.queue,
        mode: opts.mode,
        label: opts.label || opts.mode,
        format: opts.format || "type",
        exam: !!opts.exam,
        blitz: !!opts.blitz,
        time: opts.time || 60,
      });
      navigate("quiz");
    },
    [navigate, toast]
  );

  const launch = useCallback(
    (mode, arg) => {
      lastLaunch.current = { mode, arg };
      switch (mode) {
        case "daily":
          startSession({ queue: dailyQueue(), mode: "daily", label: "🗓️ Daily" });
          break;
        case "practice":
          startSession({ queue: shuffle(arg || idxAll()), mode: "practice", label: "🎮 Practice" });
          break;
        case "mistakes":
          startSession({ queue: shuffle(mistakeQueue()), mode: "mistakes", label: "🩹 Mistakes" });
          break;
        case "bookmarks":
          startSession({ queue: shuffle(bookmarkQueue()), mode: "bookmarks", label: "⭐ Bookmarks" });
          break;
        case "exam":
          startSession({ queue: shuffle(idxAll()).slice(0, 15), mode: "exam", label: "📝 Exam", exam: true, time: 45 });
          break;
        case "topic":
          startSession({
            queue: shuffle(idxAll().filter((i) => QS[i].topic === arg)),
            mode: "topic",
            label: TOPIC_BY_ID[arg].icon + " " + TOPIC_BY_ID[arg].name,
          });
          break;
        case "mcq":
          startSession({ queue: shuffle(idxAll()), mode: "mcq", label: "🔤 Choice", format: "mcq" });
          break;
        case "error":
          startSession({ queue: errorQueue(), mode: "error", label: "💥 Error", format: "error" });
          break;
        case "order":
          startSession({ queue: orderQueue(), mode: "order", label: "🔢 Order", format: "order", time: 90 });
          break;
        case "flash":
          startSession({ queue: shuffle(idxAll()), mode: "flash", label: "🃏 Flash", format: "flash" });
          break;
        case "blitz":
          startSession({ queue: shuffle(idxAll()), mode: "blitz", label: "⚡ Blitz", format: "mcq", blitz: true });
          break;
        case "daily-challenge": {
          const hard = idxAll().filter((i) => QS[i].d === "hard");
          const seed = todayStr().split("-").reduce((a, b) => a + +b, 0);
          const pick = hard[seed % hard.length];
          DB.lastChallenge = todayStr();
          saveDB();
          startSession({ queue: [pick], mode: "daily-challenge", label: "🌟 Challenge", time: 90 });
          break;
        }
        default:
          break;
      }
    },
    [startSession]
  );

  const replayLast = useCallback(() => {
    if (lastLaunch.current) launch(lastLaunch.current.mode, lastLaunch.current.arg);
  }, [launch]);

  const value = {
    route,
    navigate,
    toast,
    toastMsg,
    soundOn,
    toggleSound,
    setSound,
    session,
    launch,
    replayLast,
    endReport,
    setEndReport,
  };

  return <DojoContext.Provider value={value}>{children}</DojoContext.Provider>;
}

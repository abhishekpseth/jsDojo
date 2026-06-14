import { useEffect } from "react";
import { DojoProvider, useDojo } from "./state/DojoContext.jsx";
import TopBar from "./components/TopBar.jsx";
import Home from "./screens/Home.jsx";
import Theory from "./screens/Theory.jsx";
import Chapter from "./screens/Chapter.jsx";
import Topics from "./screens/Topics.jsx";
import Rule from "./screens/Rule.jsx";
import Filter from "./screens/Filter.jsx";
import Quiz from "./screens/Quiz.jsx";
import End from "./screens/End.jsx";
import Stats from "./screens/Stats.jsx";
import Help from "./screens/Help.jsx";
import Practice from "./screens/Practice.jsx";
import { ensureAudio } from "./lib/sounds.js";

const SCREENS = {
  home: Home,
  theory: Theory,
  chapter: Chapter,
  topics: Topics,
  rule: Rule,
  filter: Filter,
  quiz: Quiz,
  end: End,
  stats: Stats,
  help: Help,
  practice: Practice,
};

function Shell() {
  const { route, toastMsg, soundOn, toggleSound } = useDojo();
  const Screen = SCREENS[route.name] || Home;

  /* unlock Web Audio on the first interaction (browsers require a gesture) */
  useEffect(() => {
    const unlock = () => ensureAudio();
    document.addEventListener("click", unlock, { once: true });
    document.addEventListener("keydown", unlock, { once: true });
    return () => {
      document.removeEventListener("click", unlock);
      document.removeEventListener("keydown", unlock);
    };
  }, []);

  return (
    <>
      <div className="wrap">
        <TopBar />
        <Screen />
      </div>
      <div className={"toast" + (toastMsg ? " show" : "")}>{toastMsg}</div>
      <button className="soundtoggle" title="Toggle sound" onClick={toggleSound}>
        {soundOn ? "🔊" : "🔇"}
      </button>
    </>
  );
}

export default function App() {
  return (
    <DojoProvider>
      <Shell />
    </DojoProvider>
  );
}

# 🥋 JavaScript Output Dojo

A spaced-repetition revision system for the confusing corners of JavaScript — output prediction,
error intuition, the event loop, `this`, closures, prototypes and more. Drill the same concepts
across many question formats so they actually stick, then practice writing the code yourself.

Built with **React 19 + Vite**. All progress is stored locally in your browser (`localStorage`) —
no backend, no accounts.

---

## ✨ Features

### Revision (output-prediction quizzes)
- **🗓️ Daily Review** — an SM-2-style spaced-repetition queue that surfaces exactly the cards you're about to forget.
- **📚 Learn a Topic** — read the rule card, then drill that single topic.
- **🎮 Practice** — free play across the bank, filterable by topic and difficulty.
- **🩹 Fix My Mistakes** — only the questions you've gotten wrong before.
- **⭐ Bookmarked** — questions you've starred for later.
- **🌟 Daily Challenge** — one hand-picked hard problem per day.

### Question formats
- **⌨️ Type** the output · **🔤 Multiple Choice** · **💥 Predict the Error** · **🔢 Order the Output**
  (event loop / async) · **🃏 Flashcard Recall** (self-graded, Anki-style) · **⚡ Speed Blitz**
  (60-second MCQ marathon) · **📝 Mock Exam** (15 timed questions with a graded report).

### Learning & progress
- **📖 Theory Library** — read-and-revise notes covering the whole language, with syntax-highlighted samples.
- **🏋️ Practice Problems** — a hands-on coding checklist (strings, arrays, closures, currying, recursion,
  promises, prototypes, DOM, interview classics). Each problem hides its solution until you ask for it,
  with a per-problem "done" checkbox. Solutions are tagged 📁 (from the author's files) or ✨ (added).
- **🥋 Belts & XP** — earn XP for correct answers; harder questions are worth more. Streak bonuses,
  per-question scoring, topic mastery bars and a stats dashboard.
- **⚙️ Settings** — optional confidence prompts (flags "confident but wrong") and sound effects
  (generated with the Web Audio API).

### UX
- Dark theme, lightweight custom JS syntax highlighter, and a **phone-responsive** layout.

---

## 🚀 Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
npm run lint     # run ESLint
```

---

## 🗂️ Project structure

```
src/
├─ main.jsx               # React entry point
├─ App.jsx                # app shell + screen router
├─ index.css              # all styles (incl. responsive media queries)
├─ data.js                # TOPICS, RULES, QUESTIONS, THEORY content
├─ data/
│  └─ practice.js         # coding-practice problems + hidden solutions
├─ state/
│  └─ DojoContext.jsx     # navigation, toasts, sound, session launching
├─ lib/                   # framework-free logic
│  ├─ db.js               # localStorage persistence + pub/sub
│  ├─ srs.js              # SM-2 scheduler, queues, mastery, belts
│  ├─ match.js            # answer normalisation & matching
│  ├─ highlight.js        # JS syntax highlighter
│  ├─ sounds.js           # Web Audio sound effects
│  ├─ questions.js        # question bank with stable ids
│  └─ util.js             # shared helpers
├─ components/
│  ├─ TopBar.jsx
│  └─ common.jsx          # Html, CodeBlock, Mastery
└─ screens/
   ├─ Home.jsx     Theory.jsx   Chapter.jsx  Topics.jsx  Rule.jsx
   ├─ Filter.jsx   Quiz.jsx     End.jsx      Stats.jsx   Help.jsx
   └─ Practice.jsx
```

---

## 🧠 How scoring & scheduling work

- Each question is a **card** with its own schedule. Answer it right and the gap before you see it
  again grows (~1 day → 3 → 8 → longer); answer it wrong and it resets to resurface today.
- A card is **Mastered** after two correct answers in a row.
- **Scoring:** ✅ correct = `10 × difficulty`, 🔶 partial = `5 × difficulty`, ❌ wrong/timeout = 0,
  💡 hint = −3, plus 🔥 streak bonuses (+5 at a 3-streak, +15 at 5 and every 5 after).

All data lives under the `jsDojoDB_v1` key in `localStorage`. Use **♻️ Reset** in the top bar to wipe it.

# 🥋 JavaScript Output Dojo

A spaced-repetition revision system for the confusing corners of JavaScript — output prediction,
error intuition, the event loop, `this`, closures, prototypes and more. Drill the same concepts
across many question formats so they actually stick, then practice writing the code yourself.

Built with **React 19 + Vite**. All progress is stored locally in your browser (`localStorage`) —
no backend, no accounts.

### 🔗 Try it live → **[jsdojo.npmrundev.online](https://jsdojo.npmrundev.online)**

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

## 🏋️ Practice Problems

A hands-on coding checklist of **85 problems** across **10 categories**. In the app each problem hides its solution until you ask, with a per-problem ✅ done checkbox.
Source tags: 📁 worked through from the author's lesson files · ✨ added solution.

### 🔤 Strings (11)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | Reverse a string (with and without built-ins) | 🟢 Easy | ✨ |
| 2 | Check if a string is a palindrome | 🟢 Easy | ✨ |
| 3 | Count vowels and consonants | 🟢 Easy | ✨ |
| 4 | String exercises (Do_some_coding/L06) | 🟢 Easy | 📁 |
| 5 | Capitalize the first letter of every word (title case) | 🟡 Medium | ✨ |
| 6 | Count occurrences of each character → frequency map | 🟡 Medium | ✨ |
| 7 | Find the first non-repeating character | 🟡 Medium | ✨ |
| 8 | Check if two strings are anagrams | 🟡 Medium | ✨ |
| 9 | Truncate a string to N chars with … | 🟡 Medium | ✨ |
| 10 | Implement a basic String.prototype.trim polyfill | 🔴 Hard | ✨ |
| 11 | Longest substring without repeating characters | 🔴 Hard | ✨ |

### 📚 Arrays (12)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | Array exercises (Do_some_coding/L08) | 🟢 Easy | 📁 |
| 2 | Find max / min / sum / average of an array | 🟢 Easy | ✨ |
| 3 | Remove duplicates (Set vs filter vs reduce) | 🟢 Easy | ✨ |
| 4 | Reverse an array in place | 🟢 Easy | ✨ |
| 5 | flattenArray — flatten arbitrarily nested arrays | 🟡 Medium | 📁 |
| 6 | Chunk an array into groups of size N | 🟡 Medium | ✨ |
| 7 | groupBy(arr, key) — group objects by a key | 🟡 Medium | 📁 |
| 8 | Rotate an array by k positions | 🟡 Medium | ✨ |
| 9 | Intersection / union / difference of two arrays | 🟡 Medium | ✨ |
| 10 | Move all zeros to the end | 🟡 Medium | ✨ |
| 11 | flat(depth) polyfill (configurable depth) | 🔴 Hard | ✨ |
| 12 | Two-sum / find pair summing to target | 🔴 Hard | ✨ |

### 🧱 Objects (7)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | Object exercises (Do_some_coding/L07) | 🟢 Easy | 📁 |
| 2 | deepClone(obj) — deep copy nested objects/arrays | 🟡 Medium | 📁 |
| 3 | deepEqual(a, b) — deep equality check | 🟡 Medium | 📁 |
| 4 | Deep-freeze an object (recursive Object.freeze) | 🟡 Medium | ✨ |
| 5 | Flatten a nested object to dot-keys | 🟡 Medium | ✨ |
| 6 | get(obj, "a.b.c") — safe nested path getter | 🟡 Medium | ✨ |
| 7 | Merge two objects deeply (deep merge) | 🔴 Hard | ✨ |

### 🔧 Functions, Closures & Currying (11)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | Function exercises (Do_some_coding/L05) | 🟢 Easy | 📁 |
| 2 | sum(...args) — variadic sum | 🟢 Easy | 📁 |
| 3 | curry(fn) — generic currying | 🟡 Medium | 📁 |
| 4 | compose(...fns) — right-to-left composition | 🟡 Medium | 📁 |
| 5 | pipe(...fns) — left-to-right composition | 🟡 Medium | ✨ |
| 6 | once(fn) — run a function at most once | 🟡 Medium | ✨ |
| 7 | memoize(fn) — cache results by args | 🟡 Medium | ✨ |
| 8 | debounce(fn, ms) — with leading/trailing option | 🟡 Medium | 📁 |
| 9 | throttle(fn, ms) | 🟡 Medium | 📁 |
| 10 | Counter factory using closures (private state) | 🟡 Medium | ✨ |
| 11 | Infinite curry: add(1)(2)(3)…() → sum | 🔴 Hard | ✨ |

### 🧮 Higher-order / functional (polyfills) (6)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | customMap — Array.prototype.map polyfill | 🟡 Medium | 📁 |
| 2 | customFilter — filter polyfill | 🟡 Medium | 📁 |
| 3 | customReduce — reduce polyfill (handle no initial value) | 🟡 Medium | 📁 |
| 4 | customForEach / customSome / customEvery | 🟡 Medium | ✨ |
| 5 | Array.prototype.myFlat polyfill | 🟡 Medium | ✨ |
| 6 | Array.prototype.last() — return last element | 🟢 Easy | 📁 |

### 🔁 Recursion (5)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | Factorial & Fibonacci (recursive + memoized) | 🟢 Easy | ✨ |
| 2 | Sum of all numbers in a nested array | 🟡 Medium | ✨ |
| 3 | power(base, exp) recursively | 🟡 Medium | ✨ |
| 4 | Generate all permutations of a string | 🟡 Medium | ✨ |
| 5 | JSON-stringify a value recursively (mini version) | 🔴 Hard | ✨ |

### ⏳ Async, Promises & the Event Loop (11)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | delay(ms) — promisified setTimeout | 🟢 Easy | ✨ |
| 2 | addAsync chain — .then(addAsync).then(addAsync) | 🟡 Medium | 📁 |
| 3 | retry(fn, retries) — retry a failing promise | 🟡 Medium | 📁 |
| 4 | withTimeout(promise, ms) — Promise.race timeout | 🟡 Medium | 📁 |
| 5 | promisePool(tasks, limit) — concurrency limit | 🔴 Hard | 📁 |
| 6 | Promise.all polyfill | 🟡 Medium | ✨ |
| 7 | Promise.allSettled polyfill | 🟡 Medium | ✨ |
| 8 | Promise.race / Promise.any polyfills | 🟡 Medium | ✨ |
| 9 | Run async tasks in series then in parallel (compare) | 🟡 Medium | ✨ |
| 10 | Async / API exercises (Do_some_coding/L11, L12) | 🟡 Medium | 📁 |
| 11 | Cancellable fetch with AbortController | 🔴 Hard | ✨ |

### 🏛️ this / call-apply-bind / prototypes / OOP (9)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | call / apply / bind practice | 🟡 Medium | 📁 |
| 2 | myBind — Function.prototype.bind polyfill | 🟡 Medium | 📁 |
| 3 | myCall & myApply polyfills | 🟡 Medium | ✨ |
| 4 | myNew — recreate the new operator | 🔴 Hard | 📁 |
| 5 | Prototype inheritance — Animal → Dog | 🟡 Medium | 📁 |
| 6 | OOP exercises (Do_some_coding/L14) | 🟡 Medium | 📁 |
| 7 | Build a Stack and a Queue class | 🟡 Medium | ✨ |
| 8 | Build an EventEmitter (on / off / emit) | 🟡 Medium | ✨ |
| 9 | Build an LRU cache class (Map-based) | 🔴 Hard | ✨ |

### 🌳 DOM & BOM (browser) (7)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | DOM exercises (Do_some_coding/L09) | 🟢 Easy | 📁 |
| 2 | BOM exercises (Do_some_coding/L10) | 🟢 Easy | 📁 |
| 3 | To-do list: add / delete / toggle (event delegation) | 🟡 Medium | ✨ |
| 4 | Live search filter over a list | 🟡 Medium | ✨ |
| 5 | Star-rating widget | 🟡 Medium | ✨ |
| 6 | Accordion / tabs from scratch | 🟡 Medium | ✨ |
| 7 | Debounced search box hitting a (mock) API | 🔴 Hard | ✨ |

### ⭐ Interview classics / utilities (6)

| # | Problem | Difficulty | Source |
|---|---------|-----------|--------|
| 1 | Implement lodash.get / lodash.cloneDeep (mini) | 🟡 Medium | ✨ |
| 2 | Deep flattenObject / unflattenObject | 🟡 Medium | ✨ |
| 3 | Format a number with commas (1234567 → "1,234,567") | 🟡 Medium | ✨ |
| 4 | Implement a JSON.parse-style parser (mini) | 🟡 Medium | ✨ |
| 5 | Build a tiny Promise from scratch (MyPromise) | 🔴 Hard | ✨ |
| 6 | Implement an Array.reduce-based pipeline runner | 🔴 Hard | ✨ |

---

## 🧩 Output-Prediction Quiz Bank

All **87 quiz questions** that power the revision modes, grouped by topic. Each shows the snippet, the expected output, and why. *(Spoiler: answers are revealed below each snippet — try to predict before reading.)*

### ⬆️ Hoisting (5)

#### 1. Hoisting — 🟢 Easy

```js
console.log(a);
var a = 5;
```

**Output:** `undefined`

**Why:** var declaration is hoisted, but the assignment is not.

<details><summary>Deep dive</summary>

During compilation JS hoists `var a` and auto-initializes it to `undefined`. The line `a = 5` stays where it is and runs **after** the log. So at `console.log(a)`, `a` exists but holds undefined. With let/const this would throw (TDZ).

</details>

#### 2. Hoisting — 🟡 Medium

```js
greet();
function greet() { console.log("Hello"); }
var greet = function () { console.log("Hi"); };
```

**Output:** `Hello`

**Why:** Function declarations are hoisted whole; the var assignment runs later.

<details><summary>Deep dive</summary>

The function **declaration** is hoisted with its full body, so `greet` is callable on line 1 → 'Hello'. The `var greet = function(){}` only hoists the declaration; its reassignment to the 'Hi' function happens **after** the call.

</details>

#### 3. Hoisting — 🔴 Hard

```js
console.log(foo);
var foo = "bar";
function foo() { console.log("foo function"); }
```

**Output:** `[Function: foo]`

**Why:** Function declaration wins hoisting over the var declaration.

<details><summary>Deep dive</summary>

Both are hoisted, but a function declaration is hoisted with its body and beats a same-named `var` (the var declaration is redundant at hoist time). So at the log, `foo` is the function. The assignment `foo='bar'` runs later; logging after it prints 'bar'.

</details>

#### 4. Hoisting — 🟡 Medium

```js
var x = 10;
function example() {
  console.log(x);
  var x = 20;
}
example();
```

**Output:** `undefined`

**Why:** Local var x shadows the global and is undefined at log time.

<details><summary>Deep dive</summary>

Inside `example`, `var x` is hoisted to the top, creating a local that shadows the global x=10. At the log it's declared but not yet assigned 20 → undefined.

</details>

#### 5. Hoisting — 🔴 Hard

```js
var a = 1;
function outer() {
  console.log(a);
  var a = 2;
  function inner() { console.log(a); }
  inner();
}
outer();
```

**Output:** `undefined 2`

**Why:** Local a is hoisted (undefined), then set to 2 before inner runs.

<details><summary>Deep dive</summary>

`outer` has its own hoisted `var a` (undefined), shadowing global a=1 → first log undefined. Then a=2. `inner` closes over outer's a and runs after the assignment → 2.

</details>

### ⛔ TDZ & let/const (3)

#### 1. TDZ — 🟢 Easy

```js
console.log(c);
let c = 20;
```

**Output:** `ReferenceError`

**Why:** let is hoisted but lives in the Temporal Dead Zone until declared.

<details><summary>Deep dive</summary>

`let c` is hoisted but left uninitialized in the TDZ. Any access before the declaration throws **ReferenceError: Cannot access 'c' before initialization** — unlike var, which would print undefined.

</details>

#### 2. TDZ — 🟢 Easy

```js
let y = 10;
function example2() {
  console.log(y);
  let y = 20;
}
example2();
```

**Output:** `ReferenceError`

**Why:** Local let y is in the TDZ, shadowing the outer y.

<details><summary>Deep dive</summary>

The inner `let y` creates a block-scoped local that shadows the outer y for the whole function. Because of the TDZ, the log above its declaration throws — it does NOT fall back to the outer y=10.

</details>

#### 3. Scope — 🟢 Easy

```js
{
  let a = 10;
}
console.log(a);
```

**Output:** `ReferenceError`

**Why:** let is block-scoped — it doesn't exist outside its { } block.

<details><summary>Deep dive</summary>

`let` is scoped to the nearest block. After the block ends, `a` was never declared in the outer scope, so accessing it throws ReferenceError. With `var` it would leak out and print 10.

</details>

### 🔭 Scope (1)

#### 1. Scope Leak — 🔴 Hard

```js
function foo() {
  let x = (y = 0);
  x++;
  y++;
  return x;
}
console.log(foo(), typeof x, typeof y);
```

**Output:** `1 undefined number`

**Why:** x is local (let); y leaks to global because it was never declared.

<details><summary>Deep dive</summary>

`y = 0` runs first with no declaration keyword → implicit **global** (non-strict). `x` is local. foo() returns 1. Outside: `x` doesn't exist → 'undefined'; `y` is a global number → 'number'.

</details>

### 🔒 Closures (3)

#### 1. Closures — 🟡 Medium

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 1000);
}
```

**Output:** `3 3 3`

**Why:** var is function-scoped — one shared i, read after the loop finishes.

<details><summary>Deep dive</summary>

There's one `i` (var isn't block-scoped). All callbacks close over it. setTimeout is async, so the loop finishes first (i becomes 3), then each callback reads 3. Fix: `let i` or an IIFE.

</details>

#### 2. Closures — 🟢 Easy

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
```

**Output:** `0 1 2`

**Why:** let creates a fresh binding each iteration.

<details><summary>Deep dive</summary>

`let` makes a new `i` per iteration and copies the value forward, so each callback closes over its own i (0,1,2).

</details>

#### 3. Closures — 🟡 Medium

```js
function makeCounter() {
  let count = 0;
  return function () { count++; console.log(count); };
}
const c1 = makeCounter();
const c2 = makeCounter();
c1();
c1();
c2();
```

**Output:** `1 2 1`

**Why:** Each call to makeCounter creates a fresh, private count.

<details><summary>Deep dive</summary>

Every `makeCounter()` call makes a new `count` captured by the returned closure. c1 and c2 are independent → c1:1,2 and c2:1. Classic data-privacy pattern.

</details>

### 👉 The 'this' keyword (6)

#### 1. this keyword — 🟡 Medium

```js
const obj = {
  name: "Alice",
  regularFn: function () { console.log(this.name); },
  arrowFn: () => { console.log(this.name); }
};
obj.regularFn();
obj.arrowFn();
```

**Output:** `Alice undefined`

**Why:** Regular method: this = obj. Arrow: this = enclosing scope.

<details><summary>Deep dive</summary>

`regularFn`'s this is the object before the dot → obj → 'Alice'. The arrow has no own this; it captures the surrounding (module/global) scope whose .name is undefined.

</details>

#### 2. this + setTimeout — 🟡 Medium

```js
const person = {
  name: "Abhi",
  greet: function () {
    setTimeout(function () {
      console.log("Hello, " + this.name);
    }, 1000);
  }
};
person.greet();
```

**Output:** `Hello, undefined`

**Why:** The setTimeout callback is a plain function → this is not person.

<details><summary>Deep dive</summary>

`person.greet()` sets this=person inside greet, but the inner function is called by the timer as a plain function → this is global/undefined → this.name undefined. Fix: arrow callback or .bind(this).

</details>

#### 3. this nesting — 🟡 Medium

```js
const obj = {
  name: "Abhi",
  getName: function () {
    return {
      name: "Inner",
      print: function () { console.log(this.name); }
    };
  }
};
obj.getName().print();
```

**Output:** `Inner`

**Why:** this is set by the call site: the inner object calls print.

<details><summary>Deep dive</summary>

`obj.getName()` returns the inner object; `.print()` is called on it, so this is the inner object → 'Inner'. The outer name is irrelevant — what matters is the object before the dot.

</details>

#### 4. this + forEach — 🟡 Medium

```js
const team = {
  name: "Avengers",
  members: ["Iron Man", "Thor"],
  printMembers() {
    this.members.forEach(function(m) {
      console.log(m + " is in " + this.name);
    });
  }
};
team.printMembers();
```

**Output:** `Iron Man is in undefined Thor is in undefined`

**Why:** forEach's regular-function callback loses the this binding.

<details><summary>Deep dive</summary>

printMembers runs with this=team, so this.members works. But the forEach callback is a plain function with no this context → this.name undefined. Fix: arrow callback, forEach's thisArg, or bind.

</details>

#### 5. var + this + setTimeout — 🔴 Hard

```js
const person = {
  name: "Abhi",
  greetMany: function () {
    for (var i = 1; i <= 3; i++) {
      setTimeout(function () {
        console.log("Hello " + this.name + " " + i);
      }, i * 1000);
    }
  }
};
person.greetMany();
```

**Output:** `Hello undefined 4 Hello undefined 4 Hello undefined 4`

**Why:** var i is shared (→4) AND the callback loses this.

<details><summary>Deep dive</summary>

Two bugs: (1) `var i` is shared; by fire time i=4. (2) the plain callback's this is global → this.name undefined. Fix both with `let i` and an arrow callback → 'Hello Abhi 1/2/3'.

</details>

#### 6. this + arrow method — 🟡 Medium

```js
const Car = {
  country: "india",
  addUser: (first, mid, end) => {
    this.first = first; this.mid = mid; this.end = end;
  },
  showUser: () => {
    console.log(this.first + " " + this.mid + " " + this.end + " " + this.country);
  }
};
Car.addUser("abhishek", "prasad", "seth");
Car.showUser();
```

**Output:** `abhishek prasad seth undefined`

**Why:** Arrow methods don't bind this to Car; country lives on Car, not the outer scope.

<details><summary>Deep dive</summary>

Both arrows capture this = the surrounding scope, NOT Car. addUser writes first/mid/end onto that outer object and showUser reads them back from the same object → they print. But `country` is on Car, which this never points to → undefined. Fix: method shorthand.

</details>

### 🔁 Event Loop (3)

#### 1. Event Loop — 🟡 Medium

```js
console.log("start");
setTimeout(() => console.log("timeout"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("end");
```

**Output:** `start end promise timeout`

**Why:** Sync code → microtasks → macrotasks.

<details><summary>Deep dive</summary>

start & end are sync. `.then` is a microtask; `setTimeout` a macrotask. After the stack empties, all microtasks (promise) run before any macrotask (timeout).

</details>

#### 2. Event Loop — 🟡 Medium

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve("3").then(console.log);
console.log("4");
```

**Output:** `1 4 3 2`

**Why:** Sync (1,4) → microtask (3) → macrotask (2).

<details><summary>Deep dive</summary>

1 and 4 are synchronous. The resolved promise's then is a microtask (3); setTimeout is a macrotask (2). Microtasks beat macrotasks → 1,4,3,2.

</details>

#### 3. Event Loop — 🟢 Easy

```js
Promise.resolve().then(() => console.log(1));
console.log(2);
```

**Output:** `2 1`

**Why:** Synchronous code runs before any microtask.

<details><summary>Deep dive</summary>

`console.log(2)` is synchronous and runs immediately. The `.then` callback is a microtask that only runs after the current synchronous code finishes → 2 then 1.

</details>

### ⏳ Async / Await (6)

#### 1. Async/Await — 🟡 Medium

```js
async function test() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}
console.log("3");
test();
console.log("4");
```

**Output:** `3 1 4 2`

**Why:** Code after await is deferred to a microtask.

<details><summary>Deep dive</summary>

3 logs. test() runs to the await: logs 1, then suspends, scheduling '2' as a microtask. Control returns → 4. Stack empties → microtask → 2.

</details>

#### 2. Async/Await — 🔴 Hard

```js
async function foo() {
  console.log("A");
  await console.log("B");
  console.log("C");
}
console.log("Start");
foo();
console.log("End");
```

**Output:** `Start A B End C`

**Why:** await evaluates its expression immediately, then defers the rest.

<details><summary>Deep dive</summary>

Start logs. foo() logs A, then evaluates the expression after await — `console.log('B')` runs NOW. The continuation (C) is deferred to a microtask. Control returns → End. Then microtask → C.

</details>

#### 3. Async/Await — 🟡 Medium

```js
async function chain() {
  await Promise.resolve();
  console.log("After await");
}
console.log("Before");
chain();
console.log("After");
```

**Output:** `Before After After await`

**Why:** await suspends the async fn; the rest runs as a microtask.

<details><summary>Deep dive</summary>

Before logs. chain() hits await and suspends, scheduling its continuation. Sync code continues → After. Stack empties → microtask → After await.

</details>

#### 4. Async/Await — 🟢 Easy

```js
async function foo() { return 1; }
foo().then(console.log);
```

**Output:** `1`

**Why:** async functions auto-wrap return values in a resolved promise.

<details><summary>Deep dive</summary>

An async function returns a Promise; `return 1` resolves it with 1, so .then receives 1. Same as `Promise.resolve(1).then(console.log)`.

</details>

#### 5. Async/Await — 🟢 Easy

```js
async function bar() { throw new Error("Oops!"); }
bar().catch(err => console.log(err.message));
```

**Output:** `Oops!`

**Why:** A throw inside async rejects the returned promise.

<details><summary>Deep dive</summary>

Throwing inside async rejects the returned promise rather than crashing synchronously. .catch gets the Error; err.message is 'Oops!'.

</details>

#### 6. Async/Await — 🟡 Medium

```js
async function example() {
  await Promise.reject("Oops");
  console.log("After reject");
}
example().catch((err) => console.log("Caught:", err));
```

**Output:** `Caught: Oops`

**Why:** A rejected await throws out of the function (no inner try/catch).

<details><summary>Deep dive</summary>

`await Promise.reject('Oops')` acts like a throw; with no try/catch it propagates out, skipping 'After reject', and rejects example()'s promise → outer .catch gets 'Oops'.

</details>

### 🤝 Promises (5)

#### 1. Promises — 🟡 Medium

```js
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);
const p3 = Promise.reject("Error!");
Promise.all([p1, p2, p3])
  .then((res) => console.log("All:", res))
  .catch((err) => console.log("Caught:", err));
```

**Output:** `Caught: Error!`

**Why:** Promise.all rejects immediately if ANY input rejects.

<details><summary>Deep dive</summary>

`Promise.all` is fail-fast: it rejects the moment any promise rejects, discarding the others' results. p3 rejects → .catch runs with 'Error!'. Use `allSettled` to keep every outcome.

</details>

#### 2. Promises — 🟢 Easy

```js
const fast = new Promise((res) => setTimeout(() => res("fast"), 100));
const slow = new Promise((res) => setTimeout(() => res("slow"), 500));
Promise.race([fast, slow]).then((val) => console.log("Winner:", val));
```

**Output:** `Winner: fast`

**Why:** race settles with whichever promise settles first.

<details><summary>Deep dive</summary>

`Promise.race` adopts the first promise to settle (resolve or reject). fast resolves first (100ms) → 'fast'.

</details>

#### 3. Promise Chain — 🟡 Medium

```js
Promise.resolve(1)
  .then((val) => { console.log(val); return val + 1; })
  .then((val) => { console.log(val); throw new Error("Something went wrong"); })
  .then(() => { console.log("This won't run"); })
  .catch((err) => { console.log("Caught:", err.message); });
```

**Output:** `1 2 Caught: Something went wrong`

**Why:** A thrown error skips later .then()s and jumps to .catch.

<details><summary>Deep dive</summary>

Each .then passes its return to the next: logs 1 (returns 2), logs 2, then throws. The throw skips every later .then and lands on .catch → 'Caught: Something went wrong'.

</details>

#### 4. Promise chaining — 🟡 Medium

```js
const addAsync = (x) =>
  new Promise(r => setTimeout(() => r(x + 1), 100));

addAsync(1)
  .then(addAsync)
  .then(addAsync)
  .then(console.log);
```

**Output:** `4`

**Why:** Each .then feeds the resolved value into addAsync (+1 three times).

<details><summary>Deep dive</summary>

addAsync(1)→2. Passing the bare reference `.then(addAsync)` feeds the resolved value as the next arg: 2→3→4 → console.log(4). Returning a promise makes the chain wait for it.

</details>

#### 5. Promises — 🔴 Hard

```js
Promise.allSettled([
  Promise.resolve(1),
  Promise.reject("x")
]).then(r => console.log(r.map(o => o.status)));
```

**Output:** `['fulfilled', 'rejected']`

**Why:** allSettled never rejects; it reports each outcome's status.

<details><summary>Deep dive</summary>

`Promise.allSettled` waits for all to settle and resolves with an array of `{status, value|reason}` objects — never rejecting. Mapping `.status` gives ['fulfilled','rejected'].

</details>

### 🎭 Type Coercion (9)

#### 1. Type Coercion — 🟡 Medium

```js
console.log([] + []);
```

**Output:** `""`

**Why:** Arrays coerce to strings for +, both empty → ''.

<details><summary>Deep dive</summary>

`+` with non-numbers concatenates strings. `[].toString()` is '' → '' + '' = '' (empty string).

</details>

#### 2. Type Coercion — 🟡 Medium

```js
console.log([] + {});
```

**Output:** `[object Object]`

**Why:** [] → '' and {} → '[object Object]'.

<details><summary>Deep dive</summary>

Both convert to strings: [] → '' and the object → '[object Object]'. (Trap: `{} + []` at the START of a statement is 0, because there {} is a block — inside console.log it stays an object.)

</details>

#### 3. Type Coercion — 🔴 Hard

```js
console.log([] == ![]);
```

**Output:** `true`

**Why:** ![] → false → 0, and [] → '' → 0, so 0 == 0.

<details><summary>Deep dive</summary>

`![]` → false. `[] == false` → boolean to number → `[] == 0` → array to primitive '' → Number('')=0 → `0 == 0` → true. Use === to avoid all of it.

</details>

#### 4. Type Coercion — 🟢 Easy

```js
console.log(1 + "2" + 3);
```

**Output:** `"123"`

**Why:** Once a string appears, + concatenates left-to-right.

<details><summary>Deep dive</summary>

`1 + '2'` → '12' (string concat), then `'12' + 3` → '123'. Evaluation is left-to-right.

</details>

#### 5. Type Coercion — 🟡 Medium

```js
console.log(1 + 2 + "3");
```

**Output:** `"33"`

**Why:** Numbers add first, then concatenation kicks in.

<details><summary>Deep dive</summary>

Left-to-right: `1 + 2` → 3 (both numbers), then `3 + '3'` → '33' (string). Contrast with `1 + '2' + 3` → '123'.

</details>

#### 6. Type Coercion — 🟡 Medium

```js
console.log("5" - 2, "5" + 2);
```

**Output:** `3 "52"`

**Why:** - forces numbers; + concatenates with a string.

<details><summary>Deep dive</summary>

`'5' - 2` → minus coerces to numbers → 3. `'5' + 2` → plus with a string concatenates → '52'. The operator decides, not the operands.

</details>

#### 7. Type Coercion — 🔴 Hard

```js
console.log(true + true + true);
```

**Output:** `3`

**Why:** Booleans coerce to numbers: true → 1.

<details><summary>Deep dive</summary>

With `+` and no strings, booleans become numbers: `true → 1`. So 1 + 1 + 1 = 3. (`false → 0`.)

</details>

#### 8. Type Coercion — 🔴 Hard

```js
console.log(null + 1, undefined + 1);
```

**Output:** `1 NaN`

**Why:** null coerces to 0; undefined coerces to NaN.

<details><summary>Deep dive</summary>

In numeric context `null → 0` so null+1 = 1. But `undefined → NaN` so undefined+1 = NaN (any arithmetic with NaN is NaN).

</details>

#### 9. Type Coercion — 🔴 Hard

```js
console.log(null == undefined, null == 0, "" == 0);
```

**Output:** `true false true`

**Why:** null == undefined only; null doesn't coerce to 0; '' does.

<details><summary>Deep dive</summary>

`null == undefined` is a special true. `null == 0` is false — null only loosely-equals undefined/null, never numbers. `'' == 0` → '' coerces to 0 → true.

</details>

### ➗ Operators (4)

#### 1. Logical Operators — 🟡 Medium

```js
function sayHi() { return "Hi"; }
const result = null && sayHi() || "Default";
console.log(result);
```

**Output:** `Default`

**Why:** null is falsy → && short-circuits; || returns the fallback.

<details><summary>Deep dive</summary>

`&&` binds tighter: `(null && sayHi()) || 'Default'`. null && … short-circuits to null (sayHi never runs). null || 'Default' → 'Default'.

</details>

#### 2. Operators — 🔴 Hard

```js
console.log(3 > 2 > 1);
```

**Output:** `false`

**Why:** Comparisons chain left-to-right; true coerces to 1.

<details><summary>Deep dive</summary>

`3 > 2` → true. Then `true > 1` → true coerces to 1 → `1 > 1` → false.

</details>

#### 3. Operators — 🟡 Medium

```js
let x = (1, 2, 3);
console.log(x);
```

**Output:** `3`

**Why:** The comma operator evaluates all and returns the last.

<details><summary>Deep dive</summary>

The comma operator evaluates each operand left-to-right and yields the **last** one. So x = 3. (Different from array `[1,2,3]`.)

</details>

#### 4. Operators — 🔴 Hard

```js
console.log("b" + "a" + + "a" + "a");
```

**Output:** `"baNaNa"`

**Why:** Unary + on 'a' gives NaN, which stringifies to 'NaN'.

<details><summary>Deep dive</summary>

`+ 'a'` (unary plus) tries to numberify 'a' → NaN. So: 'b'+'a' = 'ba'; 'ba' + NaN = 'baNaN'; + 'a' = 'baNaNa'. A famous one.

</details>

### 🏷️ Types & typeof (4)

#### 1. typeof — 🟢 Easy

```js
console.log(typeof foo);
var foo = "hello";
console.log(typeof foo);
```

**Output:** `undefined string`

**Why:** Hoisted var is undefined first, then a string.

<details><summary>Deep dive</summary>

`var foo` hoists as undefined → first typeof 'undefined'. After foo='hello' → 'string'. typeof never throws.

</details>

#### 2. typeof — 🟡 Medium

```js
console.log(typeof null, typeof NaN, typeof []);
```

**Output:** `"object" "number" "object"`

**Why:** Classic typeof quirks.

<details><summary>Deep dive</summary>

`typeof null` → 'object' (historic bug). `typeof NaN` → 'number' (NaN is a numeric value). `typeof []` → 'object' (use Array.isArray to detect arrays).

</details>

#### 3. typeof — 🔴 Hard

```js
console.log(typeof typeof 1);
```

**Output:** `"string"`

**Why:** typeof always returns a string, so typeof of that is 'string'.

<details><summary>Deep dive</summary>

`typeof 1` → 'number' (a string). `typeof 'number'` → 'string'. So `typeof typeof anything` is always 'string'.

</details>

#### 4. types — 🟡 Medium

```js
console.log(0 === -0, Object.is(0, -0));
```

**Output:** `true false`

**Why:** === treats 0 and -0 as equal; Object.is distinguishes them.

<details><summary>Deep dive</summary>

`0 === -0` → true (the === algorithm). But `Object.is(0, -0)` → false — Object.is also separates NaN from NaN (Object.is(NaN,NaN) is true).

</details>

### 📚 Arrays (7)

#### 1. Array Methods — 🟢 Easy

```js
const arr = [1,2,3,4,5,6];
console.log(arr.slice(1,4));
console.log(arr);
```

**Output:** `[2,3,4] [1,2,3,4,5,6]`

**Why:** slice is non-mutating; end index is exclusive.

<details><summary>Deep dive</summary>

`slice(1,4)` copies indices 1,2,3 → [2,3,4] and does NOT modify the original → [1,2,3,4,5,6].

</details>

#### 2. Array Methods — 🟡 Medium

```js
const arr = [1,2,3,4,5,6];
console.log(arr.splice(1,4));
console.log(arr);
```

**Output:** `[2,3,4,5] [1,6]`

**Why:** splice mutates; second arg is a COUNT, not an end index.

<details><summary>Deep dive</summary>

`splice(1,4)` removes 4 items from index 1 → returns [2,3,4,5] and mutates the original to [1,6]. The 2nd arg is a count, not an end index.

</details>

#### 3. Array Methods — 🔴 Hard

```js
console.log([1, 2, 3].map(parseInt));
```

**Output:** `[1, NaN, NaN]`

**Why:** map passes (value, index); parseInt reads index as the radix.

<details><summary>Deep dive</summary>

map calls `parseInt(value, index)`: parseInt('1',0) → radix 0 treated as 10 → 1; parseInt('2',1) → radix 1 invalid → NaN; parseInt('3',2) → '3' invalid in base 2 → NaN.

</details>

#### 4. Array Sort — 🔴 Hard

```js
console.log([10, 1, 2, 21].sort());
```

**Output:** `[1, 10, 2, 21]`

**Why:** Default sort compares elements as strings.

<details><summary>Deep dive</summary>

With no comparator, sort converts to strings and compares lexicographically: '1' a-b)`.

</details>

#### 5. Array Sort — 🟡 Medium

```js
const months = ["March", "Jan", "Feb", "Dec"];
months.sort((a, b) =>
  new Date(`${a} 1, 2000`) - new Date(`${b} 1, 2000`)
);
console.log(months);
```

**Output:** `['Jan','Feb','March','Dec']`

**Why:** Comparator sorts by parsed calendar date, mutating in place.

<details><summary>Deep dive</summary>

Each month parses to a Date; subtracting Dates coerces to numeric timestamps → a numeric comparator. sort orders chronologically and mutates months → ['Jan','Feb','March','Dec'].

</details>

#### 6. Sparse Arrays — 🔴 Hard

```js
const arr = [,,];
console.log(arr.length);
console.log(arr[0]);
console.log(0 in arr);
```

**Output:** `2 undefined false`

**Why:** Holes count toward length, read as undefined, but aren't real keys.

<details><summary>Deep dive</summary>

`[,,]` has two holes (trailing comma ignored) → length 2. Reading a hole gives undefined, but `0 in arr` is false because the index was never actually assigned.

</details>

#### 7. Array Methods — 🟡 Medium

```js
const a = [1, 2, 3, 4, 5];
a.length = 2;
console.log(a);
```

**Output:** `[1, 2]`

**Why:** Setting length shorter truncates the array.

<details><summary>Deep dive</summary>

Assigning a smaller `length` removes the trailing elements in place → [1,2]. Setting a larger length would add holes.

</details>

### 🧱 Objects & Destructuring (5)

#### 1. Reference vs Value — 🟡 Medium

```js
const a = {};
const b = {};
const map = new Map();
map.set(a, "first");
map.set(b, "second");
console.log(map.get({}));
```

**Output:** `undefined`

**Why:** Objects are compared by reference, not shape.

<details><summary>Deep dive</summary>

Map object-keys compare by reference. The fresh `{}` in get is a new reference, different from a and b → no match → undefined.

</details>

#### 2. Objects — 🟡 Medium

```js
const { a = 1, b = 2 } = { a: 5, b: undefined };
console.log(a, b);
```

**Output:** `5 2`

**Why:** Defaults fire only when the value is undefined.

<details><summary>Deep dive</summary>

a is 5 (present). b is explicitly undefined, so its default 2 applies. Defaults trigger ONLY for undefined — not null, 0, or ''.

</details>

#### 3. Objects — 🟡 Medium

```js
console.log({ ...{ a: 1, b: 2 }, ...{ b: 3 } });
```

**Output:** `{a:1, b:3}`

**Why:** Later spread properties overwrite earlier ones.

<details><summary>Deep dive</summary>

Spreading copies own enumerable props left-to-right; the second `b:3` overwrites the first `b:2` → {a:1, b:3}.

</details>

#### 4. Objects — 🟡 Medium

```js
const o = Object.freeze({ a: 1 });
o.a = 2;
console.log(o.a);
```

**Output:** `1`

**Why:** Object.freeze blocks writes (silently in non-strict mode).

<details><summary>Deep dive</summary>

`Object.freeze` makes properties non-writable. The assignment is silently ignored (non-strict) — or throws in strict mode. o.a stays 1. Note freeze is shallow.

</details>

#### 5. new keyword — 🟡 Medium

```js
function Vehicle(model, color) {
  this.model = model;
  this.color = color;
}
var car = Vehicle("Honda", "white");
console.log(car);
```

**Output:** `undefined`

**Why:** Called without new, the constructor returns nothing.

<details><summary>Deep dive</summary>

Without `new` it's a plain call with no return → car is undefined (and props leak to global in non-strict mode). With new, this is a fresh object that's returned automatically.

</details>

### 🧬 Prototypes (2)

#### 1. Prototypes — 🟡 Medium

```js
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () {
  return this.name + " makes a sound.";
};
function Dog(name) { Animal.call(this, name); }
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () {
  return this.name + " barks.";
};
const d = new Dog("Spike");
console.log(d.speak());
console.log(d instanceof Dog, d instanceof Animal);
```

**Output:** `Spike barks. true true`

**Why:** Dog overrides speak; the prototype chain links Dog → Animal.

<details><summary>Deep dive</summary>

new Dog runs Animal.call(this,name). d.speak finds Dog.prototype.speak first → 'Spike barks.'. instanceof walks the chain d→Dog.prototype→Animal.prototype → both true.

</details>

#### 2. Prototypes — 🔴 Hard

```js
const parent = { greet() { return "hi"; } };
const child = Object.create(parent);
child.greet = function () { return "hello"; };
console.log(child.greet(), Object.getPrototypeOf(child).greet());
```

**Output:** `hello hi`

**Why:** Own property shadows the inherited one; the prototype still has the original.

<details><summary>Deep dive</summary>

`child.greet` is an own method → 'hello'. `Object.getPrototypeOf(child)` is `parent`, whose greet returns 'hi'. The own property shadows but doesn't replace the inherited one.

</details>

### 🔧 Functions (7)

#### 1. Function.length — 🟢 Easy

```js
function add(a, b, c, d) { return a + b + c + d; }
console.log(add.length);
```

**Output:** `4`

**Why:** Function.length = number of declared parameters.

<details><summary>Deep dive</summary>

`fn.length` counts params before the first default/rest param. All four are plain → 4. (arguments.length is how many were actually passed.)

</details>

#### 2. Functions — 🟡 Medium

```js
function add(a, b, c) { return a + b + c; }
const curry = (fn) =>
  function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...next) => curried(...args, ...next);
  };
console.log(curry(add)(1)(2)(3));
```

**Output:** `6`

**Why:** Collects args until it has fn.length (3), then calls add.

<details><summary>Deep dive</summary>

fn.length is 3. Each call appends args; while fewer than 3 it returns another collector. After (1)(2)(3) it has [1,2,3] → add(1,2,3) → 6. Also works as (1,2)(3).

</details>

#### 3. Function Composition — 🔴 Hard

```js
const add2 = x => x + 2;
const double = x => x * 2;
const compose = (...fns) =>
  x => fns.reduceRight((acc, fn) => fn(acc), x);
const composed = compose(double, add2, add2);
console.log(composed(5));
```

**Output:** `18`

**Why:** compose runs right-to-left: add2, add2, then double.

<details><summary>Deep dive</summary>

reduceRight applies functions right-to-left: 5 → add2 → 7 → add2 → 9 → double → 18. Forgetting the second add2 gives the wrong answer 14.

</details>

#### 4. Named Func Expr — 🔴 Hard

```js
var y = 1;
if (function f(){}) {
  y += typeof f;
}
console.log(y);
```

**Output:** `1undefined`

**Why:** A named function expression's name isn't visible outside it.

<details><summary>Deep dive</summary>

The condition is a (truthy) function expression, so the block runs. But the name `f` only exists inside that function's body → `typeof f` is 'undefined'. Then 1 + 'undefined' → '1undefined'.

</details>

#### 5. ASI — 🟡 Medium

```js
function foo2() {
  return
  {
    message: "Hello World"
  }
}
console.log(foo2());
```

**Output:** `undefined`

**Why:** Automatic Semicolon Insertion adds ; right after return.

<details><summary>Deep dive</summary>

ASI inserts a semicolon after a `return` followed by a newline → `return;`. The object becomes dead code → returns undefined. Keep `{` on the same line as return.

</details>

#### 6. Functions — 🟡 Medium

```js
function f(a, b = a * 2) { return a + b; }
console.log(f(3), f(3, 10));
```

**Output:** `9 13`

**Why:** Default params can reference earlier params.

<details><summary>Deep dive</summary>

`f(3)`: b defaults to a*2 = 6 → 3+6 = 9. `f(3,10)`: b is provided (10) → 3+10 = 13. Defaults are evaluated at call time, left-to-right.

</details>

#### 7. Functions — 🔴 Hard

```js
const f = () => arguments;
function g() { return arguments.length; }
console.log(g(1, 2, 3));
```

**Output:** `3`

**Why:** Regular functions have arguments; arrows don't.

<details><summary>Deep dive</summary>

`g` is a regular function, so `arguments` holds all passed args → length 3. (An arrow like `f` has no own arguments — it would look up the enclosing scope and usually throw.)

</details>

### 🔂 Loops & Iteration (2)

#### 1. for-in vs for-of — 🟢 Easy

```js
const arr = [100, 200, 300, 400];
for (let key in arr) { console.log(key); }
```

**Output:** `0 1 2 3`

**Why:** for-in iterates KEYS (indices as strings).

<details><summary>Deep dive</summary>

for...in enumerates keys; for an array those are indices as strings '0','1','2','3' (not values, not from 1). Prefer for-of for values.

</details>

#### 2. for-in vs for-of — 🟢 Easy

```js
const arr = [100, 200, 300, 400];
for (let val of arr) { console.log(val); }
```

**Output:** `100 200 300 400`

**Why:** for-of iterates VALUES.

<details><summary>Deep dive</summary>

for...of uses the iterable protocol and yields the values in order — the right tool for arrays/strings/Maps/Sets.

</details>

### ❓ Optional / Nullish (3)

#### 1. Optional Chaining — 🟢 Easy

```js
const user = { name: "Alice", address: { city: "Delhi" } };
console.log(user.address?.city);
console.log(user.profile?.age);
```

**Output:** `Delhi undefined`

**Why:** ?. returns undefined instead of throwing when the left side is nullish.

<details><summary>Deep dive</summary>

address exists → 'Delhi'. profile is undefined, so `?.` short-circuits to undefined without throwing. Plain `user.profile.age` would throw.

</details>

#### 2. Nullish Coalescing — 🟡 Medium

```js
console.log(0 ?? 10);
console.log("" ?? "Empty");
```

**Output:** `0 ""`

**Why:** ?? only falls back on null/undefined — not on 0 or ''.

<details><summary>Deep dive</summary>

`??` returns the right side only when the left is null/undefined. 0 and '' are falsy but not nullish → kept. `||` would replace them.

</details>

#### 3. Optional + Nullish — 🟡 Medium

```js
const user = {
  name: "Ravi",
  address: { city: null },
  contact: { email: undefined }
};
console.log(user.address?.city ?? "Unknown City");
console.log(user.contact?.email ?? "Not Provided");
```

**Output:** `Unknown City | Not Provided`

**Why:** ?. reaches the values (they exist as null/undefined), then ?? supplies fallbacks.

<details><summary>Deep dive</summary>

address & contact exist, so ?. reads city (null) and email (undefined). Both are nullish → ?? returns the fallbacks 'Unknown City' and 'Not Provided'.

</details>

### 🔢 Numbers & Math (4)

#### 1. Floating Point — 🟢 Easy

```js
console.log(0.1 + 0.2 === 0.3);
```

**Output:** `false`

**Why:** Binary floating point can't represent 0.1/0.2/0.3 exactly.

<details><summary>Deep dive</summary>

IEEE-754 doubles store binary fractions; 0.1+0.2 = 0.30000000000000004 ≠ 0.3. Compare with a tolerance like Number.EPSILON.

</details>

#### 2. Numbers — 🟡 Medium

```js
console.log(10 / 0, 0 / 0, -10 / 0);
```

**Output:** `Infinity NaN -Infinity`

**Why:** Division by zero gives Infinity; 0/0 is NaN.

<details><summary>Deep dive</summary>

JS numbers include Infinity. `10/0 → Infinity`, `-10/0 → -Infinity`, but `0/0` is indeterminate → NaN.

</details>

#### 3. Numbers — 🔴 Hard

```js
console.log(Math.max(), Math.min());
```

**Output:** `-Infinity Infinity`

**Why:** With no args, max is -Infinity and min is Infinity.

<details><summary>Deep dive</summary>

They return the identity elements: `Math.max()` → -Infinity (any number beats it), `Math.min()` → Infinity. So an empty array via spread gives surprising results.

</details>

#### 4. Numbers — 🟡 Medium

```js
console.log(parseInt("10px"), Number("10px"), parseInt("px10"));
```

**Output:** `10 NaN NaN`

**Why:** parseInt reads leading digits; Number is all-or-nothing.

<details><summary>Deep dive</summary>

`parseInt('10px')` parses leading digits → 10. `Number('10px')` needs the whole string numeric → NaN. `parseInt('px10')` starts with a non-digit → NaN.

</details>

### 🔤 Strings (3)

#### 1. Strings — 🟢 Easy

```js
console.log("abc".slice(-2), "abcdef".slice(1, 3));
```

**Output:** `"bc" "bc"`

**Why:** Negative index counts from the end; end is exclusive.

<details><summary>Deep dive</summary>

`'abc'.slice(-2)` → last 2 chars → 'bc'. `'abcdef'.slice(1,3)` → indices 1,2 → 'bc' (end exclusive).

</details>

#### 2. Strings — 🟡 Medium

```js
console.log("5" * "2", "5" - "2", "5" + "2");
```

**Output:** `10 3 "52"`

**Why:** * and - coerce to numbers; + with strings concatenates.

<details><summary>Deep dive</summary>

`'5' * '2'` → 10 and `'5' - '2'` → 3 (numeric coercion), but `'5' + '2'` → '52' (concatenation).

</details>

#### 3. Strings — 🟡 Medium

```js
console.log([..."hi!"]);
```

**Output:** `['h', 'i', '!']`

**Why:** Spreading a string yields its characters.

<details><summary>Deep dive</summary>

Strings are iterable, so spread `[...'hi!']` produces an array of characters ['h','i','!'] (code-point aware).

</details>

### 🗂️ Map / Set / Symbol (3)

#### 1. Map / Set / Symbol — 🟢 Easy

```js
console.log([...new Set([1, 1, 2, 3, 3, 3])]);
```

**Output:** `[1, 2, 3]`

**Why:** Set keeps unique values; spread turns it back into an array.

<details><summary>Deep dive</summary>

A Set stores each value once. Spreading it back gives the unique values in insertion order → [1,2,3]. Common dedupe trick.

</details>

#### 2. Map / Set / Symbol — 🟡 Medium

```js
console.log(Symbol("id") === Symbol("id"));
```

**Output:** `false`

**Why:** Every Symbol is unique; the description is just a label.

<details><summary>Deep dive</summary>

`Symbol()` always creates a brand-new unique value. The 'id' string is only a description for debugging — two symbols with the same description are not equal.

</details>

#### 3. Map / Set / Symbol — 🔴 Hard

```js
const s = new Set([NaN, NaN, 0, -0]);
console.log(s.size);
```

**Output:** `2`

**Why:** Set uses SameValueZero: NaN equals NaN, and 0 equals -0.

<details><summary>Deep dive</summary>

Under SameValueZero (used by Set), `NaN` is treated as equal to itself (so only one NaN), and `0` and `-0` are the same → the set is {NaN, 0} → size 2.

</details>

### 📦 JSON (2)

#### 1. JSON — 🔴 Hard

```js
const result = JSON.stringify({
  a: undefined,
  b: () => {},
  c: Symbol()
});
console.log(result);
```

**Output:** `{}`

**Why:** undefined, functions, and symbols are dropped from objects.

<details><summary>Deep dive</summary>

JSON.stringify omits object properties whose values are undefined, functions, or symbols. All three qualify → every key is dropped → '{}'. (In an array they'd become null instead.)

</details>

#### 2. JSON — 🔴 Hard

```js
console.log(JSON.stringify([undefined, () => {}, Symbol(), 1]));
```

**Output:** `[null,null,null,1]`

**Why:** In arrays, non-serializable values become null (not dropped).

<details><summary>Deep dive</summary>

Array positions must be preserved, so undefined/functions/symbols serialize as `null` (unlike in objects, where the keys vanish). The number 1 stays.

</details>

---

## 🧠 How scoring & scheduling work

- Each question is a **card** with its own schedule. Answer it right and the gap before you see it
  again grows (~1 day → 3 → 8 → longer); answer it wrong and it resets to resurface today.
- A card is **Mastered** after two correct answers in a row.
- **Scoring:** ✅ correct = `10 × difficulty`, 🔶 partial = `5 × difficulty`, ❌ wrong/timeout = 0,
  💡 hint = −3, plus 🔥 streak bonuses (+5 at a 3-streak, +15 at 5 and every 5 after).

All data lives under the `jsDojoDB_v1` key in `localStorage`. Use **♻️ Reset** in the top bar to wipe it.

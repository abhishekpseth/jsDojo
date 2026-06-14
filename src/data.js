/* ============================================================
   JS OUTPUT DOJO — DATA
   Exposes: window.TOPICS, window.RULES, window.QUESTIONS
   ============================================================ */

/* ---------------- TOPICS ----------------
   id must match each question's `topic` and each RULES key. */
export const TOPICS = [
  { id: "hoisting",   name: "Hoisting",            icon: "⬆️" },
  { id: "tdz",        name: "TDZ & let/const",     icon: "⛔" },
  { id: "scope",      name: "Scope",               icon: "🔭" },
  { id: "closures",   name: "Closures",            icon: "🔒" },
  { id: "this",       name: "The 'this' keyword",  icon: "👉" },
  { id: "eventloop",  name: "Event Loop",          icon: "🔁" },
  { id: "async",      name: "Async / Await",       icon: "⏳" },
  { id: "promises",   name: "Promises",            icon: "🤝" },
  { id: "coercion",   name: "Type Coercion",       icon: "🎭" },
  { id: "operators",  name: "Operators",           icon: "➗" },
  { id: "types",      name: "Types & typeof",      icon: "🏷️" },
  { id: "arrays",     name: "Arrays",              icon: "📚" },
  { id: "objects",    name: "Objects & Destructuring", icon: "🧱" },
  { id: "prototypes", name: "Prototypes",          icon: "🧬" },
  { id: "functions",  name: "Functions",           icon: "🔧" },
  { id: "loops",      name: "Loops & Iteration",   icon: "🔂" },
  { id: "optional",   name: "Optional / Nullish",  icon: "❓" },
  { id: "numbers",    name: "Numbers & Math",      icon: "🔢" },
  { id: "strings",    name: "Strings",             icon: "🔤" },
  { id: "collections",name: "Map / Set / Symbol",  icon: "🗂️" },
  { id: "json",       name: "JSON",                icon: "📦" },
];

/* ---------------- RULE CARDS (Learn mode) ----------------
   Each: { golden (one-liner), body (HTML) } */
export const RULES = {
  hoisting: {
    golden: "Declarations are hoisted; assignments stay put. Functions hoist whole.",
    body: `
      <p><b>Hoisting</b> is JS moving <i>declarations</i> to the top of their scope during compilation — before any code runs.</p>
      <ul>
        <li><kbd>var x</kbd> → hoisted and auto-initialized to <kbd>undefined</kbd>. The assignment runs in place.</li>
        <li><b>Function declarations</b> → hoisted <i>with their whole body</i>, so they're callable before their line.</li>
        <li><b>Function expressions / arrows</b> assigned to a var → only the var is hoisted (as undefined), not the function.</li>
      </ul>
      <p>When a <kbd>var</kbd> and a function share a name, the <b>function declaration wins</b> at hoist time; a later assignment can still overwrite it during execution.</p>`
  },
  tdz: {
    golden: "let & const are hoisted but unusable until declared — the Temporal Dead Zone.",
    body: `
      <p><kbd>let</kbd> and <kbd>const</kbd> <b>are</b> hoisted, but left <i>uninitialized</i>. The span from the top of the block to the declaration line is the <b>Temporal Dead Zone (TDZ)</b>.</p>
      <ul>
        <li>Reading them in the TDZ throws <kbd>ReferenceError: Cannot access X before initialization</kbd>.</li>
        <li>This is deliberate — it surfaces use-before-declare bugs that <kbd>var</kbd> hides by returning <kbd>undefined</kbd>.</li>
        <li>A local <kbd>let</kbd>/<kbd>const</kbd> shadows an outer variable for the <i>entire</i> block, so the outer value isn't used even before the declaration line.</li>
      </ul>`
  },
  scope: {
    golden: "var is function-scoped; let/const are block-scoped; undeclared vars leak global.",
    body: `
      <p>Scope decides where a name is visible.</p>
      <ul>
        <li><kbd>var</kbd> ignores <kbd>{ }</kbd> blocks — it's scoped to the nearest <b>function</b> (or global).</li>
        <li><kbd>let</kbd>/<kbd>const</kbd> are scoped to the nearest <b>block</b> <kbd>{ }</kbd>.</li>
        <li>Assigning to a name that was never declared (no var/let/const) creates an <b>implicit global</b> in non-strict mode (and throws in strict mode).</li>
        <li>Inner scopes can read outer variables (lexical scope); the reverse is not true.</li>
      </ul>`
  },
  closures: {
    golden: "A function remembers the variables of where it was defined — even after that scope returns.",
    body: `
      <p>A <b>closure</b> is a function bundled with references to its surrounding (lexical) variables.</p>
      <ul>
        <li>The captured variables stay alive as long as the closure does — even after the outer function has returned.</li>
        <li>Each call to an outer function makes a <b>fresh</b> set of variables, so closures from different calls are independent.</li>
        <li>Closures capture <b>variables, not values</b> — the classic <kbd>var</kbd>-in-a-loop bug prints the final shared value. <kbd>let</kbd> fixes it by making a new binding per iteration.</li>
      </ul>`
  },
  this: {
    golden: "Regular functions: `this` is the caller (object before the dot). Arrows: `this` is lexical.",
    body: `
      <p><kbd>this</kbd> is decided by <b>how a function is called</b>, not where it's written — except arrows.</p>
      <ul>
        <li><kbd>obj.fn()</kbd> → <kbd>this</kbd> is <kbd>obj</kbd> (the object before the dot).</li>
        <li>Plain call <kbd>fn()</kbd> → <kbd>this</kbd> is global (or <kbd>undefined</kbd> in strict mode).</li>
        <li>Callbacks (setTimeout, forEach, map) are plain calls → <kbd>this</kbd> is lost.</li>
        <li><b>Arrow functions have no own <kbd>this</kbd></b> — they inherit it from the enclosing scope at definition time.</li>
        <li><kbd>call</kbd>/<kbd>apply</kbd>/<kbd>bind</kbd> set <kbd>this</kbd> explicitly.</li>
      </ul>`
  },
  eventloop: {
    golden: "Sync code first → drain ALL microtasks → then ONE macrotask → repeat.",
    body: `
      <p>JS is single-threaded. Async work is ordered by queues:</p>
      <ul>
        <li><b>Call stack</b>: synchronous code runs top to bottom, first.</li>
        <li><b>Microtasks</b> (Promise <kbd>.then/await</kbd>, queueMicrotask): run after the stack empties — <i>all of them</i> before any macrotask.</li>
        <li><b>Macrotasks</b> (setTimeout, setInterval, I/O): one runs, then microtasks are drained again.</li>
      </ul>
      <p>So a <kbd>Promise.then</kbd> always beats a <kbd>setTimeout(…, 0)</kbd>.</p>`
  },
  async: {
    golden: "await runs its expression now, then defers everything AFTER it to a microtask.",
    body: `
      <p><kbd>async</kbd> functions always return a Promise. <kbd>await</kbd>:</p>
      <ul>
        <li>Evaluates its expression <b>immediately</b> (synchronously).</li>
        <li>Then <b>suspends</b> the function, scheduling the rest as a microtask.</li>
        <li>A rejected await behaves like a <kbd>throw</kbd> — wrap in <kbd>try/catch</kbd> to keep going.</li>
        <li><kbd>return x</kbd> resolves the promise; <kbd>throw</kbd> rejects it.</li>
      </ul>`
  },
  promises: {
    golden: "all = fail-fast · allSettled = never fails · race = first to settle · any = first to fulfill.",
    body: `
      <table>
        <tr><td><kbd>Promise.all</kbd></td><td>Resolves when all fulfill; <b>rejects fast</b> if any rejects.</td></tr>
        <tr><td><kbd>Promise.allSettled</kbd></td><td>Waits for all to settle; <b>never rejects</b>.</td></tr>
        <tr><td><kbd>Promise.race</kbd></td><td>Settles with the <b>first to settle</b> (resolve OR reject).</td></tr>
        <tr><td><kbd>Promise.any</kbd></td><td>First to <b>fulfill</b>; rejects only if all reject (AggregateError).</td></tr>
      </table>
      <p>In a chain, a thrown error skips later <kbd>.then</kbd>s and jumps to the nearest <kbd>.catch</kbd>. Returning a value passes it to the next <kbd>.then</kbd>; returning a promise waits for it.</p>`
  },
  coercion: {
    golden: "+ with any string concatenates; other operators convert to numbers. == coerces, === doesn't.",
    body: `
      <ul>
        <li><kbd>+</kbd> is string-concat if <b>either</b> side is a string; otherwise numeric.</li>
        <li><kbd>-</kbd> <kbd>*</kbd> <kbd>/</kbd> always convert to numbers.</li>
        <li>Arrays → primitive via <kbd>toString()</kbd>: <kbd>[]→""</kbd>, <kbd>[1,2]→"1,2"</kbd>. Objects → <kbd>"[object Object]"</kbd>.</li>
        <li><kbd>==</kbd> coerces types (booleans→numbers, then strings→numbers). <kbd>null == undefined</kbd> is true, but neither equals anything else.</li>
        <li>Always prefer <kbd>===</kbd> to dodge the whole maze.</li>
      </ul>`
  },
  operators: {
    golden: "&& returns first falsy (or last); || returns first truthy (or last); ?? only checks null/undefined.",
    body: `
      <ul>
        <li><kbd>a && b</kbd> → if <kbd>a</kbd> is falsy returns <kbd>a</kbd>, else <kbd>b</kbd> (short-circuits).</li>
        <li><kbd>a || b</kbd> → if <kbd>a</kbd> is truthy returns <kbd>a</kbd>, else <kbd>b</kbd>.</li>
        <li><kbd>a ?? b</kbd> → returns <kbd>b</kbd> only if <kbd>a</kbd> is <kbd>null</kbd>/<kbd>undefined</kbd> (0 and "" are kept).</li>
        <li>Precedence: <kbd>&&</kbd> binds tighter than <kbd>||</kbd>. Comparisons chain left-to-right and coerce: <kbd>3 > 2 > 1</kbd> → <kbd>true > 1</kbd> → <kbd>1 > 1</kbd> → false.</li>
        <li>The comma operator evaluates all and returns the last: <kbd>(1,2,3)</kbd> → 3.</li>
      </ul>`
  },
  types: {
    golden: "typeof null is 'object', typeof NaN is 'number', typeof function is 'function'.",
    body: `
      <ul>
        <li><kbd>typeof</kbd> returns a string and never throws (even for undeclared vars).</li>
        <li>Gotchas: <kbd>typeof null === "object"</kbd> (historic bug), <kbd>typeof NaN === "number"</kbd>, <kbd>typeof [] === "object"</kbd>.</li>
        <li>Detect arrays with <kbd>Array.isArray()</kbd>, not typeof.</li>
        <li>Primitives: string, number, boolean, null, undefined, symbol, bigint. Everything else is an object.</li>
        <li><kbd>typeof typeof anything</kbd> is always <kbd>"string"</kbd>.</li>
      </ul>`
  },
  arrays: {
    golden: "slice copies (end exclusive); splice mutates (count). Default sort is lexicographic.",
    body: `
      <ul>
        <li><kbd>slice(start,end)</kbd> → copy, end exclusive, non-mutating.</li>
        <li><kbd>splice(start,count,...add)</kbd> → mutates, returns removed items.</li>
        <li><kbd>sort()</kbd> with no comparator sorts as <b>strings</b>: <kbd>[10,1,2]→[1,10,2]</kbd>. Pass <kbd>(a,b)=>a-b</kbd> for numbers.</li>
        <li><kbd>map(parseInt)</kbd> is a trap — map passes <kbd>(value, index)</kbd> and parseInt reads index as radix.</li>
        <li>Setting <kbd>arr.length</kbd> truncates. Holes (sparse arrays) read as undefined but aren't real keys.</li>
      </ul>`
  },
  objects: {
    golden: "Objects copy by reference. Spread is a shallow copy. Destructuring defaults fire only for undefined.",
    body: `
      <ul>
        <li>Assigning an object copies the <b>reference</b>; mutating through one name shows in the other.</li>
        <li><kbd>{...obj}</kbd> / <kbd>Object.assign</kbd> are <b>shallow</b> — nested objects are still shared.</li>
        <li>Later spread keys overwrite earlier ones: <kbd>{...{a:1},...{a:2}}</kbd> → <kbd>{a:2}</kbd>.</li>
        <li>Destructuring defaults apply only when the value is <kbd>undefined</kbd> (not null/0/"").</li>
        <li><kbd>Object.freeze</kbd> is shallow and silently ignores writes in non-strict mode.</li>
      </ul>`
  },
  prototypes: {
    golden: "Lookups walk the prototype chain; instanceof checks if a prototype is on that chain.",
    body: `
      <ul>
        <li>Every object has an internal <kbd>[[Prototype]]</kbd> (<kbd>__proto__</kbd> / <kbd>Object.getPrototypeOf</kbd>).</li>
        <li>Reading a missing property walks up the chain until found or <kbd>null</kbd>.</li>
        <li>Inheritance: <kbd>Child.prototype = Object.create(Parent.prototype)</kbd>; reset <kbd>.constructor</kbd>.</li>
        <li><kbd>x instanceof C</kbd> is true if <kbd>C.prototype</kbd> appears anywhere on x's chain.</li>
        <li>Own methods shadow inherited ones with the same name.</li>
      </ul>`
  },
  functions: {
    golden: "fn.length counts params before defaults/rest. ASI can insert ; after a lone return.",
    body: `
      <ul>
        <li><kbd>fn.length</kbd> = declared params before the first default/rest parameter.</li>
        <li>Default params can reference earlier params: <kbd>(a, b = a)</kbd>.</li>
        <li>Arrow functions have no own <kbd>this</kbd>, no <kbd>arguments</kbd>, and can't be <kbd>new</kbd>'d.</li>
        <li>A named function expression's name is visible only inside its own body.</li>
        <li><b>ASI</b>: <kbd>return</kbd> followed by a newline gets a semicolon inserted — keep the value on the same line.</li>
      </ul>`
  },
  loops: {
    golden: "for-in → keys (strings); for-of → values (iterables only).",
    body: `
      <ul>
        <li><kbd>for...in</kbd> enumerates <b>keys</b> — for arrays that's indices as <i>strings</i> ("0","1",…), plus inherited enumerable props.</li>
        <li><kbd>for...of</kbd> yields <b>values</b> from any iterable (array, string, Map, Set).</li>
        <li>Plain objects aren't iterable — use <kbd>Object.keys/values/entries</kbd> with for-of, or for-in.</li>
        <li><kbd>let</kbd> in a loop header creates a fresh binding per iteration (key for async callbacks).</li>
      </ul>`
  },
  optional: {
    golden: "?. stops at null/undefined and yields undefined; ?? supplies a fallback for null/undefined only.",
    body: `
      <ul>
        <li><kbd>a?.b</kbd> → if <kbd>a</kbd> is null/undefined, the whole expression is <kbd>undefined</kbd> (no throw); otherwise reads <kbd>b</kbd>.</li>
        <li>It only guards the part <i>immediately</i> before <kbd>?.</kbd> — <kbd>a.b?.c</kbd> still throws if <kbd>a</kbd> is undefined.</li>
        <li><kbd>x ?? y</kbd> → <kbd>y</kbd> only when <kbd>x</kbd> is null/undefined; unlike <kbd>||</kbd>, it keeps 0/""/false.</li>
        <li>Combine: <kbd>obj?.prop ?? fallback</kbd>.</li>
      </ul>`
  },
  numbers: {
    golden: "Floats are binary-approximate; 0.1+0.2 ≠ 0.3. Math.max() is -Infinity.",
    body: `
      <ul>
        <li>IEEE-754 can't store 0.1/0.2 exactly → <kbd>0.1+0.2 = 0.30000000000000004</kbd>. Compare with a tolerance.</li>
        <li><kbd>NaN === NaN</kbd> is false; test with <kbd>Number.isNaN</kbd>. <kbd>NaN</kbd> dedupes in Sets (SameValueZero).</li>
        <li><kbd>10/0 → Infinity</kbd>, <kbd>0/0 → NaN</kbd>.</li>
        <li><kbd>Math.max()</kbd> → <kbd>-Infinity</kbd>, <kbd>Math.min()</kbd> → <kbd>Infinity</kbd> (identity elements).</li>
        <li><kbd>parseInt("10px")</kbd> → 10 (reads leading digits); <kbd>Number("10px")</kbd> → NaN (all-or-nothing).</li>
      </ul>`
  },
  strings: {
    golden: "Strings are immutable; + concatenates; - * / coerce to numbers.",
    body: `
      <ul>
        <li>Strings are immutable; methods return new strings.</li>
        <li><kbd>"5" + 2 → "52"</kbd> (concat) but <kbd>"5" - 2 → 3</kbd> and <kbd>"5" * "2" → 10</kbd> (numeric).</li>
        <li>Negative indices: <kbd>slice(-2)</kbd> counts from the end; <kbd>substring</kbd> doesn't.</li>
        <li><kbd>"abc"[1]</kbd> and <kbd>charAt(1)</kbd> → "b"; spread <kbd>[..."abc"]</kbd> → ['a','b','c'].</li>
      </ul>`
  },
  collections: {
    golden: "Map/Set keys compare by reference (SameValueZero). Every Symbol is unique.",
    body: `
      <ul>
        <li><kbd>Set</kbd> stores unique values; <kbd>[...new Set(arr)]</kbd> dedupes. <kbd>NaN</kbd> counts as equal to itself here.</li>
        <li><kbd>Map</kbd> keys can be any type and compare by <b>reference</b> for objects — <kbd>{}</kbd> ≠ another <kbd>{}</kbd>.</li>
        <li><kbd>Symbol("x") !== Symbol("x")</kbd> — every Symbol is unique; the description is just a label.</li>
        <li>Maps preserve insertion order and have a real <kbd>.size</kbd>.</li>
      </ul>`
  },
  json: {
    golden: "JSON.stringify drops undefined/functions/symbols in objects; turns them to null in arrays.",
    body: `
      <ul>
        <li>In an <b>object</b>, properties whose values are <kbd>undefined</kbd>, functions, or symbols are <b>omitted</b>.</li>
        <li>In an <b>array</b>, those same values serialize as <kbd>null</kbd> (positions must be kept).</li>
        <li><kbd>JSON.stringify</kbd> can't handle circular references (throws) and loses class methods/Dates-as-objects.</li>
        <li>Use a replacer function or <kbd>structuredClone</kbd> for richer needs.</li>
      </ul>`
  },
};

/* ---------------- QUESTION BANK ----------------
   Each: { topic, cat, d, code, ans, why, deep }
   id is derived from a hash of code in app.js (stable across reorders). */
export const QUESTIONS = [
  /* ===== HOISTING ===== */
  {topic:"hoisting", cat:"Hoisting", d:"easy", code:`console.log(a);\nvar a = 5;`, ans:"undefined",
   why:"var declaration is hoisted, but the assignment is not.",
   deep:"During compilation JS hoists <kbd>var a</kbd> and auto-initializes it to <kbd>undefined</kbd>. The line <kbd>a = 5</kbd> stays where it is and runs <b>after</b> the log. So at <kbd>console.log(a)</kbd>, <kbd>a</kbd> exists but holds undefined. With let/const this would throw (TDZ)."},

  {topic:"hoisting", cat:"Hoisting", d:"medium", code:`greet();\nfunction greet() { console.log("Hello"); }\nvar greet = function () { console.log("Hi"); };`, ans:"Hello",
   why:"Function declarations are hoisted whole; the var assignment runs later.",
   deep:"The function <b>declaration</b> is hoisted with its full body, so <kbd>greet</kbd> is callable on line 1 → 'Hello'. The <kbd>var greet = function(){}</kbd> only hoists the declaration; its reassignment to the 'Hi' function happens <b>after</b> the call."},

  {topic:"hoisting", cat:"Hoisting", d:"hard", code:`console.log(foo);\nvar foo = "bar";\nfunction foo() { console.log("foo function"); }`, ans:"[Function: foo]",
   why:"Function declaration wins hoisting over the var declaration.",
   deep:"Both are hoisted, but a function declaration is hoisted with its body and beats a same-named <kbd>var</kbd> (the var declaration is redundant at hoist time). So at the log, <kbd>foo</kbd> is the function. The assignment <kbd>foo='bar'</kbd> runs later; logging after it prints 'bar'."},

  {topic:"hoisting", cat:"Hoisting", d:"medium", code:`var x = 10;\nfunction example() {\n  console.log(x);\n  var x = 20;\n}\nexample();`, ans:"undefined",
   why:"Local var x shadows the global and is undefined at log time.",
   deep:"Inside <kbd>example</kbd>, <kbd>var x</kbd> is hoisted to the top, creating a local that shadows the global x=10. At the log it's declared but not yet assigned 20 → undefined."},

  {topic:"hoisting", cat:"Hoisting", d:"hard", code:`var a = 1;\nfunction outer() {\n  console.log(a);\n  var a = 2;\n  function inner() { console.log(a); }\n  inner();\n}\nouter();`, ans:"undefined 2",
   why:"Local a is hoisted (undefined), then set to 2 before inner runs.",
   deep:"<kbd>outer</kbd> has its own hoisted <kbd>var a</kbd> (undefined), shadowing global a=1 → first log undefined. Then a=2. <kbd>inner</kbd> closes over outer's a and runs after the assignment → 2."},

  /* ===== TDZ ===== */
  {topic:"tdz", cat:"TDZ", d:"easy", code:`console.log(c);\nlet c = 20;`, ans:"ReferenceError",
   why:"let is hoisted but lives in the Temporal Dead Zone until declared.",
   deep:"<kbd>let c</kbd> is hoisted but left uninitialized in the TDZ. Any access before the declaration throws <b>ReferenceError: Cannot access 'c' before initialization</b> — unlike var, which would print undefined."},

  {topic:"tdz", cat:"TDZ", d:"easy", code:`let y = 10;\nfunction example2() {\n  console.log(y);\n  let y = 20;\n}\nexample2();`, ans:"ReferenceError",
   why:"Local let y is in the TDZ, shadowing the outer y.",
   deep:"The inner <kbd>let y</kbd> creates a block-scoped local that shadows the outer y for the whole function. Because of the TDZ, the log above its declaration throws — it does NOT fall back to the outer y=10."},

  {topic:"tdz", cat:"Scope", d:"easy", code:`{\n  let a = 10;\n}\nconsole.log(a);`, ans:"ReferenceError",
   why:"let is block-scoped — it doesn't exist outside its { } block.",
   deep:"<kbd>let</kbd> is scoped to the nearest block. After the block ends, <kbd>a</kbd> was never declared in the outer scope, so accessing it throws ReferenceError. With <kbd>var</kbd> it would leak out and print 10."},

  /* ===== SCOPE ===== */
  {topic:"scope", cat:"Scope Leak", d:"hard", code:`function foo() {\n  let x = (y = 0);\n  x++;\n  y++;\n  return x;\n}\nconsole.log(foo(), typeof x, typeof y);`, ans:"1 undefined number",
   why:"x is local (let); y leaks to global because it was never declared.",
   deep:"<kbd>y = 0</kbd> runs first with no declaration keyword → implicit <b>global</b> (non-strict). <kbd>x</kbd> is local. foo() returns 1. Outside: <kbd>x</kbd> doesn't exist → 'undefined'; <kbd>y</kbd> is a global number → 'number'."},

  /* ===== CLOSURES ===== */
  {topic:"closures", cat:"Closures", d:"medium", code:`for (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 1000);\n}`, ans:"3 3 3",
   why:"var is function-scoped — one shared i, read after the loop finishes.",
   deep:"There's one <kbd>i</kbd> (var isn't block-scoped). All callbacks close over it. setTimeout is async, so the loop finishes first (i becomes 3), then each callback reads 3. Fix: <kbd>let i</kbd> or an IIFE."},

  {topic:"closures", cat:"Closures", d:"easy", code:`for (let i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}`, ans:"0 1 2",
   why:"let creates a fresh binding each iteration.",
   deep:"<kbd>let</kbd> makes a new <kbd>i</kbd> per iteration and copies the value forward, so each callback closes over its own i (0,1,2)."},

  {topic:"closures", cat:"Closures", d:"medium", code:`function makeCounter() {\n  let count = 0;\n  return function () { count++; console.log(count); };\n}\nconst c1 = makeCounter();\nconst c2 = makeCounter();\nc1();\nc1();\nc2();`, ans:"1 2 1",
   why:"Each call to makeCounter creates a fresh, private count.",
   deep:"Every <kbd>makeCounter()</kbd> call makes a new <kbd>count</kbd> captured by the returned closure. c1 and c2 are independent → c1:1,2 and c2:1. Classic data-privacy pattern."},

  /* ===== THIS ===== */
  {topic:"this", cat:"this keyword", d:"medium", code:`const obj = {\n  name: "Alice",\n  regularFn: function () { console.log(this.name); },\n  arrowFn: () => { console.log(this.name); }\n};\nobj.regularFn();\nobj.arrowFn();`, ans:"Alice undefined",
   why:"Regular method: this = obj. Arrow: this = enclosing scope.",
   deep:"<kbd>regularFn</kbd>'s this is the object before the dot → obj → 'Alice'. The arrow has no own this; it captures the surrounding (module/global) scope whose .name is undefined."},

  {topic:"this", cat:"this + setTimeout", d:"medium", code:`const person = {\n  name: "Abhi",\n  greet: function () {\n    setTimeout(function () {\n      console.log("Hello, " + this.name);\n    }, 1000);\n  }\n};\nperson.greet();`, ans:"Hello, undefined",
   why:"The setTimeout callback is a plain function → this is not person.",
   deep:"<kbd>person.greet()</kbd> sets this=person inside greet, but the inner function is called by the timer as a plain function → this is global/undefined → this.name undefined. Fix: arrow callback or .bind(this)."},

  {topic:"this", cat:"this nesting", d:"medium", code:`const obj = {\n  name: "Abhi",\n  getName: function () {\n    return {\n      name: "Inner",\n      print: function () { console.log(this.name); }\n    };\n  }\n};\nobj.getName().print();`, ans:"Inner",
   why:"this is set by the call site: the inner object calls print.",
   deep:"<kbd>obj.getName()</kbd> returns the inner object; <kbd>.print()</kbd> is called on it, so this is the inner object → 'Inner'. The outer name is irrelevant — what matters is the object before the dot."},

  {topic:"this", cat:"this + forEach", d:"medium", code:`const team = {\n  name: "Avengers",\n  members: ["Iron Man", "Thor"],\n  printMembers() {\n    this.members.forEach(function(m) {\n      console.log(m + " is in " + this.name);\n    });\n  }\n};\nteam.printMembers();`, ans:"Iron Man is in undefined Thor is in undefined",
   why:"forEach's regular-function callback loses the this binding.",
   deep:"printMembers runs with this=team, so this.members works. But the forEach callback is a plain function with no this context → this.name undefined. Fix: arrow callback, forEach's thisArg, or bind."},

  {topic:"this", cat:"var + this + setTimeout", d:"hard", code:`const person = {\n  name: "Abhi",\n  greetMany: function () {\n    for (var i = 1; i <= 3; i++) {\n      setTimeout(function () {\n        console.log("Hello " + this.name + " " + i);\n      }, i * 1000);\n    }\n  }\n};\nperson.greetMany();`, ans:"Hello undefined 4 Hello undefined 4 Hello undefined 4",
   why:"var i is shared (→4) AND the callback loses this.",
   deep:"Two bugs: (1) <kbd>var i</kbd> is shared; by fire time i=4. (2) the plain callback's this is global → this.name undefined. Fix both with <kbd>let i</kbd> and an arrow callback → 'Hello Abhi 1/2/3'."},

  {topic:"this", cat:"this + arrow method", d:"medium", code:`const Car = {\n  country: "india",\n  addUser: (first, mid, end) => {\n    this.first = first; this.mid = mid; this.end = end;\n  },\n  showUser: () => {\n    console.log(this.first + " " + this.mid + " " + this.end + " " + this.country);\n  }\n};\nCar.addUser("abhishek", "prasad", "seth");\nCar.showUser();`, ans:"abhishek prasad seth undefined",
   why:"Arrow methods don't bind this to Car; country lives on Car, not the outer scope.",
   deep:"Both arrows capture this = the surrounding scope, NOT Car. addUser writes first/mid/end onto that outer object and showUser reads them back from the same object → they print. But <kbd>country</kbd> is on Car, which this never points to → undefined. Fix: method shorthand."},

  /* ===== EVENT LOOP ===== */
  {topic:"eventloop", cat:"Event Loop", d:"medium", code:`console.log("start");\nsetTimeout(() => console.log("timeout"), 0);\nPromise.resolve().then(() => console.log("promise"));\nconsole.log("end");`, ans:"start end promise timeout",
   why:"Sync code → microtasks → macrotasks.",
   deep:"start & end are sync. <kbd>.then</kbd> is a microtask; <kbd>setTimeout</kbd> a macrotask. After the stack empties, all microtasks (promise) run before any macrotask (timeout)."},

  {topic:"eventloop", cat:"Event Loop", d:"medium", code:`console.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve("3").then(console.log);\nconsole.log("4");`, ans:"1 4 3 2",
   why:"Sync (1,4) → microtask (3) → macrotask (2).",
   deep:"1 and 4 are synchronous. The resolved promise's then is a microtask (3); setTimeout is a macrotask (2). Microtasks beat macrotasks → 1,4,3,2."},

  {topic:"eventloop", cat:"Event Loop", d:"easy", code:`Promise.resolve().then(() => console.log(1));\nconsole.log(2);`, ans:"2 1",
   why:"Synchronous code runs before any microtask.",
   deep:"<kbd>console.log(2)</kbd> is synchronous and runs immediately. The <kbd>.then</kbd> callback is a microtask that only runs after the current synchronous code finishes → 2 then 1."},

  /* ===== ASYNC ===== */
  {topic:"async", cat:"Async/Await", d:"medium", code:`async function test() {\n  console.log("1");\n  await Promise.resolve();\n  console.log("2");\n}\nconsole.log("3");\ntest();\nconsole.log("4");`, ans:"3 1 4 2",
   why:"Code after await is deferred to a microtask.",
   deep:"3 logs. test() runs to the await: logs 1, then suspends, scheduling '2' as a microtask. Control returns → 4. Stack empties → microtask → 2."},

  {topic:"async", cat:"Async/Await", d:"hard", code:`async function foo() {\n  console.log("A");\n  await console.log("B");\n  console.log("C");\n}\nconsole.log("Start");\nfoo();\nconsole.log("End");`, ans:"Start A B End C",
   why:"await evaluates its expression immediately, then defers the rest.",
   deep:"Start logs. foo() logs A, then evaluates the expression after await — <kbd>console.log('B')</kbd> runs NOW. The continuation (C) is deferred to a microtask. Control returns → End. Then microtask → C."},

  {topic:"async", cat:"Async/Await", d:"medium", code:`async function chain() {\n  await Promise.resolve();\n  console.log("After await");\n}\nconsole.log("Before");\nchain();\nconsole.log("After");`, ans:"Before After After await",
   why:"await suspends the async fn; the rest runs as a microtask.",
   deep:"Before logs. chain() hits await and suspends, scheduling its continuation. Sync code continues → After. Stack empties → microtask → After await."},

  {topic:"async", cat:"Async/Await", d:"easy", code:`async function foo() { return 1; }\nfoo().then(console.log);`, ans:"1",
   why:"async functions auto-wrap return values in a resolved promise.",
   deep:"An async function returns a Promise; <kbd>return 1</kbd> resolves it with 1, so .then receives 1. Same as <kbd>Promise.resolve(1).then(console.log)</kbd>."},

  {topic:"async", cat:"Async/Await", d:"easy", code:`async function bar() { throw new Error("Oops!"); }\nbar().catch(err => console.log(err.message));`, ans:"Oops!",
   why:"A throw inside async rejects the returned promise.",
   deep:"Throwing inside async rejects the returned promise rather than crashing synchronously. .catch gets the Error; err.message is 'Oops!'."},

  {topic:"async", cat:"Async/Await", d:"medium", code:`async function example() {\n  await Promise.reject("Oops");\n  console.log("After reject");\n}\nexample().catch((err) => console.log("Caught:", err));`, ans:"Caught: Oops",
   why:"A rejected await throws out of the function (no inner try/catch).",
   deep:"<kbd>await Promise.reject('Oops')</kbd> acts like a throw; with no try/catch it propagates out, skipping 'After reject', and rejects example()'s promise → outer .catch gets 'Oops'."},

  /* ===== PROMISES ===== */
  {topic:"promises", cat:"Promises", d:"medium", code:`const p1 = Promise.resolve(10);\nconst p2 = Promise.resolve(20);\nconst p3 = Promise.reject("Error!");\nPromise.all([p1, p2, p3])\n  .then((res) => console.log("All:", res))\n  .catch((err) => console.log("Caught:", err));`, ans:"Caught: Error!",
   why:"Promise.all rejects immediately if ANY input rejects.",
   deep:"<kbd>Promise.all</kbd> is fail-fast: it rejects the moment any promise rejects, discarding the others' results. p3 rejects → .catch runs with 'Error!'. Use <kbd>allSettled</kbd> to keep every outcome."},

  {topic:"promises", cat:"Promises", d:"easy", code:`const fast = new Promise((res) => setTimeout(() => res("fast"), 100));\nconst slow = new Promise((res) => setTimeout(() => res("slow"), 500));\nPromise.race([fast, slow]).then((val) => console.log("Winner:", val));`, ans:"Winner: fast",
   why:"race settles with whichever promise settles first.",
   deep:"<kbd>Promise.race</kbd> adopts the first promise to settle (resolve or reject). fast resolves first (100ms) → 'fast'."},

  {topic:"promises", cat:"Promise Chain", d:"medium", code:`Promise.resolve(1)\n  .then((val) => { console.log(val); return val + 1; })\n  .then((val) => { console.log(val); throw new Error("Something went wrong"); })\n  .then(() => { console.log("This won't run"); })\n  .catch((err) => { console.log("Caught:", err.message); });`, ans:"1 2 Caught: Something went wrong",
   why:"A thrown error skips later .then()s and jumps to .catch.",
   deep:"Each .then passes its return to the next: logs 1 (returns 2), logs 2, then throws. The throw skips every later .then and lands on .catch → 'Caught: Something went wrong'."},

  {topic:"promises", cat:"Promise chaining", d:"medium", code:`const addAsync = (x) =>\n  new Promise(r => setTimeout(() => r(x + 1), 100));\n\naddAsync(1)\n  .then(addAsync)\n  .then(addAsync)\n  .then(console.log);`, ans:"4",
   why:"Each .then feeds the resolved value into addAsync (+1 three times).",
   deep:"addAsync(1)→2. Passing the bare reference <kbd>.then(addAsync)</kbd> feeds the resolved value as the next arg: 2→3→4 → console.log(4). Returning a promise makes the chain wait for it."},

  {topic:"promises", cat:"Promises", d:"hard", code:`Promise.allSettled([\n  Promise.resolve(1),\n  Promise.reject("x")\n]).then(r => console.log(r.map(o => o.status)));`, ans:"['fulfilled', 'rejected']",
   why:"allSettled never rejects; it reports each outcome's status.",
   deep:"<kbd>Promise.allSettled</kbd> waits for all to settle and resolves with an array of <kbd>{status, value|reason}</kbd> objects — never rejecting. Mapping <kbd>.status</kbd> gives ['fulfilled','rejected']."},

  /* ===== COERCION ===== */
  {topic:"coercion", cat:"Type Coercion", d:"medium", code:`console.log([] + []);`, ans:'""',
   why:"Arrays coerce to strings for +, both empty → ''.",
   deep:"<kbd>+</kbd> with non-numbers concatenates strings. <kbd>[].toString()</kbd> is '' → '' + '' = '' (empty string)."},

  {topic:"coercion", cat:"Type Coercion", d:"medium", code:`console.log([] + {});`, ans:"[object Object]",
   why:"[] → '' and {} → '[object Object]'.",
   deep:"Both convert to strings: [] → '' and the object → '[object Object]'. (Trap: <kbd>{} + []</kbd> at the START of a statement is 0, because there {} is a block — inside console.log it stays an object.)"},

  {topic:"coercion", cat:"Type Coercion", d:"hard", code:`console.log([] == ![]);`, ans:"true",
   why:"![] → false → 0, and [] → '' → 0, so 0 == 0.",
   deep:"<kbd>![]</kbd> → false. <kbd>[] == false</kbd> → boolean to number → <kbd>[] == 0</kbd> → array to primitive '' → Number('')=0 → <kbd>0 == 0</kbd> → true. Use === to avoid all of it."},

  {topic:"coercion", cat:"Type Coercion", d:"easy", code:`console.log(1 + "2" + 3);`, ans:'"123"',
   why:"Once a string appears, + concatenates left-to-right.",
   deep:"<kbd>1 + '2'</kbd> → '12' (string concat), then <kbd>'12' + 3</kbd> → '123'. Evaluation is left-to-right."},

  {topic:"coercion", cat:"Type Coercion", d:"medium", code:`console.log(1 + 2 + "3");`, ans:'"33"',
   why:"Numbers add first, then concatenation kicks in.",
   deep:"Left-to-right: <kbd>1 + 2</kbd> → 3 (both numbers), then <kbd>3 + '3'</kbd> → '33' (string). Contrast with <kbd>1 + '2' + 3</kbd> → '123'."},

  {topic:"coercion", cat:"Type Coercion", d:"medium", code:`console.log("5" - 2, "5" + 2);`, ans:"3 \"52\"",
   why:"- forces numbers; + concatenates with a string.",
   deep:"<kbd>'5' - 2</kbd> → minus coerces to numbers → 3. <kbd>'5' + 2</kbd> → plus with a string concatenates → '52'. The operator decides, not the operands."},

  {topic:"coercion", cat:"Type Coercion", d:"hard", code:`console.log(true + true + true);`, ans:"3",
   why:"Booleans coerce to numbers: true → 1.",
   deep:"With <kbd>+</kbd> and no strings, booleans become numbers: <kbd>true → 1</kbd>. So 1 + 1 + 1 = 3. (<kbd>false → 0</kbd>.)"},

  {topic:"coercion", cat:"Type Coercion", d:"hard", code:`console.log(null + 1, undefined + 1);`, ans:"1 NaN",
   why:"null coerces to 0; undefined coerces to NaN.",
   deep:"In numeric context <kbd>null → 0</kbd> so null+1 = 1. But <kbd>undefined → NaN</kbd> so undefined+1 = NaN (any arithmetic with NaN is NaN)."},

  {topic:"coercion", cat:"Type Coercion", d:"hard", code:`console.log(null == undefined, null == 0, "" == 0);`, ans:"true false true",
   why:"null == undefined only; null doesn't coerce to 0; '' does.",
   deep:"<kbd>null == undefined</kbd> is a special true. <kbd>null == 0</kbd> is false — null only loosely-equals undefined/null, never numbers. <kbd>'' == 0</kbd> → '' coerces to 0 → true."},

  /* ===== OPERATORS ===== */
  {topic:"operators", cat:"Logical Operators", d:"medium", code:`function sayHi() { return "Hi"; }\nconst result = null && sayHi() || "Default";\nconsole.log(result);`, ans:"Default",
   why:"null is falsy → && short-circuits; || returns the fallback.",
   deep:"<kbd>&&</kbd> binds tighter: <kbd>(null && sayHi()) || 'Default'</kbd>. null && … short-circuits to null (sayHi never runs). null || 'Default' → 'Default'."},

  {topic:"operators", cat:"Operators", d:"hard", code:`console.log(3 > 2 > 1);`, ans:"false",
   why:"Comparisons chain left-to-right; true coerces to 1.",
   deep:"<kbd>3 > 2</kbd> → true. Then <kbd>true > 1</kbd> → true coerces to 1 → <kbd>1 > 1</kbd> → false."},

  {topic:"operators", cat:"Operators", d:"medium", code:`let x = (1, 2, 3);\nconsole.log(x);`, ans:"3",
   why:"The comma operator evaluates all and returns the last.",
   deep:"The comma operator evaluates each operand left-to-right and yields the <b>last</b> one. So x = 3. (Different from array <kbd>[1,2,3]</kbd>.)"},

  {topic:"operators", cat:"Operators", d:"hard", code:`console.log("b" + "a" + + "a" + "a");`, ans:'"baNaNa"',
   why:"Unary + on 'a' gives NaN, which stringifies to 'NaN'.",
   deep:"<kbd>+ 'a'</kbd> (unary plus) tries to numberify 'a' → NaN. So: 'b'+'a' = 'ba'; 'ba' + NaN = 'baNaN'; + 'a' = 'baNaNa'. A famous one."},

  /* ===== TYPES ===== */
  {topic:"types", cat:"typeof", d:"easy", code:`console.log(typeof foo);\nvar foo = "hello";\nconsole.log(typeof foo);`, ans:"undefined string",
   why:"Hoisted var is undefined first, then a string.",
   deep:"<kbd>var foo</kbd> hoists as undefined → first typeof 'undefined'. After foo='hello' → 'string'. typeof never throws."},

  {topic:"types", cat:"typeof", d:"medium", code:`console.log(typeof null, typeof NaN, typeof []);`, ans:'"object" "number" "object"',
   why:"Classic typeof quirks.",
   deep:"<kbd>typeof null</kbd> → 'object' (historic bug). <kbd>typeof NaN</kbd> → 'number' (NaN is a numeric value). <kbd>typeof []</kbd> → 'object' (use Array.isArray to detect arrays)."},

  {topic:"types", cat:"typeof", d:"hard", code:`console.log(typeof typeof 1);`, ans:'"string"',
   why:"typeof always returns a string, so typeof of that is 'string'.",
   deep:"<kbd>typeof 1</kbd> → 'number' (a string). <kbd>typeof 'number'</kbd> → 'string'. So <kbd>typeof typeof anything</kbd> is always 'string'."},

  {topic:"types", cat:"types", d:"medium", code:`console.log(0 === -0, Object.is(0, -0));`, ans:"true false",
   why:"=== treats 0 and -0 as equal; Object.is distinguishes them.",
   deep:"<kbd>0 === -0</kbd> → true (the === algorithm). But <kbd>Object.is(0, -0)</kbd> → false — Object.is also separates NaN from NaN (Object.is(NaN,NaN) is true)."},

  /* ===== ARRAYS ===== */
  {topic:"arrays", cat:"Array Methods", d:"easy", code:`const arr = [1,2,3,4,5,6];\nconsole.log(arr.slice(1,4));\nconsole.log(arr);`, ans:"[2,3,4] [1,2,3,4,5,6]",
   why:"slice is non-mutating; end index is exclusive.",
   deep:"<kbd>slice(1,4)</kbd> copies indices 1,2,3 → [2,3,4] and does NOT modify the original → [1,2,3,4,5,6]."},

  {topic:"arrays", cat:"Array Methods", d:"medium", code:`const arr = [1,2,3,4,5,6];\nconsole.log(arr.splice(1,4));\nconsole.log(arr);`, ans:"[2,3,4,5] [1,6]",
   why:"splice mutates; second arg is a COUNT, not an end index.",
   deep:"<kbd>splice(1,4)</kbd> removes 4 items from index 1 → returns [2,3,4,5] and mutates the original to [1,6]. The 2nd arg is a count, not an end index."},

  {topic:"arrays", cat:"Array Methods", d:"hard", code:`console.log([1, 2, 3].map(parseInt));`, ans:"[1, NaN, NaN]",
   why:"map passes (value, index); parseInt reads index as the radix.",
   deep:"map calls <kbd>parseInt(value, index)</kbd>: parseInt('1',0) → radix 0 treated as 10 → 1; parseInt('2',1) → radix 1 invalid → NaN; parseInt('3',2) → '3' invalid in base 2 → NaN."},

  {topic:"arrays", cat:"Array Sort", d:"hard", code:`console.log([10, 1, 2, 21].sort());`, ans:"[1, 10, 2, 21]",
   why:"Default sort compares elements as strings.",
   deep:"With no comparator, sort converts to strings and compares lexicographically: '1' < '10' < '2' < '21'. For numbers use <kbd>sort((a,b)=>a-b)</kbd>."},

  {topic:"arrays", cat:"Array Sort", d:"medium", code:`const months = ["March", "Jan", "Feb", "Dec"];\nmonths.sort((a, b) =>\n  new Date(\`\${a} 1, 2000\`) - new Date(\`\${b} 1, 2000\`)\n);\nconsole.log(months);`, ans:"['Jan','Feb','March','Dec']",
   why:"Comparator sorts by parsed calendar date, mutating in place.",
   deep:"Each month parses to a Date; subtracting Dates coerces to numeric timestamps → a numeric comparator. sort orders chronologically and mutates months → ['Jan','Feb','March','Dec']."},

  {topic:"arrays", cat:"Sparse Arrays", d:"hard", code:`const arr = [,,];\nconsole.log(arr.length);\nconsole.log(arr[0]);\nconsole.log(0 in arr);`, ans:"2 undefined false",
   why:"Holes count toward length, read as undefined, but aren't real keys.",
   deep:"<kbd>[,,]</kbd> has two holes (trailing comma ignored) → length 2. Reading a hole gives undefined, but <kbd>0 in arr</kbd> is false because the index was never actually assigned."},

  {topic:"arrays", cat:"Array Methods", d:"medium", code:`const a = [1, 2, 3, 4, 5];\na.length = 2;\nconsole.log(a);`, ans:"[1, 2]",
   why:"Setting length shorter truncates the array.",
   deep:"Assigning a smaller <kbd>length</kbd> removes the trailing elements in place → [1,2]. Setting a larger length would add holes."},

  /* ===== OBJECTS ===== */
  {topic:"objects", cat:"Reference vs Value", d:"medium", code:`const a = {};\nconst b = {};\nconst map = new Map();\nmap.set(a, "first");\nmap.set(b, "second");\nconsole.log(map.get({}));`, ans:"undefined",
   why:"Objects are compared by reference, not shape.",
   deep:"Map object-keys compare by reference. The fresh <kbd>{}</kbd> in get is a new reference, different from a and b → no match → undefined."},

  {topic:"objects", cat:"Objects", d:"medium", code:`const { a = 1, b = 2 } = { a: 5, b: undefined };\nconsole.log(a, b);`, ans:"5 2",
   why:"Defaults fire only when the value is undefined.",
   deep:"a is 5 (present). b is explicitly undefined, so its default 2 applies. Defaults trigger ONLY for undefined — not null, 0, or ''."},

  {topic:"objects", cat:"Objects", d:"medium", code:`console.log({ ...{ a: 1, b: 2 }, ...{ b: 3 } });`, ans:"{a:1, b:3}",
   why:"Later spread properties overwrite earlier ones.",
   deep:"Spreading copies own enumerable props left-to-right; the second <kbd>b:3</kbd> overwrites the first <kbd>b:2</kbd> → {a:1, b:3}."},

  {topic:"objects", cat:"Objects", d:"medium", code:`const o = Object.freeze({ a: 1 });\no.a = 2;\nconsole.log(o.a);`, ans:"1",
   why:"Object.freeze blocks writes (silently in non-strict mode).",
   deep:"<kbd>Object.freeze</kbd> makes properties non-writable. The assignment is silently ignored (non-strict) — or throws in strict mode. o.a stays 1. Note freeze is shallow."},

  {topic:"objects", cat:"new keyword", d:"medium", code:`function Vehicle(model, color) {\n  this.model = model;\n  this.color = color;\n}\nvar car = Vehicle("Honda", "white");\nconsole.log(car);`, ans:"undefined",
   why:"Called without new, the constructor returns nothing.",
   deep:"Without <kbd>new</kbd> it's a plain call with no return → car is undefined (and props leak to global in non-strict mode). With new, this is a fresh object that's returned automatically."},

  /* ===== PROTOTYPES ===== */
  {topic:"prototypes", cat:"Prototypes", d:"medium", code:`function Animal(name) { this.name = name; }\nAnimal.prototype.speak = function () {\n  return this.name + " makes a sound.";\n};\nfunction Dog(name) { Animal.call(this, name); }\nDog.prototype = Object.create(Animal.prototype);\nDog.prototype.constructor = Dog;\nDog.prototype.speak = function () {\n  return this.name + " barks.";\n};\nconst d = new Dog("Spike");\nconsole.log(d.speak());\nconsole.log(d instanceof Dog, d instanceof Animal);`, ans:"Spike barks. true true",
   why:"Dog overrides speak; the prototype chain links Dog → Animal.",
   deep:"new Dog runs Animal.call(this,name). d.speak finds Dog.prototype.speak first → 'Spike barks.'. instanceof walks the chain d→Dog.prototype→Animal.prototype → both true."},

  {topic:"prototypes", cat:"Prototypes", d:"hard", code:`const parent = { greet() { return "hi"; } };\nconst child = Object.create(parent);\nchild.greet = function () { return "hello"; };\nconsole.log(child.greet(), Object.getPrototypeOf(child).greet());`, ans:"hello hi",
   why:"Own property shadows the inherited one; the prototype still has the original.",
   deep:"<kbd>child.greet</kbd> is an own method → 'hello'. <kbd>Object.getPrototypeOf(child)</kbd> is <kbd>parent</kbd>, whose greet returns 'hi'. The own property shadows but doesn't replace the inherited one."},

  /* ===== FUNCTIONS ===== */
  {topic:"functions", cat:"Function.length", d:"easy", code:`function add(a, b, c, d) { return a + b + c + d; }\nconsole.log(add.length);`, ans:"4",
   why:"Function.length = number of declared parameters.",
   deep:"<kbd>fn.length</kbd> counts params before the first default/rest param. All four are plain → 4. (arguments.length is how many were actually passed.)"},

  {topic:"functions", cat:"Functions", d:"medium", code:`function add(a, b, c) { return a + b + c; }\nconst curry = (fn) =>\n  function curried(...args) {\n    if (args.length >= fn.length) return fn(...args);\n    return (...next) => curried(...args, ...next);\n  };\nconsole.log(curry(add)(1)(2)(3));`, ans:"6",
   why:"Collects args until it has fn.length (3), then calls add.",
   deep:"fn.length is 3. Each call appends args; while fewer than 3 it returns another collector. After (1)(2)(3) it has [1,2,3] → add(1,2,3) → 6. Also works as (1,2)(3)."},

  {topic:"functions", cat:"Function Composition", d:"hard", code:`const add2 = x => x + 2;\nconst double = x => x * 2;\nconst compose = (...fns) =>\n  x => fns.reduceRight((acc, fn) => fn(acc), x);\nconst composed = compose(double, add2, add2);\nconsole.log(composed(5));`, ans:"18",
   why:"compose runs right-to-left: add2, add2, then double.",
   deep:"reduceRight applies functions right-to-left: 5 → add2 → 7 → add2 → 9 → double → 18. Forgetting the second add2 gives the wrong answer 14."},

  {topic:"functions", cat:"Named Func Expr", d:"hard", code:`var y = 1;\nif (function f(){}) {\n  y += typeof f;\n}\nconsole.log(y);`, ans:"1undefined",
   why:"A named function expression's name isn't visible outside it.",
   deep:"The condition is a (truthy) function expression, so the block runs. But the name <kbd>f</kbd> only exists inside that function's body → <kbd>typeof f</kbd> is 'undefined'. Then 1 + 'undefined' → '1undefined'."},

  {topic:"functions", cat:"ASI", d:"medium", code:`function foo2() {\n  return\n  {\n    message: "Hello World"\n  }\n}\nconsole.log(foo2());`, ans:"undefined",
   why:"Automatic Semicolon Insertion adds ; right after return.",
   deep:"ASI inserts a semicolon after a <kbd>return</kbd> followed by a newline → <kbd>return;</kbd>. The object becomes dead code → returns undefined. Keep <kbd>{</kbd> on the same line as return."},

  {topic:"functions", cat:"Functions", d:"medium", code:`function f(a, b = a * 2) { return a + b; }\nconsole.log(f(3), f(3, 10));`, ans:"9 13",
   why:"Default params can reference earlier params.",
   deep:"<kbd>f(3)</kbd>: b defaults to a*2 = 6 → 3+6 = 9. <kbd>f(3,10)</kbd>: b is provided (10) → 3+10 = 13. Defaults are evaluated at call time, left-to-right."},

  {topic:"functions", cat:"Functions", d:"hard", code:`const f = () => arguments;\nfunction g() { return arguments.length; }\nconsole.log(g(1, 2, 3));`, ans:"3",
   why:"Regular functions have arguments; arrows don't.",
   deep:"<kbd>g</kbd> is a regular function, so <kbd>arguments</kbd> holds all passed args → length 3. (An arrow like <kbd>f</kbd> has no own arguments — it would look up the enclosing scope and usually throw.)"},

  /* ===== LOOPS ===== */
  {topic:"loops", cat:"for-in vs for-of", d:"easy", code:`const arr = [100, 200, 300, 400];\nfor (let key in arr) { console.log(key); }`, ans:"0 1 2 3",
   why:"for-in iterates KEYS (indices as strings).",
   deep:"for...in enumerates keys; for an array those are indices as strings '0','1','2','3' (not values, not from 1). Prefer for-of for values."},

  {topic:"loops", cat:"for-in vs for-of", d:"easy", code:`const arr = [100, 200, 300, 400];\nfor (let val of arr) { console.log(val); }`, ans:"100 200 300 400",
   why:"for-of iterates VALUES.",
   deep:"for...of uses the iterable protocol and yields the values in order — the right tool for arrays/strings/Maps/Sets."},

  /* ===== OPTIONAL / NULLISH ===== */
  {topic:"optional", cat:"Optional Chaining", d:"easy", code:`const user = { name: "Alice", address: { city: "Delhi" } };\nconsole.log(user.address?.city);\nconsole.log(user.profile?.age);`, ans:"Delhi undefined",
   why:"?. returns undefined instead of throwing when the left side is nullish.",
   deep:"address exists → 'Delhi'. profile is undefined, so <kbd>?.</kbd> short-circuits to undefined without throwing. Plain <kbd>user.profile.age</kbd> would throw."},

  {topic:"optional", cat:"Nullish Coalescing", d:"medium", code:`console.log(0 ?? 10);\nconsole.log("" ?? "Empty");`, ans:'0 ""',
   why:"?? only falls back on null/undefined — not on 0 or ''.",
   deep:"<kbd>??</kbd> returns the right side only when the left is null/undefined. 0 and '' are falsy but not nullish → kept. <kbd>||</kbd> would replace them."},

  {topic:"optional", cat:"Optional + Nullish", d:"medium", code:`const user = {\n  name: "Ravi",\n  address: { city: null },\n  contact: { email: undefined }\n};\nconsole.log(user.address?.city ?? "Unknown City");\nconsole.log(user.contact?.email ?? "Not Provided");`, ans:"Unknown City | Not Provided",
   why:"?. reaches the values (they exist as null/undefined), then ?? supplies fallbacks.",
   deep:"address & contact exist, so ?. reads city (null) and email (undefined). Both are nullish → ?? returns the fallbacks 'Unknown City' and 'Not Provided'."},

  /* ===== NUMBERS ===== */
  {topic:"numbers", cat:"Floating Point", d:"easy", code:`console.log(0.1 + 0.2 === 0.3);`, ans:"false",
   why:"Binary floating point can't represent 0.1/0.2/0.3 exactly.",
   deep:"IEEE-754 doubles store binary fractions; 0.1+0.2 = 0.30000000000000004 ≠ 0.3. Compare with a tolerance like Number.EPSILON."},

  {topic:"numbers", cat:"Numbers", d:"medium", code:`console.log(10 / 0, 0 / 0, -10 / 0);`, ans:"Infinity NaN -Infinity",
   why:"Division by zero gives Infinity; 0/0 is NaN.",
   deep:"JS numbers include Infinity. <kbd>10/0 → Infinity</kbd>, <kbd>-10/0 → -Infinity</kbd>, but <kbd>0/0</kbd> is indeterminate → NaN."},

  {topic:"numbers", cat:"Numbers", d:"hard", code:`console.log(Math.max(), Math.min());`, ans:"-Infinity Infinity",
   why:"With no args, max is -Infinity and min is Infinity.",
   deep:"They return the identity elements: <kbd>Math.max()</kbd> → -Infinity (any number beats it), <kbd>Math.min()</kbd> → Infinity. So an empty array via spread gives surprising results."},

  {topic:"numbers", cat:"Numbers", d:"medium", code:`console.log(parseInt("10px"), Number("10px"), parseInt("px10"));`, ans:"10 NaN NaN",
   why:"parseInt reads leading digits; Number is all-or-nothing.",
   deep:"<kbd>parseInt('10px')</kbd> parses leading digits → 10. <kbd>Number('10px')</kbd> needs the whole string numeric → NaN. <kbd>parseInt('px10')</kbd> starts with a non-digit → NaN."},

  /* ===== STRINGS ===== */
  {topic:"strings", cat:"Strings", d:"easy", code:`console.log("abc".slice(-2), "abcdef".slice(1, 3));`, ans:'"bc" "bc"',
   why:"Negative index counts from the end; end is exclusive.",
   deep:"<kbd>'abc'.slice(-2)</kbd> → last 2 chars → 'bc'. <kbd>'abcdef'.slice(1,3)</kbd> → indices 1,2 → 'bc' (end exclusive)."},

  {topic:"strings", cat:"Strings", d:"medium", code:`console.log("5" * "2", "5" - "2", "5" + "2");`, ans:'10 3 "52"',
   why:"* and - coerce to numbers; + with strings concatenates.",
   deep:"<kbd>'5' * '2'</kbd> → 10 and <kbd>'5' - '2'</kbd> → 3 (numeric coercion), but <kbd>'5' + '2'</kbd> → '52' (concatenation)."},

  {topic:"strings", cat:"Strings", d:"medium", code:`console.log([..."hi!"]);`, ans:"['h', 'i', '!']",
   why:"Spreading a string yields its characters.",
   deep:"Strings are iterable, so spread <kbd>[...'hi!']</kbd> produces an array of characters ['h','i','!'] (code-point aware)."},

  /* ===== COLLECTIONS ===== */
  {topic:"collections", cat:"Map / Set / Symbol", d:"easy", code:`console.log([...new Set([1, 1, 2, 3, 3, 3])]);`, ans:"[1, 2, 3]",
   why:"Set keeps unique values; spread turns it back into an array.",
   deep:"A Set stores each value once. Spreading it back gives the unique values in insertion order → [1,2,3]. Common dedupe trick."},

  {topic:"collections", cat:"Map / Set / Symbol", d:"medium", code:`console.log(Symbol("id") === Symbol("id"));`, ans:"false",
   why:"Every Symbol is unique; the description is just a label.",
   deep:"<kbd>Symbol()</kbd> always creates a brand-new unique value. The 'id' string is only a description for debugging — two symbols with the same description are not equal."},

  {topic:"collections", cat:"Map / Set / Symbol", d:"hard", code:`const s = new Set([NaN, NaN, 0, -0]);\nconsole.log(s.size);`, ans:"2",
   why:"Set uses SameValueZero: NaN equals NaN, and 0 equals -0.",
   deep:"Under SameValueZero (used by Set), <kbd>NaN</kbd> is treated as equal to itself (so only one NaN), and <kbd>0</kbd> and <kbd>-0</kbd> are the same → the set is {NaN, 0} → size 2."},

  /* ===== JSON ===== */
  {topic:"json", cat:"JSON", d:"hard", code:`const result = JSON.stringify({\n  a: undefined,\n  b: () => {},\n  c: Symbol()\n});\nconsole.log(result);`, ans:"{}",
   why:"undefined, functions, and symbols are dropped from objects.",
   deep:"JSON.stringify omits object properties whose values are undefined, functions, or symbols. All three qualify → every key is dropped → '{}'. (In an array they'd become null instead.)"},

  {topic:"json", cat:"JSON", d:"hard", code:`console.log(JSON.stringify([undefined, () => {}, Symbol(), 1]));`, ans:"[null,null,null,1]",
   why:"In arrays, non-serializable values become null (not dropped).",
   deep:"Array positions must be preserved, so undefined/functions/symbols serialize as <kbd>null</kbd> (unlike in objects, where the keys vanish). The number 1 stays."},
];

/* ============================================================
   THEORY LIBRARY — read-and-revise chapters
   block types: {t:'p',html} {t:'h',html} {t:'ul',items:[]} {t:'code',code} {t:'table',rows:[[]]}
   ============================================================ */
export const THEORY = [
  { id:"var-let-const", icon:"📦", title:"var, let & const", summary:"Scope, hoisting, redeclaration, reassignment.",
    blocks:[
      {t:"table", rows:[
        ["Feature","var","let","const"],
        ["Scope","function","block","block"],
        ["Hoisted","yes (→ undefined)","yes (TDZ)","yes (TDZ)"],
        ["Redeclare","✅","❌","❌"],
        ["Reassign","✅","✅","❌"],
        ["Global property","✅ window.x","❌","❌"],
      ]},
      {t:"p", html:"Use <b>const</b> by default, <b>let</b> when you must reassign, and avoid <b>var</b> in new code."},
      {t:"p", html:"<b>const</b> only blocks <i>reassignment</i> of the binding — the contents of an object/array it points to can still change."},
      {t:"code", code:`const arr = [1, 2];\narr.push(3);      // ✅ allowed — mutating contents\nconsole.log(arr); // [1, 2, 3]\n// arr = [];      // ❌ TypeError: Assignment to constant variable`},
    ]},

  { id:"hoisting", icon:"⬆️", title:"Hoisting & the TDZ", summary:"What moves to the top, and what throws.",
    blocks:[
      {t:"p", html:"<b>Hoisting</b>: during compilation, declarations are registered at the top of their scope before code runs."},
      {t:"ul", items:[
        "<kbd>var</kbd> → hoisted and initialized to <kbd>undefined</kbd>.",
        "<kbd>let</kbd>/<kbd>const</kbd> → hoisted but <b>uninitialized</b> (Temporal Dead Zone) → reading early throws <kbd>ReferenceError</kbd>.",
        "<b>Function declarations</b> → hoisted whole (callable before their line).",
        "<b>Function expressions / arrows</b> → only the variable is hoisted, not the function.",
      ]},
      {t:"code", code:`console.log(a); // undefined  (var hoisted)\nvar a = 5;\n\nconsole.log(b); // ReferenceError (TDZ)\nlet b = 5;\n\nsayHi();        // "hi"  (function declaration hoisted)\nfunction sayHi() { console.log("hi"); }`},
    ]},

  { id:"scope-closures", icon:"🔒", title:"Scope & Closures", summary:"Lexical scope and remembered variables.",
    blocks:[
      {t:"p", html:"<b>Lexical scope</b>: a function can read variables from where it was <i>defined</i>. Inner scopes see outer ones, not vice-versa."},
      {t:"p", html:"A <b>closure</b> is a function plus the variables it captured — they stay alive even after the outer function returns."},
      {t:"code", code:`function makeCounter() {\n  let count = 0;                 // private state\n  return () => ++count;\n}\nconst inc = makeCounter();\nconsole.log(inc(), inc()); // 1 2`},
      {t:"p", html:"Uses: data privacy, factory functions, memoization, event handlers, and the <kbd>let</kbd>-in-a-loop fix."},
    ]},

  { id:"this", icon:"👉", title:"The 'this' keyword", summary:"Decided by the call site (except arrows).",
    blocks:[
      {t:"ul", items:[
        "<kbd>obj.fn()</kbd> → <kbd>this</kbd> = obj (object before the dot).",
        "Plain call <kbd>fn()</kbd> → global object, or <kbd>undefined</kbd> in strict mode.",
        "Callbacks (setTimeout/forEach/map) are plain calls → <kbd>this</kbd> is lost.",
        "<b>Arrow functions</b> have no own <kbd>this</kbd> — they inherit it lexically.",
        "<kbd>new Fn()</kbd> → <kbd>this</kbd> = the new object.",
      ]},
      {t:"h", html:"call / apply / bind"},
      {t:"code", code:`function greet(g) { return g + " " + this.name; }\nconst user = { name: "Abhi" };\ngreet.call(user, "Hi");          // "Hi Abhi"  (args list)\ngreet.apply(user, ["Hi"]);       // "Hi Abhi"  (args array)\nconst bound = greet.bind(user);  // returns a new function\nbound("Hi");                     // "Hi Abhi"`},
      {t:"p", html:"<b>call/apply</b> invoke immediately; <b>bind</b> returns a permanently-bound copy."},
    ]},

  { id:"arrow-vs-regular", icon:"🏹", title:"Arrow vs Regular Functions", summary:"this, arguments, new, hoisting.",
    blocks:[
      {t:"table", rows:[
        ["","Arrow","Regular"],
        ["this","lexical (inherited)","dynamic (call site)"],
        ["arguments","❌ none","✅ available"],
        ["new (constructor)","❌ cannot","✅ can"],
        ["prototype","❌ none","✅ has one"],
        ["hoisting","as variable","declaration hoisted"],
      ]},
      {t:"p", html:"Reach for arrows in callbacks (to keep the outer <kbd>this</kbd>); use regular functions for methods, constructors, and when you need <kbd>arguments</kbd>."},
    ]},

  { id:"event-loop", icon:"🔁", title:"The Event Loop", summary:"Call stack, microtasks, macrotasks.",
    blocks:[
      {t:"p", html:"JS is single-threaded. Order: run all <b>synchronous</b> code → drain <b>all microtasks</b> → run <b>one macrotask</b> → repeat."},
      {t:"ul", items:[
        "<b>Microtasks</b>: Promise <kbd>.then</kbd>/<kbd>await</kbd>, <kbd>queueMicrotask</kbd>.",
        "<b>Macrotasks</b>: <kbd>setTimeout</kbd>, <kbd>setInterval</kbd>, I/O, events.",
      ]},
      {t:"code", code:`console.log("start");\nsetTimeout(() => console.log("timeout"), 0);\nPromise.resolve().then(() => console.log("promise"));\nconsole.log("end");\n// start → end → promise → timeout`},
    ]},

  { id:"promises", icon:"🤝", title:"Promises (in depth)", summary:"States, creating, chaining, combinators, patterns, pitfalls.",
    blocks:[
      {t:"p", html:"A <b>Promise</b> is an object representing the eventual result of an async operation. It settles <b>once</b>: <i>pending → fulfilled</i> (with a value) or <i>pending → rejected</i> (with a reason)."},
      {t:"h", html:"Creating a promise"},
      {t:"code", code:`const p = new Promise((resolve, reject) => {\n  setTimeout(() => {\n    const ok = true;\n    ok ? resolve("done") : reject(new Error("failed"));\n  }, 500);\n});\n// shortcuts:\nPromise.resolve(42);          // already-fulfilled\nPromise.reject(new Error()); // already-rejected`},
      {t:"h", html:"Consuming: then / catch / finally"},
      {t:"code", code:`p.then(value => console.log(value))      // on fulfill\n .catch(err => console.error(err))        // on reject (from anywhere above)\n .finally(() => console.log("cleanup"));  // always runs, no argument`},
      {t:"h", html:"Chaining rules"},
      {t:"ul", items:[
        "Return a <b>value</b> from <kbd>.then</kbd> → it becomes the next <kbd>.then</kbd>'s input.",
        "Return a <b>promise</b> → the chain waits for it to settle.",
        "<b>throw</b> (or return a rejected promise) → skip to the nearest <kbd>.catch</kbd>.",
        "A <kbd>.catch</kbd> that returns a value <b>recovers</b> the chain — it continues fulfilled.",
        "<kbd>.finally</kbd> runs on both paths and passes the result through.",
      ]},
      {t:"code", code:`Promise.resolve(1)\n  .then(v => v + 1)               // 2\n  .then(v => { throw new Error("boom"); })\n  .then(v => "skipped")           // skipped\n  .catch(e => "recovered")        // catches, returns a value\n  .then(v => console.log(v));     // "recovered"`},
      {t:"h", html:"Combinators"},
      {t:"table", rows:[
        ["Method","Fulfills when…","Rejects when…","Result"],
        ["all","all fulfill","any rejects (fast)","array of values"],
        ["allSettled","all settle","never","array of {status, value/reason}"],
        ["race","first settles","first settles (if reject)","that value/reason"],
        ["any","first fulfills","all reject","first value / AggregateError"],
      ]},
      {t:"code", code:`await Promise.all([p1, p2, p3]);     // [v1, v2, v3]  (or throws)\nawait Promise.allSettled([p1, p2]);  // [{status:"fulfilled",value},{status:"rejected",reason}]\nawait Promise.race([slow, fast]);    // whichever settles first\nawait Promise.any([p1, p2]);         // first SUCCESS`},
      {t:"h", html:"Useful patterns"},
      {t:"code", code:`// promisify setTimeout\nconst delay = ms => new Promise(r => setTimeout(r, ms));\nawait delay(1000);\n\n// run in PARALLEL (start all, then await)\nconst [a, b] = await Promise.all([fetchA(), fetchB()]);\n\n// map a list to promises\nconst users = await Promise.all(ids.map(id => fetchUser(id)));`},
      {t:"h", html:"Common pitfalls"},
      {t:"ul", items:[
        "Forgetting to <b>return</b> the inner promise inside <kbd>.then</kbd> → the chain doesn't wait.",
        "<kbd>.then(doStuff())</kbd> calls <kbd>doStuff</kbd> immediately — pass a function: <kbd>.then(doStuff)</kbd> or <kbd>.then(() => doStuff())</kbd>.",
        "Unhandled rejections — always end a chain with <kbd>.catch</kbd> (or use try/catch with await).",
        "The executor passed to <kbd>new Promise</kbd> runs <b>synchronously</b>; only the <kbd>.then</kbd> callbacks are microtasks.",
      ]},
    ]},

  { id:"async-await", icon:"⏳", title:"async / await (in depth)", summary:"Unwrapping promises, errors, sequential vs parallel, loops.",
    blocks:[
      {t:"p", html:"<kbd>async</kbd> marks a function that always returns a Promise. <kbd>await</kbd> pauses inside it until a promise settles, then returns its value (or throws its reason). It's sugar over <kbd>.then</kbd> that reads like synchronous code."},
      {t:"code", code:`async function getNumber() { return 10; } // returns Promise<10>\n\nasync function main() {\n  const n = await getNumber(); // unwraps → 10\n  console.log(n);\n}`},
      {t:"h", html:"Error handling"},
      {t:"code", code:`async function load() {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error("HTTP " + res.status);\n    return await res.json();\n  } catch (err) {\n    console.error("failed:", err.message);\n  } finally {\n    hideSpinner();\n  }\n}\n// or handle at the call site:\nload().catch(err => console.error(err));`},
      {t:"h", html:"Sequential vs Parallel (important!)"},
      {t:"p", html:"Awaiting one-by-one is <b>sequential</b> — each waits for the previous. To run independent tasks together, start them all and await with <kbd>Promise.all</kbd>."},
      {t:"code", code:`// ❌ Sequential — ~3s total\nconst a = await taskA(); // 1s\nconst b = await taskB(); // 1s\nconst c = await taskC(); // 1s\n\n// ✅ Parallel — ~1s total\nconst [a, b, c] = await Promise.all([taskA(), taskB(), taskC()]);`},
      {t:"h", html:"await in loops"},
      {t:"p", html:"<kbd>for...of</kbd> respects <kbd>await</kbd> (runs in order). <kbd>Array.forEach</kbd> does <b>not</b> await — its callback runs async and the loop moves on immediately."},
      {t:"code", code:`for (const id of ids) {      // ✅ waits each iteration\n  await process(id);\n}\n\nids.forEach(async id => {    // ❌ does NOT wait — fires all at once\n  await process(id);\n});`},
      {t:"h", html:"Top-level await"},
      {t:"code", code:`// Allowed at the top of ES modules — no async wrapper needed\nconst data = await fetch("/api").then(r => r.json());`},
      {t:"ul", items:[
        "Every <kbd>await</kbd> schedules the rest of the function as a microtask.",
        "<kbd>return await x</kbd> ≈ <kbd>return x</kbd>, but <kbd>return await</kbd> keeps the value inside your <kbd>try/catch</kbd>.",
        "An uncaught throw in an async function becomes a rejected promise.",
      ]},
    ]},

  { id:"types", icon:"🧩", title:"Data Types", summary:"7 primitives + objects; value vs reference.",
    blocks:[
      {t:"ul", items:[
        "<b>Primitives</b> (immutable, copied by value): string, number, boolean, null, undefined, symbol, bigint.",
        "<b>Objects</b> (mutable, copied by reference): objects, arrays, functions, dates, Map/Set…",
      ]},
      {t:"code", code:`let a = 1, b = a; a = 2;\nconsole.log(b);   // 1  (primitive copied by value)\n\nconst o1 = { n: 1 }, o2 = o1; o1.n = 9;\nconsole.log(o2.n); // 9  (same reference)`},
    ]},

  { id:"typeof", icon:"🏷️", title:"typeof & type checking", summary:"Quirks: null, NaN, arrays, functions.",
    blocks:[
      {t:"code", code:`typeof 42          // "number"\ntypeof "hi"        // "string"\ntypeof undefined   // "undefined"\ntypeof null        // "object"   ← historic bug\ntypeof NaN         // "number"\ntypeof function(){} // "function"\ntypeof []          // "object"\nArray.isArray([])  // true   ← use this for arrays`},
      {t:"p", html:"<kbd>typeof</kbd> is safe on undeclared variables (returns 'undefined'). <kbd>typeof typeof x</kbd> is always 'string'."},
    ]},

  { id:"equality", icon:"⚖️", title:"== vs === (Coercion)", summary:"Loose equality's surprising rules.",
    blocks:[
      {t:"ul", items:[
        "<kbd>===</kbd> compares value <b>and</b> type — no coercion. Prefer it.",
        "<kbd>==</kbd> coerces: booleans→numbers, then strings→numbers; objects→primitive.",
        "<kbd>null == undefined</kbd> is true, but they don't loosely-equal anything else.",
        "<kbd>NaN</kbd> is not equal to anything, including itself.",
      ]},
      {t:"code", code:`0 == "";          // true\n0 == "0";         // true\n"" == "0";        // false\nnull == undefined; // true\nnull == 0;        // false\n[] == ![];        // true  (→ 0 == 0)\nNaN === NaN;      // false  (use Number.isNaN)`},
    ]},

  { id:"truthy-falsy", icon:"✅", title:"Truthy & Falsy", summary:"The 8 falsy values; ?? vs ||.",
    blocks:[
      {t:"p", html:"Falsy values (everything else is truthy): <kbd>false</kbd>, <kbd>0</kbd>, <kbd>-0</kbd>, <kbd>0n</kbd>, <kbd>\"\"</kbd>, <kbd>null</kbd>, <kbd>undefined</kbd>, <kbd>NaN</kbd>."},
      {t:"code", code:`0 || "fallback";   // "fallback"  (0 is falsy)\n0 ?? "fallback";   // 0           (?? only for null/undefined)\n"" || "x";         // "x"\n"" ?? "x";         // ""`},
      {t:"p", html:"Use <kbd>??</kbd> when 0, '' or false are valid values you want to keep."},
    ]},

  { id:"arrays", icon:"📚", title:"Arrays (methods & usage)", summary:"Create, add/remove, search, iterate, reshape, patterns.",
    blocks:[
      {t:"h", html:"Creating"},
      {t:"code", code:`[1, 2, 3];\nArray(3).fill(0);                      // [0, 0, 0]\nArray.from("abc");                      // ['a','b','c']\nArray.from({ length: 3 }, (_, i) => i); // [0, 1, 2]\nArray.of(7);                           // [7]  (vs Array(7) = 7 empty slots)\n[...new Set([1, 1, 2])];                // [1, 2]  (dedupe)`},
      {t:"h", html:"Add / remove (mutating)"},
      {t:"table", rows:[
        ["Method","Does","Returns"],
        ["push(x)","add to end","new length"],
        ["pop()","remove last","removed item"],
        ["unshift(x)","add to front","new length"],
        ["shift()","remove first","removed item"],
        ["splice(i, n, ...add)","remove/insert at i","removed items"],
      ]},
      {t:"h", html:"Search & access"},
      {t:"code", code:`const a = [10, 20, 30, 20];\na.at(-1);              // 20   (negative index)\na.indexOf(20);         // 1\na.lastIndexOf(20);     // 3\na.includes(30);        // true\na.find(x => x > 15);   // 20   (first matching value)\na.findIndex(x => x > 15); // 1\na.findLast(x => x > 15);  // 20`},
      {t:"h", html:"Iterate & transform (non-mutating)"},
      {t:"code", code:`[1,2,3].map(x => x * 2);          // [2, 4, 6]\n[1,2,3,4].filter(x => x % 2);     // [1, 3]\n[1,2,3,4].reduce((s, x) => s + x, 0); // 10\n[1,2,3].some(x => x > 2);         // true\n[1,2,3].every(x => x > 0);        // true\n[1,2,3].forEach(x => log(x));     // side effects, returns undefined`},
      {t:"h", html:"Reshape"},
      {t:"code", code:`[1,2,3,4].slice(1, 3);    // [2, 3]   (copy, end exclusive)\n[1,2].concat([3,4]);      // [1,2,3,4]\n[1,[2,[3]]].flat();       // [1, 2, [3]]  (depth 1)\n[1,2].flatMap(x => [x, x*10]); // [1,10,2,20]\n["a","b"].join("-");     // "a-b"\n[3,1,2].sort((a,b)=>a-b); // [1,2,3]  (numeric — default is string sort!)\n[1,2,3].reverse();        // [3,2,1]  (mutates)`},
      {t:"table", rows:[
        ["Mutating (changes original)","Non-mutating (returns new)"],
        ["push, pop, shift, unshift","map, filter, reduce, slice"],
        ["splice, sort, reverse, fill","concat, flat, flatMap, join"],
      ]},
      {t:"h", html:"Handy patterns"},
      {t:"code", code:`const unique = [...new Set(arr)];                  // dedupe\nconst sum    = arr.reduce((a, b) => a + b, 0);     // sum\nconst max    = Math.max(...arr);                   // max\nconst range  = Array.from({ length: 5 }, (_, i) => i); // [0,1,2,3,4]\nconst byType = arr.reduce((m, x) => {              // group by\n  (m[x.type] ||= []).push(x); return m;\n}, {});`},
    ]},

  { id:"strings", icon:"🔤", title:"Strings (methods & usage)", summary:"Inspect, search, slice, transform, split/join.",
    blocks:[
      {t:"p", html:"Strings are <b>immutable</b> — every method returns a <i>new</i> string. Template literals allow interpolation and multi-line text."},
      {t:"code", code:`const name = "Abhi";\nconst msg = \`Hi \${name}, you have \${2 + 3} msgs\`; // "Hi Abhi, you have 5 msgs"`},
      {t:"h", html:"Inspect"},
      {t:"code", code:`const s = "hello";\ns.length;         // 5\ns[0];             // "h"\ns.at(-1);         // "o"  (negative index)\ns.charAt(1);      // "e"\ns.charCodeAt(0);  // 104  (UTF-16 code)\ns.includes("ell"); // true`},
      {t:"h", html:"Search"},
      {t:"code", code:`const s = "the cat sat";\ns.indexOf("at");      // 5\ns.lastIndexOf("at");  // 9\ns.startsWith("the");  // true\ns.endsWith("sat");    // true\ns.match(/at/g);       // ['at', 'at']\n[...s.matchAll(/a(t)/g)].length; // 2`},
      {t:"h", html:"Extract"},
      {t:"code", code:`const s = "javascript";\ns.slice(0, 4);     // "java"\ns.slice(-6);       // "script"  (from the end)\ns.substring(4, 0); // "java"    (swaps args; no negatives)`},
      {t:"h", html:"Transform"},
      {t:"code", code:`"  hi  ".trim();              // "hi"\n"hi".toUpperCase();           // "HI"\n"Hi".toLowerCase();           // "hi"\n"5".padStart(3, "0");         // "005"\n"5".padEnd(3, "*");           // "5**"\n"ab".repeat(3);               // "ababab"\n"a-b-a".replace("a", "X");    // "X-b-a"  (first only)\n"a-b-a".replaceAll("a", "X"); // "X-b-X"`},
      {t:"h", html:"Split / join / convert"},
      {t:"code", code:`"a,b,c".split(",");   // ['a','b','c']\n"abc".split("");      // ['a','b','c']\n[..."abc"];           // ['a','b','c']  (spread)\n['a','b'].join("");   // "ab"\nString(123);          // "123"\n(255).toString(16);   // "ff"  (hex)`},
      {t:"p", html:"Reverse a string with <kbd>[...s].reverse().join(\"\")</kbd>. Since each method returns a new string, you can chain freely: <kbd>s.trim().toLowerCase().replaceAll(\" \", \"-\")</kbd>."},
    ]},

  { id:"copying", icon:"🧱", title:"Copying Objects", summary:"Shallow vs deep copies.",
    blocks:[
      {t:"p", html:"<b>Shallow</b> copies duplicate the top level only; nested objects stay shared."},
      {t:"code", code:`const copy  = { ...obj };            // shallow\nconst copy2 = Object.assign({}, obj); // shallow\n\nconst deep  = structuredClone(obj);          // deep (modern)\nconst deep2 = JSON.parse(JSON.stringify(obj)); // deep, but drops\n                       // functions, undefined, Dates→strings`},
      {t:"p", html:"For reliable deep copies use <kbd>structuredClone</kbd> (or a library's cloneDeep)."},
    ]},

  { id:"prototypes", icon:"🧬", title:"Prototypes & Inheritance", summary:"The chain, instanceof, classes.",
    blocks:[
      {t:"p", html:"Every object has a hidden <kbd>[[Prototype]]</kbd>. Missing-property reads walk up the chain until found or <kbd>null</kbd>."},
      {t:"code", code:`function Animal(name){ this.name = name; }\nAnimal.prototype.speak = function(){ return this.name + " sound"; };\n\nfunction Dog(name){ Animal.call(this, name); }\nDog.prototype = Object.create(Animal.prototype);\nDog.prototype.constructor = Dog;\n\nconst d = new Dog("Spike");\nd instanceof Dog;    // true\nd instanceof Animal; // true`},
      {t:"p", html:"<b>class</b> is syntactic sugar over this prototype mechanism."},
    ]},

  { id:"oop", icon:"🏛️", title:"OOP in JavaScript", summary:"4 pillars, classes, inheritance, encapsulation, polymorphism.",
    blocks:[
      {t:"p", html:"Object-Oriented Programming organizes code around <b>objects</b> that bundle data + behavior. JS does OOP via prototypes, with <kbd>class</kbd> as modern syntax."},
      {t:"h", html:"The 4 pillars"},
      {t:"ul", items:[
        "<b>Encapsulation</b> — bundle state + methods together; hide internals (private fields).",
        "<b>Abstraction</b> — expose a simple interface, hide the complexity.",
        "<b>Inheritance</b> — a class derives from another with <kbd>extends</kbd>.",
        "<b>Polymorphism</b> — subclasses override methods; the same call behaves differently.",
      ]},
      {t:"h", html:"Classes"},
      {t:"code", code:`class Person {\n  #ssn;                      // private field\n  static species = "human";  // static (lives on the class)\n  constructor(name, ssn) {\n    this.name = name;         // public field\n    this.#ssn = ssn;\n  }\n  greet() { return \`Hi, I'm \${this.name}\`; } // method (on prototype)\n  get id() { return this.#ssn.slice(-4); }    // getter\n  set rename(n) { this.name = n; }            // setter\n}\nconst p = new Person("Abhi", "123456789");\np.greet();        // "Hi, I'm Abhi"\np.id;             // "6789"  (no parens — getter)\np.rename = "Sam"; // setter\nPerson.species;   // "human"`},
      {t:"h", html:"Inheritance & polymorphism"},
      {t:"code", code:`class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return \`\${this.name} makes a sound\`; }\n}\nclass Dog extends Animal {\n  speak() { return \`\${this.name} barks\`; } // override (polymorphism)\n  describe() { return super.speak(); }      // call the parent\n}\nnew Dog("Spike").speak(); // "Spike barks"`},
      {t:"h", html:"Encapsulation (private state)"},
      {t:"code", code:`class Counter {\n  #count = 0;                 // truly private\n  inc() { this.#count++; }\n  get value() { return this.#count; }\n}\nconst c = new Counter();\nc.inc();\nc.value;     // 1\n// c.#count; // ❌ SyntaxError — private outside the class`},
      {t:"p", html:"<b>class</b> is sugar over constructor functions + prototypes; <kbd>instanceof</kbd> walks the prototype chain. Methods live on the prototype (shared by all instances); fields live on each instance."},
    ]},

  { id:"es6", icon:"✨", title:"ES6+ Features", summary:"The modern toolkit.",
    blocks:[
      {t:"ul", items:[
        "let/const, arrow functions, template literals <kbd>`Hi ${name}`</kbd>",
        "Destructuring: <kbd>const { a, b } = obj</kbd>, <kbd>const [x, y] = arr</kbd>",
        "Default params, spread <kbd>...</kbd> and rest <kbd>...args</kbd>",
        "Object shorthand, computed keys, optional chaining <kbd>?.</kbd>, nullish <kbd>??</kbd>",
        "Promises, async/await, modules (import/export), Map/Set/Symbol, generators",
      ]},
      {t:"code", code:`const { name, age = 18 } = user;       // destructuring + default\nconst merged = { ...a, ...b };          // spread\nconst sum = (...nums) => nums.reduce((x,y)=>x+y, 0); // rest\nconst city = user?.address?.city ?? "N/A";  // ?. and ??`},
    ]},

  { id:"null-undefined", icon:"🕳️", title:"null vs undefined", summary:"Two kinds of 'nothing'.",
    blocks:[
      {t:"table", rows:[
        ["","undefined","null"],
        ["Meaning","not assigned yet","intentional empty"],
        ["Set by","the engine","the developer"],
        ["typeof","\"undefined\"","\"object\""],
      ]},
      {t:"p", html:"<kbd>null == undefined</kbd> is true; <kbd>null === undefined</kbd> is false."},
    ]},

  { id:"debounce-throttle", icon:"🎛️", title:"Debounce vs Throttle", summary:"Rate-limiting event handlers.",
    blocks:[
      {t:"ul", items:[
        "<b>Debounce</b>: run only after events stop firing for N ms (search box, resize).",
        "<b>Throttle</b>: run at most once every N ms (scroll, mousemove).",
      ]},
      {t:"code", code:`function debounce(fn, ms) {\n  let t;\n  return (...args) => {\n    clearTimeout(t);\n    t = setTimeout(() => fn(...args), ms);\n  };\n}\n\nfunction throttle(fn, ms) {\n  let last = 0;\n  return (...args) => {\n    const now = Date.now();\n    if (now - last >= ms) { last = now; fn(...args); }\n  };\n}`},
    ]},

  { id:"dom", icon:"🌳", title:"The DOM", summary:"Select, traverse, create, edit, style, and handle events.",
    blocks:[
      {t:"p", html:"The <b>DOM</b> (Document Object Model) is a live tree of objects representing the HTML. JS reads and changes the page through <kbd>document</kbd>."},
      {t:"h", html:"Selecting"},
      {t:"code", code:`document.getElementById("app");\ndocument.querySelector(".btn");        // first match (CSS selector)\ndocument.querySelectorAll("li");       // static NodeList of all matches\ndocument.getElementsByClassName("x");  // live HTMLCollection`},
      {t:"h", html:"Traversing"},
      {t:"code", code:`el.parentElement;\nel.children;            // element children\nel.firstElementChild;\nel.nextElementSibling;\nel.closest(".card");    // nearest ancestor matching a selector`},
      {t:"h", html:"Create & insert"},
      {t:"code", code:`const li = document.createElement("li");\nli.textContent = "New item";\nlist.append(li);        // add at end\nlist.prepend(li);       // add at start\nref.before(li); ref.after(li);\nli.remove();            // delete\nli.replaceWith(other);`},
      {t:"h", html:"Content & attributes"},
      {t:"code", code:`el.textContent = "safe text";   // text only (XSS-safe)\nel.innerHTML = "<b>html</b>";   // parses HTML (XSS risk!)\ninput.value = "typed";\nel.setAttribute("title", "hi");\nel.getAttribute("title");\nel.dataset.userId;              // reads data-user-id\nel.classList.add("active");\nel.classList.toggle("open");\nel.classList.contains("active");`},
      {t:"h", html:"Styling"},
      {t:"code", code:`el.style.color = "red";          // inline style\ngetComputedStyle(el).fontSize;   // resolved value\nel.classList.add("highlight");   // prefer classes over inline styles`},
      {t:"h", html:"Events"},
      {t:"code", code:`btn.addEventListener("click", (e) => {\n  e.preventDefault();    // stop default (form submit, link nav)\n  e.stopPropagation();   // stop bubbling\n  console.log(e.target); // the element that fired the event\n});\n// delegation: ONE listener on the parent\nlist.addEventListener("click", (e) => {\n  if (e.target.matches("li")) console.log(e.target.textContent);\n});`},
      {t:"ul", items:[
        "Events <b>bubble</b> up by default (child → ancestors); pass <kbd>{ capture: true }</kbd> to go top-down.",
        "Remove listeners with <kbd>removeEventListener</kbd> (same function reference) to avoid leaks.",
      ]},
    ]},

  { id:"bom", icon:"🪟", title:"The BOM", summary:"window, location, history, navigator, timers.",
    blocks:[
      {t:"p", html:"The <b>BOM</b> (Browser Object Model) is everything the browser exposes <i>around</i> the page. The global object is <kbd>window</kbd> — your globals and the DOM hang off it."},
      {t:"h", html:"window & dialogs"},
      {t:"code", code:`window.innerWidth; window.innerHeight; // viewport size\nwindow.scrollY;                        // scroll position\nwindow.scrollTo(0, 0);\nalert("hi"); confirm("sure?"); prompt("name?");`},
      {t:"h", html:"location (the URL)"},
      {t:"code", code:`location.href;       // full URL\nlocation.pathname;   // "/page"\nlocation.search;     // "?q=1"\nlocation.hash;       // "#section"\nlocation.assign("/next"); // navigate\nlocation.reload();        // refresh`},
      {t:"h", html:"history"},
      {t:"code", code:`history.back();\nhistory.forward();\nhistory.go(-2);\nhistory.pushState({}, "", "/new-url"); // SPA routing (no reload)`},
      {t:"h", html:"navigator & screen"},
      {t:"code", code:`navigator.userAgent;   // browser info string\nnavigator.language;    // "en-US"\nnavigator.onLine;      // true / false\nnavigator.geolocation.getCurrentPosition(pos => console.log(pos.coords));\nscreen.width; screen.height;`},
      {t:"h", html:"Timers"},
      {t:"code", code:`const t = setTimeout(() => run(), 1000);  clearTimeout(t);\nconst i = setInterval(() => tick(), 1000); clearInterval(i);`},
      {t:"p", html:"Browser storage (<kbd>localStorage</kbd> / <kbd>sessionStorage</kbd>) is also part of the BOM — see the next chapter."},
    ]},

  { id:"storage", icon:"🗃️", title:"Cookies / local / session", summary:"Browser storage compared.",
    blocks:[
      {t:"table", rows:[
        ["","localStorage","sessionStorage","Cookies"],
        ["Size","~5–10 MB","~5–10 MB","~4 KB"],
        ["Expires","never","tab close","set per cookie"],
        ["Sent to server","no","no","yes (every request)"],
        ["Scope","all tabs","one tab","all tabs"],
      ]},
      {t:"p", html:"Use localStorage for persistent client data, sessionStorage for per-tab temp data, cookies for auth/session tokens sent to the server."},
    ]},

  { id:"json", icon:"📦", title:"JSON limits", summary:"What stringify drops or breaks on.",
    blocks:[
      {t:"ul", items:[
        "In <b>objects</b>: <kbd>undefined</kbd>, functions and symbols are dropped.",
        "In <b>arrays</b>: those become <kbd>null</kbd> (positions kept).",
        "Throws on circular references; Dates become ISO strings; class methods are lost.",
      ]},
      {t:"code", code:`JSON.stringify({ a: undefined, b: () => {}, c: 1 });\n// '{\"c\":1}'\nJSON.stringify([undefined, () => {}, 1]);\n// '[null,null,1]'`},
    ]},

  { id:"memory", icon:"🧹", title:"Garbage Collection & Leaks", summary:"Reachability + common leaks.",
    blocks:[
      {t:"p", html:"V8 uses <b>mark-and-sweep</b>: starting from roots (globals, stack), it marks reachable objects and frees the rest. You don't free memory manually — you drop references."},
      {t:"ul", items:[
        "Common leaks: forgotten timers/intervals, un-removed event listeners, detached DOM kept in JS, growing global caches/closures.",
        "Fixes: <kbd>clearInterval</kbd>, <kbd>removeEventListener</kbd>, null-out references, use <kbd>WeakMap</kbd>/<kbd>WeakSet</kbd> for metadata.",
      ]},
    ]},

  { id:"modules", icon:"📤", title:"Modules & Tree Shaking", summary:"import/export and dead-code removal.",
    blocks:[
      {t:"p", html:"ES modules have static <kbd>import</kbd>/<kbd>export</kbd>, enabling bundlers to <b>tree-shake</b> (drop unused exports)."},
      {t:"code", code:`// math.js\nexport const add = (a, b) => a + b;   // named (tree-shakeable)\nexport const sub = (a, b) => a - b;\n\n// app.js\nimport { add } from "./math.js";       // only 'add' is bundled`},
      {t:"p", html:"Prefer <b>named exports</b> for better tree-shaking; default exports are harder to eliminate."},
    ]},

  { id:"event-delegation", icon:"🎯", title:"Event Delegation", summary:"One listener via bubbling.",
    blocks:[
      {t:"p", html:"Attach a single listener to a parent and use <b>event bubbling</b> + <kbd>event.target</kbd> instead of many child listeners. Great for dynamic lists."},
      {t:"code", code:`document.getElementById("list").addEventListener("click", (e) => {\n  if (e.target.matches("li")) {\n    console.log("Clicked:", e.target.textContent);\n  }\n});`},
    ]},
];

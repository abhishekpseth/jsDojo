/* ============================================================
   PRACTICE PROBLEMS — a coding-practice checklist.
   Each problem: { id, title, d (easy|medium|hard), src ('file'|'mine'),
                   prompt, solution }
   src "file"  → 📁 already solved in the user's repo
   src "mine"  → ✨ added solution
   Solutions are revealed on demand in the UI.
   ============================================================ */

export const PRACTICE = [
  /* ---------------- 1. STRINGS ---------------- */
  {
    id: "strings",
    icon: "🔤",
    name: "Strings",
    problems: [
      {
        id: "str-reverse", title: "Reverse a string (with and without built-ins)", d: "easy", src: "mine",
        prompt: "Return the characters of a string in reverse order — once using built-ins, once manually.",
        solution: `// with built-ins
const reverse = (s) => s.split("").reverse().join("");

// without built-ins
function reverseManual(s) {
  let out = "";
  for (let i = s.length - 1; i >= 0; i--) out += s[i];
  return out;
}`,
      },
      {
        id: "str-palindrome", title: "Check if a string is a palindrome", d: "easy", src: "mine",
        prompt: "Ignore case and non-alphanumerics; return true if it reads the same forwards and backwards.",
        solution: `const isPalindrome = (s) => {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === clean.split("").reverse().join("");
};`,
      },
      {
        id: "str-vowels", title: "Count vowels and consonants", d: "easy", src: "mine",
        prompt: "Return how many vowels and consonants appear (letters only).",
        solution: `function countVowelsConsonants(s) {
  let vowels = 0, consonants = 0;
  for (const ch of s.toLowerCase()) {
    if (/[a-z]/.test(ch)) "aeiou".includes(ch) ? vowels++ : consonants++;
  }
  return { vowels, consonants };
}`,
      },
      {
        id: "str-l06", title: "String exercises (Do_some_coding/L06)", d: "easy", src: "file",
        prompt: "Work through the string drills in your lesson files.",
        solution: `// These live in your repo:
//   Do_some_coding/L06_strings.js
//   Do_some_coding/L06_exercises.js
// Open them for the worked solutions.`,
      },
      {
        id: "str-titlecase", title: "Capitalize the first letter of every word (title case)", d: "medium", src: "mine",
        prompt: "Convert 'hello world' → 'Hello World'.",
        solution: `const titleCase = (s) =>
  s.toLowerCase().replace(/\\b\\w/g, (c) => c.toUpperCase());`,
      },
      {
        id: "str-freq", title: "Count occurrences of each character → frequency map", d: "medium", src: "mine",
        prompt: "Return an object mapping each character to its count.",
        solution: `function charFrequency(s) {
  const map = {};
  for (const ch of s) map[ch] = (map[ch] || 0) + 1;
  return map;
}`,
      },
      {
        id: "str-firstunique", title: "Find the first non-repeating character", d: "medium", src: "mine",
        prompt: "Return the first character that appears exactly once, else null.",
        solution: `function firstNonRepeating(s) {
  const count = {};
  for (const ch of s) count[ch] = (count[ch] || 0) + 1;
  for (const ch of s) if (count[ch] === 1) return ch;
  return null;
}`,
      },
      {
        id: "str-anagram", title: "Check if two strings are anagrams", d: "medium", src: "mine",
        prompt: "Ignore case and spaces; true if both contain the same letters.",
        solution: `function isAnagram(a, b) {
  const norm = (s) => s.toLowerCase().replace(/\\s/g, "").split("").sort().join("");
  return norm(a) === norm(b);
}`,
      },
      {
        id: "str-truncate", title: "Truncate a string to N chars with …", d: "medium", src: "mine",
        prompt: "If longer than n, cut and append an ellipsis.",
        solution: `const truncate = (s, n) => (s.length <= n ? s : s.slice(0, n) + "…");`,
      },
      {
        id: "str-trim", title: "Implement a basic String.prototype.trim polyfill", d: "hard", src: "mine",
        prompt: "Strip leading and trailing whitespace without using trim().",
        solution: `String.prototype.myTrim = function () {
  return this.replace(/^\\s+|\\s+$/g, "");
};`,
      },
      {
        id: "str-longest-unique", title: "Longest substring without repeating characters", d: "hard", src: "mine",
        prompt: "Return the length of the longest substring with all-unique characters (sliding window).",
        solution: `function longestUnique(s) {
  let start = 0, best = 0;
  const seen = new Map();
  for (let i = 0; i < s.length; i++) {
    if (seen.has(s[i]) && seen.get(s[i]) >= start) start = seen.get(s[i]) + 1;
    seen.set(s[i], i);
    best = Math.max(best, i - start + 1);
  }
  return best;
}`,
      },
    ],
  },

  /* ---------------- 2. ARRAYS ---------------- */
  {
    id: "arrays",
    icon: "📚",
    name: "Arrays",
    problems: [
      {
        id: "arr-l08", title: "Array exercises (Do_some_coding/L08)", d: "easy", src: "file",
        prompt: "Work through the array drills in your lesson files.",
        solution: `// These live in your repo:
//   Do_some_coding/L08_Arrays.js
//   Do_some_coding/L08_exercises.js`,
      },
      {
        id: "arr-stats", title: "Find max / min / sum / average of an array", d: "easy", src: "mine",
        prompt: "Return all four aggregate stats.",
        solution: `function stats(arr) {
  const sum = arr.reduce((a, b) => a + b, 0);
  return { max: Math.max(...arr), min: Math.min(...arr), sum, avg: sum / arr.length };
}`,
      },
      {
        id: "arr-dedupe", title: "Remove duplicates (Set vs filter vs reduce)", d: "easy", src: "mine",
        prompt: "Three ways to get the unique values of an array.",
        solution: `const uniqSet = (a) => [...new Set(a)];
const uniqFilter = (a) => a.filter((v, i) => a.indexOf(v) === i);
const uniqReduce = (a) => a.reduce((acc, v) => (acc.includes(v) ? acc : [...acc, v]), []);`,
      },
      {
        id: "arr-reverse", title: "Reverse an array in place", d: "easy", src: "mine",
        prompt: "Two-pointer swap, no new array.",
        solution: `function reverseInPlace(a) {
  let i = 0, j = a.length - 1;
  while (i < j) { [a[i], a[j]] = [a[j], a[i]]; i++; j--; }
  return a;
}`,
      },
      {
        id: "arr-flatten", title: "flattenArray — flatten arbitrarily nested arrays", d: "medium", src: "file",
        prompt: "flattenArray([1,[2,[3,4],5],6]) → [1,2,3,4,5,6]. (practiceProblems #1)",
        solution: `const flattenArray = (arr) => {
  let result = [];
  arr.forEach((el) => {
    if (Array.isArray(el)) result = result.concat(flattenArray(el));
    else result.push(el);
  });
  return result;
};`,
      },
      {
        id: "arr-chunk", title: "Chunk an array into groups of size N", d: "medium", src: "mine",
        prompt: "chunk([1,2,3,4,5], 2) → [[1,2],[3,4],[5]].",
        solution: `function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}`,
      },
      {
        id: "arr-groupby", title: "groupBy(arr, key) — group objects by a key", d: "medium", src: "file",
        prompt: "Group an array of objects into buckets keyed by a property. (practiceProblems #5)",
        solution: `function groupBy(arr, key) {
  return arr.reduce((acc, item) => {
    const k = typeof key === "function" ? key(item) : item[key];
    (acc[k] ||= []).push(item);
    return acc;
  }, {});
}`,
      },
      {
        id: "arr-rotate", title: "Rotate an array by k positions", d: "medium", src: "mine",
        prompt: "rotate([1,2,3,4,5], 2) → [4,5,1,2,3]. Handle k > length.",
        solution: `function rotate(arr, k) {
  const n = arr.length;
  k = ((k % n) + n) % n;
  return arr.slice(-k).concat(arr.slice(0, n - k));
}`,
      },
      {
        id: "arr-setops", title: "Intersection / union / difference of two arrays", d: "medium", src: "mine",
        prompt: "Classic set operations.",
        solution: `const union = (a, b) => [...new Set([...a, ...b])];
const intersection = (a, b) => [...new Set(a.filter((x) => b.includes(x)))];
const difference = (a, b) => a.filter((x) => !b.includes(x));`,
      },
      {
        id: "arr-movezeros", title: "Move all zeros to the end", d: "medium", src: "mine",
        prompt: "Keep the order of non-zeros; push zeros to the back, in place.",
        solution: `function moveZeros(arr) {
  let insert = 0;
  for (let i = 0; i < arr.length; i++) if (arr[i] !== 0) arr[insert++] = arr[i];
  while (insert < arr.length) arr[insert++] = 0;
  return arr;
}`,
      },
      {
        id: "arr-flat-depth", title: "flat(depth) polyfill (configurable depth)", d: "hard", src: "mine",
        prompt: "Recreate Array.prototype.flat with a depth argument.",
        solution: `function flatDepth(arr, depth = 1) {
  if (depth < 1) return arr.slice();
  return arr.reduce(
    (acc, v) => acc.concat(Array.isArray(v) ? flatDepth(v, depth - 1) : v),
    []
  );
}`,
      },
      {
        id: "arr-twosum", title: "Two-sum / find pair summing to target", d: "hard", src: "mine",
        prompt: "Return indices of two numbers that add up to target (one pass, O(n)).",
        solution: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return null;
}`,
      },
    ],
  },

  /* ---------------- 3. OBJECTS ---------------- */
  {
    id: "objects",
    icon: "🧱",
    name: "Objects",
    problems: [
      {
        id: "obj-l07", title: "Object exercises (Do_some_coding/L07)", d: "easy", src: "file",
        prompt: "Work through the object drills in your lesson files.",
        solution: `// These live in your repo:
//   Do_some_coding/L07_JS objects.js
//   Do_some_coding/L07_exercises.js`,
      },
      {
        id: "obj-deepclone", title: "deepClone(obj) — deep copy nested objects/arrays", d: "medium", src: "file",
        prompt: "Return an independent deep copy. (practiceProblems #3)",
        solution: `function deepClone(value) {
  if (typeof value !== "object" || value === null) return value;
  if (Array.isArray(value)) return value.map(deepClone);
  const out = {};
  for (const key in value)
    if (Object.prototype.hasOwnProperty.call(value, key)) out[key] = deepClone(value[key]);
  return out;
}
// Built-in alternatives: structuredClone(obj) or JSON.parse(JSON.stringify(obj)).`,
      },
      {
        id: "obj-deepequal", title: "deepEqual(a, b) — deep equality check", d: "medium", src: "file",
        prompt: "Handle primitives, arrays, nested objects and null. (practiceProblems #4)",
        solution: `function deepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null) return a === b;
  if (typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }
  const ka = Object.keys(a), kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && deepEqual(a[k], b[k]));
}`,
      },
      {
        id: "obj-deepfreeze", title: "Deep-freeze an object (recursive Object.freeze)", d: "medium", src: "mine",
        prompt: "Freeze the object and every nested object/array.",
        solution: `function deepFreeze(obj) {
  Object.keys(obj).forEach((k) => {
    if (typeof obj[k] === "object" && obj[k] !== null) deepFreeze(obj[k]);
  });
  return Object.freeze(obj);
}`,
      },
      {
        id: "obj-flatten", title: "Flatten a nested object to dot-keys", d: "medium", src: "mine",
        prompt: "{a:{b:1}} → {\"a.b\":1}.",
        solution: `function flattenObject(obj, prefix = "", out = {}) {
  for (const key in obj) {
    const path = prefix ? \`\${prefix}.\${key}\` : key;
    if (obj[key] && typeof obj[key] === "object" && !Array.isArray(obj[key]))
      flattenObject(obj[key], path, out);
    else out[path] = obj[key];
  }
  return out;
}`,
      },
      {
        id: "obj-get", title: 'get(obj, "a.b.c") — safe nested path getter', d: "medium", src: "mine",
        prompt: "Read a deep path safely, with an optional fallback.",
        solution: `function get(obj, path, fallback) {
  const keys = Array.isArray(path) ? path : path.split(".");
  let cur = obj;
  for (const k of keys) {
    if (cur == null) return fallback;
    cur = cur[k];
  }
  return cur === undefined ? fallback : cur;
}`,
      },
      {
        id: "obj-deepmerge", title: "Merge two objects deeply (deep merge)", d: "hard", src: "mine",
        prompt: "Recursively merge b into a; nested objects combine rather than overwrite.",
        solution: `function deepMerge(a, b) {
  const out = { ...a };
  for (const key in b) {
    if (b[key] && typeof b[key] === "object" && !Array.isArray(b[key]) &&
        a[key] && typeof a[key] === "object")
      out[key] = deepMerge(a[key], b[key]);
    else out[key] = b[key];
  }
  return out;
}`,
      },
    ],
  },

  /* ---------------- 4. FUNCTIONS / CLOSURES / CURRYING ---------------- */
  {
    id: "functions",
    icon: "🔧",
    name: "Functions, Closures & Currying",
    problems: [
      {
        id: "fn-l05", title: "Function exercises (Do_some_coding/L05)", d: "easy", src: "file",
        prompt: "Work through the function drills in your lesson files.",
        solution: `// These live in your repo:
//   Do_some_coding/L05_functions.js
//   Do_some_coding/L05_problems.js`,
      },
      {
        id: "fn-sum", title: "sum(...args) — variadic sum", d: "easy", src: "file",
        prompt: "Sum any number of arguments. (InterviewProblems.js)",
        solution: `function sum(...args) {
  return args.reduce((acc, curr) => acc + curr, 0);
}`,
      },
      {
        id: "fn-curry", title: "curry(fn) — generic currying", d: "medium", src: "file",
        prompt: "curry(add)(1)(2)(3) → 6, for any fixed-arity fn. (practiceProblems #10)",
        solution: `const curry = (fn) => {
  const arity = fn.length;
  return function curried(...args) {
    if (args.length >= arity) return fn(...args);
    return (...next) => curried(...args, ...next);
  };
};`,
      },
      {
        id: "fn-compose", title: "compose(...fns) — right-to-left composition", d: "medium", src: "file",
        prompt: "compose(double, add2)(5) → double(add2(5)). (practiceProblems #9)",
        solution: `const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);`,
      },
      {
        id: "fn-pipe", title: "pipe(...fns) — left-to-right composition", d: "medium", src: "mine",
        prompt: "pipe(add2, double)(5) → double(add2(5)).",
        solution: `const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);`,
      },
      {
        id: "fn-once", title: "once(fn) — run a function at most once", d: "medium", src: "mine",
        prompt: "Subsequent calls return the first result and don't re-run fn.",
        solution: `function once(fn) {
  let called = false, result;
  return function (...args) {
    if (!called) { called = true; result = fn.apply(this, args); }
    return result;
  };
}`,
      },
      {
        id: "fn-memoize", title: "memoize(fn) — cache results by args", d: "medium", src: "mine",
        prompt: "Return cached output for previously-seen arguments.",
        solution: `function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn.apply(this, args));
    return cache.get(key);
  };
}`,
      },
      {
        id: "fn-debounce", title: "debounce(fn, ms) — with leading/trailing option", d: "medium", src: "file",
        prompt: "Delay execution until calls stop for ms. (practiceProblems #2)",
        solution: `function debounce(fn, delay, { leading = false } = {}) {
  let timer;
  return function (...args) {
    const callNow = leading && !timer;
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      if (!leading) fn.apply(this, args);
    }, delay);
    if (callNow) fn.apply(this, args);
  };
}`,
      },
      {
        id: "fn-throttle", title: "throttle(fn, ms)", d: "medium", src: "file",
        prompt: "Run fn at most once per interval. (InterviewProblems.js)",
        solution: `function throttle(fn, limit) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= limit) { last = now; fn.apply(this, args); }
  };
}`,
      },
      {
        id: "fn-counter", title: "Counter factory using closures (private state)", d: "medium", src: "mine",
        prompt: "Expose inc/dec/value over a count that can't be touched directly.",
        solution: `function makeCounter() {
  let count = 0;
  return { inc: () => ++count, dec: () => --count, value: () => count };
}`,
      },
      {
        id: "fn-infinite-curry", title: "Infinite curry: add(1)(2)(3)…() → sum", d: "hard", src: "mine",
        prompt: "Keep accepting numbers; calling with no args returns the total.",
        solution: `function add(a) {
  let sum = a;
  function inner(b) {
    if (b === undefined) return sum;
    sum += b;
    return inner;
  }
  return inner;
}
// add(1)(2)(3)() → 6`,
      },
    ],
  },

  /* ---------------- 5. HOF / POLYFILLS ---------------- */
  {
    id: "hof",
    icon: "🧮",
    name: "Higher-order / functional (polyfills)",
    problems: [
      {
        id: "hof-map", title: "customMap — Array.prototype.map polyfill", d: "medium", src: "file",
        prompt: "Apply cb(el, i, arr) to each element, returning a new array. (practiceProblems #6)",
        solution: `const customMap = (arr, cb) => {
  const out = [];
  for (let i = 0; i < arr.length; i++) out.push(cb(arr[i], i, arr));
  return out;
};`,
      },
      {
        id: "hof-filter", title: "customFilter — filter polyfill", d: "medium", src: "file",
        prompt: "Keep elements where cb(el, i, arr) is truthy. (practiceProblems #7)",
        solution: `const customFilter = (arr, cb) => {
  const out = [];
  for (let i = 0; i < arr.length; i++) if (cb(arr[i], i, arr)) out.push(arr[i]);
  return out;
};`,
      },
      {
        id: "hof-reduce", title: "customReduce — reduce polyfill (handle no initial value)", d: "medium", src: "file",
        prompt: "Fold the array; if no initial value, start from arr[0]. (practiceProblems #8)",
        solution: `function customReduce(arr, cb, initial) {
  let hasInitial = arguments.length >= 3;
  let acc = hasInitial ? initial : arr[0];
  for (let i = hasInitial ? 0 : 1; i < arr.length; i++) acc = cb(acc, arr[i], i, arr);
  return acc;
}`,
      },
      {
        id: "hof-foreach-some-every", title: "customForEach / customSome / customEvery", d: "medium", src: "mine",
        prompt: "Reimplement these three iteration helpers.",
        solution: `const customForEach = (arr, cb) => {
  for (let i = 0; i < arr.length; i++) cb(arr[i], i, arr);
};
const customSome = (arr, cb) => {
  for (let i = 0; i < arr.length; i++) if (cb(arr[i], i, arr)) return true;
  return false;
};
const customEvery = (arr, cb) => {
  for (let i = 0; i < arr.length; i++) if (!cb(arr[i], i, arr)) return false;
  return true;
};`,
      },
      {
        id: "hof-myflat", title: "Array.prototype.myFlat polyfill", d: "medium", src: "mine",
        prompt: "Flatten this array up to a given depth.",
        solution: `Array.prototype.myFlat = function (depth = 1) {
  return this.reduce(
    (acc, v) => acc.concat(Array.isArray(v) && depth > 0 ? v.myFlat(depth - 1) : v),
    []
  );
};`,
      },
      {
        id: "hof-last", title: "Array.prototype.last() — return last element", d: "easy", src: "file",
        prompt: "Add a last() method to all arrays. (practiceProblems #16)",
        solution: `Array.prototype.last = function () {
  return this.length ? this[this.length - 1] : undefined;
};`,
      },
    ],
  },

  /* ---------------- 6. RECURSION ---------------- */
  {
    id: "recursion",
    icon: "🔁",
    name: "Recursion",
    problems: [
      {
        id: "rec-fact-fib", title: "Factorial & Fibonacci (recursive + memoized)", d: "easy", src: "mine",
        prompt: "Classic recursion, plus a memoized Fibonacci.",
        solution: `const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));
const fib = (n) => (n < 2 ? n : fib(n - 1) + fib(n - 2));

// memoized
function memoFib() {
  const cache = { 0: 0, 1: 1 };
  return function f(n) {
    if (n in cache) return cache[n];
    return (cache[n] = f(n - 1) + f(n - 2));
  };
}`,
      },
      {
        id: "rec-sum-nested", title: "Sum of all numbers in a nested array", d: "medium", src: "mine",
        prompt: "sumNested([1,[2,[3]],4]) → 10.",
        solution: `function sumNested(arr) {
  return arr.reduce((acc, v) => acc + (Array.isArray(v) ? sumNested(v) : v), 0);
}`,
      },
      {
        id: "rec-power", title: "power(base, exp) recursively", d: "medium", src: "mine",
        prompt: "Support negative exponents.",
        solution: `function power(base, exp) {
  if (exp === 0) return 1;
  if (exp < 0) return 1 / power(base, -exp);
  return base * power(base, exp - 1);
}`,
      },
      {
        id: "rec-permutations", title: "Generate all permutations of a string", d: "medium", src: "mine",
        prompt: "permutations('abc') → ['abc','acb','bac','bca','cab','cba'].",
        solution: `function permutations(str) {
  if (str.length <= 1) return [str];
  const result = [];
  for (let i = 0; i < str.length; i++) {
    const rest = str.slice(0, i) + str.slice(i + 1);
    for (const p of permutations(rest)) result.push(str[i] + p);
  }
  return result;
}`,
      },
      {
        id: "rec-json-stringify", title: "JSON-stringify a value recursively (mini version)", d: "hard", src: "mine",
        prompt: "Handle null, number, boolean, string, array and plain object.",
        solution: `function jsonStringify(value) {
  if (value === null) return "null";
  const type = typeof value;
  if (type === "number" || type === "boolean") return String(value);
  if (type === "string") return \`"\${value}"\`;
  if (Array.isArray(value)) return "[" + value.map(jsonStringify).join(",") + "]";
  if (type === "object") {
    const props = Object.keys(value)
      .filter((k) => value[k] !== undefined && typeof value[k] !== "function")
      .map((k) => \`"\${k}":\${jsonStringify(value[k])}\`);
    return "{" + props.join(",") + "}";
  }
  return undefined; // functions / undefined are skipped
}`,
      },
    ],
  },

  /* ---------------- 7. ASYNC / PROMISES / EVENT LOOP ---------------- */
  {
    id: "async",
    icon: "⏳",
    name: "Async, Promises & the Event Loop",
    problems: [
      {
        id: "async-delay", title: "delay(ms) — promisified setTimeout", d: "easy", src: "mine",
        prompt: "Resolve after ms milliseconds.",
        solution: `const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));`,
      },
      {
        id: "async-addchain", title: "addAsync chain — .then(addAsync).then(addAsync)", d: "medium", src: "file",
        prompt: "addAsync(x) resolves with x+1 after 100ms; chain it. (practiceProblems #11)",
        solution: `const addAsync = (x) =>
  new Promise((resolve) => setTimeout(() => resolve(x + 1), 100));

addAsync(1).then(addAsync).then(addAsync).then(console.log); // 4`,
      },
      {
        id: "async-retry", title: "retry(fn, retries) — retry a failing promise", d: "medium", src: "file",
        prompt: "Re-run fn up to `retries` times until it resolves. (practiceProblems #12)",
        solution: `const retry = (fn, retries) =>
  new Promise((resolve, reject) => {
    const attempt = (remaining) => {
      fn().then(resolve).catch((err) => {
        if (remaining === 0) reject(err);
        else attempt(remaining - 1);
      });
    };
    attempt(retries);
  });`,
      },
      {
        id: "async-timeout", title: "withTimeout(promise, ms) — Promise.race timeout", d: "medium", src: "file",
        prompt: "Reject with 'Timeout' if the promise doesn't settle in time. (practiceProblems #14)",
        solution: `function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), ms)),
  ]);
}`,
      },
      {
        id: "async-pool", title: "promisePool(tasks, limit) — concurrency limit", d: "hard", src: "file",
        prompt: "Run async tasks with at most `limit` in flight at once. (practiceProblems #13)",
        solution: `function promisePool(tasks, limit) {
  let i = 0;
  const startNext = () => {
    if (i >= tasks.length) return Promise.resolve();
    const task = tasks[i++]();
    return task.then(startNext);
  };
  const runners = [];
  for (let j = 0; j < limit; j++) runners.push(startNext());
  return Promise.all(runners);
}`,
      },
      {
        id: "async-all", title: "Promise.all polyfill", d: "medium", src: "mine",
        prompt: "Resolve with all results in order; reject on first rejection.",
        solution: `function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let done = 0;
    if (!promises.length) return resolve(results);
    promises.forEach((p, i) => {
      Promise.resolve(p).then((val) => {
        results[i] = val;
        if (++done === promises.length) resolve(results);
      }, reject);
    });
  });
}`,
      },
      {
        id: "async-allsettled", title: "Promise.allSettled polyfill", d: "medium", src: "mine",
        prompt: "Never rejects; returns {status, value|reason} for each.",
        solution: `function allSettled(promises) {
  return Promise.all(
    promises.map((p) =>
      Promise.resolve(p).then(
        (value) => ({ status: "fulfilled", value }),
        (reason) => ({ status: "rejected", reason })
      )
    )
  );
}`,
      },
      {
        id: "async-race-any", title: "Promise.race / Promise.any polyfills", d: "medium", src: "mine",
        prompt: "race → first to settle; any → first to fulfil (else AggregateError).",
        solution: `function race(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach((p) => Promise.resolve(p).then(resolve, reject));
  });
}
function any(promises) {
  return new Promise((resolve, reject) => {
    let rejected = 0;
    const errors = [];
    promises.forEach((p, i) =>
      Promise.resolve(p).then(resolve, (err) => {
        errors[i] = err;
        if (++rejected === promises.length) reject(new AggregateError(errors));
      })
    );
  });
}`,
      },
      {
        id: "async-series-parallel", title: "Run async tasks in series then in parallel (compare)", d: "medium", src: "mine",
        prompt: "Series awaits one at a time; parallel fires them all at once.",
        solution: `// series — one after another
async function series(tasks) {
  const out = [];
  for (const t of tasks) out.push(await t());
  return out;
}
// parallel — all at once
function parallel(tasks) {
  return Promise.all(tasks.map((t) => t()));
}`,
      },
      {
        id: "async-l11-l12", title: "Async / API exercises (Do_some_coding/L11, L12)", d: "medium", src: "file",
        prompt: "Work through the async + fetch lessons.",
        solution: `// These live in your repo:
//   Do_some_coding/L11_async.html
//   Do_some_coding/L12_Api.html`,
      },
      {
        id: "async-abort", title: "Cancellable fetch with AbortController", d: "hard", src: "mine",
        prompt: "Return the promise plus a cancel() that aborts the request.",
        solution: `function cancellableFetch(url) {
  const controller = new AbortController();
  const promise = fetch(url, { signal: controller.signal }).then((r) => r.json());
  return { promise, cancel: () => controller.abort() };
}`,
      },
    ],
  },

  /* ---------------- 8. THIS / CALL-APPLY-BIND / PROTOTYPES / OOP ---------------- */
  {
    id: "oop",
    icon: "🏛️",
    name: "this / call-apply-bind / prototypes / OOP",
    problems: [
      {
        id: "oop-cba", title: "call / apply / bind practice", d: "medium", src: "file",
        prompt: "Set `this` explicitly three ways. (callBindApply.js)",
        solution: `function logMessage(message) {
  console.log(\`[\${this.tag}] \${message}\`);
}
const errorLogger = { tag: "ERROR" };
logMessage.call(errorLogger, "Boom");        // immediate, args list
logMessage.apply(errorLogger, ["Boom"]);     // immediate, args array
const bound = logMessage.bind(errorLogger);  // returns a bound copy
bound("Boom");`,
      },
      {
        id: "oop-mybind", title: "myBind — Function.prototype.bind polyfill", d: "medium", src: "file",
        prompt: "Return a new function with `this` and leading args fixed. (practiceProblems #17)",
        solution: `Function.prototype.myBind = function (context, ...args1) {
  const originalFn = this;
  return function (...args2) {
    return originalFn.apply(context, [...args1, ...args2]);
  };
};`,
      },
      {
        id: "oop-mycall-myapply", title: "myCall & myApply polyfills", d: "medium", src: "mine",
        prompt: "Invoke immediately with an explicit `this`.",
        solution: `Function.prototype.myCall = function (context, ...args) {
  context = context || globalThis;
  const key = Symbol("fn");
  context[key] = this;
  const result = context[key](...args);
  delete context[key];
  return result;
};
Function.prototype.myApply = function (context, args = []) {
  return this.myCall(context, ...args);
};`,
      },
      {
        id: "oop-mynew", title: "myNew — recreate the new operator", d: "hard", src: "file",
        prompt: "Create an object, link its prototype, run the constructor. (practiceProblems #15)",
        solution: `function myNew(constructorFn, ...args) {
  const obj = Object.create(constructorFn.prototype);
  const result = constructorFn.apply(obj, args);
  return result instanceof Object ? result : obj;
}`,
      },
      {
        id: "oop-inherit", title: "Prototype inheritance — Animal → Dog", d: "medium", src: "file",
        prompt: "Dog extends Animal via the prototype chain. (practiceProblems #18)",
        solution: `function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return \`\${this.name} makes a sound.\`; };

function Dog(name) { Animal.call(this, name); }
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.speak = function () { return \`\${this.name} barks.\`; };

const d = new Dog("Spike");
d.speak();             // "Spike barks."
d instanceof Animal;   // true`,
      },
      {
        id: "oop-l14", title: "OOP exercises (Do_some_coding/L14)", d: "medium", src: "file",
        prompt: "Work through the OOP lesson.",
        solution: `// This lives in your repo:
//   Do_some_coding/L14_oops.html`,
      },
      {
        id: "oop-stack-queue", title: "Build a Stack and a Queue class", d: "medium", src: "mine",
        prompt: "LIFO stack and FIFO queue with private storage.",
        solution: `class Stack {
  #items = [];
  push(x) { this.#items.push(x); }
  pop() { return this.#items.pop(); }
  peek() { return this.#items[this.#items.length - 1]; }
  get size() { return this.#items.length; }
}
class Queue {
  #items = [];
  enqueue(x) { this.#items.push(x); }
  dequeue() { return this.#items.shift(); }
  get size() { return this.#items.length; }
}`,
      },
      {
        id: "oop-eventemitter", title: "Build an EventEmitter (on / off / emit)", d: "medium", src: "mine",
        prompt: "Register, remove and fire named event listeners.",
        solution: `class EventEmitter {
  #listeners = {};
  on(event, cb) { (this.#listeners[event] ||= []).push(cb); return this; }
  off(event, cb) {
    this.#listeners[event] = (this.#listeners[event] || []).filter((f) => f !== cb);
    return this;
  }
  emit(event, ...args) {
    (this.#listeners[event] || []).forEach((cb) => cb(...args));
    return this;
  }
}`,
      },
      {
        id: "oop-lru", title: "Build an LRU cache class (Map-based)", d: "hard", src: "mine",
        prompt: "get/put in O(1); evict the least-recently-used on overflow.",
        solution: `class LRUCache {
  constructor(capacity) { this.capacity = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val); // mark most-recently-used
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity)
      this.map.delete(this.map.keys().next().value); // evict oldest
    this.map.set(key, value);
  }
}`,
      },
    ],
  },

  /* ---------------- 9. DOM & BOM ---------------- */
  {
    id: "dom",
    icon: "🌳",
    name: "DOM & BOM (browser)",
    problems: [
      {
        id: "dom-l09", title: "DOM exercises (Do_some_coding/L09)", d: "easy", src: "file",
        prompt: "Work through the DOM lessons.",
        solution: `// These live in your repo:
//   Do_some_coding/L09_dom.html
//   Do_some_coding/L09_exercise1.html, L09_exercise2.html`,
      },
      {
        id: "dom-l10", title: "BOM exercises (Do_some_coding/L10)", d: "easy", src: "file",
        prompt: "Work through the BOM lesson.",
        solution: `// This lives in your repo:
//   Do_some_coding/L10_Bom.html`,
      },
      {
        id: "dom-todo", title: "To-do list: add / delete / toggle (event delegation)", d: "medium", src: "mine",
        prompt: "One listener on the list handles all item buttons via bubbling.",
        solution: `// HTML: <input id="inp"><button id="add">Add</button><ul id="list"></ul>
const list = document.getElementById("list");
document.getElementById("add").onclick = () => {
  const text = document.getElementById("inp").value.trim();
  if (!text) return;
  const li = document.createElement("li");
  li.innerHTML = \`<span>\${text}</span>
    <button class="done">✓</button><button class="del">✕</button>\`;
  list.appendChild(li);
};
list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (e.target.classList.contains("del")) li.remove();
  if (e.target.classList.contains("done")) li.classList.toggle("completed");
});`,
      },
      {
        id: "dom-livesearch", title: "Live search filter over a list", d: "medium", src: "mine",
        prompt: "Hide list items that don't match the query as the user types.",
        solution: `const input = document.getElementById("search");
const items = [...document.querySelectorAll(".item")];
input.addEventListener("input", () => {
  const q = input.value.toLowerCase();
  items.forEach((el) => {
    el.style.display = el.textContent.toLowerCase().includes(q) ? "" : "none";
  });
});`,
      },
      {
        id: "dom-stars", title: "Star-rating widget", d: "medium", src: "mine",
        prompt: "Click a star to set the rating; fill stars up to it.",
        solution: `const container = document.getElementById("stars");
let rating = 0;
container.innerHTML = Array.from({ length: 5 },
  (_, i) => \`<span data-i="\${i + 1}">☆</span>\`).join("");
container.addEventListener("click", (e) => {
  if (!e.target.dataset.i) return;
  rating = +e.target.dataset.i;
  [...container.children].forEach((s, i) => (s.textContent = i < rating ? "★" : "☆"));
});`,
      },
      {
        id: "dom-accordion", title: "Accordion / tabs from scratch", d: "medium", src: "mine",
        prompt: "Toggle the panel under each header open/closed.",
        solution: `document.querySelectorAll(".accordion-header").forEach((header) => {
  header.addEventListener("click", () => {
    const panel = header.nextElementSibling;
    panel.style.display = panel.style.display === "block" ? "none" : "block";
  });
});`,
      },
      {
        id: "dom-debounced-search", title: "Debounced search box hitting a (mock) API", d: "hard", src: "mine",
        prompt: "Only call the API after the user pauses typing.",
        solution: `function debounce(fn, ms) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}
const mockApi = (q) =>
  new Promise((res) => setTimeout(() => res([\`result for \${q}\`]), 300));

const onSearch = debounce(async (q) => {
  const results = await mockApi(q);
  console.log(results);
}, 400);
document.getElementById("search").addEventListener("input", (e) => onSearch(e.target.value));`,
      },
    ],
  },

  /* ---------------- 10. INTERVIEW CLASSICS / UTILITIES ---------------- */
  {
    id: "classics",
    icon: "⭐",
    name: "Interview classics / utilities",
    problems: [
      {
        id: "cls-lodash", title: "Implement lodash.get / lodash.cloneDeep (mini)", d: "medium", src: "mine",
        prompt: "A safe path getter and a deep clone.",
        solution: `// get("a.b.c")
function get(obj, path, fallback) {
  const keys = Array.isArray(path) ? path : path.split(".");
  let cur = obj;
  for (const k of keys) { if (cur == null) return fallback; cur = cur[k]; }
  return cur === undefined ? fallback : cur;
}
// cloneDeep
const cloneDeep = (v) =>
  typeof v !== "object" || v === null ? v
  : Array.isArray(v) ? v.map(cloneDeep)
  : Object.fromEntries(Object.entries(v).map(([k, val]) => [k, cloneDeep(val)]));`,
      },
      {
        id: "cls-unflatten", title: "Deep flattenObject / unflattenObject", d: "medium", src: "mine",
        prompt: "Round-trip between nested and dot-keyed shapes.",
        solution: `function flatten(obj, prefix = "", out = {}) {
  for (const key in obj) {
    const path = prefix ? \`\${prefix}.\${key}\` : key;
    if (obj[key] && typeof obj[key] === "object" && !Array.isArray(obj[key]))
      flatten(obj[key], path, out);
    else out[path] = obj[key];
  }
  return out;
}
function unflatten(obj) {
  const out = {};
  for (const flatKey in obj) {
    const keys = flatKey.split(".");
    keys.reduce((acc, k, i) => {
      if (i === keys.length - 1) acc[k] = obj[flatKey];
      else acc[k] ||= {};
      return acc[k];
    }, out);
  }
  return out;
}`,
      },
      {
        id: "cls-commas", title: 'Format a number with commas (1234567 → "1,234,567")', d: "medium", src: "mine",
        prompt: "Group digits in threes.",
        solution: `const format = (n) => n.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");
// built-in: n.toLocaleString("en-US")`,
      },
      {
        id: "cls-tokenizer", title: "Implement a JSON.parse-style parser (mini)", d: "medium", src: "mine",
        prompt: "Recursive-descent parser for a JSON subset.",
        solution: `function miniParse(str) {
  let i = 0;
  const skip = () => { while (/\\s/.test(str[i])) i++; };
  function value() {
    skip();
    const ch = str[i];
    if (ch === '"') return string();
    if (ch === "{") return object();
    if (ch === "[") return array();
    if (str.startsWith("true", i)) { i += 4; return true; }
    if (str.startsWith("false", i)) { i += 5; return false; }
    if (str.startsWith("null", i)) { i += 4; return null; }
    return number();
  }
  function string() { i++; let s = ""; while (str[i] !== '"') s += str[i++]; i++; return s; }
  function number() { let s = ""; while (/[-\\d.eE+]/.test(str[i])) s += str[i++]; return Number(s); }
  function array() {
    i++; const arr = []; skip();
    if (str[i] === "]") { i++; return arr; }
    while (true) { arr.push(value()); skip(); if (str[i++] === "]") break; }
    return arr;
  }
  function object() {
    i++; const obj = {}; skip();
    if (str[i] === "}") { i++; return obj; }
    while (true) {
      skip(); const key = string(); skip(); i++; // ':'
      obj[key] = value(); skip();
      if (str[i++] === "}") break;
    }
    return obj;
  }
  return value();
}`,
      },
      {
        id: "cls-mypromise", title: "Build a tiny Promise from scratch (MyPromise)", d: "hard", src: "mine",
        prompt: "Support then/catch and async resolution.",
        solution: `class MyPromise {
  constructor(executor) {
    this.state = "pending"; this.value = undefined; this.cbs = [];
    const settle = (state, value) => {
      if (this.state !== "pending") return;
      this.state = state; this.value = value;
      this.cbs.forEach((cb) => cb());
    };
    try {
      executor((v) => settle("fulfilled", v), (e) => settle("rejected", e));
    } catch (e) { settle("rejected", e); }
  }
  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const run = () => {
        try {
          if (this.state === "fulfilled")
            resolve(onFulfilled ? onFulfilled(this.value) : this.value);
          else reject(onRejected ? onRejected(this.value) : this.value);
        } catch (e) { reject(e); }
      };
      this.state === "pending" ? this.cbs.push(run) : queueMicrotask(run);
    });
  }
  catch(onRejected) { return this.then(null, onRejected); }
}`,
      },
      {
        id: "cls-pipeline", title: "Implement an Array.reduce-based pipeline runner", d: "hard", src: "mine",
        prompt: "Thread a value through a list of functions, sync and async.",
        solution: `// sync
const runPipeline = (value, fns) => fns.reduce((acc, fn) => fn(acc), value);
// async — each fn may return a promise
const runAsyncPipeline = (value, fns) =>
  fns.reduce((acc, fn) => acc.then(fn), Promise.resolve(value));`,
      },
    ],
  },
];

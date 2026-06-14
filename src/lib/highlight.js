/* Lightweight JS syntax highlighter → returns an HTML string (VS Code-ish dark). */
import { escapeHtml } from "./util.js";

export function highlightJS(src) {
  const esc = escapeHtml;
  const re =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b0x[\da-fA-F]+\b|\b\d+\.?\d*(?:[eE][+-]?\d+)?\b)|(\b(?:const|let|var|function|return|if|else|for|while|of|in|new|class|extends|this|typeof|instanceof|await|async|throw|try|catch|finally|do|switch|case|default|break|continue|delete|void|yield|super|static|get|set|export|import|from)\b)|(\b(?:true|false|null|undefined|NaN|Infinity)\b)|(\b(?:console|Math|JSON|Promise|Object|Array|Symbol|Set|Map|WeakMap|WeakSet|Date|Number|String|Boolean|RegExp|parseInt|parseFloat|isNaN|setTimeout|setInterval|clearTimeout|queueMicrotask|window|document|globalThis|structuredClone)\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)|([+\-*/%=<>!&|^~?:.,;(){}\[\]])|([\s\S])/g;
  let out = "";
  src.replace(re, (m, c, str, num, kw, lit, bi, fn, id, op, other) => {
    if (c) out += '<span class="tok-comment">' + esc(c) + "</span>";
    else if (str) out += '<span class="tok-string">' + esc(str) + "</span>";
    else if (num) out += '<span class="tok-number">' + esc(num) + "</span>";
    else if (kw) out += '<span class="tok-keyword">' + esc(kw) + "</span>";
    else if (lit) out += '<span class="tok-literal">' + esc(lit) + "</span>";
    else if (bi) out += '<span class="tok-builtin">' + esc(bi) + "</span>";
    else if (fn) out += '<span class="tok-fn">' + esc(fn) + "</span>";
    else if (id !== undefined) out += esc(id);
    else if (op) out += '<span class="tok-op">' + esc(op) + "</span>";
    else out += esc(other);
    return "";
  });
  return out;
}

// Turn third-party HTML into safe DOM nodes: a few inline tags, no attributes.
const ALLOWED = new Set(['B', 'STRONG', 'I', 'EM', 'SMALL', 'BR', 'BIG', 'U']);
const DROP = new Set(['SCRIPT', 'STYLE', 'SUP', 'IFRAME', 'OBJECT', 'IMG', 'SVG', 'TEMPLATE']);

export function safeNodes(html) {
  const source = new DOMParser().parseFromString(String(html), 'text/html').body;
  const out = document.createDocumentFragment();
  (function walk(from, to) {
    for (const n of from.childNodes) {
      if (n.nodeType === 3) to.append(n.data);
      else if (n.nodeType === 1) {
        if (DROP.has(n.tagName.toUpperCase()) || n.classList.contains('footnote')) continue;
        const next = ALLOWED.has(n.tagName) ? to.appendChild(document.createElement(n.tagName)) : to;
        walk(n, next);
      }
    }
  })(source, out);
  return out;
}

export const plainText = (html) => safeNodes(html).textContent.trim();

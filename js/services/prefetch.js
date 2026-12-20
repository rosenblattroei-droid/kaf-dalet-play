// Quietly fetches commentary for verses the reader is looking at, so opening one feels instant.
import { fetchCommentary, fetchPassage, sefariaBlocked } from './sefaria.js';

const DWELL = 900; const MOST = 12; // per page view: helpful, but light on Sefaria and on mobile data
const allowed = () => !sefariaBlocked() && !navigator.connection?.saveData && navigator.onLine;
let queue = Promise.resolve();

export function prefetchVerse(book, chapter, verse, still = () => true) {
  queue = queue.then(async () => {
    if (!allowed() || !still()) return;
    try { const [first] = await fetchCommentary(book, chapter, verse, 'commentary'); if (first) await fetchPassage(first.items[0].ref); } catch { /* the panel will try again itself */ }
  });
}
/** rows: the verse elements, in order. */
export function warmUp(book, chapter, rows) {
  let left = MOST; const timers = new Map();
  const watch = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    clearTimeout(timers.get(target));
    if (!isIntersecting) return;
    timers.set(target, setTimeout(() => {
      if (!target.isConnected || left-- <= 0) { watch.disconnect(); return; }
      watch.unobserve(target); prefetchVerse(book, chapter, rows.indexOf(target) + 1, () => target.isConnected);
    }, DWELL));
  }));
  rows.forEach((r) => watch.observe(r));
}

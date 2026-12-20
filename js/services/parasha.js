// The weekly Torah portion as read in Israel (data built by scripts/build-parasha.mjs).
import { isoToday } from './schedule.js';
import { getBook, loadBook } from './tanakh.js';

let list;
const all = () => (list ??= fetch('data/parasha.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { list = null; throw e; }));

/** The portion of the coming Shabbat, today included. On a festival Shabbat it is the one after it. */
export async function currentParasha(iso = isoToday()) {
  const p = (await all()).find((x) => x.date >= iso);
  if (!p) return null;
  const first = p.aliyot[0]; const last = p.aliyot.at(-1);
  return { ...p, book: getBook(first[0]), from: [first[1], first[2]], to: [last[3], last[4]], soon: (Date.parse(p.date) - Date.parse(iso)) / 86400000 < 7 };
}

/** Verses of a range [slug, c1, v1, c2, v2]. */
export async function rangeVerses([slug, c1, v1, c2, v2]) {
  const text = await loadBook(slug); const out = [];
  for (let c = c1; c <= c2; c++) for (let v = c === c1 ? v1 : 1; v <= (c === c2 ? v2 : text[c - 1].length); v++) out.push({ book: getBook(slug), chapter: c, verse: v, raw: text[c - 1][v - 1] });
  return out;
}

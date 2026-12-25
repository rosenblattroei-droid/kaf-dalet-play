// The weekly Torah portion of any Shabbat from 1920 to 2099, in Israel or abroad (data built by scripts/build-portions.mjs).
import { isoToday } from './schedule.js';
import { getBook, loadBook } from './tanakh.js';

const DAY = 86400000; const WEEK = 7 * DAY;
let data;
const all = () => (data ??= fetch('data/portions.json').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch((e) => { data = null; throw e; }));

const dateOf = (d, week) => new Date(Date.parse(d.first) + week * WEEK).toISOString().slice(0, 10);
function reading(d, week, inIsrael) {
  const n = inIsrael ? parseInt(d.israel.slice(week * 2, week * 2 + 2), 36) : d.abroad[week] ?? parseInt(d.israel.slice(week * 2, week * 2 + 2), 36);
  return d.readings[n];
}
function shape(d, week, inIsrael) {
  const r = reading(d, week, inIsrael); if (!r) return null; const date = dateOf(d, week);
  if (r.festival) return { date, inIsrael, festival: r.festival };
  const p = d.portions[r.p]; const first = p.aliyot[0]; const last = p.aliyot.at(-1);
  return { date, inIsrael, names: p.names, aliyot: p.aliyot, haftara: r.haftara, sephardi: r.sephardi ?? null, book: getBook(first[0]), from: [first[1], first[2]], to: [last[3], last[4]] };
}
/** What is read on the Shabbat of this date or the first one after it. A festival has no weekly portion: { date, festival }. */
export async function readingOn(iso, inIsrael = true) {
  const d = await all(); const week = Math.ceil((Date.parse(iso) - Date.parse(d.first)) / WEEK);
  return week < 0 ? null : shape(d, week, inIsrael);
}
/** The next weekly portion, today included; on a festival Shabbat it is the one after it. */
export async function currentParasha(iso = isoToday(), inIsrael = true) {
  const d = await all();
  for (let week = Math.max(0, Math.ceil((Date.parse(iso) - Date.parse(d.first)) / WEEK)); ; week++) {
    const p = shape(d, week, inIsrael); if (!p) return null;
    if (!p.festival) return { ...p, soon: (Date.parse(p.date) - Date.parse(iso)) / DAY < 7 };
  }
}

/** Verses of a range [slug, c1, v1, c2, v2]. */
export async function rangeVerses([slug, c1, v1, c2, v2]) {
  const text = await loadBook(slug); const out = [];
  for (let c = c1; c <= c2; c++) for (let v = c === c1 ? v1 : 1; v <= (c === c2 ? v2 : text[c - 1].length); v++) out.push({ book: getBook(slug), chapter: c, verse: v, raw: text[c - 1][v - 1] });
  return out;
}

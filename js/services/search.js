// Full-text search over the bundled text, plus references such as "שמות כ ב".
import { allBooks, loadBook } from './tanakh.js';
import { normalize, readingText, fromGematria } from './text.js';

let index;
async function buildIndex() {
  const books = allBooks();
  const texts = await Promise.all(books.map((b) => loadBook(b.slug)));
  return books.flatMap((book, i) => texts[i].flatMap((ch, c) =>
    ch.map((raw, v) => ({ book, chapter: c + 1, verse: v + 1, raw, words: ` ${normalize(readingText(raw))} ` }))));
}
export function ready() {
  index ??= buildIndex().catch((e) => { index = null; throw e; });
  return index;
}

const number = (s) => (s ? (/^\d+$/.test(s) ? Number(s) : fromGematria(s)) : null);
const clean = (s) => s.toLowerCase().replace(/["'׳״.]/g, '').replace(/[,:]/g, ' ').replace(/\s+/g, ' ').trim();

export function parseReference(query) {
  const q = clean(query);
  const names = allBooks().flatMap((book) => [...new Set([book.sefaria, ...Object.values(book.names)])].map((n) => [clean(n), book]))
    .sort((a, b) => b[0].length - a[0].length);
  for (const [name, book] of names) {
    if (q !== name && !q.startsWith(`${name} `)) continue;
    const [c, v, extra] = q.slice(name.length).trim().split(' ');
    if (extra) return null;
    const chapter = c ? number(c) : 1;
    if (!chapter || !book.verses[chapter - 1]) return null;
    const verse = v ? number(v) : null;
    if (v && (!verse || verse > book.verses[chapter - 1])) return null;
    return { book, chapter, verse };
  }
  return null;
}

/** Whole-word phrase matches first, then matches inside words. */
export async function search(query, section = 'all') {
  const q = normalize(query);
  if (q.length < 2) return [];
  const rows = (await ready()).filter((r) => section === 'all' || r.book.section === section);
  const exact = []; const partial = [];
  for (const r of rows) {
    if (r.words.includes(` ${q} `)) exact.push(r);
    else if (r.words.includes(q)) partial.push(r);
  }
  return [...exact, ...partial];
}

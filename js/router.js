// Hash routes: (none)/#intro #home #parasha #books #search #saved #about #genesis-3 #genesis-3-15
import { getBook } from './services/tanakh.js';

const PAGES = ['home', 'books', 'search', 'saved', 'about', 'intro', 'parasha', 'blessings', 'shabbat', 'calendar', 'birthday', 'accessibility', 'more', 'privacy', 'terms', 'licences'];

export function parse(hash = location.hash) {
  const id = hash.slice(1);
  if (!id) return { page: 'intro', launch: true }; // a fresh launch opens with the story
  if (PAGES.includes(id)) return { page: id };
  const portion = id.match(/^portion-(\d{4}-\d\d-\d\d)(-abroad)?$/); // the portion of one Shabbat
  if (portion) return { page: 'portion', date: portion[1], inIsrael: !portion[2] };
  if (id.startsWith('bless-')) return { page: 'blessing', id: id.slice(6) };
  const m = id.match(/^([a-z]+\d?)-(\d+)(?:-(\d+))?$/);
  const book = m && getBook(m[1]);
  if (book && book.verses[m[2] - 1]) {
    const verse = m[3] && m[3] <= book.verses[m[2] - 1] ? Number(m[3]) : null;
    return { page: 'chapter', book, chapter: Number(m[2]), verse };
  }
  return { page: 'home' };
}
export const portionLink = (p) => `#portion-${p.date}${p.inIsrael ? '' : '-abroad'}`;
export const link = (book, chapter, verse) => `#${book.slug}-${chapter}${verse ? `-${verse}` : ''}`;

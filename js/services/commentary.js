// Commentary and translations, all bundled with the app. Nothing here contacts another server.
import { WORKS, TRANSLATIONS, groupOf } from './works.js';

const files = new Map();
function getJson(url) {
  if (!files.has(url)) {
    const p = fetch(url).then((r) => { if (!r.ok) throw new Error(`${url}: ${r.status}`); return r.json(); });
    p.catch(() => files.delete(url)); files.set(url, p);
  }
  return files.get(url);
}

/** Chapters travel in small bundles; the index lists the first chapter of each. */
async function chapterNotes(slug, chapter) {
  const first = (await getJson('data/commentary/index.json'))[slug].findLast((c) => c <= chapter);
  return (await getJson(`data/commentary/${slug}-${first}.json`))[chapter - first];
}
/** Who comments on a verse: [{ id, he, en, texts }]. */
export async function commentary(book, chapter, verse, group) {
  const notes = await chapterNotes(book.slug, chapter);
  return WORKS.filter((w) => groupOf(w) === group && notes[w.id]?.[verse - 1]?.length).map((w) => ({ id: w.id, he: w.he, en: w.en, texts: notes[w.id][verse - 1] }));
}
/** Fetches a chapter's commentary early, so the first tap answers at once. */
export const warmUp = (book, chapter) => { chapterNotes(book.slug, chapter).catch(() => {}); };

export const hasTranslation = (lang) => lang in TRANSLATIONS;
/** The verses of one chapter, as plain strings. */
export const translation = async (lang, book, chapter) => (await getJson(`data/translation/${lang}/${book.slug}.json`))[chapter - 1];

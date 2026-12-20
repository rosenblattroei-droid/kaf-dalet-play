// The bundled Hebrew text and book metadata.
let books = [];
let bySlug = new Map();
let translations = new Map();
const texts = new Map();

const getJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
};

export async function init() {
  const [b, t] = await Promise.all([getJson('data/books.json'), getJson('data/translations.json')]);
  books = b;
  bySlug = new Map(b.map((x) => [x.slug, x]));
  translations = new Map(t.map((x) => [x.lang, x]));
}

export const allBooks = () => books;
export const getBook = (slug) => bySlug.get(slug);
export const totalChapters = () => 929;

export function loadBook(slug) {
  if (!texts.has(slug)) {
    const p = getJson(`data/tanakh/${slug}.json`);
    p.catch(() => texts.delete(slug));
    texts.set(slug, p);
  }
  return texts.get(slug);
}

/** Global chapter index (0–928) <-> { book, chapter }. */
export const chapterIndex = (book, chapter) => book.start + chapter - 1;
export function chapterAt(index) {
  const book = books.findLast((b) => b.start <= index);
  return { book, chapter: index - book.start + 1 };
}

/** Which edition of a translation exists for a book: { language, title } or null. */
export function translationFor(lang, slug) {
  const entry = translations.get(lang);
  const title = entry?.books[slug];
  return title ? { language: entry.sefaria, title: title === true ? null : title } : null;
}

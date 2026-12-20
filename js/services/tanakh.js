// The bundled Hebrew text and book metadata.
let books = [];
let bySlug = new Map();
const texts = new Map();

const getJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
};

export async function init() {
  books = await getJson('data/books.json');
  bySlug = new Map(books.map((x) => [x.slug, x]));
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

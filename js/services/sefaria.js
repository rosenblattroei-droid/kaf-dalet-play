// Live access to Sefaria's open library: translations and commentary.
// Docs: https://developers.sefaria.org/reference
import { config } from '../config.js';
import { pickEdition } from './license.js';

const cache = new Map();

// Some preview frames forbid every outside connection. Notice it, so the page can say so plainly.
let blocked = false;
globalThis.addEventListener?.('securitypolicyviolation', (e) => { if (e.blockedURI.includes('sefaria')) blocked = true; });
export const sefariaBlocked = () => blocked;
const pause = (ms) => new Promise((r) => { setTimeout(r, ms); });

// The service worker keeps opened texts for offline use. The app has no worker, so it keeps them here.
const STORE = 'kd-remote-1';
const ownStore = () => (globalThis.caches && !navigator.serviceWorker?.controller ? caches.open(STORE).catch(() => null) : null);

async function request(path) {
  const url = config.sefariaApi + path; const store = await ownStore();
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(config.requestTimeoutMs) });
    if (!res.ok) throw new Error(`Sefaria ${res.status}`);
    store?.put(url, res.clone()).catch(() => {});
    return await res.json();
  } catch (e) {
    const kept = await store?.match(url);
    if (kept) return kept.json();
    throw e;
  }
}

function getJson(path) {
  if (!cache.has(path)) {
    // One quiet second try: the library is sometimes slow to wake up.
    const p = request(path).catch(async (e) => { await pause(700); if (blocked) throw e; return request(path); });
    p.catch(() => cache.delete(path));
    cache.set(path, p);
  }
  return cache.get(path);
}

const urlRef = (title) => title.replace(/ /g, '_');
export const verseRef = (book, chapter, verse) => `${urlRef(book.sefaria)}.${chapter}${verse ? `.${verse}` : ''}`;
export const siteUrl = (ref) => `${config.sefariaSite}/${encodeURI(urlRef(ref))}`;

/** One chapter in a given edition: { verses: string[], title, license } */
export async function fetchTranslation(book, chapter, edition, lang) {
  const ask = async (version) => {
    const data = await getJson(`/v3/texts/${verseRef(book, chapter)}?version=${encodeURIComponent(version)}&return_format=text_only`);
    return pickEdition(data.versions, lang).edition;
  };
  // Prefer the chosen edition; if Sefaria renamed it, take the best permitted one.
  const v = (edition.title && await ask(`${edition.language}|${edition.title}`)) || await ask(`${edition.language}|all`);
  if (!v) throw new Error('No permitted translation');
  return { verses: v.text, title: v.versionTitle, license: v.license };
}

// Tabs of the commentary panel. `categories` are Sefaria's own category names.
export const GROUPS = {
  commentary: ['Commentary'],
  sages: ['Midrash', 'Talmud', 'Mishnah', 'Tosefta'],
  targum: ['Targum'],
};

const RISHONIM = ['Rashi', 'Ibn Ezra', 'Ramban', 'Rashbam', 'Radak', 'Sforno', 'Ralbag', 'Chizkuni', 'Bekhor Shor',
  'Rabbeinu Bahya', "Ba'al HaTurim", "Kitzur Ba'al HaTurim", "Da'at Zekenim", 'Tur HaAroch', 'Abarbanel', 'Saadia Gaon',
  'Rabbeinu Chananel', 'Minchat Shai', 'Joseph ibn Yahya', 'Immanuel of Rome'];
const ACHARONIM = ['Metzudat David', 'Metzudat Zion', 'Malbim', 'Or HaChaim', 'Kli Yakar', 'Siftei Chakhamim', 'Haamek Davar',
  'Torah Temimah', 'Alshich', 'Gur Aryeh', 'Shadal', 'Mizrachi'];
const SAGES = ['Bereshit Rabbah', 'Bereishit Rabbah', 'Shemot Rabbah', 'Vayikra Rabbah', 'Bamidbar Rabbah', 'Devarim Rabbah',
  'Shir HaShirim Rabbah', 'Ruth Rabbah', 'Eichah Rabbah', 'Kohelet Rabbah', 'Esther Rabbah', 'Mekhilta DeRabbi Yishmael', 'Sifra',
  'Sifrei Bamidbar', 'Sifrei Devarim', 'Midrash Tehillim', 'Midrash Mishlei', 'Midrash Tanchuma', 'Midrash Tanchuma Buber',
  'Pirkei DeRabbi Eliezer', 'Pesikta DeRav Kahana', 'Yalkut Shimoni on Torah', 'Yalkut Shimoni on Nach'];
const TARGUMS = ['Onkelos', 'Targum Onkelos', 'Targum Jonathan', 'Targum Yerushalmi'];
const ORDER = { commentary: [...RISHONIM, ...ACHARONIM], sages: SAGES, targum: TARGUMS };
const CATEGORY_ORDER = ['Talmud', 'Midrash', 'Mishnah', 'Tosefta'];

/** Best-known works first; then Talmud before other Midrash; then by period. */
function compare(group) {
  const order = ORDER[group];
  const rank = (c) => { const i = order.findIndex((n) => c.name === n || (group === 'targum' && c.name.startsWith(n))); return i < 0 ? order.length : i; };
  return (a, b) => rank(a) - rank(b)
    || CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category)
    || (group === 'sages' ? b.items.length - a.items.length : 0)
    || (a.year ?? 9999) - (b.year ?? 9999);
}

const flat = (t) => (Array.isArray(t) ? t.flat(Infinity) : [t]).filter(Boolean);

/** Turn raw link records into commentators, each with references to its passages (no text yet). */
export function groupLinks(links, group, book) {
  const wanted = new Set(GROUPS[group]);
  const byName = new Map();
  const seen = new Set();
  for (const l of links) {
    if (!wanted.has(l.category) || seen.has(l.ref)) continue;
    // Commentaries on other works that merely cite this verse are not commentary on it.
    if (group === 'commentary' && l.type !== 'commentary' && !String(l.index_title ?? '').includes(book.sefaria)) continue;
    seen.add(l.ref);
    const name = l.collectiveTitle?.en || l.index_title || l.ref;
    if (!byName.has(name)) {
      byName.set(name, { name, category: l.category, he: l.collectiveTitle?.he || l.heTitle || name, year: flat(l.compDate)[0], items: [] });
    }
    byName.get(name).items.push({ ref: l.ref, heRef: l.sourceHeRef || l.ref, order: Number(l.commentaryNum) || 0 });
  }
  const list = [...byName.values()];
  list.forEach((c) => c.items.sort((a, b) => a.order - b.order));
  return list.sort(compare(group));
}

/** Who comments on a verse. One light request serves every tab. */
export async function fetchCommentary(book, chapter, verse, group) {
  try {
    const links = await getJson(`/links/${verseRef(book, chapter, verse)}?with_text=0`);
    if (!Array.isArray(links)) throw new Error('Unexpected response');
    return groupLinks(links, group, book);
  } catch (e) {
    if (blocked || group !== 'commentary') throw e;
    const list = await mainCommentators(book, chapter, verse);
    if (!list.length) throw e;
    return list;
  }
}

/** Without the list of links, ask for the best-known commentators directly. */
const MAIN = { Rashi: 'רש"י', 'Ibn Ezra': 'אבן עזרא', Ramban: 'רמב"ן', Radak: 'רד"ק', Sforno: 'ספורנו', 'Metzudat David': 'מצודת דוד', Malbim: 'מלבי"ם' };
async function mainCommentators(book, chapter, verse) {
  const found = await Promise.allSettled(Object.entries(MAIN).map(async ([name, he]) => {
    const ref = `${name} on ${book.sefaria} ${chapter}:${verse}`; const text = await fetchPassage(ref);
    return text.he.length || text.en.length ? { name, he, items: [{ ref, heRef: ref, order: 0 }] } : null;
  }));
  return found.map((r) => r.value).filter(Boolean);
}

/** "Rashi on Genesis 1:1:2" -> { section: "Rashi on Genesis 1:1", n: 2 }; null when it can't be split. */
export function splitRef(ref) {
  const m = ref.match(/^(.+ \d+:\d+):(\d+)$/);
  return m && { section: m[1], n: Number(m[2]) };
}

/** Text of one passage, from an edition whose license permits it. Neighbouring comments share a request. */
export async function fetchPassage(ref) {
  const part = splitRef(ref);
  const { versions } = await getJson(`/v3/texts/${encodeURIComponent(urlRef(part ? part.section : ref))}?version=hebrew%7Call&version=english%7Call`);
  const read = (v) => (part && Array.isArray(v?.text) ? v.text[part.n - 1] : v?.text);
  const he = pickEdition(versions, 'he', read); const en = pickEdition(versions, 'en', read);
  const credit = [he, en].map(({ edition: v }) => v && `${v.versionTitle} (${v.license})`).filter(Boolean);
  return { he: flat(read(he.edition)), en: flat(read(en.edition)), credit: [...new Set(credit)].join(' · '), restricted: !he.edition && !en.edition && (he.restricted || en.restricted) };
}

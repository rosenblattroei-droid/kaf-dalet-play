import { h } from '../ui/dom.js';
import { hebrewVerse } from '../ui/verse.js';
import { rangeLabel, shabbatDate, markParashaShown } from '../ui/parasha.js';
import { currentParasha, rangeVerses, readingOn } from '../services/parasha.js';
import { getBook } from '../services/tanakh.js';
import { gematria } from '../services/text.js';
import { settings } from '../services/store.js';
import { t, chapterLabel, hebrewScript, localName } from '../i18n/index.js';
import { link, portionLink } from '../router.js';
import { fullDate } from '../ui/calendar.js';
import { listenButton } from '../ui/player.js';
import { aliyahTick } from '../ui/read.js';
import { versePhrases } from '../services/spoken.js';
import { scrollStyle } from '../ui/prefs.js';

const label = (r) => rangeLabel(getBook(r[0]), [r[1], r[2]], [r[3], r[4]]);
async function reading(range, title, id, tick, href) {
  const s = settings.get(); let chapter = null;
  const verses = await rangeVerses(range); const key = (x) => `${x.book.slug}-${x.chapter}-${x.verse}`;
  const rows = verses.map((x) => {
    const fresh = x.chapter !== chapter; chapter = x.chapter;
    return h('li', { 'data-key': key(x) }, fresh ? h('p.chapter-mark', `${t('chapter')} ${chapterLabel(x.chapter)}`) : null,
      h('a.verse', { href: link(x.book, x.chapter, x.verse), dir: 'rtl', lang: 'he' }, h('span.num', gematria(x.verse)), ' ', hebrewVerse(x.raw, s.text)));
  });
  return h('section.aliyah', { id }, h('h2', title), h('p.hint', label(range)), h('div.listen-row', {}, listenButton(() => verses.map((x) => ({ key: key(x), lang: 'he', phrases: versePhrases(x.raw, settings.get().holyName) })), () => ({ title, href }), t('listen'), 'button.quiet'), tick), h(`ol.verses.size-${s.size}`, {}, rows));
}
const ORDINALS = ['ראשונה', 'שנייה', 'שלישית', 'רביעית', 'חמישית', 'שישית', 'שביעית'];
async function portion(p, kicker, href) {
  const read = (range, title, id, tick) => reading(range, title, id, tick, href);
  const aliyot = await Promise.all(p.aliyot.map((r, i) => read(r, `${t('aliyah')} ${hebrewScript() ? ORDINALS[i] : i + 1}`, `aliyah-${i + 1}`, aliyahTick(p.date, i + 1, `${t('aliyah')} ${i + 1}`))));
  const custom = (list, id, title) => Promise.all((list ?? []).map((r) => read(r, title, id)));
  const haftara = [...await custom(p.haftara, 'haftara', t(p.sephardi ? 'haftaraAshkenaz' : 'haftara')), ...await custom(p.sephardi, 'haftara-sephardi', t('haftaraSephardi'))];
  const jump = (id, text) => h('button', { type: 'button', onclick: () => document.getElementById(id).scrollIntoView({ behavior: scrollStyle() }) }, text);
  return [h('section.parasha-hero', {}, h('p', kicker), h('h1', localName(p.names)), h('p', rangeLabel(p.book, p.from, p.to))),
    h('div.reader.torah', {}, h('article', {}, h('div.chips', {}, aliyot.map((_, i) => jump(`aliyah-${i + 1}`, hebrewScript() ? gematria(i + 1) : String(i + 1))), haftara.length ? jump('haftara', t('haftara')) : null),
      h('p.tip', t('tapVerse')), aliyot, haftara, h('p.actions', {}, h('a.quiet', { href: '#birthday' }, t('bdCard'))), h('p.hint', t('parashaNote'))))];
}
const missing = () => h('section.band.page', h('p.status', t('loadError')));
export async function parashaPage() {
  markParashaShown(); const p = await currentParasha();
  return p ? portion(p, `${t(p.soon ? 'parashaWeek' : 'parashaNext')} · ${shabbatDate(p.date)}`, '#parasha') : missing();
}
/** The portion of one chosen Shabbat, for example of a bar mitzvah. */
export async function portionPage({ date, inIsrael }) {
  const p = await readingOn(date, inIsrael);
  return p && !p.festival ? portion(p, `${fullDate(p.date)}`, portionLink(p)) : missing();
}

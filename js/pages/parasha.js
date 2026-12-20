import { h } from '../ui/dom.js';
import { hebrewVerse } from '../ui/verse.js';
import { rangeLabel, shabbatDate, markParashaShown } from '../ui/parasha.js';
import { currentParasha, rangeVerses } from '../services/parasha.js';
import { getBook } from '../services/tanakh.js';
import { gematria } from '../services/text.js';
import { settings } from '../services/store.js';
import { t, chapterLabel, hebrewScript, localName } from '../i18n/index.js';
import { link } from '../router.js';
import { listenButton } from '../ui/player.js';
import { aliyahTick } from '../ui/read.js';
import { versePhrases } from '../services/spoken.js';
import { scrollStyle } from '../ui/prefs.js';

const label = (r) => rangeLabel(getBook(r[0]), [r[1], r[2]], [r[3], r[4]]);
async function reading(range, title, id, tick) {
  const s = settings.get(); let chapter = null;
  const verses = await rangeVerses(range); const key = (x) => `${x.book.slug}-${x.chapter}-${x.verse}`;
  const rows = verses.map((x) => {
    const fresh = x.chapter !== chapter; chapter = x.chapter;
    return h('li', { 'data-key': key(x) }, fresh ? h('p.chapter-mark', `${t('chapter')} ${chapterLabel(x.chapter)}`) : null,
      h('a.verse', { href: link(x.book, x.chapter, x.verse), dir: 'rtl', lang: 'he' }, h('span.num', gematria(x.verse)), ' ', hebrewVerse(x.raw, s.text)));
  });
  return h('section.aliyah', { id }, h('h2', title), h('p.hint', label(range)), h('div.listen-row', {}, listenButton(() => verses.map((x) => ({ key: key(x), lang: 'he', phrases: versePhrases(x.raw, settings.get().holyName) })), () => ({ title, href: '#parasha' }), t('listen'), 'button.quiet'), tick), h(`ol.verses.size-${s.size}`, {}, rows));
}
export async function parashaPage() {
  markParashaShown();
  const p = await currentParasha();
  if (!p) return h('section.band.page', h('p.status', t('loadError')));
  const aliyot = await Promise.all(p.aliyot.map((r, i) => reading(r, `${t('aliyah')} ${hebrewScript() ? ['ראשונה', 'שנייה', 'שלישית', 'רביעית', 'חמישית', 'שישית', 'שביעית'][i] : i + 1}`, `aliyah-${i + 1}`, aliyahTick(p.date, i + 1, `${t('aliyah')} ${i + 1}`))));
  const haftara = await Promise.all(p.haftara.map((r) => reading(r, t('haftara'), 'haftara')));
  const jump = (id, text) => h('button', { type: 'button', onclick: () => document.getElementById(id).scrollIntoView({ behavior: scrollStyle() }) }, text);
  return [h('section.parasha-hero', {}, h('p', `${t(p.soon ? 'parashaWeek' : 'parashaNext')} · ${shabbatDate(p.date)}`), h('h1', localName(p.names)), h('p', rangeLabel(p.book, p.from, p.to))),
    h('div.reader.torah', {}, h('article', {}, h('div.chips', {}, aliyot.map((_, i) => jump(`aliyah-${i + 1}`, hebrewScript() ? gematria(i + 1) : String(i + 1))), haftara.length ? jump('haftara', t('haftara')) : null),
      h('p.tip', t('tapVerse')), aliyot, haftara, h('p.hint', t('parashaNote'))))];
}

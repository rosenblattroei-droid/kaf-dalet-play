import { h, icon, toast } from '../ui/dom.js';
import { listenButton } from '../ui/player.js';
import { chapterTick } from '../ui/read.js';
import { versePhrases, prosePhrases } from '../services/spoken.js';
import { hebrewVerse } from '../ui/verse.js';
import { commentaryPanel } from '../ui/commentary.js';
import { loadBook, chapterIndex, chapterAt } from '../services/tanakh.js';
import { translation, hasTranslation, warmUp } from '../services/commentary.js';
import { TRANSLATIONS } from '../services/works.js';
import { settings, readChapters, savedVerses, save } from '../services/store.js';
import { t, lang, bookName, chapterLabel, hebrewScript } from '../i18n/index.js';
import { link } from '../router.js';
import { momentsIn } from '../moments/list.js';
import { momentView } from '../moments/view.js';

const translationLang = (s) => (s.translation === 'auto' ? (hebrewScript() ? 'none' : lang()) : s.translation);

export async function chapterPage({ book, chapter, verse }) {
  const verses = (await loadBook(book.slug))[chapter - 1];
  const s = settings.get();
  const index = chapterIndex(book, chapter);
  const saved = savedVerses.all();
  save('last', `${book.slug}-${chapter}`);

  const moments = momentsIn(book.slug, chapter);
  const asked = translationLang(s);
  // Where no free translation exists in this language, English stands in and a line says so.
  const trLang = asked !== 'none' && !hasTranslation(asked) ? 'en' : asked;
  const flow = s.layout === 'flow' && trLang === 'none';
  const rows = verses.map((raw, i) => h('li', { id: `v${i + 1}`, 'data-key': `${book.slug}-${chapter}-${i + 1}`, className: [verse === i + 1 && 'open', saved[`${book.slug}-${chapter}-${i + 1}`] && 'saved'].filter(Boolean).join(' ') },
    h('a.verse', { href: link(book, chapter, i + 1), dir: 'rtl', lang: 'he', 'aria-current': verse === i + 1 ? 'true' : null },
      h('span.num', chapterLabelHe(i + 1)), ' ', hebrewVerse(raw, s.text), ' ')));
  const credit = h('p.hint');
  if (trLang !== 'none') addTranslation(rows, credit, book, chapter, trLang, asked !== trLang);

  const name = `${bookName(book)} ${chapterLabel(chapter)}`;
  const place = { title: name, href: link(book, chapter) };
  const finish = () => { if (!readChapters.all().has(index)) { readChapters.toggle(index); toast(t('finished')); maybeAskForReview(); } };
  const key = (v) => `${book.slug}-${chapter}-${v}`;
  const listen = h('div.listen-row', {}, listenButton(() => verses.map((raw, i) => ({ key: key(i + 1), lang: 'he', phrases: versePhrases(raw, settings.get().holyName) })),
    () => ({ ...place, from: verse ? verse - 1 : 0, done: finish }), t(verse ? 'listenFrom' : 'listen')),
  trLang === 'none' ? null : listenButton(() => rows.flatMap((li, i) => { const p = li.querySelector('.translation span:last-child'); return p ? { key: key(i + 1), lang: trLang, phrases: prosePhrases(p.textContent) } : []; }),
    () => ({ ...place, done: finish }), t('listenTranslation'), 'button.quiet'), chapterTick(index, name));
  const neighbour = (i, cls, name) => {
    if (i < 0 || i > 928) return h('span');
    const x = chapterAt(i); const label = `${bookName(x.book)} ${chapterLabel(x.chapter)}`;
    return h(`a.${cls}`, { href: link(x.book, x.chapter) }, cls === 'before' ? icon(name) : null, h('span', label), cls === 'after' ? icon(name) : null);
  };
  const picker = h('select', { id: 'chapter-pick', 'aria-label': t('chapter'), onchange: (e) => { location.hash = link(book, e.target.value); } },
    book.verses.map((_, i) => h('option', { value: i + 1, selected: i + 1 === chapter }, `${t('chapter')} ${chapterLabel(i + 1)}`)));

  const panel = verse && commentaryPanel({ book, chapter, verse, raw: verses[verse - 1], count: verses.length,
    onClose: () => { location.hash = link(book, chapter); } });
  warmUp(book, chapter);
  return h(`div.reader${panel ? '.with-panel' : ''}.${book.section}`, {},
    h('article', {},
      h('div.chapter-head', {}, h('p.section-name', t(book.section)), h('h1', name), picker),
      listen,
      verse ? null : h('p.tip', t('tapVerse')),
      h(`ol.verses.size-${s.size}${flow ? '.flow' : ''}`, {}, rows.flatMap((row, i) => [...moments.filter((m) => m.verse === i + 1).map((m) => momentView(m, { flat: !!verse })), row])), credit,
      h('div.chapter-end', {}, chapterTick(index, name), h('nav.around', { 'aria-label': t('chapter') }, neighbour(index - 1, 'before', 'prev'), neighbour(index + 1, 'after', 'next')))),
    panel);
}

import { maybeAskForReview } from '../services/review.js';
import { gematria } from '../services/text.js';
const chapterLabelHe = gematria; // verse numbers stay in Hebrew letters beside the Hebrew text

async function addTranslation(rows, credit, book, chapter, code, standIn) {
  credit.textContent = t('loading');
  try {
    const verses = await translation(code, book, chapter);
    rows.forEach((li, i) => { if (verses[i]) li.append(h('p.translation', { dir: 'auto', lang: code }, h('span.num', String(i + 1)), ' ', h('span', verses[i]))); });
    credit.textContent = [standIn && t('englishInstead'), t('translationFrom'), TRANSLATIONS[code]].filter(Boolean).join(' · ');
  } catch { credit.textContent = t('translationOffline'); }
}

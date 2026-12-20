import { h, toast } from '../ui/dom.js';
import { savedVerses, settings } from '../services/store.js';
import { loadBook } from '../services/tanakh.js';
import { verseText } from '../ui/verse.js';
import { parse, link } from '../router.js';
import { t, bookName, chapterLabel } from '../i18n/index.js';

export async function savedPage() {
  const entries = Object.entries(savedVerses.all()).sort((a, b) => b[1].at - a[1].at)
    .map(([id, v]) => ({ id, ...v, ...parse(`#${id}`) })).filter((x) => x.verse);
  const rows = await Promise.all(entries.map(async (x) => {
    const raw = (await loadBook(x.book.slug))[x.chapter - 1][x.verse - 1];
    const li = h('li', {}, h('a', { href: link(x.book, x.chapter, x.verse) }, h('strong', `${bookName(x.book)} ${chapterLabel(x.chapter)}, ${chapterLabel(x.verse)}`),
      h('span', { dir: 'rtl', lang: 'he' }, verseText(raw, settings.get().text))), x.note ? h('p.my-note', { dir: 'auto' }, x.note) : null,
    h('button.quiet', { type: 'button', onclick: () => { savedVerses.remove(x.id); li.remove(); toast(t('removed')); } }, t('unsave')));
    return li;
  }));
  return h('section.band.page', {}, h('h1', t('saved')), rows.length ? h('ol.hits', rows) : h('p.lead', t('savedEmpty')));
}

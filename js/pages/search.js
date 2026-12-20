import { h } from '../ui/dom.js';
import { search, parseReference, ready } from '../services/search.js';
import { verseText } from '../ui/verse.js';
import { normalize } from '../services/text.js';
import { load, save, settings } from '../services/store.js';
import { t, bookName, chapterLabel } from '../i18n/index.js';
import { link } from '../router.js';

const PAGE = 40;
const place = (r) => `${bookName(r.book)} ${chapterLabel(r.chapter)}${r.verse ? `, ${chapterLabel(r.verse)}` : ''}`;

/** Bold the words that contain the match. */
function highlight(text, q) {
  const words = text.split(/(\s+|־)/); const target = q.split(' ');
  return words.map((w) => { const n = normalize(w); return n && target.some((x) => n.includes(x)) ? h('mark', w) : w; });
}

export function searchPage() {
  const state = load('search', { q: '', section: 'all' });
  const out = h('div.results', { 'aria-live': 'polite' });
  let run = 0;
  async function go() {
    const mine = ++run; const q = input.value.trim(); const section = pick.value;
    save('search', { q, section });
    if (!q) return out.replaceChildren(h('p.hint', t('searchHelp')));
    const ref = parseReference(q);
    const jump = ref && h('a.jump', { href: link(ref.book, ref.chapter, ref.verse) }, t('goTo', place(ref)));
    out.replaceChildren(...[jump, h('p.status', t('loading'))].filter(Boolean));
    let hits;
    try { hits = await search(q, section); } catch { if (mine === run) out.replaceChildren(h('p.status', t('loadError'))); return; }
    if (mine !== run) return;
    const nq = normalize(q); let shown = 0;
    const list = h('ol.hits'); const more = h('button.button', { type: 'button', onclick: add }, t('more'));
    function add() {
      list.append(...hits.slice(shown, shown + PAGE).map((r) => h('li', {}, h('a', { href: link(r.book, r.chapter, r.verse) },
        h('strong', place(r)), h('span', { dir: 'rtl', lang: 'he' }, highlight(verseText(r.raw, settings.get().text), nq))))));
      shown += PAGE; more.hidden = shown >= hits.length;
    }
    add();
    out.replaceChildren(...[jump, h('p.status', hits.length ? t('found', hits.length) : jump ? '' : t('notFound')), list, more].filter(Boolean));
  }
  let timer;
  const input = h('input', { id: 'q', type: 'search', dir: 'auto', value: state.q, placeholder: t('searchPlaceholder'), 'aria-label': t('search'), oninput: () => { clearTimeout(timer); timer = setTimeout(go, 250); } });
  const pick = h('select', { id: 'q-section', 'aria-label': t('where'), onchange: go }, ['all', 'torah', 'neviim', 'ketuvim'].map((x) => h('option', { value: x, selected: x === state.section }, t(x === 'all' ? 'whole' : x))));
  ready().catch(() => {});
  go();
  return h('section.band.page', {}, h('h1', t('search')), h('form.search-form', { role: 'search', onsubmit: (e) => { e.preventDefault(); go(); } }, input, pick), out);
}

// Commentary panel for one verse: side column on desktop, bottom sheet on phones.
import { h, icon, copy, toast } from './dom.js';
import { commentary } from '../services/commentary.js';
import { GROUPS } from '../services/works.js';
import { safeNodes, plainText } from '../services/sanitize.js';
import { savedVerses, settings, load, save } from '../services/store.js';
import { t, bookName, chapterLabel, hebrewScript } from '../i18n/index.js';
import { verseText } from './verse.js';
import { link } from '../router.js';
import { shareVerse } from './share.js';
import { listenButton } from './player.js';
import { prosePhrases } from '../services/spoken.js';
import { scrollStyle } from './prefs.js';

const OPEN_FIRST = 2; // commentators opened by default
const FOCUS = 4; // commentators shown before "more"

export function commentaryPanel({ book, chapter, verse, raw, count, onClose }) {
  const body = h('div.comments', { id: 'comments', role: 'tabpanel', tabIndex: 0 });
  const id = `${book.slug}-${chapter}-${verse}`;
  const label = `${bookName(book)} ${chapterLabel(chapter)}${hebrewScript() ? ', ' : ':'}${chapterLabel(verse)}`;
  const groups = [...GROUPS, 'note'];
  let group = load('tab', 'commentary'); if (!groups.includes(group)) group = 'commentary';
  let request = 0;

  const tabs = h('div.tabs', { role: 'tablist', onkeydown: (e) => {
    const step = { ArrowLeft: hebrewScript() ? 1 : -1, ArrowRight: hebrewScript() ? -1 : 1 }[e.key]; if (!step) return;
    const next = tabs.children[(groups.indexOf(group) + step + groups.length) % groups.length]; next.click(); next.focus();
  } }, groups.map((g) =>
    h('button', { type: 'button', role: 'tab', id: `tab-${g}`, 'aria-controls': 'comments', onclick: () => { group = g; save('tab', g); show(); } }, t(`tab_${g}`))));

  /** One commentator on this verse. */
  function commentator(c, open) {
    const name = hebrewScript() ? c.he : c.en; const plain = c.texts.map(plainText).join(' ');
    return h('details.commentator', { open }, h('summary', {}, h('span', name)),
      h('div.passage', {},
        h(`div.original${settings.get().rashiScript ? '.rashi' : ''}`, { dir: 'rtl', lang: 'he' }, c.texts.map((p) => h('p', safeNodes(p)))),
        h('p.passage-links', {},
          listenButton(() => [{ key: `${id}-${c.id}`, lang: 'he', phrases: prosePhrases(plain, settings.get().holyName) }], () => ({ title: `${name}, ${label}`, href: location.hash }), t('listen'), 'button'),
          h('button', { type: 'button', onclick: () => copy(`${plain} (${name}, ${label})`, t('copied')) }, t('copyComment')))));
  }

  function noteEditor() {
    const saved = savedVerses.get(id);
    const area = h('textarea', { id: 'note', rows: 6, value: saved?.note ?? '', placeholder: t('notePlaceholder'), dir: 'auto' });
    return h('div.note', {}, h('label', { htmlFor: 'note' }, t('noteLabel')), area,
      h('div.actions', {}, h('button.button', { type: 'button', onclick: () => { savedVerses.put(id, area.value.trim()); mark(); toast(t('savedOk')); } }, t('save')),
        h('p.hint', t('noteHint'))));
  }

  async function show() {
    const mine = ++request;
    [...tabs.children].forEach((b, i) => { b.setAttribute('aria-selected', groups[i] === group); b.tabIndex = groups[i] === group ? 0 : -1; });
    body.setAttribute('aria-labelledby', `tab-${group}`);
    if (group === 'note') return body.replaceChildren(noteEditor());
    body.replaceChildren(h('p.status', { role: 'status' }, t('loading')));
    try {
      const list = await commentary(book, chapter, verse, group);
      if (mine !== request) return;
      if (!list.length) return body.replaceChildren(h('p.status', t('noneHere')));
      const items = list.map((c, i) => commentator(c, i < OPEN_FIRST));
      const chips = h('div.chips', {}, list.map((c, i) => h('button', { type: 'button', onclick: () => { items[i].open = true; items[i].scrollIntoView({ block: 'start', behavior: scrollStyle() }); } }, hebrewScript() ? c.he : c.en)));
      const extra = [...items.slice(FOCUS), ...[...chips.children].slice(FOCUS)]; extra.forEach((e) => { e.hidden = true; });
      const rest = list.length > FOCUS && h('button.button.rest', { type: 'button', onclick: () => { extra.forEach((e) => { e.hidden = false; }); rest.remove(); items[FOCUS].querySelector('summary').focus(); } }, t('moreCommentators', list.length - FOCUS));
      body.replaceChildren(...[chips, ...items, rest, h('p.hint', t('credit'))].filter(Boolean));
    } catch {
      if (mine !== request) return;
      body.replaceChildren(h('div.status', {}, h('p', t('offline')), h('button.button', { type: 'button', onclick: show }, t('retry'))));
    }
  }

  const bookmark = h('button.tool', { type: 'button', onclick: () => { savedVerses.get(id) ? savedVerses.remove(id) : savedVerses.put(id, ''); mark(); if (group === 'note') show(); } }, icon('bookmark'));
  function mark() { const on = !!savedVerses.get(id); bookmark.setAttribute('aria-pressed', on); bookmark.setAttribute('aria-label', t(on ? 'unsave' : 'saveVerse')); }
  const step = (v, name, text) => (v >= 1 && v <= count
    ? h('a.tool', { href: link(book, chapter, v), 'aria-label': text }, icon(name)) : h('span.tool.off', {}, icon(name)));

  mark(); show();
  return h('aside.panel', { 'aria-label': `${t('tab_commentary')} — ${label}` },
    h('div.panel-head', {},
      h('h2', label),
      h('div.panel-tools', {}, step(verse - 1, 'prev', t('prevVerse')), step(verse + 1, 'next', t('nextVerse')), bookmark,
        h('button.tool', { type: 'button', 'aria-label': t('copy'), onclick: () => copy(`${verseText(raw, 'nikud')} (${label})`, t('copied')) }, icon('copy')),
        h('button.tool', { type: 'button', 'aria-label': t('share'), onclick: () => shareVerse({ book, chapter, verse, raw, label }) }, icon('share')),
        h('button.tool.panel-close', { type: 'button', 'aria-label': t('close'), onclick: onClose }, icon('close')))),
    h('p.panel-verse', { dir: 'rtl', lang: 'he' }, verseText(raw, settings.get().text)), tabs, body);
}

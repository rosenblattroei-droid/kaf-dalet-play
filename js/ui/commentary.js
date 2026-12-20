// Commentary panel for one verse: side column on desktop, bottom sheet on phones.
import { h, icon, copy, toast } from './dom.js';
import { sefariaBlocked, fetchCommentary, fetchPassage, GROUPS, siteUrl, verseRef } from '../services/sefaria.js';
import { safeNodes, plainText } from '../services/sanitize.js';
import { savedVerses, settings, load, save } from '../services/store.js';
import { t, bookName, chapterLabel, hebrewScript } from '../i18n/index.js';
import { verseText } from './verse.js';
import { link } from '../router.js';
import { config } from '../config.js';
import { shareVerse } from './share.js';
import { listenButton } from './player.js';
import { prosePhrases } from '../services/spoken.js';
import { scrollStyle } from './prefs.js';

const OPEN_FIRST = 2; // commentators opened by default
const FOCUS = 4; // commentators shown before "more"
const BATCH = 5; // passages loaded at a time

export function commentaryPanel({ book, chapter, verse, raw, count, onClose }) {
  const body = h('div.comments', { id: 'comments', role: 'tabpanel', tabIndex: 0 });
  const id = `${book.slug}-${chapter}-${verse}`;
  const label = `${bookName(book)} ${chapterLabel(chapter)}${hebrewScript() ? ', ' : ':'}${chapterLabel(verse)}`;
  const groups = [...Object.keys(GROUPS), 'note'];
  let group = load('tab', 'commentary');
  let request = 0;

  const tabs = h('div.tabs', { role: 'tablist', onkeydown: (e) => {
    const step = { ArrowLeft: hebrewScript() ? 1 : -1, ArrowRight: hebrewScript() ? -1 : 1 }[e.key]; if (!step) return;
    const next = tabs.children[(groups.indexOf(group) + step + groups.length) % groups.length]; next.click(); next.focus();
  } }, groups.map((g) =>
    h('button', { type: 'button', role: 'tab', id: `tab-${g}`, 'aria-controls': 'comments', onclick: () => { group = g; save('tab', g); show(); } }, t(`tab_${g}`))));

  function passage(c, item, text) {
    const showEn = text.en.length && !hebrewScript();
    const block = (parts, cls, dir, l) => h(`div.${cls}`, { dir, lang: l }, parts.map((p) => h('p', safeNodes(p))));
    const en = text.en.length ? block(text.en, 'translated', 'ltr', 'en') : null;
    if (en) en.hidden = !!text.he.length && !showEn;
    return h('div.passage', {},
      group !== 'commentary' ? h('p.source', { dir: 'auto' }, hebrewScript() ? item.heRef : item.ref) : null,
      text.he.length ? block(text.he, settings.get().rashiScript ? 'original.rashi' : 'original', 'rtl', 'he') : null,
      en, !text.he.length && !en ? h('p.hint', t(text.restricted ? 'restricted' : 'noText')) : null,
      h('p.passage-links', {},
        text.he.length ? listenButton(() => [{ key: item.ref, lang: 'he', phrases: prosePhrases(text.he.map(plainText).join(' '), settings.get().holyName) }], () => ({ title: `${hebrewScript() ? c.he : c.name}, ${label}`, href: location.hash }), t('listen'), 'button') : null,
        en && text.he.length ? h('button', { type: 'button', onclick: (e) => { en.hidden = !en.hidden; e.target.textContent = t(en.hidden ? 'showEnglish' : 'hideEnglish'); } }, t(showEn ? 'hideEnglish' : 'showEnglish')) : null,
        h('a', { href: siteUrl(item.ref), target: '_blank', rel: 'noopener' }, t('atSefaria'))), text.credit ? h('details.edition', {}, h('summary', t('edition')), h('p', { dir: 'auto' }, text.credit)) : null);
  }

  /** One commentator; its text is fetched the first time it is opened. */
  function commentator(c, open) {
    const list = h('div');
    const more = h('button.quiet', { type: 'button', onclick: next, hidden: true }, t('more'));
    let shown = 0; let busy = false;
    async function next() {
      if (busy) return;
      busy = true; more.hidden = true;
      const items = c.items.slice(shown, shown + BATCH);
      const status = h('p.status', t('loading')); list.append(status);
      try {
        const texts = await Promise.all(items.map((i) => fetchPassage(i.ref)));
        list.append(...items.map((item, i) => passage(c, item, texts[i])));
        shown += items.length; more.textContent = t('more');
      } catch { more.textContent = t('retry'); }
      status.remove(); busy = false; more.hidden = shown >= c.items.length;
    }
    const el = h('details.commentator', { ontoggle: () => { if (el.open && !shown) next(); } },
      h('summary', {}, h('span', hebrewScript() ? c.he : c.name), c.items.length > 1 ? h('span.count', String(c.items.length)) : null), list, more);
    el.open = open;
    return el;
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
      const list = await fetchCommentary(book, chapter, verse, group);
      if (mine !== request) return;
      if (!list.length) return body.replaceChildren(h('p.status', t('noneHere')));
      const items = list.map((c, i) => commentator(c, i < OPEN_FIRST));
      const chips = h('div.chips', {}, list.map((c, i) => h('button', { type: 'button', onclick: () => { items[i].open = true; items[i].scrollIntoView({ block: 'start', behavior: scrollStyle() }); } }, hebrewScript() ? c.he : c.name)));
      const extra = [...items.slice(FOCUS), ...[...chips.children].slice(FOCUS)]; extra.forEach((e) => { e.hidden = true; });
      const rest = list.length > FOCUS && h('button.button.rest', { type: 'button', onclick: () => { extra.forEach((e) => { e.hidden = false; }); rest.remove(); items[FOCUS].querySelector('summary').focus(); } }, t(group === 'commentary' ? 'moreCommentators' : 'moreSources', list.length - FOCUS));
      body.replaceChildren(...[chips, ...items, rest, h('p.hint', t('credit'))].filter(Boolean));
    } catch {
      if (mine !== request) return;
      if (sefariaBlocked()) {
        body.replaceChildren(h('div.status', {}, h('p', t('previewOnly')), h('a.button', { href: config.liveSite + location.hash, target: '_blank', rel: 'noopener' }, t('openLive'))));
        return;
      }
      body.replaceChildren(h('div.status', {}, h('p', t('offline')),
        h('button.button', { type: 'button', onclick: show }, t('retry')), ' ',
        h('a', { href: siteUrl(verseRef(book, chapter, verse)), target: '_blank', rel: 'noopener' }, t('openSefaria'))));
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

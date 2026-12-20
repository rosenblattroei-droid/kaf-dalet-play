// The weekly portion card that pops up when the app opens.
import { h, icon } from './dom.js';
import { currentParasha } from '../services/parasha.js';
import { loadBook } from '../services/tanakh.js';
import { verseText } from './verse.js';
import { settings } from '../services/store.js';
import { t, bookName, chapterLabel, formatDate, hebrewScript, localName } from '../i18n/index.js';

export const place = (c, v) => `${chapterLabel(c)}${hebrewScript() ? ', ' : ':'}${chapterLabel(v)}`;
export const rangeLabel = (book, from, to) => `${bookName(book)} ${place(...from)} – ${place(...to)}`;
export const shabbatDate = (iso) => formatDate(new Date(`${iso}T12:00:00Z`));
let shown = false;
const PAUSE = 700; // the page is seen first, then the card rises
const pause = (ms) => new Promise((r) => { setTimeout(r, ms); });

/** Opens at most once per launch unless forced. */
export async function openParasha({ force = false } = {}) {
  if ((shown && !force) || document.querySelector('dialog[open]')) return;
  shown = true;
  let p; let opening;
  try { p = await currentParasha(); if (!p) return; opening = (await loadBook(p.book.slug))[p.from[0] - 1][p.from[1] - 1]; } catch { return; }
  if (!force) { while (document.querySelector('.quick')) await pause(100); await pause(PAUSE); }
  if (!['', '#home'].includes(location.hash) || document.querySelector('dialog[open]')) return; // moved on meanwhile
  const dialog = h('dialog.parasha', { 'aria-labelledby': 'parasha-name', onclose: () => dialog.remove(), onclick: (e) => { if (e.target === dialog) dialog.close(); } },
    h('div.parasha-card', {},
      h('button.tool.parasha-close', { type: 'button', 'aria-label': t('close'), onclick: () => dialog.close() }, icon('close')),
      h('p.parasha-kicker', t(p.soon ? 'parashaWeek' : 'parashaNext')),
      h('h2', { id: 'parasha-name' }, localName(p.names)),
      h('p.parasha-when', `${shabbatDate(p.date)} · ${rangeLabel(p.book, p.from, p.to)}`),
      h('p.opening', { dir: 'rtl', lang: 'he' }, verseText(opening, settings.get().text)),
      h('p.actions', {}, h('a.button.light', { href: '#parasha', onclick: () => dialog.close() }, t('readParasha')),
        h('button.quiet', { type: 'button', onclick: () => dialog.close() }, t('toToday')))));
  document.body.append(dialog); dialog.showModal();
}
export const markParashaShown = () => { shown = true; };

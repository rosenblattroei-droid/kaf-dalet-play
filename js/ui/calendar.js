// Shared pieces of the calendar: names, dates, the countdown, and the card on the home page.
import { h, icon } from './dom.js';
import { NAMES } from '../calendar/names.js';
import { coming, daysUntil } from '../calendar/list.js';
import { hebrewDay } from '../calendar/holidays.js';
import { gematria } from '../services/text.js';
import { t, formatDate, hebrewScript, lang, localName } from '../i18n/index.js';

const noon = (iso) => new Date(`${iso}T12:00:00Z`);
const intl = (options, code = lang()) => new Intl.DateTimeFormat(code === 'yi' ? 'he' : code, { timeZone: 'UTC', ...options });
const hebrewMonth = (iso) => intl({ calendar: 'hebrew', month: 'long', day: 'numeric' }).formatToParts(noon(iso)).find((x) => x.type === 'month').value;
const letters = (n) => { const g = gematria(n); return g.length > 1 ? `${g.slice(0, -1)}״${g.slice(-1)}` : `${g}׳`; };
/** The day's number in the reader's alphabet: Hebrew letters, or digits. */
export const hebrewLetters = (n) => (hebrewScript() ? letters(n) : String(n));
export const weekdayLetters = () => Array.from({ length: 7 }, (_, i) => intl({ weekday: hebrewScript() ? 'narrow' : 'short' }).format(noon(`2026-12-${20 + i}`)));
export const hebrewDate = (iso) => (hebrewScript() ? `${letters(hebrewDay(iso).day)} ב${hebrewMonth(iso).replace(/^ב/, '')}` : `${hebrewDay(iso).day} ${hebrewMonth(iso)}`);
export const dayName = (iso) => formatDate(noon(iso)).split(',')[0];
export const eventName = (e) => (e.month ? `${localName(NAMES.rosh)} ${hebrewMonth(e.month)}` : localName(NAMES[e.id]));
export const eventDate = (e) => (e.from === e.to ? formatDate(noon(e.from)) : `${formatDate(noon(e.from), true)} – ${formatDate(noon(e.to), true)}`);
export const eventHebrewDate = (e) => (e.from === e.to ? hebrewDate(e.from) : `${hebrewDate(e.from)} – ${hebrewDate(e.to)}`);
export const monthTitle = (iso) => intl({ month: 'long', year: 'numeric' }).format(noon(iso));
const yearLetters = (y) => { const n = y % 1000; const g = 'ת'.repeat(Math.floor(n / 400)) + ['', 'ק', 'ר', 'ש'][Math.floor((n % 400) / 100)] + (n % 100 ? gematria(n % 100) : ''); return `${g.slice(0, -1)}״${g.slice(-1)}`; };
/** With the year: ט״ו בשבט תשע״ד. */
export const hebrewDateYear = (iso, year) => `${hebrewDate(iso)} ${hebrewScript() ? yearLetters(year) : year}`;
export const fullDate = (iso) => intl({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(noon(iso));
export function countdown(e, today) {
  const n = daysUntil(e.from, today); return n <= 0 ? t('calToday') : n === 1 ? t('calTomorrow') : t('calInDays', n);
}
export const mainEvent = (list) => list.find((e) => !['rosh', 'school', 'mid'].includes(e.kind));

export function calendarCard() {
  const { list, today } = coming(); const next = mainEvent(list);
  return h('a.calendar-card', { href: '#calendar' }, h('div.portion-in', {}, h('div', {}, h('p', `${t('calNext')} · ${countdown(next, today)}`), h('h2', {}, icon('calendar'), h('span', eventName(next)))), h('p', eventDate(next)), h('span.button', t('calTitle'))));
}

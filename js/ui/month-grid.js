// One month as a wall calendar: weeks from Sunday, the Hebrew date in every square, and the events as coloured marks.
import { h, icon } from './dom.js';
import { hebrewDay } from '../calendar/holidays.js';
import { shift } from '../shabbat/times.js';
import { eventName, hebrewLetters, monthTitle, weekdayLetters } from './calendar.js';
import { t, formatDate } from '../i18n/index.js';

const weekday = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay();
export const monthStart = (iso) => `${iso.slice(0, 7)}-01`;
export const nextMonth = (first, by = 1) => { const [y, m] = first.split('-').map(Number); return new Date(Date.UTC(y, m - 1 + by, 1)).toISOString().slice(0, 10); };
export const on = (events, iso) => events.filter((e) => e.from <= iso && e.to >= iso);

/** first: the month's first day. onMove(-1 | 1 | null), onPick(iso). */
export function monthGrid({ first, events, today, picked, canGoBack, canGoOn, onMove, onPick }) {
  const last = shift(nextMonth(first), -1); const blanks = weekday(first);
  const days = Array.from({ length: Number(last.slice(8)) }, (_, i) => shift(first, i));
  const cell = (iso) => {
    const here = on(events, iso); const number = String(Number(iso.slice(8))); const hebrew = hebrewLetters(hebrewDay(iso).day);
    const look = ['wall-day', here.some((e) => e.off) ? 'wall-off' : weekday(iso) === 6 && 'wall-rest', here.length && 'wall-has', iso === today && 'wall-today'].filter(Boolean).join(' ');
    return h('button', { type: 'button', className: look, 'aria-pressed': String(iso === picked), 'aria-label': [`${number} ${hebrew}`, formatDate(new Date(`${iso}T12:00:00Z`)), ...here.map(eventName)].join(', '), onclick: () => onPick(iso) },
      h('span.wall-num', number), ' ', h('span.wall-heb', hebrew), h('span.wall-marks', {}, here.slice(0, 3).map((e) => h('i', { className: `mark-${e.kind}` }))));
  };
  return h('div.wall', {},
    h('div.wall-head', {}, h('button.tool', { type: 'button', disabled: !canGoBack, 'aria-label': t('calPrev'), onclick: () => onMove(-1) }, icon('prev')), h('h2', { 'aria-live': 'polite' }, monthTitle(first)), h('button.tool', { type: 'button', disabled: !canGoOn, 'aria-label': t('calNextMonth'), onclick: () => onMove(1) }, icon('next'))),
    h('div.wall-grid', {}, weekdayLetters().map((d) => h('span.wall-dow', { 'aria-hidden': 'true' }, d)), Array.from({ length: blanks }, () => h('span')), days.map(cell)));
}

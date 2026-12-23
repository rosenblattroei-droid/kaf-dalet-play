// What the calendar page and the home card show: the events for this reader and place.
import { currentPlace } from '../shabbat/place.js';
import { shift } from '../shabbat/times.js';
import { events } from './holidays.js';
import { SCHOOL } from './school.js';

const YEAR = 396; // days: a whole Hebrew leap year ahead
export const isoIn = (tz, now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

/** All events that touch the span, for someone in Israel or abroad. */
export function between(start, length, inIsrael) {
  const end = shift(start, length); const school = inIsrael ? SCHOOL.filter((e) => e.to >= start && e.from < end) : [];
  return [...events(start, length, !inIsrael), ...school].map((e) => ({ ...e, off: e.off && (inIsrael || e.kind === 'feast') })).sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0));
}
export function coming(now = new Date()) {
  const place = currentPlace(); const inIsrael = place.tz === 'Asia/Jerusalem'; const today = isoIn(place.tz, now); const list = between(today, YEAR, inIsrael);
  return { place, today, inIsrael, school: list.some((e) => e.kind === 'school'), list, lastDay: shift(today, YEAR) };
}
export const daysUntil = (iso, today) => Math.round((Date.parse(iso) - Date.parse(today)) / 86400000);

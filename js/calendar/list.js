// What the calendar page and the home card show: the coming events for this reader.
import { currentPlace } from '../shabbat/place.js';
import { events } from './holidays.js';
import { SCHOOL } from './school.js';

const YEAR = 396; // days: a whole Hebrew leap year ahead
export const isoIn = (tz, now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
export function coming(now = new Date()) {
  const place = currentPlace(); const inIsrael = place.tz === 'Asia/Jerusalem'; const today = isoIn(place.tz, now);
  const school = inIsrael ? SCHOOL.filter((e) => e.to >= today) : [];
  const list = [...events(today, YEAR, !inIsrael), ...school].map((e) => ({ ...e, off: e.off && (inIsrael || e.kind === 'feast') }));
  return { place, today, inIsrael, school: school.length > 0, list: list.sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0)) };
}
export const daysUntil = (iso, today) => Math.round((Date.parse(iso) - Date.parse(today)) / 86400000);

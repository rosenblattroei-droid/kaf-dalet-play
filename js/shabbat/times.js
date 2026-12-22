// Shabbat candle lighting and end, for any place. Pure functions, no network.
import { evening, sunset } from './sun.js';
const DAY = 86400000; const MIN = 60000;
export const STARS = -8.5; // three small stars: the usual reckoning for the end of Shabbat

const isoIn = (date, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
export const shift = (iso, days) => new Date(Date.parse(`${iso}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);
const weekday = (iso) => new Date(`${iso}T00:00:00Z`).getUTCDay();
// To the careful side: lighting is rounded to the earlier minute, the end to the later one.
const early = (ms) => new Date(Math.floor(ms / MIN) * MIN);
const late = (ms) => new Date(Math.ceil(ms / MIN) * MIN);

function festival(iso, abroad) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-hebrew', { timeZone: 'UTC', day: 'numeric', month: 'long' }).formatToParts(new Date(`${iso}T12:00:00Z`)).map((x) => [x.type, x.value]));
  const days = { Nisan: abroad ? [15, 16, 21, 22] : [15, 21], Sivan: abroad ? [6, 7] : [6], Tishri: abroad ? [1, 2, 10, 15, 16, 22, 23] : [1, 2, 10, 15, 22] }[p.month];
  return !!days?.includes(Number(p.day));
}

/** One Shabbat, by the date of its Saturday. place: { lat, lon, tz }, candle: minutes before sunset. */
export function shabbat(saturday, place, candle) {
  const friday = shift(saturday, -1); const abroad = place.tz !== 'Asia/Jerusalem';
  const eve = sunset(friday, place.lat, place.lon); const dusk = sunset(saturday, place.lat, place.lon);
  const stars = evening(saturday, place.lat, place.lon, STARS);
  return { date: saturday, start: eve && early(eve - candle * MIN), end: stars && late(stars), tam: dusk && late(+dusk + 72 * MIN), festival: [-1, 0, 1].some((d) => festival(shift(saturday, d), abroad)) };
}

/** The coming Shabbatot. While Shabbat is in, it is the first; once it ends, the next one is. */
export function upcoming(place, candle, count = 1, now = new Date()) {
  const today = isoIn(now, place.tz); let saturday = shift(today, (6 - weekday(today) + 7) % 7);
  const first = shabbat(saturday, place, candle); if (first.end && now > first.end) saturday = shift(saturday, 7);
  return Array.from({ length: count }, (_, k) => shabbat(shift(saturday, 7 * k), place, candle));
}

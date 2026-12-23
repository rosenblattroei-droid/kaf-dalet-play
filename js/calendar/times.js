// When a festival comes in and goes out, for a place. Shabbat beside a festival is taken into account.
import { evening, sunset } from '../shabbat/sun.js';
import { STARS, shift } from '../shabbat/times.js';
import { weekday } from './holidays.js';
const MIN = 60000; const SAT = 6;

export function festivalTimes(event, place, candle) {
  const eve = shift(event.from, -1); const last = weekday(shift(event.to, 1)) === SAT ? shift(event.to, 1) : event.to; // Shabbat follows at once: both go out together
  const stars = (iso) => evening(iso, place.lat, place.lon, STARS); const afterShabbat = weekday(eve) === SAT; // no lighting on Shabbat itself, only after it
  const set = sunset(eve, place.lat, place.lon); const start = afterShabbat ? stars(eve) : set && new Date(set - candle * MIN); const end = stars(last);
  return { start: start && new Date(Math[afterShabbat ? 'ceil' : 'floor'](start / MIN) * MIN), startDay: eve, end: end && new Date(Math.ceil(end / MIN) * MIN), endDay: last };
}

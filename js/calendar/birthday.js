// From a date of birth to the Hebrew birthday, and to the Shabbat of a bar or bat mitzvah. Pure functions: nothing is stored or sent.
import { shift } from '../shabbat/times.js';
import { hebrewDay, weekday } from './holidays.js';

const YEAR = new Intl.DateTimeFormat('en-u-ca-hebrew', { timeZone: 'UTC', year: 'numeric' });
const SAT = 6; const SOLAR = 365.2422; const REACH = 45; // days: no Hebrew date drifts further than this from the solar date
export const FIRST = '1920-01-03'; // the first Shabbat in data/portions.json
export const AGES = { boy: 13, girl: 12 };

const year = (iso) => Number(YEAR.formatToParts(new Date(`${iso}T12:00:00Z`)).find((x) => /year/i.test(x.type)).value.replace(/\D/g, ''));
/** { day, month, year } of the Hebrew calendar. */
export const hebrewFull = (iso) => ({ ...hebrewDay(iso), year: year(iso) });
export const isLeap = (y) => (7 * y + 1) % 19 < 7;
/** After sunset the next Hebrew day has begun. */
export const hebrewBirth = (iso, afterSunset) => (afterSunset ? shift(iso, 1) : iso);

/** The birthday a number of Hebrew years later. Adar goes to Adar II in a leap year; a 30th that is missing becomes the 1st of the next month. */
export function birthdayAt(birth, years) {
  const from = hebrewFull(birth); const target = from.year + years;
  const month = from.month === 'adar1' && !isLeap(target) ? 'adar' : from.month;
  const near = shift(birth, Math.round(years * SOLAR)); let last = null;
  for (let i = -REACH; i <= REACH; i++) {
    const iso = shift(near, i); const d = hebrewDay(iso);
    if (d.month !== month || year(iso) !== target) continue;
    if (d.day === from.day) return iso;
    if (d.day === 29) last = iso;
  }
  return last && shift(last, 1);
}
/** The next birthday, today included: { date, age }. */
export function nextBirthday(birth, today) {
  for (let age = Math.max(0, year(today) - year(birth) - 1); ; age++) { const date = birthdayAt(birth, age); if (date >= today) return { date, age }; }
}
/** The Shabbat on the day itself or the first one after it. */
export const shabbatFrom = (iso) => shift(iso, (SAT - weekday(iso) + 7) % 7);

// The Jewish year as a list of events: festivals, fasts, Israel's national days and new months.
// Worked out from the Hebrew calendar that is built into every browser; pure functions, no network.
import { shift } from '../shabbat/times.js';

const FORMAT = new Intl.DateTimeFormat('en-u-ca-hebrew', { timeZone: 'UTC', day: 'numeric', month: 'long' });
const MONTHS = [[/^Tis/, 'tishri'], [/shvan$/, 'heshvan'], [/^Kis/, 'kislev'], [/^Tev/, 'tevet'], [/^Shev|^Shv/, 'shevat'], [/^Adar I$/, 'adar1'], [/^Adar/, 'adar'], [/^Nis/, 'nisan'], [/^Iy/, 'iyar'], [/^Siv/, 'sivan'], [/^Tam/, 'tammuz'], [/^Av/, 'av'], [/^Elul/, 'elul']];
export function hebrewDay(iso) {
  const p = Object.fromEntries(FORMAT.formatToParts(new Date(`${iso}T12:00:00Z`)).map((x) => [x.type, x.value]));
  return { day: Number(p.day), month: MONTHS.find(([name]) => name.test(p.month))?.[1] };
}
export const weekday = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay();
const FRI = 5; const SAT = 6; const SUN = 0; const MON = 1; const THU = 4;
const no = () => 0;
const afterShabbat = (w) => (w === SAT ? 1 : 0);
// Independence Day keeps clear of Shabbat, and Memorial Day always comes the day before it.
const independence = (w) => ({ [FRI]: -1, [SAT]: -2, [MON]: 1 }[w] ?? 0);

/** kind: feast (no work), mid (the days between), day, fast, israel. days: length; abroad: length outside Israel; move: days to shift, by weekday. */
const RULES = [
  ['newyear', 'tishri', 1, 'feast', { days: 2 }], ['gedaliah', 'tishri', 3, 'fast', { move: afterShabbat }], ['kippur', 'tishri', 10, 'feast'],
  ['sukkot', 'tishri', 15, 'feast', { abroad: 2 }], ['sukkotMid', 'tishri', 16, 'mid', { days: 5, late: 1 }], ['hoshana', 'tishri', 21, 'mid'], ['shemini', 'tishri', 22, 'feast', { abroad: 2 }],
  ['sigd', 'heshvan', 29, 'israel', { move: (w) => ({ [FRI]: -1, [SAT]: -2 }[w] ?? 0) }], ['hanukkah', 'kislev', 25, 'day', { days: 8 }], ['tevet', 'tevet', 10, 'fast'], ['shevat', 'shevat', 15, 'day'],
  ['esther', 'adar', 13, 'fast', { move: (w) => (w === SAT ? -2 : 0) }], ['purim', 'adar', 14, 'day'], ['shushan', 'adar', 15, 'day'],
  ['pesach', 'nisan', 15, 'feast', { abroad: 2 }], ['pesachMid', 'nisan', 16, 'mid', { days: 5, late: 1 }], ['pesachEnd', 'nisan', 21, 'feast', { abroad: 2 }],
  ['shoah', 'nisan', 27, 'israel', { move: (w) => ({ [FRI]: -1, [SUN]: 1 }[w] ?? 0) }], ['zikaron', 'iyar', 5, 'israel', { move: (w) => independence(w) - 1 }], ['atzmaut', 'iyar', 5, 'israel', { move: independence, off: true }],
  ['pesachSheni', 'iyar', 14, 'day'], ['lag', 'iyar', 18, 'day'], ['jerusalem', 'iyar', 28, 'israel'], ['shavuot', 'sivan', 6, 'feast', { abroad: 2 }],
  ['tammuz', 'tammuz', 17, 'fast', { move: afterShabbat }], ['av9', 'av', 9, 'fast', { move: afterShabbat }], ['av15', 'av', 15, 'day'],
].map(([id, month, day, kind, o = {}]) => ({ id, month, day, kind, days: 1, late: 0, move: no, off: kind === 'feast', ...o }));

/** Every event that touches the span, in order: { id, kind, from, to, off }. Dates are the daytime dates; each day begins the evening before. */
export function events(start, length, abroad = false) {
  const out = []; const end = shift(start, length);
  for (let i = -12; i < length + 4; i++) { // a little before and after: long festivals, and days that are moved
    const iso = shift(start, i); const { day, month } = hebrewDay(iso);
    for (const r of RULES) if (r.day === day && r.month === month) {
      const late = abroad ? r.late : 0; const days = abroad && r.abroad ? r.abroad : r.days - late; const from = shift(iso, late + r.move(weekday(iso)));
      out.push({ id: r.id, kind: r.kind, off: r.off, from, to: shift(from, days - 1) });
    }
    if (day === 1 && month !== 'tishri') out.push({ id: 'rosh', kind: 'rosh', off: false, from: hebrewDay(shift(iso, -1)).day === 30 ? shift(iso, -1) : iso, to: iso, month: iso });
  }
  return out.filter((e) => e.to >= start && e.from < end).sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : 0));
}

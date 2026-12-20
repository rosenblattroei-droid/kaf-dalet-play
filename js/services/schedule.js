// Daily chapter: one a day Sunday–Thursday; Friday and Saturday keep Thursday's chapter.
import { config } from '../config.js';

const DAY = 86400000;
const toUtc = (iso) => Date.parse(`${iso}T00:00:00Z`);
export const isoToday = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: config.timeZone }).format(now);

/** Study days passed, given a cycle that starts on a Sunday. Negative before it starts. */
function studyDay(iso, start = config.cycleStart) {
  const days = Math.round((toUtc(iso) - toUtc(start)) / DAY);
  if (days < 0) return -1;
  return Math.floor(days / 7) * 5 + Math.min(days % 7, 4);
}

export function today(iso = isoToday(), total = 929) {
  const n = studyDay(iso);
  const weekday = new Date(toUtc(iso)).getUTCDay();
  const index = Math.max(n, 0) % total;
  const started = n >= 0;
  const dayOfWeek = started ? Math.min(weekday, 4) : 0;
  const first = Math.max(n, 0) - dayOfWeek;
  const weekStart = started ? toUtc(iso) - weekday * DAY : toUtc(config.cycleStart);
  return {
    index, started, isRest: started && weekday > 4,
    week: Array.from({ length: 5 }, (_, i) => ({
      index: (first + i) % total, date: new Date(weekStart + i * DAY), isToday: started && i === weekday,
    })),
  };
}

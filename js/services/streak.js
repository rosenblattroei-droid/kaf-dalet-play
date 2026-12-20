// Reading streak over study days (Sunday–Thursday). Friday and Shabbat never break it, but count if used.
const DAY = 86400000;
const back = (iso, n) => new Date(Date.parse(`${iso}T00:00:00Z`) - n * DAY).toISOString().slice(0, 10);
const isRest = (iso) => new Date(`${iso}T00:00:00Z`).getUTCDay() > 4;

/** days: iterable of ISO dates on which something was read. */
export function streak(days, today) {
  const set = new Set(days); let count = 0;
  for (let i = 0; ; i++) {
    const d = back(today, i);
    if (set.has(d)) count++;
    else if (i > 0 && !isRest(d)) return count; // today may still be ahead of us
    if (i > 5000) return count;
  }
}

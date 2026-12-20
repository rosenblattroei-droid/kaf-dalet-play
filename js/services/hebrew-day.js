// Which special days fall on a date, by the Hebrew calendar built into every browser.
const DAY = 86400000;
function hebrew(date, timeZone) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-hebrew', { timeZone, day: 'numeric', month: 'long' }).formatToParts(date).map((x) => [x.type, x.value]));
  return { day: Number(p.day), month: p.month };
}
/** Keys as used by the blessings. The Hebrew day begins at sunset, so the reader can always change them. */
export function specialDays(date, timeZone = 'Asia/Jerusalem') {
  const out = []; const { day, month } = hebrew(date, timeZone);
  if (new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short' }).format(date) === 'Sat') out.push('shabbat');
  if (day === 30 || (day === 1 && month !== 'Tishri')) out.push('rosh');
  if (month === 'Nisan' && day >= 15 && day <= 21) out.push('pesach');
  if (month === 'Sivan' && day === 6) out.push('shavuot');
  if (month === 'Tishri' && day >= 15 && day <= 21) out.push('sukkot');
  if (month === 'Tishri' && day === 22) out.push('shemini');
  if (month === 'Tishri' && day <= 2) out.push('newyear');
  for (let k = 0; k < 8; k++) { const h = hebrew(new Date(date.getTime() - k * DAY), timeZone); if (h.month === 'Kislev' && h.day === 25) { out.push('hanukkah'); break; } }
  if (/^Adar( II)?$/.test(month) && day === 14) out.push('purim');
  return out;
}

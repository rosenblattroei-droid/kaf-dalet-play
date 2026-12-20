// Times with no advertising at all: Shabbat, festivals, Tisha B'Av and the two memorial days.
let days = new Set();
export async function initQuiet() { try { days = new Set(await (await fetch('data/quiet-days.json')).json()); } catch { /* Shabbat still applies */ } }
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const FROM = 14; const UNTIL = 21; // generous margins around nightfall, in the reader's own time

export function isQuiet(now = new Date(), list = days) {
  const holy = (d) => d.getDay() === 6 || list.has(iso(d));
  const tomorrow = new Date(now); tomorrow.setDate(now.getDate() + 1);
  return (holy(now) && now.getHours() < UNTIL) || (holy(tomorrow) && now.getHours() >= FROM);
}

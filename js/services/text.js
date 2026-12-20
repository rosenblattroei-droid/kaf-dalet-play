// Pure helpers for displaying Hebrew text.
const TEAMIM = /[\u0591-\u05AF\u05BD\u05C0]/g;
const NIKUD = /[\u05B0-\u05BC\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g;

export function shape(text, mode) {
  if (mode === 'teamim') return text;
  const noTeamim = text.replace(TEAMIM, '').replace(/ {2,}/g, ' ').replace(/׃/g, ':');
  return mode === 'plain' ? noTeamim.replace(NIKUD, '') : noTeamim;
}

/** Split a stored verse into runs: text, { qere, ketiv }, or { section: 'P' | 'S' }. */
export function parseVerse(raw) {
  return raw.split(/(\[[^\]]*\]|\{[PS]\})/).filter(Boolean).map((part) => {
    if (part[0] === '[') {
      const [qere, ketiv] = part.slice(1, -1).split('|');
      return { qere, ketiv };
    }
    if (part[0] === '{') return { section: part[1] };
    return part;
  });
}

/** Read-aloud text only (qere, no section marks). */
export const readingText = (raw) =>
  raw.replace(/\[([^|\]]*)\|[^\]]*\]/g, '$1').replace(/\{[PS]\}/g, '').replace(/ {2,}/g, ' ').trim();

/** Letters only, final forms unified, for searching. */
const FINALS = { ך: 'כ', ם: 'מ', ן: 'נ', ף: 'פ', ץ: 'צ' };
export const normalize = (s) =>
  shape(s, 'plain').replace(/[־׀]/g, ' ').replace(/[ךםןףץ]/g, (c) => FINALS[c])
    .replace(/[^א-ת ]/g, '').replace(/ {2,}/g, ' ').trim();

const ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
const TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
export function gematria(n) {
  let out = n >= 100 ? 'ק' : '';
  const r = n % 100;
  if (r === 15) return out + 'טו';
  if (r === 16) return out + 'טז';
  return out + TENS[Math.floor(r / 10)] + ONES[r % 10];
}
export function fromGematria(s) {
  const clean = s.replace(/["'׳״]/g, '');
  for (let i = 1; i <= 176; i++) if (gematria(i) === clean) return i;
  return null;
}

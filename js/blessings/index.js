// Looking things up: one blessing, the groups, and the search over blessings and foods.
import { SHORT } from './short.js';
import { MORE } from './more.js';
import { NOT_KOSHER } from './not-kosher.js';
import { LONG, DAY_NAME, ending } from './long.js';
import { FOODS } from './foods.js';
import { normalize } from '../services/text.js';

const ORDER = ['netilat', 'hamotzi', 'mezonot', 'gefen', 'etz', 'adama', 'shehakol', 'mazon', 'shalosh', 'nefashot', 'modeh', 'yatzar', 'neshama', 'dawn', 'torah', 'candles', 'kiddush', 'kiddushday', 'havdalah', 'kiddushfest'];
const place = (b) => { const i = ORDER.indexOf(b.id); return i < 0 ? ORDER.length : i; };
export const BLESSINGS = [...SHORT, ...MORE, ...LONG].sort((a, b) => place(a) - place(b));
export const GROUPS = ['food', 'day', 'nature', 'holy', 'occasion'];
export const NUSACH = ['a', 's', 'm'];
export const getBlessing = (id) => BLESSINGS.find((b) => b.id === id);
export const inGroup = (g) => BLESSINGS.filter((b) => b.group === g);

const pick = (value, nusach) => (typeof value === 'string' ? value : value[nusach] ?? value.a);
export const varies = (b) => typeof b.text !== 'string' && (b.text.s !== undefined || b.text.m !== undefined);

/** Applies the switches and returns paragraphs: { text } | { head } | { cue } | { verses: [slug, c1, v1, c2, v2] }. */
export function compose(blessing, nusach, on = new Set()) {
  const special = ['shabbat', 'rosh', 'pesach', 'shavuot', 'sukkot', 'shemini', 'newyear', 'hanukkah', 'purim'].find((d) => on.has(d));
  const fest = Object.keys(DAY_NAME).find((d) => on.has(d));
  const has = (key) => {
    if (key === 'weekday') return !special;
    if (key === 'special') return !!special;
    if (key === 'musaf') return on.has('shabbat') || !!fest;
    if (key === 'plain') return !on.has('shabbat') && !fest;
    if (key === 'fest') return !!fest;
    if (key === 'nofest') return !fest;
    if (key === 'wine+') return on.has('wine') && on.has('grain');
    if (key === 'fruit+') return on.has('fruit') && (on.has('grain') || on.has('wine'));
    return on.has(key);
  };
  const text = pick(blessing.text, nusach)
    .replace(/\{([\w,]+):([^}]*)\}/g, (_, keys, inner) => (keys.split(',').some(has) ? inner : '')) // a switch inside a longer passage
    .replace(/\[\[([^|\]]+)\|([\s\S]*?)\]\]/g, (_, keys, inner) => (keys.split(',').some(has) ? inner : ''))
    .replaceAll('%day%', fest ? pick(DAY_NAME[fest], nusach) : '')
    .replaceAll('%ending%', ending(nusach, on));
  return text.split('\n').map((x) => x.replace(/ {2,}/g, ' ').replace(/ ([,.])/g, '$1').trim()).filter(Boolean).map((line) => {
    const v = line.match(/^<<(\S+) (\d+) (\d+)-(\d+)>>$/);
    if (v) return { verses: [v[1], +v[2], +v[3], +v[2], +v[4]] };
    if (line[0] === '#') return { head: line.slice(1) };
    if (/^[^\u05B0-\u05BC]+:$/.test(line)) return { cue: line };
    return { text: line };
  });
}

const key = (s) => (/[א-ת]/.test(s) ? normalize(s.replace(/[׳״'"]/g, '')) : s.toLowerCase().trim());
const score = (names, q) => Math.min(...names.map((n) => { const k = key(n); return k === q ? 0 : k.startsWith(q) ? 1 : k.split(' ').some((w) => w.startsWith(q)) ? 2 : q.length > 2 && k.includes(q) ? 3 : 9; }));
const rank = (list, names, q) => list.map((x) => [score(names(x), q), x]).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0]).map(([, x]) => x);

/** { foods, blessings } that match what was typed, best first. */
export function find(text) {
  const q = key(text); if (!q) return { foods: [], blessings: [] };
  const names = (f) => [f.he, f.en, ...f.more];
  // an item found by another name is shown under the name that was typed
  const shown = (f) => { const alias = f.more.find((n) => score([n], q) < score([f.he, f.en], q)); return alias ? { ...f, alias } : f; };
  return { foods: rank([...FOODS, ...NOT_KOSHER], names, q).map(shown), blessings: rank(BLESSINGS, (b) => [b.title.he, b.title.en], q) };
}

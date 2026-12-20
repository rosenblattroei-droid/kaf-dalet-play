// UI language, direction, and localized names. Strings live in one file per language.
import { config } from '../config.js';
import { load, save } from '../services/store.js';
import { gematria } from '../services/text.js';
import he from './he.js';
import en from './en.js';
import fr from './fr.js';
import es from './es.js';
import ru from './ru.js';
import de from './de.js';
import yi from './yi.js';
import { yiddishDate } from './yi-dates.js';

const STRINGS = { he, yi, en, fr, es, ru, de };
const NAMES = { he: 'עברית', yi: 'ייִדיש', en: 'English', fr: 'Français', es: 'Español', ru: 'Русский', de: 'Deutsch' };
export const LANGUAGES = config.languages.map((code) => ({ code, name: NAMES[code] }));

let current = config.defaultLanguage;
let rerender = () => {};
export const lang = () => current;
/** Hebrew and Yiddish share the alphabet: right to left, Hebrew numerals and Hebrew book names. */
export const hebrewScript = () => current === 'he' || current === 'yi';
/** Picks a localized name from { he, en, … }. */
export const localName = (names) => names[current] ?? (hebrewScript() ? names.he : names.en);

function apply() { document.documentElement.lang = current; document.documentElement.dir = hebrewScript() ? 'rtl' : 'ltr'; }
export function initLang(onSwitch) {
  rerender = onSwitch;
  const saved = load('lang', null);
  if (STRINGS[saved]) current = saved;
  apply();
}
export function setLang(code) { current = code; save('lang', code); apply(); rerender(); }

export function t(key, value) {
  const text = STRINGS[current][key] ?? STRINGS.en[key] ?? key;
  return value === undefined ? text : text.replace('{}', value);
}
export const bookName = (book) => localName(book.names);
export const chapterLabel = (n) => (hebrewScript() ? gematria(n) : String(n));
export const formatDate = (date, short) => current === 'yi' ? yiddishDate(date, short, config.timeZone) :
  new Intl.DateTimeFormat(current, { timeZone: config.timeZone, weekday: 'long', day: 'numeric', month: short ? 'numeric' : 'long' }).format(date);

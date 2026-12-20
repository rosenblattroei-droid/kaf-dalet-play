// Turns stored text into phrases for a speech engine. Pure functions, no browser needed.
import { readingText, shape } from './text.js';

const ETNACHTA = '\u0591'; // the main pause inside a verse
const LIMIT = 200; // long phrases are cut off by some engines
const bare = (w) => w.replace(/[^א-ת]/g, '');

/** The Name is never read as written. style: 'hashem' | 'adonai'. */
export function speakName(word, style) {
  const short = bare(word).match(/^([ומשהכלב]*)יי$/);
  if (short) return short[1] + (style === 'adonai' ? 'אדוני' : 'השם');
  const m = bare(word).match(/^([ומשהכלב]*)יהוה$/);
  if (!m) return word;
  const asElohim = /ה[ֹ\u0591-\u05af]*ו[\u0591-\u05af]*ִ/.test(word); // pointed to be read Elohim
  const name = style === 'adonai' ? (asElohim ? 'אלוהים' : 'אדוני') : 'השם';
  return m[1] + name;
}

function cut(words) {
  const out = []; let line = '';
  for (const w of words) { if (line && line.length + w.length > LIMIT) { out.push(line); line = ''; } line += (line ? ' ' : '') + w; }
  if (line) out.push(line);
  return out;
}

/** A verse as spoken phrases, with a pause where the cantillation puts one. */
export function versePhrases(raw, style = 'hashem') {
  const phrases = [[]];
  for (const token of readingText(raw).replace(/[׀׆]/g, ' ').split(/\s+/).filter(Boolean)) {
    for (const w of token.split('־')) { const clean = shape(speakName(w, style), 'nikud').replace(/[:׃]/g, ''); if (clean) phrases.at(-1).push(clean); }
    if (token.includes(ETNACHTA)) phrases.push([]);
  }
  return phrases.filter((p) => p.length).flatMap(cut);
}

/** Ordinary prose (commentary, translation), split at sentence ends. */
export function prosePhrases(text, style = 'hashem') {
  return text.split(/(?<=[.:;?!])\s+/).flatMap((s) => cut(s.split(/\s+/).filter(Boolean).map((w) => speakName(w, style)))).filter((s) => /\p{L}/u.test(s));
}

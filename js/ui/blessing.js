// Pieces shared by the blessing pages: the words, the choice of tradition, and the review note.
import { h } from './dom.js';
import { hebrewVerse } from './verse.js';
import { compose, NUSACH } from '../blessings/index.js';
import { rangeVerses } from '../services/parasha.js';
import { settings } from '../services/store.js';
import { shape } from '../services/text.js';
import { prosePhrases, versePhrases } from '../services/spoken.js';
import { config } from '../config.js';
import { t } from '../i18n/index.js';

/** Until a tradition is chosen the common wording is shown. */
export const currentNusach = () => settings.get().nusach || 'a';
export function nusachPicker() {
  const now = settings.get().nusach;
  return h('fieldset.nusach', {}, h('legend', t('nusach')), h('div.segments', {}, NUSACH.map((n) => h('label', {},
    h('input', { type: 'radio', name: 'nusach', value: n, checked: now === n, onchange: () => settings.set({ nusach: n }) }), h('span', t(`nusach_${n}`))))));
}
const mode = () => (settings.get().text === 'plain' ? 'plain' : 'nikud');

/** The paragraphs on the page. Verses arrive a moment later from the bundled Tanakh. */
export function blessingText(blessing, on) {
  const s = settings.get();
  return h(`div.prayer.size-${s.size}`, { dir: 'rtl', lang: 'he' }, compose(blessing, currentNusach(), on).map((p, i) => {
    if (p.head) return h('h2', p.head);
    if (p.cue) return h('p.cue', p.cue);
    if (p.text) return h('p', { 'data-key': `p${i}` }, shape(p.text, mode()));
    const el = h('p.from-tanakh', { 'data-key': `p${i}` });
    rangeVerses(p.verses).then((vs) => el.append(...vs.flatMap((v) => [hebrewVerse(v.raw, mode()), ' ']))).catch(() => { el.textContent = t('loadError'); });
    return el;
  }));
}
export async function blessingSpeech(blessing, on) {
  const name = settings.get().holyName; const items = [];
  for (const [i, p] of compose(blessing, currentNusach(), on).entries()) {
    if (p.text) items.push({ key: `p${i}`, lang: 'he', phrases: prosePhrases(p.text, name) });
    if (p.verses) items.push({ key: `p${i}`, lang: 'he', phrases: (await rangeVerses(p.verses)).flatMap((v) => versePhrases(v.raw, name)) });
  }
  return items;
}
export const reviewNote = () => h('p.hint.review', [config.blessingsDraft ? `${t('blessDraft')} ` : '', t('blessAsk')].join(''));

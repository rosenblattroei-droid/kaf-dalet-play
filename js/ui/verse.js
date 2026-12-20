// Draws one Hebrew verse, honouring the text mode and qere/ketiv.
import { h } from './dom.js';
import { parseVerse, shape, readingText } from '../services/text.js';
import { t } from '../i18n/index.js';

export function hebrewVerse(raw, mode) {
  return parseVerse(raw).map((run) => {
    if (typeof run === 'string') return shape(run, mode);
    if (run.section) return h('span.section-mark', { title: t(run.section === 'P' ? 'openSection' : 'closedSection') }, run.section === 'P' ? 'פ' : 'ס');
    return [run.qere && shape(run.qere, mode), run.ketiv && h('span.ketiv', { title: t('ketiv') }, `${run.qere ? ' ' : ''}(${run.ketiv})`)];
  });
}
export const verseText = (raw, mode) => shape(readingText(raw), mode);

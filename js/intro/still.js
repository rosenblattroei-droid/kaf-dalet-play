// Helpers shared by the opening story and the moments inside chapters.
import { h } from '../ui/dom.js';
import { drawSheet, SHEET } from './papercut.js';
import { loadBook } from '../services/tanakh.js';
import { readingText, shape } from '../services/text.js';

/** A scene flattened into one picture. */
export function flatScene(scene, scale = 1) {
  const c = h('canvas', { width: SHEET.w * scale, height: SHEET.h * scale, 'aria-hidden': 'true' }); const x = c.getContext('2d');
  const sky = x.createLinearGradient(0, 0, 0, c.height); scene.sky.forEach((v, i) => sky.addColorStop(i, v)); x.fillStyle = sky; x.fillRect(0, 0, c.width, c.height);
  scene.sheets.forEach((s) => x.drawImage(drawSheet(s.draw, scale), 0, 0));
  return c;
}

/** [slug, chapter, verse, first word, number of words] -> text, taken from the bundled Tanakh. */
export async function quote([slug, chapter, verse, from, count]) {
  const raw = (await loadBook(slug))[chapter - 1][verse - 1];
  return shape(readingText(raw), 'nikud').split(/\s+/).slice(from, from + count).join(' ').replace(/[:׃]$/, '');
}

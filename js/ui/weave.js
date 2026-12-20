// The signature graphic: all 929 chapters as a woven cloth in the three biblical dyes.
import { allBooks, chapterAt } from '../services/tanakh.js';
import { readChapters } from '../services/store.js';
import { link } from '../router.js';
import { bookName, chapterLabel, t } from '../i18n/index.js';
import { h } from './dom.js';

export function weave(todayIndex) {
  const NS = 'http://www.w3.org/2000/svg';
  const box = h('div.weave');
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', t('mapLabel'));
  const label = h('p.weave-label', { 'aria-live': 'polite' }, t('mapHint'));
  const read = readChapters.all();
  let cols = 0;

  function draw() {
    const width = box.clientWidth;
    const next = width < 520 ? 31 : width < 900 ? 44 : 53;
    if (!width || next === cols) return;
    cols = next;
    const rows = Math.ceil(929 / cols);
    svg.setAttribute('viewBox', `0 0 ${cols * 10} ${rows * 10}`);
    svg.replaceChildren();
    let i = 0;
    for (const book of allBooks()) for (let c = 1; c <= book.verses.length; c++, i++) {
      const row = Math.floor(i / cols); const col = cols - 1 - (i % cols); // right to left
      const over = (row + col) % 2 === 0; // alternate warp and weft
      const r = document.createElementNS(NS, 'rect');
      const [w, hgt] = over ? [10, 6] : [6, 10];
      r.setAttribute('x', col * 10 + (10 - w) / 2); r.setAttribute('y', row * 10 + (10 - hgt) / 2);
      r.setAttribute('width', w); r.setAttribute('height', hgt); r.setAttribute('rx', 1.5);
      r.setAttribute('class', `${book.section}${read.has(i) ? ' read' : ''}${i === todayIndex ? ' now' : ''}`);
      r.dataset.i = i;
      svg.append(r);
    }
  }
  const describe = (i) => { const { book, chapter } = chapterAt(i); return `${bookName(book)} ${chapterLabel(chapter)}`; };
  // Works between the threads too, so a fingertip always lands on a chapter.
  const hit = (e) => {
    const b = svg.getBoundingClientRect();
    const col = cols - 1 - Math.floor((e.clientX - b.left) / b.width * cols);
    const i = Math.floor((e.clientY - b.top) / (b.width / cols)) * cols + col;
    return i >= 0 && i < 929 && col >= 0 && col < cols ? i : null;
  };
  svg.addEventListener('pointermove', (e) => { const i = hit(e); if (i !== null) label.textContent = describe(i); });
  svg.addEventListener('click', (e) => { const i = hit(e); if (i !== null) { const { book, chapter } = chapterAt(i); location.hash = link(book, chapter); } });

  const legend = h('ul.legend', {}, ['torah', 'neviim', 'ketuvim'].map((s) => h(`li.${s}`, t(s))));
  box.append(svg);
  new ResizeObserver(draw).observe(box);
  return h('div.weave-wrap', {}, box, h('div.weave-foot', {}, legend, label));
}

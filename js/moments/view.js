// A great moment inside a chapter: the 3D book opens on it as the reader scrolls by.
import { h } from '../ui/dom.js';
import { config } from '../config.js';
import { flatScene, quote } from '../intro/still.js';
import { MOMENT_SCENES } from './scenes.js';
import { MOMENTS } from './list.js';
import { bookName, chapterLabel, t, localName } from '../i18n/index.js';
import { getBook } from '../services/tanakh.js';
import { isCalm } from '../ui/prefs.js';
import { link } from '../router.js';

const START = 0.16; // how far the book is already open when the moment comes into view
const HOLD = 0.72; // share of the scroll after which the scene simply stands
const titleOf = (m) => localName(m.title);

let target = null;
/** Remember which moment a link was aimed at, so the chapter can open there. */
export const takeTarget = () => { const id = target; target = null; return id && document.getElementById(`moment-${id}`); };

function words(moment) {
  const q = h('p.story-quote', { dir: 'rtl', lang: 'he' });
  quote(moment.quote).then((s) => { q.textContent = s; }).catch(() => {});
  return h('div.moment-words', {}, h('h2', titleOf(moment)), q);
}

/** flat: a still picture, used while a verse is open beside the text. */
export function momentView(moment, { flat = false } = {}) {
  const scene = MOMENT_SCENES[moment.scene];
  const still = () => h('div.moment-still', {}, flatScene(scene), words(moment));
  if (flat || isCalm()) return h('li.moment.flat', { id: `moment-${moment.id}` }, still());

  const view = h('div.moment-view', { style: `--sky-a:${scene.sky[0]};--sky-b:${scene.sky[1]}` });
  const root = h('li.moment', { id: `moment-${moment.id}` }, view);
  view.append(words(moment));
  let stage = null; let wanted = false; let position = 0; let before = 0;

  const progress = () => {
    const r = root.getBoundingClientRect(); const v = view.getBoundingClientRect();
    const run = r.height - v.height; const lead = innerHeight * 0.35; // start while it is still sliding in
    return Math.min(1, Math.max(0, (v.top - r.top + Math.min(lead, Math.max(0, innerHeight - r.top - v.height * 0.6))) / (run + lead)));
  };
  function stop() { if (stage) { stage.canvas.remove(); stage.dispose(); stage = null; } }
  function frame(now) {
    if (!stage) return;
    if (!root.isConnected || !wanted) { stop(); return; }
    requestAnimationFrame(frame);
    const goal = START + (1 - START) * Math.min(1, progress() / HOLD);
    const dt = Math.min(0.1, Math.max(0, (now - before) / 1000)); before = now;
    position += (goal - position) * (1 - Math.exp(-dt * 8));
    if (Math.abs(goal - position) < 0.0005) position = goal;
    stage.render(position, now / 1000);
    view.classList.toggle('told', position > 0.9);
  }
  async function start() {
    if (stage) return;
    try {
      const { Stage } = await import('../intro/stage.js');
      if (!wanted || stage || !root.isConnected) return;
      const canvas = h('canvas.intro-canvas', { 'aria-hidden': 'true' }); view.prepend(canvas);
      stage = new Stage(canvas, { brand: config.brand.he, subtitle: 'תורה נביאים כתובים', rtl: true, centred: true, scenes: MOMENT_SCENES, events: [{ id: moment.scene, page: [moment.slug, moment.chapter] }] });
      position = START; before = performance.now(); root.stage = stage; requestAnimationFrame(frame);
    } catch (e) { console.warn('3D unavailable', e); root.classList.add('flat'); root.replaceChildren(still()); watch.disconnect(); }
  }
  const watch = new IntersectionObserver(([e]) => { wanted = e.isIntersecting; if (wanted) start(); }, { rootMargin: '50% 0px' });
  watch.observe(root);
  new ResizeObserver(() => stage?.resize()).observe(view);
  return root;
}

/** Sideways gallery of every moment; pictures are drawn only when they come near. */
export function momentGallery() {
  const draw = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    draw.unobserve(e.target); e.target.prepend(flatScene(MOMENT_SCENES[e.target.dataset.scene], 0.5));
  }), { rootMargin: '200px 300px' });
  return h('ul.gallery', { tabIndex: 0, 'aria-label': t('moments') }, MOMENTS.map((m) => {
    const book = getBook(m.slug); const picture = h('div.gallery-picture', { style: `background:${m.scene && MOMENT_SCENES[m.scene].sky[1]}` });
    picture.dataset.scene = m.scene; draw.observe(picture);
    return h('li', {}, h('a', { href: link(book, m.chapter), onclick: () => { target = m.id; } }, picture, h('strong', titleOf(m)), h('span', `${bookName(book)} ${chapterLabel(m.chapter)}`)));
  }));
}

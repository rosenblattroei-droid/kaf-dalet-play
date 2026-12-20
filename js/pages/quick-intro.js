// The short opening for returning readers: today's scene rises, then the site opens by itself.
import { h } from '../ui/dom.js';
import { config } from '../config.js';
import { MOMENTS } from '../moments/list.js';
import { MOMENT_SCENES } from '../moments/scenes.js';
import { isoToday } from '../services/schedule.js';
import { t, localName } from '../i18n/index.js';
import { leaveIntro } from './intro.js';

const RISE = 2000; const HOLD = 1100; const PATIENCE = 2500;
const GENTLE = MOMENTS.filter((m) => m.id !== 'destruction');

export function quickIntro() {
  const moment = GENTLE[Math.floor(Date.parse(isoToday()) / 86400000) % GENTLE.length]; const scene = MOMENT_SCENES[moment.scene];
  const canvas = h('canvas.intro-canvas', { 'aria-hidden': 'true' });
  const words = h('div.moment-words', {}, h('h1', localName(moment.title)));
  const root = h('section.quick', { style: `--sky-a:${scene.sky[0]};--sky-b:${scene.sky[1]}`, 'aria-label': config.brand.he, onclick: () => end() },
    h('button.skip', { type: 'button' }, t('skip')), canvas, words);
  let stage = null; let over = false;
  function end() { if (over) return; over = true; clearTimeout(guard); if (root.isConnected) leaveIntro(); stage?.dispose(); stage = null; }
  const guard = setTimeout(() => { if (!stage) end(); }, PATIENCE); // a slow connection never waits for the picture
  (async () => {
    try {
      const { Stage } = await import('../intro/stage.js');
      while (!root.isConnected && !over) await new Promise(requestAnimationFrame);
      if (over) return;
      stage = new Stage(canvas, { brand: config.brand.he, subtitle: 'תורה נביאים כתובים', rtl: true, centred: true, scenes: MOMENT_SCENES, events: [{ id: moment.scene, page: [moment.slug, moment.chapter] }] });
    } catch { end(); return; }
    let start = null;
    requestAnimationFrame(function frame(now) {
      if (over) return;
      if (!root.isConnected) { end(); return; }
      start ??= now; const p = Math.min(1, (now - start) / RISE);
      stage.render(0.3 + 0.7 * p, now / 1000); root.classList.toggle('told', p > 0.75);
      if (now - start > RISE + HOLD) end(); else requestAnimationFrame(frame);
    });
  })();
  return root;
}

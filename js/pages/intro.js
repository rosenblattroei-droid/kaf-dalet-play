// The opening: scroll drives the 3D book; the words are ordinary text beside it.
import { h, icon } from '../ui/dom.js';
import { EVENTS } from '../intro/events.js';
import { SCENES } from '../intro/scenes.js';
import { flatScene, quote } from '../intro/still.js';
import { isCalm, scrollStyle } from '../ui/prefs.js';
import { load, save } from '../services/store.js';
import { isoToday } from '../services/schedule.js';
import { config } from '../config.js';
import { t, localName } from '../i18n/index.js';

const SCREENS_PER_STOP = 0.8;
const REST = 260; // ms without scrolling before the book settles on a whole scene
const PEEK_AFTER = 2200; // ms before the closed cover hints that it opens
const words = (event) => localName(event.text);

function caption(event) {
  const [title, when, line] = words(event); const q = h('p.story-quote', { dir: 'rtl', lang: 'he' });
  quote(event.quote).then((s) => { q.textContent = s; }).catch(() => {});
  return h('article.story', {}, h('p.story-when', when), h('h2', title), q, h('p.story-line', line));
}
export const introSeen = () => load('introSeen', false);
/** The short opening plays on the first launch of a day only. */
export const openedToday = () => load('openedOn', '') === isoToday();
export function leaveIntro() { save('introSeen', true); save('openedOn', isoToday()); location.replace('#home'); }

/** Without WebGL, or when the viewer prefers less motion: the same story as a page of pictures. */
function stillStory() {
  return h('section.still', {}, h('div.still-head', {}, h('h1', config.brand.he), h('p', t('introLead')), h('button.button.light', { type: 'button', onclick: leaveIntro }, t('enter'))),
    EVENTS.map((e) => h('div.still-stop', {}, flatScene(SCENES[e.id]), caption(e))), h('button.button.light', { type: 'button', onclick: leaveIntro }, t('enter')));
}

export async function introPage() {
  if (isCalm()) return stillStory();
  let Stage; let LAST;
  const canvas = h('canvas.intro-canvas', { 'aria-hidden': 'true' });
  const start = h('div.story.story-start.on', {}, h('h1', t('introTitle')), h('p.story-line', t('introLead')), h('p.scroll-hint', {}, icon('down'), h('span', t('scrollHint'))));
  const end = h('article.story.story-end', {}, h('h2', t('introEnd')), h('p.story-line', t('introEndLine')),
    h('p.actions', {}, h('button.button.light', { type: 'button', onclick: leaveIntro }, t('enter')), h('button.quiet', { type: 'button', onclick: () => scrollTo({ top: 0, behavior: scrollStyle() }) }, t('again'))));
  const stories = [start, ...EVENTS.map(caption), end];
  const marks = h('ol.thread', {}, EVENTS.map((e, i) => h('li', {}, h('button', { type: 'button', 'aria-label': words(e)[0], onclick: () => goTo(i + 1) }))));
  const view = h('div.intro-view', {}, h('button.skip', { type: 'button', onclick: leaveIntro }, t('skip')), canvas, h('div.stories', {}, stories), marks);
  const root = h('section.intro', { 'aria-label': t('introTitle') }, view);
  const stops = EVENTS.length + 1;
  const step = () => view.clientHeight * SCREENS_PER_STOP;
  function goTo(n) { scrollTo({ top: root.offsetTop + n * step(), behavior: scrollStyle() }); }

  try {
    // Letters on the cover and tablets are painted once, so wait for their font.
    const [stage] = await Promise.all([import('../intro/stage.js'), Promise.race([document.fonts.load('900 40px "Frank Ruhl Libre"', 'כ״ד').catch(() => {}), new Promise((r) => { setTimeout(r, 2500); })])]);
    ({ Stage, LAST } = stage);
  } catch (e) { console.warn('3D unavailable', e); return stillStory(); }

  let stage; let position = 0; let shown = -1; let before = performance.now();
  let touching = false; let forward = true; let last = scrollY; let moved = performance.now(); const opened = moved;
  const down = () => { touching = true; }; const up = () => { touching = false; moved = performance.now(); };
  view.addEventListener('touchstart', down, { passive: true }); view.addEventListener('touchend', up); view.addEventListener('touchcancel', up);
  view.addEventListener('click', (e) => { if (!e.target.closest('button, a')) goTo(Math.min(LAST, Math.round(position) + 1)); });
  /** Never leaves the reader in front of an empty book between two scenes. */
  function settle(now, wanted) {
    if (scrollY !== last) { forward = scrollY > last; last = scrollY; moved = now; return; }
    const part = wanted - Math.floor(wanted);
    if (touching || now - moved < REST || part < 0.02 || part > 0.98) return;
    moved = now; goTo(forward ? (part > 0.15 ? Math.ceil(wanted) : Math.floor(wanted)) : (part < 0.85 ? Math.floor(wanted) : Math.ceil(wanted)));
  }
  /** Until the first scroll, the cover lifts a little now and then. */
  const peek = (now) => { const s = now - opened - PEEK_AFTER; return position > 0.001 || s < 0 ? 0 : 0.42 * Math.max(0, Math.sin(s / 700)) ** 2 * (s % 6600 < 2200 ? 1 : 0); };
  function frame(now) {
    if (!canvas.isConnected) { stage.dispose(); removeEventListener('resize', onResize); return; }
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const wanted = Math.min(LAST, Math.max(0, (scrollY - root.offsetTop) / step()));
    settle(now, wanted);
    const dt = Math.min(0.1, (now - before) / 1000); before = now;
    position += (wanted - position) * (1 - Math.exp(-dt * 9)); if (Math.abs(wanted - position) < 0.0004) position = wanted;
    stage.render(position + peek(now), now / 1000);
    view.style.setProperty('--sky-a', stage.sky[0]); view.style.setProperty('--sky-b', stage.sky[1]);
    const near = Math.round(position); const off = Math.abs(position - near); const active = near === 0 ? (position < 0.22 ? 0 : -1) : off < 0.3 ? near : -1;
    if (active !== shown) {
      shown = active; stories.forEach((s, i) => { s.classList.toggle('on', i === active); s.inert = i !== active; });
      [...marks.children].forEach((m, i) => { m.classList.toggle('on', i + 1 === near); m.classList.toggle('past', i + 1 < near); });
      view.classList.toggle('reading', near > 0 && near <= EVENTS.length);
    }
  }
  function onResize() { root.style.height = `${view.clientHeight * (1 + stops * SCREENS_PER_STOP)}px`; stage.resize(); }
  function begin() {
    if (!canvas.isConnected) return requestAnimationFrame(begin);
    try { stage = new Stage(canvas, { brand: config.brand.he, subtitle: 'תורה נביאים כתובים', rtl: document.documentElement.dir === 'rtl' }); } catch (e) { console.warn('3D unavailable', e); root.replaceWith(stillStory()); return undefined; }
    onResize(); addEventListener('resize', onResize); root.stage = stage;
    return requestAnimationFrame(frame);
  }
  requestAnimationFrame(begin);
  return root;
}

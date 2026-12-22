// The opening: the reader turns the 3D book stop by stop; the words are ordinary text beside it.
import { h } from '../ui/dom.js';
import { EVENTS } from '../intro/events.js';
import { SCENES } from '../intro/scenes.js';
import { Journey } from '../intro/journey.js';
import { flatScene, quote } from '../intro/still.js';
import { isCalm } from '../ui/prefs.js';
import { load, save } from '../services/store.js';
import { config } from '../config.js';
import { t, localName } from '../i18n/index.js';

const PEEK_AFTER = 1800; // ms before the closed cover hints that it opens
const words = (event) => localName(event.text);
let place = 0; // the stop to return to when the page is redrawn, for example after a change of language

function caption(event) {
  const [title, when, line] = words(event); const q = h('p.story-quote', { dir: 'rtl', lang: 'he' });
  quote(event.quote).then((s) => { q.textContent = s; }).catch(() => {});
  return h('article.story', {}, h('p.story-when', when), h('h2', title), q, h('p.story-line', line));
}
/** Seen once, the app opens on today's page; the story stays available from there. */
export const storySeen = () => load('storySeen', false);
export function leaveIntro() { place = 0; save('storySeen', true); location.replace('#home'); }

/** Without WebGL, or when the viewer prefers less motion: the same story as a page of pictures. */
function stillStory() {
  return h('section.still', {}, h('div.still-head', {}, h('h1', config.brand.he), h('p', t('introLead')), h('button.button.light', { type: 'button', onclick: leaveIntro }, t('enter'))),
    EVENTS.map((e) => h('div.still-stop', {}, flatScene(SCENES[e.id]), caption(e))), h('button.button.light', { type: 'button', onclick: leaveIntro }, t('enter')));
}

export async function introPage() {
  if (isCalm()) return stillStory();
  let Stage; let LAST;
  try {
    // Letters on the cover and tablets are painted once, so wait for their font.
    const [stage] = await Promise.all([import('../intro/stage.js'), Promise.race([document.fonts.load('900 40px "Frank Ruhl Libre"', 'כ״ד').catch(() => {}), new Promise((r) => { setTimeout(r, 2500); })])]);
    ({ Stage, LAST } = stage);
  } catch (e) { console.warn('3D unavailable', e); return stillStory(); }

  let journey; const go = (n) => journey?.goTo(n);
  const canvas = h('canvas.intro-canvas', { 'aria-hidden': 'true' });
  const cover = h('div.story.story-start', {}, h('h1', t('introTitle')), h('p.story-line', t('introLead')), h('p.actions', {}, h('button.button.light', { type: 'button', onclick: () => go(1) }, t('startStory'))));
  const end = h('article.story.story-end', {}, h('h2', t('introEnd')), h('p.story-line', t('introEndLine')),
    h('p.actions', {}, h('button.button.light', { type: 'button', onclick: leaveIntro }, t('enter')), h('button.quiet', { type: 'button', onclick: () => go(0) }, t('again'))));
  const stories = [cover, ...EVENTS.map(caption), end];
  const marks = h('ol.thread', {}, EVENTS.map((e, i) => h('li', {}, h('button', { type: 'button', 'aria-label': words(e)[0], onclick: () => go(i + 1) }))));
  const next = h('button.next', { type: 'button', onclick: () => journey?.step(1) }, t('nextStop'));
  const view = h('div.intro-view', {}, h('button.skip', { type: 'button', onclick: leaveIntro }, t('skip')), canvas, h('div.stories', { 'aria-live': 'polite' }, stories), marks, next);
  const root = h('section.intro', { 'aria-label': t('introTitle') }, view);

  let stage; let shown = null; let before = performance.now(); const opened = before;
  /** Until the story starts, the cover lifts a little now and then. */
  const peek = (now, position) => { const s = now - opened - PEEK_AFTER; return position > 0.001 || s < 0 ? 0 : 0.42 * Math.max(0, Math.sin(s / 700)) ** 2 * (s % 6600 < 2200 ? 1 : 0); };
  /** Shows the words of the stop the book is resting at, and only those. */
  function tell(position) {
    const near = Math.round(position); const active = near === 0 ? (position < 0.22 ? 0 : -1) : Math.abs(position - near) < 0.32 ? near : -1;
    if (active === shown) return;
    shown = active; stories.forEach((s, i) => { s.classList.toggle('on', i === active); s.inert = i !== active; });
    [...marks.children].forEach((m, i) => { m.classList.toggle('on', i + 1 === near); m.classList.toggle('past', i + 1 < near); });
    view.classList.toggle('reading', near > 0 && near <= EVENTS.length); view.classList.toggle('ended', near === LAST);
  }
  function frame(now) {
    if (!canvas.isConnected) { stage.dispose(); journey.dispose(); removeEventListener('resize', onResize); if (!document.body.classList.contains('story-mode')) place = 0; return; }
    requestAnimationFrame(frame);
    if (document.hidden) { before = now; return; }
    const position = journey.tick(Math.min(0.1, Math.max(0, now - before) / 1000)); before = now;
    stage.render(position + peek(now, position), now / 1000);
    view.style.setProperty('--sky-a', stage.sky[0]); view.style.setProperty('--sky-b', stage.sky[1]);
    tell(position);
  }
  const onResize = () => stage.resize();
  function begin() {
    if (!canvas.isConnected) return requestAnimationFrame(begin);
    try { stage = new Stage(canvas, { brand: config.brand.he, subtitle: 'תורה נביאים כתובים', rtl: document.documentElement.dir === 'rtl' }); } catch (e) { console.warn('3D unavailable', e); root.replaceWith(stillStory()); return undefined; }
    journey = new Journey(view, { last: LAST, start: place, onMove: (n) => { place = n; } });
    addEventListener('resize', onResize); root.stage = stage; root.journey = journey;
    return requestAnimationFrame(frame);
  }
  requestAnimationFrame(begin);
  return root;
}

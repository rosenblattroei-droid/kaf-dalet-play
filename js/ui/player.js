// The listening bar, and the "listen" buttons that feed it.
import { h, icon, toast } from './dom.js';
import { play, pause, resume, stop, skip, refresh, onSpeech, speechState, supported } from '../services/speech.js';
import { settings } from '../services/store.js';
import { isCalm } from './prefs.js';
import { t } from '../i18n/index.js';

const RATES = [0.6, 0.8, 1, 1.25];
const bar = h('section.player', { hidden: true });
document.body.append(bar);

function button(name, label, onclick, cls = '') { return h(`button.tool${cls}`, { type: 'button', 'aria-label': label, onclick }, icon(name)); }
function draw() {
  const s = speechState(); const on = s.status !== 'idle';
  if (bar.hidden !== !on) { bar.hidden = !on; document.body.classList.toggle('listening', on); }
  if (!on) { bar.replaceChildren(); return; }
  const focused = [...bar.querySelectorAll('button')].indexOf(document.activeElement);
  const playing = s.status === 'playing'; const rate = settings.get().rate;
  bar.setAttribute('aria-label', t('player'));
  bar.replaceChildren(
    button(playing ? 'pause' : 'play', t(playing ? 'pause' : 'play'), playing ? pause : resume, '.main'),
    button('prev', t('prevVerse'), () => skip(-1)), button('next', t('nextVerse'), () => skip(1)),
    h('a.player-title', { href: s.href }, s.title),
    h('button.rate', { type: 'button', 'aria-label': `${t('speed')} ${rate}`, onclick: () => { settings.quiet({ rate: RATES[(RATES.indexOf(rate) + 1) % RATES.length] }); refresh(); draw(); } }, `×${rate}`),
    button('close', t('stopListening'), stop));
  bar.querySelectorAll('button')[focused]?.focus();
}

/** Mark the passage being read; called on every step and after each redraw of the page. */
export function showSpoken(follow = false) {
  document.querySelectorAll('.speaking').forEach((e) => e.classList.remove('speaking'));
  const s = speechState(); if (s.status === 'idle') return;
  const el = document.querySelector(`[data-key="${s.items[s.index]?.key}"]`); if (!el) return;
  el.classList.add('speaking');
  const r = el.getBoundingClientRect();
  if (follow && (r.top < 90 || r.bottom > innerHeight - 170)) el.scrollIntoView({ block: 'center', behavior: isCalm() ? 'auto' : 'smooth' });
}
onSpeech((s) => {
  if (s.error) toast(t(`speech_${s.error}`), 6000);
  draw(); showSpoken(s.status === 'playing');
});
export const redrawPlayer = () => { draw(); showSpoken(); };

/** getItems runs on click, so it can use text that arrived after the page was drawn. */
export function listenButton(getItems, options, label = t('listen'), cls = 'button.button.listen') {
  return h(cls, { type: 'button', onclick: () => {
    if (!supported()) { toast(t('speech_unsupported'), 6000); return; }
    const items = getItems(); if (items.length) play(items, options());
  } }, icon('sound'), h('span', label));
}

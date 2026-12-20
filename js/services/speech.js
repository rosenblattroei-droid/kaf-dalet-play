// Reads a queue of passages aloud with the device's own voices.
import { settings } from './store.js';

const engine = globalThis.speechSynthesis;
const CODES = { he: ['he', 'iw'], en: ['en'], fr: ['fr'], es: ['es'], ru: ['ru'], de: ['de'], yi: ['yi', 'ji'] };
const TAGS = { he: 'he-IL', en: 'en-US', fr: 'fr-FR', es: 'es-ES', ru: 'ru-RU', de: 'de-DE', yi: 'yi' };
const START_WAIT = 6000;
const listeners = new Set();

const state = { status: 'idle', items: [], index: 0, title: '', href: '', error: null };
let part = 0; let token = 0; let current = null; let timer; let finished = null;

export const supported = () => !!engine && typeof SpeechSynthesisUtterance !== 'undefined';
export const voicesFor = (lang) => (supported() ? engine.getVoices().filter((v) => CODES[lang].some((c) => v.lang.toLowerCase().startsWith(c))) : []);
engine?.getVoices(); // wakes the list up on browsers that load it late
export const speechState = () => state;
export const onSpeech = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
const tell = () => listeners.forEach((fn) => fn(state));

function silence() { token++; clearTimeout(timer); engine?.cancel(); current = null; }
function fail(error) { silence(); Object.assign(state, { status: 'idle', error }); tell(); state.error = null; }

function speak() {
  const item = state.items[state.index];
  if (!item) { const done = finished; silence(); state.status = 'idle'; tell(); done?.(); return; }
  const text = item.phrases[part];
  if (!text) { state.index++; part = 0; if (state.items[state.index]) tell(); speak(); return; }
  const mine = ++token; const s = settings.get();
  const u = new SpeechSynthesisUtterance(text); const voices = voicesFor(item.lang);
  u.lang = TAGS[item.lang]; u.rate = s.rate; u.voice = voices.find((v) => v.voiceURI === s.voice) ?? voices.find((v) => v.localService) ?? voices[0] ?? null;
  u.onstart = () => clearTimeout(timer);
  u.onend = () => { if (mine !== token) return; part++; speak(); };
  u.onerror = (e) => { if (mine === token && !['interrupted', 'canceled'].includes(e.error)) fail('failed'); };
  current = u; // keeps the utterance alive until it ends
  clearTimeout(timer); timer = setTimeout(() => { if (mine === token) fail('failed'); }, START_WAIT);
  engine.speak(u);
}

/** items: [{ key, phrases, lang }]. done runs only when everything was read to the end. */
export function play(items, { title, href, from = 0, done = null }) {
  if (!supported()) return fail('unsupported');
  const lang = items[0]?.lang;
  if (!lang) return undefined;
  if (engine.getVoices().length && !voicesFor(lang).length) return fail('voice');
  silence(); finished = done; part = 0;
  Object.assign(state, { status: 'playing', items, index: from, title, href, error: null });
  tell(); speak();
  return undefined;
}
export function pause() { if (state.status !== 'playing') return; silence(); state.status = 'paused'; tell(); }
export function resume() { if (state.status !== 'paused') return; state.status = 'playing'; tell(); speak(); }
export function stop() { silence(); finished = null; Object.assign(state, { status: 'idle', items: [], index: 0 }); tell(); }
export function skip(by) {
  if (!state.items.length) return;
  state.index = Math.min(state.items.length - 1, Math.max(0, state.index + by)); part = 0;
  const playing = state.status === 'playing'; silence(); tell(); if (playing) speak();
}
/** Apply a new speed or voice at once, from the start of the current phrase. */
export function refresh() { if (state.status === 'playing') { silence(); speak(); } }
globalThis.addEventListener?.('pagehide', () => engine?.cancel());

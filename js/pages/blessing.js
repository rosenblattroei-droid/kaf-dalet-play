// One blessing: when it is said, the words in the chosen tradition, and what changes today.
import { h, icon, copy } from '../ui/dom.js';
import { getBlessing, varies } from '../blessings/index.js';
import { nusachPicker, blessingText, blessingSpeech, reviewNote } from '../ui/blessing.js';
import { listenButton } from '../ui/player.js';
import { FESTIVALS } from '../blessings/long.js';
import { FOODS, AFTER } from '../blessings/foods.js';
import { specialDays } from '../services/hebrew-day.js';
import { settings } from '../services/store.js';
import { config } from '../config.js';
import { t, localName, hebrewScript } from '../i18n/index.js';

const START = 14; // how many foods to list
/** Switches survive a redraw (changing the text size, say) but not leaving the page. */
let kept = { id: null, on: null };

function foodsFor(id) {
  const list = FOODS.filter((f) => f.before === id || (id === 'nefashot' ? f.after === 'nefashot' : false));
  if (!list.length) return null;
  return h('section.bless-foods', {}, h('h2', t('whatOn')), h('p', list.slice(0, id === 'nefashot' ? START : list.length).map((f) => (hebrewScript() ? f.he : f.en)).join(', ')));
}

export function blessingPage({ id: raw }) {
  const [id, tick] = raw.split('.'); const b = getBlessing(id);
  if (!b) { location.replace('#blessings'); return h('section.band.page'); }
  if (kept.id !== raw) {
    const today = b.days ? specialDays(new Date(), config.timeZone).filter((d) => b.days.includes(d)) : [];
    kept = { id: raw, on: new Set([...(tick ? [tick] : b.start ?? []), ...today]) };
  }
  const on = kept.on; const holder = h('div'); let speech = [];
  function draw() {
    if (b.days) dayNames.textContent = b.days.filter((d) => on.has(d)).map((d) => t(`d_${d}`)).join(', ') || t('d_none');
    holder.replaceChildren(blessingText(b, on)); blessingSpeech(b, on).then((items) => { speech = items; }).catch(() => {}); }
  function flip(key, pressed) {
    if (pressed && FESTIVALS.includes(key)) FESTIVALS.forEach((f) => on.delete(f)); // one festival at a time
    if (pressed) on.add(key); else on.delete(key);
    if (b.start && !b.start.concat('wine', 'fruit').some((k) => on.has(k))) on.add(key); // something must have been eaten
    boxes.forEach((x) => { x.checked = on.has(x.value); }); draw();
  }
  const boxes = [];
  const chip = (key, label) => { const box = h('input', { type: 'checkbox', value: key, checked: on.has(key), onchange: (e) => flip(key, e.target.checked) }); boxes.push(box); return h('label', {}, box, h('span', label)); };
  const extras = b.toggles ? h('fieldset.toggles', {}, h('legend', t(b.start ? 'ate' : 'extras')), h('div.toggle-row', {}, b.toggles.map((k) => chip(k, t(`o_${k}`))))) : null;
  const dayNames = h('span');
  const days = b.days ? h('details.toggles.days', { open: !!b.pickDay }, h('summary', {}, h('strong', t('today_bless')), dayNames), h('div.toggle-row', { role: 'group', 'aria-label': t('today_bless') }, b.days.map((d) => chip(d, t(`d_${d}`)))), h('p.hint', t('dayHint'))) : null;
  draw();
  const choose = varies(b) && !settings.get().nusach;
  return h('section.band.page.blessing', {},
    h('a.back', { href: '#blessings' }, icon('prev'), t('blessings')),
    h('h1', localName(b.title)), h('p.lead', localName(b.when)),
    choose ? h('p.choose', t('chooseNusach')) : null, varies(b) ? nusachPicker() : null, extras, days,
    h('div.actions', {}, listenButton(() => speech, () => ({ title: localName(b.title), href: `#bless-${raw}` })),
      h('button.quiet', { type: 'button', onclick: () => copy(holder.innerText, t('copied')) }, icon('copy'), t('copyBless'))),
    holder, b.note ? h('p.answer-note', localName(b.note)) : null, foodsFor(id), reviewNote());
}

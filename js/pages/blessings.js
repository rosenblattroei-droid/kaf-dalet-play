// "Which blessing?": look up a food or a moment, or browse every blessing by group.
import { h, icon } from '../ui/dom.js';
import { GROUPS, inGroup, getBlessing, find } from '../blessings/index.js';
import { NOTES, AFTER, blessingsFor } from '../blessings/foods.js';
import { NOT_KOSHER_NOTE } from '../blessings/not-kosher.js';
import { nusachPicker, blessingText, currentNusach, reviewNote } from '../ui/blessing.js';
import { load, save } from '../services/store.js';
import { t, localName, hebrewScript } from '../i18n/index.js';

const SHOWN = 6;
const to = (id, tick) => `#bless-${id}${tick ? `.${tick}` : ''}`;
const FIRST = ['hamotzi', 'mezonot', 'gefen', 'etz', 'adama', 'shehakol'];

/** The full answer for one food: what to say before, the words themselves, and what to say after. */
function answer(food) {
  if (food.forbidden) return h('article.answer', {}, h('h2', hebrewScript() ? food.alias ?? food.he : food.en), h('p.answer-note', localName(NOT_KOSHER_NOTE)));
  const { before, after } = blessingsFor(food, currentNusach()); const b = getBlessing(before); const [id, tick] = AFTER[after];
  return h('article.answer', {},
    h('h2', hebrewScript() ? food.alias ?? food.he : food.en),
    h('p.answer-line', {}, h('span.hint', t('before')), h('a', { href: to(before) }, localName(b.title))),
    h('div.answer-text', {}, blessingText(b)),
    h('p.answer-line', {}, h('span.hint', t('afterIf')), h('a', { href: to(id, tick) }, localName(getBlessing(id).title))),
    food.note ? h('p.answer-note', localName(NOTES[food.note])) : null);
}
const row = (b) => h('li', {}, h('a.bless-row', { href: to(b.id) }, h('span', {}, h('strong', localName(b.title)), h('span.hint', localName(b.when))), icon('next')));
const list = (items) => h('ul.bless-list', {}, items.map(row));

export function blessingsPage() {
  const out = h('div.answers', { 'aria-live': 'polite' });
  const browse = h('div', {},
    h('nav.chips.bless-jump', { 'aria-label': t('blessings') }, GROUPS.map((g) => h('button', { type: 'button', onclick: () => document.getElementById(`g-${g}`).scrollIntoView() }, t(`bg_${g}`)))),
    GROUPS.map((g) => h('section.bless-group', { id: `g-${g}` }, h('h2', t(`bg_${g}`)), list(inGroup(g)))));
  function go() {
    const q = input.value.trim(); save('blessQ', q, true); input.dir = q ? 'auto' : ''; browse.hidden = !!q;
    if (!q) { out.replaceChildren(); return; }
    const { foods, blessings } = find(q); const [top, ...others] = foods;
    if (!top && !blessings.length) { out.replaceChildren(h('p.status', t('blessNone'))); return; }
    const pick = (f) => h('button', { type: 'button', onclick: () => { input.value = hebrewScript() ? f.alias ?? f.he : f.en; go(); } }, hebrewScript() ? f.alias ?? f.he : f.en);
    out.replaceChildren(...[top ? answer(top) : null, others.length ? h('div.chips.bless-more', {}, others.slice(0, SHOWN).map(pick)) : null, blessings.length ? list(blessings) : null].filter(Boolean));
  }
  const input = h('input', { id: 'bless-q', type: 'search', value: load('blessQ', ''), placeholder: t('foodSearch'), 'aria-label': t('foodLabel'), oninput: go });
  const quick = h('div.bless-quick', {}, FIRST.map((id) => { const b = getBlessing(id); return h('a', { href: to(id) }, localName(b.title)); }));
  go();
  return [h('section.bless-hero', {}, h('h1', t('blessings')), h('p', t('blessLead')),
    h('form', { role: 'search', onsubmit: (e) => { e.preventDefault(); input.blur(); } }, input), quick),
  h('section.band.bless', {}, nusachPicker(), out, browse, reviewNote())];
}

import { h, icon } from '../ui/dom.js';
import { clock, placeName } from '../ui/shabbat.js';
import { countdown, dayName, eventDate, eventHebrewDate, eventName, mainEvent, monthTitle } from '../ui/calendar.js';
import { coming } from '../calendar/list.js';
import { festivalTimes } from '../calendar/times.js';
import { t } from '../i18n/index.js';

const FILTERS = [['calAll', null], ['calFeasts', ['feast', 'mid', 'day']], ['calFasts', ['fast']], ['calIsrael', ['israel']], ['calSchool', ['school']], ['calRosh', ['rosh']]];
const isFast = (e) => e.kind === 'fast' || e.id === 'kippur';

export function calendarPage() {
  const { place, today, inIsrael, school, list } = coming(); const next = mainEvent(list);
  const times = (e) => {
    if (e.kind !== 'feast') return null;
    const x = festivalTimes(e, place, place.candle); const at = (label, day, time) => h('span', `${t(label)}: ${dayName(day)} ${clock(time, place.tz)}`);
    return h('p.cal-times', {}, at('candles', x.startDay, x.start), at('calEnds', x.endDay, x.end));
  };
  const badge = (e) => (e.off ? t(inIsrael ? 'calOff' : 'calFeast') : isFast(e) ? t('calFast') : null);
  const item = (e) => h('li', { className: `cal-item cal-${e.kind}` }, h('div', {}, h('h3', eventName(e)), h('p', eventDate(e)), h('p.hint', eventHebrewDate(e)), times(e)), badge(e) ? h('span.cal-badge', badge(e)) : null);
  const box = h('div.cal-months', { 'aria-live': 'polite' });
  const show = (kinds) => {
    const months = new Map(); // by the month an event starts in, or the present month if it is already under way
    for (const e of list) if (!kinds || kinds.includes(e.kind) || (kinds.includes('fast') && isFast(e))) { const at = (e.from < today ? today : e.from).slice(0, 7); months.set(at, [...(months.get(at) ?? []), e]); }
    box.replaceChildren(...[...months].map(([m, items]) => h('section', {}, h('h2', monthTitle(`${m}-15`)), h('ul', {}, items.map(item)))));
  };
  const chips = h('div.chips.cal-filters', { role: 'group', 'aria-label': t('calTitle') }, FILTERS.filter(([key]) => key !== 'calSchool' || school).map(([key, kinds], i) =>
    h('button', { type: 'button', 'aria-pressed': String(i === 0), onclick: (e) => { chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); show(kinds); } }, t(key))));
  show(null);
  return [
    h('section.shabbat-hero', {}, h('p', `${t('calNext')} · ${countdown(next, today)}`), h('h1', {}, icon('calendar'), h('span', eventName(next))), h('p', eventDate(next)), h('p', eventHebrewDate(next))),
    h('div.band.bless.calendar', {}, h('h2.cal-title', t('calTitle')), h('p.hint', t('calLead', placeName(place)), ' ', h('a', { href: '#shabbat' }, t('choosePlace'))), chips, box,
      h('p.hint', t('calMethod')), school ? h('p.hint', t('calSchoolNote')) : null)];
}

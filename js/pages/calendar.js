import { h, icon, toast } from '../ui/dom.js';
import { clock, placeName } from '../ui/shabbat.js';
import { countdown, dayName, eventDate, eventHebrewDate, eventName, hebrewDate, mainEvent, monthTitle } from '../ui/calendar.js';
import { monthGrid, monthStart, nextMonth, on } from '../ui/month-grid.js';
import { between, coming } from '../calendar/list.js';
import { festivalTimes } from '../calendar/times.js';
import { addMany, addOne, canAdd } from '../services/device-calendar.js';
import { t, formatDate } from '../i18n/index.js';

const FILTERS = [['calAll', null], ['calFeasts', ['feast', 'mid', 'day']], ['calFasts', ['fast']], ['calIsrael', ['israel']], ['calSchool', ['school']], ['calRosh', ['rosh']]];
const isFast = (e) => e.kind === 'fast' || e.id === 'kippur';
const view = { mode: 'month', filter: 0 }; // kept while the app is open

export function calendarPage() {
  const { place, today, inIsrael, school, list, lastDay } = coming(); const next = mainEvent(list);
  const passes = (e) => { const kinds = FILTERS[view.filter][1]; return !kinds || kinds.includes(e.kind) || (kinds.includes('fast') && isFast(e)); };
  let month = monthStart(today); let picked = today;

  const times = (e) => {
    const x = festivalTimes(e, place, place.candle); const at = (label, day, time) => `${t(label)}: ${dayName(day)} ${clock(time, place.tz)}`;
    return [at('candles', x.startDay, x.start), at('calEnds', x.endDay, x.end)];
  };
  /** The event as it is written into the reader's own calendar. */
  const entry = (e) => ({ id: e.id, from: e.from, to: e.to, title: eventName(e), notes: [eventHebrewDate(e), ...(e.kind === 'feast' ? [...times(e), placeName(place)] : [])].join('\n') });
  const attempt = (action) => async (click) => {
    if (!canAdd()) { toast(t('calNoFrame'), 6000); return; }
    const button = click.currentTarget; button.disabled = true;
    try { await action(); } catch (e) { console.warn('Calendar', e); toast(t('calFailed'), 6000); } finally { button.disabled = false; }
  };
  const addButton = (e) => h('button.quiet.cal-add', { type: 'button', 'aria-label': `${t('calAdd')}: ${eventName(e)}`, onclick: attempt(async () => { if (await addOne(entry(e), t('calTitle')) === 'file') toast(t('calFile'), 5000); }) }, icon('calendar'), h('span', t('calAdd')));
  const badge = (e) => (e.off ? t(inIsrael ? 'calOff' : 'calFeast') : isFast(e) ? t('calFast') : null);
  const item = (e) => h('li', { className: `cal-item cal-${e.kind}` }, h('div', {}, h('h3', eventName(e)), h('p', eventDate(e)), h('p.hint', eventHebrewDate(e)), e.kind === 'feast' ? h('p.cal-times', {}, times(e).map((x) => h('span', x))) : null, addButton(e)), badge(e) ? h('span.cal-badge', badge(e)) : null);

  function monthView() {
    const events = between(month, 31, inIsrael).filter((e) => passes(e) && e.from < nextMonth(month)); const here = on(events, picked);
    const move = (by) => { month = nextMonth(month, by); picked = month === monthStart(today) ? today : firstWithEvent(); show(); };
    const firstWithEvent = () => { const e = between(month, 31, inIsrael).find((x) => passes(x) && x.from >= month && x.from < nextMonth(month)); return e ? e.from : month; };
    return [monthGrid({ first: month, events, today, picked, canGoBack: month > monthStart(today), canGoOn: nextMonth(month) <= lastDay, onMove: move, onPick: (iso) => { picked = iso; show(); box.querySelector('.wall-day[aria-pressed="true"]')?.focus({ preventScroll: true }); } }),
      h('section.picked', { 'aria-live': 'polite' }, h('h2', formatDate(new Date(`${picked}T12:00:00Z`))), h('p.hint', hebrewDate(picked)), here.length ? h('ul', {}, here.map(item)) : h('p', t('calNothing')))];
  }
  function listView() {
    const months = new Map(); // by the month an event starts in, or the present month if it is already under way
    for (const e of list.filter(passes)) { const at = (e.from < today ? today : e.from).slice(0, 7); months.set(at, [...(months.get(at) ?? []), e]); }
    return [...months].map(([m, items]) => h('section', {}, h('h2', monthTitle(`${m}-15`)), h('ul', {}, items.map(item))));
  }
  const box = h('div.cal-months');
  const all = h('button.button', { type: 'button', onclick: attempt(async () => {
    const { how, count } = await addMany(list.filter(passes).map(entry), t('calTitle'));
    toast(how === 'file' ? t('calFile') : how === 'denied' ? t('calDenied') : count ? t('calSaved', count) : t('calAlready'), 6000);
  }) }, icon('calendar'), h('span'));
  function show() {
    box.replaceChildren(...(view.mode === 'month' ? monthView() : listView())); all.lastChild.textContent = t('calAddAll', list.filter(passes).length);
  }
  const press = (group, button) => group.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  const switcher = h('div.cal-switch', { role: 'group', 'aria-label': t('calView') }, [['month', 'calMonth'], ['list', 'calList']].map(([mode, key]) =>
    h('button', { type: 'button', 'aria-pressed': String(view.mode === mode), onclick: (e) => { view.mode = mode; press(switcher, e.currentTarget); show(); } }, t(key))));
  if (FILTERS[view.filter][0] === 'calSchool' && !school) view.filter = 0;
  const chips = h('div.chips.cal-filters', { role: 'group', 'aria-label': t('calTitle') }, FILTERS.map(([key], i) => (key === 'calSchool' && !school ? null :
    h('button', { type: 'button', 'aria-pressed': String(i === view.filter), onclick: (e) => { view.filter = i; press(chips, e.currentTarget); show(); } }, t(key)))));
  show();
  return [
    h('section.shabbat-hero', {}, h('p', `${t('calNext')} · ${countdown(next, today)}`), h('h1', {}, icon('calendar'), h('span', eventName(next))), h('p', eventDate(next)), h('p', eventHebrewDate(next))),
    h('div.band.bless.calendar', {}, h('h2.cal-title', t('calTitle')), h('p.hint', t('calLead', placeName(place)), ' ', h('a', { href: '#shabbat' }, t('choosePlace'))), h('p.actions', {}, h('a.quiet', { href: '#birthday' }, t('bdCard'))), switcher, chips, box,
      h('div.cal-all', {}, all, h('p.hint', t('calAddNote'))), h('p.hint', t('calMethod')), school ? h('p.hint', t('calSchoolNote')) : null)];
}

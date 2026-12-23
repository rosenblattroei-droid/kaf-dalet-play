// Puts events into the reader's own calendar: directly on a phone, or as a calendar file on the web. Nothing is read from it.
import { plugins, platform } from './native.js';
import { load, save } from './store.js';
import { toIcs } from '../calendar/ics.js';

const key = (e) => `${e.id}-${e.from}`;
const added = () => new Set(load('calendarAdded', []));
const remember = (items) => save('calendarAdded', [...new Set([...added(), ...items.map(key)])]);
const localNoon = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d, 12).getTime(); };
const DAY = 86400000;
export const isAdded = (e) => added().has(key(e));
/** A page shown inside another page may not download files. */
export const canAdd = () => platform() !== 'web' || window.top === window;

function download(items, name) {
  const url = URL.createObjectURL(new Blob([toIcs(items, name)], { type: 'text/calendar;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = 'kaf-dalet.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/** One event: the phone shows its own "new event" form, and the reader decides there. Returns 'file' or 'form'. */
export async function addOne(item, name) {
  const p = await plugins(); if (!p) { download([item], name); return 'file'; }
  const span = platform() === 'android' ? { startDate: Date.parse(item.from), endDate: Date.parse(item.to) + DAY } : { startDate: localNoon(item.from), endDate: localNoon(item.to) };
  await p.CapacitorCalendar.createEventWithPrompt({ title: item.title, description: item.notes, isAllDay: true, ...span });
  return 'form';
}

/** Many at once. Asks for permission, skips what was added before. Returns { how: 'file' | 'saved' | 'denied', count }. */
export async function addMany(items, name) {
  const p = await plugins(); if (!p) { download(items, name); return { how: 'file', count: items.length }; }
  const cal = p.CapacitorCalendar; // Android must read the list of calendars to find the main one; on iPhone permission to add is enough
  const { result } = await (platform() === 'android' ? cal.requestFullCalendarAccess() : cal.requestWriteOnlyCalendarAccess());
  if (result !== 'granted') return { how: 'denied', count: 0 };
  const done = [];
  for (const e of items.filter((x) => !isAdded(x))) {
    try { await cal.createEvent({ title: e.title, description: e.notes, isAllDay: true, startDate: localNoon(e.from), endDate: localNoon(e.to) }); done.push(e); } catch (error) {
      if (/event ?id|retrieve/i.test(`${error.code} ${error.message}`)) done.push(e); else console.warn('Not added', e.id, error); // saved, but iPhone does not tell its id without permission to read
    }
  }
  remember(done);
  if (!done.length && items.some((x) => !isAdded(x))) throw new Error('Nothing was added');
  return { how: 'saved', count: done.length };
}

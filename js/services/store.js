// Small per-viewer storage with change notifications. Works without localStorage too.
const PREFIX = 'kd.';
const memory = new Map();
const listeners = new Set();
let mirror = () => {};
export const setMirror = (fn) => { mirror = fn; };
/** Everything the reader owns; used for backup and erasing. */
export const KEYS = ['settings', 'lang', 'read', 'days', 'aliyot', 'saved', 'last', 'storySeen', 'tab', 'reviewAsked', 'visits', 'reminderOffered'];

export function load(key, fallback) {
  if (memory.has(key)) return memory.get(key) ?? fallback;
  let value = fallback;
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw !== null) value = JSON.parse(raw) ?? fallback;
  } catch { /* storage unavailable or corrupt: use the fallback */ }
  memory.set(key, value);
  return value;
}

export function save(key, value, silent = false) {
  memory.set(key, value);
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* keep in memory */ }
  mirror();
  if (!silent) listeners.forEach((fn) => fn(key, value));
}

export const onChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export const settings = {
  defaults: { text: 'nikud', size: 1, translation: 'auto', rashiScript: false, layout: 'verses',
    contrast: false, calm: false, readable: false, big: false, reminder: '', rate: 0.8, voice: '', holyName: 'hashem', nusach: '', leaderboard: false, place: '', candle: 0 },
  get() { return { ...this.defaults, ...load('settings', {}) }; },
  set(patch) { save('settings', { ...this.get(), ...patch }); },
  /** Change without redrawing the page. */
  quiet(patch) { save('settings', { ...this.get(), ...patch }, true); },
};

// Days on which something was marked as read, for the streak.
function countToday() { const day = new Intl.DateTimeFormat('en-CA').format(new Date()); const days = load('days', []) ?? []; if (!days.includes(day)) save('days', [...days, day]); }

export const readChapters = {
  all: () => new Set(load('read', [])),
  toggle(index) {
    const set = this.all();
    set.has(index) ? set.delete(index) : set.add(index);
    if (set.has(index)) countToday();
    save('read', [...set]);
    return set.has(index);
  },
  mark(indexes, on) {
    const set = this.all(); indexes.forEach((i) => (on ? set.add(i) : set.delete(i)));
    save('read', [...set]);
  },
};

// Aliyot read in a given week: { "2026-12-19": [1, 2] }
export const readAliyot = {
  has: (date, n) => (load('aliyot', {})[date] ?? []).includes(n),
  toggle(date, n) {
    const all = load('aliyot', {}); const list = all[date] ?? [];
    if (!list.includes(n)) countToday();
    save('aliyot', { ...all, [date]: list.includes(n) ? list.filter((x) => x !== n) : [...list, n] });
  },
};

// Saved verses: { "genesis-1-5": { note, at } }
export const savedVerses = {
  all: () => load('saved', {}),
  get(id) { return this.all()[id]; },
  put(id, note) { save('saved', { ...this.all(), [id]: { note, at: Date.now() } }); },
  remove(id) { const { [id]: _, ...rest } = this.all(); save('saved', rest); },
};

// Keeps the reader's data safe: mirrored to the phone's own storage, and exportable as a file.
import { load, save, setMirror, KEYS } from './store.js';
import { plugins, isNative } from './native.js';
import { isoToday } from './schedule.js';

const KEY = 'kd.backup';
const snapshot = () => Object.fromEntries(KEYS.map((k) => [k, load(k, null)]).filter(([, v]) => v !== null));

/** Phone storage survives browser clean-ups and is part of the device backup. */
export async function initMirror() {
  if (!isNative()) return;
  const p = await plugins(); if (!p) return;
  try {
    const { value } = await p.Preferences.get({ key: KEY });
    if (value) { const kept = JSON.parse(value); for (const k of KEYS) if (load(k, null) === null && kept[k] !== undefined) save(k, kept[k], true); }
  } catch (e) { console.warn('Mirror not read', e); }
  let timer;
  setMirror(() => { clearTimeout(timer); timer = setTimeout(() => p.Preferences.set({ key: KEY, value: JSON.stringify(snapshot()) }).catch(() => {}), 400); });
}

export async function exportBackup() {
  const text = JSON.stringify({ app: 'kaf-dalet', version: 1, date: isoToday(), data: snapshot() }); const name = `kaf-dalet-${isoToday()}.json`;
  const p = await plugins();
  if (p) {
    const { uri } = await p.Filesystem.writeFile({ path: name, data: text, directory: 'CACHE', encoding: 'utf8' });
    await p.Share.share({ files: [uri] }); return;
  }
  const a = document.createElement('a'); a.href = `data:application/json;charset=utf-8,${encodeURIComponent(text)}`; a.download = name; a.click();
}

const isIndex = (n) => Number.isInteger(n) && n >= 0 && n < 929;
const isDay = (d) => /^\d{4}-\d\d-\d\d$/.test(d);
/** Merge a backup into what is here already. Nothing existing is removed. Returns the number of chapters read. */
export function importBackup(text) {
  const file = JSON.parse(text); const d = file?.data;
  if (file?.app !== 'kaf-dalet' || typeof d !== 'object' || !d) throw new Error('Not a backup');
  const union = (key, ok) => save(key, [...new Set([...load(key, []), ...(Array.isArray(d[key]) ? d[key].filter(ok) : [])])]);
  union('read', isIndex); union('days', isDay);
  const saved = Object.entries(d.saved ?? {}).filter(([id, v]) => /^[a-z]+\d?-\d+-\d+$/.test(id) && v && typeof v === 'object').map(([id, v]) => [id, { note: String(v.note ?? ''), at: Number(v.at) || 0 }]);
  save('saved', { ...Object.fromEntries(saved), ...load('saved', {}) });
  const aliyot = { ...load('aliyot', {}) };
  for (const [day, list] of Object.entries(d.aliyot ?? {})) if (isDay(day) && Array.isArray(list)) aliyot[day] = [...new Set([...(aliyot[day] ?? []), ...list.filter((n) => n >= 1 && n <= 7)])];
  save('aliyot', aliyot);
  return load('read', []).length;
}
/** Remove everything this app has stored about the reader. */
export async function eraseAll() {
  KEYS.forEach((k) => save(k, null, true));
  try { Object.keys(localStorage).filter((k) => k.startsWith('kd.')).forEach((k) => localStorage.removeItem(k)); } catch { /* nothing stored */ }
  const p = await plugins(); await p?.Preferences.remove({ key: KEY }); await p?.LocalNotifications.cancel({ notifications: [1, 2, 3, 4, 5].map((id) => ({ id })) }).catch(() => {});
}

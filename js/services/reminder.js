// A daily reminder, scheduled on the phone itself. No server, nothing sent anywhere.
// Each one is dated: it can name that day's chapter, and it keeps silent on Shabbat and festivals.
import { plugins, isNative } from './native.js';
import { load, save, settings } from './store.js';
import { isQuiet } from './quiet.js';
import { isoToday, today } from './schedule.js';
import { chapterAt } from './tanakh.js';
import { t, bookName, chapterLabel } from '../i18n/index.js';

const AHEAD = 50; // days; an iPhone keeps at most 64. Every launch fills the list up again
const FIRST_ID = 100;
export const USUAL_TIME = '08:00';

/** The coming reminders as dates, in the reader's own time. Pure, for tests. */
export function reminderDates(time, now, quiet, ahead = AHEAD) {
  const [hour, minute] = time.split(':').map(Number);
  return Array.from({ length: ahead }, (_, i) => new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, hour, minute)).filter((at) => at > now && !quiet(at));
}
function note(at, i) {
  const plan = today(isoToday(at)); const { book, chapter } = chapterAt(plan.index);
  return { id: FIRST_ID + i, title: t('reminderTitle'), body: plan.isRest ? t('reminderFriday') : t('reminderBody', `${bookName(book)} ${chapterLabel(chapter)}`), schedule: { at, allowWhileIdle: true } };
}
async function schedule(p, time) {
  const { notifications } = await p.LocalNotifications.getPending();
  if (notifications?.length) await p.LocalNotifications.cancel({ notifications: notifications.map(({ id }) => ({ id })) });
  if (time) await p.LocalNotifications.schedule({ notifications: reminderDates(time, new Date(), (at) => isQuiet(at)).map(note) });
}

/** time: 'HH:MM', or '' to switch off. Returns false when the phone refused permission. */
export async function setReminder(time) {
  const p = await plugins(); if (!p) return false;
  save('reminderOffered', true, true);
  const allowed = !time || (await p.LocalNotifications.requestPermissions()).display === 'granted';
  await schedule(p, allowed ? time : ''); settings.quiet({ reminder: allowed ? time : '' });
  return allowed;
}
/** Call at launch: moves the list forward, with the present language and chapters. */
export async function renewReminders() {
  const time = settings.get().reminder; const p = time && await plugins(); if (!p) return;
  try { if ((await p.LocalNotifications.checkPermissions()).display === 'granted') await schedule(p, time); } catch (e) { console.warn('Reminders not renewed', e); }
}
/** The invitation is shown on the home page until it is answered once. */
export const shouldOffer = () => isNative() && !settings.get().reminder && !load('reminderOffered', false);
export const declineOffer = () => save('reminderOffered', true, true);

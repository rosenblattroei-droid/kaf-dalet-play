// A daily reminder on study days, scheduled on the phone itself. No server, nothing sent anywhere.
import { plugins } from './native.js';
import { settings } from './store.js';
import { t } from '../i18n/index.js';

const IDS = [1, 2, 3, 4, 5]; // Sunday … Thursday, the same numbers the phone uses for weekdays

/** time: 'HH:MM', or '' to switch off. Returns false when the phone refused permission. */
export async function setReminder(time) {
  const p = await plugins(); if (!p) return false;
  await p.LocalNotifications.cancel({ notifications: IDS.map((id) => ({ id })) });
  if (!time) { settings.quiet({ reminder: '' }); return true; }
  const { display } = await p.LocalNotifications.requestPermissions();
  if (display !== 'granted') { settings.quiet({ reminder: '' }); return false; }
  const [hour, minute] = time.split(':').map(Number);
  await p.LocalNotifications.schedule({ notifications: IDS.map((weekday) => ({ id: weekday, title: t('reminderTitle'), body: t('reminderBody'), schedule: { on: { weekday, hour, minute }, allowWhileIdle: true } })) });
  settings.quiet({ reminder: time });
  return true;
}

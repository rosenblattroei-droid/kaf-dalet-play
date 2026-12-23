// The invitation to a daily reminder, on the home page of the app.
import { h, toast } from './dom.js';
import { USUAL_TIME, declineOffer, setReminder, shouldOffer } from '../services/reminder.js';
import { t } from '../i18n/index.js';

export function reminderCard() {
  if (!shouldOffer()) return null;
  const time = h('input', { type: 'time', value: USUAL_TIME, 'aria-label': t('reminderTime') });
  const yes = h('button.button', { type: 'button', onclick: async () => {
    yes.disabled = true;
    try { const ok = await setReminder(time.value || USUAL_TIME); toast(t(ok ? 'reminderSet' : 'reminderDenied'), 5000); card.remove(); } catch (e) { console.warn(e); toast(t('actionFailed'), 4000); yes.disabled = false; }
  } }, t('reminderYes'));
  const card = h('section.remind-card', { 'aria-label': t('reminder') }, h('div.portion-in', {}, h('div', {}, h('h2', t('reminderOffer')), h('p', t('reminderOfferLead'))), h('div.remind-row', {}, time, yes, h('button.quiet', { type: 'button', onclick: () => { declineOffer(); card.remove(); } }, t('reminderNo')))));
  return card;
}

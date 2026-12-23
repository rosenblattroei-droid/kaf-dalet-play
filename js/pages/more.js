// Everything that isn't reading: reminder, backup, ads and the small print.
import { h, icon, toast } from '../ui/dom.js';
import { openSettings } from '../ui/settings.js';
import { settings, load } from '../services/store.js';
import { isNative } from '../services/native.js';
import { USUAL_TIME, setReminder } from '../services/reminder.js';
import { exportBackup, importBackup, eraseAll } from '../services/backup.js';
import { adsRemoved, hasPrivacyForm, openPrivacyForm, hideAds, isPreview } from '../services/ads.js';
import { manageSubscription, noAdsOffer, restore, subscribe } from '../services/purchases.js';
import { streak } from '../services/streak.js';
import { isoToday } from '../services/schedule.js';
import { config } from '../config.js';
import { reviewLink } from '../services/review.js';
import { leadersAvailable, leadersJoined, joinLeaders, leaveLeaders, openLeaders } from '../services/leaders.js';
import { t } from '../i18n/index.js';

const attempt = (work, failure = 'actionFailed') => async () => { try { await work(); } catch (e) { console.warn(e); toast(t(failure), 4000); } };
const row = (text, onclick) => h('button.more-row', { type: 'button', onclick }, h('span', text), icon('next'));
const link = (text, href) => h('a.more-row', { href }, h('span', text), icon('next'));

function reminder() {
  if (!isNative() && !isPreview()) return h('p.hint', t('reminderApp'));
  const time = h('input', { id: 'reminder-time', type: 'time', value: settings.get().reminder || USUAL_TIME, 'aria-label': t('reminderTime'), onchange: () => on.checked && apply() });
  const on = h('input', { id: 'reminder-on', type: 'checkbox', checked: !!settings.get().reminder, onchange: () => apply() });
  const apply = attempt(async () => {
    if (isPreview()) { toast(t('reminderApp'), 4000); on.checked = false; return; }
    const ok = await setReminder(on.checked ? time.value : '');
    if (!ok) { on.checked = false; toast(t('reminderDenied'), 6000); } else if (on.checked) toast(t('reminderSet'));
  });
  return h('div.more-line', {}, h('label.switch', {}, on, h('span', t('reminder'))), time);
}

function leaders() {
  if (!leadersAvailable()) return null;
  const open = row(t('leadersOpen'), attempt(openLeaders));
  open.hidden = !leadersJoined();
  const on = h('input', { id: 'leaders-on', type: 'checkbox', checked: leadersJoined(), onchange: attempt(async () => {
    if (!on.checked) { leaveLeaders(); open.hidden = true; toast(t('leadersLeft'), 5000); return; }
    const ok = await joinLeaders();
    on.checked = ok; open.hidden = !ok;
    if (!ok) toast(t('leadersFailed'), 6000);
  }) });
  return h('section.more-group', {}, h('h2', t('leaders')), h('p.hint', t('leadersText')), h('div.more-line', {}, h('label.switch', {}, on, h('span', t('leadersJoin')))), open);
}

function backup() {
  const file = h('input', { id: 'backup-file', type: 'file', accept: 'application/json,.json', className: 'sr-only', 'aria-label': t('importBackup'), onchange: attempt(async () => {
    const [f] = file.files; if (!f) return; const n = importBackup(await f.text()); file.value = ''; toast(t('imported', n), 4000);
  }, 'importFailed') });
  let armed = false;
  const erase = h('button.more-row.danger', { type: 'button', onclick: attempt(async () => {
    if (!armed) { armed = true; erase.firstChild.textContent = t('eraseSure'); setTimeout(() => { armed = false; erase.firstChild.textContent = t('erase'); }, 6000); return; }
    await eraseAll(); location.replace('#home'); location.reload();
  }) }, h('span', t('erase')));
  return [isPreview() ? null : row(t('exportBackup'), attempt(exportBackup)), row(t('importBackup'), () => file.click()), file, erase];
}

function ads() {
  if (!config.ads.enabled || !(isNative() || isPreview())) return null;
  const plan = h('div');
  const show = () => {
    if (adsRemoved()) { hideAds(); plan.replaceChildren(h('p', t('adsGone')), row(t('manageSub'), attempt(async () => { await manageSubscription(); show(); }))); return; }
    plan.replaceChildren();
    noAdsOffer().then((offer) => offer && !adsRemoved() && plan.replaceChildren(
      row(t('noAdsMonthly', offer.priceString), attempt(async () => { await subscribe(); show(); })),
      // The stores require the terms of a subscription beside its button.
      h('p.hint', t('subTerms', offer.priceString), ' ', h('a', { href: '#terms' }, t('terms')), ' · ', h('a', { href: '#privacy' }, t('privacy')))));
  };
  show();
  const mail = `mailto:${config.contactEmail}?subject=${encodeURIComponent(`Ad report, Kaf-Dalet ${config.version}`)}&body=${encodeURIComponent(`${t('reportAdBody')}\n\n${new Date().toISOString()}`)}`;
  return h('section.more-group', {}, h('h2', t('ads')), h('p.hint', t('adsPromise')), plan,
    isNative() ? row(t('restore'), attempt(async () => { await restore(); show(); toast(t(adsRemoved() ? 'adsGone' : 'nothingToRestore')); })) : null,
    hasPrivacyForm() ? row(t('adChoices'), attempt(openPrivacyForm)) : null, link(t('reportAd'), mail));
}

export function morePage() {
  const days = streak(load('days', []), isoToday());
  return h('section.band.page.more', {}, h('h1', t('moreTitle')),
    h('section.more-group', {}, h('h2', t('habit')), h('p.streak', {}, icon('flame'), h('span', days > 1 ? t('streakDays', days) : t(days ? 'streakOne' : 'streakNone'))), reminder()), leaders(),
    h('section.more-group', {}, h('h2', t('settings')), row(t('settings'), () => openSettings()), link(t('saved'), '#saved'), link(t('shabbatTimes'), '#shabbat'), link(t('calTitle'), '#calendar'), link(t('watchIntro'), '#intro')),
    h('section.more-group', {}, h('h2', t('myData')), h('p.hint', t('myDataText')), backup()), ads(),
    h('section.more-group', {}, h('h2', t('info')), link(t('about'), '#about'), link(t('privacy'), '#privacy'), link(t('terms'), '#terms'), link(t('licences'), '#licences'), link(t('a11yPage'), '#accessibility'), isNative() ? h('a.more-row', { href: reviewLink(), target: '_blank', rel: 'noopener' }, h('span', t('rateApp')), icon('next')) : null, link(t('contact'), `mailto:${config.contactEmail}`), h('p.hint', `${config.brand.he} ${config.version} · RR Productions`)));
}

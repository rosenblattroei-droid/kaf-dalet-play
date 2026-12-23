// Asks for a store rating now and then, at a good moment: after a finished chapter, or on coming back to the home page.
// The system decides whether the window really shows (Apple allows three a year for each reader), so asking more often would not help.
import { plugins, isNative, platform } from './native.js';
import { load, save } from './store.js';
import { isoToday } from './schedule.js';
import { config } from '../config.js';

const MIN_CHAPTERS = 3; const MIN_VISITS = 4; // either one shows that the reader knows the app
const MIN_DAYS = 3; const GAP_DAYS = 90; const DAY = 864e5;

/** Whether now is a good moment to ask. visits: days on which the app was opened. Pure, for tests. */
export function shouldAsk({ chapters, visits, lastAsked, now }) {
  return visits >= MIN_DAYS && (chapters >= MIN_CHAPTERS || visits >= MIN_VISITS) && (!lastAsked || now - lastAsked >= GAP_DAYS * DAY);
}
/** Call at launch: counts the days on which the app is used. */
export function countVisit(day = isoToday()) {
  const { last, count } = load('visits', { last: '', count: 0 }); if (last !== day) save('visits', { last: day, count: count + 1 }, true);
}
/** Call at a happy moment; does nothing on the web or too early. */
export async function maybeAskForReview() {
  if (!isNative() || document.querySelector('dialog[open]')) return;
  const now = Date.now();
  if (!shouldAsk({ chapters: load('read', []).length, visits: Math.max(load('visits', { count: 0 }).count, load('days', []).length), lastAsked: load('reviewAsked', 0), now })) return;
  save('reviewAsked', now, true);
  const p = await plugins();
  setTimeout(() => p?.InAppReview?.requestReview().catch((e) => console.warn('Review unavailable', e)), 1500);
}

/** The store page where the reader can write a review themselves. */
export const reviewLink = () => (platform() === 'android'
  ? `https://play.google.com/store/apps/details?id=${config.androidPackage}`
  : `https://apps.apple.com/app/id${config.appStoreId}?action=write-review`);

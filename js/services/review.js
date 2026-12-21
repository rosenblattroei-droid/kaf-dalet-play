// Asks for a store rating at a good moment: after finishing a chapter, once the reader
// has come back on a few days. The system decides whether the window really shows
// (Apple caps it at three times a year), so asking rarely keeps it meaningful.
import { plugins, isNative, platform } from './native.js';
import { load, save } from './store.js';
import { config } from '../config.js';

const MIN_CHAPTERS = 5;
const MIN_DAYS = 3;
const GAP_DAYS = 120;
const DAY = 864e5;

/** Whether now is a good moment to ask. Pure, for tests. */
export function shouldAsk({ chapters, days, lastAsked, now }) {
  return chapters >= MIN_CHAPTERS && days >= MIN_DAYS && (!lastAsked || now - lastAsked >= GAP_DAYS * DAY);
}

/** Call after a happy moment; does nothing on the web or too early. */
export async function maybeAskForReview() {
  if (!isNative()) return;
  const now = Date.now();
  if (!shouldAsk({ chapters: load('read', []).length, days: load('days', []).length, lastAsked: load('reviewAsked', 0), now })) return;
  save('reviewAsked', now, true);
  const p = await plugins();
  setTimeout(() => p?.InAppReview?.requestReview().catch((e) => console.warn('Review unavailable', e)), 1500);
}

/** The store page where the reader can write a review themselves. */
export const reviewLink = () => (platform() === 'android'
  ? `https://play.google.com/store/apps/details?id=${config.androidPackage}`
  : `https://apps.apple.com/app/id${config.appStoreId}?action=write-review`);

// The "no ads" subscription: the card at the top of "More", and the one-line way to it from the home page.
import { h, icon, toast } from './dom.js';
import { adsRemoved, hideAds, isPreview } from '../services/ads.js';
import { manageSubscription, noAdsOffer, subscribe } from '../services/purchases.js';
import { isNative } from '../services/native.js';
import { config } from '../config.js';
import { t } from '../i18n/index.js';

export const adsExist = () => config.ads.enabled && (isNative() || isPreview());
// A preview has no store to ask, so it shows a sample price.
const offerNow = async () => (isPreview() ? { priceString: '4.90 ₪' } : noAdsOffer());
const attempt = (work) => async () => {
  if (isPreview()) { toast(t('inApp'), 4000); return; }
  try { await work(); } catch (e) { console.warn(e); toast(t('actionFailed'), 4000); }
};

/** Returns the card with a refresh() for after a restored purchase. Hidden while the store has nothing to sell. */
export function noAdsCard() {
  const card = h('section.offer-card', { hidden: true });
  const fill = (...children) => { card.replaceChildren(...children); card.hidden = false; };
  const refresh = async () => {
    if (adsRemoved()) {
      hideAds();
      fill(h('h2', t('noAdsTitle')), h('p', t('adsGone')), h('button.button', { type: 'button', onclick: attempt(async () => { await manageSubscription(); refresh(); }) }, t('manageSub')));
      return;
    }
    const offer = await offerNow();
    if (!offer) { card.hidden = true; return; }
    fill(h('h2', t('noAdsTitle')), h('p', t('noAdsLead')),
      h('button.button', { type: 'button', onclick: attempt(async () => { await subscribe(); refresh(); }) }, t('noAdsMonthly', offer.priceString)),
      // The stores require the terms of a subscription beside its button.
      h('p.hint', t('subTerms', offer.priceString), ' ', h('a', { href: '#terms' }, t('terms')), ' · ', h('a', { href: '#privacy' }, t('privacy'))));
  };
  refresh();
  return { card, refresh };
}

/** One quiet line on the home page. */
export function noAdsLine() {
  if (!adsExist() || adsRemoved()) return null;
  const line = h('a.offer-line', { href: '#more', hidden: true });
  offerNow().then((offer) => { if (!offer || adsRemoved()) return; line.replaceChildren(h('span', t('noAdsMonthly', offer.priceString)), icon('next')); line.hidden = false; });
  return line;
}

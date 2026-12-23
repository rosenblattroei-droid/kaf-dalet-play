// One small banner, only in the app, only in places that are not scripture, and never on holy days.
import { config } from '../config.js';
import { plugins, isNative, platform } from './native.js';
import { isQuiet } from './quiet.js';
import { load } from './store.js';

// Never beside scripture or prayers.
const PAGES = new Set(['home', 'books', 'search', 'saved', 'more', 'shabbat', 'calendar']);
const TAB_BAR = 60;
export const adsRemoved = () => load('noAds', false);
/** A preview inside a chat shows where the banner would sit. */
export const isPreview = () => !isNative() && window.top !== window;

let ready = null; let wanted = false; let shown = false; let busy = Promise.resolve(); let privacyForm = false;
export const hasPrivacyForm = () => privacyForm;

/** Asks for consent first (Europe), then for Apple's tracking permission, and only then loads the ad service. */
async function prepare() {
  const p = await plugins(); if (!p) return null;
  const { AdMob } = p;
  let info = await AdMob.requestConsentInfo();
  if (info.status === 'REQUIRED' && info.isConsentFormAvailable) info = await AdMob.showConsentForm();
  privacyForm = info.privacyOptionsRequirementStatus === 'REQUIRED';
  if (!info.canRequestAds) return null;
  if (platform() === 'ios' && (await AdMob.trackingAuthorizationStatus()).status === 'notDetermined') await AdMob.requestTrackingAuthorization();
  await AdMob.initialize({ maxAdContentRating: 'General' });
  await AdMob.addListener('bannerAdSizeChanged', ({ height }) => room(wanted ? height : 0));
  await AdMob.addListener('bannerAdFailedToLoad', () => room(0));
  return AdMob;
}
const room = (height) => document.documentElement.style.setProperty('--ad', `${height}px`);

async function apply() {
  if (wanted === shown) return;
  if (wanted) {
    const AdMob = await (ready ??= prepare().catch((e) => { console.warn('Ads unavailable', e); return null; }));
    if (!AdMob || !wanted) return;
    // Apple's tracking permission exists only on iPhone; on Android consent comes from the form above.
    const status = platform() === 'ios' ? (await AdMob.trackingAuthorizationStatus()).status : 'authorized';
    await AdMob.showBanner({ adId: config.ads.banner[platform()], adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: TAB_BAR, isTesting: config.ads.testing, npa: status !== 'authorized' });
    shown = true;
  } else {
    const AdMob = await ready; shown = false; room(0); await AdMob?.removeBanner();
  }
}
function want(on) {
  wanted = on && config.ads.enabled && !adsRemoved() && !isQuiet();
  if (isPreview()) { document.body.classList.toggle('ad-sample', wanted); return; }
  if (isNative()) busy = busy.then(apply).catch((e) => console.warn('Ads', e));
}

let watch = null;
/** Called after every redraw. In a chapter the banner waits until the reader reaches the end. */
export function placeAds(route) {
  watch?.disconnect(); watch = null;
  const end = route.page === 'chapter' && !route.verse && document.querySelector('.chapter-end');
  if (end) { want(false); watch = new IntersectionObserver(([e]) => want(e.isIntersecting)); watch.observe(end); return; }
  want(PAGES.has(route.page));
}
export const hideAds = () => want(false);
export async function openPrivacyForm() { const p = await plugins(); await p?.AdMob.showPrivacyOptionsForm(); }

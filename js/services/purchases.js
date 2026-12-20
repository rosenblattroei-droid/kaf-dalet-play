// "Remove ads": a single purchase through the App Store.
import { config } from '../config.js';
import { plugins } from './native.js';
import { save } from './store.js';

const owns = (list) => list.some((x) => x.productIdentifier === config.removeAdsProduct && !x.revocationDate);
/** Ask the store what this account owns; a refund brings the ads back. */
export async function syncPurchases() {
  const p = await plugins(); if (!p) return;
  try { const { purchases } = await p.NativePurchases.getPurchases({ onlyCurrentEntitlements: true }); save('noAds', owns(purchases)); } catch (e) { console.warn('Purchases not checked', e); }
}
export async function removeAdsOffer() {
  const p = await plugins(); if (!p) return null;
  try { return (await p.NativePurchases.getProduct({ productIdentifier: config.removeAdsProduct, productType: 'inapp' })).product ?? null; } catch { return null; }
}
export async function buyRemoveAds() {
  const p = await plugins(); const done = await p.NativePurchases.purchaseProduct({ productIdentifier: config.removeAdsProduct, productType: 'inapp' });
  if (done?.productIdentifier === config.removeAdsProduct) save('noAds', true); else await syncPurchases();
}
export async function restore() { const p = await plugins(); await p.NativePurchases.restorePurchases(); await syncPurchases(); }

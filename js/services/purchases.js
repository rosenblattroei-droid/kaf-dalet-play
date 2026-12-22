// "No ads": a monthly subscription through the App Store or Google Play. The store renews it, bills it and cancels it.
import { config } from '../config.js';
import { plugins } from './native.js';
import { save } from './store.js';

const { product, plan } = config.noAds;
const KIND = { productIdentifier: product, productType: 'subs' };
/** True while the subscription is paid for. iPhone reports isActive; Android reports purchaseState "1" (a pending payment is "2"). */
export const subscribed = (list) => list.some((x) => x.productIdentifier === product && !x.revocationDate && x.isActive !== false && (x.purchaseState ?? '1') === '1');
/** Ask the store on every start: when the subscription ends or is refunded, the ads come back. */
export async function syncPurchases() {
  const p = await plugins(); if (!p) return;
  try { const { purchases } = await p.NativePurchases.getPurchases({ onlyCurrentEntitlements: true }); save('noAds', subscribed(purchases)); } catch (e) { console.warn('Purchases not checked', e); }
}
export async function noAdsOffer() {
  const p = await plugins(); if (!p) return null;
  try { return (await p.NativePurchases.getProduct(KIND)).product ?? null; } catch { return null; }
}
export async function subscribe() {
  const p = await plugins(); await p.NativePurchases.purchaseProduct({ ...KIND, planIdentifier: plan });
  await syncPurchases();
}
export async function restore() { const p = await plugins(); await p.NativePurchases.restorePurchases(); await syncPurchases(); }
/** Opens the store's own page, where a subscription is cancelled. */
export async function manageSubscription() { const p = await plugins(); await p.NativePurchases.manageSubscriptions(); await syncPurchases(); }

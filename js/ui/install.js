// "Install the app": uses the browser's own prompt, or explains the iPhone steps.
import { h, toast } from './dom.js';
import { t } from '../i18n/index.js';

let deferred = null;
const buttons = new Set();
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isApple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const available = () => !installed() && location.protocol === 'https:' && window.top === window && (deferred || isApple());
const refresh = () => buttons.forEach((b) => { b.hidden = !available(); });

addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferred = e; refresh(); });
addEventListener('appinstalled', () => { deferred = null; refresh(); toast(t('installed')); });

export function installButton() {
  buttons.clear();
  const hint = h('p.install-hint', { hidden: true }, t('installApple'));
  const button = h('button.quiet', { type: 'button', hidden: !available(), onclick: async () => {
    if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; refresh(); } else hint.hidden = !hint.hidden;
  } }, t('install'));
  buttons.add(button);
  return [button, hint];
}

export function registerServiceWorker() {
  if ('serviceWorker' in navigator && window.top === window && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    try { navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Offline mode unavailable', e)); } catch (e) { console.warn('Offline mode unavailable', e); }
  }
}

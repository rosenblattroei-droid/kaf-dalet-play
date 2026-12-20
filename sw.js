// Offline support. Code is network-first (updates show at once); texts are cache-first.
const APP = 'kd-app-1';
const TEXTS = 'kd-texts-1';
const REMOTE = 'kd-remote-1';   // commentary and translations already opened
const REMOTE_LIMIT = 200;
const NETWORK_WAIT = 4000;

async function precache() {
  const app = await caches.open(APP);
  const texts = await caches.open(TEXTS);
  const list = await (await fetch('precache.json', { cache: 'no-cache' })).json();
  await app.addAll(list.app);
  await texts.addAll(list.texts);
}
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(precache()); });
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (![APP, TEXTS, REMOTE].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));

async function networkFirst(request) {
  const cache = await caches.open(APP);
  const key = request.mode === 'navigate' ? './' : request;
  const saved = await cache.match(key, { ignoreSearch: true });
  const live = fetch(request).then((res) => { if (res.ok) cache.put(key, res.clone()); return res; });
  if (!saved) return live;
  const slow = new Promise((ok) => { setTimeout(() => ok(saved), NETWORK_WAIT); });
  return Promise.race([live.catch(() => saved), slow]);
}
async function cacheFirst(request, name) {
  const cache = await caches.open(name);
  const saved = await cache.match(request);
  if (saved) return saved;
  const res = await fetch(request);
  if (res.ok) { await cache.put(request, res.clone()); if (name === REMOTE) trim(cache); }
  return res;
}
async function trim(cache) {
  const keys = await cache.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - REMOTE_LIMIT))) await cache.delete(k);
}
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === location.origin) {
    e.respondWith(url.pathname.includes('/data/tanakh/') ? cacheFirst(request, TEXTS) : networkFirst(request));
  } else if (url.hostname === 'www.sefaria.org') {
    e.respondWith(cacheFirst(request, REMOTE));
  }
});

// Offline support. Code is network-first (updates show at once); texts are cache-first.
const APP = 'kd-app-1';
const TEXTS = 'kd-texts-1';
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
  for (const k of await caches.keys()) if (![APP, TEXTS].includes(k)) await caches.delete(k);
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
  if (res.ok) await cache.put(request, res.clone());
  return res;
}
self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === location.origin) {
    e.respondWith(/\/data\/(tanakh|commentary|translation)\//.test(url.pathname) ? cacheFirst(request, TEXTS) : networkFirst(request));
  }
});

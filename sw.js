const CACHE_NAME = 'mixalood-hub-v5';
const SCOPE = new URL(self.registration.scope);
const HOME = new URL('./index.html', SCOPE).href;
const ASSETS = new Set([
  HOME,
  new URL('./style.css', SCOPE).href,
  new URL('./install.js', SCOPE).href,
  new URL('./manifest.webmanifest', SCOPE).href,
  new URL('./icon.svg', SCOPE).href,
  new URL('./apple-touch-icon.png', SCOPE).href,
  new URL('./pwa-192x192.png', SCOPE).href,
  new URL('./pwa-512x512.png', SCOPE).href,
  new URL('./pwa-maskable-512x512.png', SCOPE).href,
]);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([...ASSETS].map((url) => new Request(url, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => /^mixalood-hub-v\d+$/.test(key) && key !== CACHE_NAME)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const {request} = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isHome = request.mode === 'navigate' && url.origin === SCOPE.origin &&
    (url.pathname === SCOPE.pathname || url.pathname === new URL(HOME).pathname);
  const key = isHome ? HOME : url.href;
  if (!ASSETS.has(key)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request, {cache: 'no-cache'});
      if (response.ok) {
        await cache.put(key, response.clone()).catch(() => {});
      }
      return response;
    } catch {
      return await cache.match(key) || Response.error();
    }
  })());
});

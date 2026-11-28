const CACHE = 'certloop-offline-20261128f';
const CORE = ['./', './index.html', './app.html', './style.css', './native.css', './app.js', './bootstrap.js', './progress-store.js', './lib/marked.min.js', './lib/mermaid.min.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
CORE.push('./c03-outline.js', './concept-view.js', './reader.js', './study-extras.js', './sap-c03-lessons.js', './sap-c03-readings.js', './sap-c03.js');
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('certloop-offline-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(event.request, { cache: 'no-store' });
      if (response.ok) await cache.put(event.request, response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(event.request, { ignoreSearch: true }) || (event.request.mode === 'navigate' ? await cache.match('./index.html') : null);
      if (cached) return cached;
      throw error;
    }
  })());
});

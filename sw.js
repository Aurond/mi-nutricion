const version = 'mi-nutricion-v1';
const files = ['./','./index.html','./manifest.webmanifest','./180.png','./192.png','./512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)));
});
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    const cached = await cache.match(request, {ignoreSearch:true});
    return cached || fetch(request);
  })());
});

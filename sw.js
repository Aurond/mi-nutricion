const prefix = 'mi-nutricion-v';
const version = prefix + '2';
const files = ['./','./index.html','./manifest.webmanifest','./180.png','./192.png','./512.png'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(files.map(path => new Request(path, {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request, {cache:'no-cache'});
        if (response.ok) {
          await cache.put('./', response.clone()).catch(() => {});
          return response;
        }
      } catch {}
      return (await cache.match('./')) || Response.error();
    }
    return (await cache.match(request, {ignoreSearch:true})) || fetch(request);
  })());
});

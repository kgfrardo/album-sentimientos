const CACHE = 'album-sentimientos-v2';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg','./dieta.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});

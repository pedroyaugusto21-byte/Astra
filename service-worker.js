const CACHE_NAME = 'astra-pwa-v1';
const CORE = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png',
  './fonts.css', './astral.css', './calendarium.css', './coelum.css',
  './mansoes.css', './responsivo.css',
  './coelum-tz.js', './ouranos-data.js', './ouranos-calc.js',
  './coelum-constelacoes.js', './mansoes-dados.js', './mansoes-lunares.js',
  './ouranos.js', './astral-calc.js', './astral-vista.js', './astral.js',
  './coelum-mapa.js', './coelum-local.js', './compartilhar-mapa.js',
  './redimensionar.js', './assets/img/monograma-dourado-1x-50px.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response && response.status === 200 && new URL(event.request.url).origin === self.location.origin) {
      const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    }
    return response;
  }).catch(() => caches.match('./index.html'))));
});

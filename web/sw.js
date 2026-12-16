// Guarda el juego en el celular para jugar sin internet.
const C = 'cuesta-abajo-v3';
const FILES = ['./', './index.html', './style.css', './game.js', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './assets/tuerca.svg', './assets/grano.svg', './assets/temporada-valpo.svg', './assets/temporada-sf.svg', './assets/temporada-rio.svg',
  './assets/pieza-rodamientos.svg', './assets/pieza-direccion.svg', './assets/pieza-freno.svg', './assets/pieza-chasis.svg', './assets/pieza-ruedas.svg', './assets/pieza-casco.svg',
  './assets/trofeo-oro.svg', './assets/trofeo-plata.svg', './assets/trofeo-bronce.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// primero la red (así llegan las versiones nuevas); sin internet, lo guardado
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r && r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});

// Generado por app-carreton/armar.py: no editar a mano.
// Guarda el juego completo para jugar sin internet. Cada versión se guarda entera, así nunca se mezclan archivos.
const PRE = 'carreton-', C = PRE + '81d4d0f160';
const FILES = ["./", "./estilo.css", "./gente/abuela.webp", "./gente/abuelo.webp", "./gente/cabra.webp", "./gente/chico.webp", "./gente/flaco.webp", "./gente/gente.json", "./gente/gente.txt", "./gente/gorro.webp", "./gente/jugador.webp", "./gente/lola.webp", "./gente/maestro.webp", "./gente/negra.webp", "./gente/rayado.webp", "./gente/rucio.webp", "./gente/tia.webp", "./gente/wanderer.webp", "./icono-180.png", "./icono-192.png", "./icono-512.png", "./index.html", "./js/audio.js", "./js/autos.js", "./js/aves.js", "./js/barrio.js", "./js/base.js", "./js/casas.js", "./js/config.js", "./js/fisica.js", "./js/gente.js", "./js/inclina.js", "./js/juego.js", "./js/material.js", "./js/motor.js", "./js/mundo.js", "./js/muneco.js", "./js/paseo.js", "./js/posturas.js", "./js/records.js", "./js/ruta.js", "./js/sueltos.js", "./js/ui.js", "./js/vehiculos.js", "./js/vistas.js", "./letra/anton.woff2", "./letra/barlow500.woff2", "./letra/barlow700.woff2", "./lib/LICENSE.txt", "./lib/csm/CSM.js", "./lib/csm/CSMFrustum.js", "./lib/csm/CSMShader.js", "./lib/three.core.min.js", "./lib/three.module.min.js", "./manifest.webmanifest", "./modelos/gato.webp", "./modelos/modelos.json", "./modelos/modelos.txt", "./murales/ascensor.webp", "./murales/barco.webp", "./murales/letras.webp", "./murales/loro.webp", "./murales/peces.webp", "./murales/rostro.webp", "./pwa.js", "./tex/c00.jpg", "./tex/c01.jpg", "./tex/c02.jpg", "./tex/c03.jpg", "./tex/c04.jpg", "./tex/c05.jpg", "./tex/c06.jpg", "./tex/c07.jpg", "./tex/c08.jpg", "./tex/c09.jpg", "./tex/c10.jpg", "./tex/c11.jpg", "./tex/c12.jpg", "./tex/c13.jpg", "./tex/c14.jpg", "./tex/c15.jpg", "./tex/c16.jpg", "./tex/c17.jpg", "./tex/c18.jpg", "./tex/cielo_dorada.jpg", "./tex/cielo_niebla.jpg", "./tex/cielo_ocaso.jpg", "./tex/cielo_tarde.jpg", "./tex/cielos.json", "./tex/n00.jpg", "./tex/n01.jpg", "./tex/n02.jpg", "./tex/n03.jpg", "./tex/n04.jpg", "./tex/n05.jpg", "./tex/n06.jpg", "./tex/n07.jpg", "./tex/n08.jpg", "./tex/n09.jpg", "./tex/n10.jpg", "./tex/n11.jpg", "./tex/n12.jpg", "./tex/n13.jpg", "./tex/n14.jpg", "./tex/n15.jpg", "./tex/n16.jpg", "./tex/n17.jpg", "./tex/n18.jpg"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(C), cola = FILES.slice();
  await Promise.all([...Array(6)].map(async () => { while (cola.length) { const f = cola.shift(), r = await fetch(new Request(f, { cache: 'reload' })); if (!r.ok) throw new Error(f + ' ' + r.status); await c.put(f, r); } }));
  if (!self.registration.active) await self.skipWaiting();
})()));
self.addEventListener('message', e => { if (e.data === 'entra') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith(PRE) && k !== C) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(C), g = await c.match(e.request, { ignoreSearch: true }); if (g) return g;
    if (e.request.mode === 'navigate') { const i = await c.match('./index.html'); if (i) return i; }
    const r = await fetch(e.request), f = './' + u.href.slice(self.registration.scope.length).split('?')[0]; if (r.ok && FILES.includes(f)) c.put(f, r.clone()); return r;
  })());
});

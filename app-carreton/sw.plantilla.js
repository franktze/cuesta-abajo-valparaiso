// Generado por app-carreton/armar.py: no editar a mano.
// Guarda el juego completo para jugar sin internet. Cada versión se guarda entera, así nunca se mezclan archivos.
const PRE = 'carreton-', C = PRE + '@VERSION@';
const FILES = @ARCHIVOS@;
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

// Instalable y sin internet. Dentro de la app empaquetada (Capacitor) no hace falta: los archivos ya vienen adentro.
const sw = navigator.serviceWorker;
if (sw && isSecureContext && !window.Capacitor) addEventListener('load', async () => {
  let recarga = false; const tenia = !!sw.controller && /\/carreton\//.test(sw.controller.scriptURL);
  sw.addEventListener('controllerchange', () => { if (recarga) location.reload(); });
  // una versión nueva entra sola con el menú ya quieto (con descargas a medias el navegador la deja esperando); si ya estás jugando, queda para la próxima vez
  const entra = async w => { if (!tenia) return; const p = () => document.body.dataset.p || 'carga'; while (p() === 'carga') await new Promise(r => setTimeout(r, 400)); await new Promise(r => setTimeout(r, 1200)); if (p() === 'menu') { recarga = true; w.postMessage('entra'); } };
  try {
    const r = await sw.register('./sw.js'); if (r.waiting) entra(r.waiting);
    const mira = w => { if (!w) return; if (w.state === 'installed') entra(w); else w.addEventListener('statechange', () => { if (w.state === 'installed') entra(w); }); };
    mira(r.installing); r.addEventListener('updatefound', () => mira(r.installing));
    if (tenia) r.update().catch(() => { }); // sin internet no hay nada que buscar
  } catch (e) { console.warn('Sin guardado para jugar sin internet:', e.message); }
});

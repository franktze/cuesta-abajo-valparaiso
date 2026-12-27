// Mandos redondos para los pulgares, dibujados como rodamientos. Al apretar, las bolitas giran.
// Un mismo dedo puede resbalar de un botón a otro, y entre «doblar» y «freno» aprieta los dos: derrape.
const BOLAS = [...Array(9)].map((_, k) => `<circle cx="${(50 + 38.5 * Math.cos(k * .69813)).toFixed(2)}" cy="${(50 + 38.5 * Math.sin(k * .69813)).toFixed(2)}" r="5"/>`).join('');
export const rodamiento = dentro => `<svg class="rod" viewBox="0 0 100 100" aria-hidden="true"><circle class="fo" cx="50" cy="50" r="48"/><circle class="an" cx="50" cy="50" r="46.5"/><g class="bo">${BOLAS}</g><circle class="an in" cx="50" cy="50" r="30.5"/><circle class="ce" cx="50" cy="50" r="28.5"/>${dentro}</svg>`;
const letra = (t, z, y = 50) => `<text x="50" y="${y}" font-size="${z}">${t}</text>`;
const CARA = {
  izq: '<path class="fl" d="M56 33v24L36 45z"/>' + letra('IZQ', 14, 69), der: '<path class="fl" d="M44 33v24l20-12z"/>' + letra('DER', 14, 69), freno: letra('Freno', 19, 56.5), truco: letra('Pirueta', 15.5, 55), turbo: letra('¡Dale!', 18.5, 56), salto: letra('Salto', 19, 56.5),
  dedo: '<path class="li" d="M41 60v-22a4.5 4.5 0 0 1 9 0v13l11 3q4 1 3 6l-2 11H46l-9-11q-1-5 4-3"/>', incl: '<g class="li" transform="rotate(-20 50 50)"><rect x="32" y="39" width="36" height="22" rx="4"/><path d="M37 45v10"/></g><path class="li" d="M30 71q20 9 40 0m-5-3 5 3-3 5"/>',
  grafica: '<path class="fl" d="M55 30 36 53h12l-4 18 20-25H52z"/>', musica: '<path class="li" d="M43 64V38l19-4v25"/><ellipse class="fl" cx="38.500" cy="64" rx="5.500" ry="4.500"/><ellipse class="fl" cx="57.500" cy="59" rx="5.500" ry="4.500"/><path class="no li" d="M31 31l38 38"/>', camara: '<path class="li" d="M31 41h9l4-6h12l4 6h9v23H31z"/><circle class="li" cx="50" cy="52" r="7"/>', pausa: '<path class="fl" d="M39 36h8v28h-8zM53 36h8v28h-8z"/>' };
export const cara = k => rodamiento(CARA[k]);
export function mandos(tac, caja) {
  const B = [...caja.querySelectorAll('[data-k]')].map(n => { n.insertAdjacentHTML('afterbegin', cara(n.dataset.k)); return { n, k: n.dataset.k }; }), dedos = new Map(); let ant = {};
  const medir = () => { for (const b of B) { const r = b.n.getBoundingClientRect(); b.r = r.width / 2; b.x = r.left + b.r; b.y = r.top + b.r; } };
  const bajo = (x, y) => { const c = B.filter(b => b.r > 0).map(b => ({ b, d: Math.hypot(x - b.x, y - b.y) / b.r })).filter(q => q.d < 1.3).sort((a, b) => a.d - b.d); if (!c.length) return []; const l = [c[0].b], dob = q => q.b.k === 'izq' || q.b.k === 'der', f = c.find(q => q.b.k === 'freno'), d = c.find(dob); if (f && d && f.d < 1.22 && d.d < 1.22) return [f.b, d.b]; return l; };
  const pone = () => { const on = new Set(); for (const l of dedos.values()) for (const b of l) on.add(b); const k = {}; for (const b of B) { const s = on.has(b); if (s !== b.s) { b.s = s; b.n.classList.toggle('on', s); } if (s) k[b.k] = 1; } if (k.salto && !ant.salto) tac.salto = 1; tac.freno = k.freno || 0; tac.truco = k.truco || 0; tac.turbo = k.turbo || 0; tac.meta = (k.der || 0) - (k.izq || 0); ant = k; };
  caja.addEventListener('pointerdown', e => { e.preventDefault(); medir(); const l = bajo(e.clientX, e.clientY); if (!l.length) return; dedos.set(e.pointerId, l); try { caja.setPointerCapture(e.pointerId); } catch (x) { } pone(); });
  caja.addEventListener('pointermove', e => { if (!dedos.has(e.pointerId)) return; const l = bajo(e.clientX, e.clientY); if (l.length) { dedos.set(e.pointerId, l); pone(); } });
  const f = e => { if (dedos.delete(e.pointerId)) pone(); }; caja.addEventListener('pointerup', f); caja.addEventListener('pointercancel', f); caja.addEventListener('lostpointercapture', f);
  return { suelta() { dedos.clear(); pone(); tac.dir = 0; } };
}
// un toque corto corrige apenas; mantenido, dobla a fondo
export function dobla(tac, dt) { const m = tac.meta || 0, d = tac.dir || 0; if (m) { const b = d * m < .3 ? m * .3 : d; tac.dir = m * Math.min(1, Math.abs(b) + dt * 5.5); } else tac.dir = Math.abs(d) < .02 ? 0 : d * Math.exp(-dt * 16); }

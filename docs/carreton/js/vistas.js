// Vistas al mar: elige en qué puntos de la bajada se asoma la bahía y hasta qué altura se puede construir delante.
// Cada vista es un cono que sale de los ojos del corredor; nada puede pasar sobre su plano, que cae suave hacia el agua.
import { clamp } from './base.js';
import { ANGOSTO } from './ruta.js';
const MEDIO = .2, CAE = [.15, .12, .095, .075, .055], NO = new Set(['cruce', 'callejon', 'codo', 'malla', 'muro', 'peralte', 'meta']);
export function vistas(R) {
  const zS = R.zS, L = [];
  const costa = (x, z, sx, sz) => { let d = 0; while (d < 2000 && z + sz * d > zS - (x + sx * d - R.xE) ** 2 / 1100) d += 10; return d; };
  // un punto de vista sirve si la propia ruta, que sigue bajando adelante, no lo tapa
  const ojo = s => {
    const q = R.sec(s), h = R.rum(Math.min(s + 9, R.L)), a = clamp(h * (q.lado ? .55 : .8), -.85, .85); if (NO.has(q.t) || Math.abs(h) > 1.05) return null;
    const p = R.pt(s, 0, 1.15, []), sx = Math.sin(a), sz = -Math.cos(a), t = q.lado ? MEDIO * 1.5 : MEDIO, D = costa(p[0], p[2], sx, sz); if (D > 1500) return null;
    let m = Math.min(CAE[0], (p[1] - 7) / D); for (let x = s + 14; x < R.L; x += 4) { const i = Math.round(x * 2), dx = R.X[i] - p[0], dz = R.Z[i] - p[2], d = dx * sx + dz * sz, l = Math.abs(dx * sz - dz * sx); if (d > 6 && l < d * t + 4) m = Math.min(m, (p[1] - R.base(x) - (ANGOSTO.has(R.sec(x).t) ? .8 : 1.2)) / d); }
    return m < CAE.at(-1) ? null : { s, x: p[0], y: p[1], z: p[2], sx, sz, t, m };
  };
  const cand = []; for (let s = 14; s < R.meta - 70; s += 5) { const g = [0, 9, 18, 27].map(k => ojo(s + k)).filter(Boolean); if (g.length > 1) cand.push({ s, g, v: g.reduce((a, c) => a + Math.min(c.m, .12), 0) + (R.sec(s + 9).lado ? .12 : 0) }); }
  // los saltos en rampa van primero: si desde el aire se alcanza a ver la bahía, ahí va la toma de cine (cine.js)
  const el = [], miradores = []; for (const k of R.rampas) { const p = R.pt(k.b, 0, 4.6, []), a = clamp(R.rum(k.b) * .5, -.5, .5), sx = Math.sin(a), sz = -Math.cos(a), t = .5, D = costa(p[0], p[2], sx, sz); if (D > 1500) continue;
    let m = Math.min(.15, (p[1] - 7) / D); for (let x = k.b + 26; x < R.L; x += 4) { const i = Math.round(x * 2), dx = R.X[i] - p[0], dz = R.Z[i] - p[2], d = dx * sx + dz * sz, l = Math.abs(dx * sz - dz * sx); if (d > 6 && l < d * .3 + 4) m = Math.min(m, (p[1] - R.base(x) - 1.5) / d); }
    if (m < .05) continue; miradores.push({ b: k.b, a, lado: Math.sign(a) || 1 }); el.push({ s: k.b - 5 }); L.push({ s: k.b, x: p[0], y: p[1], z: p[2], sx, sz, t, m }); }
  // una vista cada tanto, sin que el mar esté presente todo el rato
  cand.sort((a, b) => b.v - a.v); for (const c of cand) if (!el.some(e => Math.abs(e.s - c.s) < 120)) { el.push(c); L.push(...c.g); }
  const techo = (x, z) => { let y = 1e4; for (const c of L) { const dx = x - c.x, dz = z - c.z, d = dx * c.sx + dz * c.sz; if (d < 3) continue; const l = Math.abs(dx * c.sz - dz * c.sx) / d, k = c.y - c.m * d + Math.max(0, l - c.t) * d * 2.5; if (k < y) y = k; } return y; };
  return { techo, miradores, puntos: el.map(e => e.s).sort((a, b) => a - b), zS };
}

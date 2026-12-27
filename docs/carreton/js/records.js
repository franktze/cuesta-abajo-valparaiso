// Récords de todos los tiempos: las diez mejores bajadas y las mejores marcas, en total y por vehículo. Quedan guardados en este equipo.
export const MARCAS = [
  ['punta', 'Velocidad punta', v => `${v.toFixed(1).replace('.', ',')} km/h`], ['suave', 'Promedio en Suave', v => `${v.toFixed(1).replace('.', ',')} km/h`], ['brava', 'Promedio en Brava', v => `${v.toFixed(1).replace('.', ',')} km/h`], ['extrema', 'Promedio en Extrema', v => `${v.toFixed(1).replace('.', ',')} km/h`],
  ['pir', 'Piruetas', v => `${miles(v)} pts`], ['aire', 'Volada más larga', v => `${v.toFixed(2).replace('.', ',')} s`], ['caram', 'Carambolas', v => `${v}`], ['tuer', 'Tuercas recogidas', v => `${v}`], ['copa', 'Puntos en una Copa', v => `${v} pts`]];
export const miles = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const GRUPOS = ['total', 'carreton', 'bici', 'rollers', 'patineta'];
const vacio = () => ({ top: Object.fromEntries(GRUPOS.map(k => [k, []])), marca: Object.fromEntries(GRUPOS.map(k => [k, {}])), suma: { b: 0, g: 0, m: 0, c: 0 }, n: 0 });
export function libro(g) { const v = vacio(), r = g.rec; if (!r || !r.top) { v.suma.b = g.carreras || 0; v.suma.g = g.ganadas || 0; return g.rec = v; } for (const k of GRUPOS) { r.top[k] = r.top[k] || []; const m = r.marca[k] = r.marca[k] || {}; for (const x in m) if (!Array.isArray(m[x])) m[x] = [m[x]]; } return r; }
export const borrar = g => { g.rec = vacio(); };
// el puntaje junta lo rápido que bajaste, lo difícil de la bajada, el lugar, las piruetas y las caídas
export function puntaje({ prom, dif, pos, pir, cai }) { return Math.max(0, Math.round(prom * 40 * { suave: 1, brava: 1.3, extrema: 1.65 }[dif] + [0, 1000, 650, 400, 250, 120, 0][pos || 0] + pir - cai * 150)); }
// cada marca guarda los tres primeros; devuelve el lugar que tomó, o 0 si quedó fuera
function mete(M, m, f) { const l = M[m] = M[m] || []; l.push(f); l.sort((a, b) => b.v - a.v); l.length = Math.min(3, l.length); return l.indexOf(f) + 1; }
export const LARGO = 8;
export const limpia = n => String(n || '').replace(/[<>&"'`]/g, '').trim().slice(0, LARGO).toUpperCase();
export function anotar(g, x) {
  const r = libro(g), { o, jug } = x, prom = (x.R.meta - 8) / jug.fin * 3.6, base = { n: g.nombre || 'Tú', veh: o.veh, dif: o.dif, f: Date.now(), id: ++r.n }, pts = puntaje({ prom, dif: o.dif, pos: x.pos, pir: jug.puntos, cai: jug.caidas }), nuevos = [], fila = { ...base, p: pts, t: +jug.fin.toFixed(2), km: +prom.toFixed(1), l: x.pos, modo: o.modo };
  r.suma.b++; r.suma.m += Math.round(x.R.meta); if (x.pos === 1) r.suma.g++; const lugar = {};
  for (const k of ['total', o.veh]) {
    const t = r.top[k]; t.push(fila); t.sort((a, b) => b.p - a.p); t.length = Math.min(10, t.length); const i = t.indexOf(fila); if (i >= 0) lugar[k] = i + 1;
    const pon = (m, v) => { if (v > 0 && mete(r.marca[k], m, { ...base, v }) === 1 && !nuevos.some(y => y.m === m)) nuevos.push({ m, k, v }); };
    pon('punta', +(jug.topV * 3.6).toFixed(1)); pon(o.dif, +prom.toFixed(1)); pon('pir', jug.puntos); pon('aire', +jug.mejorAire.toFixed(2)); pon('caram', x.caram); pon('tuer', x.tuercas);
  }
  return { id: base.id, pts, lugar, nuevos, prom, primera: r.suma.b === 1 };
}
export function anotarCopa(g, veh, dif, pts, gano) { const r = libro(g); if (gano) r.suma.c++; const f = { n: g.nombre || 'Tú', veh, dif, f: Date.now(), id: r.n, v: pts }; let k = 0; for (const x of [veh, 'total']) if (mete(r.marca[x], 'copa', { ...f }) === 1) k = x; return k && { m: 'copa', k, v: pts }; }
// quien juega pone su nombre en todo lo que acaba de lograr
export function nombrar(g, id, n) { n = limpia(n) || 'TÚ'; const r = libro(g); g.nombre = n; for (const k of GRUPOS) { for (const f of r.top[k]) if (f.id === id) f.n = n; for (const m in r.marca[k]) for (const f of r.marca[k][m]) if (f.id === id) f.n = n; } }

// Cruces: vecinas, perros y gatos miran antes de bajar a la pista, esperan que pase el tránsito y no atraviesan autos; los autos les ceden el paso
const AN = .5, LA = .55; // holgura a lo ancho y a lo largo de quien cruza (con las bolsas)
const vivo = q => q.t === 'vecina' || q.t === 'perro';
// deja a cada una cruzando por un hueco entre estacionados: devuelve las que no tienen por dónde
export function despeja(cosas, R) {
  const fijos = cosas.filter(q => q.t === 'auto'), sueltos = cosas.filter(q => q.suelto), fuera = [];
  for (const p of cosas) {
    if (!vivo(p)) continue; const sec = R.sec(p.s), a = Math.max(sec.a + 5, 4), b = sec.b - 4, tapa = (s, m) => fijos.some(q => Math.abs(q.s - s) < q.l + m), suelto = s => sueltos.some(q => Math.abs(q.s - s) < q.l + .45);
    let ok = null; for (const cajas of [1, 0]) { for (let k = 0; k < 90 && ok === null; k++) { const s = p.s + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * .4; if (s > a && s < b && !tapa(s, p.t === 'perro' ? .6 : .7) && !(cajas && suelto(s))) ok = s; } if (ok !== null) break; }
    if (ok === null) { if (tapa(p.s, .5)) fuera.push(p); } else p.s = p.s0 = ok;
  }
  return fuera;
}
// ¿puede avanzar? devuelve el vehículo que se lo impide. d: hacia dónde camina (±1), v: a qué paso
export function impide(p, traf, d, v) {
  for (const t of traf) {
    const x = (t.u - p.u) * d, ini = x - t.w - AN, fin = x + t.w + AN; if (fin < 0 || ini > .22) continue;
    const ds = (p.s - t.s) * Math.sign(t.v), tapa = Math.abs(ds) < t.l + LA; if (tapa) { if (x > 0) return t; continue; }
    if (ini > -.2 && ds > 0) { const va = Math.abs(t.vv) < .2 ? 0 : Math.abs(t.v); if (va && (ds - t.l - LA) / va < fin / Math.max(.4, v) + .7) return t; }
  }
  return null;
}
// ¿el vehículo tiene que frenar por alguien que va cruzando?
export function cede(t, cosas) {
  const g = Math.sign(t.v); for (const p of cosas) {
    if (!vivo(p) || !p.o.visible) continue; const ds = (p.s - t.s) * g; if (ds < t.l * .5 || ds > t.l + 1.3 + Math.abs(t.vv) * 1.05) continue;
    const du = p.u - t.u, m = t.w + .45; if (Math.abs(du) < m || p.vc > .25 && du * p.d < 0 && Math.abs(du) < m + .35) return true;
  }
  return false;
}
// si el vehículo quedó detenido justo delante, le da la vuelta caminando por el costado
export function rodea(p, t, cosas, dt) {
  if (Math.abs(t.vv) > .15) { p.esp = 0; return 0; } p.esp = (p.esp || 0) + dt; if (p.esp < 1.1) return 0; const g = p.lado || (p.lado = Math.sign(p.s - t.s) || 1), s = p.s + g * .9 * dt;
  if (cosas.some(q => q.t === 'auto' && Math.abs(q.s - s) < q.l + .5 && Math.abs(q.u - p.u) < q.w + .4)) { p.lado = -g; return 0; } p.s = s; return g;
}
// último resguardo: si algo quedó arrimado a un auto, se corre hacia el costado libre
export function aparta(p, traf, dt) { for (const t of traf) { const x = t.w + .27 - Math.abs(p.u - t.u); if (x > 0 && Math.abs(p.s - t.s) < t.l + .25) p.u += (Math.sign(p.u - t.u) || 1) * Math.min(x, 3.2 * dt); } }

// El barrio que se ve al lado y más abajo de la pista: casas chicas en terrazas, patios, ropa tendida y arbustos.
// Rellena todo lo que queda libre entre la calle y los cerros, sin tapar nunca una vista al mar.
import * as THREE from 'three';
import { azar, lin, M, Malla, lerp } from './base.js';
import { hoja, ropa, planta, VERDES, colorCasa } from './casas.js';
const UP = [0, 1, 0], B1 = [1, 1, 1], BL = lin('#ece7da'), OSC = lin('#2b2723'), GR = lin('#8b8780'), AZUL = lin('#2f6fc4');
const PUERTA = ['#7a2418', '#1d4a5c', '#2f5a36', '#4a2f1c', '#c7962c', '#6b2b4a'].map(lin);
// terrenos ocupados: rectángulos girados [x, z, ejeX, ejeZ, medioAncho, medioFondo]
export class Terrenos {
  constructor() { this.L = []; }
  pon(x, z, ex, ez, a, b) { this.L.push([x, z, ex, ez, a, b, Math.hypot(a, b)]); }
  casa(A, B, n, prof) { const w = Math.hypot(B[0] - A[0], B[2] - A[2]) || 1; this.pon((A[0] + B[0]) / 2 - n[0] * prof / 2, (A[2] + B[2]) / 2 - n[2] * prof / 2, (B[0] - A[0]) / w, (B[2] - A[2]) / w, w / 2, prof / 2); }
  punto(x, z, m) { for (const t of this.L) { const dx = x - t[0], dz = z - t[1]; if (Math.abs(dx * t[2] + dz * t[3]) < t[4] + m && Math.abs(-dx * t[3] + dz * t[2]) < t[5] + m) return true; } return false; }
  // si un punto está metido en una casa (con margen m), cuánto hay que correrlo para sacarlo por la fachada: [dx, dz] o nada
  mete(x, z, m = 0) {
    const C = 8; if (this.nC !== this.L.length) { this.nC = this.L.length; this.C = new Map(); for (const t of this.L) { const r = t[6] + .6; for (let i = Math.floor((t[0] - r) / C); i <= Math.floor((t[0] + r) / C); i++) for (let j = Math.floor((t[1] - r) / C); j <= Math.floor((t[1] + r) / C); j++) { const k = i * 65536 + j, l = this.C.get(k); l ? l.push(t) : this.C.set(k, [t]); } } }
    const l = this.C.get(Math.floor(x / C) * 65536 + Math.floor(z / C)); if (!l) return null; let mejor = null, md = 0;
    for (const t of l) { const dx = x - t[0], dz = z - t[1], a = dx * t[2] + dz * t[3], b = -dx * t[3] + dz * t[2], pa = t[4] - Math.abs(a), pb = t[5] + m - Math.abs(b); if (pa <= 0 || pb <= 0) continue; if (pb > md) { md = pb; const s = b < 0 ? -1 : 1; mejor = [-t[3] * pb * s, t[2] * pb * s]; } } return mejor;
  }
  choca(x, z, ex, ez, a, b) {
    const ra = Math.hypot(a, b); for (const t of this.L) { const dx = t[0] - x, dz = t[1] - z; if (dx * dx + dz * dz > (ra + t[6]) ** 2) continue; let sep = false; const c = Math.abs(ex * t[2] + ez * t[3]), s = Math.abs(ex * t[3] - ez * t[2]);
      if (Math.abs(dx * ex + dz * ez) > a + t[4] * c + t[5] * s || Math.abs(-dx * ez + dz * ex) > b + t[4] * s + t[5] * c) sep = true; else if (Math.abs(dx * t[2] + dz * t[3]) > t[4] + a * c + b * s || Math.abs(-dx * t[3] + dz * t[2]) > t[5] + a * s + b * c) sep = true; if (!sep) return true; } return false; }
}
// la pista completa apartada en una cuadrícula: la ruta hace zigzag y una casa del lado no puede caer sobre otro tramo.
// Con s0, ignora los 18 m de pista propios de ese punto.
export function pistaOcupada(R) {
  const C = 6, celdas = new Map();
  const tr = [[0, R.L], ...R.ramas.map(k => [k.s0, k.s0 + k.D])]; for (const [a, b] of tr) for (let s = a; s < b; s += .5) { const p = R.pt(s, 0, 0, []), w = R.hw(s) + R.sw(s) + (R.sec(s).t === 'peralte' ? 3 : R.sec(s).t === 'techo' ? 1.5 : .75), k = Math.floor(p[0] / C) + ',' + Math.floor(p[2] / C); if (!celdas.has(k)) celdas.set(k, []); celdas.get(k).push([p[0], p[2], w * w + .07, s]); }
  return (x, z, s0 = -1e3) => { const i = Math.floor(x / C), j = Math.floor(z / C); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const l = celdas.get((i + a) + ',' + (j + b)); if (l) for (const c of l) if (Math.abs(c[3] - s0) > 18 && (x - c[0]) ** 2 + (z - c[1]) ** 2 < c[2]) return true; } return false; };
}
export function barrio({ R, q, G, H, alto, techo, terr, raiz, matH }) {
  const enPista = pistaOcupada(R);
  const r = azar(R.seed * 3 + 77), n0 = terr.L.length; let hechas = 0;
  for (const L of [-1, 1]) for (let s = 1; s < R.L - 2; s += 2.6) {
    const h = R.rum(s), w0 = R.hw(s) + R.sw(s), X = [Math.cos(h) * -L, 0, Math.sin(h) * -L]; // hacia la calle
    for (let D = w0 + 4.2; D < w0 + (q.alt ? 34 : 46); D += 1.6) {
      const w = r.en(4.6, 7.6) / 2, d = r.en(4.4, 6) / 2, gi = r.en(-.13, .13), c = Math.cos(gi), k = Math.sin(gi), n = [X[0] * c - X[2] * k, 0, X[2] * c + X[0] * k], E = [n[2], 0, -n[0]], a = w + r.en(.35, 1.3), b = d + r.en(.35, .9), p = R.pt(s, L * D, 0, []), x = p[0], z = p[2];
      if (terr.choca(x, z, E[0], E[2], a, b)) continue;
      let mal = false; const y = []; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, -1], [1, 0], [-1, 0], [0, 0]]) { const px = x + E[0] * a * i + n[0] * b * j, pz = z + E[2] * a * i + n[2] * b * j; if (enPista(px, pz) || R.enCruce(px, pz, 1)) { mal = true; break; } if (i && j) y.push([px, pz]); }
      if (mal) continue; const g = y.map(e => alto(e[0], e[1])), lo = Math.min(...g), hi = Math.max(...g); if (lo < 1.4 || hi - lo > 6.5) continue;
      const te = Math.min(techo(x, z), ...y.map(e => techo(e[0], e[1]))), y0 = hi + .12; terr.pon(x, z, E[0], E[2], a + .12, b + .12); hechas++;
      lote(G(s), H(s), r, { x, z, E, n, w, d, a, b, y0, lo: lo - 1, libre: te - y0 - .25, cerca: D < w0 + 20, q }); }
  }
  // arbustos en los retazos que quedan
  const geo = arbusto(azar(R.seed + 91)), pos = [], tope = Math.round(260 * (.35 + q.hojas * .65)); for (let i = 0; i < tope * 7 && pos.length < tope; i++) { const s = r.en(0, R.L), L = r.signo(), D = R.hw(s) + R.sw(s) + 1.5 + Math.pow(r(), 1.6) * 36, p = R.pt(s, L * D, 0, []); if (enPista(p[0], p[2]) || enPista(p[0] + .8, p[2]) || enPista(p[0] - .8, p[2]) || enPista(p[0], p[2] + .8) || enPista(p[0], p[2] - .8) || R.enCruce(p[0], p[2], 1.6) || terr.punto(p[0], p[2], .45)) continue; const y = alto(p[0], p[2]); if (y < 1.4 || techo(p[0], p[2]) - y < 1.8) continue; pos.push([p[0], y - .1, p[2], r.en(.65, 1.35), r() * 6.28]); }
  if (pos.length) { const im = new THREE.InstancedMesh(geo, matH, pos.length), m = new THREE.Matrix4(), t = new THREE.Quaternion(), e = new THREE.Vector3(0, 1, 0); pos.forEach((p, i) => im.setMatrixAt(i, m.compose(new THREE.Vector3(p[0], p[1], p[2]), t.setFromAxisAngle(e, p[4]), new THREE.Vector3(p[3], p[3], p[3])))); im.receiveShadow = true; im.computeBoundingSphere(); im.name = 'arbustos'; raiz.add(im); }
  return { terr, hechas, antes: n0, arbustos: pos.length };
}
function arbusto(r) { const g = new Malla(256); for (let k = 0; k < 46; k++) { const a = r() * 6.28, b = Math.sqrt(r()) * .8; hoja(g, r, [Math.cos(a) * b, .1 + r() * (1 - b * .6), Math.sin(a) * b], .16 + r() * .14, VERDES[k & 3], 90); } return g.geo(); }
// una terraza con muro de contención y, si hay altura, su casa; si no, queda de patio
function lote(G, H, r, f) {
  const { x, z, E, n, w, d, a, b, y0, lo } = f, P = (i, y, j) => [x + E[0] * i + n[0] * j, y, z + E[2] * i + n[2] * j], caja = (i, y, j, hx, hy, hz, c, k, o) => G.caja(P(i, y, j), E, UP, n, hx, hy, hz, c, k, o);
  const muro = r.de([M.piedra, M.piedra, M.hormigon, M.estucoroto, M.ladrillo]), suelo = r.de([M.hormigon, M.vereda, M.adoquin, M.hormigon]);
  for (const [A, B] of [[[-a, b], [a, b]], [[a, b], [a, -b]], [[a, -b], [-a, -b]], [[-a, -b], [-a, b]]]) G.q(P(A[0], lo, A[1]), P(B[0], lo, B[1]), P(B[0], y0, B[1]), P(A[0], y0, A[1]), muro, B1, { ao: [.5, .5, 1, 1] }); G.q(P(-a, y0, b), P(a, y0, b), P(a, y0, -b), P(-a, y0, -b), suelo, [.92, .9, .87]);
  const casa = f.libre > 3.1, p = casa && f.libre > 6.4 && r.si(.5) ? 2 : 1;
  if (casa) {
    const hp = r.en(2.35, 2.65), h = y0 + hp * p, tc = Math.min(r.en(.55, 1.2), f.libre - hp * p - .05), mat = r.de([M.calamina, M.calamina, M.calamina, M.tinglado, M.estuco, M.descascarado, M.estucoroto]), c0 = colorCasa(r), col = mat === M.descascarado || mat === M.estucoroto ? c0.map(v => lerp(v, .8, .45)) : c0, marco = r.si(.75) ? BL : r.de(PUERTA), dl = r() * 3;
    const lados = [[[-w, d], [w, d], w], [[w, d], [w, -d], d], [[w, -d], [-w, -d], w], [[-w, -d], [-w, d], d]], tr = r.si(.5) ? M.zinc : M.oxido, plano = r.si(.3), o = .28;
    lados.forEach(([A, B, m], k) => { G.q(P(A[0], y0, A[1]), P(B[0], y0, B[1]), P(B[0], h, B[1]), P(A[0], h, A[1]), mat, k & 1 ? col.map(v => v * .88) : col, { ao: [.6, .6, .95, .95], du: dl }); const fx = [0, 1, 0, -1][k], fz = [1, 0, -1, 0][k], nn = Math.max(1, Math.floor(m * 2 / 2.1)), dx = (B[0] - A[0]) / (m * 2), dz = (B[1] - A[1]) / (m * 2), S = (i, y, e) => P(A[0] + dx * i + fx * e, y, A[1] + dz * i + fz * e);
      const hueco = (i, y, hx, hy, capa, c, m_) => { G.q(S(i - hx - m_, y - m_, .02), S(i + hx + m_, y - m_, .02), S(i + hx + m_, y + hy + m_, .02), S(i - hx - m_, y + hy + m_, .02), M.pintura, marco); G.q(S(i - hx, y, .035), S(i + hx, y, .035), S(i + hx, y + hy, .035), S(i - hx, y + hy, .035), capa, c); if (capa === M.vidrio) { G.q(S(i - .025, y, .045), S(i + .025, y, .045), S(i + .025, y + hy, .045), S(i - .025, y + hy, .045), M.pintura, marco); G.q(S(i - hx, y + hy * .6, .045), S(i + hx, y + hy * .6, .045), S(i + hx, y + hy * .6 + .045, .045), S(i - hx, y + hy * .6 + .045, .045), M.pintura, marco); } };
      const pu = k === 0 ? r.ent(0, nn - 1) : -1; for (let j = 0; j < p; j++) for (let i = 0; i < nn; i++) { const t = m * 2 * (i + .5) / nn, y = y0 + j * hp; if (!j && i === pu) hueco(t, y + .04, .42, 1.95, M.tabla, r.de(PUERTA).map(v => v * 1.8 + .05), .07); else if (r.si(.82)) hueco(t, y + .85, .42, 1.1, M.vidrio, B1, .07); } });
    if (plano) { G.q(P(-w - .1, h + .06, d + .15), P(w + .1, h + .06, d + .15), P(w + .1, h + tc * .6, -d - .1), P(-w - .1, h + tc * .6, -d - .1), tr, B1, { gira: 1 }); for (const e of [-1, 1]) G.tri(P(e * w, h, e * d), P(e * w, h, -e * d), P(e * w, h + tc * .58, -d), mat, col); G.q(P(w, h, -d), P(-w, h, -d), P(-w, h + tc * .58, -d), P(w, h + tc * .58, -d), mat, col); }
    else { G.q(P(-w - .12, h - .06, d + o), P(w + .12, h - .06, d + o), P(w + .12, h + tc, 0), P(-w - .12, h + tc, 0), tr, B1, { gira: 1 }); G.q(P(w + .12, h - .06, -d - o), P(-w - .12, h - .06, -d - o), P(-w - .12, h + tc, 0), P(w + .12, h + tc, 0), tr, B1, { gira: 1 }); G.tri(P(w, h - .02, d), P(w, h - .02, -d), P(w, h + tc - .03, 0), mat, col); G.tri(P(-w, h - .02, -d), P(-w, h - .02, d), P(-w, h + tc - .03, 0), mat, col); caja(0, h + tc, 0, w + .14, .035, .1, M.zinc, GR); }
    if (r.si(.4)) { const i = r.en(-w * .6, w * .6), e = Math.min(1.1, f.libre - hp * p - .1); if (e > .5) G.tubo(P(i, h, d * .5), P(i, h + e, d * .5), .07, M.zinc, GR, 6); } if (plano && f.libre - hp * p > 1.7 && r.si(.5)) G.cil(P(r.en(-w * .4, w * .4), h + .95, -d * .3), UP, .45, 1, M.pintura, r.si(.5) ? AZUL : lin('#26282b'), 12);
  } else patio(G, H, r, P, caja, f);
  // orilla del patio: baranda o reja baja
  if (f.libre > 1.2) { const c = r.de([M.tablavieja, M.calamina, 0, 0]), k = colorCasa(r), al = Math.min(1.05, f.libre - .1); if (c) { const e = r.signo(); G.q(P(e * a, y0, e * b), P(e * a, y0, -e * b), P(e * a, y0 + al, -e * b), P(e * a, y0 + al, e * b), c, c === M.calamina ? k : B1); G.q(P(e * (a - .05), y0, -e * b), P(e * (a - .05), y0, e * b), P(e * (a - .05), y0 + al, e * b), P(e * (a - .05), y0 + al, -e * b), c, c === M.calamina ? k : B1); } else if (f.cerca) for (const [u, v] of [[-a + .06, a - .06]]) { for (let i = 0; i <= 4; i++) G.tubo(P(lerp(u, v, i / 4), y0, b - .06), P(lerp(u, v, i / 4), y0 + al * .85, b - .06), .022, M.pintura, AZUL, 4); G.tubo(P(u, y0 + al * .85, b - .06), P(v, y0 + al * .85, b - .06), .025, M.pintura, AZUL, 5); } }
  if (f.cerca && r.si(.5)) planta(H, r, P(r.signo() * (a - .22), y0 + .22, r.signo() * (b - .2)), .34, 1);
}
function patio(G, H, r, P, caja, f) {
  const { w, d, y0 } = f; if (f.libre > 2 && r.si(.75)) { const y = y0 + 1.75, A = P(-w * .8, y, 0), B = P(w * .8, y, 0); for (const e of [A, B]) G.tubo([e[0], y0, e[2]], [e[0], y + .08, e[2]], .04, M.tablavieja, B1, 6); ropa(H, r, A, B, undefined, .9); }
  if (f.libre > .9) for (let k = r.ent(1, 3); k--;) { const i = r.en(-w, w) * .8, j = r.signo() * d * .75, t = r.ent(0, 3); if (t === 0) G.cil(P(i, y0 + .42, j), UP, .29, .84, M.pintura, r.de([AZUL, lin('#c4553a'), OSC]), 12); else if (t === 1) for (let m = 0; m < 3; m++) caja(i, y0 + .1 + m * .2, j, .5 - m * .08, .09, .24, M.tablavieja, B1); else if (t === 2) { caja(i, y0 + .42, j, .45, .04, .3, M.tabla, B1); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) caja(i + u * .38, y0 + .2, j + v * .24, .03, .2, .03, M.tablavieja, B1); } else planta(H, r, P(i, y0 + .24, j), .4, 1); }
}

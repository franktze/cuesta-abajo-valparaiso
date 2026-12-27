// Casas porteñas: calamina, tinglado y estuco, ventanas con marco, miradores, balcones, techos de zinc
import { azar, M, lin, clamp, lerp } from './base.js';
import { MUR, mural } from './material.js';
const COL = ['#c9553c', '#d8a63a', '#3f7f8f', '#8fc4ae', '#d98ba0', '#d9793a', '#e6dcc4', '#b7c8d2', '#dcc067', '#7fa35c', '#5d6fa3', '#a94a5c', '#e9e2d3', '#4f9a94', '#c98f6b', '#8d6fa0'].map(lin);
const PUERTA = ['#7a2418', '#1d4a5c', '#2f5a36', '#4a2f1c', '#c7962c', '#6b2b4a', '#e8e0cc'].map(lin), BL = lin('#ece7da'), GR = lin('#7d7a74'), OSC = lin('#2b2723'), B1 = [1, 1, 1];
const UP = [0, 1, 0];
export const colorCasa = r => r.de(COL);
// f: {A,B: puntos de la calle (izq→der mirando la casa), n: normal hacia la calle, ya, yb: suelo en A y B, prof, pisos, angosto}
export function casa(G, r, f) {
  const { A, B, n } = f, w = Math.hypot(B[0] - A[0], B[2] - A[2]), E = [(B[0] - A[0]) / w, 0, (B[2] - A[2]) / w];
  const P = (x, y, d) => [A[0] + E[0] * x + n[0] * d, y, A[2] + E[2] * x + n[2] * d]; const suelo = x => lerp(f.ya, f.yb, x / w);
  const ymin = Math.min(f.ya, f.yb), y0 = Math.max(f.ya, f.yb) + .12, hp = r.en(2.75, 3.15), H = y0 + hp * f.pisos, prof = f.prof;
  const re = azar(Math.floor(Math.abs(A[0] * 97 + A[2] * 53) * 10) + 1), mat = f.mural ? M.estuco : r.de([M.calamina, M.calamina, M.calamina, M.tinglado, M.estuco, M.estuco, M.descascarado, M.estucoroto]);
  let col = colorCasa(r); if (f.mural) col = col.map((c, i) => c * .25 + [.72, .66, .55][i] * .75); if (mat === M.descascarado || mat === M.estucoroto) col = col.map(c => lerp(c, .8, .45)); const col2 = r.si(.35) ? colorCasa(r) : col, marco = r.si(.75) ? BL : r.de(PUERTA);
  const baja = r.si(.4) && !f.mural ? r.de([M.estuco, M.ladrillo, M.descascarado]) : mat, cb = baja === M.ladrillo ? B1 : col2, mid = y0 + hp;
  const caja = (x, y, d, hx, hy, hz, capa, c, o) => G.caja(P(x, y, d), E, UP, n, hx, hy, hz, capa, c, o);
  // zócalo que sigue la pendiente y muros
  const zo = r.si(.5) ? M.piedra : M.hormigon, zc = zo === M.piedra ? B1 : r.de([GR, col2.map(c => c * .5 + .3), B1]); const zh = .55;
  G.q(P(0, f.ya - .3, .05), P(w, f.yb - .3, .05), P(w, y0 + zh, .05), P(0, y0 + zh, .05), zo, zc, { ao: [.42, .42, .9, .9] }); G.q(P(0, y0 + zh, .05), P(w, y0 + zh, .05), P(w, y0 + zh, 0), P(0, y0 + zh, 0), M.hormigon, GR);
  G.q(P(0, y0 + zh, 0), P(w, y0 + zh, 0), P(w, mid, 0), P(0, mid, 0), baja, cb, { ao: [.75, .75, 1, 1], du: r() * 3 }); G.q(P(0, mid, 0), P(w, mid, 0), P(w, H, 0), P(0, H, 0), mat, col, { ao: [1, 1, .8, .8], du: r() * 3 });
  // costados y espalda
  for (const x of [0, w]) { const yh = ymin - (f.hondo || 1), a = x ? P(w, yh, 0) : P(0, yh, -prof), b = x ? P(w, yh, -prof) : P(0, yh, 0); const t = q => [q[0], H, q[2]]; G.q(a, b, t(b), t(a), r.si(.5) ? M.calamina : mat, col.map(c => c * .85), { ao: [.5, .5, .95, .95] }); }
  G.q(P(w, ymin - 6, -prof), P(0, ymin - 6, -prof), P(0, H, -prof), P(w, H, -prof), re.de([M.oxido, M.calamina, mat, M.tinglado]), re.si(.4) ? B1 : col.map(c => c * .9), { ao: [.5, .5, 1, 1] });
  // la espalda también se ve desde arriba: ventanas chicas, bajadas de agua y remiendos
  { const m = Math.max(1, Math.floor(w / 2.4)), Q = (x, y, d) => P(w - x, y, -prof - d), van = (x, y, vw, vh) => { G.q(Q(x - vw - .07, y - .07, .02), Q(x + vw + .07, y - .07, .02), Q(x + vw + .07, y + vh + .07, .02), Q(x - vw - .07, y + vh + .07, .02), M.pintura, marco); G.q(Q(x - vw, y, .04), Q(x + vw, y, .04), Q(x + vw, y + vh, .04), Q(x - vw, y + vh, .04), M.vidrio, B1); G.q(Q(x - .03, y, .05), Q(x + .03, y, .05), Q(x + .03, y + vh, .05), Q(x - .03, y + vh, .05), M.pintura, marco); }; for (let p = 0; p < f.pisos; p++) for (let i = 0; i < m; i++) if (re.si(.7)) van(w * (i + .5) / m, y0 + p * hp + .95, re.en(.35, .5), re.en(.8, 1.15)); if (re.si(.6)) G.tubo(Q(.25, ymin - 2, .07), Q(.25, H, .07), .045, M.pintura, GR, 5); if (re.si(.5)) { const x = re.en(1, w - 1), y = re.en(ymin, mid); G.q(Q(x - .7, y, .015), Q(x + .7, y, .015), Q(x + .7, y + 1.1, .015), Q(x - .7, y + 1.1, .015), M.zinc, B1); } }
  // cornisa y techo
  const tipo = r(); caja(w / 2, H - .06, .13, w / 2 + .02, .09, .16, M.pintura, marco); if (r.si(.5)) caja(w / 2, mid, .05, w / 2, .06, .07, M.pintura, marco);
  const techo = r.si(.5) ? M.zinc : M.oxido;
  if (tipo < .55) { const c = r.en(.9, 1.7), o = .32; G.q(P(-.05, H - .02, o), P(w + .05, H - .02, o), P(w + .05, H + c, -prof / 2), P(-.05, H + c, -prof / 2), techo, B1, { gira: 1 }); G.q(P(w + .05, H - .02, -prof - .2), P(-.05, H - .02, -prof - .2), P(-.05, H + c, -prof / 2), P(w + .05, H + c, -prof / 2), techo, B1, { gira: 1 }); G.tri(P(w, H - .05, 0), P(w, H - .05, -prof), P(w, H + c - .04, -prof / 2), mat, col); G.tri(P(0, H - .05, -prof), P(0, H - .05, 0), P(0, H + c - .04, -prof / 2), mat, col); caja(w / 2, H - .1, o, w / 2 + .05, .055, .05, M.zinc, GR); }
  else { const c = r.en(.3, .8); G.q(P(0, H, 0), P(w, H, 0), P(w, H + c, 0), P(0, H + c, 0), mat, col); caja(w / 2, H + c, -.03, w / 2 + .04, .07, .12, M.pintura, marco); G.q(P(w, H, -.16), P(0, H, -.16), P(0, H + c, -.16), P(w, H + c, -.16), mat, col); G.q(P(0, H + .05, 0), P(w, H + .05, 0), P(w, H + .25, -prof), P(0, H + .25, -prof), techo, B1, { gira: 1 }); if (r.si(.3)) { const x = r.en(1, w - 1); G.cil(P(x, H + 1.5, -prof * .5), UP, .55, 1.3, M.pintura, lin('#26282b'), 12); caja(x, H + .55, -prof * .5, .5, .3, .5, M.tablavieja, B1); } }
  if (r.si(.45)) { const x = r.en(.6, w - .6); G.tubo(P(x, H, -prof * .3), P(x, H + 1.9, -prof * .3), .07, M.zinc, GR, 6); G.cil(P(x, H + 2, -prof * .3), UP, .14, .1, M.zinc, GR, 8); }
  if (r.si(.5)) { const x = r.si(.5) ? .12 : w - .12; G.tubo(P(x, suelo(x), .1), P(x, H, .1), .045, M.pintura, r.si(.5) ? GR : col, 6); }
  // huecos: ventanas y puertas
  const nv = Math.max(1, Math.floor((w - .5) / r.en(1.55, 2))), pa = w / nv, estilo = r.ent(0, 2);
  const ventana = (x, y, vw, vh, d = 0) => {
    G.q(P(x - vw / 2, y, d + .015), P(x + vw / 2, y, d + .015), P(x + vw / 2, y + vh, d + .015), P(x - vw / 2, y + vh, d + .015), M.vidrio, B1); const m = .055;
    for (const e of [-1, 1]) caja(x + e * (vw / 2 + m * .4), y + vh / 2, d + .035, m, vh / 2 + m, .045, M.pintura, marco, { sin: 'b' }); caja(x, y + vh + m * .4, d + .045, vw / 2 + m, m, .06, M.pintura, marco, { sin: 'b' }); caja(x, y - m * .4, d + .07, vw / 2 + m * 1.7, m * .7, .09, M.pintura, marco, { sin: 'b' });
    if (estilo < 2) caja(x, y + vh / 2, d + .025, .022, vh / 2, .022, M.pintura, marco, { sin: 'btd' }); if (estilo > 0) caja(x, y + vh * .62, d + .025, vw / 2, .02, .022, M.pintura, marco, { sin: 'blr' });
  };
  const local = f.pisos > 1 && !f.angosto && !f.mural && r.si(.3), xp = r.ent(0, nv - 1), mirador = !f.angosto && f.pisos > 1 && r.si(.4) ? r.ent(0, nv - 1) : -1, balcon = f.pisos > 1 && r.si(.4) ? r.ent(0, nv - 1) : -1;
  if (f.mural) { const mh = Math.min(hp * f.pisos - .5, r.en(2.6, 3.4)), mw = Math.min(w - .3, mh * 2.4), x = w / 2; G.q(P(x - mw / 2, y0 + zh + .05, .02), P(x + mw / 2, y0 + zh + .05, .02), P(x + mw / 2, y0 + zh + mh, .02), P(x - mw / 2, y0 + zh + mh, .02), M.mural + mural(r), B1, { uv: [.01, .98, .99, .98, .99, .02, .01, .02], ao: [.8, .8, 1, 1] }); }
  for (let p = 0; p < f.pisos; p++) for (let i = 0; i < nv; i++) {
    const x = pa * (i + .5), yb = y0 + p * hp;
    if (f.mural && p < 2 && yb < y0 + zh + 3) continue;
    if (p === 0) {
      if (local) { if (i === 0) { const a = .35, b = w - .35, s0 = Math.max(suelo(a), suelo(b)); G.q(P(a, s0 + .02, .07), P(b, s0 + .02, .07), P(b, y0 + 2.35, .07), P(a, y0 + 2.35, .07), M.cortina, r.de([B1, col2, GR]), { ao: [.6, .6, 1, 1] }); const k = r.ent(0, 7); caja(w / 2, y0 + 2.62, .1, (b - a) / 2, .24, .06, M.pintura, OSC); G.q(P(a, y0 + 2.4, .17), P(b, y0 + 2.4, .17), P(b, y0 + 2.85, .17), P(a, y0 + 2.85, .17), M.mural + MUR.letreros, B1, { uv: [0, (k + .97) / 8, 1, (k + .97) / 8, 1, (k + .03) / 8, 0, (k + .03) / 8] }); if (r.si(.6)) { const t = colorCasa(r); G.q(P(a, y0 + 2.05, 1), P(b, y0 + 2.05, 1), P(b, y0 + 2.4, .15), P(a, y0 + 2.4, .15), M.tela, t, { extra: 12 }); G.q(P(b, y0 + 2.04, 1), P(a, y0 + 2.04, 1), P(a, y0 + 2.39, .15), P(b, y0 + 2.39, .15), M.tela, t, { extra: 12, ao: [.5, .5, .4, .4] }); } } continue; }
      if (i === xp) { const s = suelo(x), hx = .46, y1 = Math.max(s + .15, y0 - .1), c = r.de(PUERTA); caja(x, y1 + 1.05, .03, hx, 1.05, .04, M.tabla, c.map(q => q * 1.8 + .05)); for (const e of [-1, 1]) caja(x + e * (hx + .05), y1 + 1.12, .06, .06, 1.15, .07, M.pintura, marco); caja(x, y1 + 2.2, .06, hx + .11, .07, .08, M.pintura, marco); caja(x + hx - .1, y1 + 1, .09, .02, .05, .02, M.metal, lin('#c9a24a')); const k = Math.min(3, Math.ceil((y1 - s) / .2)); if (!f.angosto) for (let j = 0; j < k; j++) caja(x, lerp(s, y1, (j + .5) / k) - .15, .12 + (k - j) * .12, hx + .15, .16, .12 + (k - j) * .12, M.hormigon, B1); if (r.si(.5)) G.q(P(x - .4, y1 + 2.32, .02), P(x + .4, y1 + 2.32, .02), P(x + .4, y1 + 2.62, .02), P(x - .4, y1 + 2.62, .02), M.vidrio, B1); continue; }
      if (r.si(.22)) continue; ventana(x, y0 + 1.02, Math.min(.95, pa * .55), 1.35);
      if (r.si(.35)) { const vw = Math.min(.95, pa * .55); for (let k = 0; k <= 5; k++) caja(x - vw / 2 + vw * k / 5, y0 + 1.7, .15, .011, .7, .011, M.metal, OSC); for (const yy of [1.1, 1.7, 2.3]) caja(x, y0 + yy, .15, vw / 2, .012, .012, M.metal, OSC); }
      continue;
    }
    if (i === mirador && p >= 1) { const d = .72, bw = Math.min(pa * .92, 2.1) / 2; caja(x, yb + hp / 2 - .1, d / 2, bw, hp / 2 - .05, d / 2, mat, col2, { sin: 'b' }); ventana(x, yb + .75, bw * 1.5, 1.5, d); caja(x, yb + hp - .15, d / 2, bw + .1, .07, d / 2 + .1, M.pintura, marco); caja(x, yb + .02, d / 2, bw + .06, .08, d / 2 + .06, M.pintura, marco); for (const e of [-1, 1]) { const g = (dd, y) => P(x + e * (bw + .015), y, dd); const v = e > 0 ? [g(d - .1, yb + .8), g(.1, yb + .8), g(.1, yb + 2.2), g(d - .1, yb + 2.2)] : [g(.1, yb + .8), g(d - .1, yb + .8), g(d - .1, yb + 2.2), g(.1, yb + 2.2)]; G.q(...v, M.vidrio, B1); } continue; }
    if (i === balcon && p === 1) { const d = f.angosto ? .4 : .75, bw = Math.min(pa * .95, 2.2) / 2; caja(x, yb + .02, d / 2, bw, .06, d / 2, M.tablavieja, B1); ventana(x, yb + .12, .95, 2.05); caja(x, yb + .98, d, bw, .025, .025, M.metal, OSC); const nb = Math.round(bw * 2 / .16); for (let k = 0; k <= nb; k++) caja(x - bw + bw * 2 * k / nb, yb + .53, d, .009, .45, .009, M.metal, OSC, { sin: 'btd' }); for (const e of [-1, 1]) { caja(x + e * bw, yb + .98, d / 2, .02, .02, d / 2, M.metal, OSC); G.tubo(P(x + e * bw * .8, yb - .5, .02), P(x + e * bw * .8, yb - .03, d * .9), .02, M.metal, OSC, 4); } if (r.si(.6)) planta(G, r, P(x + bw * .5, yb + .2, d * .6), .28); continue; }
    if (r.si(.08)) continue; ventana(x, yb + .72, Math.min(1.05, pa * .58), r.en(1.35, 1.6));
    if (r.si(.12)) { const y = yb + .5; caja(x, y + .1, .2, .38, .12, .14, M.tablavieja, B1); planta(G, r, P(x, y + .32, .2), .3, 1); }
  }
  // ropa tendida en la fachada, rayados, medidores y buganvilias
  if (f.pisos > 1 && r.si(.4)) ropa(G, r, P(.4, mid + .55, .42), P(w - .4, mid + .55, .42), [E[0], 0, E[2]], .8);
  if (r.si(.35) && !f.mural) { const kk = r.ent(0, 7), k = kk % 4, gw = Math.min(w * .7, r.en(1.6, 2.6)), x = r.en(gw / 2 + .1, w - gw / 2 - .1), y = y0 - .05, u = (k % 2) * .5, v = (k >> 1) * .5; G.q(P(x - gw / 2, y, .062), P(x + gw / 2, y, .062), P(x + gw / 2, y + gw * .62, .062), P(x - gw / 2, y + gw * .62, .062), M.mural + (kk > 3 ? MUR.rayados2 : MUR.rayados), B1, { uv: [u, v + .4, u + .5, v + .4, u + .5, v + .1, u, v + .1] }); }
  if (r.si(.4)) { const x = r.en(.3, w - .3); caja(x, Math.max(y0, suelo(x)) + 1.5, .08, .16, .22, .08, M.metalviejo, B1); G.tubo(P(x, Math.max(y0, suelo(x)) + 1.7, .06), P(x, H - .1, .06), .014, M.goma, OSC, 4); }
  if (r.si(.16)) { const x = r.en(.8, w - .8), c = lin(r.de(['#c2307a', '#d8532a', '#b03a8a'])); for (let k = 0; k < 420; k++) { const y = lerp(suelo(x) + .3, H - .4, Math.pow(r(), .7)), a = (y - y0) / (H - y0); hoja(G, r, P(x + (r() + r() - 1) * (.35 + a * 1.25), y, .06 + r() * .32), .055 + r() * .05, r.si(.6) ? c : VERDES[k % 4], 110); } G.tubo(P(x, suelo(x), .12), P(x + .2, H - .8, .1), .04, M.tablavieja, B1, 5); }
}
export const VERDES = ['#3f5a2a', '#55702f', '#2f4a28', '#6b7f3a'].map(lin);
export function hoja(G, r, p, t, c, viento = 160) { const a = r() * 6.28, b = (r() - .5) * 2.2, ca = Math.cos(a) * t, sa = Math.sin(a) * t, cb = Math.cos(b) * t, sb = Math.sin(b) * t; const X = [ca, sb * .4, sa], Y = [-sa * sb / t * .6, cb, ca * sb / t * .6]; const q = (i, j) => [p[0] + X[0] * i + Y[0] * j, p[1] + X[1] * i + Y[1] * j, p[2] + X[2] * i + Y[2] * j]; const d = .8 + r() * .5; G.q(q(-.55, 0), q(0, -.85), q(.55, 0), q(0, .85), M.hoja, [c[0] * d, c[1] * d, c[2] * d], { extra: viento, uv: [r() * 9, 0, r() * 9 + .7, .5, r() * 9 + .3, 1, r() * 9, .7], ao: [.8, .65, .8, 1] }); }
export function planta(G, r, p, t, flor) { G.cil([p[0], p[1] - .12, p[2]], UP, t * .45, t * .7, M.ladrillo, [1, .8, .7], 8); const c = lin(r.de(['#d2352f', '#e3a21d', '#d65b95'])); for (let k = 0; k < 34; k++) hoja(G, r, [p[0] + (r() - .5) * t * 1.6, p[1] + r() * t * 1.5, p[2] + (r() - .5) * t * 1.3], .06, flor && r.si(.4) ? c : VERDES[k % 4], 60); }
const ROPA = ['#e8e4da', '#c23b33', '#2f5f8f', '#e0b23c', '#e9e6df', '#5f8f5a', '#25272c', '#d88aa5', '#f0ede4', '#4f7fa8'].map(lin);
export function ropa(G, r, a, b, E, largo = 1) {
  G.cable(a, b, .1, .008, 5, [.5, .5, .48]); const L = Math.hypot(b[0] - a[0], b[2] - a[2]); const X = [(b[0] - a[0]) / L, 0, (b[2] - a[2]) / L]; let x = .25;
  while (x < L - .5) { const t = r.ent(0, 3), w = [.5, .42, .75, .3][t] * r.en(.9, 1.15), h = [.62, .85, .95, .4][t] * largo, m = (x + w / 2) / L, y = lerp(a[1], b[1], m) - .4 * m * (1 - m), c = r.de(ROPA); const p = (i, j) => [a[0] + X[0] * i, y + j, a[2] + X[2] * i];
    const pano = (i0, i1, j0, j1, e0 = 0) => { for (const f of [0, 1]) { const i = f ? i1 : i0, k = f ? i0 : i1; const n = G.q(p(x + i, j0), p(x + k, j0), p(x + k, j1), p(x + i, j1), M.tela, c, { ao: [1, 1, .9, .9] }); G.L[n * 4 + 1] = G.L[n * 4 + 5] = 230; G.L[n * 4 + 9] = G.L[n * 4 + 13] = e0; } };
    if (t === 0) { pano(0, w, -h, 0); pano(-.14, 0, -.28, -.02); pano(w, w + .14, -.28, -.02); } else if (t === 1) { pano(0, w * .46, -h, -.12, 40); pano(w * .54, w, -h, -.12, 40); pano(0, w, -.14, 0); } else pano(0, w, -h, 0); x += w + r.en(.12, .5); }
}

// El puerto y el plan que se ven desde los cerros: barcos a la gira, muelle con contenedores y grúas, edificios antiguos junto al mar.
import { lin, M } from './base.js';
const UP = [0, 1, 0], EX = [1, 0, 0], EZ = [0, 0, 1], B1 = [1, 1, 1], BL = lin('#e4e1d8'), OSC = lin('#2b2c2e');
const CONT = ['#8c2f22', '#23507a', '#b5702a', '#3c6b4e', '#7d7f80', '#a83a2c', '#2f3f66', '#c9c3b4'].map(lin);
// casco con proa afilada: costados, cubierta y la franja roja de la línea de flotación
function casco(p, X, Z, a, L, w, h, col) {
  const E = [Math.cos(a), Math.sin(a)], F = [-Math.sin(a), Math.cos(a)], P = (l, u, y) => [X + E[0] * l + F[0] * u, y, Z + E[1] * l + F[1] * u];
  const est = [[-1, .8, 0], [-.9, 1, 0], [.62, 1, 0], [.86, .62, .05], [1.04, .04, .28]], roj = lin('#6e2219');
  for (let i = 0; i < est.length - 1; i++) { const [l0, u0, s0] = est[i], [l1, u1, s1] = est[i + 1], b = l0 * L, c = l1 * L, ub = u0 * w, uc = u1 * w, hb = h * (1 + s0), hc = h * (1 + s1), fl = .82;
    for (const s of [1, -1]) for (const [y0, y1, z0, z1, k] of [[-1, 1.1, fl, fl, roj], [1.1, 0, fl, 1, col]]) { const yb = y1 || hb, yc = y1 || hc, A = P(b, s * ub * z0, y0), B = P(c, s * uc * z0, y0), C = P(c, s * uc * z1, yc), D = P(b, s * ub * z1, yb); s > 0 ? p.q(A, B, C, D, M.pintura, k) : p.q(B, A, D, C, M.pintura, k); }
    p.q(P(b, ub, hb), P(c, uc, hc), P(c, -uc, hc), P(b, -ub, hb), M.pintura, lin('#5d4438')); }
  p.q(P(-L, -.8 * w, -1), P(-L, .8 * w, -1), P(-L, .8 * w, h), P(-L, -.8 * w, h), M.pintura, col); p.q(P(-L, .8 * w, -1), P(-L, -.8 * w, -1), P(-L, -.8 * w, h), P(-L, .8 * w, h), M.pintura, col);
  return { E: [E[0], 0, E[1]], F: [F[0], 0, F[1]], P };
}
export function barco(p, r, X, Z, a, tipo) {
  const L = { cont: r.en(52, 74), granel: r.en(44, 60), armada: 38, pesca: r.en(6, 9), vela: 5 }[tipo], w = L * { cont: .155, granel: .17, armada: .11, pesca: .26, vela: .22 }[tipo], h = { cont: 7.5, granel: 6.5, armada: 4.6, pesca: 1.7, vela: 1 }[tipo];
  const col = tipo === 'armada' ? lin('#7d858a') : tipo === 'vela' ? BL : tipo === 'pesca' ? lin(r.de(['#d9a23a', '#2f6fc4', '#c4553a', '#3c7a58'])) : lin(r.de(['#6b2620', '#1f3a55', '#26292d', '#2f5243'])), { E, F, P } = casco(p, X, Z, a, L, w, h, col), caja = (l, u, y, hl, hy, hu, c, m = M.pintura, o) => p.caja(P(l, u, y), E, UP, F, hl, hy, hu, m, c, o);
  const puente = (l, alto, an) => { caja(l, 0, h + alto / 2, L * .055, alto / 2, w * an, BL); for (let y = h + 2; y < h + alto - .6; y += 2.7) caja(l, 0, y, L * .0555, .42, w * an * 1.004, OSC); caja(l, 0, h + alto + .3, L * .03, .3, w * 1.02, BL); caja(l - L * .075, 0, h + alto * .75, L * .02, alto * .3, w * .22, col); };
  if (tipo === 'cont') { puente(-L * .72, 15, .82); for (let i = 0; i < 9; i++) { const l = L * (-.56 + i * .135); if (l > L * .7) break; const n = r.ent(2, 4) - (i > 7 ? 1 : 0), an = l > L * .55 ? .62 : .92; for (let k = 0; k < n; k++) for (const u of [-1, 0, 1]) caja(l, u * w * an * .64, h + 1.4 + k * 2.65, L * .06, 1.28, w * an * .305, r.de(CONT)); } }
  else if (tipo === 'granel') { puente(-L * .76, 13, .8); for (let i = 0; i < 5; i++) { const l = L * (-.5 + i * .25); caja(l, 0, h + .7, L * .085, .7, w * .6, lin('#6f7a72')); if (i < 4) { const b = P(l + L * .125, 0, h), t = P(l + L * .125, 0, h + 12); p.tubo(b, t, .75, M.pintura, lin('#c9b27a'), 6); p.tubo(t, P(l - L * .06, w * .3, h + 9), .35, M.pintura, lin('#c9b27a'), 5); } } }
  else if (tipo === 'armada') { caja(-L * .1, 0, h + 2.2, L * .34, 2.2, w * .72, col); caja(L * .12, 0, h + 6, L * .1, 2, w * .55, col); caja(L * .12, 0, h + 6.6, L * .101, .4, w * .555, OSC); caja(-L * .22, 0, h + 5.8, L * .06, 1.6, w * .4, col); p.tubo(P(L * .04, 0, h + 7), P(L * .02, 0, h + 19), .4, M.pintura, col, 5, .15); p.tubo(P(L * .03, -w * .6, h + 14), P(L * .03, w * .6, h + 14), .16, M.pintura, col, 4); caja(L * .55, 0, h + 1, L * .05, 1, w * .3, col); p.tubo(P(L * .57, 0, h + 1.5), P(L * .72, 0, h + 2.3), .2, M.pintura, col, 5); }
  else if (tipo === 'pesca') { caja(-L * .3, 0, h + 1.2, L * .2, 1.2, w * .6, BL); caja(-L * .3, 0, h + 1.6, L * .202, .35, w * .605, OSC); p.tubo(P(L * .1, 0, h), P(L * .1, 0, h + 5), .09, M.pintura, OSC, 4); }
  else { const t = P(L * .12, 0, h + 13); p.tubo(P(L * .12, 0, h), t, .1, M.pintura, OSC, 4); const vela = (l0, l1, y1) => { const A = P(l0, 0, h + .8), B = P(l1, .5, h + .8), C = P(L * .11, 0, y1); p.tri(A, B, C, M.pintura, BL); p.tri(B, A, C, M.pintura, BL); }; vela(L * .1, -L * .8, h + 12.6); vela(L * .15, L * .95, h + 10); }
}
export function puerto({ R, p, r, alto, techo, terr, junto, xm }) {
  const { zE, zS, xE } = R, lp = xE > xm ? -1 : 1, costa = x => zS - (x - xE) ** 2 / 1100, usa = [];
  // muelle de carga: explanada de hormigón, pilas de contenedores y un barco atracado bajo las grúas
  for (let i = 0; i < 11; i++) { const X = xE + lp * (92 + i * 16), Z = costa(X); p.caja([X, -1.6, Z - 12], EX, UP, EZ, 8.4, 3.4, 24, M.hormigon, [.8, .8, .78]); if (i % 2 === 0 && i < 10) for (let f = 0; f < 3; f++) { const n = r.ent(1, 4); for (let k = 0; k < n; k++) p.caja([X + 6.5 * lp, 3.1 + k * 2.6, Z + 6 - f * 2.9 - 8 * (f > 1)], EX, UP, EZ, 6, 1.29, 1.2, M.pintura, r.de(CONT)); } }
  { const X = xE + lp * 165; barco(p, r, X, costa(X) - 48, lp > 0 ? 0 : Math.PI, 'cont'); }
  // barcos a la gira, todos aproados al mismo viento y sin encimarse
  const viento = r.en(-.5, .5) + 1.2, pon = (t, x0, x1, d0, d1) => { for (let i = 0; i < 24; i++) { const X = xE + r.en(x0, x1), Z = zE - r.en(d0, d1), m = t === 'vela' || t === 'pesca' ? 26 : 120; if (usa.some(u => Math.hypot(u[0] - X, u[1] - Z) < Math.max(m, u[2])) || Math.abs(X - xE) < 30 && Z > zE - 260) continue; usa.push([X, Z, m]); barco(p, r, X, Z, viento + r.en(-.12, .12), t); return; } };
  for (const t of ['cont', 'granel', 'granel', 'cont', 'granel']) pon(t, -640, 640, 420, 1500); pon('armada', 60 * lp, 420 * lp, 300, 620); pon('armada', 60 * lp, 460 * lp, 420, 800); for (let i = 0; i < 7; i++) pon('vela', -330, 330, 130, 520); for (let i = 0; i < 9; i++) pon('pesca', -260, 260, 90, 330);
  // el plan: edificios antiguos de fachada continua, alguno moderno, y la torre del reloj; nunca tapan una vista
  let reloj = 0; for (let i = 0, n = 0; i < 170 && n < 15; i++) {
    const X = xE + r.signo() * r.en(74, 235), Z = costa(X) + r.en(16, 62), hw = r.en(6, 10.5), hd = r.en(5, 7), pts = [[0, 0], [-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [X + a * hw, Z + b * hd]); const [s, d] = R.cerca(X, Z); if (d < R.hw(s) + R.sw(s) + 16 || junto(X, Z, 14) || R.enCruce(X, Z, 13) || terr.choca(X, Z, 1, 0, hw + 1, hd + 1)) continue;
    const ys = pts.map(q => alto(...q)), lo = Math.min(...ys), hi = Math.max(...ys); if (lo < 1.1 || hi - lo > 5) continue; const libre = Math.min(...pts.map(q => techo(...q))) - hi - 1; if (libre < 11) continue; n++;
    const mod = n % 4 === 0, pi = Math.min(mod ? r.ent(7, 11) : r.ent(3, 5), Math.floor(libre / 3.4)), h = pi * 3.4, c = lin(mod ? r.de(['#c9c4b8', '#b9b2a2', '#a9b0b3']) : r.de(['#c8b48c', '#a8835f', '#8fa0a6', '#b9785a', '#d0c6ae', '#7f8f86', '#b8a070'])), y0 = lo - 1, hy = (hi + h - y0) / 2, nx = Math.round(hw * 2 / 7), nz = Math.max(1, Math.round(hd * 2 / 7)), fy = hy * 2 / 3.4;
    const cara = (A, B, m) => p.q(A, B, [B[0], hi + h, B[2]], [A[0], hi + h, A[2]], M.casita, c, { uv: [0, pi - fy, m, pi - fy, m, pi, 0, pi] }), a = [X - hw, y0, Z + hd], b = [X + hw, y0, Z + hd], e = [X + hw, y0, Z - hd], f = [X - hw, y0, Z - hd]; cara(a, b, nx); cara(b, e, nz); cara(e, f, nx); cara(f, a, nz);
    p.caja([X, hi + h + .35, Z], EX, UP, EZ, hw + .45, .35, hd + .45, M.hormigon, mod ? B1 : BL); if (!mod) { p.caja([X, hi + 3.5, Z], EX, UP, EZ, hw + .22, .16, hd + .22, M.pintura, BL); if (pi > 3 && r.si(.6)) p.caja([X, hi + h + 1.5, Z], EX, UP, EZ, hw * .9, 1, hd * .85, M.zinc, lin('#6f7478')); } else { p.caja([X, hi + h + 1.9, Z], EX, UP, EZ, 2.2, 1.5, 2, M.hormigon, B1); }
    if (!mod && !reloj && libre > h + 12) { reloj = 1; const y = hi + h; p.caja([X, y + 3.4, Z], EX, UP, EZ, 1.9, 3.4, 1.9, M.estuco, c); for (const N of [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]]) { p.cil([X + N[0] * 1.95, y + 4.8, Z + N[2] * 1.95], N, 1.25, .1, M.pintura, OSC, 16, M.pintura, BL); } p.caja([X, y + 7, Z], EX, UP, EZ, 2.3, .22, 2.3, M.pintura, BL); p.tubo([X, y + 7.1, Z], [X, y + 10.6, Z], 1.7, M.zinc, lin('#6f7a78'), 10, .25); p.tubo([X, y + 10.4, Z], [X, y + 12.4, Z], .1, M.metal, OSC, 5, .03); }
    terr.pon(X, Z, 1, 0, hw + .6, hd + .6);
  }
  return usa.length;
}


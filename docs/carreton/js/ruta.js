// La bajada: cada partida arma una ruta distinta desde una semilla. Los nombres son inventados.
import { azar, clamp, lerp, suave, ruido, M } from './base.js';
const LUGARES = ['de los Gatos', 'del Farol', 'de los Volantines', 'del Organillero', 'de las Gaviotas', 'de los Pintores', 'del Ancla', 'del Tendedero', 'del Acordeón', 'de la Neblina', 'del Remolcador', 'de los Botes', 'de la Lavandera', 'del Loro', 'del Carretonero', 'de las Tías', 'del Pescador', 'de la Banda', 'del Muelle', 'de los Cables', 'de la Ola', 'del Naranjo', 'del Zapatero', 'de la Sirena', 'del Vigía', 'de los Faroles'];
const VIA = { callejon: ['Pasaje', 'Callejón'], escalera: ['Escalera'], codo: ['Escalera'], malla: ['Pasaje'], tierra: ['Quebrada', 'Pasaje'], avenida: ['Avenida'], bajada: ['Bajada', 'Subida'], curva: ['Curva', 'Vuelta', 'Subida'] };
// lo angosto (pasajes y escaleras) y lo ancho (calles con autos) nunca se tocan directo: siempre hay un cruce y una boca entre medio
export const ANGOSTO = new Set(['callejon', 'escalera', 'codo', 'malla', 'tierra']);
const CERROS = ['Cerro del Viento', 'Cerro de las Gaviotas', 'Cerro del Farol', 'Cerro Colorado', 'Cerro de la Neblina', 'Cerro de los Volantines', 'Cerro Mirador'];
const PLANES = ['Plaza del Puerto', 'La feria del plan', 'Plaza de los Pescadores', 'Muelle de la bahía'];
export const DIFS = [
  { id: 'suave', n: 'Suave', tramos: 8, g: .82, giro: .75, desc: 'Más corta y ancha. Pa\' agarrarle la mano.' },
  { id: 'brava', n: 'Brava', tramos: 8, g: 1, giro: 1, desc: 'La bajada normal del barrio, con todo.' },
  { id: 'extrema', n: 'Extrema', tramos: 9, g: 1.18, giro: 1.12, desc: 'Larga, parada y con más vueltas. Pa\' valientes.' }];
export const DS = .5;
// bifurcaciones: el camino se parte en una calle larga con curvas cerradas y una escalera casi recta, y los dos llegan al mismo punto.
// La escalera es una rama con su propio avance: s = LEJOS * (n + 1) + metros. R.av(s) dice a cuánto equivale en la calle.
export const TECHO = 1.95, PLAZA_T = 5.6, PIL_T = .1; // techos: medio ancho de cada techo, cuánto se abre la calle donde nace el tablón
export const LEJOS = 10000, PLAZA = 6.3, PILAR = .46;
// fr: cuánto frenan los peldaños (en CERRADAS, las tablas y el zinc): es lo que empareja el atajo con la calle, se mide con pruebas/ventaja.mjs. tablas: cuántas bifurcaciones llevan tablones y techos en vez de escalera
const HORCAS = { suave: { n: 3, tablas: 1, fr: .05, hw: 1.95, giro: 1.12, Rh: 11, l: [16, 22] }, brava: { n: 5, tablas: 3, fr: .082, hw: 1.8, giro: 1.22, Rh: 9.5, l: [20, 28] }, extrema: { n: 7, tablas: 4, fr: .1, hw: 1.65, giro: 1.26, Rh: 9, l: [22, 32] } };
// curvas cerradas de cerro: una herradura cada una. giro: cuánto se cruza la calle; Rh: qué tan cerrada; tab: medio ancho del tablón que la evita por los techos; salto: largo del hueco entre techos
const CERRADAS = { suave: { n: 2, fr: .038, tab: 1.35, baila: 1.2, guia: 1, salto: 1.8, giro: 1.12, Rh: 10.5, l: [8, 13] }, brava: { n: 4, fr: .062, tab: 1.25, baila: 1.5, guia: .85, salto: 1.8, giro: 1.24, Rh: 9, l: [9, 15] }, extrema: { n: 5, fr: .076, tab: 1.1, baila: 1.6, guia: .45, salto: 1.9, giro: 1.3, Rh: 8.3, l: [9, 16] } };
// medio ancho, vereda, piso y pendiente de cada tipo de tramo
const T = {
  rampa: { hw: 3.4, sw: 1.6, p: M.tabla, g: .3 }, cruce: { hw: 4.6, sw: 0, p: M.asfalto, g: .035 }, calle: { hw: 4.2, sw: 1.4, p: M.hormigon, g: .17 }, avenida: { hw: 6, sw: 2.2, p: M.asfalto, g: .13 }, bajada: { hw: 4, sw: 1.3, p: M.hormigon, g: .3 },
  callejon: { hw: 1.75, sw: 0, p: M.adoquin, g: .16 }, escalera: { hw: 2, sw: 0, p: M.hormigon, g: .43 }, codo: { hw: 2.3, sw: 0, p: M.hormigon, g: .36 }, tierra: { hw: 2.5, sw: .6, p: M.tierra, g: .2 },
  peralte: { hw: 3, sw: 0, p: M.tabla, g: .1 }, muro: { hw: 3.6, sw: 0, p: M.hormigon, g: .16 }, malla: { hw: 1.7, sw: 0, p: M.zinc, g: .32 }, corte: { hw: 3.9, sw: 1.2, p: M.hormigon, g: .19 }, salto: { hw: 4, sw: 1.3, p: M.adoquin, g: .16 },
  mirador: { hw: 4, sw: 1.4, p: M.adoquin, g: .12 }, bifurca: { hw: 4.2, sw: 1.3, p: M.adoquin, g: .15 }, curva: { hw: 4, sw: 1.7, p: M.adoquin, g: .135 }, meta: { hw: 6, sw: 3, p: M.adoquin, g: .03 } };
// el atajo precario de una curva cerrada: tablón de subida, techos de zinc en escalera, un tablón suelto entre dos y saltos hasta caer en la calle
export const comba = (p, t) => (p.a ? .17 : .1) * Math.sin(clamp((t - p.a) / (p.b - p.a), 0, 1) * Math.PI); // las tablas viejas están vencidas al medio
function tejados(k, yA, yB, xa, za, r) {
  const n = k.N, D = k.D, sube = 1.5, a0 = 7.5, fin = D - 5.5, cae = yA + sube - yB, m = D > 58 || cae > 13 ? 4 : 3, P = k.partes = [{ t: 'tablon', a: 0, b: a0, w: k.hw }]; // m techos: tras el primero hay un tablón; tras los demás, un salto, con el alero plano para salir volando
  const AL = .9, gt = 6.5, gs = k.gs, lt = (fin - a0 - gt - gs * (m - 2)) / m, sal = clamp(cae * .3 / (m - 1), .9, 1.8), pend = (cae - sal * (m - 1) - gt * .28) / (lt * m - AL * (m - 1)); let t = a0;
  for (let i = 0; i < m; i++) { P.push({ t: 'techo', a: t, b: t + lt, w: TECHO, alero: i > 0 }); t += lt; if (i === m - 1) break; const g = i ? gs : gt; P.push({ t: i ? 'salto' : 'tablon', a: t, b: t + g, w: i ? TECHO : k.hw - .08 }); t += g; } P.push({ t: 'patio', a: fin, b: D, w: k.hw + .1 });
  let y = yA, ip = 0; for (let i = 0; i < n; i++) { const t = Math.min(D, i * DS); while (ip < P.length - 1 && t >= P[ip].b) { ip++; if (P[ip].t === 'salto' || P[ip].t === 'patio') y -= sal; } const p = P[ip]; k.X[i] = xa + Math.sin(k.h) * i * DS; k.Z[i] = za - Math.cos(k.h) * i * DS; k.Y[i] = y; k.W[i] = p.w; const g = p.t === 'techo' ? p.alero && t > p.b - AL ? 0 : pend : p.t === 'tablon' ? (ip ? .28 : -sube / a0) : 0; k.G[i] = g; y -= g * DS; }
  // la cuenta por muestras deja un resto: se reparte parejo para que el patio quede justo a la altura de la calle
  const res = yB - k.Y[n - 1]; for (let i = 0; i < n; i++) k.Y[i] += res * clamp((i * DS - a0) / (fin - a0), 0, 1); for (const p of P) if (p.t === 'tablon') { p.o = { d: 0, v: 0, a: 0, w: 0 }; for (let i = Math.ceil(p.a / DS); i * DS < p.b; i++) k.Y[i] -= comba(p, i * DS); } k.p = pend; k.desc = []; k.salto = sal;
}
export function trazar(seed, difId = 'brava') {
  const r = azar(seed), D = DIFS.find(d => d.id === difId) || DIFS[1];
  const oblig = ['escalera', 'callejon', 'avenida', 'codo', 'corte', 'salto', 'peralte', 'calle'], extra = ['muro', 'malla', 'mirador', 'tierra', 'callejon', 'escalera', 'bajada', 'calle', 'avenida', 'corte', 'mirador', 'salto', 'codo', 'tierra'];
  let bolsa = oblig.slice(); const ex = extra.slice(); while (bolsa.length < D.tramos) bolsa.push(ex.splice(r.ent(0, ex.length - 1), 1)[0] || 'calle');
  const revuelve = l => { for (let i = l.length - 1; i > 0; i--) { const j = r.ent(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  // se alternan cuadras de calle y pasajes: calle, cruce, pasaje, cruce, otra calle…
  const duro = new Set(['escalera', 'codo', 'malla', 'bajada', 'salto', 'corte', 'peralte']);
  const an = revuelve(bolsa.filter(t => ANGOSTO.has(t))), ca = revuelve(bolsa.filter(t => !ANGOSTO.has(t))), pas = [], cua = [];
  while (an.length) { const b = [an.pop()]; if (an.length > 1 && r.si(.3)) { const j = an.findIndex(t => t !== b[0] && (!duro.has(t) || !duro.has(b[0]))); if (j >= 0) b.push(...an.splice(j, 1)); } pas.push(b); }
  for (let i = 0; i < pas.length; i++) cua.push([]); ca.forEach((t, i) => cua[i % cua.length].push(t));
  bolsa = ['rampa', r.de(['calle', 'mirador'])]; pas.forEach((p, i) => { const c = cua[i]; if (!c.length) c.push('calle'); const o = []; for (const t of c) { if (o.length && duro.has(t) && duro.has(o.at(-1))) o.push('calle'); o.push(t); } bolsa.push('cruce', ...p, 'cruce', ...o); });
  // mientras más difícil, más veces se parte el camino: va justo después de una esquina, repartidas por toda la bajada
  const HZ = HORCAS[D.id], rh = azar(seed * 13 + 9), CC = CERRADAS[D.id], rc = azar(seed * 17 + 3), HOR = ['curva', 'bifurca'];
  // reparte n tramos de un tipo por toda la bajada: reemplazan cuadras de calle común y, si faltan, se agregan entre cuadras anchas
  const reparte = (tipo, n, lejos) => { const ancha = t => t && t !== 'cruce' && !ANGOSTO.has(t); for (let k = 0; k < n; k++) { const quiere = 2 + (k + .5) / n * (bolsa.length - 2); let mejor = -1, mc = 1e9, mete = 0; for (let i = 2; i <= bolsa.length; i++) { const t = bolsa[i], a = bolsa[i - 1], d = Math.abs(i - quiere); if (['calle', 'mirador', 'bajada'].includes(t) && !lejos.includes(a) && !lejos.includes(bolsa[i + 1]) && d < mc) { mc = d; mejor = i; mete = 0; } if ((ancha(a) || a === 'cruce' && !ANGOSTO.has(t)) && !lejos.includes(a) && !lejos.includes(t) && d + 2.5 < mc) { mc = d + 2.5; mejor = i; mete = 1; } } if (mejor < 0) { bolsa.push('calle', tipo); continue; } bolsa.splice(mejor, mete ? 0 : 1, tipo); } };
  reparte('bifurca', HZ.n, HOR); reparte('curva', CC.n, ['curva']);
  bolsa.push('meta');
  const usados = []; const lugar = () => { let n; do n = r.de(LUGARES); while (usados.includes(n)); usados.push(n); if (usados.length > 18) usados.shift(); return n; };
  const secs = []; let rumbo = 0, s = 0; const LIM = 1.13;
  bolsa.forEach((t, it) => {
    const antes = bolsa[it - 1], luego = bolsa[it + 1];
    const b = T[t], q = { t, hw: b.hw, sw: b.sw, piso: b.p, g: b.g * (t === 'meta' ? 1 : D.g) * (t === 'meta' ? 1 : r.en(.88, 1.14)), n: r.de(VIA[t] || ['Calle']) + ' ' + lugar(), dh: 0, R: 18, len: 60 };
    let quiere = 0;
    switch (t) {
      case 'cruce': q.len = 16; break;
      case 'rampa': q.len = 34; q.n = 'Partida'; break;
      case 'calle': q.len = r.en(55, 80); quiere = r.en(.6, 1.3); q.R = r.en(15, 22); q.piso = r.de([M.hormigon, M.adoquin, M.asfalto]); break;
      case 'avenida': q.len = r.en(85, 115); quiere = r.en(.3, .8); q.R = 34; break;
      case 'bajada': q.len = r.en(55, 75); quiere = r.en(.1, .35); q.R = 40; q.piso = r.de([M.hormigon, M.adoquin]); break;
      case 'callejon': q.len = r.en(55, 80); quiere = r.en(.7, 1.4); q.R = r.en(11, 14); q.hw = r.en(1.6, 2); break;
      case 'escalera': q.len = r.en(34, 52); quiere = r.en(0, .4); q.R = 26; q.hw = r.si(.35) ? 1.35 : r.en(1.8, 2.4); break;
      case 'codo': q.len = 34; quiere = 1.6; q.R = 7.5; break;
      case 'tierra': q.len = r.en(45, 65); quiere = r.en(.4, 1); q.R = 16; q.lomos = r.si(.6); break;
      case 'peralte': q.len = 36; quiere = 1.75; q.R = 13; break;
      case 'muro': q.len = 62; break;
      case 'malla': q.len = r.en(36, 50); quiere = .15; q.R = 40; break;
      case 'corte': q.len = 70; q.cae = r.en(2, 3); break;
      case 'salto': q.len = 58; break;
      case 'mirador': q.len = r.en(50, 70); quiere = r.en(.3, .7); q.R = 24; q.lado = r.signo(); break;
      case 'bifurca': { const f0 = clamp(rumbo, -.18, .18), L0 = Math.abs(f0 - rumbo) * 27, px = v => Math.round(v / DS) * DS, g = rumbo > .1 ? 1 : rumbo < -.1 ? -1 : rh.signo(), th = HZ.giro, l1 = px(th * 11 * 1.5), lh = px(2 * th * HZ.Rh * 1.5), lr = px(rh.en(...HZ.l)), a = px(L0 + 22);
        q.dh = f0 - rumbo; q.fa = a; q.fb = a + l1 * 2 + lr * 2 + lh; q.g_ = g; q.curvas = [[a, l1, g * th], [a + l1 + lr, lh, -2 * g * th], [a + l1 + lr * 2 + lh, l1, g * th]]; q.len = q.fb + 13; q.hor = 1; q.piso = rh.de([M.hormigon, M.adoquin]); break; }
      case 'curva': { const f0 = clamp(rumbo, -.18, .18), L0 = Math.abs(f0 - rumbo) * 27, px = v => Math.round(v / DS) * DS, g = rumbo > .1 ? 1 : rumbo < -.1 ? -1 : rc.signo(), th = CC.giro * rc.en(.94, 1.04), Rh = CC.Rh * rc.en(.95, 1.12), l1 = px(th * 10.5 * 1.5), lh = px(2 * th * Rh * 1.5), lr = px(rc.en(...CC.l)), a = px(L0 + 18);
        q.dh = f0 - rumbo; q.g_ = g; q.fa = a; q.fb = a + l1 * 2 + lr * 2 + lh; q.curvas = [[a, l1, g * th], [a + l1 + lr, lh, -2 * g * th], [a + l1 + lr * 2 + lh, l1, g * th]]; q.cerr = [[a + l1 + lr + lh / 2, lh, -g]]; q.len = q.fb + 13; q.piso = rc.de([M.adoquin, M.adoquin, M.hormigon]); break; }
      case 'meta': q.len = 106; q.n = r.de(PLANES); break;
    }
    if (quiere) { quiere *= D.giro; const sg = rumbo > .25 ? -1 : rumbo < -.25 ? 1 : r.signo(); let f = clamp(rumbo + sg * quiere, -LIM, LIM); q.dh = f - rumbo; if (t === 'codo' || t === 'peralte') q.dh = clamp(rumbo + sg * 1.9, -LIM, LIM) - rumbo; }
    if ((t === 'corte' || t === 'salto' || t === 'muro') && Math.abs(rumbo) > .5) { q.dh = clamp(rumbo, -.4, .4) - rumbo; q.R = 22; q.len += 26; }
    if (t === 'meta') { q.dh = -rumbo; q.R = 26; } // la llegada mira derecho al mar
    const Lt = Math.abs(q.dh) * q.R * 1.5; q.Lt = Lt; q.len = Math.max(q.len, Lt + 10); if (ANGOSTO.has(t)) q.len = Math.max(q.len, Lt + 18); q.len = Math.round(q.len / DS) * DS; q.a = s; q.gi = (t === 'corte' || t === 'salto' || t === 'muro' || t === 'meta') ? 4 : (q.len - Lt) * r.en(.35, .65); if (ANGOSTO.has(t)) q.gi = clamp(q.gi, 8, q.len - Lt - 8); if (q.hor) { q.gi = 1; q.fa += s; q.fb += s; q.curvas.forEach(c => c[0] += s); } if (q.cerr) { q.gi = 1; q.fa += s; q.fb += s; q.curvas.forEach(c => c[0] += s); q.cerr.forEach(c => c[0] += s); }
    if (t === 'cruce') { q.entra = ANGOSTO.has(luego); q.lin = r.ent(0, 3); }
    if (q.lado) { const m = rumbo + q.dh / 2; if (Math.abs(m) > .12) q.lado = -Math.sign(m); } // el mirador se abre hacia el mar
    rumbo += q.dh; s += q.len; q.b = s; secs.push(q);
  });
  secs.forEach((q, i) => { if (q.t === 'cruce') { const a = secs[i - 1], d = secs[i + 1]; q.desde = a; q.hacia = d; q.hwA = q.entra ? a.hw : 5; q.hwB = q.entra ? 5 : d.hw; } });
  const L = s, N = Math.ceil(L / DS) + 1;
  const A = k => new Float32Array(N), R = { L, N, secs, seed, dif: D, nombre: r.de(CERROS) + ' → ' + secs.at(-1).n, codigo: String(seed % 100000).padStart(5, '0') };
  R.H = A(); R.K = A(); R.X = A(); R.Z = A(); R.Y = A(); R.W = A(); R.V = A(); R.P = A(); R.S = new Uint8Array(N); // P: peralte (con signo)
  const G = A(); let is = 0, h = 0;
  for (let i = 0; i < N; i++) {
    const s = i * DS; while (is < secs.length - 1 && s >= secs[is].b) is++; const q = secs[is]; R.S[i] = is; let k = 0; const a = s - q.a - q.gi;
    if (q.Lt > 0 && a > 0 && a < q.Lt) k = q.dh / q.Lt * (1 - Math.cos(a / q.Lt * 6.2832));
    if (q.curvas) for (const [ca, cl, cd] of q.curvas) if (s > ca && s < ca + cl) k = cd / cl * (1 - Math.cos((s - ca) / cl * 6.2832));
    R.K[i] = k; h += k * DS; R.H[i] = h; let g = q.g; const f = s - q.a;
    if (q.t === 'rampa') g = f < 11 ? .005 : q.g * 1.15; if (q.t === 'meta') g = f < 30 ? .07 : .015; if (q.t === 'corte') g = f < 34 ? .1 : .24; if (q.t === 'salto') g = f < 28 ? .1 : .2;
    if (q.t === 'codo' && a > -2 && a < q.Lt + 2) g = .1; // descanso de la escalera en el codo
    if (q.t === 'bajada') g = q.g * (Math.abs(f - q.len / 2) < 5 ? .35 : 1.12); // doble pendiente
    if (q.lomos && f > 8 && f < q.len - 10) g += Math.sin((f - 8) / 9 * 6.2832) * .24;
    if (q.cerr) for (const [m, l] of q.cerr) g *= .7 + .3 * suave(l * .2, l * .5, Math.abs(s - m)); if (q.hor) g = s < q.fa ? .1 : s > q.fb ? .08 : q.g;
    G[i] = g; R.W[i] = q.t === 'cruce' ? lerp(q.hwA, q.hwB, suave(0, q.len, f)) : q.hor ? lerp(q.hw, PLAZA, suave(q.fa - 18, q.fa - 6, s) * (1 - suave(q.fa + 1, q.fa + 14, s)) + suave(q.fb - 14, q.fb - 1, s) * (1 - suave(q.fb + 2, q.fb + 11, s))) : q.cerr ? lerp(q.hw, PLAZA_T, suave(q.fa - 14, q.fa - 4, s) * (1 - suave(q.fa + 1, q.fa + 12, s)) + suave(q.fb - 12, q.fb - 1, s) * (1 - suave(q.fb + 2, q.fb + 11, s))) : q.hw; R.V[i] = q.sw; if (q.t === 'peralte' && q.Lt) R.P[i] = -Math.sign(q.dh) * suave(-3, 7, a) * (1 - suave(q.Lt - 7, q.Lt + 3, a)); if (q.t === 'muro') R.P[i] = 0;
  }
  const bl = (X, m) => { const o = X.slice(); for (let i = 0; i < N; i++) { let t = 0, c = 0; for (let j = Math.max(0, i - m); j <= Math.min(N - 1, i + m); j++) { t += o[j]; c++; } X[i] = t / c; } };
  // el ancho se suaviza solo dentro de cada cuadra; en las bocas cambia de golpe, con muro de esquina
  const cua_ = new Uint8Array(N); { let k = 0; for (let i = 1; i < N; i++) { const a = secs[R.S[i - 1]], b = secs[R.S[i]]; if (a !== b && (a.t === 'cruce' || b.t === 'cruce')) k++; cua_[i] = k; } }
  const blc = (X, m) => { const o = X.slice(); for (let i = 0; i < N; i++) { let t = 0, c = 0; for (let j = Math.max(0, i - m); j <= Math.min(N - 1, i + m); j++) if (cua_[j] === cua_[i]) { t += o[j]; c++; } X[i] = t / c; } };
  R.meta = secs.at(-1).a + 58; R.paseo = R.meta + 8; R.para = R.meta + 31; // línea, donde empieza el paseo marítimo y donde te recibe la gente
  bl(G, 5); bl(G, 4); blc(R.W, 4); blc(R.V, 3);
  for (let i = Math.ceil(R.paseo / DS); i < N; i++) { R.V[i] = 0; R.W[i] = lerp(6, 3.5, suave(R.meta + 19, R.meta + 28, i * DS)); }
  R.bocas = secs.filter(q => q.t === 'cruce').map(q => ({ q, s: q.entra ? q.b : q.a, entra: q.entra, hw: (q.entra ? q.hacia : q.desde).hw }));
  // saltos: caídas bruscas de la calle (cortes) y rampas sueltas
  R.caidas = []; R.rampas = [];
  for (const q of secs) {
    const extraLen = q.Lt ? q.gi + q.Lt : 0;
    if (q.t === 'corte') { const c = Math.max(q.a + 34, q.a + extraLen + 10); q.sc = c; R.caidas.push([c, q.cae]); R.rampas.push({ a: c - 5, b: c - .02, h: .75, u: 0, w: 1.5, tipo: 'mosaico' }); }
    if (q.t === 'salto') { const c = Math.max(q.a + 26, q.a + extraLen + 10); q.sc = c; R.rampas.push({ a: c - 5.5, b: c, h: 1.35, u: 0, w: 1.35, tipo: 'tabla' }); }
  }
  let y = 0; for (let i = 1; i < N; i++) { y -= (G[i] + G[i - 1]) / 2 * DS; R.Y[i] = y; }
  const tot = R.caidas.reduce((t, c) => t + c[1], 0), y0 = 3 - (y - tot); for (let i = 0; i < N; i++) R.Y[i] += y0; // el paseo de la llegada queda a 3 m sobre el mar
  let x = 0, z = 0; for (let i = 0; i < N; i++) { R.X[i] = x; R.Z[i] = z; const hm = R.H[i] + R.K[i] * DS / 2; x += Math.sin(hm) * DS; z -= Math.cos(hm) * DS; }
  R.xE = R.X[N - 1]; R.zE = R.Z[N - 1]; R.zS = R.zE - 4; // fin de la ruta y línea de la costa
  // las ramas: una escalera recta entre los dos extremos de la vuelta
  { const H = secs.filter(q => q.hor), m = HZ.tablas; H.forEach((q, i) => q.tabla = Math.floor((i + 1) * m / H.length) > Math.floor(i * m / H.length)); }
  R.ramas = []; R.G = G; const enMain = (X, s) => { const f = clamp(s / DS, 0, N - 1.001), i = f | 0; return X[i] + (X[i + 1] - X[i]) * (f - i); };
  for (const q of secs) if (q.hor || q.cerr) {
    const te = !!q.cerr || q.tabla, pil = te ? PIL_T : PILAR, E = -q.g_, hwE = te ? CC.tab : HZ.hw, uE = (q.cerr ? PLAZA_T : PLAZA) - pil - hwE, e0 = uE - hwE - pil, ia = Math.round(q.fa / DS), ib = Math.round(q.fb / DS), h0 = R.H[ia], c0 = Math.cos(h0), n0 = Math.sin(h0), u = E * uE, xa = R.X[ia] + c0 * u, za = R.Z[ia] + n0 * u, xb = R.X[ib] + c0 * u, zb = R.Z[ib] + n0 * u, D_ = Math.hypot(xb - xa, zb - za), hB = Math.atan2(xb - xa, -(zb - za)), n = Math.ceil(D_ / DS) + 1, B = () => new Float32Array(n), base = s => { let y = enMain(R.Y, s); for (const c of R.caidas) if (s >= c[0]) y -= c[1]; return y; };
    const k = { E, u, uE, ud: e0 + pil / 2, techo: te, fr: te ? CC.fr : HZ.fr, gs: CC.salto, e0, hw: hwE, a: q.fa, b: q.fb, D: D_, s0: LEJOS * (R.ramas.length + 1), N: n, h: hB, H: B().fill(hB), K: B(), X: B(), Z: B(), Y: B(), W: B().fill(hwE), V: B(), P: B(), O: B(), G: B(), q };
    if (te) tejados(k, base(q.fa), base(q.fb), xa, za, rc); else {
    // tiradas de peldaños con descansos: al llegar a cada descanso y al volver a caer es donde se complica
    const plano = new Uint8Array(n); { let t = 4; const fin = D_ - 5.5; for (let i = 0; i < n; i++) plano[i] = 1; while (t < fin - 3) { const l = Math.min(rh.en(9, 14), fin - t); for (let i = Math.ceil(t / DS); i * DS < t + l; i++) plano[i] = 0; t += l + rh.en(2.6, 3.6); } }
    k.desc = []; for (let i = 8, j0 = -1; i < n - 9; i++) { if (plano[i] && j0 < 0) j0 = i; if (j0 >= 0 && !plano[i + 1]) { k.desc.push((j0 + i) / 2 * DS); j0 = -1; } }
    const cae = base(q.fa) - base(q.fb); let np = 0; for (let i = 0; i < n; i++) np += plano[i]; const p = (cae - np * DS * .07) / ((n - np) * DS); for (let i = 0; i < n; i++) k.G[i] = plano[i] ? .07 : p; for (let v = 0; v < 2; v++) { const o = k.G.slice(); for (let i = 0; i < n; i++) k.G[i] = (o[Math.max(0, i - 1)] + o[i] + o[Math.min(n - 1, i + 1)]) / 3; }
    let y = 0; for (let i = 1; i < n; i++) { y -= (k.G[i] + k.G[i - 1]) / 2 * DS; k.Y[i] = y; } const yN = enMain(k.Y, 0) + k.Y[n - 2] + (k.Y[n - 1] - k.Y[n - 2]) * (D_ / DS - n + 2), yA = base(q.fa); for (let i = 0; i < n; i++) { const t = Math.min(D_, i * DS); k.X[i] = xa + Math.sin(hB) * i * DS; k.Z[i] = za - Math.cos(hB) * i * DS; k.Y[i] = yA + k.Y[i] + (-cae - yN) * t / D_; } k.p = p; }
    // cuánto lugar queda en la calle hacia el lado de la escalera, muestra por muestra
    k.ext = new Float32Array(ib - ia + 1); k.cu1 = 0; k.cu2 = ib; for (let i = ia; i <= ib; i++) { const l = -E * ((R.X[i] - R.X[ia]) * Math.cos(hB) + (R.Z[i] - R.Z[ia]) * Math.sin(hB)); const x0 = (R.X[i] - xa) * Math.sin(hB) - (R.Z[i] - za) * Math.cos(hB); let an = 0; if (te) for (let d = -6; d <= 6; d += DS) an = Math.max(an, (k.W[clamp(Math.round((x0 + d) / DS), 0, n - 1)] - hwE + .16) * clamp((6 - Math.abs(d)) / 3.5, 0, 1)); k.ext[i - ia] = Math.min(99, (e0 + l - Math.max(0, an)) / Math.max(.05, Math.cos(R.H[i] - hB))); if (k.ext[i - ia] < q.hw + q.sw + 2.8) { if (i < (ia + ib) / 2) k.cu1 = i; else if (k.cu2 === ib) k.cu2 = i; } }
    const pr = i => (R.X[i] - xa) * Math.sin(hB) - (R.Z[i] - za) * Math.cos(hB); k.m1 = k.cu1 * DS; k.m2 = k.cu2 * DS; k.t1 = pr(k.cu1); k.t2 = pr(k.cu2); // hasta dónde llega la cuña del medio, en la calle y en la escalera
    k.sec = { t: te ? 'techo' : 'escalera', hw: hwE, sw: 0, piso: te ? M.zinc : M.hormigon, g: k.p, n: te ? 'Atajo por los techos' : 'Escalera ' + lugar(), dh: 0, R: 99, Lt: 0, gi: 0, len: D_, a: k.s0, b: k.s0 + D_, rama: k }; q.rama = k; R.ramas.push(k);
  }
  R.tramos = [...secs, ...R.ramas.map(k => k.sec)];
  // de qué pista son los datos en s: la calle o una rama (con un margen que sigue por la calle antes y después)
  let uT = R, uS = 0, uU = 0; const ubi = s => { if (s < LEJOS / 2) { uT = R; uS = s; uU = 0; return; } const k = R.ramas[Math.round(s / LEJOS) - 1], t = s - k.s0; if (t < 0) { uT = R; uS = k.a + t; uU = k.u; } else if (t > k.D) { uT = R; uS = k.b + t - k.D; uU = k.u; } else { uT = k; uS = t; uU = 0; } };
  R.av = s => { if (s < LEJOS / 2) return s; const k = R.ramas[Math.round(s / LEJOS) - 1], t = s - k.s0; return t < 0 ? k.a + t : t > k.D ? k.b + t - k.D : k.a + t / k.D * (k.b - k.a); };
  R.tope = s => s < LEJOS / 2 ? clamp(s, 0, L - 1) : s;
  R.rama = s => s < LEJOS / 2 ? null : R.ramas[Math.round(s / LEJOS) - 1];
  // al avanzar de s0 a c.s se cruza una bifurcación: según el costado, sigue por la calle o por la escalera
  R.cruza = (c, s0) => { if (c.s < LEJOS / 2) { for (const k of R.ramas) { if (c.u * k.E < k.ud) continue; if (s0 < k.a && c.s >= k.a && c.s < k.b) { c.s += k.s0 - k.a; c.u -= k.u; return k; } if (s0 >= k.b && c.s < k.b && c.s > k.a) { c.s += k.s0 + k.D - k.b; c.u -= k.u; return k; } } } else { const k = R.rama(c.s), t = c.s - k.s0; if (t < 0) { c.s = k.a + t; c.u += k.u; return k; } if (t >= k.D) { c.s = k.b + t - k.D; c.u += k.u; return k; } } return null; };
  // sigue(s, d, k): el punto que está d metros más allá, metiéndose por la rama k si se la eligió
  R.sigue = (s, d, k) => { const x = s + d; return k && s < k.a && x >= k.a ? x + k.s0 - k.a : x; };
  // distancia por el camino desde s hasta x, o nada si va por el otro lado
  R.hasta = (x, s, k) => { const kx = R.rama(x), ks = R.rama(s); if (kx === ks) return k && !kx && x > k.a && x < k.b && s < k.a ? null : x - s; if (kx) return s < kx.a && kx === k ? kx.a - s + x - kx.s0 : null; return x >= ks.b ? ks.s0 + ks.D - s + x - ks.b : null; };
  R.O = A(); for (let i = 0; i < N; i++) R.O[i] = secs[R.S[i]].lado || 0; bl(R.O, 30); bl(R.O, 20);
  const at = (X, s) => { ubi(s); const T = uT[X], f = clamp(uS / DS, 0, uT.N - 1.001), i = f | 0; return T[i] + (T[i + 1] - T[i]) * (f - i); };
  const atc = (Q, s) => { ubi(s); const X = uT[Q], f = clamp(uS / DS, 0, uT.N - 1.001), i = f | 0; return uT === R && cua_[i] !== cua_[i + 1] ? X[i] : X[i] + (X[i + 1] - X[i]) * (f - i); };
  R.rum = s => at('H', s); R.cur = s => at('K', s); R.hw = s => atc('W', s); R.sw = s => atc('V', s); R.pend = s => at('G', s); R.abre = s => at('O', s);
  R.sec = s => { ubi(s); return uT === R ? secs[R.S[clamp(Math.floor(uS / DS), 0, N - 1)]] : uT.sec; };
  // medio ancho y vereda por lado: junto a una bifurcación, la calle se angosta solo hacia la cuña
  const lugarE = (s, l) => { if (s > LEJOS / 2) return 99; for (const k of R.ramas) if (l === k.E && s > k.a && s < k.b) { const f = (s - k.a) / DS, i = Math.min(f | 0, k.ext.length - 2); return k.ext[i] + (k.ext[i + 1] - k.ext[i]) * (f - i); } return 99; };
  R.lim = (s, l) => Math.min(R.hw(s), lugarE(s, l)); R.swl = (s, l) => { const w = R.sw(s), e = lugarE(s, l); if (e > 90) return w; const x = Math.min(w, e - R.hw(s) - .1); return x < .45 ? 0 : x; };
  R.hueco = (s, l) => { const q = R.sec(s); return R.swl(s, l) + (q.t === 'techo' ? 5 : q.t === 'escalera' || q.t === 'codo' ? .3 : q.t === 'malla' ? .9 : q.t === 'peralte' ? (l === -Math.sign(q.dh) ? 2.3 : .5) : q.t === 'muro' ? .15 : q.t === 'cruce' ? 9 : 0) + (q.lado === l ? 9 : 0); };
  R.base = s => { let y = at('Y', s); if (uT === R) for (const c of R.caidas) if (uS >= c[0]) y -= c[1]; if (s < 0) y = R.Y[0]; return y; };
  // relieve transversal: peralte de madera, pared pintada y rampas
  R.relieve = (s, u) => {
    if (s > LEJOS / 2) return 0;
    let y = 0; const p = at('P', s), hw = atc('W', s);
    if (p) { const e = clamp((u * Math.sign(p) + hw * .55) / (hw * 1.55), 0, 1.25); y += Math.abs(p) * 2.3 * e * e; }
    const q = R.sec(s); if (q.t === 'muro') { const m = suave(q.a + 3, q.a + 11, s) * (1 - suave(q.b - 11, q.b - 3, s)); const e = clamp((Math.abs(u) - 1.5) / 2.1, 0, 1.15); y += m * 2.6 * e * e; }
    if (q.t === 'tierra') y += (ruido(s * .9, u * 1.3) - .5) * .09;
    return y;
  };
  R.rampa = (s, u) => { for (const k of R.rampas) if (s >= k.a && s <= k.b && Math.abs(u - k.u) < k.w) { const t = (s - k.a) / (k.b - k.a); return k.h * (t * .55 + t * t * .45); } return 0; };
  R.suelo = (s, u) => R.base(s) + R.relieve(s, u) + R.rampa(s, u);
  R.pt = (s, u, dy = 0, o = []) => { let e = 0; if (s > LEJOS / 2) { ubi(s); if (uT === R) { s = uS; u += uU; } } if (s < 0) { e = s; s = 0; } else if (s < LEJOS / 2 && s > L - .5) { e = s - L + .5; s = L - .5; } const h = at('H', s), c = Math.cos(h), n = Math.sin(h); o[0] = at('X', s) + c * u + n * e; o[2] = at('Z', s) + n * u - c * e; o[1] = R.base(s) + dy; return o; };
  // coordenadas dentro de la calle que cruza: [a lo largo de la ruta, al costado] o nada
  R.enCruce = (x, z, m = 0) => { for (const q of secs) { if (q.t !== 'cruce') continue; const i = Math.round((q.a + q.b) / 2 / DS), dx = x - R.X[i], dz = z - R.Z[i]; if (Math.abs(dx) + Math.abs(dz) > 90) continue; const c = Math.cos(R.H[i]), n = Math.sin(R.H[i]), u = dx * c + dz * n, v = dx * n - dz * c; if (Math.abs(v) < q.len / 2 + m && Math.abs(u) < 46 + m) return [q, v, u, R.base(i * DS)]; } return null; };
  // busca el punto del eje más cercano a (x,z); z siempre baja, así que alcanza una búsqueda corta
  R.cerca = (x, z, s0 = -1) => { if (s0 > LEJOS / 2) { const k = R.rama(s0), dx = x - k.X[0], dz = z - k.Z[0], t = dx * Math.sin(k.h) - dz * Math.cos(k.h), l = Math.abs(dx * Math.cos(k.h) + dz * Math.sin(k.h)); return [t < 0 ? k.a + t : t > k.D ? k.b + t - k.D : k.s0 + t, l]; } let i; if (s0 < 0) { let a = 0, b = N - 1; while (b - a > 1) { const m = (a + b) >> 1; if (R.Z[m] > z) a = m; else b = m; } i = a; } else i = clamp(Math.round(s0 / DS), 0, N - 1); let bi = i, bd = 1e9; const w = s0 < 0 ? 110 : 60; for (let j = Math.max(0, i - w); j < Math.min(N, i + w); j += 2) { const d = (R.X[j] - x) ** 2 + (R.Z[j] - z) ** 2; if (d < bd) { bd = d; bi = j; } } return [bi * DS, Math.sqrt(bd)]; };
  R.parte = s => { const k = R.rama(s); if (!k || !k.techo) return null; const t = s - k.s0; return k.partes.find(p => t < p.b) || k.partes.at(-1); };
  R.guia = CC.guia; R.baila = CC.baila; poblar(R, r, D.id); return cachureos(R, D.id);
}
// autos, vecinos, perros, conos, tuercas y público de la ruta
// cuánta vida tiene la calle: en Suave va despejada; en Extrema hay que ir buscando por dónde pasar
export const CALLE = {
  suave: { est: 2, bajada: 0, dos: 0, doble: 0, calle: .35, micros: 1, autos: 1, vecina: .5, vecinas: 1, perro: .4, avenida: .5 },
  brava: { est: 4, bajada: 1, dos: .3, doble: .2, calle: .75, micros: 2, autos: 2, vecina: .8, vecinas: 1, perro: .75, avenida: .8 },
  extrema: { est: 6, bajada: 2, dos: .5, doble: .45, calle: 1, micros: 3, autos: 3, vecina: 1, vecinas: 2, perro: 1, avenida: .95 } };
function poblar(R, r, dif) {
  const premia = k => { for (const p of k.partes) if (p.t === 'techo') R.tuercas.push({ s: k.s0 + (p.a + p.b) / 2, u: 0, y: .5 }); };
  const K = CALLE[dif] || CALLE.brava;
  const O = R.cosas = [], T = R.tuercas = [], C = R.publico = [];
  R.trafico = []; R.vallas = []; R.jardin = [];
  const pub = (a, b, lado, dens, u0 = .45) => { for (let s = a; s < b; s += r.en(.55, .95) / dens) for (let f = 0; f < 2; f++) if (r.si(f ? .45 : .9)) C.push({ s: s + r.en(-.2, .2), u: lado * (R.hw(s) + u0 + f * .75 + r.en(0, .15)), g: r(), f: r() * 6.28, e: r.en(.96, 1.04) }); };
  for (const q of R.secs) {
    const libre = [q.a + 14, q.b - 12];
    if (q.t === 'calle' || q.t === 'mirador' || q.t === 'bajada') {
      // de un lado los estacionados; por la otra pista vienen o van la micro, el colectivo y los autos
      const lado = q.lado ? -q.lado : r.signo(), pasan = q.t !== 'bajada' && r.si(K.calle), tope = q.t === 'bajada' ? K.bajada : K.est, ambos = !pasan && r.si(K.dos); let k = 0, L = lado;
      for (let s = libre[0] + r.en(0, 5); s < libre[1] && k < tope; s += r.en(...(ambos ? [4.8, 9] : [5.4, 12]))) { if (Math.abs(R.cur(s)) < .035) { O.push({ t: 'auto', m: r.de(['auto', 'auto', 'taxi', 'furgon']), s, u: L * (R.hw(s) - .72), l: 2.1, w: .85, h: 1.45, col: r(), gira: r.si(.5) }); k++; } if (ambos) L = -L; }
      if (q.t === 'calle' && !ambos && r.si(K.doble)) { const s = r.en(libre[0] + 8, libre[1] - 6); if (Math.abs(R.cur(s)) < .035) O.push({ t: 'auto', m: 'furgon', s, u: lado * (R.hw(s) - 2.75), l: 2.3, w: .9, h: 1.8, col: r(), fijo: 1 }); } // descargando en doble fila
      if (pasan) { const v = lado > 0 ? -1 : 1, n = dif === 'extrema' ? 2 : 1; for (let i = 0; i < n; i++) { const mi = i === 0 && r.si(dif === 'suave' ? .3 : .5); R.trafico.push({ m: mi ? 'micro' : r.de(['taxi', 'auto', 'furgon']), a: q.a + 6, b: q.b - 5, u: -lado * (mi ? 2.65 : 2.2), v: v * (mi ? 5.5 : r.en(5, 7)), cola: i, col: r() }); } }
      for (let i = 0; i < K.vecinas; i++) if (r.si(K.vecina)) { const d = i ? -lado : lado; O.push({ t: 'vecina', s: r.en(libre[0] + 12, libre[1]), u: -d * (R.hw(q.a + 20) + .4), d, v: r.en(.9, 1.3), l: .3, w: .32, h: 1.6, p: r.ent(0, 3) }); }
      if (r.si(K.perro)) O.push({ t: 'perro', s: r.en(libre[0], libre[1]), u: r.en(-1.5, 1.5), d: r.signo(), v: r.en(.9, 1.6), l: .4, w: .22, h: .5, gato: r.si(.4) });
      if (r.si(.5)) pub(q.a + q.gi, q.a + q.gi + Math.min(20, q.Lt), -Math.sign(q.dh || 1), 1);
    }
    if (q.t === 'cruce') { pub(q.a + 2, q.b - 2, -1, .9, .5); pub(q.a + 2, q.b - 2, 1, .9, .5); for (const L of [-1, 1]) for (const u of [13, 20, 28]) if (r.si(.6)) O.push({ t: 'auto', m: r.de(['auto', 'taxi', 'furgon', 'auto']), s: (q.a + q.b) / 2 + r.signo() * 3.3, u: L * (u + r.en(-1, 1)), l: .9, w: 2, h: 1.45, col: r(), cruz: 1, deco: 1 }); if (q.entra) for (let i = 0; i < 3; i++) T.push({ s: q.b - 5 + i * 3, u: 0, y: .45 }); }
    if (q.hor) {
      // la calle larga: autos estacionados por fuera, algo de tránsito en lo difícil y público mirando la curva cerrada
      const k = q.rama, F = -k.E, med = (q.fa + q.fb) / 2, [, lh] = q.curvas[1]; let n = 0;
      for (let s = q.fa + 20; s < q.fb - 18 && n < K.est; s += r.en(6, 13)) if (Math.abs(R.cur(s)) < .02 && Math.abs(R.cur(s + 4)) < .03 && Math.abs(R.cur(s - 4)) < .03) { O.push({ t: 'auto', m: r.de(['auto', 'auto', 'taxi', 'furgon']), s, u: F * (R.hw(s) - .72), l: 2.1, w: .85, h: 1.45, col: r(), gira: r.si(.5) }); n++; }
      pub(med - lh * .3, med + lh * .3, F, 1.1); for (let i = 0; i < 3; i++) O.push({ t: 'cono', s: med - 3 + i * 3, u: F * (R.hw(med) - .4), l: .17, w: .17, h: .5 });
      if (r.si(K.perro)) O.push({ t: 'perro', s: r.en(q.fa + 24, q.fb - 24), u: r.en(-1, 1), d: r.signo(), v: r.en(.9, 1.5), l: .4, w: .22, h: .5, gato: r.si(.4) });
      // la escalera: más corta y con premio, pero angosta y con cosas en los descansos
      if (k.techo) premia(k); else for (let t = 9, i = 0; t < k.D - 7; t += 5.5, i++) if (!k.desc.some(d => Math.abs(d - t) < 3)) for (let j = 0; j < 2; j++) T.push({ s: k.s0 + t + j * 1.4, u: Math.sin(i * 1.9) * (k.hw - .75), y: .5 });
      if (!k.techo && r.si(.55)) O.push({ t: 'perro', s: k.s0 + r.en(16, k.D - 12), u: 0, d: r.signo(), v: 1, l: .4, w: .22, h: .5, gato: 1 });
      const m = k.techo ? 0 : { suave: 0, brava: 1, extrema: 1 }[dif]; for (let i = 0; i < m; i++) { const s = k.s0 + lerp(14, k.D - 9, (i + r.en(.25, .75)) / m); O.push({ t: 'tarro', s, u: r.signo() * (k.hw - .34), l: .28, w: .28, h: .95 }); }
      if (!k.techo) {
      // jardineras de cemento en los descansos, una por lado: hay que ir haciendo el quite
      let lj = r.signo(); for (const t of k.desc) { if (dif === 'suave' && r.si(.4)) continue; R.jardin.push({ t: 'jardin', s: k.s0 + t, u: lj * (k.hw - .46), l: .42, w: .42, h: .62 }); for (let j = 0; j < 3; j++) T.push({ s: k.s0 + t - 1.4 + j * 1.4, u: -lj * (k.hw * .45), y: .5 }); lj = -lj; }
      }
      for (let i = 0; i < 4; i++) T.push({ s: q.fa + 22 + i * 2, u: F * Math.sin(i * .5) * 1.2, y: .45 });
    }
    if (q.cerr) { // autos estacionados en las rectas y la gente donde se ve la curva: por fuera de la herradura
      const L = -q.cerr[0][2]; let n = 0; for (let s = q.a + 12; s < q.b - 10 && n < K.est - 1; s += r.en(6, 13)) if ([-4, 0, 4].every(d => Math.abs(R.cur(s + d)) < .03)) { O.push({ t: 'auto', m: r.de(['auto', 'auto', 'taxi', 'furgon']), s, u: L * (R.hw(s) - .72), l: 2.1, w: .85, h: 1.45, col: r(), gira: r.si(.5) }); n++; }
      for (const [m, l, d] of q.cerr) { for (let s = m - l * .42; s < m + l * .42; s += r.en(.6, 1)) C.push({ s, u: -d * (R.hw(s) + 1.02 + r.en(0, .3)), g: r(), f: r() * 6.28, e: r.en(.96, 1.04) }); for (let i = 0; i < 4; i++) T.push({ s: m - 3 + i * 2, u: d * R.hw(m) * .35, y: .45 }); }
      premia(q.rama); // premio para el que se atreve por arriba
      if (r.si(K.perro * .5)) O.push({ t: 'perro', s: r.en(q.a + 14, q.b - 14), u: r.en(-1, 1), d: r.signo(), v: r.en(.9, 1.5), l: .4, w: .22, h: .5, gato: r.si(.4) });
    }
    if (q.t === 'avenida') {
      let s = libre[0]; while (s < libre[1]) { if (r.si(K.avenida)) O.push({ t: 'auto', m: r.de(['auto', 'taxi', 'furgon', 'auto']), s, u: R.hw(s) - .8, l: 2.1, w: .85, h: 1.45, col: r() }); s += r.en(7, 13); }
      // por la izquierda sube el tránsito y por la derecha baja: micros, colectivos y autos
      for (let i = 0; i < K.micros + K.autos; i++) { const mi = i < K.micros, sube = mi ? i % 2 === 0 : (i - K.micros) % 2 === 1, l = R.trafico.filter(x => x.q === q && x.v < 0 === sube).length; R.trafico.push({ q, m: mi ? 'micro' : r.de(['taxi', 'auto', 'furgon']), a: q.a + 6, b: q.b - 6, u: sube ? -2.9 : 1.6, v: sube ? -r.en(5.5, 7) : r.en(5, 7.5), cola: l, col: r() }); }
      if (K.vecinas > 1) O.push({ t: 'vecina', s: r.en(libre[0] + 10, libre[1]), u: 6.4, d: -1, v: 1.1, l: .3, w: .32, h: 1.6, p: r.ent(0, 3) });
      O.push({ t: 'vecina', s: r.en(libre[0] + 20, libre[1]), u: -6.4, d: 1, v: 1.2, l: .3, w: .32, h: 1.6, p: r.ent(0, 3) });
    }
    if (q.t === 'callejon') { // una patota de gatos por callejón, o ninguno: gatos() en juego.js los hace salir para todos lados
      if (r.si(.65)) { let s = 0, m = 1e9; for (let x = lerp(libre[0], libre[1], .3); x < libre[1] - 3; x += 1.5) { let c = r.en(0, .15); for (let d = -20; d <= 6; d += 2) c += Math.abs(R.cur(x + d)); if (c < m) { m = c; s = x; } } for (let i = 0; i < 5; i++) O.push({ t: 'perro', gato: 1, gr: 1, i, deco: 1, s: s + Math.cos(i * 1.26 + .4) * .95 + r.en(-.2, .2), u: Math.sin(i * 1.26 + .4) * .75, d: r.signo(), v: 0, l: .4, w: .15, h: .4 }); }
    }
    if (q.t === 'tierra') { if (r.si(.8)) O.push({ t: 'perro', s: r.en(libre[0], libre[1]), u: 0, d: 1, v: 1.1, l: .4, w: .22, h: .5, gato: r.si(.6) }); if (r.si(.6)) { const s = r.en(libre[0], libre[1]); O.push({ t: 'tarro', s, u: r.signo() * (R.hw(s) - .32), l: .28, w: .28, h: .95 }); } }
    if (q.t === 'corte') { pub(q.sc - 9, q.sc + 16, -1, 1.2); pub(q.sc - 9, q.sc + 16, 1, 1.2); }
    if (q.t === 'salto') { O.push({ t: 'auto', m: 'auto', s: q.sc + 3.4, u: 0, l: .85, w: 1.95, h: 1.4, col: r(), cruz: 1 }); pub(q.sc - 9, q.sc + 16, -1, 1.2); pub(q.sc - 9, q.sc + 16, 1, 1.2); for (const e of [-1, 1]) O.push({ t: 'cono', s: q.sc - 7, u: e * 1.7, l: .17, w: .17, h: .5 }); }
    if (q.t === 'peralte') pub(q.a + q.gi + 2, q.a + q.gi + q.Lt - 2, Math.sign(q.dh), 1, .7);
    if (q.t === 'rampa') { pub(q.a + 1, q.b, -1, 1.3); pub(q.a + 1, q.b, 1, 1.3); }
    if (q.t === 'meta') { pub(q.a + 8, R.paseo, -1, 1.5); pub(q.a + 8, R.paseo, 1, 1.5);
      // en el paseo ya no hay vallas: la gente hace un pasillo y al fondo te espera en media luna
      const g = (s, u, x) => C.push({ s, u, g: r(), f: r() * 6.28, e: r.en(.96, 1.04), ...x }); for (const L of [-1, 1]) for (let s = R.paseo + .6; s < R.para + 1; s += r.en(.5, .75)) for (let f = 0; f < 3; f++) if (r.si([.95, .75, .4][f])) g(s + r.en(-.15, .15), L * (R.hw(s) + .4 + f * .72 + r.en(0, .15)));
      for (let f = 0; f < 3; f++) for (let a = .2; a < 1.62; a += .62 / (4 + f * .75)) for (const L of [-1, 1]) if (r.si(.9 - f * .15)) { const d = 4 + f * .75 + r.en(-.1, .1); g(R.para + Math.cos(a) * d, L * Math.sin(a) * d, { yw: -L * a }); }
      for (let i = 0; i < 26; i++) { const L = i % 2 ? 1 : -1, s = r.en(R.paseo + 5, R.L - 1.5), u = L * r.en(9, 34); g(s, u, { yw: Math.atan2(-u, s - R.para) + r.en(-.3, .3) }); } }
    if (q.t === 'escalera' && r.si(.4)) pub(q.b - 9, q.b, r.signo(), .8, -.25);
    if ((q.t === 'calle' || q.t === 'mirador') && r.si(.5)) for (let i = 0; i < 3; i++) { const s = q.a + q.gi + q.Lt * (.3 + i * .15); O.push({ t: 'cono', s, u: Math.sign(q.dh || 1) * (R.hw(s) - .5 - i * .1), l: .17, w: .17, h: .5 }); }
    if (q.t !== 'rampa' && q.t !== 'meta' && q.t !== 'cruce' && !q.hor) { const n = 5, u0 = r.en(-.5, .5) * R.hw(q.a + 20), s0 = r.en(q.a + 6, q.b - 16), al = (q.t === 'salto' || q.t === 'corte') ? 1 : 0; for (let i = 0; i < n; i++) { const s = al ? q.sc + 1.5 + i * 1.3 : s0 + i * 2; T.push({ s, u: al ? 0 : clamp(u0 + Math.sin(i * .5) * .5, -R.hw(s) + .4, R.hw(s) - .4), y: al ? 1.9 - (i - 1.5) ** 2 * .12 : .45 }); } }
  }
  O.sort((a, b) => a.s - b.s); C.sort((a, b) => a.s - b.s); T.sort((a, b) => a.s - b.s);
  return R;
}
// cachureos en la calle, por grupos: pilas de cajas, tachos con tapa, conos de trabajos, cajones de la feria. Usa su propio azar para no cambiar la ruta.
function cachureos(R, dif) {
  const r = azar(R.seed * 7 + 5), O = R.cosas, N = []; for (const o of O) if (o.t === 'cono' || o.t === 'tarro') { o.suelto = 1; if (o.t === 'tarro') o.dy = 0; }
  const cada = { suave: [40, 62], brava: [19, 31], extrema: [10, 17] }[dif] || [19, 31], mas = { suave: 0, brava: .25, extrema: .6 }[dif] || 0;
  const libre = (s, u, m) => { if (s < 40 || R.av(s) > R.meta - 14) return false; for (const k of R.rampas) if (s > k.a - 20 && s < k.b + 26) return false; for (const c of R.caidas) if (s > c[0] - 20 && s < c[0] + 26) return false; for (const b of R.bocas || []) if (Math.abs(s - b.s) < 4) return false; for (const j of R.jardin) if (Math.abs(j.s - s) < 2.6) return false; for (const o of O) if (!o.suelto && Math.abs(o.s - s) < (o.l || .3) + m + .3 && Math.abs(o.u - u) < (o.w || .3) + m + .2) return false; return true; };
  const pon = (t, s, u, x = {}) => { const z = x.z || 1, m = .28 * z; if (!libre(s, u, m)) return null; const q = { t, s, u, l: m, w: m, h: ({ cono: .5, caja: .42, tacho: .8, bolsa2: .44, cajon: .3, tarro: .86 }[t] || .1) * z, yaw: r.en(-.5, .5), suelto: 1, ...x }; N.push(q); return q; };
  const tacho = (s, u) => { const c = r.ent(0, 4), q = pon('tacho', s, u, { c }); if (q && r.si(.85)) pon('tapa', s, u, { c, dy: .775, w: .1, l: .1, tapado: 1 }); };
  for (let s = 44 + r.en(0, 12); s < R.meta - 16; s += r.en(...cada)) {
    const q = R.sec(s), hw = R.hw(s), an = hw < 2.6; if (['rampa', 'peralte', 'cruce', 'meta', 'malla', 'codo', 'bifurca', 'techo'].includes(q.t) || Math.abs(R.cur(s)) > .055) continue; const L = r.signo(), b = L * (q.t === 'muro' ? hw * .42 : q.t === 'avenida' && r.si(.55) ? r.en(.5, 3.4) : hw - .42), k = r();
    if (q.t === 'escalera') { if (r.si(.5)) pon('caja', s, b * .8, { z: r.en(.9, 1.15) }); continue; }
    if (k < .34) { // cajas de cartón apiladas
      const z = r.en(.95, 1.2), y = .42 * z; for (let i = 0; i < (an ? 1 : 2); i++) pon('caja', s + r.en(-.05, .05), b - L * i * .6 * z, { z }); if (!an || r.si(.5)) { pon('caja', s + r.en(-.08, .08), b - L * (an ? 0 : .3 * z), { z: z * .92, dy: y }); if (r.si(.4)) pon('caja', s, b - L * (an ? 0 : .3 * z), { z: z * .75, dy: y * 1.92 }); } if (r.si(.5)) pon('caja', s + r.en(1.2, 3), an ? -b * .5 : r.en(-.4, .4) * hw, { z: r.en(.85, 1.1) });
    } else if (k < .62) { // día de la basura
      tacho(s, b); if (!an && r.si(.6)) tacho(s + .75, b + L * .05); if (r.si(.7)) pon('bolsa2', s - .65, b - L * .1); if (!an && r.si(.4)) pon('bolsa2', s - .3, b - L * .6); if (r.si(.35)) tacho(s + r.en(4, 7), an ? -b : r.en(-.35, .35) * hw);
    } else if (k < .8) { const n = an ? 2 : r.ent(3, 5); for (let i = 0; i < n; i++) pon('cono', s + i * 1.7, (q.t === 'muro' ? b : L * (hw - .35)) - L * i * (an ? .3 : .42), { l: .17, w: .17 }); // trabajos en la calle
    } else if (k < .94) { for (let i = 0; i < (an ? 1 : 2); i++) { pon('cajon', s + i * .1, b - L * i * .66); if (r.si(.7)) pon('cajon', s + i * .1, b - L * i * .66, { dy: .3 }); } if (r.si(.5)) pon('caja', s + .8, b, {}); } // feria
    else pon('tarro', s, b * .97, {});
    // en lo más difícil también quedan cosas botadas al medio, siempre con un lado libre
    if (!an && q.t !== 'muro' && r.si(mas)) { const x = s + r.en(4.5, 7), u = -L * r.en(.1, .45) * hw, t = r.de(['caja', 'cono', 'tacho', 'cajon', 'bolsa2']); if (t === 'tacho') tacho(x, u); else { pon(t, x, u, t === 'cono' ? { l: .17, w: .17 } : {}); if (t === 'caja') pon('caja', x, u, { dy: .42, z: .85 }); } }
  }
  // en las escaleras de las bifurcaciones, cajas y bolsas que alguien dejó en un costado
  for (const k of R.ramas) if (!k.techo) for (let t = 12 + r.en(0, 6); t < k.D - 8; t += r.en(...{ suave: [40, 60], brava: [28, 40], extrema: [20, 32] }[dif])) { const s = k.s0 + t, u = r.signo() * (k.hw - .42); pon(r.de(['caja', 'caja', 'bolsa2', 'cajon']), s, u); }
  // donde nace el tablón y donde se cae de vuelta a la calle, nada estorba
  const zona = o => R.ramas.some(k => k.techo && o.t !== 'vecina' && Math.abs(o.u - k.u) < k.hw + (o.w || .3) + .5 && (o.s > k.a - 16 && o.s < k.a + 1 || o.s > k.b - 1 && o.s < k.b + 16));
  O.push(...N); R.cosas = O.filter(o => !zona(o)); R.cosas.sort((a, b) => a.s - b.s); return R;
}
export function semillasCopa(seed) { const r = azar(seed ^ 0x5bd1e995); return [0, 1, 2].map(() => r.ent(1, 2e9)); }

// Posturas de quien corre: cómo se para, carga el peso y se agarra en cada vehículo.
// Todo va en el espacio del cuerpo: mira hacia +z, la izquierda es +x. El vehículo mira hacia −z, por eso k() da vuelta los puntos.
import * as THREE from 'three';
import { clamp, lerp, amort, suave } from './base.js';
const V3 = THREE.Vector3, Q4 = THREE.Quaternion, E3 = THREE.Euler, Y = new V3(0, 1, 0);
const k = q => [-q[0], q[1], -q[2]], mix = (a, b, f) => a.map((x, i) => lerp(x, b[i], f)), qe = (x, y, z, o = 'XYZ') => new Q4().setFromEuler(new E3(x, y, z, o));
const mez = (a, b, t) => { if (t <= 0) return a; if (typeof a === 'number') return lerp(a, b, t); if (Array.isArray(a)) return mix(a, b, t); const r = {}; for (const n in a) r[n] = n in b ? mez(a[n], b[n], t) : a[n]; return r; };
const vira = (v, a) => { const x = new V3(...v).applyAxisAngle(Y, a); return [x.x, x.y, x.z]; };
// mano cerrada alrededor de una barra: el puño queda en g, los dedos por delante y la muñeca atrás y arriba
const agarre = (g, f, ind, l, largo = .082, alto = .034) => { const F = new V3(...f).normalize(), I = new V3(...ind).normalize(), n = new V3().crossVectors(F, I).normalize(); if (n.y < 0) n.negate(); return { m: [g[0] - F.x * largo + n.x * alto, g[1] - F.y * largo + n.y * alto, g[2] - F.z * largo + n.z * alto], tw: [F.x * l, F.y, F.z, I.x * l, I.y, I.z] }; };
// movimiento chico y continuo, para que nadie quede congelado
const vivo = (t, f, a = 1) => (Math.sin(t * 1.7 + f) * .6 + Math.sin(t * 2.9 + f * 2.3) * .4) * a;
const hombro = (pel, L, a) => [pel[0], pel[1] + a * Math.cos(L), pel[2] + a * Math.sin(L)];
const mas = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const POSTURAS = {
  // de pie sobre los pedales, codos abiertos y espalda larga; al agacharse baja la cadera hacia atrás, no enrolla la espalda
  bici(w, x) {
    const { c, b, dt, t, ag, po, su, lad, cab, dl, alt, pata, by, ej } = x, em = c.empuja && !c.aire ? 1 : 0; const g = c.ped * 1.6, rot = em ? g : (w.bg = amort(w.bg ?? g, Math.round(g / Math.PI) * Math.PI + 1.571, 6, dt)); if (em) w.bg = g; b.biela.rotation.x = -rot;
    const pie = s => { const a = rot + (s > 0 ? 0 : Math.PI), y = Math.cos(a) * .165, z = -Math.sin(a) * .165; return [s * .14, .36 + y + .012 + alt + by, .1 + z + .085]; };
    const at = clamp(ag * .75 + w.fr * .55), ai = w.ai, res = vivo(t, w.fase, .006), ped = w.em * Math.sin(rot) * .022;
    const pel = [lad * .13 + ped + vivo(t * .7, w.fase + 2, .005), Math.min(1.085 - at * .055 + ai * .015, .3 + pata * .965) + su * .75 + res + w.em * Math.abs(Math.cos(rot)) * .014, .15 + at * .15 + w.fr * .05 - ai * .02];
    const tor = .8 + ag * .24 - w.fr * .06 - su * .6 + res * 1.5; const gi = ej([-.335, .29, -.044]), gd = ej([.335, .29, -.044]), yw = -w.dirV; let f1 = pie(-1), f2 = pie(1);
    const A = agarre(k(gi), vira([0, -.35, .94], yw), vira([-1, 0, .23], yw), 1), B = agarre(k(gd), vira([0, -.35, .94], yw), vira([1, 0, .23], yw), -1); let mI = A.m, mD = B.m, pu = .95; let L = tor;
    if (po > .01) { if (c.truco === 'Superman') { f1 = mix(f1, [-.13, 1.13, 1.3], po); f2 = mix(f2, [.13, 1.16, 1.34], po); pel[1] += .1 * po; pel[2] += .12 * po; L = lerp(tor, 1.35, po); } else if (c.truco === 'Sin manos') { mI = mix(mI, [.72, 1.7, .05], po); mD = mix(mD, [-.72, 1.7, .05], po); L = lerp(tor, .3, po); pu = 1 - po * .8; } }
    const libre = po > .4 && c.truco === 'Sin manos';
    return { pel: k(pel), pq: qe(L * .66, -yw * .1, lad * .16), col: [L * .34, yw * .3 + lad * -.2, lad * -.12], cab: [.1 + cab * .55 + ag * .04, -dl * .32 + yw * .2, clamp(c.incl || 0, -.6, .6) * .3], mI, mD, cI: [1, .12, -.5], cD: [-1, .12, -.5], fI: k(f1), fD: k(f2), kI: [.2 + lad * -.3, .25, 1], kD: [-.2 + lad * -.3, .25, 1], pI: qe(.1 + (em ? Math.sin(rot) * .16 : 0), .08, 0), pD: qe(.1 - (em ? Math.sin(rot) * .16 : 0), -.08, 0), puno: pu, twI: libre ? null : A.tw, twD: libre ? null : B.tw };
  },
  // sentado, piernas casi estiradas sobre el eje y las riendas en las manos; a fondo se echa para atrás
  carreton(w, x) {
    const { c, b, t, ag, po, su, lad, cab, dl, by, ej } = x, em = w.em, ph = c.ped * 1.1, emp = Math.sin(ph), sube = Math.max(0, Math.cos(ph)), res = vivo(t, w.fase, .008);
    const pel = [lad * .07, .335 + su * .3 + by, .17 - em * emp * .03]; const L = lerp(-.36 - ag * .24 + w.fr * .1 + res - su * .8, .82 + emp * .16, em);
    // la mano que va al lado de adentro recoge la cuerda y la otra la suelta
    let gi = [-.11, .6 - ag * .05 + su * .2, .02 + ag * .03 - dl * .07], gd = [.11, .6 - ag * .05 + su * .2, .02 + ag * .03 + dl * .07]; gi = mix(gi, [-.47, .1 + sube * .15, -.18 + emp * .22], em); gd = mix(gd, [.47, .1 + sube * .15, -.18 + emp * .22], em); gd = mix(gd, [.31, .425, .015], w.fr * (1 - em));
    let f1 = ej([-.3, .045 + x.alt * .95, .05]), f2 = ej([.3, .045 + x.alt * .95, .05]), suelta = 0; if (po > .01) { if (c.truco === 'Superman') { f1 = mix(f1, [-.48, .72, -.72], po); f2 = mix(f2, [.48, .72, -.72], po); } if (c.truco !== 'Giro 360') { suelta = po; gi = mix(gi, [-.62, 1.05, .1], po); gd = mix(gd, [.62, 1.05, .1], po); } }
    const fR = [-.12, -.35, .92], iR = [-.62, .74, .26], fS = [.1, -.5, .86], iS = [-1, -.05, .1], fF = [-.25, -.2, .95], iF = [-.35, .9, .2], F = mix(fR, fS, em), I = mix(iR, iS, em), Fd = mix(F, fF, w.fr * (1 - em)), Id = mix(I, iF, w.fr * (1 - em)); const A = agarre(k(gi), F, I, 1, .085, 0), B = agarre(k(gd), [-Fd[0], Fd[1], Fd[2]], [-Id[0], Id[1], Id[2]], -1, .085, 0);
    w.cuerda = () => { const V = q => new V3(...q), p = w.p.p, pal = (i, tw, l) => new V3(-(p[i].x + tw[0] * l * .085), p[i].y + tw[1] * .085, -(p[i].z + tw[2] * .085)), a = V(ej([-.23, .07, .02])), d = V(ej([.23, .07, .02])); const baja = q => q.y -= by; const mi = pal(x.H.i, A.tw, 1), md = pal(x.H.d, B.tw, -1); [a, d, mi, md].forEach(baja); const s1 = Math.max(em, suelta), s2 = Math.max(em, w.fr, suelta); return [a, mi.lerp(V([-.12, .3, -.12]), suave(.25, .75, s1)), d, md.lerp(V([.12, .3, -.12]), suave(.25, .75, s2))]; };
    return { pel: k(pel), pq: qe(L * .62, 0, lad * .16), col: [L * .38, lad * -.25 - dl * .12, lad * -.12], cab: [.06 + cab * .7 + ag * .1 - em * .15, -dl * .3, lad * .1], mI: A.m, mD: B.m, cI: [.9, -.55, -.35], cD: [-.9, -.55, -.35], fI: k(f1), fD: k(f2), kI: [.6, 1, .1], kD: [-.6, 1, .1], pI: qe(-.95, .12, 0), pD: qe(-.95, -.12, 0), puno: lerp(.95, .15, em), twI: suelta > .5 ? null : A.tw, twD: suelta > .5 ? null : B.tw };
  },
  // patines: zancada hacia el lado con los brazos al revés de las piernas, y un pie adelante cuando se va lanzado
  rollers(w, x) {
    const { c, t, ag, po, su, lad, cab, dl, alt, pata, inc, esp } = x, H = alt + .095, ph = c.ped, v = c.v || 0, br = w.bz, der = c.derr || 0, sd = Math.sign(dl) || 1;
    const quieto = { pel: [0, .965, 0], L: .12, yp: 0, fI: [.13, 0, .03], fD: [-.13, 0, -.02], yI: .3, yD: -.3, cI: 0, cD: 0, mI: [.3, -.45, .1], mD: [-.3, -.45, .1] };
    const lanza = { pel: [vivo(t * .6, w.fase, .012), .87, -.05], L: .5, yp: 0, fI: [.115, 0, .16], fD: [-.115, 0, -.17], yI: .04, yD: -.04, cI: 0, cD: 0, mI: [.31, -.25, .38 + vivo(t, 1, .02)], mD: [-.31, -.28, .35 + vivo(t, 4, .02)] };
    const bala = { pel: [0, .7, -.13], L: .98, yp: 0, fI: [.1, 0, .15], fD: [-.1, 0, -.15], yI: .03, yD: -.03, cI: 0, cD: .18, mI: [.1, -.19, .4], mD: [-.1, -.21, .37] };
    const pierna = s => { const a = ((ph + (s > 0 ? 0 : Math.PI)) % 6.2832 + 6.2832) % 6.2832; if (a < Math.PI) { const q = a / Math.PI, e = q * q * (1.6 - .6 * q); return { f: [s * lerp(.03, .4, e), 0, lerp(.12, -.26, e)], y: s * lerp(.12, .55, e), c: e > .8 ? (e - .8) * 1.2 : 0 }; } const q = (a - Math.PI) / Math.PI, e = q * q * (3 - 2 * q); return { f: [s * lerp(.4, .03, e), Math.sin(q * Math.PI) * .1, lerp(-.26, .12, e) - Math.sin(q * Math.PI) * .12], y: s * lerp(.55, .12, e), c: Math.sin(q * Math.PI) * .45 + (1 - q) * .15 }; };
    const pi = pierna(1), pd = pierna(-1), z = Math.cos(ph), bz = -Math.cos(ph - .25); const zanca = { pel: [z * .1, .84 + Math.abs(Math.sin(ph)) * .03, -.06], L: .66, yp: z * .14, fI: pi.f, fD: pd.f, yI: pi.y, yD: pd.y, cI: pi.c, cD: pd.c, mI: [.27 - Math.max(0, bz) * .18, -.34 + Math.max(0, bz) * .17 + Math.max(0, -bz) * .08, .06 + bz * .36], mD: [-.27 + Math.max(0, -bz) * .18, -.34 + Math.max(0, -bz) * .17 + Math.max(0, bz) * .08, .06 - bz * .36] };
    const frena = { pel: [.03, .83, .02], L: .34, yp: -.22, fI: [.06, 0, .14], fD: [-.03, 0, -.36], yI: .02, yD: -1.4, cI: 0, cD: 0, mI: [.42, -.22, .24], mD: [-.46, -.2, .12] };
    const cruza = { pel: [sd * .1, .72, -.03], L: .42, yp: -sd * .55, fI: [.17, 0, .1 * -sd + .04], fD: [-.17, 0, .1 * sd + .04], yI: -sd * 1.1, yD: -sd * 1.1, cI: 0, cD: 0, mI: [.5, -.12, .16], mD: [-.5, -.12, .16] };
    let P = mez(mez(quieto, lanza, 1 - esp), bala, ag); P = mez(P, zanca, w.em); P = mez(P, frena, br * (1 - der)); P = mez(P, cruza, der);
    const vuela = { pel: [0, .84, -.04], L: .52, yp: 0, fI: [.12, .15, .14], fD: [-.12, .17, -.1], yI: 0, yD: 0, cI: .15, cD: .35, mI: [.46, -.05, .16], mD: [-.46, -.03, .1] }; P = mez(P, vuela, w.ai * (1 - po));
    if (po > .01) { if (c.truco === 'Águila') P = mez(P, { pel: [0, .97, 0], L: .1, yp: 0, fI: [.5, .3, .02], fD: [-.5, .3, .02], yI: 1.1, yD: -1.1, cI: 0, cD: 0, mI: [.66, .3, 0], mD: [-.66, .3, 0] }, po); else P = mez(P, { pel: [0, .86, -.04], L: .95, yp: -.2, fI: [.13, .22, .24], fD: [-.13, .36, .16], yI: 0, yD: -.1, cI: 0, cD: 0, mI: [.55, .1, -.05], mD: [-.12, -.54, .2] }, po); }
    const ta = Math.tan(clamp(inc, -.8, .8)); const pie = f => [f[0], H + f[1] + f[0] * ta * (1 - w.ai) + su * .1, f[2]]; const pel = [P.pel[0] + lad * -.05, H + (P.pel[1] - .182) * pata / .857 + su * .9 + vivo(t, w.fase, .005), P.pel[2]], L = P.L - su * .7, S = hombro(pel, L, x.torso);
    return { pel, pq: qe(L * .62, P.yp, inc * -.12), col: [L * .38, -P.yp * 1.1 - dl * .12, 0], cab: [.05 + cab * .6 + ag * .05, -dl * .3, (c.incl || 0) * .28], mI: mas(S, P.mI), mD: mas(S, P.mD), cI: [1, -.35, -.6], cD: [-1, -.35, -.6], fI: pie(P.fI), fD: pie(P.fD), kI: [.12 + Math.sin(P.yI) * .5, .1, 1], kD: [-.12 + Math.sin(P.yD) * .5, .1, 1], pI: qe(P.cI, P.yI, 0, 'YXZ'), pD: qe(P.cD, P.yD, 0, 'YXZ'), puno: .3 + w.em * .3 + ag * .3 };
  },
  // patineta: de lado, pie izquierdo adelante; rema con el derecho y vuelve a cruzarse sobre la tabla
  patineta(w, x) {
    const { c, t, ag, po, su, lad, cab, dl, alt, pata, inc, esp, by } = x, H = .107 + alt + by, v = c.v || 0, der = c.derr || 0; const ph = ((c.ped % 6.2832) + 6.2832) % 6.2832, bal = vivo(t * 1.2, w.fase, .012);
    const va = { pel: [.03 + bal, .9, -.03], L: .16, lx: -.12, yp: -1.22, tw: .5, fI: [.055, 0, .205], fD: [.06, 0, -.225], yI: -1.12, yD: -1.5, cD: 0, mI: [.1 + bal, -.3, .43], mD: [-.12 - bal, -.32, -.42], cab: -.12 };
    const quieto = { ...va, pel: [.03, .965, -.02], L: .06, lx: -.04, mI: [.02, -.46, .24], mD: [-.03, -.47, -.24] };
    const bala = { pel: [.03 + bal * .5, .7, -.12], L: .8, lx: -.1, yp: -.92, tw: .5, fI: [.05, 0, .2], fD: [.045, 0, -.18], yI: -.85, yD: -1.25, cD: .35, mI: [.16, -.2, .4], mD: [-.15, -.2, -.36], cab: -.06 };
    // remada: el pie toca adelante, empuja hacia atrás y vuelve por el aire
    let fr, cr; if (ph < 1.9) { const q = ph / 1.9; fr = [-.2, -.107, lerp(.3, -.42, q)]; cr = q > .6 ? (q - .6) * 1.3 : 0; } else { const q = clamp((ph - 1.9) / 4.38), e = q * q * (3 - 2 * q); fr = [-.19 + Math.sin(q * Math.PI) * .03, -.107 + Math.sin(Math.pow(q, .7) * Math.PI) * .17, lerp(-.42, .3, e)]; cr = lerp(.52, -.12, e); }
    const m = Math.sin(ph - .5); const rema = { pel: [-.02, .85 + Math.cos(ph - .9) * -.025, .06], L: .44 + m * .07, lx: 0, yp: -.32, tw: .1, fI: [.0, 0, .14], fD: fr, yI: -.16, yD: -.1, cD: cr, mI: [.3, -.32, .1 - m * .26], mD: [-.32, -.32, .1 + m * .26], cab: 0 };
    const sd = Math.sign(dl) || 1, cruza = { pel: [.05 + sd * .1, .66, -.05], L: .3, lx: -.3, yp: -1.1, tw: .35, fI: [.06, 0, .22], fD: [.06, 0, -.24], yI: -1.1, yD: -1.45, cD: 0, mI: [-.12, -.18, .44], mD: [-.3, -.4, -.24], cab: 0 }, frena = { ...va, pel: [.07, .8, -.12], L: -.04, lx: -.14, mI: [.12, -.2, .45], mD: [-.1, -.2, -.44] };
    let P = mez(mez(quieto, va, 1 - esp), bala, ag); P = mez(P, rema, w.em); P = mez(P, frena, w.fr * (1 - der)); P = mez(P, cruza, der); P = mez(P, { ...va, pel: [.03, .84, -.02], L: .2, lx: -.2, mI: [.0, -.06, .5], mD: [-.05, -.04, -.5], fI: [.055, .0, .2], fD: [.055, .0, -.21] }, w.ai * (1 - po)); let flip = 0, sale = 0;
    if (po > .01) { if (c.truco === 'Kickflip') { flip = Math.min(1, (c.tT || 0) / .46) * 6.2832; sale = Math.sin(flip / 2) * .16 * po; P = mez(P, { ...va, pel: [.02, .98, -.02], L: .3, lx: -.2, fI: [.07, 0, .2], fD: [.07, 0, -.2], mI: [-.05, .02, .5], mD: [-.1, .04, -.48] }, po); } else if (c.truco === 'Agarre de tabla') P = mez(P, { ...va, pel: [.08, .8, -.04], L: .2, lx: -.75, fI: [.055, .1, .2], fD: [.055, .1, -.2], mI: [.2, .12, .42], mD: [.02, -.5, -.12] }, po); }
    w.flip = flip; w.subeT = po > .01 && c.truco === 'Agarre de tabla' ? .1 * po : 0; const ta = Math.tan(clamp(inc, -.8, .8)) * .45; const pie = f => [f[0], H + f[1] + sale + su * .1 + (f[1] < -.05 ? 0 : f[0] * ta), f[2]]; const pel = [P.pel[0] - lad * .06, H + (P.pel[1] - .192) * pata / .857 + su * .9, P.pel[2]], L = P.L - su * .5; const S = [pel[0] + P.lx * x.torso, pel[1] + x.torso * Math.cos(Math.hypot(L, P.lx)), pel[2] + x.torso * Math.sin(L)];
    const incl = f => qe(L * f, 0, -P.lx * f); const pq = incl(.62).multiply(qe(0, P.yp, 0)), local = new V3(L * .38, 0, -P.lx * .38).applyAxisAngle(Y, -P.yp);
    return { pel, pq, col: [local.x, P.tw - dl * .15, local.z], cab: [.05 + cab * .6, -.05 + P.cab - dl * .3, (c.incl || 0) * .25], mI: mas(S, P.mI), mD: mas(S, P.mD), cI: vira([.7, -.45, -.6], P.yp * .6), cD: vira([-.7, -.45, -.6], P.yp * .6), fI: pie(P.fI), fD: pie(P.fD), kI: vira([.05, .1, 1], P.yI * .75), kD: vira([-.05, .1, 1], P.yD * .75), pI: qe(0, P.yI, 0, 'YXZ'), pD: qe(P.cD, P.yD, 0, 'YXZ'), puno: .25 + ag * .4 };
  } };

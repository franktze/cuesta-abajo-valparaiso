// Tenidas del público: cada persona sale con su ropa, pelo, piel, cara y accesorios propios, sin bajar más texturas
import * as THREE from 'three';
const C = a => ({ value: a.map(h => new THREE.Color(h)) }), V3 = THREE.Vector3;
export const PALETAS = {
  pTela: C(['#c8321f', '#e07a1e', '#e9b92c', '#1f7a43', '#0f5a35', '#2a8f8c', '#2f6fc4', '#1d3768', '#6a3fa0', '#b23a78', '#e58aa5', '#f1ede2', '#bdbfc0', '#6b7075', '#2a2c30', '#141518', '#7a4a2a', '#b98f5e', '#d9c9a3', '#76803c', '#8fc7e0', '#8d1f2d', '#3f5c4a', '#ef6a4f', '#24364d', '#3b5a86', '#6d8db5', '#47423c', '#9a8f7c', '#59422f', '#a9b8c6', '#f4d35e']),
  pPelo: C(['#14100e', '#241711', '#3a2417', '#5a3a22', '#86592f', '#c29a58', '#6e2c17', '#8b8a88', '#d8d6d2', '#c2477e', '#2f7fa8', '#0f0e10']),
  pTono: { value: [[1, 1, 1], [.9, .83, .76], [.79, .67, .57], [.64, .5, .4], [1.05, .97, .93]].map(a => new V3(...a)) } };
const PANT = [7, 24, 25, 25, 26, 14, 15, 13, 27, 28, 18, 29, 19, 7, 25, 24], TRAJE = [14, 15, 24, 13, 27, 28];
const MUJER = 'negra tia lola abuela cabra nina senora morena'.split(' '), PROPIO = 'rayado chico don senora alto oficina maestro abuelo'.split(' '), NINOS = ['nina', 'nino'];
const CARAS = { jugador: 0, flaco: 0, rucio: 0, chico: 0, wanderer: 0, gorro: 0, nino: 0, maestro: 1, rayado: 1, oficina: 1, abuelo: 2, don: 2, negra: 3, lola: 3, cabra: 3, nina: 3, tia: 4, senora: 4, abuela: 5 };
// ---------- accesorios modelados sobre la cabeza y las manos de cada cuerpo ----------
export function accesorios(g, H) {
  const ix = n => H.indexOf(n), j = n => g.j[ix(n)], G0 = g.geos[1], hd = ix('head'), en = (G, i) => { let w = 0; for (let k = 0; k < 4; k++) if (G.B[i * 4 + k] === hd) w += G.W[i * 4 + k]; return w / 255; };
  let x1 = 0, y0 = 9, y1 = 0, z0 = 9, z1 = -9; const ojo = [0, 0, 0, -9, 0], pecho = [-9]; for (let i = 0; i < G0.nv; i++) { const u = G0.U[i * 2] / 65535, v = G0.U[i * 2 + 1] / 65535, x = G0.P[i * 3], y = G0.P[i * 3 + 1], z = G0.P[i * 3 + 2];
    if (u < .5 && v < .5 && en(G0, i) > .6) { x1 = Math.max(x1, Math.abs(x)); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    if (u > .75 && u < .875 && v > .5 && v < .625 && x > 0) { ojo[0] += x; ojo[1] += y; ojo[2] += z; ojo[3] = Math.max(ojo[3], z); ojo[4]++; } if (u > .5 && v < .5 && Math.abs(x) < .09 && Math.abs(y - j('spine_03')[1] - .03) < .08) pecho[0] = Math.max(pecho[0], z); }
  const hh = y1 - y0, zc = (z0 + z1) / 2 - .006, rx = x1 * .95 + .006, rz = (z1 - z0) / 2 * .97 + .004; g.hc = new V3(0, (y0 + y1) / 2, zc); g.ceja = y1 - hh * .33;
  const P = [], N = [], I = [], B = [], Q = []; const v = (p, n, zona, acc, b) => { P.push(...p); const l = Math.hypot(...n) || 1; N.push(n[0] / l * 127, n[1] / l * 127, n[2] / l * 127, 0); B.push(b, 0, 0, 0); Q.push(zona, b === hd ? 255 : 0, 0, acc); return P.length / 3 - 1; };
  const malla = (nu, nv, f, zona, acc, b) => { const i0 = P.length / 3, z = typeof zona === 'function' ? zona : () => zona; for (let a = 0; a <= nv; a++) for (let c = 0; c <= nu; c++) { const [p, n] = f(c / nu, a / nv); v(p, n, z(c / nu, a / nv), acc, b); } for (let a = 0; a < nv; a++) for (let c = 0; c < nu; c++) { const q = i0 + a * (nu + 1) + c; I.push(q, q + 1, q + nu + 2, q, q + nu + 2, q + nu + 1); } };
  const domo = (yb, yt, kx, kz, zona, acc, cu = 1) => malla(14, 5, (u, w) => { const a = u * 6.2832, e = w * Math.PI / 2, c = Math.pow(Math.cos(e), cu), s = Math.sin(e); return [[Math.sin(a) * rx * kx * c, yb + (yt - yb) * s, zc + Math.cos(a) * rz * kz * c], [Math.sin(a) * c, s * .9 + .05, Math.cos(a) * c]]; }, zona, acc, hd);
  // jockey: copa y visera
  const yb = y1 - hh * .33; domo(yb, y1 + .018, 1.05, 1.03, 7, 1, .8); malla(10, 2, (u, w) => { const a = (u - .5) * 2.5, k = 1.0 + w * (.62 * Math.cos(a * .72) ** 1.3), x = Math.sin(a) * rx * 1.05 * (1 + w * .06), z = zc + Math.cos(a) * rz * 1.03 * k; return [[x, yb + .004 - w * .012 - a * a * .012 * w, z], [0, 1, .2]]; }, 11, 1, hd);
  // gorro de lana con doblez y pompón
  const yg = y1 - hh * .37; domo(yg, y1 + .04, 1.07, 1.05, 10, 2, .75); malla(14, 3, (u, w) => { const a = u * 6.2832, k = 1.09 + Math.sin(w * Math.PI) * .07; return [[Math.sin(a) * rx * k, yg - .008 + w * .045, zc + Math.cos(a) * rz * k], [Math.sin(a), (w - .5), Math.cos(a)]]; }, 7, 2, hd); malla(7, 4, (u, w) => { const a = u * 6.2832, e = w * Math.PI, n = [Math.sin(a) * Math.sin(e), Math.cos(e), Math.cos(a) * Math.sin(e)]; return [[n[0] * .027, y1 + .056 + n[1] * .027, zc + n[2] * .027], n]; }, 9, 2, hd);
  // anteojos
  if (ojo[4]) { const ex = ojo[0] / ojo[4], ey = ojo[1] / ojo[4], ez = ojo[3] + .014; for (const s of [1, -1]) { malla(10, 1, (u, w) => { const a = u * 6.2832, c = Math.cos(a), d = Math.sin(a); return [[s * ex + c * .026 * w, ey - .001 + d * .02 * w * (d < 0 ? 1.1 : .9), ez - Math.abs(c * w) * .004], [c * .3, d * .3 + .15, 1]]; }, 8, 3, hd); malla(1, 1, (u, w) => [[s * (ex + .024 + (x1 + .003 - ex - .024) * Math.min(1, u * 1.0)), ey + .006 - w * .006, ez - .004 - u * (ez - zc + .005)], [s, 0, .2]], 8, 3, hd); } malla(1, 1, (u, w) => [[(u - .5) * 2 * (ex - .022), ey + .007 - w * .006, ez], [0, 0, 1]], 8, 3, hd); }
  // bufanda con dos puntas
  { const nk = j('neck_01'), b = ix('spine_03'), yn = nk[1] + .012, zn = nk[2] + .012, rr = .066 + rx * .16; malla(12, 6, (u, w) => { const a = u * 6.2832, e = w * 6.2832, k = rr + Math.cos(e) * .025; return [[Math.sin(a) * k, yn + Math.sin(e) * .034 - Math.cos(a) * .014, zn + Math.cos(a) * k * .95], [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)]]; }, 10, 5, b); const zp = Math.max(pecho[0], zn + .05); for (const [s, l] of [[.035, .3], [-.03, .22]]) malla(1, 5, (u, w) => [[s + (u - .5) * .062 + s * w * .4, yn - .01 - w * l, zn + rr * .95 + .012 + (zp + .02 - zn - rr * .95) * Math.min(1, w * 1.7)], [0, .1, 1]], 10, 5, b); }
  // banderín en la mano derecha
  { const b = ix('hand_r'), m = new V3(...j('middle_01_r')), h = new V3(...j('hand_r')), a = new V3(...j('index_01_r')).sub(new V3(...j('pinky_01_r'))).normalize(), c = h.clone().lerp(m, .85), d = m.clone().sub(h).normalize(), n = new V3().crossVectors(a, d); const p = (x, y, o = 0) => { const q = c.clone().addScaledVector(a, y).addScaledVector(d, x).addScaledVector(n, o); return [q.x, q.y, q.z]; }; for (const k of [0, 1]) malla(1, 1, (u, w) => [p(k ? 0 : (u - .5) * .012, -.08 + w * .6, k ? (u - .5) * .012 : 0), [n.x, n.y, n.z]], 9, 6, b); malla(5, 2, (u, w) => [p(-u * .34, .5 - .11 + (w - .5) * .22 * (1 - u * .92), Math.sin(u * 5) * .018), [n.x, n.y, n.z]], (u, w) => 7, 6, b); }
  const n = P.length / 3; for (const q of [1, 2]) { const G = g.geos[q], o = G.nv, x = (A, k) => { const z = new A.constructor((o + n) * k); z.set(A.subarray(0, o * k)); return z; }; const D = { P: x(G.P, 3), N: x(G.N, 4), U: x(G.U, 2), B: x(G.B, 4), W: x(G.W, 4) }; D.P.set(P, o * 3); D.N.set(N, o * 4); D.B.set(B, o * 4); for (let i = 0; i < n; i++) D.W[(o + i) * 4] = 255; const It = new G.I.constructor(G.I.length + I.length); It.set(G.I); I.forEach((i, k) => It[G.I.length + k] = i + o); Object.assign(G, D, { I: It, ni0: G.I.length, nv0: o, nv: o + n, Qa: Q }); }
}
// a qué parte pertenece cada vértice (piel, polera, pantalón, pelo…) y qué tan clara es la tela original
export function zonas(g, px, W, capa, H) {
  const hd = H.indexOf('head'), pel = g.j[1][1] - .02, me = z => { z.sort((a, b) => a - b); return z.length ? Math.max(.004, z[z.length >> 1]) : .2; }, claro = [[], [], []];
  g.geos.forEach((G, l) => { const nv = G.nv0 || G.nv, ni = G.ni0 || G.I.length, Q = G.Q = new Uint8Array(G.nv * 4), pa = new Int32Array(nv).map((_, i) => i), f = i => { while (pa[i] !== i) i = pa[i] = pa[pa[i]]; return i; }; for (let i = 0; i < ni; i += 3) { const a = f(G.I[i]); pa[f(G.I[i + 1])] = a; pa[f(G.I[i + 2])] = a; } const s = new Float32Array(nv), c = new Float32Array(nv); for (let i = 0; i < nv; i++) { const r = f(i); s[r] += G.P[i * 3 + 1]; c[r]++; }
    for (let i = 0; i < nv; i++) { const u = G.U[i * 2] / 65535, v = G.U[i * 2 + 1] / 65535; let z = 0, r = f(i); if (v < .5) z = u < .5 ? 1 : s[r] / c[r] < pel ? 3 : 2; else if (u < .5) z = v > .75 && 0 ? 6 : 4; if (v > .75 && u >= .5 && u < .75) z = 6; let w = 0; for (let k = 0; k < 4; k++) if (G.B[i * 4 + k] === hd) w += G.W[i * 4 + k];
      Q[i * 4] = z; Q[i * 4 + 1] = Math.min(255, w); Q[i * 4 + 2] = z === 4 && G.P[i * 3 + 1] > g.ceja - .012 ? 1 : 0; Q[i * 4 + 3] = z === 6 ? 7 : 0; if (z === 6) g.sombrero = 1;
      if (l === 1 && z > 1 && z < 5) { const o = (capa * W * W + Math.min(W - 1, v * W | 0) * W + Math.min(W - 1, u * W | 0)) * 4; if (px[o + 3] > 120) claro[z - 2].push(Math.pow(Math.max(px[o], px[o + 1], px[o + 2]) / 255, 2.2)); } }
    if (G.Qa) Q.set(G.Qa, nv * 4); });
  g.ref = new V3(...claro.map(me)); if (g.n === 'flaco') g.ref.x = -1; // su polera ya trae franjas: se pinta lisa y el dibujo va encima
}
// arma una tenida: [polera+dibujo+segundo color, pantalón+pelo+accesorio, cara+tono+contextura, accesorios]
export function tenida(g, r, gente, o = {}) {
  const e = (a, b) => a + Math.floor(r() * (b - a + 1)), de = a => a[Math.floor(r() * a.length)], n = g.n, mu = MUJER.includes(n), ni = NINOS.includes(n), mayor = CARAS[n] === 2 || CARAS[n] === 5, traje = n === 'oficina';
  const pol = traje ? de(TRAJE) : n === 'chico' || n === 'alto' ? de([14, 15, 16, 19, 22, 24, 21, 27, 13, 17]) : e(0, 31); let pol2 = e(0, 31); if (pol2 === pol || r() < .4) pol2 = pol === 11 ? 15 : 11; const dib = PROPIO.includes(n) || r() < .42 ? 0 : e(1, 7), pan = traje ? pol : n === 'senora' ? e(0, 31) : de(PANT);
  let pelo = mayor ? de([7, 8, 7, 8, 1]) : CARAS[n] === 1 || CARAS[n] === 4 ? de([0, 1, 2, 3, 7, 11, 1]) : de([0, 0, 1, 1, 2, 2, 3, 3, 4, 5, 6, 11]); if (!mayor && !ni && r() < .05) pelo = de([9, 10]); if (n === 'morena' || n === 'alto') pelo = de([0, 11, 1]);
  const fam = CARAS[n], capas = fam === undefined ? [gente.indexOf(g)] : gente.map((x, i) => CARAS[x.n] === fam || (fam === 1 && CARAS[x.n] === 0) ? i : -1).filter(i => i >= 0), capa = capas.length ? de(capas) : gente.indexOf(g), tono = fam === undefined ? 0 : de([0, 0, 1, 1, 2, 2, 3, 4]);
  let acc = 0; const q = r(); if (g.sombrero) { if (q < .45) acc |= 64; else if (q < .6) acc |= 1; } else if (!traje) { if (q < (mu ? .1 : .24)) acc |= 1; else if (q < (mu ? .24 : .34)) acc |= 2; } if (r() < .17) acc |= 4; if (r() < .1) acc |= 16; if (r() < .11) acc |= 32;
  return [pol + 32 * dib + 256 * pol2, pan + 32 * pelo + 512 * e(0, 31), capa + 32 * tono + 256 * (ni ? 2 : e(0, 5)), acc];
}
// reparte tipos y tenidas para que quienes quedan cerca no se parezcan
export function reparte(L, gente, r) {
  const n = gente.length; L.forEach((q, i) => { let m = null, mp = 1e9; const cerca = []; for (let k = i - 1; k >= 0 && k > i - 60; k--) { const d = Math.hypot(L[k].x - q.x, L[k].z - q.z); if (d < 7) cerca.push([L[k], d]); }
    for (let k = 0; k < 9; k++) { const t = Math.floor(r() * n), c = tenida(gente[t], r, gente); let p = 0; for (const [o, d] of cerca) { const w = 1 / (d + .6); if (o.t === t) p += 3 * w; if (o.c[0] % 32 === c[0] % 32) p += 1.6 * w; if (o.c[2] % 32 === c[2] % 32) p += .6 * w; if (o.c[3] && o.c[3] === c[3]) p += .4 * w; } if (p < mp) { mp = p; m = [t, c]; } }
    q.t = m[0]; q.c = m[1]; if (!NINOS.includes(gente[q.t].n)) q.e *= (gente[q.t].n === 'flaco' ? .89 : .95) + r() * .1; });
}
// ---------- sombreado ----------
export const VERT_V = `
attribute vec4 aQ;
#ifdef INSTG
 attribute vec4 iC;
 #define cV iC
#else
 uniform vec4 uVar;
 #define cV uVar
#endif
uniform vec3 pTela[32]; uniform vec3 pPelo[12]; uniform vec3 pTono[5]; uniform vec3 uCab; uniform vec3 uRef;
flat varying vec3 vC1; flat varying vec3 vC2; flat varying vec4 vK; varying vec3 vO;
bool bitA(float b){ return mod(floor(cV.w/floor(exp2(b)+.5)),2.)>.5; }
bool veAcc(){ return aQ.w<.5||(cV.x<0.?aQ.w>6.5:bitA(aQ.w-1.)); }
bool tapaPelo(){ return bitA(0.)||bitA(1.); }
float cabezon(){ return 1.; }
float ancho(){ return .93+.028*floor(cV.z/256.); }
void viste(){ vO=position; vK=vec4(aQ.x,0.,-1.,0.); vC1=vC2=vec3(1.); if(cV.x<0.) return; int z=int(aQ.x+.5); vec4 k=floor(cV+.5); vK.w=1.;
 if(z==1){ vK.z=mod(k.z,32.); vC1=pTono[int(mod(floor(k.z/32.),8.))]; }
 else if(z==2){ vC1=pTela[int(mod(k.x,32.))]; vC2=pTela[int(floor(k.x/256.))]; vK.y=mod(floor(k.x/32.),8.); vK.w=uRef.x; }
 else if(z==3){ vC1=pTela[int(mod(k.y,32.))]; vK.w=uRef.y; }
 else if(z==4){ vC1=pPelo[int(mod(floor(k.y/32.),16.))]; vK.w=uRef.z; }
 else if(z>=6){ vC1=pTela[int(floor(k.y/512.))]; vC2=mix(vec3(.85,.82,.74),vec3(.03),step(.45,dot(vC1,vec3(.33)))); } }
`;
export const FRAG_V = `flat varying vec3 vC1; flat varying vec3 vC2; flat varying vec4 vK; varying vec3 vO; float rG=.82;
float raya(float x,float a){ float f=abs(fract(x)-.5),w=fwidth(x); return smoothstep(a-w,a+w,f); }`;
export const FRAG_C = `int zG=int(vK.x+.5); vec4 cG=texture(tG,vec3(vG.xy,vK.z<0.?vG.z:vK.z)); if(zG<7&&cG.a<.45) discard; vec3 aG=cG.rgb; float lG=max(aG.r,max(aG.g,aG.b));
 float r1=raya(vO.y*7.5,.25),r2=raya(vO.y*22.,.3),r3=raya(vO.x*7.5+.25,.25),r4=raya(vO.y*7.5+.12,.42),r5=raya(vO.x*7.5,.42);
 if(vK.w!=0.){ if(zG==1) aG*=vC1; else if(zG<5&&zG>1){ float t=zG==4?clamp(pow(lG/vK.w,.55),.45,1.6):zG==2&&vK.w<0.?1.:clamp(lG/vK.w,.18,2.6); vec3 c=vC1; if(zG==2){ int d=int(vK.y+.5); if(d==1) c=mix(vC1,vC2,r1); else if(d==2) c=mix(vC1,vC2,r2); else if(d==3) c=mix(vC1,vC2,smoothstep(1.21,1.215,vO.y)*(1.-smoothstep(1.32,1.325,vO.y))); else if(d==4) c=mix(vC1,vC2,smoothstep(1.31,1.315,vO.y)); else if(d==5) c=mix(mix(vC1,vC1*.45,.5*r1+.5*r3),vC2,.7*max(r4,r5)); else if(d==6) c=mix(vC1,vC2,smoothstep(-.003,.003,vO.x)); else if(d==7) c=mix(vC1,vC2,smoothstep(.17,.175,abs(vO.x))); }
   aG=min(c*t,vec3(.92)); if(zG==4) rG=.55; }
  else if(zG==6) aG=mix(aG,vC1*clamp(lG*3.,.3,1.4),.6); }
 if(zG==7) aG=vC1; else if(zG==8){ aG=vec3(.012); rG=.12; } else if(zG==9) aG=vec3(.75,.72,.65); else if(zG==10) aG=mix(vC1,vC2,r2)*(.8+.2*sin(vO.x*420.)); else if(zG==11) aG=vC1*.7;
 diffuseColor.rgb*=aG;`;

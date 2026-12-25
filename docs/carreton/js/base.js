// Utilidades compartidas: azar con semilla, curvas suaves y el constructor de mallas
import * as THREE from 'three';
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const amort = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export const TAU = Math.PI * 2;
export function azar(seed) {
  let a = Math.imul(seed ^ 0x9e3779b9, 0x45d9f3b) >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = 0; i < 4; i++) r();
  r.en = (x, y) => x + (y - x) * r(); r.ent = (x, y) => Math.floor(r.en(x, y + 1)); r.de = l => l[Math.floor(r() * l.length)]; r.si = p => r() < p; r.signo = () => r() < .5 ? -1 : 1;
  return r;
}
const _c = new THREE.Color(), cache = new Map();
export function lin(hex) { let v = cache.get(hex); if (!v) { _c.set(hex); v = [_c.r, _c.g, _c.b]; cache.set(hex, v); } return v; }
// ruido de valor 2D
const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
export function ruido(x, y) { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return lerp(lerp(h2(i, j), h2(i + 1, j), f), lerp(h2(i, j + 1), h2(i + 1, j + 1), f), g); }
export const fbm = (x, y) => ruido(x, y) * .55 + ruido(x * 2.1, y * 2.1) * .28 + ruido(x * 4.3, y * 4.3) * .17;

// capas del material único del mundo (el número es la capa de la textura; de 19 en adelante son lisas)
export const M = { asfalto: 0, hormigon: 1, adoquin: 2, vereda: 3, calamina: 4, zinc: 5, oxido: 6, descascarado: 7, estuco: 8, estucoroto: 9, tinglado: 10, tablavieja: 11, tabla: 12, piedra: 13, tierra: 14, muro: 15, metalviejo: 16, cortina: 17, ladrillo: 18, pintura: 19, vidrio: 20, metal: 21, luz: 22, goma: 23, tela: 24, hoja: 25, casita: 26, vidauto: 27, pinauto: 28, cromo: 29, mural: 30 };
const ESC = [3, 3, 2.4, 2.2, 1.6, 1.8, 2, 2.6, 2.6, 2.6, 1.8, 1.8, 1.4, 2.2, 3, 2.4, 1.5, 1.6, 1.6]; // metros que cubre cada textura

export class Malla {
  constructor(cap = 4096) { this.n = 0; this.ni = 0; this._al(cap); this.I = new Uint32Array(cap * 2); }
  _al(c) { const g = (o, T, k) => { const a = new T(c * k); if (o) a.set(o); return a; }; this.cap = c; this.P = g(this.P, Float32Array, 3); this.N = g(this.N, Int8Array, 4); this.U = g(this.U, Float32Array, 2); this.C = g(this.C, Uint8Array, 4); this.L = g(this.L, Uint8Array, 4); }
  v(x, y, z, nx, ny, nz, u, v, c, ao, capa, extra = 0) {
    if (this.n >= this.cap) this._al(this.cap * 2);
    const i = this.n++, a = i * 3, b = i * 4;
    this.P[a] = x; this.P[a + 1] = y; this.P[a + 2] = z; this.N[b] = nx * 127; this.N[b + 1] = ny * 127; this.N[b + 2] = nz * 127;
    this.U[i * 2] = u; this.U[i * 2 + 1] = v;
    this.C[b] = Math.min(255, Math.sqrt(c[0]) * 180.3); this.C[b + 1] = Math.min(255, Math.sqrt(c[1]) * 180.3); this.C[b + 2] = Math.min(255, Math.sqrt(c[2]) * 180.3); this.C[b + 3] = ao * 255; this.L[b] = capa; this.L[b + 1] = extra; return i;
  }
  t(a, b, c) { if (this.ni + 3 > this.I.length) { const n = new Uint32Array(this.I.length * 2); n.set(this.I); this.I = n; } this.I[this.ni++] = a; this.I[this.ni++] = b; this.I[this.ni++] = c; }
  // cuadrilátero a,b,c,d en sentido antihorario visto de frente. o: {ao:[4], uv:[8], extra}
  q(a, b, c, d, capa, col, o = {}) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2], wx = c[0] - a[0], wy = c[1] - a[1], wz = c[2] - a[2];
    let nx = uy * wz - uz * wy + wy * vz - wz * vy, ny = uz * wx - ux * wz + wz * vx - wx * vz, nz = ux * wy - uy * wx + wx * vy - wy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    let uv = o.uv; const e = ESC[capa] || 1;
    if (!uv) { const L = Math.hypot(ux, uy, uz) || 1, ex = ux / L, ey = uy / L, ez = uz / L; const fx = ny * ez - nz * ey, fy = nz * ex - nx * ez, fz = nx * ey - ny * ex; const pr = p => [((p[0] - a[0]) * ex + (p[1] - a[1]) * ey + (p[2] - a[2]) * ez) / e + (o.du || 0), ((p[0] - a[0]) * fx + (p[1] - a[1]) * fy + (p[2] - a[2]) * fz) / e + (o.dv || 0)]; const B = pr(b), C = pr(c), D = pr(d); uv = [o.du || 0, o.dv || 0, B[0], B[1], C[0], C[1], D[0], D[1]]; if (o.gira) uv = [uv[1], uv[0], uv[3], uv[2], uv[5], uv[4], uv[7], uv[6]]; }
    const A = o.ao, x = o.extra || 0;
    const i = this.v(a[0], a[1], a[2], nx, ny, nz, uv[0], uv[1], col, A ? A[0] : 1, capa, x); this.v(b[0], b[1], b[2], nx, ny, nz, uv[2], uv[3], col, A ? A[1] : 1, capa, x); this.v(c[0], c[1], c[2], nx, ny, nz, uv[4], uv[5], col, A ? A[2] : 1, capa, x); this.v(d[0], d[1], d[2], nx, ny, nz, uv[6], uv[7], col, A ? A[3] : 1, capa, x);
    if (o.bor) for (let k = 0; k < 4; k++) this.L[(i + k) * 4 + 2] = k + 1; else if (capa === 20) { const h = 1 + Math.abs(Math.round(a[0] * 71 + a[1] * 37 + a[2] * 53)) % 254, an = Math.min(255, Math.hypot(ux, uy, uz) * 50); for (let k = 0; k < 4; k++) { this.L[(i + k) * 4 + 2] = h; this.L[(i + k) * 4 + 3] = an; } }
    this.t(i, i + 1, i + 2); this.t(i, i + 2, i + 3); return i;
  }
  tri(a, b, c, capa, col) { const i = this.q(a, b, c, c, capa, col); return i; }
  // caja orientada: centro, ejes x/y/z (vectores unitarios) y medias medidas
  caja(c, X, Y, Z, hx, hy, hz, capa, col, o = {}) {
    const p = (i, j, k) => [c[0] + X[0] * hx * i + Y[0] * hy * j + Z[0] * hz * k, c[1] + X[1] * hx * i + Y[1] * hy * j + Z[1] * hz * k, c[2] + X[2] * hx * i + Y[2] * hy * j + Z[2] * hz * k];
    const s = o.sin || '';
    o = { ...o, bor: 1 };
    if (!s.includes('f')) this.q(p(-1, -1, 1), p(1, -1, 1), p(1, 1, 1), p(-1, 1, 1), capa, col, o);
    if (!s.includes('b')) this.q(p(1, -1, -1), p(-1, -1, -1), p(-1, 1, -1), p(1, 1, -1), capa, col, o);
    if (!s.includes('r')) this.q(p(1, -1, 1), p(1, -1, -1), p(1, 1, -1), p(1, 1, 1), capa, col, o);
    if (!s.includes('l')) this.q(p(-1, -1, -1), p(-1, -1, 1), p(-1, 1, 1), p(-1, 1, -1), capa, col, o);
    if (!s.includes('t')) this.q(p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1), p(-1, 1, -1), capa, col, o);
    if (!s.includes('d')) this.q(p(-1, -1, -1), p(1, -1, -1), p(1, -1, 1), p(-1, -1, 1), capa, col, o);
  }
  // tubo entre dos puntos
  tubo(a, b, r, capa, col, lados = 6, r2 = r, ao = 1) {
    let dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; const L = Math.hypot(dx, dy, dz) || 1e-6; dx /= L; dy /= L; dz /= L;
    let ux, uy, uz; if (Math.abs(dy) < .9) { ux = -dz; uy = 0; uz = dx; } else { ux = 1; uy = 0; uz = 0; const k = dx; ux -= dx * k; uy -= dy * k; uz -= dz * k; } const l = Math.hypot(ux, uy, uz); ux /= l; uy /= l; uz /= l;
    const vx = dy * uz - dz * uy, vy = dz * ux - dx * uz, vz = dx * uy - dy * ux; const e = ESC[capa] || 1; let i0 = this.n;
    for (let k = 0; k <= lados; k++) { const t = k / lados * TAU, c = Math.cos(t), s = Math.sin(t), nx = ux * c + vx * s, ny = uy * c + vy * s, nz = uz * c + vz * s, uu = k / lados * TAU * r / e; this.v(a[0] + nx * r, a[1] + ny * r, a[2] + nz * r, nx, ny, nz, uu, 0, col, ao, capa); this.v(b[0] + nx * r2, b[1] + ny * r2, b[2] + nz * r2, nx, ny, nz, uu, L / e, col, ao, capa); }
    for (let k = 0; k < lados; k++) { const i = i0 + k * 2; this.t(i, i + 1, i + 2); this.t(i + 2, i + 1, i + 3); }
  }
  // cable con catenaria
  cable(a, b, flecha, r = .012, seg = 7, col = [.012, .012, .012]) { let p = a; for (let i = 1; i <= seg; i++) { const t = i / seg, q = [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - flecha * 4 * t * (1 - t), lerp(a[2], b[2], t)]; this.tubo(p, q, r, M.goma, col, 3); p = q; } }
  // disco/cilindro corto para ruedas: eje X local
  cil(c, eje, r, h, capa, col, lados = 16, tapa = capa, colT = col) {
    const a = [c[0] - eje[0] * h / 2, c[1] - eje[1] * h / 2, c[2] - eje[2] * h / 2], b = [c[0] + eje[0] * h / 2, c[1] + eje[1] * h / 2, c[2] + eje[2] * h / 2]; const i0 = this.n; this.tubo(a, b, r, capa, col, lados);
    for (const [q, s, o] of [[a, -1, 0], [b, 1, 1]]) { const m = this.v(q[0], q[1], q[2], eje[0] * s, eje[1] * s, eje[2] * s, 0, 0, colT, 1, tapa); const f = this.n; for (let k = 0; k <= lados; k++) { const j = (i0 + k * 2 + o) * 3; this.v(this.P[j], this.P[j + 1], this.P[j + 2], eje[0] * s, eje[1] * s, eje[2] * s, Math.cos(k / lados * TAU) * r, Math.sin(k / lados * TAU) * r, colT, 1, tapa); } for (let k = 0; k < lados; k++) s > 0 ? this.t(m, f + k, f + k + 1) : this.t(m, f + k + 1, f + k); }
  }
  geo() {
    const g = new THREE.BufferGeometry(), n = this.n;
    g.setAttribute('position', new THREE.BufferAttribute(this.P.slice(0, n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.N.slice(0, n * 4), 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(this.U.slice(0, n * 2), 2));
    g.setAttribute('aC', new THREE.BufferAttribute(this.C.slice(0, n * 4), 4, true)); g.setAttribute('aL', new THREE.BufferAttribute(this.L.slice(0, n * 4), 4, false));
    g.setIndex(new THREE.BufferAttribute(n < 65535 ? new Uint16Array(this.I.subarray(0, this.ni)) : this.I.slice(0, this.ni), 1)); g.computeBoundingSphere(); g.computeBoundingBox(); return g;
  }
}

// binario en base64: el visor de artifacts solo sirve texto e imágenes
export const traeBin = async u => { const t = atob(await (await fetch(u)).text()), a = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i); return a.buffer; };

// Pista: convierte la lista de tramos de una ruta en una línea central muestreada cada 0,5 m,
// con funciones de altura del suelo, obstáculos y tuercas. Todo determinista a partir de la semilla.
export const DS = 0.5;
export function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);

// Valores por defecto de cada tipo de tramo
const DEF = {
  rampa:    { len: 36, grade: 0, hw: 4.2, surf: 'madera' },
  tierra:   { len: 60, grade: 0.18, hw: 3.0, surf: 'tierra' },
  calle:    { len: 60, grade: 0.14, hw: 3.6, surf: 'cemento' },
  callejon: { len: 70, grade: 0.13, hw: 2.4, surf: 'adoquin' },
  escalera: { len: 50, grade: 0.48, hw: 1.9, surf: 'escalera' },
  malla:    { len: 60, grade: 0.32, hw: 1.8, surf: 'metal' },
  peralte:  { len: 50, grade: 0.08, hw: 3.0, surf: 'madera' },
  salto:    { len: 46, grade: 0.1, hw: 2.9, surf: 'cemento' },
  tunel:    { len: 45, grade: 0.12, hw: 2.6, surf: 'cemento' },
  muro:     { len: 60, grade: 0.11, hw: 3.2, surf: 'cemento' },
  taller:   { len: 26, grade: 0.05, hw: 3.6, surf: 'cemento' },
  atajo:    { len: 110, grade: 0.14, hw: 5.0, surf: 'adoquin' },
  meta:     { len: 90, grade: 0.015, hw: 5.5, surf: 'adoquin' }
};
// Perfil de los saltos (metros locales dentro del tramo)
export const JUMP = { k0: 10, lip: 16, o0: 19, o1: 26, l1: 35, H: 1.5 };
const JUMP_EXTRA = { caja: 0, camioneta: 0.15, contenedor: 0.5, cabina: 0.6 };

export function buildTrack(route) {
  const rng = mulberry(route.seed);
  const secs = [];
  let s = 0;
  for (const [type, o] of route.sections) {
    const d = DEF[type];
    const sec = Object.assign({ type, idx: secs.length, turn: 0 }, d, o);
    sec.len = o.len || d.len; sec.grade = o.grade != null ? o.grade : d.grade;
    sec.surf = o.surf || d.surf;
    sec.s0 = s; sec.s1 = s + sec.len; s = sec.s1;
    if (type === 'salto') sec.kind = o.kind || 'caja';
    if (type === 'muro') sec.side = (o.turn || 0) > 0 ? -1 : 1;
    if (type === 'atajo') sec.side = (o.turn || 0) >= 0 ? 1 : -1;
    secs.push(sec);
  }
  const total = s;
  const n = Math.ceil(total / DS) + 1;
  const X = new Float32Array(n), Y = new Float32Array(n), Z = new Float32Array(n), TH = new Float32Array(n),
    HW = new Float32Array(n), K = new Float32Array(n), G = new Float32Array(n), SEC = new Uint8Array(n);
  let x = 0, y = 0, z = 0, th = 0, prevG = 0.1, prevHW = 4.2, si = 0;
  for (let i = 0; i < n; i++) {
    const ss = i * DS;
    while (si < secs.length - 1 && ss >= secs[si].s1) { prevG = secs[si].gradeEnd ?? secs[si].grade; prevHW = secs[si].hw; si++; }
    const sec = secs[si], ls = ss - sec.s0;
    let g = sec.grade, hw = sec.hw;
    const rf = sec.flat ?? 12, rg = sec.rampG ?? 0.36, rhw = sec.hwEnd ?? 2.8;
    if (sec.type === 'rampa') g = ls < rf ? 0 : rg * smooth((ls - rf) / 3);
    else g = prevG + (g - prevG) * smooth(ls / (sec.type === 'escalera' || sec.type === 'malla' ? 3 : 7));
    if (sec.type === 'rampa') { hw = ls < rf ? sec.hw : sec.hw - (sec.hw - rhw) * smooth((ls - rf) / 6); sec.gradeEnd = rg; }
    else hw = prevHW + (hw - prevHW) * smooth(ls / 5);
    const tRel = clamp(ls / sec.len, 0, 1);
    // zig > 1: curvas alternadas izquierda-derecha dentro del tramo (cada una de "turn" grados)
    const zN = sec.zig || 1;
    const dth = (sec.turn || 0) * Math.PI / 180 * (Math.PI / 2) * zN * Math.sin(Math.PI * zN * tRel) * DS / sec.len;
    X[i] = x; Y[i] = y; Z[i] = z; TH[i] = th; HW[i] = hw; G[i] = g; SEC[i] = si; K[i] = dth / DS;
    th += dth; x += Math.sin(th) * DS; z -= Math.cos(th) * DS; y -= g * DS;
  }
  const meta = secs[secs.length - 1];
  const finishS = meta.s0 + 32;

  const T = {
    route, secs, total, n, X, Y, Z, TH, HW, K, G, SEC, finishS, rng,
    idx(s) { return clamp(Math.floor(s / DS), 0, n - 2); },
    secAt(s) { return secs[SEC[this.idx(s)]]; },
    baseY(s) { const i = this.idx(s), f = clamp(s / DS - i, 0, 1); return Y[i] + (Y[i + 1] - Y[i]) * f; },
    hwAt(s) { return HW[this.idx(s)]; },
    // Desplazamiento vertical extra (saltos, peralte)
    offset(s, u, sec) {
      sec = sec || this.secAt(s);
      const ls = s - sec.s0;
      if (sec.type === 'salto') return jumpProfile(sec, ls);
      // rampa curva pegada al muro pintado para subir al wallride
      if (sec.type === 'muro') { const w = 1.9, hw = this.hwAt(s), t = clamp((u * sec.side - (hw - w)) / w, 0, 1); return 1.05 * t * t * smooth((ls - 6) / 6) * smooth((sec.len - 4 - ls) / 6); }
      // lomos de tierra: ondas que te hacen volar si vas rápido
      if (sec.bumps && ls > 6 && ls < sec.len - 6) { const ph = (ls - 6) / sec.bumps.w; return sec.bumps.h * (0.5 - 0.5 * Math.cos(ph * Math.PI * 2)) * (0.85 + 0.15 * Math.sin(u * 1.7 + ph)); }
      if (sec.type === 'peralte') {
        const ramp = smooth(ls / 8) * smooth((sec.len - ls) / 8);
        return -Math.sign(sec.turn) * 0.62 * ramp * u + 0.62 * ramp * sec.hw * 0.0;
      }
      return 0;
    },
    ground(s, u) { return this.baseY(s) + this.offset(s, u); },
    // posición y ejes en el mundo
    frame(s, out) {
      const i = this.idx(s), f = clamp(s / DS - i, 0, 1);
      const th = TH[i] + (TH[i + 1] - TH[i]) * f;
      out.x = X[i] + (X[i + 1] - X[i]) * f; out.z = Z[i] + (Z[i + 1] - Z[i]) * f; out.y = Y[i] + (Y[i + 1] - Y[i]) * f;
      out.th = th; out.fx = Math.sin(th); out.fz = -Math.cos(th); out.rx = Math.cos(th); out.rz = Math.sin(th);
      return out;
    }
  };
  T.obstacles = []; T.nuts = []; T.cables = [];
  genContent(T, rng);
  return T;
}

export function jumpProfile(sec, ls) {
  const J = JUMP, H = J.H, ex = JUMP_EXTRA[sec.kind] || 0;
  if (ls < J.k0) return 0;
  if (ls < J.lip) { const t = (ls - J.k0) / (J.lip - J.k0); return H * t * t; }
  if (sec.kind === 'caja') {
    if (ls < J.o1) return H;
  } else {
    if (ls < J.o0) return 0;               // hueco: si no llegas, caes
    if (ls < J.o1) return H + ex;           // techo del obstáculo
  }
  if (ls < J.l1) { const t = (ls - J.o1) / (J.l1 - J.o1); return H * (1 - smooth(t)); }
  return 0;
}

// ---------- Contenido: obstáculos, cables, ropa tendida y tuercas ----------
function genContent(T, rng) {
  const O = T.obstacles, N = T.nuts;
  const add = (o) => { o.hit = false; O.push(o); };
  const nutRow = (s, u, count = 5, gap = 2.2, h = 0.9) => { for (let i = 0; i < count; i++) N.push({ s: s + i * gap, u, h, taken: false }); };
  for (const sec of T.secs) {
    const L = sec.len, hw = sec.hw;
    const lane = () => (rng() * 2 - 1) * (hw - 0.9);
    switch (sec.type) {
      case 'tierra':
        if (!sec.bumps) for (let k = 0; k < 3; k++) add({ kind: rng() < 0.5 ? 'caja' : 'barril', s: sec.s0 + 14 + k * (L - 20) / 3 + rng() * 6, u: lane(), hw: 0.45, hl: 0.45, h: 0.8 });
        nutRow(sec.s0 + 8, lane());
        break;
      case 'calle': {
        const m = Math.max(2, Math.round(L / 22));
        for (let k = 0; k < m; k++) {
          const ss = sec.s0 + 10 + k * (L - 14) / m + rng() * 5, r = rng();
          if (r < 0.3) { const u0 = lane(); for (let j = 0; j < 3; j++) add({ kind: 'cono', s: ss + j * 1.6, u: clamp(u0 + (j - 1) * 0.9, -hw + 0.4, hw - 0.4), hw: 0.22, hl: 0.22, h: 0.6, soft: true }); }
          else if (r < 0.55) add({ kind: 'caja', s: ss, u: lane(), hw: 0.5, hl: 0.5, h: 0.9 });
          else if (r < 0.8) add({ kind: 'barril', s: ss, u: lane(), hw: 0.38, hl: 0.38, h: 0.95 });
          else add({ kind: 'perro', s: ss, u: 0, u0: lane() * 0.6, hw: 0.45, hl: 0.3, h: 0.6, ph: rng() * 6 });
        }
        if (L > 45) T.cables.push({ s: sec.s0 + L * 0.55, hc: 2.35, kind: 'cable' });
        nutRow(sec.s0 + 6 + rng() * 10, lane());
        break;
      }
      case 'callejon':
        for (let k = 0; k < 2; k++) add({ kind: 'barril', s: sec.s0 + 18 + k * 30 + rng() * 8, u: lane(), hw: 0.38, hl: 0.38, h: 0.95 });
        T.cables.push({ s: sec.s0 + L * 0.35, hc: 2.7, kind: 'ropa' });
        T.cables.push({ s: sec.s0 + L * 0.75, hc: 2.5, kind: 'cable' });
        nutRow(sec.s0 + 10, 0, 6, 2.0);
        break;
      case 'atajo': {
        // el lado del atajo (sec.side) tiene más obstáculos; el lado principal solo conos
        for (let k = 0; k < 4; k++) add({ kind: rng() < 0.5 ? 'caja' : 'barril', s: sec.s0 + 18 + k * 20 + rng() * 6, u: sec.side * (1.4 + rng() * (hw - 2.2)), hw: 0.45, hl: 0.45, h: 0.9 });
        for (let k = 0; k < 2; k++) add({ kind: 'cono', s: sec.s0 + 30 + k * 34, u: -sec.side * (1.2 + rng() * (hw - 2)), hw: 0.22, hl: 0.22, h: 0.6, soft: true });
        nutRow(sec.s0 + 26, sec.side * (hw * 0.55), 6, 2.0);
        break;
      }
      case 'meta':
        nutRow(sec.s0 + 4, 0, 5, 2.4);
        break;
      case 'salto': {
        // tuercas en el aire sobre el salto: premio a quien vuela
        const J = JUMP, H = J.H + (sec.kind === 'caja' ? 0 : 0.6);
        for (let i = 0; i < 4; i++) { const t = i / 3; N.push({ s: sec.s0 + J.lip + 2 + t * 9, u: 0, h: 0.9 + H + 1.4 * Math.sin(Math.PI * (0.2 + 0.6 * t)), air: true, taken: false }); }
        break;
      }
      case 'muro':
        for (let i = 0; i < 5; i++) N.push({ s: sec.s0 + 18 + i * 3.5, u: sec.side * (hw - 0.5), h: 2.6, air: true, taken: false });
        break;
      case 'peralte':
        nutRow(sec.s0 + 14, -Math.sign(sec.turn) * (hw - 0.8), 6, 2.6);
        break;
      case 'tunel':
        nutRow(sec.s0 + 12, 0, 5, 2.2);
        break;
      default: break;
    }
  }
  O.sort((a, b) => a.s - b.s);
  N.sort((a, b) => a.s - b.s);
}

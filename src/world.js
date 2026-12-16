// Escenario 3D de Valparaíso generado a partir de la pista: cerro, casas de colores, escaleras de baranda azul,
// rampas de malla, peralte de madera, callejones con murales, vallas con público, cables, bahía y barcos.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { tex, muralCount } from './textures.js';
import { P, HOUSE_COLS } from './config.js';
import { DS, JUMP, mulberry } from './track.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t);
const F = {}, F2 = {};
const V = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), M4 = new THREE.Matrix4(), SC = new THREE.Vector3(), COL = new THREE.Color();

export const SKIES = {
  tarde: { top: '#6fa6cf', bot: '#f2dcae', fog: '#e9dcc0', sun: [0.4, 0.8, 0.45], sunCol: '#fff1d6', hemi: 1.0 },
  manana: { top: '#86bde3', bot: '#e3ecef', fog: '#dfe7ea', sun: [-0.5, 0.75, 0.4], sunCol: '#ffffff', hemi: 1.05 },
  atardecer: { top: '#4f63a0', bot: '#f0a25e', fog: '#e8b789', sun: [0.7, 0.35, 0.5], sunCol: '#ffd2a0', hemi: 0.85 }
};

// ---------- utilidades de geometría ----------
function ribbon(T, s0, s1, us, yfn, o = {}) {
  const step = o.step || 1, rows = Math.max(2, Math.ceil((s1 - s0) / step) + 1), cols = us.length;
  const pos = new Float32Array(rows * cols * 3), uv = new Float32Array(rows * cols * 2), idx = [];
  for (let r = 0; r < rows; r++) {
    const s = s0 + (s1 - s0) * r / (rows - 1); T.frame(s, F);
    for (let c = 0; c < cols; c++) {
      const u = typeof us[c] === 'function' ? us[c](s) : us[c], k = r * cols + c;
      pos[k * 3] = F.x + F.rx * u; pos[k * 3 + 1] = yfn(s, u); pos[k * 3 + 2] = F.z + F.rz * u;
      uv[k * 2] = (o.uA != null ? u * o.uA : c / (cols - 1)); uv[k * 2 + 1] = o.vL != null ? (s - (o.vOrigin || 0)) * o.vL : r / (rows - 1);
    }
  }
  for (let r = 0; r < rows - 1; r++) for (let c = 0; c < cols - 1; c++) { const a = r * cols + c, b = a + 1, d = a + cols, e = d + 1; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
// pared vertical que sigue la pista, en el desplazamiento lateral u
function wallStrip(T, s0, s1, u, bottom, top, o = {}) {
  const step = o.step || 1, rows = Math.max(2, Math.ceil((s1 - s0) / step) + 1);
  const pos = new Float32Array(rows * 2 * 3), uv = new Float32Array(rows * 2 * 2), idx = [];
  for (let r = 0; r < rows; r++) {
    const s = s0 + (s1 - s0) * r / (rows - 1); T.frame(s, F);
    const x = F.x + F.rx * u, z = F.z + F.rz * u, yb = bottom(s), yt = top(s);
    pos.set([x, yb, z, x, yt, z], r * 6);
    const vv0 = o.repeat ? (s - s0) * o.repeat : r / (rows - 1), vv = o.flip ? 1 - vv0 : vv0;
    uv.set([vv, 0, vv, o.vTop != null ? o.vTop : 1], r * 4);
  }
  for (let r = 0; r < rows - 1; r++) { const a = r * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
function lam(o) { return new THREE.MeshLambertMaterial(o); }
function placeOnTrack(obj, T, s, u, yOff = 0, pitch = true) {
  T.frame(s, F);
  obj.position.set(F.x + F.rx * u, T.baseY(s) + yOff, F.z + F.rz * u);
  obj.rotation.set(0, 0, 0); obj.rotation.order = 'YXZ';
  obj.rotation.y = -F.th; if (pitch) obj.rotation.x = -Math.atan(T.G[T.idx(s)]);
  return obj;
}

// ---------- terreno: búsqueda de la muestra más cercana ----------
function makeNearest(T) {
  const step = 16, coarse = [];
  for (let i = 0; i < T.n; i += step) coarse.push(i);
  return function nearest(x, z) {
    let best = 1e18, bi = 0;
    for (const i of coarse) { const dx = x - T.X[i], dz = z - T.Z[i], d = dx * dx + dz * dz; if (d < best) { best = d; bi = i; } }
    const a = Math.max(0, bi - step * 2), b = Math.min(T.n - 1, bi + step * 2);
    for (let i = a; i <= b; i += 2) { const dx = x - T.X[i], dz = z - T.Z[i], d = dx * dx + dz * dz; if (d < best) { best = d; bi = i; } }
    const th = T.TH[bi], dx = x - T.X[bi], dz = z - T.Z[bi];
    const lat = dx * Math.cos(th) + dz * Math.sin(th), along = dx * Math.sin(th) - dz * Math.cos(th);
    return { i: bi, d: Math.sqrt(best), lat, along };
  };
}

export function buildWorld(T, skyName = 'tarde') {
  const rng = mulberry(T.route.seed * 7 + 3);
  const sky = SKIES[skyName] || SKIES.tarde;
  const scene = new THREE.Scene();
  const root = new THREE.Group(); scene.add(root);
  const add = (m) => { root.add(m); return m; };
  scene.fog = new THREE.Fog(sky.fog, 140, 1500);
  scene.background = new THREE.Color(sky.fog);

  // cielo
  {
    const g = new THREE.SphereGeometry(4000, 24, 12);
    const top = new THREE.Color(sky.top), bot = new THREE.Color(sky.bot), cols = [];
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const t = clamp(p.getY(i) / 4000 * 2.2, 0, 1); const c = bot.clone().lerp(top, Math.pow(t, 0.7)); cols.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
    m.renderOrder = -10; scene.add(m); scene.userData.sky = m;
  }
  const hemi = new THREE.HemisphereLight('#fff8ec', '#6b5a48', 1.25 * sky.hemi); scene.add(hemi);
  const sun = new THREE.DirectionalLight(sky.sunCol, 1.6); sun.position.set(...sky.sun).multiplyScalar(100); scene.add(sun);
  scene.userData.lights = { hemi, sun, hemiBase: hemi.intensity, sunBase: sun.intensity };

  // ---------- dirección de la bahía ----------
  const n = T.n, last = n - 1;
  const bay = new THREE.Vector2(T.X[last] - T.X[0], T.Z[last] - T.Z[0]).normalize();
  const finish = { x: T.X[last], z: T.Z[last], y: T.Y[last] };
  const seaY = finish.y - 4;
  const nearest = makeNearest(T);

  // altura del terreno en un punto del mundo
  function terrainH(x, z, nr) {
    nr = nr || nearest(x, z);
    const i = nr.i, sec = T.secs[T.SEC[i]], hw = T.HW[i], by = T.Y[i];
    const e = Math.abs(nr.lat) - hw;
    const wob = Math.sin(x * 0.045) * Math.cos(z * 0.05) * 2.2 + Math.sin(x * 0.013 + z * 0.017) * 5;
    let under = by - 0.35;
    if (sec.type === 'peralte') under = by - 2.6;
    if (sec.type === 'rampa') under = sec.surf === 'madera' ? by - 3.5 : by - 0.35;
    if (sec.type === 'escalera' || sec.type === 'malla') under = by - 0.9;
    if (sec.type === 'tunel') under = by - 0.35;
    if (e < 0.6) return under;
    const flatK = sec.type === 'meta' ? 0.06 : sec.type === 'rampa' ? 0.12 : 1;
    const side = (nr.lat < 0 ? 0.36 : 0.2) * (T.route.hill || 1);
    let h = (sec.type === 'peralte' ? by - 2.6 - Math.min(e, 4) * 0.1 + Math.max(0, e - 4) * 0.5 * side : by - 0.35) + Math.min(e - 0.6, 60) * side * flatK * (sec.type === 'peralte' ? 0.3 : 1) + Math.max(0, e - 60) * 0.12 + wob * smooth((e - 4) / 30);
    // hacia la bahía: el cerro cae al mar
    const ab = (x - finish.x) * bay.x + (z - finish.z) * bay.y;
    if (ab > 10 && nr.d > 22) h = h + (seaY - 6 - h) * smooth((ab - 10) / 60);
    return h;
  }
  scene.userData.terrainH = terrainH;

  // ---------- terreno ----------
  let minX = 1e9, maxX = -1e9, minZ = 1e9, maxZ = -1e9;
  for (let i = 0; i < n; i += 4) { minX = Math.min(minX, T.X[i]); maxX = Math.max(maxX, T.X[i]); minZ = Math.min(minZ, T.Z[i]); maxZ = Math.max(maxZ, T.Z[i]); }
  const PAD = 340; minX -= PAD; maxX += PAD; minZ -= PAD; maxZ += PAD;
  {
    const step = 6, nx = Math.ceil((maxX - minX) / step) + 1, nz = Math.ceil((maxZ - minZ) / step) + 1;
    const pos = new Float32Array(nx * nz * 3), col = new Float32Array(nx * nz * 3), idx = [];
    const cDry = new THREE.Color('#9c8f5e'), cGreen = new THREE.Color('#5f7a3f'), cDirt = new THREE.Color('#7d5f43'), cRock = new THREE.Color('#9b9183');
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = minX + i * step, z = minZ + j * step, nr = nearest(x, z), h = terrainH(x, z, nr), k = j * nx + i;
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      const nz2 = Math.sin(x * 0.21 + z * 0.13) * 0.5 + 0.5, e = Math.abs(nr.lat) - T.HW[nr.i];
      COL.copy(cDry).lerp(cGreen, 0.35 + nz2 * 0.5).lerp(cDirt, e < 6 ? 0.6 : 0.1).lerp(cRock, h < seaY + 1 ? 0.8 : 0);
      col[k * 3] = COL.r; col[k * 3 + 1] = COL.g; col[k * 3 + 2] = COL.b;
    }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    add(new THREE.Mesh(g, lam({ vertexColors: true })));
  }

  // ---------- mar, barcos, grúas y cerros al otro lado de la bahía ----------
  {
    const t = tex.agua(); t.repeat.set(220, 220);
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), lam({ map: t, color: '#7fb0bd' }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(finish.x, seaY, finish.z); add(sea);
    const ang = Math.atan2(bay.x, -bay.y);
    const shipMat = [lam({ color: '#c94a2e' }), lam({ color: '#2b3e4f' }), lam({ color: '#efe6d2' }), lam({ color: '#d9a21b' })];
    for (let k = 0; k < 9; k++) {
      const d = 260 + rng() * 700, a = ang + (rng() - 0.5) * 1.4;
      const g = new THREE.Group(); const L = 30 + rng() * 60;
      const hull = new THREE.Mesh(new THREE.BoxGeometry(L, 7, L * 0.18), shipMat[k % 2]); hull.position.y = 2; g.add(hull);
      const br = new THREE.Mesh(new THREE.BoxGeometry(L * 0.18, 9, L * 0.15), shipMat[2]); br.position.set(-L * 0.35, 9, 0); g.add(br);
      for (let c = 0; c < 4; c++) { const ct = new THREE.Mesh(new THREE.BoxGeometry(L * 0.12, 4, L * 0.15), shipMat[(c + k) % 4]); ct.position.set(-L * 0.1 + c * L * 0.13, 7.5, 0); g.add(ct); }
      g.position.set(finish.x + Math.sin(a) * d, seaY, finish.z - Math.cos(a) * d); g.rotation.y = rng() * 3; add(g);
    }
    // grúas del puerto
    for (let k = 0; k < 4; k++) {
      const g = new THREE.Group(), m = lam({ color: k % 2 ? '#d9a21b' : '#b5432a' });
      const leg1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 40, 1.5), m); leg1.position.set(-6, 20, 0); g.add(leg1);
      const leg2 = leg1.clone(); leg2.position.x = 6; g.add(leg2);
      const boom = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 55), m); boom.position.set(0, 40, 14); g.add(boom);
      const a = ang + (k - 1.5) * 0.18, d = 150 + k * 18;
      g.position.set(finish.x + Math.sin(a) * d, seaY, finish.z - Math.cos(a) * d); g.rotation.y = -a; add(g);
    }
    // cerros lejanos (Viña y el otro lado de la bahía)
    const hillMat = lam({ color: '#8a96a0', flatShading: true });
    for (let k = 0; k < 9; k++) {
      const a = ang + (k - 4) * 0.28, d = 1500 + rng() * 300;
      const h = new THREE.Mesh(new THREE.ConeGeometry(260 + rng() * 200, 120 + rng() * 120, 7), hillMat);
      h.position.set(finish.x + Math.sin(a) * d, seaY + 30, finish.z - Math.cos(a) * d); add(h);
    }
  }

  // ---------- superficies de la pista ----------
  const mats = {
    cemento: lam({ map: tex.cemento() }), adoquin: lam({ map: tex.adoquin() }), tierra: lam({ map: tex.tierra() }),
    madera: lam({ map: tex.madera() }), piedra: lam({ map: tex.piedra(), side: THREE.DoubleSide }),
    malla: lam({ map: tex.malla(), alphaTest: 0.5, side: THREE.DoubleSide, color: '#5a5d60' }),
    mosaico: lam({ map: tex.mosaico() }), black: lam({ color: '#1d1d1f' }), azul: lam({ color: P.azul }),
    skirt: lam({ map: tex.madera(), side: THREE.DoubleSide, color: '#b48a5c' })
  };
  const groups = new Map(); // material -> geometrías para unir
  const put = (mat, g) => { if (!groups.has(mat)) groups.set(mat, []); groups.get(mat).push(g); };

  for (const sec of T.secs) {
    const { s0, s1, hw } = sec;
    const ys = (s, u) => T.baseY(s) + T.offset(s, u, sec) + 0.01;
    const hwf = s => T.hwAt(s);
    const edgeL = s => -hwf(s), edgeR = s => hwf(s);
    switch (sec.type) {
      case 'escalera': break; // se dibuja con peldaños
      case 'malla':
        put(mats.malla, ribbon(T, s0, s1, [edgeL, edgeR], (s, u) => T.baseY(s) + 0.02, { step: 1, uA: 0.5, vL: 0.5 }));
        break;
      case 'peralte': {
        const us = [0, 1, 2, 3, 4, 5, 6].map(k => (s) => -hwf(s) + 2 * hwf(s) * k / 6);
        put(mats.madera, ribbon(T, s0, s1, us, ys, { step: 0.7, uA: 0.25, vL: 0.25 }));
        const outer = -Math.sign(sec.turn);
        put(mats.skirt, wallStrip(T, s0, s1, outer * hw, s => T.baseY(s) - 2.6, s => ys(s, outer * hw) + 0.35, { repeat: 0.25 }));
        put(mats.skirt, wallStrip(T, s0, s1, -outer * hw, s => T.baseY(s) - 2.6, s => ys(s, -outer * hw), { repeat: 0.25 }));
        break;
      }
      case 'rampa': {
        put(mats[sec.surf] || mats.madera, ribbon(T, s0, s1 + 0.5, [s => -hwf(s) - (sec.surf === 'madera' ? 0 : 1.2), s => hwf(s) + (sec.surf === 'madera' ? 0 : 1.2)], ys, { step: 0.5, uA: 0.25, vL: 0.25 }));
        if (sec.surf === 'madera') {
          put(mats.skirt, wallStrip(T, s0, s1, -hw, s => T.baseY(s) - 3.6, s => T.baseY(s) + 0.9, { repeat: 0.25 }));
          put(mats.skirt, wallStrip(T, s0, s1, hw, s => T.baseY(s) - 3.6, s => T.baseY(s) + 0.9, { repeat: 0.25 }));
        }
        break;
      }
      case 'salto': {
        const J = JUMP, A = sec.s0;
        put(mats.cemento, ribbon(T, s0, s1, [s => -hwf(s) - 0.6, s => hwf(s) + 0.6], (s) => T.baseY(s) + 0.01, { step: 1, uA: 0.25, vL: 0.25 }));
        const kick = (a, b, mat) => {
          put(mat, ribbon(T, a, b, [edgeL, edgeR], (s, u) => T.baseY(s) + T.offset(s, u, sec) + 0.03, { step: 0.4, uA: 0.25, vL: 0.25 }));
          for (const sd of [-1, 1]) put(mats.skirt, wallStrip(T, a, b, sd * hwf(a), s => T.baseY(s), s => T.baseY(s) + T.offset(s, 0, sec) + 0.03, { step: 0.4, repeat: 0.25 }));
        };
        kick(A + J.k0, A + J.lip, mats.madera);
        if (sec.kind === 'caja') {
          put(mats.madera, ribbon(T, A + J.lip, A + J.o1, [edgeL, edgeR], (s) => T.baseY(s) + J.H + 0.03, { step: 1, uA: 0.25, vL: 0.25 }));
          for (const sd of [-1, 1]) put(mats.mosaico, wallStrip(T, A + J.lip, A + J.o1, sd * hwf(A + J.lip), s => T.baseY(s), s => T.baseY(s) + J.H + 0.03, { step: 1, repeat: 0.2 }));
        }
        kick(A + J.o1, A + J.l1, mats.madera);
        // pared de cierre del lip (cara vertical) para los saltos con hueco
        break;
      }
      case 'atajo': {
        const side = sec.side;
        put(mats.adoquin, ribbon(T, s0, s1, [edgeL, 0, edgeR], ys, { step: 1, uA: 0.25, vL: 0.25 }));
        break;
      }
      case 'muro': {
        const us = [-1, -0.5, 0, 0.3, 0.5, 0.65, 0.78, 0.9, 1].map(k => (s) => sec.side * (k * hwf(s) + (k === 1 ? 0.3 : 0)));
        if (sec.side < 0) us.reverse();
        put(mats.cemento, ribbon(T, s0, s1 + 0.5, us, ys, { step: 1, uA: 0.25, vL: 0.25 }));
        put(mats.madera, ribbon(T, s0 + 6, s1 - 4, [0.55, 0.7, 0.82, 0.92, 1].map(k => (s) => sec.side * k * hwf(s)).sort((a, b) => a(0) - b(0)), (s, u) => ys(s, u) + 0.015, { step: 1, uA: 0.25, vL: 0.25 }));
        break;
      }
      default: {
        const m = mats[sec.surf] || mats.cemento;
        const extra = (sec.type === 'calle' || sec.type === 'meta' || sec.type === 'taller') ? 1.2 : 0.3;
        put(m, ribbon(T, s0, s1 + 0.5, [s => -hwf(s) - extra, s => hwf(s) + extra], ys, { step: 1, uA: 0.25, vL: 0.25 }));
      }
    }
  }

  // ---------- escaleras (peldaños con borde amarillo y azul) y barandas ----------
  {
    const steps = [], noses = [];
    for (const sec of T.secs) {
      if (sec.type !== 'escalera' && sec.type !== 'malla') continue;
      const tl = 0.34, drop = sec.type === 'malla' ? 0.55 : 0;
      for (let s = sec.s0 + 1.5; s < sec.s1 - 0.5; s += tl) steps.push({ s, hw: T.hwAt(s), drop, sec });
    }
    const box = new THREE.BoxGeometry(1, 1, 1);
    const im = new THREE.InstancedMesh(box, lam({ map: tex.cemento(), color: '#c9c2b6' }), steps.length);
    const nm = new THREE.InstancedMesh(box, lam({ color: '#ffffff' }), steps.length);
    steps.forEach((st, k) => {
      T.frame(st.s, F); const top = T.baseY(st.s) - st.drop;
      E.set(0, -F.th, 0, 'YXZ'); Q.setFromEuler(E);
      V.set(F.x - F.fx * 0.17, top - 0.6, F.z - F.fz * 0.17); SC.set(st.hw * 2 + 0.2, 1.2, 0.36); M4.compose(V, Q, SC); im.setMatrixAt(k, M4);
      V.set(F.x, top + 0.005, F.z); SC.set(st.hw * 2 + 0.22, 0.05, 0.08); M4.compose(V, Q, SC); nm.setMatrixAt(k, M4);
      nm.setColorAt(k, COL.set(k % 2 ? '#e8c22a' : '#2e6fd1'));
    });
    add(im); add(nm);
    // barandas azules (escalera) o negras (malla)
    for (const sec of T.secs) {
      if (sec.type !== 'escalera' && sec.type !== 'malla') continue;
      const col = sec.type === 'escalera' ? '#2e6fd1' : '#202224', m = lam({ color: col });
      for (const sd of [-1, 1]) {
        const pts = [];
        for (let s = sec.s0; s <= sec.s1; s += 2) { T.frame(s, F); const u = sd * (T.hwAt(s) + 0.05); pts.push(new THREE.Vector3(F.x + F.rx * u, T.baseY(s) + 0.95, F.z + F.rz * u)); }
        if (pts.length < 2) continue;
        add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.045, 6), m));
        const posts = [];
        for (let s = sec.s0; s <= sec.s1; s += 1.6) posts.push(s);
        const pm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), m, posts.length);
        posts.forEach((s, k) => { T.frame(s, F); const u = sd * (T.hwAt(s) + 0.05); V.set(F.x + F.rx * u, T.baseY(s) + 0.45, F.z + F.rz * u); SC.set(1, 1.0, 1); M4.compose(V, Q.identity(), SC); pm.setMatrixAt(k, M4); });
        add(pm);
      }
    }
  }

  // ---------- paredes: callejones con murales, escaleras entre casas, muro del wallride ----------
  {
    const muralMats = []; for (let k = 0; k < muralCount; k++) muralMats.push(lam({ map: tex.mural(k), side: THREE.DoubleSide }));
    const wallMats = HOUSE_COLS.map(c => lam({ map: tex.fachada(), color: c, side: THREE.DoubleSide }));
    let mk = Math.floor(rng() * muralCount);
    for (const sec of T.secs) {
      const t = sec.type;
      if (t !== 'callejon' && t !== 'escalera' && t !== 'muro') continue;
      for (const sd of [-1, 1]) {
        if (t === 'muro' && sd !== sec.side) continue;
        const chunk = t === 'muro' ? 10 : 8;
        for (let a = sec.s0 + (t === 'escalera' ? 3 : 0); a < sec.s1 - 1; a += chunk) {
          const b = Math.min(sec.s1, a + chunk);
          const off = t === 'escalera' ? 0.9 : 0.25;
          const hgt = t === 'muro' ? 6.5 : 4.5 + rng() * 3.5;
          const useMural = t !== 'escalera' && (sec.mural || t === 'muro' || rng() < 0.5);
          const mat = useMural ? muralMats[(mk++) % muralCount] : wallMats[Math.floor(rng() * wallMats.length)];
          put(mat, wallStrip(T, a, b, sd * (T.hwAt(a) + off), s => T.baseY(s) - 1.2, s => T.baseY(s) + hgt, { step: 1, vTop: useMural ? 1 : hgt / 5, repeat: useMural ? 1 / (b - a) : 0.2, flip: useMural && sd > 0 }));
        }
      }
    }
  }

  // ---------- túnel de piedra ----------
  for (const sec of T.secs) {
    if (sec.type !== 'tunel') continue;
    const R = sec.hw + 0.7, us = [];
    for (let k = 0; k <= 10; k++) us.push(k);
    const angle = k => Math.PI * k / 10;
    const pos = [], uv = [], idx = [];
    const rows = Math.ceil(sec.len) + 1;
    for (let r = 0; r < rows; r++) {
      const s = sec.s0 + sec.len * r / (rows - 1); T.frame(s, F); const by = T.baseY(s);
      for (let k = 0; k <= 10; k++) { const a = angle(k), u = -Math.cos(a) * R, y = by - 0.3 + Math.sin(a) * (R + 0.6) + 0.3; pos.push(F.x + F.rx * u, y, F.z + F.rz * u); uv.push(k / 10 * 3, s * 0.25); }
    }
    for (let r = 0; r < rows - 1; r++) for (let k = 0; k < 10; k++) { const a = r * 11 + k, b = a + 1, c = a + 11, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    put(mats.piedra, g);
    // portales
    for (const s of [sec.s0, sec.s1]) {
      const fr = new THREE.Mesh(new THREE.TorusGeometry(R + 0.4, 0.7, 6, 16, Math.PI), lam({ map: tex.piedra() }));
      placeOnTrack(fr, T, s, 0, 0.0, false); add(fr);
      const top = new THREE.Mesh(new THREE.BoxGeometry(2 * R + 6, 4, 2), lam({ map: tex.piedra() })); placeOnTrack(top, T, s, 0, R + 2.4, false); add(top);
    }
  }
  for (const [mat, list] of groups) { const g = mergeGeometries(list, false); if (g) add(new THREE.Mesh(g, mat)); }

  // ---------- obstáculos grandes de los saltos ----------
  for (const sec of T.secs) {
    if (sec.type !== 'salto' || sec.kind === 'caja') continue;
    const J = JUMP, mid = sec.s0 + (J.o0 + J.o1) / 2, len = J.o1 - J.o0, H = J.H + ({ camioneta: 0.15, contenedor: 0.5, cabina: 0.6 })[sec.kind];
    const g = new THREE.Group();
    if (sec.kind === 'camioneta') {
      const body = lam({ color: '#1b1c1f' }), glass = lam({ color: '#3d5866' }), wheel = lam({ color: '#0d0d0d' }), rim = lam({ color: '#9aa0a4' });
      const bed = new THREE.Mesh(new THREE.BoxGeometry(2.2, H - 0.5, len), body); bed.position.y = 0.5 + (H - 0.5) / 2; g.add(bed);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.9, 2.2), glass); cab.position.set(0, H + 0.45, -len / 2 + 1.6); g.add(cab);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.12, 2.0), body); roof.position.set(0, H + 0.95, -len / 2 + 1.6); g.add(roof);
      for (const zx of [-len / 2 + 1.3, len / 2 - 1.3]) for (const sx of [-1.05, 1.05]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 14), wheel); w.rotation.z = Math.PI / 2; w.position.set(sx, 0.42, zx); g.add(w);
        const r = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 8), rim); r.rotation.z = Math.PI / 2; r.position.copy(w.position); g.add(r);
      }
    } else if (sec.kind === 'contenedor') {
      const t = tex.techo().clone(); t.needsUpdate = true; t.repeat.set(6, 1);
      const c = new THREE.Mesh(new THREE.BoxGeometry(2.5, H, len), lam({ map: t, color: '#b5432a' })); c.position.y = H / 2; g.add(c);
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(len * 0.8, 0.8), lam({ map: tex.sign('PUERTO DE VALPARAÍSO', '#b5432a', '#efe6d2'), side: THREE.DoubleSide }));
      sign.rotation.y = Math.PI / 2; sign.position.set(1.26, H * 0.6, 0); g.add(sign);
      const s2 = sign.clone(); s2.position.x = -1.26; g.add(s2);
    } else if (sec.kind === 'cabina') {
      const c = new THREE.Mesh(new THREE.BoxGeometry(2.4, H, len), lam({ color: '#b5432a' })); c.position.y = H / 2; g.add(c);
      const win = lam({ map: tex.fachada(), color: '#e3d9c4' });
      for (const sx of [-1.21, 1.21]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(len * 0.9, H * 0.5), win); w.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2; w.position.set(sx, H * 0.6, 0); g.add(w); }
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.85), lam({ map: tex.sign('EN REPARACIÓN', '#d9a21b', '#151515'), side: THREE.DoubleSide }));
      sign.position.set(0, H + 0.6, -len / 2); g.add(sign);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.6, 0.1), mats.black); post.position.set(0, H + 0.15, -len / 2); g.add(post);
      // rieles del ascensor subiendo por el cerro
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.25, 40), mats.black); rail.position.set(-6, 12, 0); rail.rotation.x = 0; g.add(rail);
    }
    placeOnTrack(g, T, mid, 0, 0, true); add(g);
    // rieles del ascensor (cabina) subiendo al costado
    if (sec.kind === 'cabina') {
      T.frame(mid, F);
      const rails = new THREE.Group();
      for (const off of [-0.8, 0.8]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 60), mats.black); r.position.x = off; rails.add(r); }
      const by = T.baseY(mid);
      rails.position.set(F.x + F.rx * -12, by + 14, F.z + F.rz * -12);
      rails.rotation.order = 'YXZ'; rails.rotation.y = -F.th + Math.PI / 2; rails.rotation.x = 0.5; add(rails);
    }
  }

  // ---------- vallas con público ----------
  {
    const fences = [], people = [];
    for (const sec of T.secs) {
      const t = sec.type;
      const fenced = (t === 'rampa' && sec.surf !== 'madera') || t === 'calle' || t === 'salto' || t === 'meta' || t === 'atajo' || t === 'taller' || (t === 'tierra' && sec.idx < 3) || t === 'peralte';
      if (!fenced) continue;
      const dens = t === 'meta' ? 1.6 : t === 'salto' ? 1.3 : 0.75;
      for (const sd of [-1, 1]) {
        if (t === 'peralte' && sd !== -Math.sign(sec.turn)) continue;
        for (let s = sec.s0 + 1; s < sec.s1; s += 2.5) {
          const hw = T.hwAt(s) + (t === 'calle' || t === 'meta' || t === 'taller' || t === 'rampa' ? 1.25 : 0.35);
          fences.push({ s, u: sd * hw, sd, sec });
          for (let k = 0; k < 2.5 * dens; k++) if (rng() < 0.8) people.push({ s: s + rng() * 2.5, u: sd * (hw + 0.6 + rng() * 1.8), sec });
        }
      }
    }
    // tramo de la meta: también hay público detrás de la línea de partida
    const fm = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.5, 1.1), lam({ map: tex.valla(), alphaTest: 0.5, side: THREE.DoubleSide, color: '#d0d4d6' }), fences.length);
    fences.forEach((f, k) => {
      T.frame(f.s + 1.25, F); const y = f.sec.type === 'peralte' ? T.baseY(f.s) + T.offset(f.s, f.u - f.sd * 0.35, f.sec) : f.sec.type === 'salto' ? T.baseY(f.s) : T.baseY(f.s);
      V.set(F.x + F.rx * f.u, y + 0.55, F.z + F.rz * f.u); E.set(0, -F.th + Math.PI / 2, 0, 'YXZ'); Q.setFromEuler(E); SC.set(1, 1, 1); M4.compose(V, Q, SC); fm.setMatrixAt(k, M4);
    });
    add(fm);
    // público: cuerpo con piernas, torso, brazos, cuello, cabeza y pelo (o jockey). Los brazos se animan en el shader:
    // unos aplauden con los brazos arriba, otros saludan con uno y otros miran con los brazos abajo.
    const P2 = crowdParts();
    const N2 = Math.min(people.length, 2200);
    scene.userData.uTime = scene.userData.uTime || { value: 0 };
    const crowdMat = (extra = {}) => {
      const m = lam(Object.assign({ color: '#ffffff' }, extra));
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uTime = scene.userData.uTime;
        const head = 'uniform float uTime;\nattribute float aArm;\n';
        const pose = `
          float hId = fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5453);
          float ph = float(gl_InstanceID) * 1.37;
          float ang = 0.1 + 0.05 * sin(uTime * 2.0 + ph);
          if (hId > 0.3) ang = (hId > 0.68 && aArm < 0.0) ? 0.25 : 2.3 + 0.5 * sin(uTime * (6.0 + hId * 3.0) + ph);
          if (hId > 0.88) ang = (aArm > 0.0) ? 1.4 + 0.25 * sin(uTime * 9.0 + ph) : 0.3;
          float th = aArm * ang;
          float cs = cos(th), sn = sin(th);
          vec2 pv = vec2(0.2 * aArm, 1.36);
          float jump = abs(sin(uTime * 5.0 + ph)) * (hId > 0.3 ? 0.14 : 0.03);`;
        sh.vertexShader = head + sh.vertexShader
          .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
          {` + pose + `
            if (aArm != 0.0) objectNormal.xy = vec2(cs * objectNormal.x - sn * objectNormal.y, sn * objectNormal.x + cs * objectNormal.y);
          }`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>
          {` + pose + `
            if (aArm != 0.0) { vec2 q = transformed.xy - pv; transformed.xy = pv + vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y); }
            transformed.y += jump;
          }`);
      };
      return m;
    };
    const meshes = ['clothes', 'legs', 'skin', 'hair'].map(k => { const m = new THREE.InstancedMesh(P2[k], crowdMat(), N2); m.frustumCulled = false; return m; });
    const shirt = ['#b5432a', '#d9a21b', '#1f5c6b', '#8fcfb5', '#e58fa6', '#e0752d', '#efe6d2', '#2e6fd1', '#151515', '#6f9a4a', '#ffffff', '#7a2f5a', '#c94040'];
    const pantsC = ['#2b3a55', '#1d1f24', '#3d4f6e', '#5a4a3a', '#6b6b6b', '#24324a', '#8a7a5a'];
    const skin = ['#e0b48f', '#c99a76', '#a87855', '#7d5638', '#f0c9a5', '#b98a66'];
    const hairC = ['#1a1410', '#2b1d14', '#3d2a1c', '#6b4a2a', '#9a7b4f', '#bdb6ad', '#1a1410', '#b5432a', '#d9a21b', '#1f5c6b'];
    for (let k = 0; k < N2; k++) {
      const p = people[k]; T.frame(p.s, F); const y = p.sec.type === 'peralte' ? T.baseY(p.s) + 0.6 * T.hwAt(p.s) + 0.4 : T.baseY(p.s) + 0.1;
      V.set(F.x + F.rx * p.u, y, F.z + F.rz * p.u); E.set(0, -F.th + (p.u > 0 ? -Math.PI / 2 : Math.PI / 2) + (rng() - 0.5) * 0.9, 0, 'YXZ'); Q.setFromEuler(E);
      const kid = rng() < 0.12, sc = kid ? 0.62 + rng() * 0.12 : 0.9 + rng() * 0.2, wd = sc * (0.92 + rng() * 0.18);
      SC.set(wd, sc, wd); M4.compose(V, Q, SC);
      meshes.forEach(m => m.setMatrixAt(k, M4));
      meshes[0].setColorAt(k, COL.set(shirt[Math.floor(rng() * shirt.length)]));
      meshes[1].setColorAt(k, COL.set(pantsC[Math.floor(rng() * pantsC.length)]));
      meshes[2].setColorAt(k, COL.set(skin[Math.floor(rng() * skin.length)]));
      meshes[3].setColorAt(k, COL.set(hairC[Math.floor(rng() * hairC.length)]));
    }
    meshes.forEach(m => add(m));
    scene.userData.crowdS = people.map(p => p.s);
  }

  // ---------- casas de colores (cerca y lejos) ----------
  {
    const houses = [];
    const isClear = (x, z, r) => { const nr = nearest(x, z); return nr.d > T.HW[nr.i] + r; };
    const tryHouse = (x, z, w, d, h, rot, minClear) => {
      const r = Math.hypot(w, d) / 2;
      if (!isClear(x, z, r + minClear)) return false;
      const nr = nearest(x, z), y = terrainH(x, z, nr);
      if (y < seaY + 1.5) return false;
      houses.push({ x, z, y: y - 1.2, w, d, h: h + 1.2, rot, c: HOUSE_COLS[Math.floor(rng() * HOUSE_COLS.length)] });
      return true;
    };
    // cerca de la pista: casas apiladas a ambos lados
    for (let i = 0; i < T.n; i += 9) {
      const sec = T.secs[T.SEC[i]];
      if (sec.type === 'rampa' && i * DS < 20) continue;
      for (const sd of [-1, 1]) {
        let e = sec.type === 'tunel' ? 2.2 : sec.type === 'meta' ? 7 : (sec.type === 'calle' || sec.type === 'taller') ? 4.2 : (sec.type === 'callejon' || sec.type === 'escalera' || sec.type === 'muro') ? 1.1 : 2.6;
        for (let k = 0; k < 3; k++) {
          const w = 4 + rng() * 4, d = 4 + rng() * 3.5, h = 3.5 + rng() * 5 + k * 1.5;
          const u = sd * (T.HW[i] + e + d / 2), th = T.TH[i];
          const x = T.X[i] + Math.cos(th) * u + Math.sin(th) * (rng() - 0.5) * 2, z = T.Z[i] + Math.sin(th) * u - Math.cos(th) * (rng() - 0.5) * 2;
          tryHouse(x, z, w, d, h, -th + (rng() - 0.5) * 0.15, 0.5);
          e += d + 0.6 + rng() * 2.5;
        }
      }
    }
    // lejos: el anfiteatro de cerros lleno de casitas (orden aleatorio para repartirlas parejo)
    const ang = Math.atan2(bay.x, -bay.y), cand = [];
    for (let x = minX + 20; x < maxX - 20; x += 12) for (let z = minZ + 20; z < maxZ - 20; z += 12) cand.push([x + (rng() - 0.5) * 8, z + (rng() - 0.5) * 8]);
    for (let k = cand.length - 1; k > 0; k--) { const j = Math.floor(rng() * (k + 1)); const t = cand[k]; cand[k] = cand[j]; cand[j] = t; }
    for (const [xx, zz] of cand) {
      if (houses.length > 5400) break;
      tryHouse(xx, zz, 4 + rng() * 3.5, 4 + rng() * 3, 3 + rng() * 5, -ang + (rng() - 0.5) * 0.6, 7);
    }
    const geo = new THREE.BoxGeometry(1, 1, 1); geo.translate(0, 0.5, 0);
    const im = new THREE.InstancedMesh(geo, lam({ map: tex.fachada() }), houses.length);
    const roofGeo = new THREE.BoxGeometry(1, 1, 1); roofGeo.translate(0, 0.5, 0);
    const rm = new THREE.InstancedMesh(roofGeo, lam({ map: tex.techo() }), houses.length);
    const roofCols = ['#8e3b24', '#5b5f63', '#9aa0a4', '#b5432a', '#6b4424', '#2f4f57'];
    houses.forEach((hh, k) => {
      V.set(hh.x, hh.y, hh.z); E.set(0, hh.rot, 0); Q.setFromEuler(E); SC.set(hh.w, hh.h, hh.d); M4.compose(V, Q, SC);
      im.setMatrixAt(k, M4); im.setColorAt(k, COL.set(hh.c));
      V.set(hh.x, hh.y + hh.h, hh.z); SC.set(hh.w + 0.4, 0.25, hh.d + 0.4); M4.compose(V, Q, SC);
      rm.setMatrixAt(k, M4); rm.setColorAt(k, COL.set(roofCols[k % roofCols.length]));
    });
    add(im); add(rm);
    scene.userData.houseCount = houses.length;
  }

  // ---------- postes y cables (muchos cables, como en los cerros) ----------
  {
    const poles = [], segs = [];
    for (const sec of T.secs) {
      if (!['calle', 'callejon', 'escalera', 'tierra', 'muro', 'atajo', 'malla', 'taller'].includes(sec.type)) continue;
      let sd = rng() < 0.5 ? -1 : 1;
      for (let s = sec.s0 + 5; s < sec.s1; s += 18 + rng() * 10) {
        T.frame(s, F); const u = sd * (T.hwAt(s) + (sec.type === 'calle' ? 1.0 : 0.5));
        const x = F.x + F.rx * u, z = F.z + F.rz * u, y = T.baseY(s);
        poles.push({ x, y, z, h: 7.5 + rng() * 1.5, sd, s });
        sd = rng() < 0.6 ? -sd : sd;
      }
    }
    const cat = (a, b, sag) => { const N3 = 10; let px = a.x, py = a.y, pz = a.z; for (let k = 1; k <= N3; k++) { const t = k / N3, x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t, y = a.y + (b.y - a.y) * t - sag * 4 * t * (1 - t); segs.push(px, py, pz, x, y, z); px = x; py = y; pz = z; } };
    for (let k = 0; k < poles.length; k++) {
      const p = poles[k];
      for (let w = 0; w < 3; w++) {
        const top = { x: p.x, y: p.y + p.h - w * 0.35, z: p.z };
        if (k + 1 < poles.length && Math.abs(poles[k + 1].s - p.s) < 40) { const q = poles[k + 1]; cat(top, { x: q.x, y: q.y + q.h - w * 0.35, z: q.z }, 0.6 + w * 0.3); }
        // cables cruzando a las casas del frente
        T.frame(p.s + 3 + w * 3, F); const u = -p.sd * (T.hwAt(p.s) + 4 + rng() * 3);
        cat(top, { x: F.x + F.rx * u, y: T.baseY(p.s) + 5.5 + rng() * 2, z: F.z + F.rz * u }, 0.8 + rng() * 0.8);
      }
    }
    const pg = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.14, 1, 6), lam({ color: '#5a4a3a' }), poles.length);
    poles.forEach((p, k) => { V.set(p.x, p.y + p.h / 2, p.z); SC.set(1, p.h, 1); M4.compose(V, Q.identity(), SC); pg.setMatrixAt(k, M4); });
    add(pg);
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
    add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: '#1a1a1a' })));
  }

  // ---------- cables colgando y ropa tendida (obstáculos) ----------
  for (const c of T.cables) {
    T.frame(c.s, F); const by = T.ground(c.s, 0), hw = T.hwAt(c.s) + 1.2;
    const pts = [];
    for (let k = 0; k <= 16; k++) { const t = k / 16, u = -hw + 2 * hw * t; pts.push(new THREE.Vector3(F.x + F.rx * u, by + c.hc + 1.4 - 1.4 * Math.sin(Math.PI * t), F.z + F.rz * u)); }
    add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, c.kind === 'cable' ? 0.03 : 0.02, 4), lam({ color: c.kind === 'cable' ? '#111' : '#ddd' })));
    if (c.kind === 'cable') {
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.35), lam({ map: tex.sign('¡NO TOCAR!', '#e0752d', '#151515', 256, 64), side: THREE.DoubleSide }));
      placeOnTrack(tag, T, c.s, 0, c.hc - 0.2 + (T.ground(c.s, 0) - T.baseY(c.s)), false); add(tag);
    } else {
      const cl = ['#e58fa6', '#efe6d2', '#2e6fd1', '#d9a21b', '#8fcfb5', '#b5432a'];
      for (let k = 1; k < 15; k += 1.5) {
        const p = pts[Math.round(k)], q = new THREE.Mesh(new THREE.PlaneGeometry(0.5 + rng() * 0.3, 0.6 + rng() * 0.4), lam({ color: cl[Math.floor(rng() * cl.length)], side: THREE.DoubleSide }));
        q.position.copy(p); q.position.y -= 0.35; q.rotation.y = -F.th; add(q);
      }
    }
  }

  // ---------- obstáculos pequeños ----------
  const obsMats = { caja: lam({ map: tex.madera(), color: '#c49a6c' }), barril: [lam({ color: '#b5432a' }), lam({ color: '#1f5c6b' }), lam({ color: '#5b5f63' })], cono: lam({ color: '#e0752d' }), conoB: lam({ color: '#f4f1ea' }), perro: lam({ color: '#8a6a48' }), perroO: lam({ color: '#3b2a1c' }) };
  for (const o of T.obstacles) {
    let m;
    if (o.kind === 'caja') { m = new THREE.Mesh(new THREE.BoxGeometry(o.hw * 2, o.h, o.hl * 2), obsMats.caja); m.geometry.translate(0, o.h / 2, 0); }
    else if (o.kind === 'barril') { m = new THREE.Mesh(new THREE.CylinderGeometry(o.hw, o.hw, o.h, 12), obsMats.barril[Math.floor(rng() * 3)]); m.geometry.translate(0, o.h / 2, 0); }
    else if (o.kind === 'cono') {
      m = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.6, 10), obsMats.cono); c.position.y = 0.3; m.add(c);
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.15, 0.1, 10), obsMats.conoB); b.position.y = 0.3; m.add(b);
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.42), obsMats.cono); base.position.y = 0.02; m.add(base);
    } else if (o.kind === 'perro') {
      m = new THREE.Group();
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.75), obsMats.perro); b.position.y = 0.45; m.add(b);
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.28), obsMats.perro); h.position.set(0, 0.68, -0.45); m.add(h);
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.08, 0.08), obsMats.perroO); ear.position.set(0, 0.8, -0.42); m.add(ear);
      for (const [lx, lz] of [[-0.1, -0.28], [0.1, -0.28], [-0.1, 0.28], [0.1, 0.28]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.32, 0.07), obsMats.perroO); l.position.set(lx, 0.16, lz); m.add(l); }
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.3), obsMats.perro); tail.position.set(0, 0.6, 0.48); tail.rotation.x = -0.6; m.add(tail);
    }
    o.mesh = m; add(m); positionObstacle(T, o, 0);
  }

  // ---------- tuercas ----------
  {
    const g = new THREE.CylinderGeometry(0.2, 0.2, 0.08, 6); g.rotateX(Math.PI / 2);
    const nm = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: '#e2c66a', emissive: '#3a2a00' }), T.nuts.length);
    nm.frustumCulled = false; add(nm); scene.userData.nutMesh = nm;
    T.nuts.forEach(nu => { T.frame(nu.s, F); nu.x = F.x + F.rx * nu.u; nu.z = F.z + F.rz * nu.u; nu.y = T.ground(nu.s, nu.u) + nu.h; nu.th = F.th; });
  }

  // ---------- arcos, letreros, taller, ascensores ----------
  const arch = (s, text, col, sub) => {
    const hw = T.hwAt(s) + 1.2, g = new THREE.Group();
    const m = lam({ color: col }), dark = lam({ color: '#151515' });
    const tor = new THREE.Mesh(new THREE.TorusGeometry(hw, 0.7, 10, 28, Math.PI), m); tor.position.y = 0; g.add(tor);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(hw * 1.5, hw * 0.38), lam({ map: tex.sign(text, col, '#151515', 1024, 256), side: THREE.DoubleSide }));
    sign.position.set(0, hw + 0.1, 0.75); g.add(sign);
    const s2 = sign.clone(); s2.position.z = -0.75; s2.rotation.y = Math.PI; g.add(s2);
    if (sub) { const st = new THREE.Mesh(new THREE.PlaneGeometry(hw * 1.2, hw * 0.16), lam({ map: tex.sign(sub, '#efe6d2', '#151515', 1024, 128), side: THREE.DoubleSide })); st.position.set(0, hw - 0.9, 0.76); g.add(st); }
    placeOnTrack(g, T, s, 0, 0, false); add(g);
    return g;
  };
  arch(9, 'CERRO ABAJO', '#d9a21b', T.route.name.split('→')[0].trim().toUpperCase());
  const metaSec = T.secs[T.secs.length - 1];
  arch(T.finishS, 'META', '#b5432a', (metaSec.place || '').toUpperCase());
  // línea de meta y de largada a cuadros
  {
    const c = document.createElement('canvas'); c.width = 128; c.height = 16; const gg = c.getContext('2d');
    for (let i = 0; i < 16; i++) for (let j = 0; j < 2; j++) { gg.fillStyle = (i + j) % 2 ? '#111' : '#f4f1ea'; gg.fillRect(i * 8, j * 8, 8, 8); }
    const tt = new THREE.CanvasTexture(c); tt.colorSpace = THREE.SRGBColorSpace;
    for (const s of [7.2, T.finishS]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(T.hwAt(s) * 2, 0.6), lam({ map: tt })); placeOnTrack(l, T, s, 0, 0.04, false); l.rotation.x = -Math.PI / 2; l.rotation.order = 'YXZ'; add(l); }
  }
  // banderines en la meta y la partida
  {
    const bt = tex.banderines(); const mat = lam({ map: bt, alphaTest: 0.5, side: THREE.DoubleSide });
    const lines = [];
    for (let s = metaSec.s0 + 8; s < metaSec.s1; s += 9) lines.push(s);
    lines.push(3, 14);
    for (const s of lines) {
      const hw = T.hwAt(s) + 2; const g = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, 0.5), mat);
      g.material.map.repeat.set(hw * 2 / 4, 1);
      placeOnTrack(g, T, s, 0, 5.6, false); add(g);
    }
  }
  // letreros de lugares colgando sobre la calle
  for (const sec of T.secs) {
    if (!sec.place || ['rampa', 'meta', 'salto'].includes(sec.type)) continue;
    const s = sec.s0 + 4, hw = T.hwAt(s) + 0.8;
    const name = sec.place.split('·')[0].trim().toUpperCase();
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(hw * 1.6, 6), 0.9), lam({ map: tex.sign(name, '#efe6d2', '#1f5c6b', 1024, 160), side: THREE.DoubleSide }));
    placeOnTrack(sign, T, s, 0, (sec.type === 'tunel' ? 4.6 : 5.0) + (sec.type === 'escalera' || sec.type === 'malla' ? 0.5 : 0), false); add(sign);
    if (sec.type !== 'tunel') for (const sd of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 5.6, 6), mats.black); placeOnTrack(p, T, s, sd * hw, 2.8, false); add(p); }
  }
  // taller
  for (const sec of T.secs) {
    if (sec.type !== 'taller') continue;
    const s = sec.s0 + sec.len / 2, sd = -1, hw = T.hwAt(s) + 2.6;
    const g = new THREE.Group();
    const roofT = document.createElement('canvas'); roofT.width = 64; roofT.height = 8; const rg = roofT.getContext('2d');
    for (let i = 0; i < 8; i++) { rg.fillStyle = i % 2 ? '#efe6d2' : '#1f5c6b'; rg.fillRect(i * 8, 0, 8, 8); }
    const rtex = new THREE.CanvasTexture(roofT); rtex.colorSpace = THREE.SRGBColorSpace;
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4, 1.6, 4, 1, true), lam({ map: rtex, side: THREE.DoubleSide })); roof.rotation.y = Math.PI / 4; roof.position.y = 3.4; g.add(roof);
    for (const [x, z] of [[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6), mats.black); p.position.set(x, 1.3, z); g.add(p); }
    const bench = new THREE.Mesh(new THREE.BoxGeometry(3, 0.9, 1), lam({ map: tex.madera() })); bench.position.set(0, 0.45, 1.6); g.add(bench);
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.1, 6, 16), mats.black); tire.position.set(1.4, 1.1, 1.6); g.add(tire);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.9), lam({ map: tex.sign((sec.place || 'TALLER').toUpperCase(), '#d9a21b', '#151515', 1024, 192), side: THREE.DoubleSide }));
    sign.position.set(0, 2.75, -2.7); g.add(sign);
    placeOnTrack(g, T, s, sd * hw, 0, false); g.rotation.y += Math.PI / 2; add(g);
    sec.tallerS = s;
  }
  // ascensores en los cerros (decoración con su nombre)
  T.route.ascensores.forEach((name, k) => {
    const s = T.total * (0.2 + 0.28 * k) + rng() * 20, sd = k % 2 ? 1 : -1;
    T.frame(s, F); const by = T.baseY(s);
    const g = new THREE.Group(), red = lam({ color: k % 2 ? '#1f5c6b' : '#b5432a' }), blk = mats.black;
    for (const off of [-0.7, 0.7]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 46), blk); r.position.set(off, 0, 0); g.add(r); }
    const cab = new THREE.Mesh(new THREE.BoxGeometry(2, 2.2, 3), red); cab.position.set(0, 1.4, -4); g.add(cab);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.9), lam({ map: tex.fachada(), color: '#ddd' })); win.position.set(1.01, 1.7, -4); win.rotation.y = Math.PI / 2; g.add(win);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5, 0.8), lam({ map: tex.sign(name.toUpperCase(), '#efe6d2', '#151515', 1024, 160), side: THREE.DoubleSide }));
    sign.position.set(0, 3.2, 21); sign.rotation.x = 0.6; g.add(sign);
    const lat = sd * (T.hwAt(s) + 24);
    g.position.set(F.x + F.rx * lat, 0, F.z + F.rz * lat);
    g.position.y = terrainH(g.position.x, g.position.z) + 12;
    g.rotation.order = 'YXZ'; g.rotation.y = -F.th + (sd > 0 ? -Math.PI / 2 : Math.PI / 2); g.rotation.x = 0.52; add(g);
  });

  // estructura de madera bajo la rampa de partida
  {
    const posts = [];
    if (T.secs[0].surf === 'madera') for (let s = 0; s < T.secs[0].len; s += 3) for (const sd of [-1, 1]) posts.push([s, sd * (T.hwAt(s) - 0.2)]);
    const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.25, 1, 0.25), lam({ color: '#6b4424' }), posts.length);
    posts.forEach(([s, u], k) => { T.frame(s, F); const top = T.baseY(s), bot = top - 4.5; V.set(F.x + F.rx * u, (top + bot) / 2, F.z + F.rz * u); SC.set(1, top - bot, 1); M4.compose(V, Q.identity(), SC); pm.setMatrixAt(k, M4); });
    add(pm);
  }
  // postes del peralte
  for (const sec of T.secs) {
    if (sec.type !== 'peralte') continue;
    const posts = [];
    for (let s = sec.s0; s < sec.s1; s += 2.5) posts.push(s);
    const outer = -Math.sign(sec.turn);
    const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 1, 0.2), lam({ color: '#6b4424' }), posts.length);
    posts.forEach((s, k) => { T.frame(s, F); const u = outer * (T.hwAt(s) + 0.15); const top = T.ground(s, outer * T.hwAt(s)) + 0.9, bot = T.baseY(s) - 2.6; V.set(F.x + F.rx * u, (top + bot) / 2, F.z + F.rz * u); SC.set(1, top - bot, 1); M4.compose(V, Q.identity(), SC); pm.setMatrixAt(k, M4); });
    add(pm);
  }
  // divisor del atajo (vallas y letrero)
  for (const sec of T.secs) {
    if (sec.type !== 'atajo') continue;
    const fm = []; for (let s = sec.s0 + 8; s < sec.s1 - 8; s += 2.5) fm.push(s);
    const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.5, 1.0), lam({ map: tex.valla(), alphaTest: 0.5, side: THREE.DoubleSide, color: '#d9a21b' }), fm.length);
    fm.forEach((s, k) => { T.frame(s + 1.25, F); V.set(F.x, T.baseY(s) + 0.5, F.z); E.set(0, -F.th + Math.PI / 2, 0, 'YXZ'); Q.setFromEuler(E); SC.set(1, 1, 1); M4.compose(V, Q, SC); m.setMatrixAt(k, M4); });
    add(m);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.9), lam({ map: tex.sign(sec.side > 0 ? 'ATAJO →' : '← ATAJO', '#e0752d', '#151515', 512, 160), side: THREE.DoubleSide }));
    placeOnTrack(sg, T, sec.s0 + 6, 0, 1.8, false); add(sg);
    sec.dividerA = sec.s0 + 8; sec.dividerB = sec.s1 - 8;
  }

  scene.userData.bay = bay; scene.userData.seaY = seaY;
  return scene;
}

export function positionObstacle(T, o, time) {
  let u = o.u;
  if (o.kind === 'perro' && !o.hit) { u = o.u0 + Math.sin(time * 1.3 + o.ph) * (T.hwAt(o.s) - 0.8); o.u = u; }
  T.frame(o.s, F);
  const m = o.mesh; if (!m) return;
  if (o.fly) return;
  m.position.set(F.x + F.rx * u, T.ground(o.s, u), F.z + F.rz * u);
  m.rotation.set(0, -F.th + (o.kind === 'perro' ? (Math.cos(time * 1.3 + o.ph) > 0 ? Math.PI / 2 : -Math.PI / 2) : 0), 0);
}

// Piezas del público (una sola figura, cuatro materiales). aArm marca los brazos: -1 izquierdo, 1 derecho.
function crowdParts() {
  const tag = (g, a) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count; g.setAttribute('aArm', new THREE.BufferAttribute(new Float32Array(n).fill(a), 1)); return g; };
  const seg = (a, b, r1, r2, rad = 6) => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
    const g = new THREE.CylinderGeometry(r2, r1, L, rad, 1, false);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    g.applyQuaternion(q); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); return g;
  };
  const sph = (r, x, y, z, sx = 1, sy = 1, sz = 1, w = 8, h = 6, tl = 0, tlen = Math.PI) => { const g = new THREE.SphereGeometry(r, w, h, 0, Math.PI * 2, tl, tlen); g.scale(sx, sy, sz); g.translate(x, y, z); return g; };
  const clothes = [], legs = [], skin = [], hair = [];
  // liviano: ~230 triángulos por persona (hay miles)
  for (const x of [-0.09, 0.09]) {
    legs.push(tag(seg([x, 0.06, 0.02], [x * 1.1, 0.92, 0], 0.06, 0.085, 5), 0));
    const sh = new THREE.BoxGeometry(0.1, 0.07, 0.22); sh.translate(x, 0.035, 0.05); legs.push(tag(sh, 0));
  }
  const torso = new THREE.CylinderGeometry(0.21, 0.16, 0.6, 7, 1); torso.scale(1, 1, 0.7); torso.translate(0, 1.17, 0); clothes.push(tag(torso, 0));
  for (const sd of [-1, 1]) {
    const x = 0.2 * sd;
    clothes.push(tag(seg([x, 1.42, 0], [x * 1.12, 1.12, 0.0], 0.055, 0.065, 5), sd));
    skin.push(tag(seg([x * 1.12, 1.12, 0], [x * 1.15, 0.8, 0.03], 0.04, 0.05, 5), sd));
  }
  skin.push(tag(seg([0, 1.46, 0], [0, 1.56, 0], 0.05, 0.05, 5), 0));
  skin.push(tag(sph(0.11, 0, 1.66, 0, 0.92, 1.12, 1, 7, 5), 0));
  hair.push(tag(sph(0.118, 0, 1.69, -0.015, 0.95, 1.05, 1.03, 7, 3, 0, Math.PI * 0.55), 0));
  return { clothes: mergeGeometries(clothes), legs: mergeGeometries(legs), skin: mergeGeometries(skin), hair: mergeGeometries(hair) };
}

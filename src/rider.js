// Modelos de corredores (bici y carretón) y la vista en primera persona (manubrio / tabla con cuerda).
import * as THREE from 'three';
import { tex } from './textures.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const lerp = (a, b, t) => a + (b - a) * t;
const lam = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o));
function cyl(r1, r2, h, m, seg = 8) { return new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); }
function box(w, h, d, m) { return new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); }
// cilindro entre dos puntos
function limb(a, b, r, m) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length();
  const c = cyl(r, r * 0.9, L, m, 7); c.position.copy(A).add(B).multiplyScalar(0.5);
  c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return c;
}

// Corredor visto desde afuera (rivales y tercera persona). Mira hacia -Z, origen en el suelo.
// Cuerpo armado con cápsulas y articulaciones (cadera, rodillas, hombros, codos) para que se vea como persona:
// casco integral con visera y antiparras, polera con número, guantes, rodilleras y zapatillas.
const capsule = (a, b, r, m, seg = 8) => {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = Math.max(0.001, d.length());
  const c = new THREE.Mesh(new THREE.CapsuleGeometry(r, L, 3, seg), m); c.position.copy(A).add(B).multiplyScalar(0.5);
  c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return c;
};
function numberTex(num, col) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d');
  x.fillStyle = col; x.fillRect(0, 0, 128, 128);
  x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, 96, 128, 32);
  x.fillStyle = '#efe6d2'; x.beginPath(); x.arc(64, 54, 36, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#151515'; x.font = 'bold 46px "Arial Black", Impact, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(num), 64, 56);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function makeHead(helmetCol, skin, full) {
  const g = new THREE.Group(), dark = lam('#1b1b1d'), helmet = lam(helmetCol);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), skin); head.scale.set(0.9, 1.08, 1); g.add(head);
  if (full) {
    // casco integral de descenso: cúpula, mentonera, visera y antiparras
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 10), helmet); dome.scale.set(0.95, 1, 1.12); dome.position.set(0, 0.03, 0.01); g.add(dome);
    const chin = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 6, 12, Math.PI), helmet); chin.rotation.set(Math.PI / 2, 0, Math.PI); chin.position.set(0, -0.07, -0.06); g.add(chin);
    const peak = box(0.2, 0.015, 0.1, helmet); peak.position.set(0, 0.11, -0.15); peak.rotation.x = 0.25; g.add(peak);
    const gog = box(0.2, 0.05, 0.04, lam('#e0752d', { emissive: '#3a1a00' })); gog.position.set(0, 0.01, -0.145); g.add(gog);
    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.012, 4, 16), dark); strap.rotation.x = Math.PI / 2; strap.position.y = 0.01; strap.scale.set(1, 1.15, 1); g.add(strap);
  } else {
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), helmet); shell.position.y = 0.02; g.add(shell);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 4), skin); nose.position.set(0, -0.01, -0.1); g.add(nose);
    const strap = box(0.2, 0.012, 0.012, dark); strap.position.set(0, -0.08, -0.02); g.add(strap);
  }
  return g;
}
export function makeRider(veh, col, helmetCol = '#efe6d2', num = 7) {
  const g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  const skins = ['#e0b48f', '#c99a76', '#a87855', '#7d5638'];
  const jersey = lam(col), jerseyNum = lam('#ffffff', { map: numberTex(num, col) }), dark = lam('#1b1b1d'), skin = lam(skins[num % skins.length]);
  const pants = lam('#2a2a2e'), glove = lam('#30343a'), pad = lam('#3c3f44'), shoe = lam('#151515');
  const P = {}; // articulaciones para animar (superman, sin manos)
  if (veh === 'carreton') {
    const wood = lam('#9a6a3c', { map: tex.madera() }), metal = lam('#9aa0a4');
    const board = box(0.5, 0.06, 1.25, wood); board.position.y = 0.2; body.add(board);
    for (const z of [-0.55, 0.55]) for (const x of [-0.3, 0.3]) { const w = cyl(0.09, 0.09, 0.06, metal, 12); w.rotation.z = Math.PI / 2; w.position.set(x, 0.09, z); body.add(w); }
    const ax = box(0.66, 0.05, 0.06, dark); ax.position.set(0, 0.14, -0.55); body.add(ax);
    const rope = lam('#d8c9a0');
    // persona sentada: caderas atrás, rodillas arriba, pies en el eje delantero
    const torsoG = new THREE.Group(); torsoG.position.set(0, 0.32, 0.28); body.add(torsoG); P.torso = torsoG;
    const t1 = capsule([0, 0.02, 0], [0, 0.42, -0.1], 0.15, jersey, 10); t1.scale.set(1, 1, 0.75); torsoG.add(t1);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.24), jerseyNum); back.position.set(0, 0.26, 0.075); back.rotation.x = -0.25; torsoG.add(back);
    const hd = makeHead(helmetCol, skin, false); hd.position.set(0, 0.66, -0.15); torsoG.add(hd);
    for (const sd of [-1, 1]) {
      const x = 0.1 * sd;
      body.add(capsule([x, 0.32, 0.25], [x * 1.4, 0.62, -0.12], 0.075, pants));     // muslo
      body.add(capsule([x * 1.4, 0.62, -0.12], [x * 1.6, 0.26, -0.5], 0.06, pants)); // canilla
      const kp = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), pad); kp.position.set(x * 1.4, 0.63, -0.14); body.add(kp);
      const sh = box(0.1, 0.08, 0.22, shoe); sh.position.set(x * 1.6, 0.22, -0.56); body.add(sh);
      const arm = new THREE.Group(); arm.position.set(0.17 * sd, 0.38, -0.08); torsoG.add(arm); P['arm' + sd] = arm;
      arm.add(capsule([0, 0, 0], [0.04 * sd, -0.2, -0.16], 0.05, jersey));
      arm.add(capsule([0.04 * sd, -0.2, -0.16], [0.02 * sd, -0.2, -0.42], 0.042, skin));
      const gl = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), glove); gl.position.set(0.02 * sd, -0.2, -0.45); arm.add(gl);
    }
    // cuerda de las manos al eje
    body.add(capsule([-0.15, 0.48, -0.25], [-0.3, 0.16, -0.55], 0.01, rope, 4));
    body.add(capsule([0.15, 0.48, -0.25], [0.3, 0.16, -0.55], 0.01, rope, 4));
    g.userData.pose = (r) => {
      const grab = r.grab ? 1 : 0;
      torsoG.rotation.x = lerp(torsoG.rotation.x, grab ? 0.55 : -0.05 - Math.min(r.v, 25) * 0.01, 0.2);
      P['arm-1'].rotation.x = lerp(P['arm-1'].rotation.x, grab ? 0.9 : 0, 0.2);
    };
  } else {
    const frameM = lam(col), tire = lam('#141414'), metal = lam('#9aa0a4'), gold = lam('#d9a21b');
    const wheels = [];
    for (const z of [-0.56, 0.56]) {
      const w = new THREE.Group(); w.position.set(0, 0.36, z); body.add(w); wheels.push(w);
      const t = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.055, 8, 22), tire); t.rotation.y = Math.PI / 2; w.add(t);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.015, 4, 22), metal); rim.rotation.y = Math.PI / 2; w.add(rim);
      for (let k = 0; k < 4; k++) { const sp = box(0.008, 0.56, 0.008, metal); sp.rotation.x = k * Math.PI / 4; w.add(sp); }
      const disc = cyl(0.09, 0.09, 0.01, metal, 12); disc.rotation.z = Math.PI / 2; disc.position.x = 0.05; w.add(disc);
    }
    body.add(limb([0, 0.36, 0.56], [0, 0.6, 0.05], 0.035, frameM));
    body.add(limb([0, 0.6, 0.05], [0, 0.86, -0.42], 0.045, frameM));
    body.add(limb([0, 0.48, 0.0], [0, 0.86, -0.42], 0.045, frameM));
    body.add(limb([0, 0.6, 0.05], [0, 0.78, 0.12], 0.03, frameM));
    const seat = box(0.1, 0.04, 0.24, dark); seat.position.set(0, 0.8, 0.14); body.add(seat);
    const shock = cyl(0.03, 0.03, 0.22, gold); shock.rotation.x = 1.2; shock.position.set(0, 0.62, 0.15); body.add(shock);
    for (const x of [-0.07, 0.07]) body.add(limb([x, 0.36, -0.56], [x, 0.98, -0.44], 0.026, gold));
    const bar = cyl(0.016, 0.016, 0.78, dark); bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.02, -0.42); body.add(bar);
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.15), lam('#efe6d2', { map: numberTex(num, '#efe6d2'), side: THREE.DoubleSide })); plate.position.set(0, 0.92, -0.52); plate.rotation.y = Math.PI; body.add(plate);
    const crank = cyl(0.07, 0.07, 0.02, metal, 10); crank.rotation.z = Math.PI / 2; crank.position.set(0.05, 0.42, 0.02); body.add(crank);
    // ciclista de pie sobre los pedales: rodillas flectadas, cadera atrás, codos abiertos, mirada adelante
    const rider = new THREE.Group(); body.add(rider); P.rider = rider;
    const hips = new THREE.Group(); hips.position.set(0, 0.98, 0.16); rider.add(hips); P.hips = hips;
    const torso = new THREE.Group(); hips.add(torso); P.torso = torso;
    const t1 = capsule([0, 0, 0], [0, 0.34, -0.3], 0.155, jersey, 10); t1.scale.set(1.05, 1, 0.78); torso.add(t1);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), jerseyNum); back.position.set(0, 0.26, -0.05); back.rotation.x = -0.72; torso.add(back);
    const hd = makeHead(helmetCol, skin, true); hd.position.set(0, 0.52, -0.42); torso.add(hd); P.head = hd;
    for (const sd of [-1, 1]) {
      const x = 0.1 * sd;
      const leg = new THREE.Group(); leg.position.set(x, 0, 0); hips.add(leg); P['leg' + sd] = leg;
      leg.add(capsule([0, 0, 0], [0.03 * sd, -0.3, -0.2], 0.075, pants));
      leg.add(capsule([0.03 * sd, -0.3, -0.2], [0.04 * sd, -0.6, -0.06], 0.06, pants));
      const kp = new THREE.Mesh(new THREE.SphereGeometry(0.072, 8, 6), pad); kp.scale.set(1, 1.2, 1); kp.position.set(0.03 * sd, -0.3, -0.23); leg.add(kp);
      const sh = box(0.1, 0.08, 0.24, shoe); sh.position.set(0.05 * sd, -0.64, -0.08); leg.add(sh);
      const arm = new THREE.Group(); arm.position.set(0.18 * sd, 0.3, -0.26); torso.add(arm); P['arm' + sd] = arm;
      arm.add(capsule([0, 0, 0], [0.12 * sd, -0.14, -0.14], 0.055, jersey));
      arm.add(capsule([0.12 * sd, -0.14, -0.14], [0.2 * sd, -0.26, -0.3], 0.045, jersey));
      const gl = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), glove); gl.position.set(0.2 * sd, -0.27, -0.33); arm.add(gl);
    }
    g.userData.wheels = wheels;
    g.userData.pose = (r, dt) => {
      // superman: piernas atrás y cuerpo estirado; sin manos: brazos abiertos
      const sup = r.grab && (r.grabT || 0) > 0.8, nh = r.grab && !sup;
      const k = Math.min(1, (dt || 0.016) * 10);
      P.hips.rotation.x = lerp(P.hips.rotation.x, sup ? 0.5 : 0, k);
      for (const sd of [-1, 1]) {
        P['leg' + sd].rotation.x = lerp(P['leg' + sd].rotation.x, sup ? 1.3 : 0, k);
        P['arm' + sd].rotation.z = lerp(P['arm' + sd].rotation.z, nh ? sd * 1.2 : 0, k);
        P['arm' + sd].rotation.x = lerp(P['arm' + sd].rotation.x, nh ? -0.5 : 0, k);
      }
      P.rider.position.y = lerp(P.rider.position.y, sup ? 0.25 : r.air ? 0.06 : -0.02 * Math.min(r.v, 20) / 20, k);
    };
  }
  g.userData.body = body;
  bakeGroups(g);
  return g;
}
// une las mallas hijas directas de cada grupo que comparten material (menos llamadas de dibujo)
function bakeGroups(root) {
  const groups = []; root.traverse(o => { if (o.isGroup || o === root) groups.push(o); });
  for (const G of groups) {
    const byMat = new Map();
    for (const c of G.children) if (c.isMesh && !c.children.length) { if (!byMat.has(c.material)) byMat.set(c.material, []); byMat.get(c.material).push(c); }
    for (const [mat, list] of byMat) {
      if (list.length < 2) continue;
      const geos = list.map(m => { m.updateMatrix(); const g2 = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); g2.applyMatrix4(m.matrix); for (const k of Object.keys(g2.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g2.deleteAttribute(k); return g2; });
      const merged = mergeGeometries(geos); if (!merged) continue;
      list.forEach(m => { G.remove(m); m.geometry.dispose(); });
      G.add(new THREE.Mesh(merged, mat));
    }
  }
}

// Vista en primera persona. Se dibuja en una escena aparte sobre la principal.
export function makeCockpit(veh) {
  const g = new THREE.Group(), steer = new THREE.Group(); g.add(steer);
  const dark = lam('#1b1b1d'), glove = lam('#30343a'), sleeve = lam('#8e3420'), gold = lam('#d9a21b'), tire = lam('#141414'), metal = lam('#8c9296');
  if (veh === 'carreton') {
    const wood = lam('#a77a4a', { map: tex.madera() });
    const board = box(0.52, 0.05, 1.3, wood); board.position.set(0, -0.86, -0.55); g.add(board);
    steer.position.set(0, -0.86, -1.12);
    const ax = box(0.74, 0.06, 0.08, wood); steer.add(ax);
    for (const x of [-0.36, 0.36]) { const w = cyl(0.085, 0.085, 0.07, metal, 14); w.rotation.z = Math.PI / 2; w.position.set(x, -0.06, 0); steer.add(w); const in2 = cyl(0.04, 0.04, 0.075, dark, 10); in2.rotation.z = Math.PI / 2; in2.position.copy(w.position); steer.add(in2); }
    // zapatillas sobre el eje delantero
    for (const x of [-0.24, 0.24]) { const shoe = box(0.12, 0.07, 0.24, lam('#3a3a3e')); shoe.position.set(x, 0.06, 0.05); steer.add(shoe); }
    g.add(limb([-0.2, -1.2, 0.1], [-0.24, -0.82, -1.08], 0.07, lam('#2a2a2e')));
    g.add(limb([0.2, -1.2, 0.1], [0.24, -0.82, -1.08], 0.07, lam('#2a2a2e')));
    // cuerda y manos
    const rope = lam('#d8c9a0');
    const hands = [[-0.2, -0.52, -0.5], [0.2, -0.52, -0.5]];
    hands.forEach((h, i) => { const gl = box(0.1, 0.08, 0.12, glove); gl.position.set(...h); g.add(gl); g.add(limb([h[0] * 1.6, -0.85, 0.2], h, 0.045, sleeve)); });
    g.userData.rope = [];
    for (const i of [0, 1]) { const r = limb([hands[i][0], hands[i][1], hands[i][2]], [i ? 0.34 : -0.34, -0.82, -1.1], 0.012, rope); g.add(r); g.userData.rope.push(r); }
    g.userData.hands = hands;
  } else {
    steer.position.set(0, -0.27, -0.52);
    const bar = cyl(0.017, 0.017, 0.8, dark, 10); bar.rotation.z = Math.PI / 2; steer.add(bar);
    const stem = box(0.05, 0.05, 0.12, dark); stem.position.set(0, -0.02, -0.02); steer.add(stem);
    for (const x of [-0.37, 0.37]) {
      const grip = cyl(0.023, 0.023, 0.12, lam('#2b2b2b'), 10); grip.rotation.z = Math.PI / 2; grip.position.set(x, 0, 0); steer.add(grip);
      const gl = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), glove); gl.scale.set(1.25, 0.85, 1.1); gl.position.set(x, 0.012, 0.004); steer.add(gl);
      const cuff = cyl(0.04, 0.045, 0.05, lam('#d9a21b'), 10); cuff.rotation.x = Math.PI / 2; cuff.position.set(x * 1.02, 0.0, 0.06); steer.add(cuff);
      const lever = box(0.12, 0.012, 0.02, metal); lever.position.set(x * 0.72, 0.01, -0.06); lever.rotation.y = x > 0 ? 0.3 : -0.3; steer.add(lever);
      const cal = box(0.03, 0.03, 0.05, dark); cal.position.set(x * 0.62, 0, 0); steer.add(cal);
    }
    // horquilla y rueda delantera
    for (const x of [-0.085, 0.085]) { steer.add(limb([x, -0.06, -0.06], [x, -0.48, -0.36], 0.024, gold)); steer.add(limb([x, -0.48, -0.36], [x, -0.72, -0.53], 0.02, dark)); }
    const crown = box(0.22, 0.04, 0.06, dark); crown.position.set(0, -0.08, -0.07); steer.add(crown);
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 8, 28), tire); wheel.rotation.y = Math.PI / 2; wheel.position.set(0, -0.72, -0.53); steer.add(wheel);
    // placa con número
    const c = document.createElement('canvas'); c.width = 128; c.height = 96; const x2 = c.getContext('2d');
    x2.fillStyle = '#efe6d2'; x2.fillRect(0, 0, 128, 96); x2.strokeStyle = '#151515'; x2.lineWidth = 8; x2.strokeRect(4, 4, 120, 88);
    x2.fillStyle = '#151515'; x2.font = 'bold 64px "Arial Black", Impact, sans-serif'; x2.textAlign = 'center'; x2.textBaseline = 'middle'; x2.fillText('32', 64, 52);
    const pt = new THREE.CanvasTexture(c); pt.colorSpace = THREE.SRGBColorSpace;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.15), new THREE.MeshLambertMaterial({ map: pt })); plate.position.set(0, -0.1, -0.1); plate.rotation.x = -0.25; steer.add(plate);
    // antebrazos
    g.userData.arms = [];
    for (const x of [-0.37, 0.37]) { const a = limb([x * 1.15, -0.75, 0.15], [x * 1.02, -0.29, -0.46], 0.038, sleeve); g.add(a); g.userData.arms.push(a); }
  }
  g.userData.steer = steer;
  return g;
}

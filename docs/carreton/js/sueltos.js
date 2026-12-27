// Cachureos sueltos de la calle: conos, cajas de cartón, tachos con su tapa, bolsas, cajones de feria y tambores.
// Cada uno se choca, sale volando, rebota y rueda cerro abajo; y si le cae a otro corredor, también lo desestabiliza.
import * as THREE from 'three';
import { clamp, azar } from './base.js';
const V3 = THREE.Vector3, Q4 = THREE.Quaternion;
// m masa, r radio (si es redondo), e medias medidas, bote rebote, aire cuánto lo frena el viento, max cuántos se dibujan a la vez
export const SUELTOS = {
  cono: { m: .55, r: .15, e: [.15, .25, .15], bote: .45, aire: .25, son: 'cone', n: 'un cono', max: 40 },
  caja: { m: .5, e: [.27, .21, .22], bote: .18, aire: .7, son: 'carton', n: 'una caja', max: 90 },
  tacho: { m: 1.5, r: .27, e: [.27, .4, .27], bote: .42, aire: .12, son: 'tacho', n: 'un tacho', max: 40 },
  tapa: { m: .3, r: .29, e: [.29, .05, .29], bote: .4, aire: .5, son: 'cone', n: 'una tapa', max: 40 },
  bolsa2: { m: .9, r: .25, e: [.25, .22, .25], bote: .08, aire: .3, son: 'carton', n: 'una bolsa', max: 40 },
  cajon: { m: 1, e: [.29, .15, .2], bote: .3, aire: .2, son: 'cajon', n: 'un cajón', max: 40 },
  tarro: { m: 2.4, r: .28, e: [.28, .43, .28], bote: .4, aire: .05, son: 'tarro', n: 'un tambor', max: 24 } };
const a = new V3(), b = new V3(), c3 = new V3(), up = new V3(0, 1, 0), dq = new Q4(), m4 = new THREE.Matrix4(), es = new V3(), ejes = [new V3(1, 0, 0), new V3(0, 1, 0), new V3(0, 0, 1)];
const COL = { caja: ['#ffffff', '#e9d9c4', '#d8c3a6', '#fff3df'], tacho: ['#2f6b4a', '#2b2d30', '#2a5688', '#7a7d80', '#a83a2c'], cajon: ['#ffffff', '#d9b98c', '#f1ddc0'] };
export class Sueltos {
  // o: { R, cosas, esc, geo: tipo => geometría, mat, al: avisos (sonido, polvo, puntos) }
  constructor(o) {
    Object.assign(this, o); this.L = this.cosas.filter(q => q.suelto); this.g = {}; const r = azar(o.R.seed + 41);
    this.L.forEach((q, i) => { const T = SUELTOS[q.t], z = q.z || 1; q.T = T; q.id = i; q.e = T.e.map(v => v * z); q.rr = T.r ? T.r * z : 0; q.m = T.m * z * z; q.p = new V3(); q.q = new Q4(); q.v = new V3(); q.w = new V3(); q.gol = new Map(); q.o = { visible: true, position: q.p, quaternion: q.q }; const c = COL[q.t === 'tapa' ? 'tacho' : q.t]; q.col = new THREE.Color(c ? c[q.c !== undefined ? q.c % c.length : r.ent(0, c.length - 1)] : '#ffffff'); this._pon(q); });
    for (const t in SUELTOS) { const n = Math.min(SUELTOS[t].max, this.L.filter(q => q.t === t).length); if (!n) continue; const m = new THREE.InstancedMesh(o.geo(t), o.mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.setColorAt(0, new THREE.Color()); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; o.esc.add(m); this.g[t] = m; }
  }
  _pon(q) { const R = this.R, p = R.pt(q.s, q.u, 0, []), h = -R.rum(q.s) + (q.yaw || 0), f = Math.abs(q.u) > R.hw(q.s) && R.sw(q.s) > .3 ? .13 : 0; q.q.setFromEuler(new THREE.Euler(-Math.atan(R.pend(q.s)) * (q.dy ? 1 : .9), -R.rum(q.s), 0, 'YXZ')).multiply(dq.setFromAxisAngle(up, h + R.rum(q.s))); q.p.set(p[0], R.suelo(q.s, q.u) + f + (q.dy || 0) + q.e[1], p[2]); }
  // cuánto sobresale hacia abajo según cómo está girado
  _baja(q) { const E = q.q, x = Math.abs(2 * (E.x * E.y + E.w * E.z)), y = Math.abs(1 - 2 * (E.x * E.x + E.z * E.z)), z = Math.abs(2 * (E.y * E.z - E.w * E.x)); return q.rr ? q.e[1] * y + q.rr * Math.sqrt(Math.max(0, 1 - y * y)) : q.e[0] * x + q.e[1] * y + q.e[2] * z; }
  // lo que estaba apilado encima o apoyado al lado también se mueve
  _despierta(q, por, k = 1) { for (const x of this.L) { if (x === q || x.vuela || Math.abs(x.s - q.s) > 1.1) continue; const d = Math.hypot(x.p.x - q.p.x, x.p.z - q.p.z), arr = x.p.y - q.p.y; if (d > .5 || arr < .05) continue; this.lanza(x, a.copy(q.v).multiplyScalar(.55 * k), por); x.v.y += .6; } }
  lanza(q, v, por) { q.v.copy(v); q.vuela = q.v; q.por = por; q.t0 = 0; q.cal = 0; q.w.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(clamp(v.length() * 1.1, 1.5, 11)); this._despierta(q, por); }
  // choque entre un corredor (o un auto) y una cosa: los dos reciben lo suyo
  pega(q, c, dv, ds, du, aire) {
    const R = this.R, h = R.rum(q.s), l = Math.abs(du) < .12 ? (Math.random() < .5 ? -1 : 1) : Math.sign(du), m = q.m, pesado = !!c.pesado, vs = c.vs, liv = 1 / (1 + m * .28);
    q.gol.set(c, this.t); const fs = pesado ? vs * 1.1 : Math.max(1.5, vs * (.72 + .5 * liv)), fu = (c.vu || 0) * .6 + l * (1 + Math.random() * 1.5 + dv * .07) * (.6 + .5 * liv), y = 1.2 + dv * (.06 + .08 * liv) * (.75 + Math.random() * .5);
    a.set(Math.sin(h) * fs + Math.cos(h) * fu, y + R.pend(q.s) * fs, -Math.cos(h) * fs + Math.sin(h) * fu); this.lanza(q, a.clone(), pesado ? null : c); this.al.golpe(q, c, dv, aire); if (pesado || c.est !== 'corre') return;
    c.vs *= 1 - clamp(m * .075, 0, .22); c.vu -= l * Math.min(1.3, m * dv * .045); c.tambalea(m * dv / 34 * (aire ? 1.7 : 1), -l);
  }
  paso(dt, s0, corr, traf, vecinas, corre) {
    this.t = (this.t || 0) + dt; const R = this.R;
    for (const q of this.L) {
      if (R.av(q.s) < s0 - 60 || R.av(q.s) > s0 + 170) continue; if (q.vuela) { const n = Math.max(1, Math.ceil(dt / .011)); for (let i = 0; i < n && q.vuela; i++) this._mueve(q, dt / n); }
      if (!corre) continue; const alto = Math.max(q.e[1], q.rr), ra = q.rr || Math.max(q.e[0], q.e[2]);
      for (const c of corr) {
        if (c.est === 'espera') continue; const ds = q.s - c.s, du = q.u - c.u; if (Math.abs(ds) > c.f.largo + ra || Math.abs(du) > c.f.media + ra - .04) continue; const yb = q.p.y - alto; if (yb > c.y + (c.f.ojo || 1.4) + .12 || q.p.y + alto < c.y + .06) continue; if (this.t - (q.gol.get(c) ?? -9) < .7) continue;
        const h = R.rum(q.s), vs = q.vuela ? q.v.x * Math.sin(h) - q.v.z * Math.cos(h) : 0, vu = q.vuela ? q.v.x * Math.cos(h) + q.v.z * Math.sin(h) : 0, dv = Math.hypot(c.vs - vs, (c.vu || 0) - vu, q.vuela ? Math.min(0, q.v.y) - Math.min(0, c.vy || 0) * (c.aire || 0) : 0); if (dv < .8) continue; const de = q.vuela && q.por && q.por !== c ? q.por : null; this.pega(q, c, dv, ds, du, de ? 1 : 0); if (de && dv > 2) this.al.carambola(q, de, c);
      }
      for (const x of traf) if (x.o.visible && Math.abs(q.s - x.s) < x.l + ra && Math.abs(q.u - x.u) < x.w + ra && q.p.y < x.o.position.y + x.h) { const fuera = Math.sign(q.u - x.u) || 1; if (Math.abs(x.vv) > 1 && this.t - (q.gol.get(x) ?? -9) > .8) this.pega(q, { ...x, vs: x.vv, vu: 0, pesado: 1, est: '' }, Math.abs(x.vv), 0, fuera * .5, 0), q.gol.set(x, this.t); }
      if (q.vuela && q.v.lengthSq() > 9) for (const w of vecinas) if (!w.sen && Math.abs(w.s - q.s) < .3 + ra && Math.abs(w.u - q.u) < .3 + ra && q.p.y - w.o.position.y < 1.6) this.al.vecina(w, q);
    }
    // carambola entre cosas: la que viene volando bota a la que está parada
    for (const q of this.L) if (q.vuela && q.v.lengthSq() > 5) for (const x of this.L) { if (x.vuela || x === q || Math.abs(x.s - q.s) > .7 || q.p.distanceToSquared(x.p) > (Math.max(...q.e) + Math.max(...x.e)) ** 2 * .75) continue; const k = q.m / (q.m + x.m); this.lanza(x, b.copy(q.v).multiplyScalar(k * .9).add(c3.set(0, 1, 0)).clone(), q.por); q.v.multiplyScalar(.6); this.al.golpe(x, null, x.v.length(), 0); }
  }
  _mueve(q, dt) {
    const R = this.R, v = q.v, p = q.p, w = q.w; q.t0 += dt; v.y -= 9.81 * dt; const f = Math.exp(-q.T.aire * dt); v.x *= f; v.z *= f; p.addScaledVector(v, dt);
    const wl = w.length(); if (wl > 1e-3) q.q.premultiply(dq.setFromAxisAngle(a.copy(w).divideScalar(wl), wl * dt)).normalize();
    // de vuelta a coordenadas de la calle
    q.s = R.tope(R.cerca(p.x, p.z, q.s)[0]); const o = R.pt(q.s, 0, 0, this._o || (this._o = [])), h = R.rum(q.s), sn = Math.sin(h), cn = Math.cos(h); q.u = (p.x - o[0]) * cn + (p.z - o[2]) * sn;
    const ra = q.rr || q.e[0], ld = Math.sign(q.u) || 1, lim = R.lim(q.s, ld) + (R.sw(q.s) > .3 ? R.swl(q.s, ld) : 0) - ra * .8; if (Math.abs(q.u) > lim) { const l = Math.sign(q.u), x = q.u - l * lim; p.x -= cn * x; p.z -= sn * x; q.u = l * lim; const vu = v.x * cn + v.z * sn; if (vu * l > 0) { v.x -= cn * vu * 1.4; v.z -= sn * vu * 1.4; w.multiplyScalar(.8); } }
    for (const k of this.solidos()) { const ds = q.s - k.s, du = q.u - k.u; if (Math.abs(ds) > k.l + ra || Math.abs(du) > k.w + ra || k.o.t === 'vecina' || k.o.t === 'perro') continue; const top = k.y - (k.p || 0) * ds + k.h; if (p.y > top) continue; const pu = k.w + ra - Math.abs(du), ps = k.l + ra - Math.abs(ds); if (pu < ps) { const l = Math.sign(du) || 1; p.x += cn * l * pu; p.z += sn * l * pu; q.u += l * pu; const vu = v.x * cn + v.z * sn; if (vu * l < 0) { v.x -= cn * vu * 1.35; v.z -= sn * vu * 1.35; } } else { const l = Math.sign(ds) || -1; p.x += sn * l * ps; p.z -= cn * l * ps; q.s += l * ps; const vs = v.x * sn - v.z * cn; if (vs * l < 0) { v.x -= sn * vs * 1.35; v.z += cn * vs * 1.35; } } }
    const ve = Math.abs(q.u) > R.hw(q.s) && R.sw(q.s) > .3 ? .13 : 0, suelo = R.suelo(q.s, q.u) + ve, baja = this._baja(q); if (p.y - baja > suelo) return;
    p.y = suelo + baja; const e = .3, gs = clamp((R.suelo(R.tope(q.s + e), q.u) - R.suelo(R.tope(q.s - e), q.u)) / (2 * e), -.8, .8), vs = v.x * sn - v.z * cn, vn = v.y - gs * vs;
    if (vn < 0) { v.y = gs * vs + (vn < -1.1 ? -vn * q.T.bote : 0); if (vn < -2.2) this.al.bote(q, -vn); }
    // un cilindro acostado rueda por la pendiente; lo demás resbala y se frena
    const y = Math.abs(1 - 2 * (q.q.x * q.q.x + q.q.z * q.q.z)), rueda = q.rr && y < .5 && q.T.e[1] > .1, vh = Math.hypot(v.x, v.z), roce = rueda ? .5 + q.t0 * .32 : 6.2; if (rueda) { const g = -9.81 * gs * .5; v.x += sn * g * dt; v.z -= cn * g * dt; } if (vh > .01) { const k = Math.max(0, 1 - roce * dt / vh); v.x *= k; v.z *= k; }
    // giro que calza con el avance, y se acuesta o se para solo
    const rod = q.rr || q.e[1]; c3.set(v.z / rod, 0, -v.x / rod); if (!rueda) c3.multiplyScalar(vh > 3 ? .7 : .25); w.lerp(c3, 1 - Math.exp(-dt * (rueda ? 14 : 7)));
    a.set(-sn * gs, 1, cn * gs).normalize(); let mejor = null, mc = -1; if (q.rr) { b.copy(up).applyQuaternion(q.q); const d = b.dot(a); if (Math.abs(d) > .72) { mejor = b.multiplyScalar(Math.sign(d)); mc = Math.abs(d); } else { b.addScaledVector(a, -d); if (b.lengthSq() < 1e-4) return; c3.copy(b).normalize(); b.copy(up).applyQuaternion(q.q); dq.setFromUnitVectors(b, c3); q.q.premultiply(new Q4().slerp(dq, 1 - Math.exp(-dt * 9))); } } else for (const x of ejes) { es.copy(x).applyQuaternion(q.q); const d = es.dot(a); if (Math.abs(d) > mc) { mc = Math.abs(d); mejor = b.copy(es).multiplyScalar(Math.sign(d)); } }
    if (mejor && vh < 4) { dq.setFromUnitVectors(mejor, a); q.q.premultiply(new Q4().slerp(dq, 1 - Math.exp(-dt * (4.5 - vh)))); } 
    if (vh < .35 && Math.abs(v.y - gs * vs) < .5) { q.cal += dt; if (q.cal > .45) { q.vuela = null; q.por = null; v.set(0, 0, 0); q.gol.clear(); w.set(0, 0, 0); } } else q.cal = 0;
  }
  // arma lo que se ve: solo lo que está cerca
  pinta(s0) { const R = this.R, n = {}; for (const t in this.g) n[t] = 0; for (const q of this.L) { if (R.av(q.s) < s0 - 14 || R.av(q.s) > s0 + 115) continue; const g = this.g[q.t]; if (n[q.t] >= g.instanceMatrix.count) continue; const z = q.z || 1; m4.compose(q.p, q.q, es.set(z, z, z)); g.setMatrixAt(n[q.t], m4); g.setColorAt(n[q.t]++, q.col); } for (const t in this.g) { const g = this.g[t]; g.count = n[t]; g.visible = n[t] > 0; g.instanceMatrix.needsUpdate = true; g.instanceColor.needsUpdate = true; } }
}

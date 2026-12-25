// Muñeco de prueba: cuando alguien se cae, el cuerpo pasa a ser un conjunto de puntos unidos que rueda y resbala.
// Ningún punto puede quedar bajo el suelo ni dentro de un auto, así que el cuerpo siempre termina tendido encima.
import * as THREE from 'three';
import { clamp } from './base.js';
const N = ['thigh_l', 'thigh_r', 'upperarm_l', 'upperarm_r', 'head', 'coro', 'lowerarm_l', 'lowerarm_r', 'hand_l', 'hand_r', 'calf_l', 'calf_r', 'foot_l', 'foot_r'];
const RAD = [.115, .115, .09, .09, .1, .135, .055, .055, .05, .05, .07, .07, .09, .09], G = 9.81, V3 = THREE.Vector3;
const FIJO = [[0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2], [2, 4], [3, 4], [4, 5], [2, 6], [3, 7], [6, 8], [7, 9], [0, 10], [1, 11], [10, 12], [11, 13]];
// distancias mínimas y máximas entre puntos que no están unidos, como fracción del cuerpo de pie
const RANGO = [[4, 0, .86, 1.02], [4, 1, .86, 1.02], [5, 2, .72, 1.05], [5, 3, .72, 1.05], [5, 0, .8, 1.03], [5, 1, .8, 1.03], [0, 12, .42, 1], [1, 13, .42, 1], [2, 8, .4, 1], [3, 9, .4, 1], [2, 10, .42, 9], [3, 11, .42, 9]], SEPARA = [[10, 11, .14], [12, 13, .15], [8, 9, .1], [8, 5, .2], [9, 5, .2], [6, 0, .2], [7, 1, .2], [10, 13, .13], [11, 12, .13]];
const a = new V3(), b = new V3(), c = new V3(), d = new V3(), m = new THREE.Matrix4(), q = new THREE.Quaternion();
const marco = (hl, hr, sl, sr, o) => { const x = a.copy(hl).sub(hr).add(b.copy(sl).sub(sr)).normalize(), y = c.copy(sl).add(sr).sub(hl).sub(hr).normalize(), z = d.crossVectors(x, y).normalize(); x.crossVectors(y, z).normalize(); m.makeBasis(x, y, z); return o.setFromRotationMatrix(m); };
export class Muneco {
  constructor(R, per, gp, cor, bota = 0) {
    this.R = R; this.per = per; this.cor = cor; const H = per.H.map(h => h.name), j = per.j; this.ix = N.map(n => H.indexOf(n)); const rep = this.rep = this.ix.map((i, k) => k === 5 ? j[this.ix[4]].clone().add(new V3(0, .1, .02)) : j[i].clone());
    gp.updateWorldMatrix(true, false); this.p = this.ix.map((i, k) => (k === 5 ? new V3(0, .1, .02).applyQuaternion(per.w[this.ix[4]]).add(per.p[this.ix[4]]) : per.p[i].clone()).applyMatrix4(gp.matrixWorld)); this.r = RAD.map((r, k) => r + (k > 11 ? bota : 0));
    this.fijo = FIJO.map(([i, k]) => [i, k, rep[i].distanceTo(rep[k])]); this.rango = RANGO.map(([i, k, mi, ma]) => { const l = rep[i].distanceTo(rep[k]); return [i, k, l * mi, l * ma]; }); this.q0 = marco(rep[0], rep[1], rep[2], rep[3], new THREE.Quaternion()).invert(); this.q = new THREE.Quaternion(); this.res = 0; this.quieto = 0;
    // sale con la velocidad que traía: más rápido, más lejos y más vueltas
    const h = R.rum(cor.s), F = new V3(Math.sin(h), 0, -Math.cos(h)), L = new V3(Math.cos(h), 0, Math.sin(h)), [vs, vu] = cor.vC || [cor.vs, cor.vu], v = Math.hypot(vs, vu), seco = cor.mC === 'choque' || cor.mC === 'muro', k = seco ? .5 : .82, gi = clamp(v * (seco ? .34 : .2), .4, 4.6), la = (cor.lado || 1) * clamp(v * .12, .3, 1.5), py = (this.p[0].y + this.p[1].y) / 2;
    const vel = Math.min(11, Math.abs(vs)) * Math.sign(vs) * k, sube = seco ? clamp(v * .13, .3, 1.9) : clamp(v * .06, .2, 1); this.v = this.p.map(p => new V3().addScaledVector(F, vel + (p.y - py) * gi).addScaledVector(L, vu * k + (p.y - py) * la).add(a.set(0, sube - R.pend(cor.s) * vel, 0)));
    this.p.forEach((p, i) => { this.v[i].x += Math.sin(i * 7.1) * .25; this.v[i].z += Math.cos(i * 5.3) * .25; }); this.s = cor.s; this.antes = this.p.map(p => p.clone());
  }
  // lugar de la calle: s, u y los ejes, tomados desde la cadera
  _calle() { const R = this.R, x = (this.p[0].x + this.p[1].x) / 2, z = (this.p[0].z + this.p[1].z) / 2; this.s = R.cerca(x, z, this.s)[0]; this.o = R.pt(this.s, 0, 0, this.o || []); const h = R.rum(this.s); this.sn = Math.sin(h); this.cn = Math.cos(h); this.cajas = (this.cor.todos || []).filter(k => Math.abs(k.s - this.s) < k.l + 2.6 && !k.o.vuela && (k.o.t !== 'vecina' || k.o.sen) && k.o.t !== 'perro'); this.bocas = (R.bocas || []).filter(k => k.entra && Math.abs(k.s - this.s) < 3); }
  _choca(i, dt) {
    const { R, sn, cn, o } = this, p = this.p[i], r = this.r[i], v = this.v[i]; let dx = p.x - o[0], dz = p.z - o[2], s = this.s + dx * sn - dz * cn, u = dx * cn + dz * sn; const s0 = s, u0 = u;
    for (const k of this.bocas) { const x = k.s - .36 - r; if (Math.abs(u) > k.hw - r && s > x && s < k.s + .1) { if (Math.abs(u) - k.hw + r < .15) u = Math.sign(u) * (k.hw - r); else s = x; } }
    const hw = R.hw(clamp(s, 0, R.L - 1)) - r * .5; if (Math.abs(u) > hw) { const l = Math.sign(u); u = l * Math.max(hw, Math.abs(u) - .06); }
    let y = R.suelo(clamp(s, 0, R.L - 1), u) + r; for (const k of this.cajas) { const ds = s - k.s, du = u - k.u, ps = k.l + r - Math.abs(ds), pu = k.w + r - Math.abs(du), t = k.y - (k.p || 0) * ds + k.h + r, pt = t - p.y; if (ps <= 0 || pu <= 0 || pt <= 0 || p.y < k.y - .5) continue; if (pt < ps && pt < pu && pt < .5) y = Math.max(y, t); else if (ps < pu) s += Math.sign(ds || -1) * ps; else u += Math.sign(du || 1) * pu; }
    if (s !== s0 || u !== u0) { const es = s - s0, eu = u - u0; p.x += es * sn + eu * cn; p.z += -es * cn + eu * sn; }
    if (p.y < y) { p.y = y; this.toca[i] = 1; }
  }
  paso(dt) { const n = Math.max(1, Math.ceil(dt / .0085)); for (let i = 0; i < n; i++) this._p(dt / n); }
  _p(dt) {
    if (dt <= 0) return; const P = this.p, A = this.antes, v = this.v; this._calle(); this.toca = []; P.forEach((p, i) => { A[i].copy(p); v[i].y -= G * dt; p.addScaledVector(v[i], dt); });
    const une = (i, k, l, f = .5) => { a.copy(P[k]).sub(P[i]); const e = a.length() || 1e-4; a.multiplyScalar((e - l) / e); P[i].addScaledVector(a, f); P[k].addScaledVector(a, f - 1); };
    for (let v_ = 0; v_ < 9; v_++) {
      for (const [i, k, l] of this.fijo) une(i, k, l); for (const [i, k, mi, ma] of this.rango) { const e = P[i].distanceTo(P[k]); if (e < mi) une(i, k, mi); else if (e > ma) une(i, k, ma); } for (const [i, k, mi] of SEPARA) if (P[i].distanceTo(P[k]) < mi) une(i, k, mi);
      // rodillas y codos doblan para un solo lado
      if (v_ % 3 === 0) { a.copy(P[0]).sub(P[1]); b.copy(P[2]).add(P[3]).sub(P[0]).sub(P[1]); const f = d.crossVectors(a, b).normalize(); for (const [h, k, t, g] of [[0, 10, 12, 1], [1, 11, 13, 1], [2, 6, 8, -1], [3, 7, 9, -1]]) { const e = (P[k].x - (P[h].x + P[t].x) / 2) * f.x + (P[k].y - (P[h].y + P[t].y) / 2) * f.y + (P[k].z - (P[h].z + P[t].z) / 2) * f.z; const falta = .025 - e * g; if (falta > 0) P[k].addScaledVector(f, falta * g * .5); } }
      for (let i = 0; i < P.length; i++) this._choca(i, dt);
    }
    let e = 0; P.forEach((p, i) => { const w = v[i], vy = w.y; w.copy(p).sub(A[i]).multiplyScalar(1 / dt); const l = w.length(); if (l > 13) w.multiplyScalar(13 / l); if (this.toca[i]) { const t = Math.hypot(w.x, w.z), fr = Math.max(0, 1 - 7.5 * dt / Math.max(.01, t)); w.x *= fr; w.z *= fr; if (vy < -1.2) w.y = Math.max(w.y, -vy * .16); } e += w.lengthSq(); }); e /= P.length; const f = Math.exp(-(e < .35 ? 5 : .35) * dt); v.forEach(w => w.multiplyScalar(f)); this.energia = e;
  }
  // deja la persona en la postura del muñeco; gp queda en la cadera, sin girar
  pose(gp) {
    const P = this.p, o = gp.position.copy(P[0]).add(P[1]).multiplyScalar(.5); gp.rotation.set(0, 0, 0); gp.updateMatrix(); const qt = marco(P[0], P[1], P[2], P[3], this.q).multiply(this.q0).clone(), J = this.rep, r = i => { const x = P[i]; return [x.x - o.x, x.y - o.y, x.z - o.z]; }, res = (i, k) => new V3().subVectors(J[k], J[i]).normalize().applyQuaternion(qt), va = (i, k) => new V3().subVectors(P[k], P[i]).normalize(), po = (i, k) => { const x = new V3().subVectors(P[k], P[i]); return [x.x, x.y, x.z]; }, sigue = (i, k) => new THREE.Quaternion().setFromUnitVectors(res(i, k), va(i, k)).multiply(qt);
    const pe = this.per.j[1].clone().sub(J[0].clone().add(J[1]).multiplyScalar(.5)).applyQuaternion(qt), cae = q.setFromAxisAngle(new V3(1, 0, 0), .45).clone();
    this.per.pose({ pel: [pe.x, pe.y, pe.z], pq: qt, qc: sigue(4, 5), mI: r(8), mD: r(9), cI: po(2, 6), cD: po(3, 7), fI: r(12), fD: r(13), kI: po(0, 10), kD: po(1, 11), pI: sigue(10, 12).multiply(cae), pD: sigue(11, 13).multiply(cae), puno: .35 });
  }
}

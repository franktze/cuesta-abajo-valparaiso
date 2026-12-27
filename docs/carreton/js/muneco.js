// Muñeco de prueba: cuando alguien se cae, el cuerpo pasa a ser un conjunto de puntos unidos que rueda y resbala.
// Ningún punto puede quedar bajo el suelo ni dentro de un auto. Es una caída de dibujo animado: el muñeco resbala
// sentado o de espaldas, siempre derecho y relajado, y termina sentado mirando la calle antes de volver a subirse.
import * as THREE from 'three';
import { clamp } from './base.js';
const N = ['thigh_l', 'thigh_r', 'upperarm_l', 'upperarm_r', 'head', 'coro', 'lowerarm_l', 'lowerarm_r', 'hand_l', 'hand_r', 'calf_l', 'calf_r', 'foot_l', 'foot_r'];
const RAD = [.115, .115, .09, .09, .1, .135, .055, .055, .05, .05, .07, .07, .09, .09], G = 9.81, V3 = THREE.Vector3;
const FIJO = [[0, 1], [2, 3], [0, 2], [1, 3], [0, 3], [1, 2], [2, 4], [3, 4], [4, 5], [2, 6], [3, 7], [6, 8], [7, 9], [0, 10], [1, 11], [10, 12], [11, 13]];
// distancias mínimas y máximas entre puntos que no están unidos, como fracción del cuerpo de pie
const RANGO = [[4, 0, .86, 1.02], [4, 1, .86, 1.02], [5, 2, .72, 1.05], [5, 3, .72, 1.05], [5, 0, .8, 1.03], [5, 1, .8, 1.03], [0, 12, .42, 1], [1, 13, .42, 1], [2, 8, .4, 1], [3, 9, .4, 1], [2, 10, .42, 9], [3, 11, .42, 9]], SEPARA = [[10, 11, .14], [12, 13, .15], [8, 9, .1], [8, 5, .2], [9, 5, .2], [6, 0, .2], [7, 1, .2], [10, 13, .13], [11, 12, .13]];
const HUESO = [[0, 10, .08], [1, 11, .08], [10, 12, .06], [11, 13, .06], [2, 6, .05], [3, 7, .05], [6, 8, .045], [7, 9, .045], [0, 2, .1], [1, 3, .1], [2, 4, .07], [3, 4, .07]], m3 = new THREE.Matrix3();
const a = new V3(), b = new V3(), c = new V3(), d = new V3(), m = new THREE.Matrix4(), q = new THREE.Quaternion();
const marco = (hl, hr, sl, sr, o) => { const x = a.copy(hl).sub(hr).add(b.copy(sl).sub(sr)).normalize(), y = c.copy(sl).add(sr).sub(hl).sub(hr).normalize(), z = d.crossVectors(x, y).normalize(); x.crossVectors(y, z).normalize(); m.makeBasis(x, y, z); return o.setFromRotationMatrix(m); };
export class Muneco {
  constructor(R, per, gp, cor, bota = 0, veh = null) {
    this.R = R; this.per = per; this.cor = cor; const H = per.H.map(h => h.name), j = per.j; this.ix = N.map(n => H.indexOf(n)); const rep = this.rep = this.ix.map((i, k) => k === 5 ? j[this.ix[4]].clone().add(new V3(0, .1, .02)) : j[i].clone());
    gp.updateWorldMatrix(true, false); this.p = this.ix.map((i, k) => (k === 5 ? new V3(0, .1, .02).applyQuaternion(per.w[this.ix[4]]).add(per.p[this.ix[4]]) : per.p[i].clone()).applyMatrix4(gp.matrixWorld)); this.r = RAD.map((r, k) => r + (k > 11 ? bota : 0));
    this.fijo = FIJO.map(([i, k]) => [i, k, rep[i].distanceTo(rep[k])]); this.rango = RANGO.map(([i, k, mi, ma]) => { const l = rep[i].distanceTo(rep[k]); return [i, k, l * mi, l * ma]; }); this.q0 = marco(rep[0], rep[1], rep[2], rep[3], new THREE.Quaternion()).invert(); this.q = new THREE.Quaternion(); this.res = 0; this.quieto = 0;
    // sale con la velocidad que traía: más rápido, más lejos y más vueltas
    const h = R.rum(cor.s), F = new V3(Math.sin(h), 0, -Math.cos(h)), L = new V3(Math.cos(h), 0, Math.sin(h)), [vs, vu] = cor.vC || [cor.vs, cor.vu], v = Math.hypot(vs, vu), seco = cor.mC === 'choque' || cor.mC === 'muro', k = seco ? .5 : .82, gi = clamp(-v * .1, -1, -.2), la = (cor.lado || 1) * .2, py = (this.p[0].y + this.p[1].y) / 2;
    this.T = 0; this.rap = v > 6.5; this.dur = cor.tC0 || 2; this.yaw = h; this.gira = (cor.lado || 1) * clamp(v * .05, .15, .6); this.metas(); const ld = -(cor.lado || 1), ex = veh ? veh.ex * clamp(v / 7, .55, 1.15) : 0; this.veh = veh; this.emp = new V3(); const vel = Math.min(8, Math.abs(vs)) * Math.sign(vs) * k, sube = clamp(v * .06, .3, .8) + (veh ? veh.sube : 0); this.v = this.p.map(p => new V3().addScaledVector(F, vel + (p.y - py) * gi).addScaledVector(L, vu * k + ld * ex + (p.y - py) * la).add(a.set(0, sube - R.pend(cor.s) * vel, 0)));
    this.p.forEach((p, i) => { this.v[i].x += Math.sin(i * 7.1) * .25; this.v[i].z += Math.cos(i * 5.3) * .25; }); this.s = cor.s; this.antes = this.p.map(p => p.clone());
  }
  // dos posturas de descanso, medidas con el cuerpo de esta persona: [adelante, arriba, hacia su izquierda] desde la cadera
  metas() {
    const r = this.rep, l = (i, k) => r[i].distanceTo(r[k]), an = Math.abs(r[0].x - r[1].x) / 2, ho = Math.abs(r[2].x - r[3].x) / 2, mu = l(0, 10), pi = l(10, 12), br = l(2, 6), an2 = l(6, 8), to = (r[2].y + r[3].y - r[0].y - r[1].y) / 2, ca = r[4].y - (r[2].y + r[3].y) / 2, co = l(4, 5);
    const arma = ({ esp, cad, muslo, cana, abre, brazo, ante, cab }) => { const M = [], u = (a, L) => [Math.cos(a) * L, Math.sin(a) * L], T = u(esp, to), C = u(cab, ca), D = u(cab, co); for (const [s, h, k, p, m, c, t] of [[1, 0, 10, 12, 2, 6, 8], [-1, 1, 11, 13, 3, 7, 9]]) { const a = u(muslo + (s > 0 ? .16 : 0), mu), b = u(cana - (s > 0 ? .2 : 0), pi); M[h] = [0, cad, s * an]; M[k] = [a[0], cad + a[1], s * (an + abre * .6)]; M[p] = [a[0] + b[0], cad + a[1] + b[1], s * (an + abre)]; M[m] = [T[0], cad + T[1], s * ho]; M[c] = [T[0] + brazo[0] * br, cad + T[1] + brazo[1] * br, s * (ho + brazo[2] * br)]; M[t] = [M[c][0] + ante[0] * an2, M[c][1] + ante[1] * an2, M[c][2] + s * ante[2] * an2]; } M[4] = [T[0] + C[0], cad + T[1] + C[1], 0]; M[5] = [M[4][0] + D[0], M[4][1] + D[1], 0]; return M; };
    this.sienta = arma({ esp: 1.9, cad: .13, muslo: .34, cana: -.42, abre: .1, brazo: [-.42, -.86, .28], ante: [-.1, -.97, .2], cab: 1.55 });
    this.tiende = arma({ esp: 2.86, cad: .13, muslo: .42, cana: -.34, abre: .1, brazo: [.45, -.12, .88], ante: [.82, -.1, .5], cab: 2.3 });
  }
  // lleva el cuerpo de a poco a la postura de descanso, sin perder el impulso del resbalón
  _calma(dt) {
    this.T += dt; const P = this.p, v = this.v, k = 1 - Math.exp(-dt * (3 + 15 * Math.min(1, this.T / .4))), fin = Math.min(1, Math.max(0, (this.T - this.dur * .5) / .45)), s = this.rap ? fin * fin * (3 - 2 * fin) : 1; this.yaw += this.gira * dt * Math.exp(-this.T * 1.6); const pe = Math.atan(this.R.pend(this.s)) * Math.cos(this.yaw - this.R.rum(this.s)), c = Math.cos(pe), n = Math.sin(pe), fx = Math.sin(this.yaw), fz = -Math.cos(this.yaw), cx = (P[0].x + P[1].x) / 2, cy = (P[0].y + P[1].y) / 2, cz = (P[0].z + P[1].z) / 2, h = .13;
    const cm = a.set(0, 0, 0); v.forEach(w => cm.addScaledVector(w, 1 / v.length)); const Q = this.Q || (this.Q = P.map(() => new V3())), me = b.set(0, 0, 0);
    for (let i = 0; i < P.length; i++) { const A = this.tiende[i], B = this.sienta[i], x = A[0] + (B[0] - A[0]) * s, y = A[1] + (B[1] - A[1]) * s - h, l = A[2] + (B[2] - A[2]) * s, f = x * c + y * n, u = y * c - x * n; Q[i].set(cx + fx * f + fz * l, cy + u, cz + fz * f - fx * l).sub(P[i]).multiplyScalar(k); me.addScaledVector(Q[i], 1 / P.length); }
    for (let i = 0; i < P.length; i++) { P[i].add(Q[i]).sub(me); v[i].lerp(cm, 1 - Math.exp(-dt * 14)); } // sin el promedio no gana ni pierde altura
  }
  // lugar de la calle: s, u y los ejes, tomados desde la cadera
  _calle() { const R = this.R, x = (this.p[0].x + this.p[1].x) / 2, z = (this.p[0].z + this.p[1].z) / 2; this.s = R.cerca(x, z, this.s)[0]; this.o = R.pt(this.s, 0, 0, this.o || []); const h = R.rum(this.s); this.sn = Math.sin(h); this.cn = Math.cos(h); this.cajas = (this.cor.todos || []).filter(k => Math.abs(k.s - this.s) < k.l + 2.6 && !k.o.vuela && (k.o.t !== 'vecina' || k.o.sen) && k.o.t !== 'perro'); this.bocas = (R.bocas || []).filter(k => k.entra && Math.abs(k.s - this.s) < 3); }
  _choca(i, dt) {
    const { R, sn, cn, o } = this, p = this.p[i], r = this.r[i], v = this.v[i]; let dx = p.x - o[0], dz = p.z - o[2], s = this.s + dx * sn - dz * cn, u = dx * cn + dz * sn; const s0 = s, u0 = u;
    for (const k of this.bocas) { const x = k.s - .36 - r; if (Math.abs(u) > k.hw - r && s > x && s < k.s + .1) { if (Math.abs(u) - k.hw + r < .15) u = Math.sign(u) * (k.hw - r); else s = x; } }
    const hw = R.lim(R.tope(s), Math.sign(u) || 1) - r * .5; if (Math.abs(u) > hw) { const l = Math.sign(u); u = l * Math.max(hw, Math.abs(u) - .06); }
    let y = R.suelo(R.tope(s), u) + r; for (const k of this.cajas) { const ds = s - k.s, du = u - k.u, ps = k.l + r - Math.abs(ds), pu = k.w + r - Math.abs(du), t = k.y - (k.p || 0) * ds + k.h + r, pt = t - p.y; if (ps <= 0 || pu <= 0 || pt <= 0 || p.y < k.y - .5) continue; if (pt < ps && pt < pu && pt < .5) y = Math.max(y, t); else if (ps < pu) s += Math.sign(ds || -1) * ps; else u += Math.sign(du || 1) * pu; }
    if (s !== s0 || u !== u0) { const es = s - s0, eu = u - u0; p.x += es * sn + eu * cn; p.z += -es * cn + eu * sn; }
    if (p.y < y) { p.y = y; this.toca[i] = 1; }
  }
  // el vehículo también es sólido: ningún punto ni hueso queda metido en él. Lo que empuja al cuerpo empuja al vehículo para el otro lado
  _veh() {
    const { m, mi, cajas } = this.veh, P = this.p; const saca = (x, r) => {
      const l = c.copy(x).applyMatrix4(mi); for (const [X, Y, Z, hx, hy, hz] of cajas) { const dx = l.x - X, dy = l.y - Y, dz = l.z - Z, px = hx + r - Math.abs(dx), py = hy + r - Math.abs(dy), pz = hz + r - Math.abs(dz); if (px <= 0 || py <= 0 || pz <= 0) continue; if (dy > 0 && py <= px && py <= pz) d.set(0, py, 0); else if (px <= pz) d.set(Math.sign(dx || 1) * px, 0, 0); else d.set(0, 0, Math.sign(dz || 1) * pz); return b.copy(d).applyMatrix3(m3.setFromMatrix4(m)); } return null; };
    P.forEach((p, i) => { const e = saca(p, this.r[i] * .8); if (e) { p.add(e); this.emp.add(e); } });
    for (const [i, k, r] of HUESO) for (const f of [.33, .67]) { a.copy(P[i]).lerp(P[k], f); const e = saca(a, r); if (e) { P[i].add(e); P[k].add(e); this.emp.add(e); } }
  }
  paso(dt) { const n = Math.max(1, Math.ceil(dt / .0085)); for (let i = 0; i < n; i++) this._p(dt / n); }
  _p(dt) {
    if (dt <= 0) return; const P = this.p, A = this.antes, v = this.v; this._calle(); this.toca = []; P.forEach((p, i) => { A[i].copy(p); v[i].y -= G * dt; p.addScaledVector(v[i], dt); }); this._calma(dt);
    const une = (i, k, l, f = .5) => { a.copy(P[k]).sub(P[i]); const e = a.length() || 1e-4; a.multiplyScalar((e - l) / e); P[i].addScaledVector(a, f); P[k].addScaledVector(a, f - 1); };
    const R_ = this.R.casas; for (let v_ = 0; v_ < 9; v_++) {
      for (const [i, k, l] of this.fijo) une(i, k, l); for (const [i, k, mi, ma] of this.rango) { const e = P[i].distanceTo(P[k]); if (e < mi) une(i, k, mi); else if (e > ma) une(i, k, ma); } for (const [i, k, mi] of SEPARA) if (P[i].distanceTo(P[k]) < mi) une(i, k, mi);
      // rodillas y codos doblan para un solo lado
      if (v_ % 3 === 0) { a.copy(P[0]).sub(P[1]); b.copy(P[2]).add(P[3]).sub(P[0]).sub(P[1]); const f = d.crossVectors(a, b).normalize(); for (const [h, k, t, g] of [[0, 10, 12, 1], [1, 11, 13, 1], [2, 6, 8, -1], [3, 7, 9, -1]]) { const e = (P[k].x - (P[h].x + P[t].x) / 2) * f.x + (P[k].y - (P[h].y + P[t].y) / 2) * f.y + (P[k].z - (P[h].z + P[t].z) / 2) * f.z; const falta = .025 - e * g; if (falta > 0) P[k].addScaledVector(f, falta * g * .5); } }
      if (this.veh && this.veh.m) this._veh(); for (let i = 0; i < P.length; i++) { this._choca(i, dt); if (R_ && v_ % 4 === 0) { const e = R_.mete(P[i].x, P[i].z, this.r[i]); if (e) { P[i].x += e[0]; P[i].z += e[1]; } } }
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

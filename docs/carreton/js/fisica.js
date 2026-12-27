// Física en coordenadas de la calle: s avance, u costado, y altura. La velocidad y el rumbo son independientes, por eso derrapa de verdad.
import { clamp, amort, suave } from './base.js';
import { PILAR, PIL_T } from './ruta.js';
const g = 9.81;
// de qué es cada cosa: cuánto rebota (el sonido y las astillas los pone juego.js)
const REBOTE = { cemento: .16, madera: .3, lata: .34, cuerpo: .08 }, MURO = { peralte: 'madera', malla: 'lata', rampa: 'madera', techo: 'madera' }, DE = { auto: 'lata', trafico: 'lata', vecina: 'cuerpo', perro: 'cuerpo' };
export class Corredor {
  constructor(R, f, o = {}) { this.R = R; this.f = f; Object.assign(this, { s: 6, u: 0, vs: 0, vu: 0, psi: 0, y: 0, vy: 0, aire: 0, dir: 0, calor: 0, adre: 0, est: 'espera', tC: 0, giro: 0, giroV: 0, volt: 0, voltV: 0, incl: 0, sus: 0, susV: 0, ev: [], esc: 1, derr: 0, agach: 0, tiempo: 0, ped: 0, puntos: 0, combo: 0, tCombo: 0, truco: null, tT: 0, fin: 0, nadaTC: 0, tur: 0, topV: 0, caidas: 0, mejorAire: 0, tDerr: 0, rueda: 0, gT: 0, inc: 0, incV: 0, r: 0, ayuda: 0, kr: 0, krV: 0, kp: 0, kpV: 0, ky: 0, kyV: 0 }, o); this.y = R.suelo(this.s, this.u); this.yaw = 0; }
  get v() { return Math.hypot(this.vs, this.vu); }
  // algo lo golpeó: pierde la línea un rato; si se junta mucho, se cae
  tambalea(k, l) { if (this.est !== 'corre' || this.inv) return; this.tamb = Math.min(1.5, (this.tamb || 0) + k * 7 / this.f.tol); this.tambF = l > 0 ? 0 : Math.PI; this.tambT = 0; this.combo = 0; this.e('tamb', k); if (this.tamb > 1.3 && this.v > 6) this.cae('choque'); }
  // el golpe le llega al fierro: el vehículo se ladea, cabecea y vuelve, cada uno con su propia rigidez
  sacude(l, de, fr = 0) { const w = this.f.rig || 18; this.krV = clamp(this.krV - l * de * .062 * w, -.3 * w, .3 * w); this.kyV = clamp(this.kyV + l * de * .03 * w, -.2 * w, .2 * w); this.kpV = clamp(this.kpV - fr * .045 * w, -.32 * w, .32 * w); }
  _tiembla(dt) { const w = this.f.rig || 18, z = 2 * w * (this.f.seco || .28); for (const k of ['kr', 'kp', 'ky']) { const v = k + 'V'; if (!this[k] && !this[v]) continue; this[v] += (-w * w * this[k] - z * this[v]) * dt; this[k] += this[v] * dt; if (Math.abs(this[k]) < 1e-4 && Math.abs(this[v]) < 1e-3) this[k] = this[v] = 0; } }
  e(t, x) { if (this.ev.length < 40) this.ev.push([t, x]); }
  // ent: {dir,gas,freno,salto,truco,turbo}
  paso(dt, ent) { const n = Math.max(1, Math.ceil(dt / .009)); this.salP = ent.salto; for (let i = 0; i < n; i++) this._p(dt / n, ent, i === 0); }
  _p(dt, E, primero) {
    const { R, f } = this; this.vsP = this.vs; this.vuP = this.vu; if (this.est === 'espera') { this.y = R.suelo(this.s, this.u); return; }
    this.tiempo += dt; this.tCombo = Math.max(0, this.tCombo - dt); if (!this.tCombo) this.combo = 0; this.inv = Math.max(0, (this.inv || 0) - dt); this._tiembla(dt);
    if (this.est === 'caida') { const ya = this.s; this.tC -= dt; const d = Math.exp(-2.6 * dt); this.vs *= d; this.vu *= Math.exp(-4 * dt); this.s += this.vs * dt; this._frentes(ya); this.u += this.vu * dt; R.cruza(this, ya); { const m = l => .4 + (this.largoG || 0) + (l === this.lado ? (this.echado || 0) : 0); this.u = clamp(this.u, Math.min(0, m(-1) - R.lim(this.s, -1)), Math.max(0, R.lim(this.s, 1) - m(1))); } this._solidos(dt); this.vy -= g * dt; this.y += this.vy * dt; const y = this.piso(this.s, this.u); if (this.y < y) { this.y = y; this.vy = Math.max(0, -this.vy * .2); } if (this.tC <= 0) this.volver(); return; }
    const hw = R.hw(this.s), k = R.cur(this.s), sec = R.sec(this.s), piso = sec.t === 'tierra' ? .74 : sec.t === 'escalera' || sec.t === 'codo' ? .84 : sec.t === 'malla' ? .8 : sec.t === 'peralte' ? 1.12 : sec.t === 'muro' ? 1.05 : sec.t === 'techo' ? .9 : 1; if (this.tamb > 0) { this.tamb = Math.max(0, this.tamb - dt * (.55 + this.tamb * .5)); this.tambT += dt; } const tb = this.tamb || 0, mu = f.mu * piso * (R.mojado ? .87 : 1) * (1 - Math.min(.3, tb * .25));
    { const q = clamp(E.dir, -1, 1), re = f.resp * (q * this.dir < 0 || Math.abs(q) < Math.abs(this.dir) ? 2.4 : 1.25); this.dir += clamp(q - this.dir, -re * dt, re * dt); } const v = this.v; this.topV = Math.max(this.topV, v); this.rueda += this.vs * dt;
    // rotación de la referencia por la curva
    const den = Math.max(.35, 1 - k * this.u), sp = this.vs / den, dG = k * sp * dt; { const c = Math.cos(dG), n = Math.sin(dG), a = this.vs, b = this.vu; this.vs = a * c + b * n; this.vu = -a * n + b * c; this.psi -= dG; }
    const y0 = this.piso(this.s, this.u); let az = 0;
    if (!this.aire) {
      // inclinación del piso en los dos sentidos
      const e = .25, gs = (R.relieve(this.s + e, this.u) + R.rampa(this.s + e, this.u) - R.relieve(this.s - e, this.u) - R.rampa(this.s - e, this.u)) / (2 * e) - R.pend(this.s), gu = (R.relieve(this.s, this.u + .12) - R.relieve(this.s, this.u - .12)) / .24; const cs = 1 / Math.hypot(1, gs), cu = 1 / Math.hypot(1, gu);
      this.vs += -g * gs * cs * cs * dt; this.vu += -g * gu * cu * cu * dt;
      // eje del vehículo
      const c = Math.cos(this.psi), n = Math.sin(this.psi); let vf = this.vs * c + this.vu * n, vl = -this.vs * n + this.vu * c; const av = Math.abs(vf);
      const quiere = E.gas && v > 10.5; this.agach = amort(this.agach, quiere ? 1 : 0, 5, dt); const der = E.freno && Math.abs(this.dir) > .45 && v > 5.5; this.derr = amort(this.derr, der ? 1 : 0, der ? 7 : 3.5, dt);
      let a = -f.crr * g * (sec.t === 'tierra' ? 2.2 : sec.t === 'escalera' ? 1.9 : 1) * (f.chica && (sec.piso === 2 || sec.t === 'tierra') ? f.chica : 1) - f.cd * (1 - (f.encoge || .3) * this.agach) * (1 - (this.rebufo || 0) * .3) * vf * vf - (sec.rama && (sec.t === 'escalera' || sec.t === 'techo') ? sec.rama.fr * (f.pisa || 1) * vf * vf : 0);
      if (E.gas && vf < f.vEmp) { a += f.empuje * (1 - vf / f.vEmp * .75); if (f.cad) { this.ped += dt * f.cad; const x = this.ped % 6.2832; a += f.empuje * (1 - vf / f.vEmp * .75) * (f.golpe ? (x < 1.9 ? 1.6 : -.9) : .55 * Math.cos(x * 2)); } else this.ped += dt * (3 + vf * .7); this.empuja = 1; } else this.empuja = 0;
      if (E.turbo && this.adre > .02) { a += 3.4; this.adre = Math.max(0, this.adre - dt * .3); this.tur = 1; } else this.tur = 0; a *= this.esc;
      if (E.freno) { const ef = 1 - suave(.7, 1.05, this.calor) * .55; const q = f.freno * ef * (der ? .8 : 1) * Math.min(1, mu / .8); if (vf > .15) a -= der ? q * (f.desliza || 1) : q; else vf *= .9; this.calor = Math.min(1.15, this.calor + f.calor * dt * v / 14); } else this.calor = Math.max(0, this.calor - dt * .22);
      vf += a * dt; if (vf < 0 && !E.freno && a < 0) vf = Math.max(vf, -1.5);
      // dirección: a más velocidad, más abierto dobla
      const nor = 1 + Math.abs(gu) * cu * Math.min(2.2, av * av * Math.abs(k) / g), agar = mu * g * nor, kmax = Math.min(1 / f.gmin, 1.12 * agar / Math.max(1, av * av)) * (1 + .75 * this.derr) * (1 - .28 * this.agach); const tir = (f.tabla ? Math.max(this.agach, .6) * suave(14.5, 21, v) * 1.5 : this.agach * suave(16.5, 23, v)) * f.tirita * .05 * Math.sin(this.tiempo * 31); const ay = this.ayuda ? this.ayuda * suave(2, 6, av) * (1 - .8 * tb) * (1 - .7 * this.derr) : 0; let r = av * ((tb ? clamp(this.dir + tb * .75 * Math.sin(this.tambT * 10.5 + this.tambF), -1.15, 1.15) : this.dir) * kmax + tir / Math.max(4, av)); if (ay) { const tope = av * kmax, sigue = clamp(k * sp * ay - (this.psi - this._libra()) * 2.4 * ay * (1 - Math.min(1, Math.abs(this.dir) * 1.6)), -tope * .75, tope * .75); r = clamp(r + sigue, -tope * 1.06, tope * 1.06); }
      // la bici dobla porque se acuesta: el cuerpo se inclina con inercia y la curva sale de esa inclinación
      if (f.acu) { const quiereI = clamp(Math.atan(av * r / g), -.85, .85), w = f.acu; this.incV = (this.incV || 0) + ((quiereI - (this.inc || 0)) * w * w - 2 * w * this.incV) * dt; this.inc = (this.inc || 0) + this.incV * dt; const m = suave(2.5, 6, av); const di = f.directo || .6; r = r * (1 - m) + m * (r * di + g * Math.tan(this.inc) / Math.max(2.5, av) * (1 - di)); }
      this.psi += r * dt; this.r = r;
      const c2 = Math.cos(r * dt), n2 = Math.sin(r * dt), v1 = vf * c2 + vl * n2, v2 = -vf * n2 + vl * c2; vf = v1; vl = v2; const fr = agar * (1 - (f.suelta || .24) * this.derr) * dt; vl -= clamp(vl, -fr, fr); this.desl = Math.abs(vl); const c3 = Math.cos(this.psi), n3 = Math.sin(this.psi); this.vs = vf * c3 - vl * n3; this.vu = vf * n3 + vl * c3;
      if (this.desl > 1.4 && this.derr > .5) { this.tDerr += dt; this.adre = Math.min(1, this.adre + dt * .16); } else { if (this.tDerr > .7) { const p = Math.round(this.tDerr * 60) * 5; this.suma('Derrape', p); } this.tDerr = 0; }
      // en el tablón y en los techos el vehículo tiende a seguir derecho por las tablas: si no lo corriges de más, no se sale
      if (sec.t === 'techo') { const ta = this._tabla(dt, v), q = (1 - Math.min(1, Math.abs(this.dir) * 1.3)) * dt * (R.guia || 1) * (ta ? .55 : 1); this.psi -= this.psi * 2.6 * q; this.vu -= (this.vu * 1.6 + this.u * 2.2) * q; }
      if (Math.abs(this.psi) > 1.35) this.psi *= .98; this.incl = amort(this.incl, clamp(Math.atan(vf * r / g), -.9, .9) - Math.atan(gu), f.acu ? 5.5 : 9, dt);
      this.giro = amort(this.giro, 0, 9, dt); this.volt = amort(this.volt, 0, 9, dt);
      if (this.salP && primero) { this.vy = (this.vyS || 0) + f.salto; this.aire = 1; this.tA = 0; this.y0A = this.y; this.e('salto'); this.salP = false; this.y += .02; }
    } else {
      this.tA += dt; this.vs -= this.vs * Math.abs(this.vs) * .0006 * dt; this.vu -= this.vu * .1 * dt; this.incl = amort(this.incl, this.dir * .18, 3, dt); this.inc = this.incl; this.incV = 0; this.derr = amort(this.derr, 0, 5, dt); this.desl = 0; this.r = 0;
      if (E.truco && this.tA > .06) { this.tT += dt; const t = E.freno ? 'Mortal pa\' atrás' : Math.abs(this.dir) > .4 ? 'Giro 360' : E.gas ? (f.trucos || ['Superman'])[0] : (f.trucos || ['', 'Sin manos'])[1]; if (!this.truco) this.truco = t; if (this.truco === 'Giro 360') this.giroV = Math.sign(this.dir || 1) * 8.4; else if (this.truco === 'Mortal pa\' atrás') this.voltV = 7.6; } this.giro += this.giroV * dt; this.volt += this.voltV * dt; this.pose = amort(this.pose || 0, E.truco ? 1 : 0, 10, dt); this.psi += this.dir * .5 * dt * (this.giroV ? 0 : 1);
    }
    if (!this.aire) this.pose = amort(this.pose || 0, 0, 12, dt);
    // avance
    const s0 = this.s, u0 = this.u; this.s += this.vs / den * dt; this.u += this.vu * dt; if (this.s < 1) { this.s = 1; this.vs = Math.max(0, this.vs); }
    this._frentes(s0); R.cruza(this, s0); this._bordes(R.lim(this.s, Math.sign(this.u) || 1), dt); if (this.est !== 'corre') return; this._solidos(dt); if (this.est !== 'corre') return; const y1 = this.piso(this.s, this.u), vS = (y1 - y0) / dt; const vsA = this.vyS || 0; this.vyS = clamp(vS, -14, 9); if (!this.aire) this.susV = clamp(this.susV - clamp(this.vyS - vsA, -1.5, 1.5) * .3, -4, 4);
    if (!this.aire) { const cae = this.y + this.vy * dt - .5 * g * dt * dt; if (y1 < this.y + (this.vyP || 0) * dt - .5 * g * dt * dt - .0008 && (this.vyP || 0) - vS > .55) { this.vy = clamp(this.vyP || 0, -9, 7); this.aire = 1; this.tA = 0; this.y0A = this.y; this.y += this.vy * dt; if (this.vy > 1 || y1 < this.y - .5) this.e('despegue'); } else { this.y = y1; this.vyP = this.vyP === undefined ? this.vyS : this.vyP + (this.vyS - this.vyP) * Math.min(1, dt * 28); } }
    else { this.vy -= g * dt; this.y += this.vy * dt; if (this.y <= y1) { const imp = this.vyS - this.vy; this.y = y1; this.aire = 0; this.vyP = this.vyS; this._cae(imp); } }
    this.susV += (-this.sus * 190 - this.susV * 15) * dt; this.sus += this.susV * dt;
  }
  suma(n, p) { this.combo = Math.min(5, this.combo + 1); this.tCombo = 4.5; const t = p * this.combo; this.puntos += t; this.adre = Math.min(1, this.adre + .07 + p / 2600); this.e('truco', [n, t, this.combo]); }
  _cae(imp) {
    const t = this.tA || 0; this.susV -= Math.min(imp, 9) * .55; const giros = Math.round(this.giro / 6.283), volt = Math.round(this.volt / 6.283), mal = Math.abs(this.giro - giros * 6.283) > 1.15 || Math.abs(this.volt - volt * 6.283) > 1.1; this.giroV = this.voltV = 0;
    if (mal || imp > this.f.tol + 2.6) { this.cae(mal ? 'truco' : 'altura'); return; }
    this.giro -= giros * 6.283; this.volt -= volt * 6.283; this.mejorAire = Math.max(this.mejorAire, t);
    if (imp > 1.6) this.e('aterriza', imp); if (imp > this.f.tol) { this.vs *= .8; this.e('golpe', { f: imp, l: 0, m: 'suelo' }); } if (imp > 1.6) { this.sacude(0, 0, imp * .35); }
    if (this.truco && this.tT > .22) { const n = this.truco === 'Giro 360' ? (Math.abs(giros) ? 'Giro ' + Math.abs(giros) * 360 : null) : this.truco === 'Mortal pa\' atrás' ? (volt ? this.truco + (volt > 1 ? ' doble' : '') : null) : this.truco; if (n) this.suma(n, giros || volt ? 450 * Math.max(Math.abs(giros), Math.abs(volt)) : Math.round(this.tT * 220) + 60); } else if (t > .75) this.suma('Volada ' + t.toFixed(1) + ' s', Math.round(t * 150));
    this.truco = null; this.tT = 0; if (Math.abs(this.psi) > .5) this.psi *= .6;
  }
  _bordes(hw, dt) {
    // arriba de los techos no hay baranda: el que se sale del tablón o pisa el hueco, se cae
    if (this.s > 5000) { const p = this.R.parte(this.s); if (p && p.t !== 'patio' && this.s - this.R.rama(this.s).s0 > 2.4) { if (this.aire) { this.u = clamp(this.u, -hw - 1.2, hw + 1.2); this.roce = 0; return; } const fuera = Math.abs(this.u) - hw; const hueco = p.t === 'salto' && this.y < this.R.base(this.R.rama(this.s).s0 + (p.a + p.b) / 2) + .25; if (p.t === 'salto' && !hueco) return; if (fuera > .06 || hueco) { if (this.inv) { this.u = clamp(this.u, -hw, hw); return; } this.u = clamp(this.u, -hw, hw); this.vu *= .2; this.cae(hueco ? 'hueco' : 'tablon'); return; } this.roce = 0; return; } }
    const m = this.f.media, L = Math.max(.3, hw - m); this.roce = 0;
    // inclinado contra una pared, lo primero que toca es el hombro: frena, se tambalea y, si venía derrapando a fondo, se cae
    { const l = Math.sign(this.u), la = this.incl * l; if (this.f.ojo > 1.2 && la > .08 && Math.abs(this.u) > .4) { const pasa = Math.abs(this.u) + Math.sin(Math.min(.72, la * .9)) * 1.5 + .22 - hw - this.R.hueco(this.s, l); if (pasa > 0) { const v = this.v; this.roce = l; this.u -= l * Math.min(pasa, 1.5 * dt); this.vs *= 1 - Math.min(.5, pasa) * 1.1 * dt; if (pasa > .1 && v > 5 && this.tiempo - (this.tH || -9) > .45) { this.tH = this.tiempo; this.e('roce', { f: Math.min(5, v * .22 + pasa * 5), l, m: MURO[this.R.sec(this.s).t] || 'cemento' }); this.sacude(l, 1.5 + pasa * 4); if (!this.inv) { if (v > 9 && pasa > .42 && this.derr > .5) { this.cae('muro'); return; } if (pasa > .22) this.tambalea(Math.min(.5, pasa * v * .045), l); } } } } }
    if (Math.abs(this.u) <= L) return; const l = Math.sign(this.u), im = this.vu * l; this.u = l * L; if (im <= 0) return;
    const m_ = MURO[this.R.sec(this.s).t] || 'cemento', q = this.tR === undefined || this.tiempo - this.tR > .12; this.tR = this.tiempo; if (im > this.f.tol && !this.inv) { this.vu *= -.3; this.cae('muro'); return; }
    this.vs *= 1 - clamp(im * .045, 0, .4); this.vu = -l * Math.max(im * REBOTE[m_], q ? .3 : .05); this.psi = this.psi * .5 - l * .04; this.roce = l; if (im > .45) this.sacude(l, im); if (im > .8) this.e('roce', { f: im, l, m: m_ });
  }
  // tablón viejo: cruje, se hunde y se ladea hacia donde cargas. Despacio y al medio aguanta; rápido o cargado a un lado, te bota
  _tabla(dt, v) {
    const p = this.R.parte(this.s); if (!p || p.t !== 'tablon') { this.tbl = null; return 0; } const hw = this.R.hw(this.s), o = p.o, x = clamp(this.u / hw, -1, 1), q = suave(5.5, 11.5, v), w = this.f.rig || 18;
    if (this.tbl !== p) { this.tbl = p; this.tTb = 0; this.e('cruje', clamp(v / 14, .3, 1)); } this.tTb += dt; const tie = Math.sin(this.tTb * 12.5), l = Math.sin(this.tTb * 5.3 + (p.a ? 2 : .4)); const B = this.R.baila; this.vu += (x * (1.2 + 7.5 * q) + l * (1 + 4.5 * q)) * B * dt; this.psi += l * (.1 + q * .5) * B * dt;
    this.susV += tie * (.6 + 2.2 * q) * 8 * dt; this.krV -= (x * .13 + l * .05 * (.3 + q)) * w * w * dt; o.v -= (.5 + q) * 9 * dt * (1 + tie * .8); o.w += (x + l * .5) * (.4 + q) * 5 * dt; return 1;
  }
  // piso real: la calle o el techo de un auto si vienes cayendo encima
  piso(s, u) { let y = this.R.suelo(s, u); this.sobre = 0; if (this.sol) for (const q of this.sol) { if (!q.techo) continue; const t = q.y - q.p * (s - q.s) + q.h; if (this.y < t - .32) continue; if (Math.abs(s - q.s) < q.l + .15 && Math.abs(u - q.u) < q.w + .1 && t > y) { y = t; this.sobre = 1; } } return y; }
  // esquina de una boca: el muro de frente es sólido
  _frentes(s0) {
    const B = this.R.bocas; if (!B) return; const n = this.f.largo, m = this.f.media; for (const b of B) { if (!b.entra) continue; const x = b.s - .36 - n; if (!(s0 <= x && this.s > x) && !(this.s > x && this.s < b.s && Math.abs(this.u) > b.hw - m)) continue; const mete = Math.abs(this.u) + m - b.hw; if (mete <= 0) continue; const l = Math.sign(this.u);
      if (mete < .3) { this.u -= l * mete; this.vu = -l * Math.min(1.2, Math.abs(this.vu) * .3 + .4); this.vs *= .93; this.sacude(l, 2); if (this.v > 3) this.e('roce', { f: 2.5, l, m: 'cemento' }); continue; }
      const dv = this.vs; this.s = x; this._rebota(dv, 0, 'muro'); this.vu = -l * 1.5; this.u -= l * .012; }
  }
  // la ayuda corrige errores chicos: si vas a rozar una esquina o la punta de un auto, te corre lo justo. Si vas derecho a estrellarte, no hace magia
  _libra() {
    const v = this.vs; if (v < 4) return 0; const n = this.f.media + .12, ve = 1.05; let mejor = 0, md = 1e9; const mira = (d, dentro, lado) => { if (d <= .3 || d > v * ve || dentro <= 0 || dentro > .75 || d >= md) return; md = d; mejor = lado * Math.min(.2, dentro * 1.5 / Math.max(3, d)); }, en = d => this.u + this.psi * d * .5;
    for (const b of this.R.bocas) if (b.entra) { const d = b.s - this.s, u = en(d); mira(d, Math.abs(u) + n - b.hw, -Math.sign(u)); }
    if (this.sol) for (const q of this.sol) { const d = q.s - q.l - this.s; if (d <= 0) continue; const u = en(d), l = Math.sign(u - q.u) || 1; if (Math.abs(q.u + l * (q.w + n)) + this.f.media > this.R.hw(q.s) + .1) continue; mira(d, q.w + n - Math.abs(u - q.u), l); }
    return mejor;
  }
  // golpe de frente (n=0) o de lado (n=±1) contra algo sólido
  _rebota(dv, l, m, de = 'cemento') { const eR = REBOTE[de]; if (l) this.vu = l * Math.max(.5, dv * (.1 + eR)); else this.vs = -Math.min(2.4, Math.max(0, dv) * eR); if (dv > .6) this.sacude(-l, l ? dv : 0, l ? 0 : dv); if (this.est !== 'corre') return; if (dv > this.f.tol * .72 && !this.inv) { const a = this.vs, b = this.vu; this.cae(m); this.vs = a; this.vu = b; } else if (dv > 1.2 && this.tiempo - (this.tG || -9) > .35) { this.tG = this.tiempo; this.e('golpe', { f: dv, l: -l, m: de }); } }
  // autos, micros, personas, tarros y otros corredores: cajas que empujan hacia afuera, siempre
  _solidos(dt) {
    if (!this.sol) return; const n = this.f.largo, m = this.f.media; for (const q of this.sol) {
      const ds = this.s - q.s; if (Math.abs(ds) > q.l + n) continue; const yq = q.y - (q.p || 0) * ds; if (this.y > yq + q.h - .32 || this.y + 1.2 < yq) continue; const du = this.u - q.u, ps = q.l + n - Math.abs(ds), pu = q.w + m - Math.abs(du); if (ps <= 0 || pu <= 0) continue;
      const de = DE[q.o && q.o.t] || 'cemento'; const bl = Math.sign(du) || 1, bs = Math.sign(ds) || -1; if (q.toca) q.toca(this);
      const hw = this.R.hw(this.s) - m, cabe = Math.abs(q.u + bl * (q.w + m)) <= hw + .02;
      if (pu < ps && (pu < .42 || ps > n + .5) && cabe) { this.u += bl * pu; const vn = -this.vu * bl; if (vn > 0) { this.vs *= 1 - clamp(vn * .04 + .012, 0, .3); this._rebota(vn, bl, 'choque', de); if (this.est === 'corre') this.psi = this.psi * .6 + bl * .03; } this.roce = -bl; }
      else { this.s += bs * ps; const vn = -(this.vs - (q.v || 0)) * bs; if (vn > 0) { if (bs < 0) { const v0 = q.v || 0; this._rebota(vn, 0, 'choque', de); this.vs += v0 * .8; } else this.vs = Math.max(this.vs, (q.v || 0) + .5); }
        if (Math.abs(this.vs) < 2.5) { const lib = cabe ? bl : -bl; this.vu += lib * 7 * dt; this.vu = clamp(this.vu, -1.4, 1.4); } } // si queda pegado, se corre de a poco al lado libre
    }
  }
  choque(o, dv) { if (this.inv || this.est !== 'corre') return false; if (dv > this.f.tol * .72) { this.cae('choque'); return true; } this.vs *= .55; this.vu += Math.sign(this.u - o.u || 1) * 2; this.inv = .5; this.sacude(Math.sign(o.u - this.u), dv * .6, dv * .5); this.e('golpe', { f: dv, l: Math.sign(o.u - this.u), m: 'madera' }); return true; }
  cae(m) { if (this.est !== 'corre' || this.inv) return; this.est = 'caida'; this.mC = m; this.vC = [this.vsP ?? this.vs, this.vuP ?? this.vu]; this.tC = this.tC0 = this.f.suelo; this.caidas++; this.vs *= .65; this.vy = Math.max(this.vy, 1.6); this.aire = 0; this.combo = 0; this.tCombo = 0; this.adre *= .5; this.truco = null; this.tT = 0; this.giroV = this.voltV = 0; this.lado = Math.sign(this.u || Math.random() - .5); this.vu = this.vu * .5 + this.lado * 1.1; this.echado = this.largoG = 0; this.e('caida', m); }
  volver(s) { if (s !== undefined) this.s = s; const R = this.R; if (this.s > 5000 && R.rama(this.s).techo) { const k = R.rama(this.s); this.s = clamp(R.av(this.s) - 16, k.a + 4, k.b - 6); this.u = -k.E; } // de los techos se vuelve a la calle
    for (const k of R.rampas) if (this.s > k.a - 9 && this.s < k.b + 1) this.s = k.a - 26; for (const c of R.caidas) if (this.s > c[0] && this.s < c[0] + 1.5) this.s = c[0] + 2; for (const b of R.bocas || []) if (b.entra && this.s > b.s - 4 && this.s < b.s + 1) { this.s = b.s - 4; this.u = 0; }
    const m_ = this.f.media + .1, li = Math.min(0, m_ - R.lim(this.s, -1)), ld = Math.max(0, R.lim(this.s, 1) - m_), pide = clamp(this.u, Math.max(li, -R.hw(this.s) * .5), Math.min(ld, R.hw(this.s) * .5)); let mejor = pide, mc = 1e9; for (let i = -12; i <= 12; i++) { const u = i < 0 ? -li * i / 12 : ld * i / 12; let c = Math.abs(u - pide); for (const q of this.todos || this.sol || []) { const d = q.s - this.s; if (d > -q.l - 1 && d < q.l + 7 && Math.abs(q.u - u) < q.w + this.f.media + .15) c += 50 - Math.max(0, d) * 3; } if (c < mc) { mc = c; mejor = u; } }
    Object.assign(this, { inc: 0, incV: 0, est: 'corre', u: mejor, vs: 3.5, vu: 0, psi: 0, aire: 0, giro: 0, volt: 0, incl: 0, vy: 0, inv: 1.6, tamb: 0, vyP: undefined, sus: 0, susV: 0, dir: 0, derr: 0, pose: 0, kr: 0, krV: 0, kp: 0, kpV: 0, ky: 0, kyV: 0 }); this.y = R.suelo(this.s, this.u); this.e('volver'); }
}
// cajas sólidas de cada cosa de la calle (el auto lleva dos: carrocería baja y cabina)
export function solidos(R, o) {
  const y = R.base(o.s) + (o.dy || 0), p = R.pend(o.s), b = { s: o.s, u: o.u, l: o.l, w: o.w, h: o.h, y, p, v: 0, o }; const f = o.forma; if (f && !f.micro) { const m = (f.c0 + f.c1) / 2, dl = (f.c1 - f.c0) / 2, sg = o.gira ? 1 : -1; return [{ ...b, h: f.hb, techo: 1 }, o.cruz ? { ...b, h: f.ht, w: dl, u: o.u + m * 0, techo: 1 } : { ...b, h: f.ht, l: dl, ds: m * sg, s: o.s + m * sg, techo: 1 }]; } if (o.t === 'auto' || (o.t === 'trafico' && o.m !== 'micro')) { const c = o.m === 'furgon' ? 1.12 : .92, t = o.cruz ? { l: o.l, w: o.w * .56 } : { l: o.l * .56, w: o.w }; return [{ ...b, h: c, techo: 1 }, { ...b, ...t, techo: 1 }]; } return [{ ...b, techo: o.m === 'micro' }];
}
// el que maneja solo: rivales y piloto de prueba
// dos corredores se topan: cada uno sale según su peso. l: lado donde está b; frente: a venía detrás de b. Devuelve la fuerza
export function topon(a, b, l, frente) { const ma = a.f.masa || 1, mb = b.f.masa || 1, rv = frente ? a.vs - b.vs : (a.vu - b.vu) * l; if (rv <= 0) return 0; const j = (frente ? 1.12 : 1.38) * rv / (1 / ma + 1 / mb); if (frente) { a.vs -= j / ma; b.vs += j / mb; } else { a.vu -= l * j / ma; b.vu += l * j / mb; } if (rv > .8) { if (frente) { a.sacude(0, 0, rv); b.sacude(0, 0, -rv * .7); } else { a.sacude(l, rv); b.sacude(-l, rv); } } return rv; }
export class Piloto {
  constructor(c, h, r) { this.c = c; this.h = h; this.off = (r() - .5) * 1.4; this.r = r; this.t = r() * 9; this.E = { dir: 0, gas: 1, freno: 0, salto: 0, truco: 0, turbo: 0 }; }
  piensa(dt, cosas, otros) {
    const c = this.c, R = c.R, E = this.E, v = c.v; this.t += dt; const mira = 5 + v * .62;
    // si el camino se parte más adelante, elige de antemano: calle o escalera
    const hz = c.s < 5000 ? R.ramas.find(k => c.s < k.b && k.a - c.s < 60) : null; if (hz && this.hz !== hz) { this.hz = hz; this.va = this.r() < (this.gusta ?? .5) * (hz.techo ? .55 : 1) ? hz : null; } const va = hz && c.s < hz.a ? this.va : null, S = d => R.sigue(c.s, d, va), antes = hz && c.s < hz.a && hz.a - c.s < 14 + v * 1.3; let ut = this.fijo !== undefined ? this.fijo : this.off * Math.min(1, R.hw(S(mira)) / 3.4), kf = 0, vm = 40;
    for (let d = 2; d < 8 + v * 1.55; d += 2) { const k = R.cur(S(d)); if (Math.abs(k) > Math.abs(kf) && d < mira * 1.4) kf = k; const q = R.sec(S(d)), ag = c.f.mu * (q.t === 'peralte' ? 1.75 : q.t === 'tierra' ? .74 : q.t === 'escalera' || q.t === 'codo' ? .84 : 1) * (R.mojado ? .87 : 1); const vc = Math.sqrt(ag * 9.81 * .82 * this.h / Math.max(.004, Math.abs(k))), vf = Math.sqrt(vc * vc + 2 * c.f.freno * .55 * Math.max(0, d - 2)); vm = Math.min(vm, vf); if (q.t === 'escalera' && R.hw(S(d)) < 1.5) vm = Math.min(vm, 15); if (q.rama && !q.hor && !q.cerr) vm = Math.min(vm, q.t === 'techo' ? 6 + 5.5 * this.h : 15.5 * this.h + 1); }
    const hw = antes ? R.hw(c.s + 2) : R.hw(S(mira)); ut += Math.sign(kf) * Math.min(1, Math.abs(kf) * 22) * hw * .45; if (antes) ut = va ? hz.u + this.off * .12 : -hz.E * 2.3 + this.off * .5; const q = R.sec(c.s + mira); if (q.sc && c.s < q.sc + 2) { ut = this.off * .3; if (c.s > q.sc - 26) vm = Math.min(vm, 15.5); }
    for (const o of cosas) { if (o.suelto && this.ciego && (o.id * 7 + this.ciego * 13) % 10 < 3) continue; const d = R.hasta(o.s, c.s, va); if (d === null || d < -1 || d > 7 + v * 1.35 || o.deco || o.t === 'pilar' || (o.cruz && q.sc)) continue; const a = (o.w || .3) + c.f.media + .42, anda = (o.t === 'vecina' || o.t === 'perro') && (o.vc === undefined || o.vc > .3), ou = anda ? clamp(o.u + (o.d || 0) * (o.vc || o.v || 0) * clamp(d / Math.max(3, v), 0, 1.5), -hw - .4, hw + .4) : o.u; if (Math.abs(ou - ut) < a || Math.abs(ou - c.u) < a * .8) { const l = anda ? -(o.d || 1) : ou > (hw > 2.4 ? 0 : c.u) ? -1 : 1; let n = ou + l * a; if (Math.abs(n) > hw - .35) n = ou - l * a; ut = n; if (o.t === 'vecina' || o.t === 'perro') vm = Math.min(vm, 4.5 + Math.max(0, d - 1.5) * .5); } }
    for (const o of otros) if (o !== c && o.est !== 'espera') { const d = o.s - c.s, rv = c.vs - o.vs, cae = o.est === 'caida'; if (d <= 0 || d > (cae || rv > 2 ? 5 + Math.max(0, rv) * 1.3 : 5)) continue; const a = c.f.media + o.f.media + .3; if (Math.abs(o.u - ut) < a || Math.abs(o.u - c.u) < a) { const l = o.u + a > hw - c.f.media ? -1 : o.u - a < -hw + c.f.media ? 1 : c.u >= o.u ? 1 : -1; ut = o.u + l * a; if (rv > 3 && Math.abs(o.u - c.u) < a - .2) vm = Math.min(vm, o.v + 1.5 + d * .55); } }
    { const h2 = antes ? hw : Math.min(hw, R.hw(S(4))), m = c.f.media + .12, L1 = antes ? h2 : Math.min(h2, R.lim(c.s, -1), R.lim(S(5), -1)), L2 = antes ? h2 : Math.min(h2, R.lim(c.s, 1), R.lim(S(5), 1)); ut = clamp(ut, m - L1, L2 - m); if (antes) { const x = ut * hz.E; if (va && hz.techo) ut = hz.u; else if (va ? x < hz.ud + PILAR / 2 + m : x > hz.e0 - m) ut = hz.E * (va ? hz.ud + PILAR / 2 + m : hz.e0 - m); } } this.ut = this.ut === undefined ? ut : this.ut + (ut - this.ut) * Math.min(1, dt * 3.2); ut = this.ut; const te = q.t === 'techo' || R.sec(c.s).t === 'techo', pt = Math.atan2((te && c.s > 5000 ? this.off * .1 : ut) - c.u, te ? mira * .6 : mira) + Math.sin(this.t * 1.3) * .012; const kq = R.cur(S(v * .16)), av = Math.max(3, v), km = Math.min(1 / c.f.gmin, 1.12 * c.f.mu * 9.81 / (av * av)); { const d = clamp((kq + (pt - c.psi) * 2.1 / Math.max(3, v * .75) - ((c.r || 0) - c.v * kq) * .035) / km, -1, 1); E.dir += (d - E.dir) * Math.min(1, dt * 9); } E.freno = v > vm + .6 ? 1 : 0; E.gas = v < vm - .3 ? 1 : 0; E.turbo = this.usaT && c.adre > .5 && vm > v + 6 ? 1 : 0; E.salto = 0; return E;
  }
}

// La vitrina: elegir vehículo viendo bajar a quien corre, de frente y un poco de lado. Usa la misma calle que rueda detrás del menú.
import * as THREE from 'three';
import { clamp, amort, lerp, suave } from './base.js';
const V = (...a) => new THREE.Vector3(...a), a = V(), b = V();
const MIRA = { carreton: [.62, .95, 3.9], bici: [.98, 1.15, 4.5], rollers: [.95, 1.1, 4.1], patineta: [.95, 1.1, 4.1] }; // altura a la que mira, altura de la cámara y distancia
const RITMO = { carreton: 8.2, bici: 8.6, rollers: 8, patineta: 7.8 };
export class Vitrina {
  // o: { R, jug, vista(tipo) => Visual, cosas, traf, tipo, corte(), polvo(jug) }
  constructor(o) {
    Object.assign(this, o); this.t = 0; this.i = -1; this.y = null; const R = o.R; this.vivos = o.cosas.filter(q => q.t === 'auto' && !q.deco);
    // solo calles anchas y sin saltos: se ve bien la casa de atrás y nada se cruza
    this.tr = R.secs.filter(q => ['calle', 'bajada', 'mirador', 'avenida'].includes(q.t) && q.b - q.a > 34).map(q => { const c = this.vivos.filter(x => x.s > q.a && x.s < q.b), n = c.reduce((t, x) => t + Math.sign(x.u), 0); return { a: q.a + 9, b: q.b - 5, l: 1, g: q.g + (n < 0 ? .05 : 0) }; }).sort((x, y) => y.g - x.g); // siempre mirando hacia la derecha, y primero lo más parado
    this.sigue();
  }
  sigue() { const n = this.tr.length; this.i = (this.i + 1) % n; const q = this.q = this.tr[this.i], j = this.jug; j.s = q.a; j.volver(); j.ev.length = 0; Object.assign(j, { u: -q.l * .95, vs: RITMO[this.tipo], vu: 0, inv: 0 }); this.y = null; this.ang = 0; }
  // se elige otro: salta, y en el aire ya va en el nuevo
  cambia(tipo) { if (tipo === this.tipo) return; this.tipo = tipo; this.or = null; this.pide = .17; this.brinca = 1; }
  esconde() { const l = this.q.l; for (const q of this.cosas) if (q.o && !(q.t === 'auto' && (q.deco || q.u * l < 0 && Math.abs(q.u) > 2.6))) q.o.visible = false; else if (q.o && !q.deco) q.o.visible = q.s > this.jug.s - 60 && q.s < this.jug.s + 20; for (const q of this.traf) q.o.visible = false; }
  paso(dt) {
    const j = this.jug, q = this.q; this.t += dt; if (j.s > q.b || j.est !== 'corre') { this.corte(); this.sigue(); }
    if (this.pide > 0) { this.pide -= dt; if (this.pide <= 0) { this.vista(this.tipo); this.polvo(j); } }
    // va dibujando eses suaves, para que se vea cómo se carga cada uno; de a ratos empuja y de a ratos se agacha
    const c = this.t % 9, meta = -q.l * .95 + Math.sin(this.t * 1.05) * .6, R = this.R, v = Math.max(3, j.v), km = Math.min(1 / j.f.gmin, 11 * j.f.mu / (v * v)), dir = clamp((R.cur(j.s + v * .16) + (Math.atan2(meta - j.u, 5.2) - j.psi) * 2.1 / (v * .75)) / km, -1, 1);
    const e = { dir, gas: c < 3.2 && !j.aire ? 1 : 0, freno: 0, salto: this.brinca || 0, truco: 0, turbo: 0 }; this.brinca = 0; j.sol = []; j.frenando = 0; j.paso(dt, e); const m = RITMO[this.tipo] + (c < 3.2 ? .8 : 0); if (j.v > m) { const k = lerp(1, m / j.v, .2); j.vs *= k; j.vu *= k; } j.ev.length = 0;
  }
  camara(dt, cam, raiz) {
    const j = this.jug, R = this.R, q = this.q, [mi, al, D] = MIRA[this.tipo], ya = this.y === null, ap = cam.aspect; const A = .86 + Math.sin(this.t * .23) * .13; const [ox, oy] = this.or ??= this.orilla(), T = Math.tan(20 * Math.PI / 180), an = ox < .64, Dn = Math.max(D, (this.tipo === 'carreton' ? .74 : this.tipo === 'bici' ? .72 : .5) / ((an ? 1 - ox : 1) * T * ap)) * (an ? 1 : 1.25); this.d = ya ? Dn : amort(this.d, Dn, 5, dt); this.mi = ya ? mi : amort(this.mi, mi, 5, dt); this.al = ya ? al : amort(this.al, al, 5, dt);
    const lim = s => R.hw(s) - .25, s = Math.min(j.s + Math.cos(A) * this.d, R.L - 2), u = clamp(j.u + q.l * Math.sin(A) * this.d, -lim(s), lim(s)), p = R.pt(s, u, 0, []), y = R.suelo(s, u) + this.al, B = raiz.position; this.y = ya ? y : amort(this.y, y, 9, dt); this.hy = ya ? j.y : amort(this.hy, j.y, 11, dt);
    cam.position.set(p[0], this.y, p[2]); a.set(B.x, this.hy + this.mi, B.z); cam.up.set(0, 1, 0); cam.lookAt(a);
    // la figura va centrada en lo que queda libre a la derecha del nombre, para que nada le tape la cara; en pantallas angostas, debajo
    const cx = an ? ox : .02, cy = an ? .22 : -.05; this.cx = ya ? cx : amort(this.cx, cx, 5, dt); const de = this.cx * T * ap * this.d, ba = cy * T * this.d; b.set(-de, -ba, 0).applyQuaternion(cam.quaternion); a.add(b); cam.lookAt(a); cam.rotateZ(q.l * .3 * clamp(R.pend(j.s), 0, .3)); return 40;
  }
}

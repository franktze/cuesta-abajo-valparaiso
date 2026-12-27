// Toma de cine: al volar desde una rampa con buena vista, y con velocidad, el tiempo se estira y la cámara
// sube y se abre hacia la bahía. Todo pasa en el aire: antes de tocar el suelo ya volvió la cámara de siempre.
import * as THREE from 'three';
import { clamp, lerp, suave } from './base.js';
export const VMIN = 34 / 3.6; // 34 km/h: desde aquí el salto se gana la toma
const LENTO = .24, FOV = 58, g = 9.81, pos = new THREE.Vector3(), mira = new THREE.Vector3(), q = new THREE.Quaternion(), P = [];
export class Cine {
  constructor(R, miradores) { this.R = R; this.L = miradores.map(m => ({ ...m, ya: 0 })); this.k = 0; this.esc = 1; this.m = null; }
  // cuánto falta para tocar el suelo si nada lo desvía, en tiempo de juego
  cae(c) { const h = .03, so = c.sobre; let t = h, r = 3, ant = 1; for (; t < 3; t += h) { const s = c.s + c.vs * t, al = c.y + c.vy * t - g * t * t / 2 - c.piso(s, c.u); if (al <= 0) { r = t - h * (al / (al - ant)); break; } ant = al; } c.sobre = so; return Math.max(0, r); } // el cruce exacto se interpola: si va a saltos de h, la cámara tiembla
  // dt en tiempo real. Devuelve por cuánto se multiplica el tiempo del juego
  paso(dt, c, puede) {
    if (!this.m) {
      if (puede && c.aire && c.est === 'corre' && c.v >= VMIN) { const m = this.L.find(m => !m.ya && c.s > m.b - .3 && c.s < m.b + 3); if (m) { m.ya = 1; const T = this.cae(c); if (T > .7) Object.assign(this, { m, T, t: 0, e: 0, lado: Math.sign(c.u - m.lado * .01) || 1 }); } }
      if (!this.m) return this.esc = 1;
    }
    const vuela = puede && c.aire && c.est === 'corre', f = vuela ? this.cae(c) : 0; this.t += dt; this.e = Math.max(this.e, clamp(1 - f / this.T, 0, 1));
    if (vuela) { this.k = Math.min(suave(0, .95, this.t), suave(.07, .36, f)); this.esc = lerp(1, LENTO, Math.min(suave(0, .22, this.t), suave(-.02, .12, f))); }
    else { this.k = Math.max(0, this.k - dt * 4); this.esc = 1; if (!this.k) this.m = null; } // cayó, chocó o aterrizó
    return this.esc;
  }
  // mezcla la cámara de siempre con la grúa: parte pegada al corredor y se va alzando mientras él vuela
  camara(cam, c, lim) {
    const { R, m, k } = this, e = this.e * this.e * (3 - 2 * this.e), D = lerp(4.6, 7.4, e), s = Math.max(.5, c.s - D), a = R.pt(s, clamp(c.u * .4 + this.lado * 1.5, .6 - lim(s, -1), lim(s, 1) - .6), 0, P), w = lerp(m.a - this.lado * .09, m.a + this.lado * .05, e);
    pos.set(a[0], Math.max(R.suelo(s, 0) + 2.2, c.y + lerp(1.7, 4.3, e)), a[2]); const kk = k * k * (3 - 2 * k); cam.position.lerp(pos, kk); cam.position.y += (1 - kk) * kk * .9; // el arco pasa por encima del corredor, no a través
    q.copy(cam.quaternion); cam.up.set(0, 1, 0); mira.copy(cam.position); mira.x += Math.sin(w) * 10; mira.z -= Math.cos(w) * 10; mira.y -= lerp(2.3, 1.75, e); cam.lookAt(mira); cam.quaternion.slerp(q, 1 - kk); return lerp(0, 1, kk);
  }
  fov(f) { const k = this.k; return lerp(f, FOV, k * k * (3 - 2 * k)); }
}

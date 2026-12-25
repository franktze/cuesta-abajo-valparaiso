// Doblar inclinando el teléfono: gravedad en coordenadas de la pantalla, centro propio y suavizado
import { clamp, lerp } from './base.js';
const RAD = Math.PI / 180, MUERTA = 1.5 * RAD, TOPE = 22 * RAD;
export const inclina = {
  vivo: false, negado: false, crudo: 0, suave: 0, centro: 0, sens: 1, ang: null, tU: 0, alVivir: null, _n: 0, _s: 0,
  giro() { const o = screen.orientation; return o && typeof o.angle === 'number' ? o.angle : (window.orientation || 0); },
  // En iPhone y iPad el permiso solo se puede pedir dentro de un toque
  async pedir() {
    const D = window.DeviceOrientationEvent; if (!D) return false; if (typeof D.requestPermission === 'function' && !this.vivo) { try { this.negado = (await D.requestPermission()) !== 'granted'; } catch (e) { this.negado = true; } } this.oir(); return !this.negado; },
  oir() { if (this._oye) return; this._oye = 1; addEventListener('deviceorientation', e => this.lee(e)); },
  lee(e) {
    if (e.beta === null || e.gamma === null || (e.beta === undefined)) return; const b = e.beta * RAD, g = e.gamma * RAD, a = this.giro() * RAD;
    // vertical del mundo vista desde el aparato: no salta aunque el teléfono pase por la vertical
    const x = -Math.cos(b) * Math.sin(g), y = Math.sin(b), ux = x * Math.cos(a) - y * Math.sin(a), uy = x * Math.sin(a) + y * Math.cos(a), k = .55 + .45 * Math.hypot(ux, uy);
    const v = Math.asin(clamp(-ux / k, -1, 1)), t = performance.now(), dt = Math.min(.1, (t - this.tU) / 1000); this.tU = t; if (this.ang !== a) { if (this.ang !== null) this.centro = 0; this.ang = a; this.suave = v; }
    this.crudo = v; this.suave = lerp(this.suave, v, 1 - Math.exp(-dt / .035)); if (!this.vivo) { this.vivo = true; this.suave = v; this.alVivir && this.alVivir(); } },
  // promedia mientras corre la cuenta regresiva: esa postura queda como «derecho»
  mide(dt) { if (!this.vivo) return; const k = Math.min(1, dt / .5); this._m = this._m === undefined ? this.suave : lerp(this._m, this.suave, k); },
  centra(ya) { const v = ya || this._m === undefined ? this.suave : this._m; this.centro = clamp(v, -14 * RAD, 14 * RAD); this._m = undefined; },
  dir() { const d = this.suave - this.centro, m = Math.abs(d) - MUERTA; return m <= 0 ? 0 : Math.sign(d) * Math.pow(Math.min(1, m * this.sens / (TOPE - MUERTA)), 1.15); } };

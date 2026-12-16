// CUESTA ABAJO VALPARAÍSO 3D — juego principal: carrera en primera persona, física, rivales, HUD, menús y taller.
import * as THREE from 'three';
import AudioSys from './audio.js';
import { VEHICLES, CITIES, PARTS, LEVEL_NAMES, MAX_LVL, partPrice, rideStats, statBars, RIVALS, SHOUTS, FALL_LINES } from './config.js';
import { buildTrack, DS, JUMP, mulberry } from './track.js';
import { genRoute, DIFFS, CUP_POINTS, cupSeeds, cupStarts } from './routegen.js';
import { buildWorld, positionObstacle } from './world.js';
import { makeRider, makeCockpit } from './rider.js';

const G = 9.81;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const fmtTime = (t) => { if (!isFinite(t)) return '—'; const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(2); };
const ord = (n) => n + 'º';
const TAU = Math.PI * 2;

// ---------- guardado ----------
const SAVE_KEY = 'cuestaAbajoValpo3D.v1';
const defUp = () => ({ rodamientos: 0, direccion: 0, freno: 0, chasis: 0, ruedas: 0, casco: 0 });
let save = { tuercas: 0, up: { bici: defUp(), carreton: defUp() }, best: {}, veh: 'bici', city: 'valpo', sound: true, view: 'fp', races: 0 };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (s) save = Object.assign(save, s, { up: Object.assign(save.up, s.up || {}) }); } catch (e) { /* sin guardado */ }
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* almacenamiento lleno o bloqueado */ } };

// ---------- render ----------
const canvas = $('#game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
let pixelRatio = Math.min(window.devicePixelRatio || 1, matchMedia('(pointer: coarse)').matches ? 1.25 : 1.5);
renderer.setPixelRatio(pixelRatio);
let slowT = 0, rawFps = 60;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.autoClear = false;
const camera = new THREE.PerspectiveCamera(72, 1, 0.08, 6000);
camera.rotation.order = 'YXZ';
const cockScene = new THREE.Scene();
cockScene.add(new THREE.HemisphereLight('#ffffff', '#55483a', 1.5));
const cockSun = new THREE.DirectionalLight('#ffffff', 1.2); cockSun.position.set(0.3, 1, 0.5); cockScene.add(cockSun);
const cockCam = new THREE.PerspectiveCamera(72, 1, 0.01, 10);
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false); camera.aspect = cockCam.aspect = w / h;
  // en vertical abrimos el campo de visión para ver la calle
  camera.userData.portrait = h > w;
  camera.updateProjectionMatrix(); cockCam.updateProjectionMatrix();
}
window.addEventListener('resize', resize); resize();

// ---------- estado ----------
let T = null, scene = null, routeId = null;
let state = 'menu', prevState = 'menu', raceTime = 0, countdown = 0, timeScale = 1, autopilot = false;
let riders = [], player = null, cockpit = null, results = null, finishTimer = 0;
let debugFreeze = false;
let menuT = 0, lastHud = 0, msgTimer = 0, bigTimer = 0, shoutT = 3, clackAcc = 0, lastPlace = null;
let camState = { pitch: 0, roll: 0, shake: 0, fov: 72, crash: 0, tpPos: new THREE.Vector3(), tpInit: false };
const input = { left: false, right: false, brake: false, jump: false, trick: false, jumpPressed: false };
const F = {}, F2 = {};

function disposeScene(sc) {
  if (!sc) return;
  sc.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { const ms = Array.isArray(o.material) ? o.material : [o.material]; ms.forEach(m => m.dispose()); } });
}
let curRoute = null;
// Copa del Cerro en curso (3 bajadas, se suman los puntos)
let cup = null;
// Contrarreloj: bajas solo contra tu fantasma (tu mejor bajada en esa misma pista)
let solo = false, ghost = null, ghostModel = null, recPath = [], recT = 0, splits = [], lastSplit = 0;
const ghostKey = () => curRoute.seed + ':' + curRoute.diff + ':' + save.veh;
const newSeed = () => (Math.floor(Math.random() * 1e9) + Date.now() % 100000) % 2147483647;
function loadRoute(route) {
  if (curRoute && route.id === curRoute.id && T) return;
  curRoute = route;
  disposeScene(scene);
  T = buildTrack(route); scene = buildWorld(T, route.sky); routeId = route.id;
  riders = []; player = null;
}

// ---------- corredores ----------
function makeRacer(i, isPlayer, veh, slot = i) {
  const rv = isPlayer ? null : RIVALS[i - 1];
  const ups = isPlayer ? save.up[veh] : (() => { const l = Math.round(rv.skill * 2); return { rodamientos: l, direccion: l, freno: l, chasis: l, ruedas: l, casco: l }; })();
  const lanes = [-0.6, -3, -1.8, 0.6, 1.8, 3];
  const r = {
    i, isPlayer, veh, name: isPlayer ? 'Tú' : rv.name, col: isPlayer ? '#b5432a' : rv.col, skill: isPlayer ? 1 : rv.skill, ups,
    s: slot < 3 ? 5 : 2.5, u: lanes[slot] * Math.min(1, (T.secs[0].hw - 0.6) / 3), y: 0, v: 0, vy: 0, uv: 0, slide: 0, air: false, airT: 0, spin: 0, flip: 0, grab: 0, grabT: 0, score: 0,
    down: 0, inv: 0, dmg: 0, heat: 0, bal: 1, wall: 0, wallT: 0, finished: false, time: Infinity, obsIdx: 0, cabIdx: 0, nutIdx: 0,
    lane: lanes[slot] * 0.4, laneT: 0, steerIn: 0, place: i + 1, atajo: false, tallerDone: new Set(), stepAcc: 0, lastSec: -1, crashes: 0
  };
  r.stats = rideStats(veh, ups, 0);
  if (!isPlayer) r.aiV = rv.vmax * VEHICLES[veh].base.vmax / 21;
  r.y = T.ground(r.s, r.u);
  if (!isPlayer || save.view === 'tp') { r.model = makeRider(veh, r.col, isPlayer ? '#d9a21b' : ['#efe6d2', '#151515', '#e58fa6', '#2e6fd1', '#d9a21b'][i - 1], isPlayer ? 32 : [11, 23, 47, 5, 68][i - 1]); scene.add(r.model); }
  return r;
}
function setupRace(route) {
  loadRoute(route);
  // reiniciar obstáculos y tuercas
  T.obstacles.forEach(o => { o.hit = false; o.fly = null; if (o.mesh) { o.mesh.visible = true; o.mesh.rotation.set(0, 0, 0); } positionObstacle(T, o, 0); });
  T.nuts.forEach(n => n.taken = false);
  riders.forEach(r => r.model && scene.remove(r.model));
  const veh = save.veh;
  riders = [];
  // parrilla de salida al azar: cada bajada partes en otro lugar
  const gr = mulberry((route.seed ^ 0x2545f491) >>> 0), slots = [0, 1, 2, 3, 4, 5];
  for (let k = 5; k > 0; k--) { const j = Math.floor(gr() * (k + 1)); [slots[k], slots[j]] = [slots[j], slots[k]]; }
  for (let i = 0; i < (solo ? 1 : 6); i++) riders.push(makeRacer(i, i === 0, veh, solo ? 0 : slots[i]));
  if (ghostModel) { scene.remove(ghostModel); ghostModel = null; }
  ghost = solo && save.ghosts ? save.ghosts[ghostKey()] || null : null;
  recPath = []; recT = 0; splits = []; lastSplit = 0;
  if (ghost) {
    ghostModel = makeRider(veh, '#efe6d2', '#efe6d2', 0);
    ghostModel.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.38; o.material.depthWrite = false; } });
    scene.add(ghostModel);
  }
  player = riders[0];
  if (cockpit) cockScene.remove(cockpit);
  cockpit = makeCockpit(veh); cockScene.add(cockpit);
  raceTime = 0; countdown = 3.999; finishTimer = 0; results = null; shoutT = 4; lastPlace = null;
  player.nuts = 0; player.trickNuts = 0; player.tricks = []; player.atajoBonus = 0; player.combo = null;
  camState = { pitch: 0, roll: 0, shake: 0, fov: 72, crash: 0, tpPos: new THREE.Vector3(), tpInit: false };
  updateNutMatrices(0);
}

// ---------- física de un corredor ----------
function crash(r, why) {
  if (r.down > 0 || r.inv > 0) return;
  r.down = r.stats.downTime; r.v *= 0.2; r.air = false; r.vy = 0; r.spin = 0; r.flip = 0; r.grab = 0; r.grabT = 0; r.airT = 0; r.wall = 0; r.uv = 0; r.slide = 0; r.bal = 1;
  r.y = T.ground(r.s, r.u); r.crashes++; (r.whys = r.whys || []).push((why || '?') + '@' + Math.round(r.s));
  r.dmg = Math.min(0.4, r.dmg + r.stats.dmgPerCrash);
  r.stats = rideStats(r.veh, r.ups, r.dmg);
  if (r.isPlayer) {
    AudioSys.sfx.crash(); camState.crash = 0.001;
    showBig(FALL_LINES[Math.floor(Math.random() * FALL_LINES.length)], 1.8, 'fall');
    if (why) showMsg(why + (r.combo && r.combo.mult > 1 ? ' · se cortó el combo' : ''), 2.2);
    r.combo = null;
  }
}
// al levantarse: queda derecho, mirando cuesta abajo y con los mandos recentrados
function standUp(r) {
  const hw = T.HW[T.idx(r.s)], lim = Math.max(0, hw - 0.9);
  if (Math.abs(r.u) > lim) r.u = Math.sign(r.u) * lim;
  r.uv = 0; r.slide = 0; r.lean = 0; r.spin = 0; r.flip = 0; r.wall = 0; r.grab = 0; r.aiSpin = 0; r.air = false;
  r.y = T.ground(r.s, r.u); r.vy = (T.ground(r.s + 0.3, r.u) - T.ground(r.s - 0.3, r.u)) / 0.6 * r.v;
  if (!r.isPlayer) return;
  camState.roll = 0; camState.bar = 0; camState.pitch = 0;
  if (tilt.ok) tilt.zero = tilt.raw;            // el teléfono como lo tengas ahora es "derecho"
  mouseBar.c = mouseBar.x;                      // donde está el mouse ahora es el centro del manubrio
  touchBar.x0 = touchBar.lastX != null ? touchBar.lastX : touchBar.x0; touchBar.v = 0;
}
// puntos de piruetas: cada truco suma puntos; encadenados sin caerte suben el combo (hasta x3)
function award(r, text, pts) {
  if (!r.isPlayer) { r.score += pts; return; }
  if (r.combo && raceTime - r.combo.t < 3.5) r.combo.mult = Math.min(3, r.combo.mult + 0.5); else r.combo = { mult: 1 };
  r.combo.t = raceTime;
  const got = Math.round(pts * r.combo.mult / 10) * 10;
  r.score += got; r.trickNuts += Math.max(1, Math.round(got / 15)); r.tricks.push(text);
  showMsg(text + '  +' + got + (r.combo.mult > 1 ? '  · combo x' + r.combo.mult : ''), 1.8, 'trick'); AudioSys.sfx.trick();
  if (crowdNear(r.s)) AudioSys.sfx.roar(clamp(got / 600, 0.45, 1.2), 1.6 + clamp(got / 800, 0, 1.4));
}
const SPIN_NAMES = ['', '360', '720', '1080', '1440'], SPIN_PTS = [0, 150, 400, 800, 1300];
function airTricks(r, live) {
  const ns = live ? Math.floor(Math.abs(r.spin) / TAU + 0.12) : Math.round(Math.abs(r.spin) / TAU);
  const nf = live ? Math.floor(r.flip / TAU + 0.12) : Math.round(r.flip / TAU);
  const parts = []; let pts = 0;
  if (ns >= 1) { parts.push(SPIN_NAMES[Math.min(4, ns)]); pts += SPIN_PTS[Math.min(4, ns)]; }
  if (nf >= 1) { parts.push(nf === 1 ? 'Backflip' : nf === 2 ? 'Doble backflip' : nf + 'x backflip'); pts += 350 * nf * (nf + 1) / 2; }
  if (r.grabT > 0.3) { parts.push(r.veh === 'carreton' ? 'Agarre de tabla' : r.grabT > 0.8 ? 'Superman' : 'Sin manos'); pts += Math.round(60 + Math.min(r.grabT, 2) * 180); }
  if (parts.length > 1) pts *= 1.5;
  return { parts, pts };
}
function land(r, g1, slope) {
  const impact = r.vy - slope * r.v; r.lastImpact = [+r.vy.toFixed(2), +slope.toFixed(2), +r.v.toFixed(1), +(r.s - T.secAt(r.s).s0).toFixed(1)];
  const st = r.stats;
  const rot = Math.abs(r.spin) / TAU, nearest = Math.round(rot), dev = Math.abs(rot - nearest) * TAU;
  const fr = r.flip / TAU, fdev = Math.abs(fr - Math.round(fr)) * TAU;
  r.air = false; r.y = g1; r.vy = slope * r.v;
  if (r.grab > 0) { r.grab = 0; crash(r, '¡Suelta el agarre antes de aterrizar!'); return; }
  if (fdev > st.landTol + 0.2) { crash(r, '¡Te faltó vuelta en el mortal!'); return; }
  if (dev > st.landTol + 0.1) { crash(r, '¡Aterrizaste chueco!'); return; }
  if (impact < -(9.5 + st.landTol * 6)) { crash(r, '¡Aterrizaje muy duro! Frena un poco antes del salto'); return; }
  const T1 = airTricks(r, false);
  if (r.isPlayer) {
    AudioSys.sfx.land(clamp(-impact / 8, 0.2, 1)); camState.shake = Math.max(camState.shake, clamp(-impact / 10, 0.1, 0.8));
    if (T1.parts.length) award(r, '¡' + T1.parts.join(' + ') + '!', T1.pts);
    else if (r.airT > 1.1) award(r, '¡Volaste!', Math.round(r.airT * 60));
  } else if (T1.pts) award(r, '', T1.pts);
  r.spin = 0; r.flip = 0; r.grabT = 0; r.airT = 0; r.aiSpin = 0;
}

function stepRider(r, dt, inp) {
  const st = r.stats;
  r.steerIn = inp.steer;
  if (r.inv > 0) r.inv -= dt;
  if (r.finished) {
    r.v = Math.max(0, r.v - 7 * dt); r.s += r.v * dt; r.u *= 1 - dt; if (r.s > T.total - 2) { r.s = T.total - 2; r.v = 0; }
    r.y = T.ground(r.s, r.u); r.air = false; return;
  }
  if (r.down > 0) {
    r.down -= dt; r.v = Math.max(0, r.v - 9 * dt); r.s += r.v * dt; r.y = T.ground(r.s, r.u);
    if (r.down <= 0) { r.down = 0; r.v = 3.5; r.inv = 1.6; standUp(r); if (r.isPlayer) showMsg('¡Arriba de nuevo!', 1.2); }
    return;
  }
  const i = T.idx(r.s), sec = T.secs[T.SEC[i]], hw = T.HW[i], k = T.K[i];
  // --- lateral ---
  const steerSpd = st.steer * clamp(r.v / 8, 0.4, 1.05);
  // dos mandos como en la bici de verdad: el manubrio manda a poca velocidad, la inclinación (tumbarse) manda rápido.
  // Sin manubrio aparte (teclado solo, IA) la dirección hace las dos cosas, como antes.
  let turnIn = inp.steer;
  if (inp.bar != null) {
    const lowK = clamp(1 - (r.v - 4) / 10, 0.15, 1), highK = clamp((r.v - 3) / 8, 0.35, 1);
    turnIn = clamp(inp.steer * highK + inp.bar * (0.45 + 0.9 * lowK), -1.3, 1.3);
  }
  r.barIn = inp.bar != null ? inp.bar : inp.steer;
  const drifting = inp.brake && inp.steer !== 0 && !r.air && r.v > 9 && Math.abs(k) > 0.008;
  if (!r.air && !r.wall) r.uv += (turnIn * steerSpd - r.uv) * Math.min(1, dt * (r.veh === 'bici' ? 4.6 : 7));
  let cap = st.grip * G * 0.55;
  if (sec.type === 'peralte') cap *= 3.2;
  // tumbarse hacia adentro de la curva da más agarre; tumbarse hacia afuera, menos
  if (Math.abs(k) > 0.004 && r.isPlayer) { const into = inp.steer * Math.sign(k); cap *= into > 0 ? 1 + 0.35 * into : 1 + 0.25 * into; }
  if (drifting) cap *= 1.35;
  const demand = r.v * r.v * Math.abs(k);
  if (!r.air && !r.wall && demand > cap) { r.slide += -Math.sign(k) * (demand - cap) * dt * 0.9; if (r.isPlayer && demand > cap * 1.25 && msgTimer <= 0) showMsg('¡Curva cerrada! Frena o derrapa', 1.2); }
  else r.slide *= Math.max(0, 1 - dt * 3);
  if (drifting && r.isPlayer) { r.driftT = (r.driftT || 0) + dt; if (r.driftT > 0.9 && !r.driftAward) { r.driftAward = true; award(r, '¡Derrape!', 80); } }
  else if (!drifting) { r.driftT = 0; r.driftAward = false; }
  const prevU = r.u;
  if (r.wall) r.u = r.wall * (hw - 0.45);
  else r.u += (r.uv + r.slide) * dt;
  // divisor del atajo
  if (sec.type === 'atajo' && sec.dividerA && r.s > sec.dividerA && r.s < sec.dividerB && prevU * r.u < 0) {
    r.u = Math.sign(prevU) * 0.35; r.uv = 0; r.slide = 0; r.v *= 0.85; if (r.isPlayer) { AudioSys.sfx.cone(); showMsg('¡Ojo con la valla!', 1); }
  }
  if (sec.type === 'atajo' && !r.atajo && sec.dividerA && r.s > sec.dividerA + 10 && Math.sign(r.u) === sec.side && Math.abs(r.u) > 0.6) { r.atajo = true; if (r.isPlayer) award(r, '¡Atajo!', 120); }
  // muro pintado: al subir por la rampa curva te pegas solo a la pared (wallride)
  if (sec.type === 'muro' && !r.wall && r.v > 7 && r.u * sec.side > hw - 1.15) {
    const latV0 = (r.uv + r.slide) * sec.side;
    if ((r.air || latV0 > 0.2) && T.offset(r.s, r.u, sec) > 0.3) {
      r.wall = sec.side; r.wallT = 0; r.vy = Math.max(r.vy, 1.6); r.uv = 0; r.slide = 0; r.spin = 0; r.flip = 0; r.air = false; r.u = sec.side * (hw - 0.45);
      if (r.isPlayer) showMsg('¡WALLRIDE!', 1.2, 'trick');
    }
  }
  // bordes, vallas y muros
  const lim = hw - 0.35;
  if (Math.abs(r.u) > lim) {
    const side = Math.sign(r.u), latV = (r.uv + r.slide) * side;
    if (sec.type === 'muro' && side === sec.side && r.v > 8 && !r.wall && (r.air || (latV > 0.4 && T.offset(r.s, r.u, sec) > 0.5))) {
      r.wall = side; r.wallT = 0; r.vy = Math.max(r.vy, 1.6); r.uv = 0; r.slide = 0; r.spin = 0; r.flip = 0; r.air = false; r.u = side * (hw - 0.45);
      if (r.isPlayer) showMsg('¡WALLRIDE!', 1.2, 'trick');
    } else {
      if (latV > 3.4 && r.v > 9 && !r.air) { r.u = side * lim; crash(r, sec.type === 'callejon' || sec.type === 'escalera' ? '¡Te comiste la pared!' : '¡Te fuiste a las vallas!'); return; }
      r.u = side * lim; if (latV > 0) { r.uv = 0; r.slide = 0; }
      if (latV > 1.5) { r.v *= 1 - 0.35 * dt * 4; if (r.isPlayer) { camState.shake = Math.max(camState.shake, 0.25); AudioSys.sfx.clack(); } }
    }
  }
  // --- longitudinal ---
  const s0 = r.s, g0 = T.ground(s0, r.u);
  let crr = st.crr;
  if (sec.type === 'escalera') crr += 0.03; else if (sec.surf === 'tierra') crr += 0.012; else if (sec.surf === 'adoquin') crr += 0.005;
  if (!r.air && !r.wall) {
    const slope = (T.ground(s0 + 0.3, r.u) - T.ground(s0 - 0.3, r.u)) / 0.6;
    let a = -G * slope / Math.sqrt(1 + slope * slope) - crr * G - st.cd * r.v * r.v;
    const vmax = r.isPlayer ? st.vmax : r.aiV * (1 - r.dmg) * (r.rubber || 1);
    if (r.v > vmax) a -= (r.v - vmax) * 0.9;
    // pedaleo (bici) o empujón con el pie (carretón) cuando vas lento
    if (!inp.brake && r.v < 6.5) a += (r.veh === 'carreton' ? 1.3 : 2.2) * (1 - r.v / 6.5);
    if (inp.brake && r.v > 0.5) {
      const eff = r.heat > 1 ? 0.35 : 1 - r.heat * 0.45;
      a -= st.brake * eff * (drifting ? 0.45 : 1);
      r.heat = Math.min(1.25, r.heat + st.heat * dt * (r.v > 3 ? 1 : 0.3));
      if (r.isPlayer && r.heat > 1 && !r.heatWarn) { r.heatWarn = true; showMsg('¡Freno caliente! Suelta un poco', 1.6); }
    } else { r.heat = Math.max(0, r.heat - 0.22 * dt); if (r.heat < 0.6) r.heatWarn = false; }
    r.v = Math.max(0, r.v + a * dt);
  } else if (!r.wall) r.v = Math.max(0, r.v - st.cd * r.v * r.v * dt);
  let mult = 1;
  if (sec.type === 'atajo' && sec.dividerA && r.s > sec.dividerA && r.s < sec.dividerB && Math.sign(r.u) === sec.side && Math.abs(r.u) > 0.5) mult = 1.24;
  const ds = r.v * dt * mult;
  const s1 = s0 + ds, g1 = T.ground(s1, r.u);
  if (r.wall) {
    r.wallT += dt; r.vy -= G * 0.28 * dt; r.y += r.vy * dt; r.s = s1;
    const gw = T.ground(s1, r.u);
    if (r.wallT > 1.5 || inp.jumpPressed || T.secAt(s1).type !== 'muro' || r.y < gw + 0.15) {
      const t = r.wallT; r.wall = 0; r.air = true; r.flipArm = false; r.spinLock = Math.sign(inp.steer) || 0; r.uv = -sec.side * 3.2; r.vy = Math.max(r.vy, inp.jumpPressed ? 3.2 : 1.5);
      if (t > 0.45) award(r, '¡Wallride en el muro pintado!', 220);
    }
    return;
  }
  if (!r.air) {
    const rise = g1 - g0;
    if (rise > Math.max(0.28, ds * 0.9)) {
      // cara vertical: obstáculo del salto
      if (r.v > 4 && r.inv <= 0) { crash(r, sec.type === 'salto' ? '¡No llegaste! Más velocidad para el salto' : '¡Pum!'); r.s = s0 - 0.5; r.y = T.ground(r.s, r.u); r.v = 0; return; }
      r.v = 0; r.s = s0 - 0.3; r.y = T.ground(r.s, r.u); return;
    }
    const vyG = rise / Math.max(dt, 1e-4);
    // ¿despega? el suelo cae más rápido de lo que la gravedad te deja caer
    if (vyG < r.vy - G * dt * 1.15 && r.v > 3) {
      r.air = true; r.airT = 0; r.y = g0 + r.vy * dt; r.s = s1; r.flipArm = !inp.brake;
      if (!r.isPlayer && sec.type === 'salto' && Math.random() < r.skill * 0.45) r.aiSpin = 1;
      if (inp.jump) { r.vy += 1.4; if (r.isPlayer) showMsg('¡Impulso!', 0.8); }
      if (r.isPlayer) AudioSys.sfx.jump();
    } else {
      r.vy = vyG; r.y = g1; r.s = s1;
      if (inp.jumpPressed && !r.wall) { r.air = true; r.airT = 0; r.flipArm = !inp.brake; r.vy = vyG + st.hop; if (r.isPlayer) AudioSys.sfx.jump(); }
    }
  } else {
    r.airT += dt;
    r.vy -= G * dt; r.y += r.vy * dt; r.s = s1;
    // giros y agarres en el aire
    // saliendo del muro con la dirección apretada no giras: suelta y vuelve a apretar para hacer un 360
    if (r.spinLock && Math.sign(inp.steer) !== r.spinLock) r.spinLock = 0;
    const spinIn = r.spinLock ? 0 : Math.abs(inp.steer) > 0.55 ? (inp.steer - Math.sign(inp.steer) * 0.55) / 0.45 : 0;
    if (spinIn !== 0) r.spin += spinIn * st.spin * dt;
    else { const tgt = Math.round(r.spin / TAU) * TAU; const d = tgt - r.spin; if (Math.abs(d) < 1.3) r.spin += Math.sign(d) * Math.min(Math.abs(d), dt * 5.5); }
    if (inp.trick) { r.grab = 1; r.grabT += dt; } else r.grab = 0;
    // mortal hacia atrás con el freno (hay que soltarlo y volver a apretarlo ya en el aire)
    if (!inp.brake) r.flipArm = true;
    if (r.isPlayer && r.flipArm && inp.brake) r.flip += st.flip * dt;
    else { const tgt = Math.round(r.flip / TAU) * TAU, d = tgt - r.flip; if (d !== 0 && Math.abs(d) < 0.95) r.flip += Math.sign(d) * Math.min(Math.abs(d), dt * 4.5); }
    if (r.y <= g1) {
      if (g1 - g0 > 0.45 && r.y < g1 - 0.3 && r.inv <= 0) { crash(r, sec.type === 'salto' ? '¡No llegaste! Más velocidad para el salto' : '¡Pum!'); r.s = s0 - 0.5; r.y = T.ground(r.s, r.u); r.v = 0; return; }
      const slope = clamp((T.ground(s1 + 0.3, r.u) - T.ground(s1 - 0.3, r.u)) / 0.6, -1, 1);
      land(r, g1, slope);
    }
  }
  // escaleras: equilibrio
  if (sec.type === 'escalera' && !r.air) {
    const safe = 11.5 + st.grip * 1.6;
    if (r.v > safe) { r.bal -= (r.v - safe) * 0.07 * dt * (r.isPlayer ? 1 : 0.5); if (r.isPlayer && r.bal < 0.45 && msgTimer <= 0) showMsg('¡Frena en la escalera o te vai al suelo!', 1.2); }
    else r.bal = Math.min(1, r.bal + 0.25 * dt);
    if (r.bal <= 0) { crash(r, 'Perdiste el equilibrio en la escalera'); return; }
    r.stepAcc += ds; if (r.stepAcc > 0.34) { r.stepAcc = 0; if (r.isPlayer && clackAcc <= 0) { AudioSys.sfx.clack(); clackAcc = 0.05; } }
  } else r.bal = Math.min(1, r.bal + 0.4 * dt);
  // obstáculos
  const O = T.obstacles;
  while (r.obsIdx < O.length && O[r.obsIdx].s < r.s - 3) r.obsIdx++;
  const hAbove = r.y - T.ground(r.s, r.u);
  for (let j = r.obsIdx; j < O.length && O[j].s < r.s + 3; j++) {
    const o = O[j];
    if (o.fly || Math.abs(o.s - r.s) > o.hl + 0.45 || Math.abs(o.u - r.u) > o.hw + 0.32 || hAbove > o.h - 0.05 || r.inv > 0) continue;
    if (o.soft) { o.fly = { vx: (r.u > o.u ? -1 : 1) * 2, vy: 4, vz: r.v * 0.6, t: 0, rot: 0 }; r.v *= 0.93; if (r.isPlayer) { AudioSys.sfx.cone(); showMsg('¡Cono volando!', 0.8); } continue; }
    const names = { caja: '¡Te comiste un cajón!', barril: '¡Barril en la cara!', perro: '¡El perro! Te esquivó a medias' };
    if (o.kind === 'perro' && r.isPlayer) AudioSys.sfx.bark();
    crash(r, names[o.kind]); return;
  }
  // cables y ropa tendida
  const C = T.cables;
  for (const c of C) {
    if (Math.abs(c.s - r.s) > 0.35) continue;
    const top = hAbove + (r.veh === 'carreton' ? 1.15 : 1.8);
    if (top > c.hc && r.inv <= 0 && r.lastCable !== c) {
      r.lastCable = c;
      if (c.kind === 'cable') { if (r.isPlayer) AudioSys.sfx.cable(); crash(r, '¡Los cables no se tocan, cabro!'); return; }
      r.v *= 0.85; if (r.isPlayer) showMsg('¡Te llevaste la ropa tendida de la vecina!', 1.6);
    }
  }
  // taller: arregla la mitad del daño
  if (sec.type === 'taller' && sec.tallerS && r.s > sec.tallerS && !r.tallerDone.has(sec.idx)) {
    r.tallerDone.add(sec.idx);
    if (r.dmg > 0.001) { r.dmg *= 0.5; r.stats = rideStats(r.veh, r.ups, r.dmg); if (r.isPlayer) { showMsg(sec.place.split('·')[0].trim() + ': te arreglaron a la rápida (−50% daño)', 2.4); AudioSys.sfx.buy(); } }
    else if (r.isPlayer) showMsg(sec.place.split('·')[0].trim() + ': ¡pasa no más, vai impeque!', 1.6);
  }
  if (r.s >= T.finishS) { r.finished = true; r.time = raceTime - (r.s - T.finishS) / Math.max(r.v, 1) ; }
}

// ---------- IA de los rivales ----------
function aiInput(r) {
  const inp = { steer: 0, brake: false, jump: false, jumpPressed: false, trick: false };
  if (r.down > 0 || r.finished) return inp;
  const sec = T.secAt(r.s), hw = T.hwAt(r.s);
  r.laneT -= 1 / 60;
  if (r.laneT <= 0) { r.laneT = 2 + Math.random() * 3; r.lane = (Math.random() * 2 - 1) * 0.45; }
  let target = r.lane * hw;
  // atajo
  const ahead = T.secAt(r.s + 12);
  if (ahead.type === 'atajo' && r.skill >= 0.6) target = ahead.side * ahead.hw * 0.55;
  if (sec.type === 'atajo' && sec.dividerA && r.s > sec.dividerA - 6 && r.s < sec.dividerB) target = (Math.sign(r.u) || 1) * Math.max(Math.abs(target), sec.hw * 0.5);
  // esquivar obstáculos
  const O = T.obstacles;
  for (let j = r.obsIdx; j < O.length && O[j].s < r.s + 30; j++) {
    const o = O[j]; if (o.s < r.s - 0.5 || o.fly) continue;
    const ohw = T.hwAt(o.s);
    if (Math.abs(o.u - target) < o.hw + 1.0 || Math.abs(o.u - r.u) < o.hw + 0.7 && o.s - r.s < 8) {
      const a = o.u - (o.hw + 1.15), b = o.u + (o.hw + 1.15);
      const okA = a > -ohw + 0.5, okB = b < ohw - 0.5;
      target = okA && okB ? (Math.abs(a - r.u) < Math.abs(b - r.u) ? a : b) : okA ? a : b;
      break;
    }
  }
  // no cruzar el divisor del atajo
  if (sec.type === 'atajo' && sec.dividerA && r.s > sec.dividerA - 3 && r.s < sec.dividerB) target = Math.sign(r.u || 1) * Math.max(0.8, Math.abs(target));
  target = clamp(target, -hw + 0.6, hw - 0.6);
  inp.steer = clamp((target - r.u) * 1.8, -1, 1);
  if (Math.abs(inp.steer) < 0.08 || r.air) inp.steer = 0;
  if (r.air && r.aiSpin) inp.steer = Math.abs(r.spin) < TAU - 0.45 ? 1 : 0;
  // velocidad: curvas y escaleras
  let limit = 99;
  for (let d = 0; d < 34; d += 2) {
    const ss = r.s + d, kk = Math.abs(T.K[T.idx(ss)]), sc = T.secAt(ss);
    const cap = r.stats.grip * G * 0.55 * (sc.type === 'peralte' ? 3.2 : 1);
    if (kk > 0.002) limit = Math.min(limit, Math.sqrt(cap / kk) + d * 0.25);
    if (sc.type === 'escalera' && d < 14) limit = Math.min(limit, 11.5 + r.stats.grip * 1.6 - 0.6 + d * 0.2);
  }
  if (r.v > limit + 0.4) inp.brake = true;
  // saltos: si viene lento, no frenar
  if (sec.type === 'salto' || r.air) inp.brake = false;
  // demasiado rápido antes de un salto: frenar para no pasarse
  if (sec.type === 'salto' && r.s - sec.s0 < 9 && r.v > 19.5) inp.brake = true;
  return inp;
}

// ---------- entrada ----------
const keys = {};
const KEYMAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', Space: 'brake', ArrowDown: 'brake', KeyS: 'brake', ArrowUp: 'jump', KeyW: 'jump', KeyZ: 'jump', KeyJ: 'jump', KeyX: 'trick', KeyK: 'trick' };
window.addEventListener('keydown', (e) => {
  AudioSys.init();
  const k = KEYMAP[e.code];
  if (k && (state === 'race' || state === 'countdown')) { e.preventDefault(); if (k === 'jump' && !input.jump) input.jumpPressed = true; input[k] = true; }
  if (e.code === 'KeyP' || e.code === 'Escape') { if (state === 'race' || state === 'countdown') pause(); else if (state === 'paused') resume(); }
  if (e.code === 'KeyC' && (state === 'race' || state === 'countdown')) toggleView();
  if (e.code === 'KeyM') toggleSound();
});
window.addEventListener('keyup', (e) => { const k = KEYMAP[e.code]; if (k) input[k] = false; });
window.addEventListener('blur', () => { for (const k of ['left', 'right', 'brake', 'jump', 'trick']) input[k] = false; if (state === 'race' || state === 'countdown') pause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && (state === 'race' || state === 'countdown')) pause(); });
// botones táctiles
$$('#touch .tbtn').forEach(b => {
  const k = b.dataset.k;
  const on = (e) => { e.preventDefault(); AudioSys.init(); if (k === 'jump' && !input.jump) input.jumpPressed = true; input[k] = true; b.classList.add('on'); try { b.setPointerCapture(e.pointerId); } catch (er) { /* sin captura */ } };
  const off = (e) => { e.preventDefault(); input[k] = false; b.classList.remove('on'); };
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointercancel', off); b.addEventListener('lostpointercapture', off);
  b.addEventListener('contextmenu', e => e.preventDefault());
});
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

// ---------- manejar inclinando el celular ----------
const tilt = { ok: false, raw: 0, zero: 0, last: 0, active: false, warned: false };
if (!save.control) save.control = isTouch ? 'tilt' : 'buttons';
function onOrient(e) {
  if (e.beta == null) return;
  const ang = (screen.orientation && typeof screen.orientation.angle === 'number') ? screen.orientation.angle : (window.orientation || 0);
  tilt.raw = ang === 90 ? e.beta : (ang === 270 || ang === -90) ? -e.beta : e.gamma;
  tilt.ok = true; tilt.last = performance.now();
}
async function enableTilt() {
  let ok = true;
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const r = await DeviceOrientationEvent.requestPermission(); if (r === 'denied') ok = false;
    }
  } catch (e) { /* sin permiso explícito: igual escuchamos, si llegan datos se usan */ }
  if (!tilt.listening) { window.addEventListener('deviceorientation', onOrient); tilt.listening = true; }
  return ok;
}
function tiltSteer() {
  let d = (tilt.raw - tilt.zero) * (save.tiltInv ? -1 : 1);
  if (Math.abs(d) < 2) return 0;
  d -= Math.sign(d) * 2;
  return clamp(d / 16, -1, 1);
}
const usingTilt = () => save.control === 'tilt' && isTouch && tilt.active;
function requestLandscape() {
  if (!isTouch) return;
  try {
    const el = document.documentElement;
    const p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: 'hide' }) : null;
    const lock = () => { try { const q = screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape'); if (q && q.catch) q.catch(() => {}); } catch (e) { /* sin bloqueo */ } };
    if (p && p.then) p.then(lock).catch(() => {}); else lock();
  } catch (e) { /* el navegador no deja */ }
  if (save.control === 'tilt') enableTilt().then(ok => { tilt.active = ok; });
}
function checkRotate() { $('#rotate').classList.toggle('hidden', !(isTouch && (state === 'race' || state === 'countdown') && window.innerHeight > window.innerWidth)); }
window.addEventListener('resize', checkRotate);
// zonas táctiles del modo inclinación: izquierda frena (mantén), derecha salta (toca) y truco (mantén en el aire)
{
  const L = $('#padL'), R = $('#padR'); let holdT = null;
  const down = (e, k) => { e.preventDefault(); AudioSys.init(); if (k === 'jump') { if (!input.jump) input.jumpPressed = true; input.jump = true; holdT = setTimeout(() => { input.trick = true; }, 220); } else input.brake = true; e.currentTarget.classList.add('on'); };
  const up = (e, k) => { e.preventDefault(); if (k === 'jump') { input.jump = false; input.trick = false; clearTimeout(holdT); } else input.brake = false; e.currentTarget.classList.remove('on'); };
  for (const [el, k] of [[L, 'brake'], [R, 'jump']]) { el.addEventListener('pointerdown', e => down(e, k)); el.addEventListener('pointerup', e => up(e, k)); el.addEventListener('pointercancel', e => up(e, k)); el.addEventListener('pointerleave', e => up(e, k)); }
  // en la zona izquierda: mantener = freno; deslizar el dedo a los lados = manubrio (para curvas cerradas y escaleras)
  L.addEventListener('pointerdown', e => { touchBar.on = true; touchBar.x0 = e.clientX; touchBar.v = 0; });
  L.addEventListener('pointermove', e => { touchBar.lastX = e.clientX; if (!touchBar.on) return; const dx = e.clientX - touchBar.x0; touchBar.v = Math.abs(dx) < 8 ? 0 : clamp((dx - Math.sign(dx) * 8) / 70, -1, 1); });
  const offBar = () => { touchBar.on = false; touchBar.v = 0; };
  L.addEventListener('pointerup', offBar); L.addEventListener('pointercancel', offBar); L.addEventListener('pointerleave', offBar);
}

// manubrio con el mouse (escritorio): la posición horizontal del cursor es el manubrio; el teclado inclina
const mouseBar = { x: 0, c: 0, seen: false, inside: false };
if (save.mouseBar == null) save.mouseBar = true;
window.addEventListener('mousemove', (e) => { if (state !== 'race' && state !== 'countdown') return; const nx = e.clientX / Math.max(1, window.innerWidth) * 2 - 1;
  if (mouseBar.c) { const d = Math.abs(nx - mouseBar.x) * 0.35; mouseBar.c = Math.abs(mouseBar.c) <= d ? 0 : mouseBar.c - Math.sign(mouseBar.c) * d; }
  mouseBar.x = nx; mouseBar.seen = true; mouseBar.inside = true; });
document.addEventListener('mouseleave', () => { mouseBar.inside = false; });
const usingMouseBar = () => !isTouch && save.mouseBar && mouseBar.seen && mouseBar.inside;
function mouseBarValue() { let x = mouseBar.x - mouseBar.c; if (Math.abs(x) < 0.06) return 0; x -= Math.sign(x) * 0.06; return clamp(x / 0.55, -1, 1); }
// manubrio táctil: arrastrar el dedo en la zona del freno (izquierda)
const touchBar = { on: false, x0: 0, v: 0 };
function playerInput() {
  if (autopilot) { const a = aiInput(player); return a; }
  let steer = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  if (usingTilt() && tilt.ok && steer === 0) steer = tiltSteer();
  let bar = null;
  if (usingMouseBar()) bar = mouseBarValue();
  else if (usingTilt() && touchBar.on) bar = touchBar.v;
  else if (usingTilt()) bar = steer * 0.6; // sin arrastre, el manubrio acompaña a la inclinación
  return { steer, bar, brake: input.brake, jump: input.jump, jumpPressed: input.jumpPressed, trick: input.trick };
}

// ---------- HUD y mensajes ----------
function showMsg(t, d = 1.5, cls = '') { const m = $('#hMsg'); m.textContent = t; m.className = 'show ' + cls; msgTimer = d; }
function showBig(t, d = 1, cls = '') { const m = $('#hBig'); m.textContent = t; m.className = 'show ' + cls; bigTimer = d; }
function updateHud(now) {
  if (now - lastHud < 66) return; lastHud = now;
  const p = player;
  $('#hPos').innerHTML = solo ? '⏱' : ord(p.place) + '<small>/' + riders.length + '</small>';
  $('#hTime').textContent = fmtTime(raceTime);
  $('#hSpeed').innerHTML = Math.round(p.v * 3.6) + '<small> km/h</small>';
  $('#hNuts').textContent = p.nuts + p.trickNuts;
  $('#hScore').textContent = p.score;
  const bi = $('#barInd'); const showBar = usingMouseBar() || (usingTilt() && touchBar.on);
  bi.classList.toggle('hidden', !showBar); if (showBar) bi.firstElementChild.style.left = (50 + clamp(camState.bar || 0, -1, 1) * 46) + '%';
  const ht = $('#hTrick');
  if (p.air && p.down <= 0) {
    const L = airTricks(p, true), turning = Math.abs(p.spin) > 0.6 || p.flip > 0.6 || p.grab;
    if (L.parts.length || turning) { ht.innerHTML = (L.parts.length ? L.parts.join(' + ') : '…') + (p.combo && raceTime - p.combo.t < 3.5 && p.combo.mult > 1 ? '<small>combo x' + p.combo.mult + '</small>' : ''); ht.className = 'show'; }
    else ht.className = '';
  } else ht.className = '';
  if (solo) {
    let t = 'Contrarreloj · ' + (ghost ? 'récord ' + fmtTime(ghost.t) : 'primera vez: marca tu tiempo');
    if (ghost && lastSplit > 0 && ghost.splits[lastSplit] != null && splits[lastSplit] != null) { const d = splits[lastSplit] - ghost.splits[lastSplit]; t += ' · parcial ' + (d <= 0 ? '−' : '+') + Math.abs(d).toFixed(2) + ' s'; }
    $('#hCup').classList.remove('hidden'); $('#hCup').textContent = t; $('#hCup').classList.toggle('ahead', !!(ghost && splits[lastSplit] != null && ghost.splits[lastSplit] != null && splits[lastSplit] <= ghost.splits[lastSplit]));
  } else if (cup) { $('#hCup').classList.remove('hidden'); $('#hCup').textContent = 'Copa ' + cup.diffName + ' · bajada ' + (cup.idx + 1) + '/3 · llevas ' + (cup.table['Tú'] || 0) + ' pts'; }
  else $('#hCup').classList.add('hidden');
  $('#bHeat').style.width = clamp(p.heat, 0, 1) * 100 + '%'; $('#bHeat').classList.toggle('hot', p.heat > 1);
  $('#bDmg').style.width = clamp(p.dmg / 0.4, 0, 1) * 100 + '%';
  const sec = T.secAt(p.s);
  $('#balWrap').classList.toggle('hidden', !(sec.type === 'escalera' && p.bal < 0.98));
  $('#bBal').style.width = clamp(p.bal, 0, 1) * 100 + '%';
  // barra de progreso con rivales
  const pr = $('#hProg');
  if (!pr.children.length) { riders.forEach(r => { const d = document.createElement('i'); d.style.background = r.col; if (r.isPlayer) d.className = 'me'; pr.appendChild(d); }); }
  riders.forEach((r, k) => { pr.children[k].style.left = clamp(r.s / T.finishS, 0, 1) * 100 + '%'; });
}
const T0 = performance.now();

// ---------- cámara ----------
const camPos = new THREE.Vector3(), tmpV = new THREE.Vector3();
function riderWorld(r, out) {
  T.frame(r.s, F); out.set(F.x + F.rx * r.u, r.y, F.z + F.rz * r.u); return F;
}
function updateCamera(dt) {
  const p = player, st = p.stats;
  const Fr = riderWorld(p, camPos);
  const veh = VEHICLES[p.veh];
  const look = (T.ground(p.s + 7, p.u) - T.ground(p.s, p.u)) / 7;
  const targetPitch = p.air ? clamp(Math.atan(p.vy / Math.max(p.v, 4)) * 0.5, -0.5, 0.3) - 0.08 : Math.atan(look) * 0.85 - 0.07;
  camState.pitch = lerp(camState.pitch, targetPitch, Math.min(1, dt * 5));
  const steerAmt = p.uv / Math.max(p.stats.steer, 1);
  // inclinación como moto de carrera: la cámara (casco) se tumba con la bici
  // la cabeza del ciclista se mantiene más derecha que la bici (como en la vida real)
  const rollT = -(p.lean || 0) * (p.veh === 'bici' ? 0.5 : 0.9) + (p.wall ? -p.wall * 0.45 : 0);
  const sec = T.secAt(p.s);
  camState.roll = lerp(camState.roll, rollT, Math.min(1, dt * 8));
  const yawRel = Math.atan2(p.uv + p.slide, Math.max(p.v, 2)) * 0.6 + p.spin;
  // vibración: rodamientos malos, escaleras, tierra, adoquines
  let vib = st.vib * clamp(p.v / 20, 0, 1) * 0.5;
  if (!p.air) { if (sec.type === 'escalera') vib += 1.1 * clamp(p.v / 10, 0.2, 1.4); else if (sec.surf === 'tierra') vib += 0.45; else if (sec.surf === 'adoquin') vib += 0.3; else if (sec.type === 'malla') vib += 0.2; }
  camState.shake = Math.max(0, camState.shake - dt * 2.5);
  const amp = (vib * 0.012 + camState.shake * 0.05) * (p.air ? 0.2 : 1);
  const t = performance.now() / 1000;
  const sx = (Math.sin(t * 61) + Math.sin(t * 37)) * amp, sy = (Math.sin(t * 53) + Math.cos(t * 29)) * amp;
  // caída
  let eye = veh.eye, crashRoll = 0;
  if (p.down > 0) { camState.crash = Math.min(1, camState.crash + dt * 4); } else camState.crash = Math.max(0, camState.crash - dt * 2.5);
  eye = lerp(eye, 0.35, camState.crash); crashRoll = camState.crash * 1.25;
  const fovT = (camera.userData.portrait ? 84 : 70) + clamp(p.v, 0, 26) * 0.45;
  camState.fov = lerp(camState.fov, fovT, Math.min(1, dt * 3));
  camera.fov = cockCam.fov = camState.fov; camera.updateProjectionMatrix(); cockCam.updateProjectionMatrix();
  const yaw = Fr.th + yawRel;
  if (save.view === 'tp') {
    const fx = Math.sin(Fr.th), fz = -Math.cos(Fr.th);
    const want = tmpV.set(camPos.x - fx * 5.2, camPos.y + 2.4, camPos.z - fz * 5.2);
    if (!camState.tpInit) { camState.tpPos.copy(want); camState.tpInit = true; }
    camState.tpPos.lerp(want, Math.min(1, dt * 6));
    const gy = T.ground(p.s - 5, p.u) + 1.2; if (camState.tpPos.y < gy) camState.tpPos.y = gy;
    camera.position.copy(camState.tpPos);
    camera.lookAt(camPos.x + fx * 4, camPos.y + 1.0, camPos.z + fz * 4);
    cockpit.visible = false;
  } else {
    camera.position.set(camPos.x + Math.cos(Fr.th) * sx, camPos.y + eye + sy, camPos.z + Math.sin(Fr.th) * sx);
    camera.rotation.set(camState.pitch + (p.flip || 0), -yaw, camState.roll + crashRoll, 'YXZ');
    cockpit.visible = camState.crash < 0.3;
    // manubrio / eje que gira con la dirección
    const st2 = cockpit.userData.steer;
    camState.bar = lerp(camState.bar || 0, p.barIn != null ? p.barIn : steerAmt, Math.min(1, dt * 12));
    st2.rotation.y = -clamp(camState.bar, -1, 1) * (p.veh === 'carreton' ? 0.35 : 0.3);
    cockpit.position.set(sx * 0.5, sy * 0.6 + (p.grab ? 0.12 : 0), 0);
    cockpit.rotation.z = p.grab ? 0.25 : 0; cockpit.rotation.x = p.veh === 'carreton' ? 0.3 : 0.06;
  }
}

// ---------- tuercas ----------
const M4 = new THREE.Matrix4(), Qn = new THREE.Quaternion(), Vn = new THREE.Vector3(), Sn = new THREE.Vector3(), En = new THREE.Euler();
function updateNutMatrices(t) {
  const nm = scene.userData.nutMesh; if (!nm) return;
  T.nuts.forEach((n, k) => {
    En.set(0, -n.th + t * 3 + k, 0); Qn.setFromEuler(En); Vn.set(n.x, n.y + Math.sin(t * 3 + k) * 0.08, n.z);
    const s = n.taken ? 0.0001 : 1; Sn.set(s, s, s); M4.compose(Vn, Qn, Sn); nm.setMatrixAt(k, M4);
  });
  nm.instanceMatrix.needsUpdate = true;
}
function collectNuts() {
  const p = player; if (p.down > 0) return;
  const py = p.y + 0.9;
  for (const n of T.nuts) {
    if (n.taken || Math.abs(n.s - p.s) > 0.9) continue;
    if (Math.abs(n.u - p.u) < 0.75 && Math.abs(n.y - py) < 1.1) { n.taken = true; p.nuts += 1; AudioSys.sfx.nut(); }
  }
}

// ---------- bucle principal ----------
let last = performance.now(), acc = 0, fpsAcc = 0, fpsN = 0, fps = 60;
function frame(now) {
  requestAnimationFrame(frame);
  const rawMs = Math.max(1, now - last); rawFps = lerp(rawFps, 1000 / rawMs, 0.05);
  let dt = Math.min(0.05, rawMs / 1000); last = now;
  fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { fps = fpsN / fpsAcc; fpsAcc = 0; fpsN = 0; }
  const sdt = dt * timeScale;
  // calidad adaptable: si el equipo no da, bajamos la resolución
  if (state === 'race') { slowT = rawFps < 40 ? slowT + dt : Math.max(0, slowT - dt); if (slowT > 2.5 && pixelRatio > 0.7) { pixelRatio = Math.max(0.7, pixelRatio - 0.25); renderer.setPixelRatio(pixelRatio); resize(); slowT = 0; } }
  if (scene) scene.userData.uTime.value = now / 1000;
  if (debugFreeze) { render(); return; }
  if (state === 'menu' || state === 'paused' && !player) menuFly(dt);
  else if (state === 'countdown') {
    const before = Math.ceil(countdown); countdown -= sdt; const after = Math.ceil(countdown);
    if (after !== before) { if (after > 0) { showBig(String(after), 0.9, 'count'); AudioSys.sfx.beep(false); } }
    if (countdown <= 0) { if (tilt.ok) tilt.zero = tilt.raw; state = 'race'; showBig('¡BAJA, PO!', 1.2, 'go'); AudioSys.sfx.beep(true); riders.forEach(r => r.v = 4.2 + Math.random() * 0.4); AudioSys.music('race'); }
    for (const r of riders) { r.y = T.ground(r.s, r.u); }
  } else if (state === 'race' || state === 'finishing') {
    const steps = Math.max(1, Math.ceil(sdt / (1 / 120)));
    const h = sdt / steps;
    for (let k = 0; k < steps; k++) {
      raceTime += h;
      const pi = playerInput();
      stepRider(player, h, pi);
      input.jumpPressed = false;
      for (let j = 1; j < riders.length; j++) {
        const r = riders[j];
        const gap = r.s - player.s; r.rubber = gap > 45 ? 0.95 : gap < -45 ? 1.05 : 1;
        stepRider(r, h, aiInput(r));
      }
      // choques entre corredores
      for (let a = 0; a < riders.length; a++) for (let b = a + 1; b < riders.length; b++) {
        const A = riders[a], B = riders[b];
        if (A.down || B.down || A.finished || B.finished) continue;
        if (Math.abs(A.s - B.s) < 1.1 && Math.abs(A.u - B.u) < 0.6 && Math.abs(A.y - B.y) < 1) {
          const back = A.s < B.s ? A : B; back.v *= 0.996; const push = Math.sign(A.u - B.u) || 1; A.u += push * 0.015; B.u -= push * 0.015;
          if ((A.isPlayer || B.isPlayer) && clackAcc <= 0) { AudioSys.sfx.clack(); clackAcc = 0.2; camState.shake = Math.max(camState.shake, 0.15); }
        }
      }
    }
    clackAcc -= dt;
    riders.forEach(r => unstick(r, sdt));
    riders.forEach(r => computeLean(r, sdt));
    // posiciones
    const order = [...riders].sort((a, b) => (a.finished && b.finished) ? a.time - b.time : a.finished ? -1 : b.finished ? 1 : b.s - a.s);
    order.forEach((r, k) => r.place = k + 1);
    collectNuts();
    // obstáculos animados (perros, conos volando)
    const tt = now / 1000;
    for (let j = Math.max(0, player.obsIdx - 2); j < T.obstacles.length && T.obstacles[j].s < player.s + 120; j++) {
      const o = T.obstacles[j];
      if (o.fly) { const f = o.fly; f.t += dt; if (f.t < 2.5) { o.mesh.position.x += f.vx * dt * Math.cos(T.TH[T.idx(o.s)]); o.mesh.position.y += f.vy * dt; f.vy -= G * dt; o.mesh.rotation.x += dt * 8; o.mesh.position.z += f.vx * dt * Math.sin(T.TH[T.idx(o.s)]); if (o.mesh.position.y < T.ground(o.s, o.u) - 2) o.mesh.visible = false; } }
      else if (o.kind === 'perro') positionObstacle(T, o, tt);
    }
    updateNutMatrices(tt);
    // lugares y gritos
    const sec = T.secAt(player.s);
    if (sec.type === 'salto' && player.s - sec.s0 < 8 && player.v > 20 && !player.air && msgTimer <= 0) showMsg('¡Vas muy rápido para el salto, frena un poco!', 1.2);
    if (sec !== lastPlace) { lastPlace = sec; if (sec.place) showMsg(sec.place, 2.4, 'place'); if (sec.type === 'muro') setTimeout(() => state === 'race' && showMsg('Sube por la rampa al muro pintado: ¡wallride!', 2.2), 1400); if (sec.type === 'atajo') setTimeout(() => state === 'race' && showMsg((sec.side > 0 ? 'Por la derecha' : 'Por la izquierda') + ': atajo con más cajones', 2), 1500); }
    shoutT -= dt;
    const crowded = ['calle', 'salto', 'meta', 'atajo', 'peralte', 'taller'].includes(sec.type);
    if (crowded && shoutT <= 0 && msgTimer <= 0) { shoutT = 5 + Math.random() * 5; showMsg('«' + SHOUTS[Math.floor(Math.random() * SHOUTS.length)] + '»', 1.4, 'shout'); if (Math.random() < 0.5) AudioSys.sfx.cheer(); }
    AudioSys.updateRide(player.down > 0 ? 0 : player.v, sec.type === 'malla' ? 'metal' : sec.type === 'escalera' ? 'adoquin' : (sec.type === 'peralte' || sec.type === 'rampa' || (sec.type === 'salto' && !player.air && T.offset(player.s, player.u, sec) > 0.05)) ? 'madera' : sec.surf, !player.air && !player.wall, (pi_brake()) && player.v > 1, crowded ? 1 : 0.15, sec.type === 'tunel');
    // luz del túnel
    const L = scene.userData.lights, inT = sec.type === 'tunel' ? Math.min(1, (player.s - sec.s0) / 4, (sec.s1 - player.s) / 4) : 0;
    L.hemi.intensity = L.hemiBase * (1 - 0.6 * inT); L.sun.intensity = L.sunBase * (1 - 0.8 * inT);
    // meta
    if (player.finished && state === 'race') { state = 'finishing'; finishTimer = 2.2; showBig(solo ? '¡LLEGASTE!' : player.place === 1 ? '¡GANASTE, PO!' : '¡LLEGASTE! ' + ord(player.place), 2, 'go'); AudioSys.sfx.roar(solo ? 0.8 : player.place === 1 ? 1.3 : player.place <= 3 ? 1 : 0.7, 3.2); }
    if (state === 'finishing') { finishTimer -= dt; if (finishTimer <= 0) showResults(); }
    if (solo) soloTick();
    updateRivals(dt);
    updateCamera(dt);
    updateHud(now);
  }
  if (msgTimer > 0) { msgTimer -= dt; if (msgTimer <= 0) $('#hMsg').className = ''; }
  if (bigTimer > 0) { bigTimer -= dt; if (bigTimer <= 0) $('#hBig').className = ''; }
  if (state === 'countdown') { updateRivals(dt); updateCamera(dt); updateHud(now); }
  render();
}
function computeLean(r, dt) {
  if (r.down > 0) { r.lean = lerp(r.lean || 0, 0, Math.min(1, dt * 4)); return; }
  const k = T.K[T.idx(r.s)];
  const yawRel = Math.atan2(r.uv + r.slide, Math.max(r.v, 2));
  const dyaw = (yawRel - (r.prevYaw ?? yawRel)) / Math.max(dt, 1e-3); r.prevYaw = yawRel;
  r.dyawS = lerp(r.dyawS || 0, dyaw, Math.min(1, dt * 8));
  const aLat = r.v * r.v * k + r.v * r.dyawS;
  const onBank = T.secAt(r.s).type === 'peralte';
  const max = r.veh === 'carreton' ? (onBank ? 0.8 : 0.45) : (onBank ? 0.8 : 0.62);
  let tgt = Math.atan(aLat / G) + (r.steerIn || 0) * (r.isPlayer ? 0.28 : 0.12);
  if (r.air) tgt *= 0.35;
  r.lean = lerp(r.lean || 0, clamp(tgt, -max, max), Math.min(1, dt * 5));
}
// si te quedas atascado (en el hueco de un salto, contra algo o fuera de la pista), te devolvemos
function unstick(r, now) {
  if (r.finished || r.down > 0 || state !== 'race') { r.stuckT = 0; r.stuckS = r.s; return; }
  if (r.stuckS == null || r.s - r.stuckS > 1.5) { r.stuckS = r.s; r.stuckT = 0; return; }
  r.stuckT = (r.stuckT || 0) + now;
  if (r.stuckT > (r.isPlayer ? 2.5 : 3)) backToTrack(r);
}
function backToTrack(r, msg = true) {
  const sec = T.secAt(r.s);
  let s = r.s + 3;
  if (sec.type === 'salto') s = Math.max(s, sec.s0 + JUMP.l1 + 1);
  r.s = Math.min(s, T.finishS - 1); r.u = 0; r.uv = 0; r.slide = 0; r.air = false; r.wall = 0; r.spin = 0; r.flip = 0; r.grab = 0;
  r.v = Math.max(r.v, 5); r.y = T.ground(r.s, 0); r.vy = (T.ground(r.s + 0.3, 0) - T.ground(r.s - 0.3, 0)) / 0.6 * r.v; r.inv = 1.5;
  r.stuckS = r.s; r.stuckT = 0;
  if (r.isPlayer && msg) showMsg('Te devolvimos a la pista', 1.6);
}
function soloTick() {
  const p = player;
  if (!p.finished) {
    while (recT <= raceTime) { recPath.push(+p.s.toFixed(2), +p.u.toFixed(2), +p.y.toFixed(2)); recT += 0.1; }
    const si = T.SEC[T.idx(p.s)];
    if (si > lastSplit) { for (let k = lastSplit + 1; k <= si; k++) splits[k] = +raceTime.toFixed(2); lastSplit = si; }
  }
  if (ghost && ghostModel) {
    const P = ghost.path, n = P.length / 3, f = Math.min(raceTime / 0.1, n - 1.001), i = Math.max(0, Math.floor(f)), a = f - i;
    const j = Math.min(n - 1, i + 1);
    const gs = P[i * 3] + (P[j * 3] - P[i * 3]) * a, gu = P[i * 3 + 1] + (P[j * 3 + 1] - P[i * 3 + 1]) * a, gy = P[i * 3 + 2] + (P[j * 3 + 2] - P[i * 3 + 2]) * a;
    T.frame(gs, F2); ghostModel.position.set(F2.x + F2.rx * gu, gy, F2.z + F2.rz * gu); ghostModel.rotation.set(0, -F2.th, 0);
    ghostModel.visible = raceTime < ghost.t + 3;
    if (ghostModel.userData.wheels) ghostModel.userData.wheels.forEach(w => w.rotation.x += 0.3);
  }
}
// ¿hay público cerca? (vallas a menos de 25 m)
function crowdNear(s) { const C = scene && scene.userData.crowdS; if (!C || !C.length) return false; let lo = 0, hi = C.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (C[m] < s - 25) lo = m + 1; else hi = m; } return C[lo] != null && C[lo] < s + 25; }
function pi_brake() { return autopilot ? false : input.brake; }
function updateRivals(dt) {
  for (const r of riders) {
    if (!r.model) continue;
    const Fr = riderWorld(r, r.model.position);
    const lean = -(r.lean || 0);
    r.model.rotation.set(0, 0, 0); r.model.rotation.order = 'YXZ';
    r.model.rotation.y = -(Fr.th + Math.atan2(r.uv, Math.max(r.v, 2)) * 0.6 + r.spin);
    r.model.rotation.z = r.down > 0 ? 1.4 : lean + (r.wall ? -r.wall * 0.9 : 0);
    r.model.rotation.x = -Math.atan((T.ground(r.s + 0.6, r.u) - T.ground(r.s - 0.6, r.u)) / 1.2) * (r.air ? 0.5 : 1) + (r.flip || 0);
    if (r.model.userData.pose) r.model.userData.pose(r, dt);
    if (r.model.userData.wheels) r.model.userData.wheels.forEach(w => w.rotation.x += r.v * dt / 0.34);
    r.model.visible = !(r.isPlayer && save.view !== 'tp');
  }
}
function render() {
  renderer.info.autoReset = false; renderer.info.reset();
  renderer.clear();
  if (scene) renderer.render(scene, camera);
  if ((state === 'race' || state === 'countdown' || state === 'finishing' || (state === 'paused' && player)) && save.view !== 'tp' && cockpit) {
    renderer.clearDepth(); renderer.render(cockScene, cockCam);
  }
}

// cámara del menú: vuelo sobre la bajada
function menuFly(dt) {
  if (!T) return;
  menuT += dt;
  const s = (menuT * 11) % (T.finishS - 20) + 4;
  T.frame(s, F);
  const tgt = (menuT * 11 + 26) % (T.finishS - 20) + 4;
  T.frame(tgt, F2);
  const side = Math.sin(menuT * 0.15) * 6;
  camera.position.set(F.x + F.rx * side, T.baseY(s) + 6.5, F.z + F.rz * side);
  camera.lookAt(F2.x, T.baseY(tgt) + 1.5, F2.z);
  camera.fov = camera.userData.portrait ? 80 : 68; camera.updateProjectionMatrix();
  scene.userData.uTime.value = performance.now() / 1000;
}

// ---------- flujo de pantallas ----------
function show(id) {
  $$('.screen').forEach(s => s.classList.remove('active'));
  if (id) $('#scr-' + id).classList.add('active');
  const racing = id === null;
  $('#hud').classList.toggle('hidden', !racing);
  const tiltMode = save.control === 'tilt' && isTouch;
  $('#touch').classList.toggle('hidden', !(racing && isTouch && !tiltMode));
  $('#tiltPad').classList.toggle('hidden', !(racing && tiltMode));
  checkRotate();
  $('#btnPause').classList.toggle('hidden', !racing);
  $('#btnCam').classList.toggle('hidden', !racing);
  document.body.classList.toggle('in-menu', !racing && id !== 'pause' && id !== 'results');
}
let backTarget = 'menu';
function go(where) {
  AudioSys.init(); AudioSys.sfx.click();
  if (where === 'back') where = backTarget;
  if (where === 'menu') { state = 'menu'; AudioSys.music('menu'); renderMenu(); show('menu'); return; }
  if (where === 'vehicles') { renderVehicles(); show('vehicles'); return; }
  if (where === 'routes') { renderRoutes(); show('routes'); return; }
  if (where === 'shop') { backTarget = state === 'results' ? 'routes' : 'menu'; if (state === 'results') state = 'menu'; renderShop(); show('shop'); return; }
  show(where);
}
$$('[data-go]').forEach(b => b.addEventListener('click', () => go(b.dataset.go)));

function renderMenu() {
  $$('.js-tuercas').forEach(e => e.textContent = save.tuercas);
  const bests = Object.values(save.best); $('.js-record').textContent = bests.length ? 'Récord: ' + fmtTime(Math.min(...bests)) : 'Récord: —';
  const list = $('#seasonList'); list.innerHTML = '';
  CITIES.forEach(c => {
    const d = document.createElement('div'); d.className = 'season' + (c.available ? ' current' : ' locked');
    d.innerHTML = `<img src="${c.art}" alt=""><div class="s-body"><b>T${c.n} · ${c.name}</b><small>${c.blurb}</small></div><span class="stamp">${c.available ? 'Temporada actual' : 'Próximamente'}</span>`;
    list.appendChild(d);
  });
  $('#btnSound').textContent = 'Sonido: ' + (save.sound ? 'sí' : 'no');
  $('#btnControl').classList.toggle('hidden', !isTouch);
  $('#btnControl').textContent = 'Control: ' + (save.control === 'tilt' ? 'inclinar el celular' : 'botones');
  $('#btnInv').classList.toggle('hidden', !(isTouch && save.control === 'tilt'));
  $('#btnInv').textContent = 'Inclinación: ' + (save.tiltInv ? 'invertida' : 'normal');
  $('#btnView').textContent = 'Vista: ' + (save.view === 'tp' ? 'tercera persona' : 'primera persona');
  $('#btnMouse').classList.toggle('hidden', isTouch);
  $('#btnMouse').textContent = 'Manubrio con mouse: ' + (save.mouseBar ? 'sí' : 'no');
}
function renderVehicles() {
  const list = $('#vehList'); list.innerHTML = '';
  const city = CITIES.find(c => c.id === save.city);
  city.vehicles.forEach(id => {
    const v = VEHICLES[id], d = document.createElement('div');
    d.className = 'card veh' + (v.locked ? ' locked' : '') + (save.veh === id ? ' sel' : '');
    const icon = { bici: '🚵', carreton: '🛷', patines: '⛸️', tabla: '🛹' }[id];
    d.innerHTML = `<div class="veh-icon">${icon}</div><div class="c-body"><h3>${v.name}</h3><p>${v.desc}</p>${v.locked ? '<span class="stamp2">Próximamente</span>' : `<button class="btn">${save.veh === id ? 'Elegido ✓' : 'Elegir'}</button>`}</div>`;
    if (!v.locked) d.querySelector('button').addEventListener('click', () => { save.veh = id; persist(); AudioSys.sfx.click(); go('routes'); });
    list.appendChild(d);
  });
}
function renderRoutes() {
  const list = $('#routeList'); list.innerHTML = '';
  $('#routeVeh').textContent = VEHICLES[save.veh].name;
  if (cup && cup.done) cup = null;
  // la copa va primero: tres bajadas distintas, se suman los puntos
  const c = document.createElement('div'); c.className = 'card cup-card';
  const wins = save.cups || 0;
  c.innerHTML = `<div class="c-body"><h3>🏆 Copa del Cerro · 3 bajadas</h3><p>Tres cerros distintos seguidos. Cada llegada da puntos (1º 15, 2º 12, 3º 10…) y gana quien suma más. ${wins ? 'Copas ganadas: ' + wins + '.' : ''}</p>${cup ? `<button class="btn big js-cont">Seguir la copa ${cup.diffName.toLowerCase()} (bajada ${cup.idx + 1}/3)</button>` : ''}<div class="diffs">${DIFFS.map(D => `<button class="btn ${cup ? '' : 'big'}" data-d="${D.id}">Copa ${D.name}</button>`).join('')}</div></div>`;
  c.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => startCup(b.dataset.d)));
  if (cup) c.querySelector('.js-cont').addEventListener('click', () => startRace(cup.seeds[cup.idx], cup.diff));
  list.appendChild(c);
  // contrarreloj: solo, contra tu fantasma
  const g = save.ghosts || {};
  const mine = Object.entries(g).filter(([k]) => k.endsWith(':' + save.veh)).sort((a, b) => b[1].at - a[1].at).slice(0, 4);
  const tt = document.createElement('div'); tt.className = 'card cup-card';
  tt.innerHTML = `<div class="c-body"><h3>⏱ Contrarreloj · solo</h3><p>Bajas sin rivales contra tu fantasma: tu mejor bajada en esa misma pista. Arriba ves si vas adelante o atrás en cada tramo.</p>
    ${mine.length ? '<div class="tt-list">' + mine.map(([k, v]) => `<button class="btn" data-k="${k}">Mejorar: ${v.name} (${v.diffName.toLowerCase()}) · ${fmtTime(v.t)}</button>`).join('') + '</div>' : ''}
    <div class="diffs">${DIFFS.map(D => `<button class="btn" data-n="${D.id}">Nueva ${D.name.toLowerCase()}</button>`).join('')}</div></div>`;
  tt.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => { const [sd, df] = b.dataset.k.split(':'); startRace(+sd, df, { solo: true }); }));
  tt.querySelectorAll('[data-n]').forEach(b => b.addEventListener('click', () => startRace(newSeed(), b.dataset.n, { solo: true })));
  list.appendChild(tt);
  DIFFS.forEach(D => {
    const best = save.best[D.id + ':' + save.veh];
    const d = document.createElement('div'); d.className = 'card';
    d.innerHTML = `<div class="c-body"><h3>Bajada suelta ${D.name.toLowerCase()}</h3><p>${D.desc} Cada vez sale un cerro distinto.</p><div class="meta"><span>Dificultad: ${'●'.repeat(DIFFS.indexOf(D) + 1)}${'○'.repeat(2 - DIFFS.indexOf(D))}</span><span>Récord: ${best ? fmtTime(best) : '—'}</span></div><button class="btn">Nueva bajada al azar</button></div>`;
    d.querySelector('button').addEventListener('click', () => { cup = null; startRace(newSeed(), D.id); });
    list.appendChild(d);
  });
  if (save.lastSeed) {
    const D = DIFFS.find(x => x.id === save.lastDiff) || DIFFS[1];
    const d = document.createElement('div'); d.className = 'card';
    d.innerHTML = `<div class="c-body"><h3>Repetir la última</h3><p>La misma bajada ${D.name.toLowerCase()} de antes (código ${String(save.lastSeed % 100000).padStart(5, '0')}), para mejorar tu tiempo.</p><button class="btn">Repetir</button></div>`;
    d.querySelector('button').addEventListener('click', () => { cup = null; startRace(save.lastSeed, save.lastDiff); });
    list.appendChild(d);
  }
}
function startCup(diff) {
  const D = DIFFS.find(x => x.id === diff) || DIFFS[1];
  const cs = newSeed();
  cup = { diff: D.id, diffName: D.name, seeds: cupSeeds(cs), starts: cupStarts(cs), idx: 0, table: {}, style: {}, places: [] };
  startRace(cup.seeds[0], D.id);
}
function renderShop() {
  const veh = save.veh, v = VEHICLES[veh], up = save.up[veh];
  $('#shopVeh').textContent = v.name;
  $$('.js-tuercas').forEach(e => e.textContent = save.tuercas);
  const bars = $('#statBars'); bars.innerHTML = '';
  statBars(veh, up).forEach(([n, val]) => { const d = document.createElement('div'); d.className = 'stat'; d.innerHTML = `<span>${n}</span><b><i style="width:${clamp(val, 0.05, 1) * 100}%"></i></b>`; bars.appendChild(d); });
  const list = $('#partList'); list.innerHTML = '';
  PARTS.forEach(p => {
    const lvl = up[p.id], maxed = lvl >= MAX_LVL, price = maxed ? 0 : partPrice(p, lvl);
    const d = document.createElement('div'); d.className = 'part';
    d.innerHTML = `<img src="assets/pieza-${p.id}.svg" alt=""><div class="p-body"><b>${v.parts[p.id]}</b><small>${p.desc}</small><span class="lvl">${'■'.repeat(lvl)}${'□'.repeat(MAX_LVL - lvl)} ${LEVEL_NAMES[lvl]}</span></div><button class="btn small" ${maxed || save.tuercas < price ? 'disabled' : ''}>${maxed ? 'Al máximo' : price + ' tuercas'}</button>`;
    d.querySelector('button').addEventListener('click', () => { if (maxed || save.tuercas < price) return; save.tuercas -= price; up[p.id]++; persist(); AudioSys.sfx.buy(); renderShop(); });
    list.appendChild(d);
  });
}

function startRace(seed, diff, opts = {}) {
  mouseBar.seen = false; mouseBar.c = 0; // el manubrio con mouse se activa cuando muevas el mouse ya en carrera
  solo = !!opts.solo; if (solo) cup = null;
  AudioSys.init();
  $('#loading').classList.remove('hidden');
  save.lastSeed = seed; save.lastDiff = diff || 'brava'; persist();
  requestLandscape();
  setTimeout(() => {
    setupRace(genRoute(seed, diff, cup && cup.seeds.includes(seed) ? { start: cup.starts[cup.seeds.indexOf(seed)] } : {}));
    $('#hProg').innerHTML = '';
    $('#loading').classList.add('hidden');
    show(null); state = 'countdown'; AudioSys.music('race');
    setTimeout(() => { tilt.zero = tilt.ok ? tilt.raw : 0; }, 600);
    setTimeout(() => { if (save.control === 'tilt' && isTouch && !tilt.ok && state !== 'menu') { save.control = 'buttons'; persist(); show(null); showMsg('Tu navegador no entrega la inclinación: usa los botones', 3); } }, 2500);
    showMsg(T.secs[0].place, 2.5, 'place');
  }, 30);
}
function pause() { if (state !== 'race' && state !== 'countdown') return; prevState = state; state = 'paused'; $('#btnRestart').classList.toggle('hidden', !!cup); AudioSys.silenceRide(); show('pause'); $('#hud').classList.remove('hidden'); }
function resume() { if (state !== 'paused') return; state = prevState; show(null); last = performance.now(); if (tilt.ok) tilt.zero = tilt.raw; }
$('#btnPause').addEventListener('click', (e) => { e.preventDefault(); pause(); });
$('#btnResume').addEventListener('click', resume);
$('#btnRestart').addEventListener('click', () => startRace(curRoute.seed, curRoute.diff, { solo }));
$('#btnQuit').addEventListener('click', () => { AudioSys.silenceRide(); cup = null; go('menu'); });
function toggleSound() { save.sound = !save.sound; AudioSys.setMuted(!save.sound); persist(); renderMenu(); }
$('#btnSound').addEventListener('click', toggleSound);
function toggleView() {
  save.view = save.view === 'tp' ? 'fp' : 'tp'; persist(); renderMenu();
  if (player && !player.model) { player.model = makeRider(player.veh, player.col, '#d9a21b', 32); scene.add(player.model); }
  camState.tpInit = false;
}
$('#btnView').addEventListener('click', toggleView);
$('#btnControl').addEventListener('click', () => { save.control = save.control === 'tilt' ? 'buttons' : 'tilt'; persist(); if (save.control === 'tilt') enableTilt().then(ok => { tilt.active = ok; }); renderMenu(); });
$('#btnMouse').addEventListener('click', () => { save.mouseBar = !save.mouseBar; persist(); renderMenu(); });
$('#btnInv').addEventListener('click', () => { save.tiltInv = !save.tiltInv; persist(); renderMenu(); });
$('#btnBack').addEventListener('click', () => { if (player) { backToTrack(player); resume(); } });
$('#btnCenter').addEventListener('click', () => { tilt.zero = tilt.raw; showMsg('Centrado', 0.8); });
$('#btnCam').addEventListener('click', (e) => { e.preventDefault(); toggleView(); });

function showResults() {
  if (solo) return showSoloResults();
  state = 'results'; AudioSys.silenceRide(); AudioSys.music('menu');
  const p = player;
  // tiempos estimados de quien no llegó
  riders.forEach(r => { if (!r.finished) r.time = raceTime + (T.finishS - r.s) / Math.max(r.v, 8); });
  const order = [...riders].sort((a, b) => a.time - b.time); order.forEach((r, k) => r.place = k + 1);
  const placeNuts = [120, 90, 70, 50, 35, 25][p.place - 1];
  let total = placeNuts + p.nuts + p.trickNuts;
  save.races++;
  const key = curRoute.diff + ':' + p.veh, prev = save.best[key];
  const record = !prev || p.time < prev; if (record) save.best[key] = p.time;
  const route = curRoute;
  let cupHtml = '', cupEnd = false, cupPlace = 0, cupBonus = 0;
  if (cup) {
    order.forEach(r => { cup.table[r.name] = (cup.table[r.name] || 0) + CUP_POINTS[r.place - 1]; cup.style[r.name] = (cup.style[r.name] || 0) + (r.score || 0); });
    cup.places.push(p.place);
    const stand = riders.map(r => ({ name: r.name, col: r.col, me: r.isPlayer, pts: cup.table[r.name], sty: cup.style[r.name], got: CUP_POINTS[r.place - 1] }))
      .sort((a, b) => b.pts - a.pts || b.sty - a.sty);
    cupPlace = stand.findIndex(x => x.me) + 1;
    cupEnd = cup.idx >= 2;
    if (cupEnd) { cupBonus = [300, 180, 110, 60, 30, 20][cupPlace - 1]; total += cupBonus; if (cupPlace === 1) save.cups = (save.cups || 0) + 1; }
    cupHtml = `<h3 class="cup-h">${cupEnd ? 'Copa ' + cup.diffName + ': final' : 'Copa ' + cup.diffName + ' · después de la bajada ' + (cup.idx + 1) + '/3'}</h3>
      <div class="cup-steps">${[0, 1, 2].map(k => `<span class="${k < cup.places.length ? 'done' : k === cup.idx + 1 ? 'now' : ''}">${k < cup.places.length ? ord(cup.places[k]) : 'Bajada ' + (k + 1)}</span>`).join('')}</div>
      <table class="res-table cup-table"><tr><th></th><th>Corredor</th><th>Esta</th><th>Total</th></tr>${stand.map((x, k) => `<tr class="${x.me ? 'me' : ''}"><td>${ord(k + 1)}</td><td><i style="background:${x.col}"></i>${x.name}</td><td>+${x.got}</td><td>${x.pts} pts</td></tr>`).join('')}</table>`;
  }
  save.tuercas += total;
  persist();
  const shownPlace = cupEnd ? cupPlace : p.place;
  const trophy = shownPlace <= 3 ? `<img class="trophy" src="assets/trofeo-${['oro', 'plata', 'bronce'][shownPlace - 1]}.svg" alt="">` : '';
  const title = cupEnd ? (cupPlace === 1 ? '¡Ganaste la Copa del Cerro!' : cupPlace <= 3 ? '¡Podio en la copa: ' + ord(cupPlace) + '!' : 'Copa terminada: ' + ord(cupPlace))
    : (p.place === 1 ? '¡Ganaste, po!' : p.place <= 3 ? '¡Al podio!' : 'Llegaste abajo');
  const buttons = cup && !cupEnd
    ? `<button class="btn big" id="rNext">Siguiente bajada (${cup.idx + 2}/3)</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Dejar la copa</button>`
    : cupEnd
      ? `<button class="btn big" id="rCup">Otra copa ${cup.diffName.toLowerCase()}</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Menú de bajadas</button>`
      : `<button class="btn big" id="rAgain">Otra bajada nueva</button><button class="btn" id="rRepeat">Repetir esta</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Menú de bajadas</button>`;
  $('#resultsBody').innerHTML = `
    <h2>${title}</h2>
    ${trophy}
    <p class="lead">${route.name} · Bajada ${route.diffName.toLowerCase()} · código ${route.code} · ${VEHICLES[p.veh].name}</p>
    <div class="res-time">${ord(p.place)} lugar · ${fmtTime(p.time)} ${record ? '<span class="rec">¡Récord!</span>' : ''}</div>
    <div class="res-style">Piruetas: <b>${p.score} pts</b>${p.tricks.length ? ' · ' + p.tricks.length + ' trucos' : ''}${p.tricks.length ? ' · el mejor: ' + bestTrick(p) : ''}</div>
    ${cupHtml || `<table class="res-table">${order.map(r => `<tr class="${r.isPlayer ? 'me' : ''}"><td>${ord(r.place)}</td><td><i style="background:${r.col}"></i>${r.name}</td><td>${fmtTime(r.time)}</td></tr>`).join('')}</table>`}
    <div class="res-nuts"><img src="assets/tuerca.svg" alt=""> +${total} tuercas <small>(${placeNuts} por llegar ${ord(p.place)}, ${p.nuts} recogidas, ${p.trickNuts} por piruetas${cupBonus ? ', ' + cupBonus + ' por la copa' : ''}${p.crashes ? ', ' + p.crashes + ' caídas' : ''})</small></div>
    <div class="menu-buttons">${buttons}</div>`;
  const on = (id, f) => { const b = $('#' + id); if (b) b.addEventListener('click', f); };
  on('rNext', () => { cup.idx++; startRace(cup.seeds[cup.idx], cup.diff); });
  on('rCup', () => startCup(cup.diff));
  on('rAgain', () => startRace(newSeed(), curRoute.diff));
  on('rRepeat', () => startRace(curRoute.seed, curRoute.diff));
  on('rShop', () => go('shop'));
  on('rRoutes', () => { cup = null; state = 'menu'; go('routes'); });
  if (cupEnd) cup.done = true; // cerrada; se guarda solo para el botón "Otra copa"
  show('results'); $('#hud').classList.remove('hidden');
}
function showSoloResults() {
  state = 'results'; AudioSys.silenceRide(); AudioSys.music('menu');
  const p = player, key = ghostKey(), prev = ghost, route = curRoute;
  const record = !prev || p.time < prev.t;
  let bonus = 0;
  if (record) {
    while (recT <= raceTime + 0.15) { recPath.push(+p.s.toFixed(2), +p.u.toFixed(2), +p.y.toFixed(2)); recT += 0.1; }
    save.ghosts = save.ghosts || {};
    save.ghosts[key] = { t: +p.time.toFixed(3), splits: splits.slice(), path: recPath, at: Date.now(), name: route.name, diffName: route.diffName };
    // guardamos como mucho 8 fantasmas (los más recientes)
    const ks = Object.keys(save.ghosts).sort((a, b) => save.ghosts[b].at - save.ghosts[a].at); ks.slice(8).forEach(k => delete save.ghosts[k]);
    if (prev) bonus = 40;
  } else save.ghosts[key].at = Date.now();
  const total = p.nuts + p.trickNuts + bonus;
  save.tuercas += total; save.races++;
  persist();
  const diff = prev ? p.time - prev.t : 0;
  $('#resultsBody').innerHTML = `
    <h2>${!prev ? '¡Primera marca!' : record ? '¡Nuevo récord!' : 'Casi…'}</h2>
    <p class="lead">${route.name} · Bajada ${route.diffName.toLowerCase()} · código ${route.code} · ${VEHICLES[p.veh].name} · contrarreloj</p>
    <div class="res-time">${fmtTime(p.time)} ${prev ? `<span class="rec">${diff <= 0 ? '−' : '+'}${Math.abs(diff).toFixed(2)} s</span>` : ''}</div>
    <p>${prev ? (record ? 'Le ganaste a tu fantasma. Ahora él corre con tu nueva marca.' : 'Tu récord sigue en ' + fmtTime(prev.t) + '. Repite y busca dónde perdiste tiempo.') : 'Desde ahora tu fantasma baja contigo en esta pista.'}${p.crashes ? ' Caídas: ' + p.crashes + '.' : ''}</p>
    <div class="res-style">Piruetas: <b>${p.score} pts</b></div>
    <div class="res-nuts"><img src="assets/tuerca.svg" alt=""> +${total} tuercas <small>(${p.nuts} recogidas, ${p.trickNuts} por piruetas${bonus ? ', ' + bonus + ' por el récord' : ''})</small></div>
    <div class="menu-buttons"><button class="btn big" id="rRepeat">Otra vez (misma bajada)</button><button class="btn" id="rAgain">Otra bajada nueva</button><button class="btn" id="rShop">Taller del barrio</button><button class="btn" id="rRoutes">Menú de bajadas</button></div>`;
  $('#rRepeat').addEventListener('click', () => startRace(route.seed, route.diff, { solo: true }));
  $('#rAgain').addEventListener('click', () => startRace(newSeed(), route.diff, { solo: true }));
  $('#rShop').addEventListener('click', () => go('shop'));
  $('#rRoutes').addEventListener('click', () => { state = 'menu'; go('routes'); });
  show('results'); $('#hud').classList.remove('hidden');
}
function bestTrick(p) {
  // el truco con más partes, o el último
  let b = p.tricks[0];
  for (const t of p.tricks) if (t.split('+').length > b.split('+').length || (t.split('+').length === b.split('+').length && t.length > b.length)) b = t;
  return b;
}

// ---------- gancho de pruebas ----------
window.CuestaAbajo = {
  get state() { return state; },
  startRace: (seed, veh, diff, so) => { if (veh) save.veh = veh; startRace(typeof seed === 'number' ? seed : 20261216, diff || 'brava', { solo: !!so }); },
  route: () => curRoute,
  setAutopilot: (b) => { autopilot = !!b; },
  setTimeScale: (x) => { timeScale = x; },
  setView: (v) => { if ((v === 'tp') !== (save.view === 'tp')) toggleView(); },
  info: () => player ? { cd: +countdown.toFixed(2), st: state, s: +player.s.toFixed(1), finishS: T.finishS, v: +player.v.toFixed(1), place: player.place, time: raceTime, finished: player.finished, crashes: player.crashes, nuts: player.nuts, trick: player.trickNuts, air: player.air, imp: player.lastImpact, score: player.score, spin: +player.spin.toFixed(2), flip: +player.flip.toFixed(2), tricks: player.tricks.slice(-3), sec: T.secAt(player.s).type, fps: Math.round(rawFps), pr: pixelRatio, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, houses: scene.userData.houseCount, rivals: riders.slice(1).map(r => +r.s.toFixed(0)), whys: player.whys, rcr: riders.slice(1).map(r => r.crashes) } : { state, fps: Math.round(fps) },
  teleport: (s, v) => { if (player) { player.s = s; player.y = T.ground(s, player.u); player.air = false; if (v) player.v = v; player.vy = (T.ground(s + 0.3, player.u) - T.ground(s - 0.3, player.u)) / 0.6 * player.v; } },
  save: () => save,
  debug: () => ({ camera, T, scene, tilt, control: save.control, freeze: (b) => { debugFreeze = b; } })
};

// ---------- inicio ----------
AudioSys.setMuted(!save.sound);
if (save.mus == null) save.mus = 60;
if (save.sfx == null) save.sfx = isTouch ? 65 : 80;
AudioSys.setVolume(isTouch ? 0.7 : 0.85); AudioSys.setMusicVolume(save.mus / 100); AudioSys.setSfxVolume(save.sfx / 100);
const syncVol = () => { $$('.js-mus').forEach(e => { e.value = save.mus; }); $$('.js-sfx').forEach(e => { e.value = save.sfx; }); };
const unmute = () => { if (!save.sound) { save.sound = true; AudioSys.setMuted(false); renderMenu(); } };
$$('.js-mus').forEach(e => e.addEventListener('input', () => { AudioSys.init(); save.mus = +e.value; if (save.mus > 0) unmute(); AudioSys.setMusicVolume(save.mus / 100); syncVol(); persist(); }));
$$('.js-sfx').forEach(e => e.addEventListener('input', () => { AudioSys.init(); save.sfx = +e.value; if (save.sfx > 0) unmute(); AudioSys.setSfxVolume(save.sfx / 100); syncVol(); persist(); AudioSys.sfx.nut(); }));
syncVol();
if (save.control === 'tilt' && isTouch) enableTilt().then(ok => { tilt.active = ok; });
try { if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* sin app instalable aquí */ }
loadRoute(genRoute(newSeed(), 'brava'));
renderMenu(); show('menu');
document.addEventListener('pointerdown', () => { AudioSys.init(); if (state === 'menu') AudioSys.music('menu'); }, { once: true });
requestAnimationFrame(frame);

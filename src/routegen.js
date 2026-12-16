// Generador de bajadas al azar: cada partida arma una pista distinta a partir de una semilla.
// Los nombres son inventados (no son calles oficiales).
import { mulberry } from './track.js';

const PASAJES = ['Pasaje de los Gatos', 'Escalera del Farol', 'Callejón de los Volantines', 'Bajada del Organillero', 'Pasaje de las Gaviotas',
  'Escalera de los Pintores', 'Calle del Ancla', 'Pasaje del Tendedero', 'Callejón del Acordeón', 'Bajada de la Neblina', 'Pasaje del Remolcador',
  'Escalera del Faro Viejo', 'Calle de los Botes', 'Pasaje de la Lavandera', 'Callejón del Loro', 'Bajada del Carretonero', 'Pasaje Sin Salida (casi)',
  'Escalera de las Tías', 'Calle del Pescador', 'Pasaje de la Banda', 'Bajada del Muelle', 'Callejón de los Cables', 'Escalera de la Ola'];
const CERROS = ['Cerro del Viento', 'Cerro de las Gaviotas', 'Cerro del Farol', 'Cerro Colorado', 'Cerro de la Neblina', 'Cerro del Ancla', 'Cerro de los Volantines', 'Cerro Mirador'];
const PLANES = ['Plaza del Puerto', 'Avenida del Plan', 'La feria del plan', 'Plaza de los Pescadores', 'Muelle de la bahía'];
const TALLERES = ['Taller del Tío Lucho', 'Taller de la Señora Rosa', 'Taller de Don Hugo', 'Taller del Flaco', 'Taller de la Chica Vero'];
const ASCENSORES = ['Ascensor Las Gaviotas', 'Ascensor Mirador', 'Ascensor del Farol', 'Ascensor La Neblina', 'Ascensor del Ancla'];

export const DIFFS = [
  { id: 'suave', name: 'Suave', n: [11, 13], steep: 0.75, desc: 'Más corta y tranquila: para agarrarle la mano.' },
  { id: 'brava', name: 'Brava', n: [15, 18], steep: 1.0, desc: 'La bajada normal del barrio, con todo.' },
  { id: 'extrema', name: 'Extrema', n: [19, 23], steep: 1.25, desc: 'Larga, más empinada y con más curvas. Pa\' valientes.' }
];

const mix = (x) => { x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); return (x ^ (x >>> 16)) >>> 0; };
export function genRoute(seed, diffId = 'brava', opts = {}) {
  const r = mulberry(mix(seed));
  for (let k = 0; k < 5; k++) r();
  const D = DIFFS.find(d => d.id === diffId) || DIFFS[1];
  const pick = (a) => a[Math.floor(r() * a.length)];
  const rnd = (a, b) => a + (b - a) * r();
  const used = new Set();
  const name = () => { let n; for (let k = 0; k < 10; k++) { n = pick(PASAJES); if (!used.has(n)) break; } used.add(n); return n; };
  const st = D.steep;
  const cerro = pick(CERROS), plan = pick(PLANES);
  let turnSign = r() < 0.5 ? -1 : 1;
  const turn = (max) => { turnSign = r() < 0.7 ? -turnSign : turnSign; return Math.round(turnSign * rnd(max * 0.3, max)); };
  const n = Math.round(rnd(D.n[0], D.n[1]));
  // zigzag: N quiebres alternados con curvatura máxima kMax (1/radio)
  const zig = (len, kMax, nMin, nMax) => { const N = Math.round(rnd(nMin, nMax)); const deg = kMax * len * 2 / (Math.PI * Math.PI * N) * 180 / Math.PI; return { zig: N, turn: (r() < 0.5 ? -1 : 1) * Math.round(deg) }; };
  // bolsa de tramos obligatorios + relleno al azar
  const must = ['escalera', 'angosta', 'malla', 'peralte', 'callejon', 'muro', 'atajo', 'tunel',
    'salto:camioneta', 'salto:contenedor', 'salto:cabina', 'salto:caja', 'bajada', 'lomos', 'sendero', 'zigzag'];
  const fill = ['zigzag', 'calle', 'callejon', 'escalera', 'angosta', 'tierra', 'lomos', 'sendero', 'bajada', 'bajada', 'salto:caja', 'peralte', 'malla', 'salto:camioneta', 'callejon'];
  const bag = must.slice();
  while (bag.length < n) bag.push(pick(fill));
  for (let k = bag.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [bag[k], bag[j]] = [bag[j], bag[k]]; }
  // evitar dos saltos o dos escaleras seguidas; el taller más o menos a la mitad
  for (let k = 1; k < bag.length; k++) {
    const a = bag[k - 1].split(':')[0], b = bag[k].split(':')[0];
    const fam = (x) => x === 'angosta' ? 'escalera' : x === 'sendero' || x === 'lomos' ? 'tierra' : x;
    if (fam(a) === fam(b) && (fam(a) === 'salto' || fam(a) === 'escalera' || a === 'malla' || fam(a) === 'tierra')) { const j = (k + 3) % bag.length; [bag[k], bag[j]] = [bag[j], bag[k]]; }
  }
  // no poner un salto justo después de un tramo muy empinado (llegarías demasiado rápido)
  const steepT = new Set(['bajada', 'sendero', 'lomos', 'angosta', 'escalera', 'malla']);
  for (let k = 1; k < bag.length; k++) if (bag[k].startsWith('salto') && steepT.has(bag[k - 1])) { const j = bag.findIndex((x, q) => q > 0 && !x.startsWith('salto') && !steepT.has(x) && !bag[q - 1].startsWith('salto') && !steepT.has(bag[q - 1]) && q !== k); if (j > 0) { const [it] = bag.splice(k, 1); bag.splice(j > k ? j - 1 : j, 0, it); } }
  bag.splice(Math.floor(bag.length / 2), 0, 'taller');
  // salidas distintas: rampa de madera, plaza con adoquines o mirador empinado
  let startKind = pick(['rampa', 'rampa', 'plaza', 'mirador']);
  if (opts.start) startKind = opts.start;
  const sections = [];
  if (startKind === 'rampa') sections.push(['rampa', { len: 36, hw: 4.2, flat: 12, rampG: +rnd(0.34, 0.44).toFixed(3), hwEnd: rnd(2.6, 3.2), surf: 'madera', place: cerro + ' · la rampa de salida' }]);
  else if (startKind === 'plaza') sections.push(['rampa', { len: 34, hw: 5.0, flat: 10, rampG: +rnd(0.14, 0.2).toFixed(3), hwEnd: rnd(3.2, 3.8), surf: 'adoquin', place: cerro + ' · partida en la plaza' }]);
  else sections.push(['rampa', { len: 30, hw: 3.8, flat: 8, rampG: +rnd(0.46, 0.52).toFixed(3), hwEnd: 2.2, surf: 'madera', place: cerro + ' · partida del mirador' }]);
  const first = pick(['tierra', 'calle', 'callejon', 'lomos']);
  if (first === 'calle') sections.push(['calle', { len: Math.round(rnd(45, 65)), grade: +(rnd(0.14, 0.22) * st).toFixed(3), turn: turn(70), surf: 'adoquin', place: cerro + ' · primera curva' }]);
  else if (first === 'callejon') sections.push(['callejon', { len: Math.round(rnd(50, 70)), grade: +(rnd(0.12, 0.18) * st).toFixed(3), turn: turn(30), mural: true, place: cerro + ' · callejón de salida' }]);
  else if (first === 'lomos') sections.push(['tierra', { len: Math.round(rnd(50, 70)), grade: +(rnd(0.12, 0.18) * st).toFixed(3), turn: turn(25), bumps: { w: rnd(8, 11), h: rnd(0.28, 0.38) }, place: cerro + ' · lomos de tierra' }]);
  else sections.push(['tierra', { len: Math.round(rnd(40, 70)), grade: +(rnd(0.16, 0.26) * st).toFixed(3), turn: turn(25), place: cerro + ' · bajada de tierra' }]);
  for (const item of bag) {
    const [t, kind] = item.split(':');
    switch (t) {
      case 'calle': sections.push(['calle', { len: Math.round(rnd(40, 75)), grade: +(rnd(0.11, 0.24) * st).toFixed(3), turn: turn(45), surf: r() < 0.5 ? 'cemento' : 'adoquin', place: name() }]); break;
      case 'bajada': sections.push(['calle', { len: Math.round(rnd(35, 55)), grade: +(rnd(0.28, 0.4) * st).toFixed(3), turn: turn(14), surf: r() < 0.6 ? 'cemento' : 'adoquin', place: '¡Bajada empinada! ' + name() }]); break;
      case 'angosta': sections.push(['escalera', { ...(r() < 0.4 ? zig(40, 0.08, 2, 3) : {}), len: 40, hw: +rnd(1.05, 1.3).toFixed(2), grade: +Math.min(0.62, rnd(0.46, 0.58) * (0.9 + 0.1 * st)).toFixed(3), place: 'Escalera angosta · ' + name() }]); break;
      case 'lomos': sections.push(['tierra', { len: Math.round(rnd(50, 75)), grade: +(rnd(0.12, 0.18) * st).toFixed(3), turn: turn(25), bumps: { w: rnd(8, 11), h: rnd(0.3, 0.42) }, place: 'Lomos de tierra · ¡a volar!' }]); break;
      case 'sendero': sections.push(['tierra', { ...zig(56, rnd(0.07, 0.1), 3, 4), len: 56, hw: +rnd(1.5, 1.9).toFixed(2), grade: +(rnd(0.24, 0.34) * st).toFixed(3), place: 'Sendero de quebrada · tierra suelta' }]); break;
      case 'callejon': { const L = Math.round(rnd(55, 90)); sections.push(['callejon', Object.assign({ len: L, grade: +(rnd(0.11, 0.2) * st).toFixed(3), turn: turn(30), mural: true, place: name() + ' · murales' }, r() < 0.5 ? zig(L, rnd(0.07, 0.1) * (0.85 + 0.15 * st), 3, 5) : {})]); break; }
      case 'escalera': { const L = Math.round(rnd(35, 65)); const z = r() < 0.6; sections.push(['escalera', Object.assign({ len: L, grade: +Math.min(0.62, rnd(0.42, 0.56) * (0.9 + 0.1 * st)).toFixed(3), place: (z ? 'Escalera en zigzag · ' : '') + name() }, z ? zig(L, rnd(0.08, 0.12), 3, 5) : {})]); break; }
      case 'zigzag': { const L = Math.round(rnd(60, 90)); sections.push(['calle', Object.assign({ len: L, grade: +(rnd(0.16, 0.24) * st).toFixed(3), surf: r() < 0.5 ? 'adoquin' : 'cemento', place: 'Bajada en zigzag · ' + name() }, zig(L, rnd(0.07, 0.1) * (0.85 + 0.15 * st), 3, 4))]); break; }
      case 'malla': sections.push(['malla', { len: Math.round(rnd(45, 75)), grade: +(rnd(0.28, 0.38) * (0.9 + 0.1 * st)).toFixed(3), place: 'Rampa de malla · ' + name() }]); break;
      case 'peralte': sections.push(['peralte', { len: Math.round(rnd(40, 60)), grade: +rnd(0.06, 0.1).toFixed(3), turn: (r() < 0.5 ? -1 : 1) * Math.round(rnd(95, 150)), place: 'Peralte de madera' }]); break;
      case 'muro': sections.push(['muro', { len: Math.round(rnd(50, 65)), grade: +rnd(0.09, 0.13).toFixed(3), turn: turn(12), place: 'Muro pintado · wallride' }]); break;
      case 'atajo': sections.push(['atajo', { len: Math.round(rnd(95, 125)), grade: +(rnd(0.12, 0.16) * st).toFixed(3), turn: turn(24), place: 'Bifurcación: atajo por el pasaje' }]); break;
      case 'tunel': sections.push(['tunel', { len: Math.round(rnd(40, 55)), grade: +rnd(0.1, 0.14).toFixed(3), place: 'Túnel de piedra' }]); break;
      case 'taller': sections.push(['taller', { len: 26, grade: 0.05, place: pick(TALLERES) }]); break;
      case 'tierra': sections.push(['tierra', { len: Math.round(rnd(40, 60)), grade: +(rnd(0.2, 0.32) * st).toFixed(3), turn: turn(30), place: 'Quebrada · tierra suelta' }]); break;
      case 'salto': {
        const names = { camioneta: '¡Salto de la camioneta!', contenedor: '¡Salto del contenedor!', cabina: 'Ascensor en reparación: ¡salta!', caja: 'Cajón de mosaico' };
        sections.push(['salto', { kind, place: names[kind] }]);
        break;
      }
    }
  }
  sections.push(['calle', { len: Math.round(rnd(40, 60)), grade: +(rnd(0.07, 0.11)).toFixed(3), turn: turn(20), surf: 'adoquin', place: 'Llegando al plan' }]);
  sections.push(['meta', { len: 90, grade: 0.015, place: plan }]);
  const sky = pick(['tarde', 'manana', 'atardecer']);
  const code = String(seed % 100000).padStart(5, '0');
  return {
    start: startKind, id: 'azar-' + seed + '-' + D.id, city: 'valpo', seed, diff: D.id, diffName: D.name, code, sky,
    name: cerro + ' → ' + plan, hill: rnd(0.7, 1.35),
    ascensores: [pick(ASCENSORES), pick(ASCENSORES.filter(a => true))],
    sections
  };
}

// Copa del Cerro: tres bajadas distintas seguidas; se suman los puntos de cada llegada.
export const CUP_POINTS = [15, 12, 10, 8, 6, 4];
export function cupSeeds(seed) { const r = mulberry(mix(seed ^ 0x5bd1e995)); return [0, 1, 2].map(() => Math.floor(r() * 2147483000) + 1); }
// en la copa cada bajada parte distinto
export function cupStarts(seed) { const a = ['rampa', 'plaza', 'mirador'], r = mulberry(mix(seed)); for (let k = 2; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; }

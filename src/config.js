// Configuración: ciudades, vehículos, piezas del taller y rutas.
// Preparado para crecer: cada ciudad trae sus rutas y su estilo; cada vehículo sus parámetros.

export const P = {
  ink: '#151515', paper: '#f1e8d4', oxido: '#b5432a', mostaza: '#d9a21b', petroleo: '#1f5c6b',
  menta: '#8fcfb5', rosa: '#e58fa6', naranja: '#e0752d', blanco: '#efe6d2', azul: '#2e6fd1',
  madera: '#9a6a3c', maderaOsc: '#6b4424', fierro: '#5b5f63', fierroCl: '#9aa0a4'
};
export const HOUSE_COLS = ['#b5432a', '#d9a21b', '#1f5c6b', '#8fcfb5', '#e58fa6', '#e0752d', '#efe6d2', '#c9d7e0', '#e8c547', '#6f9a4a'];

// ---------- Vehículos ----------
// view: qué se ve en primera persona. base: física. locked: próximamente.
export const VEHICLES = {
  bici: {
    name: 'Bici de descenso', short: 'Bici', view: 'bici', eye: 1.55, locked: false,
    desc: 'Como en la carrera de verdad: suspensión, frenos de disco y manubrio ancho.',
    base: { vmax: 21, crr: 0.016, cd: 0.0021, steer: 5.2, brake: 7.5, heat: 0.22, grip: 1.15, hop: 4.6, spin: 6.2, flip: 5.6 },
    parts: { rodamientos: 'Bujes', direccion: 'Manubrio', freno: 'Frenos', chasis: 'Cuadro', ruedas: 'Neumáticos', casco: 'Casco' }
  },
  carreton: {
    name: 'Carretón de rodamientos', short: 'Carretón', view: 'carreton', eye: 1.0, locked: false,
    desc: 'Tabla, rodamientos de taller y un zapato de freno. Ingenio porteño puro.',
    base: { vmax: 20, crr: 0.021, cd: 0.0024, steer: 4.2, brake: 6.2, heat: 0.34, grip: 0.95, hop: 3.9, spin: 5.0, flip: 4.8 },
    parts: { rodamientos: 'Rodamientos', direccion: 'Dirección', freno: 'Freno de zapato', chasis: 'Tabla / chasis', ruedas: 'Ruedas', casco: 'Casco' }
  },
  patines: { name: 'Patines', short: 'Patines', view: 'patines', eye: 1.6, locked: true, desc: 'Próximamente.', base: null, parts: {} },
  tabla:   { name: 'Tabla / skate', short: 'Tabla', view: 'tabla', eye: 1.6, locked: true, desc: 'Próximamente.', base: null, parts: {} }
};

// ---------- Ciudades (temporadas) ----------
export const CITIES = [
  { id: 'valpo', n: 1, name: 'Valparaíso', country: 'Chile', available: true, art: 'assets/temporada-valpo.svg',
    blurb: 'Cerros, escaleras de baranda azul, callejones con murales y la bahía.', vehicles: ['bici', 'carreton', 'patines', 'tabla'] },
  { id: 'sanfrancisco', n: 2, name: 'San Francisco', country: 'EE.UU.', available: false, art: 'assets/temporada-sf.svg',
    blurb: 'Calles empinadas y tranvía.', vehicles: ['bici'] },
  { id: 'rio', n: 3, name: 'Río de Janeiro', country: 'Brasil', available: false, art: 'assets/temporada-rio.svg',
    blurb: 'Favela, escaleras y playa.', vehicles: ['tabla'] }
];

// ---------- Taller ----------
export const PARTS = [
  { id: 'rodamientos', base: 60, desc: 'Menos vibración y más velocidad punta.' },
  { id: 'direccion', base: 90, desc: 'Más control en curvas y giros y mortales más rápidos en el aire.' },
  { id: 'freno', base: 120, desc: 'Frena más y se calienta menos.' },
  { id: 'chasis', base: 160, desc: 'Aguanta más golpes y aterrizajes duros.' },
  { id: 'ruedas', base: 200, desc: 'Mejor agarre en curvas y escaleras.' },
  { id: 'casco', base: 250, desc: 'Te caes menos tiempo: te levantai al toque.' }
];
export const LEVEL_NAMES = ['De segunda mano', 'Del taller del barrio', 'Buenas buenas', 'De competencia'];
export const PRICE_MULT = [1, 2.2, 4];
export const MAX_LVL = 3;
export const partPrice = (p, lvl) => Math.round(p.base * PRICE_MULT[lvl]);

export function rideStats(vehId, u, dmg = 0) {
  const b = VEHICLES[vehId].base;
  return {
    vmax: (b.vmax + 2.4 * u.rodamientos + 0.5 * u.ruedas) * (1 - dmg),
    crr: b.crr - 0.003 * u.rodamientos,
    cd: b.cd - 0.00018 * u.rodamientos,
    vib: [1, 0.6, 0.3, 0.08][u.rodamientos],
    steer: b.steer + 0.8 * u.direccion,
    spin: b.spin + 0.7 * u.direccion,
    flip: b.flip + 0.45 * u.direccion,
    brake: b.brake + 1.7 * u.freno,
    heat: b.heat * (1 - 0.2 * u.freno),
    landTol: 0.55 + 0.07 * u.chasis,
    hitTol: 6 + 2.2 * u.chasis,
    dmgPerCrash: 0.07 * (1 - 0.22 * u.chasis),
    grip: b.grip + 0.12 * u.ruedas + 0.04 * u.direccion,
    downTime: 3 - 0.45 * u.casco,
    hop: b.hop
  };
}
export function statBars(vehId, u) {
  const s = rideStats(vehId, u);
  return [
    ['Velocidad', (s.vmax - 17) / 14], ['Control', (s.steer - 3) / 5], ['Freno', (s.brake - 5) / 8],
    ['Aguante', (s.hitTol - 4) / 9], ['Agarre', (s.grip - 0.7) / 0.9], ['Te levantai', (3.4 - s.downTime) / 1.9]
  ];
}

// Las rutas se generan al azar en routegen.js (sin nombres oficiales de calles).

export const RIVALS = [
  { name: 'Nacho Mostaza', col: '#d9a21b', skill: 0.85, vmax: 22.4 },
  { name: 'La Jose', col: '#e58fa6', skill: 0.75, vmax: 22.0 },
  { name: 'Tito Grúa', col: '#1f5c6b', skill: 0.6, vmax: 21.6 },
  { name: 'El Rucio', col: '#efe6d2', skill: 0.5, vmax: 21.0 },
  { name: 'Vale Gaviota', col: '#8fcfb5', skill: 0.68, vmax: 21.8 }
];

export const SHOUTS = ['¡Dale, dale!', '¡Cuidado, cabro!', '¡Baja, po!', '¡Qué terrible la pendiente!', '¡Erís seco!', '¡Vamos, que se puede!', '¡Frena, frena!', '¡Aguante el cerro!', '¡Bien ahí!', '¡Vuela, cabro!'];
export const FALL_LINES = ['Te caíste, pero te levantai', '¡Uy! Pero te levantai', 'Se soltaron unas tuercas…', 'Al suelo… ¡arriba de nuevo!'];

// Texturas generadas en canvas (sin imágenes externas: funciona con file:// y offline).
import * as THREE from 'three';
import { P, HOUSE_COLS } from './config.js';

const cache = new Map();
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function make(key, w, h, draw, opts = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h, mulberry(key.length * 977 + w));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = opts.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  t.anisotropy = 4;
  if (opts.nearest) { t.magFilter = THREE.NearestFilter; }
  cache.set(key, t);
  return t;
}
export const FONT = '"Arial Black", "Arial Bold", Impact, sans-serif';

export const tex = {
  cemento: () => make('cemento', 256, 256, (g, w, h, r) => {
    g.fillStyle = '#b9b2a6'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '60,55,50' : '230,225,215'},${0.05 + r() * 0.12})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
    g.strokeStyle = 'rgba(40,36,32,.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 2); g.lineTo(w, 2); g.stroke();
    g.lineWidth = 1; for (let k = 0; k < 4; k++) { g.beginPath(); let x = r() * w, y = r() * h; g.moveTo(x, y); for (let j = 0; j < 6; j++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); }
    for (let k = 0; k < 3; k++) { g.fillStyle = `rgba(90,85,75,${0.1 + r() * 0.15})`; g.beginPath(); g.ellipse(r() * w, r() * h, 10 + r() * 30, 6 + r() * 20, r() * 3, 0, 7); g.fill(); }
  }),
  adoquin: () => make('adoquin', 256, 256, (g, w, h, r) => {
    g.fillStyle = '#4a4540'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) for (let x = -(y / 16 % 2) * 9; x < w; x += 18) {
      const s = 140 + r() * 60 | 0, t = r();
      g.fillStyle = `rgb(${s},${s - 8 - t * 20 | 0},${s - 20 - t * 30 | 0})`;
      g.beginPath(); g.ellipse(x + 9, y + 8, 7.5 + r() * 1.5, 6 + r(), r() * 0.4, 0, 7); g.fill();
    }
  }),
  tierra: () => make('tierra', 256, 256, (g, w, h, r) => {
    g.fillStyle = '#8f6a45'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 3000; i++) { const c = r(); g.fillStyle = c < 0.4 ? 'rgba(60,40,25,.25)' : c < 0.8 ? 'rgba(190,150,105,.25)' : 'rgba(120,120,110,.5)'; g.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 3); }
    g.strokeStyle = 'rgba(55,38,22,.35)'; g.lineWidth = 5;
    for (const x of [w * 0.35, w * 0.62]) { g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 15, h * 0.3, x - 15, h * 0.7, x, h); g.stroke(); }
  }),
  madera: () => make('madera', 256, 256, (g, w, h, r) => {
    for (let y = 0; y < h; y += 32) {
      const s = r(); g.fillStyle = `rgb(${150 + s * 40 | 0},${100 + s * 30 | 0},${55 + s * 20 | 0})`; g.fillRect(0, y, w, 30);
      g.strokeStyle = 'rgba(70,40,15,.35)'; g.lineWidth = 1;
      for (let k = 0; k < 4; k++) { g.beginPath(); const yy = y + 4 + r() * 22; g.moveTo(0, yy); g.bezierCurveTo(w * 0.3, yy + 4, w * 0.6, yy - 4, w, yy); g.stroke(); }
      g.fillStyle = '#3b2412'; g.fillRect(0, y + 30, w, 2);
      g.fillStyle = '#222'; g.fillRect(20, y + 13, 4, 4); g.fillRect(w - 24, y + 13, 4, 4);
    }
  }),
  malla: () => make('malla', 128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#1b1b1d'; g.lineWidth = 7;
    for (let k = -1; k < 3; k++) { g.beginPath(); g.moveTo(k * 64, 0); g.lineTo(k * 64 + 128, h); g.stroke(); g.beginPath(); g.moveTo(k * 64 + 128, 0); g.lineTo(k * 64, h); g.stroke(); }
    g.lineWidth = 10; g.strokeRect(0, 0, w, h);
  }),
  piedra: () => make('piedra', 256, 256, (g, w, h, r) => {
    g.fillStyle = '#3d3834'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) for (let x = -(y / 32 % 2) * 24; x < w; x += 48) {
      const s = 90 + r() * 50 | 0; g.fillStyle = `rgb(${s},${s - 6},${s - 14})`; g.fillRect(x + 2, y + 2, 44, 28);
      g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(x + 4, y + 4, 40, 6);
    }
  }),
  fachada: () => make('fachada', 256, 256, (g, w, h, r) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(0,0,0,.13)'; g.lineWidth = 2; for (let x = 3; x < w; x += 7) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let row = 0; row < 2; row++) for (let col = 0; col < 2; col++) {
      const x = 34 + col * 128, y = 30 + row * 128;
      g.fillStyle = '#efe9dd'; g.fillRect(x - 6, y - 6, 64, 82);
      g.fillStyle = r() < 0.3 ? '#3a3020' : '#1c2226'; g.fillRect(x, y, 52, 70);
      g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(x + 4, y + 4, 18, 62);
      g.fillStyle = '#efe9dd'; g.fillRect(x + 24, y, 4, 70); g.fillRect(x, y + 33, 52, 4);
    }
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, h - 6, w, 6);
  }),
  techo: () => make('techo', 128, 128, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 3; for (let x = 2; x < w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  }),
  mosaico: () => make('mosaico', 256, 256, (g, w, h, r) => {
    g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, w, h);
    const cols = ['#5b6ee1', '#9b6bd6', '#e58fa6', '#8fcfb5', '#d9a21b', '#e0752d', '#2e6fd1', '#b5432a', '#6fc3df'];
    for (let i = 0; i < 260; i++) {
      g.fillStyle = cols[i % cols.length]; const x = r() * w, y = r() * h, s = 6 + r() * 14;
      g.beginPath(); for (let k = 0; k < 5; k++) { const a = k / 5 * 6.28 + r(); g.lineTo(x + Math.cos(a) * s, y + Math.sin(a) * s); } g.closePath(); g.fill();
      g.strokeStyle = '#f4f1ea'; g.lineWidth = 2; g.stroke();
    }
  }),
  valla: () => make('valla', 128, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = '#c7cbce'; g.lineWidth = 5; g.strokeRect(3, 3, w - 6, h - 10);
    g.lineWidth = 3; for (let x = 14; x < w; x += 12) { g.beginPath(); g.moveTo(x, 4); g.lineTo(x, h - 8); g.stroke(); }
    g.lineWidth = 4; g.beginPath(); g.moveTo(4, h - 4); g.lineTo(14, h - 8); g.moveTo(w - 4, h - 4); g.lineTo(w - 14, h - 8); g.stroke();
  }),
  agua: () => make('agua', 256, 256, (g, w, h, r) => {
    g.fillStyle = '#2f6577'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(200,230,235,.25)'; g.lineWidth = 2;
    for (let i = 0; i < 70; i++) { const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y - 3, x + 14, y); g.stroke(); }
  }),
  banderines: () => make('banderines', 256, 64, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cols = ['#b5432a', '#d9a21b', '#1f5c6b', '#e58fa6', '#8fcfb5', '#2e6fd1', '#e0752d', '#efe6d2'];
    for (let i = 0; i < 8; i++) { g.fillStyle = cols[i]; g.beginPath(); g.moveTo(i * 32 + 2, 4); g.lineTo(i * 32 + 30, 4); g.lineTo(i * 32 + 16, 56); g.closePath(); g.fill(); }
  }, { clamp: false }),
  mural: (k) => make('mural' + k, 512, 256, (g, w, h, r) => drawMural(g, w, h, r, k)),
  sign: (text, bg = P.mostaza, fg = P.ink, w = 512, h = 128) => make('sign:' + text + bg + fg + w, w, h, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = P.ink; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = fg; let fs = h * 0.5; g.font = 'bold ' + fs + 'px ' + FONT;
    while (g.measureText(text).width > w - 50 && fs > 10) { fs -= 2; g.font = 'bold ' + fs + 'px ' + FONT; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 2);
  }, { clamp: true })
};

const MURAL_KINDS = 8;
export const muralCount = MURAL_KINDS;
function drawMural(g, w, h, r, k) {
  const pal = [['#1f5c6b', '#d9a21b', '#e0752d', '#8fcfb5'], ['#e58fa6', '#2e6fd1', '#d9a21b', '#151515'], ['#8fcfb5', '#b5432a', '#efe6d2', '#1f5c6b'], ['#d9a21b', '#b5432a', '#1f5c6b', '#e58fa6'], ['#6b3fa0', '#e0752d', '#8fcfb5', '#efe6d2'], ['#2e6fd1', '#efe6d2', '#e58fa6', '#d9a21b']][k % 6];
  g.fillStyle = pal[0]; g.fillRect(0, 0, w, h);
  // fondo con manchas de spray
  for (let i = 0; i < 30; i++) { g.fillStyle = pal[1 + (i % 3)] + '55'; g.beginPath(); g.arc(r() * w, r() * h, 20 + r() * 60, 0, 7); g.fill(); }
  g.lineWidth = 6; g.strokeStyle = '#151515'; g.lineJoin = 'round';
  const type = k % MURAL_KINDS;
  if (type === 0) { // peces
    for (let i = 0; i < 6; i++) { const x = 50 + i * 80, y = 70 + (i % 2) * 110; g.fillStyle = pal[1 + i % 3]; g.beginPath(); g.ellipse(x, y, 40, 20, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x + 38, y); g.lineTo(x + 62, y - 20); g.lineTo(x + 62, y + 20); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#151515'; g.beginPath(); g.arc(x - 22, y - 4, 5, 0, 7); g.fill(); }
  } else if (type === 1) { // rostro
    g.fillStyle = pal[2]; g.beginPath(); g.ellipse(w / 2, h / 2 + 20, 110, 130, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#151515'; g.beginPath(); g.ellipse(w / 2, h / 2 - 70, 120, 60, 0, 3.14, 6.28); g.fill();
    g.fillStyle = '#fff'; for (const dx of [-40, 40]) { g.beginPath(); g.ellipse(w / 2 + dx, h / 2, 20, 12, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#151515'; g.beginPath(); g.arc(w / 2 + dx, h / 2, 6, 0, 7); g.fill(); g.fillStyle = '#fff'; }
    g.beginPath(); g.moveTo(w / 2 - 30, h / 2 + 60); g.quadraticCurveTo(w / 2, h / 2 + 80, w / 2 + 30, h / 2 + 60); g.stroke();
  } else if (type === 2) { // letras
    g.font = 'bold 110px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.save(); g.translate(w / 2, h / 2); g.rotate(-0.08); g.lineWidth = 14; g.strokeText('VALPO', 0, -10); g.fillStyle = pal[2]; g.fillText('VALPO', 0, -10);
    g.font = 'bold 34px ' + FONT; g.lineWidth = 8; g.strokeText('PUERTO DE CERROS', 0, 80); g.fillStyle = pal[3]; g.fillText('PUERTO DE CERROS', 0, 80); g.restore();
  } else if (type === 3) { // barco
    g.fillStyle = pal[2]; g.fillRect(0, h * 0.62, w, h * 0.4);
    g.fillStyle = pal[1]; g.beginPath(); g.moveTo(130, 160); g.lineTo(380, 160); g.lineTo(340, 210); g.lineTo(170, 210); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#efe6d2'; g.beginPath(); g.moveTo(260, 150); g.lineTo(260, 30); g.lineTo(350, 140); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = pal[3]; g.beginPath(); g.arc(430, 60, 34, 0, 7); g.fill(); g.stroke();
  } else if (type === 4) { // loro
    g.fillStyle = '#7ccf6a'; g.beginPath(); g.ellipse(w / 2, h / 2 + 20, 70, 100, -0.3, 0, 7); g.fill(); g.stroke();
    g.fillStyle = pal[1]; g.beginPath(); g.ellipse(w / 2 + 30, h / 2 - 60, 45, 38, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#d9a21b'; g.beginPath(); g.moveTo(w / 2 + 70, h / 2 - 70); g.quadraticCurveTo(w / 2 + 110, h / 2 - 50, w / 2 + 70, h / 2 - 30); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(w / 2 + 40, h / 2 - 70, 10, 0, 7); g.fill(); g.stroke();
  } else if (type === 5) { // ascensor
    g.strokeStyle = '#151515'; g.lineWidth = 12; g.beginPath(); g.moveTo(60, h); g.lineTo(w - 80, 0); g.moveTo(100, h); g.lineTo(w - 40, 0); g.stroke();
    g.save(); g.translate(w / 2, h / 2); g.rotate(-0.45); g.fillStyle = '#b5432a'; g.fillRect(-60, -40, 120, 70); g.lineWidth = 6; g.strokeRect(-60, -40, 120, 70);
    g.fillStyle = '#efe6d2'; g.fillRect(-45, -28, 35, 28); g.fillRect(10, -28, 35, 28); g.restore();
  } else if (type === 6) { // ojos y ondas
    for (let i = 0; i < 9; i++) { g.strokeStyle = pal[1 + i % 3]; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 20 + i * 28); for (let x = 0; x <= w; x += 32) g.lineTo(x, 20 + i * 28 + Math.sin(x / 40 + i) * 12); g.stroke(); }
    g.strokeStyle = '#151515'; g.lineWidth = 6; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(w / 2, h / 2, 90, 50, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = pal[3]; g.beginPath(); g.arc(w / 2, h / 2, 30, 0, 7); g.fill(); g.stroke();
  } else { // gaviotas y sol
    g.fillStyle = pal[3]; g.beginPath(); g.arc(w * 0.7, h * 0.4, 60, 0, 7); g.fill(); g.stroke();
    g.lineWidth = 8; for (let i = 0; i < 7; i++) { const x = 40 + r() * (w - 80), y = 30 + r() * (h - 60), s = 18 + r() * 20; g.beginPath(); g.moveTo(x - s, y); g.quadraticCurveTo(x - s / 2, y - s * 0.7, x, y); g.quadraticCurveTo(x + s / 2, y - s * 0.7, x + s, y); g.stroke(); }
  }
  // firma tipo tag
  g.font = 'bold 22px ' + FONT; g.fillStyle = '#151515'; g.textAlign = 'right'; g.fillText(['puerto', 'cerro', 'valpo', 'barrio', 'muelle', 'ola'][k % 6], w - 16, h - 14);
}

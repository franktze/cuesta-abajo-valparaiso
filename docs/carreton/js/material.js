// Un solo material para todo el mundo: 19 superficies fotográficas en un arreglo de texturas + capas lisas
import * as THREE from 'three';
import { M } from './base.js';
const NC = 19;
export const U = { tC: { value: null }, tN: { value: null }, tM: { value: null }, uT: { value: 0 }, uMojado: { value: 0 }, uLuces: { value: 0 }, uViento: { value: 1 }, uSol: { value: new THREE.Vector3(0, 1, 0) }, eBor: { value: 1 }, eCal: { value: 1 }, ePin: { value: 1 }, eVen: { value: 1 }, eTra: { value: 1 } };
const img = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('No cargó ' + src)); i.src = src; });
function arreglo(px, n, srgb, aniso) { const t = new THREE.DataArrayTexture(new Uint8Array(px * px * 4 * n), px, px, n); t.format = THREE.RGBAFormat; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; return t; }
export async function cargarTexturas(px, aniso, avance) {
  const cv = document.createElement('canvas'); cv.width = cv.height = px; const g = cv.getContext('2d', { willReadFrequently: true });
  const C = arreglo(px, NC, true, aniso), N = arreglo(px, NC, false, Math.min(4, aniso)); let hechas = 0;
  const pon = async (T, pre) => { for (let k = 0; k < NC; k += 5) { const lote = await Promise.all([...Array(Math.min(5, NC - k))].map((_, j) => img(`tex/${pre}${String(k + j).padStart(2, '0')}.jpg`))); lote.forEach((im, j) => { g.drawImage(im, 0, 0, px, px); T.image.data.set(g.getImageData(0, 0, px, px).data, (k + j) * px * px * 4); hechas++; }); avance(hechas / (NC * 2)); await new Promise(r => setTimeout(r)); } };
  await pon(C, 'c'); await pon(N, 'n'); C.needsUpdate = N.needsUpdate = true; for (const t of [C, N]) t.onUpdate = () => { t.image.data = null; t.onUpdate = null; };
  U.tC.value = C; U.tN.value = N;
}
// murales, letreros y rayados: una capa por imagen de 512 px
export const MUR = { ascensor: 0, barco: 1, letras: 2, loro: 3, peces: 4, rostro: 5, letreros: 6, rayados: 7, lienzos: 8, calles: 9, calcos: 13, rayados2: 14 };
// los murales van saliendo barajados, y cada tres hay uno del Decano
const NUEVOS = ['wanderers', 'caturro', 'trole', 'fuegos'], WAN = 15; let turno = 0, mazo = [];
export const barajarMurales = () => { turno = 0; mazo = []; };
export function mural(r) { if (turno++ % 3 === 0) return WAN; if (!mazo.length) mazo = [0, 1, 2, 3, 4, 5, WAN + 1, WAN + 2, WAN + 3]; return mazo.splice(r.ent(0, mazo.length - 1), 1)[0]; }
const LET = ['Almacén El Puerto', 'Botillería La Ola', 'Panadería Don Hugo', 'Peluquería Vero', 'Chorrillanas', 'Emporio Mar Brava', 'Taller de Bicis', 'Empanadas Fritas'];
export async function cargarMurales() {
  const px = 512, cv = document.createElement('canvas'); cv.width = cv.height = px; const g = cv.getContext('2d', { willReadFrequently: true }); const T = arreglo(px, 19, true, 4); const mete = k => T.image.data.set(g.getImageData(0, 0, px, px).data, k * px * px * 4);
  const n = ['ascensor', 'barco', 'letras', 'loro', 'peces', 'rostro']; const im = await Promise.all(n.map(x => img(`murales/${x}.webp`))); im.forEach((i, k) => { g.clearRect(0, 0, px, px); g.drawImage(i, 0, 0, px, px); mete(k); }); const im2 = await Promise.all(NUEVOS.map(x => img(`murales/${x}.webp`))); im2.forEach((i, k) => { g.drawImage(i, 0, 0, px, px); mete(WAN + k); });
  // letreros pintados: 8 franjas de 512x64
  const fon = ['#f2ead6', '#8c1f1a', '#e8c14a', '#184a5a', '#2a5c3c', '#d9682c', '#22252b', '#f4f1e8'], tin = ['#a3231c', '#f7edd2', '#5a1a12', '#f2e3b8', '#f5f0dc', '#fff6e0', '#e9b93a', '#1d4d8c'];
  LET.forEach((t, i) => { g.fillStyle = fon[i]; g.fillRect(0, i * 64, 512, 64); g.strokeStyle = tin[i]; g.lineWidth = 3; g.strokeRect(5, i * 64 + 5, 502, 54); g.fillStyle = tin[i]; g.font = `700 ${i % 2 ? 40 : 38}px ${i % 3 ? 'Georgia, serif' : '"Trebuchet MS", sans-serif'}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 64 + 34, 480); }); mete(6);
  // rayados con fondo transparente: 4 casillas de 256
  const rayar = (R, col, capa) => { g.clearRect(0, 0, px, px); R.forEach((t, i) => { g.save(); g.translate(128 + (i % 2) * 256, 128 + (i >> 1) * 256); g.rotate(-.08 + i * .05); g.font = `italic 900 ${t.length > 5 ? 52 : 68}px Impact, "Arial Black", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = '#15151a'; g.strokeText(t, 3, 4, 236); g.lineWidth = 9; g.strokeStyle = '#fff'; g.strokeText(t, 0, 0, 236); g.fillStyle = col[i]; g.fillText(t, 0, 0, 236); g.fillStyle = col[i]; for (let k = 0; k < 5; k++) g.fillRect(-90 + k * 43, 22, 4, 20 + (k * 37 % 40)); g.restore(); }); mete(capa); }; rayar(['VALPO', 'CERRO', 'PUERTO', 'AGUANTE'], ['#e2437a', '#35b6c9', '#f0b429', '#7cc243'], 7); rayar(['WANDERERS', 'DECANO', 'PANCHO', 'S.W. 1892'], ['#1fa356', '#1fa356', '#35b6c9', '#1fa356'], 14);
  // lienzos de tela y meta: 4 franjas de 512x128
  [['CERRO ABAJO', '#c2281e', '#fff3da'], ['META', '#f3efe4', '#15151a'], ['¡DALE CARRETÓN!', '#1d5f74', '#ffe9a8'], ['PARTIDA', '#e0a21b', '#231a10']].forEach(([t, f, c], i) => { g.fillStyle = f; g.fillRect(0, i * 128, 512, 128); if (t === 'META') for (let a = 0; a < 32; a++) for (let b = 0; b < 2; b++) { g.fillStyle = (a + b) % 2 ? '#15151a' : '#f3efe4'; g.fillRect(a * 16, i * 128 + b * 12, 16, 12); g.fillRect(a * 16, i * 128 + 104 + b * 12, 16, 12); } g.fillStyle = c; g.font = '900 72px Impact, "Arial Black", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, i * 128 + 67, 470); }); mete(8);
  // calcomanías de los vehículos: patentes, letreros de techo, furgón escolar y recorrido de la micro
  g.clearRect(0, 0, px, px); const F2 = '"Barlow Condensed", "Arial Narrow", sans-serif', pon = (t, x, y, w, h, f, c, z) => { g.fillStyle = f; g.fillRect(x, y, w, h); g.fillStyle = c; g.font = `700 ${z}px ${F2}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x + w / 2, y + h / 2 + 2, w - 8); };
  ['CRRO·18', 'VLPO·73', 'BJDA·54', 'PRTO·26'].forEach((t, i) => pon(t, i * 128, 0, 128, 60, '#f1f0ea', '#17171a', 36)); pon('CERROS · PLAN', 0, 64, 512, 62, '#121212', '#ffb32e', 54); pon('TAXI', 0, 128, 256, 62, '#f3efe2', '#15151a', 54); pon('COLECTIVO 18', 256, 128, 256, 62, '#f3efe2', '#a3231c', 44); pon('ESCOLAR', 0, 192, 512, 64, '#e2a10e', '#141414', 58); ['7', '13', '21', '44', '3', '18', '66', '9'].forEach((t, i) => pon(t, (i % 4) * 128, 256 + (i >> 2) * 128, 128, 128, '#f1ece0', '#17171a', 112)); mete(12);
  // calcomanías de la calle: tapas de alcantarilla, sumidero, afiches y avisos (casillas de 128)
  g.clearRect(0, 0, px, px); const cas = (k, f) => { g.save(); g.beginPath(); g.rect((k % 4) * 128, (k >> 2) * 128, 128, 128); g.clip(); g.translate((k % 4) * 128, (k >> 2) * 128); f(); g.restore(); }, letra = (t, y, z, c, w = 112) => { g.fillStyle = c; g.font = `700 ${z}px ${F2}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 64, y, w); };
  for (const k of [0, 1]) cas(k, () => { g.fillStyle = '#3b3a38'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#1d1c1b'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke(); g.fillStyle = '#5a5753'; for (let a = -3; a < 4; a++) for (let b = -3; b < 4; b++) if (Math.hypot(a, b) < 3.3) g.fillRect(64 + a * 13 - 4, 64 + b * 13 - (k ? 2 : 4), 8, k ? 4 : 8); if (!k) { g.fillStyle = '#3b3a38'; g.fillRect(22, 52, 84, 24); letra('AGUA', 65, 22, '#6b6863'); } });
  cas(2, () => { g.fillStyle = '#2c2b2a'; g.fillRect(6, 24, 116, 80); g.fillStyle = '#0b0b0b'; for (let i = 0; i < 9; i++) g.fillRect(14 + i * 11.4, 32, 6, 64); });
  const afi = (k, f, l) => cas(k, () => { g.fillStyle = f; g.beginPath(); g.moveTo(10, 4); g.lineTo(119, 6); g.lineTo(118, 104 + k % 3 * 5); g.lineTo(98, 122); g.lineTo(60, 116); g.lineTo(9, 124); g.fill(); for (const x of l) x(); });
  afi(4, '#e8d9b0', [() => letra('GRAN', 26, 24, '#a3231c'), () => letra('CUECA', 54, 42, '#a3231c'), () => letra('sábado 21:00', 84, 19, '#23211e'), () => letra('entrada liberada', 102, 15, '#23211e')]); afi(5, '#d9482b', [() => { g.fillStyle = '#f3e3b8'; g.beginPath(); g.arc(64, 44, 26, 0, 7); g.fill(); }, () => letra('TOCATA', 84, 32, '#f3e3b8'), () => letra('en la plaza', 105, 16, '#f3e3b8')]); afi(6, '#f1eee4', [() => letra('SE BUSCA', 24, 25, '#1b1b1b'), () => { g.fillStyle = '#6b5a48'; g.fillRect(36, 40, 56, 42); g.fillStyle = '#2a211a'; g.beginPath(); g.arc(64, 62, 15, 0, 7); g.fill(); g.beginPath(); g.moveTo(50, 54); g.lineTo(54, 40); g.lineTo(62, 50); g.moveTo(78, 54); g.lineTo(74, 40); g.lineTo(66, 50); g.fill(); }, () => letra('GATO NEGRO', 98, 19, '#1b1b1b')]); afi(7, '#1f5f74', [() => letra('CERRO', 34, 34, '#f0c04a'), () => letra('ABAJO', 64, 34, '#f0c04a'), () => letra('carretones y bicis', 92, 15, '#f3efe2')]);
  cas(8, () => { g.fillStyle = '#f2c21a'; g.fillRect(4, 34, 120, 60); letra('SE VENDE', 56, 28, '#15151a'); letra('trato directo', 80, 15, '#15151a'); }); cas(9, () => { g.fillStyle = '#f3efe2'; g.beginPath(); g.arc(64, 64, 56, 0, 7); g.fill(); letra('PUERTO', 48, 28, '#1f4f94'); letra('★ ★ ★', 72, 24, '#b8322a'); letra('DE CERROS', 92, 17, '#1f4f94'); }); mete(13);
  T.wrapS = T.wrapT = THREE.ClampToEdgeWrapping; T.needsUpdate = true; U.tM.value = T;
}
// letreros con los nombres de esta bajada: 8 por capa. l: [[texto, esPasaje]]
export function pintarCalles(l) {
  const px = 512, T = U.tM.value, cv = document.createElement('canvas'); cv.width = cv.height = px; const g = cv.getContext('2d', { willReadFrequently: true });
  for (let k = 0; k < 3; k++) { l.slice(k * 8, k * 8 + 8).forEach(([t, p], i) => { const y = i * 64; g.fillStyle = p ? '#17559a' : '#f3efe2'; g.fillRect(0, y, 512, 64); g.strokeStyle = p ? '#f3efe2' : '#1c1c1e'; g.lineWidth = 3; g.strokeRect(5, y + 5, 502, 54); g.fillStyle = p ? '#fbf8ee' : '#1c1c1e'; g.font = '700 40px "Barlow Condensed", "Arial Narrow", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 256, y + 34, 470); if (p) for (let j = 0; j < 2; j++) { g.fillStyle = '#e8b53a'; g.fillRect(j ? 488 : 12, y + 26, 12, 12); } }); T.image.data.set(g.getImageData(0, 0, px, px).data, (9 + k) * px * px * 4); }
  T.needsUpdate = true;
}
const VERT_P = `attribute vec4 aC; attribute vec4 aL; varying vec4 vC; varying vec2 vU; flat varying int vCapa; varying vec3 vPW; varying vec3 vNW; varying vec2 vQ; flat varying vec2 vD; uniform float uT; uniform float uViento;\n#ifdef INST_COLOR\nattribute vec3 aTinte;\n#endif\n`;
const FRAG_P = `precision highp sampler2DArray; uniform sampler2DArray tC; uniform sampler2DArray tN; uniform sampler2DArray tM; uniform float uT; uniform float uMojado; uniform float uLuces; varying vec4 vC; varying vec2 vU; flat varying int vCapa; varying vec3 vPW; varying vec3 vNW; varying vec2 vQ; flat varying vec2 vD; uniform float eBor; uniform float eCal; uniform float ePin; uniform float eVen; uniform float eTra; uniform vec3 uSol; vec3 gBi=vec3(0.); float gH=0.; float gTr=0.; float mug=0.;
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float rr(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
// cuánto le falta al punto para llegar al canto de su caja, en metros, y hacia dónde queda ese canto
float canto(vec3 vp){ vec2 a=dFdx(vQ),b=dFdy(vQ); float dt=a.x*b.y-b.x*a.y; if(eBor<.5||abs(dt)<1e-12) return 9.; vec3 p1=dFdx(vp),p2=dFdy(vp); vec3 ex=(p1*b.y-p2*a.y)/dt,ey=(p2*a.x-p1*b.x)/dt; float hx=length(ex),hy=length(ey); if(max(hx,hy)>6.) return 9.; float rb=min(.026,min(hx,hy)*.42),dx=(1.-abs(vQ.x))*hx,dy=(1.-abs(vQ.y))*hy; float fi=1.-smoothstep(rb*.6,rb*2.2,max(length(p1),length(p2))); vec2 t=clamp(1.-vec2(dx,dy)/rb,0.,1.); t*=t*fi; gBi=ex/hx*sign(vQ.x)*t.x+ey/hy*sign(vQ.y)*t.y; return fi>.05?min(dx,dy):9.; }
// pieza detrás del vidrio: el rayo de la vista choca con un cuarto imaginario, sin geometría extra
vec3 pieza(vec2 uv,float id,float an,vec3 V,vec3 N,float luz,out float cor){ float a=fract(id*7.13),b=fract(id*13.7),c=fract(id*3.37); vec3 T=normalize(cross(vec3(0.,1.,0.),N)); vec3 d=vec3(dot(V,T),V.y,max(.04,-dot(V,N))); vec3 o=vec3(uv.x-an*.5+(a-.5)*1.2,min(uv.y-.02,1.7),0.); o.x=clamp(o.x,-1.7,1.7); vec3 mx=vec3(1.75,1.78,2.7+b*1.6),mn=vec3(-1.75,-.92,0.); vec3 t3=(mix(mn,mx,step(0.,d))-o)/(d+step(abs(d),vec3(1e-4))*1e-4); float t=min(t3.x,min(t3.y,t3.z)); vec3 p=o+d*t;
 vec3 mu=mix(mix(vec3(.72,.62,.42),vec3(.36,.52,.5),step(.35,a)),vec3(.66,.4,.36),step(.7,a)); vec3 col; 
 if(t==t3.y) col=d.y<0.?vec3(.3,.17,.09)*(.75+.35*hh(vec2(floor(p.x*7.),1.)))*(1.-.35*step(.94,fract(p.x*7.))):vec3(.7,.68,.62);
 else if(t==t3.z){ col=mu; vec2 q=p.xy-vec2((b-.5)*1.6,.62); vec2 m=abs(q)-vec2(.34,.26); float e=max(m.x,m.y); if(e<.05) col=vec3(.14,.08,.04); if(e<0.) col=mix(vec3(.2,.4,.52),vec3(.75,.5,.2),smoothstep(-.06,.05,q.y+.08*sin(q.x*14.+c*9.))); vec2 pu=abs(p.xy-vec2((c-.5)*2.6+(b>.5?-.9:.9),-.02))-vec2(.42,.92); if(max(pu.x,pu.y)<0.) col=vec3(.24,.13,.07)*(max(pu.x,pu.y)>-.05?1.5:1.); }
 else { col=mu*.84; float rep=abs(fract(p.y*1.9+.2)-.5); if(b>.45&&p.y>-.3&&p.z>.7&&p.z<2.2) col=rep<.05?vec3(.2,.11,.06):mix(col,vec3(hh(vec2(floor(p.z*13.),floor(p.y*1.9+.2))),hh(vec2(floor(p.z*13.),7.)),.25)*.6,step(rep,.36)*step(.18,hh(vec2(floor(p.z*13.),3.)))); }
 if(p.y<-.72&&t!=t3.y) col=vec3(.62,.58,.5); float L=mix(.10,.62,exp(-p.z*.85));
 float zf=1.15+c*.8,tf=zf/d.z; if(tf<t){ vec2 q=o.xy+d.xy*tf-vec2((a-.5)*1.4,0.); float si=max(abs(q.x)-.62,abs(q.y+.62)-.3+.05*q.x*q.x); float br=max(abs(abs(q.x)-.62)-.1,abs(q.y+.6)-.4); if(b<.6&&min(si,br)<0.){ col=mix(vec3(.4,.13,.1),vec3(.16,.27,.33),step(.3,b))*(1.-.3*step(-.03,si)); L*=1.1; p.z=zf; } vec2 l=q-vec2(.95,.25); float pan=max(abs(l.x)-.17+.35*(l.y-.02),abs(l.y)-.13); if(c>.35&&(pan<0.||(abs(l.x)<.014&&l.y<0.))){ col=pan<0.?vec3(1.25,1.05,.7):vec3(.1); if(pan<0.) L=max(L,.4)+luz*1.6; } }
 float dl=length(p-vec3(0.,1.45,1.5)); vec3 r=col*L*(1.-luz*.85)*.62+col*vec3(1.,.63,.31)*luz*step(.42,fract(id*5.77))*1.9/(.55+dl*dl*.7);
 cor=0.; float x=abs(uv.x/an-.5)*2.,ab=mix(.62,.95,c); if(a>.24&&x>ab-.06*uv.y){ float pl=.5+.5*sin(uv.x*70.+2.*sin(uv.y*3.)); vec3 k=mix(vec3(.75,.7,.58),mix(vec3(.55,.2,.14),vec3(.24,.4,.44),step(.5,b)),step(.55,c)); r=k*(.3+.4*pl)*(.36*(1.-luz*.8)+luz*vec3(1.,.55,.24)*step(.42,fract(id*5.77))*.7); cor=1.; } else if(a<.2&&uv.y<.8+.5*b){ float en=.55+.25*sin(uv.x*48.)+.2*step(.5,fract(uv.y*14.))*step(.5,fract(uv.x*14.)); r=mix(r,vec3(.62,.6,.54)*(.42*(1.-luz*.8)+luz*.35)*en,.72); cor=.7; } return clamp(r,vec3(0.),vec3(6.)); }`;
// Laca, vidrio y cromo de los vehículos: reflejan el cielo de verdad y una calle con casas que va corriendo por la carrocería al moverse
const BRILLO = `
 if(vCapa>=27&&vCapa<=29||vCapa==22){ vec3 Vw=inverseTransformDirection(-normalize(vViewPosition),viewMatrix),Nw=inverseTransformDirection(normal,viewMatrix); if(vCapa==28) Nw=normalize(Nw+.006*vec3(rr(vU*60.)-.5,rr(vU*60.+9.)-.5,0.)); vec3 Rw=reflect(Vw,Nw); float F=(vCapa==28?.085:.045)+.915*pow(1.-max(0.,dot(-Vw,Nw)),5.); vec3 re=reflejo(Rw,vPW);
  if(vCapa==28) reflectedLight.indirectSpecular=re*F*1.25*(1.-clamp(mug*1.15,0.,.92))*mix(.4,1.,ao);
  else if(vCapa==29) reflectedLight.indirectSpecular=re*vC.rgb*1.05;
  else if(vCapa==22) reflectedLight.indirectSpecular=re*F;
  else { vec3 sr=re*(F*1.15+.03); if(vC.b>.2){ vec3 dx=dFdx(vPW),dy=dFdy(vPW); float vx=dFdx(vU.y),vy=dFdy(vU.y),de=dFdx(vU.x)*vy-dFdy(vU.x)*vx; vec3 T=normalize((dx*vy-dy*vx)*sign(de)+vec3(1e-6)); float W=vC.r*4.; vec2 bo=min(vU*vec2(1.,1.),vec2(W,1.)-vU); float fr=smoothstep(.0,.012,bo.x)*smoothstep(0.,.03,bo.y); vec3 lu=cieloEn(normalize(vec3(Vw.x,.3,Vw.z)),.6)+vec3(.5,.3,.12)*uLuces*.25; float pol=.03*rr(vU*vec2(7.,5.)); sr+=(dentro(vU,W,vC.g,Vw,normalize(vNW),T,lu)*.75+lu*pol)*fr*(1.-F)*(vC.g>.3&&vC.g<.7?mix(1.,.25,smoothstep(.84,.9,vU.y)):1.); } reflectedLight.indirectSpecular=sr; } }`;
const LACA = `
vec3 cieloEn(vec3 d,float ru){
#ifdef USE_ENVMAP
 return textureCubeUV(envMap,envMapRotation*d,ru).rgb*envMapIntensity;
#else
 return vec3(.4);
#endif
}
vec3 reflejo(vec3 R,vec3 po){ float az=atan(R.z,R.x)*2.8648+dot(po.xz,vec2(.11,.09)),h=.13+.2*hh(vec2(floor(az),3.)),n=hh(vec2(floor(az),11.)); vec3 am=cieloEn(vec3(R.x,.35,R.z),.7); vec3 cas=mix(vec3(.5,.44,.36),mix(vec3(.42,.16,.1),vec3(.14,.3,.36),step(.6,n)),step(.35,n))*am*(.5+.35*hh(vec2(floor(az),7.)));
 float fx=fract(az*3.),fy=fract(R.y*13.); cas*=1.-.72*step(.32,fx)*step(fx,.7)*step(.35,fy)*step(fy,.8)*step(.02,R.y); cas+=vec3(1.,.55,.2)*uLuces*.6*step(.32,fx)*step(fx,.7)*step(.35,fy)*step(fy,.8)*step(.5,hh(floor(vec2(az*3.,R.y*13.))));
 vec3 sue=am*(.17+.07*rr(po.xz*1.3+R.xz/max(.12,-R.y)*1.5)); float w=max(.012,fwidth(R.y)*1.2); vec3 c=mix(cas,cieloEn(R,.06),smoothstep(h-w,h+w,R.y)); return mix(sue,c,smoothstep(-.05-w,-.02+w,R.y)); }
vec3 dentro(vec2 u,float W,float k,vec3 V,vec3 N,vec3 T,vec3 luz){ // asientos, cabeceras, volante y pasajeros vistos a través del vidrio
 float d=max(.3,-dot(V,N)); vec2 q=u+vec2(dot(V,T),V.y/.45)*(.34/d); vec3 c=luz*mix(.13,.62,smoothstep(.12,.34,q.y)*smoothstep(1.02,.8,q.y)); float mi=step(.7,k),fr=step(.3,k)*(1.-mi),x,a;
 if(mi>.5){ float p=q.x/.82,i=floor(p); x=(fract(p)-.5)*.82; float s=max(abs(x)-.17,q.y-.42); a=smoothstep(.012,-.012,s); c=mix(c,luz*vec3(.05,.07,.13),a); if(hh(vec2(i,floor(W*31.)))>.42){ vec2 g=vec2(x-.02,(q.y-.56)*.75); float cb=length(g*vec2(1.,.8))-.085,cu=max(abs(x)-.2+.25*(q.y-.4),q.y-.45); c=mix(c,luz*mix(vec3(.3,.1,.08),vec3(.08,.16,.24),step(.5,hh(vec2(i,5.)))),smoothstep(.012,-.012,cu)); c=mix(c,luz*vec3(.2,.13,.09),smoothstep(.01,-.01,cb)); } }
 else { for(int j=0;j<2;j++){ x=q.x-W*(fr>.5?(j==0?.27:.73):(j==0?.36:.95)); float s=max(abs(x)-(fr>.5?.2:.075)+.05*q.y,q.y-.44),h=length(max(abs(vec2(x,(q.y-.6)*.45))-vec2(fr>.5?.075:.03,.03),0.))-.03; a=smoothstep(.012,-.012,min(s,h)); c=mix(c,luz*vec3(.035,.034,.036),a); }
  if(fr>.5){ vec2 g=vec2(u.x+dot(V,T)*.12/d-W*.7,(u.y+V.y*.27/d-.1)*.5); float an=abs(length(g*vec2(1.,1.25))-.15)-.011; c=mix(c,luz*.03,smoothstep(.006,-.006,an)); c=mix(c,luz*.05,smoothstep(.13,.08,u.y)); } }
 return c*vec3(.86,1.,.95); }`;
export function vestir(mat, csm, o = {}) {
  mat.defines = mat.defines || {}; if (csm) csm.setupMaterial(mat); const previo = csm ? mat.onBeforeCompile : null; if (o.tinte) mat.defines.INST_COLOR = 1; if (o.local) mat.defines.LOCAL = 1;
  mat.onBeforeCompile = (s, r) => {
    if (previo) previo(s, r); for (const k in U) s.uniforms[k] = U[k];
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + VERT_P)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
 vC=vec4(aC.rgb*aC.rgb*2.,aC.a); vU=uv; vCapa=int(aL.x+.5); vD=aL.zw; vQ=vec2(0.); if(vCapa!=20&&aL.z>.5){ float e=aL.z; vQ=vec2(e>1.5&&e<3.5?1.:-1.,e>2.5?1.:-1.); }
 #ifdef INST_COLOR
 if(aL.y>1.5) vC.rgb*=aTinte;
 #endif
 if(vCapa==24||vCapa==25){ float am=aL.y/255.; vec3 q=transformed; transformed+=vec3(sin(uT*2.1+q.x*1.7+q.z*1.3)+.5*sin(uT*5.3+q.y*3.),.25*sin(uT*3.1+q.x*2.),cos(uT*1.7+q.z*1.9))*am*uViento*(vCapa==24?.16:.22); }
 vec4 pw4=vec4(transformed,1.); vec3 nw=objectNormal;
 #ifdef USE_INSTANCING
 pw4=instanceMatrix*pw4; nw=mat3(instanceMatrix)*nw;
 #endif
 #ifdef LOCAL
 vPW=position*1.9; vNW=normalize(nw)*vec3(1.,.4,1.);
 #else
 vPW=(modelMatrix*pw4).xyz; vNW=normalize(mat3(modelMatrix)*nw);
 #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_P).replace('#include <lights_physical_pars_fragment>', '#include <lights_physical_pars_fragment>\n' + LACA)
      .replace('#include <map_fragment>', `
 vec2 gx=dFdx(vU),gy=dFdy(vU); float rug=.8,met=0.,ao=vC.a; vec3 nt=vec3(0.,0.,1.); vec3 lum=vec3(0.); vec3 alb=vC.rgb; float capaF=float(vCapa); float can=canto(-vViewPosition);
 if(vCapa<19){ vec4 c=textureGrad(tC,vec3(vU,capaF),gx,gy); vec4 n=textureGrad(tN,vec3(vU,capaF),gx,gy); alb*=c.rgb; nt.xy=n.xy*2.-1.; nt.z=sqrt(max(.05,1.-dot(nt.xy,nt.xy))); rug=n.b;
  float man=rr(vPW.xz*.35+vPW.y*.21)*.6+rr(vPW.xz*1.7+vPW.yy*vec2(.9,1.3))*.4; alb*=mix(.74,1.14,man);
  if(abs(vNW.y)<.5){ float ch=rr(vec2((vPW.x+vPW.z)*3.1,vPW.y*.22)); alb*=mix(vec3(1.),vec3(.62,.57,.5),smoothstep(.55,.95,ch)*.3*rr(vPW.xz*.7+vPW.yy*.6)); if(vCapa==4){ float ox=smoothstep(.62,.9,rr(vec2((vPW.x+vPW.z)*1.3,vPW.y*.6))*.7+(1.-ao)*.5); alb=mix(alb,vec3(.23,.085,.03)*(.6+c.r),ox*.8); rug=mix(rug*.9,.9,ox);} }
  if(vCapa==5||vCapa==16){met=.55;}
  #ifndef LOCAL
  if(ePin>.5&&(vCapa==4||vCapa==8||vCapa==10)&&abs(vNW.y)<.4&&vViewPosition.z<75.){ // pintura que se descascara por capas
   vec2 tg=normalize(vec2(-vNW.z,vNW.x)+1e-5),w=vec2(dot(vPW.xz,tg),vPW.y); float zo=smoothstep(.42,.78,rr(w*vec2(.31,.24)+23.)),n=rr(w*vec2(1.5,1.15))*.46+rr(w*4.6+3.)*.32+rr(w*15.)*.22,um=.74-.2*zo-.16*(1.-ao),an=max(.008,fwidth(n));
   float vj=smoothstep(um-.052,um-.052+an,n),pe=smoothstep(um,um+an,n); vec3 viejo=mix(vec3(.74,.7,.58),mix(vec3(.34,.5,.48),vec3(.62,.38,.3),step(.5,hh(floor(w*.12)))),.45)*(.55+c.g*.6),base=vCapa==4?mix(vec3(.33,.345,.35),vec3(.24,.095,.035),smoothstep(.35,.62,rr(w*vec2(5.,2.))))*(.55+c.r*.7):vCapa==8?mix(vec3(.4,.36,.31),vec3(.36,.2,.13),smoothstep(.5,.6,rr(w*2.2+9.)))*(.6+c.r*.6):vec3(.31,.25,.19)*(.45+c.r)*(.75+.4*rr(w*vec2(2.,46.)));
   alb=mix(alb,viejo,vj*.85); alb=mix(alb,base,pe); alb*=1.-.4*(smoothstep(um-.02,um,n)*(1.-pe)); rug=mix(rug,.9,pe); gH=-(vj*.35+pe)*.0045; }
  #endif
  if(eCal>.5&&vCapa==0&&vNW.y>.6){ float ac=smoothstep(.68,.86,rr(vPW.xz*.62+41.))*(.4+.6*rr(vPW.xz*4.3)); alb*=1.-.42*ac; rug=mix(rug,.42,ac*.7); } // manchas de aceite
 } else if(vCapa>=30){ vec4 c=textureGrad(tM,vec3(vU,float(vCapa-30)),gx,gy); if(c.a<.4) discard; alb*=c.rgb; rug=.82; alb*=.75+.35*rr(vPW.xy*6.+vPW.zz*5.);
  if(vCapa==43&&eCal<.5) discard; if(eCal>.5){ vec2 q=vU*vec2(1.,vCapa>=39&&vCapa<43||vCapa==36?1.:1.); float g=rr(q*7.)*.3+rr(q*31.)*.4+rr(q*83.)*.3,um=vCapa==43?.66:vCapa<36?.68:.72;
  #ifdef LOCAL
   um=.72;
  #endif
   float s=smoothstep(um,um+.03,g); vec3 fo=vCapa>=39&&vCapa<43||vCapa==36?mix(vec3(.2,.09,.04),vec3(.36,.34,.32),rr(q*50.)):vec3(.42,.39,.34); alb=mix(alb*mix(vec3(1.),vec3(1.06,1.02,.92)*(.82+.3*rr(q*vec2(26.,2.))),.7),fo,s*.9); gH=-s*.002; } }
 else if(vCapa==20&&eVen>.5&&vD.x>.5&&vViewPosition.z<60.){ rug=.06; float cor; alb=vec3(.012,.014,.016); lum=pieza(vU,vD.x/255.,max(.3,vD.y*.02),normalize(vPW-cameraPosition),normalize(vNW),uLuces,cor); }
 else if(vCapa==20){ rug=.07; float vent=hh(floor(vPW.xz*.37)+floor(vPW.y*.4)); float plg=sin((vPW.x+vPW.z)*38.+sin(vPW.y*3.)*1.5)*.5+.5; vec3 cort=mix(vec3(.42,.38,.31),vec3(.3,.12,.09),step(.8,fract(vent*17.)))*(.45+.4*plg); alb=mix(vec3(.016,.02,.024),cort,step(.42,fract(vent*7.))*.8); lum=vec3(1.,.5,.17)*(.25+cort*1.6)*step(.5,vent)*uLuces*(.35+.75*vent)*1.7; }
 else if(vCapa==21){ rug=.38; met=1.; } else if(vCapa==22){ lum=alb*uLuces*14.; rug=.3; vec2 q=fract(vPW.xy*vec2(34.,34.)+vPW.zz*34.)-.5; alb*=.42+.75*smoothstep(.5,.05,length(q)); } else if(vCapa==23){ rug=.75; }
 else if(vCapa==24||vCapa==25){ rug=.95; alb*=.85+.3*rr(vPW.xy*9.); if(vCapa==25) alb*=.6+.8*hh(floor(vU*7.)); }
 else if(vCapa==26){ vec2 q=vU*vec2(3.,1.); vec2 f=fract(q); float niv=min(1.,length(fwidth(q))*1.2); float w=step(.28,f.x)*step(f.x,.72)*step(.3,f.y)*step(f.y,.78); float mar=step(.2,f.x)*step(f.x,.8)*step(.22,f.y)*step(f.y,.86); if(vNW.y>.1){w=0.;mar=0.;float ht=hh(floor(vPW.xz*.13)); alb=mix(vec3(.17,.065,.035),vec3(.2,.205,.215),smoothstep(.36,.62,ht*.6+rr(vPW.xz*.5)*.4)); alb*=.86+.14*sin((vPW.x+vPW.z)*9.)*(1.-smoothstep(40.,120.,vViewPosition.z)); } float pr=hh(floor(q)+floor(vPW.xz*.2)); alb*=.8+.3*rr(vPW.xz*.8+vPW.yy); if(vNW.y<=.1) alb=mix(vec3(dot(alb,vec3(.33))),alb,.78)*(.72+.22*smoothstep(0.,.5,f.y)); alb=mix(alb,vec3(.6),mar*(1.-niv)*.8); alb=mix(alb,vec3(.03,.04,.05),w*mix(1.,.55,niv)); rug=mix(.85,.12,w*(1.-niv)); lum=vec3(1.,.5,.18)*w*step(.55,pr)*uLuces*1.5; }
 else if(vCapa==27){ rug=.05; alb=vec3(.004); }
 else if(vCapa==28){ vec3 pv=vPW-cameraPosition; float dc=length(pv); mug=smoothstep(.62,.1,vU.y+.35*rr(vU*vec2(4.,7.))-.1)*.6+.07*rr(vU*vec2(9.,3.)); float es=smoothstep(.6,.95,rr(vec2(vU.x*9.,vU.y*.8)))*step(abs(vNW.y),.6)*smoothstep(1.,.45,vU.y)*.22; mug+=es;
  float nv=abs(dot(normalize(pv),normalize(vNW))),fl=smoothstep(7.,2.,dc)*(hh(floor(vU*420.))-.5); alb*=mix(.72,1.12,nv)*(1.+.28*fl); // pintura metalizada
  float sol=smoothstep(.75,.97,vNW.y)*smoothstep(.5,.8,rr(vU*2.3+5.)); alb=mix(alb,vec3(dot(alb,vec3(.33)))*1.1+.02,sol*.25); rug=mix(.27,.85,clamp(mug*1.2,0.,1.)); alb=mix(alb,vec3(.2,.17,.13),mug*.75);
  float ox=smoothstep(.86,.91,rr(vU*vec2(13.,15.))*.62+rr(vU*37.)*.38+.16*smoothstep(.52,.25,vU.y)); alb=mix(alb,vec3(.16,.06,.025),ox*.85); mug=max(mug,ox); gH=-ox*.0008; } // barro en los bajos, chorreado y picadas de óxido
 else if(vCapa==29){ rug=.14; met=1.; }
 else { rug=.52; alb*=.9+.16*rr(vPW.xy*2.3+vPW.zz*1.7); }
 if(can<.03&&eCal>.5&&(vCapa==19||(vCapa>=10&&vCapa<=12))){ float g=rr(vPW.xz*5.3+vPW.yy*4.1)*.62+rr(vPW.xz*27.+vPW.yy*23.)*.38; float s=smoothstep(.7,.74,g+.1*(1.-can/.03)); alb=mix(alb,vCapa==19?vec3(.33,.28,.22):alb*1.5+.03,s*.75); } // cantos gastados
 if(uMojado>0.&&vNW.y>.55){ float ch=smoothstep(.45,.62,rr(vPW.xz*.55)*.7+rr(vPW.xz*2.3)*.3)*uMojado; alb*=mix(1.,.55,uMojado*.8); rug=mix(rug*mix(1.,.5,uMojado),.04,ch); nt=normalize(mix(nt,vec3(0,0,1),ch*.93)); }
 diffuseColor.rgb*=alb;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=rug;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=met;')
      .replace('#include <normal_fragment_maps>', `if(vCapa<19){ vec3 e1=dFdx(-vViewPosition),e2=dFdy(-vViewPosition); vec3 pq=cross(e2,normal),pp=cross(normal,e1); vec3 Tt=pq*gx.x+pp*gy.x,Bb=pq*gx.y+pp*gy.y; float iv=inversesqrt(max(max(dot(Tt,Tt),dot(Bb,Bb)),1e-20)); float lej=1.-smoothstep(25.,90.,vViewPosition.z)*.7; normal=normalize(Tt*iv*nt.x*lej*faceDirection+Bb*iv*nt.y*lej*faceDirection+normal*nt.z);} else if(vCapa==25){ normal=normalize(normal+(vec3(hh(floor(vU*7.)),hh(floor(vU*7.)+3.),hh(floor(vU*7.)+7.))-.5)*1.1); }
 normal=normalize(normal+gBi*1.15); if(gH!=0.||ePin>.5){ vec3 s1=dFdx(-vViewPosition),s2=dFdy(-vViewPosition),r1=cross(s2,normal),r2=cross(normal,s1); float de=dot(s1,r1),lj=1.-smoothstep(8.,30.,vViewPosition.z); vec3 gr=sign(de)*(dFdx(gH)*r1+dFdy(gH)*r2); normal=normalize(abs(de)*normal-gr*lj+normal*1e-9); }
 if(eTra>.5&&(vCapa==24||vCapa==25)){ vec3 sv=normalize((viewMatrix*vec4(uSol,0.)).xyz); if(dot(normal,sv)<0.){ normal=-normal; gTr=1.; } }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=lum;')
      .replace('#include <aomap_fragment>', 'if(gTr>.5){ vec3 ti=diffuseColor.rgb/max(.02,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))); reflectedLight.directDiffuse*=(vCapa==25?1.05:.72)*mix(vec3(1.),ti*ti,.7); reflectedLight.directSpecular*=0.; } reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=ao*ao; reflectedLight.directDiffuse*=mix(1.,ao,.35);' + BRILLO);
    if (o.extra) o.extra(s);
  };
  mat.customProgramCacheKey = () => 'mundo' + (o.clave || '') + (o.tinte ? 't' : '') + (o.local ? 'l' : ''); return mat;
}
export const crearMat = (csm, o = {}) => vestir(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0, side: o.doble ? THREE.DoubleSide : THREE.FrontSide }), csm, o);

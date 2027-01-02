// Abre CerroAbajo.exe en un Windows de verdad y lo usa como una persona: entrada, menú, F11, carrera, salir y volver a abrir.
// node prueba.cjs ruta\CerroAbajo.exe carpeta-de-fotos   (necesita playwright-core)
const { chromium } = require('playwright-core'), { spawn, execFileSync } = require('child_process'), fs = require('fs'), path = require('path');
const [, , exe, fotos] = process.argv; fs.mkdirSync(fotos, { recursive: true });
const espera = ms => new Promise(r => setTimeout(r, ms)), fallas = [], t0 = Date.now();
const di = (...a) => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's', ...a), ve = (ok, t) => { di(ok ? 'bien ' : 'FALLA', t); if (!ok) fallas.push(t); };
const ojo = (p, n) => p.screenshot({ path: path.join(fotos, n + '.png'), timeout: 60000 }).catch(e => di('sin foto', n, e.message.split('\n')[0]));
async function abre() {
  const h = spawn(exe, [], { env: { ...process.env, CERROABAJO_ARGS: '--remote-debugging-port=9222 --enable-unsafe-swiftshader --ignore-gpu-blocklist' } });
  h.fin = new Promise(r => h.on('exit', c => r(c)));
  let b; for (let i = 0; i < 50 && !b; i++) { await espera(500); b = await chromium.connectOverCDP('http://127.0.0.1:9222').catch(() => null); }
  if (!b) { // qué se ve y qué quedó corriendo
    const ps = c => { try { return execFileSync('powershell', ['-NoProfile', '-Command', c], { encoding: 'utf8', timeout: 30000 }); } catch (e) { return e.message; } };
    di('código de salida:', h.exitCode); console.log(ps("Get-CimInstance Win32_Process | ? { $_.Name -match 'webview2|CerroAbajo' } | % { $_.CommandLine.Substring(0, [Math]::Min(600, $_.CommandLine.Length)) }"));
    ps(`Add-Type -A System.Windows.Forms,System.Drawing; $b=[Windows.Forms.Screen]::PrimaryScreen.Bounds; $i=New-Object Drawing.Bitmap $b.Width,$b.Height; [Drawing.Graphics]::FromImage($i).CopyFromScreen(0,0,0,0,$i.Size); $i.Save('${path.resolve(fotos, 'escritorio.png')}')`);
    throw Error('la ventana no abrió');
  }
  let p; for (let i = 0; i < 40 && !p; i++) { p = b.contexts()[0].pages().find(x => /wails/.test(x.url())); if (!p) await espera(250); }
  p.on('pageerror', e => ve(false, 'error en la página: ' + e.message)); p.on('console', m => m.type() === 'error' && ve(false, 'consola: ' + m.text() + ' ' + m.location().url));
  p.on('request', r => { if (!/^(https?:\/\/wails\.localhost|data:|blob:)/.test(r.url())) ve(false, 'pide algo de afuera: ' + r.url()); });
  p.on('response', r => r.status() >= 400 && ve(false, r.status() + ' ' + r.url()));
  return { h, b, p };
}
const donde = p => p.evaluate(() => document.body.dataset.p);
async function alMenu(p) { for (let i = 0; i < 90; i++) { if (await donde(p) === 'menu') return true; const s = p.locator('#csalta'); if (await s.isVisible().catch(() => false)) { if (i < 90) await ojo(p, 'entrada'); await s.click({ timeout: 2000 }).catch(() => { }); } await espera(1000); } return false; }
async function sale(a) { await a.p.evaluate(() => { document.getElementById('bsalir').click(); }).catch(() => { }); const c = await Promise.race([a.h.fin, espera(15000).then(() => 'colgado')]); ve(c === 0, 'se cierra con Salir (código ' + c + ')'); await a.b.close().catch(() => { }); await espera(3000); }
(async () => {
  let a = await abre(), { p } = a; di(p.url(), await p.evaluate(() => navigator.userAgent));
  ve(await alMenu(p), 'llega al menú'); await ojo(p, 'menu');
  const ta = () => p.evaluate(() => window.runtime.WindowIsFullscreen());
  ve(await ta(), 'parte en pantalla completa');
  await p.keyboard.press('F11'); await espera(1500); ve(!await ta(), 'F11 pasa a ventana');
  await p.keyboard.press('F11'); await espera(1500); ve(await ta(), 'F11 vuelve a completa');
  di('video:', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), e = g && g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'sin webgl2'; }));
  await p.click('[data-ir="armar:carrera"]', { timeout: 60000 }); await espera(1500); await ojo(p, 'armar');
  await p.click('#bcorrer', { timeout: 60000 });
  for (let i = 0; i < 90 && await donde(p) !== 'hud'; i++) await espera(1000);
  ve(await donde(p) === 'hud', 'empieza la carrera'); await p.keyboard.down('KeyW'); await espera(25000); await p.keyboard.up('KeyW'); await ojo(p, 'carrera');
  const antes = await p.evaluate(() => JSON.stringify(localStorage)); ve(antes.length > 10, 'guarda el avance (' + antes.length + ' letras)');
  await sale(a);
  a = await abre(); ({ p } = a); ve(await alMenu(p), 'abre por segunda vez');
  const claves = s => Object.keys(JSON.parse(s)).sort().join(); const des = await p.evaluate(() => JSON.stringify(localStorage));
  ve(claves(antes) === claves(des) && des.length > 10, 'conserva el avance: ' + claves(des));
  // una bajada entera hasta la meta, paso a paso: en este equipo sin tarjeta de video, a tiempo real no se alcanza
  await p.goto('http://wails.localhost/?prueba'); await p.waitForFunction('window.CerroAbajo&&CerroAbajo.J.listo', null, { timeout: 90000 });
  const c = await p.evaluate(async () => { const A = CerroAbajo, J = A.J; J.manual = 1; J.manoTest = .9; await J.correr({ seed: 7, dif: 'suave', hora: 'tarde', veh: 'carreton', modo: 'carrera' }); J.auto = 1; let k = 0, v = 0; const t = Date.now(); while (J.estado !== 'llegada' && k < 15500 && Date.now() - t < 150000) { A.paso(1 / 60); k++; v = Math.max(v, J.jug.v || 0); } return { estado: J.estado, segundos: Math.round(k / 60), punta: Math.round(v * 3.6) }; });
  ve(c.estado === 'llegada', 'corre una bajada completa: ' + JSON.stringify(c)); await sale(a);
})().catch(e => { ve(false, e.message); }).finally(() => {
  try { execFileSync('taskkill', ['/f', '/im', path.basename(exe)], { stdio: 'ignore' }); } catch (e) { }
  console.log(fallas.length ? 'CON FALLAS:\n' + fallas.join('\n') : 'todo bien'); process.exit(fallas.length ? 1 : 0);
});

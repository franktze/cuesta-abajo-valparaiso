// Solo en la aplicación de Windows: pantalla completa (F11 o Alt+Enter) y botones en el menú.
const rt = window.runtime;
const pantalla = async () => { if (await rt.WindowIsFullscreen()) rt.WindowUnfullscreen(); else rt.WindowFullscreen(); };
addEventListener('keydown', e => { if (e.repeat || !(e.code === 'F11' || (e.altKey && e.code === 'Enter'))) return; e.preventDefault(); e.stopImmediatePropagation(); pantalla(); }, true);
const pie = document.querySelector('#menu footer');
for (const [id, t, f] of [['bpant', 'Ventana o completa', pantalla], ['bsalir', 'Salir', () => rt.Quit()]]) {
  const b = document.createElement('button'); b.className = 'tx'; b.id = id; b.textContent = t; b.onclick = () => { b.blur(); f(); }; pie.append(b);
}

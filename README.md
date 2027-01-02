# Cuesta Abajo Valparaíso 3D

Descenso urbano en 3D y en primera persona por los cerros de Valparaíso, en bici de descenso o carretón de rodamientos, contra cinco rivales.

## Otras versiones en este repositorio
- **Cerro Abajo en Carretón** (la más nueva y realista: carretón, bici, rollers y patineta): https://franktze.github.io/cuesta-abajo-valparaiso/carreton/ · carpeta `docs/carreton/`. En el celular se juega en horizontal, inclinando el teléfono para doblar. La base para hacer la app está en `app-carreton/`.
- **Aplicación para Windows** del carretón (un solo .exe, sin internet): carpeta `app-windows/`.
- Versión Godot: https://franktze.github.io/cuesta-abajo-valparaiso/godot/ · carpeta `docs/godot/`.

## Cómo jugar
- Abre `index.html` en Chrome, Edge, Firefox o Safari (funciona con doble clic, sin servidor ni internet).
- Online: https://franktze.github.io/cuesta-abajo-valparaiso/ (GitHub Pages, carpeta `docs/`).
- Teclado: ← → (o A D) doblar y girar en el aire · Espacio/↓ freno (en el aire: mortal hacia atrás) · ↑/W/Z salto · X agarre (superman / sin manos) · C cámara · P/Esc pausa · M sonido.
- Celular (horizontal): inclina el teléfono como volante para doblar y girar en el aire; toca la mitad derecha para saltar (mantén en el aire = agarre) y mantén la mitad izquierda para frenar (en el aire = mortal). En el menú se puede cambiar a botones o invertir la inclinación; en la pausa, "Centrar inclinación".

## Como app en el celular (PWA)
- Sube la carpeta a un hosting con https (GitHub Pages, Netlify, etc.) y ábrela en el celular: Chrome ofrece "Instalar app" (en iPhone: Compartir → Agregar a inicio).
- Se abre a pantalla completa y en horizontal, y queda guardada para jugar sin internet (manifest.webmanifest + sw.js).
- Dentro del visor de Claude (Artifact) la inclinación y la instalación no están disponibles porque el visor las bloquea; ahí se juega con los botones.

## Qué hay
- Bajadas generadas al azar en cada partida (Suave, Brava o Extrema), con nombres inventados; se puede repetir la última. Tramos empinados de hasta ~40%.
- Inclinación tipo moto de carrera en curvas y peraltes (la cámara y los corredores se tumban).
- Rampa de salida de madera, tierra, escaleras de baranda azul con peldaños amarillos y azules, rampa de malla sobre la escalera, peralte de madera, callejones con murales, muro para wallride, túnel de piedra, taller, atajo con divisor, vallas con público, cables, ropa tendida y la bahía con barcos y grúas.
- Saltos: cajón de mosaico, camioneta, contenedor y cabina de ascensor "EN REPARACIÓN".
- Piruetas con puntos: 360/720/1080, backflip y doble backflip, superman, sin manos, agarre de tabla, wallride, derrape, atajo y vuelo largo. Mezclar trucos en un salto vale x1,5 y encadenarlos sin caerse sube el combo hasta x3. Caer chueco o a medio mortal = caída y se pierde el combo.
- Copa del Cerro: 3 bajadas distintas seguidas, puntos por llegada (15/12/10/8/6/4) y desempate por puntos de piruetas; premio en tuercas al final.
- Salidas distintas: rampa de madera, partida en la plaza o mirador empinado, con parrilla al azar y primer tramo variable.
- Escaleras angostas, lomos de tierra para volar, senderos de quebrada angostos y bajadas de hasta ~40%.
- Público con cuerpo completo que salta, aplaude con los brazos arriba o saluda; corredores con casco integral y antiparras, polera con número, rodilleras y poses de truco.
- Taller del barrio con mejoras por vehículo (rodamientos < dirección < freno < chasis < ruedas < casco), pagadas con tuercas.
- Guardado local, récords por ruta y vehículo.
- Temporadas: T1 Valparaíso jugable; T2 San Francisco y T3 Río "Próximamente". Vehículos: bici y carretón jugables; patines y tabla "Próximamente".

## Cómo está hecho
- Three.js (r170) empaquetado con esbuild en un solo `game.js` (por eso funciona con file://).
- La ciudad se genera en el navegador a partir de una semilla al azar (ver SEED.md). No se usó Blender ni ningún add-on.
- Texturas y murales dibujados por código; música y sonidos sintetizados. Sin imágenes ni música con copyright.
- Calidad adaptable: si el equipo no llega a ~40 fps, baja la resolución sola.

## Para agregar ciudades y vehículos
- `src/config.js`: `CITIES` (temporadas), `VEHICLES` (física y vista), `PARTS` (taller). `src/routegen.js`: generador de bajadas al azar.
- `src/track.js`: tipos de tramo y su perfil (saltos, peralte). `src/world.js`: cómo se ve cada tramo. `src/rider.js`: modelos y vista en primera persona.
- Compilar: `npm install` y luego `./build.sh` (deja todo en `dist/`).

## Pruebas automáticas
En la consola del navegador: `CuestaAbajo.startRace(12345,'bici','brava'); CuestaAbajo.setAutopilot(true); CuestaAbajo.setTimeScale(4); CuestaAbajo.info()`

Inspirado en los carretones de Valparaíso y en el Red Bull Valparaíso Cerro Abajo 2025 — juego no oficial, sin afiliación.

# Cerro Abajo en Carretón: base de la app

El juego vive en `../docs/carreton/` (Three.js en módulos, sin compilar) y es el mismo que se juega en la web.

## Ya se puede instalar desde el navegador
- Android (Chrome): botón "Instalar en el celular" del menú, o menú ⋮ → Instalar app.
- iPhone (Safari): Compartir → Agregar a inicio.
- Abre a pantalla completa y en horizontal, y queda guardado para jugar sin internet.

## Después de cambiar el juego
`python3 app-carreton/armar.py` rehace `docs/carreton/sw.js` con la lista de archivos y la versión nueva. Sin ese paso, los celulares que ya lo instalaron siguen con la versión anterior.

## Para hacer la app de tienda (siguiente etapa)
Es un envoltorio con [Capacitor](https://capacitorjs.com). Las carpetas `android/` e `ios/` se generan y no se guardan en el repositorio.
1. `npm install`
2. `npm run android` (o `npm run ios`, en un Mac). Crea el proyecto, lo deja fijo en horizontal y a pantalla completa, y copia el juego adentro.
3. Abrir con Android Studio o Xcode (`npx cap open android`), poner el ícono (`icono-1024.png`) y compilar.

Falta para publicar: decidir el identificador definitivo (`appId` en `capacitor.config.json`, después no se puede cambiar), la firma, las cuentas de las tiendas, la política de privacidad y probar en teléfonos.

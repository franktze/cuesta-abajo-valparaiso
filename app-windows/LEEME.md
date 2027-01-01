# Cerro Abajo para Windows

`CerroAbajo.exe` es el juego de `docs/carreton/` dentro de una ventana propia. Es un solo archivo, no se instala y no usa internet.

- Necesita Windows 10 u 11 de 64 bits. Usa WebView2, que ya viene en Windows 11 y en casi todos los Windows 10; si falta, el juego ofrece instalarlo.
- F11 o Alt+Enter: pantalla completa o ventana. "Salir" está en el menú.
- El avance queda en `%APPDATA%\CerroAbajo`. Es aparte del que se guarda al jugar en el navegador.
- No está firmado: Windows puede mostrar "Windows protegió su PC" la primera vez.

## Rehacerlo después de cambiar el juego
`python3 app-windows/armar.py` (necesita Go, sirve en cualquier sistema). No modifica `docs/carreton/`.

GitHub lo arma y lo prueba solo en un Windows real cuando cambia el juego en `main` (`prueba.cjs`): pestaña Actions, "App de Windows", archivo `CerroAbajo`.

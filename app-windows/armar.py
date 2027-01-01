#!/usr/bin/env python3
"""Arma CerroAbajo.exe desde docs/carreton. Necesita Go; sirve en Linux, Mac o Windows.
  python3 app-windows/armar.py"""
import json, os, pathlib, shutil, subprocess
aqui = pathlib.Path(__file__).resolve().parent
juego = aqui.parent / 'docs' / 'carreton'
web = aqui / 'web'
shutil.rmtree(web, ignore_errors=True)
# lo del celular (instalar desde el navegador, guardado sin internet) aquí no hace falta
shutil.copytree(juego, web, ignore=shutil.ignore_patterns('sw.js', 'pwa.js', 'manifest.webmanifest', 'icono-*.png'))
shutil.copy(aqui / 'pc.js', web / 'pc.js')
p = web / 'index.html'
t = p.read_text(encoding='utf-8')
viejo = '<script type="module" src="pwa.js"></script>'
assert t.count(viejo) == 1, 'index.html cambió: no está la línea de pwa.js'
t = t.replace(viejo, '<script type="module" src="pc.js"></script>')
t = ''.join(l for l in t.splitlines(True) if 'manifest.webmanifest' not in l and 'icono-1' not in l)
p.write_text(t, encoding='utf-8')
def corre(*a, **k): subprocess.run(a, cwd=aqui, check=True, **k)
corre('go', 'run', 'github.com/tc-hib/go-winres@v0.3.3', 'make', '--arch', 'amd64')
# Wails no deja pasarle opciones al motor WebView2 (pedir la tarjeta de video rápida): se agrega esa línea al compilar, sin tocar la biblioteca
wails = pathlib.Path(subprocess.run(['go', 'list', '-m', '-f', '{{.Dir}}', 'github.com/wailsapp/wails/v2'], cwd=aqui, check=True, capture_output=True, text=True).stdout.strip())
original = wails / 'internal' / 'frontend' / 'desktop' / 'windows' / 'frontend.go'
s = original.read_text(encoding='utf-8')
linea = '\tchromium := f.chromium\n\n\tdisableFeatues := []string{}\n'
assert s.count(linea) == 1, 'Wails cambió: revisar este parche'
tmp = aqui / 'tmp'
tmp.mkdir(exist_ok=True)
(tmp / 'frontend.go').write_text(s.replace(linea, linea + '\tchromium.AdditionalBrowserArgs = append(chromium.AdditionalBrowserArgs, strings.Fields(os.Getenv("CERROABAJO_ARGS"))...)\n'), encoding='utf-8')
(tmp / 'cambios.json').write_text(json.dumps({'Replace': {str(original): str(tmp / 'frontend.go')}}))
corre('go', 'build', '-overlay', str(tmp / 'cambios.json'), '-trimpath', '-tags', 'desktop,production', '-ldflags', '-s -w -H windowsgui', '-o', 'CerroAbajo.exe', '.',
      env={**os.environ, 'GOOS': 'windows', 'GOARCH': 'amd64', 'CGO_ENABLED': '0'})
print('CerroAbajo.exe', round((aqui / 'CerroAbajo.exe').stat().st_size / 1e6, 1), 'MB')

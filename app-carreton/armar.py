#!/usr/bin/env python3
"""Rehace docs/carreton/sw.js con la lista de archivos y una versión que cambia solo si cambia el juego.
Correr después de tocar cualquier archivo de docs/carreton:  python3 app-carreton/armar.py"""
import hashlib, json, pathlib
aqui = pathlib.Path(__file__).resolve().parent
web = aqui.parent / 'docs' / 'carreton'
archivos = sorted(p for p in web.rglob('*') if p.is_file() and p.name != 'sw.js' and not p.name.startswith('.'))
h = hashlib.sha256()
for p in archivos:
    h.update(p.relative_to(web).as_posix().encode() + b'\0' + p.read_bytes())
lista = ['./'] + ['./' + p.relative_to(web).as_posix() for p in archivos]
sw = (aqui / 'sw.plantilla.js').read_text().replace('@VERSION@', h.hexdigest()[:10]).replace('@ARCHIVOS@', json.dumps(lista, ensure_ascii=False))
(web / 'sw.js').write_text(sw)
print(len(archivos), 'archivos,', round(sum(p.stat().st_size for p in archivos) / 1e6, 1), 'MB, versión', h.hexdigest()[:10])

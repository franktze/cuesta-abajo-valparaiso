#!/bin/sh
set -e
cd "$(dirname "$0")"
mkdir -p dist
cp web/index.html web/style.css web/manifest.webmanifest web/sw.js web/icon-192.png web/icon-512.png dist/
npx esbuild src/main.js --bundle --format=iife --minify --target=es2019 --legal-comments=none --outfile=dist/game.js
# copia publicable para GitHub Pages (rama main, carpeta /docs)
rm -rf docs && cp -r dist docs && touch docs/.nojekyll

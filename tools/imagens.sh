#!/usr/bin/env bash
# Gera as versões otimizadas (AVIF, WebP e JPG em 3 larguras) de cada foto
# colocada em images/originais/. Rode da raiz do projeto:
#
#   bash tools/imagens.sh            # processa todas
#   bash tools/imagens.sh hero-pasto-aereo   # processa só uma
#
# Requer ImageMagick 7 (comando "magick").
set -euo pipefail
cd "$(dirname "$0")/.."

ORIG=images/originais
OUT=images
LARGURAS=(800 1600 2400)

processa() {
  local src="$1" nome
  nome="$(basename "${src%.*}")"
  for w in "${LARGURAS[@]}"; do
    magick "$src" -auto-orient -strip -resize "${w}x>" -quality 50 "$OUT/$nome-$w.avif"
    magick "$src" -auto-orient -strip -resize "${w}x>" -quality 78 "$OUT/$nome-$w.webp"
    magick "$src" -auto-orient -strip -resize "${w}x>" -quality 80 -interlace Plane "$OUT/$nome-$w.jpg"
  done
  echo "ok  $nome"
}

if [[ $# -gt 0 ]]; then
  for n in "$@"; do processa "$(ls "$ORIG/$n".* | head -1)"; done
else
  for f in "$ORIG"/*.{jpg,jpeg,png,webp}; do if [[ -e "$f" ]]; then processa "$f"; fi; done
fi

#!/usr/bin/env bash
# Renderiza videos, vistas previas y carrusel a output/.
# Uso: ./scripts/render.sh [videos|carrusel|todo]   (por defecto: todo)
set -euo pipefail
cd "$(dirname "$0")/.."
what="${1:-todo}"
mkdir -p output/videos output/previews output/carrusel

render_video() { # id archivo frame_preview
  npx remotion render src/index.ts "$1" "output/videos/$2.mp4" --codec=h264 --crf=17 --concurrency=3 --log=error
  npx remotion still src/index.ts "$1" "output/previews/$2.png" --frame="$3" --log=error
  echo "ok  output/videos/$2.mp4"
}

if [[ "$what" == "videos" || "$what" == "todo" ]]; then
  render_video VideoA-Boutique-24s A-boutique-24s 450
  render_video VideoB-Color-18s B-color-18s 200
fi
if [[ "$what" == "carrusel" || "$what" == "todo" ]]; then
  for n in 1 2 3 4 5 6 7; do
    npx remotion still src/index.ts "Carrusel-A-0$n" "output/carrusel/carrusel-0$n.png" --log=error
  done
  echo "ok  output/carrusel/"
fi

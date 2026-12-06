#!/usr/bin/env bash
# Descarga el material del bolso desde Google Drive a assets/.
# Carpeta origen: "videos bolsos"
#   https://drive.google.com/drive/folders/1VpDhxJPAvKUME4mnk-7LYsU3329Z5dRe
# Requiere que los archivos estén compartidos como "cualquiera con el enlace".
# Si se agregan archivos nuevos a Drive, añadir su ID a scripts/assets_manifest.tsv.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MANIFEST="$ROOT/scripts/assets_manifest.tsv"
DEST="$ROOT/assets"
mkdir -p "$DEST"
grep -v '^#' "$MANIFEST" | while IFS=$'\t' read -r id rel; do
  [ -z "$id" ] && continue
  out="$DEST/$rel"
  if [ -s "$out" ] && [ "${FORCE:-0}" != "1" ]; then echo "ok   $rel"; continue; fi
  mkdir -p "$(dirname "$out")"
  for i in 1 2 3 4; do
    if curl -fsSL -o "$out" "https://drive.google.com/uc?export=download&id=$id"; then break; fi
    echo "reintento $i: $rel" >&2; sleep $((i*2))
  done
  echo "dl   $rel ($(du -h "$out" | cut -f1))"
done

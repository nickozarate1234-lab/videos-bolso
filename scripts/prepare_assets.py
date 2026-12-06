"""Prepara el material para Remotion.

- Copia las fotos originales a public/assets/photos/
- Recorta cada bolso (quita el fondo con rembg) -> public/assets/cutouts/<nombre>.png
  recortado al contorno del bolso con un margen, en PNG con transparencia.

Uso:  python3 -I scripts/prepare_assets.py [nombre ...]   (después de ./scripts/fetch_assets.sh)
Requiere: pip install "rembg[cpu]" pillow
"""
import shutil
import subprocess
import sys
from pathlib import Path
from PIL import Image
from rembg import remove, new_session

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "a-mano"
PHOTOS = ROOT / "public" / "assets" / "photos"
CUTS = ROOT / "public" / "assets" / "cutouts"

# nombre de salida -> archivo de origen
BAGS = {
    "azul-lila": "a-mano-1.jpeg",
    "rosa": "a-mano-2.jpeg",
    "amarillo-dorado": "a-mano-3.jpeg",
    "amarillo": "a-mano-4.jpeg",
}


def main(names):
    PHOTOS.mkdir(parents=True, exist_ok=True)
    CUTS.mkdir(parents=True, exist_ok=True)
    session = None
    for name in names:
        fname = BAGS[name]
        src = SRC / fname
        shutil.copy(src, PHOTOS / f"{name}.jpeg")
        out = CUTS / f"{name}.png"
        if out.exists():
            print("ok  ", out.name)
            continue
        if session is None:
            session = new_session("birefnet-general")  # el más preciso con el tejido
        im = Image.open(src).convert("RGB")
        cut = remove(im, session=session, post_process_mask=True)
        bbox = cut.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
        pad = 12
        l, t, r, b = bbox
        cut = cut.crop((max(l - pad, 0), max(t - pad, 0), min(r + pad, cut.width), min(b + pad, cut.height)))
        cut.save(out, optimize=True)
        print("cut ", out.name, cut.size)


if __name__ == "__main__":
    # Un bolso por proceso: el modelo usa mucha RAM y así no se acumula.
    if len(sys.argv) > 1:
        main(sys.argv[1:])
    else:
        for n in BAGS:
            subprocess.run([sys.executable, "-I", __file__, n], check=True)

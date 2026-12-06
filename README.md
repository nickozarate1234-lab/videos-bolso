# videos-bolso

Videos de marketing con motion graphics (Remotion) y láminas de carrusel para bolsos de trapillo tejidos a mano.

## Estructura
- `src/` — código de Remotion (una composición por video). `src/theme.ts` reúne colores, tipografías y **datos de venta** (precio, contacto).
- `assets/` — material descargado de Drive (**no está en git**).
- `public/assets/` — fotos y recortes listos para Remotion (generados, **no están en git**).
- `output/` — videos MP4 y vistas previas PNG.
- `docs/` — inventario, estilo, conceptos y guiones.

Renderizar todo (videos, vistas previas y carrusel): `./scripts/render.sh`
- `scripts/` — descarga y preparación del material.

## Continuar en una sesión nueva
Instalar dependencias:

```bash
npm install
```

Instalar el recorte de fondo:

```bash
pip install "rembg[cpu]"
```

Descargar el material de Drive y recortar los bolsos:

```bash
npm run assets
```

Renderizar un fotograma:

```bash
npx remotion still src/index.ts <Composicion> output/x.png --frame=60
```

Renderizar un video:

```bash
npx remotion render src/index.ts <Composicion> output/x.mp4
```

Ver las composiciones disponibles:

```bash
npx remotion compositions src/index.ts
```

Material en Drive: https://drive.google.com/drive/folders/1VpDhxJPAvKUME4mnk-7LYsU3329Z5dRe
Para agregar archivos nuevos, sube el archivo a Drive y añade su ID a `scripts/assets_manifest.tsv`.

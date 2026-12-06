# Propuesta de 3 conceptos de video

> **Elegidos: A y B** (2026-12-06). Cambios acordados:
> - La llamada a la acción es **"Pide el tuyo por DM"**, no WhatsApp.
> - El precio es **S/ 60 cada bolso**.
> - En el video B, los dos amarillos (son bolsos distintos) comparten una escena: "Luminosa. · Dos amarillos · oro o vainilla".
>
> Código: `src/videos/VideoA.tsx` y `src/videos/VideoB.tsx`. Carrusel: `src/carousel/CarouselA.tsx`.

Todos los conceptos: vertical 1080×1920, 30 fps, sin voz en off (por eso no llevan subtítulos), estilo elegante y minimalista según [`estilo.md`](estilo.md). Los bolsos se muestran **recortados** sobre fondos de estudio limpios. Los recortes se hacen con `scripts/prepare_assets.py`.

Fotogramas de muestra de cada concepto (son una vista previa del estilo, no el video final):

| A · Boutique | B · Elige tu color | C · Punto a punto |
|---|---|---|
| ![A](../output/conceptos/Preview-A-Boutique.png) | ![B](../output/conceptos/Preview-B-Color.png) | ![C](../output/conceptos/Preview-C-PuntoAPunto.png) |

---

## A · "Boutique" — el bolso como pieza de lujo (24 s)
Inspirado en la familia de producto de estudio de las inspos, en versión clara. Fondo crema con luz de ventana y sombra de hojas que se mece. Pedestal de travertino. Ritmo lento y calmado.

| # | Tiempo | Escena | Texto en pantalla | Animación |
|---|---|---|---|---|
| 1 | 0–3 s | Fondo crema vacío, sombra de hojas | HECHO A MANO · LIMA / **Hecho a mano.** | Línea dorada que se dibuja; titular palabra por palabra |
| 2 | 3–7 s | El bolso rosa baja hasta el pedestal | TRAPILLO · PIEZA ÚNICA | Bolso desciende con suavidad; *push-in* lento de cámara |
| 3 | 7–10 s | Zoom al tejido del bolso rosa | *Punto a punto.* | Zoom suave de 1× a 2,2× hacia la textura y la etiqueta |
| 4 | 10–17 s | Desfile: azul y lila → amarillo y oro → vainilla (~2,3 s cada uno) | Nombre de cada color | Cada bolso entra deslizándose sobre el pedestal y el anterior sale |
| 5 | 17–20,5 s | Los 4 bolsos juntos en composición escalonada | **Elige el tuyo.** | Aparecen uno tras otro |
| 6 | 20,5–24 s | Cierre sobre crema | **S/ 60** · Pídelo por WhatsApp · [número] · Hecho a mano · Lima | Precio grande en serif con línea dorada |

**Ideal para:** posicionar los bolsos como algo premium y justificar el precio.

---

## B · "¿Cuál es tu color?" — interactivo y dinámico (18 s)
El fondo cambia al tono de cada bolso y el nombre del color aparece gigante detrás. Cortes más rápidos (cada 3 s) y una pregunta que invita a comentar, lo que el algoritmo premia.

| # | Tiempo | Escena | Texto en pantalla | Animación |
|---|---|---|---|---|
| 1 | 0–2,5 s | Fondo crema con 4 círculos de color | **¿Cuál es *tu color?*** | Titular palabra por palabra; los círculos aparecen en secuencia |
| 2 | 2,5–5,5 s | Fondo azul pálido, bolso azul flotando | *Azul* (gigante, de fondo) · AZUL REY & LILA · Clásica | Transición circular desde el círculo de color; flotación suave |
| 3 | 5,5–8,5 s | Fondo rosa pálido, bolso rosa | *Rosa* · ROSA MELOCOTÓN · Romántica | Igual que la escena 2 |
| 4 | 8,5–11,5 s | Fondo dorado pálido, bolso amarillo y oro | *Oro* · AMARILLO & ORO · Luminosa | Igual que la escena 2 |
| 5 | 11,5–14 s | Fondo vainilla, bolso amarillo | *Vainilla* · AMARILLO VAINILLA · Suave | Igual que la escena 2 |
| 6 | 14–18 s | Los 4 bolsos en grilla 2×2 sobre crema | Todos a **S/ 60** · Comenta tu color · Pídelo por WhatsApp | Los bolsos aparecen escalonados y el precio sube desde abajo |

**Ideal para:** generar comentarios ("¡el rosa!") y mostrar la variedad de colores.

---

## C · "Punto a punto" — historia artesanal, estilo revista (26 s)
Usa las **fotos reales** sin recortar, en un marco tipo revista sobre crema con numeración ("N.º 01"). Es más cálido y auténtico y pone en valor el trabajo hecho a mano de tu mamá.

| # | Tiempo | Escena | Texto en pantalla | Animación |
|---|---|---|---|---|
| 1 | 0–3,5 s | Primer plano del tejido a pantalla completa | **Cada punto, *hecho a mano.*** | La foto empieza a pantalla completa y se encoge hasta quedar en el marco |
| 2 | 3,5–8 s | N.º 01: foto del bolso rosa enmarcada | ROSA MELOCOTÓN · Horas de trabajo en cada pieza | *Ken Burns* lento (zoom y paneo) |
| 3 | 8–12 s | N.º 02: azul y lila | AZUL REY & LILA · Forma estructurada, tejido grueso | El marco se desliza como una página que pasa |
| 4 | 12–16 s | N.º 03: amarillo y oro | AMARILLO & ORO · Detalles en dorado | Igual que la escena 3 |
| 5 | 16–19,5 s | N.º 04: vainilla, zoom a la etiqueta | *Handmade with Heart* | Zoom lento a la etiqueta |
| 6 | 19,5–26 s | Cierre sobre crema | *Piezas únicas.* **S/ 60** · Pídelo por WhatsApp · [número] | Titular palabra por palabra y línea dorada |

**Ideal para:** contar la historia y conectar emocionalmente. Funciona muy bien en historias de WhatsApp.

---

## Carrusel de fotos (lo prioritario)
Sea cual sea el concepto elegido, el carrusel se hace **en su mismo estilo** para que el perfil se vea coherente. Formato **1080×1350 (4:5)**, el que más espacio ocupa en el feed de Instagram:

1. **Portada:** titular de impacto con el bolso protagonista ("Hecho a mano.")
2. **a 5.** Una lámina por bolso: recorte o foto, nombre del color y precio
6. **Detalle:** zoom a la textura y la etiqueta, con "Tejido a mano en trapillo"
7. **Cómo pedir:** S/ 60 · WhatsApp · Hecho a mano · Lima

## Música
Recomendación: exportar el MP4 **sin música** y agregar en Instagram o TikTok un audio en tendencia de estilo *chill* o acústico al publicar. Así se gana alcance y no hay problemas de derechos. Si prefieres el video con música incluida, se puede agregar una pista libre de derechos.

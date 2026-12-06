// Carrusel de Instagram 1080×1350 (4:5) — estilo "Boutique" (concepto A)
// con un leve tinte del color de cada bolso (guiño al concepto B).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Backdrop, Grain } from "../components/Backdrop";
import { Bag } from "../components/Bag";
import { Pedestal } from "../components/Pedestal";
import { Divider, Label, SerifWords, StaticMode } from "../components/Type";
import { BAGS, BagId, C, LINING, SALE, SERIF } from "../theme";

export const CAROUSEL = { width: 1080, height: 1350 };

export const BAG_ORDER: { id: BagId; title: string; note: string }[] = [
  { id: "rosa", title: "Rosa\nmelocotón", note: "Suave y romántica" },
  { id: "azul-lila", title: "Azul rey\n& lila", note: "Clásica con contraste" },
  { id: "amarillo-dorado", title: "Amarillo\n& oro", note: "Detalles en dorado" },
  { id: "amarillo", title: "Amarillo\nvainilla", note: "Luminosa y fresca" },
];

// Mezcla simple de dos colores hex
const mix = (a: string, b: string, t: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
};

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <StaticMode.Provider value={true}>{children}</StaticMode.Provider>
);

/** 1 · Portada */
const Cover: React.FC = () => (
  <Backdrop>
    <Pedestal top={1035} width={620} height={400} />
    <Bag id="rosa" cx={540} baseY={1055} width={530} />
    <div style={{ position: "absolute", top: 90, width: "100%" }}>
      <Label size={24}>{SALE.place}</Label>
      <Divider style={{ marginTop: 22 }} width={320} />
      <SerifWords text={"Hecho\na mano."} size={150} weight={300} style={{ marginTop: 22 }} />
    </div>
    <div style={{ position: "absolute", top: 1215, width: "100%" }}>
      <Label size={22} color={C.espresso}>Desliza&nbsp;&nbsp;→</Label>
    </div>
  </Backdrop>
);

/** 2–5 · Un bolso por lámina, precio grabado en el pedestal */
const BagSlide: React.FC<{ index: number }> = ({ index }) => {
  const { id, title, note } = BAG_ORDER[index];
  const bag = BAGS[id];
  const base = mix(C.cream, bag.tint, 0.55);
  const w = id === "amarillo" ? 640 : id === "azul-lila" ? 540 : 590;
  return (
    <Backdrop base={base} leafSeed={11 + index * 5} leafRotate={-28 - index * 6} leafOpacity={0.13}>
      <Pedestal top={1010} width={640} height={420} />
      <Bag id={id} cx={540} baseY={1030} width={w} />
      <div style={{ position: "absolute", top: 96, width: "100%" }}>
        <Label size={22} color={C.taupe}>{`N.º 0${index + 1}`}</Label>
        <SerifWords text={title} size={124} italic weight={400} color={bag.deep} style={{ marginTop: 22 }} lineHeight={0.92} />
      </div>
      <div style={{ position: "absolute", top: 1112, width: "100%", textAlign: "center" }}>
        <div style={{ fontFamily: SERIF, fontSize: 82, fontWeight: 500, color: C.espresso, lineHeight: 1, ...LINING }}>{SALE.price}</div>
        <Label size={20} color={C.espresso} style={{ marginTop: 18, opacity: 0.8 }}>
          {note} · Trapillo
        </Label>
      </div>
    </Backdrop>
  );
};

/** 6 · Detalle del tejido en una ventana con forma de arco */
const Detail: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.cream }}>
    <div
      style={{
        position: "absolute",
        left: 190,
        top: 100,
        width: 700,
        height: 860,
        borderRadius: "350px 350px 10px 10px",
        overflow: "hidden",
        boxShadow: "0 30px 60px rgba(60,40,25,0.18)",
      }}
    >
      <Img
        src={staticFile("assets/photos/amarillo-dorado.jpeg")}
        style={{
          position: "absolute",
          width: 960 * 1.45,
          height: 1280 * 1.45,
          left: -560,
          top: -420,
          filter: "sepia(0.08) contrast(1.05) saturate(1.02)",
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 50% 40%, rgba(0,0,0,0) 60%, rgba(40,25,15,0.22) 100%)" }} />
    </div>
    <div style={{ position: "absolute", top: 1000, width: "100%" }}>
      <SerifWords text={"Tejido a mano,"} size={92} weight={300} />
      <SerifWords text={"punto a punto."} size={92} italic weight={400} />
      <Label size={20} color={C.taupe} style={{ marginTop: 26 }}>
        Cada pieza es única
      </Label>
    </div>
    <Grain opacity={0.06} />
  </AbsoluteFill>
);

/** 7 · Toda la colección + cómo pedir */
const Cta: React.FC = () => (
  <Backdrop leafSeed={29} leafRotate={-40} leafOpacity={0.12}>
    <div style={{ position: "absolute", top: 92, width: "100%" }}>
      <SerifWords text={"Elige el tuyo."} size={118} weight={300} />
    </div>
    {/* fila de atrás */}
    <Bag id="azul-lila" cx={335} baseY={650} width={330} />
    <Bag id="amarillo-dorado" cx={755} baseY={650} width={370} />
    {/* fila de adelante */}
    <Bag id="amarillo" cx={325} baseY={925} width={450} />
    <Bag id="rosa" cx={760} baseY={925} width={400} />
    <div style={{ position: "absolute", top: 975, width: "100%", textAlign: "center" }}>
      <Divider width={320} />
      <div style={{ fontFamily: SERIF, fontSize: 104, fontWeight: 500, color: C.espresso, lineHeight: 1, marginTop: 22, ...LINING }}>
        {SALE.price}
        <span style={{ fontSize: 46, fontStyle: "italic", fontWeight: 400, marginLeft: 14 }}>{SALE.priceNote}</span>
      </div>
      <Label size={30} weight={500} style={{ marginTop: 26 }}>{SALE.cta}</Label>
      <Label size={20} color={C.taupe} style={{ marginTop: 16 }}>{SALE.contact || SALE.place}</Label>
    </div>
  </Backdrop>
);

export const CarouselSlide: React.FC<{ slide: number }> = ({ slide }) => (
  <Frame>
    {slide === 1 && <Cover />}
    {slide >= 2 && slide <= 5 && <BagSlide index={slide - 2} />}
    {slide === 6 && <Detail />}
    {slide === 7 && <Cta />}
  </Frame>
);

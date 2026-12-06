// Fotogramas de muestra de los 3 conceptos propuestos (docs/conceptos.md).
// No son los videos finales: sirven para elegir la dirección visual.
import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop, Grain } from "../components/Backdrop";
import { Bag } from "../components/Bag";
import { Pedestal } from "../components/Pedestal";
import { Divider, Label, SerifWords, useReveal } from "../components/Type";
import { BAGS, BagId, C, SALE, SANS, SERIF } from "../theme";

/** A · Boutique: bolso sobre pedestal, luz de ventana, titular serif. */
export const PreviewA: React.FC = () => {
  const f = useCurrentFrame();
  const push = interpolate(f, [0, 90], [1, 1.04]);
  const bag = useReveal(10, 30, 60);
  return (
    <Backdrop>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <Pedestal top={1330} width={700} />
        <div style={bag.style}>
          <Bag id="rosa" cx={540} baseY={1352} width={640} />
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 230, width: "100%" }}>
        <Label size={26} delay={0}>{SALE.place}</Label>
        <Divider delay={6} style={{ marginTop: 26 }} />
        <SerifWords text={"Hecho\na mano."} size={190} delay={14} weight={300} style={{ marginTop: 40 }} />
      </div>
      <div style={{ position: "absolute", top: 1640, width: "100%" }}>
        <Label size={26} delay={30} color={C.espresso}>Trapillo · Pieza única</Label>
      </div>
    </Backdrop>
  );
};

/** B · Elige tu color: fondo teñido del color del bolso, nombre gigante detrás. */
export const PreviewB: React.FC = () => {
  const f = useCurrentFrame();
  const id: BagId = "azul-lila";
  const bag = BAGS[id];
  const float = Math.sin(f / 18) * 8;
  const word = useReveal(4, 30, 80);
  const b = useReveal(12, 26, 70);
  const order: BagId[] = ["azul-lila", "rosa", "amarillo-dorado", "amarillo"];
  return (
    <Backdrop base={bag.tint} leafOpacity={0.1}>
      <div
        style={{
          position: "absolute",
          top: 470,
          width: "100%",
          textAlign: "center",
          fontFamily: SERIF,
          fontStyle: "italic",
          fontWeight: 300,
          fontSize: 520,
          lineHeight: 1,
          color: bag.tone,
          opacity: 0.14 * word.p,
          letterSpacing: "-0.04em",
          transform: word.style.transform,
          filter: word.style.filter,
        }}
      >
        Azul
      </div>
      <div style={{ ...b.style }}>
        <Bag id={id} cx={540} baseY={1380 + float} width={700} />
      </div>
      <div style={{ position: "absolute", top: 240, width: "100%" }}>
        <SerifWords text={"¿Cuál es"} size={120} delay={0} weight={400} color={bag.deep} />
        <SerifWords text={"tu color?"} size={140} delay={8} italic weight={400} color={bag.deep} />
      </div>
      <div style={{ position: "absolute", top: 1490, width: "100%" }}>
        <Label size={30} delay={24} color={bag.deep}>{bag.name}</Label>
        <div style={{ display: "flex", justifyContent: "center", gap: 34, marginTop: 40 }}>
          {order.map((o, i) => (
            <Swatch key={o} color={BAGS[o].tone} active={o === id} delay={30 + i * 4} ring={bag.deep} />
          ))}
        </div>
      </div>
    </Backdrop>
  );
};

const Swatch: React.FC<{ color: string; active: boolean; delay: number; ring: string }> = ({ color, active, delay, ring }) => {
  const r = useReveal(delay, 16, 10);
  return (
    <div
      style={{
        width: 54,
        height: 54,
        borderRadius: "50%",
        background: color,
        boxShadow: active ? `0 0 0 6px ${C.white}, 0 0 0 8px ${ring}` : "0 4px 10px rgba(0,0,0,0.12)",
        ...r.style,
      }}
    />
  );
};

/** C · Punto a punto: foto real enmarcada como revista, con zoom lento al tejido. */
export const PreviewC: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 90], [1.55, 1.68]);
  const frame = useReveal(0, 26, 40);
  return (
    <AbsoluteFill style={{ backgroundColor: C.cream }}>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 170,
          width: 900,
          height: 1180,
          overflow: "hidden",
          boxShadow: "0 30px 60px rgba(60,40,25,0.18)",
          ...frame.style,
        }}
      >
        <Img
          src={staticFile("assets/photos/rosa.jpeg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom}) translate(-4%, 6%)`,
            filter: "sepia(0.12) saturate(0.95) contrast(1.04) brightness(1.03)",
          }}
        />
        <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 50% 45%, rgba(0,0,0,0) 60%, rgba(40,25,15,0.25) 100%)" }} />
      </div>
      <div style={{ position: "absolute", top: 1400, width: "100%" }}>
        <SerifWords text={"Cada punto,"} size={118} delay={18} weight={300} />
        <SerifWords text={"hecho a mano."} size={118} delay={26} italic weight={400} />
        <Label size={24} delay={44} color={C.taupe} style={{ marginTop: 34 }}>
          Horas de trabajo en cada pieza
        </Label>
      </div>
      <div style={{ position: "absolute", top: 92, width: "100%" }}>
        <Label size={22} delay={6} color={C.taupe}>N.º 01 — Rosa melocotón</Label>
      </div>
      <Grain opacity={0.06} />
    </AbsoluteFill>
  );
};

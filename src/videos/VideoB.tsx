// Video B · "¿Cuál es tu color?" — 18 s, 1080×1920, 30 fps. Guion en docs/conceptos.md
// Cada color entra con un círculo que se abre desde su muestra de color.
import React from "react";
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Bag } from "../components/Bag";
import { Divider, ease, Label, SerifWords, useProgress, useReveal } from "../components/Type";
import { BAGS, BagId, C, LINING, SALE, SERIF } from "../theme";

export const VIDEO_B_FRAMES = 540;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease } as const;
const SWATCH_ORDER: BagId[] = ["azul-lila", "rosa", "amarillo-dorado", "amarillo"];
const SW_Y = 1500;
const swatchX = (i: number) => 540 + (i - 1.5) * 100;

type Scene = {
  start: number;
  bags: { id: BagId; cx: number; baseY: number; width: number }[];
  ghost: string;
  ghostSize: number;
  headline: string;
  label: string;
  tint: string;
  deep: string;
  from: number[]; // índices de muestras activas
};

const SCENES: Scene[] = [
  {
    start: 75,
    bags: [{ id: "azul-lila", cx: 540, baseY: 1330, width: 700 }],
    ghost: "Azul",
    ghostSize: 500,
    headline: "Clásica.",
    label: "Azul rey & lila",
    tint: BAGS["azul-lila"].tint,
    deep: BAGS["azul-lila"].deep,
    from: [0],
  },
  {
    start: 165,
    bags: [{ id: "rosa", cx: 540, baseY: 1330, width: 720 }],
    ghost: "Rosa",
    ghostSize: 500,
    headline: "Romántica.",
    label: "Rosa melocotón",
    tint: BAGS.rosa.tint,
    deep: BAGS.rosa.deep,
    from: [1],
  },
  {
    start: 255,
    bags: [
      { id: "amarillo-dorado", cx: 335, baseY: 1250, width: 520 },
      { id: "amarillo", cx: 745, baseY: 1330, width: 560 },
    ],
    ghost: "Amarillo",
    ghostSize: 300,
    headline: "Luminosa.",
    label: "Dos amarillos · oro o vainilla",
    tint: BAGS["amarillo-dorado"].tint,
    deep: BAGS["amarillo-dorado"].deep,
    from: [2, 3],
  },
];
const CLOSE = 360;

export const VideoB: React.FC = () => {
  const f = useCurrentFrame();
  // escena activa (para el anillo de las muestras)
  const active = f >= CLOSE ? -1 : [...SCENES].reverse().find((s) => f >= s.start + 6);
  return (
    <AbsoluteFill style={{ backgroundColor: C.cream }}>
      {/* INTRO */}
      <Backdrop leafOpacity={0.14}>
        <div style={{ position: "absolute", top: 640, width: "100%" }}>
          <SerifWords text={"¿Cuál es"} size={170} delay={4} stagger={7} color={C.espresso} />
          <SerifWords text={"tu color?"} size={200} delay={18} stagger={7} italic color={C.espresso} />
          <Label size={28} delay={34} color={C.taupe} style={{ marginTop: 40 }}>
            Bolsos de trapillo hechos a mano
          </Label>
        </div>
      </Backdrop>

      {/* ESCENAS DE COLOR */}
      {SCENES.map((s, i) => (
        <Sequence key={i} from={s.start} layout="none">
          <Iris x={s.from.length > 1 ? (swatchX(s.from[0]) + swatchX(s.from[1])) / 2 : swatchX(s.from[0])} y={SW_Y}>
            <ColorScene scene={s} />
          </Iris>
        </Sequence>
      ))}

      {/* CIERRE */}
      <Sequence from={CLOSE} layout="none">
        <Iris x={540} y={960}>
          <Closing />
        </Iris>
      </Sequence>

      {/* MUESTRAS DE COLOR (siempre arriba) */}
      <div style={{ opacity: interpolate(f, [CLOSE, CLOSE + 10], [1, 0], clamp) }}>
        {SWATCH_ORDER.map((id, i) => (
          <Swatch
            key={id}
            index={i}
            color={BAGS[id].tone}
            ring={active && active !== -1 && active.from.includes(i) ? active.deep : null}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

/** Revela a los hijos con un círculo que crece desde (x, y). */
const Iris: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => {
  const f = useCurrentFrame();
  const r = interpolate(f, [0, 22], [0, 2300], { ...clamp });
  return <AbsoluteFill style={{ clipPath: `circle(${r}px at ${x}px ${y}px)` }}>{children}</AbsoluteFill>;
};

const Swatch: React.FC<{ index: number; color: string; ring: string | null }> = ({ index, color, ring }) => {
  const r = useReveal(40 + index * 5, 16, 16);
  const ringP = ring ? 1 : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: swatchX(index) - 28,
        top: SW_Y - 28,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: color,
        boxShadow: ring ? `0 0 0 7px ${C.white}, 0 0 0 9.5px ${ring}` : "0 6px 14px rgba(0,0,0,0.14)",
        transform: `scale(${1 + ringP * 0.08})`,
        ...r.style,
      }}
    />
  );
};

const FloatingBag: React.FC<{ id: BagId; cx: number; baseY: number; width: number; delay: number; phase: number }> = ({ id, cx, baseY, width, delay, phase }) => {
  const f = useCurrentFrame();
  const r = useReveal(delay, 26, 120);
  const float = Math.sin((f + phase) / 16) * 9;
  const rot = Math.sin((f + phase) / 24) * 1.2;
  return (
    <div style={{ position: "absolute", inset: 0, ...r.style }}>
      <Bag id={id} cx={cx} baseY={baseY + float} width={width} rotate={rot} />
    </div>
  );
};

const ColorScene: React.FC<{ scene: Scene }> = ({ scene }) => {
  const f = useCurrentFrame();
  const ghost = useProgress(4, 34);
  return (
    <Backdrop base={scene.tint} leafOpacity={0.1} leafSeed={scene.start} leafRotate={-30 - scene.start / 30}>
      <div
        style={{
          position: "absolute",
          top: scene.ghostSize > 400 ? 480 : 600,
          width: "100%",
          textAlign: "center",
          fontFamily: SERIF,
          fontStyle: "italic",
          fontWeight: 300,
          fontSize: scene.ghostSize,
          lineHeight: 1,
          letterSpacing: "-0.04em",
          color: BAGS[scene.bags[0].id].tone,
          opacity: 0.16 * ghost,
          transform: `translateX(${(1 - ghost) * 80 - f * 0.6}px)`,
        }}
      >
        {scene.ghost}
      </div>
      {scene.bags.map((b, i) => (
        <FloatingBag key={b.id} {...b} delay={6 + i * 6} phase={i * 20} />
      ))}
      <div style={{ position: "absolute", top: 250, width: "100%" }}>
        <SerifWords text={scene.headline} size={170} italic delay={10} color={scene.deep} />
      </div>
      <div style={{ position: "absolute", top: 1395, width: "100%" }}>
        <Label size={30} delay={20} color={scene.deep} weight={500}>
          {scene.label}
        </Label>
      </div>
    </Backdrop>
  );
};

const GridBag: React.FC<{ id: BagId; cx: number; baseY: number; width: number; delay: number }> = (p) => {
  const r = useReveal(p.delay, 22, 80);
  return (
    <div style={{ position: "absolute", inset: 0, ...r.style }}>
      <Bag id={p.id} cx={p.cx} baseY={p.baseY} width={p.width} />
    </div>
  );
};

const Closing: React.FC = () => {
  const price = useReveal(14, 24, 40);
  return (
    <Backdrop leafOpacity={0.13} leafSeed={41} leafRotate={-38}>
      <div style={{ position: "absolute", top: 140, width: "100%", textAlign: "center" }}>
        <SerifWords text={"Cada uno a"} size={92} delay={6} weight={300} />
        <div style={{ fontFamily: SERIF, fontSize: 200, fontWeight: 500, color: C.espresso, lineHeight: 1, marginTop: 6, ...LINING, ...price.style }}>
          {SALE.price}
        </div>
      </div>
      <GridBag id="azul-lila" cx={330} baseY={905} width={370} delay={20} />
      <GridBag id="rosa" cx={760} baseY={905} width={390} delay={25} />
      <GridBag id="amarillo-dorado" cx={325} baseY={1215} width={440} delay={30} />
      <GridBag id="amarillo" cx={760} baseY={1215} width={480} delay={35} />
      <div style={{ position: "absolute", top: 1268, width: "100%", textAlign: "center" }}>
        <Divider delay={44} width={360} />
        <SerifWords text={"Comenta tu color."} size={96} italic delay={50} style={{ marginTop: 26 }} />
        <Label size={34} weight={500} delay={66} style={{ marginTop: 26 }}>
          {SALE.cta}
        </Label>
        <Label size={22} delay={74} color={C.taupe} style={{ marginTop: 16 }}>
          {SALE.contact || SALE.place}
        </Label>
      </div>
    </Backdrop>
  );
};

// Video A · "Boutique" — 24 s, 1080×1920, 30 fps. Guion en docs/conceptos.md
import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, Sequence, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { Bag } from "../components/Bag";
import { Pedestal } from "../components/Pedestal";
import { Divider, ease, Label, SerifWords, useReveal } from "../components/Type";
import { BAGS, BagId, C, LINING, SALE, SERIF } from "../theme";

export const VIDEO_A_FRAMES = 720;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease } as const;
const lerp = (f: number, a: number, b: number, from: number, to: number) => interpolate(f, [a, b], [from, to], clamp);

// Tiempos clave (fotogramas)
const T = {
  titleUp: 78, // el titular sube
  pedestal: 82, // el pedestal entra
  bagIn: 100, // el bolso rosa aparece
  zoomIn: 210,
  zoomOut: 272,
  parade: [300, 345, 415, 485], // entrada de cada bolso en el desfile
  group: 548, // "Elige el tuyo."
  close: 630, // precio y CTA
};

const PARADE: { id: BagId; name: string; width: number }[] = [
  { id: "rosa", name: "Rosa\nmelocotón", width: 640 },
  { id: "azul-lila", name: "Azul rey\n& lila", width: 590 },
  { id: "amarillo-dorado", name: "Amarillo\n& oro", width: 640 },
  { id: "amarillo", name: "Amarillo\nvainilla", width: 700 },
];
const SLIDE = 24; // duración del deslizamiento entre bolsos
const PED_TOP = 1330;

const tintOf = (id: BagId) => interpolateColors(0.5, [0, 1], [C.cream, BAGS[id].tint]);

export const VideoA: React.FC = () => {
  const f = useCurrentFrame();

  // Fondo: crema → tinte de cada bolso → crema
  const bgKeys = [0, T.parade[0], T.parade[1], T.parade[2], T.parade[3], T.group, T.group + 20];
  const bgCols = [C.cream, tintOf("rosa"), tintOf("azul-lila"), tintOf("amarillo-dorado"), tintOf("amarillo"), tintOf("amarillo"), C.cream];
  const base = interpolateColors(f, bgKeys.map((k, i) => (i === 0 ? 0 : k + 4)), bgCols);

  // Cámara: push-in suave + zoom al tejido
  const push = lerp(f, T.bagIn, T.zoomIn, 1, 1.04);
  const zoom = f < T.zoomOut ? lerp(f, T.zoomIn, T.zoomIn + 36, 1, 1.85) : lerp(f, T.zoomOut, T.zoomOut + 28, 1.85, 1);
  const stageOut = lerp(f, T.group, T.group + 16, 1, 0); // el pedestal sale

  return (
    <Backdrop base={base} leafOpacity={0.15}>
      {/* ESCENARIO: pedestal + bolsos del desfile */}
      <AbsoluteFill
        style={{
          transform: `scale(${push * zoom})`,
          transformOrigin: "600px 1000px",
          opacity: stageOut,
        }}
      >
        <div style={{ transform: `translateY(${lerp(f, T.pedestal, T.pedestal + 34, 760, 0)}px)` }}>
          <Pedestal top={PED_TOP} width={700} />
        </div>
        {PARADE.map((b, i) => (
          <ParadeBag key={b.id} index={i} />
        ))}
      </AbsoluteFill>

      {/* TITULAR INICIAL: centrado y luego sube */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          top: lerp(f, T.titleUp, T.titleUp + 30, 640, 230),
          opacity: lerp(f, T.zoomIn - 6, T.zoomIn + 10, 1, 0),
        }}
      >
        <Label size={28} delay={4}>{SALE.place}</Label>
        <Divider delay={10} style={{ marginTop: 26 }} />
        <SerifWords text={"Hecho\na mano."} size={lerp(f, T.titleUp, T.titleUp + 30, 210, 180)} delay={16} stagger={9} weight={300} style={{ marginTop: 36 }} />
      </div>
      <Sequence from={T.bagIn + 30} durationInFrames={T.zoomIn - T.bagIn - 30} layout="none">
        <div style={{ position: "absolute", top: 1560, width: "100%" }}>
          <Label size={28}>Trapillo · Pieza única</Label>
        </div>
      </Sequence>

      {/* ZOOM AL TEJIDO */}
      <Sequence from={T.zoomIn + 20} durationInFrames={T.zoomOut - T.zoomIn - 8} layout="none">
        <FadeOut at={T.zoomOut - T.zoomIn - 22}>
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(244,238,230,0) 62%, rgba(244,238,230,0.92) 80%)" }} />
          <div style={{ position: "absolute", top: 1430, width: "100%" }}>
            <SerifWords text={"Punto a punto."} size={140} italic weight={400} stagger={7} />
            <Label size={26} delay={14} color={C.taupe} style={{ marginTop: 24 }}>
              Tejido a mano en trapillo
            </Label>
          </div>
        </FadeOut>
      </Sequence>

      {/* NOMBRE DE CADA COLOR DURANTE EL DESFILE */}
      {PARADE.map((b, i) => {
        const start = T.parade[i] + (i === 0 ? 0 : 8);
        const end = i < 3 ? T.parade[i + 1] + 4 : T.group;
        return (
          <Sequence key={b.id} from={start} durationInFrames={end - start} layout="none">
            <FadeOut at={end - start - 10}>
              <div style={{ position: "absolute", top: 250, width: "100%" }}>
                <Label size={26} color={C.taupe}>{`N.º 0${i + 1}`}</Label>
                <SerifWords text={b.name} size={150} italic weight={400} color={BAGS[b.id].deep} style={{ marginTop: 26 }} lineHeight={0.92} />
              </div>
              <div style={{ position: "absolute", top: 1545, width: "100%" }}>
                <Label size={30} delay={6} color={C.espresso}>{`${SALE.price} · Hecho a mano`}</Label>
              </div>
            </FadeOut>
          </Sequence>
        );
      })}

      {/* ELIGE EL TUYO + CIERRE */}
      <Sequence from={T.group - 6} layout="none">
        <Group />
      </Sequence>
    </Backdrop>
  );
};

/** Un bolso del desfile: entra desde la derecha y sale por la izquierda sobre el pedestal. */
const ParadeBag: React.FC<{ index: number }> = ({ index }) => {
  const f = useCurrentFrame();
  const b = PARADE[index];
  const enter = T.parade[index];
  const exit = index < 3 ? T.parade[index + 1] : T.group;

  let x = 0;
  let y = 0;
  let rot = 0;
  let opacity = 1;
  let blur = 0;
  if (index === 0) {
    // el primer bolso aparece desde arriba con fundido
    const p = lerp(f, T.bagIn, T.bagIn + 34, 0, 1);
    y = (1 - p) * -90;
    opacity = p;
    blur = (1 - p) * 10;
  } else {
    const p = lerp(f, enter, enter + SLIDE, 0, 1);
    x = (1 - p) * 1000;
    rot = (1 - p) * 8;
    opacity = f < enter ? 0 : 1;
  }
  if (index < 3) {
    const q = lerp(f, exit, exit + SLIDE, 0, 1);
    x -= q * 1000;
    rot -= q * 8;
    if (f > exit + SLIDE) opacity = 0;
  }
  if (opacity === 0) return null;
  return (
    <div style={{ position: "absolute", inset: 0, transform: `translate(${x}px, ${y}px) rotate(${rot}deg)`, transformOrigin: "540px 1350px", opacity, filter: blur ? `blur(${blur}px)` : undefined }}>
      <Bag id={b.id} cx={540} baseY={PED_TOP + 22} width={b.width} />
    </div>
  );
};

/** Desvanece a los hijos a partir del fotograma local `at`. */
const FadeOut: React.FC<{ at: number; dur?: number; children: React.ReactNode }> = ({ at, dur = 10, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: lerp(f, at, at + dur, 1, 0) }}>{children}</AbsoluteFill>;
};

const GroupBag: React.FC<{ id: BagId; cx: number; baseY: number; width: number; delay: number }> = ({ id, cx, baseY, width, delay }) => {
  const r = useReveal(delay, 22, 70);
  return (
    <div style={{ position: "absolute", inset: 0, ...r.style }}>
      <Bag id={id} cx={cx} baseY={baseY} width={width} />
    </div>
  );
};

/** "Elige el tuyo." con los 4 bolsos, luego precio y llamada a la acción. */
const Group: React.FC = () => {
  const f = useCurrentFrame();
  const close = T.close - T.group + 6;
  const lift = lerp(f, close, close + 26, 0, -70); // el grupo sube un poco para dar aire al precio
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${lift}px)` }}>
        <div style={{ position: "absolute", top: 290, width: "100%" }}>
          <SerifWords text={"Elige el tuyo."} size={150} weight={300} delay={0} stagger={6} />
        </div>
        <GroupBag id="azul-lila" cx={330} baseY={880} width={390} delay={2} />
        <GroupBag id="amarillo-dorado" cx={760} baseY={880} width={430} delay={7} />
        <GroupBag id="amarillo" cx={320} baseY={1220} width={520} delay={12} />
        <GroupBag id="rosa" cx={765} baseY={1220} width={460} delay={17} />
      </div>
      <div style={{ position: "absolute", top: 1230, width: "100%", textAlign: "center" }}>
        <Divider delay={close} width={360} />
        <CloseLine delay={close + 6}>
          <div style={{ fontFamily: SERIF, fontSize: 130, fontWeight: 500, color: C.espresso, lineHeight: 1, marginTop: 26, ...LINING }}>
            {SALE.price}
            <span style={{ fontSize: 56, fontStyle: "italic", fontWeight: 400, marginLeft: 16 }}>{SALE.priceNote}</span>
          </div>
        </CloseLine>
        <Label size={36} weight={500} delay={close + 16} style={{ marginTop: 30 }}>
          {SALE.cta}
        </Label>
        <Label size={24} delay={close + 24} color={C.taupe} style={{ marginTop: 18 }}>
          {SALE.contact || SALE.place}
        </Label>
      </div>
    </AbsoluteFill>
  );
};

const CloseLine: React.FC<{ delay: number; children: React.ReactNode }> = ({ delay, children }) => {
  const r = useReveal(delay, 20, 30);
  return <div style={r.style}>{children}</div>;
};

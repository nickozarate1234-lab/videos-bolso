import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C } from "../theme";

// Generador pseudoaleatorio determinista (mismo resultado en cada render)
const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/** Sombra de hojas proyectada por una ventana, que se mece despacio. */
export const LeafShadow: React.FC<{
  opacity?: number;
  color?: string;
  seed?: number;
  rotate?: number;
  x?: number;
  y?: number;
  scale?: number;
  blur?: number;
}> = ({ opacity = 0.16, color = "#5B4A3E", seed = 7, rotate = -32, x = -120, y = -260, scale = 1, blur = 9 }) => {
  const frame = useCurrentFrame();
  const leaves = useMemo(() => {
    const r = rng(seed);
    const out: { cx: number; cy: number; rx: number; ry: number; a: number }[] = [];
    // 3 ramas con hojas alternas
    for (let b = 0; b < 3; b++) {
      const bx = 120 + b * 260 + r() * 60;
      for (let i = 0; i < 13; i++) {
        const t = i / 12;
        const cy = 40 + t * 1250;
        const cx = bx + Math.sin(t * 3 + b) * 40;
        const side = i % 2 === 0 ? 1 : -1;
        out.push({
          cx: cx + side * (55 + r() * 25),
          cy: cy + r() * 30,
          rx: 70 + r() * 35,
          ry: 20 + r() * 9,
          a: side * (28 + r() * 20),
        });
      }
    }
    return out;
  }, [seed]);
  const sway = Math.sin(frame / 38) * 1.6;
  const drift = Math.sin(frame / 55) * 10;
  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "multiply", pointerEvents: "none" }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{ overflow: "visible" }}>
        <defs>
          <filter id={`leafblur-${seed}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation={blur} />
          </filter>
        </defs>
        <g
          filter={`url(#leafblur-${seed})`}
          transform={`translate(${x + drift} ${y}) rotate(${rotate + sway} 540 960) scale(${scale})`}
          fill={color}
          stroke={color}
        >
          {[0, 1, 2].map((b) => (
            <path
              key={b}
              d={`M ${140 + b * 260} 0 C ${200 + b * 260} 500, ${100 + b * 260} 900, ${160 + b * 260} 1350`}
              strokeWidth={7}
              fill="none"
            />
          ))}
          {leaves.map((l, i) => (
            <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} transform={`rotate(${l.a} ${l.cx} ${l.cy})`} />
          ))}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Grano fino de película para quitar el aspecto "digital plano". */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "multiply", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 6} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/** Fondo de estudio cálido: base crema, haz de luz de ventana, sombra de hojas y grano. */
export const Backdrop: React.FC<{
  base?: string;
  light?: string;
  leaves?: boolean;
  leafOpacity?: number;
  leafSeed?: number;
  leafRotate?: number;
  children?: React.ReactNode;
}> = ({ base = C.cream, light = "#FFF8EC", leaves = true, leafOpacity = 0.15, leafSeed = 7, leafRotate = -32, children }) => (
  <AbsoluteFill style={{ backgroundColor: base, overflow: "hidden" }}>
    {/* viñeta suave */}
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 80% at 30% 20%, ${light} 0%, rgba(255,255,255,0) 60%), radial-gradient(140% 100% at 50% 50%, rgba(0,0,0,0) 55%, rgba(80,60,45,0.16) 100%)`,
      }}
    />
    {/* haz de luz diagonal de ventana */}
    <AbsoluteFill
      style={{
        background: `linear-gradient(118deg, rgba(255,255,255,0) 18%, rgba(255,250,240,0.55) 34%, rgba(255,250,240,0.55) 52%, rgba(255,255,255,0) 68%)`,
        mixBlendMode: "soft-light",
      }}
    />
    {leaves && <LeafShadow opacity={leafOpacity} seed={leafSeed} rotate={leafRotate} />}
    {children}
    <Grain />
  </AbsoluteFill>
);

import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

import { C, LINING, SANS, SERIF } from "../theme";

export const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** En imágenes fijas (carrusel) todas las animaciones se muestran completas. */
export const StaticMode = React.createContext(false);

/** Progreso 0→1 de una animación que empieza en `delay` y dura `dur` fotogramas. */
export const useProgress = (delay = 0, dur = 18) => {
  const f = useCurrentFrame();
  const isStatic = React.useContext(StaticMode);
  if (isStatic) return 1;
  return interpolate(f - delay, [0, dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
};

/** Aparición suave: fundido + subida leve + desenfoque que se aclara. */
export const useReveal = (delay = 0, dur = 18, rise = 28) => {
  const p = useProgress(delay, dur);
  return {
    p,
    style: {
      opacity: p,
      transform: `translateY(${(1 - p) * rise}px)`,
      filter: `blur(${(1 - p) * 8}px)`,
    } as React.CSSProperties,
  };
};

/** Titular serif que aparece palabra por palabra. Usar "\n" para saltos de línea. */
export const SerifWords: React.FC<{
  text: string;
  delay?: number;
  stagger?: number;
  size?: number;
  color?: string;
  italic?: boolean;
  weight?: number;
  align?: "left" | "center" | "right";
  lineHeight?: number;
  style?: React.CSSProperties;
}> = ({ text, delay = 0, stagger = 6, size = 150, color = C.espresso, italic, weight = 400, align = "center", lineHeight = 0.95, style }) => {
  let idx = 0;
  return (
    <div
      style={{
        fontFamily: SERIF,
        fontSize: size,
        fontWeight: weight,
        fontStyle: italic ? "italic" : "normal",
        color,
        textAlign: align,
        lineHeight,
        letterSpacing: "-0.01em",
        ...LINING,
        ...style,
      }}
    >
      {text.split("\n").map((line, li) => (
        <div key={li}>
          {line.split(" ").map((w, wi) => {
            const d = delay + idx++ * stagger;
            return <Word key={wi} word={w} delay={d} />;
          })}
        </div>
      ))}
    </div>
  );
};

const Word: React.FC<{ word: string; delay: number }> = ({ word, delay }) => {
  const { style } = useReveal(delay, 20, 36);
  return <span style={{ display: "inline-block", marginRight: "0.22em", ...style }}>{word}</span>;
};

/** Etiqueta en mayúsculas espaciadas. */
export const Label: React.FC<{
  children: React.ReactNode;
  delay?: number;
  size?: number;
  color?: string;
  spacing?: number;
  weight?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, size = 30, color = C.espresso, spacing = 0.42, weight = 400, style }) => {
  const r = useReveal(delay, 22, 14);
  return (
    <div
      style={{
        fontFamily: SANS,
        fontSize: size,
        fontWeight: weight,
        letterSpacing: `${spacing}em`,
        textTransform: "uppercase",
        color,
        textAlign: "center",
        paddingLeft: `${spacing}em`, // compensa el tracking final
        ...r.style,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Línea dorada con punto central que se dibuja desde el centro. */
export const Divider: React.FC<{ delay?: number; width?: number; color?: string; style?: React.CSSProperties }> = ({
  delay = 0,
  width = 360,
  color = C.gold,
  style,
}) => {
  const p = useProgress(delay, 24);
  const half = (width / 2 - 16) * p;
  return (
    <div style={{ position: "relative", width, height: 12, margin: "0 auto", ...style }}>
      <div style={{ position: "absolute", top: 5.5, right: width / 2 + 12, width: half, height: 1.5, background: color }} />
      <div style={{ position: "absolute", top: 5.5, left: width / 2 + 12, width: half, height: 1.5, background: color }} />
      <div
        style={{
          position: "absolute",
          left: width / 2 - 4.5,
          top: 1.5,
          width: 9,
          height: 9,
          borderRadius: "50%",
          background: color,
          transform: `scale(${p})`,
        }}
      />
    </div>
  );
};

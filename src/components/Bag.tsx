import React from "react";
import { Img, staticFile } from "remotion";
import { BAGS, BagId } from "../theme";

/**
 * Bolso recortado. (cx, baseY) = centro de la base del bolso.
 * Incluye sombra de contacto para que "se apoye" sobre la superficie.
 */
export const Bag: React.FC<{
  id: BagId;
  cx?: number;
  baseY?: number;
  width?: number;
  scale?: number;
  rotate?: number;
  opacity?: number;
  shadow?: boolean;
  style?: React.CSSProperties;
}> = ({ id, cx = 540, baseY = 1300, width = 760, scale = 1, rotate = 0, opacity = 1, shadow = true, style }) => {
  const h = width / BAGS[id].ratio;
  return (
    <div
      style={{
        position: "absolute",
        left: cx - width / 2,
        top: baseY - h,
        width,
        height: h,
        opacity,
        transform: `scale(${scale}) rotate(${rotate}deg)`,
        transformOrigin: "50% 100%",
        ...style,
      }}
    >
      {shadow && (
        <div
          style={{
            position: "absolute",
            left: "6%",
            right: "6%",
            bottom: -h * 0.035,
            height: h * 0.11,
            borderRadius: "50%",
            background: "radial-gradient(closest-side, rgba(50,35,25,0.45), rgba(50,35,25,0))",
            filter: "blur(6px)",
          }}
        />
      )}
      <Img
        src={staticFile(`assets/cutouts/${id}.png`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          filter: shadow ? "drop-shadow(18px 26px 30px rgba(60,40,25,0.22))" : undefined,
        }}
      />
    </div>
  );
};

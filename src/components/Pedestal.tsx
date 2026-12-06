import React from "react";
import { C } from "../theme";

/** Pedestal cilíndrico tipo travertino. (cx, top) = centro de la cara superior. */
export const Pedestal: React.FC<{
  cx?: number;
  top?: number;
  width?: number;
  height?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ cx = 540, top = 1280, width = 760, height = 700, color = C.sand, style }) => {
  const ry = width * 0.09;
  return (
    <svg
      width={width + 40}
      height={height + ry * 2 + 40}
      viewBox={`-20 ${-ry - 20} ${width + 40} ${height + ry * 2 + 40}`}
      style={{ position: "absolute", left: cx - width / 2 - 20, top: top - ry - 20, overflow: "visible", ...style }}
    >
      <defs>
        <linearGradient id="pedBody" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#C9B8A2" />
          <stop offset="0.28" stopColor={color} />
          <stop offset="0.5" stopColor="#ECE2D4" />
          <stop offset="1" stopColor="#BBA88F" />
        </linearGradient>
        <linearGradient id="pedTop" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#F6EFE5" />
          <stop offset="1" stopColor={color} />
        </linearGradient>
        <filter id="travertine">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.045" numOctaves="4" seed="4" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.2  0 0 0 0.55 -0.12" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <clipPath id="pedClip">
          <path d={`M 0 0 L 0 ${height} L ${width} ${height} L ${width} 0 A ${width / 2} ${ry} 0 0 1 0 0 Z`} />
        </clipPath>
      </defs>
      <path d={`M 0 0 L 0 ${height} L ${width} ${height} L ${width} 0 A ${width / 2} ${ry} 0 0 1 0 0 Z`} fill="url(#pedBody)" />
      <rect x={0} y={-ry} width={width} height={height + ry} filter="url(#travertine)" clipPath="url(#pedClip)" opacity={0.32} />
      <ellipse cx={width / 2} cy={0} rx={width / 2} ry={ry} fill="url(#pedTop)" />
      <ellipse cx={width / 2} cy={0} rx={width / 2} ry={ry} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={2} />
    </svg>
  );
};

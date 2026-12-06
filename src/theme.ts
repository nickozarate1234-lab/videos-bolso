import type React from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";

export const C = {
  cream: "#F4EEE6",
  linen: "#EDE4D8",
  sand: "#E4D8C8",
  stone: "#D6C7B3",
  espresso: "#3A2E28",
  taupe: "#8C7B6E",
  gold: "#B8975A",
  goldLight: "#D8C08E",
  white: "#FFFDF9",
};

export const SERIF = "'Cormorant Garamond', 'Times New Roman', serif";
/** Números de altura uniforme (Cormorant usa números "antiguos" por defecto). */
export const LINING: React.CSSProperties = { fontVariantNumeric: "lining-nums", fontFeatureSettings: "'lnum' 1" };

export const SANS = "'Jost', 'Helvetica Neue', Arial, sans-serif";

export type BagId = "azul-lila" | "rosa" | "amarillo-dorado" | "amarillo";

export const BAGS: Record<
  BagId,
  { name: string; tone: string; tint: string; deep: string; ratio: number }
> = {
  // ratio = ancho/alto del recorte (public/assets/cutouts)
  "azul-lila": { name: "Azul rey & lila", tone: "#1F3C8F", tint: "#DFE3EE", deep: "#1B2A55", ratio: 808 / 882 },
  rosa: { name: "Rosa melocotón", tone: "#EE9C93", tint: "#F4E1DA", deep: "#7A3E37", ratio: 685 / 666 },
  "amarillo-dorado": { name: "Amarillo & oro", tone: "#F2C860", tint: "#F3E8CF", deep: "#6E5420", ratio: 838 / 795 },
  amarillo: { name: "Amarillo vainilla", tone: "#F6D98A", tint: "#F5EDD6", deep: "#6E5A26", ratio: 1031 / 783 },
};

// Datos de venta (editar aquí cuando se definan)
export const SALE = {
  price: "S/ 60",
  brand: "", // vacío mientras no haya marca
  priceNote: "cada uno",
  cta: "Pide el tuyo por DM",
  contact: "", // opcional: "@usuario" si se quiere mostrar
  place: "Hecho a mano · Lima",
};

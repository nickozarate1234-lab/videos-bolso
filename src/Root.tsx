import React from "react";
import { Composition } from "remotion";
import { PreviewA, PreviewB, PreviewC } from "./concepts/Previews";

const V = { width: 1080, height: 1920, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Preview-A-Boutique" component={PreviewA} durationInFrames={90} {...V} />
    <Composition id="Preview-B-Color" component={PreviewB} durationInFrames={90} {...V} />
    <Composition id="Preview-C-PuntoAPunto" component={PreviewC} durationInFrames={90} {...V} />
  </>
);

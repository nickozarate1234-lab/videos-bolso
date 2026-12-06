import React from "react";
import { Composition, Still } from "remotion";
import { CAROUSEL, CarouselSlide } from "./carousel/CarouselA";
import { PreviewA, PreviewB, PreviewC } from "./concepts/Previews";

const V = { width: 1080, height: 1920, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Preview-A-Boutique" component={PreviewA} durationInFrames={90} {...V} />
    <Composition id="Preview-B-Color" component={PreviewB} durationInFrames={90} {...V} />
    <Composition id="Preview-C-PuntoAPunto" component={PreviewC} durationInFrames={90} {...V} />
    {[1, 2, 3, 4, 5, 6, 7].map((n) => (
      <Still key={n} id={`Carrusel-A-0${n}`} component={CarouselSlide} defaultProps={{ slide: n }} {...CAROUSEL} />
    ))}
  </>
);

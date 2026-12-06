import React from "react";
import { Composition, Still } from "remotion";
import { CAROUSEL, CarouselSlide } from "./carousel/CarouselA";
import { PreviewA, PreviewB, PreviewC } from "./concepts/Previews";
import { VideoA, VIDEO_A_FRAMES } from "./videos/VideoA";
import { VideoB, VIDEO_B_FRAMES } from "./videos/VideoB";

const V = { width: 1080, height: 1920, fps: 30 };

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Preview-A-Boutique" component={PreviewA} durationInFrames={90} {...V} />
    <Composition id="Preview-B-Color" component={PreviewB} durationInFrames={90} {...V} />
    <Composition id="Preview-C-PuntoAPunto" component={PreviewC} durationInFrames={90} {...V} />
    <Composition id="VideoA-Boutique-24s" component={VideoA} durationInFrames={VIDEO_A_FRAMES} {...V} />
    <Composition id="VideoB-Color-18s" component={VideoB} durationInFrames={VIDEO_B_FRAMES} {...V} />
    {[1, 2, 3, 4, 5, 6, 7].map((n) => (
      <Still key={n} id={`Carrusel-A-0${n}`} component={CarouselSlide} defaultProps={{ slide: n }} {...CAROUSEL} />
    ))}
  </>
);

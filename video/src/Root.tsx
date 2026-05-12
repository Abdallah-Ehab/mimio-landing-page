import { Composition } from "remotion";
import { WalkthroughComposition } from "./WalkthroughComposition";
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT, screens } from "./config";

const GAP = 40;
let totalDuration = 60 + 60;
for (const screen of screens) {
  totalDuration += GAP;
  for (const section of screen.sections) {
    totalDuration += section.duration;
  }
}

export const Root: React.FC = () => {
  return (
    <Composition
      id="WalkthroughComposition"
      component={WalkthroughComposition}
      durationInFrames={totalDuration}
      fps={FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};

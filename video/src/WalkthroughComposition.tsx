import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";
import { screens, FPS, VIDEO_WIDTH, VIDEO_HEIGHT } from "./config";
import ScreenSlide from "./ScreenSlide";

const VERSION_GAP = 40;
const INTRO_DURATION = 60;
const OUTRO_DURATION = 60;

export const WalkthroughComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let totalDuration = INTRO_DURATION + OUTRO_DURATION;
  for (const screen of screens) {
    let screenDuration = 0;
    for (const section of screen.sections) {
      screenDuration += section.duration;
    }
    totalDuration += screenDuration + VERSION_GAP;
  }

  let offset = INTRO_DURATION;

  const screenSequences = screens.map((screen) => {
    let screenDuration = 0;
    for (const section of screen.sections) {
      screenDuration += section.duration;
    }

    const versionIntro = (
      <Sequence from={offset} durationInFrames={VERSION_GAP}>
        <VersionIntro
          frame={frame - offset}
          title={screen.title}
          isFirst={screen.id === screens[0].id}
        />
      </Sequence>
    );

    offset += VERSION_GAP;

    const content = (
      <Sequence from={offset} durationInFrames={screenDuration}>
        <ScreenSlide screen={screen} />
      </Sequence>
    );

    offset += screenDuration;
    return [versionIntro, content];
  }).flat();

  const outroStart = offset;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a1a",
        width: VIDEO_WIDTH,
        height: VIDEO_HEIGHT,
      }}
    >
      <Sequence from={0} durationInFrames={INTRO_DURATION}>
        <IntroScreen frame={frame} />
      </Sequence>
      {screenSequences}
      <Sequence from={outroStart} durationInFrames={OUTRO_DURATION}>
        <OutroScreen frame={frame - outroStart} />
      </Sequence>
    </AbsoluteFill>
  );
};

const IntroScreen: React.FC<{ frame: number }> = ({ frame }) => {
  const opacity = interpolate(frame, [0, 20, 40, 60], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = spring({ fps: FPS, frame, config: { damping: 100, stiffness: 80 } });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFD600",
        opacity,
      }}
    >
      <div style={{ textAlign: "center", transform: `scale(${scale})` }}>
        <h1
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 900,
            fontSize: 80,
            letterSpacing: "-0.03em",
            color: "#1a1a1a",
            margin: 0,
            lineHeight: 1,
          }}
        >
          MINIO
          <span
            style={{
              fontFamily: "DM Sans, sans-serif",
              fontWeight: 900,
              fontSize: 80,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            .
          </span>
        </h1>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            fontWeight: 400,
            color: "#1a1a1a",
            opacity: 0.7,
            marginTop: 16,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Creative Agency Landing Page Walkthrough
        </p>
      </div>
    </AbsoluteFill>
  );
};

const VersionIntro: React.FC<{ frame: number; title: string; isFirst: boolean }> = ({
  frame,
  title,
  isFirst,
}) => {
  const opacity = interpolate(frame, [0, 10, 30, 40], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(frame, [0, 12], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1a1a1a",
        opacity,
      }}
    >
      <div style={{ textAlign: "center", transform: `translateY(${slideY}px)` }}>
        {!isFirst && (
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#FFD600",
              marginBottom: 12,
              display: "block",
            }}
          >
            Design Variant
          </span>
        )}
        <h2
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 900,
            fontSize: 40,
            letterSpacing: "-0.02em",
            color: "#ffffff",
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            fontWeight: 400,
            color: "rgba(255,255,255,0.4)",
            marginTop: 12,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          8 sections · Full landing page overview
        </p>
      </div>
    </AbsoluteFill>
  );
};

const OutroScreen: React.FC<{ frame: number }> = ({ frame }) => {
  const opacity = interpolate(frame, [0, 20, 60], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#1a1a1a",
        opacity,
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 900,
            fontSize: 64,
            letterSpacing: "-0.03em",
            color: "#FFD600",
            margin: 0,
            lineHeight: 1,
          }}
        >
          THANK YOU
        </h1>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 16,
            fontWeight: 400,
            color: "#ffffff",
            opacity: 0.5,
            marginTop: 20,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Designed with Stitch · Built with Remotion
        </p>
      </div>
    </AbsoluteFill>
  );
};

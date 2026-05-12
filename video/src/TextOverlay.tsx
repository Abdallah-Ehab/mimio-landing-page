import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface TextOverlayProps {
  sectionName: string;
  description: string;
}

export const TextOverlay: React.FC<TextOverlayProps> = ({
  sectionName,
  description,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 15, 45, 60], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slideUp = interpolate(frame, [0, 15], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        padding: "0 80px 80px 80px",
        opacity,
        transform: `translateY(${slideUp}px)`,
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: "#FFD600",
          padding: "8px 20px",
          marginBottom: 12,
          alignSelf: "flex-start",
        }}
      >
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#1a1a1a",
          }}
        >
          {sectionName}
        </span>
      </div>
      <div
        style={{
          background: "rgba(26, 26, 26, 0.85)",
          backdropFilter: "blur(8px)",
          padding: "20px 28px",
          maxWidth: "70%",
          borderLeft: "4px solid #FFD600",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 20,
            fontWeight: 400,
            lineHeight: 1.5,
            color: "#ffffff",
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>
    </AbsoluteFill>
  );
};

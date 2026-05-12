import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";
import type { ScreenData, Section } from "./config";
import { FPS } from "./config";

interface ScreenSlideProps {
  screen: ScreenData;
}

const SECTION_COLORS: Record<string, string> = {
  Hero: "#FFD600",
  "Client Logos": "#1a1a1a",
  "Featured Work": "#ffffff",
  "Campaign Spotlight": "#FFD600",
  "Blog / Insights": "#ffffff",
  "Press / Media": "#1a1a1a",
  Contact: "#FFD600",
  Footer: "#1a1a1a",
};

const SECTION_ACCENTS: Record<string, string> = {
  Hero: "#FF1493",
  "Client Logos": "#FFD600",
  "Featured Work": "#FFD600",
  "Campaign Spotlight": "#1a1a1a",
  "Blog / Insights": "#FFD600",
  "Press / Media": "#FFD600",
  Contact: "#1a1a1a",
  Footer: "#FFD600",
};

function getSectionIndex(screen: ScreenData, frame: number): number {
  let accumulated = 0;
  for (let i = 0; i < screen.sections.length; i++) {
    if (frame < accumulated + screen.sections[i].duration) return i;
    accumulated += screen.sections[i].duration;
  }
  return screen.sections.length - 1;
}

function getSectionFrame(screen: ScreenData, frame: number): number {
  let accumulated = 0;
  for (const s of screen.sections) {
    if (frame < accumulated + s.duration) return frame - accumulated;
    accumulated += s.duration;
  }
  return screen.sections[screen.sections.length - 1].duration - 1;
}

function getTotalDuration(screen: ScreenData): number {
  return screen.sections.reduce((a, s) => a + s.duration, 0);
}

export default function ScreenSlide({ screen }: ScreenSlideProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = getTotalDuration(screen);
  const idx = getSectionIndex(screen, frame);
  const local = getSectionFrame(screen, frame);
  const section = screen.sections[idx];
  const bg = SECTION_COLORS[section.name] || "#ffffff";
  const accent = SECTION_ACCENTS[section.name] || "#FFD600";
  const isDark = bg === "#1a1a1a";
  const textColor = isDark ? "#ffffff" : "#1a1a1a";
  const accentText = isDark ? accent : accent;

  const exitFrom = SECTION_COLORS[screen.sections[Math.min(idx + 1, screen.sections.length - 1)]?.name] || bg;
  const progress = interpolate(local, [0, section.duration], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const cardScale = spring({ fps, frame: local, config: { damping: 80, stiffness: 120 } });
  const cardOpacity = interpolate(local, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const slideUp = interpolate(local, [0, 12], [40, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const titleReveal = interpolate(local, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const descReveal = interpolate(local, [15, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const descSlide = interpolate(local, [15, 30], [20, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const nextAt = section.duration - 15;
  const exitOpacity = interpolate(local, [nextAt, section.duration], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const isFirst = idx === 0;
  const isLast = idx === screen.sections.length - 1;
  const sectionNum = idx + 1;
  const totalSections = screen.sections.length;

  return (
    <AbsoluteFill
      style={{
        opacity: exitOpacity,
        transform: `scale(${cardScale})`,
        backgroundColor: bg,
        transition: "background-color 0.3s",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${slideUp}px)`,
          width: "80%",
          maxWidth: 1400,
          opacity: cardOpacity,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 24,
            opacity: titleReveal,
          }}
        >
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: isDark ? "#ffffff" : "#1a1a1a",
              opacity: 0.5,
            }}
          >
            Section {sectionNum} / {totalSections}
          </span>
          <span
            style={{
              width: 40,
              height: 2,
              backgroundColor: isDark ? accent : "#1a1a1a",
              opacity: 0.3,
            }}
          />
          <span
            style={{
              display: "inline-block",
              background: accent,
              padding: "6px 18px",
              fontFamily: "Inter, sans-serif",
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: isDark ? "#1a1a1a" : "#1a1a1a",
            }}
          >
            {section.name}
          </span>
        </div>

        <h1
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 900,
            fontSize: 72,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            color: textColor,
            margin: "0 0 24px 0",
            opacity: titleReveal,
          }}
        >
          {section.name === "Hero" && (
            <>
              If you&apos;re looking for a<br />
              <span style={{ color: "#FF1493", fontStyle: "italic" }}>creative</span>
              <br />
              agency that actually gives a damn.
            </>
          )}
          {section.name === "Client Logos" && "Trusted by Industry Leaders"}
          {section.name === "Featured Work" && "THE WORK."}
          {section.name === "Campaign Spotlight" && "NOISE CANCEL"}
          {section.name === "Blog / Insights" && "GET TO KNOW US!"}
          {section.name === "Press / Media" && "As Featured In"}
          {section.name === "Contact" && "CONTACT US!"}
          {section.name === "Footer" && "MINIO"}
        </h1>

        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 22,
            fontWeight: 400,
            lineHeight: 1.6,
            color: isDark ? "rgba(255,255,255,0.7)" : "rgba(26,26,26,0.7)",
            maxWidth: 700,
            margin: "0 auto",
            opacity: descReveal,
            transform: `translateY(${descSlide}px)`,
          }}
        >
          {section.description}
        </p>
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 8,
          opacity: exitOpacity,
        }}
      >
        {screen.sections.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === idx ? 32 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: i === idx ? accent : isDark ? "rgba(255,255,255,0.2)" : "rgba(26,26,26,0.2)",
              transition: "all 0.2s",
            }}
          />
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 3,
          width: `${progress * 100}%`,
          backgroundColor: accent,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 40,
          right: 40,
          width: 80,
          height: 80,
          borderRadius: 40,
          border: `2px solid ${isDark ? "rgba(255,255,255,0.15)" : "rgba(26,26,26,0.1)"}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: exitOpacity,
        }}
      >
        <span
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontWeight: 900,
            fontSize: 14,
            color: accent,
          }}
        >
          {String(sectionNum).padStart(2, "0")}
        </span>
      </div>
    </AbsoluteFill>
  );
}

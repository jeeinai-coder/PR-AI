import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PhotoBackground } from "./PhotoBackground";
import { JeeAvatar } from "./JeeAvatar";

export type Slide = {
  label?: string;
  title: string;
  body?: string;
};

export type InstaReelProps = {
  slides: Slide[];
  slideFrames: number;
  bgColor: string;
  textColor: string;
  accentColor: string;
  bgImage: string;
};

// Video Reels Instagram: beberapa slaid teks, satu selepas satu.
// Ubah ayat dalam Root.tsx (defaultProps → slides).
const SlideView: React.FC<
  Slide & { textColor: string; accentColor: string; frames: number }
> = ({ label, title, body, textColor, accentColor, frames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleIn = spring({ frame, fps, config: { damping: 200 } });
  const bodyIn = spring({ frame: frame - 12, fps, config: { damping: 200 } });
  const fadeOut = interpolate(frame, [frames - 8, frames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const barWidth = interpolate(frame, [6, 30], [0, 300], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-start",
        alignItems: "center",
        padding: 72,
        paddingTop: 200,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(255, 244, 230, 0.88)",
          borderRadius: 48,
          padding: "72px 64px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
        }}
      >
      {label ? (
        <div
          style={{
            color: accentColor,
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
            marginBottom: 32,
            opacity: titleIn,
          }}
        >
          {label}
        </div>
      ) : null}
      <div
        style={{
          color: textColor,
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.1,
          textAlign: "center",
          opacity: titleIn,
          transform: `translateY(${interpolate(titleIn, [0, 1], [60, 0])}px)`,
        }}
      >
        {title}
      </div>
      <div
        style={{
          height: 12,
          width: barWidth,
          backgroundColor: accentColor,
          borderRadius: 6,
          margin: "48px 0",
        }}
      />
      {body ? (
        <div
          style={{
            color: textColor,
            fontSize: 56,
            lineHeight: 1.35,
            textAlign: "center",
            opacity: bodyIn,
            transform: `translateY(${interpolate(bodyIn, [0, 1], [40, 0])}px)`,
          }}
        >
          {body}
        </div>
      ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const InstaReel: React.FC<InstaReelProps> = ({
  slides,
  slideFrames,
  bgColor,
  textColor,
  accentColor,
  bgImage,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        fontFamily: "Arial, Helvetica, sans-serif",
      }}
    >
      <PhotoBackground src={bgImage} />
      {slides.map((s, i) => (
        <Sequence
          key={i}
          from={i * slideFrames}
          durationInFrames={slideFrames}
        >
          <SlideView
            {...s}
            textColor={textColor}
            accentColor={accentColor}
            frames={slideFrames}
          />
        </Sequence>
      ))}
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
        <div style={{ marginBottom: -20 }}>
          <JeeAvatar height={1000} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

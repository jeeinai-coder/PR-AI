import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Watak kartun Jee: tinggi lampai, kulit sawo matang, berkaca mata, rambut kelabu.
// Warna boleh diubah di sini.
const SKIN = "#B07A4F";
const SKIN_SHADE = "#9A6841";
const HAIR = "#A7A9AC";
const HAIR_LIGHT = "#C9CBCE";
const SHIRT = "#FF7A59";
const PANTS = "#2E3440";
const SHOES = "#1B1B2F";
const LINE = "#1B1B2F";

export const JeeAvatar: React.FC<{ height: number }> = ({ height }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Masuk dari bawah, kemudian bernafas perlahan.
  const enter = spring({ frame: frame - 5, fps, config: { damping: 18 } });
  const bob = Math.sin(frame / 18) * 4;
  // Melambai pada 2.5 saat pertama.
  const wave = frame < 75 ? Math.sin(frame / 4) * 18 : 0;
  const armUp = interpolate(frame, [60, 85], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rightArmAngle = -150 * armUp + wave * armUp;

  return (
    <svg
      viewBox="0 0 400 1000"
      height={height}
      width={height * 0.4}
      style={{
        transform: `translateY(${interpolate(enter, [0, 1], [height, 0]) + bob}px)`,
        overflow: "visible",
        filter: "drop-shadow(0 20px 30px rgba(0,0,0,0.35))",
      }}
    >
      {/* kaki */}
      <rect x={160} y={560} width={34} height={380} rx={14} fill={PANTS} />
      <rect x={206} y={560} width={34} height={380} rx={14} fill={PANTS} />
      <ellipse cx={172} cy={950} rx={34} ry={16} fill={SHOES} />
      <ellipse cx={228} cy={950} rx={34} ry={16} fill={SHOES} />

      {/* lengan kiri */}
      <g transform="rotate(8 150 330)">
        <rect x={132} y={320} width={30} height={250} rx={15} fill={SHIRT} />
        <circle cx={147} cy={580} r={18} fill={SKIN} />
      </g>

      {/* badan */}
      <path
        d="M150,300 Q200,285 250,300 L258,580 L142,580 Z"
        fill={SHIRT}
      />
      <path d="M185,300 L200,330 L215,300" fill="none" stroke="#FFF4E6" strokeWidth={6} />
      <rect x={142} y={560} width={116} height={22} rx={6} fill={PANTS} />

      {/* lengan kanan (melambai) */}
      <g transform={`rotate(${-8 + rightArmAngle} 250 330)`}>
        <rect x={238} y={320} width={30} height={250} rx={15} fill={SHIRT} />
        <circle cx={253} cy={580} r={18} fill={SKIN} />
      </g>

      {/* leher */}
      <rect x={185} y={250} width={30} height={50} rx={10} fill={SKIN_SHADE} />

      {/* telinga */}
      <ellipse cx={137} cy={190} rx={12} ry={20} fill={SKIN_SHADE} />
      <ellipse cx={263} cy={190} rx={12} ry={20} fill={SKIN_SHADE} />

      {/* kepala */}
      <ellipse cx={200} cy={185} rx={64} ry={80} fill={SKIN} />

      {/* rambut kelabu */}
      <path
        d="M134,175 Q130,95 200,92 Q272,92 266,175 Q256,130 222,125 Q200,140 168,128 Q142,138 134,175 Z"
        fill={HAIR}
      />
      <path d="M170,110 Q205,96 240,112" fill="none" stroke={HAIR_LIGHT} strokeWidth={6} strokeLinecap="round" />

      {/* kening */}
      <path d="M160,160 Q175,153 190,160" fill="none" stroke={HAIR} strokeWidth={5} strokeLinecap="round" />
      <path d="M210,160 Q225,153 240,160" fill="none" stroke={HAIR} strokeWidth={5} strokeLinecap="round" />

      {/* mata */}
      <circle cx={176} cy={185} r={6} fill={LINE} />
      <circle cx={224} cy={185} r={6} fill={LINE} />

      {/* cermin mata */}
      <rect x={152} y={168} width={46} height={36} rx={10} fill="rgba(255,255,255,0.15)" stroke={LINE} strokeWidth={5} />
      <rect x={202} y={168} width={46} height={36} rx={10} fill="rgba(255,255,255,0.15)" stroke={LINE} strokeWidth={5} />
      <path d="M198,182 L202,182" stroke={LINE} strokeWidth={5} />
      <path d="M152,182 L138,178" stroke={LINE} strokeWidth={4} />
      <path d="M248,182 L262,178" stroke={LINE} strokeWidth={4} />

      {/* hidung & senyum */}
      <path d="M200,195 Q195,215 204,218" fill="none" stroke={SKIN_SHADE} strokeWidth={4} strokeLinecap="round" />
      <path d="M178,232 Q200,250 222,232" fill="none" stroke={LINE} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
};

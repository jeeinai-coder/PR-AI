import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Watak kartun Jee: tinggi lampai, kulit sawo matang, berkaca mata,
// rambut kelabu panjang paras bahu, kemeja berkolar biru gelap.
// Warna boleh diubah di sini.
const SKIN = "#B07A4F";
const SKIN_SHADE = "#9A6841";
const HAIR = "#A7A9AC";
const HAIR_LIGHT = "#C9CBCE";
const SHIRT = "#1F3A5F"; // biru gelap
const SHIRT_LIGHT = "#2E5080";
const COLLAR = "#F2F4F7";
const PANTS = "#7A7F88"; // kelabu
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
      {/* garis butang */}
      <path d="M200,318 L200,560" stroke={SHIRT_LIGHT} strokeWidth={4} />
      {[360, 410, 460, 510].map((y) => (
        <circle key={y} cx={200} cy={y} r={5} fill={COLLAR} />
      ))}
      {/* poket */}
      <rect x={215} y={360} width={28} height={30} rx={4} fill="none" stroke={SHIRT_LIGHT} strokeWidth={3} />
      {/* kolar */}
      <path d="M176,292 L200,318 L188,340 L166,304 Z" fill={COLLAR} />
      <path d="M224,292 L200,318 L212,340 L234,304 Z" fill={COLLAR} />
      <rect x={142} y={560} width={116} height={22} rx={6} fill={PANTS} />

      {/* lengan kanan (melambai) */}
      <g transform={`rotate(${-8 + rightArmAngle} 250 330)`}>
        <rect x={238} y={320} width={30} height={250} rx={15} fill={SHIRT} />
        <circle cx={253} cy={580} r={18} fill={SKIN} />
      </g>

      {/* leher */}
      <rect x={185} y={250} width={30} height={50} rx={10} fill={SKIN_SHADE} />

      {/* rambut panjang (belakang), paras bahu */}
      <path
        d="M128,170 Q120,95 200,88 Q280,95 272,170 L282,300 Q262,318 238,306 L236,230 L164,230 L162,306 Q138,318 118,300 Z"
        fill={HAIR}
      />

      {/* telinga */}
      <ellipse cx={137} cy={190} rx={12} ry={20} fill={SKIN_SHADE} />
      <ellipse cx={263} cy={190} rx={12} ry={20} fill={SKIN_SHADE} />

      {/* kepala */}
      <ellipse cx={200} cy={185} rx={64} ry={80} fill={SKIN} />

      {/* rambut kelabu */}
      <path
        d="M130,240 Q122,100 200,92 Q278,100 270,240 Q262,150 236,128 Q205,142 174,124 Q140,150 130,240 Z"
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

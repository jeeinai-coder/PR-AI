import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// Latar pemandangan hutan yang dilukis (tiada fail gambar diperlukan).
// Pokok, kabus dan cahaya matahari bergerak perlahan.

const W = 1080;
const H = 1920;

// Nombor rawak tetap supaya pokok sama setiap kali render.
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
};

type Layer = {
  baseY: number;
  minH: number;
  maxH: number;
  count: number;
  color: string;
  drift: number;
  seed: number;
};

const layers: Layer[] = [
  { baseY: 1050, minH: 260, maxH: 420, count: 18, color: "#9DBFA4", drift: 10, seed: 1 },
  { baseY: 1250, minH: 340, maxH: 540, count: 15, color: "#6E9E7A", drift: 20, seed: 2 },
  { baseY: 1480, minH: 420, maxH: 660, count: 12, color: "#3F7352", drift: 35, seed: 3 },
  { baseY: 1760, minH: 520, maxH: 820, count: 9, color: "#1F4A33", drift: 55, seed: 4 },
];

const pine = (cx: number, baseY: number, h: number) => {
  const w = h * 0.42;
  const tiers = 4;
  let d = "";
  for (let t = 0; t < tiers; t++) {
    const top = baseY - h + (t * h) / (tiers + 1);
    const bottom = top + (h / (tiers + 1)) * 1.9;
    const half = (w / 2) * ((t + 1.4) / (tiers + 0.4));
    d += `M${cx},${top} L${cx + half},${bottom} L${cx - half},${bottom} Z `;
  }
  // batang
  d += `M${cx - w * 0.05},${baseY - h * 0.1} h${w * 0.1} V${baseY + 40} h${-w * 0.1} Z`;
  return d;
};

const LayerView: React.FC<{ layer: Layer; frame: number }> = ({ layer, frame }) => {
  const shift = interpolate(frame, [0, 450], [0, -layer.drift]);
  const spacing = (W + 300) / layer.count;
  let d = "";
  for (let i = 0; i < layer.count; i++) {
    const r1 = rand(layer.seed * 100 + i);
    const r2 = rand(layer.seed * 200 + i);
    const cx = -150 + i * spacing + r1 * spacing * 0.6;
    const h = layer.minH + r2 * (layer.maxH - layer.minH);
    d += pine(cx, layer.baseY + r1 * 40, h);
  }
  return (
    <g transform={`translate(${shift},0)`}>
      <path d={d} fill={layer.color} />
      <rect x={-200} y={layer.baseY + 30} width={W + 400} height={H} fill={layer.color} />
    </g>
  );
};

export const ForestBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const mistX = interpolate(frame, [0, 450], [0, 120]);
  const rayOpacity = interpolate(Math.sin(frame / 25), [-1, 1], [0.25, 0.45]);

  return (
    <AbsoluteFill>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE9C7" />
            <stop offset="0.45" stopColor="#F3EBD3" />
            <stop offset="1" stopColor="#CFE0C9" />
          </linearGradient>
          <radialGradient id="sun" cx="0.72" cy="0.22" r="0.35">
            <stop offset="0" stopColor="#FFF8E1" stopOpacity="1" />
            <stop offset="1" stopColor="#FFF8E1" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <filter id="blur">
            <feGaussianBlur stdDeviation="30" />
          </filter>
        </defs>

        <rect width={W} height={H} fill="url(#sky)" />
        <rect width={W} height={H} fill="url(#sun)" />

        {layers.slice(0, 2).map((l) => (
          <LayerView key={l.seed} layer={l} frame={frame} />
        ))}

        {/* kabus */}
        <g filter="url(#blur)" opacity={0.7}>
          <ellipse cx={200 + mistX} cy={1300} rx={500} ry={70} fill="#FFFFFF" />
          <ellipse cx={850 - mistX} cy={1420} rx={450} ry={60} fill="#FFFFFF" />
        </g>

        {layers.slice(2).map((l) => (
          <LayerView key={l.seed} layer={l} frame={frame} />
        ))}

        {/* cahaya matahari */}
        <g opacity={rayOpacity}>
          <polygon points="760,300 820,300 520,1800 300,1800" fill="url(#ray)" />
          <polygon points="840,320 880,320 760,1800 620,1800" fill="url(#ray)" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

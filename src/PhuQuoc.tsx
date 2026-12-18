import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Video itinerari Phu Quoc 9:16 (Escape to Paradise, 10-13 Jan 2027).
// Tukar teks setiap tempat dalam senarai DAYS di bawah.

const NAVY = "#0B2A3C";
const DEEP = "#061A26";
const GOLD = "#E6C27A";

const SANS = "PQSans, Arial, sans-serif";
const SERIF = "PQSerif, Georgia, serif";

// Muat font dari public/phuquoc/fonts sebelum video dirakam
const FONT_FILES: [string, string, string, string][] = [
  ["PQSans", "InterDisplay-Black.otf", "900", "normal"],
  ["PQSans", "InterDisplay-ExtraBold.otf", "800", "normal"],
  ["PQSans", "InterDisplay-SemiBold.otf", "600", "normal"],
  ["PQSans", "InterDisplay-Medium.otf", "500", "normal"],
  ["PQSerif", "Caladea-Regular.ttf", "400", "normal"],
  ["PQSerif", "Caladea-Italic.ttf", "400", "italic"],
  ["PQSerif", "Caladea-Bold.ttf", "700", "normal"],
  ["PQSerif", "Caladea-BoldItalic.ttf", "700", "italic"],
];

if (typeof document !== "undefined") {
  const handle = delayRender("Muat font Phu Quoc");
  Promise.all(
    FONT_FILES.map(([family, file, weight, style]) =>
      new FontFace(family, `url(${staticFile(`phuquoc/fonts/${file}`)})`, { weight, style })
        .load()
        .then((f) => document.fonts.add(f)),
    ),
  )
    .then(() => continueRender(handle))
    .catch((err) => cancelRender(err));
}

type Place = {
  time: string;
  icon: string;
  kicker: string; // label kecil di atas nama tempat
  title: string;
  details: string[]; // muncul satu demi satu
  img?: string; // tiada gambar: babak grafik dengan ikon besar
  more?: string[]; // gambar tambahan, bertukar dalam babak yang sama
  focus?: string; // kedudukan gambar, contoh "50% 30%"
  flight?: { from: string; fromName: string; fromTime: string; to: string; toName: string; toTime: string };
};

type Day = {
  num: number;
  day: string;
  date: string;
  theme: string;
  places: Place[];
};

const DAYS: Day[] = [
  {
    num: 1,
    day: "AHAD",
    date: "10 JANUARI 2027",
    theme: "Grand World & Sunset Sanato",
    places: [
      {
        time: "05.40 PAGI",
        icon: "🧳",
        kicker: "Titik berkumpul",
        title: "KLIA, Sepang",
        details: ["Berkumpul sebelum bertolak", "Daftar masuk bersama rombongan", "Datang awal, jangan lewat!"],
      },
      {
        time: "08.40",
        icon: "✈️",
        kicker: "AirAsia AK543 · penerbangan terus",
        title: "Terbang ke Phu Quoc",
        details: ["Sarapan dalam penerbangan", "Disambut wakil tempatan di lapangan terbang"],
        flight: { from: "KUL", fromName: "Kuala Lumpur", fromTime: "08.40", to: "PQC", toName: "Phu Quoc", toTime: "09.30" },
      },
      {
        time: "PAGI",
        icon: "🎋",
        kicker: "Grand World",
        title: "Bamboo Legend",
        details: ["Bangunan buluh yang megah", "Bandar ala Venice yang berwarna-warni", "Makan tengah hari: Restoran Halal Venice"],
        img: "grandworld",
      },
      {
        time: "TENGAH HARI",
        icon: "🚤",
        kicker: "Grand World",
        title: "Water Taxi & Pearl Farm",
        details: ["Naik bot menyusuri terusan", "Singgah di ladang mutiara", "Lihat mutiara asli Phu Quoc"],
        img: "watertaxi",
      },
      {
        time: "16.00",
        icon: "🏨",
        kicker: "Hotel 5 bintang · 3 malam",
        title: "Best Western Premier Sonasea",
        details: ["Daftar masuk & solat", "Lobi mewah, bilik selesa", "Kolam renang tepi pantai"],
        img: "lobi",
        more: ["bilik", "kolam"],
      },
      {
        time: "17.00",
        icon: "🌅",
        kicker: "Matahari terbenam",
        title: "Sunset Sanato",
        details: ["Bergambar dengan langit jingga", "Singgah di King Kong Mart", "Makan malam: Restoran Jawaher", "21.00 pertunjukan api di hotel 🔥"],
        img: "sanato",
        more: ["sanato2", "sanato3"],
      },
    ],
  },
  {
    num: 2,
    day: "ISNIN",
    date: "11 JANUARI 2027",
    theme: "Hon Thom & Sunset Town",
    places: [
      {
        time: "09.00",
        icon: "🚡",
        kicker: "Kereta kabel rentas laut",
        title: "Hon Thom",
        details: ["Antara kereta kabel terpanjang di dunia", "18 peserta setiap kabin", "Pemandangan laut biru dari atas"],
        img: "cover",
        focus: "62% 35%",
        more: ["honthom"],
      },
      {
        time: "PAGI",
        icon: "🎢",
        kicker: "Pulau Hon Thom",
        title: "Roller Coaster & Eagle Eye",
        details: ["Roller coaster kayu di tengah hutan", "Eagle Eye Observatory", "13.30 kereta kabel pulang"],
        img: "rollercoaster",
        more: ["rollercoaster2"],
      },
      {
        time: "14.15",
        icon: "💋",
        kicker: "Makan tengah hari: Restoran Sarah",
        title: "Sunset Town & Kiss Bridge",
        details: ["Solat Zuhur, kemudian ke Sunset Town", "Bandar ala Mediterranean", "Bergambar di Kiss Bridge"],
        img: "kissbridge",
      },
      {
        time: "MALAM",
        icon: "🎆",
        kicker: "Pertunjukan atas laut · 30 minit",
        title: "Symphony of the Sea",
        details: ["Aksi jetski laju", "Flyboard terbang hingga 15 meter", "Makan malam: Steamboat, Restoran Hong Kong"],
        img: "symphony",
      },
    ],
  },
  {
    num: 3,
    day: "SELASA",
    date: "12 JANUARI 2027",
    theme: "VinWonders",
    places: [
      {
        time: "PAGI",
        icon: "🏝️",
        kicker: "Santai di hotel",
        title: "Masa Bebas",
        details: ["Sarapan dengan pilihan halal", "Berenang atau berehat", "10.45 bertolak makan tengah hari"],
        img: "kolam",
      },
      {
        time: "PETANG",
        icon: "🎡",
        kicker: "Taman tema",
        title: "VinWonders",
        details: ["Ikon penyu gergasi", "Permainan untuk semua umur", "Seronok sepanjang hari"],
        img: "vinwonders",
      },
      {
        time: "MALAM",
        icon: "🧜‍♀️",
        kicker: "Di VinWonders",
        title: "Mermaid & Once Show",
        details: ["Duyung berenang bersama ikan", "Once Show yang memukau", "Makan malam: Restoran Jawaher"],
        img: "mermaid",
        focus: "50% 45%",
        more: ["mermaid2"],
      },
    ],
  },
  {
    num: 4,
    day: "RABU",
    date: "13 JANUARI 2027",
    theme: "Pulang ke Kuala Lumpur",
    places: [
      {
        time: "PAGI",
        icon: "🎁",
        kicker: "Cenderamata untuk setiap peserta",
        title: "Kenangan Vietnam",
        details: ["Sarapan & masa bebas", "Daftar keluar hotel", "Bas VIP ke lapangan terbang"],
        img: "aodai",
        more: ["nonla", "basdalam"],
      },
      {
        time: "14.05",
        icon: "✈️",
        kicker: "AirAsia AK546",
        title: "Terbang Pulang",
        details: ["Pulang dengan seribu kenangan"],
        flight: { from: "PQC", fromName: "Phu Quoc", fromTime: "14.05", to: "KUL", toName: "Kuala Lumpur", toTime: "16.55" },
      },
    ],
  },
];

const INTRO = 165;
const DAY_CARD = 66;
const PLACE = 114;
const OUTRO = 165;

export const PHUQUOC_DURATION =
  INTRO +
  DAYS.length * DAY_CARD +
  DAYS.reduce((n, d) => n + d.places.length, 0) * PLACE +
  OUTRO;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const useIn = (delay: number, damping = 200) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping }, durationInFrames: 22 });
};

// Teks muncul dengan naik perlahan dan kabur hilang
const Reveal: React.FC<{ delay: number; children: React.ReactNode; dist?: number }> = ({
  delay,
  children,
  dist = 40,
}) => {
  const p = useIn(delay);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * dist}px)`,
        filter: `blur(${(1 - p) * 8}px)`,
      }}
    >
      {children}
    </div>
  );
};

// Garisan emas yang memanjang
const GoldLine: React.FC<{ delay: number; width: number }> = ({ delay, width }) => {
  const p = useIn(delay);
  return <div style={{ height: 3, width: width * p, backgroundColor: GOLD }} />;
};

// Gambar penuh skrin dengan zoom perlahan
const KenBurns: React.FC<{ src: string; dur: number; focus?: string; from?: number; to?: number }> = ({
  src,
  dur,
  focus = "50% 50%",
  from = 1.08,
  to = 1.22,
}) => {
  const frame = useCurrentFrame();
  const s = interpolate(frame, [0, dur], [from, to]);
  return (
    <Img
      src={staticFile(`phuquoc/${src}.jpg`)}
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: focus,
        transform: `scale(${s})`,
        transformOrigin: focus,
      }}
    />
  );
};

// Kilauan cahaya lembut yang melintas
const Shine: React.FC<{ delay: number }> = ({ delay }) => {
  const frame = useCurrentFrame();
  const x = interpolate(frame - delay, [0, 30], [-60, 160], clamp);
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(115deg, rgba(255,255,255,0) ${x - 20}%, rgba(255,240,210,0.22) ${x}%, rgba(255,255,255,0) ${x + 20}%)`,
        pointerEvents: "none",
      }}
    />
  );
};

const Logos: React.FC<{ width?: number }> = ({ width = 640 }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 30,
      backgroundColor: "white",
      borderRadius: 24,
      padding: "18px 34px",
      width,
    }}
  >
    <Img src={staticFile("phuquoc/logo-gojannah.png")} style={{ height: 86 }} />
    <div style={{ width: 2, height: 70, backgroundColor: "#ccc" }} />
    <Img src={staticFile("phuquoc/logo-sasia.png")} style={{ height: 86 }} />
  </div>
);

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [INTRO - 12, INTRO], [1, 0], clamp);
  const tag = useIn(70, 12);
  return (
    <AbsoluteFill style={{ backgroundColor: DEEP, opacity: out }}>
      <KenBurns src="cover" dur={INTRO} from={1.25} to={1.05} focus="50% 40%" />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(6,26,38,0.55) 0%, rgba(6,26,38,0) 22%, rgba(6,26,38,0) 42%, rgba(6,26,38,0.92) 68%, ${DEEP} 100%)`,
        }}
      />
      <Shine delay={20} />
      <div style={{ position: "absolute", top: 110, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Reveal delay={4}>
          <Logos width={560} />
        </Reveal>
      </div>
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 190, color: "white", textAlign: "center" }}>
        <Reveal delay={12}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, letterSpacing: 10, color: GOLD }}>
            INCENTIVE & APPRECIATION TRIP
          </div>
        </Reveal>
        <Reveal delay={20} dist={70}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 200, lineHeight: 1, marginTop: 24, letterSpacing: 6 }}>
            ESCAPE
          </div>
        </Reveal>
        <Reveal delay={30} dist={70}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 124, lineHeight: 1, color: GOLD }}>
            to Paradise
          </div>
        </Reveal>
        <div style={{ margin: "44px 0 34px" }}>
          <GoldLine delay={40} width={220} />
        </div>
        <Reveal delay={46}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 78, letterSpacing: 6 }}>PHU QUOC, VIETNAM</div>
        </Reveal>
        <div
          style={{
            marginTop: 30,
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 48,
            color: DEEP,
            backgroundColor: GOLD,
            padding: "14px 40px",
            borderRadius: 60,
            transform: `scale(${tag})`,
          }}
        >
          10–13 JANUARI 2027 · 4H3M
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const DayCard: React.FC<{ day: Day }> = ({ day }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const open = interpolate(frame, [0, 14], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const num = spring({ frame: frame - 6, fps, config: { damping: 14, mass: 0.9 } });
  const out = interpolate(frame, [DAY_CARD - 10, DAY_CARD], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: DEEP }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 45%, ${NAVY} 0%, ${DEEP} 70%)`,
          clipPath: `inset(${(1 - open) * 50}% 0 ${(1 - open) * 50}% 0)`,
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center",
          opacity: out,
        }}
      >
        <Reveal delay={6}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 44, letterSpacing: 16, color: GOLD }}>HARI</div>
        </Reveal>
        <div
          style={{
            fontFamily: SERIF,
            fontWeight: 700,
            fontSize: 560,
            lineHeight: 0.95,
            color: "transparent",
            backgroundImage: `linear-gradient(180deg, #FFF3D6 0%, ${GOLD} 55%, #B8893A 100%)`,
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            transform: `scale(${0.6 + num * 0.4})`,
            opacity: num,
          }}
        >
          {day.num}
        </div>
        <GoldLine delay={14} width={180} />
        <Reveal delay={16}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 56, letterSpacing: 6, marginTop: 34 }}>
            {day.day}, {day.date}
          </div>
        </Reveal>
        <Reveal delay={24}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 66, color: GOLD, marginTop: 22, padding: "0 70px" }}>
            {day.theme}
          </div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const FRAME_TOP = 210;
const FRAME_H = 770;

// Gambar babak: dalam bingkai emas atas latar kabur, boleh bertukar beberapa gambar
const Visual: React.FC<{ place: Place; index: number }> = ({ place, index }) => {
  const frame = useCurrentFrame();
  if (place.flight) return <FlightVisual place={place} />;
  if (!place.img) return <GraphicVisual place={place} />;
  const imgs = [place.img, ...(place.more ?? [])];
  const slot = PLACE / imgs.length;
  return (
    <AbsoluteFill>
      {imgs.map((src, i) => {
        const start = i * slot;
        const op = i === 0 ? 1 : interpolate(frame, [start - 6, start + 6], [0, 1], clamp);
        const zoom = interpolate(frame - start, [0, slot + 10], index % 2 ? [1.16, 1.04] : [1.04, 1.16]);
        const full = src === "cover";
        const pic = (
          <Img
            src={staticFile(`phuquoc/${src}.jpg`)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: i === 0 && place.focus ? place.focus : "50% 50%",
              transform: `scale(${zoom})`,
            }}
          />
        );
        if (full) {
          return (
            <AbsoluteFill key={src} style={{ opacity: op }}>
              {pic}
            </AbsoluteFill>
          );
        }
        return (
          <AbsoluteFill key={src} style={{ opacity: op }}>
            <Img
              src={staticFile(`phuquoc/${src}.jpg`)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "blur(36px) brightness(0.55) saturate(1.3)",
                transform: "scale(1.3)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: FRAME_TOP,
                left: 60,
                right: 60,
                height: FRAME_H,
                borderRadius: 40,
                overflow: "hidden",
                border: `3px solid ${GOLD}`,
                boxShadow: "0 40px 90px rgba(0,0,0,0.55)",
              }}
            >
              {pic}
            </div>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

// Latar mewah biru gelap dengan cahaya emas berputar
const LuxBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, #154560 0%, ${NAVY} 40%, ${DEEP} 80%)` }}>
      <AbsoluteFill
        style={{
          background: `repeating-conic-gradient(from ${frame * 0.6}deg at 50% 30%, rgba(230,194,122,0.10) 0deg 6deg, rgba(230,194,122,0) 6deg 18deg)`,
          maskImage: "radial-gradient(circle at 50% 30%, black 0%, transparent 60%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 30%, black 0%, transparent 60%)",
        }}
      />
      {[0, 1, 2].map((i) => {
        const r = ((frame * 4 + i * 160) % 480) + 260;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 540 - r / 2,
              top: 590 - r / 2,
              width: r,
              height: r,
              borderRadius: "50%",
              border: `2px solid ${GOLD}`,
              opacity: interpolate(r, [260, 740], [0.6, 0]),
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Babak tanpa gambar: ikon besar yang bercahaya
const GraphicVisual: React.FC<{ place: Place }> = ({ place }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 4, fps, config: { damping: 11 } });
  const float = Math.sin(frame / 12) * 12;
  return (
    <AbsoluteFill>
      <LuxBackdrop />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 590 - 190,
          textAlign: "center",
          fontSize: 300,
          lineHeight: "380px",
          transform: `translateY(${float}px) scale(${pop})`,
          filter: "drop-shadow(0 0 50px rgba(230,194,122,0.55))",
        }}
      >
        {place.icon}
      </div>
    </AbsoluteFill>
  );
};

// Babak penerbangan: laluan dari bandar ke bandar dengan kapal terbang bergerak
const FlightVisual: React.FC<{ place: Place }> = ({ place }) => {
  const frame = useCurrentFrame();
  const f = place.flight!;
  const t = interpolate(frame, [14, PLACE - 20], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  // lengkung laluan
  const x0 = 170;
  const x1 = 910;
  const y = 700;
  const lift = 330;
  const px = x0 + (x1 - x0) * t;
  const py = y - Math.sin(Math.PI * t) * lift;
  const angle = (Math.atan2(-Math.cos(Math.PI * t) * lift * Math.PI, x1 - x0) * 180) / Math.PI;
  const dots = 26;
  const City: React.FC<{ x: number; code: string; name: string; time: string; delay: number }> = ({ x, code, name, time, delay }) => (
    <div style={{ position: "absolute", left: x - 160, top: y + 30, width: 320, textAlign: "center", color: "white" }}>
      <Reveal delay={delay}>
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 110, lineHeight: 1 }}>{code}</div>
        <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 34, color: GOLD, marginTop: 6 }}>{name}</div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 46, marginTop: 6 }}>{time}</div>
      </Reveal>
    </div>
  );
  return (
    <AbsoluteFill>
      <LuxBackdrop />
      {Array.from({ length: dots }).map((_, i) => {
        const u = i / (dots - 1);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x0 + (x1 - x0) * u - 5,
              top: y - Math.sin(Math.PI * u) * lift - 5,
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: GOLD,
              opacity: u <= t ? 1 : 0.25,
            }}
          />
        );
      })}
      {[x0, x1].map((x) => (
        <div
          key={x}
          style={{ position: "absolute", left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: 18, backgroundColor: GOLD, boxShadow: `0 0 30px ${GOLD}` }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: px - 60,
          top: py - 60,
          width: 120,
          height: 120,
          fontSize: 100,
          lineHeight: "120px",
          textAlign: "center",
          transform: `rotate(${angle + 45}deg)`,
          filter: "drop-shadow(0 0 20px rgba(255,255,255,0.6))",
        }}
      >
        ✈️
      </div>
      <City x={x0} code={f.from} name={f.fromName} time={f.fromTime} delay={4} />
      <City x={x1} code={f.to} name={f.toName} time={f.toTime} delay={10} />
    </AbsoluteFill>
  );
};

const DayTracker: React.FC<{ current: number }> = ({ current }) => (
  <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
    {DAYS.map((d, i) => (
      <div
        key={d.num}
        style={{
          height: 8,
          width: i === current ? 90 : 40,
          borderRadius: 4,
          backgroundColor: i <= current ? GOLD : "rgba(255,255,255,0.35)",
        }}
      />
    ))}
  </div>
);

const PlaceScene: React.FC<{ place: Place; day: Day; dayIndex: number; index: number }> = ({
  place,
  day,
  dayIndex,
  index,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 10], [0, 1], clamp);
  const fadeOut = interpolate(frame, [PLACE - 10, PLACE], [1, 0], clamp);
  const chip = useIn(8, 13);
  const panel = useIn(4);
  return (
    <AbsoluteFill style={{ backgroundColor: DEEP, opacity: Math.min(fadeIn, fadeOut) }}>
      <Visual place={place} index={index} />
      <AbsoluteFill
        style={{
          background: `linear-gradient(180deg, rgba(6,26,38,0.75) 0%, rgba(6,26,38,0) 16%, rgba(6,26,38,0) 40%, rgba(6,26,38,0.8) 60%, rgba(6,26,38,0.97) 100%)`,
        }}
      />
      <Shine delay={6} />

      {/* Atas: hari dan tarikh */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 70,
          right: 70,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "white",
          fontFamily: SANS,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 34, letterSpacing: 5 }}>
          HARI {day.num} <span style={{ color: GOLD }}>·</span> {day.day}
        </div>
        <DayTracker current={dayIndex} />
      </div>

      {/* Bawah: butiran tempat */}
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          bottom: 150,
          color: "white",
          transform: `translateY(${(1 - panel) * 60}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              fontFamily: SANS,
              fontWeight: 800,
              fontSize: 46,
              color: DEEP,
              backgroundColor: GOLD,
              padding: "10px 30px",
              borderRadius: 50,
              transform: `scale(${chip})`,
              transformOrigin: "left center",
            }}
          >
            {place.time}
          </div>
          <div style={{ fontSize: 64, transform: `scale(${chip}) rotate(${(1 - chip) * -30}deg)` }}>{place.icon}</div>
        </div>
        <Reveal delay={12}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 38, color: GOLD, marginTop: 30, letterSpacing: 2 }}>
            {place.kicker}
          </div>
        </Reveal>
        <Reveal delay={16} dist={60}>
          <div
            style={{
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: place.title.length > 22 ? 92 : place.title.length > 14 ? 108 : 128,
              lineHeight: 1.02,
              marginTop: 10,
              textShadow: "0 6px 30px rgba(0,0,0,0.5)",
            }}
          >
            {place.title}
          </div>
        </Reveal>
        <div style={{ margin: "30px 0 26px" }}>
          <GoldLine delay={22} width={160} />
        </div>
        {place.details.map((d, i) => (
          <Reveal key={d} delay={28 + i * 14} dist={30}>
            <div
              style={{
                fontFamily: SANS,
                fontWeight: 500,
                fontSize: 44,
                lineHeight: 1.3,
                marginBottom: 14,
                display: "flex",
                gap: 18,
                alignItems: "baseline",
              }}
            >
              <span style={{ color: GOLD, fontSize: 30 }}>◆</span>
              <span>{d}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 8) * 0.015;
  return (
    <AbsoluteFill style={{ backgroundColor: DEEP }}>
      <KenBurns src="cover" dur={OUTRO} from={1.3} to={1.1} focus="70% 30%" />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(6,26,38,0.35) 0%, rgba(6,26,38,0.85) 55%, ${DEEP} 100%)` }} />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", color: "white", textAlign: "center", padding: 70 }}>
        <Reveal delay={6}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 40, letterSpacing: 10, color: GOLD }}>4 HARI · 3 MALAM</div>
        </Reveal>
        <Reveal delay={14} dist={60}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 132, lineHeight: 1.05, marginTop: 30 }}>
            Phu Quoc
            <br />
            <span style={{ fontStyle: "italic", color: GOLD }}>menanti anda!</span>
          </div>
        </Reveal>
        <div style={{ margin: "50px 0" }}>
          <GoldLine delay={26} width={240} />
        </div>
        <Reveal delay={30}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 54, letterSpacing: 4 }}>10–13 JANUARI 2027</div>
        </Reveal>
        <Reveal delay={38}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 50, marginTop: 20, opacity: 0.9 }}>
            Siapkan beg. Kita jumpa di KLIA!
          </div>
        </Reveal>
        <Reveal delay={54}>
          <div style={{ marginTop: 80, transform: `scale(${pulse})` }}>
            <Logos width={620} />
          </div>
        </Reveal>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const PhuQuoc: React.FC = () => {
  const parts: React.ReactNode[] = [];
  let t = 0;
  parts.push(
    <Sequence key="intro" from={t} durationInFrames={INTRO}>
      <Intro />
    </Sequence>,
  );
  t += INTRO;
  DAYS.forEach((day, di) => {
    parts.push(
      <Sequence key={`d${di}`} from={t} durationInFrames={DAY_CARD}>
        <DayCard day={day} />
      </Sequence>,
    );
    t += DAY_CARD;
    day.places.forEach((place, pi) => {
      parts.push(
        <Sequence key={`p${di}-${pi}`} from={t} durationInFrames={PLACE}>
          <PlaceScene place={place} day={day} dayIndex={di} index={pi} />
        </Sequence>,
      );
      t += PLACE;
    });
  });
  parts.push(
    <Sequence key="outro" from={t} durationInFrames={OUTRO}>
      <Outro />
    </Sequence>,
  );
  return (
    <AbsoluteFill style={{ backgroundColor: DEEP }}>
      {parts}
      {/* Suara VO (ElevenLabs), setiap ayat sudah diselaraskan dengan babaknya */}
      <Audio src={staticFile("phuquoc/vo.m4a")} />
    </AbsoluteFill>
  );
};

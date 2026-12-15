import {
  AbsoluteFill,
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

// Video itinerari Bandung 9:16, 60 saat.
// Tukar teks setiap aktiviti dalam senarai DAYS di bawah.

const MAROON = "#A3162B";
const BROWN = "#4A2A1A";
const CREAM = "#F6EEE2";
const GOLD = "#E8B04B";

const FONT = "BandungDisplay, Arial, sans-serif";
const SERIF = "BandungSerif, Georgia, serif";

// Muat font dari folder public/bandung/fonts sebelum video dirakam
const FONT_FILES: [string, string, string, string][] = [
  ["BandungDisplay", "InterDisplay-Black.otf", "900", "normal"],
  ["BandungDisplay", "InterDisplay-ExtraBold.otf", "800", "normal"],
  ["BandungDisplay", "InterDisplay-SemiBold.otf", "600", "normal"],
  ["BandungDisplay", "InterDisplay-Medium.otf", "500", "normal"],
  ["BandungSerif", "LiberationSerif-Italic.ttf", "400", "italic"],
  ["BandungSerif", "LiberationSerif-BoldItalic.ttf", "700", "italic"],
];

if (typeof document !== "undefined") {
  const handle = delayRender("Muat font Bandung");
  Promise.all(
    FONT_FILES.map(([family, file, weight, style]) => {
      const face = new FontFace(family, `url(${staticFile(`bandung/fonts/${file}`)})`, {
        weight,
        style,
      });
      return face.load().then((f) => document.fonts.add(f));
    }),
  )
    .then(() => continueRender(handle))
    .catch((err) => cancelRender(err));
}

type Stop = {
  time: string;
  icon: string;
  title: string;
  sub: string;
  img: string;
  flip?: boolean;
};

type Day = {
  label: string;
  date: string;
  tagline: string;
  stops: Stop[];
};

const DAYS: Day[] = [
  {
    label: "HARI PERTAMA",
    date: "8 DIS 2026",
    tagline: "Hello Bandung. Hello, Bahagia.",
    stops: [
      { time: "03.15 MYT", icon: "✈️", title: "Kumpul di KLIA T1", sub: "06.45 terbang Batik Air OD398", img: "pesawat" },
      { time: "10.00 WIB", icon: "🚌", title: "Bas VIP ke Bandung", sub: "Nikmati panorama Jawa Barat", img: "bas" },
      { time: "13.00", icon: "🍛", title: "Kampung Kecil", sub: "Makan tengah hari masakan Sunda", img: "kampungkecil" },
      { time: "14.30", icon: "🛍️", title: "Rumah Mode & Heritage", sub: "Shopping di factory outlet", img: "rumahmode" },
      { time: "17.30", icon: "🌸", title: "Win Parfum", sub: "Cari wangian yang ikut gaya anda", img: "winparfum" },
      { time: "20.00", icon: "🍽️", title: "Resto Aroem", sub: "Makan malam masakan Nusantara", img: "aroem" },
      { time: "MALAM", icon: "🌙", title: "Jalan Braga", sub: "Jalan-jalan malam, suasana klasik", img: "braga" },
    ],
  },
  {
    label: "HARI KEDUA",
    date: "9 DIS 2026",
    tagline: "Sehari penuh gaya & fesyen",
    stops: [
      { time: "09.30", icon: "🧵", title: "Pasar Baru", sub: "Batik, fabrik, telekung & buah tangan", img: "pasarbaru" },
      { time: "14.00", icon: "👗", title: "Alla Moda & Modis", sub: "Fabrik premium, renda & brokat", img: "allamoda" },
      { time: "18.00", icon: "🏛️", title: "Rumah Kentang 1908", sub: "Makan malam di bangunan warisan", img: "rumahkentang" },
    ],
  },
  {
    label: "HARI KETIGA",
    date: "10 DIS 2026",
    tagline: "Inspire. Empower. Lead.",
    stops: [
      { time: "08.30", icon: "📝", title: "Daftar Masuk Summit", sub: "The Braga Hotel, Aras 2", img: "bragahotel" },
      { time: "09.00", icon: "🎤", title: "Majlis Pembukaan", sub: "S Asia Leadership Summit 2026", img: "pembukaan" },
      { time: "10.45", icon: "💡", title: "Sesi I & Sesi II", sub: "Think Bigger, Lead Better", img: "sesi" },
      { time: "15.45", icon: "🏆", title: "The Grand Finale", sub: "Our Future Starts Now", img: "finale" },
      { time: "18.00", icon: "🍆", title: "Dapoer Pandan Wangi", sub: "Wajib cuba: Terong Raos", img: "terongraos" },
    ],
  },
  {
    label: "HARI KEEMPAT",
    date: "11 DIS 2026",
    tagline: "Goodbye Bandung, until we meet again",
    stops: [
      { time: "PAGI", icon: "🎁", title: "Beli Buah Tangan", sub: "Kartika Sari, Holland Bakery, Pasar Baru", img: "buahtangan" },
      { time: "TENGAH HARI", icon: "🚄", title: "Naik Kereta Api Whoosh", sub: "Laju sehingga 350 km/j", img: "whoosh" },
      { time: "17.50 WIB", icon: "✈️", title: "Terbang Pulang", sub: "OD349 ke Subang, tiba 21.00", img: "pesawat", flip: true },
    ],
  },
];

const INTRO = 135;
const DAY_CARD = 54;
const STOP = 72;
const OUTRO = 153;

export const BANDUNG_DURATION =
  INTRO +
  DAYS.length * DAY_CARD +
  DAYS.reduce((n, d) => n + d.stops.length, 0) * STOP +
  OUTRO;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Teks yang naik dan muncul selepas beberapa frame
const Rise: React.FC<{ delay: number; children: React.ReactNode; dist?: number }> = ({
  delay,
  children,
  dist = 50,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 16, mass: 0.6 } });
  return (
    <div
      style={{
        opacity: interpolate(p, [0, 1], [0, 1], clamp),
        transform: `translateY(${interpolate(p, [0, 1], [dist, 0])}px)`,
      }}
    >
      {children}
    </div>
  );
};

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, INTRO], [1.15, 1.0]);
  const fadeOut = interpolate(frame, [INTRO - 10, INTRO], [1, 0], clamp);
  const pill = spring({ frame: frame - 50, fps, config: { damping: 10 } });
  return (
    <AbsoluteFill style={{ backgroundColor: BROWN, opacity: fadeOut }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1250, overflow: "hidden" }}>
        <Img
          src={staticFile("bandung/cover.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${zoom})`,
            transformOrigin: "50% 20%",
          }}
        />
      </div>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(74,42,26,0) 40%, rgba(74,42,26,0.9) 62%, rgb(74,42,26) 70%)",
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          padding: "0 70px 200px",
          fontFamily: FONT,
          color: CREAM,
        }}
      >
        <Rise delay={8}>
          <div style={{ fontSize: 50, fontWeight: 800, letterSpacing: 4, color: GOLD }}>
            ITINERARI 4 HARI
          </div>
        </Rise>
        <Rise delay={16}>
          <div style={{ fontSize: 64, fontWeight: 800, marginTop: 10 }}>
            S Asia Leadership Summit
          </div>
        </Rise>
        <Rise delay={24} dist={80}>
          <div style={{ fontSize: 190, fontWeight: 900, lineHeight: 0.95, letterSpacing: -4 }}>
            BANDUNG
          </div>
        </Rise>
        <Rise delay={32} dist={80}>
          <div style={{ fontSize: 150, fontWeight: 900, lineHeight: 1, color: GOLD }}>2026</div>
        </Rise>
        <div
          style={{
            marginTop: 36,
            alignSelf: "flex-start",
            backgroundColor: MAROON,
            color: "white",
            fontSize: 64,
            fontWeight: 800,
            padding: "18px 44px",
            borderRadius: 60,
            transform: `scale(${pill})`,
            transformOrigin: "left center",
          }}
        >
          8 – 11 DIS 2026
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Penunjuk hari 1-2-3-4 di atas skrin
const DayTracker: React.FC<{ current: number }> = ({ current }) => (
  <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
    {DAYS.map((d, i) => (
      <div
        key={d.label}
        style={{
          width: i === current ? 120 : 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: i === current ? MAROON : i < current ? "#D9B9A0" : "#E8DCCB",
          color: i === current ? "white" : BROWN,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {i === current ? `HARI ${i + 1}` : i + 1}
      </div>
    ))}
  </div>
);

const DayCard: React.FC<{ day: Day; index: number }> = ({ day, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const wipe = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 14 });
  const num = spring({ frame: frame - 6, fps, config: { damping: 9, mass: 0.8 } });
  const out = interpolate(frame, [DAY_CARD - 8, DAY_CARD], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      <AbsoluteFill
        style={{
          backgroundColor: MAROON,
          clipPath: `circle(${wipe * 120}% at 50% 50%)`,
          justifyContent: "center",
          alignItems: "center",
          fontFamily: FONT,
          color: "white",
          opacity: out,
        }}
      >
        <Rise delay={4}>
          <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: 10, textAlign: "center" }}>
            {day.label}
          </div>
        </Rise>
        <div
          style={{
            fontSize: 520,
            fontWeight: 900,
            lineHeight: 1,
            color: GOLD,
            transform: `scale(${num})`,
          }}
        >
          {index + 1}
        </div>
        <Rise delay={12}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              backgroundColor: "white",
              color: MAROON,
              padding: "12px 40px",
              borderRadius: 50,
              textAlign: "center",
            }}
          >
            {day.date}
          </div>
        </Rise>
        <Rise delay={18}>
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 56,
              marginTop: 44,
              textAlign: "center",
              padding: "0 80px",
            }}
          >
            {day.tagline}
          </div>
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const StopScene: React.FC<{
  stop: Stop;
  dayIndex: number;
  stopIndex: number;
  stopCount: number;
}> = ({ stop, dayIndex, stopIndex, stopCount }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 15, mass: 0.7 } });
  const chip = spring({ frame: frame - 8, fps, config: { damping: 9 } });
  const exit = interpolate(frame, [STOP - 9, STOP], [0, 1], clamp);
  const zoom = interpolate(frame, [0, STOP], [1.05, 1.2]);

  return (
    <AbsoluteFill style={{ backgroundColor: CREAM, fontFamily: FONT }}>
      <div style={{ position: "absolute", top: 90, left: 0, right: 0 }}>
        <DayTracker current={dayIndex} />
      </div>

      {/* Gambar tempat */}
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 60,
          width: 960,
          height: 1000,
          borderRadius: 44,
          overflow: "hidden",
          boxShadow: "0 30px 60px rgba(74,42,26,0.35)",
          border: "10px solid white",
          transform: `translateX(${interpolate(enter, [0, 1], [1100, 0]) - exit * 1100}px) rotate(${interpolate(enter, [0, 1], [6, 0]) - exit * 6}deg)`,
          backgroundColor: "white",
        }}
      >
        <Img
          src={staticFile(`bandung/${stop.img}.jpg`)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: stop.img === "pesawat" ? "contain" : "cover",
            transform: `scale(${zoom}) ${stop.flip ? "scaleX(-1)" : ""}`,
          }}
        />
        {/* Bulatan ikon */}
        <div
          style={{
            position: "absolute",
            right: 30,
            top: 30,
            width: 150,
            height: 150,
            borderRadius: 75,
            backgroundColor: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 86,
            transform: `scale(${chip})`,
            boxShadow: "0 10px 20px rgba(0,0,0,0.25)",
          }}
        >
          {stop.icon}
        </div>
      </div>

      {/* Teks */}
      <div
        style={{
          position: "absolute",
          top: 1150,
          left: 60,
          right: 60,
          opacity: 1 - exit,
          transform: `translateY(${exit * 40}px)`,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: MAROON,
            color: "white",
            fontSize: 60,
            fontWeight: 800,
            padding: "14px 40px",
            borderRadius: 50,
            transform: `scale(${chip})`,
            transformOrigin: "left center",
            border: "6px solid " + CREAM,
          }}
        >
          🕒 {stop.time}
        </div>
        <Rise delay={14} dist={60}>
          <div
            style={{
              fontSize: stop.title.length > 18 ? 92 : 112,
              fontWeight: 900,
              color: BROWN,
              lineHeight: 1.02,
              marginTop: 34,
              letterSpacing: -2,
            }}
          >
            {stop.title}
          </div>
        </Rise>
        <Rise delay={22}>
          <div
            style={{
              fontFamily: SERIF,
              fontStyle: "italic",
              fontSize: 54,
              color: BROWN,
              marginTop: 24,
              lineHeight: 1.25,
            }}
          >
            {stop.sub}
          </div>
        </Rise>
      </div>

      {/* Titik kemajuan dalam hari ini */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 16,
        }}
      >
        {Array.from({ length: stopCount }).map((_, i) => (
          <div
            key={i}
            style={{
              width: i === stopIndex ? 60 : 20,
              height: 20,
              borderRadius: 10,
              backgroundColor: i <= stopIndex ? MAROON : "#DCCBB6",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, OUTRO], [1.0, 1.12]);
  return (
    <AbsoluteFill style={{ backgroundColor: BROWN }}>
      <Img
        src={staticFile("bandung/bandung.jpg")}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
          opacity: 0.55,
        }}
      />
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: 80,
          textAlign: "center",
          color: CREAM,
          fontFamily: FONT,
        }}
      >
        <Rise delay={5}>
          <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 76, lineHeight: 1.25 }}>
            “Bukan semua kenangan
            <br />
            muat dalam beg.”
          </div>
        </Rise>
        <Rise delay={25}>
          <div style={{ fontSize: 96, fontWeight: 900, marginTop: 70, color: GOLD, lineHeight: 1.05 }}>
            Jumpa di Bandung!
          </div>
        </Rise>
        <Rise delay={35}>
          <div style={{ fontSize: 50, fontWeight: 600, marginTop: 24 }}>8 – 11 Disember 2026</div>
        </Rise>
        <Rise delay={50}>
          <div
            style={{
              marginTop: 90,
              backgroundColor: "white",
              borderRadius: 30,
              padding: "26px 40px",
            }}
          >
            <Img src={staticFile("bandung/logo.png")} style={{ width: 720 }} />
          </div>
        </Rise>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Bandung: React.FC = () => {
  let t = 0;
  const parts: React.ReactNode[] = [];
  parts.push(
    <Sequence key="intro" from={t} durationInFrames={INTRO}>
      <Intro />
    </Sequence>,
  );
  t += INTRO;
  DAYS.forEach((day, di) => {
    parts.push(
      <Sequence key={`day${di}`} from={t} durationInFrames={DAY_CARD}>
        <DayCard day={day} index={di} />
      </Sequence>,
    );
    t += DAY_CARD;
    day.stops.forEach((stop, si) => {
      parts.push(
        <Sequence key={`s${di}-${si}`} from={t} durationInFrames={STOP}>
          <StopScene stop={stop} dayIndex={di} stopIndex={si} stopCount={day.stops.length} />
        </Sequence>,
      );
      t += STOP;
    });
  });
  parts.push(
    <Sequence key="outro" from={t} durationInFrames={OUTRO}>
      <Outro />
    </Sequence>,
  );

  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      {parts}
    </AbsoluteFill>
  );
};

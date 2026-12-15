import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { Promo } from "./Promo";
import { Bandung, BANDUNG_DURATION } from "./Bandung";
import { PhuQuoc, PHUQUOC_DURATION } from "./PhuQuoc";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Video menegak 9:16 untuk Reels / TikTok. Ubah teks dan warna di sini. */}
      <Composition
        id="Promo"
        component={Promo}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          titleText: "Selamat Datang",
          subText: "Video pertama saya dari phone",
          bgColor: "#FFF4E6",
          textColor: "#1B1B2F",
          accentColor: "#FF7A59",
        }}
      />
      {/* Video itinerari Bandung 9:16, 60 saat. Teks dalam src/Bandung.tsx */}
      <Composition
        id="Bandung"
        component={Bandung}
        durationInFrames={BANDUNG_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* Video itinerari Phu Quoc 9:16. Teks dalam src/PhuQuoc.tsx */}
      <Composition
        id="PhuQuoc"
        component={PhuQuoc}
        durationInFrames={PHUQUOC_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

    </>
  );
};

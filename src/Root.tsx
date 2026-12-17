import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { Promo } from "./Promo";
import { InstaReel } from "./InstaReel";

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
          titleText: "Hai, saya Jee!",
          subText: "Selamat berkenalan",
          bgColor: "#FFF4E6",
          textColor: "#1B1B2F",
          accentColor: "#FF7A59",
        }}
      />
      {/* Video Reels Instagram: 6 slaid x 2.5 saat = 15 saat. Ubah ayat di sini. */}
      <Composition
        id="InstaReel"
        component={InstaReel}
        durationInFrames={6 * 75}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          slideFrames: 75,
          bgImage: "hutan.webp",
          bgColor: "#FFF4E6",
          textColor: "#1B1B2F",
          accentColor: "#FF7A59",
          slides: [
            { label: "Event & PR", title: "Hai, saya Jee!", body: "Jom berkenalan" },
            { title: "3 tip PR untuk event anda", body: "Simpan post ini!" },
            { label: "Tip 1", title: "Kenal audiens", body: "Tulis mesej untuk orang yang betul." },
            { label: "Tip 2", title: "Cerita, bukan iklan", body: "Orang ingat kisah, bukan senarai fakta." },
            { label: "Tip 3", title: "Mula awal", body: "Promosi 2 hingga 4 minggu sebelum event." },
            { title: "Follow untuk tip lagi", body: "Komen soalan PR anda di bawah" },
          ],
        }}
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

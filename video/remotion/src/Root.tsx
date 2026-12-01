import "@fontsource/anton/latin-400.css";
import "@fontsource/anton/latin-ext-400.css";
import "@fontsource/oswald/latin-300.css";
import "@fontsource/oswald/latin-500.css";
import "@fontsource/oswald/latin-600.css";
import "@fontsource/oswald/latin-ext-300.css";
import "@fontsource/oswald/latin-ext-500.css";
import "@fontsource/oswald/latin-ext-600.css";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/poppins/latin-800.css";
import "@fontsource/poppins/latin-ext-400.css";
import "@fontsource/poppins/latin-ext-600.css";
import "@fontsource/poppins/latin-ext-700.css";
import "@fontsource/poppins/latin-ext-800.css";
import "@fontsource/caveat/latin-700.css";
import "@fontsource/caveat/latin-ext-700.css";
import "@fontsource/unbounded/latin-800.css";
import "@fontsource/unbounded/latin-ext-800.css";
import "@fontsource/unbounded/latin-900.css";
import "@fontsource/unbounded/latin-ext-900.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "@fontsource/playfair-display/latin-400.css";
import "@fontsource/playfair-display/latin-400-italic.css";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import React from "react";
import { Composition } from "remotion";
import { DURATION, FPS } from "./data";
import { KiraVideo } from "./Video";
import { MinimalFlat } from "./styles/MinimalFlat";
import { Whiteboard } from "./styles/Whiteboard";
import { Infografik } from "./styles/Infografik";
import { Showreel } from "./styles/Showreel";
import { CinematicBoard } from "./styles/CinematicBoard";
import { Collage } from "./styles/Collage";
import { FlatVector } from "./styles/FlatVector";
import { UndrawV1 } from "./styles/UndrawV1";
import { KartRobot } from "./styles/KartRobot";
import { SadeVektor } from "./styles/SadeVektor";
import { LineDil } from "./styles/LineDil";
import { Premium } from "./styles/Premium";
import { BaskaAI } from "./styles/S16-BaskaAI";
import { S17Yuzen } from "./styles/S17-Yuzen";
import { S18Akis } from "./styles/S18-Akis";
import { S19Denge } from "./styles/S19-Denge";
import { S20Kabuk } from "./styles/S20-Kabuk";
import { S21Sinema } from "./styles/S21-Sinema";
import { HukukNotu } from "./hukuk-notu/HukukNotu";
import { VID002Anim } from "./hukuk-notu/VID002-Anim";
import { VID003Listeli } from "./listeli/VID003";
import { VID003Stil2 } from "./stil2/VID003S2";
import { VID003Stil3 } from "./stil3/VID003S3";
import { OpusDemo1, OpusDemo2, OpusDemo3 } from "./opus/Demos";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KiraVideosu"
        component={KiraVideo}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S1-Minimal"
        component={MinimalFlat}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S4-Whiteboard"
        component={Whiteboard}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S7-Infografik"
        component={Infografik}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S2-Showreel"
        component={Showreel}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S8-CinematicBoard"
        component={CinematicBoard}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S9-Collage"
        component={Collage}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S10-FlatVector"
        component={FlatVector}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S11-Undraw"
        component={UndrawV1}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S12-KartRobot"
        component={KartRobot}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S13-SadeVektor"
        component={SadeVektor}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S14-LineDil"
        component={LineDil}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S15-Premium"
        component={Premium}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S16-BaskaAI"
        component={BaskaAI}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S17-Yuzen"
        component={S17Yuzen}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S18-Akis"
        component={S18Akis}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S19-Denge"
        component={S19Denge}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S20-Kabuk"
        component={S20Kabuk}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="S21-Sinema"
        component={S21Sinema}
        durationInFrames={DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="VID002-HukukNotu"
        component={HukukNotu}
        durationInFrames={700}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VID002-Anim"
        component={VID002Anim}
        durationInFrames={700}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VID003-Listeli"
        component={VID003Listeli}
        durationInFrames={690}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VID003-Stil2"
        component={VID003Stil2}
        durationInFrames={690}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="VID003-Stil3"
        component={VID003Stil3}
        durationInFrames={690}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Opus-Demo1"
        component={OpusDemo1}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Opus-Demo2"
        component={OpusDemo2}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="Opus-Demo3"
        component={OpusDemo3}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};

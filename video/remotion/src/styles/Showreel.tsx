import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CTA_START, FPS, GROUPS } from "../data";

// ===========================================================================
// SHOWREEL MOTION DILI (ornek prompt kurallari)
// - tek tipografi (Poppins) + el yazisi (Caveat) yalniz cip/logo
// - tek vurgu rengi: yalniz through-line para + anahtar kelime
// - spring: kucuk overshoot | yoktan hicbir sey gelmez (buyur / mask)
// - kamera hic durmaz: sahne basina suruklenme, sonraki kaldigi yerden
// - YASAK: parcacik, parlama, sarsinti, gradyan, ziplama, crossfade, uzun donma
// ===========================================================================
const CREAM = "#f4f1ea";
const INK = "#1d1d1d";
const ACCENT = "#e8442e";

const EASE = Easing.bezier(0.16, 1, 0.3, 1); // ease-out-expo
const prog = (t: number, start: number, dur: number, easing = EASE) =>
  interpolate(t, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

// sahne sinirlari (beat grid + soz zamanlamasi)
const SCENES = [
  { start: 0.0, end: 2.85 },   // hook
  { start: 2.85, end: 5.5 },   // gelisme
  { start: 5.5, end: 7.6 },    // climax (koyu)
  { start: 7.6, end: 11.35 },  // tavan / 12
  { start: 11.35, end: 15.5 }, // 5 yil / tek kurus
  { start: 15.5, end: 21.65 }, // cagri
  { start: 21.65, end: 25.0 }, // end card
];

// kamera: hic durmaz — sahne basina 0.025 suruklenme, bir oncekinin bitisinden devam
const camZoom = (t: number) => {
  let k = 0;
  while (k < SCENES.length - 1 && t >= SCENES[k + 1].start) k++;
  const s = SCENES[k];
  const within = interpolate(t, [s.start, s.end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return 1 + 0.025 * k + 0.025 * within;
};

// ---------------------------------------------------------------- MASK KELIME
const Word: React.FC<{
  text: string;
  start: number;
  size?: number;
  accent?: boolean;
  color?: string;
}> = ({ text, start, size = 84, accent, color }) => {
  const t = useCurrentFrame() / FPS;
  const p = prog(t, start, 0.38);
  return (
    <span
      style={{
        display: "inline-block",
        overflow: "hidden",
        verticalAlign: "bottom",
        paddingBottom: size * 0.1,
        margin: "0 7px",
      }}
    >
      <span
        style={{
          display: "inline-block",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.08,
          letterSpacing: "-0.025em",
          color: color ?? (accent ? ACCENT : INK),
          transform: `translateY(${(1 - p) * 112}%)`,
        }}
      >
        {text}
      </span>
    </span>
  );
};

// soz zamanlamasiyla bagli yardimci
const W = (gi: number, wi: number, size?: number, forceAccent?: boolean) => {
  const g = GROUPS[gi];
  return (
    <Word
      key={`${gi}-${wi}`}
      text={g.words[wi]}
      start={g.wordStarts[wi]}
      size={size}
      accent={forceAccent ?? g.accent?.includes(g.words[wi])}
    />
  );
};

// el yazisi cip (ornekteki checkbox cipleri gibi)
const Chip: React.FC<{ label: string; at: number; accent?: boolean }> = ({ label, at, accent }) => {
  const t = useCurrentFrame() / FPS;
  const p = prog(t, at, 0.35);
  return (
    <div
      style={{
        display: "inline-block",
        border: `3px solid ${accent ? ACCENT : INK}`,
        borderRadius: 22,
        padding: "10px 30px",
        margin: 10,
        fontFamily: "Caveat, cursive",
        fontWeight: 700,
        fontSize: 56,
        color: accent ? ACCENT : INK,
        opacity: p,
        transform: `rotate(${accent ? -1.5 : 1.2}deg) translateY(${(1 - p) * 14}px)`,
      }}
    >
      {label}
    </div>
  );
};

// ---------------------------------------------------------------- THROUGH-LINE: PARA
const COIN_KEYS: { t: number; x: number; y: number; s: number }[] = [
  // her sahnede HOLD — hareket yalnizca kesme anlarinda (match cut)
  { t: 0.25, x: 830, y: 560, s: 0.0 },
  { t: 0.8, x: 830, y: 560, s: 0.5 },
  { t: 2.7, x: 830, y: 560, s: 0.5 },
  { t: 3.1, x: 700, y: 860, s: 0.58 },
  { t: 5.3, x: 700, y: 860, s: 0.58 },
  { t: 5.7, x: 620, y: 1020, s: 0.66 },
  { t: 6.9, x: 620, y: 1020, s: 0.66 },
  { t: 7.02, x: 540, y: 1170, s: 1.5 },
  { t: 7.45, x: 540, y: 1170, s: 1.5 },
  { t: 7.85, x: 235, y: 790, s: 1.62 },
  { t: 11.1, x: 235, y: 790, s: 1.62 },
  { t: 11.6, x: 560, y: 820, s: 0.8 },
  { t: 14.1, x: 560, y: 820, s: 0.8 },
  { t: 14.45, x: 560, y: 860, s: 0.8 },
  { t: 15.3, x: 560, y: 860, s: 0.8 },
  { t: 15.6, x: 540, y: 660, s: 0.42 },
  { t: 16.0, x: 540, y: 660, s: 0.0 },
  { t: 21.65, x: 185, y: 575, s: 0.0 },
  { t: 22.15, x: 185, y: 575, s: 0.42 },
  { t: 25.0, x: 185, y: 575, s: 0.45 },
];

const MOVE_EASE = Easing.bezier(0.65, 0, 0.35, 1); // "move" kurali: ease-in-out

const coinVal = (t: number, key: "x" | "y" | "s") => {
  let i = 0;
  while (i < COIN_KEYS.length - 2 && t >= COIN_KEYS[i + 1].t) i++;
  const a = COIN_KEYS[i];
  const b = COIN_KEYS[i + 1];
  return interpolate(t, [a.t, b.t], [a[key], b[key]], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: MOVE_EASE,
  });
};

const Coin: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const x = coinVal(t, "x");
  const y = coinVal(t, "y");
  const s = coinVal(t, "s") * (1 + 0.012 * Math.exp(-((t % 0.5) * 9))); // her beat'te nabiz
  const mode = t >= 22.15 ? "logo" : t >= 15.5 ? "chip" : t >= 14.2 ? "slash" : t >= 7.6 ? "ring" : t >= 5.5 ? "x" : "coin";
  const R = 120;

  const ringP = prog(t, 7.65, 0.4);
  const slashP = prog(t, 14.45, 0.35);

  return (
    <div
      style={{
        position: "absolute",
        left: x - R,
        top: y - R,
        width: R * 2,
        height: R * 2,
        transform: `scale(${s})`,
      }}
    >
      {mode === "ring" ? (
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            border: `${18 * ringP}px solid ${ACCENT}`,
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "50%",
            background: ACCENT,
            position: "relative",
          }}
        >
          {/* para detay: ic halka */}
          <div
            style={{
              position: "absolute",
              inset: 26,
              borderRadius: "50%",
              border: `10px solid ${CREAM}`,
              opacity: 0.9,
            }}
          />
          {mode === "x" ? (
            <>
              <div style={{ position: "absolute", top: "46%", left: "12%", width: "76%", height: 16, background: CREAM, transform: "rotate(45deg)" }} />
              <div style={{ position: "absolute", top: "46%", left: "12%", width: "76%", height: 16, background: CREAM, transform: "rotate(-45deg)" }} />
            </>
          ) : null}
          {mode === "slash" ? (
            <div
              style={{
                position: "absolute",
                top: "47%",
                left: "-8%",
                width: "116%",
                height: 16,
                background: INK,
                transform: "rotate(-24deg)",
                clipPath: `inset(0 ${100 - 100 * slashP}% 0 0)`,
              }}
            />
          ) : null}
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------- SAHNELER
const HookScene: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const dotX = 92 - 92 * prog(t, 1.2, 1.6);
  return (
    <div style={{ position: "absolute", inset: 0, padding: "300px 90px 0" }}>
      <div>
        {W(0, 0, 150)}
        {W(0, 1, 150)}
      </div>
      <div style={{ marginTop: 40, maxWidth: 860 }}>
        {W(1, 0, 86)}
        {W(1, 1, 86)}
        {W(1, 2, 86)}
        {W(1, 3, 86, true)}
      </div>
      {/* zam bari — ornekteki progress cubugu */}
      <div style={{ marginTop: 60, width: 620, height: 26, borderRadius: 13, border: `4px solid ${INK}`, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            top: -12,
            left: `${dotX}%`,
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: ACCENT,
          }}
        />
      </div>
    </div>
  );
};

const RiseScene: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, padding: "330px 90px 0", textAlign: "left" }}>
    <div style={{ maxWidth: 880 }}>
      {W(2, 0, 88)}
      {W(2, 1, 88)}
    </div>
    <div style={{ marginTop: 26, maxWidth: 880 }}>
      {W(3, 0, 88)}
      {W(3, 1, 88)}
      {W(3, 2, 88, true)}
    </div>
    <div style={{ marginTop: 26, maxWidth: 880 }}>
      {W(4, 0, 118, true)}
      {W(4, 1, 88)}
    </div>
  </div>
);

const ClimaxScene: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <div style={{ position: "absolute", inset: 0, padding: "330px 90px 0" }}>
      <div style={{ maxWidth: 900 }}>
        <Word text="bunu ödemek" start={GROUPS[5].wordStarts[0]} size={76} color={CREAM} />
      </div>
      <div style={{ marginTop: 18, maxWidth: 940 }}>
        <Word text="ZORUNDA" start={GROUPS[5].wordStarts[2]} size={148} color={CREAM} />
        <Word text="DEĞİLSİN!" start={GROUPS[5].wordStarts[3]} size={148} color={CREAM} />
      </div>
      {/* takip: alti cizgi maskeyle acilir */}
      <div
        style={{
          marginTop: 8,
          width: 640,
          height: 16,
          background: ACCENT,
          clipPath: `inset(0 ${100 - 100 * prog(t, GROUPS[5].wordStarts[3] + 0.1, 0.3)}% 0 0)`,
        }}
      />
    </div>
  );
};

const TavanScene: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sayac = Math.round(interpolate(t, [GROUPS[7].wordStarts[0], GROUPS[7].wordStarts[0] + 0.5], [0, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, padding: "300px 90px 0" }}>
      {/* tavan cizgisi — sahne boyunca soldan cizilir */}
      <div
        style={{
          height: 12,
          background: ACCENT,
          width: `${88 * prog(t, 7.8, 1.2)}%`,
          marginBottom: 46,
        }}
      />
      <div style={{ maxWidth: 900 }}>
        {W(6, 0, 88)}
        {W(6, 1, 88)}
        {W(6, 2, 88, true)}
      </div>
      <div style={{ marginTop: 70, display: "flex", alignItems: "center", gap: 150 }}>
        <div
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 800,
            fontSize: 300,
            color: INK,
            lineHeight: 1,
            letterSpacing: "-0.03em",
          }}
        >
          {sayac}
        </div>
        <div style={{ maxWidth: 480 }}>
          <Word text="aylık" start={GROUPS[7].wordStarts[1]} size={72} />
          <Word text="TÜFE" start={GROUPS[7].wordStarts[2]} size={72} />
          <Word text="ortalamasıdır" start={GROUPS[7].wordStarts[3]} size={72} />
        </div>
      </div>
    </div>
  );
};

const BesScene: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sayac = Math.round(interpolate(t, [GROUPS[8].wordStarts[0], GROUPS[8].wordStarts[0] + 0.45], [0, 5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  }));
  return (
    <div style={{ position: "absolute", inset: 0, padding: "310px 90px 0" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 36 }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 280, color: ACCENT, lineHeight: 1, letterSpacing: "-0.03em" }}>
          {sayac}
        </div>
        <Word text="yıl" start={GROUPS[8].wordStarts[1]} size={110} />
        <Word text="dolmadan" start={GROUPS[8].wordStarts[2]} size={80} />
      </div>
      {/* 5 centlik zaman cizgisi — her beat'te bir cent */}
      <div style={{ display: "flex", gap: 18, marginTop: 34 }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              width: 92,
              height: 14,
              borderRadius: 7,
              background: t >= GROUPS[8].wordStarts[0] + i * 0.14 ? INK : "#d8d2c4",
            }}
          />
        ))}
      </div>
      <div style={{ marginTop: 44, maxWidth: 900 }}>
        {W(9, 0, 76)}
        {W(9, 1, 76)}
        {W(9, 2, 76)}
        {W(9, 3, 76)}
        {W(9, 4, 76)}
      </div>
      <div style={{ marginTop: 34, maxWidth: 900 }}>
        {W(10, 0, 88)}
        {W(10, 1, 88)}
        {W(10, 2, 118, true)}
      </div>
    </div>
  );
};

const CtaScene: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, padding: "320px 90px 0" }}>
    <div style={{ maxWidth: 920 }}>
      {W(11, 0, 96)}
      <span
        style={{
          display: "inline-block",
          border: `4px solid ${ACCENT}`,
          borderRadius: 24,
          padding: "2px 34px",
          transform: "rotate(-1.5deg)",
        }}
      >
        {W(11, 1, 116, true)}
      </span>
      {W(11, 2, 96)}
    </div>
    <div style={{ marginTop: 60 }}>
      <Chip label="yasal kira zammı hesaplama" at={GROUPS[12].wordStarts[0]} accent />
    </div>
    <div>
      <Chip label="güvenli ödeme rehberi" at={GROUPS[13].wordStarts[0]} />
    </div>
    <div style={{ marginTop: 40, maxWidth: 920 }}>
      {W(14, 0, 84)}
      {W(14, 1, 104, true)}
    </div>
  </div>
);

const EndScene: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = prog(t, CTA_START + 0.35, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, padding: "480px 90px 0 320px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div
          style={{
            fontFamily: "Caveat, cursive",
            fontWeight: 700,
            fontSize: 150,
            color: INK,
            opacity: p,
            transform: `translateY(${(1 - p) * 20}px)`,
          }}
        >
          Kira Rehberi
        </div>
      </div>
      <div
        style={{
          marginTop: 46,
          fontFamily: "Poppins, sans-serif",
          fontWeight: 700,
          fontSize: 58,
          color: INK,
          maxWidth: 880,
          lineHeight: 1.35,
          opacity: prog(t, CTA_START + 0.9, 0.45),
        }}
      >
        Yorumlara <span style={{ color: ACCENT }}>KİRA</span> yaz — yasal zam rehberini göndereyim.
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- KOK
export const Showreel: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sceneIdx = Math.max(
    0,
    SCENES.findIndex((s, i) => t >= s.start && (i === SCENES.length - 1 || t < SCENES[i + 1].start))
  );
  const dark = sceneIdx === 2;

  return (
    <AbsoluteFill style={{ background: dark ? INK : CREAM, overflow: "hidden" }}>
      <Audio src={staticFile("ses.mp3")} volume={1} />
      <Audio src={staticFile("sfx/beat.wav")} volume={0.11} />
      {/* sahne degisim vuruslari */}
      <Sequence from={Math.round(5.5 * FPS)} durationInFrames={60}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={Math.round(7.02 * FPS)} durationInFrames={60}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.4} />
      </Sequence>
      <Sequence from={Math.round(7.6 * FPS)} durationInFrames={60}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(11.35 * FPS)} durationInFrames={60}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(15.5 * FPS)} durationInFrames={60}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.26} />
      </Sequence>
      <Sequence from={Math.round(16.38 * FPS)} durationInFrames={40}>
        <Audio src={staticFile("sfx/pop.wav")} volume={0.3} />
      </Sequence>
      <Sequence from={Math.round(Math.max(0, CTA_START - 0.9) * FPS)} durationInFrames={60}>
        <Audio src={staticFile("sfx/riser.wav")} volume={0.18} />
      </Sequence>
      <Sequence from={Math.round(CTA_START * FPS)} durationInFrames={60}>
        <Audio src={staticFile("sfx/impact.wav")} volume={0.36} />
      </Sequence>

      {/* kamera: surekli suruklenme (hic durmaz) */}
      <AbsoluteFill style={{ transform: `scale(${camZoom(t)})` }}>
        {/* logo noktasi (ust sol) — ornek gibi sabit isaret */}
        <div
          style={{
            position: "absolute",
            top: 70,
            left: 80,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: "Caveat, cursive",
            fontWeight: 700,
            fontSize: 52,
            color: dark ? CREAM : INK,
            opacity: prog(t, 0.2, 0.4),
          }}
        >
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: ACCENT }} />
          Kira Rehberi
        </div>

        {sceneIdx === 0 ? <HookScene /> : null}
        {sceneIdx === 1 ? <RiseScene /> : null}
        {sceneIdx === 2 ? <ClimaxScene /> : null}
        {sceneIdx === 3 ? <TavanScene /> : null}
        {sceneIdx === 4 ? <BesScene /> : null}
        {sceneIdx === 5 ? <CtaScene /> : null}
        {sceneIdx === 6 ? <EndScene /> : null}

        <Coin />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

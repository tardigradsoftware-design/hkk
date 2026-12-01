import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import twData from "@iconify-json/twemoji/icons.json";
import { CTA_START, FPS, Group, GROUPS } from "../data";
import { WordIcon } from "../icons";

// ===========================================================================
// S9 KOLAJ — beyaz zemin + uretilmis gorsel kolajlari (pul/evrak/hesap
// makinesi/para/gazete) + emoji rozetleri. Tempo: sert giris, sarsinti,
// beat senkron. Ciddi tipografi (Poppins) + kolaj dokusu.
// ===========================================================================
const INK = "#22222a";
const MARKER = "#1d4e89";
const RED = "#e63946";
const CREAM = "#f6f2e8";

const EXPO_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const prog = (t: number, start: number, dur: number, easing = EXPO_OUT) =>
  interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
const jitter = (i: number) => ((i * 137) % 11) - 5;

// ------------------------------------------------------------- EMOJI STICKER
const TW = twData as { icons: Record<string, { body: string; width?: number; height?: number }> };

const Emoji: React.FC<{ name: string; size: number }> = ({ name, size }) => {
  const ic = TW.icons[name];
  if (!ic) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${ic.width ?? 24} ${ic.height ?? 24}`}
      style={{ display: "inline-block" }}
      dangerouslySetInnerHTML={{ __html: ic.body }}
    />
  );
};

const EmojiSticker: React.FC<{ name: string; x: number; y: number; size?: number; start: number; idx: number; spin?: boolean }> = ({
  name,
  x,
  y,
  size = 120,
  start,
  idx,
  spin,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 11, stiffness: 200, mass: 0.55 } });
  const born = t >= start - 0.03;
  if (!born) return null;
  const wob = spin ? t * 40 : Math.sin(t * 2 + idx) * 5;
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#fff",
        border: `4px solid ${INK}`,
        boxShadow: "8px 10px 0 rgba(34,34,42,0.14)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${sp}) rotate(${jitter(idx) * 2 + wob * 0.15}deg)`,
      }}
    >
      <Emoji name={name} size={size * 0.58} />
    </div>
  );
};

// ------------------------------------------------------------- KOLAJ PARCASI
const Prop: React.FC<{
  src: string;
  x: number;
  y: number;
  w: number;
  rot?: number;
  start: number;
  idx: number;
  z?: number;
}> = ({ src, x, y, w, rot = 0, start, idx, z = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 13, stiffness: 150, mass: 0.7 } });
  const born = t >= start - 0.03;
  if (!born) return null;
  const float = Math.sin(t * 1.1 + idx * 1.3) * 6;
  return (
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        transform: `translateY(${(1 - sp) * 170 + float}px) rotate(${rot + (1 - sp) * 14}deg) scale(${0.55 + 0.45 * sp})`,
        filter: "drop-shadow(10px 14px 0 rgba(34,34,42,0.13))",
        zIndex: z,
      }}
    />
  );
};

// ------------------------------------------------------------- KAGIT BLOK
const TornBlock: React.FC<{ x: number; y: number; w: number; h: number; rot: number; start: number }> = ({ x, y, w, h, rot, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 14, stiffness: 170, mass: 0.6 } });
  if (t < start - 0.03) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        background: CREAM,
        transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * sp})`,
        clipPath:
          "polygon(0% 3%, 8% 0%, 22% 4%, 38% 1%, 55% 5%, 72% 0%, 88% 4%, 100% 2%, 98% 22%, 100% 45%, 97% 68%, 100% 88%, 92% 100%, 74% 96%, 52% 100%, 33% 97%, 12% 100%, 0% 95%, 2% 72%, 0% 48%, 3% 25%)",
        boxShadow: "12px 16px 0 rgba(34,34,42,0.10)",
      }}
    />
  );
};

// ------------------------------------------------------------- KAMERA (tempo)
const SCENES = GROUPS.map((g) => g.start);
const useCam = (hit: number) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let cur = 0;
  for (let i = 0; i < GROUPS.length; i++) if (t >= GROUPS[i].start - 0.02) cur = i;
  const g = GROUPS[cur];
  const u = t - g.start;
  const dir = cur % 2 === 0 ? -1 : 1;
  const wE = prog(t, g.start, 0.32);
  const whipX = dir * 280 * (1 - wE);
  const blur = 12 * Math.pow(1 - wE, 1.6);
  const decay = Math.exp(-Math.max(0, u) * 6.5);
  const amp = 15 * decay + 22 * hit;
  const shX = Math.sin(frame * 2.9) * amp;
  const shY = Math.cos(frame * 3.73) * amp * 0.75;
  const span = Math.max(0.6, g.end - g.start);
  const zoom = 1 + 0.055 * clamp01(u / span) + 0.06 * hit;
  return {
    cur,
    transform: `translate(${whipX + shX}px, ${shY}px) scale(${zoom}) rotate(${dir * 2.6 * (1 - wE)}deg)`,
    blur,
    whipP: 1 - wE,
    dir,
  };
};

// ------------------------------------------------------------- KELIME (Poppins)
const DIRS: [number, number][] = [
  [0, 210],
  [0, -210],
  [-250, 0],
  [250, 0],
  [-190, 160],
  [190, -160],
  [-110, 250],
  [110, -250],
];

const Word: React.FC<{
  text: string;
  start: number;
  idx: number;
  size?: number;
  color?: string;
  accent?: boolean;
}> = ({ text, start, idx, size = 92, color = INK, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / FPS;
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 11, stiffness: 210, mass: 0.62 } });
  const born = t >= start - 0.03;
  const k = Math.min(1, 100 / size);
  const [dx, dy] = DIRS[idx % DIRS.length];
  const sq = Math.sin(clamp01(sp) * Math.PI);
  if (!born) return null;
  return (
    <span
      style={{
        display: "inline-block",
        position: "relative",
        fontFamily: "Poppins, sans-serif",
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.15,
        letterSpacing: "-0.02em",
        color,
        margin: "44px 18px 8px",
        transform: `translate(${(1 - sp) * dx * k}px, ${(1 - sp) * dy * k}px) scale(${(0.72 + 0.28 * sp) * (1 + 0.28 * sq)}, ${(0.72 + 0.28 * sp) * (1 - 0.24 * sq)}) rotate(${jitter(idx) * 1.4 * sp}deg)`,
      }}
    >
      {accent ? (
        <span
          style={{
            position: "absolute",
            left: -6,
            right: -6,
            bottom: -size * 0.08,
            height: size * 0.11,
            background: RED,
            borderRadius: 10,
            transform: `scaleX(${prog(t, start + 0.16, 0.3)})`,
            transformOrigin: "left center",
          }}
        />
      ) : null}
      <WordIcon word={text} start={start} idx={idx} size={Math.max(36, Math.min(54, size * 0.34))} wordSize={size} color={accent ? RED : MARKER} />
      {text}
    </span>
  );
};

// ------------------------------------------------------------- SAHNE DÜZENİ
const GroupView: React.FC<{ group: Group; idx: number }> = ({ group, idx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / FPS;
  const enter = spring({ frame: frame - Math.round(group.start * FPS), fps, config: { damping: 13, stiffness: 190, mass: 0.6 } });
  const words = (size = 92) =>
    group.words.map((w, i) => (
      <Word
        key={i}
        text={w}
        start={group.wordStarts[i] ?? group.start}
        idx={idx * 7 + i}
        size={group.accent?.includes(w) ? size * 1.22 : size}
        color={group.accent?.includes(w) ? RED : INK}
        accent={group.accent?.includes(w)}
      />
    ));

  // ---- kolaj parcalari (sahne bazli)
  const props = (() => {
    switch (idx) {
      case 0:
        return (
          <>
            <Prop src="props/asset-anahtar.png" x={640} y={300} w={250} rot={9} start={group.start + 0.05} idx={0} />
            <EmojiSticker name="house" x={220} y={380} size={150} start={group.start + 0.25} idx={1} />
          </>
        );
      case 1:
        return (
          <>
            <Prop src="props/asset-gazete.png" x={150} y={430} w={780} rot={-3} start={group.start + 0.05} idx={2} />
            <EmojiSticker name="speech-balloon" x={930} y={330} size={140} start={group.wordStarts[0] ?? group.start} idx={3} />
          </>
        );
      case 3:
        return (
          <>
            <Prop src="props/asset-evrak.png" x={100} y={340} w={500} rot={-5} start={group.start + 0.05} idx={4} />
            <EmojiSticker name="balance-scale" x={880} y={420} size={150} start={group.start + 0.3} idx={5} />
          </>
        );
      case 4:
        return (
          <>
            <Prop src="props/asset-hesap-makinesi.png" x={660} y={330} w={300} rot={7} start={group.start + 0.05} idx={6} />
            <EmojiSticker name="chart-increasing" x={190} y={430} size={140} start={group.start + 0.3} idx={7} />
          </>
        );
      case 5: // SLAM — pul carpar
        return (
          <>
            <Prop src="props/asset-pul.png" x={110} y={330} w={330} rot={-11} start={group.start + 0.15} idx={8} />
            <EmojiSticker name="prohibited" x={880} y={400} size={165} start={group.wordStarts[3] ?? group.start} idx={9} />
          </>
        );
      case 6:
        return (
          <>
            <Prop src="props/asset-evrak.png" x={580} y={330} w={460} rot={5} start={group.start + 0.05} idx={10} />
            <EmojiSticker name="scroll" x={190} y={430} size={145} start={group.start + 0.3} idx={11} />
          </>
        );
      case 7:
        return (
          <>
            <Prop src="props/asset-pul.png" x={760} y={290} w={240} rot={8} start={group.start + 0.1} idx={12} />
            <EmojiSticker name="calendar" x={190} y={350} size={145} start={group.start + 0.3} idx={13} />
          </>
        );
      case 8:
        return (
          <>
            <TornBlock x={90} y={330} w={420} h={300} rot={-3} start={group.start + 0.1} />
            <EmojiSticker name="hourglass-not-done" x={870} y={420} size={150} start={group.start + 0.3} idx={14} />
          </>
        );
      case 9:
        return <EmojiSticker name="key" x={880} y={390} size={150} start={group.start + 0.2} idx={15} />;
      case 10: // para — kurus
        return (
          <>
            <Prop src="props/asset-para.png" x={620} y={340} w={400} rot={-4} start={group.start + 0.05} idx={16} />
            <EmojiSticker name="coin" x={200} y={430} size={145} start={group.start + 0.3} idx={17} spin />
          </>
        );
      case 11: // yaz — posta
        return (
          <>
            <Prop src="props/asset-pul.png" x={120} y={340} w={300} rot={-7} start={group.start + 0.1} idx={18} />
            <EmojiSticker name="writing-hand" x={880} y={420} size={150} start={group.wordStarts[1] ?? group.start} idx={19} />
          </>
        );
      case 12:
        return (
          <>
            <Prop src="props/asset-hesap-makinesi.png" x={120} y={340} w={280} rot={-8} start={group.start + 0.05} idx={20} />
            <EmojiSticker name="abacus" x={870} y={430} size={145} start={group.start + 0.3} idx={21} />
          </>
        );
      case 13:
        return (
          <>
            <Prop src="props/asset-evrak.png" x={580} y={330} w={430} rot={4} start={group.start + 0.05} idx={22} />
            <EmojiSticker name="shield" x={190} y={430} size={145} start={group.start + 0.3} idx={23} />
          </>
        );
      case 14:
        return <EmojiSticker name="airplane" x={870} y={400} size={155} start={group.start + 0.2} idx={24} spin />;
      default:
        return null;
    }
  })();

  // slam: dev yazi
  if (group.style === "slam") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 5 }}>
        {props}
        <TornBlock x={140} y={700} w={800} h={560} rot={-1.5} start={group.start} />
        <div style={{ position: "relative", zIndex: 6, display: "flex", flexDirection: "column", alignItems: "center", padding: "0 70px" }}>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 78, color: MARKER, transform: `translateX(${(1 - enter) * -150}px)` }}>bunu ödemek</div>
          {group.words.slice(2).map((w, i) => (
            <Word key={i} text={w} start={group.wordStarts[i + 2] ?? group.start} idx={idx * 7 + i + 2} size={138} color={RED} accent />
          ))}
        </div>
      </div>
    );
  }

  // num12
  if (group.style === "num12") {
    const n = Math.round(
      interpolate(t, [group.wordStarts[0] ?? group.start, (group.wordStarts[0] ?? group.start) + 0.6], [0, 12], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    );
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 5 }}>
        {props}
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 340, color: INK, lineHeight: 1, letterSpacing: "-0.04em", transform: `scale(${0.55 + 0.45 * enter})` }}>{n}</div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 860 }}>{words(80).slice(1)}</div>
      </div>
    );
  }

  // num5
  if (group.style === "num5") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 5 }}>
        {props}
        <div style={{ display: "flex", alignItems: "baseline", gap: 24, fontFamily: "Poppins, sans-serif", fontWeight: 800, letterSpacing: "-0.03em" }}>
          <div style={{ fontSize: 320, color: RED, lineHeight: 1, transform: `translateX(${(1 - enter) * -500}px)` }}>5</div>
          <div style={{ fontSize: 180, color: INK, transform: `translateX(${(1 - enter) * 500}px)` }}>yıl</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 820 }}>{words(82).slice(2)}</div>
      </div>
    );
  }

  // quote: gazete uzerinde
  if (group.style === "quote") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 5 }}>
        {props}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 880, padding: "0 60px" }}>{words(88)}</div>
      </div>
    );
  }

  // yaz
  if (group.style === "yaz") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 5 }}>
        {props}
        <Word text="Yorumlara" start={group.wordStarts[0]} idx={idx * 7} size={96} />
        <div style={{ margin: "6px 0" }}>
          <span style={{ display: "inline-block", border: `7px solid ${RED}`, borderRadius: "50%/48%", padding: "4px 56px", transform: `rotate(-2deg) scale(${0.5 + 0.5 * enter})` }}>
            <Word text="KİRA" start={group.wordStarts[1]} idx={idx * 7 + 1} size={170} color={RED} accent />
          </span>
        </div>
        <Word text="yaz," start={group.wordStarts[2]} idx={idx * 7 + 2} size={96} />
      </div>
    );
  }

  // normal
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 5, padding: "0 80px" }}>
      {props}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 940 }}>{words()}</div>
    </div>
  );
};

// ------------------------------------------------------------- END CARD
const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / FPS;
  const enter = spring({ frame: frame - Math.round(CTA_START * FPS), fps, config: { damping: 12, stiffness: 170, mass: 0.7 } });
  const btn = spring({ frame: frame - Math.round((CTA_START + 0.55) * FPS), fps, config: { damping: 9, stiffness: 240, mass: 0.55 } });
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
      <Prop src="props/asset-pul.png" x={90} y={310} w={300} rot={-9} start={CTA_START + 0.1} idx={30} />
      <Prop src="props/asset-evrak.png" x={640} y={290} w={400} rot={6} start={CTA_START + 0.2} idx={31} />
      <EmojiSticker name="envelope" x={210} y={1520} size={150} start={CTA_START + 0.35} idx={32} />
      <EmojiSticker name="sparkles" x={880} y={1540} size={130} start={CTA_START + 0.5} idx={33} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 680, display: "flex", flexDirection: "column", alignItems: "center", gap: 34, padding: "0 70px" }}>
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 96, color: INK, textAlign: "center", letterSpacing: "-0.02em", transform: `scale(${0.6 + 0.4 * enter})` }}>
          Yorumlara <span style={{ color: RED }}>KİRA</span> yaz
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `translateX(${(1 - enter) * 420}px)` }}>
          <div style={{ background: CREAM, border: `4px solid ${INK}`, padding: "18px 46px", fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 56, color: INK, boxShadow: "8px 10px 0 rgba(34,34,42,0.13)" }}>
            hesaplama + güvenli ödeme rehberi
          </div>
        </div>
        <div
          style={{
            background: RED,
            color: "#fff",
            fontFamily: "Poppins, sans-serif",
            fontWeight: 800,
            fontSize: 74,
            padding: "22px 64px",
            transform: `rotate(-1deg) scale(${0.3 + 0.7 * btn})`,
            boxShadow: "10px 14px 0 rgba(34,34,42,0.22)",
            opacity: t >= CTA_START + 0.55 ? 1 : 0,
          }}
        >
          hemen gönder!
        </div>
      </div>
    </div>
  );
};

// ------------------------------------------------------------- SES (ayni plan)
const Sfx: React.FC = () => {
  const g = GROUPS;
  const at = (sec: number, src: string, vol: number) => (
    <Sequence key={`${src}-${sec}`} from={Math.round(sec * FPS)} durationInFrames={Math.round(2.2 * FPS)}>
      <Audio src={staticFile(src)} volume={vol} />
    </Sequence>
  );
  return (
    <AbsoluteFill>
      <Sequence from={0}>
        <Audio src={staticFile("sfx/beat.wav")} volume={0.12} />
      </Sequence>
      {at(0.02, "sfx/impact.wav", 0.5)}
      {at(g[1].start, "sfx/whoosh.wav", 0.4)}
      {at(g[2].start, "sfx/whoosh.wav", 0.35)}
      {at(g[3].start, "sfx/whoosh.wav", 0.4)}
      {at(g[4].start, "sfx/whoosh.wav", 0.35)}
      {at(g[5].start - 1.1, "sfx/riser.wav", 0.45)}
      {at(g[5].start, "sfx/impact.wav", 0.62)}
      {at(g[5].wordStarts[3], "sfx/pop.wav", 0.6)}
      {at(g[6].start, "sfx/gavel.wav", 0.55)}
      {at(g[7].start, "sfx/impact.wav", 0.5)}
      {at(g[8].start, "sfx/whoosh.wav", 0.42)}
      {at(g[10].start, "sfx/cash.wav", 0.55)}
      {at(g[11].start, "sfx/pop.wav", 0.5)}
      {at(g[12].start, "sfx/whoosh.wav", 0.35)}
      {at(g[13].start, "sfx/whoosh.wav", 0.35)}
      {at(g[14].start, "sfx/whoosh.wav", 0.35)}
      {at(CTA_START, "sfx/impact.wav", 0.58)}
      {at(CTA_START + 0.55, "sfx/pop.wav", 0.55)}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------- ANA
export const Collage: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let hit = 0;
  let cur = -1;
  for (let i = 0; i < GROUPS.length; i++) if (t >= GROUPS[i].start - 0.02) cur = i;
  if (cur >= 0) {
    const g = GROUPS[cur];
    if (g.accent) {
      for (let i = 0; i < g.words.length; i++) {
        if (!g.accent.includes(g.words[i])) continue;
        const s = g.wordStarts[i] ?? g.start;
        if (t >= s && t < s + 0.4) hit = Math.max(hit, Math.exp(-(t - s) * 9));
      }
    }
    const u = t - g.start;
    if (u >= 0 && u < 0.28) hit = Math.max(hit, 0.7 * (1 - u / 0.28));
  }
  const cam = useCam(hit);
  return (
    <AbsoluteFill style={{ background: "#ffffff", overflow: "hidden" }}>
      <Audio src={staticFile("ses.mp3")} />
      <Sfx />
      <AbsoluteFill style={{ transform: cam.transform, filter: cam.blur > 0.4 ? `blur(${cam.blur}px)` : undefined }}>
        {cur >= 0 && t < CTA_START ? <GroupView group={GROUPS[cur]} idx={cur} /> : null}
        {t >= CTA_START ? <EndCard /> : null}
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 84,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Caveat, cursive",
          fontWeight: 700,
          fontSize: 54,
          color: MARKER,
          opacity: interpolate(t, [0.1, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        ✎ kira rehberi
      </div>
    </AbsoluteFill>
  );
};

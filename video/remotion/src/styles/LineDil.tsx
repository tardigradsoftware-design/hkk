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
import { Lottie } from "@remotion/lottie";
import {
  IconHome, IconCoin, IconCoins, IconCalculator, IconCalendar, IconClock,
  IconGavel, IconScale, IconShield, IconLock, IconMessage, IconSend, IconKey,
  IconChartLine, IconPercentage, IconFileText, IconArrowBigUp, IconReceipt,
  IconCheck, IconWriting, IconMoneybag, IconBuildingBank, IconHourglass,
} from "@tabler/icons-react";
import { CTA_START, FPS, GROUPS } from "../data";
import checkJson from "../lottie/checkCircle.json";
import shieldJson from "../lottie/shield.json";
import sendJson from "../lottie/send.json";
import keyJson from "../lottie/key.json";

// ===========================================================================
// S14 — TEK ÇİZGİ DİLİ (line)
// Tüm görseller aynı çizgi dilinde: Tabler çizgi ikonlar + çizgi Lottie'ler.
// Sarsıntı/zıplama YOK · yönler çeşitli · paralar üst üste binebilir ·
// gerçek açık kaynak sesler (ashrafatam96/sound-sfx, MIT) · sesler seyrek.
// ===========================================================================
const INK = "#22222a";
const RED = "#e63946";
const NAVY = "#1d4e89";
const GRAY = "#8B8E95";

const LOTTIE: Record<string, unknown> = { check: checkJson, shield: shieldJson, send: sendJson, key: keyJson };

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const OUT = Easing.out(Easing.cubic);
const prog = (t: number, start: number, dur: number) =>
  interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });

// ------------------------------------------------------------- SES (gerçek kayıtlar, seyrek)
type Sfx = { t: number; f: string; v: number };
const SFX: Sfx[] = (() => {
  const out: Sfx[] = [];
  const push = (t: number, f: string, v: number) => out.push({ t, f, v });
  const G = (i: number) => GROUPS[i].start;
  for (let i = 0; i < GROUPS.length; i++) push(G(i) + 0.02, "whoosh.wav", 0.1);
  push(G(0) + 0.55, "pop.wav", 0.14);
  push(G(1) + 0.7, "coin.wav", 0.15); push(G(1) + 1.25, "coin.wav", 0.13);
  push(G(2) + 0.15, "click.wav", 0.13);
  push(G(3) + 0.85, "thud.wav", 0.14);
  push(G(4) + 0.5, "coin.wav", 0.15); push(G(4) + 1.0, "coin.wav", 0.12);
  push(G(5) + 0.55, "coin.wav", 0.15); push(G(5) + 1.1, "stamp.wav", 0.15); push(G(5) + 1.35, "check.wav", 0.15);
  push(G(6) + 0.6, "stamp.wav", 0.14); push(G(6) + 1.0, "thud.wav", 0.13);
  push(G(7) + 0.3, "click.wav", 0.12); push(G(7) + 1.6, "ding.wav", 0.14);
  push(G(8) + 0.4, "click.wav", 0.12); push(G(8) + 0.95, "click.wav", 0.11);
  push(G(9) + 0.9, "thud.wav", 0.14);
  push(G(10) + 0.3, "coin.wav", 0.15); push(G(10) + 1.05, "thud.wav", 0.13);
  push(G(11) + 0.25, "pop.wav", 0.13); push(G(11) + 0.75, "pop.wav", 0.12); push(G(11) + 1.15, "typing.wav", 0.13);
  push(G(12) + 0.55, "coin.wav", 0.14); push(G(12) + 1.25, "ding.wav", 0.14);
  push(G(13) + 0.35, "check.wav", 0.14); push(G(13) + 0.85, "ding.wav", 0.12);
  push(G(14) + 0.35, "whoosh2.wav", 0.14);
  push(CTA_START + 0.35, "pop.wav", 0.13); push(CTA_START + 1.0, "sparkle.wav", 0.14);
  return out.sort((a, b) => a.t - b.t);
})();

// ------------------------------------------------------------- LINE PARÇALAR (aynı çizgi dili)
type Dir = "sol" | "sag" | "ust" | "alt";
const dirOff = (d: Dir, p: number): [number, number] => {
  const e = 1 - p;
  switch (d) {
    case "sol": return [-140 * e, 0];
    case "sag": return [140 * e, 0];
    case "ust": return [0, -110 * e];
    default: return [0, 110 * e];
  }
};

// Tabler çizgi ikon
const Ico: React.FC<{
  C: React.ComponentType<{ size?: number; stroke?: number; color?: string }>;
  x: number; y: number; size: number; t0: number; dir?: Dir; dur?: number; toX?: number; toY?: number; color?: string; sw?: number;
}> = ({ C, x, y, size, t0, dir = "alt", dur = 0.7, toX = 0, toY = 0, color = INK, sw = 1.7 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, dur);
  if (t < t0 - 0.02) return null;
  const [ox, oy] = dirOff(dir, p);
  return (
    <div style={{ position: "absolute", left: x + ox + toX * p, top: y + oy + toY * p, opacity: Math.min(1, p * 2.5) }}>
      <C size={size} stroke={sw} color={color} />
    </div>
  );
};

// çizgi para (üst üste binebilir)
const CoinL: React.FC<{ x: number; y: number; s: number; t0: number; dir?: Dir; dur?: number; toX?: number; toY?: number }> = ({ x, y, s, t0, dir = "alt", dur = 0.8, toX = 0, toY = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, dur);
  if (t < t0 - 0.02) return null;
  const [ox, oy] = dirOff(dir, p);
  const sw = Math.max(5, s * 0.075);
  return (
    <svg viewBox="0 0 100 100" style={{ position: "absolute", left: x + ox + toX * p, top: y + oy + toY * p, width: s, height: s, opacity: Math.min(1, p * 2.5) }}>
      <circle cx="50" cy="50" r="42" fill="#fff" stroke={INK} strokeWidth={sw} />
      <circle cx="50" cy="50" r="25" fill="none" stroke={INK} strokeWidth={sw * 0.8} />
    </svg>
  );
};

const LineH: React.FC<{ x: number; y: number; w: number; t0: number; color?: string }> = ({ x, y, w, t0, color = INK }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, 0.5);
  if (t < t0 - 0.02) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w * p, height: 10, background: color, borderRadius: 6 }} />;
};

const L: React.FC<{ name: string; x: number; y: number; size: number; t0: number; dir?: Dir }> = ({ name, x, y, size, t0, dir = "alt" }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, 0.5);
  if (t < t0 - 0.02) return null;
  const [ox, oy] = dirOff(dir, p);
  return (
    <div style={{ position: "absolute", left: x + ox, top: y + oy, width: size, height: size, opacity: Math.min(1, p * 2.5) }}>
      <Lottie animationData={LOTTIE[name]} style={{ width: size, height: size }} />
    </div>
  );
};

// ------------------------------------------------------------- KELİMELER
const Word: React.FC<{ text: string; start: number; color?: string; size?: number }> = ({ text, start, color = INK, size = 108 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, start, 0.45);
  if (t < start - 0.02) return null;
  return (
    <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: size, color, letterSpacing: "-0.01em", opacity: p, transform: `translateY(${(1 - p) * 14}px)`, margin: "0 14px" }}>
      {text}
    </div>
  );
};

const GroupWords: React.FC<{ idx: number }> = ({ idx }) => {
  const g = GROUPS[idx];
  if (!g) return null;
  return (
    <div style={{ position: "absolute", left: 60, top: 1290, width: 960, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", rowGap: 6 }}>
      {g.words.map((w, i) => (
        <Word
          key={i}
          text={w}
          start={g.wordStarts[i] ?? g.start}
          color={g.accent && g.accent.some((a) => w.toLocaleLowerCase("tr").includes(a.toLocaleLowerCase("tr"))) ? RED : INK}
          size={g.style === "slam" ? 128 : 104}
        />
      ))}
    </div>
  );
};

// ------------------------------------------------------------- SAHNELER (anlam + çoğul mantığı)
const Scene: React.FC<{ idx: number }> = ({ idx }) => {
  const g = GROUPS[idx];
  const s0 = g.start;
  switch (idx) {
    case 0:
      return (<><Ico C={IconHome} x={220} y={380} size={420} t0={s0 + 0.1} dir="sol" /><L name="key" x={680} y={520} size={220} t0={s0 + 0.5} dir="sag" /></>);
    case 1:
      // çevre = 3 ev, kiralar = para yığını (üst üste) + çizgi
      return (
        <>
          {[0, 1, 2].map((i) => (
            <Ico key={i} C={IconHome} x={90 + i * 310} y={380} size={270} t0={s0 + 0.12 + i * 0.18} dir="alt" dur={0.55} />
          ))}
          <CoinL x={280} y={800} s={150} t0={s0 + 0.7} dur={1.0} toY={-180} dir="alt" />
          <CoinL x={400} y={840} s={150} t0={s0 + 0.85} dur={1.0} toY={-160} dir="alt" />
          <CoinL x={340} y={760} s={150} t0={s0 + 1.0} dur={1.0} toY={-200} dir="alt" />
          <Ico C={IconChartLine} x={740} y={560} size={280} t0={s0 + 1.15} dir="sag" />
        </>
      );
    case 2:
      return (<><Ico C={IconMessage} x={260} y={420} size={360} t0={s0 + 0.1} dir="sol" /><Ico C={IconMessage} x={560} y={560} size={280} t0={s0 + 0.45} dir="sag" color={NAVY} /></>);
    case 3:
      return (
        <>
          <Ico C={IconPercentage} x={220} y={380} size={340} t0={s0 + 0.1} dir="sol" />
          <LineH x={140} y={860} w={800} t0={s0 + 0.4} />
          <Ico C={IconArrowBigUp} x={620} y={560} size={300} t0={s0 + 0.55} dir="alt" dur={0.6} />
        </>
      );
    case 4:
      return (
        <>
          <CoinL x={190} y={620} s={160} t0={s0 + 0.2} dur={0.85} toY={-110} dir="alt" />
          <CoinL x={330} y={660} s={160} t0={s0 + 0.38} dur={0.85} toY={-120} dir="alt" />
          <CoinL x={260} y={580} s={160} t0={s0 + 0.56} dur={0.85} toY={-100} dir="alt" />
          <Ico C={IconArrowBigUp} x={680} y={520} size={320} t0={s0 + 0.8} dir="sag" color={RED} />
        </>
      );
    case 5:
      // ödeme reddi: paralar sağa gider, durur + onay (çizgi lottie)
      return (
        <>
          <CoinL x={120} y={560} s={150} t0={s0 + 0.3} dur={0.75} toX={230} dir="sol" />
          <CoinL x={180} y={720} s={150} t0={s0 + 0.45} dur={0.75} toX={240} dir="sol" />
          <CoinL x={150} y={640} s={150} t0={s0 + 0.6} dur={0.75} toX={250} dir="sol" />
          <L name="check" x={640} y={500} size={330} t0={s0 + 1.15} dir="ust" />
        </>
      );
    case 6:
      return (
        <>
          <Ico C={IconGavel} x={200} y={420} size={380} t0={s0 + 0.1} dir="ust" />
          <Ico C={IconFileText} x={620} y={380} size={330} t0={s0 + 0.4} dir="sag" />
          <LineH x={140} y={860} w={800} t0={s0 + 0.6} color={RED} />
        </>
      );
    case 7: {
      // 12 ay → 12 çizgi takvim (4x3 düzenli)
      return (
        <>
          {Array.from({ length: 12 }).map((_, i) => (
            <Ico key={i} C={IconCalendar} x={110 + (i % 4) * 230} y={340 + Math.floor(i / 4) * 190} size={130} t0={s0 + 0.25 + i * 0.1} dir={i % 2 ? "sag" : "sol"} dur={0.45} sw={2.2} />
          ))}
          <LineH x={140} y={940} w={800} t0={s0 + 1.6} color={NAVY} />
        </>
      );
    }
    case 8:
      // 5 yıl → 5 saat
      return (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <Ico key={i} C={IconClock} x={70 + i * 200} y={480} size={165} t0={s0 + 0.2 + i * 0.15} dir="alt" dur={0.5} />
          ))}
          <Ico C={IconHourglass} x={780} y={760} size={220} t0={s0 + 1.15} dir="sag" color={NAVY} />
        </>
      );
    case 9:
      return (
        <>
          <Ico C={IconHome} x={160} y={400} size={380} t0={s0 + 0.1} dir="sol" />
          <LineH x={120} y={840} w={840} t0={s0 + 0.5} />
          <Ico C={IconArrowBigUp} x={640} y={560} size={280} t0={s0 + 0.65} dir="alt" dur={0.55} />
          <Ico C={IconLock} x={840} y={760} size={180} t0={s0 + 1.0} dir="sag" color={RED} />
        </>
      );
    case 10:
      // TEK kuruş → tek para; çizgiyi geçemez
      return (
        <>
          <CoinL x={220} y={620} s={200} t0={s0 + 0.25} dur={0.85} toX={330} dir="sol" />
          <div style={{ position: "absolute", left: 760, top: 480, width: 12, height: 380, background: INK, borderRadius: 8, opacity: prog(frameTime(), s0 + 0.35, 0.4) }} />
          <Ico C={IconLock} x={810} y={580} size={220} t0={s0 + 1.05} dir="sag" color={RED} />
        </>
      );
    case 11:
      // yorumlar = 3 mesaj + yazma
      return (
        <>
          <Ico C={IconMessage} x={110} y={380} size={300} t0={s0 + 0.12} dir="sol" />
          <Ico C={IconMessage} x={390} y={520} size={260} t0={s0 + 0.32} dir="alt" color={NAVY} />
          <Ico C={IconMessage} x={660} y={380} size={300} t0={s0 + 0.52} dir="sag" />
          <Ico C={IconWriting} x={330} y={860} size={220} t0={s0 + 1.0} dir="alt" />
          <div
            style={{
              position: "absolute", left: 560, top: 900, width: 420, height: 100,
              background: "#fff", border: `8px solid ${INK}`, borderRadius: 22,
              display: "flex", alignItems: "center", padding: "0 26px", fontFamily: "Poppins", fontWeight: 800, fontSize: 56, color: RED,
              opacity: prog(frameTime(), s0 + 1.1, 0.4),
            }}
          >
            KİRA
          </div>
        </>
      );
    case 12:
      // paralar hesap makinesine gider
      return (
        <>
          <Ico C={IconCalculator} x={380} y={330} size={420} t0={s0 + 0.1} dir="ust" />
          <CoinL x={120} y={860} s={130} t0={s0 + 0.5} dur={0.9} toX={330} toY={-140} dir="alt" />
          <CoinL x={230} y={900} s={130} t0={s0 + 0.68} dur={0.9} toX={320} toY={-150} dir="alt" />
          <CoinL x={175} y={830} s={130} t0={s0 + 0.86} dur={0.9} toX={340} toY={-130} dir="alt" />
          <Ico C={IconCheck} x={820} y={420} size={220} t0={s0 + 1.25} dir="sag" color={RED} />
        </>
      );
    case 13:
      return (
        <>
          <L name="shield" x={340} y={380} size={360} t0={s0 + 0.15} dir="ust" />
          <Ico C={IconReceipt} x={720} y={640} size={260} t0={s0 + 0.55} dir="sag" />
          <CoinL x={200} y={760} s={140} t0={s0 + 0.75} dur={0.8} toX={120} toY={-60} dir="sol" />
        </>
      );
    case 14:
      return (<><Ico C={IconSend} x={240} y={420} size={380} t0={s0 + 0.1} dir="sol" toX={120} toY={-80} dur={1.4} /><L name="send" x={680} y={560} size={240} t0={s0 + 0.35} dir="sag" /></>);
    default:
      return null;
  }
};

let _frame = 0;
const frameTime = () => _frame / FPS;

// ------------------------------------------------------------- CTA
const EndCard: React.FC<{ s0: number }> = ({ s0 }) => {
  const t = frameTime();
  return (
    <>
      <Ico C={IconMessage} x={240} y={360} size={420} t0={s0 + 0.15} dir="sol" />
      <L name="send" x={660} y={420} size={260} t0={s0 + 0.3} dir="sag" />
      <div style={{ position: "absolute", left: 60, top: 1140, width: 960, textAlign: "center", fontFamily: "Poppins", fontWeight: 800, fontSize: 74, color: INK, whiteSpace: "nowrap", opacity: prog(t, s0 + 0.35, 0.5) }}>
        Yorumlara <span style={{ color: RED }}>KİRA</span> yaz,
      </div>
      <div style={{ position: "absolute", left: 100, top: 1305, width: 880, textAlign: "center", fontFamily: "Poppins", fontWeight: 700, fontSize: 38, color: GRAY, opacity: prog(t, s0 + 0.65, 0.5) }}>
        yasal kira zammı hesaplama + güvenli ödeme rehberini
      </div>
      <div
        style={{
          position: "absolute", left: 300, top: 1470, width: 480, height: 120,
          background: RED, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Poppins", fontWeight: 800, fontSize: 56, color: "#fff",
          opacity: prog(t, s0 + 0.95, 0.45), transform: `scale(${0.92 + 0.08 * prog(t, s0 + 0.95, 0.5)})`,
        }}
      >
        hemen gönder!
      </div>
    </>
  );
};

// ------------------------------------------------------------- ANA
export const LineDil: React.FC = () => {
  const frame = useCurrentFrame();
  _frame = frame;
  const t = frame / FPS;
  let idx = 0;
  for (let k = 0; k < GROUPS.length; k++) if (t >= GROUPS[k].start - 0.001) idx = k;
  const isEnd = t >= CTA_START;
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Audio src={staticFile("ses.mp3")} />
      <Audio src={staticFile("muzik.mp3")} volume={0.1} />
      <div style={{ position: "absolute", left: 60, top: 56, fontFamily: "Poppins", fontWeight: 800, fontSize: 34, color: NAVY }}>
        <span style={{ display: "inline-block", width: 14, height: 30, background: NAVY, marginRight: 12, borderRadius: 4 }} />
        kira rehberi
      </div>
      {isEnd ? <EndCard s0={CTA_START} /> : <Scene idx={idx} />}
      {!isEnd && <GroupWords idx={idx} />}
      {SFX.map((e, k) => (
        <Sequence key={k} from={Math.max(0, Math.round((e.t - 0.02) * FPS))} durationInFrames={Math.round(1.6 * FPS)}>
          <Audio src={staticFile(`ses3/${e.f}`)} volume={e.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

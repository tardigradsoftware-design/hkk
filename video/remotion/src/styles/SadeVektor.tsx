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
import { UNDRAW } from "../undraw";
import { CTA_START, FPS, GROUPS } from "../data";
import zapJson from "../lottie/zap.json";
import shieldJson from "../lottie/shield.json";
import sendJson from "../lottie/send.json";
import checkJson from "../lottie/checkCircle.json";
import msgJson from "../lottie/messageSquare.json";
import keyJson from "../lottie/key.json";
import dollarJson from "../lottie/dollarSign.json";
import cardJson from "../lottie/creditCard.json";
import clockJson from "../lottie/clock.json";
import calJson from "../lottie/calendar.json";
import homeJson from "../lottie/home.json";
import lockJson from "../lottie/lock.json";

// ===========================================================================
// S13 — SADE VEKTÖR (ilk videonun sadeliği)
// Sarsıntı/zıplama YOK. Yalnız anlam taşıyan animasyonlu vektörler:
// çoğul mantığı (12→12, 5→5, tek→1) + anlam hareketi (paralar hedefe gider)
// + her eyleme ses sentezi. Beyaz zemin, büyük kelimeler.
// ===========================================================================
const INK = "#22222a";
const RED = "#e63946";
const NAVY = "#1d4e89";
const GOLD = "#E8B84B";
const GRAY = "#8B8E95";

const LOTTIE: Record<string, unknown> = {
  zap: zapJson, shield: shieldJson, send: sendJson, check: checkJson, msg: msgJson, key: keyJson,
  dollar: dollarJson, card: cardJson, clock: clockJson, cal: calJson, home: homeJson, lock: lockJson,
};

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const OUT = Easing.out(Easing.cubic);
const prog = (t: number, start: number, dur: number) =>
  interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: OUT });

// ------------------------------------------------------------- SES OLAYLARI
type Sfx = { t: number; f: string; v: number };
const SFX: Sfx[] = (() => {
  const out: Sfx[] = [];
  const push = (t: number, f: string, v: number) => out.push({ t, f, v });
  const G = (i: number) => GROUPS[i].start;
  push(G(0) + 0.05, "pop.wav", 0.1); push(G(0) + 0.5, "tick.wav", 0.1);
  for (let i = 0; i < 3; i++) push(G(1) + 0.15 + i * 0.22, "pop.wav", 0.09);
  for (let i = 0; i < 3; i++) push(G(1) + 0.7 + i * 0.18, "coin.wav", 0.15);
  push(G(1) + 1.35, "swoosh.wav", 0.13);
  push(G(2) + 0.1, "pop.wav", 0.12);
  push(G(3) + 0.1, "tick.wav", 0.12); push(G(3) + 0.75, "thud.wav", 0.14);
  for (let i = 0; i < 4; i++) push(G(4) + 0.2 + i * 0.16, "coin.wav", 0.14);
  for (let i = 0; i < 4; i++) push(G(5) + 0.25 + i * 0.14, "coin.wav", 0.15);
  push(G(5) + 1.05, "thud.wav", 0.16); push(G(5) + 1.25, "ding.wav", 0.16);
  push(G(6) + 0.1, "tick.wav", 0.11); push(G(6) + 0.55, "tick.wav", 0.11); push(G(6) + 0.95, "thud.wav", 0.14);
  for (let i = 0; i < 12; i++) push(G(7) + 0.25 + i * 0.12, "tick.wav", 0.1);
  push(G(7) + 1.85, "ding.wav", 0.15);
  for (let i = 0; i < 5; i++) push(G(8) + 0.2 + i * 0.16, "tick.wav", 0.11);
  push(G(9) + 0.2, "tick.wav", 0.1); push(G(9) + 0.9, "thud.wav", 0.15);
  push(G(10) + 0.2, "coin.wav", 0.16); push(G(10) + 1.0, "thud.wav", 0.15);
  for (let i = 0; i < 3; i++) push(G(11) + 0.15 + i * 0.22, "pop.wav", 0.12);
  for (let i = 0; i < 4; i++) push(G(11) + 1.0 + i * 0.18, "tick.wav", 0.1);
  for (let i = 0; i < 3; i++) push(G(12) + 0.3 + i * 0.18, "coin.wav", 0.14);
  push(G(12) + 1.3, "ding.wav", 0.15);
  push(G(13) + 0.15, "ding.wav", 0.15); push(G(13) + 0.7, "swoosh.wav", 0.12);
  push(G(14) + 0.2, "swoosh.wav", 0.16);
  push(CTA_START + 0.2, "pop.wav", 0.12); push(CTA_START + 0.9, "sparkle.wav", 0.14);
  return out.sort((a, b) => a.t - b.t);
})();

// ------------------------------------------------------------- VEKTÖR PARÇALARI
const Coin: React.FC<{ x: number; y: number; s: number; t0: number; dur?: number; dx?: number; dy?: number }> = ({ x, y, s, t0, dur = 0.8, dx = 0, dy = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, dur);
  if (t < t0 - 0.02) return null;
  return (
    <svg
      viewBox="0 0 100 100"
      style={{ position: "absolute", left: x + dx * p, top: y + dy * p, width: s, height: s, opacity: Math.min(1, p * 4) }}
    >
      <circle cx="50" cy="50" r="44" fill={GOLD} stroke={INK} strokeWidth="7" />
      <circle cx="50" cy="50" r="27" fill="none" stroke="#B8860B" strokeWidth="7" />
    </svg>
  );
};

const ArrUp: React.FC<{ x: number; y: number; s: number; t0: number; dur?: number; color?: string }> = ({ x, y, s, t0, dur = 0.7, color = RED }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, dur);
  if (t < t0 - 0.02) return null;
  return (
    <svg viewBox="0 0 100 100" style={{ position: "absolute", left: x, top: y - 60 * p, width: s, height: s, opacity: Math.min(1, p * 3) }}>
      <path d="M50 12 L86 58 L62 58 L62 90 L38 90 L38 58 L14 58 Z" fill={color} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    </svg>
  );
};

const LimitLine: React.FC<{ x: number; y: number; w: number; t0: number }> = ({ x, y, w, t0 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, 0.5);
  if (t < t0 - 0.02) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: w * p, height: 12, background: INK, borderRadius: 8 }} />;
};

const Bubble: React.FC<{ x: number; y: number; s: number; t0: number; color?: string }> = ({ x, y, s, t0, color = "#cfe0ee" }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, 0.4);
  if (t < t0 - 0.02) return null;
  return (
    <svg viewBox="0 0 120 100" style={{ position: "absolute", left: x, top: y, width: s, height: (s * 100) / 120, opacity: p, transform: `scale(${0.8 + 0.2 * p})` }}>
      <rect x="8" y="8" width="104" height="64" rx="18" fill={color} stroke={INK} strokeWidth="6" />
      <path d="M36 72 L30 94 L58 72" fill={color} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    </svg>
  );
};

const YearTag: React.FC<{ x: number; y: number; n: number; t0: number }> = ({ x, y, n, t0 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, 0.35);
  if (t < t0 - 0.02) return null;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: 130, height: 150,
        background: "#fff", border: `6px solid ${INK}`, borderRadius: 18,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 56, color: NAVY,
        opacity: p, transform: `translateY(${(1 - p) * 16}px)`,
      }}
    >
      {n}
    </div>
  );
};

const Sq: React.FC<{ x: number; y: number; t0: number; i: number }> = ({ x, y, t0, i }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, 0.3);
  if (t < t0 - 0.02) return null;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: 84, height: 84,
        background: i % 3 === 1 ? NAVY : "#cfe0ee", border: `5px solid ${INK}`, borderRadius: 14,
        opacity: p, transform: `translateY(${(1 - p) * 12}px)`,
      }}
    />
  );
};

// Lottie (animasyonlu vektör)
const L: React.FC<{ name: string; x: number; y: number; size: number; t0: number }> = ({ name, x, y, size, t0 }) => {
  const frame = useCurrentFrame();
  if (frame / FPS < t0 - 0.02) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size }}>
      <Lottie animationData={LOTTIE[name]} style={{ width: size, height: size }} />
    </div>
  );
};

// unDraw vektör
const U: React.FC<{ name: string; x: number; y: number; w: number; t0: number; dur?: number; dx?: number; dy?: number }> = ({ name, x, y, w, t0, dur = 0.7, dx = 0, dy = 0 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, t0, dur);
  if (t < t0 - 0.02) return null;
  const u = UNDRAW[name];
  return (
    <div
      style={{ position: "absolute", left: x + dx * p, top: y + dy * p, width: w, height: w * u.ratio, opacity: Math.min(1, p * 2) }}
      dangerouslySetInnerHTML={{ __html: u.svg }}
    />
  );
};

// ------------------------------------------------------------- KELİMELER (yumuşak)
const Word: React.FC<{ text: string; start: number; color?: string; size?: number }> = ({ text, start, color = INK, size = 108 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, start, 0.45);
  if (t < start - 0.02) return null;
  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: size, color,
        letterSpacing: "-0.01em", opacity: p, transform: `translateY(${(1 - p) * 14}px)`, margin: "0 14px",
      }}
    >
      {text}
    </div>
  );
};

const GroupWords: React.FC<{ idx: number }> = ({ idx }) => {
  const g = GROUPS[idx];
  if (!g) return null;
  return (
    <div
      style={{
        position: "absolute", left: 60, top: 1270, width: 960,
        display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", rowGap: 6,
      }}
    >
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

// ------------------------------------------------------------- SAHNELER
const Scene: React.FC<{ idx: number }> = ({ idx }) => {
  const g = GROUPS[idx];
  const s0 = g.start;
  switch (idx) {
    case 0:

      return (<><U name="ev" x={170} y={330} w={640} t0={s0 + 0.05} /><L name="key" x={760} y={620} size={190} t0={s0 + 0.55} /></>);
    case 1: {
      // çevre: 3 ev (düzenli) + kiralar: 3 para yukarı


      return (
        <>
          {[0, 1, 2].map((i) => (
            <U key={i} name="ev" x={90 + i * 310} y={380} w={300} t0={s0 + 0.15 + i * 0.22} dur={0.5} />
          ))}
          {[0, 1, 2].map((i) => (
            <Coin key={i} x={330 + i * 170} y={800} s={110} t0={s0 + 0.7 + i * 0.18} dur={1.1} dy={-230} />
          ))}
          <ArrUp x={780} y={620} s={170} t0={s0 + 1.1} />
        </>
      );
    }
    case 2:

      return (<><L name="msg" x={380} y={420} size={280} t0={s0 + 0.1} /><Bubble x={700} y={480} s={220} t0={s0 + 0.6} /></>);
    case 3:

      return (
        <>
          <div style={{ position: "absolute", left: 380, top: 420, width: 300, height: 300, borderRadius: "50%", border: `8px solid ${INK}`, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Poppins", fontWeight: 800, fontSize: 120, color: RED }}>%</div>
          <LimitLine x={140} y={820} w={800} t0={s0 + 0.35} />
          <ArrUp x={470} y={640} s={160} t0={s0 + 0.5} dur={0.55} />
        </>
      );
    case 4: {

      return (
        <>
          {[0, 1, 2, 3].map((i) => (
            <Coin key={i} x={160 + i * 200} y={620} s={130} t0={s0 + 0.2 + i * 0.16} dur={0.9} dy={-90} />
          ))}
          <ArrUp x={820} y={560} s={170} t0={s0 + 0.85} />
        </>
      );
    }
    case 5: {
      // ödeme reddi: paralar sağa gider, YARIDA durur + onay

      return (
        <>
          {[0, 1, 2, 3].map((i) => (
            <Coin key={i} x={120 + i * 130} y={560 + (i % 2) * 130} s={125} t0={s0 + 0.25 + i * 0.14} dur={0.8} dx={210} />
          ))}
          <L name="check" x={720} y={480} size={260} t0={s0 + 1.2} />
        </>
      );
    }
    case 6:

      return (
        <>
          <U name="belge" x={220} y={330} w={620} t0={s0 + 0.05} />
          <LimitLine x={140} y={780} w={800} t0={s0 + 0.5} />
          <ArrUp x={470} y={600} s={150} t0={s0 + 0.7} dur={0.5} />
        </>
      );
    case 7: {
      // 12 ay → 12 kare (4x3 düzenli) + ortalama çizgisi

      return (
        <>
          {Array.from({ length: 12 }).map((_, i) => (
            <Sq key={i} x={160 + (i % 4) * 200} y={380 + Math.floor(i / 4) * 160} t0={s0 + 0.25 + i * 0.12} i={i} />
          ))}
          <LimitLine x={140} y={880} w={800} t0={s0 + 1.8} />
          <div style={{ position: "absolute", left: 200, top: 900, fontFamily: "Poppins", fontWeight: 800, fontSize: 44, color: GRAY, opacity: prog(frameTime(), s0 + 1.95, 0.4) }}>ORTALAMA</div>
        </>
      );
    }
    case 8: {
      // 5 yıl → 5 etiket

      return (
        <>
          {[1, 2, 3, 4, 5].map((n, i) => (
            <YearTag key={n} x={60 + i * 200} y={520} n={n} t0={s0 + 0.2 + i * 0.16} />
          ))}
          <L name="clock" x={800} y={760} size={190} t0={s0 + 1.1} />
        </>
      );
    }
    case 9:

      return (
        <>
          <U name="ev" x={180} y={360} w={560} t0={s0 + 0.05} />
          <LimitLine x={120} y={760} w={840} t0={s0 + 0.5} />
          <ArrUp x={700} y={580} s={160} t0={s0 + 0.65} dur={0.5} />
        </>
      );
    case 10:
      // TEK kuruş → tek para, çizgiye kadar gider ve durur (çıkamaz)

      return (
        <>
          <Coin x={220} y={560} s={170} t0={s0 + 0.2} dur={0.85} dx={330} />
          <LimitLine x={740} y={520} w={12} t0={s0 + 0.3} />
          <div style={{ position: "absolute", left: 736, top: 420, width: 14, height: 380, background: INK, borderRadius: 8, opacity: prog(frameTime(), s0 + 0.3, 0.4) }} />
          <L name="lock" x={800} y={520} size={190} t0={s0 + 1.05} />
        </>
      );
    case 11: {
      // yorumlar: 3 balon + yazma tikleri


      return (
        <>
          {[0, 1, 2].map((i) => (
            <Bubble key={i} x={120 + i * 300} y={380 + (i % 2) * 120} s={260} t0={s0 + 0.15 + i * 0.22} color={i === 1 ? "#f9d9d3" : "#cfe0ee"} />
          ))}
          <div
            style={{
              position: "absolute", left: 240, top: 850, width: 600, height: 110,
              background: "#fff", border: `7px solid ${INK}`, borderRadius: 22,
              display: "flex", alignItems: "center", padding: "0 30px", fontFamily: "Poppins", fontWeight: 800, fontSize: 64, color: RED,
              opacity: prog(frameTime(), s0 + 0.95, 0.4),
            }}
          >
            KİRA<span style={{ width: 6, height: 66, background: INK, marginLeft: 10, opacity: Math.sin(frameTime() * 8) > 0 ? 1 : 0 }} />
          </div>
        </>
      );
    }
    case 12: {
      // paralar hesap makinesine gider + sonuç

      return (
        <>
          <U name="hesap" x={420} y={330} w={520} t0={s0 + 0.05} />
          {[0, 1, 2].map((i) => (
            <Coin key={i} x={120 + i * 110} y={820} s={115} t0={s0 + 0.3 + i * 0.18} dur={0.9} dx={330} dy={-120} />
          ))}
          <L name="zap" x={840} y={380} size={170} t0={s0 + 1.25} />
        </>
      );
    }
    case 13:

      return (
        <>
          <L name="shield" x={380} y={360} size={300} t0={s0 + 0.1} />
          <L name="card" x={720} y={640} size={200} t0={s0 + 0.65} />
          <Coin x={200} y={640} s={120} t0={s0 + 0.5} dur={0.9} dx={140} dy={-40} />
        </>
      );
    case 14:

      return (<><U name="gonder" x={200} y={380} w={640} t0={s0 + 0.05} dx={120} dy={-60} dur={1.4} /><L name="send" x={800} y={420} size={200} t0={s0 + 0.3} /></>);
    default:
      return null;
  }
};

// frame → saniye yardımcısı
let _frame = 0;
const frameTime = () => _frame / FPS;

// ------------------------------------------------------------- CTA
const EndCard: React.FC<{ s0: number }> = ({ s0 }) => {
  const t = frameTime();

  return (
    <>
      <U name="mesaj" x={170} y={300} w={640} t0={s0 + 0.1} />
      <L name="send" x={840} y={330} size={180} t0={s0 + 0.25} />
      <div style={{ position: "absolute", left: 60, top: 1120, width: 960, textAlign: "center", fontFamily: "Poppins", fontWeight: 800, fontSize: 74, color: INK, whiteSpace: "nowrap", opacity: prog(t, s0 + 0.35, 0.5) }}>
        Yorumlara <span style={{ color: RED }}>KİRA</span> yaz,
      </div>
      <div style={{ position: "absolute", left: 100, top: 1290, width: 880, textAlign: "center", fontFamily: "Poppins", fontWeight: 700, fontSize: 38, color: GRAY, opacity: prog(t, s0 + 0.65, 0.5) }}>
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
export const SadeVektor: React.FC = () => {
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
      {/* logo */}
      <div style={{ position: "absolute", left: 60, top: 56, fontFamily: "Poppins", fontWeight: 800, fontSize: 34, color: NAVY }}>
        <span style={{ display: "inline-block", width: 14, height: 30, background: NAVY, marginRight: 12, borderRadius: 4 }} />
        kira rehberi
      </div>
      {isEnd ? <EndCard s0={CTA_START} /> : <Scene idx={idx} />}
      {!isEnd && <GroupWords idx={idx} />}
      {SFX.map((e, k) => (
        <Sequence key={k} from={Math.max(0, Math.round((e.t - 0.02) * FPS))} durationInFrames={Math.round(1.2 * FPS)}>
          <Audio src={staticFile(`sfx2/${e.f}`)} volume={e.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

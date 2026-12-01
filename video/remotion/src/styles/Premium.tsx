import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  IconHome, IconCoin, IconCalculator, IconCalendar, IconClock, IconGavel,
  IconShield, IconLock, IconMessage, IconSend, IconKey, IconChartLine,
  IconPercentage, IconFileText, IconArrowBigUp, IconReceipt, IconCheck, IconWriting,
} from "@tabler/icons-react";
import { CTA_START, FPS, GROUPS } from "../data";

// ===========================================================================
// S15 — PREMIUM CINEMATIC (master brief)
// 8 sahne · sinematik kamera · impact geçişleri · 2.5D katmanlı çizgi dil ·
// kinetik tipografi · çizgi çizim animasyonları · seçici ses tasarımı
// Palet: NAVY #10243B · BLACK #111318 · WHITE · RED #F13D50 · GRAY #E9EDF2
// ===========================================================================
const NAVY = "#10243B";
const BLACK = "#111318";
const RED = "#F13D50";
const GRAY = "#E9EDF2";
const WHITE = "#FFFFFF";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const EXPO = Easing.out(Easing.exp);
const OUTC = Easing.out(Easing.cubic);
const prog = (t: number, start: number, dur: number, easing = OUTC) =>
  interpolate(t, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

let _frame = 0;
const ft = () => _frame / FPS;

// --------------------------------------------------------------- SES (seçici)
type Sfx = { t: number; f: string; v: number };
const SFX: Sfx[] = (() => {
  const out: Sfx[] = [];
  const push = (t: number, f: string, v: number) => out.push({ t, f, v });
  const G = (i: number) => GROUPS[i].start;
  // sahne geçişleri — keskin whoosh
  for (const i of [1, 3, 5, 6, 7, 8, 9, 11, 12, 14]) push(G(i) + 0.0, "whoosh2.wav", 0.13);
  push(G(0) + 0.15, "stamp.wav", 0.14);           // ev kurulur
  push(G(0) + 0.9, "pop.wav", 0.12);              // fiyat etiketleri
  push(G(1) + 0.35, "coin.wav", 0.15);            // % + para
  push(G(1) + 1.1, "coin.wav", 0.12);
  push(G(3) + 0.6, "click.wav", 0.12);            // yasal oran
  push(G(5) + 0.02, "thud.wav", 0.18);            // ÇEKİÇ VURUŞU
  push(G(5) + 0.25, "stamp.wav", 0.15);
  push(G(5) + 1.05, "check.wav", 0.14);
  push(G(6) + 0.5, "stamp.wav", 0.13);            // hukuki metin
  push(G(7) + 0.35, "click.wav", 0.12);           // takvim sayfaları
  push(G(7) + 0.6, "click.wav", 0.1);
  push(G(7) + 0.85, "click.wav", 0.1);
  push(G(7) + 1.5, "ding.wav", 0.13);
  push(G(8) + 1.2, "ding.wav", 0.13);             // zaman çizelgesi
  push(G(9) + 0.7, "thud.wav", 0.13);             // sınır
  push(G(10) + 0.9, "check.wav", 0.13);           // kilit
  push(G(11) + 0.3, "pop.wav", 0.12);             // balonlar
  push(G(11) + 0.75, "pop.wav", 0.1);
  push(G(11) + 1.2, "typing.wav", 0.12);
  push(G(12) + 0.6, "coin.wav", 0.13);
  push(G(12) + 1.3, "ding.wav", 0.12);
  push(G(13) + 0.4, "check.wav", 0.13);
  push(G(14) + 0.4, "whoosh2.wav", 0.13);
  push(CTA_START + 0.3, "pop.wav", 0.13);
  push(CTA_START + 1.0, "sparkle.wav", 0.14);
  return out.sort((a, b) => a.t - b.t);
})();

// --------------------------------------------------------------- FX
const Flash: React.FC<{ t0: number; dur?: number; max?: number }> = ({ t0, dur = 0.16, max = 0.85 }) => {
  const t = ft();
  const o = interpolate(t, [t0, t0 + dur], [max, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (t < t0 - 0.02 || o <= 0) return null;
  return <AbsoluteFill style={{ background: WHITE, opacity: o, pointerEvents: "none" }} />;
};

const ShockRing: React.FC<{ x: number; y: number; t0: number; max?: number; color?: string }> = ({ x, y, t0, max = 900, color = RED }) => {
  const t = ft();
  const p = prog(t, t0, 0.55, EXPO);
  if (t < t0 - 0.02 || p >= 1) return null;
  const d = 60 + max * p;
  return (
    <div
      style={{
        position: "absolute", left: x - d / 2, top: y - d / 2, width: d, height: d,
        border: `${Math.max(3, 14 * (1 - p))}px solid ${color}`, borderRadius: "50%", opacity: 1 - p,
      }}
    />
  );
};

const Burst: React.FC<{ x: number; y: number; t0: number; n?: number; color?: string; spread?: number }> = ({ x, y, t0, n = 10, color = NAVY, spread = 260 }) => {
  const t = ft();
  const p = prog(t, t0, 0.5, EXPO);
  if (t < t0 - 0.02 || p >= 1) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.4;
        const r = spread * p;
        return (
          <div
            key={i}
            style={{
              position: "absolute", left: x + Math.cos(a) * r, top: y + Math.sin(a) * r,
              width: 12, height: 12, borderRadius: "50%", background: i % 3 === 0 ? RED : color, opacity: 1 - p,
            }}
          />
        );
      })}
    </>
  );
};

// geometrik geçiş: 3 çubuk süpürür
const Wipe: React.FC<{ t0: number }> = ({ t0 }) => {
  const t = ft();
  const p = prog(t, t0, 0.32, Easing.inOut(Easing.cubic));
  if (t < t0 - 0.02 || p >= 1) return null;
  return (
    <>
      {[0, 1, 2].map((i) => {
        const x = interpolate(p, [0, 1], [-1140, 1140], { easing: Easing.inOut(Easing.cubic) }) + i * 130;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: 0, width: 420, height: 1920, background: i === 1 ? NAVY : BLACK, opacity: 0.96 }} />
        );
      })}
    </>
  );
};

// çizgi çizim animasyonu
const LineDraw: React.FC<{ x: number; y: number; w: number; t0: number; dur?: number; color?: string; thick?: number; vert?: boolean; h?: number }> = ({ x, y, w, t0, dur = 0.7, color = RED, thick = 10, vert, h = 300 }) => {
  const t = ft();
  const p = prog(t, t0, dur, EXPO);
  if (t < t0 - 0.02) return null;
  return <div style={{ position: "absolute", left: x, top: y, width: vert ? thick : w * p, height: vert ? h * p : thick, background: color, borderRadius: thick }} />;
};

// --------------------------------------------------------------- 2.5D katmanlı çizgi ikon
const Ico3D: React.FC<{
  C: React.ComponentType<{ size?: number; stroke?: number; color?: string }>;
  x: number; y: number; size: number; t0: number; dir?: "sol" | "sag" | "ust" | "alt"; dur?: number;
  color?: string; depth?: number; toX?: number; toY?: number; rot?: number;
}> = ({ C, x, y, size, t0, dir = "alt", dur = 0.7, color = BLACK, depth = 10, toX = 0, toY = 0, rot = 0 }) => {
  const t = ft();
  const p = prog(t, t0, dur, EXPO);
  if (t < t0 - 0.02) return null;
  const e = 1 - p;
  const ox = dir === "sol" ? -160 * e : dir === "sag" ? 160 * e : 0;
  const oy = dir === "ust" ? -120 * e : dir === "alt" ? 120 * e : 0;
  return (
    <div style={{ position: "absolute", left: x + ox + toX * p, top: y + oy + toY * p, opacity: Math.min(1, p * 3), transform: `rotate(${rot * p}deg)` }}>
      <div style={{ position: "absolute", left: depth, top: depth, opacity: 0.28 }}>
        <C size={size} stroke={1.8} color={NAVY} />
      </div>
      <C size={size} stroke={1.8} color={color} />
    </div>
  );
};

// fiyat etiketi
const PriceTag: React.FC<{ x: number; y: number; t0: number; rot?: number; txt?: string }> = ({ x, y, t0, rot = -6, txt = "₺" }) => {
  const t = ft();
  const p = prog(t, t0, 0.4, EXPO);
  if (t < t0 - 0.02) return null;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, transform: `rotate(${rot}deg) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 3),
        background: WHITE, border: `7px solid ${BLACK}`, borderRadius: 20, padding: "12px 30px",
        fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 54, color: RED, boxShadow: `10px 10px 0 ${GRAY}`,
      }}
    >
      {txt}
    </div>
  );
};

// --------------------------------------------------------------- KİNETİK KELİMELER
const KNOWN_ACCENT = ["zorunda", "değilsin", "tavan", "12", "5", "kuruş", "kira", "üstünde", "arttı", "hemen"];

const KWord: React.FC<{ text: string; start: number; big?: boolean; idx: number }> = ({ text, start, big, idx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / FPS;
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 12, stiffness: 210, mass: 0.7 } });
  if (t < start - 0.02) return null;
  const fromLeft = idx % 2 === 0;
  const accent = KNOWN_ACCENT.some((a) => text.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "").includes(a));
  return (
    <div
      style={{
        fontFamily: "Unbounded, sans-serif", fontWeight: 900,
        fontSize: big ? 132 : 104, letterSpacing: "-0.03em",
        color: accent ? RED : BLACK,
        opacity: Math.min(1, sp * 1.6),
        transform: `translateX(${(1 - sp) * (fromLeft ? -120 : 120)}px) scale(${0.9 + 0.1 * sp})`,
        margin: "0 16px",
        textShadow: accent ? "6px 6px 0 rgba(241,61,80,0.18)" : "none",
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
    <div style={{ position: "absolute", left: 60, top: 1240, width: 960, display: "flex", flexWrap: "wrap", justifyContent: "center", rowGap: 4 }}>
      {g.words.map((w, i) => (
        <KWord key={i} text={w} start={g.wordStarts[i] ?? g.start} big={g.style === "slam"} idx={idx * 8 + i} />
      ))}
    </div>
  );
};

// --------------------------------------------------------------- KAMERA
const useCam = (sceneStart: number, punchTimes: number[]) => {
  const frame = _frame;
  const t = frame / FPS;
  // sahne başı sinematik itiş
  const push = interpolate(t, [sceneStart, sceneStart + 0.55], [1.1, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EXPO });
  // yumuşak drift
  const drift = 1 + 0.012 * Math.sin(t * 0.7);
  // impact yumrukları
  let punch = 1;
  let shakeX = 0;
  let shakeY = 0;
  for (const pt of punchTimes) {
    const d = t - pt;
    if (d > 0 && d < 0.45) {
      punch += Math.exp(-d * 8) * 0.05;
      const a = Math.exp(-d * 10) * 10;
      shakeX += Math.sin(d * 60) * a;
      shakeY += Math.cos(d * 52) * a;
    }
  }
  return { scale: push * drift * punch, shakeX, shakeY };
};

// --------------------------------------------------------------- SAHNELER
const SceneBody: React.FC<{ idx: number }> = ({ idx }) => {
  const g = GROUPS[idx];
  const s0 = g.start;
  const t = ft();
  switch (idx) {
    case 0: {
      // S01: ev geometrik parçalardan kurulur + fiyat etiketleri + kamera itişi
      const p1 = prog(t, s0 + 0.05, 0.45, EXPO);
      const p2 = prog(t, s0 + 0.22, 0.45, EXPO);
      const p3 = prog(t, s0 + 0.4, 0.45, EXPO);
      return (
        <>
          {/* gövde */}
          <div style={{ position: "absolute", left: 300, top: 560, width: 480, height: 330, background: GRAY, border: `9px solid ${BLACK}`, borderRadius: 18, transform: `translateX(${(1 - p1) * -420}px)`, opacity: p1 }} />
          {/* çatı */}
          <svg viewBox="0 0 520 220" style={{ position: "absolute", left: 280, top: 350, width: 520, height: 220, opacity: p2, transform: `translateY(${(1 - p2) * -300}px)` }}>
            <path d="M30 200 L260 30 L490 200 Z" fill={NAVY} stroke={BLACK} strokeWidth="12" strokeLinejoin="round" />
          </svg>
          {/* kapı */}
          <div style={{ position: "absolute", left: 490, top: 690, width: 110, height: 200, background: WHITE, border: `9px solid ${BLACK}`, borderRadius: 12, transform: `translateY(${(1 - p3) * 200}px)`, opacity: p3 }} />
          <PriceTag x={110} y={330} t0={s0 + 0.85} rot={-8} txt="₺+" />
          <PriceTag x={780} y={390} t0={s0 + 1.05} rot={7} txt="₺" />
          <PriceTag x={420} y={250} t0={s0 + 1.25} rot={-3} txt="kira" />
          <Burst x={540} y={700} t0={s0 + 0.5} n={8} spread={180} />
        </>
      );
    }
    case 1: {
      // S02: dev yüzde + dolaşan para/rakam + parçacık
      const p = prog(t, s0 + 0.1, 0.5, EXPO);
      const ang = (t - s0) * 1.4;
      return (
        <>
          <div
            style={{
              position: "absolute", left: 220, top: 330, fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 560,
              color: "transparent", WebkitTextStroke: `14px ${NAVY}`, transform: `scale(${0.7 + 0.3 * p}) rotate(${(1 - p) * -12}deg)`, opacity: p,
            }}
          >
            %
          </div>
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute", left: 540 + Math.cos(ang + (i * Math.PI * 2) / 5) * 330, top: 620 + Math.sin(ang + (i * Math.PI * 2) / 5) * 240,
                fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 64, color: i === 0 ? RED : NAVY, opacity: p * 0.9,
              }}
            >
              {["₺", "%", "+", "₺", "↑"][i]}
            </div>
          ))}
          <Burst x={540} y={620} t0={s0 + 0.35} n={12} color={RED} spread={300} />
          <Ico3D C={IconPercentage} x={760} y={940} size={190} t0={s0 + 0.8} dir="sag" color={RED} depth={8} />
        </>
      );
    }
    case 2:
      // kısa nefes + yön hareketi (asla statik değil)
      return (
        <>
          {[0, 1, 2].map((i) => {
            const x = ((t - s0) * 640 + i * 340) % 1240 - 120;
            return <div key={i} style={{ position: "absolute", left: x, top: 480 + i * 160, width: 150, height: 14, background: i === 1 ? RED : GRAY, borderRadius: 8, opacity: 0.9 }} />;
          })}
          <Ico3D C={IconChartLine} x={360} y={620} size={330} t0={s0 + 0.15} dir="sol" depth={12} />
        </>
      );
    case 3:
      // S02/S03: yasal oran — kırmızı sınır çizgisi + ok
      return (
        <>
          <Ico3D C={IconPercentage} x={160} y={380} size={330} t0={s0 + 0.1} dir="sol" color={NAVY} />
          <div style={{ position: "absolute", left: 560, top: 420, fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 250, color: RED, opacity: prog(t, s0 + 0.35, 0.4, EXPO), transform: `scale(${0.8 + 0.2 * prog(t, s0 + 0.35, 0.5, EXPO)})` }}>↑</div>
          <LineDraw x={120} y={900} w={840} t0={s0 + 0.55} color={RED} thick={12} />
          <div style={{ position: "absolute", left: 120, top: 830, fontFamily: "Poppins", fontWeight: 700, fontSize: 42, color: NAVY, opacity: prog(t, s0 + 0.8, 0.4) }}>yasal oran</div>
          <ShockRing x={540} y={880} t0={s0 + 1.1} max={520} color={NAVY} />
        </>
      );
    case 4:
      return (
        <>
          {[0, 1, 2, 3].map((i) => {
            const p = prog(t, s0 + 0.2 + i * 0.16, 0.8, EXPO);
            return (
              <div key={i} style={{ position: "absolute", left: 160 + i * 190, top: 800 - 220 * p, opacity: Math.min(1, p * 2) }}>
                <IconCoin size={150} stroke={1.8} color={i === 0 ? RED : BLACK} />
              </div>
            );
          })}
          <Ico3D C={IconArrowBigUp} x={800} y={420} size={280} t0={s0 + 0.7} dir="sag" color={RED} />
          <Burst x={420} y={560} t0={s0 + 1.0} n={9} spread={220} />
        </>
      );
    case 5: {
      // S03: ÇEKİÇ — hızlı giriş, vuruş, shockwave, flaş, kısa sarsıntı (brief)
      const swing = interpolate(t, [s0 + 0.15, s0 + 0.55], [-75, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
      const hitP = prog(t, s0 + 0.58, 0.3, EXPO);
      return (
        <>
          <div style={{ position: "absolute", left: 300, top: 420, transformOrigin: "180px 180px", transform: `rotate(${swing}deg) scale(${0.85 + 0.15 * hitP})` }}>
            <IconGavel size={360} stroke={1.8} color={BLACK} />
          </div>
          <div style={{ position: "absolute", left: 260, top: 840, width: 560, height: 22, background: NAVY, borderRadius: 12, transform: `scaleX(${hitP})`, opacity: hitP }} />
          <ShockRing x={540} y={850} t0={s0 + 0.58} max={1000} />
          <ShockRing x={540} y={850} t0={s0 + 0.72} max={760} color={NAVY} />
          <Burst x={540} y={850} t0={s0 + 0.58} n={14} color={RED} spread={340} />
          <Flash t0={s0 + 0.58} max={0.7} />
          <Ico3D C={IconCheck} x={760} y={420} size={230} t0={s0 + 1.15} dir="sag" color={RED} />
        </>
      );
    }
    case 6:
      // S03b: hukuki metin + kırmızı sınır
      return (
        <>
          <Ico3D C={IconFileText} x={230} y={360} size={380} t0={s0 + 0.1} dir="ust" depth={14} />
          <Ico3D C={IconGavel} x={680} y={420} size={270} t0={s0 + 0.4} dir="sag" color={NAVY} depth={8} />
          <LineDraw x={120} y={920} w={840} t0={s0 + 0.65} color={RED} thick={12} />
          <LineDraw x={120} y={1010} w={520} t0={s0 + 0.9} color={NAVY} thick={8} />
          <Flash t0={s0 + 0.65} max={0.28} dur={0.12} />
        </>
      );
    case 7: {
      // S04: TAKVİM — sayfalar döner, kamera ilerler, "12" dev tip
      const flip = prog(t, s0 + 0.35, 0.6, EXPO);
      return (
        <>
          {[0, 1, 2].map((i) => {
            const pp = prog(t, s0 + 0.3 + i * 0.22, 0.35, Easing.out(Easing.quad));
            return (
              <div
                key={i}
                style={{
                  position: "absolute", left: 200 + i * 40 - pp * 60, top: 330 + i * 18,
                  width: 420, height: 320, background: WHITE, border: `9px solid ${BLACK}`, borderRadius: 22,
                  transform: `rotate(${(1 - pp) * -18 + i * 3}deg)`, opacity: 1 - pp * 0.9,
                  boxShadow: `14px 14px 0 ${GRAY}`,
                }}
              />
            );
          })}
          <div style={{ position: "absolute", left: 200, top: 348, width: 420, height: 320, background: WHITE, border: `9px solid ${BLACK}`, borderRadius: 22, boxShadow: `14px 14px 0 ${NAVY}` }}>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 34 }}>
              <IconCalendar size={200} stroke={1.8} color={BLACK} />
            </div>
          </div>
          <div
            style={{
              position: "absolute", left: 250, top: 640, fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 330,
              color: NAVY, letterSpacing: "-0.05em", opacity: flip,
              textShadow: `12px 12px 0 ${GRAY}`, transform: `translateX(${interpolate(t, [s0 + 0.5, s0 + 1.4], [-90, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EXPO })}px)`,
            }}
          >
            12
          </div>
          <div style={{ position: "absolute", left: 640, top: 720, fontFamily: "Unbounded", fontWeight: 900, fontSize: 74, color: RED, opacity: prog(t, s0 + 1.05, 0.4) }}>AYLIK</div>
          <Burst x={420} y={480} t0={s0 + 1.45} n={10} spread={240} />
        </>
      );
    }
    case 8: {
      // S05: ZAMAN ÇİZELGESİ — çizgi çizilir, parlayan gösterge, dev "5"
      const travel = prog(t, s0 + 0.45, 1.3, Easing.inOut(Easing.cubic));
      return (
        <>
          <LineDraw x={100} y={640} w={880} t0={s0 + 0.25} dur={1.2} color={NAVY} thick={14} />
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ position: "absolute", left: 140 + i * 200, top: 612, width: 26, height: 70, background: BLACK, borderRadius: 8, opacity: prog(t, s0 + 0.4 + i * 0.16, 0.3) }} />
          ))}
          <div
            style={{
              position: "absolute", left: 120 + 820 * travel - 26, top: 608, width: 60, height: 60, borderRadius: "50%",
              background: RED, border: `6px solid ${BLACK}`, boxShadow: `0 0 60px 18px rgba(241,61,80,0.5)`,
            }}
          />
          <div style={{ position: "absolute", left: 240, top: 700, fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 380, color: NAVY, textShadow: `14px 14px 0 ${GRAY}`, opacity: prog(t, s0 + 0.15, 0.4, EXPO) }}>5</div>
          <div style={{ position: "absolute", left: 520, top: 880, fontFamily: "Unbounded", fontWeight: 900, fontSize: 92, color: RED, opacity: prog(t, s0 + 0.8, 0.4) }}>YIL</div>
          <div style={{ position: "absolute", left: 760, top: 400 }}><IconClock size={190} stroke={1.8} color={BLACK} /></div>
        </>
      );
    }
    case 9:
      // S06: ev + kırmızı sınır çizgisi + ok durur
      return (
        <>
          <Ico3D C={IconHome} x={180} y={380} size={380} t0={s0 + 0.1} dir="sol" depth={14} />
          <LineDraw x={100} y={880} w={880} t0={s0 + 0.5} dur={0.8} color={RED} thick={12} />
          <div style={{ position: "absolute", left: 660, top: 560, transform: `translateY(${(1 - prog(t, s0 + 0.65, 0.55, EXPO)) * 190}px)`, opacity: prog(t, s0 + 0.65, 0.3) }}>
            <IconArrowBigUp size={260} stroke={1.8} color={NAVY} />
          </div>
          <Flash t0={s0 + 1.1} max={0.25} dur={0.1} />
          <div style={{ position: "absolute", left: 880, top: 830, fontFamily: "Poppins", fontWeight: 700, fontSize: 38, color: RED, opacity: prog(t, s0 + 1.15, 0.35) }}>sınır</div>
        </>
      );
    case 10:
      // S06b: kilit mekanik + TEK para durur
      return (
        <>
          <div style={{ position: "absolute", left: 380, top: 380, transform: `translateY(${(1 - prog(t, s0 + 0.15, 0.5, EXPO)) * -220}px)`, opacity: prog(t, s0 + 0.15, 0.3) }}>
            <IconLock size={330} stroke={1.8} color={BLACK} />
          </div>
          <div style={{ position: "absolute", left: 180, top: 760, transform: `translateX(${prog(t, s0 + 0.35, 0.8, EXPO) * 330}px)`, opacity: prog(t, s0 + 0.35, 0.25) }}>
            <IconCoin size={180} stroke={1.8} color={RED} />
          </div>
          <LineDraw x={740} y={560} w={0} h={420} vert t0={s0 + 0.3} color={NAVY} thick={12} />
          <ShockRing x={540} y={560} t0={s0 + 0.95} max={420} color={NAVY} />
        </>
      );
    case 11:
      // S07: yorum balonları farklı derinlikte + yazma
      return (
        <>
          <div style={{ position: "absolute", left: 90, top: 360, opacity: prog(t, s0 + 0.15, 0.35) }}><IconMessage size={330} stroke={1.8} color={BLACK} /></div>
          <div style={{ position: "absolute", left: 430, top: 560, opacity: prog(t, s0 + 0.55, 0.35) }}><IconMessage size={230} stroke={2.2} color={NAVY} /></div>
          <div style={{ position: "absolute", left: 680, top: 340, opacity: prog(t, s0 + 0.95, 0.35) }}><IconMessage size={300} stroke={1.8} color={RED} /></div>
          <div style={{ position: "absolute", left: 260, top: 920, opacity: prog(t, s0 + 1.15, 0.3) }}><IconWriting size={220} stroke={1.8} color={BLACK} /></div>
          <div
            style={{
              position: "absolute", left: 520, top: 950, width: 430, height: 110, background: WHITE,
              border: `9px solid ${BLACK}`, borderRadius: 22, display: "flex", alignItems: "center", padding: "0 28px",
              fontFamily: "Unbounded", fontWeight: 900, fontSize: 58, color: RED, opacity: prog(t, s0 + 1.25, 0.35),
              boxShadow: `12px 12px 0 ${GRAY}`,
            }}
          >
            KİRA
          </div>
          <Burst x={540} y={640} t0={s0 + 1.0} n={8} spread={170} />
        </>
      );
    case 12:
      // S07: hesap makinesi + paralar akar
      return (
        <>
          <Ico3D C={IconCalculator} x={360} y={330} size={380} t0={s0 + 0.1} dir="ust" depth={12} />
          {[0, 1, 2].map((i) => {
            const p = prog(t, s0 + 0.55 + i * 0.2, 0.85, EXPO);
            return (
              <div key={i} style={{ position: "absolute", left: 140 + p * 340 + i * 40, top: 880 - p * 170, opacity: Math.min(1, p * 2) }}>
                <IconCoin size={130} stroke={1.8} color={BLACK} />
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 800, top: 420, fontFamily: "Unbounded", fontWeight: 900, fontSize: 110, color: RED, opacity: prog(t, s0 + 1.3, 0.35) }}>= ₺</div>
        </>
      );
    case 13:
      // S07: kalkan + belge + ödeme
      return (
        <>
          <Ico3D C={IconShield} x={330} y={350} size={380} t0={s0 + 0.15} dir="ust" color={NAVY} depth={14} />
          <Ico3D C={IconReceipt} x={740} y={640} size={250} t0={s0 + 0.5} dir="sag" />
          <div style={{ position: "absolute", left: 180, top: 720, transform: `translateX(${prog(t, s0 + 0.75, 0.8, EXPO) * 110}px)`, opacity: prog(t, s0 + 0.75, 0.3) }}>
            <IconCoin size={150} stroke={1.8} color={RED} />
          </div>
          <ShockRing x={520} y={540} t0={s0 + 0.35} max={520} color={NAVY} />
        </>
      );
    case 14:
      // S08: büyük balon + gönderi
      return (
        <>
          <div style={{ position: "absolute", left: 180, top: 330, transform: `scale(${0.85 + 0.15 * prog(t, s0 + 0.1, 0.5, EXPO)})`, opacity: prog(t, s0 + 0.1, 0.3) }}>
            <IconMessage size={520} stroke={1.6} color={BLACK} />
          </div>
          <Ico3D C={IconSend} x={700} y={560} size={260} t0={s0 + 0.35} dir="sag" toX={110} toY={-90} dur={1.2} color={RED} />
          <Burst x={540} y={560} t0={s0 + 0.6} n={10} spread={220} />
        </>
      );
    default:
      return null;
  }
};

// --------------------------------------------------------------- CTA (S08 final)
const EndCard: React.FC<{ s0: number }> = ({ s0 }) => {
  const t = ft();
  return (
    <>
      <ShockRing x={540} y={520} t0={s0 + 0.05} max={1400} color={NAVY} />
      <div style={{ position: "absolute", left: 130, top: 320, transform: `scale(${0.8 + 0.2 * prog(t, s0 + 0.1, 0.5, EXPO)})`, opacity: prog(t, s0 + 0.1, 0.3) }}>
        <IconMessage size={460} stroke={1.7} color={BLACK} />
      </div>
      <Ico3D C={IconSend} x={660} y={420} size={240} t0={s0 + 0.3} dir="sag" color={RED} toX={60} toY={-50} />
      {/* tam ekran tipografik kompozisyon */}
      <div style={{ position: "absolute", left: 60, top: 1040, width: 960, textAlign: "center", fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 92, letterSpacing: "-0.03em", color: BLACK, opacity: prog(t, s0 + 0.3, 0.45, EXPO), transform: `translateY(${(1 - prog(t, s0 + 0.3, 0.5, EXPO)) * 40}px)` }}>
        Yorumlara <span style={{ color: RED }}>KİRA</span> yaz,
      </div>
      <div style={{ position: "absolute", left: 110, top: 1245, width: 860, textAlign: "center", fontFamily: "Poppins", fontWeight: 700, fontSize: 36, color: NAVY, opacity: prog(t, s0 + 0.62, 0.4) }}>
        yasal kira zammı hesaplama + güvenli ödeme rehberini
      </div>
      <div
        style={{
          position: "absolute", left: 240, top: 1420, width: 600, height: 150, background: RED, borderRadius: 26,
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Unbounded, sans-serif",
          fontWeight: 900, fontSize: 62, color: WHITE, boxShadow: `16px 16px 0 ${NAVY}`,
          opacity: prog(t, s0 + 0.92, 0.4, EXPO), transform: `scale(${0.85 + 0.15 * prog(t, s0 + 0.92, 0.5, EXPO)})`,
        }}
      >
        hemen gönder!
      </div>
      <Flash t0={s0 + 0.92} max={0.4} dur={0.14} />
      <Burst x={540} y={1495} t0={s0 + 0.92} n={12} color={RED} spread={300} />
    </>
  );
};

// --------------------------------------------------------------- ANA
export const Premium: React.FC = () => {
  const frame = useCurrentFrame();
  _frame = frame;
  const t = frame / FPS;
  let idx = 0;
  for (let k = 0; k < GROUPS.length; k++) if (t >= GROUPS[k].start - 0.001) idx = k;
  const isEnd = t >= CTA_START;
  const s0 = isEnd ? CTA_START : GROUPS[idx].start;

  const G5 = GROUPS[5].start;
  const cam = useCam(s0, [G5 + 0.58, CTA_START + 0.92]);

  return (
    <AbsoluteFill style={{ background: WHITE }}>
      <Audio src={staticFile("ses.mp3")} />
      <Audio src={staticFile("muzik.mp3")} volume={0.12} />
      <AbsoluteFill style={{ transform: `translate(${cam.shakeX}px, ${cam.shakeY}px) scale(${cam.scale})`, background: `linear-gradient(180deg, ${WHITE} 0%, ${WHITE} 62%, ${GRAY} 100%)` }}>
        {/* üst kimlik şeridi */}
        <div style={{ position: "absolute", left: 60, top: 60, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 18, height: 42, background: RED, borderRadius: 6 }} />
          <div style={{ fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 32, color: NAVY, letterSpacing: "-0.02em" }}>kira rehberi</div>
        </div>
        {/* sahne geçişi */}
        <Wipe t0={s0 - 0.16} />
        {isEnd ? <EndCard s0={CTA_START} /> : <SceneBody idx={idx} />}
        {!isEnd && <GroupWords idx={idx} />}
      </AbsoluteFill>
      {SFX.map((e, k) => (
        <Sequence key={k} from={Math.max(0, Math.round((e.t - 0.02) * FPS))} durationInFrames={Math.round(1.6 * FPS)}>
          <Audio src={staticFile(`ses3/${e.f}`)} volume={e.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

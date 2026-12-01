import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import twData from "@iconify-json/twemoji/icons.json";
import tbData from "@iconify-json/tabler/icons.json";

// ===========================================================================
// IKON KUTUPHANESI — Iconify setleri (offline JSON): twemoji (renkli emoji),
// tabler (cizgi ikon). Kelime -> animasyonlu ikon eslemesi + ucusan paralar.
// ===========================================================================
type SetName = "tw" | "tb";
const SETS: Record<SetName, { prefix: string; icons: Record<string, { body: string; width?: number; height?: number }> }> = {
  tw: twData as never,
  tb: tbData as never,
};

export const Ico: React.FC<{ set: SetName; name: string; size: number; color?: string; style?: React.CSSProperties }> = ({
  set,
  name,
  size,
  color,
  style,
}) => {
  const data = SETS[set];
  const ic = data.icons[name];
  if (!ic) return null;
  const w = ic.width ?? 24;
  const h = ic.height ?? 24;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${w} ${h}`}
      style={{ display: "inline-block", overflow: "visible", color, ...style }}
      dangerouslySetInnerHTML={{ __html: ic.body }}
    />
  );
};

// --------------------------------------------------------- HAREKET TURLERI
export type IconMotion = "float" | "spin" | "pulse" | "swing" | "grow" | "fly" | "pop";

const loopStyle = (m: IconMotion, t: number, seed: number): React.CSSProperties => {
  const s = seed * 1.7;
  switch (m) {
    case "spin":
      return { transform: `rotate(${t * 62}deg)` };
    case "pulse":
      return { transform: `scale(${1 + 0.08 * Math.sin(t * 4 + s)})` };
    case "swing":
      return { transform: `rotate(${Math.sin(t * 3.1 + s) * 13}deg)` };
    case "grow":
      return { transform: `scale(${1 + 0.055 * Math.sin(t * 2.3 + s)}) translateY(${Math.sin(t * 1.8 + s) * 4}px)` };
    case "fly":
      return { transform: `translate(${Math.sin(t * 1.5 + s) * 10}px, ${Math.cos(t * 1.15 + s) * 7}px) rotate(${Math.sin(t * 1.3 + s) * 9}deg)` };
    case "pop": {
      // 120 BPM vurgulu ziplama
      const ph = (t * 2) % 1;
      return { transform: `scale(${1 + 0.16 * Math.pow(Math.max(0, 1 - ph), 2)})` };
    }
    default:
      return { transform: `translateY(${Math.sin(t * 2 + s) * 7}px) rotate(${Math.sin(t * 1.4 + s) * 5}deg)` };
  }
};

// --------------------------------------------------------- KELIME -> IKON
interface IconDef {
  set: SetName;
  name: string;
  m: IconMotion;
}
const W = (set: SetName, name: string, m: IconMotion): IconDef => ({ set, name, m });

const WORD_ICONS: Record<string, IconDef> = {
  ev: W("tw", "house", "float"),
  sahibin: W("tw", "office-building", "float"),
  çevrede: W("tw", "world-map", "float"),
  kiralar: W("tw", "money-bag", "spin"),
  çok: W("tw", "chart-increasing", "grow"),
  arttı: W("tw", "rocket", "fly"),
  diyerek: W("tw", "speech-balloon", "pulse"),
  senden: W("tw", "backhand-index-pointing-right", "fly"),
  yasal: W("tw", "scroll", "float"),
  oranın: W("tb", "percentage", "pulse"),
  üstünde: W("tw", "top-arrow", "fly"),
  zam: W("tb", "trending-up", "grow"),
  istiyorsa: W("tw", "thinking-face", "swing"),
  bunu: W("tw", "hand-with-fingers-splayed", "pop"),
  ödemek: W("tw", "money-with-wings", "fly"),
  zorunda: W("tw", "flexed-biceps", "pulse"),
  değilsin: W("tw", "prohibited", "spin"),
  kanundaki: W("tw", "man-judge", "float"),
  kesin: W("tw", "check-mark-button", "pop"),
  tavan: W("tb", "arrow-bar-to-up", "grow"),
  "12": W("tb", "clock-hour-12", "spin"),
  aylık: W("tw", "calendar", "swing"),
  tüfe: W("tw", "bar-chart", "grow"),
  ortalamasıdır: W("tw", "balance-scale", "swing"),
  "5": W("tb", "number-5", "pop"),
  yıl: W("tw", "tear-off-calendar", "swing"),
  dolmadan: W("tw", "hourglass-not-done", "float"),
  sahibi: W("tw", "woman-office-worker", "float"),
  bu: W("tw", "sparkle", "pop"),
  sınırın: W("tb", "ruler-measure", "swing"),
  tek: W("tb", "number-1", "pop"),
  kuruş: W("tw", "coin", "spin"),
  çıkamaz: W("tw", "cross-mark", "spin"),
  yorumlara: W("tw", "thought-balloon", "pulse"),
  kira: W("tw", "money-with-wings", "fly"),
  yaz: W("tw", "writing-hand", "swing"),
  zammı: W("tb", "trending-up", "grow"),
  hesaplama: W("tw", "abacus", "float"),
  ve: W("tw", "sparkles", "pop"),
  güvenli: W("tw", "shield", "pulse"),
  ödeme: W("tw", "credit-card", "float"),
  rehberini: W("tw", "compass", "spin"),
  hemen: W("tw", "high-voltage", "pulse"),
  göndereyim: W("tw", "airplane", "fly"),
};

const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "");

export const lookupIcon = (word: string): IconDef => WORD_ICONS[norm(word)] ?? W("tw", "sparkle", "pop");

// --------------------------------------------------------- ANIMASYONLU IKON
export const WordIcon: React.FC<{ word: string; start: number; idx: number; size?: number }> = ({
  word,
  start,
  idx,
  size = 72,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const def = lookupIcon(word);
  const sp = spring({ frame: frame - Math.round(start * FPS_LOCAL), fps, config: { damping: 10, stiffness: 220, mass: 0.5 } });
  const born = t >= start - 0.03;
  const loop = loopStyle(def.m, t, idx);
  return (
    <span
      style={{
        position: "absolute",
        left: "50%",
        top: -size * 2.4,
        marginLeft: -size / 2,
        width: size,
        height: size,
        opacity: born ? 1 : 0,
        transformOrigin: "50% 80%",
        transform: `scale(${sp}) rotate(${(1 - sp) * 60}deg)`,
        willChange: "transform",
      }}
    >
      <span style={{ display: "block", width: size, height: size, ...loop }}>
        <Ico set={def.set} name={def.name} size={size} />
      </span>
    </span>
  );
};

// Sabit FPS (data.ts ile ayni) — bagimlilik dongusunu kirma
const FPS_LOCAL = 30;

// --------------------------------------------------------- UCUSAN PARALAR
// parabolik yorunge: paralar ekranda ucur, donerek gec
export const FlyingMoney: React.FC<{
  start: number;
  n?: number;
  seed?: number;
  kind?: "coin" | "wings" | "mixed";
}> = ({ start, n = 10, seed = 1, kind = "mixed" }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS_LOCAL;
  if (t < start - 0.05 || t > start + 3.2) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const r = (i * 97 + seed * 31) % 100;
        const dur = 1.5 + (r % 40) / 55;
        const p = (t - start - (r % 7) * 0.07) / dur;
        if (p <= 0 || p >= 1.15) return null;
        const pc = Math.min(1, p);
        const lane = (r % 5) / 5;
        const leftToRight = (i + seed) % 2 === 0;
        const x = leftToRight ? -140 + pc * 1380 : 1220 - pc * 1380;
        const y0 = 1500 - lane * 700;
        const y = y0 - 1250 * pc + 1150 * pc * pc + ((i * 53) % 90);
        const sz = 64 + ((r * 7) % 56);
        const rot = (leftToRight ? 1 : -1) * (pc * 420 + r);
        const useWings = kind === "wings" || (kind === "mixed" && i % 3 === 0);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transform: `rotate(${rot}deg) scale(${0.75 + 0.45 * Math.sin(pc * Math.PI)})`,
              opacity: pc > 0.92 ? Math.max(0, (1.15 - p) / 0.23) : 1,
              filter: `drop-shadow(6px 10px 0 rgba(43,43,43,0.12))`,
            }}
          >
            <Ico set="tw" name={useWings ? "money-with-wings" : "coin"} size={sz} />
          </div>
        );
      })}
    </>
  );
};

// --------------------------------------------------------- ARKA PLAN SUSU
const FLOATERS: [string, string, number, number, number][] = [
  ["tw", "coin", 130, 300, 1],
  ["tw", "sparkles", 900, 240, 2],
  ["tw", "star", 120, 1500, 3],
  ["tw", "coin", 940, 1600, 4],
  ["tw", "sparkle", 520, 180, 5],
  ["tw", "money-bag", 960, 900, 6],
  ["tw", "star", 180, 860, 7],
  ["tw", "sparkles", 620, 1720, 8],
];

export const Floaters: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS_LOCAL;
  return (
    <>
      {FLOATERS.map(([set, name, x, y, seed], i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x + Math.sin(t * 0.5 + seed) * 26,
            top: y + Math.cos(t * 0.4 + seed * 2) * 30,
            opacity: 0.5,
            transform: `rotate(${Math.sin(t * 0.6 + seed) * 14}deg)`,
          }}
        >
          <Ico set={set as SetName} name={name} size={54 + (seed % 3) * 14} />
        </div>
      ))}
    </>
  );
};

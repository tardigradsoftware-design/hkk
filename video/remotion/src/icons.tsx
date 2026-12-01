import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import tbData from "@iconify-json/tabler/icons.json";

// ===========================================================================
// IKON KUTUPHANESI — Tabler cizgi ikonlar (tek renk, SVG, offline).
// Ciddi durus: renkli emoji YOK. Yalnizca anahtar kelimelerde ikon (az + vurucu).
// ===========================================================================
type SetName = "tb";
const SETS: Record<SetName, { icons: Record<string, { body: string; width?: number; height?: number }> }> = {
  tb: tbData as never,
};

export const Ico: React.FC<{ set?: SetName; name: string; size: number; color?: string; style?: React.CSSProperties }> = ({
  set = "tb",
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

// --------------------------------------------------------- HAREKET (SAKIN)
export type IconMotion = "float" | "spin" | "pulse" | "swing" | "grow" | "fly";

const loopStyle = (m: IconMotion, t: number, seed: number): React.CSSProperties => {
  const s = seed * 1.7;
  switch (m) {
    case "spin":
      return { transform: `rotate(${t * 55}deg)` };
    case "pulse":
      return { transform: `scale(${1 + 0.045 * Math.sin(t * 3.2 + s)})` };
    case "swing":
      return { transform: `rotate(${Math.sin(t * 2.4 + s) * 7}deg)` };
    case "grow":
      return { transform: `scale(${1 + 0.035 * Math.sin(t * 2 + s)})` };
    case "fly":
      return { transform: `translate(${Math.sin(t * 1.3 + s) * 5}px, ${Math.cos(t * 1.05 + s) * 4}px) rotate(${Math.sin(t * 1.1 + s) * 4}deg)` };
    default:
      return { transform: `translateY(${Math.sin(t * 1.7 + s) * 3.5}px) rotate(${Math.sin(t * 1.2 + s) * 2.5}deg)` };
  }
};

// ------------------------------------------------- ANAHTAR KELIME -> IKON
interface IconDef {
  set: SetName;
  name: string;
  m: IconMotion;
}
const W = (name: string, m: IconMotion): IconDef => ({ set: "tb", name, m });

// yalnizca vurgulu/anahtar kelimeler — digerleri ikonsuz
const WORD_ICONS: Record<string, IconDef> = {
  arttı: W("trending-up", "grow"),
  üstünde: W("arrow-big-up-lines", "fly"),
  zam: W("percentage", "pulse"),
  zorunda: W("hand-stop", "swing"),
  değilsin: W("ban", "swing"),
  tavan: W("arrow-bar-to-up", "grow"),
  kuruş: W("coins", "spin"),
  kira: W("report-money", "float"),
  hesaplama: W("calculator", "float"),
  güvenli: W("shield-check", "pulse"),
  göndereyim: W("send", "fly"),
};

const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "");

export const lookupIcon = (word: string): IconDef | null => WORD_ICONS[norm(word)] ?? null;

// --------------------------------------------------------- ANIMASYONLU IKON
export const WordIcon: React.FC<{
  word: string;
  start: number;
  idx: number;
  size?: number;
  wordSize: number;
  color?: string;
}> = ({ word, start, idx, size = 48, wordSize, color = "#1d4e89" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const def = lookupIcon(word);
  const sp = spring({ frame: frame - Math.round(start * FPS_LOCAL), fps, config: { damping: 13, stiffness: 190, mass: 0.6 } });
  const born = t >= start - 0.03;
  if (!def || !born) return null;
  const loop = loopStyle(def.m, t, idx);
  // Caveat kutu disina tasmasi icin pay: ikon tamamen yazinin ustunde kalsin
  const top = -(size + wordSize * 0.45);
  return (
    <span
      style={{
        position: "absolute",
        left: "50%",
        top,
        marginLeft: -size / 2,
        width: size,
        height: size,
        transformOrigin: "50% 90%",
        transform: `scale(${sp}) rotate(${(1 - sp) * 40}deg)`,
        willChange: "transform",
      }}
    >
      <span style={{ display: "block", width: size, height: size, ...loop }}>
        <Ico name={def.name} size={size} color={color} />
      </span>
    </span>
  );
};

const FPS_LOCAL = 30;

// --------------------------------------------------------- UCUSAN PARALAR
// tek an'lik sade motif: az sayida, cizgi ikon, tek renk
export const FlyingMoney: React.FC<{
  start: number;
  n?: number;
  seed?: number;
}> = ({ start, n = 7, seed = 1 }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS_LOCAL;
  if (t < start - 0.05 || t > start + 2.2) return null;
  const NAMES = ["coins", "coin", "cash-banknote"];
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const r = (i * 97 + seed * 31) % 100;
        const dur = 1.4 + (r % 30) / 45;
        const p = (t - start - (r % 5) * 0.06) / dur;
        if (p <= 0 || p >= 1.12) return null;
        const pc = Math.min(1, p);
        const lane = (r % 4) / 4;
        const leftToRight = (i + seed) % 2 === 0;
        const x = leftToRight ? -120 + pc * 1320 : 1200 - pc * 1320;
        const y0 = 1420 - lane * 520;
        const y = y0 - 1080 * pc + 1000 * pc * pc + ((i * 53) % 70);
        const sz = 56 + ((r * 7) % 44);
        const rot = (leftToRight ? 1 : -1) * (pc * 320 + r);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transform: `rotate(${rot}deg) scale(${0.8 + 0.3 * Math.sin(pc * Math.PI)})`,
              opacity: pc > 0.9 ? Math.max(0, (1.12 - p) / 0.22) : 0.9,
              filter: "drop-shadow(5px 8px 0 rgba(43,43,43,0.10))",
            }}
          >
            <Ico name={NAMES[(i + seed) % NAMES.length]} size={sz} color="#1d4e89" />
          </div>
        );
      })}
    </>
  );
};

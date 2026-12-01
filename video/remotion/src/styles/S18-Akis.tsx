// ===========================================================================
// S18-AKIS — Yolculuk Şeridi
// Hareket dili: sürekli yönlü hareket (sağa akış) — sarsıntı/zıplama YOK
// Anlam hareketi: para bankaya gider, tavana yükselir, ok durdurulur...
// ===========================================================================
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Ico } from "../icons";
import { GROUPS, CTA_START, FPS, Group } from "../data";
import { buildSparseSfx, groupIcons, isAccentWord, normWord, pluralInfo, wordStart } from "./uc3";

const FONT = `'"Oswald", "Poppins", "Segoe UI", Arial, sans-serif'`;

type FlowKind = "bank" | "rise" | "march" | "block" | "send" | "dial" | "glide";

const detectFlow = (group: Group): FlowKind => {
  const j = group.words.map(normWord).join(" ");
  if (/bankaya|banka/.test(j)) return "bank";
  if (/tavan|sınır|üstünde|yüksel|arttı/.test(j)) return "rise";
  if (/zorunda|değilsin|tahliye|edemez/.test(j)) return "block";
  if (/gönder|yorum|mesaj/.test(j)) return "send";
  if (/%|yüzde|tüfe|oran/.test(j)) return "dial";
  if (/gün|ay|yıl|tarih|takvim|dönem/.test(j)) return "march";
  return "glide";
};

const RAIL_Y = 700;

// ——— şerit boyunca seyahat eden tekil öğe ———
const Traveler: React.FC<{
  icon: string;
  color: string;
  x0: number;
  x1: number;
  y: number;
  size: number;
  speed: number; // saniyede oran
  frame: number;
  fps: number;
  seed: number;
  reverse?: boolean;
}> = ({ icon, color, x0, x1, y, size, speed, frame, fps, seed, reverse }) => {
  const t = frame / fps;
  const period = 1 / Math.max(0.05, speed);
  const raw = ((t + seed * 0.37) % period) / period;
  const p = reverse ? 1 - raw : raw;
  const x = x0 + (x1 - x0) * p;
  const lift = Math.sin(p * Math.PI) * 14; // yumuşak kalkış-iniş
  const bob = Math.sin(t * 2.2 + seed) * 3;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y - lift + bob,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        borderRadius: size * 0.32,
        background: "#FFFFFF",
        border: "3px solid #22222A",
        boxShadow: "5px 5px 0 rgba(34,34,42,0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ico name={icon} size={size * 0.54} color={color} />
    </div>
  );
};

// ——— akış sahnesi ———
const FlowScene: React.FC<{ group: Group; sceneIndex: number; frame: number; fps: number; isCta: boolean }> = ({
  group,
  sceneIndex,
  frame,
  fps,
  isCta,
}) => {
  const flow = detectFlow(group);
  const plural = pluralInfo(group, sceneIndex);
  const icons = groupIcons(group, sceneIndex);
  const t = frame / fps;

  if (isCta) {
    return (
      <>
        {/* CTA: mesaj sağa uçar, gönder oku belirir */}
        <Traveler icon="message" color="#2A9D8F" x0={120} x1={780} y={RAIL_Y} size={92} speed={0.28} frame={frame} fps={fps} seed={1} />
        <Traveler icon="send" color="#E63946" x0={260} x1={940} y={RAIL_Y} size={104} speed={0.22} frame={frame} fps={fps} seed={2.4} />
        <Traveler icon="circle-check" color="#2A9D8F" x0={420} x1={1000} y={RAIL_Y} size={80} speed={0.18} frame={frame} fps={fps} seed={4} />
      </>
    );
  }

  switch (flow) {
    case "bank": {
      const n = plural ? Math.min(6, plural.count) : 4;
      return (
        <>
          <div style={{ position: "absolute", left: 900, top: RAIL_Y - 60 }}>
            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: 30,
                background: "#FFFFFF",
                border: "4px solid #22222A",
                boxShadow: "8px 8px 0 rgba(74,123,166,0.25)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ico name="building-bank" size={64} color="#4A7BA6" />
            </div>
          </div>
          {Array.from({ length: n }).map((_, i) => (
            <Traveler
              key={i}
              icon="coins"
              color="#B8860B"
              x0={80}
              x1={820}
              y={RAIL_Y}
              size={64}
              speed={0.16}
              frame={frame}
              fps={fps}
              seed={i * 1.7}
            />
          ))}
        </>
      );
    }
    case "rise": {
      const rise = (Math.sin(t * 0.9) + 1) / 2; // 0..1 yumuşak
      return (
        <>
          {/* tavan çizgisi */}
          <div
            style={{
              position: "absolute",
              left: 120,
              right: 120,
              top: 320,
              borderTop: "5px dashed #E63946",
              opacity: 0.85,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 480,
              top: 320 + rise * 300,
              width: 96,
              height: 96,
              marginLeft: -48,
              marginTop: -48,
              borderRadius: 26,
              background: "#FFFFFF",
              border: "4px solid #22222A",
              boxShadow: "8px 8px 0 rgba(194,57,43,0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ico name={icons[0]?.name ?? "arrow-bar-to-up"} size={52} color={icons[0]?.color ?? "#C0392B"} />
          </div>
          <Traveler icon="percentage" color="#C0392B" x0={160} x1={520} y={RAIL_Y} size={60} speed={0.2} frame={frame} fps={fps} seed={3} />
        </>
      );
    }
    case "block": {
      const p = (Math.sin(t * 0.8) + 1) / 2; // ileri-geri yumuşak
      const x = 220 + p * 380;
      return (
        <>
          <div style={{ position: "absolute", left: 680, top: RAIL_Y - 62 }}>
            <div
              style={{
                width: 124,
                height: 124,
                borderRadius: 32,
                background: "#FFFFFF",
                border: "4px solid #22222A",
                boxShadow: "8px 8px 0 rgba(194,57,43,0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ico name="hand-stop" size={66} color="#C0392B" />
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              left: x,
              top: RAIL_Y + Math.sin(t * 2) * 4,
              width: 84,
              height: 84,
              marginLeft: -42,
              marginTop: -42,
              borderRadius: 22,
              background: "#FFFFFF",
              border: "3px solid #22222A",
              boxShadow: "6px 6px 0 rgba(34,34,42,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ico name={icons[0]?.name ?? "home"} size={46} color={icons[0]?.color ?? "#4A7BA6"} />
          </div>
        </>
      );
    }
    case "send":
      return (
        <>
          <Traveler icon="message" color="#2A9D8F" x0={110} x1={640} y={RAIL_Y} size={90} speed={0.24} frame={frame} fps={fps} seed={1} />
          <Traveler icon="send" color="#2A9D8F" x0={320} x1={960} y={RAIL_Y} size={84} speed={0.2} frame={frame} fps={fps} seed={3.2} />
        </>
      );
    case "dial": {
      const target = 0.25;
      const fill = interpolate(Math.sin(t * 0.7) * 0.5 + 0.5, [0, 1], [target * 0.72, target * 1.12]);
      return (
        <>
          <div
            style={{
              position: "absolute",
              left: 120,
              right: 120,
              top: RAIL_Y + 120,
              height: 14,
              borderRadius: 99,
              background: "#E7E9EF",
            }}
          >
            <div
              style={{
                width: `${fill * 100}%`,
                height: "100%",
                borderRadius: 99,
                background: "#E63946",
              }}
            />
          </div>
          <Traveler icon="percentage" color="#C0392B" x0={120} x1={120 + 840 * target} y={RAIL_Y} size={92} speed={0.12} frame={frame} fps={fps} seed={2} />
          <Traveler icon="calculator" color="#4A7BA6" x0={160} x1={520} y={RAIL_Y + 210} size={64} speed={0.18} frame={frame} fps={fps} seed={5} />
        </>
      );
    }
    case "march": {
      const n = plural ? Math.min(12, plural.count) : 5;
      return (
        <>
          {Array.from({ length: n }).map((_, i) => (
            <Traveler
              key={i}
              icon={plural?.icon.name ?? "calendar"}
              color={plural?.icon.color ?? "#4A7BA6"}
              x0={60}
              x1={1000}
              y={RAIL_Y + (i % 2 === 0 ? -34 : 34)}
              size={58}
              speed={0.1}
              frame={frame}
              fps={fps}
              seed={i * 1.15}
            />
          ))}
        </>
      );
    }
    default:
      return (
        <>
          {icons.map((ic, i) => (
            <Traveler
              key={i}
              icon={ic.name}
              color={ic.color}
              x0={120 + i * 80}
              x1={940 - i * 60}
              y={RAIL_Y + (i - 1) * 90}
              size={76}
              speed={0.13 + i * 0.03}
              frame={frame}
              fps={fps}
              seed={sceneIndex + i * 2.2}
            />
          ))}
        </>
      );
  }
};

// ——— alt kelime şeridi ———
const WordsS18: React.FC<{ group: Group; sceneIndex: number; currentTime: number; fps: number }> = ({
  group,
  sceneIndex,
  currentTime,
  fps,
}) => {
  let active = -1;
  for (let i = 0; i < group.words.length; i++) {
    if (currentTime >= wordStart(group, i) - 0.02) active = i;
  }
  const chars = group.words.join(" ").length;
  const fontSize = chars <= 18 ? 84 : chars <= 34 ? 68 : 54;

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 1330,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: Math.round(fontSize * 0.26),
        rowGap: Math.round(fontSize * 0.18),
        fontFamily: FONT,
        fontWeight: 600,
        letterSpacing: "0.01em",
        lineHeight: 1.15,
        textTransform: "uppercase",
      }}
    >
      {group.words.map((word, idx) => {
        const rel = (currentTime - wordStart(group, idx)) * fps;
        const appeared = rel >= -1;
        const accent = isAccentWord(word, group);
        const cur = idx === active;
        if (!appeared) {
          return (
            <span key={`${sceneIndex}-${idx}`} style={{ fontSize, opacity: 0, display: "inline-block" }}>
              {word}
            </span>
          );
        }
        const sp = spring({ frame: Math.max(0, rel), fps, config: { damping: 16, stiffness: 220, mass: 0.7 } });
        return (
          <span
            key={`${sceneIndex}-${idx}`}
            style={{
              display: "inline-block",
              fontSize,
              padding: "2px 12px",
              color: accent ? "#FFFFFF" : cur ? "#1D4E89" : "#22222A",
              background: accent ? "#E63946" : cur ? "#FCC033" : "transparent",
              borderRadius: 12,
              transform: `translateX(${(1 - sp) * -26}px)`,
              opacity: interpolate(sp, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

// ===========================================================================
export const S18Akis: React.FC = () => {
  const frame = useCurrentFrame();
  const config = useVideoConfig();
  const fps = FPS || config.fps || 30;
  const totalFrames = config.durationInFrames || 750;
  const currentTime = frame / fps;

  const groups: readonly Group[] = GROUPS;
  const sfx = useMemo(() => buildSparseSfx(), []);

  let activeIndex = 0;
  for (let i = 0; i < groups.length; i++) {
    if (currentTime >= groups[i].start) activeIndex = i;
  }
  const group = groups[activeIndex];
  const isCta = currentTime >= CTA_START - 0.03;

  const musicVolume = (f: number): number => {
    const fadeIn = interpolate(f, [0, 20], [0, 0.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fadeOut = interpolate(f, [Math.max(21, totalFrames - 36), totalFrames], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return fadeIn * fadeOut;
  };

  const railFill = (currentTime / (totalFrames / fps)) * 100;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      {/* zemin dokusu */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern
            id="grid18"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${(frame * 0.12) % 60}, 0)`}
          >
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#EDEEF3" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#grid18)" />
      </svg>

      <Audio src={staticFile("ses.mp3")} volume={1} />
      <Audio src={staticFile("muzik.mp3")} volume={musicVolume} />
      {sfx.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.duration}>
          <Audio src={staticFile(`ses3/${c.name}.wav`)} volume={c.volume} />
        </Sequence>
      ))}

      {/* ana şerit — videonun zaman çizgisi */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: RAIL_Y + 60,
          height: 10,
          borderRadius: 99,
          background: "#E7E9EF",
        }}
      >
        <div
          style={{
            width: `${railFill}%`,
            height: "100%",
            borderRadius: 99,
            background: isCta ? "#E63946" : "#1D4E89",
          }}
        />
      </div>
      {/* kesikli ana hat */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: RAIL_Y,
          borderTop: `4px dashed ${isCta ? "#E63946" : "#B9C4D4"}`,
          opacity: 0.9,
        }}
      />

      {/* akış */}
      {group && <FlowScene group={group} sceneIndex={activeIndex} frame={frame} fps={fps} isCta={isCta} />}

      {/* kelimeler */}
      {group && <WordsS18 group={group} sceneIndex={activeIndex} currentTime={currentTime} fps={fps} />}
    </AbsoluteFill>
  );
};

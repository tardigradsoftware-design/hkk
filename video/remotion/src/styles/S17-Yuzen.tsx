// ===========================================================================
// S17-YUZEN — Süzülen İkon Adaları
// Hareket dili: paralaks yüzme + nefes alma (sarsıntı/zıplama YOK)
// Beyaz zemin, yalnız vektör (Tabler), çoğul mantığı, anlam hareketi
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
import {
  SemIcon,
  buildSparseSfx,
  groupIcons,
  isAccentWord,
  pluralInfo,
  wordStart,
} from "./uc3";

const FONT = `'"Unbounded", "Poppins", "Segoe UI", Arial, sans-serif'`;

// ——— yumuşak ada (yüzen ikon kartı) ———
const Island: React.FC<{
  icon: SemIcon;
  x: number;
  y: number;
  size: number;
  seed: number;
  born: number; // frame
  fps: number;
  big?: boolean;
}> = ({ icon, x, y, size, seed, born, fps, big }) => {
  const frame = useCurrentFrame();
  const t = frame / fps;
  const sp = spring({
    frame: Math.max(0, frame - born),
    fps,
    config: { damping: 15, stiffness: 160, mass: 0.9 },
  });
  const floatY = Math.sin(t * (0.9 + (seed % 3) * 0.13) + seed * 1.7) * (big ? 12 : 8);
  const floatX = Math.cos(t * (0.7 + (seed % 2) * 0.1) + seed * 2.1) * (big ? 8 : 6);
  const tilt = Math.sin(t * 0.6 + seed) * (big ? 2.2 : 3.2);
  const breathe = 1 + 0.022 * Math.sin(t * 1.4 + seed * 0.9);

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        transform: `translate(${floatX}px, ${floatY + (1 - sp) * 46}px) rotate(${tilt}deg) scale(${sp * breathe})`,
        opacity: interpolate(sp, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: big ? size * 0.26 : size * 0.3,
          background: "#FFFFFF",
          border: `${big ? 4 : 3}px solid #22222A`,
          boxShadow: `${big ? 12 : 9}px ${big ? 12 : 9}px 0 ${icon.color}26`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Ico name={icon.name} size={size * 0.52} color={icon.color} />
      </div>
    </div>
  );
};

// ——— çoğul şeridi: 12 ay / 5 yıl / 1 kuruş ———
const PluralRow: React.FC<{
  count: number;
  icon: SemIcon;
  born: number;
  fps: number;
}> = ({ count, icon, born, fps }) => {
  const frame = useCurrentFrame();
  const t = frame / fps;
  const n = Math.min(12, Math.max(1, count));
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "42%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 14,
      }}
    >
      {Array.from({ length: n }).map((_, i) => {
        const sp = spring({
          frame: Math.max(0, frame - born - i * 3),
          fps,
          config: { damping: 14, stiffness: 200, mass: 0.7 },
        });
        const bob = Math.sin(t * 1.6 + i * 0.8) * 7;
        return (
          <div
            key={i}
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              background: "#FFFFFF",
              border: "3px solid #22222A",
              boxShadow: "6px 6px 0 rgba(34,34,42,0.10)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `translateY(${bob + (1 - sp) * 34}px) scale(${sp})`,
              opacity: interpolate(sp, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            <Ico name={icon.name} size={28} color={icon.color} />
          </div>
        );
      })}
    </div>
  );
};

// ——— kelime alanı ———
const WordsS17: React.FC<{
  group: Group;
  sceneIndex: number;
  currentTime: number;
  fps: number;
  isCta: boolean;
}> = ({ group, sceneIndex, currentTime, fps, isCta }) => {
  const chars = group.words.join(" ").length;
  const fontSize = isCta
    ? chars <= 30
      ? 78
      : 60
    : chars <= 18
    ? 92
    : chars <= 34
    ? 72
    : 56;

  let active = -1;
  for (let i = 0; i < group.words.length; i++) {
    if (currentTime >= wordStart(group, i) - 0.02) active = i;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: "56%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        columnGap: Math.round(fontSize * 0.3),
        rowGap: Math.round(fontSize * 0.22),
        fontFamily: FONT,
        fontWeight: 800,
        letterSpacing: "-0.02em",
        lineHeight: 1.12,
        textAlign: "center",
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
        const sp = spring({
          frame: Math.max(0, rel),
          fps,
          config: { damping: 15, stiffness: 210, mass: 0.7 },
        });
        const sweep = interpolate(Math.max(0, rel), [0, 8], [0, 100], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <span
            key={`${sceneIndex}-${idx}`}
            style={{
              position: "relative",
              display: "inline-block",
              fontSize,
              color: accent ? "#E63946" : cur ? "#1D4E89" : "#22222A",
              transform: `translateY(${(1 - sp) * 26}px) scale(${cur ? 1.03 : 1})`,
              opacity: interpolate(sp, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
            }}
          >
            {word}
            <div
              style={{
                position: "absolute",
                left: 0,
                bottom: -6,
                height: 7,
                width: `${cur || accent ? sweep : 0}%`,
                borderRadius: 99,
                background: accent ? "#FCC033" : "#9DB8D2",
              }}
            />
          </span>
        );
      })}
    </div>
  );
};

// ===========================================================================
export const S17Yuzen: React.FC = () => {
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
  const sceneStartFrame = Math.round((group?.start ?? 0) * fps);
  const sceneFrame = Math.max(0, frame - sceneStartFrame);

  const icons = isCta
    ? [
        { name: "send", color: "#E63946", motion: "fly" },
        { name: "circle-check", color: "#2A9D8F", motion: "grow" },
        { name: "shield-check", color: "#2A9D8F", motion: "pulse" },
      ]
    : group
    ? groupIcons(group, activeIndex)
    : [];
  const plural = group ? pluralInfo(group, activeIndex) : null;

  const musicVolume = (f: number): number => {
    const fadeIn = interpolate(f, [0, 20], [0, 0.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fadeOut = interpolate(f, [Math.max(21, totalFrames - 36), totalFrames], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return fadeIn * fadeOut;
  };

  // ada yerleşimi — sahneye göre deterministik
  const layouts: Array<Array<[number, number, number]>> = [
    [[30, 20, 190], [72, 16, 128], [82, 36, 104]],
    [[26, 17, 128], [54, 12, 190], [78, 24, 116]],
    [[22, 26, 116], [72, 15, 180], [50, 32, 96]],
    [[28, 13, 170], [76, 22, 120], [18, 34, 100]],
    [[24, 18, 150], [64, 11, 180], [84, 32, 108]],
    [[32, 12, 168], [70, 22, 118], [52, 34, 96]],
  ];
  const spots = isCta
    ? ([[48, 13, 210], [16, 30, 104], [84, 30, 104]] as Array<[number, number, number]>)
    : layouts[activeIndex % layouts.length];

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      {/* çok hafif nokta deseni — sürekli sürüklenir */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern
            id="dots17"
            width="46"
            height="46"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${(frame * 0.18) % 46}, ${(frame * 0.11) % 46})`}
          >
            <circle cx="4" cy="4" r="1.8" fill="#E3E5EC" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#dots17)" />
        {/* yumuşak köşe daireleri — sürekli hareket */}
        <circle
          cx={140 + Math.sin(frame * 0.02) * 18}
          cy={420 + Math.cos(frame * 0.017) * 22}
          r="200"
          fill="#1D4E89"
          opacity="0.045"
        />
        <circle
          cx={950 + Math.cos(frame * 0.019) * 20}
          cy={1240 + Math.sin(frame * 0.016) * 18}
          r="240"
          fill="#E63946"
          opacity="0.045"
        />
      </svg>

      <Audio src={staticFile("ses.mp3")} volume={1} />
      <Audio src={staticFile("muzik.mp3")} volume={musicVolume} />
      {sfx.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.duration}>
          <Audio src={staticFile(`ses3/${c.name}.wav`)} volume={c.volume} />
        </Sequence>
      ))}

      {/* süzülen ikon adaları */}
      {group &&
        icons.map((ic, i) => {
          const [x, y, size] = spots[i % spots.length];
          return (
            <Island
              key={`${activeIndex}-${i}`}
              icon={ic}
              x={x}
              y={y}
              size={isCta && i === 0 ? 210 : size}
              seed={activeIndex * 3 + i}
              born={sceneStartFrame + i * 5}
              fps={fps}
              big={i === 0}
            />
          );
        })}

      {/* çoğul mantığı şeridi */}
      {plural && plural.label !== "%" && (
        <PluralRow count={plural.count} icon={plural.icon} born={sceneStartFrame + 10} fps={fps} />
      )}

      {/* kelimeler */}
      {group && (
        <WordsS17 group={group} sceneIndex={activeIndex} currentTime={currentTime} fps={fps} isCta={isCta} />
      )}
    </AbsoluteFill>
  );
};

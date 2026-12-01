// ===========================================================================
// S19-DENGE — Yörünge Sistemi
// Hareket dili: sürekli dönüş / yörünge (mekanik hassasiyet) — sarsıntı YOK
// Merkezde Lottie animasyonlu vektör; halkalarda Tabler uydular; çoğul mantığı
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
import { Lottie } from "@remotion/lottie";
import { Ico } from "../icons";
import { GROUPS, CTA_START, FPS, Group } from "../data";
import { SemIcon, buildSparseSfx, groupIcons, isAccentWord, pluralInfo, wordStart } from "./uc3";

import lottieHome from "../lottie/home.json";
import lottieDollar from "../lottie/dollarSign.json";
import lottieShield from "../lottie/shield.json";
import lottieCalendar from "../lottie/calendar.json";
import lottieClock from "../lottie/clock.json";
import lottieLock from "../lottie/lock.json";
import lottieMessage from "../lottie/messageSquare.json";
import lottieSend from "../lottie/send.json";
import lottieCheck from "../lottie/checkCircle.json";
import lottieKey from "../lottie/key.json";
import lottieCard from "../lottie/creditCard.json";
import lottieZap from "../lottie/zap.json";

const FONT = `'"JetBrains Mono", "Poppins", "Segoe UI", Arial, sans-serif'`;

// tabler ikon adı -> lottie animasyonu
const LOTTIE_MAP: Record<string, unknown> = {
  home: lottieHome,
  "report-money": lottieDollar,
  coins: lottieDollar,
  "building-bank": lottieCard,
  "shield-check": lottieShield,
  calendar: lottieCalendar,
  clock: lottieClock,
  lock: lottieLock,
  message: lottieMessage,
  send: lottieSend,
  "circle-check": lottieCheck,
  key: lottieKey,
  percentage: lottieZap,
  "trending-up": lottieZap,
  calculator: lottieCard,
  gavel: lottieCheck,
  scale: lottieShield,
  "arrow-bar-to-up": lottieZap,
  "file-text": lottieCard,
  "hand-stop": lottieLock,
};

const CX = 540;
const CY = 760;

// ——— yörünge uydusu ———
const Satellite: React.FC<{
  icon: SemIcon;
  angle0: number;
  radius: number;
  speed: number; // rad/s
  size: number;
  frame: number;
  fps: number;
  reverse?: boolean;
}> = ({ icon, angle0, radius, speed, size, frame, fps, reverse }) => {
  const t = frame / fps;
  const a = angle0 + (reverse ? -1 : 1) * t * speed;
  const r = radius + Math.sin(t * 1.1 + angle0) * 5;
  const x = CX + Math.cos(a) * r;
  const y = CY + Math.sin(a) * r * 0.62; // hafif eliptik — derinlik
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        borderRadius: size / 2,
        background: "#FFFFFF",
        border: "3px solid #22222A",
        boxShadow: "5px 5px 0 rgba(34,34,42,0.10)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ico name={icon.name} size={size * 0.52} color={icon.color} />
    </div>
  );
};

// ——— sahne sistemi ———
const OrbitSystem: React.FC<{
  group: Group;
  sceneIndex: number;
  frame: number;
  fps: number;
  isCta: boolean;
  currentTime: number;
}> = ({ group, sceneIndex, frame, fps, isCta, currentTime }) => {
  const t = frame / fps;
  const icons = isCta
    ? [
        { name: "send", color: "#E63946", motion: "fly" },
        { name: "circle-check", color: "#2A9D8F", motion: "grow" },
      ]
    : groupIcons(group, sceneIndex);
  const plural = pluralInfo(group, sceneIndex);
  const mainIcon = icons[0];
  const lottieData = LOTTIE_MAP[mainIcon.name] ?? lottieCheck;

  const joined = group.words.join(" ").toLocaleLowerCase("tr");
  const isPercent = /%|yüzde|tüfe|oran/.test(joined);
  const isCeiling = /tavan|sınır|üstünde/.test(joined);
  const isFive = plural?.count === 5;

  // %25 sayacı
  const countUp = Math.round(
    interpolate(Math.min(1, Math.max(0, (t * 0.55) % 1.4)), [0, 1], [0, 25], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // iç halka açısal dolgu (yüzde göstergesi)
  const dialRatio = 0.25 + Math.sin(t * 0.8) * 0.02;
  const CIRC = 2 * Math.PI * 240;

  return (
    <>
      {/* yörünge halkaları — sürekli döner */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, transform: `rotate(${t * 4}deg)` }}>
        <ellipse
          cx={CX}
          cy={CY}
          rx={330}
          ry={205}
          fill="none"
          stroke="#D9DEE8"
          strokeWidth="3"
          strokeDasharray="10 12"
        />
        <ellipse
          cx={CX}
          cy={CY}
          rx={430}
          ry={268}
          fill="none"
          stroke="#E4E8EF"
          strokeWidth="2.5"
          strokeDasharray="4 10"
        />
      </svg>

      {/* yüzde dial halkası */}
      {isPercent && (
        <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
          <circle cx={CX} cy={CY} r={240} fill="none" stroke="#EAECF2" strokeWidth="18" />
          <circle
            cx={CX}
            cy={CY}
            r={240}
            fill="none"
            stroke="#E63946"
            strokeWidth="18"
            strokeLinecap="round"
            strokeDasharray={`${CIRC * dialRatio} ${CIRC}`}
            transform={`rotate(-90 ${CX} ${CY})`}
          />
        </svg>
      )}

      {/* tavan çizgisi */}
      {isCeiling && (
        <div
          style={{
            position: "absolute",
            left: CX - 300,
            top: CY - 350 - Math.sin(t * 0.7) * 8,
            width: 600,
            borderTop: "5px dashed #E63946",
          }}
        />
      )}

      {/* 5 yıl düğümü — dış halka üzerinde 5 nokta, sırayla nefes alır */}
      {isFive &&
        Array.from({ length: 5 }).map((_, i) => {
          const a = (i / 5) * Math.PI * 2 + t * 0.14;
          const x = CX + Math.cos(a) * 430;
          const y = CY + Math.sin(a) * 268;
          const pulse = 1 + 0.12 * Math.sin(t * 2 + i * 1.25);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 44,
                height: 44,
                marginLeft: -22,
                marginTop: -22,
                borderRadius: 14,
                background: "#FFFFFF",
                border: "3px solid #2A9D8F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${pulse})`,
              }}
            >
              <Ico name="shield-check" size={24} color="#2A9D8F" />
            </div>
          );
        })}

      {/* merkez — Lottie animasyonlu vektör */}
      <div
        style={{
          position: "absolute",
          left: CX - 150,
          top: CY - 150,
          width: 300,
          height: 300,
          borderRadius: 76,
          background: "#FFFFFF",
          border: "4px solid #22222A",
          boxShadow: "12px 12px 0 rgba(29,78,137,0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Lottie animationData={lottieData as never} style={{ width: 190, height: 190 }} />
      </div>

      {/* yüzde sayısı */}
      {isPercent && (
        <div
          style={{
            position: "absolute",
            left: CX + 120,
            top: CY - 260,
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 72,
            color: "#E63946",
          }}
        >
          %{countUp}
        </div>
      )}

      {/* iç halka uydular */}
      {icons.map((ic, i) => (
        <Satellite
          key={`in-${i}`}
          icon={ic}
          angle0={(i / icons.length) * Math.PI * 2}
          radius={330}
          speed={0.32}
          size={84}
          frame={frame}
          fps={fps}
          reverse={i % 2 === 1}
        />
      ))}

      {/* çoğul mantığı: 12 ay — iç halka boyunca 12 nokta */}
      {plural && plural.count === 12 &&
        Array.from({ length: 12 }).map((_, i) => (
          <Satellite
            key={`p-${i}`}
            icon={plural.icon}
            angle0={(i / 12) * Math.PI * 2}
            radius={430}
            speed={0.12}
            size={54}
            frame={frame}
            fps={fps}
            reverse
          />
        ))}
      {plural && (plural.count === 1 || plural.count === 25) && (
        <Satellite
          icon={plural.icon}
          angle0={Math.PI * 0.5}
          radius={330}
          speed={0.4}
          size={92}
          frame={frame}
          fps={fps}
        />
      )}
    </>
  );
};

// ——— alt konsol (kelimeler) ———
const WordsS19: React.FC<{ group: Group; sceneIndex: number; currentTime: number; fps: number }> = ({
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
  const fontSize = chars <= 18 ? 74 : chars <= 34 ? 58 : 46;

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        bottom: 170,
        padding: "38px 34px",
        background: "#FFFFFF",
        border: "4px solid #22222A",
        borderRadius: 28,
        boxShadow: "10px 10px 0 rgba(34,34,42,0.12)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: Math.round(fontSize * 0.28),
        rowGap: Math.round(fontSize * 0.2),
        fontFamily: FONT,
        fontWeight: 700,
        lineHeight: 1.2,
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
        const sp = spring({ frame: Math.max(0, rel), fps, config: { damping: 16, stiffness: 230, mass: 0.7 } });
        return (
          <span
            key={`${sceneIndex}-${idx}`}
            style={{
              display: "inline-block",
              fontSize,
              padding: "2px 10px",
              color: accent ? "#E63946" : "#22222A",
              background: cur ? "#DFF3EC" : "transparent",
              borderBottom: cur ? "5px solid #2A9D8F" : "5px solid transparent",
              transform: `scale(${interpolate(sp, [0, 1], [0.85, 1])})`,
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
export const S19Denge: React.FC = () => {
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

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      {/* çok hafif zemin ızgarası — yavaş döner */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="grid19" width="72" height="72" patternUnits="userSpaceOnUse">
            <circle cx="36" cy="36" r="1.6" fill="#E6E8EF" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#grid19)" />
      </svg>

      <Audio src={staticFile("ses.mp3")} volume={1} />
      <Audio src={staticFile("muzik.mp3")} volume={musicVolume} />
      {sfx.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.duration}>
          <Audio src={staticFile(`ses3/${c.name}.wav`)} volume={c.volume} />
        </Sequence>
      ))}

      {group && (
        <OrbitSystem
          group={group}
          sceneIndex={activeIndex}
          frame={frame}
          fps={fps}
          isCta={isCta}
          currentTime={currentTime}
        />
      )}

      {group && <WordsS19 group={group} sceneIndex={activeIndex} currentTime={currentTime} fps={fps} />}
    </AbsoluteFill>
  );
};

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
import {
  IconArrowBigUp,
  IconCalculator,
  IconCalendar,
  IconChartLine,
  IconCheck,
  IconClock,
  IconCoin,
  IconFileText,
  IconGavel,
  IconHome,
  IconKey,
  IconLock,
  IconMessage,
  IconPercentage,
  IconReceipt,
  IconSend,
  IconShield,
  IconWriting,
} from "@tabler/icons-react";
import { GROUPS, CTA_START, FPS } from "../data";

// ---------------------------------------------------------------------------
// Tipler (S16-BaskaAI)
// ---------------------------------------------------------------------------

interface SceneGroup {
  readonly words: readonly string[];
  readonly wordStarts: readonly number[];
  readonly start: number;
  readonly end: number;
  readonly style: string;
  readonly accent?: readonly string[];
}

type SfxName =
  | "coin"
  | "chip"
  | "click"
  | "pop"
  | "check"
  | "ding"
  | "sparkle"
  | "typing"
  | "thud"
  | "stamp"
  | "whoosh"
  | "whoosh2";

interface SfxCue {
  id: string;
  from: number;
  duration: number;
  name: SfxName;
  volume: number;
}

type ThemeCode = "S16-PAPER" | "S16-OBSIDIAN" | "S16-COBALT" | "S16-CTA";
type LayoutCode = "S16-HERO" | "S16-EDITORIAL" | "S16-CARD";

interface ThemePalette {
  code: ThemeCode;
  bg: string;
  bgSecondary: string;
  gridColor: string;
  cardBg: string;
  cardBorder: string;
  cardShadow: string;
  textPrimary: string;
  textMuted: string;
  accentBg: string;
  accentText: string;
  accentSecondary: string;
  mascotBody: string;
  mascotHead: string;
  mascotStroke: string;
  mascotCheek: string;
  progressTrack: string;
  progressFill: string;
}

type TablerIconComponent = React.ComponentType<{
  size?: number | string;
  stroke?: number | string;
  color?: string;
}>;

interface SemanticVisual {
  Icon: TablerIconComponent;
  sfx: SfxName;
  mood: "alert" | "happy" | "focused" | "celebrate";
}

// ---------------------------------------------------------------------------
// Paletler (S16-PAPER, S16-OBSIDIAN, S16-COBALT, S16-CTA)
// ---------------------------------------------------------------------------

const THEMES: Record<ThemeCode, ThemePalette> = {
  "S16-PAPER": {
    code: "S16-PAPER",
    bg: "#F6F0E4",
    bgSecondary: "#EAE0CE",
    gridColor: "rgba(18, 22, 31, 0.07)",
    cardBg: "#FFFDF9",
    cardBorder: "#141821",
    cardShadow: "#141821",
    textPrimary: "#141821",
    textMuted: "rgba(20, 24, 33, 0.42)",
    accentBg: "#E94B35",
    accentText: "#FFFDF9",
    accentSecondary: "#F4B942",
    mascotBody: "#F4B942",
    mascotHead: "#1E293B",
    mascotStroke: "#141821",
    mascotCheek: "#FF7B6B",
    progressTrack: "rgba(20, 24, 33, 0.14)",
    progressFill: "#E94B35",
  },
  "S16-OBSIDIAN": {
    code: "S16-OBSIDIAN",
    bg: "#10141E",
    bgSecondary: "#182032",
    gridColor: "rgba(247, 242, 232, 0.06)",
    cardBg: "#171D2B",
    cardBorder: "#F5BA3B",
    cardShadow: "#06080D",
    textPrimary: "#F8F4EC",
    textMuted: "rgba(248, 244, 236, 0.45)",
    accentBg: "#F5BA3B",
    accentText: "#10141E",
    accentSecondary: "#38D9A9",
    mascotBody: "#38D9A9",
    mascotHead: "#F5BA3B",
    mascotStroke: "#F8F4EC",
    mascotCheek: "#FF6B6B",
    progressTrack: "rgba(248, 244, 236, 0.15)",
    progressFill: "#F5BA3B",
  },
  "S16-COBALT": {
    code: "S16-COBALT",
    bg: "#13294B",
    bgSecondary: "#1B3B6B",
    gridColor: "rgba(255, 255, 255, 0.07)",
    cardBg: "#0E1F3A",
    cardBorder: "#34E5A4",
    cardShadow: "#081224",
    textPrimary: "#F7FAFC",
    textMuted: "rgba(247, 250, 252, 0.45)",
    accentBg: "#34E5A4",
    accentText: "#0B192E",
    accentSecondary: "#FFCE45",
    mascotBody: "#FFCE45",
    mascotHead: "#34E5A4",
    mascotStroke: "#F7FAFC",
    mascotCheek: "#FF758F",
    progressTrack: "rgba(255, 255, 255, 0.16)",
    progressFill: "#34E5A4",
  },
  "S16-CTA": {
    code: "S16-CTA",
    bg: "#E94B35",
    bgSecondary: "#C93521",
    gridColor: "rgba(255, 253, 249, 0.11)",
    cardBg: "#121620",
    cardBorder: "#FFFDF9",
    cardShadow: "#0B0D14",
    textPrimary: "#FFFDF9",
    textMuted: "rgba(255, 253, 249, 0.55)",
    accentBg: "#FFD23F",
    accentText: "#121620",
    accentSecondary: "#34E5A4",
    mascotBody: "#FFD23F",
    mascotHead: "#FFFDF9",
    mascotStroke: "#121620",
    mascotCheek: "#FF7B6B",
    progressTrack: "rgba(255, 253, 249, 0.25)",
    progressFill: "#FFD23F",
  },
};

const CYCLE_THEMES: readonly ThemeCode[] = [
  "S16-PAPER",
  "S16-OBSIDIAN",
  "S16-PAPER",
  "S16-COBALT",
];

// ---------------------------------------------------------------------------
// Yardımcı Fonksiyonlar
// ---------------------------------------------------------------------------

const normalizeTr = (word: string): string =>
  word
    .toLocaleLowerCase("tr-TR")
    .replace(/[^a-zçğıöşü0-9%₺]/gi, "")
    .trim();

const isAccentWord = (word: string, accents?: readonly string[]): boolean => {
  const clean = normalizeTr(word);
  if (!clean) return false;
  if (accents && accents.length > 0) {
    for (let i = 0; i < accents.length; i++) {
      const target = normalizeTr(accents[i]);
      if (target && (clean === target || clean.includes(target))) {
        return true;
      }
    }
  }
  return false;
};

const getWordStartSec = (group: SceneGroup, index: number): number => {
  if (
    Array.isArray(group.wordStarts) &&
    typeof group.wordStarts[index] === "number" &&
    !Number.isNaN(group.wordStarts[index])
  ) {
    return group.wordStarts[index];
  }
  const count = Math.max(1, group.words.length);
  const span = Math.max(0.2, group.end - group.start);
  return group.start + (index / count) * span;
};

const pickSemanticVisual = (
  group: SceneGroup,
  isCta: boolean,
  sceneIndex: number
): SemanticVisual => {
  if (isCta) {
    return { Icon: IconCheck, sfx: "sparkle", mood: "celebrate" };
  }

  const joined = group.words.map(normalizeTr).join(" ");

  if (/(kira|ev|konut|kirac|daire|tahliye|otur|mülk)/.test(joined)) {
    return { Icon: IconHome, sfx: "pop", mood: "focused" };
  }
  if (/(anahtar|teslim|kapı|giriş)/.test(joined)) {
    return { Icon: IconKey, sfx: "chip", mood: "focused" };
  }
  if (/(para|lira|tl|₺|ücret|fiyat|tutar|ödeme|borç|bedel|depozito|maaş|iade)/.test(joined)) {
    return { Icon: IconCoin, sfx: "coin", mood: "alert" };
  }
  if (/(oran|yüzde|%|tüfe|enflasyon|zam|artış)/.test(joined)) {
    return { Icon: IconPercentage, sfx: "ding", mood: "alert" };
  }
  if (/(hesap|toplam|fark|böl|çarp)/.test(joined)) {
    return { Icon: IconCalculator, sfx: "click", mood: "focused" };
  }
  if (/(art|yüksel|tavan|sınır|grafik|piyasa)/.test(joined)) {
    return { Icon: IconChartLine, sfx: "ding", mood: "alert" };
  }
  if (/(mahkeme|dava|hukuk|kanun|madde|yargı|icra|hakim|avukat|ceza|yasal)/.test(joined)) {
    return { Icon: IconGavel, sfx: "stamp", mood: "alert" };
  }
  if (/(gün|ay|yıl|tarih|takvim|vade|dönem)/.test(joined)) {
    return { Icon: IconCalendar, sfx: "click", mood: "focused" };
  }
  if (/(süre|saat|dakika|zaman|gecik|hemen|bekle)/.test(joined)) {
    return { Icon: IconClock, sfx: "chip", mood: "alert" };
  }
  if (/(fatura|fiş|makbuz|belge|dekont)/.test(joined)) {
    return { Icon: IconReceipt, sfx: "typing", mood: "focused" };
  }
  if (/(imza|yazı|dilekçe|sözleşme|kontrat|noter|kağıt)/.test(joined)) {
    return { Icon: IconWriting, sfx: "typing", mood: "focused" };
  }
  if (/(mesaj|whatsapp|bildirim|ihtar|uyarı|yaz)/.test(joined)) {
    return { Icon: IconMessage, sfx: "pop", mood: "focused" };
  }
  if (/(gönder|ilet|başvur|paylaş|yolla)/.test(joined)) {
    return { Icon: IconSend, sfx: "whoosh", mood: "happy" };
  }
  if (/(koru|güven|garanti|sigorta|hak|savun)/.test(joined)) {
    return { Icon: IconShield, sfx: "ding", mood: "happy" };
  }
  if (/(kilit|gizli|şifre|yasak|engel|bloke)/.test(joined)) {
    return { Icon: IconLock, sfx: "thud", mood: "alert" };
  }
  if (/(onay|kabul|tamam|geçerli|kazan|doğru)/.test(joined)) {
    return { Icon: IconCheck, sfx: "check", mood: "happy" };
  }

  const fallbacks: SemanticVisual[] = [
    { Icon: IconGavel, sfx: "stamp", mood: "focused" },
    { Icon: IconFileText, sfx: "pop", mood: "focused" },
    { Icon: IconShield, sfx: "ding", mood: "happy" },
    { Icon: IconArrowBigUp, sfx: "chip", mood: "alert" },
  ];
  return fallbacks[sceneIndex % fallbacks.length];
};

const pickLayoutCode = (
  group: SceneGroup,
  sceneIndex: number,
  isCta: boolean
): LayoutCode => {
  if (isCta) return "S16-HERO";
  const styleKey = (group.style || "").toLocaleLowerCase("tr-TR");
  if (
    styleKey.includes("hook") ||
    styleKey.includes("hero") ||
    styleKey.includes("impact") ||
    styleKey.includes("punch") ||
    group.words.length <= 4
  ) {
    return "S16-HERO";
  }
  if (sceneIndex % 2 === 0) {
    return "S16-EDITORIAL";
  }
  return "S16-CARD";
};

const computeFontSize = (
  words: readonly string[],
  layout: LayoutCode,
  isCta: boolean
): number => {
  const charCount = words.join(" ").length;
  if (isCta) {
    if (charCount <= 22) return 86;
    if (charCount <= 42) return 72;
    return 60;
  }
  if (layout === "S16-HERO") {
    if (charCount <= 16) return 98;
    if (charCount <= 28) return 84;
    if (charCount <= 45) return 70;
    return 58;
  }
  if (charCount <= 24) return 78;
  if (charCount <= 42) return 66;
  if (charCount <= 68) return 56;
  if (charCount <= 96) return 48;
  return 42;
};

const buildSfxTimeline = (
  groups: readonly SceneGroup[],
  ctaStart: number,
  fps: number,
  totalFrames: number
): SfxCue[] => {
  const raw: SfxCue[] = [];
  const transitions: SfxName[] = ["whoosh", "pop", "whoosh2", "chip"];

  groups.forEach((group, idx) => {
    const isCta = group.start >= ctaStart - 0.05;
    const startFrame = Math.max(0, Math.round(group.start * fps));

    if (idx === 0) {
      raw.push({
        id: `scene-open-0`,
        from: Math.min(totalFrames - 2, Math.max(1, startFrame)),
        duration: 30,
        name: "pop",
        volume: 0.16,
      });
    } else if (!isCta) {
      raw.push({
        id: `scene-tr-${idx}`,
        from: startFrame,
        duration: 30,
        name: transitions[idx % transitions.length],
        volume: 0.15,
      });
    }

    const visual = pickSemanticVisual(group, isCta, idx);
    let accentCueAdded = false;
    for (let wi = 0; wi < group.words.length; wi++) {
      if (isAccentWord(group.words[wi], group.accent)) {
        const wf = Math.round(getWordStartSec(group, wi) * fps);
        if (wf > startFrame + 5 && wf < totalFrames - 4) {
          raw.push({
            id: `accent-${idx}-${wi}`,
            from: wf,
            duration: 36,
            name: visual.sfx,
            volume: 0.2,
          });
          accentCueAdded = true;
          break;
        }
      }
    }

    if (!accentCueAdded && group.words.length >= 6) {
      const midIndex = Math.floor(group.words.length / 2);
      const midFrame = Math.round(getWordStartSec(group, midIndex) * fps);
      if (midFrame > startFrame + 8 && midFrame < totalFrames - 4) {
        raw.push({
          id: `beat-${idx}`,
          from: midFrame,
          duration: 24,
          name: "click",
          volume: 0.11,
        });
      }
    }
  });

  const ctaFrame = Math.round(ctaStart * fps);
  if (ctaFrame >= 0 && ctaFrame < totalFrames - 4) {
    raw.push({
      id: "cta-sparkle",
      from: ctaFrame,
      duration: 45,
      name: "sparkle",
      volume: 0.22,
    });
    if (ctaFrame + 14 < totalFrames - 4) {
      raw.push({
        id: "cta-check",
        from: ctaFrame + 14,
        duration: 36,
        name: "check",
        volume: 0.18,
      });
    }
  }

  raw.sort((a, b) => a.from - b.from);
  const filtered: SfxCue[] = [];
  let lastFrom = -999;

  for (const cue of raw) {
    if (cue.from < 0 || cue.from >= totalFrames - 2) continue;
    if (cue.from - lastFrom < 7 && cue.id !== "cta-sparkle") continue;
    const clampedDur = Math.max(
      1,
      Math.min(cue.duration, totalFrames - cue.from)
    );
    filtered.push({ ...cue, duration: clampedDur });
    lastFrom = cue.from;
  }

  return filtered;
};

// ---------------------------------------------------------------------------
// 2D Vektör Maskot & Bağlamsal İkon Sahnesi
// ---------------------------------------------------------------------------

interface MascotStageProps {
  frame: number;
  fps: number;
  sceneFrame: number;
  wordBeatFrame: number;
  theme: ThemePalette;
  visual: SemanticVisual;
  isCta: boolean;
  sceneIndex: number;
}

const MascotStage: React.FC<MascotStageProps> = ({
  frame,
  fps,
  sceneFrame,
  wordBeatFrame,
  theme,
  visual,
  isCta,
  sceneIndex,
}) => {
  const IconComp = visual.Icon;

  const entrance = spring({
    frame: Math.max(0, sceneFrame),
    fps,
    config: { damping: 13, stiffness: 190, mass: 0.8 },
  });

  const beatPop = spring({
    frame: Math.max(0, wordBeatFrame),
    fps,
    config: { damping: 10, stiffness: 280, mass: 0.55 },
  });

  const floatY = Math.sin(frame * 0.11) * 10;
  const idleTilt = Math.sin(frame * 0.07 + sceneIndex) * 3.5;
  const beatScaleX = interpolate(beatPop, [0, 0.5, 1], [1.1, 0.96, 1]);
  const beatScaleY = interpolate(beatPop, [0, 0.5, 1], [0.9, 1.05, 1]);
  const ctaJump = isCta ? Math.abs(Math.sin(frame * 0.2)) * -18 : 0;

  const blinkCycle = frame % 78;
  const eyeScaleY =
    blinkCycle === 74 || blinkCycle === 75 || blinkCycle === 76 ? 0.12 : 1;

  const pupilX = Math.sin(frame * 0.08 + sceneIndex) * 2.5;
  const pupilY = visual.mood === "alert" ? -1.5 : 1;

  const badgePop = spring({
    frame: Math.max(0, sceneFrame - 3),
    fps,
    config: { damping: 12, stiffness: 210, mass: 0.7 },
  });
  const badgeFloat = Math.cos(frame * 0.12) * 8;
  const badgeRotate = Math.sin(frame * 0.09) * 5;

  const ringRotate = (frame * (isCta ? 1.8 : 0.7)) % 360;

  const mouthPath =
    visual.mood === "celebrate"
      ? "M 134 166 Q 150 186 166 166"
      : visual.mood === "happy"
      ? "M 136 167 Q 150 179 164 167"
      : visual.mood === "alert"
      ? "M 142 171 Q 150 165 158 171"
      : "M 138 170 L 162 170";

  const leftBrowY = visual.mood === "alert" ? 131 : 128;
  const rightBrowY = visual.mood === "alert" ? 126 : 128;

  return (
    <div
      style={{
        position: "relative",
        width: 480,
        height: 390,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${interpolate(entrance, [0, 1], [0.72, 1])}) translateY(${interpolate(entrance, [0, 1], [36, 0])}px)`,
        opacity: interpolate(entrance, [0, 0.4, 1], [0, 1, 1]),
      }}
    >
      <svg
        width="440"
        height="440"
        viewBox="0 0 440 440"
        style={{
          position: "absolute",
          transform: `rotate(${ringRotate}deg)`,
          opacity: isCta ? 0.95 : 0.55,
        }}
      >
        <circle
          cx="220"
          cy="220"
          r="176"
          fill="none"
          stroke={theme.accentSecondary}
          strokeWidth={isCta ? "4" : "2.5"}
          strokeDasharray="14 14"
        />
        <circle
          cx="220"
          cy="220"
          r="142"
          fill="none"
          stroke={theme.cardBorder}
          strokeWidth="1.5"
          strokeDasharray="4 10"
          opacity="0.45"
        />
        {isCta &&
          Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 220 + Math.cos(angle) * 188;
            const y1 = 220 + Math.sin(angle) * 188;
            const x2 = 220 + Math.cos(angle) * 212;
            const y2 = 220 + Math.sin(angle) * 212;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={theme.accentBg}
                strokeWidth="5"
                strokeLinecap="round"
              />
            );
          })}
      </svg>

      <div
        style={{
          position: "absolute",
          bottom: 24,
          width: 190,
          height: 26,
          borderRadius: "50%",
          backgroundColor: theme.cardShadow,
          opacity: 0.22,
          transform: `scaleX(${interpolate(floatY + ctaJump, [-28, 10], [0.78, 1.06], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
        }}
      />

      <div
        style={{
          transform: `translateY(${floatY + ctaJump}px) rotate(${idleTilt}deg) scaleX(${beatScaleX}) scaleY(${beatScaleY})`,
          transformOrigin: "center bottom",
        }}
      >
        <svg width="300" height="300" viewBox="0 0 300 300">
          <g
            transform={`translate(42, 62) scale(${0.85 + Math.sin(frame * 0.16) * 0.2})`}
          >
            <path
              d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z"
              fill={theme.accentBg}
            />
          </g>
          <g
            transform={`translate(258, 224) scale(${0.75 + Math.cos(frame * 0.18) * 0.2})`}
          >
            <path
              d="M 0 -11 L 3 -3 L 11 0 L 3 3 L 0 11 L -3 3 L -11 0 L -3 -3 Z"
              fill={theme.accentSecondary}
            />
          </g>

          <rect
            x="84"
            y="84"
            width="132"
            height="150"
            rx="32"
            fill={theme.cardShadow}
            opacity="0.22"
            transform="translate(8, 10)"
          />
          <rect
            x="84"
            y="84"
            width="132"
            height="150"
            rx="32"
            fill={theme.mascotBody}
            stroke={theme.mascotStroke}
            strokeWidth="6"
          />

          <path
            d="M 87 112 Q 87 87 112 87 L 188 87 Q 213 87 213 112 L 213 116 L 87 116 Z"
            fill={theme.mascotHead}
          />
          {[112, 137, 163, 188].map((cx) => (
            <g key={cx}>
              <rect
                x={cx - 5}
                y="68"
                width="10"
                height="26"
                rx="5"
                fill={theme.cardBg}
                stroke={theme.mascotStroke}
                strokeWidth="4.5"
              />
            </g>
          ))}

          <path
            d="M 82 162 Q 56 172 52 148"
            fill="none"
            stroke={theme.mascotStroke}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle
            cx="52"
            cy="146"
            r="9"
            fill={theme.cardBg}
            stroke={theme.mascotStroke}
            strokeWidth="5"
          />

          <path
            d="M 218 162 Q 244 152 248 130"
            fill="none"
            stroke={theme.mascotStroke}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle
            cx="248"
            cy="128"
            r="9"
            fill={theme.cardBg}
            stroke={theme.mascotStroke}
            strokeWidth="5"
          />

          <line
            x1="115"
            y1={leftBrowY}
            x2="136"
            y2={leftBrowY - 2}
            stroke={theme.mascotStroke}
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            x1="164"
            y1={rightBrowY - 2}
            x2="185"
            y2={rightBrowY}
            stroke={theme.mascotStroke}
            strokeWidth="5"
            strokeLinecap="round"
          />

          <g transform={`translate(126, 149) scale(1, ${eyeScaleY})`}>
            <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke={theme.mascotStroke} strokeWidth="4" />
            <circle cx={pupilX} cy={pupilY} r="5.5" fill="#111318" />
            <circle cx={pupilX + 2} cy={pupilY - 2} r="2" fill="#FFFFFF" />
          </g>
          <g transform={`translate(174, 149) scale(1, ${eyeScaleY})`}>
            <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke={theme.mascotStroke} strokeWidth="4" />
            <circle cx={pupilX} cy={pupilY} r="5.5" fill="#111318" />
            <circle cx={pupilX + 2} cy={pupilY - 2} r="2" fill="#FFFFFF" />
          </g>

          <ellipse cx="109" cy="164" rx="8" ry="5" fill={theme.mascotCheek} opacity="0.65" />
          <ellipse cx="191" cy="164" rx="8" ry="5" fill={theme.mascotCheek} opacity="0.65" />

          <path
            d={mouthPath}
            fill="none"
            stroke={theme.mascotStroke}
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          <line
            x1="114"
            y1="196"
            x2="186"
            y2="196"
            stroke={theme.mascotStroke}
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.28"
          />
          <line
            x1="126"
            y1="210"
            x2="174"
            y2="210"
            stroke={theme.mascotStroke}
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.22"
          />

          <path
            d="M 126 236 L 126 254 L 114 254"
            fill="none"
            stroke={theme.mascotStroke}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 174 236 L 174 254 L 186 254"
            fill="none"
            stroke={theme.mascotStroke}
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          top: 26,
          right: 26,
          width: 118,
          height: 118,
          borderRadius: 32,
          backgroundColor: theme.accentBg,
          border: `5px solid ${theme.cardBorder}`,
          boxShadow: `8px 8px 0px ${theme.cardShadow}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateY(${badgeFloat}px) rotate(${badgeRotate + 6}deg) scale(${interpolate(badgePop, [0, 1], [0.2, 1])})`,
        }}
      >
        <IconComp size={62} stroke={2.4} color={theme.accentText} />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 48,
          left: 34,
          display: "flex",
          gap: 10,
          alignItems: "center",
          transform: `translateY(${-badgeFloat * 0.6}px)`,
        }}
      >
        {[0, 1, 2].map((dot) => {
          const pulse = 0.65 + 0.35 * Math.sin(frame * 0.22 + dot * 1.4);
          return (
            <div
              key={dot}
              style={{
                width: dot === 0 ? 18 : 12,
                height: dot === 0 ? 18 : 12,
                borderRadius: "50%",
                backgroundColor:
                  dot === 0 ? theme.accentBg : theme.accentSecondary,
                border: `3px solid ${theme.cardBorder}`,
                transform: `scale(${pulse})`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Arka Plan Dekorasyon Katmanı
// ---------------------------------------------------------------------------

interface BackdropProps {
  frame: number;
  theme: ThemePalette;
  isCta: boolean;
  sceneIndex: number;
}

const TactileBackdrop: React.FC<BackdropProps> = ({
  frame,
  theme,
  isCta,
  sceneIndex,
}) => {
  const driftX = (frame * 0.55) % 64;
  const driftY = (frame * 0.35) % 64;
  const shapeRot = (frame * 0.4 + sceneIndex * 45) % 360;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background: isCta
            ? `radial-gradient(circle at 50% 42%, ${theme.bg} 0%, ${theme.bgSecondary} 92%)`
            : `radial-gradient(circle at 50% 30%, ${theme.bg} 0%, ${theme.bgSecondary} 100%)`,
        }}
      />

      <svg
        width="1080"
        height="1920"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <pattern
            id={`grid-${theme.code}`}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
            patternTransform={`translate(${driftX}, ${driftY})`}
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke={theme.gridColor}
              strokeWidth="2"
            />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill={`url(#grid-${theme.code})`} />

        <circle
          cx={sceneIndex % 2 === 0 ? 110 : 970}
          cy={320 + Math.sin(frame * 0.04) * 35}
          r={190}
          fill={theme.accentSecondary}
          opacity={isCta ? 0.18 : 0.11}
        />
        <rect
          x={sceneIndex % 2 === 0 ? 840 : 60}
          y={1320 + Math.cos(frame * 0.05) * 30}
          width={210}
          height={210}
          rx={38}
          fill={theme.accentBg}
          opacity={isCta ? 0.2 : 0.1}
          transform={`rotate(${shapeRot} ${sceneIndex % 2 === 0 ? 945 : 165} ${1425})`}
        />

        <g stroke={theme.cardBorder} strokeWidth="4" opacity="0.28" fill="none">
          <path d="M 54 114 L 54 64 L 104 64" />
          <path d="M 1026 114 L 1026 64 L 976 64" />
          <path d="M 54 1806 L 54 1856 L 104 1856" />
          <path d="M 1026 1806 L 1026 1856 L 976 1856" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Üst Sahne İlerleme Çubuğu
// ---------------------------------------------------------------------------

interface TimelineBarProps {
  groups: readonly SceneGroup[];
  currentTime: number;
  ctaStart: number;
  theme: ThemePalette;
}

const SegmentedTimeline: React.FC<TimelineBarProps> = ({
  groups,
  currentTime,
  ctaStart,
  theme,
}) => {
  if (groups.length === 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 120,
        left: 76,
        right: 76,
        display: "flex",
        gap: 8,
        alignItems: "center",
        zIndex: 20,
      }}
    >
      {groups.map((g, idx) => {
        const span = Math.max(0.05, g.end - g.start);
        const fillRatio = interpolate(
          currentTime,
          [g.start, g.start + span],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const isCtaSeg = g.start >= ctaStart - 0.05;
        return (
          <div
            key={idx}
            style={{
              flex: Math.max(0.6, span),
              height: 9,
              borderRadius: 999,
              backgroundColor: theme.progressTrack,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${fillRatio * 100}%`,
                height: "100%",
                borderRadius: 999,
                backgroundColor: isCtaSeg
                  ? theme.accentSecondary
                  : theme.progressFill,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Alt Ses Ritmi Çubukları
// ---------------------------------------------------------------------------

interface PulseBarsProps {
  frame: number;
  wordBeatFrame: number;
  theme: ThemePalette;
}

const KineticPulseBars: React.FC<PulseBarsProps> = ({
  frame,
  wordBeatFrame,
  theme,
}) => {
  const energy = interpolate(wordBeatFrame, [0, 8], [1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const barCount = 15;
  return (
    <div
      style={{
        position: "absolute",
        bottom: 230,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
        height: 44,
        opacity: 0.72,
      }}
    >
      {Array.from({ length: barCount }).map((_, i) => {
        const centerDist = Math.abs(i - (barCount - 1) / 2);
        const envelope = Math.max(0.22, 1 - centerDist / 8);
        const wave = 0.5 + 0.5 * Math.sin(frame * 0.34 + i * 0.75);
        const h = 8 + (12 + 24 * energy) * envelope * wave;
        return (
          <div
            key={i}
            style={{
              width: 7,
              height: h,
              borderRadius: 999,
              backgroundColor:
                i % 3 === 0 ? theme.accentBg : theme.cardBorder,
              opacity: i % 3 === 0 ? 0.95 : 0.35,
            }}
          />
        );
      })}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Kinetik Tipografi Sahnesi
// ---------------------------------------------------------------------------

interface TypographyStageProps {
  group: SceneGroup;
  sceneIndex: number;
  currentTime: number;
  fps: number;
  sceneFrame: number;
  theme: ThemePalette;
  layout: LayoutCode;
  isCta: boolean;
}

const TypographyStage: React.FC<TypographyStageProps> = ({
  group,
  sceneIndex,
  currentTime,
  fps,
  sceneFrame,
  theme,
  layout,
  isCta,
}) => {
  const fontSize = computeFontSize(group.words, layout, isCta);

  let activeWordIndex = -1;
  for (let i = 0; i < group.words.length; i++) {
    if (currentTime >= getWordStartSec(group, i) - 0.02) {
      activeWordIndex = i;
    }
  }

  const cardSpring = spring({
    frame: Math.max(0, sceneFrame),
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.85 },
  });

  const transitionDirection = sceneIndex % 2 === 0 ? 1 : -1;
  const cardTranslateY = interpolate(cardSpring, [0, 1], [48, 0]);
  const cardScale = interpolate(cardSpring, [0, 1], [0.92, 1]);
  const cardTilt =
    layout === "S16-CARD"
      ? interpolate(cardSpring, [0, 1], [transitionDirection * 3, transitionDirection * -0.8])
      : 0;

  const isFramed = layout === "S16-CARD" || layout === "S16-EDITORIAL" || isCta;

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 924,
        transform: `translateY(${cardTranslateY}px) scale(${cardScale}) rotate(${cardTilt}deg)`,
        opacity: interpolate(cardSpring, [0, 0.35, 1], [0, 1, 1]),
      }}
    >
      <div
        style={{
          position: "relative",
          padding: isFramed ? "52px 48px 56px 48px" : "24px 16px",
          borderRadius: layout === "S16-CARD" ? 36 : 28,
          backgroundColor: isFramed ? theme.cardBg : "transparent",
          border: isFramed ? `5px solid ${theme.cardBorder}` : "none",
          boxShadow: isFramed ? `14px 14px 0px ${theme.cardShadow}` : "none",
        }}
      >
        {isFramed && (
          <div
            style={{
              position: "absolute",
              top: -12,
              left: 44,
              width: 96,
              height: 18,
              borderRadius: 999,
              backgroundColor: theme.accentBg,
              border: `4px solid ${theme.cardBorder}`,
            }}
          />
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            columnGap: Math.round(fontSize * 0.28),
            rowGap: Math.round(fontSize * 0.26),
            fontFamily:
              '"Inter", "Noto Sans", "Liberation Sans", "Segoe UI", Arial, sans-serif',
            fontWeight: 900,
            letterSpacing: "-0.025em",
            lineHeight: 1.14,
            textAlign: "center",
          }}
        >
          {group.words.map((word, idx) => {
            const wStartSec = getWordStartSec(group, idx);
            const relFrames = (currentTime - wStartSec) * fps;
            const hasAppeared = relFrames >= -1;
            const isAccent = isAccentWord(word, group.accent);
            const isCurrent = idx === activeWordIndex;

            if (!hasAppeared) {
              return (
                <span
                  key={`${sceneIndex}-${idx}`}
                  style={{
                    fontSize,
                    opacity: 0,
                    padding: isAccent ? "6px 20px" : "4px 4px",
                    display: "inline-block",
                    userSelect: "none",
                  }}
                >
                  {word}
                </span>
              );
            }

            const pop = spring({
              frame: Math.max(0, relFrames),
              fps,
              config: isAccent
                ? { damping: 10, stiffness: 270, mass: 0.65 }
                : { damping: 14, stiffness: 250, mass: 0.7 },
            });

            const yOffset = interpolate(pop, [0, 1], [34, 0]);
            const scale = interpolate(
              pop,
              [0, 1],
              [isAccent ? 0.55 : 0.82, isCurrent ? 1.05 : 1]
            );
            const accentTilt = isAccent
              ? idx % 2 === 0
                ? -2.2
                : 2.0
              : 0;

            const sweepWidth = interpolate(
              Math.max(0, relFrames),
              [0, 7],
              [0, 100],
              {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );

            return (
              <span
                key={`${sceneIndex}-${idx}`}
                style={{
                  position: "relative",
                  display: "inline-block",
                  fontSize: isAccent ? Math.round(fontSize * 1.06) : fontSize,
                  color: isAccent ? theme.accentText : theme.textPrimary,
                  backgroundColor: isAccent ? theme.accentBg : "transparent",
                  padding: isAccent ? "6px 22px 10px 22px" : "4px 4px",
                  borderRadius: isAccent ? 18 : 0,
                  border: isAccent ? `4px solid ${theme.cardBorder}` : "none",
                  boxShadow: isAccent
                    ? `6px 6px 0px ${theme.cardShadow}`
                    : "none",
                  transform: `translateY(${yOffset}px) scale(${scale}) rotate(${accentTilt}deg)`,
                  opacity: interpolate(pop, [0, 0.3, 1], [0, 1, 1]),
                }}
              >
                {word}

                {!isAccent && isCurrent && (
                  <div
                    style={{
                      position: "absolute",
                      left: 2,
                      bottom: -4,
                      height: Math.max(6, Math.round(fontSize * 0.11)),
                      width: `${sweepWidth}%`,
                      borderRadius: 999,
                      backgroundColor: theme.accentSecondary,
                      opacity: 0.9,
                    }}
                  />
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Sahne Geçiş Perdesi
// ---------------------------------------------------------------------------

interface TransitionFlashProps {
  sceneFrame: number;
  sceneIndex: number;
  theme: ThemePalette;
}

const SceneTransitionAccent: React.FC<TransitionFlashProps> = ({
  sceneFrame,
  sceneIndex,
  theme,
}) => {
  if (sceneIndex === 0 || sceneFrame < 0 || sceneFrame > 8) return null;

  const progress = interpolate(sceneFrame, [0, 8], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const wipeY = interpolate(progress, [0, 1], [-100, 110]);
  const alpha = interpolate(progress, [0, 0.35, 1], [0.85, 0.55, 0]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", zIndex: 40 }}>
      <div
        style={{
          position: "absolute",
          left: -120,
          right: -120,
          height: 360,
          top: `${wipeY}%`,
          backgroundColor: theme.accentBg,
          opacity: alpha,
          transform: `rotate(${sceneIndex % 2 === 0 ? -4 : 4}deg)`,
        }}
      />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Ana Video Bileşeni: BaskaAI (S16-BaskaAI)
// ---------------------------------------------------------------------------

export const BaskaAI: React.FC = () => {
  const frame = useCurrentFrame();
  const config = useVideoConfig();
  const fps = FPS || config.fps || 30;
  const totalFrames = config.durationInFrames || 750;
  const currentTime = frame / fps;

  const groups: readonly SceneGroup[] = GROUPS;

  const sfxCues = useMemo(
    () => buildSfxTimeline(groups, CTA_START, fps, totalFrames),
    [groups, fps, totalFrames]
  );

  let activeIndex = 0;
  for (let i = 0; i < groups.length; i++) {
    if (currentTime >= groups[i].start) {
      activeIndex = i;
    }
  }

  const activeGroup: SceneGroup | undefined = groups[activeIndex];
  const isCta = currentTime >= CTA_START - 0.03;

  const themeCode: ThemeCode = isCta
    ? "S16-CTA"
    : CYCLE_THEMES[activeIndex % CYCLE_THEMES.length];
  const theme = THEMES[themeCode];

  const sceneStartFrame = activeGroup
    ? Math.round(activeGroup.start * fps)
    : 0;
  const sceneFrame = Math.max(0, frame - sceneStartFrame);

  let latestWordStartSec = activeGroup ? activeGroup.start : 0;
  if (activeGroup) {
    for (let i = 0; i < activeGroup.words.length; i++) {
      const ws = getWordStartSec(activeGroup, i);
      if (currentTime >= ws) {
        latestWordStartSec = ws;
      }
    }
  }
  const wordBeatFrame = Math.max(0, (currentTime - latestWordStartSec) * fps);

  const visual = activeGroup
    ? pickSemanticVisual(activeGroup, isCta, activeIndex)
    : { Icon: IconGavel, sfx: "pop" as SfxName, mood: "focused" as const };

  const layout = activeGroup
    ? pickLayoutCode(activeGroup, activeIndex, isCta)
    : "S16-HERO";

  const musicVolume = (f: number): number => {
    const fadeIn = interpolate(f, [0, 20], [0, 0.11], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(
      f,
      [Math.max(21, totalFrames - 36), totalFrames],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );
    return fadeIn * fadeOut;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: theme.bg }}>
      <Audio src={staticFile("ses.mp3")} volume={1} />

      <Audio src={staticFile("muzik.mp3")} volume={musicVolume} />

      {sfxCues.map((cue) => (
        <Sequence
          key={cue.id}
          from={cue.from}
          durationInFrames={cue.duration}
        >
          <Audio
            src={staticFile(`ses3/${cue.name}.wav`)}
            volume={cue.volume}
          />
        </Sequence>
      ))}

      <TactileBackdrop
        frame={frame}
        theme={theme}
        isCta={isCta}
        sceneIndex={activeIndex}
      />

      <SegmentedTimeline
        groups={groups}
        currentTime={currentTime}
        ctaStart={CTA_START}
        theme={theme}
      />

      {activeGroup && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 180,
            paddingBottom: 300,
            paddingLeft: 76,
            paddingRight: 76,
            gap: layout === "S16-HERO" ? 44 : 34,
          }}
        >
          <MascotStage
            frame={frame}
            fps={fps}
            sceneFrame={sceneFrame}
            wordBeatFrame={wordBeatFrame}
            theme={theme}
            visual={visual}
            isCta={isCta}
            sceneIndex={activeIndex}
          />

          <TypographyStage
            group={activeGroup}
            sceneIndex={activeIndex}
            currentTime={currentTime}
            fps={fps}
            sceneFrame={sceneFrame}
            theme={theme}
            layout={layout}
            isCta={isCta}
          />
        </AbsoluteFill>
      )}

      <KineticPulseBars
        frame={frame}
        wordBeatFrame={wordBeatFrame}
        theme={theme}
      />

      <SceneTransitionAccent
        sceneFrame={sceneFrame}
        sceneIndex={activeIndex}
        theme={theme}
      />
    </AbsoluteFill>
  );
};

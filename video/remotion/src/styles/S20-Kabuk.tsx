// ===========================================================================
// S20-KABUK — "Harvey formülü" bizim konumuzda: kira zam
// Kabuk: üst bölüm çubuğu + canlı sayaçlar + akt perdeleri (açık→koyu→açık)
// + alt pipeline paneli + dijital CTA. Maskot YOK. Zemin beyaz.
// ===========================================================================
import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { GROUPS, CTA_START, FPS, Group } from "../data";
import { buildSparseSfx, isAccentWord, wordStart } from "./uc3";
import {
  CipProp,
  EvProp,
  GonderProp,
  HesapProp,
  KanunProp,
  KilitProp,
  OnayProp,
  ParaProp,
  SoylentiProp,
  TakvimProp,
  TavanProp,
  TeraziProp,
  TerminalProp,
  YorumUIProp,
} from "../props/kira-props";

const SERIF = `'"Playfair Display", Georgia, "Times New Roman", serif'`;
const MONO = `'"JetBrains Mono", Consolas, monospace'`;

// ——— bölüm tablosu: grup indeksi -> etiket + sayaç ———
const CHAPTERS: Array<{ label: string; counter: string }> = [
  { label: "senaryo", counter: "KONU: KİRA" },
  { label: "söylenti", counter: "KAYNAK: ÇEVRE" },
  { label: "talep", counter: "İSTEK: FAZLA" },
  { label: "ihlal", counter: "DURUM: YASAL DIŞI" },
  { label: "talep", counter: "ZAM: İSTENİYOR" },
  { label: "hak", counter: "DURUM: SERBEST" },
  { label: "kanun", counter: "MADDE: TAVAN" },
  { label: "oran", counter: "AY: 12" },
  { label: "süre", counter: "YIL: 5" },
  { label: "sınır", counter: "SINIR: AŞILAMAZ" },
  { label: "sınır", counter: "FAZLA: 0 TL" },
  { label: "eylem", counter: "YORUM: KİRA" },
  { label: "araç", counter: "HESAP: HAZIR" },
  { label: "araç", counter: "GÜVENCE: VAR" },
  { label: "gönderim", counter: "GÖNDERİM: ANLIK" },
  { label: "hesaplayıcı", counter: "LİNK: YORUMDA" },
  { label: "hesaplayıcı", counter: "LİNK: YORUMDA" },
];

// koyu perde (akt) aralığı
const isDarkAct = (idx: number): boolean => idx >= 6 && idx <= 10;

const PIPE_STEPS = ["SÖZLÜ", "KANUN", "HESAP", "REHBER", "GÖNDER"];
const pipeActive = (idx: number): number => {
  if (idx <= 4) return 0;
  if (idx <= 7) return 1;
  if (idx <= 10) return 2;
  if (idx <= 13) return 3;
  return 4;
};

// prop'u canlı frame ile saran sahne kutusu
const PropStage: React.FC<{ idx: number; frame: number; fps: number; isCta: boolean; dark: boolean }> = ({
  idx,
  frame,
  fps,
  isCta,
  dark,
}) => {
  const inner = React.useMemo(() => {
    const common = { size: 640, frame, fps };
    switch (idx) {
      case 0: return <EvProp {...common} />;
      case 1: return <SoylentiProp {...common} />;
      case 2: return <ParaProp {...common} />;
      case 3: return <TeraziProp {...common} />;
      case 4: return <HesapProp {...common} />;
      case 5: return <KilitProp {...common} />;
      case 6: return <KanunProp {...common} />;
      case 7: return <TakvimProp {...common} />;
      case 8: return <CipProp {...common} />;
      case 9: return <TavanProp {...common} />;
      case 10: return <ParaProp {...common} />;
      case 11: return <YorumUIProp {...common} />;
      case 12: return <TerminalProp {...common} />;
      case 13: return <OnayProp {...common} />;
      case 14: return <GonderProp {...common} />;
      default: return <YorumUIProp {...common} cta />;
    }
  }, [idx, frame, fps]); // frame her karede yeniler

  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        top: 520,
        height: 870,
        borderRadius: 36,
        background: dark ? "#14161D" : "transparent",
        border: dark ? "2px solid #262A35" : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {inner}
    </div>
  );
};

// ——— üst krom çubuk ———
const ChromeBar: React.FC<{ idx: number; total: number; counter: string; label: string }> = ({
  idx,
  counter,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const n = String(idx + 1).padStart(2, "0");
  return (
    <div
      style={{
        position: "absolute",
        top: 52,
        left: 56,
        right: 56,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontFamily: MONO,
        fontSize: 26,
        letterSpacing: "0.04em",
        color: "#8B8E95",
      }}
    >
      <div>
        {"// "}
        <span style={{ color: "#1A1B20" }}>{n}</span>
        {" — "}
        <span>{label}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 99,
            background: "#2E9E6B",
            opacity: 0.65 + 0.35 * Math.sin(t * 2.4),
            display: "inline-block",
          }}
        />
        <span style={{ color: "#E23B2E", fontWeight: 700 }}>{counter}</span>
      </div>
    </div>
  );
};

// ——— alt pipeline paneli ———
const Pipeline: React.FC<{ active: number }> = ({ active }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 56,
        bottom: 132,
        height: 148,
        borderRadius: 26,
        background: "#14161D",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 42px",
        fontFamily: MONO,
        fontSize: 24,
        letterSpacing: "0.06em",
      }}
    >
      {PIPE_STEPS.map((s, i) => {
        const on = i === active;
        const done = i < active;
        return (
          <React.Fragment key={s}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 99,
                  background: on ? "#E23B2E" : done ? "#2E9E6B" : "#3A3D46",
                  transform: on ? `scale(${1 + 0.18 * Math.sin(t * 2.6)})` : "scale(1)",
                }}
              />
              <span style={{ color: on ? "#F4F1EA" : done ? "#8FBFA5" : "#5A5E68" }}>{s}</span>
            </div>
            {i < PIPE_STEPS.length - 1 && (
              <div style={{ flex: 1, height: 3, background: i < active ? "#2E9E6B" : "#262A35", margin: "0 14px" }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

// ——— başlık: serif + italik kırmızı vurgu ———
const Headline: React.FC<{
  group: Group;
  sceneIndex: number;
  currentTime: number;
  fps: number;
  dark: boolean;
}> = ({ group, sceneIndex, currentTime, fps, dark }) => {
  const chars = group.words.join(" ").length;
  const fontSize = chars <= 12 ? 112 : chars <= 22 ? 92 : chars <= 36 ? 72 : 58;

  let active = -1;
  for (let i = 0; i < group.words.length; i++) {
    if (currentTime >= wordStart(group, i) - 0.02) active = i;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 190,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: Math.round(fontSize * 0.24),
        rowGap: Math.round(fontSize * 0.12),
        fontFamily: SERIF,
        fontWeight: 400,
        lineHeight: 1.08,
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
        const sp = spring({ frame: Math.max(0, rel), fps, config: { damping: 17, stiffness: 200, mass: 0.75 } });
        return (
          <span
            key={`${sceneIndex}-${idx}`}
            style={{
              display: "inline-block",
              fontSize: accent ? Math.round(fontSize * 1.06) : fontSize,
              fontStyle: accent ? "italic" : "normal",
              color: accent ? "#E23B2E" : dark ? "#F4F1EA" : "#1A1B20",
              opacity: cur ? 1 : accent ? 0.95 : 0.82,
              transform: `translateY(${(1 - sp) * 22}px)`,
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
export const S20Kabuk: React.FC = () => {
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
  const dark = isDarkAct(activeIndex) && !isCta;
  const chapter = CHAPTERS[Math.min(activeIndex, CHAPTERS.length - 1)];

  const musicVolume = (f: number): number => {
    const fadeIn = interpolate(f, [0, 20], [0, 0.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fadeOut = interpolate(f, [Math.max(21, totalFrames - 36), totalFrames], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return fadeIn * fadeOut;
  };

  const pageN = String(Math.min(groups.length, activeIndex + 1)).padStart(2, "0");
  const progressPct = ((activeIndex + 1) / groups.length) * 100;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      {/* çok hafif kağıt dokusu */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="dots20" width="52" height="52" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="1.5" fill="#ECEEF2" />
          </pattern>
        </defs>
        <rect width="1080" height="1920" fill="url(#dots20)" />
      </svg>

      <Audio src={staticFile("ses.mp3")} volume={1} />
      <Audio src={staticFile("muzik.mp3")} volume={musicVolume} />
      {sfx.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.duration}>
          <Audio src={staticFile(`ses3/${c.name}.wav`)} volume={c.volume} />
        </Sequence>
      ))}

      {/* krom çubuk */}
      <ChromeBar idx={activeIndex} total={groups.length} counter={chapter.counter} label={chapter.label} />
      <div style={{ position: "absolute", top: 110, left: 56, right: 56, borderTop: "2px solid #E4E7EC" }} />

      {/* koyu perde paneli (akt) */}
      {dark && (
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 150,
            bottom: 300,
            borderRadius: 44,
            background: "#14161D",
          }}
        />
      )}

      {/* başlık + prop */}
      {group && (
        <Headline group={group} sceneIndex={activeIndex} currentTime={currentTime} fps={fps} dark={dark} />
      )}
      {group && (
        <PropStage idx={isCta ? 15 : activeIndex} frame={frame} fps={fps} isCta={isCta} dark={dark} />
      )}

      {/* pipeline */}
      <Pipeline active={pipeActive(activeIndex)} />

      {/* alt bilgi */}
      <div
        style={{
          position: "absolute",
          bottom: 62,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: MONO,
          fontSize: 24,
          color: "#8B8E95",
          letterSpacing: "0.05em",
        }}
      >
        <span>kira zam · yasal rehber</span>
        <span>
          <span style={{ color: "#1A1B20" }}>{pageN}</span>/{String(groups.length).padStart(2, "0")}
        </span>
      </div>
      {/* ilerleme çizgisi */}
      <div style={{ position: "absolute", bottom: 34, left: 56, right: 56, height: 5, borderRadius: 99, background: "#ECEEF2" }}>
        <div style={{ width: `${progressPct}%`, height: "100%", borderRadius: 99, background: "#E23B2E" }} />
      </div>
    </AbsoluteFill>
  );
};

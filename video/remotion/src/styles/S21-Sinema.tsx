// ===========================================================================
// S21-SİNEMA — sinematik görsel anlatım (sürekli sahneler + kamera)
// Akt I: SOKAK → Akt II: KANUN ODASI → Akt III: ÇÖZÜM
// Kabuk + GÜVENLİ BÖLGE (üst 160 / alt 380 / sağ 200 px boş)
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
import { CozumSahne, KanunSahne, SokakSahne } from "../props/sinema-sahne";

const SERIF = `'"Playfair Display", Georgia, serif'`;
const MONO = `'"JetBrains Mono", Consolas, monospace'`;

const CH: Array<{ label: string; counter: string }> = [
  { label: "açılış", counter: "SAHNE: SOKAK" },
  { label: "söylenti", counter: "SES: ÇEVRE" },
  { label: "talep", counter: "ZARF: YOLDA" },
  { label: "sınır", counter: "ÇİZGİ: AŞILDI" },
  { label: "talep", counter: "ZAM: İSTENİYOR" },
  { label: "karar", counter: "KİLİT: AÇIK" },
  { label: "kanun", counter: "MADDE: §" },
  { label: "oran", counter: "AY: 12" },
  { label: "süre", counter: "YIL: 5" },
  { label: "sınır", counter: "TAVAN: KESİN" },
  { label: "sınır", counter: "FAZLA: 0 TL" },
  { label: "çözüm", counter: "YORUM: KİRA" },
  { label: "hesap", counter: "TÜFE: 12 AY" },
  { label: "güvence", counter: "GÜVENCE: VAR" },
  { label: "gönderim", counter: "GÖNDERİM: AÇIK" },
  { label: "final", counter: "SONUÇ: HAZIR" },
  { label: "final", counter: "SONUÇ: HAZIR" },
];

const STEPS = ["SOKAK", "KANUN", "HESAP", "GÖNDER", "FİNAL"];
const stepOf = (idx: number): number => {
  if (idx <= 5) return 0;
  if (idx <= 10) return 1;
  if (idx <= 13) return 2;
  if (idx <= 14) return 3;
  return 4;
};

const smooth = (x: number): number => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};

// ——— başlık: sinematik alt-başlık ritmi ———
const Replik: React.FC<{
  group: Group;
  sceneIndex: number;
  currentTime: number;
  fps: number;
  dark: boolean;
}> = ({ group, sceneIndex, currentTime, fps, dark }) => {
  const chars = group.words.join(" ").length;
  const fontSize = chars <= 12 ? 104 : chars <= 22 ? 86 : chars <= 36 ? 68 : 55;

  let active = -1;
  for (let i = 0; i < group.words.length; i++) {
    if (currentTime >= wordStart(group, i) - 0.02) active = i;
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 214, // sağ güvenli bölge
        top: 232,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        columnGap: Math.round(fontSize * 0.24),
        rowGap: Math.round(fontSize * 0.14),
        fontFamily: SERIF,
        lineHeight: 1.1,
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
        const sp = spring({ frame: Math.max(0, rel), fps, config: { damping: 17, stiffness: 195, mass: 0.75 } });
        return (
          <span
            key={`${sceneIndex}-${idx}`}
            style={{
              display: "inline-block",
              fontSize: accent ? Math.round(fontSize * 1.08) : fontSize,
              fontStyle: accent ? "italic" : "normal",
              color: accent ? "#FF6B5C" : dark ? "#F4F1EA" : "#1A1B20",
              textShadow: dark ? "0 2px 14px rgba(0,0,0,0.7)" : "0 2px 14px rgba(255,255,255,0.85)",
              opacity: cur ? 1 : 0.88,
              transform: `translateY(${(1 - sp) * 20}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

// ——— kabuk (güvenli bölgelerde) ———
const Kabuk: React.FC<{ idx: number; label: string; counter: string; total: number }> = ({
  idx,
  label,
  counter,
  total,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const step = stepOf(idx);
  const n = String(idx + 1).padStart(2, "0");
  const pct = ((idx + 1) / total) * 100;

  return (
    <>
      {/* okunabilirlik scrim'leri (beyaz degrade) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 250,
          background: "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 55%, rgba(255,255,255,0) 100%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 1240,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(0deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 55%, rgba(255,255,255,0) 100%)",
          pointerEvents: "none",
        }}
      />
      {/* üst çubuk — y:180 (güvenli üst sonrası) */}
      <div
        style={{
          position: "absolute",
          top: 180,
          left: 56,
          right: 214,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: MONO,
          fontSize: 25,
          letterSpacing: "0.04em",
          color: "#8B8E95",
          textShadow: "0 1px 8px rgba(255,255,255,0.8)",
        }}
      >
        <div>
          {"// "}
          <span style={{ color: "#1A1B20" }}>{n}</span>
          {" — "}
          {label}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 99,
              background: "#E23B2E",
              opacity: 0.6 + 0.4 * Math.sin(t * 2.2),
              display: "inline-block",
            }}
          />
          <span style={{ color: "#E23B2E", fontWeight: 700 }}>{counter}</span>
        </div>
      </div>

      {/* pipeline — y:1330..1452 */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 214,
          top: 1330,
          height: 122,
          borderRadius: 22,
          background: "rgba(20,22,29,0.92)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 30px",
          fontFamily: MONO,
          fontSize: 21,
          letterSpacing: "0.05em",
        }}
      >
        {STEPS.map((s, i) => {
          const on = i === step;
          const done = i < step;
          return (
            <React.Fragment key={s}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 9 }}>
                <div
                  style={{
                    width: 15,
                    height: 15,
                    borderRadius: 99,
                    background: on ? "#E23B2E" : done ? "#2E9E6B" : "#3A3D46",
                    transform: on ? `scale(${1 + 0.2 * Math.sin(t * 2.6)})` : "scale(1)",
                  }}
                />
                <span style={{ color: on ? "#F4F1EA" : done ? "#8FBFA5" : "#5A5E68" }}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 3, background: i < step ? "#2E9E6B" : "#262A35", margin: "0 10px" }} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* alt bilgi + ilerleme — y:1490..1540 */}
      <div
        style={{
          position: "absolute",
          top: 1488,
          left: 56,
          right: 214,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: MONO,
          fontSize: 22,
          color: "#8B8E95",
          letterSpacing: "0.05em",
        }}
      >
        <span>kira zam · sinema</span>
        <span>
          <span style={{ color: "#1A1B20" }}>{n}</span>/{String(total).padStart(2, "0")}
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 1534,
          left: 56,
          right: 214,
          height: 5,
          borderRadius: 99,
          background: "rgba(20,22,29,0.12)",
        }}
      >
        <div style={{ width: `${pct}%`, height: "100%", borderRadius: 99, background: "#E23B2E" }} />
      </div>
    </>
  );
};

// ===========================================================================
export const S21Sinema: React.FC = () => {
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

  // akt sınırları (grup başlangıçlarından)
  const b1 = (groups[6] ?? groups[groups.length - 2]).start;
  const b2 = (groups[11] ?? groups[groups.length - 1]).start;
  const TW = 0.5; // geçiş süresi
  const fade1 = smooth((currentTime - (b1 - TW / 2)) / TW); // akt I→II
  const fade2 = smooth((currentTime - (b2 - TW / 2)) / TW); // akt II→III

  const op0 = 1 - fade1;
  const op1 = fade1 * (1 - fade2);
  const op2 = fade2;

  const act = activeIndex <= 5 ? 0 : activeIndex <= 10 ? 1 : 2;
  const actStart = act === 0 ? 0 : act === 1 ? b1 : b2;
  const actEnd = act === 0 ? b1 : act === 1 ? b2 : totalFrames / fps;
  const actP = Math.min(1, Math.max(0, (currentTime - actStart) / Math.max(0.1, actEnd - actStart)));

  // kamera: yavaş itme + geçişlerde oturma
  const baseZoom = 1.0 + actP * 0.075;
  const enterZoom = act === 0 ? 0 : (1 - Math.min(1, (currentTime - actStart) / 0.6)) * 0.09;
  const camScale = baseZoom + enterZoom;
  const camY = Math.sin(currentTime * 0.5) * 10 - actP * 22;

  const musicVolume = (f: number): number => {
    const fadeIn = interpolate(f, [0, 20], [0, 0.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const fadeOut = interpolate(f, [Math.max(21, totalFrames - 36), totalFrames], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return fadeIn * fadeOut;
  };

  const chapter = CH[Math.min(activeIndex, CH.length - 1)];

  return (
    <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
      <Audio src={staticFile("ses.mp3")} volume={1} />
      <Audio src={staticFile("muzik.mp3")} volume={musicVolume} />
      {sfx.map((c) => (
        <Sequence key={c.id} from={c.from} durationInFrames={c.duration}>
          <Audio src={staticFile(`ses3/${c.name}.wav`)} volume={c.volume} />
        </Sequence>
      ))}

      {/* KAMERA — sürekli dünyalar */}
      <AbsoluteFill style={{ transform: `scale(${camScale}) translateY(${camY}px)`, transformOrigin: "50% 46%" }}>
        <AbsoluteFill style={{ opacity: op0 }}>
          <SokakSahne t={currentTime} beat={activeIndex} />
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: op1 }}>
          <KanunSahne t={currentTime} beat={activeIndex} />
        </AbsoluteFill>
        <AbsoluteFill style={{ opacity: op2 }}>
          <CozumSahne t={currentTime} beat={activeIndex} />
        </AbsoluteFill>
      </AbsoluteFill>

      {/* sinematik vinyet (çok hafif) */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 62%, rgba(20,22,29,0.10) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* replik + kabuk */}
      {group && <Replik group={group} sceneIndex={activeIndex} currentTime={currentTime} fps={fps} dark={op1 > 0.5} />}
      <Kabuk idx={activeIndex} label={chapter.label} counter={chapter.counter} total={groups.length} />
    </AbsoluteFill>
  );
};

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
  FaHouse,
  FaChartLine,
  FaPercent,
  FaGavel,
  FaCoins,
  FaScaleBalanced,
  FaCommentDots,
  FaPaperPlane,
  FaCalculator,
  FaShieldHalved,
  FaArrowRight,
} from "react-icons/fa6";
import { CTA_START, FPS, Group, GROUPS } from "../data";
import { WordIcon, FlyingMoney, Floaters } from "../icons";

// ===========================================================================
// CINEMATIC BOARD — beyaz tahta gorunumu + yuksek enerjili sinematik motion
// - spring/overshoot, squash&stretch, whip pan, kamera sarsintisi
// - shockwave halkalari, radial burst, speed line, parcacik
// - her 0.5-1.5sn gorsel olay; ses tasarimi katmanli (impact/whoosh/riser...)
// ===========================================================================
const INK = "#2b2b2b";
const MARKER = "#1d4e89";
const RED = "#e63946";
const PAPER = "#fdfdf7";

const ICONS: Record<string, React.ComponentType<{ size?: number; color?: string }>> = {
  house: FaHouse,
  chart: FaChartLine,
  percent: FaPercent,
  gavel: FaGavel,
  scale: FaScaleBalanced,
  coin: FaCoins,
  calc: FaCalculator,
  shield: FaShieldHalved,
  send: FaPaperPlane,
  comment: FaCommentDots,
};

const EXPO_OUT = Easing.bezier(0.16, 1, 0.3, 1);
const OVERSHOOT = Easing.bezier(0.34, 1.56, 0.64, 1);

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const prog = (t: number, start: number, dur: number, easing = EXPO_OUT) =>
  interpolate(t, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

// deterministik titresim
const jitter = (i: number) => ((i * 137) % 11) - 5;

// ------------------------------------------------------------------ KAMERA
// hic durmaz: whip giris + surekli zoom + darbe sarsintisi + punch
const useCam = (hit: number) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let cur = 0;
  for (let i = 0; i < GROUPS.length; i++) if (t >= GROUPS[i].start - 0.02) cur = i;
  const g = GROUPS[cur];
  const u = t - g.start;

  // whip: her grup basindan yana kayarak giris (yon alternatif)
  const dir = cur % 2 === 0 ? -1 : 1;
  const wp = clamp01(u / 0.34);
  const wE = interpolate(wp, [0, 1], [0, 1], { easing: EXPO_OUT });
  const whipX = dir * 300 * (1 - wE);
  const whipTilt = dir * 3.2 * (1 - wE);
  const blur = 14 * Math.pow(1 - wE, 1.6);

  // sarsinti: grup basinda + vurgu darbesinde (hit: 0..1 disaridan tetik)
  const decay = Math.exp(-Math.max(0, u) * 6.5);
  const amp = 17 * decay + 26 * hit;
  const shX = Math.sin(frame * 2.9) * amp;
  const shY = Math.cos(frame * 3.73) * amp * 0.75;

  // sahne ici surekli zoom + darbe punch
  const span = Math.max(0.6, g.end - g.start);
  const creep = 0.065 * clamp01(u / span);
  const zoom = 1 + creep + 0.07 * hit;

  // vurgu kelimeleri uzerinde punch (asagidan yukari hafif kaldirim)
  let lift = 0;
  if (g.accent) {
    for (let i = 0; i < g.words.length; i++) {
      if (!g.accent.includes(g.words[i])) continue;
      const s = g.wordStarts[i] ?? g.start;
      if (t >= s && t < s + 0.55) lift += 26 * Math.exp(-(t - s) * 6);
    }
  }

  return {
    cur,
    t,
    u,
    transform: `translate(${whipX + shX}px, ${shY - lift}px) scale(${zoom}) rotate(${whipTilt}deg)`,
    blur,
    whipP: 1 - wE,
  };
};

// ------------------------------------------------------- SQUASH KELIME GİRİŞİ
// yon degisken, spring overshoot + squash&stretch + shockwave (vurgu)
const DIRS: [number, number][] = [
  [0, 220],
  [0, -220],
  [-260, 0],
  [260, 0],
  [-200, 170],
  [200, -170],
  [-120, 260],
  [120, -260],
];

const ShockRing: React.FC<{ size: number; color: string; p: number }> = ({ size, color, p }) => {
  if (p <= 0 || p >= 1) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        borderRadius: "50%",
        border: `10px solid ${color}`,
        opacity: (1 - p) * 0.85,
        transform: `scale(${0.35 + p * 1.35})`,
        pointerEvents: "none",
      }}
    />
  );
};

export const SlamWord: React.FC<{
  text: string;
  start: number;
  idx: number;
  size?: number;
  color?: string;
  accent?: boolean;
  burst?: boolean; // radial burst + sarsinti (slam)
}> = ({ text, start, idx, size = 96, color = INK, accent, burst }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / FPS;
  const [dx, dy] = DIRS[idx % DIRS.length];
  const sp = spring({
    frame: frame - Math.round(start * FPS),
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.62 },
  });
  const born = t >= start - 0.03; // baslamadan once gorunmez
  // yon mesafesi yazi boyutuna gore (dev kelimeler ekran disina tasmasin)
  const k = Math.min(1, 100 / size);
  const tx = (1 - sp) * dx * k;
  const ty = (1 - sp) * dy * k;
  // squash & stretch: iniste genis, inis sonunda yuksek, sonra oturur
  const sq = Math.sin(clamp01(sp) * Math.PI); // 0 -> 1 -> 0
  const scaleX = (0.72 + 0.28 * sp) * (1 + 0.3 * sq);
  const scaleY = (0.72 + 0.28 * sp) * (1 - 0.26 * sq);
  const rot = (jitter(idx) * 2.4) * sp;
  const ringP = prog(t, start + 0.12, 0.42, Easing.out(Easing.quad));
  return (
    <span
      style={{
        display: "inline-block",
        position: "relative",
        fontFamily: "Caveat, cursive",
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.12,
        color,
        margin: "84px 16px 6px",
        opacity: born ? 1 : 0,
        transform: `translate(${tx}px, ${ty}px) scale(${scaleX}, ${scaleY}) rotate(${rot}deg)`,
        willChange: "transform",
      }}
    >
      {burst ? <ShockRing size={size * 1.7} color={RED} p={ringP} /> : null}
      {accent ? (
        <span style={{ position: "absolute", left: -8, right: -8, bottom: -size * 0.06, height: size * 0.1, background: RED, borderRadius: 12, transform: `scaleX(${prog(t, start + 0.18, 0.3)})`, transformOrigin: "left center" }} />
      ) : null}
      {/* kelime-basi animasyonlu ikon */}
      <WordIcon word={text} start={start} idx={idx} size={Math.max(48, Math.min(86, size * 0.52))} />
      {text}
    </span>
  );
};

// ------------------------------------------------------------ PARÇACIK PATLAMA
const Burst: React.FC<{ start: number; x: number; y: number; seed?: number; n?: number }> = ({
  start,
  x,
  y,
  seed = 3,
  n = 14,
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = prog(t, start, 0.75, Easing.out(Easing.cubic));
  if (p <= 0 || p >= 1) return null;
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + seed;
        const d = (110 + ((i * 53 + seed * 29) % 160)) * p;
        const s = 10 + ((i * 31) % 14);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.cos(a) * d,
              top: y + Math.sin(a) * d + 90 * p * p,
              width: s,
              height: s,
              borderRadius: i % 3 === 0 ? 3 : "50%",
              background: i % 4 === 0 ? MARKER : i % 4 === 1 ? RED : INK,
              opacity: 1 - p,
              transform: `rotate(${p * 300}deg)`,
            }}
          />
        );
      })}
    </>
  );
};

// ------------------------------------------------------------ RADIAL BURST (manga)
const RadialBurst: React.FC<{ p: number; color?: string }> = ({ p, color = RED }) => {
  if (p <= 0 || p >= 1) return null;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 14 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 15,
            height: 900,
            marginLeft: -7.5,
            background: `linear-gradient(to bottom, ${color} 0%, ${color} 22%, transparent 58%)`,
            transformOrigin: "50% 0%",
            transform: `rotate(${(i * 360) / 14 + 12}deg) scaleY(${0.25 + p * 1.1})`,
            opacity: (1 - p) * 0.32,
          }}
        />
      ))}
    </div>
  );
};

// ------------------------------------------------------------ SPEED LINE (whip)
const SpeedLines: React.FC<{ p: number; dir: number }> = ({ p, dir }) => {
  if (p <= 0.02) return null;
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: 9 }).map((_, i) => {
        const y = 120 + i * 205 + jitter(i) * 16;
        const w = 420 + ((i * 173) % 560);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: y,
              height: 10 + (i % 3) * 5,
              borderRadius: 8,
              background: i % 3 === 0 ? RED : INK,
              opacity: p * 0.5,
              left: dir < 0 ? 1080 - w * p : undefined,
              right: dir >= 0 ? 1080 - w * p : undefined,
              width: w,
            }}
          />
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------ EL YAZISI KUTU
const DoodleBox: React.FC<{ children: React.ReactNode; rotate?: number; p: number }> = ({
  children,
  rotate = -1,
  p,
}) => (
  <div
    style={{
      border: `6px solid ${INK}`,
      borderRadius: "255px 18px 225px 18px/18px 225px 18px 255px",
      padding: "58px 66px",
      background: "#fffef9",
      transform: `rotate(${rotate}deg) scale(${0.7 + 0.3 * p})`,
      boxShadow: `14px 18px 0 rgba(43,43,43,${0.14 * p})`,
    }}
  >
    {children}
  </div>
);

// ------------------------------------------------------------ İKON (3D spin-in)
const SpinIcon: React.FC<{ icon?: string; idx: number; start: number }> = ({ icon, idx, start }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 12, stiffness: 180, mass: 0.7 } });
  const C = icon ? ICONS[icon] : null;
  if (!C) return null;
  return (
    <div
      style={{
        border: `5px dashed ${MARKER}`,
        borderRadius: "50%",
        width: 168,
        height: 168,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 30,
        background: "#eaf3fb",
        transform: `rotate(${jitter(idx)}deg) scale(${0.4 + 0.6 * sp}) rotateY(${(1 - sp) * 320}deg)`,
        opacity: clamp01(sp * 1.6),
      }}
    >
      <C size={86} color={MARKER} />
    </div>
  );
};

// ================================================================ SAHNELER
const GroupView: React.FC<{ group: Group; idx: number }> = ({ group, idx }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - Math.round(group.start * FPS), fps, config: { damping: 13, stiffness: 200, mass: 0.6 } });
  const words = group.words.map((w, i) => (
    <SlamWord
      key={i}
      text={w}
      start={group.wordStarts[i] ?? group.start}
      idx={idx * 7 + i}
      size={group.style === "slam" ? 158 : group.accent?.includes(w) ? 128 : 96}
      color={group.accent?.includes(w) ? RED : INK}
      accent={group.accent?.includes(w)}
      burst={group.style === "slam"}
    />
  ));
  const accentBurstAt = (() => {
    if (!group.accent) return null;
    const i = group.words.findIndex((w) => group.accent!.includes(w));
    return i >= 0 ? group.wordStarts[i] ?? group.start : null;
  })();

  // slam: tam ekran patlama
  if (group.style === "slam") {
    const bp = accentBurstAt != null ? prog(t, accentBurstAt, 0.7, Easing.out(Easing.quad)) : 0;
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 60px" }}>
        <RadialBurst p={bp} />
        <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 92, color: MARKER, transform: `rotate(-2deg) translateX(${(1 - enter) * -160}px)` }}>
          bunu ödemek
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: "rotate(-1.5deg)" }}>{words.slice(2)}</div>
        <Burst start={(accentBurstAt ?? group.start) + 0.1} x={540} y={1120} seed={7} n={18} />
      </div>
    );
  }

  // quote: ev sahibinin iddiasi — kutu carpip acilir
  if (group.style === "quote") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 70px" }}>
        <div
          style={{
            fontFamily: "Caveat, cursive",
            fontWeight: 700,
            fontSize: 150,
            color: MARKER,
            lineHeight: 0.6,
            transform: `scale(${0.5 + 0.5 * enter}) rotate(-8deg)`,
          }}
        >
          &ldquo;
        </div>
        <DoodleBox rotate={1} p={enter}>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 44, color: MARKER, marginBottom: 8, textAlign: "center" }}>
            (ev sahibinin iddiası)
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>{words}</div>
        </DoodleBox>
      </div>
    );
  }

  // num12: dev sayac + halka cizimi
  if (group.style === "num12") {
    const n = Math.round(
      interpolate(t, [group.wordStarts[0] ?? group.start, (group.wordStarts[0] ?? group.start) + 0.6], [0, 12], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    );
    const ring = prog(t, (group.wordStarts[0] ?? group.start) + 0.25, 0.7);
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <div
            style={{
              fontFamily: "Caveat, cursive",
              fontWeight: 700,
              fontSize: 330,
              color: MARKER,
              lineHeight: 1,
              padding: "10px 76px",
              transform: `scale(${0.55 + 0.45 * enter}) rotate(-2deg)`,
            }}
          >
            {n}
          </div>
          {/* elle cizilmis halka (scaleX ile cizilir) */}
          <div
            style={{
              position: "absolute",
              inset: -22,
              border: `9px solid ${RED}`,
              borderRadius: "48% 52% 55% 45%/55% 45% 55% 45%",
              transform: `scale(${0.5 + 0.5 * ring}) rotate(${jitter(idx)}deg)`,
              opacity: ring,
            }}
          />
        </div>
        <Burst start={(group.wordStarts[0] ?? group.start) + 0.18} x={540} y={860} seed={2} n={12} />
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 900, marginTop: 30 }}>{words.slice(1)}</div>
      </div>
    );
  }

  // num5: 5 ve yil carpisir (karsilikli gelis + bulusma)
  if (group.style === "num5") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
          <div
            style={{
              fontFamily: "Caveat, cursive",
              fontWeight: 700,
              fontSize: 310,
              color: RED,
              lineHeight: 1,
              transform: `translateX(${(1 - enter) * -520}px) rotate(${(1 - enter) * -14}deg)`,
            }}
          >
            5
          </div>
          <div
            style={{
              fontFamily: "Caveat, cursive",
              fontWeight: 700,
              fontSize: 170,
              color: INK,
              transform: `translateX(${(1 - enter) * 520}px) rotate(${(1 - enter) * 12}deg)`,
            }}
          >
            yıl
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 860, marginTop: 26 }}>{words.slice(2)}</div>
        <Burst start={group.start + 0.32} x={540} y={820} seed={5} n={10} />
      </div>
    );
  }

  // coin: para + carpı cizimi
  if (group.style === "coin") {
    const slash = prog(t, group.start + 0.18, 0.4);
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative", display: "inline-block", marginBottom: 10 }}>
          <FaCoins size={170} color={MARKER} />
          <div style={{ position: "absolute", top: -16, left: -28, width: 230, height: 230 }}>
            <div style={{ position: "absolute", top: 96, left: -12, width: 250, height: 10, background: RED, borderRadius: 6, transform: `rotate(42deg) scaleX(${slash})`, transformOrigin: "center" }} />
            <div style={{ position: "absolute", top: 96, left: -12, width: 250, height: 10, background: RED, borderRadius: 6, transform: `rotate(-42deg) scaleX(${slash})`, transformOrigin: "center", transition: "none" }} />
          </div>
        </div>
        <Burst start={group.start + 0.2} x={540} y={760} seed={9} n={12} />
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 880 }}>{words}</div>
      </div>
    );
  }

  // yaz: KİRA dev damga
  if (group.style === "yaz") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 104, color: INK }}>
          <SlamWord text="Yorumlara" start={group.wordStarts[0]} idx={idx * 7} size={104} />
        </div>
        <div style={{ margin: "6px 0", position: "relative" }}>
          <span
            style={{
              display: "inline-block",
              border: `8px solid ${RED}`,
              borderRadius: "50%/48%",
              padding: "6px 64px",
              transform: `rotate(-2deg) scale(${0.5 + 0.5 * enter})`,
            }}
          >
            <SlamWord text="KİRA" start={group.wordStarts[1]} idx={idx * 7 + 1} size={190} color={RED} accent burst />
          </span>
        </div>
        <Burst start={group.wordStarts[1] + 0.1} x={540} y={1010} seed={11} n={16} />
        <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 104, color: INK }}>
          <SlamWord text="yaz," start={group.wordStarts[2]} idx={idx * 7 + 2} size={104} />
        </div>
      </div>
    );
  }

  // normal: ikon + kelimeler (kompozisyon indekse gore degisir)
  const side = idx % 3;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: side === 1 ? "row" : "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 40,
        padding: "0 80px",
        transform: `rotate(${jitter(idx) * 0.35}deg)`,
      }}
    >
      <SpinIcon icon={group.icon} idx={idx} start={group.start} />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 920 }}>{words}</div>
    </div>
  );
};

// ------------------------------------------------------------ END CARD
const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / FPS;
  const enter = spring({ frame: frame - Math.round(CTA_START * FPS), fps, config: { damping: 12, stiffness: 170, mass: 0.7 } });
  const btn = spring({ frame: frame - Math.round((CTA_START + 0.55) * FPS), fps, config: { damping: 9, stiffness: 240, mass: 0.55 } });
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, padding: "0 70px" }}>
      <div
        style={{
          fontFamily: "Caveat, cursive",
          fontWeight: 700,
          fontSize: 112,
          color: INK,
          textAlign: "center",
          transform: `rotate(-1.5deg) scale(${0.6 + 0.4 * enter})`,
        }}
      >
        Yorumlara{" "}
        <span style={{ color: RED, border: `6px solid ${RED}`, borderRadius: "50%/48%", padding: "0 34px", display: "inline-block" }}>KİRA</span>{" "}
        yaz
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 22, transform: `rotate(1deg) translateX(${(1 - enter) * 420}px)` }}>
        <FaArrowRight size={72} color={MARKER} />
        <div
          style={{
            border: `6px solid ${MARKER}`,
            borderRadius: "255px 18px 225px 18px/18px 225px 18px 255px",
            padding: "22px 56px",
            fontFamily: "Caveat, cursive",
            fontWeight: 700,
            fontSize: 74,
            color: MARKER,
            background: "#eaf3fb",
          }}
        >
          hesaplama + güvenli ödeme rehberi
        </div>
      </div>
      <div
        style={{
          background: RED,
          color: "#fff",
          fontFamily: "Caveat, cursive",
          fontWeight: 700,
          fontSize: 86,
          padding: "20px 70px",
          borderRadius: "255px 18px 225px 18px/18px 225px 18px 255px",
          opacity: t >= CTA_START + 0.55 ? 1 : 0,
          transform: `rotate(-1deg) scale(${0.3 + 0.7 * btn})`,
          boxShadow: "12px 16px 0 rgba(43,43,43,0.22)",
        }}
      >
        hemen gönder!
      </div>
      <Burst start={CTA_START + 0.6} x={540} y={1270} seed={13} n={18} />
    </div>
  );
};

// ================================================================ SES TASARIMI
const Sfx: React.FC = () => {
  const g = GROUPS;
  const at = (sec: number, src: string, vol: number) => (
    <Sequence key={`${src}-${sec}`} from={Math.round(sec * FPS)} durationInFrames={Math.round(2.2 * FPS)}>
      <Audio src={staticFile(src)} volume={vol} />
    </Sequence>
  );
  return (
    <AbsoluteFill>
      {/* zemin nabiz */}
      <Sequence from={0}>
        <Audio src={staticFile("sfx/beat.wav")} volume={0.12} />
      </Sequence>
      {/* sahne baslari: impact + whoosh */}
      {at(0.02, "sfx/impact.wav", 0.5)}
      {at(g[1].start, "sfx/whoosh.wav", 0.4)}
      {at(g[2].start, "sfx/whoosh.wav", 0.35)}
      {at(g[3].start, "sfx/whoosh.wav", 0.4)}
      {at(g[4].start, "sfx/whoosh.wav", 0.35)}
      {at(g[5].start - 1.1, "sfx/riser.wav", 0.45)}
      {at(g[5].start, "sfx/impact.wav", 0.62)} {/* slam */}
      {at(g[5].wordStarts[3], "sfx/pop.wav", 0.6)} {/* DEĞİLSİN */}
      {at(g[6].start, "sfx/gavel.wav", 0.55)}
      {at(g[7].start, "sfx/impact.wav", 0.5)} {/* 12 */}
      {at(g[8].start, "sfx/whoosh.wav", 0.42)}
      {at(g[10].start, "sfx/cash.wav", 0.55)} {/* tek kurus */}
      {at(g[11].start, "sfx/pop.wav", 0.5)} {/* KİRA */}
      {at(g[12].start, "sfx/whoosh.wav", 0.35)}
      {at(g[13].start, "sfx/whoosh.wav", 0.35)}
      {at(g[14].start, "sfx/whoosh.wav", 0.35)}
      {at(CTA_START, "sfx/impact.wav", 0.58)}
      {at(CTA_START + 0.55, "sfx/pop.wav", 0.55)}
    </AbsoluteFill>
  );
};

// ================================================================ ANA
export const CinematicBoard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  // vurgu darbesi tetigi (kamera sarsintisi icin)
  let hit = 0;
  let cur = -1;
  for (let i = 0; i < GROUPS.length; i++) if (t >= GROUPS[i].start - 0.02) cur = i;
  if (cur >= 0) {
    const g = GROUPS[cur];
    if (g.accent) {
      for (let i = 0; i < g.words.length; i++) {
        if (!g.accent.includes(g.words[i])) continue;
        const s = g.wordStarts[i] ?? g.start;
        if (t >= s && t < s + 0.4) hit = Math.max(hit, Math.exp(-(t - s) * 9));
      }
    }
    const u = t - g.start;
    if (u >= 0 && u < 0.28) hit = Math.max(hit, 0.75 * (1 - u / 0.28));
  }
  const cam = useCam(hit);

  // beat nabzi (120 BPM): arka plan hafif ziplama
  const pulse = 1 + 0.008 * Math.pow(Math.max(0, 1 - ((t * 2) % 1) * 4), 2);

  return (
    <AbsoluteFill style={{ background: PAPER, overflow: "hidden" }}>
      <Audio src={staticFile("ses.mp3")} />
      <Sfx />

      {/* parallax: nokta zemini (kameranin 0.35'i kadar kayar) */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${INK}22 3.5px, transparent 3.5px)`,
          backgroundSize: "72px 72px",
          transform: cam.transform.replace(/scale\([^)]+\)/, `scale(${pulse})`),
          opacity: 0.55,
        }}
      />

      {/* icerik katmani (kameranin tamami) */}
      <AbsoluteFill style={{ transform: cam.transform, filter: cam.blur > 0.4 ? `blur(${cam.blur}px)` : undefined }}>
        <Floaters />
        {/* paralar ucuyor — para anlari */}
        <FlyingMoney start={GROUPS[5].wordStarts[1]} n={12} seed={2} kind="wings" />
        <FlyingMoney start={GROUPS[10].wordStarts[1]} n={10} seed={5} kind="coin" />
        <FlyingMoney start={GROUPS[11].wordStarts[1]} n={10} seed={9} kind="mixed" />
        <FlyingMoney start={CTA_START + 0.55} n={12} seed={13} kind="mixed" />
        {cur >= 0 && t < CTA_START ? <GroupView group={GROUPS[cur]} idx={cur} /> : null}
        {t >= CTA_START ? <EndCard /> : null}
      </AbsoluteFill>

      {/* whip speed line (kameranin disinda, ekran uzerinde) */}
      <SpeedLines p={cam.whipP * 0.85} dir={cam.cur % 2 === 0 ? -1 : 1} />

      {/* tual cercevesi — nabizla nefes alir */}
      <AbsoluteFill style={{ border: "14px solid #f1efe4", margin: 10, pointerEvents: "none", transform: `scale(${pulse})` }} />
      <div
        style={{
          position: "absolute",
          top: 84,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Caveat, cursive",
          fontWeight: 700,
          fontSize: 58,
          color: MARKER,
          opacity: interpolate(t, [0.1, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        ✎ kira rehberi
      </div>
    </AbsoluteFill>
  );
};

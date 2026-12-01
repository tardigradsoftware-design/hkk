import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import {
  FaHouse,
  FaChartLine,
  FaPercent,
  FaXmark,
  FaGavel,
  FaCoins,
  FaScaleBalanced,
  FaCommentDots,
  FaPaperPlane,
  FaCalculator,
  FaShieldHalved,
} from "react-icons/fa6";
import { CTA_START, FPS, Group, GROUPS } from "../data";

// ===========================================================================
// MOTION LANGUAGE (motion-art-direction) — tek spec, her yerde ayni
// Kisilik: Energetic (kinetic-sharp) — 100-250ms birim, ease-out-expo, sinirli overshoot
// Easing ailesi: giris cubic-bezier(0.16,1,0.3,1) | cikis cubic-bezier(0.7,0,0.84,0)
// Gecis ailesi: kesme (hard cut) + mask reveal; yalniz bolum sinirlarinda whip
// ===========================================================================
const EASE_INTO = Easing.bezier(0.16, 1, 0.3, 1); // ease-out-expo
const EASE_OUTOF = Easing.bezier(0.7, 0, 0.84, 0); // ease-in-expo
const EASE_OVER = Easing.bezier(0.34, 1.56, 0.64, 1); // sinirli overshoot (yalniz kahraman)

const prog = (t: number, start: number, dur: number, easing = EASE_INTO) =>
  interpolate(t, [start, start + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

const INK = "#1e293b";
const BLUE = "#2563eb";
const RED = "#ef4444";
const MINT = "#10b981";
const PEACH = "#fb923c";
const VIOLET = "#8b5cf6";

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
const PASTELS = ["#dbeafe", "#d1fae5", "#ffe4d6", "#ede9fe", "#fef3c7", "#fce7f3"];

// --------------------------------------------------- kahraman anlar (climax haritasi)
const slamG = GROUPS.find((g) => g.style === "slam");
const HITS = [
  ...GROUPS.filter((g) => ["slam", "num12", "num5", "coin", "yaz"].includes(g.style)).map((g) => ({
    at: g.start,
    power: 1,
  })),
  ...(slamG
    ? [
        { at: slamG.wordStarts[2], power: 1.1 }, // ZORUNDA
        { at: slamG.wordStarts[3], power: 1.35 }, // DEĞİLSİN = climax
      ]
    : []),
  { at: CTA_START, power: 1.2 },
];
const lastHit = (t: number) => {
  let h = { at: -10, power: 0 };
  for (const x of HITS) if (x.at <= t && x.at > h.at) h = x;
  return h;
};

const Sfx: React.FC<{ src: string; at: number; vol: number }> = ({ src, at, vol }) => (
  <Sequence from={Math.max(0, Math.round(at * FPS))} durationInFrames={Math.round(2.2 * FPS)}>
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);

// --------------------------------------------------- mask reveal kelime (kinetic-typography)
const Word: React.FC<{
  text: string;
  start: number;
  color?: string;
  size?: number;
  hero?: boolean;
}> = ({ text, start, color = INK, size = 62, hero }) => {
  const t = useCurrentFrame() / FPS;
  const p = prog(t, start, 0.42); // 420ms — hero boyut kelimeler
  const settle = hero ? prog(t, start + 0.28, 0.45, EASE_OVER) : p; // follow-through overshoot
  return (
    <span
      style={{
        display: "inline-block",
        overflow: "hidden",
        verticalAlign: "bottom",
        paddingBottom: size * 0.12,
        margin: "0 8px",
      }}
    >
      <span
        style={{
          display: "inline-block",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.12,
          letterSpacing: "-0.02em",
          color,
          transform: `translateY(${(1 - p) * 112}%) scale(${hero ? 1 + 0.1 * (1 - settle) : 1})`,
        }}
      >
        {text}
      </span>
    </span>
  );
};

// kahraman on-hamlesi: 100ms kuculme -> overshoot ile yerine oturma
const anticipScale = (t: number, at: number) => {
  const pre = interpolate(t, [at - 0.1, at], [1, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pop = interpolate(t, [at, at + 0.4], [1.12, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OVER,
  });
  return t < at ? pre : pop;
};

const IconBubble: React.FC<{ icon: string; idx: number; at: number }> = ({ icon, idx, at }) => {
  const t = useCurrentFrame() / FPS;
  const p = prog(t, at, 0.45);
  const C = ICONS[icon];
  if (!C) return null;
  return (
    <div
      style={{
        width: 170,
        height: 170,
        borderRadius: "50%",
        background: PASTELS[idx % PASTELS.length],
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 34,
        opacity: p,
        // destek katmani: kahramandan 60ms gec oturur (follow-through)
        transform: `scale(${interpolate(p, [0, 1], [0.85, 1])}) translateY(${(1 - p) * 14}px)`,
        boxShadow: `0 18px 40px rgba(30,41,59,${0.16 * p})`,
      }}
    >
      <C size={86} color={BLUE} />
    </div>
  );
};

// --------------------------------------------------- sahne
const Stage: React.FC<{ group: Group; idx: number }> = ({ group, idx }) => {
  const t = useCurrentFrame() / FPS;
  const gs = group.start;
  const p = prog(t, gs, 0.4); // panel girisi 400ms (200-400ms kurali)
  const words = group.words.map((w, i) => (
    <Word
      key={i}
      text={w}
      start={group.wordStarts[i]}
      color={group.accent?.includes(w) ? RED : INK}
      hero={group.style === "slam"}
    />
  ));
  const counter = (target: number) =>
    Math.round(interpolate(t, [gs + 0.05, gs + 0.55], [0, target], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_INTO }));

  const cardStyle: React.CSSProperties = {
    background: "#fff",
    borderRadius: 48,
    padding: "70px 70px",
    boxShadow: `0 30px 60px rgba(30,41,59,${0.12 * p})`,
    textAlign: "center",
    opacity: p,
    transform: `translateY(${(1 - p) * 42}px) scale(${(0.97 + 0.03 * p) * (group.style === "slam" ? anticipScale(t, gs + 0.96) : 1)})`,
  };

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 300,
        bottom: 300,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {group.style === "num12" || group.style === "num5" ? (
        <div style={cardStyle}>
          <div
            style={{
              fontFamily: "Poppins, sans-serif",
              fontWeight: 800,
              fontSize: group.style === "num12" ? 300 : 260,
              color: group.style === "num12" ? BLUE : VIOLET,
              lineHeight: 1,
              letterSpacing: "-0.02em",
              transform: `scale(${anticipScale(t, gs + 0.35)})`,
            }}
          >
            {group.style === "num12" ? counter(12) : `${counter(5)} YIL`}
          </div>
          {/* destek: etiket 80ms gec oturur */}
          <div
            style={{
              background: group.style === "num12" ? BLUE : VIOLET,
              color: "#fff",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              fontSize: 36,
              letterSpacing: 1,
              padding: "12px 30px",
              borderRadius: 999,
              marginTop: 26,
              display: "inline-block",
              opacity: prog(t, gs + 0.55, 0.35),
              transform: `translateY(${(1 - prog(t, gs + 0.55, 0.35)) * 16}px)`,
            }}
          >
            {group.style === "num12" ? "AYLIK TÜFE ORTALAMASI" : "DOLMADAN"}
          </div>
        </div>
      ) : group.style === "slam" ? (
        <div
          style={{
            ...cardStyle,
            background: "#fef2f2",
            border: `4px solid ${RED}`,
            boxShadow: `0 24px 50px rgba(239,68,68,${0.18 * p})`,
          }}
        >
          <div
            style={{
              width: 120,
              height: 120,
              borderRadius: "50%",
              background: RED,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 28px",
              opacity: prog(t, gs + 0.15, 0.3),
            }}
          >
            <FaXmark size={70} color="#fff" />
          </div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 66, color: INK, marginBottom: 12 }}>
            bunu ödemek
          </div>
          <div>
            <Word text="ZORUNDA" start={group.wordStarts[2]} color={RED} size={116} hero />
          </div>
          <div>
            <Word text="DEĞİLSİN!" start={group.wordStarts[3]} color={RED} size={116} hero />
            {/* follow-through: sarı vurgu 80ms sonra soldan acilir */}
            <div
              style={{
                width: 560,
                height: 42,
                background: "#fde047",
                margin: "-30px auto 0",
                borderRadius: 6,
                transform: "rotate(-1.2deg)",
                clipPath: `inset(0 ${100 - 100 * prog(t, group.wordStarts[3] + 0.08, 0.32)}% 0 0)`,
              }}
            />
          </div>
        </div>
      ) : group.style === "quote" ? (
        <div style={cardStyle}>
          <div
            style={{
              position: "absolute",
              top: -46,
              left: 50,
              width: 92,
              height: 92,
              borderRadius: "50%",
              background: BLUE,
              color: "#fff",
              fontFamily: "Georgia, serif",
              fontSize: 90,
              lineHeight: 1.25,
              textAlign: "center",
              opacity: prog(t, gs + 0.1, 0.3),
            }}
          >
            “
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>{words}</div>
          <div
            style={{
              background: PEACH,
              color: "#fff",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              fontSize: 36,
              letterSpacing: 1,
              padding: "12px 30px",
              borderRadius: 999,
              marginTop: 26,
              display: "inline-block",
              opacity: prog(t, gs + 0.5, 0.35),
              transform: `translateY(${(1 - prog(t, gs + 0.5, 0.35)) * 14}px)`,
            }}
          >
            EV SAHİBİ İDDİASI
          </div>
        </div>
      ) : group.style === "coin" ? (
        <div style={cardStyle}>
          <div style={{ marginBottom: 20, position: "relative", display: "inline-block", opacity: prog(t, gs + 0.1, 0.3) }}>
            <FaCoins size={150} color="#f59e0b" />
            <div style={{ position: "absolute", top: -12, left: -26, transform: `scale(${anticipScale(t, gs + 0.5)})` }}>
              <FaXmark size={190} color={RED} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap" }}>{words}</div>
        </div>
      ) : group.style === "yaz" ? (
        <div style={{ ...cardStyle, background: "#ecfdf5", border: `4px solid ${MINT}` }}>
          <IconBubble icon="comment" idx={1} at={gs + 0.08} />
          <div>
            <Word text="Yorumlara" start={group.wordStarts[0]} size={72} />
          </div>
          <div style={{ margin: "18px 0" }}>
            <span
              style={{
                display: "inline-block",
                background: MINT,
                padding: "12px 60px",
                borderRadius: 999,
                transform: `scale(${anticipScale(t, group.wordStarts[1])})`,
              }}
            >
              <Word text="KİRA" start={group.wordStarts[1]} color="#fff" size={150} hero />
            </span>
          </div>
          <div>
            <Word text="yaz," start={group.wordStarts[2]} size={72} />
          </div>
        </div>
      ) : (
        <>
          {group.icon ? <IconBubble icon={group.icon} idx={idx} at={gs + 0.05} /> : null}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 900 }}>{words}</div>
        </>
      )}
    </div>
  );
};

// --------------------------------------------------- CTA (Resolve) + konfeti (texture)
const CONFETTI = Array.from({ length: 30 }, (_, i) => ({
  x: (i * 137) % 1080,
  phase: ((i * 0.37) % 1) * 1.6,
  rot: 40 + ((i * 53) % 80),
  size: 16 + ((i * 29) % 22),
  color: [RED, BLUE, MINT, "#f59e0b", VIOLET, "#ffd43b"][i % 6],
}));

const EndCard: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = prog(t, CTA_START, 0.5); // hero panel: 500ms
  const btn = prog(t, CTA_START + 0.9, 0.45, EASE_OVER);
  return (
    <>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        {CONFETTI.map((c, i) => {
          const dt = t - CTA_START + c.phase;
          if (dt < 0) return null;
          const y = -60 + ((dt * 520 + i * 90) % 2100);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: c.x,
                top: y,
                width: c.size,
                height: c.size * 1.6,
                background: c.color,
                borderRadius: 4,
                transform: `rotate(${t * c.rot}deg)`,
                opacity: 0.9,
              }}
            />
          );
        })}
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          top: 380,
          bottom: 380,
          background: "linear-gradient(160deg,#2563eb,#7c3aed)",
          borderRadius: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 30,
          opacity: p,
          transform: `translateY(${(1 - p) * 160}px)`,
          boxShadow: `0 40px 80px rgba(37,99,235,${0.35 * p})`,
        }}
      >
        <FaCommentDots size={100} color="#fff" />
        <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 88, color: "#fff", textAlign: "center", lineHeight: 1.15 }}>
          YORUMLARA<br />
          <span style={{ background: "#fde047", color: INK, padding: "4px 36px", borderRadius: 24, display: "inline-block", transform: `scale(${anticipScale(t, CTA_START + 0.5)})` }}>KİRA</span> YAZ
        </div>
        <div
          style={{
            fontFamily: "Poppins, sans-serif",
            fontWeight: 400,
            fontSize: 40,
            color: "#e0e7ff",
            textAlign: "center",
            opacity: prog(t, CTA_START + 0.65, 0.4),
          }}
        >
          Hesaplama + güvenli ödeme rehberi
        </div>
        <div
          style={{
            background: "#fff",
            color: BLUE,
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            fontSize: 58,
            padding: "24px 60px",
            borderRadius: 999,
            opacity: btn,
            transform: `scale(${interpolate(btn, [0, 1], [0.9, 1])})`,
          }}
        >
          HEMEN GÖNDER
        </div>
      </div>
    </>
  );
};

// --------------------------------------------------- ana video
export const MinimalFlat: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let cur = -1;
  for (let i = 0; i < GROUPS.length; i++) if (t >= GROUPS[i].start - 0.05) cur = i;

  const hit = lastHit(t);
  const dt = t - hit.at;
  const dec = dt < 0 ? 0 : Math.exp(-dt * 7);
  // sarsinti: yalniz gercek kahraman anlarda (restraint)
  const shakeAmp = hit.power >= 1 ? 10 * hit.power : 0;
  const sx = Math.sin(dt * 58) * shakeAmp * dec;
  const sy = Math.cos(dt * 49) * shakeAmp * 0.7 * dec;
  const rot = Math.sin(dt * 32) * 0.9 * hit.power * (hit.power >= 1 ? dec : 0);
  const punch = 1 + 0.045 * hit.power * (hit.power >= 1 ? dec : 0);
  const flash = 0.75 * hit.power * (dt >= 0 ? Math.exp(-dt * 18) : 0) * (hit.power >= 0.9 ? 1 : 0);
  const redVig = (slamG && cur === GROUPS.indexOf(slamG) ? 0.22 : 0) + (hit.power >= 1 ? 0.3 * hit.power * dec * 0.6 : 0);

  // whip: yalniz bolum sinirlarinda (transition family)
  const SECTION_STARTS = [0, 6, 8, 11].map((i) => (GROUPS[i] ? GROUPS[i].start : 99));
  let whip = 0;
  for (const s of SECTION_STARTS) if (t >= s && t < s + 0.2) whip = 1 - (t - s) / 0.2;

  // texture: yavas ken burns + ambient (hic durmayan ama rahatsiz etmeyen hareket)
  const kb = 1 + 0.008 * Math.sin(t * 0.35) + 0.012 * (t / 25);

  return (
    <AbsoluteFill style={{ background: "#f8fafc", overflow: "hidden" }}>
      <Audio src={staticFile("ses.mp3")} volume={1} />

      {/* ---- SES: az ve anlamlı (beat-sync: kahraman anlara oturur) ---- */}
      <Sfx src="sfx/whoosh.wav" at={0} vol={0.16} />
      <Sfx src="sfx/whoosh.wav" at={GROUPS[6].start} vol={0.14} />
      <Sfx src="sfx/whoosh.wav" at={GROUPS[8].start} vol={0.14} />
      <Sfx src="sfx/whoosh.wav" at={GROUPS[11].start} vol={0.14} />
      {slamG ? (
        <>
          <Sfx src="sfx/gavel.wav" at={slamG.start} vol={0.3} />
          <Sfx src="sfx/impact.wav" at={slamG.wordStarts[2]} vol={0.38} />
          <Sfx src="sfx/impact.wav" at={slamG.wordStarts[3]} vol={0.45} />
        </>
      ) : null}
      <Sfx src="sfx/impact.wav" at={GROUPS.find((g) => g.style === "num12")!.start} vol={0.34} />
      <Sfx src="sfx/impact.wav" at={GROUPS.find((g) => g.style === "num5")!.start} vol={0.34} />
      <Sfx src="sfx/cash.wav" at={GROUPS.find((g) => g.style === "coin")!.start} vol={0.28} />
      <Sfx src="sfx/pop.wav" at={GROUPS.find((g) => g.style === "yaz")!.wordStarts[1]} vol={0.32} />
      <Sfx src="sfx/riser.wav" at={Math.max(0, CTA_START - 1.1)} vol={0.2} />
      <Sfx src="sfx/impact.wav" at={CTA_START} vol={0.42} />
      <Sfx src="sfx/pop.wav" at={CTA_START + 0.9} vol={0.28} />

      {/* ---- KAMERA: punch + sarsinti + yavas zoom ---- */}
      <AbsoluteFill
        style={{
          transform: `translate(${sx}px, ${sy}px) rotate(${rot}deg) scale(${punch * kb})`,
          filter: whip > 0 ? `blur(${whip * 7}px)` : "none",
        }}
      >
        {/* texture: yavas parallax (dusuk kontrast, hic dikkat istemez) */}
        <div style={{ position: "absolute", top: 160 + Math.sin(t * 0.22) * 18, left: -130 + Math.sin(t * 0.17) * 14, width: 430, height: 430, borderRadius: "50%", background: "#dbeafe", opacity: 0.65 }} />
        <div style={{ position: "absolute", bottom: 210 + Math.cos(t * 0.19) * 20, right: -150 + Math.cos(t * 0.15) * 16, width: 490, height: 490, borderRadius: "50%", background: "#d1fae5", opacity: 0.6 }} />
        <div style={{ position: "absolute", top: "42%", left: "74%", width: 110, height: 110, borderRadius: 30, background: "#fce7f3", transform: `translateY(${Math.sin(t * 0.4) * 14}px) rotate(${Math.sin(t * 0.25) * 6}deg)`, opacity: 0.8 }} />

        {/* ust marka (anchor — sabit ama nefes alir) */}
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: 16,
            alignItems: "center",
            opacity: prog(t, 0.15, 0.5),
          }}
        >
          <div style={{ width: 22, height: 22, borderRadius: "50%", background: MINT, transform: `scale(${1 + 0.1 * Math.sin(t * 1.4)})` }} />
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 42, color: INK, letterSpacing: 1 }}>
            KİRA REHBERİ
          </div>
        </div>

        {/* alt enerji cubugu (ambient) */}
        <div style={{ position: "absolute", bottom: 64, left: 80, right: 80, height: 14, borderRadius: 7, overflow: "hidden", background: "#e2e8f0" }}>
          <div
            style={{
              width: "220%",
              height: "100%",
              background: `repeating-linear-gradient(115deg, ${BLUE} 0 46px, ${VIOLET} 46px 92px, ${MINT} 92px 138px)`,
              transform: `translateX(${-(t * 90) % 1180}px)`,
              opacity: 0.85,
            }}
          />
        </div>

        {t < CTA_START && cur >= 0 ? <Stage group={GROUPS[cur]} idx={cur} /> : null}
        {t >= CTA_START ? <EndCard /> : null}
      </AbsoluteFill>

      {/* flaş — yalniz climax vuruşlarinda */}
      <AbsoluteFill style={{ background: "#fff", opacity: Math.min(0.8, flash), pointerEvents: "none" }} />
      <AbsoluteFill
        style={{
          background: "radial-gradient(circle at 50% 50%, transparent 55%, rgba(210,31,38,0.5) 100%)",
          opacity: Math.min(0.55, redVig),
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

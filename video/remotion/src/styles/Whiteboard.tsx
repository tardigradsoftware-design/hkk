import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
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

const INK = "#2b2b2b";
const MARKER = "#1d4e89";
const RED = "#e63946";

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

// deterministik ufak donus
const tilt = (i: number) => ((i * 37) % 7) - 3;

const Pop: React.FC<{
  text: string;
  start: number;
  idx: number;
  color?: string;
  size?: number;
  underline?: boolean;
}> = ({ text, start, idx, color = INK, size = 84, underline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - start * FPS, fps, config: { damping: 14, stiffness: 190, mass: 0.5 } });
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "Caveat, cursive",
        fontWeight: 700,
        fontSize: size,
        color,
        opacity: p,
        transform: `rotate(${tilt(idx)}deg) scale(${1.18 - 0.18 * p})`,
        margin: "0 12px",
        borderBottom: underline ? `6px solid ${RED}` : "none",
      }}
    >
      {text}
    </span>
  );
};

const DoodleBox: React.FC<{ children: React.ReactNode; rotate?: number }> = ({ children, rotate = -1 }) => (
  <div
    style={{
      border: `5px solid ${INK}`,
      borderRadius: "255px 18px 225px 18px/18px 225px 18px 255px",
      padding: "60px 70px",
      background: "#fffef9",
      transform: `rotate(${rotate}deg)`,
    }}
  >
    {children}
  </div>
);

const Stage: React.FC<{ group: Group; idx: number }> = ({ group, idx }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const enter = interpolate(t, [group.start, group.start + 0.18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const words = group.words.map((w, i) => (
    <Pop key={i} text={w} start={group.wordStarts[i]} idx={idx * 7 + i} underline={group.accent?.includes(w)} />
  ));
  const C = group.icon ? ICONS[group.icon] : null;

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 320,
        bottom: 320,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: enter,
      }}
    >
      {C ? (
        <div
          style={{
            border: `4px dashed ${MARKER}`,
            borderRadius: "50%",
            width: 180,
            height: 180,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 36,
            transform: `rotate(${tilt(idx)}deg)`,
          }}
        >
          <C size={92} color={MARKER} />
        </div>
      ) : null}

      {group.style === "slam" ? (
        <DoodleBox rotate={-1.5}>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 70, color: INK, textAlign: "center" }}>
            bunu ödemek
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Pop text="ZORUNDA" start={group.wordStarts[2]} idx={idx * 7 + 2} color={RED} size={130} />
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <span style={{ border: `5px solid ${RED}`, borderRadius: "50%/45%", padding: "6px 40px" }}>
              <Pop text="DEĞİLSİN!" start={group.wordStarts[3]} idx={idx * 7 + 3} color={RED} size={130} />
            </span>
          </div>
        </DoodleBox>
      ) : group.style === "quote" ? (
        <DoodleBox rotate={1}>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 46, color: MARKER, marginBottom: 10, textAlign: "center" }}>
            (ev sahibinin iddiası)
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>{words}</div>
        </DoodleBox>
      ) : group.style === "num12" ? (
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: "Caveat, cursive",
              fontWeight: 700,
              fontSize: 320,
              color: MARKER,
              lineHeight: 1,
              border: `6px dashed ${RED}`,
              borderRadius: "48% 52% 55% 45%/55% 45% 55% 45%",
              padding: "10px 70px",
              display: "inline-block",
              transform: `rotate(-2deg) scale(${1.2 - 0.2 * enter})`,
            }}
          >
            12
          </div>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 72, color: INK, marginTop: 24 }}>
            aylık TÜFE ortalaması
          </div>
        </div>
      ) : group.style === "num5" ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 300, color: RED, lineHeight: 1, transform: `rotate(-3deg) scale(${1.25 - 0.25 * enter})` }}>
            5 yıl
          </div>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 84, color: INK, marginTop: 10 }}>
            dolmadan
          </div>
        </div>
      ) : group.style === "coin" ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ position: "relative", display: "inline-block", marginBottom: 16 }}>
            <FaCoins size={160} color={MARKER} />
            <div style={{ position: "absolute", top: -18, left: -30, width: 220, height: 220 }}>
              <div style={{ position: "absolute", top: 50, left: 0, width: 210, height: 8, background: RED, transform: "rotate(42deg)" }} />
              <div style={{ position: "absolute", top: 50, left: 0, width: 210, height: 8, background: RED, transform: "rotate(-42deg)" }} />
            </div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>{words}</div>
        </div>
      ) : group.style === "yaz" ? (
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 88, color: INK }}>
            <Pop text="Yorumlara" start={group.wordStarts[0]} idx={idx * 7} size={88} />
          </div>
          <div style={{ margin: "10px 0" }}>
            <span style={{ display: "inline-block", border: `6px solid ${RED}`, borderRadius: "50%/48%", padding: "8px 60px", transform: "rotate(-2deg)" }}>
              <Pop text="KİRA" start={group.wordStarts[1]} idx={idx * 7 + 1} color={RED} size={170} />
            </span>
          </div>
          <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 88, color: INK }}>
            <Pop text="yaz," start={group.wordStarts[2]} idx={idx * 7 + 2} size={88} />
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 920 }}>{words}</div>
      )}
    </div>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = interpolate(t, [CTA_START, CTA_START + 0.28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        top: 420,
        bottom: 420,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 34,
        opacity: p,
      }}
    >
      <div style={{ fontFamily: "Caveat, cursive", fontWeight: 700, fontSize: 110, color: INK, textAlign: "center", transform: "rotate(-1.5deg)" }}>
        Yorumlara <span style={{ color: RED, border: `5px solid ${RED}`, borderRadius: "50%/48%", padding: "0 34px" }}>KİRA</span> yaz
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 20, transform: "rotate(1deg)" }}>
        <FaArrowRight size={70} color={MARKER} />
        <div
          style={{
            border: `6px solid ${MARKER}`,
            borderRadius: "255px 18px 225px 18px/18px 225px 18px 255px",
            padding: "22px 56px",
            fontFamily: "Caveat, cursive",
            fontWeight: 700,
            fontSize: 72,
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
          fontSize: 78,
          padding: "20px 66px",
          borderRadius: "255px 18px 225px 18px/18px 225px 18px 255px",
          transform: `rotate(-1deg) scale(${1 + 0.03 * Math.sin(t * 6)})`,
        }}
      >
        hemen gönder!
      </div>
    </div>
  );
};

export const Whiteboard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let cur = -1;
  for (let i = 0; i < GROUPS.length; i++) if (t >= GROUPS[i].start - 0.05) cur = i;
  return (
    <AbsoluteFill style={{ background: "#fdfdf7" }}>
      <Audio src={staticFile("ses.mp3")} />
      <AbsoluteFill style={{ border: "14px solid #f1efe4", margin: 10, pointerEvents: "none" }} />
      <div
        style={{
          position: "absolute",
          top: 90,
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
      {t < CTA_START && cur >= 0 ? <Stage group={GROUPS[cur]} idx={cur} /> : null}
      {t >= CTA_START ? <EndCard /> : null}
    </AbsoluteFill>
  );
};

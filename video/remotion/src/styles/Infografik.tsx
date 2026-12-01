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
  FaXmark,
  FaGavel,
  FaCoins,
  FaScaleBalanced,
  FaCommentDots,
  FaPaperPlane,
  FaCalculator,
  FaShieldHalved,
  FaArrowTrendUp,
} from "react-icons/fa6";
import { CTA_START, FPS, Group, GROUPS } from "../data";

const NAVY = "#102a43";
const RED = "#d21f26";
const GRAY = "#486581";
const BG = "#eef2f7";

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

const Pop: React.FC<{
  text: string;
  start: number;
  accent?: boolean;
  size?: number;
  color?: string;
}> = ({ text, start, accent, size = 58, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - start * FPS, fps, config: { damping: 14, stiffness: 200, mass: 0.5 } });
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "Poppins, sans-serif",
        fontWeight: 600,
        fontSize: size,
        color: color ?? (accent ? RED : NAVY),
        opacity: p,
        transform: `translateY(${(1 - p) * 24}px) scale(${1.18 - 0.18 * p})`,
        margin: "0 9px",
        borderBottom: accent ? `6px solid ${RED}` : "none",
      }}
    >
      {text}
    </span>
  );
};

const Card: React.FC<{ children: React.ReactNode; accent?: boolean }> = ({ children, accent }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 36,
      padding: "64px 60px",
      boxShadow: "0 22px 48px rgba(16,42,67,0.12)",
      borderLeft: accent ? `12px solid ${RED}` : "none",
      textAlign: "center",
    }}
  >
    {children}
  </div>
);

const Label: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = GRAY }) => (
  <div
    style={{
      fontFamily: "Oswald, sans-serif",
      fontWeight: 500,
      fontSize: 34,
      letterSpacing: 4,
      color,
      marginTop: 22,
    }}
  >
    {children}
  </div>
);

const Stage: React.FC<{ group: Group; idx: number }> = ({ group, idx }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const enter = interpolate(t, [group.start, group.start + 0.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const words = group.words.map((w, i) => (
    <Pop key={i} text={w} start={group.wordStarts[i]} accent={group.accent?.includes(w)} />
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
      {group.style === "num12" ? (
        <Card accent>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40 }}>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 300, color: NAVY, lineHeight: 1, transform: `scale(${1.22 - 0.22 * enter})` }}>
              12
            </div>
            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: "50%",
                background: `conic-gradient(${RED} 0 30%, ${NAVY} 30% 62%, #829ab1 62% 85%, #d9e2ec 85% 100%)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 130, height: 130, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FaChartLine size={62} color={RED} />
              </div>
            </div>
          </div>
          <Label>AYLIK TÜFE ORTALAMASI</Label>
        </Card>
      ) : group.style === "num5" ? (
        <Card accent>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 300, color: RED, lineHeight: 1, transform: `scale(${1.25 - 0.25 * enter})` }}>5</div>
            <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 130, color: NAVY }}>YIL</div>
          </div>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 26 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} style={{ width: 110, height: 26, borderRadius: 13, background: i < Math.round(enter * 5) ? RED : "#d9e2ec" }} />
            ))}
          </div>
          <Label>DOLMADAN</Label>
        </Card>
      ) : group.style === "slam" ? (
        <div
          style={{
            background: RED,
            borderRadius: 36,
            padding: "70px 60px",
            textAlign: "center",
            width: "100%",
            boxShadow: "0 26px 55px rgba(210,31,38,0.35)",
          }}
        >
          <div style={{ width: 110, height: 110, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 26px" }}>
            <FaXmark size={66} color={RED} />
          </div>
          <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 58, color: "#ffd7d9" }}>bunu ödemek</div>
          <div>
            <Pop text="ZORUNDA" start={group.wordStarts[2]} size={108} color="#ffd43b" />
            <Pop text="DEĞİLSİN!" start={group.wordStarts[3]} size={108} color="#fff" />
          </div>
        </div>
      ) : group.style === "quote" ? (
        <Card accent>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18, marginBottom: 18 }}>
            <FaPercent size={54} color={RED} />
            <div style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600, fontSize: 38, letterSpacing: 3, color: RED }}>EV SAHİBİ İDDİASI</div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>{words}</div>
        </Card>
      ) : group.style === "coin" ? (
        <Card accent>
          <div style={{ position: "relative", display: "inline-block", marginBottom: 12 }}>
            <FaCoins size={140} color="#c9962a" />
            <div style={{ position: "absolute", top: -14, left: -22 }}><FaXmark size={180} color={RED} /></div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>{words}</div>
          <Label color={RED}>YASAL SINIR</Label>
        </Card>
      ) : group.style === "yaz" ? (
        <Card accent>
          <div style={{ display: "flex", justifyContent: "center", gap: 18, marginBottom: 20 }}>
            <FaCommentDots size={62} color={NAVY} />
            <FaPaperPlane size={62} color={RED} />
          </div>
          <div><Pop text="Yorumlara" start={group.wordStarts[0]} size={64} /></div>
          <div style={{ margin: "16px 0" }}>
            <span style={{ display: "inline-block", background: NAVY, padding: "10px 56px", borderRadius: 18, transform: `scale(${1.18 - 0.18 * enter})` }}>
              <Pop text="KİRA" start={group.wordStarts[1]} size={150} />
            </span>
          </div>
          <div><Pop text="yaz," start={group.wordStarts[2]} size={64} /></div>
        </Card>
      ) : (
        <Card>
          {C ? (
            <div style={{ width: 140, height: 140, borderRadius: 28, background: BG, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 28px" }}>
              <C size={72} color={NAVY} />
            </div>
          ) : null}
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 860 }}>{words}</div>
        </Card>
      )}
    </div>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = interpolate(t, [CTA_START, CTA_START + 0.28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const btn = interpolate(t, [CTA_START + 0.9, CTA_START + 1.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 380,
        bottom: 380,
        background: NAVY,
        borderRadius: 44,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        opacity: p,
        transform: `translateY(${(1 - p) * 150}px)`,
        boxShadow: "0 36px 70px rgba(16,42,67,0.4)",
      }}
    >
      <FaCommentDots size={88} color="#829ab1" />
      <div style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 82, color: "#fff", textAlign: "center", lineHeight: 1.2 }}>
        YORUMLARA <span style={{ color: NAVY, background: "#ffd43b", padding: "2px 28px", borderRadius: 14 }}>KİRA</span> YAZ
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        {["HESAPLAMA", "GÜVENLİ ÖDEME"].map((x) => (
          <div key={x} style={{ background: "#243b53", color: "#bcccdc", fontFamily: "Oswald, sans-serif", fontSize: 30, letterSpacing: 3, padding: "12px 26px", borderRadius: 999 }}>{x}</div>
        ))}
      </div>
      <div
        style={{
          background: RED,
          color: "#fff",
          fontFamily: "Poppins, sans-serif",
          fontWeight: 700,
          fontSize: 56,
          padding: "22px 58px",
          borderRadius: 999,
          opacity: btn,
          transform: `scale(${btn * (1 + 0.03 * Math.sin(t * 6))})`,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        HEMEN GÖNDER <FaArrowTrendUp size={52} color="#fff" />
      </div>
    </div>
  );
};

export const Infografik: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let cur = -1;
  for (let i = 0; i < GROUPS.length; i++) if (t >= GROUPS[i].start - 0.05) cur = i;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Audio src={staticFile("ses.mp3")} />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 200,
          background: NAVY,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 70px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 24, height: 24, borderRadius: "50%", background: RED }} />
          <div style={{ fontFamily: "Oswald, sans-serif", fontWeight: 600, fontSize: 46, color: "#fff", letterSpacing: 4 }}>KİRA VERİLERİ</div>
        </div>
        <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 32, color: "#829ab1", letterSpacing: 3 }}>VERİ ODAKLI</div>
      </div>
      {t < CTA_START && cur >= 0 ? <Stage group={GROUPS[cur]} idx={cur} /> : null}
      {t >= CTA_START ? <EndCard /> : null}
    </AbsoluteFill>
  );
};

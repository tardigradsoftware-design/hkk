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
  FaBolt,
  FaCalculator,
  FaShieldHalved,
} from "react-icons/fa6";
import { CTA_START, FPS, Group, GROUPS } from "./data";

const INK = "#141414";
const RED = "#d21f26";
const YELLOW = "#ffd43b";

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

const TICKER =
  "YASAL ZAM TAVANI = 12 AYLIK TÜFE ORTALAMASI  •  5 YIL KURALI  •  FAZLASINI ÖDEMEK ZORUNDA DEĞİLSİN  •  YORUMLARA KİRA YAZ  •  GÜVENLİ ÖDEME REHBERİ  •  ";

const MARKS: Record<number, string> = { 0: "ZAM?", 1: "TAVAN", 2: "SINIR", 3: "KİRA!" };

const HL: React.FC<{ children: React.ReactNode; rotate?: number }> = ({
  children,
  rotate = -1.2,
}) => (
  <span
    style={{
      background: YELLOW,
      padding: "0 18px",
      display: "inline-block",
      transform: `rotate(${rotate}deg)`,
      boxShadow: `6px 6px 0 ${INK}`,
    }}
  >
    {children}
  </span>
);

const Word: React.FC<{
  text: string;
  start: number;
  accent?: boolean;
  size?: number;
  variant?: "yellow";
}> = ({ text, start, accent, size = 96, variant }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: frame - start * FPS,
    fps,
    config: { damping: 13, stiffness: 210, mass: 0.5 },
  });
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "Anton, sans-serif",
        fontSize: size,
        lineHeight: 1.08,
        color: variant === "yellow" ? YELLOW : accent ? RED : INK,
        opacity: p,
        transform: `translateY(${(1 - p) * 34}px) scale(${1.3 - 0.3 * p})`,
        margin: "0 10px",
      }}
    >
      {text}
    </span>
  );
};

const GroupIcon: React.FC<{ icon: string }> = ({ icon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 11, stiffness: 170 } });
  const C = ICONS[icon];
  if (!C) return null;
  return (
    <div
      style={{
        opacity: p,
        transform: `scale(${0.4 + 0.6 * p}) rotate(${(1 - p) * -14}deg)`,
        margin: "0 auto 26px",
        width: 190,
        height: 190,
        borderRadius: 28,
        border: `6px solid ${INK}`,
        background: "#fff",
        boxShadow: `12px 12px 0 ${RED}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <C size={104} color={RED} />
    </div>
  );
};

const RenderGroup: React.FC<{ group: Group; idx: number; dim: boolean }> = ({
  group,
  idx,
  dim,
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const enter = interpolate(t, [group.start, group.start + 0.22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = dim
    ? interpolate(t, [group.start, group.start + 0.28], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const lift = dim ? interpolate(t, [group.start, group.start + 0.3], [0, -70], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) : 0;

  const wrap: React.CSSProperties = {
    position: "absolute",
    left: 60,
    right: 60,
    top: 320,
    bottom: 320,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    opacity: enter * exit,
    transform: `translateY(${lift}px) scale(${dim ? 0.92 : 1.1 - 0.1 * enter})`,
  };

  const words = group.words.map((w, i) => (
    <Word
      key={i}
      text={w}
      start={group.wordStarts[i]}
      accent={group.accent?.includes(w)}
    />
  ));

  if (group.style === "quote") {
    return (
      <div style={wrap}>
        <div
          style={{
            position: "relative",
            background: "#fff",
            border: `7px solid ${INK}`,
            boxShadow: `16px 16px 0 ${RED}`,
            padding: "70px 56px 60px",
            maxWidth: 900,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -78,
              left: 30,
              fontFamily: "Georgia, serif",
              fontSize: 260,
              lineHeight: 1,
              color: RED,
            }}
          >
            “
          </div>
          <div
            style={{
              position: "absolute",
              top: -34,
              right: -10,
              background: RED,
              color: "#fff",
              fontFamily: "Oswald, sans-serif",
              fontWeight: 600,
              fontSize: 34,
              letterSpacing: 3,
              padding: "10px 22px",
              transform: "rotate(2deg)",
            }}
          >
            EV SAHİBİ İDDİASI
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
            {words}
          </div>
        </div>
      </div>
    );
  }

  if (group.style === "slam") {
    return (
      <div style={wrap}>
        <div
          style={{
            position: "absolute",
            opacity: 0.12,
            transform: `scale(${0.7 + 0.3 * enter})`,
          }}
        >
          <FaXmark size={760} color={RED} />
        </div>
        <div
          style={{
            fontFamily: "Anton, sans-serif",
            fontSize: 78,
            color: INK,
            marginBottom: 18,
            opacity: enter,
          }}
        >
          BUNU ÖDEMEK
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6 }}>
          <Word text="ZORUNDA" start={group.wordStarts[2]} accent size={132} />
        </div>
        <div style={{ marginTop: 16 }}>
          <Word text="DEĞİLSİN!" start={group.wordStarts[3]} size={132} />
          <div style={{ marginTop: -34, display: "flex", justifyContent: "center" }}>
            <div
              style={{
                width: 560,
                height: 46,
                background: YELLOW,
                transform: "rotate(-1.4deg)",
                opacity: interpolate(t, [group.wordStarts[3] + 0.1, group.wordStarts[3] + 0.35], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (group.style === "num12") {
    return (
      <div style={wrap}>
        <GroupIcon icon="gavel" />
        <div
          style={{
            fontFamily: "Anton, sans-serif",
            fontSize: 330,
            color: RED,
            lineHeight: 0.95,
            opacity: enter,
            transform: `scale(${1.35 - 0.35 * enter})`,
            textShadow: `10px 10px 0 ${YELLOW}`,
          }}
        >
          12
        </div>
        <div
          style={{
            marginTop: 30,
            background: INK,
            color: "#fff",
            fontFamily: "Anton, sans-serif",
            fontSize: 62,
            letterSpacing: 2,
            padding: "16px 36px",
            opacity: enter,
          }}
        >
          AYLIK TÜFE ORTALAMASI
        </div>
      </div>
    );
  }

  if (group.style === "num5") {
    return (
      <div style={wrap}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
          <div
            style={{
              fontFamily: "Anton, sans-serif",
              fontSize: 380,
              color: RED,
              lineHeight: 0.9,
              opacity: enter,
              transform: `scale(${1.4 - 0.4 * enter}) rotate(${(1 - enter) * -6}deg)`,
            }}
          >
            5
          </div>
          <div
            style={{
              fontFamily: "Anton, sans-serif",
              fontSize: 170,
              color: INK,
              opacity: enter,
            }}
          >
            YIL
          </div>
        </div>
        <div style={{ marginTop: 34 }}>
          <Word text="dolmadan" start={group.wordStarts[2]} size={86} />
        </div>
      </div>
    );
  }

  if (group.style === "coin") {
    return (
      <div style={wrap}>
        <div style={{ position: "relative", marginBottom: 20 }}>
          <div style={{ opacity: enter, transform: `scale(${0.5 + 0.5 * enter})` }}>
            <FaCoins size={190} color="#e6a817" />
          </div>
          <div style={{ position: "absolute", top: -20, left: -40, opacity: 0.9 }}>
            <FaXmark size={250} color={RED} />
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
          <Word text="tek" start={group.wordStarts[0]} size={110} />
          <Word text="kuruş" start={group.wordStarts[1]} size={110} />
        </div>
        <div
          style={{
            marginTop: 26,
            border: `6px double ${RED}`,
            padding: "18px 44px",
            transform: "rotate(-4deg)",
            opacity: enter,
          }}
        >
          <span
            style={{
              fontFamily: "Anton, sans-serif",
              fontSize: 118,
              color: RED,
              letterSpacing: 2,
            }}
          >
            ÇIKAMAZ
          </span>
        </div>
      </div>
    );
  }

  if (group.style === "yaz") {
    return (
      <div style={wrap}>
        <GroupIcon icon="comment" />
        <div>
          <Word text="Yorumlara" start={group.wordStarts[0]} size={88} />
        </div>
        <div
          style={{
            marginTop: 18,
            background: INK,
            padding: "10px 54px 26px",
            transform: `rotate(-2deg) scale(${1.22 - 0.22 * enter})`,
            opacity: enter,
            boxShadow: `14px 14px 0 ${YELLOW}`,
          }}
        >
          <Word text="KİRA" start={group.wordStarts[1]} size={230} variant="yellow" />
        </div>
        <div style={{ marginTop: 22 }}>
          <Word text="yaz," start={group.wordStarts[2]} size={96} />
        </div>
      </div>
    );
  }

  // normal
  return (
    <div style={wrap}>
      {group.icon ? <GroupIcon icon={group.icon} /> : null}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 940,
        }}
      >
        {words}
      </div>
    </div>
  );
};

const Masthead: React.FC = () => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [2, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 48,
        right: 48,
        borderBottom: `8px solid ${INK}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingBottom: 22,
        opacity: p,
        transform: `translateY(${(1 - p) * -40}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div
          style={{
            width: 74,
            height: 74,
            background: RED,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaBolt size={42} color="#fff" />
        </div>
        <div
          style={{
            fontFamily: "Anton, sans-serif",
            fontSize: 62,
            letterSpacing: 1,
            color: INK,
          }}
        >
          KİRA HUKUKU
        </div>
      </div>
      <div
        style={{
          background: INK,
          color: "#fff",
          fontFamily: "Oswald, sans-serif",
          fontWeight: 600,
          fontSize: 32,
          letterSpacing: 2,
          padding: "12px 20px",
        }}
      >
        SON DAKİKA
      </div>
    </div>
  );
};

const Ticker: React.FC = () => {
  const frame = useCurrentFrame();
  const x = -((frame * 7) % 2600);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 60,
        height: 96,
        background: INK,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          whiteSpace: "nowrap",
          transform: `translateX(${x}px)`,
          fontFamily: "Oswald, sans-serif",
          fontWeight: 500,
          fontSize: 40,
          letterSpacing: 3,
          color: "#fff",
        }}
      >
        {TICKER + TICKER}
      </div>
    </div>
  );
};

const Watermark: React.FC<{ idx: number }> = ({ idx }) => (
  <div
    style={{
      position: "absolute",
      top: "50%",
      left: 0,
      right: 0,
      textAlign: "center",
      transform: "translateY(-50%) rotate(-8deg)",
      fontFamily: "Anton, sans-serif",
      fontSize: 300,
      color: "#f0f0f0",
      zIndex: -1,
      userSelect: "none",
    }}
  >
    {MARKS[Math.min(idx, 3)] ?? ""}
  </div>
);

const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const p = interpolate(t, [CTA_START, CTA_START + 0.3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const typed = "KİRA".slice(
    0,
    Math.max(0, Math.floor((t - CTA_START - 0.35) * 14))
  );
  const btn = interpolate(t, [CTA_START + 1.5, CTA_START + 1.8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + 0.035 * Math.sin(t * 7);

  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        top: 300,
        bottom: 220,
        background: INK,
        opacity: p,
        transform: `translateY(${(1 - p) * 220}px)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 34,
        padding: "40px 30px",
      }}
    >
      <div style={{ display: "flex", gap: 30 }}>
        <FaCommentDots size={92} color={YELLOW} />
        <FaPaperPlane size={92} color={RED} />
      </div>
      <div
        style={{
          fontFamily: "Oswald, sans-serif",
          fontWeight: 600,
          fontSize: 76,
          color: "#fff",
          letterSpacing: 8,
        }}
      >
        YORUMLARA
      </div>
      <div
        style={{
          fontFamily: "Anton, sans-serif",
          fontSize: 250,
          color: YELLOW,
          lineHeight: 1,
          minHeight: 250,
        }}
      >
        {typed}
        <span style={{ opacity: (t * 4) % 2 > 1 ? 1 : 0.15, color: "#fff" }}>|</span>
      </div>
      <div
        style={{
          fontFamily: "Oswald, sans-serif",
          fontWeight: 300,
          fontSize: 42,
          color: "#cfd8e3",
          textAlign: "center",
          maxWidth: 820,
          lineHeight: 1.35,
          opacity: interpolate(t, [CTA_START + 1.1, CTA_START + 1.5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Yasal kira zammı hesaplama + güvenli ödeme rehberi
      </div>
      <div
        style={{
          marginTop: 8,
          background: RED,
          color: "#fff",
          fontFamily: "Anton, sans-serif",
          fontSize: 72,
          letterSpacing: 2,
          padding: "26px 64px",
          borderRadius: 18,
          boxShadow: `0 0 0 6px ${YELLOW}`,
          opacity: btn,
          transform: `scale(${btn * pulse})`,
        }}
      >
        HEMEN GÖNDER »
      </div>
    </div>
  );
};

export const KiraVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const ctaOn = t >= CTA_START;

  let current = -1;
  for (let i = 0; i < GROUPS.length; i++) {
    if (t >= GROUPS[i].start) current = i;
  }
  const gIdx = Math.max(0, Math.min(current, GROUPS.length - 1));

  return (
    <AbsoluteFill style={{ background: "#fdfdfb" }}>
      {/* gazete cerceve */}
      <AbsoluteFill
        style={{ border: `10px solid ${INK}`, margin: 22, zIndex: 5, pointerEvents: "none" }}
      />
      <Audio src={staticFile("ses.mp3")} />
      {!ctaOn ? (
        <>
          <Watermark idx={gIdx} />
          <Masthead />
          {GROUPS.map((g, i) =>
            i === gIdx || i === gIdx - 1 ? (
              <RenderGroup key={i} group={g} idx={i} dim={i !== gIdx} />
            ) : null
          )}
          <Ticker />
        </>
      ) : (
        <CTA />
      )}
    </AbsoluteFill>
  );
};

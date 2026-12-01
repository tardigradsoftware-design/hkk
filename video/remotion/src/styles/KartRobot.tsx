import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Lottie } from "@remotion/lottie";
import "@fontsource/unbounded/900.css";
import "@fontsource/jetbrains-mono/700.css";
import { UNDRAW } from "../undraw";
import { CTA_START, FPS, GROUPS } from "../data";
import MOUTH from "../mouth.json";
import zapJson from "../lottie/zap.json";
import shieldJson from "../lottie/shield.json";
import sendJson from "../lottie/send.json";
import checkJson from "../lottie/checkCircle.json";
import msgJson from "../lottie/messageSquare.json";
import keyJson from "../lottie/key.json";

// ===========================================================================
// S12 — ROBOT TU DÜZENİ (kalıcı tasarım sistemi)
// Beyaz nokta zemin · 7px konturlu kart + düz gölge · Unbounded 900 ·
// damga etiketler (turuncu, sahnede tek) · alt-ortada 2 kelimelik altyazı ·
// Robot Tu (kafa + süzülen eller, ağız sesle) · içe dalış geçişi (7 kare)
// ===========================================================================
const INK = "#0E0E10";
const ORANGE = "#FF4D2E";
const YELLOW = "#FCC033";
const GRAY = "#8B8E95";
const WHITE = "#FFFFFF";

const LOTTIE: Record<string, unknown> = { zap: zapJson, shield: shieldJson, send: sendJson, check: checkJson, msg: msgJson, key: keyJson };
const M = MOUTH as number[];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const EXPO = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

// ------------------------------------------------------------- ZEMİN
const DotBg: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = (frame * 0.18) % 34;
  return (
    <AbsoluteFill
      style={{
        background: WHITE,
        backgroundImage: `radial-gradient(circle, rgba(14,14,16,0.08) 2.2px, transparent 2.2px)`,
        backgroundSize: "34px 34px",
        backgroundPosition: `${drift}px ${drift * 0.6}px`,
      }}
    />
  );
};

// ------------------------------------------------------------- KART
const Card: React.FC<{
  x: number; y: number; w: number; h: number; start: number; idx: number;
  rot?: number; accent?: string; children?: React.ReactNode;
}> = ({ x, y, w, h, start, idx, rot = 0, accent, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 11, stiffness: 190, mass: 0.8 } });
  if (t < start - 0.02) return null;
  const floatY = Math.sin((t + idx * 0.7) * 2.6) * 4;
  const floatR = Math.sin((t + idx * 1.1) * 1.9) * 0.7;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y + floatY, width: w, height: h,
        background: WHITE,
        border: `7px solid ${INK}`,
        borderRadius: 30,
        boxShadow: `14px 14px 0 ${INK}`,
        transform: `rotate(${rot + floatR}deg) scale(${0.82 + 0.18 * sp})`,
        opacity: Math.min(1, sp * 1.4),
        overflow: "hidden",
      }}
    >
      {accent ? <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: 18, background: accent }} /> : null}
      {children}
    </div>
  );
};

// ------------------------------------------------------------- ETİKET (sarı)
const Label: React.FC<{ x: number; y: number; text: string; start: number; idx: number; mono?: boolean }> = ({ x, y, text, start, idx, mono }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 12, stiffness: 220 } });
  if (t < start - 0.02) return null;
  const bob = Math.sin((t + idx) * 2.2) * 3;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y + bob,
        background: YELLOW, color: INK,
        border: `5px solid ${INK}`, borderRadius: 16,
        boxShadow: `7px 7px 0 ${INK}`,
        padding: "12px 28px",
        fontFamily: mono ? "'JetBrains Mono', monospace" : "Unbounded, sans-serif",
        fontWeight: 700, fontSize: 38, letterSpacing: "-0.02em",
        transform: `rotate(-2deg) scale(${0.7 + 0.3 * sp})`,
        opacity: Math.min(1, sp * 1.5),
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

// ------------------------------------------------------------- DAMGA (turuncu)
const STAMP_TIMES: number[] = [];
const stampImpact = (land: number) => { STAMP_TIMES.push(land); };
const Stamp: React.FC<{ x: number; y: number; text: string; start: number; size?: number; idx: number }> = ({ x, y, text, start, size = 92, idx }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const land = start + 0.22;
  stampImpact(land);
  const sp = spring({ frame: frame - Math.round(start * FPS), fps, config: { damping: 8, stiffness: 300, mass: 0.9 } });
  if (t < start - 0.02) return null;
  const settle = Math.sin(Math.max(0, t - land) * 14) * Math.exp(-Math.max(0, t - land) * 7) * 3;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y,
        background: ORANGE, color: WHITE,
        border: `7px solid ${INK}`, borderRadius: 22,
        boxShadow: `12px 12px 0 ${INK}`,
        padding: "16px 36px",
        fontFamily: "Unbounded, sans-serif", fontWeight: 900,
        fontSize: size, letterSpacing: "-0.03em", whiteSpace: "nowrap",
        transform: `rotate(${(idx % 2 ? 3 : -4) + settle}deg) translateY(${(1 - sp) * -620}px)`,
      }}
    >
      {text}
    </div>
  );
};

// ------------------------------------------------------------- ALTYAZI (alt-orta, 2 kelime)
const ALL_WORDS: { text: string; start: number }[] = [];
GROUPS.forEach((g) =>
  g.words.forEach((w, i) =>
    ALL_WORDS.push({ text: w, start: g.wordStarts[i] })
  )
);

const Subtitle: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let i = 0;
  for (let k = 0; k < ALL_WORDS.length; k++) if (t >= ALL_WORDS[k].start - 0.02) i = k;
  const w0 = ALL_WORDS[i];
  const w1 = ALL_WORDS[i + 1];
  const pop = spring({ frame: frame - Math.round(w0.start * FPS), fps: FPS, config: { damping: 10, stiffness: 300 } });
  return (
    <div
      style={{
        position: "absolute", left: 100, top: 1575, width: 760,
        display: "flex", justifyContent: "center", alignItems: "center", gap: 26,
      }}
    >
      <div
        style={{
          background: YELLOW, color: INK, border: `5px solid ${INK}`, borderRadius: 14,
          padding: "10px 22px", fontFamily: "Unbounded, sans-serif", fontWeight: 900,
          fontSize: 52, letterSpacing: "-0.02em",
          transform: `scale(${0.92 + 0.08 * pop})`, boxShadow: `6px 6px 0 ${INK}`,
        }}
      >
        {w0.text}
      </div>
      {w1 ? (
        <div style={{ color: GRAY, fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 46, letterSpacing: "-0.02em" }}>
          {w1.text}
        </div>
      ) : null}
    </div>
  );
};

// ------------------------------------------------------------- ROBOT TU
const RobotTu: React.FC<{ idx: number }> = ({ idx }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const mouth = M[Math.min(M.length - 1, frame)] ?? 0;
  const blink = Math.sin(t * 1.9 + idx) > 0.97 ? 0.12 : 1;
  const sway = Math.sin(t * 1.3 + idx * 1.7);
  const bob = Math.sin(t * 1.7 + idx * 0.9) * 7;
  const poseTilt = [(-6), 4, (-3), 6, (-8), 0, 5, (-4), 7, (-5), 3, (-7), 4, (-2), 6, 0][idx % 16];
  const headX = 872 + sway * 10;
  const headY = 1500 + bob;
  const handL = { x: headX - 130 + Math.sin(t * 2.1 + 1) * 12, y: headY + 120 + Math.cos(t * 1.8) * 14 };
  const handR = { x: headX + 170 + Math.sin(t * 1.9 + 2) * 12, y: headY + 130 + Math.cos(t * 2.2 + 1) * 14 };
  return (
    <>
      {/* eller */}
      {[handL, handR].map((h, i) => (
        <div
          key={i}
          style={{
            position: "absolute", left: h.x, top: h.y, width: 74, height: 74,
            background: WHITE, border: `6px solid ${INK}`, borderRadius: 26,
            boxShadow: `8px 8px 0 ${INK}`,
            transform: `rotate(${i ? 12 : -12}deg)`,
          }}
        />
      ))}
      {/* kafa */}
      <div
        style={{
          position: "absolute", left: headX, top: headY, width: 190, height: 158,
          background: WHITE, border: `7px solid ${INK}`, borderRadius: 44,
          boxShadow: `12px 12px 0 ${INK}`,
          transform: `rotate(${poseTilt + sway * 2}deg)`,
        }}
      >
        {/* anten */}
        <div style={{ position: "absolute", left: 86, top: -46, width: 8, height: 46, background: INK, borderRadius: 6 }} />
        <div style={{ position: "absolute", left: 72, top: -70, width: 36, height: 36, background: YELLOW, border: `5px solid ${INK}`, borderRadius: "50%" }} />
        {/* gözler */}
        <div style={{ position: "absolute", left: 38, top: 48, width: 34, height: 40 * blink, background: INK, borderRadius: 12 }} />
        <div style={{ position: "absolute", left: 112, top: 48, width: 34, height: 40 * blink, background: INK, borderRadius: 12 }} />
        {/* ağız — sese göre */}
        <div
          style={{
            position: "absolute", left: 55, top: 108, width: 78, height: 8 + mouth * 34,
            background: INK, borderRadius: 12,
          }}
        />
      </div>
    </>
  );
};

// ------------------------------------------------------------- LOTTİ
const LLottie: React.FC<{ name: string; x: number; y: number; size: number; start: number }> = ({ name, x, y, size, start }) => {
  const frame = useCurrentFrame();
  if (frame / FPS < start - 0.02) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size }}>
      <Lottie animationData={LOTTIE[name]} style={{ width: size, height: size }} />
    </div>
  );
};

// ------------------------------------------------------------- İÇE DALIŞ
const Dive: React.FC<{ start: number; children: React.ReactNode }> = ({ start, children }) => {
  const frame = useCurrentFrame();
  const p = clamp01((frame / FPS - start) / (7 / FPS));
  const e = EXPO(p);
  return (
    <AbsoluteFill style={{ transform: `scale(${1.15 - 0.15 * e})`, filter: `blur(${(1 - e) * 10}px)`, opacity: p > 0 ? 1 : 0 }}>
      {children}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------- SAHNELER
const sceneContent = (idx: number, s0: number): React.ReactNode => {
  const U = (name: string) => {
    const u = UNDRAW[name];
    return (
      <div
        style={{ width: 660, height: 660 * u.ratio }}
        dangerouslySetInnerHTML={{ __html: u.svg }}
      />
    );
  };
  switch (idx) {
    case 0:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={0}><div style={{ padding: 46 }}>{U("ev")}</div></Card><Label x={180} y={960} text="EV & KİRA" start={s0 + 0.3} idx={0} /></>);
    case 1:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={1}><div style={{ padding: 46 }}>{U("grafik")}</div></Card><Label x={180} y={960} text="KİRA ARTIŞI" start={s0 + 0.3} idx={1} /></>);
    case 2:
      return (<><Card x={220} y={340} w={600} h={520} start={s0 + 0.02} idx={2}><div style={{ padding: 40 }}>{U("odeme")}</div></Card></>);
    case 3:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={3}><div style={{ padding: 46 }}>{U("belge")}</div></Card><Label x={180} y={960} text="YASAL ORAN" start={s0 + 0.3} idx={3} /></>);
    case 4:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={4}><div style={{ padding: 46 }}>{U("para")}</div></Card><Label x={180} y={960} text="ZAM İSTEĞİ" start={s0 + 0.3} idx={4} /></>);
    case 5:
      return (<><Stamp x={130} y={380} text="ZORUNDA" start={s0 + 0.55} idx={0} /><Stamp x={110} y={700} text="DEĞİLSİN!" start={s0 + 0.88} size={112} idx={1} /><LLottie name="check" x={420} y={1020} size={190} start={s0 + 1.1} /></>);
    case 6:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={6}><div style={{ padding: 46 }}>{U("belge")}</div></Card><Label x={180} y={960} text="KESİN TAVAN" start={s0 + 0.3} idx={6} /><LLottie name="shield" x={800} y={950} size={150} start={s0 + 0.55} /></>);
    case 7:
      return (
        <>
          <Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={7}>
            <div style={{ padding: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%" }}>
              <div style={{ fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 260, lineHeight: 1, letterSpacing: "-0.05em", color: INK }}>12</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 30, color: GRAY, marginTop: 18 }}>tufe_toplam / 12ay</div>
            </div>
          </Card>
          <Label x={180} y={960} text="AYLIK TÜFE" start={s0 + 0.3} idx={7} />
        </>
      );
    case 8:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={8}><div style={{ padding: 46 }}>{U("saat")}</div></Card><Label x={180} y={960} text="5 YIL" start={s0 + 0.3} idx={8} /></>);
    case 9:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={9}><div style={{ padding: 46 }}>{U("grafik")}</div></Card><Label x={180} y={960} text="SINIR ÜSTÜ YOK" start={s0 + 0.3} idx={9} /></>);
    case 10:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={10}><div style={{ padding: 46 }}>{U("para")}</div></Card><Stamp x={150} y={960} text="TEK KURUŞ YOK" start={s0 + 0.35} size={64} idx={0} /></>);
    case 11:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={11}><div style={{ padding: 46 }}>{U("yorum")}</div></Card><Stamp x={230} y={950} text="KİRA" start={s0 + 0.5} size={96} idx={1} /></>);
    case 12:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={12}><div style={{ padding: 46 }}>{U("hesap")}</div></Card><Label x={180} y={960} text="HESAPLAMA" start={s0 + 0.3} idx={12} /><LLottie name="zap" x={800} y={950} size={150} start={s0 + 0.55} /></>);
    case 13:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={13}><div style={{ padding: 46 }}>{U("guvenli")}</div></Card><Label x={180} y={960} text="GÜVENLİ ÖDEME" start={s0 + 0.3} idx={13} /></>);
    case 14:
      return (<><Card x={140} y={300} w={760} h={620} start={s0 + 0.02} idx={14}><div style={{ padding: 46 }}>{U("gonder")}</div></Card><LLottie name="send" x={800} y={950} size={150} start={s0 + 0.55} /></>);
    case 15:
      return (
        <>
          <Card x={140} y={280} w={760} h={560} start={s0 + 0.02} idx={15}><div style={{ padding: 40 }}>{U("mesaj")}</div></Card>
          <Stamp x={120} y={920} text="hemen gönder!" start={s0 + 0.4} size={62} idx={0} />
          <Label x={200} y={1120} text="hesaplama + güvenli ödeme" start={s0 + 0.7} idx={15} mono />
        </>
      );
    default:
      return null;
  }
};

// ------------------------------------------------------------- ANA
export const KartRobot: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let idx = 0;
  for (let k = 0; k < GROUPS.length; k++) if (t >= GROUPS[k].start - 0.001) idx = k;
  if (t >= CTA_START) idx = GROUPS.length; // end card
  const s0 = idx < GROUPS.length ? GROUPS[idx].start : CTA_START;

  // damga çarpması sarsıntısı
  let shakeX = 0;
  let shakeY = 0;
  for (const land of [GROUPS[5].start + 0.77, GROUPS[5].start + 1.1, GROUPS[10].start + 0.57, GROUPS[11].start + 0.72, CTA_START + 0.62]) {
    const d = t - land;
    if (d > 0 && d < 0.5) {
      const amp = Math.exp(-d * 9) * 16;
      shakeX += Math.sin(d * 70) * amp;
      shakeY += Math.cos(d * 63) * amp;
    }
  }

  return (
    <AbsoluteFill style={{ background: WHITE }}>
      <Audio src={staticFile("ses.mp3")} />
      <Audio src={staticFile("muzik.mp3")} volume={0.16} />
      <AbsoluteFill style={{ transform: `translate(${shakeX}px, ${shakeY}px)` }}>
        <DotBg />
        <Dive start={s0}>
          <AbsoluteFill>
            {/* logo çipi */}
            <div
              style={{
                position: "absolute", left: 60, top: 56,
                background: WHITE, border: `5px solid ${INK}`, borderRadius: 14,
                boxShadow: `6px 6px 0 ${INK}`, padding: "8px 20px",
                fontFamily: "Unbounded, sans-serif", fontWeight: 900, fontSize: 28,
                letterSpacing: "-0.02em", color: INK,
                transform: `rotate(-2deg) translateY(${Math.sin(t * 1.5) * 4}px)`,
              }}
            >
              kira rehberi
            </div>
            {sceneContent(idx, s0)}
          </AbsoluteFill>
        </Dive>
        <Subtitle />
        <RobotTu idx={idx} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

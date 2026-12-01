// VID003.tsx (v6) — v5 tipografi/hareket spec'i + BİZİM RENKLER (2026-12-02 düzeltmesi):
// kırmızı #E8442E ana vurgu (vurgu kelime, CTA, kesim/X/uyarı/cüzdan), sarı #FFD84D
// kutu/etiket (siyah yazı), mavi #2D6BFF + yeşil #22B14C destek (adım/rozet/onay),
// gri #8A857A / #C6C2B8 yalnız ikincil, kontur-siyah #141414 · beyaz nokta desenli kâğıt
// zemin · kartlar 7px kontur, 30px köşe, 14px DÜZ siyah gölge · Unbounded 900
// (başlık/etiket) + JetBrains Mono (dosya adları) · altyazı alt-orta, 2 kelime, söylenen
// vurgulu · yaylı giriş · damga düşüşü + hafif ekran sarsıntısı · sahne geçişi içe dalış
// (zoom+bulanıklık, 7 kare) · 2 sn'den uzun hareketsizlik YOK. Maskot Kalem (src/maskot
// paketi, değişmeden) alt şeritte y1700+ — sahneye göre jest, ağız senkronu, bitişte el sallar.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, Audio, staticFile, interpolate, Easing } from 'remotion';
import { VID003_WORDS } from './vid003-words';
import { Host, type TimedCue, type Word } from '../maskot/actor';

const INK = '#141414';
const RED = '#E8442E';
const BLU = '#2D6BFF';
const GRN = '#22B14C';
const YEL = '#FFD84D';
const GRAY = '#8A857A';
const LGRAY = '#C6C2B8';
const PAPER = '#FFFFFF';
const UNB = '"Unbounded", sans-serif';
const MONO = '"JetBrains Mono", monospace';
const FPS = 30;
const DUR = 690;

const S = [0.3, 4.74, 7.23, 9.6, 13.86, 16.56];
const E = { kes: 1.86, fiyat: 2.58, snap: 6.39, xstamp: 8.8, adim2: 11.07, strike: 11.91, adim3: 12.54, iptal: 13.11, vurgu: 14.73, yaz: 17.19, gonder: 17.88, ucur: 21.51 };
const SHAKE = [E.fiyat, E.snap, E.xstamp, E.iptal, E.gonder].map((s) => Math.round(s * FPS));

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const p01 = (v: number) => interpolate(v, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
const clampI = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

// ——— karaoke: 2 kelime, söylenen vurgulu (alt-orta) ———
type Chunk = { ws: typeof VID003_WORDS; s: number; e: number };
const CHUNKS: Chunk[] = [];
for (let i = 0; i < VID003_WORDS.length; i += 2) {
  const ws = VID003_WORDS.slice(i, i + 2);
  CHUNKS.push({ ws, s: ws[0].s, e: ws[ws.length - 1].e });
}
const Karaoke: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / FPS;
  let cur = 0;
  CHUNKS.forEach((c, i) => { if (t >= c.s) cur = i; });
  const prev = CHUNKS[cur - 1];
  const c = CHUNKS[cur];
  return (
    <div style={{ position: 'absolute', left: 40, top: 1420, width: 1000, textAlign: 'center' }}>
      {prev && (
        <div style={{ fontFamily: UNB, fontWeight: 800, fontSize: 30, color: GRAY, opacity: 0.5, marginBottom: 16, letterSpacing: '-0.01em' }}>
          {prev.ws.map((w) => w.w).join(' ')}
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
        {c.ws.map((w, i) => {
          const active = t >= w.s && t < w.e + 0.22;
          return (
            <span key={i} style={{
              fontFamily: UNB, fontWeight: 800, fontSize: 42, lineHeight: 1.2, letterSpacing: '-0.02em',
              color: active ? '#FFF' : GRAY,
              background: active ? RED : 'transparent',
              padding: active ? '8px 22px' : '8px 4px', borderRadius: 14,
              transform: active ? 'scale(1.06) rotate(-1deg)' : 'none',
              boxShadow: active ? '6px 8px 0 rgba(20,20,20,0.25)' : 'none',
            }}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};

// ——— damga gibi düşen sarı etiket ———
const StampLabel: React.FC<{ text: string; x: number; y: number; at: number; frame: number; rot?: number; size?: number }> = ({ text, x, y, at, frame, rot = -9, size = 44 }) => {
  const { fps } = useVideoConfig();
  const fall = spring({ frame: frame - at, fps, config: { damping: 10, mass: 0.7 }, durationInFrames: 14 });
  const squash = frame - at > 8 && frame - at < 14 ? 1 - (frame - at - 8) * 0.012 : 1;
  const bob = Math.sin((frame - at) / 15) * 1.4;
  return (
    <div style={{
      position: 'absolute', left: x, top: y,
      transform: `translateY(${(1 - fall) * -280}px) rotate(${rot}deg) scale(${0.8 + fall * 0.2}, ${(0.8 + fall * 0.2) * squash})`,
      opacity: fall > 0.02 ? 1 : 0,
    }}>
      <div style={{
        fontFamily: UNB, fontWeight: 900, fontSize: size, color: INK, background: YEL,
        border: `5px solid ${INK}`, borderRadius: 14, padding: '12px 26px',
        boxShadow: '8px 8px 0 #141414', whiteSpace: 'nowrap', letterSpacing: '-0.02em',
        marginTop: bob,
      }}>{text}</div>
    </div>
  );
};

// ——— kart: beyaz, 7px kontur, 30px köşe, 14px DÜZ gölge ———
const Card: React.FC<{ x: number; y: number; w: number; h: number; rel: number; rot?: number; children: React.ReactNode; delay?: number }> = ({ x, y, w, h, rel, rot = -1.2, children, delay = 0 }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const pop = spring({ frame: rel - delay, fps, config: { damping: 11, mass: 0.9 }, durationInFrames: 20 });
  const bob = Math.sin((frame + delay * 7) / 24) * 3;
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h,
      background: PAPER, border: `7px solid ${INK}`, borderRadius: 30,
      boxShadow: '14px 14px 0 #141414',
      transform: `translateY(${bob}px) rotate(${rot}deg) scale(${0.8 + pop * 0.2})`, opacity: pop > 0.02 ? 1 : 0,
      overflow: 'hidden',
    }}>{children}</div>
  );
};

const Chip: React.FC<{ x: number; y: number; text: string; rel: number; accent?: boolean; rot?: number }> = ({ x, y, text, rel, accent, rot = -1.5 }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const pop = spring({ frame: rel, fps, config: { damping: 12 }, durationInFrames: 16 });
  const bob = Math.sin((frame + x) / 26) * 2;
  return (
    <div style={{
      position: 'absolute', left: x, top: y + bob, transform: `rotate(${rot}deg) scale(${0.7 + pop * 0.3})`, opacity: pop > 0.02 ? 1 : 0,
      fontFamily: UNB, fontWeight: 900, fontSize: 28, color: INK, letterSpacing: '-0.02em',
      background: accent ? YEL : PAPER, border: `5px solid ${INK}`, padding: '12px 28px', borderRadius: 999,
      boxShadow: '6px 6px 0 #141414', whiteSpace: 'nowrap',
    }}>{text}</div>
  );
};

// dosya adı çipi — JetBrains Mono
const FileChip: React.FC<{ x: number; y: number; name: string; rel: number }> = ({ x, y, name, rel }) => {
  const p = p01(rel / 10);
  return (
    <div style={{
      position: 'absolute', left: x, top: y, opacity: p, transform: `translateY(${(1 - p) * 14}px)`,
      fontFamily: MONO, fontWeight: 500, fontSize: 26, color: GRAY,
      background: PAPER, border: `4px solid ${INK}`, borderRadius: 12, padding: '8px 18px',
      boxShadow: '5px 5px 0 #141414',
    }}>{name}</div>
  );
};

const PunchText: React.FC<{ text: string; rel: number; size: number; color: string; start?: number }> = ({ text, rel, size, color, start = 0 }) => (
  <div style={{ fontFamily: UNB, fontWeight: 900, fontSize: size, color, lineHeight: 1.1, letterSpacing: '-0.03em', display: 'flex', flexWrap: 'nowrap', whiteSpace: 'nowrap' }}>
    {text.split('').map((ch, i) => {
      const p = p01((rel - start - i * 2.2) / 10);
      return (
        <span key={i} style={{
          opacity: p, display: 'inline-block', whiteSpace: 'pre',
          transform: `translateY(${(1 - p) * 42}px) scale(${0.72 + p * 0.28})`,
        }}>{ch}</span>
      );
    })}
  </div>
);

const Mark: React.FC<{ children: React.ReactNode; rel?: number }> = ({ children, rel = 0 }) => {
  const w = p01(rel / 10);
  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 12px', transform: 'rotate(-1deg)', isolation: 'isolate' }}>
      <span style={{ position: 'absolute', left: 0, top: '10%', height: '86%', width: `${w * 100}%`, background: YEL, borderRadius: 8, zIndex: 0 }} />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
};

// ——— sahne girişi: içe dalış (zoom + bulanıklık, 7 kare) ———
const Dive: React.FC<{ rel: number; children: React.ReactNode }> = ({ rel, children }) => {
  const p = clampI(rel, 0, 7);
  return (
    <AbsoluteFill style={{
      transform: `scale(${1.14 - p * 0.14})`,
      filter: `blur(${(1 - p) * 8}px)`,
      opacity: 0.35 + p * 0.65,
    }}>{children}</AbsoluteFill>
  );
};

// ——— S1: kesilen poliçe (kırmızı: kesim çizgisi+ kıvılcım) ———
const S1: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const cut = Easing.out(Easing.cubic)(clampI(rel, Math.round((E.kes - S[0]) * FPS), Math.round((E.kes - S[0]) * FPS) + 8));
  return (
    <Dive rel={rel}>
      <Card x={90} y={260} w={900} h={840} rel={rel} rot={-1}>
        <svg width={886} height={826} viewBox="0 0 886 826">
          <rect x={40} y={36} width={470} height={78} rx={16} fill={YEL} />
          <text x={64} y={92} fontFamily={UNB} fontWeight={900} fontSize={42} fill={INK} letterSpacing="-1">hayat sigortası</text>
          <g transform="translate(20, 240)">
            <rect x={40} y={160} width={330} height={230} rx={14} fill={PAPER} stroke={INK} strokeWidth={10} />
            <rect x={20} y={122} width={370} height={52} rx={12} fill={INK} />
            {[80, 155, 230, 305].map((x, i) => (
              <rect key={x} x={x} y={182} width={44} height={196} fill={PAPER} stroke={INK} strokeWidth={9}
                opacity={0.9 + Math.sin((frame + i * 14) / 16) * 0.1} />
            ))}
            <rect x={150} y={288} width={90} height={102} fill={INK} />
          </g>
          {[0, 1, 2].map((i) => {
            const p = ((frame * 0.011 + i / 3) % 1);
            return (
              <g key={i} transform={`translate(${190 + p * 60}, ${640 - p * 300}) rotate(${-12 + p * 26})`} opacity={(1 - p) * 0.85}>
                <rect x={0} y={0} width={92} height={52} rx={8} fill={PAPER} stroke={INK} strokeWidth={6} />
                <circle cx={46} cy={26} r={12} fill="none" stroke={GRAY} strokeWidth={5} />
              </g>
            );
          })}
          {/* kırmızı kesim çizgisi — sahnenin TEK kırmızısu */}
          <line x1={508} y1={130} x2={508} y2={330} stroke={RED} strokeWidth={9} strokeDasharray="16 14"
            strokeDashoffset={(1 - p01(rel / 18)) * 220} opacity={1 - cut * 0.65} />
          <g transform={`translate(${330 + cut * 210}, ${150 - cut * 40 + Math.sin(frame / 20) * 4}) rotate(${-8 + cut * 26 + Math.sin(frame / 26) * 1.5})`}>
            <path d="M0 0 h190 l-20 44 20 44 h-190 z" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <line x1={22} y1={28} x2={140} y2={28} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <line x1={22} y1={62} x2={110} y2={62} stroke={GRAY} strokeWidth={10} strokeLinecap="round" />
          </g>
          <g transform={`translate(${520 + cut * 40}, ${230 + cut * 30 + Math.sin(frame / 22 + 2) * 4}) rotate(${6 - cut * 12 + Math.cos(frame / 24) * 1.5})`}>
            <path d="M0 0 h190 l20 44 -20 44 h-190 z" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <line x1={38} y1={28} x2={162} y2={28} stroke={GRAY} strokeWidth={10} strokeLinecap="round" />
            <line x1={62} y1={62} x2={162} y2={62} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          </g>
          <g transform={`translate(520, 350) rotate(${-30 + cut * 26 + Math.sin(frame / 18) * 2})`}>
            <circle cx={0} cy={110} r={28} fill="none" stroke={INK} strokeWidth={12} />
            <circle cx={50} cy={110} r={28} fill="none" stroke={INK} strokeWidth={12} />
            <line x1={10} y1={88} x2={76} y2={-36} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <line x1={40} y1={88} x2={-26} y2={-36} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          </g>
          {cut > 0.25 && [0, 1, 2].map((i) => {
            const sp = clampI(rel, Math.round((E.kes - S[0]) * FPS) + 4 + i * 3, Math.round((E.kes - S[0]) * FPS) + 16 + i * 3);
            return (
              <g key={i} opacity={1 - sp}>
                <line x1={508} y1={130 + i * 100} x2={545 + sp * 40} y2={100 + i * 100 - sp * 30} stroke={RED} strokeWidth={9} strokeLinecap="round" />
              </g>
            );
          })}
        </svg>
      </Card>
      <StampLabel text="BİNLERCE ₺" x={520} y={440} at={Math.round((E.fiyat - S[0]) * FPS)} frame={rel} rot={7} />
      <FileChip x={120} y={1120} name="hayat_sigortasi.pdf" rel={rel - 6} />
      <Chip x={120} y={1210} text="kesilen poliçe" rel={rel - 10} rot={-1.6} />
      <Chip x={560} y={1210} text="haberin bile yok" rel={rel - 16} accent rot={1.4} />
    </Dive>
  );
};

// ——— S2: kopan zincir + harf punch (kırmızı: ZORUNLU DEĞİL.) ———
const S2: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const snapT = Math.round((E.snap - S[1]) * FPS);
  const snap = Easing.out(Easing.cubic)(clampI(rel, snapT, snapT + 12));
  const swing = Math.sin(frame / 16) * (1 - snap) * 3;
  return (
    <Dive rel={rel}>
      <Card x={90} y={260} w={900} h={840} rel={rel} rot={1}>
        <div style={{ padding: '58px 56px 0' }}>
          <div style={{
            fontFamily: UNB, fontWeight: 900, fontSize: 52, lineHeight: 1.15, color: INK, letterSpacing: '-0.02em',
            opacity: p01(rel / 8), transform: `translateY(${(1 - p01(rel / 8)) * 30}px)`,
          }}>
            aslında <Mark rel={rel - 4}>yasal olarak</Mark>
          </div>
          <PunchText text="ZORUNLU DEĞİL." rel={rel} size={62} color={RED} start={7} />
          <svg width={780} height={70} style={{ display: 'block', marginTop: 8 }}>
            {[0, 1, 2, 3, 4].map((i) => {
              const p = p01((rel - 26 - i * 3) / 10);
              return (
                <line key={i} x1={80 + i * 150} y1={12} x2={80 + i * 150 + (i % 2 ? 26 : -26)} y2={58}
                  stroke={GRAY} strokeWidth={7} strokeLinecap="round" opacity={p * 0.6} />
              );
            })}
          </svg>
        </div>
        <div style={{ position: 'absolute', left: 60, top: 380 }}>
          <svg width={780} height={380} viewBox="0 0 780 380">
            <g transform={`rotate(${swing} 390 60)`}>
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${-snap * (60 + i * 50)}, ${-snap * (30 + i * 26)}) rotate(${-snap * (14 + i * 8)} 200 190)`}>
                  <rect x={70 + i * 96} y={156} width={96} height={72} rx={34} fill="none" stroke={INK} strokeWidth={15} />
                </g>
              ))}
              {[0, 1, 2].map((i) => (
                <g key={`r${i}`} transform={`translate(${snap * (60 + i * 50)}, ${-snap * (22 + i * 22)}) rotate(${snap * (14 + i * 8)} 580 190)`}>
                  <rect x={410 + i * 96} y={156} width={96} height={72} rx={34} fill="none" stroke={INK} strokeWidth={15} />
                </g>
              ))}
            </g>
            {snap > 0.05 && <>
              <line x1={368} y1={128} x2={404} y2={86} stroke={INK} strokeWidth={12} strokeLinecap="round" />
              <line x1={380} y1={252} x2={424} y2={290} stroke={INK} strokeWidth={12} strokeLinecap="round" />
              <line x1={374} y1={190} x2={424} y2={190} stroke={INK} strokeWidth={12} strokeLinecap="round" />
            </>}
          </svg>
        </div>
      </Card>
      <StampLabel text="YASAL" x={640} y={560} at={snapT} frame={rel} rot={8} />
      <Card x={300} y={1130} w={460} h={140} rel={rel} delay={14} rot={1.6}>
        <div style={{ padding: '18px 32px', fontFamily: UNB, fontWeight: 900, fontSize: 34, color: INK, display: 'flex', alignItems: 'center', gap: 20, letterSpacing: '-0.02em' }}>
          <svg width={62} height={62} viewBox="0 0 24 24">
            <circle cx={12} cy={12} r={11} fill={GRN} stroke={INK} strokeWidth={1.6} />
            <path d="M7 12.5l3.2 3.2L17 8.8" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray={30} strokeDashoffset={30 * (1 - p01((rel - 18) / 12))} />
          </svg>
          mecburi değil
        </div>
      </Card>
      <Chip x={130} y={1310} text="yasal hak" rel={rel - 20} rot={-1.4} />
      <Chip x={520} y={1310} text="zincir koptu" rel={rel - 26} accent rot={1.6} />
    </Dive>
  );
};

// ——— S3: yazılan balon + kırmızı X + damga ———
const S3: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const stampT = Math.round((E.xstamp - S[2]) * FPS);
  const stamp = spring({ frame: rel - stampT, fps: FPS, config: { damping: 9, mass: 0.8 }, durationInFrames: 16 });
  const typed = Math.max(0, Math.min(7, Math.round(clampI(rel, 10, 26) * 7)));
  const wobble = Math.sin((frame - stampT) / 5) * clampI(rel, stampT, stampT + 18) * (1 - clampI(rel, stampT + 18, stampT + 34)) * 2.4;
  return (
    <Dive rel={rel}>
      <Card x={90} y={260} w={900} h={840} rel={rel} rot={1}>
        <svg width={886} height={826} viewBox="0 0 886 826">
          <rect x={40} y={36} width={620} height={78} rx={16} fill={YEL} />
          <text x={64} y={92} fontFamily={UNB} fontWeight={900} fontSize={42} fill={INK} letterSpacing="-1">mecburi gibi gösterse</text>
          <g transform="translate(0, 70)">
            <rect x={70} y={330} width={746} height={250} rx={18} fill={PAPER} stroke={INK} strokeWidth={11} />
            <rect x={70} y={330} width={746} height={52} rx={18} fill={INK} />
            <circle cx={116} cy={356} r={10} fill={YEL} /><circle cx={152} cy={356} r={10} fill={GRAY} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={i} x1={140 + i * 100} y1={420} x2={140 + i * 100} y2={545} stroke={GRAY} strokeWidth={6}
                opacity={0.16 + (Math.sin((frame + i * 12) / 14) + 1) * 0.1} />
            ))}
            <g transform={`translate(180, 70) rotate(${wobble})`}>
              <rect x={0} y={0} width={420} height={170} rx={34} fill={PAPER} stroke={INK} strokeWidth={10} />
              <path d="M100 168 l16 54 42 -54" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
              <text x={210} y={112} textAnchor="middle" fontFamily={UNB} fontWeight={900} fontSize={58} fill={INK} letterSpacing="-1">
                {'MECBURİ'.slice(0, typed)}{typed < 7 && frame % 14 < 7 ? '|' : ''}
              </text>
            </g>
            {/* tek kırmızı: X */}
            <g transform={`translate(430, 40) rotate(${-18 + stamp * 10}) scale(${0.4 + stamp * 0.7})`} opacity={stamp > 0.02 ? 1 : 0}>
              <line x1={0} y1={0} x2={190} y2={190} stroke={RED} strokeWidth={34} strokeLinecap="round" />
              <line x1={190} y1={0} x2={0} y2={190} stroke={RED} strokeWidth={34} strokeLinecap="round" />
            </g>
            {[0, 1].map((i) => {
              const ring = clampI(rel, stampT + i * 4, stampT + 22 + i * 4);
              return (
                <circle key={i} cx={525} cy={135} r={60 + ring * 130} fill="none" stroke={INK} strokeWidth={8}
                  opacity={ring > 0 && ring < 1 ? (1 - ring) * 0.55 : 0} />
              );
            })}
          </g>
        </svg>
      </Card>
      <StampLabel text="ÖYLE DEĞİL" x={430} y={790} at={stampT} frame={rel} rot={7} />
      <FileChip x={120} y={1120} name="banka_kayit.txt" rel={rel - 6} />
      <Chip x={120} y={1210} text="göstermelik" rel={rel - 12} rot={-1.5} />
      <Chip x={540} y={1210} text="gerçek değil" rel={rel - 18} accent rot={1.3} />
    </Dive>
  );
};

// ——— S4: 3 adım (tek kırmızı: ilerleme çizgisi) ———
const S4: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const strike = clampI(rel, Math.round((E.strike - S[3]) * FPS), Math.round((E.strike - S[3]) * FPS) + 10);
  const rows = [
    { d: 0, num: '1', label: 'Krediyi al', sub: 'her şey yasal' },
    { d: Math.round((E.adim2 - S[3]) * FPS), num: '2', label: 'Şubeye gitme', sub: 'internet yeter' },
    { d: Math.round((E.adim3 - S[3]) * FPS), num: '3', label: 'Poliçeyi iptal et', sub: 'dilekçe yeterli' },
  ];
  return (
    <Dive rel={rel}>
      <div style={{ position: 'absolute', left: 70, top: 270, width: 940 }}>
        {rows.map((r, i) => {
          const p = p01((rel - r.d) / 10);
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 30, marginBottom: 30,
              background: PAPER, border: `7px solid ${INK}`, borderRadius: 30, padding: '26px 32px',
              boxShadow: '14px 14px 0 #141414', opacity: p, width: 880,
              transform: `rotate(${i % 2 ? 0.8 : -0.8}deg) scale(${0.85 + p * 0.15})`,
            }}>
              <div style={{
                width: 92, height: 92, borderRadius: 22, background: [RED, BLU, GRN][i], color: '#FFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: UNB, fontWeight: 900, fontSize: 46, border: `6px solid ${INK}`, flexShrink: 0,
                transform: `rotate(${(i % 2 ? 3 : -3) + Math.sin((frame + i * 20) / 20) * 1.5}deg)`,
              }}>{r.num}</div>
              <svg width={130} height={100} viewBox="0 0 130 100" style={{ flexShrink: 0 }}>
                {i === 0 && <><rect x={10} y={14} width={100} height={70} rx={12} fill={PAPER} stroke={INK} strokeWidth={7} />
                  <g transform={`rotate(${frame * 6} 60 49)`}><circle cx={60} cy={49} r={20} fill={YEL} stroke={INK} strokeWidth={5} /><text x={60} y={59} textAnchor="middle" fontFamily={UNB} fontWeight={900} fontSize={22} fill={INK}>₺</text></g></>}
                {i === 1 && <><rect x={26} y={26} width={78} height={62} rx={9} fill={PAPER} stroke={INK} strokeWidth={7} /><rect x={16} y={14} width={98} height={18} rx={7} fill={INK} />
                  <line x1={12} y1={92} x2={116} y2={12} stroke={INK} strokeWidth={11} strokeLinecap="round" strokeDasharray={140} strokeDashoffset={140 * (1 - strike)} /></>}
                {i === 2 && <><rect x={22} y={12} width={84} height={76} rx={9} fill={PAPER} stroke={INK} strokeWidth={7} /><line x1={38} y1={36} x2={90} y2={36} stroke={GRAY} strokeWidth={7} strokeLinecap="round" /><line x1={38} y1={58} x2={76} y2={58} stroke={GRAY} strokeWidth={7} strokeLinecap="round" />
                  <line x1={26} y1={84} x2={102} y2={16} stroke={INK} strokeWidth={11} strokeLinecap="round" strokeDasharray={120} strokeDashoffset={120 * (1 - p01((rel - r.d) / 12))} /></>}
              </svg>
              <div style={{ flex: 1, position: 'relative' }}>
                <div style={{ fontFamily: UNB, fontWeight: 900, fontSize: 40, color: INK, position: 'relative', width: 'fit-content', letterSpacing: '-0.02em' }}>
                  {r.label}
                  {i === 1 && <div style={{ position: 'absolute', left: 0, top: '52%', height: 10, background: RED, borderRadius: 5, width: strike * 330 }} />}
                </div>
                <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 26, color: GRAY, marginTop: 6 }}>{r.sub}</div>
              </div>
            </div>
          );
        })}
        <svg style={{ position: 'absolute', left: 18, top: 0 }} width={20} height={620}>
          <line x1={10} y1={60} x2={10} y2={560} stroke="#C6C2B8" strokeWidth={6} strokeDasharray="12 12" />
          <line x1={10} y1={60} x2={10} y2={60 + p01(rel / 60) * 500} stroke={RED} strokeWidth={6} />
        </svg>
      </div>
      <StampLabel text="İPTAL ✓" x={600} y={1080} at={Math.round((E.iptal - S[3]) * FPS)} frame={rel} rot={-12} />
      <FileChip x={130} y={1150} name="dilekce.docx" rel={rel - 18} />
      <Chip x={130} y={1240} text="şubeye gitme" rel={rel - 22} rot={-1.4} />
      <Chip x={560} y={1240} text="dilekçe yeter" rel={rel - 28} accent rot={1.5} />
    </Dive>
  );
};

// ——— S5: cüzdana akan paralar (çıpa) — tek kırmızı: cüzdan ———
const S5: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const coin = (i: number) => {
    const p = ((frame * 0.02 + i / 10) % 1);
    const depth = i % 3 === 0 ? 0.72 : 1;
    const x = 130 + p * 430 + (i % 2 ? 18 : -12);
    const y = 640 - Math.sin(p * Math.PI) * (210 + (i % 4) * 26) + p * -60;
    return { x, y, p, depth };
  };
  return (
    <Dive rel={rel}>
      <Card x={90} y={260} w={900} h={840} rel={rel} rot={-1}>
        <div style={{ padding: '56px 56px 0' }}>
          <div style={{
            fontFamily: UNB, fontWeight: 900, fontSize: 52, lineHeight: 1.15, color: INK, letterSpacing: '-0.02em',
            opacity: p01(rel / 8), transform: `translateY(${(1 - p01(rel / 8)) * 30}px)`,
          }}>
            <div>paranı</div>
            <div><Mark rel={rel - 3}>kuruşu kuruşuna</Mark></div>
          </div>
          <PunchText text="GERİ ALIRSIN." rel={rel} size={62} color={RED} start={5} />
        </div>
        <svg style={{ position: 'absolute', left: 0, top: 0 }} width={900} height={840}>
          <path d="M110 700 Q 320 430 540 600" fill="none" stroke="#C6C2B8" strokeWidth={10} strokeDasharray="18 16"
            strokeDashoffset={(1 - p01(rel / 20)) * 700} />
        </svg>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
          const c = coin(i);
          return (
            <div key={i} style={{
              position: 'absolute', left: c.x, top: c.y, opacity: (rel > 3 ? 1 : 0) * (c.depth < 1 ? 0.7 : 1),
              transform: `rotate(${c.p * 360}deg) scale(${c.depth})`,
            }}>
              <svg width={100} height={100} viewBox="0 0 104 104">
                <circle cx={52} cy={52} r={46} fill={YEL} stroke={INK} strokeWidth={8} />
                <text x={52} y={70} textAnchor="middle" fontFamily={UNB} fontWeight={900} fontSize={44} fill={INK}>₺</text>
              </svg>
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 450, top: 545 }}>
          <svg width={380} height={280} viewBox="0 0 380 280">
            <g transform={`rotate(${Math.sin(frame / 9) * 3} 72 70)`}>
              <path d="M72 70 a82 46 0 0 1 236 0" fill="none" stroke={INK} strokeWidth={11} />
            </g>
            {/* tek kırmızı: cüzdan */}
            <rect x={34} y={70} width={312} height={190} rx={28} fill={RED} stroke={INK} strokeWidth={11} />
            <path d="M34 104 h312" stroke={INK} strokeWidth={10} />
            <rect x={238} y={140} width={130} height={76} rx={18} fill={PAPER} stroke={INK} strokeWidth={10} />
            <circle cx={300} cy={178} r={14} fill={INK} />
            {[0, 1, 2].map((i) => {
              const tw = (Math.sin((frame + i * 8) / 7) + 1) / 2;
              return (
                <g key={i} opacity={tw * 0.9}>
                  <line x1={120 + i * 60} y1={40} x2={120 + i * 60} y2={16} stroke={YEL} strokeWidth={8} strokeLinecap="round" />
                  <line x1={112 + i * 60} y1={30} x2={128 + i * 60} y2={30} stroke={YEL} strokeWidth={8} strokeLinecap="round" />
                </g>
              );
            })}
          </svg>
        </div>
      </Card>
      <StampLabel text="KURUŞU KURUŞUNA" x={140} y={880} at={Math.round((E.vurgu - S[4]) * FPS)} frame={rel} rot={6} size={30} />
      <FileChip x={130} y={1120} name="iade_hesap.csv" rel={rel - 6} />
      <Chip x={130} y={1210} text="geri ödeme" rel={rel - 10} rot={-1.5} />
      <Chip x={560} y={1210} text="kuruşu kuruşuna" rel={rel - 16} accent rot={1.4} />
    </Dive>
  );
};

// ——— S6: CTA — rehber HEM VİDEO HEM PDF: oynayan video kartı + sayfa çevirmeli PDF ———
const S6: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const typed = Math.max(0, Math.min(7, Math.round(clampI(frame, Math.round(E.yaz * FPS), Math.round(E.yaz * FPS) + 16) * 7)));
  const send = spring({ frame: frame - Math.round(E.gonder * FPS), fps: FPS, config: { damping: 9 }, durationInFrames: 18 });
  const fly = spring({ frame: frame - Math.round(E.ucur * FPS), fps: FPS, config: { damping: 14 }, durationInFrames: 28 });
  // video efekti: oynayan ilerleme + nabız play + hareketli sahne + sayaç
  const vProg = (frame % 150) / 150;
  const playPulse = 1 + Math.sin(frame / 7) * 0.05;
  const sec = Math.floor(vProg * 23);
  // PDF animasyonu: çevrilen sayfalar (6 sn döngü)
  const flipT = (frame % 180) / 180;
  return (
    <Dive rel={rel}>
      <div style={{ position: 'absolute', left: 70, top: 300, width: 940 }}>
        <div style={{
          marginTop: 26, background: PAPER, border: `7px solid ${INK}`, borderRadius: 30,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 34px',
          width: 880, boxShadow: '14px 14px 0 #141414',
          opacity: p01((rel - 5) / 10), transform: `translateY(${(1 - p01((rel - 5) / 10)) * 30}px) rotate(${-0.8 + Math.sin(frame / 22) * 0.3}deg)`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            <svg width={92} height={92} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill={PAPER} stroke={INK} strokeWidth={1.8} /><circle cx={12} cy={9.6} r={3.4} fill="none" stroke={INK} strokeWidth={1.5} /><path d="M5.6 19 q6.4 -6 12.8 0" fill="none" stroke={INK} strokeWidth={1.5} strokeLinecap="round" /></svg>
            <div style={{ fontFamily: UNB, fontWeight: 900, fontSize: 62, color: INK, letterSpacing: '-0.02em', minWidth: 380 }}>
              {'SİGORTA'.slice(0, typed)}<span style={{ opacity: typed < 7 && frame % 16 < 8 ? 1 : 0, color: GRAY }}>|</span>
            </div>
          </div>
          <div style={{
            width: 110, height: 110, borderRadius: '50%', background: RED, border: `6px solid ${INK}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `scale(${0.4 + send * 0.7 + Math.sin(frame / 8) * (send > 0.9 ? 0.03 : 0)})`,
            boxShadow: '8px 8px 0 rgba(20,20,20,0.2)',
          }}>
            <svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" /></svg>
          </div>
        </div>
        {[0, 1, 2, 3].map((i) => {
          const t0 = Math.round(E.gonder * FPS) + i * 10;
          const p = clampI(frame, t0, t0 + 34);
          return (
            <div key={i} style={{
              position: 'absolute', left: 760 + (i % 2 ? 40 : -30) + p * (i % 2 ? 30 : -20), top: 120 - p * 180,
              opacity: p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0,
            }}>
              <svg width={54} height={54} viewBox="0 0 24 24">
                <path d="M12 21s-7.5-4.9-10-9.3C.5 8 2.5 4.5 6 4.5c2 0 3.4 1.2 4 2.2.6-1 2-2.2 4-2.2 3.5 0 5.5 3.5 4 7.2C19.5 16.1 12 21 12 21z" fill={i % 2 ? RED : YEL} stroke={INK} strokeWidth={1.6} />
              </svg>
            </div>
          );
        })}
      </div>

      {/* VİDEO kartı — oynuyor efekti */}
      <Card x={90} y={480} w={470} h={390} rel={rel} delay={8} rot={-1.4}>
        <div style={{ position: 'absolute', left: 22, top: 22, width: 412, height: 258, border: `6px solid ${INK}`, borderRadius: 18, overflow: 'hidden', background: PAPER }}>
          <svg width={400} height={246} viewBox="0 0 400 246" style={{ position: 'absolute', left: 0, top: 0 }}>
            {/* hareketli sahne: yükselen yol + ilerleyen madeni para */}
            <path d="M20 210 Q 150 190 210 140 T 380 50" fill="none" stroke={LGRAY} strokeWidth={8} strokeDasharray="14 12"
              strokeDashoffset={(1 - vProg) * 420} />
            <g transform={`translate(${20 + vProg * 356}, ${210 - vProg * 148 - Math.sin(vProg * Math.PI) * 18}) rotate(${vProg * 320})`}>
              <circle r={22} fill={YEL} stroke={INK} strokeWidth={6} />
              <text y={9} textAnchor="middle" fontFamily={UNB} fontWeight={900} fontSize={22} fill={INK}>₺</text>
            </g>
          </svg>
          {/* oynat düğmesi — nabız */}
          <div style={{ position: 'absolute', left: '50%', top: '50%', transform: `translate(-50%,-50%) scale(${playPulse})` }}>
            <svg width={92} height={92} viewBox="0 0 92 92">
              <circle cx={46} cy={46} r={40} fill={RED} stroke={INK} strokeWidth={7} />
              <path d="M38 30 L66 46 L38 62 Z" fill="#FFF" stroke="#FFF" strokeWidth={4} strokeLinejoin="round" />
            </svg>
          </div>
          {/* sayaç */}
          <div style={{ position: 'absolute', right: 12, top: 10, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: '#FFF', background: INK, padding: '4px 12px', borderRadius: 8, letterSpacing: 0 }}>
            0:{String(sec).padStart(2, '0')} / 0:23
          </div>
        </div>
        {/* video ilerleme çubuğu */}
        <div style={{ position: 'absolute', left: 22, top: 300, width: 412, height: 18, border: `5px solid ${INK}`, borderRadius: 999, background: PAPER, overflow: 'hidden' }}>
          <div style={{ width: `${vProg * 100}%`, height: '100%', background: RED, borderRadius: 999 }} />
        </div>
        <div style={{ position: 'absolute', left: 22, top: 338, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: GRAY }}>rehber_video.mp4</div>
        <div style={{ position: 'absolute', right: 20, top: 330, fontFamily: UNB, fontWeight: 900, fontSize: 22, color: INK, background: YEL, border: `4px solid ${INK}`, borderRadius: 10, padding: '4px 14px' }}>VİDEO</div>
      </Card>

      {/* PDF kartı — çevrilen sayfalar */}
      <Card x={590} y={480} w={350} h={390} rel={rel} delay={16} rot={1.6}>
        <div style={{ position: 'absolute', left: 176, top: 30, width: 132, height: 238, background: PAPER, border: `6px solid ${INK}`, borderRadius: 12 }}>
          <div style={{ background: YEL, borderBottom: `5px solid ${INK}`, borderRadius: 6, padding: '10px 4px', textAlign: 'center', fontFamily: UNB, fontWeight: 900, fontSize: 22, color: INK, letterSpacing: '-0.02em' }}>REHBER</div>
          <div style={{ padding: '16px 12px' }}>
            {[0, 1, 2].map((j) => <div key={j} style={{ height: 7, background: LGRAY, borderRadius: 4, marginBottom: 13, width: `${72 + j * 10}%` }} />)}
          </div>
        </div>
        {[0, 1, 2].map((i) => {
          const start = 0.12 + i * 0.26;
          const fp = clampI(flipT, start, start + 0.16);
          return (
            <div key={i} style={{
              position: 'absolute', left: 176, top: 30, width: 132, height: 238,
              background: PAPER, border: `6px solid ${INK}`, borderRadius: 12,
              transformOrigin: 'left center', transform: `scaleX(${1 - 2 * fp}) rotate(${i * 0.6}deg)`,
              zIndex: 5 - i,
            }}>
              <div style={{ padding: '18px 12px' }}>
                {[0, 1, 2].map((j) => <div key={j} style={{ height: 7, background: LGRAY, borderRadius: 4, marginBottom: 13, width: `${70 + ((i + j) % 3) * 12}%` }} />)}
              </div>
            </div>
          );
        })}
        <div style={{ position: 'absolute', left: 26, top: 306, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: GRAY }}>rehber.pdf</div>
        <div style={{ position: 'absolute', right: 22, top: 298, fontFamily: UNB, fontWeight: 900, fontSize: 22, color: INK, background: YEL, border: `4px solid ${INK}`, borderRadius: 10, padding: '4px 14px' }}>PDF</div>
      </Card>

      {/* yorum alanına uçan rehber kopyası */}
      <div style={{
        position: 'absolute', left: 700, top: 520,
        transform: `translate(${fly * 220}px, ${-fly * 430}px) rotate(${-26 + fly * 16}deg) scale(${0.7 + fly * 0.4})`,
        opacity: fly > 0 && fly < 0.995 ? 1 : 0,
      }}>
        <svg width={240} height={300} viewBox="0 0 240 300">
          <rect x={14} y={14} width={212} height={272} rx={18} fill={PAPER} stroke={INK} strokeWidth={9} />
          <rect x={14} y={14} width={212} height={90} rx={18} fill={YEL} />
          <rect x={14} y={74} width={212} height={30} fill={YEL} />
          <text x={120} y={78} textAnchor="middle" fontFamily={UNB} fontWeight={900} fontSize={36} fill={INK} letterSpacing="-1">REHBER</text>
          {[0, 1, 2, 3].map((i) => <line key={i} x1={44} y1={150 + i * 40} x2={196} y2={150 + i * 40} stroke={GRAY} strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}
        </svg>
      </div>
      <svg style={{ position: 'absolute', left: 620, top: 140, opacity: fly * (1 - fly) * 4 }} width={440} height={520}>
        <path d={`M100 420 Q 230 240 340 20`} fill="none" stroke={INK} strokeWidth={8} strokeDasharray="10 26" strokeLinecap="round" />
      </svg>

      {/* CTA pil */}
      <div style={{
        position: 'absolute', left: 110, top: 1010,
        transform: `rotate(-1.6deg) scale(${0.8 + p01((rel - 28) / 10) * 0.2}, ${0.8 + p01((rel - 28) / 10) * 0.2 + Math.max(0, 0.06 - Math.abs(rel - 40) * 0.004)})`,
        opacity: p01((rel - 28) / 10),
      }}>
        <div style={{
          fontFamily: UNB, fontWeight: 900, fontSize: 42, color: '#FFF', background: RED,
          border: `6px solid ${INK}`, padding: '20px 36px', borderRadius: 22, boxShadow: '12px 12px 0 #141414', whiteSpace: 'nowrap',
          letterSpacing: '-0.02em',
        }}>YORUMA “SİGORTA” YAZ</div>
      </div>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const p = clampI(rel, 32 + i * 3, 90 + i * 3);
        return (
          <div key={i} style={{
            position: 'absolute', left: 120 + i * 105, top: 880 + p * 240,
            opacity: p > 0 && p < 1 ? 0.85 : 0,
            transform: `rotate(${p * 260 + i * 40}deg)`,
          }}>
            <div style={{ width: 18, height: 18, borderRadius: 5, background: [YEL, RED, GRAY, INK][i % 4], border: `3px solid ${INK}` }} />
          </div>
        );
      })}
      <StampLabel text="GÖNDER" x={620} y={330} at={Math.round((E.gonder - S[5]) * FPS)} frame={rel} rot={8} />
      <FileChip x={130} y={1150} name="rehber_video.mp4" rel={rel - 32} />
      <FileChip x={520} y={1150} name="rehber.pdf" rel={rel - 38} />
      <Chip x={60} y={1250} text="video + pdf" rel={rel - 42} accent rot={-1.4} />
      <Chip x={380} y={1250} text="1 tıkla gelir" rel={rel - 48} rot={1.2} />
      <Chip x={720} y={1250} text="ücretsiz" rel={rel - 54} rot={-1.2} />
    </Dive>
  );
};

// ——— maskot şeridi: Kalem (src/maskot paketi, DEĞİŞMEDEN) — alt şerit y1700+ ———
// Jestler söylenene göre: şaşkınlık → onay → uyarı → adım → kutlama → yorum → el sallama
const M_CUES: TimedCue[] = [
  { sec: 0, g: 'shrug', e: 'saskin', place: 'corner', flip: false },
  { sec: 4.74, g: 'thumbs', e: 'mutlu', place: 'corner', flip: false },
  { sec: 7.23, g: 'stop', e: 'ciddi', place: 'corner', flip: false },
  { sec: 9.6, g: 'explain', e: 'normal', place: 'corner', flip: false },
  { sec: 13.86, g: 'celebrate', e: 'mutlu', place: 'corner', flip: false },
  { sec: 16.56, g: 'pointDown', e: 'mutlu', place: 'corner', flip: false },
  { sec: 21.5, g: 'wave', e: 'mutlu', place: 'corner', flip: false },
];
const M_WORDS: Word[] = VID003_WORDS.map((w) => ({ text: w.w, start: w.s, end: w.e }));
// Host 1920×1080 için konumlanır; scale(0.54) + kaydırma ile 'corner' (1640,640,260)
// portrede (100, 1698) noktasına, 140px genişliğe oturur.
const MascotStrip: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{
    position: 'absolute', left: -786, top: 1352, width: 1920, height: 1080,
    transform: 'scale(0.54)', transformOrigin: '0 0', pointerEvents: 'none',
  }}>
    <Host cues={M_CUES} now={frame / FPS} words={M_WORDS} tick={frame} brand="arc" />
  </div>
);

// ——— ana: nokta desenli beyaz kâğıt + hafif sarsıntı ———
export const VID003Listeli: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let active = 0;
  S.forEach((s, i) => { if (t >= s) active = i; });
  const rel = frame - Math.round(S[active] * FPS);
  // hafif ekran sarsıntısı (damga anları)
  let shake = 0;
  SHAKE.forEach((e) => { if (frame >= e && frame < e + 12) shake += 5 * (1 - (frame - e) / 12); });
  const sx = Math.sin(frame * 2.3) * shake;
  const sy = Math.cos(frame * 2.9) * shake;
  return (
    <AbsoluteFill>
      <Audio src={staticFile('vid003-ses.mp3')} />
      <AbsoluteFill style={{
        backgroundColor: PAPER,
        backgroundImage: 'radial-gradient(circle, rgba(20,20,20,0.08) 1.6px, transparent 1.6px)',
        backgroundSize: '26px 26px',
        overflow: 'hidden',
      }}>
        <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px)` }}>
          {active === 0 && <S1 rel={rel} frame={frame} />}
          {active === 1 && <S2 rel={rel} frame={frame} />}
          {active === 2 && <S3 rel={rel} frame={frame} />}
          {active === 3 && <S4 rel={rel} frame={frame} />}
          {active === 4 && <S5 rel={rel} frame={frame} />}
          {active === 5 && <S6 rel={rel} frame={frame} />}
          <MascotStrip frame={frame} />
        </AbsoluteFill>
        <Karaoke frame={frame} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

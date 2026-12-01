// VID003.tsx (v4) — PROFESYONEL animasyon denemesi. Kalite çıpası: para→cüzdan akışı.
// Her sahne sürekli canlı (1 sn donma YOK): akan paralar, sallanan zincir, tip yazan balon,
// çizilen çentikler, ışık kıvılcımları, kalp kabarcıkları, konfeti. Düzen v3: üst başlık YOK,
// anlatım hero poster kart içinde; karaoke alt bantta (2 kelimelik gruplar); sağ-üst boş.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, Audio, staticFile, interpolate, Easing } from 'remotion';
import { VID003_WORDS } from './vid003-words';

const BG = '#F4F4F2';
const INK = '#141414';
const RED = '#E8442E';
const YEL = '#FFD84D';
const BLU = '#2D6BFF';
const GRN = '#22B14C';
const PAPER = '#FFFFFF';
const GRAY = '#C6C2B8';
const DISP = '"Poppins", sans-serif';
const FPS = 30;
const DUR = 690;

const S = [0.3, 4.74, 7.23, 9.6, 13.86, 16.56];
const E = { kes: 1.86, fiyat: 2.58, snap: 6.39, xstamp: 8.8, adim2: 11.07, strike: 11.91, adim3: 12.54, iptal: 13.11, yaz: 17.19, gonder: 17.88, ucur: 21.51 };

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const p01 = (v: number) => interpolate(v, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
const clampInterp = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

// ——— karaoke: 2 kelimelik gruplar ———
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
    <div style={{ position: 'absolute', left: 40, top: 1400, width: 1000, textAlign: 'center' }}>
      {prev && (
        <div style={{ fontFamily: DISP, fontWeight: 800, fontSize: 40, color: GRAY, opacity: 0.55, marginBottom: 14 }}>
          {prev.ws.map((w) => w.w).join(' ')}
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
        {c.ws.map((w, i) => {
          const active = t >= w.s && t < w.e + 0.22;
          return (
            <span key={i} style={{
              fontFamily: DISP, fontWeight: 800, fontSize: 66, lineHeight: 1.12,
              color: active ? '#FFF' : '#8F8B81',
              background: active ? RED : 'transparent',
              padding: active ? '6px 26px' : '6px 4px', borderRadius: 16,
              transform: active ? 'scale(1.06) rotate(-1deg)' : 'none',
              boxShadow: active ? '0 10px 24px rgba(232,68,46,0.35)' : 'none',
            }}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};

// ——— ortak parçalar ———
const Mark: React.FC<{ children: React.ReactNode; rel?: number }> = ({ children, rel = 0 }) => {
  const w = p01(rel / 10);
  return (
    <span style={{ position: 'relative', display: 'inline-block', padding: '0 14px', transform: 'rotate(-1deg)', isolation: 'isolate' }}>
      <span style={{
        position: 'absolute', left: 0, top: '12%', height: '88%', width: `${w * 100}%`,
        background: YEL, borderRadius: 8, zIndex: 0, boxShadow: 'inset 0 -8px 0 rgba(0,0,0,0.07)',
      }} />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
};

const Card: React.FC<{ x: number; y: number; w: number; h: number; rel: number; rot?: number; children: React.ReactNode; delay?: number }> = ({ x, y, w, h, rel, rot = -1.2, children, delay = 0 }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const pop = spring({ frame: rel - delay, fps, config: { damping: 11, mass: 0.9 }, durationInFrames: 20 });
  const bob = Math.sin((frame + delay * 7) / 24) * 3;
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h,
      background: PAPER, border: `7px solid ${INK}`, borderRadius: 30,
      boxShadow: '0 26px 54px rgba(20,20,20,0.18)',
      transform: `translateY(${bob}px) rotate(${rot}deg) scale(${0.8 + pop * 0.2})`, opacity: pop > 0.02 ? 1 : 0,
      overflow: 'hidden',
    }}>{children}</div>
  );
};

const Dashes: React.FC<{ x: number; y: number; rot?: number; rel: number; color?: string }> = ({ x, y, rot = 0, rel, color = INK }) => {
  const p = p01(rel / 8);
  return (
    <svg style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, opacity: p * 0.7 }} width={170} height={54}>
      {[0, 1, 2].map((i) => (
        <line key={i} x1={i * 52} y1={10 + (i % 2) * 24} x2={i * 52 + 32} y2={10 + (i % 2) * 24} stroke={color} strokeWidth={8} strokeLinecap="round" />
      ))}
    </svg>
  );
};

const Chip: React.FC<{ x: number; y: number; text: string; rel: number; red?: boolean; rot?: number }> = ({ x, y, text, rel, red, rot = -1.5 }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const pop = spring({ frame: rel, fps, config: { damping: 12 }, durationInFrames: 16 });
  const bob = Math.sin((frame + x) / 26) * 2;
  return (
    <div style={{
      position: 'absolute', left: x, top: y + bob, transform: `rotate(${rot}deg) scale(${0.7 + pop * 0.3})`, opacity: pop > 0.02 ? 1 : 0,
      fontFamily: DISP, fontWeight: 800, fontSize: 40, color: red ? '#FFF' : INK,
      background: red ? RED : PAPER, border: `5px solid ${INK}`, padding: '14px 32px', borderRadius: 999,
      boxShadow: '5px 8px 0 rgba(20,20,20,0.16)', whiteSpace: 'nowrap',
    }}>{text}</div>
  );
};

// kelime kelime punch giriş
const PunchText: React.FC<{ text: string; rel: number; size: number; color: string; shadow?: string; start?: number }> = ({ text, rel, size, color, shadow, start = 0 }) => {
  const chars = text.split('');
  return (
    <div style={{ fontFamily: DISP, fontWeight: 800, fontSize: size, color, lineHeight: 1.06, textShadow: shadow, display: 'flex', flexWrap: 'nowrap', whiteSpace: 'nowrap' }}>
      {chars.map((ch, i) => {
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
};

// ——— S1: bankadan akan paralar + makasla kesilen poliçe ———
const S1: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const snip = clampInterp(rel, Math.round((E.kes - S[0]) * FPS), Math.round((E.kes - S[0]) * FPS) + 8);
  const cut = Easing.out(Easing.cubic)(snip);
  const tag = spring({ frame: rel - Math.round((E.fiyat - S[0]) * FPS), fps: FPS, config: { damping: 9, mass: 0.8 }, durationInFrames: 18 });
  const line = p01(rel / 18);
  return (
    <>
      <Card x={90} y={260} w={900} h={840} rel={rel} rot={-1}>
        <svg width={886} height={826} viewBox="0 0 886 826">
          {/* poster şerit */}
          <rect x={40} y={36} width={470} height={78} rx={16} fill={YEL} />
          <text x={70} y={90} fontFamily={DISP} fontWeight={800} fontSize={52} fill={INK}>hayat sigortası</text>
          {/* banka */}
          <g transform="translate(20, 240)">
            <rect x={40} y={160} width={330} height={230} rx={14} fill={BG} stroke={INK} strokeWidth={10} />
            <rect x={20} y={122} width={370} height={52} rx={12} fill={INK} />
            {[80, 155, 230, 305].map((x, i) => (
              <rect key={x} x={x} y={182} width={44} height={196} fill={PAPER} stroke={INK} strokeWidth={9}
                opacity={0.92 + Math.sin((frame + i * 14) / 16) * 0.08} />
            ))}
            <rect x={150} y={288} width={90} height={102} fill={INK} />
          </g>
          {/* bankadan çıkan para akışı (döngü) */}
          {[0, 1, 2].map((i) => {
            const p = ((frame * 0.011 + i / 3) % 1);
            return (
              <g key={i} transform={`translate(${190 + p * 60}, ${640 - p * 300}) rotate(${-12 + p * 26})`} opacity={(1 - p) * 0.85}>
                <rect x={0} y={0} width={92} height={52} rx={8} fill={GRN} stroke={INK} strokeWidth={6} />
                <circle cx={46} cy={26} r={12} fill="none" stroke={INK} strokeWidth={5} />
              </g>
            );
          })}
          {/* kesim çizgisi çizilir */}
          <line x1={508} y1={130} x2={508} y2={330} stroke={RED} strokeWidth={8} strokeDasharray="16 14"
            strokeDashoffset={(1 - line) * 220} opacity={1 - cut * 0.7} />
          {/* poliçe — kesilince iki parça süzülür */}
          <g transform={`translate(${330 + cut * 210}, ${150 - cut * 40 + Math.sin(frame / 20) * 4}) rotate(${-8 + cut * 26 + Math.sin(frame / 26) * 1.5})`}>
            <path d="M0 0 h190 l-20 44 20 44 h-190 z" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <line x1={22} y1={28} x2={140} y2={28} stroke={RED} strokeWidth={10} strokeLinecap="round" />
            <line x1={22} y1={62} x2={110} y2={62} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          </g>
          <g transform={`translate(${520 + cut * 40}, ${230 + cut * 30 + Math.sin(frame / 22 + 2) * 4}) rotate(${6 - cut * 12 + Math.cos(frame / 24) * 1.5})`}>
            <path d="M0 0 h190 l20 44 -20 44 h-190 z" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <line x1={38} y1={28} x2={162} y2={28} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <line x1={62} y1={62} x2={162} y2={62} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          </g>
          {/* makas — kesim anında kapanır, sonra hafif sallanır */}
          <g transform={`translate(520, 350) rotate(${-30 + cut * 26 + Math.sin(frame / 18) * 2})`}>
            <circle cx={0} cy={110} r={28} fill="none" stroke={INK} strokeWidth={12} />
            <circle cx={50} cy={110} r={28} fill="none" stroke={INK} strokeWidth={12} />
            <line x1={10} y1={88} x2={76} y2={-36} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <line x1={40} y1={88} x2={-26} y2={-36} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          </g>
          {/* kesim kıvılcımları */}
          {cut > 0.25 && [0, 1, 2].map((i) => {
            const sp = clampInterp(rel, Math.round((E.kes - S[0]) * FPS) + 4 + i * 3, Math.round((E.kes - S[0]) * FPS) + 16 + i * 3);
            return (
              <g key={i} opacity={1 - sp}>
                <line x1={508} y1={130 + i * 100} x2={545 + sp * 40} y2={100 + i * 100 - sp * 30} stroke={RED} strokeWidth={9} strokeLinecap="round" />
              </g>
            );
          })}
          {/* kesik parçadan sıçrayan paralar */}
          {cut > 0.4 && [0, 1].map((i) => {
            const p = ((frame * 0.02 + i / 2) % 1);
            return (
              <g key={i} transform={`translate(${760 + p * 60}, ${150 + p * 120}) rotate(${p * 200})`} opacity={(1 - p) * 0.8}>
                <circle cx={0} cy={0} r={16} fill={YEL} stroke={INK} strokeWidth={5} />
              </g>
            );
          })}
        </svg>
      </Card>
      {/* fiyat etiketi — pop + sarkaç */}
      <div style={{
        position: 'absolute', left: 580, top: 320,
        transform: `rotate(${2 + (1 - tag) * 18 + Math.sin(frame / 17) * 1.6}deg) scale(${0.5 + tag * 0.5})`, opacity: tag > 0.02 ? 1 : 0,
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 56, color: '#FFF', background: RED,
          padding: '18px 34px', borderRadius: 20, boxShadow: '0 18px 36px rgba(232,68,46,0.4)', whiteSpace: 'nowrap',
        }}>BİNLERCE ₺</div>
      </div>
      <Chip x={120} y={1180} text="kesilen hayat sigortası" rel={rel - 10} rot={-1.6} />
      <Chip x={640} y={1180} text="haberin bile yok" rel={rel - 16} red rot={1.4} />
      <Dashes x={100} y={1090} rel={rel - 8} />
    </>
  );
};

// ——— S2: sallanan zincir kopar + harf harf ZORUNLU DEĞİL ———
const S2: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const snapT = Math.round((E.snap - S[1]) * FPS);
  const snap = Easing.out(Easing.cubic)(clampInterp(rel, snapT, snapT + 12));
  const swing = Math.sin(frame / 16) * (1 - snap) * 3;
  return (
    <>
      <Card x={90} y={260} w={900} h={840} rel={rel} rot={1}>
        <div style={{ padding: '64px 60px 0' }}>
          <div style={{
            fontFamily: DISP, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: INK,
            opacity: p01(rel / 8), transform: `translateY(${(1 - p01(rel / 8)) * 30}px)`,
          }}>
            aslında <Mark rel={rel - 4}>yasal olarak</Mark>
          </div>
          <PunchText text="ZORUNLU DEĞİL." rel={rel} size={86} color={RED} shadow="6px 8px 0 rgba(232,68,46,0.18)" start={7} />
          {/* enerji çizgileri */}
          <svg width={780} height={80} style={{ display: 'block' }}>
            {[0, 1, 2, 3, 4].map((i) => {
              const p = p01((rel - 26 - i * 3) / 10);
              return (
                <line key={i}
                  x1={80 + i * 150} y1={16} x2={80 + i * 150 + (i % 2 ? 30 : -30)} y2={66}
                  stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={p * 0.5} />
              );
            })}
          </svg>
        </div>
        {/* zincir — kopana kadar sallanır */}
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
              <line x1={368} y1={128} x2={404} y2={86} stroke={RED} strokeWidth={12} strokeLinecap="round" />
              <line x1={380} y1={252} x2={424} y2={290} stroke={RED} strokeWidth={12} strokeLinecap="round" />
              <line x1={374} y1={190} x2={424} y2={190} stroke={RED} strokeWidth={12} strokeLinecap="round" />
            </>}
          </svg>
        </div>
      </Card>
      <Card x={300} y={1130} w={480} h={150} rel={rel} delay={14} rot={1.6}>
        <div style={{ padding: '22px 36px', fontFamily: DISP, fontWeight: 800, fontSize: 44, color: INK, display: 'flex', alignItems: 'center', gap: 22 }}>
          <svg width={72} height={72} viewBox="0 0 24 24">
            <circle cx={12} cy={12} r={11} fill={GRN} />
            <path d="M7 12.5l3.2 3.2L17 8.8" fill="none" stroke="#FFF" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"
              strokeDasharray={30} strokeDashoffset={30 * (1 - p01((rel - 18) / 12))} />
          </svg>
          mecburi değil
        </div>
      </Card>
      <Chip x={130} y={1310} text="yasal hak" rel={rel - 20} rot={-1.4} />
      <Chip x={520} y={1310} text="zincir koptu" rel={rel - 26} red rot={1.6} />
    </>
  );
};

// ——— S3: yazılan balon + sert X + dalgalanan cam ———
const S3: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const stamp = spring({ frame: rel - Math.round((E.xstamp - S[2]) * FPS), fps: FPS, config: { damping: 9, mass: 0.8 }, durationInFrames: 16 });
  const typed = Math.max(0, Math.min(7, Math.round(clampInterp(rel, 10, 26) * 7)));
  const wobble = Math.sin((frame - Math.round((E.xstamp - S[2]) * FPS)) / 5) * clampInterp(rel, Math.round((E.xstamp - S[2]) * FPS), Math.round((E.xstamp - S[2]) * FPS) + 18) * (1 - clampInterp(rel, Math.round((E.xstamp - S[2]) * FPS) + 18, Math.round((E.xstamp - S[2]) * FPS) + 34)) * 2.4;
  return (
    <>
      <Card x={90} y={260} w={900} h={840} rel={rel} rot={1}>
        <svg width={886} height={826} viewBox="0 0 886 826">
          <rect x={40} y={36} width={620} height={78} rx={16} fill={YEL} />
          <text x={70} y={90} fontFamily={DISP} fontWeight={800} fontSize={52} fill={INK}>mecburi gibi gösterse</text>
          {/* gişe camı — çizgiler parlar */}
          <g transform="translate(0, 70)">
            <rect x={70} y={330} width={746} height={250} rx={18} fill={BG} stroke={INK} strokeWidth={11} />
            <rect x={70} y={330} width={746} height={52} rx={18} fill={INK} />
            <circle cx={116} cy={356} r={10} fill={YEL} /><circle cx={152} cy={356} r={10} fill={RED} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <line key={i} x1={140 + i * 100} y1={420} x2={140 + i * 100} y2={545} stroke={INK} strokeWidth={6}
                opacity={0.14 + (Math.sin((frame + i * 12) / 14) + 1) * 0.09} />
            ))}
            {/* balon — tip yazılır, X gelince hafifçe sallanır */}
            <g transform={`translate(180, 70) rotate(${wobble})`}>
              <rect x={0} y={0} width={420} height={170} rx={34} fill={PAPER} stroke={INK} strokeWidth={10} />
              <path d="M100 168 l16 54 42 -54" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
              <text x={210} y={112} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={72} fill={INK}>
                {'MECBURİ'.slice(0, typed)}{typed < 7 && frame % 14 < 7 ? '|' : ''}
              </text>
            </g>
            {/* X damgası + darbe halkaları */}
            <g transform={`translate(430, 40) rotate(${-18 + stamp * 10}) scale(${0.4 + stamp * 0.7})`} opacity={stamp > 0.02 ? 1 : 0}>
              <line x1={0} y1={0} x2={190} y2={190} stroke={RED} strokeWidth={34} strokeLinecap="round" />
              <line x1={190} y1={0} x2={0} y2={190} stroke={RED} strokeWidth={34} strokeLinecap="round" />
            </g>
            {[0, 1].map((i) => {
              const ring = clampInterp(rel, Math.round((E.xstamp - S[2]) * FPS) + i * 4, Math.round((E.xstamp - S[2]) * FPS) + 22 + i * 4);
              return (
                <circle key={i} cx={525} cy={135} r={60 + ring * 130} fill="none" stroke={RED} strokeWidth={8}
                  opacity={ring > 0 && ring < 1 ? (1 - ring) * 0.7 : 0} />
              );
            })}
          </g>
        </svg>
      </Card>
      <Chip x={130} y={1180} text="göstermelik" rel={rel - 12} rot={-1.5} />
      <Chip x={560} y={1180} text="gerçek değil" rel={rel - 18} red rot={1.3} />
      <Dashes x={100} y={1090} rel={rel - 8} />
    </>
  );
};

// ——— S4: 3 adım — bağlantı çizgisi çizilir, rozetler döner, çentik atılır ———
const S4: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const strike = clampInterp(rel, Math.round((E.strike - S[3]) * FPS), Math.round((E.strike - S[3]) * FPS) + 10);
  const iptal = spring({ frame: rel - Math.round((E.iptal - S[3]) * FPS), fps: FPS, config: { damping: 9 }, durationInFrames: 16 });
  const rows = [
    { d: 0, num: '1', c: RED, label: 'Krediyi al', sub: 'her şey yasal' },
    { d: Math.round((E.adim2 - S[3]) * FPS), num: '2', c: BLU, label: 'Şubeye gitme', sub: 'internet yeter' },
    { d: Math.round((E.adim3 - S[3]) * FPS), num: '3', c: GRN, label: 'Poliçeyi iptal et', sub: 'dilekçe yeterli' },
  ];
  return (
    <>
      <div style={{ position: 'absolute', left: 70, top: 270, width: 940 }}>
        {rows.map((r, i) => {
          const p = p01((rel - r.d) / 10);
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 30, marginBottom: 30,
              background: PAPER, border: `7px solid ${INK}`, borderRadius: 26, padding: '26px 32px',
              boxShadow: '0 18px 36px rgba(20,20,20,0.13)', opacity: p, width: 890,
              transform: `translateX(${(1 - p) * -70}px) rotate(${i % 2 ? 0.8 : -0.8}deg)`,
            }}>
              <div style={{
                width: 92, height: 92, borderRadius: 22, background: r.c, color: '#FFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: DISP, fontWeight: 800, fontSize: 54, border: `6px solid ${INK}`, flexShrink: 0,
                transform: `rotate(${(i % 2 ? 3 : -3) + Math.sin((frame + i * 20) / 20) * 1.5}deg)`,
              }}>{r.num}</div>
              <svg width={130} height={100} viewBox="0 0 130 100" style={{ flexShrink: 0 }}>
                {i === 0 && <><rect x={10} y={14} width={100} height={70} rx={12} fill={YEL} stroke={INK} strokeWidth={7} />
                  <g transform={`rotate(${frame * 6} 60 49)`}><circle cx={60} cy={49} r={20} fill={INK} /><text x={60} y={59} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={26} fill={YEL}>₺</text></g></>}
                {i === 1 && <><rect x={26} y={26} width={78} height={62} rx={9} fill={BG} stroke={INK} strokeWidth={7} /><rect x={16} y={14} width={98} height={18} rx={7} fill={INK} />
                  <line x1={12} y1={92} x2={116} y2={12} stroke={RED} strokeWidth={11} strokeLinecap="round" strokeDasharray={140} strokeDashoffset={140 * (1 - strike)} /></>}
                {i === 2 && <><rect x={22} y={12} width={84} height={76} rx={9} fill={PAPER} stroke={INK} strokeWidth={7} /><line x1={38} y1={36} x2={90} y2={36} stroke={INK} strokeWidth={7} strokeLinecap="round" /><line x1={38} y1={58} x2={76} y2={58} stroke={INK} strokeWidth={7} strokeLinecap="round" />
                  <line x1={26} y1={84} x2={102} y2={16} stroke={RED} strokeWidth={11} strokeLinecap="round" strokeDasharray={120} strokeDashoffset={120 * (1 - p01((rel - r.d) / 12))} /></>}
              </svg>
              <div style={{ flex: 1, position: 'relative' }}>
                <div style={{ fontFamily: DISP, fontWeight: 800, fontSize: 52, color: INK, position: 'relative', width: 'fit-content' }}>
                  {r.label}
                  {i === 1 && <div style={{ position: 'absolute', left: 0, top: '52%', height: 10, background: RED, borderRadius: 5, width: strike * 380 }} />}
                </div>
                <div style={{ fontFamily: DISP, fontWeight: 600, fontSize: 34, color: '#8A857A', marginTop: 4 }}>{r.sub}</div>
              </div>
            </div>
          );
        })}
        {/* adımlar arası bağlantı çizgisi */}
        <svg style={{ position: 'absolute', left: 22, top: 0 }} width={20} height={620}>
          <line x1={10} y1={60} x2={10} y2={560} stroke="#D8D3C8" strokeWidth={6} strokeDasharray="12 12" />
          <line x1={10} y1={60} x2={10} y2={60 + p01(rel / 60) * 500} stroke={RED} strokeWidth={6} />
        </svg>
      </div>
      <div style={{
        position: 'absolute', left: 620, top: 1090,
        transform: `rotate(-12deg) scale(${0.4 + iptal * 0.7})`, opacity: iptal > 0.02 ? 1 : 0,
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 60, color: RED, border: `9px solid ${RED}`,
          borderRadius: 20, padding: '14px 34px', background: PAPER, boxShadow: '0 14px 28px rgba(232,68,46,0.3)',
        }}>İPTAL ✓</div>
      </div>
      <Chip x={130} y={1240} text="şubeye gitme" rel={rel - 22} rot={-1.4} />
      <Chip x={560} y={1240} text="dilekçe yeter" rel={rel - 28} red rot={1.5} />
    </>
  );
};

// ——— S5: cüzdana akan paralar (çıpa sahne) + kıvılcım + kapak hareketi ———
const S5: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const coin = (i: number) => {
    const p = ((frame * 0.02 + i / 10) % 1);
    const depth = i % 3 === 0 ? 0.72 : 1;
    const x = 130 + p * 430 + (i % 2 ? 18 : -12);
    const y = 640 - Math.sin(p * Math.PI) * (210 + (i % 4) * 26) + p * -60;
    return { x, y, p, depth };
  };
  return (
    <>
      <Card x={90} y={260} w={900} h={840} rel={rel} rot={-1}>
        <div style={{ padding: '58px 60px 0' }}>
          <div style={{
            fontFamily: DISP, fontWeight: 800, fontSize: 68, lineHeight: 1.1, color: INK,
            opacity: p01(rel / 8), transform: `translateY(${(1 - p01(rel / 8)) * 30}px)`,
          }}>
            <div>paranı</div>
            <div><Mark rel={rel - 3}>kuruşu kuruşuna</Mark></div>
          </div>
          <PunchText text="GERİ ALIRSIN." rel={rel} size={100} color={RED} shadow="6px 8px 0 rgba(232,68,46,0.18)" start={5} />
        </div>
        <svg style={{ position: 'absolute', left: 0, top: 0 }} width={900} height={840}>
          <path d="M110 700 Q 320 430 540 600" fill="none" stroke="#CFCAC0" strokeWidth={10} strokeDasharray="18 16"
            strokeDashoffset={(1 - p01(rel / 20)) * 700} />
        </svg>
        {/* 10 akan para — 2 derinlik */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
          const c = coin(i);
          return (
            <div key={i} style={{
              position: 'absolute', left: c.x, top: c.y, opacity: (rel > 3 ? 1 : 0) * (c.depth < 1 ? 0.75 : 1),
              transform: `rotate(${c.p * 360}deg) scale(${c.depth})`,
            }}>
              <svg width={100} height={100} viewBox="0 0 104 104">
                <circle cx={52} cy={52} r={46} fill={YEL} stroke={INK} strokeWidth={8} />
                <text x={52} y={70} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={52} fill={INK}>₺</text>
              </svg>
            </div>
          );
        })}
        {/* cüzdan + kapak + giriş kıvılcımı */}
        <div style={{ position: 'absolute', left: 450, top: 545 }}>
          <svg width={380} height={280} viewBox="0 0 380 280">
            <g transform={`rotate(${Math.sin(frame / 9) * 3} 72 70)`}>
              <path d="M72 70 a82 46 0 0 1 236 0" fill="none" stroke={INK} strokeWidth={11} />
            </g>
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
      <Chip x={130} y={1180} text="kuruşu kuruşuna" rel={rel - 10} rot={-1.5} />
      <Chip x={620} y={1180} text="geri" rel={rel - 16} red rot={1.4} />
      <Dashes x={110} y={1090} rot={-26} rel={rel - 6} />
    </>
  );
};

// ——— S6: CTA — tip yazılır, gönderilir, kalpler yükselir, rehber uçar, konfeti ———
const S6: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const typed = Math.max(0, Math.min(7, Math.round(clampInterp(frame, Math.round(E.yaz * FPS), Math.round(E.yaz * FPS) + 16) * 7)));
  const send = spring({ frame: frame - Math.round(E.gonder * FPS), fps: FPS, config: { damping: 9 }, durationInFrames: 18 });
  const fly = spring({ frame: frame - Math.round(E.ucur * FPS), fps: FPS, config: { damping: 14 }, durationInFrames: 28 });
  return (
    <>
      <div style={{ position: 'absolute', left: 70, top: 300, width: 940 }}>
        <div style={{
          marginTop: 26, background: PAPER, border: `7px solid ${INK}`, borderRadius: 26,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 34px',
          width: 880, boxShadow: '0 20px 42px rgba(20,20,20,0.15)',
          opacity: p01((rel - 5) / 10), transform: `translateY(${(1 - p01((rel - 5) / 10)) * 30}px) rotate(${-0.8 + Math.sin(frame / 22) * 0.3}deg)`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
            <svg width={92} height={92} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill={BG} stroke={INK} strokeWidth={1.6} /><circle cx={12} cy={9.6} r={3.4} fill="none" stroke={INK} strokeWidth={1.5} /><path d="M5.6 19 q6.4 -6 12.8 0" fill="none" stroke={INK} strokeWidth={1.5} strokeLinecap="round" /></svg>
            <div style={{ fontFamily: DISP, fontWeight: 800, fontSize: 84, color: RED, letterSpacing: 1, minWidth: 380 }}>
              {'SİGORTA'.slice(0, typed)}<span style={{ opacity: typed < 7 && frame % 16 < 8 ? 1 : 0, color: INK }}>|</span>
            </div>
          </div>
          <div style={{
            width: 110, height: 110, borderRadius: '50%', background: RED, border: `6px solid ${INK}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `scale(${0.4 + send * 0.7 + Math.sin(frame / 8) * (send > 0.9 ? 0.03 : 0)})`,
            boxShadow: '0 12px 24px rgba(232,68,46,0.4)',
          }}>
            <svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" /></svg>
          </div>
        </div>
        {/* gönderilen kalpler/ artılar — yükselir */}
        {[0, 1, 2, 3].map((i) => {
          const t0 = Math.round(E.gonder * FPS) + i * 10;
          const p = clampInterp(frame, t0, t0 + 34);
          return (
            <div key={i} style={{
              position: 'absolute', left: 760 + (i % 2 ? 40 : -30) + p * (i % 2 ? 30 : -20), top: 120 - p * 180,
              opacity: p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0,
            }}>
              <svg width={54} height={54} viewBox="0 0 24 24">
                <path d="M12 21s-7.5-4.9-10-9.3C.5 8 2.5 4.5 6 4.5c2 0 3.4 1.2 4 2.2.6-1 2-2.2 4-2.2 3.5 0 5.5 3.5 4 7.2C19.5 16.1 12 21 12 21z" fill={i % 2 ? RED : YEL} stroke={INK} strokeWidth={1.4} />
              </svg>
            </div>
          );
        })}
      </div>
      {/* uçan rehber + iz + tepe kıvılcımı */}
      <div style={{
        position: 'absolute', left: 620, top: 640,
        transform: `translate(${fly * 300}px, ${-fly * 430}px) rotate(${-26 + fly * 16}deg) scale(${0.85 + fly * 0.3})`,
        opacity: fly > 0 && fly < 0.995 ? 1 : 0,
      }}>
        <svg width={310} height={380} viewBox="0 0 310 380">
          <rect x={18} y={18} width={274} height={344} rx={22} fill={PAPER} stroke={INK} strokeWidth={11} />
          <rect x={18} y={18} width={274} height={112} rx={22} fill={RED} />
          <rect x={18} y={92} width={274} height={38} fill={RED} />
          <text x={155} y={96} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={54} fill="#FFF">REHBER</text>
          {[0, 1, 2, 3].map((i) => <line key={i} x1={58} y1={182 + i * 52} x2={252} y2={182 + i * 52} stroke={INK} strokeWidth={11} strokeLinecap="round" opacity={0.8} />)}
        </svg>
      </div>
      <svg style={{ position: 'absolute', left: 600, top: 380, opacity: fly * (1 - fly) * 4 }} width={520} height={520}>
        <path d={`M80 480 Q 180 ${480 - fly * 320} 420 40`} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="10 26" strokeLinecap="round" />
      </svg>
      {/* final pil — squash & stretch */}
      <div style={{
        position: 'absolute', left: 110, top: 1010,
        transform: `rotate(-1.6deg) scale(${0.8 + p01((rel - 28) / 10) * 0.2}, ${0.8 + p01((rel - 28) / 10) * 0.2 + Math.max(0, 0.06 - Math.abs(rel - 40) * 0.004)})`,
        opacity: p01((rel - 28) / 10),
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 56, color: '#FFF', background: RED,
          padding: '22px 40px', borderRadius: 22, boxShadow: '0 20px 40px rgba(232,68,46,0.4)', whiteSpace: 'nowrap',
        }}>YORUMA “SİGORTA” YAZ</div>
      </div>
      {/* konfeti — hafif düşüş */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const p = clampInterp(rel, 32 + i * 3, 90 + i * 3);
        return (
          <div key={i} style={{
            position: 'absolute', left: 120 + i * 105, top: 620 + p * 300,
            opacity: p > 0 && p < 1 ? 0.85 : 0,
            transform: `rotate(${p * 260 + i * 40}deg)`,
          }}>
            <div style={{ width: 18, height: 18, borderRadius: 5, background: [YEL, RED, BLU, GRN][i % 4], border: `3px solid ${INK}` }} />
          </div>
        );
      })}
      <Chip x={140} y={1180} text="1 tıkla gelir" rel={rel - 34} rot={-1.4} />
      <Chip x={640} y={1180} text="ücretsiz" rel={rel - 40} red rot={1.5} />
    </>
  );
};

// ——— ana ———
export const VID003Listeli: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let active = 0;
  S.forEach((s, i) => { if (t >= s) active = i; });
  const rel = frame - Math.round(S[active] * FPS);
  return (
    <AbsoluteFill>
      <Audio src={staticFile('vid003-ses.mp3')} />
      <AbsoluteFill style={{
        background: `radial-gradient(circle at 50% 36%, #FFFFFF 0%, ${BG} 46%, #E7E5DE 100%)`,
        overflow: 'hidden',
      }}>
        {active === 0 && <S1 rel={rel} frame={frame} />}
        {active === 1 && <S2 rel={rel} frame={frame} />}
        {active === 2 && <S3 rel={rel} frame={frame} />}
        {active === 3 && <S4 rel={rel} frame={frame} />}
        {active === 4 && <S5 rel={rel} frame={frame} />}
        {active === 5 && <S6 rel={rel} frame={frame} />}
        <Karaoke frame={frame} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

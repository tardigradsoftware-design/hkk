// VID003.tsx (v2) — Listeli Shorts Sistemi. Düzen REFERANS birebir: altyazı alt bantta,
// hero büyük ve ortada, kicker üstte, çip'ler altta. Sadece palet bizim. Animasyonlar GÜÇLÜ.
// Karaoke = 2 kelimelik gruplar (referanstaki gibi): söylenen KIRMIZI pil, diğer GRİ.
// Maskot şeridi şimdilik boş (asset sonra). Sahneye özel çizimler korundu, büyütüldü.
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

// ——— karaoke: 2 kelimelik gruplar (referans düzeni) ———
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
    <div style={{ position: 'absolute', left: 40, top: 1470, width: 1000, textAlign: 'center' }}>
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

// ——— ortak parçalar (güçlü hareketler) ———
const Kicker: React.FC<{ text: string; rel: number }> = ({ text, rel }) => {
  const p = p01(rel / 8);
  return (
    <div style={{
      position: 'absolute', left: 70, top: 110, opacity: p,
      transform: `translateX(${(1 - p) * -40}px) rotate(-1.2deg)`,
      fontFamily: DISP, fontWeight: 800, fontSize: 36, letterSpacing: 3, color: '#FFF',
      background: INK, padding: '12px 28px', borderRadius: 14, boxShadow: '6px 8px 0 rgba(20,20,20,0.18)',
    }}>{text}</div>
  );
};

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

// kelime kelime güçlü başlık girişi
const Head: React.FC<{ lines: React.ReactNode[]; rel: number; y?: number; size?: number }> = ({ lines, rel, y = 180, size = 66 }) => (
  <div style={{ position: 'absolute', left: 70, top: y, width: 940 }}>
    {lines.map((ln, i) => {
      const p = p01((rel - i * 4) / 10);
      return (
        <div key={i} style={{
          fontFamily: DISP, fontWeight: 800, fontSize: size, lineHeight: 1.14, color: INK,
          opacity: p, transform: `translateY(${(1 - p) * 38}px) scale(${0.96 + p * 0.04})`,
        }}>{ln}</div>
      );
    })}
  </div>
);

const Card: React.FC<{ x: number; y: number; w: number; h: number; rel: number; rot?: number; children: React.ReactNode; delay?: number; float?: number }> = ({ x, y, w, h, rel, rot = -1.2, children, delay = 0, float = 0 }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const pop = spring({ frame: rel - delay, fps, config: { damping: 11, mass: 0.9 }, durationInFrames: 18 });
  const bob = Math.sin((frame + delay * 7) / 22) * (float || 2.5);
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h,
      background: PAPER, border: `7px solid ${INK}`, borderRadius: 30,
      boxShadow: '0 26px 54px rgba(20,20,20,0.18)',
      transform: `translateY(${bob}px) rotate(${rot}deg) scale(${0.8 + pop * 0.2})`, opacity: pop > 0.02 ? 1 : 0,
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
  const pop = spring({ frame: rel, fps, config: { damping: 12 }, durationInFrames: 16 });
  return (
    <div style={{
      position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${0.7 + pop * 0.3})`, opacity: pop > 0.02 ? 1 : 0,
      fontFamily: DISP, fontWeight: 800, fontSize: 40, color: red ? '#FFF' : INK,
      background: red ? RED : PAPER, border: `5px solid ${INK}`, padding: '14px 32px', borderRadius: 999,
      boxShadow: '5px 8px 0 rgba(20,20,20,0.16)', whiteSpace: 'nowrap',
    }}>{text}</div>
  );
};

// ——— S1: banka + makasla kesilen poliçe + fiyat etiketi ———
const S1: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const snip = interpolate(rel, [Math.round((E.kes - S[0]) * FPS), Math.round((E.kes - S[0]) * FPS) + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const fly = interpolate(rel, [Math.round((E.fiyat - S[0]) * FPS), Math.round((E.fiyat - S[0]) * FPS) + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const tag = spring({ frame: rel - Math.round((E.fiyat - S[0]) * FPS), fps: FPS, config: { damping: 9, mass: 0.8 }, durationInFrames: 18 });
  return (
    <>
      <Kicker text="KREDİDEN KESEN" rel={rel} />
      <Head
        lines={[<>Bankadan kredi</>, <>çekerken kesilen</>, <><Mark rel={rel - 6}>hayat sigortası</Mark></>]}
        rel={rel} size={68} y={185}
      />
      <Card x={110} y={470} w={860} h={620} rel={rel} rot={-1} float={3}>
        <svg width={846} height={606} viewBox="0 0 846 606">
          {/* banka cephesi — büyük */}
          <rect x={40} y={340} width={330} height={230} rx={14} fill={BG} stroke={INK} strokeWidth={10} />
          <rect x={20} y={302} width={370} height={52} rx={12} fill={INK} />
          {[80, 155, 230, 305].map((x) => <rect key={x} x={x} y={362} width={44} height={196} fill={PAPER} stroke={INK} strokeWidth={9} />)}
          <rect x={150} y={468} width={90} height={102} fill={INK} />
          {/* kesilen poliçe parçaları */}
          <g transform={`translate(${300 + fly * 190}, ${50 - fly * 30}) rotate(${-8 + fly * 22})`}>
            <path d="M0 0 h190 l-20 44 20 44 h-190 z" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <line x1={22} y1={28} x2={140} y2={28} stroke={RED} strokeWidth={10} strokeLinecap="round" />
            <line x1={22} y1={62} x2={110} y2={62} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          </g>
          <g transform={`translate(520, 130) rotate(${6 - fly * 10})`}>
            <path d="M0 0 h190 l20 44 -20 44 h-190 z" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <line x1={38} y1={28} x2={162} y2={28} stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <line x1={62} y1={62} x2={162} y2={62} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          </g>
          {/* makas — sert kapanış */}
          <g transform={`translate(520, 270) rotate(${-30 + snip * 26})`}>
            <circle cx={0} cy={110} r={28} fill="none" stroke={INK} strokeWidth={12} />
            <circle cx={50} cy={110} r={28} fill="none" stroke={INK} strokeWidth={12} />
            <line x1={10} y1={88} x2={76} y2={-36} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <line x1={40} y1={88} x2={-26} y2={-36} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          </g>
          <line x1={508} y1={50} x2={508} y2={250} stroke={RED} strokeWidth={8} strokeDasharray="16 14" opacity={1 - snip * 0.7} />
          {/* kesik çizgisi kıvılcımları */}
          {snip > 0.3 && <>
            <line x1={508} y1={40} x2={530} y2={10} stroke={RED} strokeWidth={9} strokeLinecap="round" />
            <line x1={508} y1={258} x2={532} y2={290} stroke={RED} strokeWidth={9} strokeLinecap="round" />
          </>}
        </svg>
      </Card>
      {/* fiyat etiketi — punch */}
      <div style={{
        position: 'absolute', left: 610, top: 430,
        transform: `rotate(${2 + (1 - tag) * 18}deg) scale(${0.5 + tag * 0.5})`, opacity: tag > 0.02 ? 1 : 0,
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 64, color: '#FFF', background: RED,
          padding: '20px 38px', borderRadius: 20, boxShadow: '0 18px 36px rgba(232,68,46,0.4)',
        }}>BİNLERCE ₺</div>
      </div>
      <Chip x={120} y={1240} text="kesilen poliçe" rel={rel - 10} rot={-1.6} />
      <Chip x={520} y={1240} text="haberin bile yok" rel={rel - 16} red rot={1.4} />
      <Dashes x={90} y={1130} rel={rel - 8} />
    </>
  );
};

// ——— S2: ZORUNLU DEĞİL + kopan zincir ———
const S2: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const snap = interpolate(rel, [Math.round((E.snap - S[1]) * FPS), Math.round((E.snap - S[1]) * FPS) + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  const { fps } = useVideoConfig();
  const punch = spring({ frame: rel - 8, fps, config: { damping: 10 }, durationInFrames: 18 });
  return (
    <>
      <Kicker text="YASAL GERÇEK" rel={rel} />
      <div style={{ position: 'absolute', left: 70, top: 190, width: 940 }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 88, lineHeight: 1.1, color: INK,
          opacity: p01(rel / 8), transform: `translateY(${(1 - p01(rel / 8)) * 34}px)`,
        }}>
          aslında <Mark rel={rel - 4}>yasal olarak</Mark>
        </div>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 128, lineHeight: 1.04, color: RED, marginTop: 12,
          transform: `scale(${0.86 + punch * 0.14})`, transformOrigin: 'left top',
          opacity: punch > 0.02 ? 1 : 0, textShadow: '6px 8px 0 rgba(232,68,46,0.18)',
        }}>ZORUNLU DEĞİL.</div>
      </div>
      {/* kopan zincir — sert sekme */}
      <div style={{ position: 'absolute', left: 150, top: 620 }}>
        <svg width={780} height={380} viewBox="0 0 780 380">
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
          {snap > 0.05 && <>
            <line x1={368} y1={128} x2={404} y2={86} stroke={RED} strokeWidth={12} strokeLinecap="round" />
            <line x1={380} y1={252} x2={424} y2={290} stroke={RED} strokeWidth={12} strokeLinecap="round" />
            <line x1={374} y1={190} x2={424} y2={190} stroke={RED} strokeWidth={12} strokeLinecap="round" />
          </>}
        </svg>
      </div>
      <Card x={300} y={1060} w={480} h={170} rel={rel} delay={14} rot={1.6}>
        <div style={{ padding: '30px 40px', fontFamily: DISP, fontWeight: 800, fontSize: 48, color: INK, display: 'flex', alignItems: 'center', gap: 26 }}>
          <svg width={72} height={72} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill={GRN} /><path d="M7 12.5l3.2 3.2L17 8.8" fill="none" stroke="#FFF" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" /></svg>
          mecburi değil
        </div>
      </Card>
      <Chip x={130} y={1270} text="yasal hak" rel={rel - 20} rot={-1.4} />
      <Chip x={520} y={1270} text="zincir koptu" rel={rel - 26} red rot={1.6} />
    </>
  );
};

// ——— S3: gişe camı + "mecburi" balonu + sert kırmızı X ———
const S3: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const stamp = spring({ frame: rel - Math.round((E.xstamp - S[2]) * FPS), fps: FPS, config: { damping: 9, mass: 0.8 }, durationInFrames: 16 });
  return (
    <>
      <Kicker text="BANKA NE DERSE DESİN" rel={rel} />
      <Head
        lines={[<><span>Banka sana </span><Mark rel={rel - 3}>mecburi</Mark></>, <>gösterse de</>]}
        rel={rel} size={70} y={185}
      />
      <Card x={90} y={470} w={900} h={640} rel={rel} rot={1} float={3}>
        <svg width={886} height={626} viewBox="0 0 886 626">
          {/* gişe camı */}
          <rect x={70} y={330} width={746} height={250} rx={18} fill={BG} stroke={INK} strokeWidth={11} />
          <rect x={70} y={330} width={746} height={52} rx={18} fill={INK} />
          <circle cx={116} cy={356} r={10} fill={YEL} /><circle cx={152} cy={356} r={10} fill={RED} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <line key={i} x1={140 + i * 100} y1={420} x2={140 + i * 100} y2={545} stroke={INK} strokeWidth={6} opacity={0.22} />)}
          {/* konuşma balonu */}
          <g transform="translate(180, 70)">
            <rect x={0} y={0} width={420} height={170} rx={34} fill={PAPER} stroke={INK} strokeWidth={10} />
            <path d="M100 168 l16 54 42 -54" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <text x={210} y={112} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={72} fill={INK}>MECBURİ</text>
          </g>
          {/* kırmızı X — sert iniş */}
          <g transform={`translate(430, 40) rotate(${-18 + stamp * 10}) scale(${0.4 + stamp * 0.7})`} opacity={stamp > 0.02 ? 1 : 0}>
            <line x1={0} y1={0} x2={190} y2={190} stroke={RED} strokeWidth={34} strokeLinecap="round" />
            <line x1={190} y1={0} x2={0} y2={190} stroke={RED} strokeWidth={34} strokeLinecap="round" />
          </g>
        </svg>
      </Card>
      <Chip x={130} y={1250} text="göstermelik" rel={rel - 12} rot={-1.5} />
      <Chip x={540} y={1250} text="gerçek değil" rel={rel - 18} red rot={1.3} />
      <Dashes x={100} y={1150} rel={rel - 8} />
    </>
  );
};

// ——— S4: 3 adım kartı ———
const S4: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const strike = interpolate(rel, [Math.round((E.strike - S[3]) * FPS), Math.round((E.strike - S[3]) * FPS) + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const iptal = spring({ frame: rel - Math.round((E.iptal - S[3]) * FPS), fps: FPS, config: { damping: 9 }, durationInFrames: 16 });
  const rows = [
    { d: 0, num: '1', c: RED, label: 'Krediyi al', sub: 'her şey yasal' },
    { d: Math.round((E.adim2 - S[3]) * FPS), num: '2', c: BLU, label: 'Şubeye gitme', sub: 'internet yeter' },
    { d: Math.round((E.adim3 - S[3]) * FPS), num: '3', c: GRN, label: 'Poliçeyi iptal et', sub: 'dilekçe yeterli' },
  ];
  return (
    <>
      <Kicker text="3 ADIM" rel={rel} />
      <Head lines={[<>Krediyi aldıktan sonra</>]} rel={rel} size={68} y={185} />
      <div style={{ position: 'absolute', left: 70, top: 330, width: 940 }}>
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
                transform: `rotate(${i % 2 ? 3 : -3}deg)`,
              }}>{r.num}</div>
              <svg width={130} height={100} viewBox="0 0 130 100" style={{ flexShrink: 0 }}>
                {i === 0 && <><rect x={10} y={14} width={100} height={70} rx={12} fill={YEL} stroke={INK} strokeWidth={7} /><circle cx={60} cy={49} r={20} fill={INK} /><text x={60} y={59} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={26} fill={YEL}>₺</text></>}
                {i === 1 && <><rect x={26} y={26} width={78} height={62} rx={9} fill={BG} stroke={INK} strokeWidth={7} /><rect x={16} y={14} width={98} height={18} rx={7} fill={INK} /><line x1={12} y1={92} x2={116} y2={12} stroke={RED} strokeWidth={11} strokeLinecap="round" /></>}
                {i === 2 && <><rect x={22} y={12} width={84} height={76} rx={9} fill={PAPER} stroke={INK} strokeWidth={7} /><line x1={38} y1={36} x2={90} y2={36} stroke={INK} strokeWidth={7} strokeLinecap="round" /><line x1={38} y1={58} x2={76} y2={58} stroke={INK} strokeWidth={7} strokeLinecap="round" /><line x1={26} y1={84} x2={102} y2={16} stroke={RED} strokeWidth={11} strokeLinecap="round" /></>}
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
      </div>
      <div style={{
        position: 'absolute', left: 620, top: 1150,
        transform: `rotate(-12deg) scale(${0.4 + iptal * 0.7})`, opacity: iptal > 0.02 ? 1 : 0,
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 60, color: RED, border: `9px solid ${RED}`,
          borderRadius: 20, padding: '14px 34px', background: PAPER, boxShadow: '0 14px 28px rgba(232,68,46,0.3)',
        }}>İPTAL ✓</div>
      </div>
      <Chip x={130} y={1280} text="şubeye gitme" rel={rel - 22} rot={-1.4} />
      <Chip x={560} y={1280} text="dilekçe yeter" rel={rel - 28} red rot={1.5} />
    </>
  );
};

// ——— S5: cüzdana uçan paralar ———
const S5: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const coin = (i: number) => {
    const p = ((frame * 0.021 + i / 8) % 1);
    const x = 120 + p * 520;
    const y = 1230 - Math.sin(p * Math.PI) * 300 + p * -90;
    return { x, y, p };
  };
  return (
    <>
      <Kicker text="PARAN GERİ GELİR" rel={rel} />
      <div style={{ position: 'absolute', left: 70, top: 190, width: 940 }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 84, lineHeight: 1.1, color: INK,
          opacity: p01(rel / 8), transform: `translateY(${(1 - p01(rel / 8)) * 34}px)`,
        }}>
          <div>paranı</div>
          <div><Mark rel={rel - 3}>kuruşu kuruşuna</Mark></div>
        </div>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 122, color: RED, marginTop: 14,
          transform: `scale(${0.88 + p01((rel - 6) / 10) * 0.12})`, transformOrigin: 'left top',
          opacity: p01((rel - 6) / 10), textShadow: '6px 8px 0 rgba(232,68,46,0.18)',
        }}>GERİ ALIRSIN.</div>
      </div>
      <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1080} height={1920}>
        <path d="M160 1240 Q 380 900 640 1100" fill="none" stroke="#CFCAC0" strokeWidth={10} strokeDasharray="18 16" />
      </svg>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const c = coin(i);
        return (
          <div key={i} style={{ position: 'absolute', left: c.x, top: c.y, opacity: rel > 3 ? 1 : 0, transform: `rotate(${c.p * 300}deg)` }}>
            <svg width={104} height={104} viewBox="0 0 104 104">
              <circle cx={52} cy={52} r={46} fill={YEL} stroke={INK} strokeWidth={8} />
              <text x={52} y={70} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={52} fill={INK}>₺</text>
            </svg>
          </div>
        );
      })}
      <div style={{ position: 'absolute', left: 540, top: 1010 }}>
        <svg width={380} height={280} viewBox="0 0 380 280">
          <rect x={34} y={70} width={312} height={190} rx={28} fill={RED} stroke={INK} strokeWidth={11} />
          <path d="M34 104 h312" stroke={INK} strokeWidth={10} />
          <rect x={238} y={140} width={130} height={76} rx={18} fill={PAPER} stroke={INK} strokeWidth={10} />
          <circle cx={300} cy={178} r={14} fill={INK} />
          <path d="M72 70 a82 46 0 0 1 236 0" fill="none" stroke={INK} strokeWidth={11} />
        </svg>
      </div>
      <Chip x={130} y={1330} text="kuruşu kuruşuna" rel={rel - 10} rot={-1.5} />
      <Chip x={620} y={1330} text="geri" rel={rel - 16} red rot={1.4} />
      <Dashes x={110} y={930} rot={-26} rel={rel - 6} />
    </>
  );
};

// ——— S6: CTA ——
const S6: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const typed = Math.max(0, Math.min(7, Math.round(interpolate(frame, [Math.round(E.yaz * FPS), Math.round(E.yaz * FPS) + 16], [0, 7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))));
  const send = spring({ frame: frame - Math.round(E.gonder * FPS), fps: FPS, config: { damping: 9 }, durationInFrames: 18 });
  const fly = spring({ frame: frame - Math.round(E.ucur * FPS), fps: FPS, config: { damping: 14 }, durationInFrames: 28 });
  return (
    <>
      <Kicker text="SON ADIM" rel={rel} />
      <div style={{ position: 'absolute', left: 70, top: 185, width: 940 }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 92, lineHeight: 1.08, color: INK,
          opacity: p01(rel / 8), transform: `translateY(${(1 - p01(rel / 8)) * 34}px)`,
        }}>Yorumlara</div>
        <div style={{
          marginTop: 26, background: PAPER, border: `7px solid ${INK}`, borderRadius: 26,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '26px 34px',
          width: 880, boxShadow: '0 20px 42px rgba(20,20,20,0.15)',
          opacity: p01((rel - 5) / 10), transform: `translateY(${(1 - p01((rel - 5) / 10)) * 30}px) rotate(-0.8deg)`,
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
            transform: `scale(${0.4 + send * 0.7})`, boxShadow: '0 12px 24px rgba(232,68,46,0.4)',
          }}>
            <svg width={52} height={52} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" /></svg>
          </div>
        </div>
      </div>
      {/* uçan rehber — büyük rota */}
      <div style={{
        position: 'absolute', left: 620, top: 720,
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
      <Dashes x={760} y={640} rot={-40} rel={frame / FPS - E.ucur > 0 ? 6 : -9} />
      {/* final pil */}
      <div style={{
        position: 'absolute', left: 110, top: 1120,
        transform: `rotate(-1.6deg) scale(${0.8 + p01((rel - 28) / 10) * 0.2})`, opacity: p01((rel - 28) / 10),
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 56, color: '#FFF', background: RED,
          padding: '22px 40px', borderRadius: 22, boxShadow: '0 20px 40px rgba(232,68,46,0.4)',
          whiteSpace: 'nowrap',
        }}>YORUMA “SİGORTA” YAZ</div>
      </div>
      <Chip x={140} y={1300} text="1 tıkla gelir" rel={rel - 34} rot={-1.4} />
      <Chip x={640} y={1300} text="ücretsiz" rel={rel - 40} red rot={1.5} />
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

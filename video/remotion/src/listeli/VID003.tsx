// VID003.tsx — Listeli Shorts Sistemi (KURALLAR §11). Maskotsuz (asset sonra).
// Sahneye özel çizimler: banka+makas+poliçe · kopan zincir · banka camı+bubble · 3 adım kartı ·
// cüzdana akan paralar · rehber kitapçığı. Karaoke kelime senkronu birebir (vosk).
// Zemin kırık beyaz + vinyet · kartlar siyah çerçeveli · kırmızı #E8442E · sarı marker #FFD84D.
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
const DISP = '"Poppins", sans-serif';
const FPS = 30;
const DUR = 690;

const S = [0.3, 4.74, 7.23, 9.6, 13.86, 16.56]; // beat başları (at kelimeleri)
const E = { kes: 1.86, fiyat: 2.58, snap: 6.39, xstamp: 8.8, adim1: 9.6, adim2: 11.07, strike: 11.91, adim3: 12.54, iptal: 13.11, coins: 13.86, yaz: 17.19, gonder: 17.88, ucur: 21.51 };

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const p01 = (v: number) => interpolate(v, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });

// ——— karaoke altyazı (kelime kelime, birebir) ———
const Karaoke: React.FC<{ frame: number }> = ({ frame }) => {
  const t = frame / FPS;
  let cur = -1;
  VID003_WORDS.forEach((w, i) => { if (t >= w.s) cur = i; });
  const from = Math.max(0, cur - 5);
  const to = Math.min(VID003_WORDS.length, cur + 7);
  const win = VID003_WORDS.slice(from, to);
  return (
    <div style={{
      position: 'absolute', left: 56, top: 1392, width: 768, height: 148,
      display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center',
      alignContent: 'center', gap: '10px 12px',
    }}>
      {win.map((w, i) => {
        const idx = from + i;
        const spoken = t >= w.e;
        const active = idx === cur;
        return (
          <span key={idx} style={{
            fontFamily: DISP, fontWeight: 800, fontSize: active ? 50 : 44, lineHeight: 1.1,
            color: active ? '#FFF' : spoken ? '#B9B4A9' : '#3A362E',
            background: active ? RED : 'transparent',
            padding: active ? '4px 20px' : '0', borderRadius: 12,
            transform: active ? 'scale(1.04)' : 'none',
          }}>{w.w}</span>
        );
      })}
    </div>
  );
};

// ——— ortak parçalar ———
const Kicker: React.FC<{ text: string; rel: number }> = ({ text, rel }) => {
  const p = p01(rel / 12);
  return (
    <div style={{
      position: 'absolute', left: 56, top: 190, opacity: p, transform: `translateY(${(1 - p) * -16}px)`,
      fontFamily: DISP, fontWeight: 800, fontSize: 34, letterSpacing: 3, color: '#FFF',
      background: INK, padding: '10px 26px', borderRadius: 12,
    }}>{text}</div>
  );
};

const Mark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{
    background: YEL, padding: '0 14px', borderRadius: 8, display: 'inline-block',
    transform: 'rotate(-1deg)', boxShadow: 'inset 0 -6px 0 rgba(0,0,0,0.06)',
  }}>{children}</span>
);

const Head: React.FC<{ lines: React.ReactNode[]; rel: number; y?: number; size?: number }> = ({ lines, rel, y = 300, size = 80 }) => (
  <div style={{ position: 'absolute', left: 56, top: y, width: 768 }}>
    {lines.map((ln, i) => {
      const p = p01((rel - i * 5) / 14);
      return (
        <div key={i} style={{
          fontFamily: DISP, fontWeight: 800, fontSize: size, lineHeight: 1.14, color: INK,
          opacity: p, transform: `translateY(${(1 - p) * 26}px)`,
        }}>{ln}</div>
      );
    })}
  </div>
);

const Card: React.FC<{ x: number; y: number; w: number; h: number; rel: number; rot?: number; children: React.ReactNode; delay?: number }> = ({ x, y, w, h, rel, rot = -1.2, children, delay = 0 }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame: rel - delay, fps, config: { damping: 14, mass: 0.9 }, durationInFrames: 20 });
  return (
    <div style={{
      position: 'absolute', left: x, top: y, width: w, height: h,
      background: PAPER, border: `6px solid ${INK}`, borderRadius: 26,
      boxShadow: '0 18px 40px rgba(20,20,20,0.14)',
      transform: `rotate(${rot}deg) scale(${0.86 + pop * 0.14})`, opacity: pop > 0.02 ? 1 : 0,
    }}>{children}</div>
  );
};

const Dashes: React.FC<{ x: number; y: number; rot?: number; rel: number; color?: string }> = ({ x, y, rot = 0, rel, color = INK }) => {
  const p = p01(rel / 10);
  return (
    <svg style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, opacity: p * 0.7 }} width={150} height={50}>
      {[0, 1, 2].map((i) => (
        <line key={i} x1={i * 46} y1={10 + (i % 2) * 20} x2={i * 46 + 28} y2={10 + (i % 2) * 20} stroke={color} strokeWidth={7} strokeLinecap="round" />
      ))}
    </svg>
  );
};

// ——— S1: banka + makasla kesilen poliçe + fiyat etiketi ———
const S1: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const snip = interpolate(rel, [Math.round((E.kes - S[0]) * FPS), Math.round((E.kes - S[0]) * FPS) + 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const fly = interpolate(rel, [Math.round((E.fiyat - S[0]) * FPS), Math.round((E.fiyat - S[0]) * FPS) + 14], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const tag = spring({ frame: rel - Math.round((E.fiyat - S[0]) * FPS), fps: FPS, config: { damping: 11 }, durationInFrames: 18 });
  return (
    <>
      <Kicker text="KREDİDEN KESEN" rel={rel} />
      <Head lines={[<>Bankadan kredi</>, <>çekerken kesilen</>, <><Mark>hayat sigortası</Mark></>]} rel={rel} size={76} />
      {/* hero kart: banka + kesilen poliçe */}
      <Card x={96} y={560} w={690} h={560} rel={rel} rot={-1}>
        <svg width={678} height={548} viewBox="0 0 678 548">
          {/* banka cephesi */}
          <rect x={40} y={330} width={250} height={180} rx={12} fill={BG} stroke={INK} strokeWidth={8} />
          <rect x={24} y={300} width={282} height={40} rx={10} fill={INK} />
          {[70, 130, 190, 250].map((x) => <rect key={x} x={x} y={348} width={34} height={150} fill={PAPER} stroke={INK} strokeWidth={7} />)}
          <rect x={120} y={430} width={70} height={80} fill={INK} />
          {/* kesilen poliçe — iki parça */}
          <g transform={`translate(${280 + fly * 120}, 60) rotate(${-6 + fly * 16})`}>
            <path d="M0 0 h150 l-16 34 16 34 h-150 z" fill={PAPER} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <line x1={16} y1={22} x2={110} y2={22} stroke={RED} strokeWidth={8} strokeLinecap="round" />
            <line x1={16} y1={48} x2={86} y2={48} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
          <g transform="translate(430, 120) rotate(4)">
            <path d="M0 0 h150 l16 34 -16 34 h-150 z" fill={PAPER} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <line x1={30} y1={22} x2={130} y2={22} stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <line x1={54} y1={48} x2={130} y2={48} stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </g>
          {/* makas — kapanır */}
          <g transform={`translate(430, 240) rotate(${-24 + snip * 18})`}>
            <circle cx={0} cy={90} r={22} fill="none" stroke={INK} strokeWidth={9} />
            <circle cx={40} cy={90} r={22} fill="none" stroke={INK} strokeWidth={9} />
            <line x1={8} y1={72} x2={64} y2={-30} stroke={INK} strokeWidth={11} strokeLinecap="round" />
            <line x1={32} y1={72} x2={-24} y2={-30} stroke={INK} strokeWidth={11} strokeLinecap="round" />
          </g>
          {/* kesikli kesim çizgisi */}
          <line x1={424} y1={60} x2={424} y2={210} stroke={RED} strokeWidth={7} strokeDasharray="14 12" opacity={1 - snip * 0.6} />
        </svg>
      </Card>
      {/* fiyat etiketi — pop */}
      <div style={{
        position: 'absolute', left: 430, top: 640, transform: `rotate(6deg) scale(${0.7 + tag * 0.3})`, opacity: tag > 0.02 ? 1 : 0,
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 58, color: '#FFF', background: RED,
          padding: '18px 34px', borderRadius: 18, boxShadow: '0 12px 24px rgba(232,68,46,0.35)',
        }}>BİNLERCE ₺</div>
      </div>
      <Dashes x={120} y={1180} rel={rel - 12} />
    </>
  );
};

// ——— S2: ZORUNLU DEĞİL + kopan zincir ———
const S2: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const snap = interpolate(rel, [Math.round((E.snap - S[1]) * FPS), Math.round((E.snap - S[1]) * FPS) + 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  return (
    <>
      <Kicker text="YASAL GERÇEK" rel={rel} />
      <div style={{ position: 'absolute', left: 56, top: 300, width: 768 }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 96, lineHeight: 1.08, color: INK,
          opacity: p01(rel / 12), transform: `translateY(${(1 - p01(rel / 12)) * 24}px)`,
        }}>
          aslında <Mark>yasal olarak</Mark>
        </div>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 108, lineHeight: 1.05, color: RED, marginTop: 12,
          opacity: p01((rel - 10) / 12), transform: `scale(${0.9 + p01((rel - 10) / 12) * 0.1})`, transformOrigin: 'left top',
        }}>ZORUNLU DEĞİL.</div>
      </div>
      {/* kopan zincir — iki yarı seker */}
      <div style={{ position: 'absolute', left: 190, top: 720, transform: 'scale(0.86)', transformOrigin: 'top left' }}>
        <svg width={640} height={320} viewBox="0 0 640 320">
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${-snap * (30 + i * 26)}, ${-snap * (16 + i * 14)}) rotate(${-snap * (8 + i * 5)} 160 160)`}>
              <rect x={60 + i * 78} y={130} width={78} height={60} rx={28} fill="none" stroke={INK} strokeWidth={12} />
            </g>
          ))}
          {[0, 1, 2].map((i) => (
            <g key={`r${i}`} transform={`translate(${snap * (30 + i * 26)}, ${-snap * (10 + i * 12)}) rotate(${snap * (8 + i * 5)} 420 160)`}>
              <rect x={330 + i * 78} y={130} width={78} height={60} rx={28} fill="none" stroke={INK} strokeWidth={12} />
            </g>
          ))}
          {snap > 0.05 && <>
            <line x1={300} y1={110} x2={330} y2={80} stroke={RED} strokeWidth={9} strokeLinecap="round" />
            <line x1={310} y1={210} x2={344} y2={238} stroke={RED} strokeWidth={9} strokeLinecap="round" />
            <line x1={316} y1={150} x2={352} y2={150} stroke={RED} strokeWidth={9} strokeLinecap="round" />
          </>}
        </svg>
      </div>
      {/* yasal doküman + onay */}
      <Card x={270} y={1130} w={390} h={165} rel={rel} delay={18} rot={1.4}>
        <div style={{ padding: '26px 34px', fontFamily: DISP, fontWeight: 800, fontSize: 42, color: INK, display: 'flex', alignItems: 'center', gap: 22 }}>
          <svg width={64} height={64} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill={GRN} /><path d="M7 12.5l3.2 3.2L17 8.8" fill="none" stroke="#FFF" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
          mecburi değil
        </div>
      </Card>
    </>
  );
};

// ——— S3: banka camı + "mecburi" balonu + kırmızı X ———
const S3: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const stamp = spring({ frame: rel - Math.round((E.xstamp - S[2]) * FPS), fps: FPS, config: { damping: 11 }, durationInFrames: 18 });
  return (
    <>
      <Kicker text="BANKA NE DERSE DESİN" rel={rel} />
      <Head lines={[<><span>Banka sana </span><Mark>mecburi</Mark></>, <>gösterse de</>]} rel={rel} y={300} size={76} />
      <Card x={110} y={560} w={660} h={560} rel={rel} rot={1}>
        <svg width={648} height={548} viewBox="0 0 648 548">
          {/* banka gişe camı */}
          <rect x={60} y={300} width={530} height={210} rx={16} fill={BG} stroke={INK} strokeWidth={9} />
          <rect x={60} y={300} width={530} height={44} rx={16} fill={INK} />
          <circle cx={100} cy={322} r={8} fill={YEL} /><circle cx={130} cy={322} r={8} fill={RED} />
          {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={100 + i * 86} y1={380} x2={100 + i * 86} y2={470} stroke={INK} strokeWidth={5} opacity={0.25} />)}
          {/* konuşma balonu */}
          <g transform="translate(120, 60)">
            <rect x={0} y={0} width={330} height={140} rx={28} fill={PAPER} stroke={INK} strokeWidth={8} />
            <path d="M80 138 l14 44 34 -44" fill={PAPER} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <text x={165} y={92} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={58} fill={INK}>MECBURİ</text>
          </g>
          {/* kırmızı X damgası */}
          <g transform={`translate(300, 40) rotate(${-14 + stamp * 6}) scale(${0.6 + stamp * 0.5})`} opacity={stamp > 0.02 ? 1 : 0}>
            <line x1={0} y1={0} x2={150} y2={150} stroke={RED} strokeWidth={26} strokeLinecap="round" />
            <line x1={150} y1={0} x2={0} y2={150} stroke={RED} strokeWidth={26} strokeLinecap="round" />
          </g>
        </svg>
      </Card>
      <Dashes x={120} y={1180} rel={rel - 10} />
    </>
  );
};

// ——— S4: 3 adım (numaralı çipler + mini çizimler) ———
const S4: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const strike = interpolate(rel, [Math.round((E.strike - S[3]) * FPS), Math.round((E.strike - S[3]) * FPS) + 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const iptal = spring({ frame: rel - Math.round((E.iptal - S[3]) * FPS), fps: FPS, config: { damping: 11 }, durationInFrames: 16 });
  const rows: { d: number; num: string; c: string; label: string; sub: string }[] = [
    { d: 0, num: '1', c: RED, label: 'Krediyi al', sub: 'her şey yasal' },
    { d: Math.round((E.adim2 - S[3]) * FPS), num: '2', c: BLU, label: 'Şubeye gitme', sub: 'internet yeter' },
    { d: Math.round((E.adim3 - S[3]) * FPS), num: '3', c: GRN, label: 'Poliçeyi iptal et', sub: 'dilekçe yeterli' },
  ];
  return (
    <>
      <Kicker text="3 ADIM" rel={rel} />
      <Head lines={[<>Krediyi aldıktan sonra</>]} rel={rel} y={280} />
      <div style={{ position: 'absolute', left: 76, top: 470, width: 740 }}>
        {rows.map((r, i) => {
          const p = p01((rel - r.d) / 14);
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 28, marginBottom: 34,
              background: PAPER, border: `6px solid ${INK}`, borderRadius: 22, padding: '22px 28px',
              boxShadow: '0 12px 28px rgba(20,20,20,0.10)', opacity: p,
              transform: `translateX(${(1 - p) * -30}px) rotate(${i % 2 ? 0.8 : -0.8}deg)`, width: 716,
            }}>
              <div style={{
                width: 78, height: 78, borderRadius: 18, background: r.c, color: '#FFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: DISP, fontWeight: 800, fontSize: 46, border: `5px solid ${INK}`, flexShrink: 0,
              }}>{r.num}</div>
              {/* mini çizim */}
              <svg width={110} height={90} viewBox="0 0 110 90" style={{ flexShrink: 0 }}>
                {i === 0 && <><rect x={10} y={14} width={80} height={58} rx={10} fill={YEL} stroke={INK} strokeWidth={6} /><circle cx={50} cy={43} r={16} fill={INK} /><text x={50} y={51} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={22} fill={YEL}>₺</text></>}
                {i === 1 && <><rect x={22} y={22} width={66} height={54} rx={8} fill={BG} stroke={INK} strokeWidth={6} /><rect x={14} y={12} width={82} height={16} rx={6} fill={INK} /><line x1={12} y1={80} x2={98} y2={12} stroke={RED} strokeWidth={9} strokeLinecap="round" /></>}
                {i === 2 && <><rect x={18} y={12} width={70} height={66} rx={8} fill={PAPER} stroke={INK} strokeWidth={6} /><line x1={30} y1={32} x2={76} y2={32} stroke={INK} strokeWidth={6} strokeLinecap="round" /><line x1={30} y1={50} x2={64} y2={50} stroke={INK} strokeWidth={6} strokeLinecap="round" /><line x1={22} y1={74} x2={84} y2={16} stroke={RED} strokeWidth={9} strokeLinecap="round" /></>}
              </svg>
              <div style={{ flex: 1, position: 'relative' }}>
                <div style={{ fontFamily: DISP, fontWeight: 800, fontSize: 46, color: INK, position: 'relative', width: 'fit-content' }}>
                  {r.label}
                  {i === 1 && <div style={{ position: 'absolute', left: 0, top: '52%', height: 8, background: RED, borderRadius: 4, width: strike * 330 }} />}
                </div>
                <div style={{ fontFamily: DISP, fontWeight: 600, fontSize: 32, color: '#8A857A', marginTop: 4 }}>{r.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
      {/* iptal damgası */}
      <div style={{
        position: 'absolute', left: 540, top: 1120, transform: `rotate(-12deg) scale(${0.6 + iptal * 0.5})`, opacity: iptal > 0.02 ? 1 : 0,
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 54, color: RED, border: `8px solid ${RED}`,
          borderRadius: 18, padding: '12px 30px', background: PAPER,
        }}>İPTAL ✓</div>
      </div>
    </>
  );
};

// ——— S5: cüzdana akan paralar ———
const S5: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const coin = (i: number) => {
    const p = ((frame * 0.016 + i / 7) % 1);
    const x = 140 + p * 420;
    const y = 1230 - Math.sin(p * Math.PI) * 230 + p * -70;
    return { x, y, p };
  };
  return (
    <>
      <Kicker text="PARAN GERİ GELİR" rel={rel} />
      <div style={{ position: 'absolute', left: 56, top: 290, width: 768 }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 88, lineHeight: 1.1, color: INK,
          opacity: p01(rel / 12), transform: `translateY(${(1 - p01(rel / 12)) * 24}px)`,
        }}>
          <div>paranı</div>
          <div><Mark>kuruşu kuruşuna</Mark></div>
        </div>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 100, color: RED, marginTop: 14,
          opacity: p01((rel - 8) / 12), transform: `scale(${0.92 + p01((rel - 8) / 12) * 0.08})`, transformOrigin: 'left top',
        }}>GERİ ALIRSIN.</div>
      </div>
      {/* uçan paralar (kesikli yol) */}
      <svg style={{ position: 'absolute', left: 0, top: 0 }} width={1080} height={1920}>
        <path d="M170 1240 Q 340 960 560 1120" fill="none" stroke="#C9C4B8" strokeWidth={8} strokeDasharray="16 14" />
      </svg>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const c = coin(i);
        return (
          <div key={i} style={{
            position: 'absolute', left: c.x, top: c.y, opacity: rel > 4 ? 1 : 0,
            transform: `rotate(${c.p * 220}deg)`,
          }}>
            <svg width={92} height={92} viewBox="0 0 92 92">
              <circle cx={46} cy={46} r={40} fill={YEL} stroke={INK} strokeWidth={7} />
              <text x={46} y={62} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={46} fill={INK}>₺</text>
            </svg>
          </div>
        );
      })}
      {/* cüzdan */}
      <div style={{ position: 'absolute', left: 470, top: 1020 }}>
        <svg width={320} height={240} viewBox="0 0 320 240">
          <rect x={30} y={60} width={260} height={160} rx={24} fill={RED} stroke={INK} strokeWidth={9} />
          <path d="M30 90 h260" stroke={INK} strokeWidth={8} />
          <rect x={200} y={120} width={110} height={64} rx={16} fill={PAPER} stroke={INK} strokeWidth={8} />
          <circle cx={252} cy={152} r={12} fill={INK} />
          <path d="M60 60 a70 40 0 0 1 200 0" fill="none" stroke={INK} strokeWidth={9} />
        </svg>
      </div>
      <Dashes x={120} y={860} rot={-24} rel={rel - 8} />
    </>
  );
};

// ——— S6: CTA — yoruma SİGORTA yaz → rehber uçar ———
const S6: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const typed = Math.max(0, Math.min(7, Math.round(interpolate(frame, [Math.round(E.yaz * FPS), Math.round(E.yaz * FPS) + 18], [0, 7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))));
  const send = spring({ frame: frame - Math.round(E.gonder * FPS), fps: FPS, config: { damping: 12 }, durationInFrames: 18 });
  const fly = spring({ frame: frame - Math.round(E.ucur * FPS), fps: FPS, config: { damping: 15 }, durationInFrames: 26 });
  return (
    <>
      <Kicker text="SON ADIM" rel={rel} />
      <div style={{ position: 'absolute', left: 56, top: 300, width: 790 }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 104, lineHeight: 1.08, color: INK,
          opacity: p01(rel / 12), transform: `translateY(${(1 - p01(rel / 12)) * 24}px)`,
        }}>Yorumlara</div>
        {/* yorum kutusu */}
        <div style={{
          marginTop: 30, background: PAPER, border: `6px solid ${INK}`, borderRadius: 22,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px 30px',
          width: 700, boxShadow: '0 14px 30px rgba(20,20,20,0.12)',
          opacity: p01((rel - 6) / 12), transform: `translateY(${(1 - p01((rel - 6) / 12)) * 22}px) rotate(-0.8deg)`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <svg width={84} height={84} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill={BG} stroke={INK} strokeWidth={1.6} /><circle cx={12} cy={9.6} r={3.4} fill="none" stroke={INK} strokeWidth={1.5} /><path d="M5.6 19 q6.4 -6 12.8 0" fill="none" stroke={INK} strokeWidth={1.5} strokeLinecap="round" /></svg>
            <div style={{ fontFamily: DISP, fontWeight: 800, fontSize: 72, color: RED, letterSpacing: 1, minWidth: 330 }}>
              {'SİGORTA'.slice(0, typed)}<span style={{ opacity: typed < 7 && frame % 16 < 8 ? 1 : 0, color: INK }}>|</span>
            </div>
          </div>
          <div style={{
            width: 96, height: 96, borderRadius: '50%', background: RED, border: `5px solid ${INK}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `scale(${0.5 + send * 0.5})`,
          }}>
            <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" /></svg>
          </div>
        </div>
      </div>
      {/* uçan rehber kitapçığı */}
      <div style={{
        position: 'absolute', left: 560, top: 800,
        transform: `translate(${fly * 220}px, ${-fly * 320}px) rotate(${-20 + fly * 12}deg) scale(${0.9 + fly * 0.2})`,
        opacity: fly > 0 && fly < 0.995 ? 1 : 0,
      }}>
        <svg width={260} height={320} viewBox="0 0 260 320">
          <rect x={16} y={16} width={228} height={288} rx={18} fill={PAPER} stroke={INK} strokeWidth={9} />
          <rect x={16} y={16} width={228} height={92} rx={18} fill={RED} />
          <rect x={16} y={78} width={228} height={30} fill={RED} />
          <text x={130} y={80} textAnchor="middle" fontFamily={DISP} fontWeight={800} fontSize={44} fill="#FFF">REHBER</text>
          {[0, 1, 2, 3].map((i) => <line key={i} x1={50} y1={150 + i * 44} x2={210} y2={150 + i * 44} stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.8} />)}
        </svg>
      </div>
      {/* final pil */}
      <div style={{
        position: 'absolute', left: 96, top: 1150,
        transform: `rotate(-1.6deg) scale(${p01((rel - 30) / 14) * 0.2 + 0.8})`, opacity: p01((rel - 30) / 14),
      }}>
        <div style={{
          fontFamily: DISP, fontWeight: 800, fontSize: 64, color: '#FFF', background: RED,
          padding: '20px 40px', borderRadius: 20, boxShadow: '0 16px 32px rgba(232,68,46,0.35)',
        }}>YORUMA “SİGORTA” YAZ</div>
      </div>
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

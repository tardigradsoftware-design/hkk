// VID003S2.tsx — STİL2 pilotu: referans "AI Video Editor Setup" videosunun görsel diline
// BİREBİR uyarlama · içerik: VID_003 senaryosu (aynı ses + kelime zamanları).
// İmza: kareli kâğıt zemin · üstte seçim-kutulu kelime kelime altyazı · altta büyüyen fiş/HUD
// (checklist + yeşil geri sayım + sallanan etiket + avatar) · zikzak prompt fişi (koyu sahne) ·
// araç-listesi kartı · telefon mockup · kupon kapanış · Caveat el yazısı notlar.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Audio, staticFile, interpolate, Easing, spring, useVideoConfig } from 'remotion';
import { VID003_WORDS } from '../listeli/vid003-words';
import { Kalem } from '../maskot/Kalem';

const FPS = 30;
const DUR = 690;
const PAPER = '#FAFAFA';
const GRIDC = '#E9E9EF';
const DARK = '#0D0D11';
const DGRID = '#1E1E26';
const INK = '#17171C';
const GRAY = '#8E8E98';
const LGRAY = '#D4D4DC';
const BLUE = '#2F6BFF';
const GREEN = '#1FB268';
const GTXT = '#3FD98A';
const YEL = '#FBE96B';
const RED = '#E5484D';
const BEIGE = '#F5E7C6';
const BEIGE_TXT = '#8A6D3B';
const CREAM = '#F7F5EF';

const SANS = '"Inter", sans-serif';
const SERIF = '"Playfair Display", serif';
const MONO = '"JetBrains Mono", monospace';
const HAND = '"Caveat", cursive';

const S = [0.3, 4.74, 7.23, 9.6, 13.86, 16.56];
const E = { kes: 1.86, fiyat: 2.58, snap: 6.39, xstamp: 8.8, adim2: 11.07, strike: 11.91, adim3: 12.54, iptal: 13.11, vurgu: 14.73, yaz: 17.19, gonder: 17.88, ucur: 21.51 };

const p01 = (v: number) => interpolate(v, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) });
const cl = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

// ——— altyazı: kelime kelime + vurgu stilleri (kutu / italik-serif / sarı highlight) ———
type CWord = { w: string; s: number; e: number; st?: 'box' | 'it' | 'yel' };
type Phrase = { s: number; ws: CWord[] };
const W = (i: number, st?: CWord['st']): CWord => ({ w: VID003_WORDS[i].w, s: VID003_WORDS[i].s, e: VID003_WORDS[i].e, st });
const PHRASES: Phrase[] = [
  { s: 0.3, ws: [W(0), W(1), W(2), W(3, 'box')] },
  { s: 2.58, ws: [W(5, 'yel'), W(6), W(7), W(8, 'box')] },
  { s: 4.74, ws: [W(9), W(10), W(11), W(12, 'box'), W(13, 'it')] },
  { s: 7.23, ws: [W(14), W(15), W(16, 'box'), W(17), W(18), W(19)] },
  { s: 9.6, ws: [W(20), W(21), W(22), W(23), W(24), W(25, 'it')] },
  { s: 12.54, ws: [W(26), W(27, 'box'), W(28)] },
  { s: 13.86, ws: [W(29), W(30, 'yel'), W(31, 'yel'), W(32), W(33)] },
  { s: 16.56, ws: [W(34), W(35, 'it'), W(36)] },
  { s: 18.36, ws: [W(37), W(38), W(39), W(40), W(41), W(42), W(43)] },
  { s: 21.12, ws: [W(44), W(45, 'box')] },
];
const Caption: React.FC<{ t: number }> = ({ t }) => {
  let cur = 0;
  PHRASES.forEach((p, i) => { if (t >= p.s) cur = i; });
  const ph = PHRASES[cur];
  return (
    <div style={{ position: 'absolute', left: 90, top: 268, width: 900, textAlign: 'center', minHeight: 190 }}>
      {ph.ws.map((w, i) => {
        const p = p01((t - w.s) * FPS / 6);
        const base: React.CSSProperties = {
          display: 'inline-block', fontFamily: SANS, fontSize: 58, lineHeight: 1.35, margin: '0 9px',
          opacity: p, transform: `translateY(${(1 - p) * 22}px)`,
        };
        if (w.st === 'box') return (
          <span key={i} style={{ ...base, fontWeight: 700, color: INK, border: `3px solid ${BLUE}`, borderRadius: 8, padding: '2px 12px' }}>{w.w}</span>
        );
        if (w.st === 'it') return (
          <span key={i} style={{ ...base, fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, color: BLUE, border: `3px solid ${BLUE}`, borderRadius: 8, padding: '2px 12px' }}>{w.w}</span>
        );
        if (w.st === 'yel') return (
          <span key={i} style={{ ...base, fontWeight: 700, color: INK, background: YEL, borderRadius: 5, padding: '2px 10px' }}>{w.w}</span>
        );
        return <span key={i} style={{ ...base, fontWeight: 500, color: GRAY }}>{w.w}</span>;
      })}
    </div>
  );
};

// ——— kareli kâğıt zemin ———
const GridBG: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <AbsoluteFill style={{
    backgroundColor: dark ? DARK : PAPER,
    backgroundImage: `repeating-linear-gradient(0deg, ${dark ? DGRID : GRIDC} 0 1px, transparent 1px 52px), repeating-linear-gradient(90deg, ${dark ? DGRID : GRIDC} 0 1px, transparent 1px 52px)`,
  }} />
);

// ——— macOS penceresi kabuğu ———
const Win: React.FC<{ x: number; y: number; w: number; h: number; title: string; pop: number; children?: React.ReactNode }> = ({ x, y, w, h, title, pop, children }) => (
  <div style={{
    position: 'absolute', left: x, top: y, width: w, height: h, background: '#fff', borderRadius: 18,
    boxShadow: '0 24px 60px rgba(20,22,40,0.14), 0 4px 14px rgba(20,22,40,0.08)', overflow: 'hidden',
    opacity: pop > 0.01 ? 1 : 0, transform: `translateY(${(1 - pop) * 46}px) scale(${0.94 + pop * 0.06})`,
  }}>
    <div style={{ height: 62, display: 'flex', alignItems: 'center', padding: '0 24px', borderBottom: `2px solid #EEEFF3`, gap: 10 }}>
      <div style={{ width: 17, height: 17, borderRadius: 9, background: '#FF5F57' }} />
      <div style={{ width: 17, height: 17, borderRadius: 9, background: '#FEBC2E' }} />
      <div style={{ width: 17, height: 17, borderRadius: 9, background: '#28C840' }} />
      <div style={{ flex: 1, textAlign: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 27, color: GRAY, marginRight: 60 }}>{title}</div>
    </div>
    {children}
  </div>
);

// ——— zikzak (torn) fiş ———
const zig = (w: number, teeth: number, amp: number, y: number, dir: 1 | -1) => {
  const pts: string[] = [];
  for (let i = 0; i <= teeth; i++) pts.push(`${(w / teeth) * i},${y + (i % 2 ? amp * dir : 0)}`);
  return pts;
};
const Receipt: React.FC<{ x: number; y: number; w: number; h: number; pop: number; children?: React.ReactNode }> = ({ x, y, w, h, pop, children }) => {
  const t = 16;
  const top = zig(w, 14, t, t, -1).join(' ');
  const bottom = zig(w, 14, t, h, 1).join(' ');
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, opacity: pop > 0.01 ? 1 : 0, transform: `translateY(${(1 - pop) * 40}px) rotate(-0.8deg)` }}>
      <svg width={w} height={h} style={{ position: 'absolute', left: 0, top: 0 }}>
        <polygon points={`0,${t} ${top} ${w},${t} ${bottom.slice().split(' ').reverse().join(' ')} 0,${h - t}`} fill="#fff" />
        <polygon points={`0,${t} ${top} ${w},${t} ${w},${h - t} ${bottom} 0,${h - t}`} fill="#fff" />
      </svg>
      <div style={{ position: 'absolute', left: 0, top: t + 20, width: w, height: h - t * 2, padding: '10px 54px' }}>{children}</div>
    </div>
  );
};

// ——— el yazısı yapışkan not ———
const Sticky: React.FC<{ x: number; y: number; text: string; at: number; t: number; rot?: number; col?: string }> = ({ x, y, text, at, t, rot = -5, col = YEL }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame: t * FPS - at, fps, config: { damping: 10, mass: 0.6 }, durationInFrames: 14 });
  return (
    <div style={{
      position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scale(${0.6 + pop * 0.4})`, opacity: pop > 0.02 ? 1 : 0,
      background: col, padding: '18px 28px', borderRadius: 4, boxShadow: '0 10px 24px rgba(20,22,40,0.16)',
      fontFamily: HAND, fontWeight: 700, fontSize: 46, color: '#4A3B10', whiteSpace: 'nowrap',
    }}>{text}</div>
  );
};

// ——— HUD: fiş (checklist) + geri sayım çubuğu + sallanan etiket + avatar ———
const HUD_ROWS = [
  { t: 2.6, n: '01', label: 'Hayat sigortası kesintisi' },
  { t: 6.4, n: '02', label: 'Zorunlu değil (yasa)' },
  { t: 12.5, n: '03', label: 'Dilekçe yeterli' },
  { t: 15.2, n: '04', label: 'Kuruşu kuruşuna iade' },
  { t: 18.2, n: '05', label: 'Video + PDF rehber' },
];
const Hud: React.FC<{ t: number }> = ({ t }) => {
  const rows = HUD_ROWS.filter((r) => t >= r.t - 0.5);
  const cardH = 60 + rows.length * 46 + 22;
  const cardY = 1492 - cardH;
  const prog = cl(t, 0, 22.3);
  const remain = Math.max(0, Math.ceil(22.8 - t));
  const done = t >= 22.05;
  const tagSway = Math.sin(t * 1.3) * 4;
  return (
    <>
      {/* sallanan etiket */}
      <svg width={300} height={340} style={{ position: 'absolute', left: 770, top: 1128 }}>
        <circle cx={210} cy={22} r={9} fill={INK} />
        <line x1={210} y1={30} x2={210 - tagSway * 4} y2={130} stroke="#B9B9C4" strokeWidth={4} />
        <g transform={`rotate(${tagSway} 210 130)`}>
          <rect x={120} y={128} width={170} height={102} rx={16} fill={BEIGE} stroke="#D9C48F" strokeWidth={3} />
          <circle cx={148} cy={152} r={9} fill="#D9C48F" />
          <text x={212} y={172} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill={BEIGE_TXT}>ÜCRETSİZ</text>
          <text x={212} y={204} textAnchor="middle" fontFamily={MONO} fontWeight={500} fontSize={20} fill={BEIGE_TXT}>maliyet</text>
        </g>
      </svg>
      {/* checklist fişi */}
      <div style={{
        position: 'absolute', left: 80, top: cardY, width: 740, background: '#fff', borderRadius: 20,
        boxShadow: '0 18px 50px rgba(20,22,40,0.12)', padding: '16px 26px 12px',
      }}>
        <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 22, color: GRAY, letterSpacing: 2 }}>REHBER · İPTAL KURULUMU</div>
        <div style={{ height: 2, background: '#EEEFF3', margin: '12px 0 6px' }} />
        {rows.map((r, i) => {
          const pop = p01((t - (r.t - 0.5)) * FPS / 8);
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14, height: 46, opacity: pop, transform: `translateX(${(1 - pop) * -18}px)`,
            }}>
              <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: LGRAY }}>{r.n}</div>
              <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 25, color: INK, flex: 1 }}>{r.label}</div>
              <svg width={30} height={30} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke={GREEN} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></svg>
              <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 19, color: GREEN, border: `2.5px solid ${GREEN}`, borderRadius: 999, padding: '5px 13px' }}>ÜCRETSİZ</div>
            </div>
          );
        })}
      </div>
      {/* ilerleme çubuğu */}
      <div style={{ position: 'absolute', left: 100, top: 1502, width: 700, height: 13, borderRadius: 999, background: '#E7E7EE', overflow: 'hidden' }}>
        <div style={{ width: `${prog * 100}%`, height: '100%', background: INK, borderRadius: 999 }} />
      </div>
      {/* alt çubuk */}
      <div style={{
        position: 'absolute', left: 80, top: 1546, width: 820, height: 96, background: '#fff', borderRadius: 26,
        boxShadow: '0 18px 50px rgba(20,22,40,0.14)', display: 'flex', alignItems: 'center', padding: '0 26px 0 168px', gap: 20,
      }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: GREEN, opacity: 0.6 + Math.sin(t * 4) * 0.4 }} />
        <div>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 25, color: INK, letterSpacing: 1 }}>{done ? 'TAMAMLANDI' : 'ÜCRETSİZ KURULUM'}</div>
          <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 18, color: GRAY }}>@hukuknotu</div>
        </div>
        <div style={{ flex: 1 }} />
        {done && <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: GREEN }}>TOPLAM ₺0,00</div>}
        <div style={{
          background: INK, borderRadius: 16, padding: '12px 26px', minWidth: 150, textAlign: 'center',
          fontFamily: MONO, fontWeight: 700, fontSize: 36, color: done ? GTXT : GTXT, letterSpacing: 1,
        }}>{done ? 'DONE' : `0:${String(remain).padStart(2, '0')}`}</div>
      </div>
      {/* avatar (Kalem bust) */}
      <div style={{
        position: 'absolute', left: 16, top: 1508, width: 150, height: 150, borderRadius: '50%',
        border: `5px solid ${BLUE}`, background: '#fff', overflow: 'hidden', boxShadow: '0 12px 30px rgba(20,22,40,0.16)',
      }}>
        <Kalem size={148} bust outfit="kep" expr="mutlu" mouth={mouthAt(VID003_WORDS, t)} blink={blinkAt(t)} brand="arc" />
      </div>
    </>
  );
};

// ağız senkronu + göz kırpma (actor.tsx mantığıyla)
const mouthAt = (words: typeof VID003_WORDS, now: number) => {
  for (const w of words) {
    if (now >= w.s && now <= w.e + 0.06) {
      const ph = (now - w.s) * Math.PI * 7;
      return Math.min(1, 0.35 + 0.65 * Math.abs(Math.sin(ph)));
    }
  }
  return 0;
};
const blinkAt = (t: number) => {
  const b = (t * FPS) % 104;
  return b < 4 ? Math.sin((b / 4) * Math.PI) : 0;
};

// ——— S1: banka penceresi + kesilen satır ———
const S1: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[0]) * FPS;
  const pop = p01(rel / 12);
  const kes = Easing.out(Easing.cubic)(cl(t, E.kes, E.kes + 0.3));
  const rows = [
    { l: 'Kredi taksiti', d: 0, hl: false },
    { l: 'Hayat sigortası', d: 5, hl: true },
    { l: 'Diğer ödemeler', d: 10, hl: false },
    { l: 'Hayat sigortası', d: 16, hl: true },
    { l: 'Hayat sigortası', d: 22, hl: true },
  ];
  return (
    <>
      <Win x={120} y={520} w={840} h={620} title="Banka · Otomatik Ödeme" pop={pop}>
        <div style={{ padding: '18px 30px' }}>
          {rows.map((r, i) => {
            const p = p01((rel - r.d) / 9);
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 88,
                borderBottom: `2px solid #F0F1F5`, opacity: p, transform: `translateX(${(1 - p) * 26}px)`,
              }}>
                <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 28, color: r.hl ? RED : GRAY }}>{r.l}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 28, color: r.hl ? RED : INK }}>₺•••</div>
                  {r.hl && <div style={{ width: 14, height: 14, borderRadius: 7, background: RED, opacity: 0.5 + Math.sin((frame + i * 12) / 9) * 0.4 }} />}
                </div>
              </div>
            );
          })}
          {/* kesim çizgisi */}
          <div style={{ position: 'absolute', left: 30, top: 236, width: kes * 780, height: 7, background: RED, borderRadius: 4, transform: 'rotate(-1.2deg)' }} />
        </div>
      </Win>
      {/* fiyat vurgusu */}
      <div style={{
        position: 'absolute', left: 320, top: 428, opacity: p01((t - E.fiyat) * FPS / 8),
        transform: `scale(${0.7 + p01((t - E.fiyat) * FPS / 8) * 0.3})`, fontFamily: SANS, fontWeight: 800, fontSize: 52,
        background: YEL, borderRadius: 8, padding: '10px 26px', boxShadow: '0 14px 34px rgba(20,22,40,0.14)',
      }}>binlerce ₺ gidiyor</div>
      <Sticky x={620} y={1180} text="haberin bile yok…" at={E.fiyat * FPS} t={t} rot={4} />
    </>
  );
};

// ——— S2: koyu sahne + zikzak yasa fişi (referanstaki PROMPT fişinin birebir karşılığı) ———
const S2: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[1]) * FPS;
  const pop = p01(rel / 12);
  const typed = Math.floor(cl(t, 5.0, 5.9) * 24);
  const swipe = p01((t - E.snap) * FPS / 10);
  return (
    <>
      <Receipt x={140} y={470} w={800} h={700} pop={pop}>
        <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 22, color: GRAY, letterSpacing: 3 }}>YASA · TÜKETİCİ HAKLARI</div>
        <div style={{ height: 2, background: '#EDEDF2', margin: '16px 0 26px' }} />
        <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 30, color: INK, lineHeight: 1.6, minHeight: 100 }}>
          {'Bu sigorta yasal olarak zorunlu değil.'.slice(0, typed)}{typed < 38 && frame % 14 < 7 ? '|' : ''}
        </div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 12, background: BLUE, color: '#fff', borderRadius: 999,
          padding: '12px 26px', fontFamily: SANS, fontWeight: 700, fontSize: 25, marginTop: 22, opacity: p01((t - 5.6) * FPS / 8),
        }}>★ EN ÖNEMLİ SATIR</div>
        <div style={{ position: 'relative', marginTop: 34, display: 'inline-block' }}>
          <div style={{ position: 'absolute', left: -6, top: 8, height: '78%', width: `${swipe * 104}%`, background: YEL, borderRadius: 6, zIndex: 0 }} />
          <div style={{ position: 'relative', zIndex: 1, fontFamily: SANS, fontWeight: 800, fontSize: 64, color: INK, letterSpacing: '-0.01em' }}>
            zorunlu değil,
          </div>
        </div>
        <div style={{ marginTop: 16, opacity: p01((t - E.snap - 0.2) * FPS / 8) }}>
          <span style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 58, color: BLUE, border: `3px solid ${BLUE}`, borderRadius: 8, padding: '4px 16px' }}>senin kararın.</span>
        </div>
      </Receipt>
      {/* altta koyu telefon siluetleri (referans detayı) */}
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} style={{
          position: 'absolute', left: 130 + i * 170, top: 1230, width: 130, height: 220, borderRadius: 22,
          background: '#17171E', border: `3px solid ${DGRID}`, opacity: p01((rel - 8 - i * 3) / 10) * 0.9,
        }}>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: '#22222C', margin: '34px auto 18px' }} />
          <div style={{ width: 84, height: 9, borderRadius: 5, background: '#22222C', margin: '0 auto 10px' }} />
          <div style={{ width: 60, height: 9, borderRadius: 5, background: '#22222C', margin: '0 auto' }} />
        </div>
      ))}
    </>
  );
};

// ——— S3: form penceresi + MECBURİ + kırmızı X + damga ———
const S3: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[2]) * FPS;
  const pop = p01(rel / 12);
  const typed = Math.floor(cl(t, 7.8, 8.43) * 7);
  const { fps } = useVideoConfig();
  const stamp = spring({ frame: (t - E.xstamp) * FPS, fps, config: { damping: 10, mass: 0.7 }, durationInFrames: 14 });
  return (
    <>
      <Win x={170} y={520} w={740} h={520} title="Yeni başvuru · Sigorta" pop={pop}>
        <div style={{ padding: '34px 40px' }}>
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 27, color: GRAY, marginBottom: 14 }}>Sigorta türü</div>
          <div style={{ border: `3px solid ${LGRAY}`, borderRadius: 14, height: 96, display: 'flex', alignItems: 'center', padding: '0 26px', background: CREAM }}>
            <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 42, color: INK }}>
              {'MECBURİ'.slice(0, typed)}{typed < 7 && frame % 14 < 7 ? '|' : ''}
            </div>
          </div>
          <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 25, color: GRAY, marginTop: 18, opacity: p01((t - 8.2) * FPS / 8) }}>
            Bankanın formu böyle yazar…
          </div>
          {/* kırmızı X */}
          <svg width={740} height={220} style={{ position: 'absolute', left: 0, top: 130 }}>
            <g transform={`translate(230, 20) rotate(-8) scale(${0.3 + stamp * 0.8})`} opacity={stamp > 0.02 ? 1 : 0}>
              <line x1={0} y1={0} x2={190} y2={190} stroke={RED} strokeWidth={30} strokeLinecap="round" />
              <line x1={190} y1={0} x2={0} y2={190} stroke={RED} strokeWidth={30} strokeLinecap="round" />
            </g>
          </svg>
        </div>
      </Win>
      <Sticky x={560} y={420} text="ÖYLE DEĞİL!" at={E.xstamp * FPS} t={t} rot={-7} />
      <Sticky x={150} y={1080} text="gerçek değil" at={(E.xstamp + 0.5) * FPS} t={t} rot={3} col="#FFE0E0" />
    </>
  );
};

// ——— S4: araç-listesi kartı = 3 adım (referanstaki Editing tools birebir) ———
const S4: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[3]) * FPS;
  const pop = p01(rel / 12);
  const rows = [
    { d: 0, n: '01', l: 'Dilekçe yaz', tag: 'ÜCRETSİZ' },
    { d: (E.adim2 - S[3]) * FPS, n: '02', l: 'Şubeye gitme', tag: 'ÜCRETSİZ', strike: true },
    { d: (E.adim3 - S[3]) * FPS, n: '03', l: 'Paranı iade al', tag: 'ÜCRETSİZ' },
  ];
  const count = t >= E.adim3 ? '3/3' : t >= E.adim2 ? '2/3' : '1/3';
  const strikeP = cl(t, E.strike, E.strike + 0.35);
  return (
    <>
      <Win x={140} y={520} w={800} h={560} title="İPTAL ADIMLARI" pop={pop}>
        <div style={{ position: 'absolute', right: 30, top: 84, background: '#EAF1FF', color: BLUE, borderRadius: 999, padding: '10px 22px', fontFamily: MONO, fontWeight: 700, fontSize: 26 }}>{count}</div>
        <div style={{ padding: '26px 34px' }}>
          {rows.map((r, i) => {
            const p = p01((rel - r.d) / 10);
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 22, height: 118, borderBottom: `2px solid #F0F1F5`, opacity: p, transform: `translateY(${(1 - p) * 20}px)`,
              }}>
                <div style={{ width: 64, height: 64, borderRadius: 14, background: i === 2 ? GREEN : BLUE, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28 }}>{r.n}</div>
                <div style={{ position: 'relative', flex: 1 }}>
                  <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, color: INK }}>{r.l}</div>
                  {r.strike && <div style={{ position: 'absolute', left: 0, top: '52%', height: 6, width: strikeP * 320, background: RED, borderRadius: 3 }} />}
                </div>
                <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 19, color: GREEN, border: `2.5px solid ${GREEN}`, borderRadius: 999, padding: '6px 14px' }}>{r.tag}</div>
                <svg width={34} height={34} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill={p > 0.85 ? GREEN : '#fff'} stroke={p > 0.85 ? GREEN : LGRAY} strokeWidth={2.4} /><path d="M6 12.5l4 4 8-9" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" opacity={p > 0.85 ? 1 : 0} /></svg>
              </div>
            );
          })}
          <div style={{ marginTop: 26, height: 12, borderRadius: 999, background: '#E7E7EE', overflow: 'hidden' }}>
            <div style={{ width: `${cl(t, S[3] + 0.3, E.iptal) * 100}%`, height: '100%', background: GREEN, borderRadius: 999 }} />
          </div>
        </div>
      </Win>
      <Sticky x={170} y={1070} text="şubeye bile gitmeden" at={E.strike * FPS} t={t} rot={-3} />
    </>
  );
};

// ——— S5: telefon + iade bildirimi + dalga kartı ———
const S5: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[4]) * FPS;
  const pop = p01(rel / 12);
  const notif = p01((t - 14.2) * FPS / 10);
  return (
    <>
      {/* telefon */}
      <div style={{
        position: 'absolute', left: 130, top: 500, width: 380, height: 660, borderRadius: 56, background: '#fff',
        border: `8px solid ${INK}`, boxShadow: '0 26px 60px rgba(20,22,40,0.16)', overflow: 'hidden',
        opacity: pop > 0.01 ? 1 : 0, transform: `translateY(${(1 - pop) * 40}px) rotate(-1.5deg)`,
      }}>
        <div style={{ width: 130, height: 26, borderRadius: 14, background: INK, margin: '16px auto 0' }} />
        <div style={{ padding: '30px 22px' }}>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: INK, marginBottom: 20 }}>Banka · Bildirimler</div>
          {[0, 1, 2].map((i) => {
            const p = p01((rel - 4 - i * 5) / 9);
            return (
              <div key={i} style={{
                background: i === 0 ? '#F2FBF6' : CREAM, borderRadius: 18, padding: '18px 20px', marginBottom: 16,
                border: `2.5px solid ${i === 0 ? GREEN : '#EDEDF2'}`, opacity: notif, transform: `translateY(${(1 - notif) * 18}px)`,
              }}>
                <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 24, color: i === 0 ? GREEN : GRAY }}>
                  {i === 0 ? 'İade onaylandı' : i === 1 ? 'Poliçe iptal' : 'Dilekçe alındı'}
                </div>
                {i === 0 && <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK, marginTop: 6 }}>kuruşu kuruşuna ✓</div>}
              </div>
            );
          })}
        </div>
      </div>
      {/* dalga/timeline kartı */}
      <div style={{
        position: 'absolute', left: 560, top: 540, width: 400, height: 560, background: '#fff', borderRadius: 20,
        boxShadow: '0 24px 60px rgba(20,22,40,0.12)', padding: '26px 28px',
        opacity: p01((rel - 8) / 10), transform: `translateX(${(1 - p01((rel - 8) / 10)) * 30}px)`,
      }}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 30, color: INK }}>İade akışı</div>
        <svg width={344} height={120} style={{ marginTop: 18 }}>
          {Array.from({ length: 26 }).map((_, i) => {
            const h = 14 + Math.abs(Math.sin((frame + i * 7) / 9)) * (i < cl(rel, 4, 40) * 26 ? 70 : 18);
            return <rect key={i} x={i * 13} y={60 - h / 2} width={8} height={h} rx={4} fill={i < cl(rel, 4, 40) * 26 ? GREEN : '#E7E7EE'} />;
          })}
        </svg>
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{ flex: 1, height: 46, borderRadius: 8, background: i < cl(rel, 6, 34) * 6 ? '#DCE9FF' : '#E7E7EE' }} />
          ))}
        </div>
        <svg width={344} height={120} style={{ marginTop: 20 }}>
          <path d="M0 80 Q 80 20 170 70 T 344 40" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round"
            strokeDasharray={520} strokeDashoffset={520 * (1 - cl(rel, 10, 40))} />
        </svg>
      </div>
      <Sticky x={560} y={1070} text="kuruşu kuruşuna geri" at={E.vurgu * FPS} t={t} rot={3} />
    </>
  );
};

// ——— S6: kupon kartı (referanstaki "Got a code?") + uçan rehber ———
const S6: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[5]) * FPS;
  const pop = p01(rel / 12);
  const typed = Math.floor(cl(t, E.yaz, E.yaz + 0.6) * 7);
  const sent = p01((t - E.gonder) * FPS / 8);
  const fly = p01((t - E.ucur) * FPS / 16);
  return (
    <>
      <div style={{
        position: 'absolute', left: 110, top: 500, width: 860, height: 620, background: '#fff', borderRadius: 28,
        boxShadow: '0 26px 70px rgba(20,22,40,0.14)', padding: '46px 52px',
        opacity: pop > 0.01 ? 1 : 0, transform: `translateY(${(1 - pop) * 40}px)`,
      }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 62, color: INK }}>
          Yorumlara <span style={{ fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400, color: BLUE }}>SİGORTA</span> yaz
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 500, fontSize: 32, color: GRAY, marginTop: 12 }}>Rehberi hemen göndereyim</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 34 }}>
          <div style={{
            flex: 1, height: 104, borderRadius: 18, background: CREAM, border: `3px solid ${sent > 0.5 ? GREEN : LGRAY}`,
            display: 'flex', alignItems: 'center', padding: '0 28px', position: 'relative',
          }}>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 44, color: INK, letterSpacing: 4 }}>
              {'SİGORTA'.slice(0, typed)}{typed < 7 && frame % 14 < 7 ? '|' : ''}
            </div>
            <div style={{ position: 'absolute', right: 20, top: 22, width: 58, height: 58, borderRadius: 29, background: sent > 0.5 ? GREEN : '#E7E7EE', transform: `scale(${0.5 + sent * 0.5})` }}>
              <svg width={58} height={58} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
          <div style={{
            fontFamily: SANS, fontWeight: 700, fontSize: 32, color: GREEN, border: `3px solid ${GREEN}`, borderRadius: 16,
            padding: '20px 32px', opacity: sent, transform: `scale(${0.8 + sent * 0.2})`, whiteSpace: 'nowrap',
          }}>Gönderildi</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: 40 }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 42, color: GREEN }}>Video + PDF rehber</div>
          <div style={{ flex: 1 }} />
          <div style={{ width: 120, height: 120, borderRadius: '50%', border: `5px solid ${BLUE}`, overflow: 'hidden', background: '#fff' }}>
            <Kalem size={118} bust outfit="kep" expr="mutlu" mouth={mouthAt(VID003_WORDS, t)} blink={blinkAt(t)} brand="arc" />
          </div>
        </div>
      </div>
      <Sticky x={140} y={1095} text="ücretsiz — hemen" at={(E.gonder + 0.2) * FPS} t={t} rot={-4} />
      {/* uçan rehber */}
      <div style={{
        position: 'absolute', left: 700, top: 1020, transform: `translate(${fly * 160}px, ${-fly * 560}px) rotate(${-8 + fly * 18}deg) scale(${0.8 + fly * 0.35})`,
        opacity: fly > 0 && fly < 0.995 ? 1 : 0,
      }}>
        <svg width={220} height={280} viewBox="0 0 220 280">
          <rect x={12} y={12} width={196} height={256} rx={16} fill="#fff" stroke={INK} strokeWidth={8} />
          <rect x={12} y={12} width={196} height={80} rx={16} fill={YEL} />
          <text x={110} y={66} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={32} fill={INK}>REHBER</text>
          {[0, 1, 2].map((i) => <line key={i} x1={40} y1={130 + i * 44} x2={180} y2={130 + i * 44} stroke={LGRAY} strokeWidth={9} strokeLinecap="round" />)}
        </svg>
      </div>
    </>
  );
};

// ——— ana ———
export const VID003Stil2: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let active = 0;
  S.forEach((s, i) => { if (t >= s) active = i; });
  const dark = active === 1;
  return (
    <AbsoluteFill>
      <Audio src={staticFile('vid003-ses.mp3')} />
      <GridBG dark={dark} />
      <Caption t={t} />
      {active === 0 && <S1 t={t} frame={frame} />}
      {active === 1 && <S2 t={t} frame={frame} />}
      {active === 2 && <S3 t={t} frame={frame} />}
      {active === 3 && <S4 t={t} frame={frame} />}
      {active === 4 && <S5 t={t} frame={frame} />}
      {active === 5 && <S6 t={t} frame={frame} />}
      <Hud t={t} />
    </AbsoluteFill>
  );
};

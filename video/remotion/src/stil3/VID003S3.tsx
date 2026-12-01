// VID003S3.tsx — STİL 3 pilotu: "Influencer Sunucu" (referans: Drive 1xe34qgxraCP40YPmMBsecV5LCN0nJZ2l)
// Maskot Kalem ekranın ortasında BÜYÜK, videoyu anlatır; bahsettiği öğeye eliyle işaret eder.
// İmza: sıcak stüdyo zemin · göğüs hizasında tek kelime serif altyazı · altta komut çubuğu
// (mono) · çevrede overlay öğeler (banka penceresi, gazete kağıdı efekti, cam toggle/checklist
// panelleri, spot ışığı, telefon yorum ekranı) · açılış başlık kartı · ağız senkronu + göz kırpma.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, Audio, staticFile, interpolate, Easing, spring, useVideoConfig } from 'remotion';
import { VID003_WORDS } from '../listeli/vid003-words';
import { Kalem, type Hand } from '../maskot/Kalem';

const FPS = 30;
const INK = '#22222A';
const RED = '#E5484D';
const YEL = '#F7D774';
const GREEN = '#3BB273';
const BLUE = '#3B6EF6';
const WARM = '#EADFCF';
const WARM2 = '#D9C7AC';
const PANEL = 'rgba(24,24,32,0.72)';

const SERIF = '"Playfair Display", serif';
const MONO = '"JetBrains Mono", monospace';

const S = [0.3, 4.74, 7.23, 9.6, 13.86, 16.56];
const E = { kes: 1.86, fiyat: 2.58, snap: 6.39, xstamp: 8.8, adim2: 11.07, strike: 11.91, adim3: 12.54, iptal: 13.11, vurgu: 14.73, yaz: 17.19, gonder: 17.88, ucur: 21.51 };

const p01 = (v: number) => interpolate(v, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.16, 1, 0.3, 1) });
const cl = (v: number, a: number, b: number) => interpolate(v, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

const mouthAt = (now: number) => {
  for (const w of VID003_WORDS) {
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

// ——— sıcak stüdyo zemini (vektör oda) ———
const Room: React.FC<{ frame: number }> = ({ frame }) => (
  <AbsoluteFill style={{ background: WARM, overflow: 'hidden' }}>
    {/* duvar + zemin */}
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1500, background: '#EADFCF' }} />
    <div style={{ position: 'absolute', left: 0, top: 1500, width: 1080, height: 420, background: WARM2 }} />
    <div style={{ position: 'absolute', left: 0, top: 1480, width: 1080, height: 24, background: '#C7B294' }} />
    {/* tablo (kedi tablosu referansına saygı — soyut çerçeve) */}
    <div style={{ position: 'absolute', left: 620, top: 260, width: 360, height: 460, background: '#B9C7BE', border: '16px solid #8A6F4E', borderRadius: 6 }}>
      <div style={{ position: 'absolute', left: 60, top: 120, width: 190, height: 250, background: '#2E3B46', borderRadius: '110px 110px 30px 30px' }} />
      <div style={{ position: 'absolute', left: 92, top: 70, width: 110, height: 90, background: '#2E3B46', borderRadius: 60 }} />
      <div style={{ position: 'absolute', left: 30, top: 320, width: 260, height: 60, background: '#D98E5F', borderRadius: 30, opacity: 0.85 }} />
    </div>
    {/* lamba + sıcak ışık */}
    <div style={{ position: 'absolute', left: 120, top: 620, width: 220, height: 220, borderRadius: '50%', background: 'rgba(247,215,116,0.35)' }} />
    <div style={{ position: 'absolute', left: 180, top: 700, width: 100, height: 130, background: '#E8E2D4', borderRadius: '50px 50px 12px 12px' }} />
    <div style={{ position: 'absolute', left: 222, top: 830, width: 16, height: 220, background: '#9A8468' }} />
    {/* saksı bitki */}
    <div style={{ position: 'absolute', left: 860, top: 1210, width: 150, height: 120, background: '#B96F4E', borderRadius: '12px 12px 40px 40px' }} />
    {[0, 1, 2, 3].map((i) => (
      <div key={i} style={{
        position: 'absolute', left: 855 + i * 40, top: 1020 + Math.abs(i - 1.5) * 42, width: 56, height: 190,
        background: '#7E9B6F', borderRadius: 30, transform: `rotate(${-12 + i * 9 + Math.sin(frame / 26 + i) * 2}deg)`,
      }} />
    ))}
    {/* vinyet */}
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(60,40,20,0.22) 100%)' }} />
  </AbsoluteFill>
);

// ——— tek kelime altyazı (göğüs hizası) ———
const WordCaption: React.FC<{ t: number }> = ({ t }) => {
  let cur: (typeof VID003_WORDS)[number] | null = null;
  for (const w of VID003_WORDS) if (t >= w.s - 0.06 && t < w.e + 0.34) cur = w;
  if (!cur) return null;
  const p = p01((t - cur.s + 0.06) * FPS / 5);
  return (
    <div style={{
      position: 'absolute', left: 0, top: 1180, width: 1080, textAlign: 'center',
      fontFamily: SERIF, fontStyle: 'italic', fontSize: 88, color: '#fff',
      textShadow: '0 4px 22px rgba(20,10,0,0.55), 0 2px 6px rgba(20,10,0,0.4)',
      opacity: p, transform: `translateY(${(1 - p) * 16}px)`, letterSpacing: '0.01em',
    }}>
      <span style={{ background: 'rgba(22,14,6,0.32)', padding: '6px 26px', borderRadius: 16 }}>{cur.w}</span>
    </div>
  );
};

// ——— açılış başlık kartı ———
const TitleCard: React.FC<{ t: number }> = ({ t }) => {
  const out = cl(t, 4.1, 4.7);
  return (
    <div style={{ position: 'absolute', left: 60, top: 170, width: 960, textAlign: 'center', opacity: 1 - out }}>
      <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 26, color: '#fff', letterSpacing: 6, textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>✦ HUKUK NOTU</div>
      <div style={{ fontFamily: SERIF, fontSize: 64, color: '#fff', marginTop: 22, lineHeight: 1.25, textShadow: '0 3px 16px rgba(0,0,0,0.45)' }}>
        Kredi çekerken kesilen<br />
        <span style={{ fontStyle: 'italic', fontSize: 74 }}>hayat sigortası</span>
      </div>
      <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 32, color: '#F7E9C8', marginTop: 18, textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>kısa anlatım · 22 saniye</div>
    </div>
  );
};

// ——— alt komut çubuğu (referanstaki /effects çubuğu) ———
const CommandBar: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const keys = ['kesinti', 'yasa', 'mecburi', 'adimlar', 'iade', 'yorum'];
  let a = 0;
  S.forEach((s, i) => { if (t >= s) a = i; });
  const p = p01((t - 0.5) * FPS / 10);
  return (
    <div style={{
      position: 'absolute', left: 150, top: 1425, width: 780, height: 88, background: PANEL, borderRadius: 18,
      display: 'flex', alignItems: 'center', padding: '0 30px', gap: 22, opacity: p,
      transform: `translateY(${(1 - p) * 24}px)`, boxShadow: '0 18px 44px rgba(30,18,6,0.3)',
    }}>
      <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 22, color: '#B9B4AA', whiteSpace: 'nowrap' }}>✦ Kalem Notu</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 27, color: '#fff', whiteSpace: 'nowrap' }}>
        {'> /konu ' + keys[a] + '|'.slice(0, frame % 16 < 8 ? 1 : 0)}
      </div>
    </div>
  );
};

// ——— cam panel (glass widget) ———
const Glass: React.FC<{ x: number; y: number; w: number; h: number; pop: number; children?: React.ReactNode; rot?: number }> = ({ x, y, w, h, pop, children, rot = 0 }) => (
  <div style={{
    position: 'absolute', left: x, top: y, width: w, height: h, background: PANEL, borderRadius: 22,
    opacity: pop > 0.02 ? 1 : 0, transform: `translateY(${(1 - pop) * 30}px) rotate(${rot}deg) scale(${0.92 + pop * 0.08})`,
    boxShadow: '0 22px 54px rgba(30,18,6,0.32)', border: '1.5px solid rgba(255,255,255,0.14)', padding: '22px 26px',
  }}>{children}</div>
);

// ——— Kalem: sahneye göre jest/el pozları (eliyle gösterir) ———
type Pose = { L: Hand; R: Hand; look: { x: number; y: number }; brow: number };
const POSES: Pose[] = [
  // S1: sağdaki banka penceresini göster (işaret)
  { L: { x: 92, y: 430, r: 6, s: 'yumruk' }, R: { x: 392, y: 235, r: -28, s: 'isaret' }, look: { x: 0.9, y: -0.25 }, brow: 0.25 },
  // S2: iki el açık, başın üstündeki yasa manşetine (explain)
  { L: { x: 78, y: 320, r: -36, s: 'acik' }, R: { x: 322, y: 312, r: 36, s: 'acik' }, look: { x: 0, y: -0.7 }, brow: 0.45 },
  // S3: sol üstteki panele "dur" (avuç)
  { L: { x: 88, y: 428, r: 8, s: 'yumruk' }, R: { x: 348, y: 195, r: -8, s: 'acik' }, look: { x: -0.85, y: -0.35 }, brow: -0.35 },
  // S4: soldaki checklist panelini göster (işaret)
  { L: { x: 18, y: 265, r: 72, s: 'isaret' }, R: { x: 316, y: 418, r: 12, s: 'yumruk' }, look: { x: -0.95, y: -0.1 }, brow: 0.3 },
  // S5: kutlama (para geri)
  { L: { x: 58, y: 118, r: -18, s: 'acik' }, R: { x: 344, y: 112, r: 18, s: 'acik' }, look: { x: 0, y: -0.4 }, brow: 0.8 },
  // S6: aşağıdaki telefon/yorum alanını göster
  { L: { x: 86, y: 428, r: 6, s: 'yumruk' }, R: { x: 356, y: 505, r: 148, s: 'isaret' }, look: { x: 0.55, y: 0.85 }, brow: 0.35 },
];
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const PresenterKalem: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  let a = 0;
  S.forEach((s, i) => { if (t >= s) a = i; });
  const prev = POSES[Math.max(0, a - 1)], cur = POSES[a];
  const dtp = (t - S[a]) * FPS;
  const m = a === 0 ? 1 : Easing.bezier(0.34, 1.3, 0.5, 1)(cl(dtp, 0, 9));
  const wob = Math.sin(frame / 14) * 7;
  const wob2 = Math.cos(frame / 17) * 7;
  const L: Hand = { x: lerp(prev.L.x ?? 0, cur.L.x ?? 0, m), y: lerp(prev.L.y ?? 0, cur.L.y ?? 0, m) + wob, r: lerp(prev.L.r ?? 0, cur.L.r ?? 0, m), s: m > 0.5 ? cur.L.s : prev.L.s };
  const R: Hand = { x: lerp(prev.R.x ?? 0, cur.R.x ?? 0, m), y: lerp(prev.R.y ?? 0, cur.R.y ?? 0, m) + wob2, r: lerp(prev.R.r ?? 0, cur.R.r ?? 0, m), s: m > 0.5 ? cur.R.s : prev.R.s };
  return (
    <div style={{ position: 'absolute', left: 210, top: 520, width: 660, height: 845, overflow: 'hidden' }}>
      <Kalem
        size={660} outfit="kep" brand="arc"
        expr={a === 2 ? 'ciddi' : a === 4 ? 'mutlu' : 'normal'}
        mouth={mouthAt(t)} blink={blinkAt(t)}
        tilt={6 + Math.sin(frame / 22) * 2.5}
        L={L} R={R}
        look={{ x: lerp(prev.look.x, cur.look.x, m), y: lerp(prev.look.y, cur.look.y, m) }}
        brow={lerp(prev.brow, cur.brow, m)}
      />
    </div>
  );
};

// ——— S1 overlay: banka penceresi (sağda; Kalem gösterir) + kırmızı kesinti satırı ———
const S1Props: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[0]) * FPS;
  const pop = p01(rel / 11);
  const kes = Easing.out(Easing.cubic)(cl(t, E.kes, E.kes + 0.3));
  return (
    <>
      <div style={{
        position: 'absolute', left: 600, top: 560, width: 430, background: '#fff', borderRadius: 18,
        boxShadow: '0 26px 60px rgba(40,24,8,0.28)', opacity: pop > 0.02 ? 1 : 0,
        transform: `translateY(${(1 - pop) * 40}px) rotate(1.6deg)`, overflow: 'hidden',
      }}>
        <div style={{ padding: '18px 24px', borderBottom: '2px solid #F0EDE6', fontFamily: MONO, fontWeight: 500, fontSize: 21, color: '#8B8578' }}>Banka · Otomatik Ödeme</div>
        {[['Kredi taksiti', '#8B8578'], ['Hayat sigortası', RED], ['Diğer ödemeler', '#8B8578']].map(([l, c], i) => (
          <div key={i} style={{ padding: '16px 24px', borderBottom: '2px solid #F6F3EC', display: 'flex', justifyContent: 'space-between', opacity: p01((rel - 4 - i * 4) / 9) }}>
            <div style={{ fontFamily: MONO, fontWeight: 500, fontSize: 23, color: c as string }}>{l}</div>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 23, color: c as string }}>₺•••</div>
          </div>
        ))}
        <div style={{ position: 'absolute', left: 22, top: 118, width: kes * 386, height: 6, background: RED, borderRadius: 3, transform: 'rotate(-1.4deg)' }} />
      </div>
      <Glass x={640} y={1000} w={370} h={110} pop={p01((rel - (E.fiyat - S[0]) * FPS) / 9)} rot={-2}>
        <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 34, color: '#fff' }}>binlerce ₺ gidiyor</div>
        <div style={{ fontFamily: MONO, fontSize: 19, color: '#C9C2B4', marginTop: 6 }}>her ay · habersiz</div>
      </Glass>
    </>
  );
};

// ——— S2 overlay: gazete kağıdı efekti (tam ekran, Kalem üstünde kalır) ———
const S2Props: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[1]) * FPS;
  const pop = p01(rel / 10);
  return (
    <div style={{ position: 'absolute', left: 40, top: 320, width: 1000, height: 1050, background: '#F6EFE2', opacity: pop * 0.96, transform: `rotate(${-0.6 + (1 - pop) * 2}deg)`, boxShadow: '0 30px 80px rgba(40,24,8,0.35)', overflow: 'hidden' }}>
      <div style={{ textAlign: 'center', paddingTop: 44 }}>
        <div style={{ fontFamily: SERIF, fontSize: 44, color: '#3A2E1E' }}>HUKUK HABER</div>
        <div style={{ height: 3, background: '#3A2E1E', margin: '18px 60px' }} />
        <div style={{ fontFamily: SERIF, fontSize: 72, color: '#2A2114', lineHeight: 1.2 }}>
          Sürpriz: Bu sigorta<br />
          <span style={{ background: YEL, padding: '2px 14px' }}>zorunlu değil</span>
        </div>
        <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 30, color: '#6E5C40', marginTop: 22 }}>Tüketici hakları · herkesçe bilinmiyor</div>
      </div>
      <div style={{ padding: '30px 70px' }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ height: 11, background: '#D8CBB4', borderRadius: 6, marginBottom: 15, width: `${94 - i * 8}%`, opacity: p01((rel - 8 - i * 3) / 8) }} />
        ))}
      </div>
    </div>
  );
};

// ——— S3 overlay: cam toggle panel (mecburi görünümü) + X ———
const S3Props: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[2]) * FPS;
  const pop = p01(rel / 11);
  const { fps } = useVideoConfig();
  const stamp = spring({ frame: (t - E.xstamp) * FPS, fps, config: { damping: 10, mass: 0.7 }, durationInFrames: 14 });
  const toggles = [
    { l: 'Mecburi görünüm', on: cl(t, 8.0, 8.3) > 0.5, sw: false },
    { l: 'Gerçek: yasal değil', on: cl(t, E.xstamp, E.xstamp + 0.25) > 0.5, sw: true },
    { l: 'Senin kararın', on: cl(t, E.xstamp + 0.3, E.xstamp + 0.55) > 0.5, sw: true },
  ];
  return (
    <>
      <Glass x={90} y={560} w={430} h={300} pop={pop} rot={-1.4}>
        <div style={{ fontFamily: MONO, fontSize: 20, color: '#B9B4AA' }}>✦ Banka formu</div>
        {toggles.map((tg, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 22 }}>
            <div style={{ fontFamily: SERIF, fontSize: 28, color: '#fff' }}>{tg.l}</div>
            <div style={{ width: 68, height: 36, borderRadius: 20, background: tg.on ? (tg.sw ? GREEN : RED) : 'rgba(255,255,255,0.2)', position: 'relative', transition: 'none' }}>
              <div style={{ position: 'absolute', left: tg.on ? 36 : 4, top: 4, width: 28, height: 28, borderRadius: 14, background: '#fff' }} />
            </div>
          </div>
        ))}
      </Glass>
      <div style={{
        position: 'absolute', left: 250, top: 620, transform: `rotate(-10deg) scale(${0.3 + stamp * 0.85})`, opacity: stamp > 0.02 ? 1 : 0,
      }}>
        <svg width={300} height={300}>
          <line x1={20} y1={20} x2={280} y2={280} stroke={RED} strokeWidth={36} strokeLinecap="round" />
          <line x1={280} y1={20} x2={20} y2={280} stroke={RED} strokeWidth={36} strokeLinecap="round" />
        </svg>
      </div>
    </>
  );
};

// ——— S4 overlay: cam checklist panel (adımlar; Kalem sol tarafa gösterir) ———
const S4Props: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[3]) * FPS;
  const pop = p01(rel / 11);
  const rows = [
    { d: 0, l: 'Dilekçe yaz' },
    { d: (E.adim2 - S[3]) * FPS, l: 'Şubeye gitme', strike: true },
    { d: (E.adim3 - S[3]) * FPS, l: 'Paranı iade al' },
  ];
  const strikeP = cl(t, E.strike, E.strike + 0.35);
  return (
    <Glass x={60} y={620} w={470} h={380} pop={pop} rot={-1.2}>
      <div style={{ fontFamily: MONO, fontSize: 20, color: '#B9B4AA' }}>✦ İptal adımları</div>
      {rows.map((r, i) => {
        const p = p01((rel - r.d) / 9);
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 26, opacity: p, transform: `translateX(${(1 - p) * -16}px)` }}>
            <div style={{ width: 40, height: 40, borderRadius: 20, border: `3px solid ${p > 0.8 ? GREEN : 'rgba(255,255,255,0.35)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {p > 0.8 && <svg width={22} height={22} viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke={GREEN} strokeWidth={3.2} strokeLinecap="round" /></svg>}
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{ fontFamily: SERIF, fontSize: 32, color: '#fff' }}>{r.l}</div>
              {r.strike && <div style={{ position: 'absolute', left: 0, top: '52%', height: 5, width: strikeP * 230, background: RED, borderRadius: 3 }} />}
            </div>
          </div>
        );
      })}
    </Glass>
  );
};

// ——— S5 overlay: para/geri dönüş (kutlama) ———
const S5Props: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[4]) * FPS;
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = ((frame * 0.014 + i / 6) % 1);
        return (
          <div key={i} style={{
            position: 'absolute', left: 110 + i * 160 + Math.sin(frame / 15 + i * 2) * 26, top: 1180 - p * 620,
            opacity: Math.sin(p * Math.PI) * 0.95,
          }}>
            <svg width={84} height={84}>
              <circle cx={42} cy={42} r={36} fill={YEL} stroke="#B98F2E" strokeWidth={5} />
              <text x={42} y={56} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={38} fill="#7A5B14">₺</text>
            </svg>
          </div>
        );
      })}
      <Glass x={640} y={620} w={380} h={130} pop={p01((rel - (E.vurgu - S[4]) * FPS) / 9)} rot={2}>
        <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 34, color: '#fff' }}>kuruşu kuruşuna</div>
        <div style={{ fontFamily: MONO, fontSize: 19, color: '#C9C2B4', marginTop: 6 }}>geri ödeme · tam tutar</div>
      </Glass>
    </>
  );
};

// ——— S6 overlay: telefon yorum ekranı + rehber kartı (referansın kapanışı) ———
const S6Props: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const rel = (t - S[5]) * FPS;
  const typed = Math.floor(cl(t, E.yaz, E.yaz + 0.6) * 7);
  const sent = p01((t - E.gonder) * FPS / 8);
  const fly = p01((t - E.ucur) * FPS / 14);
  return (
    <>
      <div style={{ position: 'absolute', left: 0, top: 170, width: 1080, textAlign: 'center', opacity: p01(rel / 10) }}>
        <div style={{ fontFamily: MONO, fontSize: 22, color: '#fff', letterSpacing: 5, textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>YORUMA YAZ</div>
        <div style={{ fontFamily: SERIF, fontSize: 62, color: '#fff', marginTop: 12, textShadow: '0 3px 16px rgba(0,0,0,0.45)' }}>
          yoruma <span style={{ background: YEL, color: '#2A2114', padding: '2px 16px', fontStyle: 'italic' }}>SİGORTA</span> yaz
        </div>
      </div>
      {/* telefon */}
      <div style={{
        position: 'absolute', left: 590, top: 660, width: 400, height: 700, background: '#F4F1EA', borderRadius: 48,
        border: `10px solid ${INK}`, boxShadow: '0 30px 70px rgba(40,24,8,0.35)', overflow: 'hidden',
        opacity: p01(rel / 11), transform: `translateY(${(1 - p01(rel / 11)) * 40}px) rotate(1.5deg)`,
      }}>
        <div style={{ padding: '22px 22px 0' }}>
          <div style={{ fontFamily: MONO, fontSize: 18, color: '#9B9284' }}>Yorumlar</div>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{
              display: 'flex', gap: 12, marginTop: 16, background: '#fff', borderRadius: 16, padding: '12px 14px',
              opacity: p01((rel - 6 - i * 5) / 8),
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 19, background: [YEL, '#E8A0A0', '#A0C8E8'][i] }} />
              <div>
                <div style={{ fontFamily: MONO, fontSize: 15, color: '#9B9284' }}>kullanici{i + 1}</div>
                <div style={{ fontFamily: SERIF, fontSize: 21, color: '#2A2114' }}>SİGORTA {['🔥', '🙏', '💰'][i]}</div>
              </div>
            </div>
          ))}
          <div style={{
            marginTop: 18, height: 56, borderRadius: 28, background: '#fff', border: '2px solid #E3DCCC',
            display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: SERIF, fontSize: 21, color: '#9B9284',
          }}>
            {'SİGORTA'.slice(0, typed)}{typed < 7 && frame % 14 < 7 ? '|' : ''}
            <div style={{ marginLeft: 'auto', width: 36, height: 36, borderRadius: 18, background: sent > 0.5 ? GREEN : '#D9D2C2' }} />
          </div>
        </div>
      </div>
      {/* rehber DM kartı */}
      <div style={{
        position: 'absolute', left: 615, top: 590, width: 430, background: '#fff', borderRadius: 18, padding: '16px 20px',
        boxShadow: '0 18px 44px rgba(40,24,8,0.28)', display: 'flex', alignItems: 'center', gap: 14,
        opacity: sent, transform: `translateY(${(1 - sent) * 20}px)`,
      }}>
        <div style={{ width: 44, height: 44, borderRadius: 22, overflow: 'hidden', background: '#eee', flexShrink: 0 }}>
          <Kalem size={44} bust outfit="kep" expr="mutlu" brand="arc" />
        </div>
        <div>
          <div style={{ fontFamily: MONO, fontSize: 16, color: '#9B9284' }}>hukuknotu · şimdi</div>
          <div style={{ fontFamily: SERIF, fontSize: 22, color: '#2A2114' }}>Rehberin burada 🔗</div>
        </div>
      </div>
      {/* uçan rehber */}
      <div style={{
        position: 'absolute', left: 150, top: 700,
        transform: `translate(${fly * -60}px, ${-fly * 300}px) rotate(${-10 + fly * 14}deg) scale(${0.85 + fly * 0.3})`,
        opacity: fly > 0 && fly < 0.995 ? 1 : 0,
      }}>
        <svg width={220} height={280}>
          <rect x={12} y={12} width={196} height={256} rx={16} fill="#fff" stroke={INK} strokeWidth={8} />
          <rect x={12} y={12} width={196} height={80} rx={16} fill={YEL} />
          <text x={110} y={66} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={30} fill="#2A2114">REHBER</text>
          {[0, 1, 2].map((i) => <line key={i} x1={40} y1={130 + i * 44} x2={180} y2={130 + i * 44} stroke="#D9D2C2" strokeWidth={9} strokeLinecap="round" />)}
        </svg>
      </div>
    </>
  );
};

// ——— ana: Kalem sürekli ortada; sahne overlay'leri değişir; S3'te spot kararması ———
export const VID003Stil3: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let a = 0;
  S.forEach((s, i) => { if (t >= s) a = i; });
  // spot: S3'te sahne kararır, X'te aydınlanır (referans: kararır → aydınlanırsın)
  const dark = a === 2 ? cl(t, 7.35, 7.8) * (1 - 0.45 * cl(t, E.xstamp, E.xstamp + 0.5)) : 0;
  return (
    <AbsoluteFill>
      <Audio src={staticFile('vid003-ses.mp3')} />
      <Room frame={frame} />
      {a === 0 && <S1Props t={t} frame={frame} />}
      {a === 1 && <S2Props t={t} frame={frame} />}
      {a === 2 && <S3Props t={t} frame={frame} />}
      {a === 3 && <S4Props t={t} frame={frame} />}
      {a === 4 && <S5Props t={t} frame={frame} />}
      {a === 5 && <S6Props t={t} frame={frame} />}
      {/* spot kararması (Kalem üstünde kalır = ışık onda) */}
      {dark > 0 && <AbsoluteFill style={{ background: `rgba(12,10,16,${0.62 * dark})` }} />}
      <PresenterKalem t={t} frame={frame} />
      <TitleCard t={t} />
      <WordCaption t={t} />
      <CommandBar t={t} frame={frame} />
    </AbsoluteFill>
  );
};

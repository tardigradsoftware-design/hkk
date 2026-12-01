// VID002-Anim.tsx — GERÇEK animasyonlu anlatım (örnek video estetiği).
// Krem zemin · koyu çizgi illüstrasyon · kırmızı tek vurgu · doodle hareket çizgileri.
// Her sahne, repliğin olayını NESNE animasyonuyla oynar (kelime-ikon eşlemesi DEĞİL).
// Zamanlama = VID_002.words.ts (birebir). Güvenli bölge x∈[56,824] y∈[160,1540]. Maskot yok.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, Audio, staticFile, interpolate, Easing } from 'remotion';
import { VID002_WORDS } from './plans/VID_002.words';

const BG = '#F5F2EA';
const INK = '#1D1D1D';
const RED = '#E8442E';
const PAPER = '#FFFFFF';
const SOFT = '#6E685C';
const DISPLAY = '"Anton", sans-serif';
const UI = '"Poppins", sans-serif';

const FPS = 30;
const DUR = 700;

// beat başlangıçları (at kelimeleri)
const S = [0.21, 3.3, 8.4, 11.61, 14.22, 17.67];
// hikâye olayları (sn)
const EV = {
  sirket: 4.05, borc: 4.59, haciz: 9.63, kagit: 10.02,
  kilid: 13.08, acil: 13.41, ret: 15.51, yaz: 18.3, gonder: 22.14,
};

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const p01 = (v: number) => interpolate(v, [0, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });

// ——— küçük parçalar ———
const Pill: React.FC<{ text: string; x: number; y: number; rel: number; red?: boolean; rot?: number }> = ({ text, x, y, rel, red, rot = -1.5 }) => {
  const p = p01(rel / 12);
  return (
    <div style={{
      position: 'absolute', left: x, top: y, opacity: p,
      transform: `translateY(${(1 - p) * 18}px) rotate(${rot}deg)`,
      background: red ? RED : PAPER, color: red ? '#FFF' : INK,
      fontFamily: UI, fontWeight: 700, fontSize: 38, padding: '16px 34px',
      borderRadius: 999, boxShadow: '4px 6px 0 rgba(29,29,29,0.12)', whiteSpace: 'nowrap',
    }}>{text}</div>
  );
};

const Dashes: React.FC<{ x: number; y: number; rot?: number; n?: number; rel: number }> = ({ x, y, rot = 0, n = 3, rel }) => {
  const p = p01(rel / 10);
  return (
    <svg style={{ position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg)`, opacity: p }} width={160} height={60}>
      {Array.from({ length: n }).map((_, i) => (
        <line key={i} x1={i * 46} y1={12 + (i % 2) * 22} x2={i * 46 + 30} y2={12 + (i % 2) * 22}
          stroke={INK} strokeWidth={7} strokeLinecap="round" opacity={0.65} />
      ))}
    </svg>
  );
};

const Head: React.FC<{ lines: [string, string?][]; rel: number; y?: number }> = ({ lines, rel, y = 240 }) => (
  <div style={{ position: 'absolute', left: 56, top: y, width: 830 }}>
    {lines.map(([t, c], i) => {
      const p = p01((rel - i * 6) / 16);
      return (
        <div key={i} style={{
          fontFamily: DISPLAY, fontSize: 96, lineHeight: 1.02, letterSpacing: 1,
          color: c === 'r' ? RED : INK, opacity: p, transform: `translateY(${(1 - p) * 28}px)`,
        }}>{t}</div>
      );
    })}
  </div>
);

// ——— S1: kimlik kartından sızan veriler ———
const S1: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const { fps } = useVideoConfig();
  const chip = (i: number) => {
    const t0 = 18 + i * 9;
    const p = interpolate(rel, [t0, t0 + 26], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
    const fade = interpolate(rel, [t0 + 26, t0 + 40], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return { p, fade, i };
  };
  const wob = Math.sin(frame / 26) * 1.2;
  return (
    <>
      <Head lines={[['KİMLİK BİLGİLERİN', 'k'], ['SIZDIYSA,', 'r'], ['haberin bile olmadan', 'k']]} rel={rel} />
      <div style={{ position: 'absolute', left: 190, top: 780, transform: `rotate(${-3 + wob}deg)` }}>
        {/* kimlik kartı */}
        <svg width={620} height={420} viewBox="0 0 620 420">
          <rect x={20} y={20} width={580} height={380} rx={36} fill={PAPER} stroke={INK} strokeWidth={9} />
          <rect x={20} y={20} width={580} height={72} rx={36} fill={INK} />
          <rect x={20} y={66} width={580} height={26} fill={INK} />
          <rect x={66} y={140} width={150} height={190} rx={16} fill={BG} stroke={INK} strokeWidth={7} />
          <circle cx={141} cy={205} r={38} fill="none" stroke={INK} strokeWidth={7} />
          <path d="M96 292 q45 -60 90 0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <line x1={260} y1={168} x2={520} y2={168} stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <line x1={260} y1={226} x2={460} y2={226} stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <line x1={260} y1={284} x2={500} y2={284} stroke={INK} strokeWidth={9} strokeLinecap="round" />
          <line x1={260} y1={342} x2={420} y2={342} stroke={RED} strokeWidth={9} strokeLinecap="round" />
        </svg>
        {/* sızan veri parçacıkları — kartın kenarından gerçek hareketle çıkar */}
        {[0, 1, 2, 3].map((i) => {
          const { p, fade, i: idx } = chip(i);
          return (
            <div key={i} style={{
              position: 'absolute', left: 520 + p * (330 + idx * 60), top: 60 + idx * 88 - p * (60 + idx * 40),
              opacity: fade, transform: `rotate(${-8 + p * 14}deg)`,
            }}>
              <div style={{ width: 120 + idx * 24, height: 44, borderRadius: 14, background: idx === 3 ? RED : PAPER, border: `6px solid ${INK}` }} />
            </div>
          );
        })}
      </div>
      <Dashes x={860} y={860} rot={-18} rel={rel - 24} />
      <Dashes x={920} y={1000} rel={rel - 30} />
      <Pill text="kimlik bilgilerin" x={110} y={1310} rel={rel - 8} rot={-2} />
      <Pill text="sızdı" x={620} y={1310} rel={rel - 14} red rot={1.6} />
    </>
  );
};

// ——— S2: adına şirket + yığılan borç ———
const S2: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const { fps } = useVideoConfig();
  const stamp = spring({ frame: rel - Math.round((EV.sirket - S[1]) * FPS), fps, config: { damping: 11, mass: 0.8 }, durationInFrames: 22 });
  const pile = (i: number) => interpolate(rel, [Math.round((EV.borc - S[1]) * FPS) + i * 8, Math.round((EV.borc - S[1]) * FPS) + i * 8 + 16], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  return (
    <>
      <Head lines={[['ADINA ŞİRKET', 'k'], ['AÇILIR;', 'k'], ['BORÇ SENİN', 'r']]} rel={rel} />
      {/* şirket binası */}
      <div style={{ position: 'absolute', left: 90, top: 720 }}>
        <svg width={520} height={560} viewBox="0 0 520 560">
          <rect x={60} y={140} width={400} height={400} rx={18} fill={PAPER} stroke={INK} strokeWidth={9} />
          <rect x={30} y={100} width={460} height={56} rx={14} fill={INK} />
          <rect x={120} y={220} width={90} height={90} rx={10} fill={BG} stroke={INK} strokeWidth={7} />
          <rect x={310} y={220} width={90} height={90} rx={10} fill={BG} stroke={INK} strokeWidth={7} />
          <rect x={120} y={350} width={90} height={90} rx={10} fill={BG} stroke={INK} strokeWidth={7} />
          <rect x={310} y={350} width={90} height={90} rx={10} fill={BG} stroke={INK} strokeWidth={7} />
          <rect x={215} y={420} width={90} height={120} rx={10} fill={INK} />
        </svg>
        {/* AÇILDI damgası — basınca oturur */}
        <div style={{
          position: 'absolute', left: 120, top: 60,
          transform: `rotate(-14deg) scale(${1.5 - stamp * 0.5})`, opacity: stamp > 0 ? 1 : 0,
        }}>
          <svg width={280} height={150} viewBox="0 0 280 150">
            <rect x={8} y={8} width={264} height={134} rx={20} fill="none" stroke={RED} strokeWidth={10} />
            <text x={140} y={100} textAnchor="middle" fontFamily={DISPLAY} fontSize={72} fill={RED}>AÇILDI</text>
          </svg>
        </div>
      </div>
      {/* borç yığını — kağıtlar üst üste biner */}
      <div style={{ position: 'absolute', left: 620, top: 800 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const p = pile(i);
          return (
            <div key={i} style={{
              position: 'absolute', left: i * 18, top: 260 - i * 74 * p, opacity: p,
              transform: `rotate(${(i % 2 ? 3 : -2.5)}deg)`,
            }}>
              <svg width={320} height={140} viewBox="0 0 320 140">
                <rect x={6} y={6} width={308} height={128} rx={12} fill={PAPER} stroke={INK} strokeWidth={8} />
                <line x1={36} y1={44} x2={270} y2={44} stroke={INK} strokeWidth={8} strokeLinecap="round" />
                <line x1={36} y1={82} x2={220} y2={82} stroke={i === 4 ? RED : INK} strokeWidth={8} strokeLinecap="round" />
              </svg>
            </div>
          );
        })}
        {/* kırmızı borç sayacı — üstte, tek satır */}
        <div style={{
          position: 'absolute', left: -520, top: -180, fontFamily: DISPLAY, fontSize: 92, color: RED,
          opacity: p01((rel - 40) / 14), transform: `scale(${0.8 + p01((rel - 40) / 14) * 0.2})`,
          whiteSpace: 'nowrap',
        }}>MİLYONLARCA ₺</div>
      </div>
      <Dashes x={640} y={700} rot={12} rel={rel - 30} />
      <Pill text="vergi borcu" x={110} y={1360} rel={rel - 20} rot={-1.8} />
      <Pill text="icra dosyası" x={500} y={1360} rel={rel - 26} red rot={1.4} />
    </>
  );
};

// ——— S3: kapıya gelen haciz kağıdı ———
const S3: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const fly = interpolate(rel, [4, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const unroll = interpolate(rel, [30, 52], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const knock = Math.max(0, Math.sin(Math.max(0, rel - 34) / 3)) * interpolate(rel, [34, 44], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <>
      <Head lines={[['ÇOĞU KİŞİ', 'k'], ['HACİZ KAĞIDI', 'r'], ['GELİNCE ÖĞRENİYOR', 'k']]} rel={rel} />
      {/* kapı */}
      <div style={{ position: 'absolute', left: 520, top: 700 }}>
        <svg width={440} height={700} viewBox="0 0 440 700">
          <rect x={60} y={40} width={320} height={620} rx={12} fill={PAPER} stroke={INK} strokeWidth={10} />
          <rect x={100} y={80} width={240} height={220} rx={10} fill={BG} stroke={INK} strokeWidth={8} />
          <circle cx={330} cy={420} r={16} fill={INK} />
          <rect x={20} y={650} width={400} height={24} rx={10} fill={INK} />
          {/* vurma çizgileri */}
          <g opacity={knock}>
            <path d="M20 330 q-30 20 0 50" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M0 310 q-44 32 0 84" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        </svg>
        {/* uçan zarf → kapıya yapışır → kağıt açılır */}
        <div style={{
          position: 'absolute', left: -420 + fly * 380, top: 220 - fly * 60,
          transform: `rotate(${-24 + fly * 18}deg)`, opacity: fly > 0 ? 1 : 0,
        }}>
          <svg width={190} height={130} viewBox="0 0 190 130">
            <rect x={6} y={6} width={178} height={118} rx={12} fill={PAPER} stroke={INK} strokeWidth={8} />
            <path d="M6 18 95 78 184 18" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          </svg>
        </div>
        <div style={{
          position: 'absolute', left: 100, top: 200, opacity: unroll > 0 ? 1 : 0,
          transform: `rotate(-2deg)`, transformOrigin: 'top center',
        }}>
          <svg width={280} height={300 * unroll} viewBox={`0 0 280 ${300 * unroll}`}>
            <rect x={6} y={6} width={268} height={288} rx={10} fill={PAPER} stroke={INK} strokeWidth={8} />
            {unroll > 0.55 && <text x={140} y={130} textAnchor="middle" fontFamily={DISPLAY} fontSize={72} fill={RED}>HACİZ</text>}
            {unroll > 0.8 && <>
              <line x1={50} y1={180} x2={230} y2={180} stroke={INK} strokeWidth={8} strokeLinecap="round" />
              <line x1={50} y1={222} x2={190} y2={222} stroke={INK} strokeWidth={8} strokeLinecap="round" />
            </>}
          </svg>
        </div>
      </div>
      <Dashes x={120} y={880} rel={rel - 4} n={2} />
      <Pill text="kapıya dayanınca" x={110} y={1330} rel={rel - 12} rot={-2} />
      <Pill text="çok geç" x={600} y={1330} rel={rel - 40} red rot={1.8} />
    </>
  );
};

// ——— S4: açılan dev kilit ———
const S4: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const open = interpolate(rel, [Math.round((EV.kilid - S[3]) * FPS), Math.round((EV.acil - S[3]) * FPS) + 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const ring = interpolate(rel, [Math.round((EV.acil - S[3]) * FPS), Math.round((EV.acil - S[3]) * FPS) + 26], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.ease) });
  return (
    <>
      <Head lines={[['AMA E-DEVLET\'TE', 'k'], ['TEK BİR KİLİT', 'r'], ['YETERLİ', 'k']]} rel={rel} />
      <div style={{ position: 'absolute', left: 280, top: 700 }}>
        {/* açılım halkaları */}
        {[0, 1].map((i) => (
          <div key={i} style={{
            position: 'absolute', left: 260 - (ring * 260 + i * 60), top: 240 - (ring * 260 + i * 60),
            width: (ring * 260 + i * 60) * 2, height: (ring * 260 + i * 60) * 2,
            border: `7px solid ${i ? INK : RED}`, borderRadius: '50%', opacity: (1 - ring) * 0.7,
          }} />
        ))}
        {/* kilit gövdesi */}
        <svg width={540} height={560} viewBox="0 0 540 560">
          {/* kollar — açılırken yukarı-dışarı döner */}
          <path d={`M150 250 v-60 a120 120 0 0 1 240 0 v60`} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round"
            transform={`rotate(${-38 * open} 270 250)`} opacity={1} />
          <rect x={80} y={240} width={380} height={290} rx={44} fill={PAPER} stroke={INK} strokeWidth={12} />
          <circle cx={270} cy={360} r={54} fill={open > 0.5 ? RED : BG} stroke={INK} strokeWidth={11} />
          <rect x={252} y={380} width={36} height={86} rx={16} fill={open > 0.5 ? RED : BG} stroke={INK} strokeWidth={11} />
        </svg>
        {/* anahtar dönüşü */}
        <div style={{ position: 'absolute', left: 380, top: 330, transform: `rotate(${open * 90}deg)`, transformOrigin: '0px 30px', opacity: open > 0 ? 1 : 0 }}>
          <svg width={170} height={70} viewBox="0 0 170 70">
            <circle cx={30} cy={35} r={22} fill="none" stroke={RED} strokeWidth={9} />
            <line x1={52} y1={35} x2={150} y2={35} stroke={RED} strokeWidth={9} strokeLinecap="round" />
            <line x1={112} y1={35} x2={112} y2={58} stroke={RED} strokeWidth={9} strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <Pill text="onayın olmadan" x={110} y={1330} rel={rel - 10} rot={-1.6} />
      <Pill text="geçemez" x={580} y={1330} rel={rel - 44} red rot={1.6} />
    </>
  );
};

// ——— S5: kalkana çarpan şirket oku ———
const S5: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const { fps } = useVideoConfig();
  const hit = spring({ frame: rel - 16, fps, config: { damping: 13 }, durationInFrames: 20 });
  const approach = interpolate(rel, [2, 22], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  const deflect = interpolate(rel, [22, 42], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });
  return (
    <>
      <Head lines={[['SENİN ONAYIN', 'r'], ['OLMADAN KİMSE', 'k'], ['ŞİRKET KURAMAZ', 'k']]} rel={rel} />
      <div style={{ position: 'absolute', left: 200, top: 700 }}>
        {/* kalkan */}
        <div style={{ transform: `scale(${0.94 + hit * 0.06})`, transformOrigin: 'center' }}>
          <svg width={520} height={600} viewBox="0 0 520 600">
            <path d="M260 30 470 110 v190 c0 140 -90 230 -210 270 C140 530 50 440 50 300 V110 Z" fill={PAPER} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
            <path d="M160 300 l70 80 140 -150" fill="none" stroke={RED} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        {/* şirket oku — yaklaşıp kalkana çarpar, geri seker */}
        <div style={{
          position: 'absolute', left: -240 + approach * 300 - deflect * 300, top: 130 - deflect * 170,
          transform: `rotate(${-14 - deflect * 36}deg)`, opacity: deflect < 0.85 ? 1 : 0,
        }}>
          <svg width={280} height={110} viewBox="0 0 280 110">
            <rect x={10} y={26} width={200} height={58} rx={16} fill={BG} stroke={INK} strokeWidth={9} />
            <path d="M210 55 h50 m0 0 l-18 -18 m18 18 l-18 18" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
            <text x={110} y={68} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={34} fill={INK}>şirket</text>
          </svg>
        </div>
        <Dashes x={-120} y={330} rot={28} rel={rel - 24} n={2} />
      </div>
      <Pill text="onay yoksa" x={110} y={1350} rel={rel - 8} rot={-2} />
      <Pill text="şirket de yok" x={480} y={1350} rel={rel - 30} red rot={1.5} />
    </>
  );
};

// ——— S6: yoruma KORUMA yaz → gönder → kalkan ———
const S6: React.FC<{ rel: number; frame: number }> = ({ rel, frame }) => {
  const { fps } = useVideoConfig();
  const typed = Math.max(0, Math.min(6, Math.round(interpolate(frame, [Math.round(EV.yaz * FPS), Math.round(EV.yaz * FPS) + 18], [0, 6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))));
  const send = spring({ frame: frame - Math.round(EV.gonder * FPS), fps, config: { damping: 12 }, durationInFrames: 24 });
  return (
    <>
      <Head lines={[['YORUMLARA', 'k'], ['“KORUMA” YAZ', 'r']]} rel={rel} />
      {/* yorum balonu — gerçek yazışma */}
      <div style={{
        position: 'absolute', left: 100, top: 700, width: 720,
        opacity: p01(rel / 12), transform: `translateY(${(1 - p01(rel / 12)) * 26}px) rotate(-1deg)`,
      }}>
        <svg width={720} height={280} viewBox="0 0 720 280">
          <rect x={10} y={10} width={700} height={210} rx={36} fill={PAPER} stroke={INK} strokeWidth={10} />
          <path d="M120 220 l20 54 44 -54" fill={PAPER} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <circle cx={90} cy={115} r={44} fill={BG} stroke={INK} strokeWidth={9} />
          <circle cx={90} cy={104} r={16} fill="none" stroke={INK} strokeWidth={7} />
          <path d="M62 148 q28 -30 56 0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        </svg>
        <div style={{ position: 'absolute', left: 180, top: 72, fontFamily: DISPLAY, fontSize: 96, color: RED, letterSpacing: 3 }}>
          {'KORUMA'.slice(0, typed)}<span style={{ opacity: typed < 6 ? (frame % 16 < 8 ? 1 : 0) : 0, color: INK }}>_</span>
        </div>
      </div>
      {/* gönder düğmesi + uçan mektup */}
      <div style={{ position: 'absolute', left: 760, top: 980, transform: `scale(${0.6 + spring({ frame: frame - Math.round(EV.yaz * FPS) - 20, fps, config: { damping: 11 }, durationInFrames: 16 }) * 0.4})` }}>
        <svg width={160} height={160} viewBox="0 0 160 160">
          <circle cx={80} cy={80} r={70} fill={RED} stroke={INK} strokeWidth={9} />
          <path d="M52 84 l24 24 44 -52" fill="none" stroke="#FFF" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{
        position: 'absolute', left: 620, top: 640,
        transform: `translate(${send * 300}px, ${-send * 420}px) rotate(${-30 + send * 20}deg) scale(${0.9 + send * 0.3})`,
        opacity: send > 0 && send < 0.98 ? 1 : 0,
      }}>
        <svg width={170} height={170} viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" />
        </svg>
      </div>
      {/* iz bırakan kesikli yol */}
      <svg style={{ position: 'absolute', left: 640, top: 420, opacity: send * (1 - send) * 4 }} width={520} height={520}>
        <path d={`M60 460 Q 160 ${460 - send * 300} 400 40`} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="4 26" strokeLinecap="round" />
      </svg>
      <Pill text="adım adım" x={130} y={1240} rel={rel - 20} rot={-1.4} />
      <Pill text="1 dakikada kur" x={460} y={1240} rel={rel - 46} red rot={1.6} />
      {/* final: küçük kalkan mührü */}
      <div style={{ position: 'absolute', left: 420, top: 1370, transform: `scale(${spring({ frame: frame - Math.round(EV.gonder * FPS) - 8, fps, config: { damping: 12 }, durationInFrames: 18 })})` }}>
        <svg width={170} height={190} viewBox="0 0 520 600">
          <path d="M260 30 470 110 v190 c0 140 -90 230 -210 270 C140 530 50 440 50 300 V110 Z" fill={PAPER} stroke={INK} strokeWidth={16} strokeLinejoin="round" />
          <path d="M160 300 l70 80 140 -150" fill="none" stroke={RED} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </>
  );
};

// ——— ana ———
export const VID002Anim: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let active = 0;
  S.forEach((s, i) => { if (t >= s) active = i; });
  const rel = frame - Math.round(S[active] * FPS);
  // sürekli yumuşak kamera — hiç durmaz
  const cam = 1.01 + (frame / DUR) * 0.05;
  return (
    <AbsoluteFill>
      <Audio src={staticFile('vid002-ses.mp3')} />
      <AbsoluteFill style={{ background: BG, overflow: 'hidden' }}>
        <AbsoluteFill style={{ transform: `scale(${cam})` }}>
          {active === 0 && <S1 rel={rel} frame={frame} />}
          {active === 1 && <S2 rel={rel} frame={frame} />}
          {active === 2 && <S3 rel={rel} frame={frame} />}
          {active === 3 && <S4 rel={rel} frame={frame} />}
          {active === 4 && <S5 rel={rel} frame={frame} />}
          {active === 5 && <S6 rel={rel} frame={frame} />}
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

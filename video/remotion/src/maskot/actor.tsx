/**
 * Sunucu (host) katmanı: Kalem maskotu videonun tamamında YouTuber gibi anlatır.
 * - Jest kütüphanesi (kaynak: hukuknotu src/mascot/Actor.tsx; tik tabanlı uyarlandı)
 * - Ağız: seslendirmedeki kelimeler söylenirken hece hızında açılıp kapanır (hizalamadan, ses analizi gerekmez)
 * - Konumlar: köşe / yan / sahne / sol köşe / gizli; konum ve jest geçişleri yaylanarak
 */
import React from 'react';
/* bağımsız kullanım için yardımcılar (projede src/core'dan gelir) */
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const EASE = {
  cubicIn: (t: number) => t * t * t,
  cubicInOut: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  backOut: (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
};
/** seslendirme kelime hizalaması (Whisper vb.): saniye cinsinden */
export type Word = { text: string; start: number; end: number };
import { type Hand, type KExpr, Kalem } from './Kalem';

export type Gesture = 'idle' | 'wave' | 'point' | 'pointDown' | 'shrug' | 'stop' | 'think' | 'thumbs' | 'celebrate' | 'slam' | 'facepalm' | 'explain';
export type Place = 'corner' | 'cornerL' | 'side' | 'sideL' | 'stage' | 'hide';
/** çekim içi sunucu işareti: `at` = ifade (yoksa çekim başı) */
export type HostCue = { at?: string; g: Gesture; e?: KExpr; place?: Place; flip?: boolean };
/** çözümlenmiş işaret: saniye cinsinden */
export type TimedCue = { sec: number; g: Gesture; e: KExpr; place: Place; flip: boolean };

type Pose = { L: Hand; R: Hand; look: { x: number; y: number }; brow: number; tilt: number; squash: number; lift: number };
const H = (x: number, y: number, r: number, s: Hand['s']): Hand => ({ x, y, r, s });
const POSES: Record<Gesture, (t: number) => Pose> = {
  idle: (t) => ({ L: H(84, 420 + Math.sin(t / 14) * 6, 0, 'yumruk'), R: H(306, 414 + Math.cos(t / 14) * 6, 0, 'yumruk'), look: { x: 0, y: 0 }, brow: 0, tilt: 6 + Math.sin(t / 30) * 3, squash: 0, lift: 0 }),
  wave: (t) => ({ L: H(56, 160, Math.sin(t / 3) * 20, 'acik'), R: H(306, 414, 0, 'yumruk'), look: { x: -0.2, y: 0 }, brow: 0.4, tilt: 10 + Math.sin(t / 6) * 3, squash: 0, lift: 0 }),
  point: (t) => ({ L: H(90, 420, 0, 'yumruk'), R: H(390 + Math.sin(t / 5) * 8, 260, -38, 'isaret'), look: { x: 1, y: -0.1 }, brow: 0.3, tilt: -4, squash: 0, lift: 0 }),
  pointDown: (t) => ({ L: H(90, 420, 0, 'yumruk'), R: H(340, 480 + Math.sin(t / 5) * 10, 160, 'isaret'), look: { x: 0.6, y: 1 }, brow: 0.2, tilt: 4, squash: 0, lift: 0 }),
  shrug: (t) => ({ L: H(34, 270, -28, 'acik'), R: H(366, 270, 28, 'acik'), look: { x: 0, y: -0.3 }, brow: 1, tilt: 8 + Math.sin(t / 5) * 4, squash: Math.max(0, Math.sin(t / 4)) * 0.3, lift: 0 }),
  stop: (t) => ({ L: H(90, 420, 0, 'yumruk'), R: H(330, 190, 0, 'acik'), look: { x: 0, y: 0 }, brow: -0.4, tilt: Math.sin(t / 3) * 6, squash: 0, lift: 0 }),
  think: (t) => ({ L: H(150, 400, 20, 'yumruk'), R: H(258, 226, -16, 'yumruk'), look: { x: 0.7, y: -0.9 }, brow: 0.5, tilt: 10 + Math.sin(t / 10) * 2, squash: 0, lift: 0 }),
  thumbs: (t) => ({ L: H(84, 420, 0, 'yumruk'), R: H(340, 250 + Math.sin(t / 4) * 6, 0, 'basparmak'), look: { x: -0.3, y: 0 }, brow: 0.3, tilt: 4, squash: 0, lift: 0 }),
  celebrate: (t) => ({ L: H(46, 96, -18, 'acik'), R: H(354, 96, 18, 'acik'), look: { x: 0, y: -0.5 }, brow: 1, tilt: Math.sin(t / 4) * 6, squash: Math.max(0, -Math.sin(t / 3.5)) * 0.5, lift: Math.abs(Math.sin(t / 3.5)) * 40 }),
  slam: (t) => { const d = EASE.cubicIn(clamp(t / 6)); return { L: H(90, 420, -14, 'yumruk'), R: H(330, 120 + d * 320, 10, 'yumruk'), look: { x: 0.5, y: 0.6 * d }, brow: -0.6, tilt: -6 + d * 10, squash: t >= 6 && t < 12 ? 0.6 : 0, lift: 0 }; },
  facepalm: (t) => ({ L: H(168, 176, 24, 'acik'), R: H(306, 414, 12, 'yumruk'), look: { x: 0, y: 0.6 }, brow: -0.2, tilt: 14 + Math.sin(t / 8) * 2, squash: 0.1, lift: 0 }),
  explain: (t) => ({ L: H(70 + Math.sin(t / 6) * 14, 330 + Math.sin(t / 6) * 30, -30, 'acik'), R: H(330 - Math.sin(t / 6 + 1.5) * 14, 330 + Math.sin(t / 6 + 1.5) * 30, 30, 'acik'), look: { x: 0, y: 0 }, brow: 0.3, tilt: 6 + Math.sin(t / 12) * 3, squash: 0, lift: 0 }),
};
/** konum: sol üst köşe (px) + Kalem genişliği (yükseklik = 1.6 × genişlik) */
const PLACES: Record<Place, { x: number; y: number; s: number }> = {
  corner: { x: 1640, y: 640, s: 260 },
  cornerL: { x: 10, y: 640, s: 260 },
  side: { x: 1470, y: 420, s: 360 },
  sideL: { x: 60, y: 420, s: 360 },
  stage: { x: 1360, y: 330, s: 430 },
  hide: { x: 1790, y: 900, s: 0 },
};

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const lerpH = (a: Hand, b: Hand, p: number): Hand => ({ x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p), r: lerp(a.r ?? 0, b.r ?? 0, p), s: p > 0.5 ? b.s : a.s });

/** konuşma: aktif kelimede hece hızında ağız */
const mouthAt = (words: Word[], now: number) => {
  let lo = 0, hi = words.length - 1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (words[m].end < now) lo = m + 1; else if (words[m].start > now) hi = m - 1; else { const w = words[m]; const ph = (now - w.start) * Math.PI * 7; return Math.min(1, 0.4 + 0.6 * Math.abs(Math.sin(ph)) * (0.75 + 0.25 * Math.abs(Math.sin(ph * 0.37 + m)))); } }
  return 0;
};

/** sunucu katmanı: `now` (sn), `cues` zaman sıralı */
export const Host: React.FC<{ cues: TimedCue[]; now: number; words: Word[]; tick: number; brand?: 'flat' | 'arc' }> = ({ cues, now, words, tick, brand = 'arc' }) => {
  if (!cues.length || now < cues[0].sec) return null;
  let i = 0; cues.forEach((c, k) => { if (now >= c.sec) i = k; });
  const cur = cues[i], prev = cues[Math.max(0, i - 1)];
  const dt = (now - cur.sec) * 30; // tik
  const p = i === 0 ? 1 : EASE.backOut(clamp(dt / 9));
  const pt = (now - prev.sec) * 30;
  const A = POSES[prev.g](pt), B = POSES[cur.g](dt);
  const pose: Pose = { L: lerpH(A.L, B.L, p), R: lerpH(A.R, B.R, p), look: { x: lerp(A.look.x, B.look.x, p), y: lerp(A.look.y, B.look.y, p) }, brow: lerp(A.brow, B.brow, p), tilt: lerp(A.tilt, B.tilt, p), squash: lerp(A.squash, B.squash, p), lift: lerp(A.lift, B.lift, p) };
  // konum geçişi (biraz daha yavaş, yaylı)
  const pp = i === 0 ? EASE.backOut(clamp(dt / 12)) : EASE.backOut(clamp(dt / 12));
  const P0 = PLACES[prev.place], P1 = PLACES[cur.place];
  const x = lerp(P0.x, P1.x, pp), y = lerp(P0.y, P1.y, pp), s = lerp(P0.s, P1.s, pp);
  const f0 = prev.flip ? -1 : 1, f1 = cur.flip ? -1 : 1; const fx = i === 0 ? f1 : lerp(f0, f1, EASE.cubicInOut(clamp(dt / 6)));
  const blinkT = tick % 104; const blink = blinkT < 4 ? Math.sin((blinkT / 4) * Math.PI) : 0;
  const hover = Math.sin(tick / 20) * 6;
  const intro = i === 0 ? EASE.backOut(clamp(dt / 10)) : 1; // ilk görünüş: yerinde büyüyerek
  return (
    <div style={{ position: 'absolute', left: x, top: y - pose.lift * (s / 400) + hover, width: s, pointerEvents: 'none', filter: 'drop-shadow(0 12px 18px rgba(15,23,42,0.22))' }}>
      <div style={{ transform: `scaleX(${fx}) scale(${Math.min(1, intro)})`, transformOrigin: '50% 100%', opacity: clamp(intro * 2) }}>
        <Kalem size={s} mirror={fx} brand={brand} outfit="kep" expr={cur.e} mouth={mouthAt(words, now)} blink={blink} tilt={pose.tilt} L={pose.L} R={pose.R} look={pose.look} brow={pose.brow} squash={pose.squash} />
      </div>
    </div>
  );
};

/** statik poz (küçük resim, bitiş ekranı): jest t anındaki hali */
export const KalemPose: React.FC<{ g: Gesture; e?: KExpr; size: number; t?: number; flip?: boolean; mouth?: number }> = ({ g, e = 'normal', size, t = 0, flip, mouth = 0 }) => {
  const P = POSES[g](t);
  return <div style={{ transform: flip ? 'scaleX(-1)' : undefined, filter: 'drop-shadow(0 12px 18px rgba(15,23,42,0.22))' }}><Kalem size={size} mirror={flip ? -1 : 1} outfit="kep" expr={e} mouth={mouth} tilt={P.tilt} L={P.L} R={P.R} look={P.look} brow={P.brow} squash={P.squash} /></div>;
};

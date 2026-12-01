// HukukNotu.tsx — plan-format.md motoru (VID_002 pilot).
// Plan JSON + kelime zamanları → sahneler (A.hook/not/count · B.note/steps · E.zoom · F.phone/cta).
// Zemin beyaz · güvenli bölge x∈[56,824] y∈[160,1540] · maskot yok · sarsıntı yok · ses = vid002-ses.mp3.
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, Audio, staticFile, interpolate, Easing } from 'remotion';
import { VID002_PLAN, Beat } from './plans/VID_002';
import { VID002_WORDS, beatStartSeconds } from './plans/VID_002.words';

const BG = '#FAF8F4';
const INK = '#1D1D1D';
const SOFT = '#8A8478';
const ACC = VID002_PLAN.accent;
const PAPER = '#FFFFFF';
const FONT = '"Poppins", sans-serif';
const HAND = '"Caveat", cursive';

const STARTS = beatStartSeconds(VID002_PLAN.beats.map((b) => b.at)); // saniye
const FPS = 30;
const DURATION = 700; // 23.33 sn (ses 22.96 + kuyruk)

// ——— yardımcılar ———
const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const enter = (rel: number, dur = 14) =>
  interpolate(rel, [0, dur], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE });

const wordS = (w: string, from = 0): number => {
  const idx = VID002_WORDS.findIndex((x, i) => i >= from && x.w.toLocaleLowerCase('tr') === w.toLocaleLowerCase('tr'));
  return idx >= 0 ? VID002_WORDS[idx].s : 0;
};

// ——— ortak parçalar ———
const Label: React.FC<{ text: string; rel: number }> = ({ text, rel }) => {
  const p = enter(rel);
  return (
    <div style={{
      position: 'absolute', left: 56, top: 196,
      transform: `translateY(${(1 - p) * -18}px)`, opacity: p,
      fontFamily: FONT, fontWeight: 800, fontSize: 40, letterSpacing: 6,
      color: SOFT,
    }}>
      {text}
      <div style={{ height: 8, background: ACC, width: `${p * 140}px`, marginTop: 10, borderRadius: 4 }} />
    </div>
  );
};

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // sürekli yumuşak kamera itmesi (kamera hiç durmaz, sarsıntı yok)
  const frame = useCurrentFrame();
  const scale = 1.015 + (frame / DURATION) * 0.055;
  return (
    <AbsoluteFill style={{ background: BG, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `scale(${scale})` }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

// ——— A.hook ———
const AHook: React.FC<{ b: Beat; rel: number }> = ({ b, rel }) => {
  const lines = b.t ?? [];
  return (
    <>
      <Label text={b.label ?? ''} rel={rel} />
      <div style={{ position: 'absolute', left: 56, top: 560, width: 800 }}>
        {lines.map((ln, i) => {
          const p = enter(rel - i * 7, 18);
          const hi = b.hi === i;
          return (
            <div key={i} style={{
              fontFamily: FONT, fontWeight: 800, fontSize: 104, lineHeight: 1.06,
              color: hi ? ACC : INK, opacity: p,
              transform: `translateY(${(1 - p) * 46}px)`,
              letterSpacing: -1,
            }}>
              {ln}
            </div>
          );
        })}
        <div style={{
          height: 12, background: ACC, borderRadius: 6, marginTop: 34,
          width: enter(rel - 14, 22) * 640,
        }} />
      </div>
    </>
  );
};

// ——— A.not ———
const ANot: React.FC<{ b: Beat; rel: number }> = ({ b, rel }) => {
  const pBig = enter(rel, 16);
  const pNeg = enter(rel - 12, 18);
  return (
    <>
      <Label text={b.label ?? ''} rel={rel} />
      <div style={{ position: 'absolute', left: 56, top: 520, width: 820 }}>
        <div style={{
          fontFamily: FONT, fontWeight: 800, fontSize: 168, color: ACC, lineHeight: 1,
          opacity: pBig, transform: `scale(${0.92 + pBig * 0.08})`, transformOrigin: 'left top',
        }}>
          {b.big}
        </div>
        <div style={{
          fontFamily: FONT, fontWeight: 800, fontSize: 148, color: INK, lineHeight: 1, marginTop: 18,
          opacity: pNeg, transform: `translateX(${(1 - pNeg) * 60}px)`,
        }}>
          {b.neg}
        </div>
        <div style={{ height: 10, background: INK, borderRadius: 5, marginTop: 30, width: pNeg * 700, opacity: 0.9 }} />
        <div style={{ marginTop: 64 }}>
          {(b.t ?? []).map((ln, i) => {
            const p = enter(rel - 20 - i * 6, 16);
            return (
              <div key={i} style={{
                fontFamily: FONT, fontWeight: b.hi === i ? 800 : 500, fontSize: 52,
                color: b.hi === i ? ACC : SOFT, opacity: p,
                transform: `translateY(${(1 - p) * 22}px)`, lineHeight: 1.5,
              }}>
                {ln}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

// ——— B.note / B.steps (el yazısı defter) ———
const BNote: React.FC<{ b: Beat; rel: number; steps: boolean }> = ({ b, rel, steps }) => (
  <>
    <Label text={b.label ?? ''} rel={rel} />
    <div style={{
      position: 'absolute', left: 76, top: 480, width: 780, height: 820,
      background: PAPER, borderRadius: 28,
      backgroundImage: 'repeating-linear-gradient(0deg, #E8E4DC 0 2px, transparent 2px 64px), repeating-linear-gradient(90deg, #E8E4DC 0 2px, transparent 2px 64px)',
      boxShadow: '10px 14px 0 rgba(29,29,29,0.07)', padding: '70px 64px',
    }}>
      {(b.t ?? []).map((raw, i) => {
        const strike = steps && raw.startsWith('~');
        const ln = strike ? raw.slice(1) : raw;
        const p = enter(rel - i * 10, 16);
        return (
          <div key={i} style={{
            fontFamily: HAND, fontWeight: 600, fontSize: 74,
            color: b.hi === i ? ACC : INK, opacity: p,
            transform: `translateY(${(1 - p) * 20}px) rotate(${i % 2 ? -0.6 : 0.5}deg)`,
            marginBottom: 44, position: 'relative', width: 'fit-content',
          }}>
            {steps && <span style={{ color: ACC, marginRight: 18 }}>{i + 1}.</span>}
            {ln}
            {strike && (
              <div style={{ position: 'absolute', left: 0, top: '52%', height: 7, background: ACC, width: enter(rel - i * 10 - 8, 14) * 520, borderRadius: 4 }} />
            )}
          </div>
        );
      })}
    </div>
  </>
);

// ——— E.zoom (kavramsal halkalar) ———
const EZoom: React.FC<{ b: Beat; rel: number }> = ({ b, rel }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <Label text={b.label ?? ''} rel={rel} />
      {[0, 1, 2, 3].map((i) => {
        const t = ((frame * 0.012 + i * 0.25) % 1);
        return (
          <div key={i} style={{
            position: 'absolute', left: '50%', top: '48%',
            width: 220 + t * 1500, height: 220 + t * 1500,
            border: `6px solid ${i === 0 ? ACC : '#D8D2C6'}`,
            borderRadius: '50%', opacity: (1 - t) * 0.8,
            transform: 'translate(-50%,-50%)',
          }} />
        );
      })}
      <div style={{
        position: 'absolute', left: 56, top: 800, width: 820, textAlign: 'center',
        fontFamily: FONT, fontWeight: 800, fontSize: 92, color: INK, lineHeight: 1.12,
      }}>
        {(b.t ?? []).map((ln, i) => {
          const p = enter(rel - i * 8, 16);
          return <div key={i} style={{ opacity: p, transform: `scale(${0.94 + p * 0.06})` }}>{ln}</div>;
        })}
      </div>
    </>
  );
};

// ——— F.phone ———
const FPhone: React.FC<{ b: Beat; rel: number }> = ({ b, rel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: rel, fps, config: { damping: 18, mass: 0.9 }, durationInFrames: 22 });
  return (
    <>
      <Label text={b.label ?? ''} rel={rel} />
      <div style={{
        position: 'absolute', left: 120, top: 400, width: 620,
        perspective: 1400,
      }}>
        <div style={{
          transform: `translateY(${(1 - pop) * 120}px) rotateY(-7deg) rotateX(2deg)`,
          opacity: enter(rel, 12),
          background: INK, borderRadius: 72, padding: 18,
          boxShadow: '24px 40px 60px rgba(29,29,29,0.18)',
        }}>
          <div style={{ background: PAPER, borderRadius: 56, overflow: 'hidden' }}>
            {/* durum çubuğu */}
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '22px 44px 8px', fontFamily: FONT, fontWeight: 700, fontSize: 30, color: SOFT }}>
              <span>09:41</span><span>●●●</span>
            </div>
            {/* başlık */}
            <div style={{
              background: ACC, color: '#FFF', fontFamily: FONT, fontWeight: 800, fontSize: 44,
              padding: '28px 40px', margin: '10px 22px 0', borderRadius: 22,
            }}>
              {b.title}
            </div>
            {/* satırlar */}
            <div style={{ padding: '10px 22px 46px' }}>
              {(b.rows ?? []).map((r, i) => {
                const row = r as string[];
                const warn = row[2] === '!';
                const p = enter(rel - 10 - i * 8, 14);
                return (
                  <div key={i} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    background: warn ? '#FBE9E5' : '#F4F1EA',
                    borderRadius: 18, padding: '26px 30px', marginTop: 16,
                    opacity: p, transform: `translateX(${(1 - p) * -26}px)`,
                    border: warn ? `3px solid ${ACC}` : '3px solid transparent',
                  }}>
                    <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 36, color: SOFT }}>{row[0]}</span>
                    <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: warn ? 38 : 36, color: warn ? ACC : INK }}>
                      {row[1]}{warn ? ' !' : ''}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* telefonun altında kalan replik satırı — anlatıma bağlı */}
      <div style={{ position: 'absolute', left: 56, top: 1452, width: 780 }}>
        <div style={{
          fontFamily: FONT, fontWeight: 700, fontSize: 44, color: SOFT,
          opacity: enter(rel - 18, 16),
        }}>
          {b.sc === 'phone' && b.title?.includes('e-Devlet') ? 'Tek kilit yeter.' : 'Haberin bile olmadan.'}
        </div>
      </div>
      {frame > 0 ? null : null}
    </>
  );
};

// ——— F.cta ———
const FCta: React.FC<{ b: Beat; rel: number }> = ({ b, rel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const word = b.word ?? '';
  const typeStart = Math.round(wordS('KORUMA') * fps);
  const sendAt = Math.round(wordS('yaz') * fps);
  const planeAt = Math.round(wordS('göndereyim') * fps);
  const typed = Math.max(0, Math.min(word.length, Math.round(((frame - typeStart) / (0.55 * fps)) * word.length)));
  const plane = spring({ frame: frame - planeAt, fps, config: { damping: 16 }, durationInFrames: 26 });
  return (
    <>
      <Label text={b.label ?? ''} rel={rel} />
      <div style={{ position: 'absolute', left: 56, top: 520, width: 820 }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 88, color: INK, lineHeight: 1.1 }}>
          Yorumlara
        </div>
        {/* yorum kutusu */}
        <div style={{
          marginTop: 40, background: PAPER, borderRadius: 28, border: '4px solid #E4DFD4',
          padding: '34px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          opacity: enter(rel, 14), transform: `translateY(${(1 - enter(rel, 14)) * 30}px)`,
          boxShadow: '8px 12px 0 rgba(29,29,29,0.05)',
        }}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 72, color: ACC, letterSpacing: 2, minWidth: 420 }}>
            {word.slice(0, typed)}
            <span style={{ opacity: typed < word.length ? 1 : 0, color: INK }}>|</span>
          </div>
          <div style={{
            width: 110, height: 110, borderRadius: '50%', background: ACC,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transform: `scale(${spring({ frame: frame - sendAt, fps, config: { damping: 12 }, durationInFrames: 18 })})`,
          }}>
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" />
            </svg>
          </div>
        </div>
        {/* replik satırları — metindeki cümle, kelime senkronlu giriş */}
        <div style={{ marginTop: 56 }}>
          {(b.t ?? []).map((ln, i) => {
            const p = enter(rel - 16 - i * 10, 16);
            return (
              <div key={i} style={{
                fontFamily: FONT, fontWeight: 700, fontSize: 50, color: i === 0 ? INK : SOFT,
                opacity: p, transform: `translateY(${(1 - p) * 22}px)`, lineHeight: 1.5,
              }}>
                {ln}
              </div>
            );
          })}
        </div>
        {/* gönderme: kalkan + onay çizgisi */}
        <div style={{
          marginTop: 60, height: 14, borderRadius: 7, background: ACC,
          width: plane * 720,
        }} />
      </div>
      {/* uçan kağıt uçak */}
      <div style={{
        position: 'absolute', left: 620, top: 1100,
        opacity: plane > 0 ? 1 : 0,
        transform: `translate(${plane * 260}px, ${-plane * 320}px) rotate(${-18 + plane * 8}deg) scale(${0.9 + plane * 0.25})`,
      }}>
        <svg width="140" height="140" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" />
        </svg>
      </div>
    </>
  );
};

// ——— A.count (sayaç) ———
const ACount: React.FC<{ b: Beat; rel: number }> = ({ b, rel }) => {
  const { fps } = useVideoConfig();
  const n = Math.round(spring({ frame: rel, fps, config: { damping: 24 }, durationInFrames: 70 }) * (b.n ?? 100));
  return (
    <>
      <Label text={b.label ?? ''} rel={rel} />
      <div style={{ position: 'absolute', left: 56, top: 700, width: 820, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 240, color: ACC }}>
        {n}{b.unit}
      </div>
      <div style={{ position: 'absolute', left: 200, top: 1060, width: 520, height: 26, background: '#E4DFD4', borderRadius: 13, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${(n / (b.n ?? 100)) * 100}%`, background: ACC, borderRadius: 13 }} />
      </div>
    </>
  );
};

// ——— sahne seçici ———
const SceneView: React.FC<{ b: Beat; rel: number }> = ({ b, rel }) => {
  if (b.st === 'A' && b.sc === 'hook') return <AHook b={b} rel={rel} />;
  if (b.st === 'A' && b.sc === 'not') return <ANot b={b} rel={rel} />;
  if (b.st === 'A' && b.sc === 'count') return <ACount b={b} rel={rel} />;
  if (b.st === 'B') return <BNote b={b} rel={rel} steps={b.sc === 'steps'} />;
  if (b.st === 'E') return <EZoom b={b} rel={rel} />;
  if (b.st === 'F' && b.sc === 'phone') return <FPhone b={b} rel={rel} />;
  return <FCta b={b} rel={rel} />;
};

// ——— ana kompozisyon ———
export const HukukNotu: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let active = 0;
  STARTS.forEach((s, i) => { if (t >= s) active = i; });
  const rel = frame - Math.round(STARTS[active] * FPS);
  const beat = VID002_PLAN.beats[active];

  return (
    <AbsoluteFill>
      <Audio src={staticFile('vid002-ses.mp3')} />
      <Frame>
        <SceneView b={beat} rel={rel} />
      </Frame>
    </AbsoluteFill>
  );
};

export const HUDUR = DURATION;

// ===========================================================================
// KİRA PROPS — Bizim kendi illüstrasyon bankamız (S20+ için)
// Flat SVG + yumuşak döngüsel hareket (sarsıntı/zıplama YOK)
// Renkler: doğal/düşük doygunluk + marka (lacivert/kırmızı/altın)
// ===========================================================================
import React from "react";

interface PropArgs {
  frame: number;
  fps: number;
  size?: number;
}
type Prop = React.FC<PropArgs>;

const wrap = (size: number, children: React.ReactNode): React.ReactElement => (
  <svg width={size} height={size} viewBox="0 0 400 400">
    {children}
  </svg>
);

// ——— 1. EV (baca dumani + hafif salinim) ———
export const EvProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const bob = Math.sin(t * 1.1) * 6;
  return wrap(
    size,
    <g transform={`translate(0 ${bob})`}>
      {[0, 1, 2].map((i) => {
        const p = ((t * 0.35 + i * 0.33) % 1);
        return (
          <circle key={i} cx={276 + Math.sin(t + i * 2) * 8} cy={148 - p * 90} r={10 + p * 12} fill="#C9CDD6" opacity={0.5 - p * 0.4} />
        );
      })}
      <rect x="258" y="128" width="36" height="66" rx="6" fill="#B85C42" />
      <path d="M70 190 L200 88 L330 190 Z" fill="#C96A4E" stroke="#1A1B20" strokeWidth="7" strokeLinejoin="round" />
      <rect x="96" y="188" width="208" height="130" rx="10" fill="#F2E9DC" stroke="#1A1B20" strokeWidth="7" />
      <rect x="170" y="232" width="60" height="86" rx="8" fill="#1D4E89" stroke="#1A1B20" strokeWidth="6" />
      <circle cx="216" cy="278" r="5" fill="#E8A93C" />
      <rect x="116" y="216" width="42" height="42" rx="8" fill="#9DB8D2" stroke="#1A1B20" strokeWidth="6" />
      <line x1="137" y1="216" x2="137" y2="258" stroke="#1A1B20" strokeWidth="5" />
      <line x1="116" y1="237" x2="158" y2="237" stroke="#1A1B20" strokeWidth="5" />
      <rect x="242" y="216" width="42" height="42" rx="8" fill="#9DB8D2" stroke="#1A1B20" strokeWidth="6" />
      <line x1="263" y1="216" x2="263" y2="258" stroke="#1A1B20" strokeWidth="5" />
      <line x1="242" y1="237" x2="284" y2="237" stroke="#1A1B20" strokeWidth="5" />
      <path d="M64 322 L336 322" stroke="#1A1B20" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
};

// ——— 2. SÖYLENTİ (konuşma balonlari) ———
export const SoylentiProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const b1 = Math.sin(t * 1.3) * 8;
  const b2 = Math.sin(t * 1.3 + 1.6) * 8;
  const b3 = Math.sin(t * 1.3 + 3.1) * 8;
  return wrap(
    size,
    <g>
      <g transform={`translate(${b1} 0)`}>
        <rect x="48" y="96" width="196" height="92" rx="26" fill="#FFFFFF" stroke="#1A1B20" strokeWidth="7" />
        <path d="M92 186 L84 218 L124 188" fill="#FFFFFF" stroke="#1A1B20" strokeWidth="7" strokeLinejoin="round" />
        <line x1="80" y1="126" x2="212" y2="126" stroke="#8B8E95" strokeWidth="8" strokeLinecap="round" />
        <line x1="80" y1="152" x2="176" y2="152" stroke="#C9CDD6" strokeWidth="8" strokeLinecap="round" />
      </g>
      <g transform={`translate(${b2} 0)`}>
        <rect x="180" y="212" width="172" height="82" rx="24" fill="#1D4E89" stroke="#1A1B20" strokeWidth="7" />
        <path d="M300 292 L316 322 L272 294" fill="#1D4E89" stroke="#1A1B20" strokeWidth="7" strokeLinejoin="round" />
        <line x1="208" y1="240" x2="322" y2="240" fill="none" stroke="#DCE6F2" strokeWidth="8" strokeLinecap="round" />
        <line x1="208" y1="266" x2="290" y2="266" stroke="#9DB8D2" strokeWidth="8" strokeLinecap="round" />
      </g>
      <g transform={`translate(${b3} 0)`}>
        <rect x="64" y="268" width="112" height="60" rx="20" fill="#E23B2E" stroke="#1A1B20" strokeWidth="7" />
        <line x1="86" y1="298" x2="154" y2="298" stroke="#FFE3DF" strokeWidth="8" strokeLinecap="round" />
      </g>
    </g>
  );
};

// ——— 3. TERAZİ (yasal oranin üstü — dengesiz) ———
export const TeraziProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const tilt = Math.sin(t * 0.9) * 5 + 6; // sağa eğik = fazla
  return wrap(
    size,
    <g>
      <rect x="188" y="120" width="24" height="180" rx="10" fill="#8B8E95" stroke="#1A1B20" strokeWidth="6" />
      <rect x="120" y="292" width="160" height="26" rx="12" fill="#8B8E95" stroke="#1A1B20" strokeWidth="6" />
      <g transform={`rotate(${tilt} 200 130)`}>
        <line x1="72" y1="130" x2="328" y2="130" stroke="#1A1B20" strokeWidth="10" strokeLinecap="round" />
        <circle cx="200" cy="130" r="16" fill="#E8A93C" stroke="#1A1B20" strokeWidth="6" />
        <line x1="96" y1="130" x2="96" y2="188" stroke="#1A1B20" strokeWidth="5" />
        <path d="M52 188 L140 188 L126 226 L66 226 Z" fill="#FFFFFF" stroke="#1A1B20" strokeWidth="6" strokeLinejoin="round" />
        <line x1="304" y1="130" x2="304" y2="188" stroke="#1A1B20" strokeWidth="5" />
        <path d="M260 188 L348 188 L334 226 L274 226 Z" fill="#E23B2E" stroke="#1A1B20" strokeWidth="6" strokeLinejoin="round" />
        <rect x="278" y="160" width="52" height="30" rx="8" fill="#F6B9B2" stroke="#1A1B20" strokeWidth="5" />
      </g>
    </g>
  );
};

// ——— 4. PARA (banknot + madeni para yığını, süzülen sikkeler) ———
export const ParaProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  return wrap(
    size,
    <g>
      {[0, 1, 2].map((i) => {
        const p = (t * 0.4 + i * 0.33) % 1;
        return (
          <g key={i} transform={`translate(${44 + i * 118} ${268 - p * 66}) rotate(${Math.sin(t * 1.2 + i) * 10})`} opacity={0.9 - p * 0.5}>
            <circle r="26" fill="#E8A93C" stroke="#1A1B20" strokeWidth="6" />
            <circle r="14" fill="none" stroke="#D4922F" strokeWidth="5" />
          </g>
        );
      })}
      <rect x="70" y="120" width="196" height="104" rx="14" fill="#DDE7D8" stroke="#1A1B20" strokeWidth="7" transform={`rotate(-6 168 172)`} />
      <circle cx="168" cy="172" r="30" fill="#2E9E6B" opacity="0.85" transform={`rotate(-6 168 172)`} />
      <rect x="132" y="212" width="196" height="104" rx="14" fill="#F4EAD5" stroke="#1A1B20" strokeWidth="7" transform={`rotate(5 230 264)`} />
      <circle cx="230" cy="264" r="30" fill="#E8A93C" opacity="0.9" transform={`rotate(5 230 264)`} />
    </g>
  );
};

// ——— 5. HESAP MAKİNESİ (ekranda sayaç degisir) ———
export const HesapProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const val = Math.floor(t / 1.2) % 3;
  const display = ["12", "TÜFE", "%25"][val];
  const press = ((t * 1.6) % 1) < 0.12 ? 4 : 0;
  return wrap(
    size,
    <g>
      <rect x="104" y="56" width="192" height="292" rx="28" fill="#1D4E89" stroke="#1A1B20" strokeWidth="8" />
      <rect x="128" y="82" width="144" height="66" rx="12" fill="#D9F0E2" stroke="#1A1B20" strokeWidth="6" />
      <text x="200" y="128" textAnchor="middle" fontSize="38" fontFamily="monospace" fontWeight="700" fill="#1A1B20">
        {display}
      </text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={132 + c * 50}
            y={170 + r * 44 + (r === 3 && c === 2 ? press : 0)}
            width="38"
            height="32"
            rx="9"
            fill={(r === 3 && c === 2) ? "#E23B2E" : "#E9EDF2"}
            stroke="#1A1B20"
            strokeWidth="4.5"
          />
        ))
      )}
    </g>
  );
};

// ——— 6. TAKVİM (12 ay hücresi — çoğul mantığı 12) ———
export const TakvimProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const active = Math.floor(t * 1.4) % 12;
  return wrap(
    size,
    <g>
      <rect x="76" y="64" width="248" height="272" rx="18" fill="#FFFFFF" stroke="#1A1B20" strokeWidth="8" />
      <rect x="76" y="64" width="248" height="58" rx="18" fill="#E23B2E" stroke="#1A1B20" strokeWidth="8" />
      <rect x="112" y="44" width="18" height="42" rx="9" fill="#8B8E95" stroke="#1A1B20" strokeWidth="6" />
      <rect x="270" y="44" width="18" height="42" rx="9" fill="#8B8E95" stroke="#1A1B20" strokeWidth="6" />
      {Array.from({ length: 12 }).map((_, i) => {
        const r = Math.floor(i / 4);
        const c = i % 4;
        const on = i <= active;
        return (
          <rect
            key={i}
            x={96 + c * 56}
            y={142 + r * 52}
            width="42"
            height="38"
            rx="8"
            fill={on ? "#E8A93C" : "#EDEFF3"}
            stroke="#1A1B20"
            strokeWidth="4"
            opacity={on ? 1 : 0.75}
          />
        );
      })}
    </g>
  );
};

// ——— 7. ÇİPLER (5 yıl — çoğul mantığı 5) ———
export const CipProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  return wrap(
    size,
    <g>
      {Array.from({ length: 5 }).map((_, i) => {
        const bob = Math.sin(t * 1.2 + i * 0.9) * 8;
        const on = (Math.floor(t * 1.1) % 5) >= i;
        return (
          <g key={i} transform={`translate(${44 + i * 70} ${190 + bob})`}>
            <rect x="-26" y="-64" width="52" height="128" rx="16" fill={on ? "#2E9E6B" : "#E4E7EC"} stroke="#1A1B20" strokeWidth="6" />
            <text x="0" y="12" textAnchor="middle" fontSize="34" fontFamily="monospace" fontWeight="700" fill={on ? "#FFFFFF" : "#8B8E95"}>
              {i + 1}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// ——— 8. TAVAN (ok tavana kadar yükselir, sinir çizgisi) ———
export const TavanProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const rise = (Math.sin(t * 0.8 - Math.PI / 2) + 1) / 2; // 0..1
  const y = 300 - rise * 150;
  return wrap(
    size,
    <g>
      <line x1="60" y1="118" x2="340" y2="118" stroke="#E23B2E" strokeWidth="10" strokeDasharray="26 18" strokeLinecap="round" />
      <text x="340" y="96" textAnchor="end" fontSize="30" fontFamily="monospace" fontWeight="700" fill="#E23B2E">
        TAVAN
      </text>
      <g transform={`translate(200 ${y})`}>
        <path d="M0 -46 L26 0 L10 0 L10 42 L-10 42 L-10 0 L-26 0 Z" fill="#1D4E89" stroke="#1A1B20" strokeWidth="6" strokeLinejoin="round" />
      </g>
      <rect x="60" y="316" width="280" height="20" rx="10" fill="#E4E7EC" stroke="#1A1B20" strokeWidth="5" />
    </g>
  );
};

// ——— 9. KİLİT (açik kilit = özgürlük) ———
export const KilitProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const open = (Math.sin(t * 0.8) + 1) / 2;
  return wrap(
    size,
    <g>
      <g transform={`rotate(${-38 * open} 258 170)`}>
        <path d="M162 172 L162 118 A52 52 0 0 1 266 118 L266 172" fill="none" stroke="#8B8E95" strokeWidth="26" strokeLinecap="round" />
      </g>
      <rect x="120" y="166" width="176" height="148" rx="26" fill="#E8A93C" stroke="#1A1B20" strokeWidth="8" />
      <circle cx="208" cy="232" r="22" fill="#1A1B20" />
      <rect x="198" y="238" width="20" height="42" rx="8" fill="#1A1B20" />
    </g>
  );
};

// ——— 10. KANUN KİTABI (§ maddeleri — sayfa cizgileri belirir) ———
export const KanunProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  return wrap(
    size,
    <g>
      <path d="M60 92 Q200 52 200 92 L200 318 Q200 282 60 318 Z" fill="#1D4E89" stroke="#1A1B20" strokeWidth="8" strokeLinejoin="round" />
      <path d="M340 92 Q200 52 200 92 L200 318 Q200 282 340 318 Z" fill="#1D4E89" stroke="#1A1B20" strokeWidth="8" strokeLinejoin="round" />
      <path d="M78 108 Q196 76 196 108 L196 300 Q196 272 78 300 Z" fill="#FBF7EE" stroke="#1A1B20" strokeWidth="5" />
      <path d="M322 108 Q204 76 204 108 L204 300 Q204 272 322 300 Z" fill="#FBF7EE" stroke="#1A1B20" strokeWidth="5" />
      <rect x="182" y="200" width="36" height="128" fill="#E8A93C" stroke="#1A1B20" strokeWidth="5" />
      {[0, 1, 2].map((i) => {
        const grow = ((t * 0.8 + i * 0.3) % 1);
        return (
          <g key={i}>
            <line x1="102" y1={140 + i * 48} x2={102 + 74 * Math.min(1, grow * 1.6)} y2={140 + i * 48} stroke="#8B8E95" strokeWidth="8" strokeLinecap="round" />
            <line x1="226" y1={140 + i * 48} x2={226 + 74 * Math.min(1, grow * 1.6)} y2={140 + i * 48} stroke="#8B8E95" strokeWidth="8" strokeLinecap="round" />
          </g>
        );
      })}
      <text x="200" y="112" textAnchor="middle" fontSize="40" fontWeight="700" fill="#E23B2E">
        §
      </text>
    </g>
  );
};

// ——— 11. ONAY KALKANI (tik cizilir + halka döner) ———
export const OnayProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const draw = (t % 2.2) / 1.1;
  const dash = draw <= 1 ? 120 * draw : 120;
  return wrap(
    size,
    <g>
      <g transform={`rotate(${t * 18} 200 200)`}>
        <circle cx="200" cy="200" r="150" fill="none" stroke="#E8A93C" strokeWidth="10" strokeDasharray="8 16" />
      </g>
      <path d="M200 78 L302 116 L302 196 Q302 282 200 322 Q98 282 98 196 L98 116 Z" fill="#2E9E6B" stroke="#1A1B20" strokeWidth="8" strokeLinejoin="round" />
      <path
        d="M150 202 L188 242 L256 158"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dash}
        strokeDashoffset="0"
      />
    </g>
  );
};

// ——— 12. GÖNDERİM (zarf + kağıt uçak yörüngesi) ———
export const GonderProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const p = (t * 0.3) % 1;
  const px = 70 + p * 250;
  const py = 120 + Math.sin(p * Math.PI) * -70 + 90;
  return wrap(
    size,
    <g>
      <rect x="104" y="196" width="200" height="132" rx="16" fill="#FFFFFF" stroke="#1A1B20" strokeWidth="8" />
      <path d="M104 210 L204 282 L304 210" fill="none" stroke="#1A1B20" strokeWidth="8" strokeLinejoin="round" />
      <line x1="136" y1="252" x2="240" y2="252" stroke="#C9CDD6" strokeWidth="8" strokeLinecap="round" />
      <g transform={`translate(${px} ${py}) rotate(${Math.cos(p * Math.PI) * -18})`}>
        <path d="M-34 0 L34 -16 L10 0 L34 16 Z" fill="#1D4E89" stroke="#1A1B20" strokeWidth="6" strokeLinejoin="round" />
      </g>
    </g>
  );
};

// ——— 13. TELEFON — YORUM UI (dijital CTA) ———
export const YorumUIProp: React.FC<PropArgs & { cta?: boolean }> = ({ frame, fps, size = 380, cta = false }) => {
  const t = frame / fps;
  const pop = (base: number) => {
    const d = t - base;
    return d <= 0 ? 0 : Math.min(1, d / 0.45);
  };
  const s1 = pop(0.2);
  const s2 = pop(cta ? 1.2 : 1.0);
  const s3 = cta ? pop(2.2) : 0;
  return wrap(
    size,
    <g>
      <rect x="96" y="30" width="208" height="340" rx="34" fill="#1A1B20" stroke="#1A1B20" strokeWidth="8" />
      <rect x="112" y="52" width="176" height="296" rx="22" fill="#FFFFFF" />
      <rect x="170" y="38" width="60" height="12" rx="6" fill="#3A3D46" />
      {/* yorum satırı */}
      <g opacity={s1} transform={`translate(0 ${(1 - s1) * 18})`}>
        <circle cx="140" cy="104" r="16" fill="#9DB8D2" stroke="#1A1B20" strokeWidth="4" />
        <rect x="164" y="88" width="104" height="34" rx="12" fill="#EDEFF3" stroke="#1A1B20" strokeWidth="4" />
        <text x="216" y="112" textAnchor="middle" fontSize="24" fontWeight="700" fill="#E23B2E">
          KİRA
        </text>
      </g>
      {/* cevap */}
      <g opacity={s2} transform={`translate(0 ${(1 - s2) * 18})`}>
        <rect x="128" y="150" width="146" height="58" rx="14" fill="#1D4E89" stroke="#1A1B20" strokeWidth="4" />
        <line x1="146" y1="170" x2="252" y2="170" stroke="#DCE6F2" strokeWidth="7" strokeLinecap="round" />
        <line x1="146" y1="190" x2="220" y2="190" stroke="#9DB8D2" strokeWidth="7" strokeLinecap="round" />
      </g>
      {cta ? (
        <g opacity={s3} transform={`translate(0 ${(1 - s3) * 18})`}>
          <rect x="128" y="226" width="146" height="64" rx="14" fill="#E23B2E" stroke="#1A1B20" strokeWidth="4" />
          <line x1="146" y1="248" x2="252" y2="248" stroke="#FFE3DF" strokeWidth="7" strokeLinecap="round" />
          <line x1="146" y1="268" x2="210" y2="268" stroke="#F6B9B2" strokeWidth="7" strokeLinecap="round" />
          <circle cx="200" cy="316" r="10" fill="#2E9E6B" />
        </g>
      ) : null}
    </g>
  );
};

// ——— 14. TERMİNAL KARTI (gerçekçi UI — satırlar yazilir) ———
export const TerminalProp: Prop = ({ frame, fps, size = 380 }) => {
  const t = frame / fps;
  const lines = [
    "> kira_zammı --hesapla",
    "TÜFE 12 aylık ortalama bulundu",
    "tavan: yasal sınır içinde",
    "ödeme rehberi hazır ✓",
  ];
  return wrap(
    size,
    <g>
      <rect x="34" y="72" width="332" height="256" rx="18" fill="#14161D" stroke="#1A1B20" strokeWidth="8" />
      <circle cx="66" cy="102" r="9" fill="#E2695C" />
      <circle cx="94" cy="102" r="9" fill="#E8C15C" />
      <circle cx="122" cy="102" r="9" fill="#6FBF8B" />
      <rect x="34" y="72" width="332" height="46" fill="#1E212B" />
      {lines.map((ln, i) => {
        const start = i * 0.9;
        const chars = Math.max(0, Math.floor((t - start) * 18));
        const shown = ln.slice(0, Math.min(ln.length, chars));
        return (
          <text key={i} x="60" y={160 + i * 42} fontSize="22" fontFamily="monospace" fill={i === 3 ? "#6FBF8B" : i === 0 ? "#9DB8D2" : "#E4E7EC"}>
            {shown}
            {chars < ln.length && i === Math.floor(t / 0.9) ? "▌" : ""}
          </text>
        );
      })}
    </g>
  );
};

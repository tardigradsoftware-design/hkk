// ===========================================================================
// SİNEMA SAHNELERİ — sürekli akan dünyalar (S21 için)
// Her görsel olay anlatıma bağlı (beat = konuşulan grup); kamera S21'de.
// Akt I: SOKAK (gündüz) · Akt II: KANUN ODASI (koyu) · Akt III: ÇÖZÜM (sıcak)
// ===========================================================================
import React from "react";

export interface SahneProps {
  t: number; // saniye
  beat: number; // aktif grup indeksi
  size?: number;
}

const W = 1080;
const H = 1920;

// ——————————————————————————————————————— AKT I: SOKAK
export const SokakSahne: React.FC<SahneProps> = ({ t, beat }) => {
  const cloud = (speed: number, x0: number, y: number, s: number) => {
    const x = ((x0 + t * speed * 26) % (W + 400)) - 200;
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity="0.9">
        <ellipse cx="0" cy="0" rx="110" ry="46" fill="#FFFFFF" stroke="#D9DEE8" strokeWidth="4" />
        <ellipse cx="-60" cy="10" rx="70" ry="34" fill="#FFFFFF" stroke="#D9DEE8" strokeWidth="4" />
        <ellipse cx="64" cy="12" rx="76" ry="36" fill="#FFFFFF" stroke="#D9DEE8" strokeWidth="4" />
      </g>
    );
  };

  const rays = Math.sin(t * 0.5) * 8;

  // konuşma balonları (söylenti) — beat 1+
  const bubble = (i: number, x: number, y: number, color: string) => {
    const p = beat >= 1 ? ((t * 0.16 + i * 0.31) % 1) : 0;
    return (
      <g transform={`translate(${x + Math.sin(t + i * 2) * 10} ${y - p * 120})`} opacity={beat >= 1 ? 0.95 - p * 0.75 : 0}>
        <rect x="-90" y="-36" width="180" height="72" rx="22" fill={color} stroke="#1A1B20" strokeWidth="5" />
        <line x1="-58" y1="-10" x2="58" y2="-10" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
        <line x1="-58" y1="12" x2="30" y2="12" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" opacity="0.55" />
      </g>
    );
  };

  // zarf (talep) — beat 2-3 arası kapıya uçar
  const envP = beat >= 2 && beat <= 3 ? (t * 0.42) % 1 : -1;
  const envX = 880 - envP * 420;
  const envY = 900 - Math.sin(Math.max(0, envP) * Math.PI) * 190;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      {/* gökyüzü — beyaza yakın (zemin kuralı) */}
      <rect width={W} height={H} fill="#F3F7FB" />
      <rect y="1180" width={W} height={H - 1180} fill="#EDE9DF" />
      <line x1="0" y1="1180" x2={W} y2="1180" stroke="#D8D2C4" strokeWidth="6" />

      {/* güneş */}
      <g transform={`translate(170 300)`}>
        <g transform={`rotate(${rays})`}>
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={Math.cos((i / 8) * Math.PI * 2) * 150}
              y2={Math.sin((i / 8) * Math.PI * 2) * 150}
              stroke="#E8C15C"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.6"
            />
          ))}
        </g>
        <circle r="86" fill="#F2CE6E" stroke="#C9A24B" strokeWidth="6" />
      </g>

      {cloud(0.7, 200, 360, 1)}
      {cloud(1.1, 700, 250, 0.8)}
      {cloud(0.5, 420, 520, 1.15)}

      {/* yasal sınır çizgisi — beat 3+ */}
      <g opacity={beat >= 3 ? 1 : 0}>
        <line x1="70" y1="760" x2={W - 70} y2="760" stroke="#E23B2E" strokeWidth="9" strokeDasharray="30 22" strokeLinecap="round" />
        <text x={W - 84} y="732" textAnchor="end" fontSize="40" fontFamily="monospace" fontWeight="700" fill="#E23B2E">
          yasal oran
        </text>
      </g>

      {/* evler */}
      <g transform="translate(120 780)">
        <path d="M0 240 L150 120 L300 240 Z" fill="#B7C7D8" stroke="#1A1B20" strokeWidth="7" />
        <rect x="30" y="238" width="240" height="180" fill="#DCE6F0" stroke="#1A1B20" strokeWidth="7" />
      </g>
      <g transform="translate(660 800)">
        <path d="M0 220 L140 110 L280 220 Z" fill="#D3B497" stroke="#1A1B20" strokeWidth="7" />
        <rect x="26" y="218" width="228" height="166" fill="#EFE2CE" stroke="#1A1B20" strokeWidth="7" />
      </g>

      {/* merkez ev — bizim ev (sürekli) */}
      <g transform="translate(360 700)">
        <rect x="238" y="86" width="34" height="64" rx="6" fill="#B85C42" stroke="#1A1B20" strokeWidth="6" />
        {[0, 1, 2].map((i) => {
          const p = (t * 0.3 + i * 0.33) % 1;
          return <circle key={i} cx={255 + Math.sin(t + i * 2) * 8} cy={80 - p * 80} r={9 + p * 11} fill="#C9CDD6" opacity={0.5 - p * 0.4} />;
        })}
        <path d="M-20 210 L155 74 L330 210 Z" fill="#C96A4E" stroke="#1A1B20" strokeWidth="8" strokeLinejoin="round" />
        <rect x="10" y="206" width="290" height="196" fill="#F2E9DC" stroke="#1A1B20" strokeWidth="8" />
        <rect x="108" y="272" width="80" height="130" rx="8" fill="#1D4E89" stroke="#1A1B20" strokeWidth="7" />
        <circle cx="172" cy="338" r="7" fill="#E8A93C" />
        <rect x="38" y="240" width="58" height="58" rx="8" fill="#9DB8D2" stroke="#1A1B20" strokeWidth="6" />
        <rect x="212" y="240" width="58" height="58" rx="8" fill="#9DB8D2" stroke="#1A1B20" strokeWidth="6" />

        {/* açık kilit — beat 5+ (zorunda değilsin) */}
        <g transform="translate(148 208)" opacity={beat >= 5 ? 1 : 0}>
          <g transform={`rotate(${-38 * (0.5 + 0.5 * Math.sin(t * 0.8))} 30 -18)`}>
            <path d="M6 -18 L6 -48 A24 24 0 0 1 54 -48 L54 -18" fill="none" stroke="#8B8E95" strokeWidth="12" strokeLinecap="round" />
          </g>
          <rect x="-8" y="-18" width="76" height="62" rx="14" fill="#E8A93C" stroke="#1A1B20" strokeWidth="6" />
        </g>
      </g>

      {/* söylenti balonları */}
      {bubble(0, 210, 620, "#FFFFFF")}
      {bubble(1, 860, 590, "#1D4E89")}
      {bubble(2, 540, 560, "#E23B2E")}

      {/* talep zarfı */}
      {envP >= 0 && (
        <g transform={`translate(${envX} ${envY}) rotate(${Math.sin(envP * Math.PI * 2) * -12})`}>
          <rect x="-70" y="-46" width="140" height="92" rx="12" fill="#FFFFFF" stroke="#1A1B20" strokeWidth="6" />
          <path d="M-70 -34 L0 14 L70 -34" fill="none" stroke="#1A1B20" strokeWidth="6" strokeLinejoin="round" />
          <circle cx="46" cy="26" r="14" fill="#E23B2E" stroke="#1A1B20" strokeWidth="4" />
        </g>
      )}

      {/* yol */}
      <line x1="0" y1="1260" x2={W} y2="1260" stroke="#C7BFAE" strokeWidth="8" strokeDasharray="60 44" />
    </svg>
  );
};

// ——————————————————————————————————————— AKT II: KANUN ODASI (koyu)
export const KanunSahne: React.FC<SahneProps> = ({ t, beat }) => {
  const glow = 0.16 + 0.05 * Math.sin(t * 1.3);
  const pageFlip = (Math.sin(t * 1.1) + 1) / 2;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill="#12141B" />
      {/* masa lambası ışığı */}
      <ellipse cx="540" cy="900" rx="620" ry="520" fill="#E8C15C" opacity={glow} />

      {/* duvar çizgileri */}
      <line x1="0" y1="1150" x2={W} y2="1150" stroke="#262A35" strokeWidth="6" />

      {/* takvim — beat 7+ (12 ay takvimi döner) */}
      <g transform="translate(760 380)" opacity={beat >= 7 ? 1 : 0.25}>
        <rect x="-120" y="-120" width="240" height="250" rx="18" fill="#FFFFFF" stroke="#1A1B20" strokeWidth="8" />
        <rect x="-120" y="-120" width="240" height="60" rx="18" fill="#E23B2E" stroke="#1A1B20" strokeWidth="8" />
        {Array.from({ length: 12 }).map((_, i) => {
          const r = Math.floor(i / 4);
          const c = i % 4;
          const active = beat >= 7 && i <= Math.floor((t * 1.2) % 12);
          return (
            <rect key={i} x={-96 + c * 52} y={-32 + r * 48} width="38" height="34" rx="7" fill={active ? "#E8C15C" : "#E4E7EC"} stroke="#1A1B20" strokeWidth="4" />
          );
        })}
      </g>

      {/* kanun kitabı — beat 6+ (açılır) */}
      <g transform="translate(430 830)">
        <g transform={`rotate(${-pageFlip * 26} -8 0)`}>
          <path d="M-190 -110 Q-8 -148 -8 -110 L-8 118 Q-8 84 -190 118 Z" fill="#1D4E89" stroke="#0B1A30" strokeWidth="8" />
          <path d="M-172 -96 Q-16 -126 -16 -96 L-16 100 Q-16 72 -172 100 Z" fill="#FBF7EE" stroke="#0B1A30" strokeWidth="5" />
        </g>
        <path d="M10 -110 Q208 -148 208 -110 L208 118 Q208 84 10 118 Z" fill="#1D4E89" stroke="#0B1A30" strokeWidth="8" />
        <path d="M28 -96 Q192 -126 192 -96 L192 100 Q192 72 28 100 Z" fill="#FBF7EE" stroke="#0B1A30" strokeWidth="5" />
        <rect x="-16" y="-126" width="32" height="248" fill="#E8C15C" stroke="#0B1A30" strokeWidth="5" />
        <text x="0" y="-140" textAnchor="middle" fontSize="52" fontWeight="700" fill="#E23B2E">
          §
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <line x1="-150" y1={-50 + i * 44} x2="-50" y2={-50 + i * 44} stroke="#8B8E95" strokeWidth="8" strokeLinecap="round" />
            <line x1="50" y1={-50 + i * 44} x2="150" y2={-50 + i * 44} stroke="#8B8E95" strokeWidth="8" strokeLinecap="round" />
          </g>
        ))}
      </g>

      {/* masa yüzeyi */}
      <rect x="0" y="1150" width={W} height={H - 1150} fill="#1B1E28" />
      <line x1="0" y1="1150" x2={W} y2="1150" stroke="#2E3340" strokeWidth="8" />

      {/* 5 YIL şeridi — beat 8+ */}
      <g transform="translate(540 1260)" opacity={beat >= 8 ? 1 : 0.3}>
        {Array.from({ length: 5 }).map((_, i) => {
          const on = beat >= 8 && i <= Math.floor((t * 0.9) % 5);
          const bob = Math.sin(t * 1.1 + i * 0.8) * 6;
          return (
            <g key={i} transform={`translate(${-320 + i * 160} ${bob})`}>
              <rect x="-52" y="-40" width="104" height="80" rx="18" fill={on ? "#2E9E6B" : "#2A2F3B"} stroke="#0B0D13" strokeWidth="6" />
              <text x="0" y="14" textAnchor="middle" fontSize="40" fontFamily="monospace" fontWeight="700" fill={on ? "#FFFFFF" : "#6A707E"}>
                {i + 1}
              </text>
            </g>
          );
        })}
        <line x1="-320" y1="70" x2="320" y2="70" stroke="#3A4050" strokeWidth="6" />
      </g>

      {/* tavan düzeneği + madeni para — beat 9-10+ */}
      <g transform="translate(540 950)" opacity={beat >= 9 ? 1 : 0}>
        <line x1="-260" y1="-260" x2="260" y2="-260" stroke="#E23B2E" strokeWidth="10" strokeDasharray="26 18" strokeLinecap="round" />
        <text x="260" y="-284" textAnchor="end" fontSize="36" fontFamily="monospace" fontWeight="700" fill="#E23B2E">
          TAVAN
        </text>
        {beat >= 10 ? (
          // para tavana değer ve durur
          <g transform={`translate(0 ${-212 + Math.sin(t * 1.2) * 4})`}>
            <circle r="34" fill="#E8C15C" stroke="#0B0D13" strokeWidth="6" />
            <circle r="18" fill="none" stroke="#B8923C" strokeWidth="6" />
          </g>
        ) : (
          <g transform={`translate(0 ${-40 - ((Math.sin(t * 1.2) + 1) / 2) * 130})`}>
            <circle r="34" fill="#E8C15C" stroke="#0B0D13" strokeWidth="6" />
            <circle r="18" fill="none" stroke="#B8923C" strokeWidth="6" />
          </g>
        )}
        <rect x="-160" y="-30" width="320" height="18" rx="9" fill="#2E3340" />
      </g>
    </svg>
  );
};

// ——————————————————————————————————————— AKT III: ÇÖZÜM (sıcak, aydınlık)
export const CozumSahne: React.FC<SahneProps> = ({ t, beat }) => {
  const calc = ["12", "TÜFE", "tavan"][Math.floor(t / 1.3) % 3];
  const planeP = beat >= 14 ? (t * 0.3) % 1 : -1;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill="#FAF6EE" />
      {/* pencere ışığı */}
      <rect x="70" y="180" width="360" height="520" rx="18" fill="#EAF2F8" stroke="#D8D2C4" strokeWidth="8" />
      <line x1="250" y1="180" x2="250" y2="700" stroke="#D8D2C4" strokeWidth="8" />
      <line x1="70" y1="440" x2="430" y2="440" stroke="#D8D2C4" strokeWidth="8" />
      <ellipse cx="250" cy="760" rx="300" ry="70" fill="#FFFFFF" opacity="0.7" />

      {/* masa */}
      <rect x="0" y="1180" width={W} height={H - 1180} fill="#E7DCC8" />
      <line x1="0" y1="1180" x2={W} y2="1180" stroke="#C9B998" strokeWidth="8" />

      {/* hesap makinesi — beat 12+ */}
      <g transform="translate(240 960)" opacity={beat >= 12 ? 1 : 0.35}>
        <rect x="-110" y="-170" width="220" height="340" rx="30" fill="#1D4E89" stroke="#1A1B20" strokeWidth="8" />
        <rect x="-82" y="-138" width="164" height="76" rx="12" fill="#D9F0E2" stroke="#1A1B20" strokeWidth="6" />
        <text x="0" y="-84" textAnchor="middle" fontSize="46" fontFamily="monospace" fontWeight="700" fill="#1A1B20">
          {calc}
        </text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}-${c}`} x={-80 + c * 56} y={-30 + r * 56} width="42" height="40" rx="9" fill="#E9EDF2" stroke="#1A1B20" strokeWidth="4" />
          ))
        )}
      </g>

      {/* onay kalkanı — beat 13+ */}
      <g transform="translate(240 560)" opacity={beat >= 13 ? 1 : 0}>
        <g transform={`rotate(${t * 16} 0 0)`}>
          <circle r="128" fill="none" stroke="#E8C15C" strokeWidth="9" strokeDasharray="8 15" />
        </g>
        <path d="M0 -104 L84 -72 L84 -8 Q84 62 0 96 Q-84 62 -84 -8 L-84 -72 Z" fill="#2E9E6B" stroke="#1A1B20" strokeWidth="7" />
        <path d="M-38 -2 L-10 30 L40 -42" fill="none" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* telefon — yorum akışı (beat 11+) ; CTA (15+) ortada */}
      <g
        transform={
          beat >= 15
            ? `translate(640 800) scale(${1.28 + 0.03 * Math.sin(t * 1.2)})`
            : `translate(${640 + Math.sin(t * 0.8) * 8} ${900 + Math.sin(t * 1.1) * 8})`
        }
      >
        <rect x="-160" y="-300" width="320" height="600" rx="48" fill="#1A1B20" stroke="#1A1B20" strokeWidth="8" />
        <rect x="-136" y="-264" width="272" height="528" rx="30" fill="#FFFFFF" />
        <rect x="-46" y="-284" width="92" height="16" rx="8" fill="#3A3D46" />
        {/* KIRA yorumu */}
        <g opacity={beat >= 11 ? 1 : 0.15} transform="translate(0 -170)">
          <circle cx="-88" cy="0" r="22" fill="#9DB8D2" stroke="#1A1B20" strokeWidth="4" />
          <rect x="-54" y="-24" width="150" height="48" rx="16" fill="#EDEFF3" stroke="#1A1B20" strokeWidth="4" />
          <text x="21" y="10" textAnchor="middle" fontSize="32" fontWeight="700" fill="#E23B2E">
            KİRA
          </text>
        </g>
        {/* cevap 1 */}
        <g opacity={beat >= 12 ? 1 : 0} transform="translate(0 -60)">
          <rect x="-110" y="-30" width="210" height="76" rx="18" fill="#1D4E89" stroke="#1A1B20" strokeWidth="4" />
          <line x1="-84" y1="-6" x2="72" y2="-6" stroke="#DCE6F2" strokeWidth="9" strokeLinecap="round" />
          <line x1="-84" y1="18" x2="30" y2="18" stroke="#9DB8D2" strokeWidth="9" strokeLinecap="round" />
        </g>
        {/* cevap 2 — CTA */}
        <g opacity={beat >= 15 ? 1 : 0} transform="translate(0 70)">
          <rect x="-110" y="-30" width="210" height="86" rx="18" fill="#E23B2E" stroke="#1A1B20" strokeWidth="4" />
          <line x1="-84" y1="-4" x2="72" y2="-4" stroke="#FFE3DF" strokeWidth="9" strokeLinecap="round" />
          <line x1="-84" y1="22" x2="26" y2="22" stroke="#F6B9B2" strokeWidth="9" strokeLinecap="round" />
        </g>
        <circle cx="0" cy="216" r="12" fill={beat >= 15 ? "#2E9E6B" : "#C9CDD6"} />
      </g>

      {/* gönderilen zarf + uçak — beat 14+ */}
      {planeP >= 0 && (
        <g>
          <g transform={`translate(${330 + planeP * 520} ${1060 - Math.sin(planeP * Math.PI) * 260}) rotate(${Math.cos(planeP * Math.PI) * -16})`}>
            <path d="M-46 0 L46 -22 L12 0 L46 22 Z" fill="#1D4E89" stroke="#1A1B20" strokeWidth="6" strokeLinejoin="round" />
          </g>
          <g transform="translate(180 1120)">
            <rect x="-64" y="-42" width="128" height="84" rx="12" fill="#FFFFFF" stroke="#1A1B20" strokeWidth="6" />
            <path d="M-64 -30 L0 12 L64 -30" fill="none" stroke="#1A1B20" strokeWidth="6" strokeLinejoin="round" />
          </g>
        </g>
      )}
    </svg>
  );
};

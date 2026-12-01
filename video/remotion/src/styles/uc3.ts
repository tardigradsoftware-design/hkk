// ---------------------------------------------------------------------------
// S17/S18/S19 ortak yardımcılar — veri erişimi, çoğul mantığı, seyrek ses
// ---------------------------------------------------------------------------
import { Group, GROUPS, CTA_START } from "../data";

export const normWord = (w: string): string =>
  w.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "");

export const isAccentWord = (word: string, group: Group): boolean => {
  const clean = normWord(word);
  if (!clean) return false;
  if (group.accent && group.accent.length > 0) {
    for (const a of group.accent) {
      const t = normWord(a);
      if (t && (clean === t || clean.includes(t))) return true;
    }
  }
  return false;
};

export const wordStart = (group: Group, i: number): number => {
  if (Array.isArray(group.wordStarts) && typeof group.wordStarts[i] === "number" && !Number.isNaN(group.wordStarts[i])) {
    return group.wordStarts[i];
  }
  const count = Math.max(1, group.words.length);
  return group.start + (i / count) * Math.max(0.2, group.end - group.start);
};

// ——— anlam ikonu: kelime -> tabler ikon adı + doğal renk + hareket ———
export type MotionKind = "float" | "spin" | "pulse" | "swing" | "grow" | "fly" | "orbit";

export interface SemIcon {
  name: string; // tabler ikon adı
  color: string; // doğal/düşük doygunluk renk
  motion: MotionKind;
}

const SEM: Array<[RegExp, SemIcon]> = [
  [/(kira|kirac|kiraya)/, { name: "report-money", color: "#B8860B", motion: "float" }],
  [/(ev|konut|daire|mülk|mesken)/, { name: "home", color: "#4A7BA6", motion: "pulse" }],
  [/(anahtar|teslim)/, { name: "key", color: "#B8860B", motion: "swing" }],
  [/(para|lira|tl|₺|ücret|fiyat|tutar|ödeme|borç|bedel|depozito|maaş|iade|kuruş)/, { name: "coins", color: "#B8860B", motion: "spin" }],
  [/(oran|yüzde|%|tüfe|enflasyon|zam|artış|arttı)/, { name: "percentage", color: "#C0392B", motion: "grow" }],
  [/(hesap|hesaplama|toplam|fark|formül)/, { name: "calculator", color: "#4A7BA6", motion: "float" }],
  [/(tavan|sınır|üstünde|üst|artık)/, { name: "arrow-bar-to-up", color: "#C0392B", motion: "grow" }],
  [/(yüksel|grafik|piyasa|trend)/, { name: "trending-up", color: "#2A9D8F", motion: "grow" }],
  [/(mahkeme|dava|hukuk|kanun|madde|yargı|icra|hakim|avukat|ceza|yasal|kural)/, { name: "gavel", color: "#5D6D7E", motion: "swing" }],
  [/(gün|ay|yıl|tarih|takvim|vade|dönem|aylık|yıllık)/, { name: "calendar", color: "#4A7BA6", motion: "float" }],
  [/(süre|saat|dakika|zaman|gecik|hemen|bekle|yıl)/, { name: "clock", color: "#5D6D7E", motion: "spin" }],
  [/(fatura|fiş|makbuz|belge|dekont|sözleşme|dilekçe|kağıt|imza|yazı)/, { name: "file-text", color: "#5D6D7E", motion: "float" }],
  [/(mesaj|whatsapp|bildirim|ihtar|uyarı|yorum)/, { name: "message", color: "#2A9D8F", motion: "fly" }],
  [/(gönder|göndereyim|ilet|başvur|paylaş|yolla)/, { name: "send", color: "#2A9D8F", motion: "fly" }],
  [/(koru|güven|güvenli|garanti|sigorta|hak|savun)/, { name: "shield-check", color: "#2A9D8F", motion: "pulse" }],
  [/(kilit|gizli|şifre|yasak|engel|bloke|tahliye)/, { name: "lock", color: "#5D6D7E", motion: "swing" }],
  [/(onay|kabul|tamam|geçerli|kazan|doğru|çöz|bulunur)/, { name: "circle-check", color: "#2A9D8F", motion: "grow" }],
  [/(zorunda|değilsin|yapamaz|olamaz|edemez)/, { name: "hand-stop", color: "#C0392B", motion: "swing" }],
  [/(banka|bankaya)/, { name: "building-bank", color: "#4A7BA6", motion: "float" }],
];

const FALLBACKS: SemIcon[] = [
  { name: "gavel", color: "#5D6D7E", motion: "swing" },
  { name: "file-text", color: "#5D6D7E", motion: "float" },
  { name: "scale", color: "#4A7BA6", motion: "swing" },
  { name: "shield-check", color: "#2A9D8F", motion: "pulse" },
];

export const semIcon = (word: string, sceneIdx: number): SemIcon => {
  const clean = normWord(word);
  for (const [re, def] of SEM) {
    if (re.test(clean)) return def;
  }
  return FALLBACKS[sceneIdx % FALLBACKS.length];
};

// grubun "anlam ikonları" — benzersiz, en fazla 3
export const groupIcons = (group: Group, sceneIdx: number): SemIcon[] => {
  const out: SemIcon[] = [];
  const seen = new Set<string>();
  for (const w of group.words) {
    const ic = semIcon(w, sceneIdx);
    if (!seen.has(ic.name)) {
      seen.add(ic.name);
      out.push(ic);
    }
    if (out.length >= 3) break;
  }
  return out.length > 0 ? out : [FALLBACKS[sceneIdx % FALLBACKS.length]];
};

// ——— çoğul mantığı: sayı geçiyorsa adet kadar öğe ———
export interface PluralInfo {
  count: number; // 1..12
  icon: SemIcon;
  label: string;
}
export const pluralInfo = (group: Group, sceneIdx: number): PluralInfo | null => {
  const joined = group.words.join(" ");
  const ic = groupIcons(group, sceneIdx)[0];
  if (/\b12\b/.test(joined)) return { count: 12, icon: { name: "calendar", color: "#4A7BA6", motion: "float" }, label: "ay" };
  if (/\b5\b/.test(joined)) return { count: 5, icon: { name: "shield-check", color: "#2A9D8F", motion: "pulse" }, label: "yıl" };
  if (/tek\s+kuruş|tek\s+bir/.test(joined.toLocaleLowerCase("tr"))) return { count: 1, icon: { name: "coin", color: "#B8860B", motion: "spin" }, label: "kuruş" };
  if (/%\s*25|%25/.test(joined)) return { count: 25, icon: { name: "percentage", color: "#C0392B", motion: "grow" }, label: "%" };
  return null;
};

// ——— seyrek ses çizelgesi: sahne başına en fazla 1-2 vuruş ———
export interface SfxCue {
  id: string;
  from: number;
  duration: number;
  name: string;
  volume: number;
}

export const buildSparseSfx = (): SfxCue[] => {
  const fps = 30;
  const total = 750;
  const cues: SfxCue[] = [];
  const trans = ["whoosh", "pop", "whoosh2", "chip"];
  const groups: Group[] = GROUPS;

  groups.forEach((g, idx) => {
    const f = Math.round(g.start * fps);
    if (idx === 0) {
      cues.push({ id: "open", from: Math.min(total - 2, Math.max(1, f)), duration: 30, name: "pop", volume: 0.15 });
    } else if (g.start < CTA_START - 0.05) {
      cues.push({ id: `tr-${idx}`, from: f, duration: 28, name: trans[idx % trans.length], volume: 0.13 });
    }
    // vurgu kelimesi -> tek anlamlı ses
    for (let wi = 0; wi < g.words.length; wi++) {
      if (isAccentWord(g.words[wi], g)) {
        const wf = Math.round(wordStart(g, wi) * fps);
        if (wf > f + 6 && wf < total - 4) {
          const joined = g.words.join(" ").toLocaleLowerCase("tr");
          const name = /para|kuruş|depozito|ücret|maaş/.test(joined)
            ? "coin"
            : /zam|oran|yüze|tüfe|tavan|sınır/.test(joined)
            ? "ding"
            : /gönder|yorum|mesaj/.test(joined)
            ? "whoosh"
            : "click";
          cues.push({ id: `ac-${idx}-${wi}`, from: wf, duration: 30, name, volume: 0.17 });
          break;
        }
      }
    }
  });

  const cta = Math.round(CTA_START * fps);
  cues.push({ id: "cta1", from: cta, duration: 40, name: "sparkle", volume: 0.18 });
  cues.push({ id: "cta2", from: cta + 14, duration: 32, name: "check", volume: 0.15 });

  cues.sort((a, b) => a.from - b.from);
  const out: SfxCue[] = [];
  let last = -999;
  for (const c of cues) {
    if (c.from < 0 || c.from >= total - 2) continue;
    if (c.from - last < 8) continue;
    out.push({ ...c, duration: Math.max(1, Math.min(c.duration, total - c.from)) });
    last = c.from;
  }
  return out;
};

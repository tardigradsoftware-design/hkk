import WT from "./word_timing.json";

// Yedek zamanlama: ses sessizlik analizinden olculen bloklar (saniye)
export const FPS = 30;
export const DURATION = 750; // 25 saniye

export type GroupStyle =
  | "normal"
  | "quote"
  | "slam"
  | "num12"
  | "num5"
  | "coin"
  | "yaz";

export interface GroupDef {
  words: string[];
  style: GroupStyle;
  icon?: string;
  accent?: string[]; // kirmizi vurgulanacak kelimeler
}

interface Segment {
  start: number;
  end: number;
  groups: GroupDef[];
}

// Whisper segment sinirlariyla hizali (word_timing.json)
const SEGMENTS: Segment[] = [
  {
    start: 0.0,
    end: 7.54,
    groups: [
      { words: ["Ev", "sahibin"], style: "normal", icon: "house" },
      {
        words: ["“çevrede", "kiralar", "çok", "arttı”"],
        style: "quote",
        accent: ["arttı”"],
      },
      { words: ["diyerek", "senden"], style: "normal" },
      {
        words: ["yasal", "oranın", "üstünde"],
        style: "normal",
        icon: "percent",
        accent: ["üstünde"],
      },
      { words: ["zam", "istiyorsa"], style: "normal", accent: ["zam"] },
      {
        words: ["bunu", "ödemek", "ZORUNDA", "DEĞİLSİN!"],
        style: "slam",
        accent: ["ZORUNDA", "DEĞİLSİN!"],
      },
    ],
  },
  {
    start: 7.68,
    end: 11.08,
    groups: [
      {
        words: ["Kanundaki", "kesin", "tavan"],
        style: "normal",
        icon: "gavel",
        accent: ["tavan"],
      },
      { words: ["12", "aylık", "TÜFE", "ortalamasıdır"], style: "num12" },
    ],
  },
  {
    start: 11.42,
    end: 15.26,
    groups: [
      { words: ["5", "yıl", "dolmadan"], style: "num5" },
      {
        words: ["ev", "sahibi", "bu", "sınırın", "üstüne"],
        style: "normal",
        icon: "scale",
      },
      { words: ["tek", "kuruş", "çıkamaz."], style: "coin" },
    ],
  },
  {
    start: 15.58,
    end: 21.5,
    groups: [
      {
        words: ["Yorumlara", "KİRA", "yaz,"],
        style: "yaz",
        accent: ["KİRA"],
      },
      {
        words: ["yasal", "kira", "zammı", "hesaplama"],
        style: "normal",
        icon: "calc",
        accent: ["hesaplama"],
      },
      {
        words: ["ve", "güvenli", "ödeme", "rehberini"],
        style: "normal",
        icon: "shield",
        accent: ["güvenli"],
      },
      {
        words: ["hemen", "göndereyim."],
        style: "normal",
        icon: "send",
        accent: ["göndereyim."],
      },
    ],
  },
];

export interface Group extends GroupDef {
  start: number; // saniye
  end: number;
  wordStarts: number[]; // her kelimenin basladigi saniye
}

function weight(word: string): number {
  return word.replace(/[^\p{L}\p{N}]/gu, "").length + 2.2;
}

function fallbackBuild(): Group[] {
  const out: Group[] = [];
  for (const seg of SEGMENTS) {
    const total = seg.groups.reduce(
      (s, g) => s + g.words.reduce((a, w) => a + weight(w), 0),
      0
    );
    let cursor = seg.start;
    for (const g of seg.groups) {
      const gw = g.words.reduce((a, w) => a + weight(w), 0);
      const span = ((seg.end - seg.start) * gw) / total;
      const wordStarts: number[] = [];
      let wcur = cursor;
      for (const w of g.words) {
        wordStarts.push(wcur);
        wcur += (span * weight(w)) / gw;
      }
      out.push({ ...g, start: cursor, end: cursor + span, wordStarts });
      cursor += span;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Whisper kelime zamanlamalari ile hizalama (word_timing.json CI'da uretilir)
// ---------------------------------------------------------------------------
const norm = (s: string) =>
  s.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N}]/gu, "");

function whisperAlign(groups: Group[]): Group[] {
  const ww = (WT.words as { word: string; start: number; end: number }[])
    .map((w) => ({ n: norm(w.word), s: w.start, e: w.end }))
    .filter((w) => w.n.length > 0);
  if (ww.length === 0) return groups;

  let wi = 0;
  for (const g of groups) {
    const starts: number[] = [];
    let gStart: number | null = null;
    let gEnd = g.end;
    for (const word of g.words) {
      const target = norm(word);
      let acc = "";
      let s0: number | null = null;
      let e0: number | null = null;
      while (wi < ww.length && (acc.length < target.length || acc === "")) {
        acc += ww[wi].n;
        if (s0 === null) s0 = ww[wi].s;
        e0 = ww[wi].e;
        wi++;
        if (acc === target || acc.startsWith(target)) break;
      }
      if (s0 !== null && (target.startsWith(acc) || acc.startsWith(target))) {
        starts.push(s0);
        if (gStart === null) gStart = s0;
        gEnd = e0 ?? gEnd;
      } else {
        // eslesmeyen kelime: yedek tahmin
        starts.push(g.start + starts.length * 0.3);
      }
    }
    g.wordStarts = starts;
    g.start = Math.max(0, (gStart ?? g.start) - 0.05);
    g.end = gEnd;
  }
  return groups;
}

const HAS_WHISPER = ((WT.words as unknown[]) || []).length > 0;
export const GROUPS: Group[] = HAS_WHISPER
  ? whisperAlign(fallbackBuild())
  : fallbackBuild();

const lastWordEnd = HAS_WHISPER
  ? Math.max(...(WT.words as { end: number }[]).map((w) => w.end), 0)
  : 0;
export const CTA_START = HAS_WHISPER
  ? Math.min(21.7, Math.max(21.3, lastWordEnd + 0.15))
  : 21.55;

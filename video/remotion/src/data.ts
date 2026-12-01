// Zamanlama: ses sessizlik analizinden olculen bloklar (saniye)
export const FPS = 30;
export const DURATION = 750; // 25 saniye

export type GroupStyle =
  | "normal"
  | "quote"
  | "slam"
  | "num12"
  | "num5"
  | "coin";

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

const SEGMENTS: Segment[] = [
  {
    start: 0.286,
    end: 11.251,
    groups: [
      { words: ["Ev", "sahibin"], style: "normal", icon: "house" },
      {
        words: ["“çevrede", "kiralar", "çok", "arttı”"],
        style: "quote",
        icon: "chart",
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
    start: 11.659,
    end: 15.472,
    groups: [
      {
        words: ["Kanundaki", "kesin", "tavan"],
        style: "normal",
        icon: "gavel",
        accent: ["tavan"],
      },
      {
        words: ["12", "aylık", "TÜFE", "ortalamasıdır"],
        style: "num12",
      },
    ],
  },
  {
    start: 15.969,
    end: 21.524,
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
];

export interface Group extends GroupDef {
  start: number; // saniye
  end: number;
  wordStarts: number[]; // her kelimenin basladigi saniye
}

function weight(word: string): number {
  return word.replace(/[^\p{L}\p{N}]/gu, "").length + 2.2;
}

function build(): Group[] {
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

export const GROUPS: Group[] = build();
export const CTA_START = 21.55;

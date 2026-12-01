// VID_002 plan — plan-format.md şemasına göre (storyboard = plan JSON).
// TTS metni: kisa_tts1.xlsx / VID_002. Ses: VID_002_kisa.mp3 (22.96 sn).
// at = metindeki başlangıç kelimesi (birebir). Zamanlama = vid002-words.ts ile eşleşir.
export type Beat = {
  at: string;
  st: 'A' | 'B' | 'E' | 'F';
  sc: 'hook' | 'not' | 'count' | 'note' | 'steps' | 'zoom' | 'phone' | 'cta';
  label?: string;
  t?: string[];
  hi?: number;
  big?: string;
  neg?: string;
  n?: number;
  unit?: string;
  title?: string;
  rows?: (string | string[])[][];
  word?: string;
};

export type Plan = {
  id: string;
  accent: string;
  mascot: 'yok' | 'papyon' | 'kep';
  beats: Beat[];
};

export const VID002_PLAN: Plan = {
  id: 'VID_002',
  accent: '#E8442E',
  mascot: 'yok',
  beats: [
    {
      at: 'Kimlik',
      st: 'A',
      sc: 'hook',
      label: 'GERÇEK',
      t: ['Kimlik bilgilerin sızdıysa,', 'haberin bile olmadan'],
      hi: 0,
    },
    {
      at: 'adına',
      st: 'F',
      sc: 'phone',
      label: 'TEMSİLİ KAYIT',
      title: 'Adına açılan şirket',
      rows: [
        ['Şirket durumu', 'FAAL'],
        ['Kayıtlı kişi', 'SEN'],
        ['Vergi ve icra borcu', 'MİLYONLARCA LİRA', '!'],
      ],
    },
    {
      at: 'Çoğu',
      st: 'A',
      sc: 'not',
      label: 'GERÇEK',
      t: ['Çoğu kişi bunu', 'kapısına haciz kağıdı', 'gelince öğreniyor'],
      hi: 1,
      big: 'HACİZ',
      neg: 'GELİNCE.',
    },
    {
      at: 'Ama',
      st: 'F',
      sc: 'phone',
      label: 'ÇÖZÜM',
      title: 'e-Devlet · Güvenlik Kilidi',
      rows: [
        ['Adına şirket kuruluşu', 'KİLİTLENDİ'],
        ['Onaysız şirket açma', 'ENGELLENDİ'],
        ['Durum', 'KORUMA AÇIK', '!'],
      ],
    },
    {
      at: 'senin',
      st: 'A',
      sc: 'not',
      label: 'KURAL',
      t: ['senin onayın olmadan', 'kimse adına şirket kuramıyor'],
      hi: 0,
      big: 'ONAYIN',
      neg: 'OLMADAN.',
    },
    {
      at: 'Yorumlara',
      st: 'F',
      sc: 'cta',
      label: 'SON ADIM',
      t: ['Yorumlara KORUMA yaz,', 'bu güvenlik kilidini nasıl', 'açacağını adım adım göndereyim.'],
      word: 'KORUMA',
    },
  ],
};

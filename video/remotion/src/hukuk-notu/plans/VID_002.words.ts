// VID_002 kelime zamanları — vosk (tr) ile ölçülüp xlsx metniyle hizalandı.
// start/end saniye. Beat başlangıçları `at` kelimeleriyle eşleşir.
export type WordTime = { w: string; s: number; e: number };

export const VID002_WORDS: WordTime[] = [
  { w: 'Kimlik', s: 0.21, e: 0.63 },
  { w: 'bilgilerin', s: 0.63, e: 1.17 },
  { w: 'sızdıysa', s: 1.18, e: 1.92 },
  { w: 'haberin', s: 2.07, e: 2.46 },
  { w: 'bile', s: 2.49, e: 2.73 },
  { w: 'olmadan', s: 2.73, e: 3.27 },
  { w: 'adına', s: 3.3, e: 3.63 },
  { w: 'şirket', s: 3.63, e: 4.05 },
  { w: 'açılıp', s: 4.05, e: 4.47 },
  { w: 'milyonlarca', s: 4.59, e: 5.4 },
  { w: 'lira', s: 5.43, e: 5.64 },
  { w: 'vergi', s: 5.64, e: 6.12 },
  { w: 've', s: 6.12, e: 6.27 },
  { w: 'icra', s: 6.27, e: 6.66 },
  { w: 'borcuna', s: 6.66, e: 6.96 },
  { w: 'sokulabilirsin', s: 6.96, e: 7.92 },
  { w: 'Çoğu', s: 8.4, e: 8.67 },
  { w: 'kişi', s: 8.67, e: 8.94 },
  { w: 'bunu', s: 8.94, e: 9.15 },
  { w: 'kapısına', s: 9.18, e: 9.63 },
  { w: 'haciz', s: 9.63, e: 9.9 },
  { w: 'kağıdı', s: 10.02, e: 10.29 },
  { w: 'gelince', s: 10.29, e: 10.68 },
  { w: 'öğreniyor', s: 10.68, e: 11.25 },
  { w: 'Ama', s: 11.61, e: 11.91 },
  { w: "e-Devlet'te", s: 11.94, e: 12.6 },
  { w: 'tek', s: 12.61, e: 12.93 },
  { w: 'bir', s: 12.93, e: 13.08 },
  { w: 'kilidi', s: 13.08, e: 13.41 },
  { w: 'açtığında', s: 13.41, e: 14.07 },
  { w: 'senin', s: 14.22, e: 14.58 },
  { w: 'onayın', s: 14.58, e: 14.91 },
  { w: 'olmadan', s: 14.92, e: 15.45 },
  { w: 'kimse', s: 15.51, e: 15.93 },
  { w: 'adına', s: 15.93, e: 16.23 },
  { w: 'şirket', s: 16.23, e: 16.65 },
  { w: 'kuramıyor', s: 16.65, e: 17.25 },
  { w: 'Yorumlara', s: 17.67, e: 18.21 },
  { w: 'KORUMA', s: 18.3, e: 18.84 },
  { w: 'yaz', s: 18.84, e: 19.08 },
  { w: 'bu', s: 19.23, e: 19.38 },
  { w: 'güvenlik', s: 19.38, e: 19.86 },
  { w: 'kilidini', s: 19.86, e: 20.16 },
  { w: 'nasıl', s: 20.31, e: 20.55 },
  { w: 'açacağını', s: 20.58, e: 21.15 },
  { w: 'adım', s: 21.27, e: 21.54 },
  { w: 'adım', s: 21.54, e: 21.81 },
  { w: 'hemen', s: 21.81, e: 22.14 },
  { w: 'göndereyim', s: 22.14, e: 22.71 },
];

// `at` kelimesinin başlangıcı = beat'in sahne açılışı (ses senkronu birebir).
export const beatStartSeconds = (ats: string[]): number[] => {
  let from = 0;
  return ats.map((at) => {
    const idx = VID002_WORDS.findIndex((x, i) => i >= from && x.w.toLocaleLowerCase('tr') === at.toLocaleLowerCase('tr'));
    from = idx + 1;
    return idx >= 0 ? VID002_WORDS[idx].s : 0;
  });
};

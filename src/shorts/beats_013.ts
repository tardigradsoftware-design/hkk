export const SCRIPT = "İnternetten aldığın ürünü 'paketi açıldı' diye iade almıyorlarsa satıcı açıkça kanunu çiğniyor. 6502 sayılı kanuna göre 14 gün içinde hiçbir gerekçe göstermeden cayma hakkın var; ürünü incelemek için kutuyu açmak bu hakkı bitirmez. Yorumlara İADE yaz, satıcıyı mecbur bırakacak başvuru rehberini hemen göndereyim.";
export const WORDS = SCRIPT.split(/\s+/);
export const FPS = 30;
export const DURATION = Math.ceil(22.608 * FPS); // MP3 süresi: 22,608 sn
const syllables = (word: string) => Math.max(1, (word.toLocaleLowerCase('tr').match(/[aeıioöuü]/g) ?? []).length);
// Yaklaşık kelime başlangıçları, gerçek MP3 duraklarına göre cümle cümle normalize edildi.
const phraseRanges: Array<[number, number, number, number]> = [
  [0, 12, 0.38, 4.47],
  [12, 17, 4.71, 6.66], // 6502 sayılı kanuna göre
  [17, 25, 6.86, 9.25], // 14 gün içinde ... hakkın var
  [25, 33, 9.48, 13.10],
  [33, 36, 13.24, 15.53], // Yorumlara İADE yaz
  [36, 39, 15.65, 17.71],
  [39, 41, 17.86, 20.10],
  [41, 43, 20.15, 22.16],
];
export const WORD_STARTS = (() => {
  const out = Array<number>(WORDS.length).fill(0);
  for (const [from, to, begin, end] of phraseRanges) {
    const span = WORDS.slice(from, to).map(syllables);
    const total = span.reduce((a, b) => a + b, 0);
    let used = 0;
    span.forEach((w, offset) => {
      out[from + offset] = Math.round((begin + (end - begin) * used / total) * FPS);
      used += w;
    });
  }
  return out;
})();
export const s = (wordIndex: number) => WORD_STARTS[Math.min(WORDS.length - 1, Math.max(0, wordIndex))];
// 10 kamera istasyonu; girişler konuşmadaki kelime indekslerine bağlandı.
export const BEAT_STARTS = [0, 3, 7, 10, 12, 16, 20, 25, 33, 38];
export const beat = (k: number) => ({ from: k < 10 ? s(BEAT_STARTS[k]) : DURATION - 60, to: k < 9 ? s(BEAT_STARTS[k + 1]) : DURATION });
export const AUDIO = 'audio/VID_013_kisa.mp3';

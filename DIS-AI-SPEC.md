# DIS AI VIDEO ŞARTNAMESİ — teknik sözleşme (stil tamamen serbest)

Bir video bileşeni yazacaksın. **Görsel stil, renk, hareket, geçişler, tipografi — hepsi sana ait. Kısıtlama yok.** Aşağıdakiler yalnızca teknik sözleşmedir; uymazsan video render edilmez.

## 1. Dosya
- `video/remotion/src/styles/S16-BaskaAI.tsx`
- Şunu dışa aktar: `export const BaskaAI: React.FC = () => { ... }`
- TypeScript + React + Remotion 4.x. Başka hiçbir framework yok.

## 2. Video
- 1080×1920 (dikey), 30 fps, 750 kare (25 saniye).

## 3. Senaryo verisi (DEĞİŞTİRİLMEZ)
```ts
import { GROUPS, CTA_START, FPS } from "../data";
```
- `GROUPS`: sahne listesi. Her öğe:
  `{ words: string[]; wordStarts: number[]; start: number; end: number; style: string; accent?: string[] }`
- `words[i]` kelimesi ekrana `wordStarts[i]` saniyesinde (veya senin belirlediğin koreografiyle) görünmeli — sesle senkron budur.
- `CTA_START` (saniye): kapanış (CTA) başlangıcı.
- **Yazıyı asla değiştirme/uydurma.** Ekrandaki Türkçe metin yalnız `GROUPS` içindeki kelimelerden ve onlardan kurulacak cümlelerden oluşur. Hukuki iddia/uydurma sayı YASAK.

## 4. Ses
- Anlatım: `<Audio src={staticFile("ses.mp3")} />` — **bir kez, olduğu gibi** (kesme/boşluk ekleme). En üstte ses bu olmalı (net ve baskın).
- Müzik serbest: `staticFile("muzik.mp3")` (istersen kullan, volume ≤ 0.15).
- Efektler (serbest, istediğin an): `staticFile("ses3/<ad>.wav")` — adlar:
  `coin, chip, click, pop, check, ding, sparkle, typing, thud, stamp, whoosh, whoosh2`
- Efektler anlatımı bastırmamalı (volume ≤ 0.25). `<Sequence from={...}>` ile zamanlayabilirsin.

## 5. Kullanabileceğin paketler (kurulu)
- `remotion` (Audio, Sequence, AbsoluteFill, Img, interpolate, spring, Easing, staticFile, useCurrentFrame, useVideoConfig)
- `react`
- `@tabler/icons-react` (çizgi ikonlar: IconHome, IconCoin, IconCalculator, IconCalendar, IconClock, IconGavel, IconShield, IconLock, IconMessage, IconSend, IconKey, IconChartLine, IconPercentage, IconFileText, IconArrowBigUp, IconReceipt, IconCheck, IconWriting …)
- `@remotion/lottie` + `lottie-web` (animasyonlu JSON'lar `../lottie/*.json` içinde: zap, shield, send, checkCircle, messageSquare, key, dollarSign, creditCard, clock, calendar, home, lock)
- SVG'yi kendi de çizebilirsin (JSX `<svg>`).
- Başka npm paketi istersen kodun başına not düş — biz kurarız.

## 6. Render (biz yapacağız)
```
npx remotion render S16-BaskaAI out/S16-BaskaAI.mp4 --scale 0.5 --crf 30 --browser-executable=/home/user/hkk/tools/chromium-bin/run-chromium
```
- Render'da `Root.tsx` kaydını biz ekleriz: `import { BaskaAI } from "./styles/S16-BaskaAI";` + Composition id `S16-BaskaAI`.

## 7. Teknik kırmızı çizgiler
- `GROUPS`/`wordStarts` tipine uymayan bir şey varsayma; kod derlenmeli (TypeScript).
- Ağdan dosya çekme (fetch/CDN) — her şey local.
- `ses.mp3`'ü dönüştürme.

**Geri kalan her şeyi hayal gücüne bırak.**

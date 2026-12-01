# Hukuk Notu maskotu: "Kalem"

Bu paket, Hukuk Notu kanalının maskotunu başka bir yapay zekânın da **birebir aynı şekilde** kullanabilmesi için hazırlandı. İki parçası var:

1. **Kod.** Asıl kaynak budur ve görünüm, hareketler, mimikler aynen çalışır.
   - `Kalem.tsx`: çizim (React + SVG, dış bağımlılığı yok).
   - `actor.tsx`: jestler, konumlar, ağız senkronu ve sunucu katmanı (tek bağımlılığı React).
2. **Tarif metni.** Aşağıdaki "Yapay zekâya verilecek metin" bölümü. Kod kullanılamayan bir araçta maskotu aynı kurallarla yeniden çizdirmek içindir.

Görseller: `referans.png` (orijinal maskot), `imza-ornek.png` (kalemin altındaki "HUKUK NOTU" imzası; sağdaki güncel hâli).

---

## Yapay zekâya verilecek metin (kopyala ve yapıştır)

> Bu projede "Hukuk Notu" YouTube kanalının maskotu **Kalem**'i kullanacaksın. Kalem bir hukuk eğitim kanalının **sunucusudur** ve videonun her sahnesinde bir YouTuber gibi anlatır. Ekteki `Kalem.tsx` ve `actor.tsx` dosyalarını **değiştirmeden** kullan. Şekli, rengi, oranları, jestleri ve mimikleri yeniden tasarlama.
>
> **Görünüş**
> - Ayakta duran siyah bir **dolma kalem**.
>   - Gövde: parlak siyah (#0E0F12 ile #3B3D44 arası gradyan), dış hat #0A0A0C, kenarlar yuvarlak.
>   - Altın bilezikler: biri boyun hizasında, biri gövdenin altında (#B07A1E → #FFE08A → #E3A93A).
>   - Altta gümüş uç ve ortasında altın şerit; ucun en altı sivri.
> - Başında siyah **mezuniyet kepi** var, altın püskülü sağdan sarkar.
> - Yüzü kalemin üst kısmındadır.
>   - Gözler büyük, beyaz, siyah göz bebekli ve parlak noktalı. Kaşlar beyazdır.
>   - Ağız: koyu kırmızı (#5E0F16) ve beyaz dış hatlıdır, uzaktan da seçilecek kadar büyük çizilir.
> - İki ince siyah kolu var, elleri beyaz eldivenlidir. El şekilleri: açık, yumruk, başparmak yukarı, işaret parmağı.
> - **Kanal imzası.** Kalemin hemen altında, gölgesiymiş gibi duran, **U şeklinde yukarı kıvrılmış**, **düz koyu siyah** (#0B0D12), kalın "HUKUK NOTU" yazısı ve altında soluk oval gölge.
>   - İmza maskotla birlikte hareket eder.
>   - Maskot yön değiştirse bile yazı **asla ters (ayna) görünmez**.
>
> **Canlılık (her an)**
> - Süzülme: maskot sürekli hafifçe yukarı aşağı salınır (±6 px, yaklaşık 4 sn'lik dalga).
> - Göz kırpma: yaklaşık 3,5 sn'de bir kısa kırpma (≈0,13 sn).
> - Ağız senkronu: seslendirmedeki her kelime süresince ağız hece hızında açılıp kapanır (saniyede ≈3,5 açılma). Kelime arasında ağız kapalıdır.
> - Giriş: ekrana kenardan kayarak değil, **yerinde büyüyerek** (hafif yaylanma) girer.
> - Geçişler: jest ve konum değişimleri yumuşak, yaylı geçişle olur. Yön çevirme yaklaşık 0,2 sn sürer.
>
> **Jestler** (sahnede söylenene göre seçilir)
> - `idle`: kollar yanda, hafif sallanma.
> - `wave`: el sallama (selam ve kapanış).
> - `point`: sağa, içeriğe doğru işaret eder ("şuraya bak").
> - `pointDown`: aşağıyı gösterir (yorumlar, aşağıdaki alan).
> - `shrug`: omuz silker (şüphe, "neden böyle?").
> - `stop`: avucunu gösterip "dur" der (uyarı, tuzak).
> - `think`: eli çenede düşünür (soru sorulurken).
> - `thumbs`: başparmak yukarı (doğru adım, onay).
> - `celebrate`: iki kol havada, zıplar (para geri geldi, kazanım).
> - `slam`: yumruğunu indirir, gövdesi sıkışır (kesin kural, vurgu).
> - `facepalm`: eli alnında (hata, haksızlık, kayıp).
> - `explain`: iki eli açık, anlatır gibi hareket eder (adım anlatımı).
>
> **Mimikler:** `normal`, `saskin` (şaşkın), `goz-kirp` (göz kırpma), `ciddi`, `mutlu`, `suphe` (tek kaş kalkık), `uzgun`.
>
> **Konumlar** (1920×1080 kare; maskot içeriği asla kapatmaz)
> - `corner`: sağ alt köşe, küçük (genişlik 260 px). Varsayılan budur.
> - `cornerL`: sol alt köşe, küçük. Sağ tarafta içerik varsa kullanılır.
> - `side`: sağ yan, orta boy (360 px). Bölüm geçişlerinde kullanılır.
> - `sideL`: sol yan, orta boy.
> - `stage`: sağda büyük (430 px). Önemli an ve yorum çağrısında kullanılır.
> - `hide`: gizli.
> - `flip`: maskotun baktığı yönü çevirir; içerik hangi taraftaysa ona dönük olmalı.
>
> **Kullanım kuralları**
> - Maskot videonun **tamamında** vardır (bitiş ekranında el sallar) ve her sahnede söylenene uygun jest ve mimikle tepki verir.
> - Bir sahne içinde birden fazla tepki olabilir: ör. önce `shrug`, belirli bir kelimede `point`.
> - Altyazının olduğu sağ alt köşeyi kapatmayacak şekilde konumlanır; içeriğin üstüne binmez.
> - Ekran dışına taşmaz. Ciddi konu, samimi ve güvenilir anlatım: abartılı komiklik yok.

---

## Kodla kullanım (React / Remotion)

```tsx
import { Kalem } from './Kalem';
import { Host, KalemPose, type TimedCue, type Word } from './actor';

// 1) Tek poz (kapak, bitiş ekranı vb.)
<KalemPose g="wave" e="mutlu" size={300} t={tick} />   // t: zaman sayacı (saniyede 30)

// 2) Sunucu katmanı: seslendirme boyunca konuşur, jest yapar
const words: Word[] = [{ text: 'Merhaba', start: 0.2, end: 0.6 } /* … Whisper hizalaması */];
const cues: TimedCue[] = [
  { sec: 0,   g: 'wave',  e: 'mutlu',  place: 'corner', flip: true },
  { sec: 3.2, g: 'point', e: 'normal', place: 'corner', flip: true },
  { sec: 8.0, g: 'stop',  e: 'ciddi',  place: 'cornerL', flip: false },
];
<Host cues={cues} now={saniye} words={words} tick={saniye * 30} brand="arc" />
```

- `Kalem` doğrudan da çizilebilir:
  `<Kalem size={400} outfit="kep" expr="mutlu" mouth={0.6} blink={0} brand="arc" mirror={1} />`
  - `mouth`: 0 kapalı, 1 açık.
  - `blink`: 0–1.
  - `mirror`: -1 olduğunda imza yine düz okunur.
  - `brand`: `"arc"` U kıvrımlı imza (güncel), `"flat"` eski düz imza.
- Oran: yükseklik = 1,6 × genişlik (`size` genişliktir).

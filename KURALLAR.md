# KURALLAR — Kullanıcı Talimatları (DEĞİŞMEZ)

> Bu dosya kullanıcının açık talimatlarını tutar. Yeni kural geldiğinde buraya eklenir.
> Asla unutulmaz, asla esnetilmez. Son güncelleme: 2026-12-01

## 1. İletişim
- **HER ZAMAN kısa ve öz cevap ver. Asla uzun cevap verme.** (kalıcı)
- **Seçim menüsü (ask_user) KULLANMA** — seçenekleri yazı olarak listele ("seçim yaptırma yazı olarak yaz").
- Kullanıcı şikâyet ettiğinde **hemen düzeltmeye çalışma — önce konuşalım**, tartış/teyit al, sonra uygula.

## 2. Görsel / Video Kuralları
- **Zemin HER ZAMAN beyaz olacak** ("bunu unutma öncelikle") — öncelikli kalıcı kural.
- **Ekranda 1 saniyeden uzun hareketsizlik olmasın**; yüksek hareket temposu (0.5–1.5 sn'de olay).
- **Sarsıntı/zıplama/darbe YOK** (kullanıcı ters kararı: "hiç sarsıntı zıplama felan eklemeden") — yalnız yumuşak, anlam taşıyan hareket.
- **Testler bitene kadar TÜM videolar en düşük kalitede render**: `--scale 0.5 --crf 30`.
- **Motion işinde MUTLAKA kurulu skill'leri kullan**; kafadan iş yapma.
- Örnek prompt'tan **yalnız işe yarayan kuralları al**; kullanıcının dediklerinin dışına çıkma. ("Paraları uçuşacak" ÖRNEKTİ — abartma.)
- **Ses senkronu birebir** (Whisper word timing); video verisi değiştirilmez, metin uydurulmaz.

## 3. GÖRSEL TARZIMIZ (karar: 2026-12-01 — öncelik FLAT İLLUSTRATION + açık kaynak SVG)
- **Öncelik: flat illustration.** (3D kararından vazgeçildi; elle SVG çizimi yerine hazır kütüphane.)
- **Kaynak: açık kaynak SVG kütüphaneleri** (kullanıcının bulgusu: tabler-icons — zaten v3 ikonlarda kullanılıyor).
- **Onaylı kütüphaneler:** Tabler (MIT, 6500+ çizgi ikon) · unDraw (MIT, 1000+ flat sahne, renk ayarlı) · ManyPixels (2500+ flat/izometrik) · Phosphor (MIT, duotone/fill) · Iconify (toplayıcı, npm) · useAnimations + LottieFiles generative-icons (MIT, animasyonlu ikonlar — "ampul yanınca" fikri için) · OpenMoji (atıflı).
- **Nesneler doğal/gerçekçi renklerinde**: bulut beyaz/mavi, para altın, çelik gri, çatı terracotta…
  - "Tek tema rengi uğruna nesneyi boyama" YASAK (bulut kahve olmaz).
- **Düşük doygunluk, ciddî duruş** — jelibon renk yok.
- **Marka rengi (lacivert #1d4e89 / kırmızı #e63946 / mürekkep #22222a / krem #f4efe2)** yalnız:
  tipografi, anahtar kelime, rakam, buton, grafik, çerçeve.
- "senaryo" = TTS düz metni (Türkçe konuşma); video stili kelimeye göre görsel/ikon; hukuk teması; çarpıcı hook/CTA.

## 3.5 ~~VİDEO DÜZENİ ("Robot Tu düzeni")~~ — İPTAL (2026-12-01)

## 3.6 SADE VEKTÖR DÜZENİ (güncel — 2026-12-01)
- **İlk videonun sadeliği**: beyaz zemin, büyük kelimeler; kart/robot/damga/altyazı sistemi YOK.
- **Sarsıntı, zıplama, sert darbe, shake YOK** — sadece yumuşak geçişler.
- **Yalnız vektörler** ekle; **mümkün olduğunca animasyonlu vektörler** (Lottie) kullan.
- **Çoğul mantığı**: "12" → 12 vektör, "5 yıl" → 5 vektör, "tek kuruş" → 1 vektör; düzenli yerleşim.
- **Anlam hareketi**: "paranız bankaya geçer" → paralar bankaya doğru gider; her vektör cümlenin anlamını yapsın.
- **Her eyleme ses sentezi**: para → metalik para sesi; onay → ding; gönderme → swoosh; yazma → tik; her vektör olayına ses.


- **Zemin:** beyaz kâğıt #FFFFFF + çok hafif nokta deseni. **Kartlar:** beyaz, 7px siyah kontur (#0E0E10), 30px köşe; gölge bulanık DEĞİL — 14px sağ alta düz siyah kaydırma.
- **Renk:** ana vurgu turuncu #FF4D2E — **bir sahnede tek bir şey turuncu**; ikincil etiket sarı #FCC033 (yazısı siyah); gri #8B8E95 yalnız ikincil bilgi.
- **Yazı:** başlık/etiket **Unbounded 900**, sıkı harf aralığı; kod/dosya adı **JetBrains Mono**; **altyazı ekranın alt-ortasında, iki kelime iki kelime**, konuşulan kelime vurgulu.
- **Hareket:** kartlar yaylı (spring) girer — düz kayma YOK; önemli kelimede **damga gibi düşen etiket** + hafif ekran sarsıntısı; sahne geçişi **içe dalış (zoom + bulanıklık, 7 kare)**; ekranda **2 sn'den uzun hareketsiz** şey kalmaz.
- **Karakter:** **Robot Tu** sağ altta: gövde yok, sadece kafa + havada süzülen eller; konuşurken ağzı sese göre açılır-kapanır; her sahnede poz değiştirir.
- **Ses:** seslendirmeye kesim/boşluk EKLENMEZ; müzik yatağı konuşmanın altında sürekli, hiç susmaz; efekt sesleri konuşmadan **en az 12 dB kısık**.

## 3.7 PREMIUM CINEMATIC BRIEF (güncel ana yön — 2026-12-01)
- Kullanıcının master brief'i: premium sinematik motion graphics; 8 sahne yönlendirmesi (hook → % → kanun/çekic → 12 takvim → 5 yıl çizelgesi → sınır+kilit → yorum etkileşimi → CTA).
- Palet: lacivert #10243B · siyah #111318 · beyaz #FFFFFF · sinyal kırmızı #F13D50 · gri #E9EDF2. Kırmızı YALNIZ uyarı/kritik sayı/yasal sınır/CTA.
- Sinematik kamera itişleri, kontrollü overshoot, yön bulanıklığı, impact geçişleri, çizgi çizim animasyonu, 2.5D parçacık/ışık/shockwave — "kısa impact shake" BRIEF ile geri geldi (yalnız vuruş anlarında).
- Zemin kuralı geçerli: beyaz/açık zemin ana; lacivert/siyah tipografi ve öğelerde.
- Ses: whoosh/impact/click/kağıt/riser/UI — SEÇİCİ, anlatıcı her zaman baskın. Uydurma hukuki idari/ sayı YASAK; CTA metni birebir.
- Görsel çizgi dili korunur (tek çizgi ailesi) + katmanlı 2.5D derinlik.

## 3.8 KABUK SİSTEMİ + GÜVENLİ BÖLGE (kalıcı — 2026-12-01)
- **Tüm videolar S20-Kabuk formülünde**: üst bölüm çubuğu (`// NN — ad`) + kırmızı canlı sayaç, akt perdeleri (açık→koyu→açık), alt pipeline paneli, serif başlık + tek kırmızı italik vurgu, dijital CTA (ekran-UI'ı olarak yaşatılır).
- **Her videonun kodu kendine özel yazılır** (kopya şablon YOK): her video özgün olacak; proplar/sahne tasarımı videoya göre yeniden çizilir. `kira-props.tsx` bankası + Tabler/Lottie/fontsource vb. TÜM kurulu kütüphaneler kullanılır.
- **GÜVENLİ BÖLGE (9:16 · 1080×1920) — ZORUNLU**: platform UI'ı için **üst 160 px, alt 380 px, sağ 200 px boş** bırakılır; kritik içerik (başlık, sayaç, CTA) yalnız x∈[56, 824], y∈[160, 1540] kutusunda durur.
- **Profesyonellik standardı**: boşluk ritmi + hizalama, ekranda 1 sn'den uzun hareketsizlik YOK, kesintisiz ses yoğunluğu, kelime senkronu birebir.
- **SİNEMATİK GÖRSEL ANLATIM (kalıcı — 2026-12-01):** görsel hikâyeleştірme gerçek film gibi olacak: kelime-ikon eşlemesi DEĞİL — sürekli akan sahneler, kamera hareketi (itme/çekme/geçiş), görsel devamlılık, anlatılan her şeyin ekranda YAŞAMASI (her görsel olay anlatıma bağlı); akt perdeleri korunur.

## 4. Asset Üretim Hattı (onaylı yöntem)
1. İhtiyaç duyulan görselleri **tek sayfada en 6'şar asset** üret (temiz 3×2 grid, izole, beyaz zemin).
2. **2 kopya üret** → kontrol et → doğru olanı/beğenileni seç (gerekirse A/B yan yana karşılaştır).
3. Hücreleri kes + **arka planı sil** (Pillow bbox + white-key; ffmpeg colorkey) → `public/banka/`.
4. Kritik tekil görsel (logo vb.) tek başına üretilir (sheet'te taşma riski).
5. Beğenilmeyen şey düzeltmek yerine yeniden üretilir; ufak detaylar önemsiz.

## 5. Stil Üretim Hattı (seri için)
Brief (kurallar sabit) → moodboard/asset sayfası (2 kopya + seçim) → asset bankası → stil kartı → ortak motor (kamera/ses sabit, stil = görsel katman) → kelime→görsel eşleme → düşük kalite render + kare QA → onay.

## 6. REDDEDİLENLER (tekrar ÖNERME / üretme)
- Gazete teması (v1/v2 video teması), dinamik v1 amatör efekt yığını, S1-Pro, S2-Showreel.
- **Renkli emoji yığını + uçan para bombardımanı** ("çizgifilm gibi", "jelibon gibi").
- 3 stil fikri: **PUNCH CUT / NOİR NEON / 3D ÇARPIŞMA**.
- (Not: S9-Collage'deki emoji rozetleri + kolaj = kullanıcının özel isteğiydi; v3 çizgi-ikon kuralını iptal etmez.)

## 7. İkon Kuralı (v3 — videolarda kelime ikonları)
- Tek renk **çizgi (line) SVG ikon**; renkli emoji kesinlikle yok.
- **Az ve vurucu** (yalnız anahtar kelimeler); uçan para tek vurgu anında kısa ve az; ciddî duruş.

## 8. Terminoloji / Teknik
- "senaryo" = TTS düz metni. Video = 1080×1920 dikey, ~25 sn, ses dosyası `ses.mp3`.
- Stil üretim arka planı: ffmpeg (key/crop/overlay), Pillow venv (bbox/kırpma), Remotion (motor), generate_image (AI görsel).
- Drive'a yükleme: connector `upload_file` + `make_public` (role:"reader").
- Yeni stil/video denemeleri: en düşük kalite test → kullanıcı onayı → final kalite.
- Yeni iş akışı (2026-12-01): dış AI kodları sohbete ya da Drive'a parça parça (≤15.000 karakter/dosya) gelir; görsel doğrulama **Remotion Studio canlı önizleme** ile render alınmadan yapılır (kod yaz → Studio'da izle); yalnız teslim mp4 için son render alınır.

## 9. Üretim Hattı v2 — kurulu skill/repo'lar ZORUNLA kullanılır (2026-12-01)
- **DÜZELTME (kullanıcı, kalıcı):** "kafaya göre üretim yapıp sunma" huyu BIRAKILDI. Her üretimde kurulu TÜM skill/repo/araçlardan destek alınır; vizyonlu olunur.
- **Kurulu araçlar:** `tools/repos/narrated-explainer` (explainer CLI + storytelling/scene-authoring/quality skill'i) · `tools/repos/vox-style-video` (vox/collage stil sistemi + `src/collage` kiti + cadence/prep_reference/master.py QA scriptleri) · `tools/repos/fanimate` (2D karakter animasyon dokümanları; Rust kurulumu sandbox ağında engelli) · `tools/narrated-venv` (explainer CLI; ses modelleri HF engeli nedeniyle eksik — TTS bizim ses.mp3 ile) · prop bankaları (`kira-props.tsx`, `sinema-sahne.tsx`) · Tabler/Lottie/fontsource.
- **Süreç (her video):**
  1. **STORYBOARD ÖNCE KOD** (narrated-explainer): tek çıkarım, hedef kitle, öğretim sırası, düz terim listesi; 3-6 aktör; 5-10 an — her an: t, ekrandaki TEK değişiklik, replik (≤25 kelime, geniş zaman, somut sayı), ses ipucu.
  2. **Shot list** (vox playbook): her board = tek iddia + hero varlık + hareket fiili + geçiş + clock; her saniye VO'ya bağlı.
  3. **Görseller:** kanıt/gerçek varlık aranır — uydurulmaz; soyut kavramlar prop bankasından; metin çakışması/kenar kesik YOK; renkler anlam taşır (kalite listesi: narrated-explainer quality-checklist).
  4. **Ses:** BGM tek yatak; SFX yalnız fiziksel hareket/somut olay; anlatı her zaman baskın; hedef −14 LUFS (vox master.py).
  5. **QA:** contact-sheet kare incelemesi + cadence kontrolü; kırmızı madde = düzelt + yeniden render.
  6. **Teslim:** §3.8 kabuk + güvenli bölge + sinematik anlatım korunur.

## 10. Hukuk Notu kısa serisi (plan-format.md) — 2026-12-01
- **Kaynak:** Drive `kisa_tts1.xlsx` (VID_001..VID_200 TTS metinleri) + `kisa sesler/VID_NNN_kisa.mp3` (ID eşleşmeli). Metin ASLA uydurulmaz.
- **Plan JSON** (`plan-format.md` şeması): 4-7 beat; `at` = metindeki başlangıç kelimesi (birebir); stiller **A** (hook/not/count) · **B** (note/steps) · **E** (zoom) · **F** (phone/cta); son beat her zaman **F.cta** ("Yorumlara [KELİME] yaz").
- **Motor:** `video/remotion/src/hukuk-notu/` (plan + kelime zamanları → sahne). Zamanlama vosk(tr) kelime ölçümünden (`at` kelimesinin başı = sahne açılışı; senkron BİREBİR).
- **Kurallar:** zemin beyaz · maskot YOK (`mascot:"yok"`) · güvenli bölge §3.8 · sarsıntı yok · vurgu tek renk (accent) · ses = ID'ye ait kisa mp3 + seçici gerçek ses efektleri.
- **Pilot:** VID_002 ("Adına şirket açılıyor… e-Devlet kilidi") tamam; plan dosyası `src/hukuk-notu/plans/VID_002.ts`.
- **KALICI DÜZELTME (2026-12-01):** anlatım **GERÇEK ANİMASYON** ile olur — repliğin olayı nesne animasyonlarıyla oynanır (sızan veri parçacıkları, yığılan borç kağıtları, kapıya uçan haciz zarfı, açılan kilit, kalkandan seken ok…). Statik kart/tipografi YETMEZ. Estetik = örnek video: krem zemin · koyu çizgi illüstrasyon · kırmızı tek vurgu · doodle hareket çizgileri. Etiket/pill'ler güvenli bölge içinde, çakışma/taşma YOK.

## 11. Listeli Shorts Sistemi — referans 2 video, kalıcı (2026-12-02)
Klasör `1xA1WWqM73-6uP_JIcl240H_dM-r2ejRo` içindeki 2 video (720×1280, 30fps, 40-61 sn) = yeni üretim standardı. **Maskot KALEM teslim edildi (2026-12-02; kaynak github tardigradsoftware-design/uzun `maskot-paketi`)**; `video/remotion/src/maskot/` altında (`Kalem.tsx` + `actor.tsx` DEĞİŞMEDEN kullanılır), alt şerit y1700+, sahneye göre jest + kelime hizalı ağız senkronu + blink/süzülme; bitişte el sallar.

- **Düzen (9:16) — REFERANS BİREBİR (2026-12-01 düzeltmesi):** düzen/altyazı referans videodaki gibi kopyalanır; **yalnız renkler bizim**. **ÜSTTE BÜYÜK BAŞLIK/KICKER YOK** (platform güvenli alanı; anlatım hero poster kartın İÇİNDE metin+çizim olarak yaşar). Alt bantta **karaoke altyazı = 2 kelimelik gruplar** (söylenen kelime KIRMIZI pil + gölge, diğer gri; önceki grup soluk üstte) ~y1400-1620 (açıklama/yorum overlay'inin altında); hero kart büyük ve ortada (~y260-1100); çip'ler kart altında; maskot şeridinde Kalem durur (y1700+, içeriği kapatmaz). Sağ-üst köşe (platform etiketi) boş kalır.
- **Karaoke altyazı:** kaba grotesk (Archivo Black/ExtraBold); söylenen kelime/kısa grup **KIRMIZI PİL (#E8442E, beyaz yazı)**; diğerleri beyaz/gri düz; 2 satır max, ortada.
- **İçerik dilbilgisi (listicle):** hook → numaralı maddeler (#N rozeti: 1 altın+taç, 2 mavi, 3+ kırmızı; siyah başlık çubuğu + URL/etiket çipi + 4 nokta ilerleme) → CTA. Hero görseller: **siyah çerçeveli beyaz kart + sert gölge**; tarayıcı/form mockup (imleç tıklama, yazma animasyonu); dev kırmızı sayı kartı (sayaç tick-up); yelpaze kart destesi; "X gibi" pili olan stil önizleme posterleri (kil/3D/film/çizgi); renkli numaralı çip kareleri.
- **Tipografi aksanı:** ana başlıkta **SARI İŞARETLEME (#FFD84D marker)** vurgu kelimesinde; kelime blokları kırmızı pil.
- **Palet:** bg #F4F4F2 · ink #141414 · KIRMIZI #E8442E (tek ana vurgu) · sarı #FFD84D (highlight) · rozetlerde mavi/mor/altın/yeşil ikincil.
- **Hareket:** sticker pop-in (spring + hafif rotasyon), sayaç tick-up, kart fanning, konfeti kıvılcım, maskot bob; kamera genelde sabit; sahne geçişleri hızlı kayma/sert kesme; **sarsıntı/zıplama YOK**.
- **CTA final:** soru + büyük kırmızı pil ("SADECE SAYIYI YAZ" / "YORUMA STÜDYO") — yoruma yazılacak kelime.
- **Rehber teslimi (2026-12-02):** CTA sahnesinde rehber **HEM VİDEO HEM PDF** gösterilir — oynayan video kartı (oynat düğmesi nabız + ilerleme çubuğu + sayaç + hareketli sahne) + sayfa çevirmeli PDF animasyonu + yorum alanına uçan rehber kopyası. Video formatı özellikle vurgulanır (insanlar video izlemeyi sever → daha çok yorum).
- **Motor:** bu sistem `listeli/` motoru olarak kurulacak; her video kendi planıyla (ID, N madde, hero türleri, CTA kelimesi). TTS metni + ses yine `kisa_tts1.xlsx` / `kisa sesler` ID eşleşmesinden; kelime senkronu birebir (vosk).

### §11.1 Kesin Görsel Spec (2026-12-02, kullanıcı)
- **Zemin:** beyaz kâğıt #FFFFFF + çok hafif nokta deseni. **Kart:** beyaz, 7px siyah kontur #141414, 30px köşe, **14px sağ alta DÜZ siyah gölge** (bulanık YOK).
- **Renk = BİZİM PALET (2026-12-02 düzeltmesi; prompt'taki turuncu #FF4D2E/sarı #FCC033/gri #8B8E95 YANLIŞTI):** ana vurgu **kırmızı #E8442E** (vurgu kelime, CTA, kesim/X/uyarı/cüzdan), etiket/kutu **sarı #FFD84D** (siyah yazı), destek **mavi #2D6BFF + yeşil #22B14C** (adım rozeti/onay), ikincil gri **#8A857A / #C6C2B8**; kontur-siyah **#141414**.
- **Yazı:** başlık+etiketler **Unbounded 900** (sıkı harf aralığı); kod/dosya adları **JetBrains Mono**; altyazı alt-orta, iki kelime iki kelime, söylenen kelime vurgulu.
- **Hareket:** kartlar yaylı girer (düz kayma YOK); önemli kelimede **damga gibi düşen sarı etiket + hafif ekran sarsıntısı**; sahne geçişi **içe dalış (zoom+bulanıklık, 7 kare)**; ekranda **2 sn'den uzun hareketsiz şey kalmaz**.
- Pilot: VID_003 v5 (`src/listeli/VID003.tsx`) bu spec'le yapıldı.

### §11.2 STİL KİMLİĞİ — **DERS NOTU** (kesinleşti 2026-12-02; kanalın 1. stili)
İmza bileşenler (stil = bunların bütünü): beyaz nokta-desenli kâğıt zemin · 7px #141414 kontur / 30px köşe / 14px düz gölge beyaz kartlar · palet: kırmızı #E8442E ana vurgu + sarı #FFD84D etiket/kutu + mavi #2D6BFF/yeşil #22B14C destek · Unbounded 900 + JetBrains Mono · karaoke altyazı (2 kelime gruplar) · damga etiket + hafif ekran sarsıntısı · yaylı giriş · içe dalış geçiş (7 kare) · her sahnede özgün olay-animasyonlu çizgi çizim · Maskot Kalem alt şeritte (jest + ağız senkronu) · CTA'da rehber HEM video HEM PDF. Pilot: VID_003 v8. **İsim kararlaştırıldı: DERS NOTU.** İki ek stil bu kayda yan yana eklenecek.

### §11.3 STİL 2 (isim adayları: KILAVUZ / MASAÜSTÜ / TEKNİK KÂĞIT — kullanıcı seçecek)
Kaynak referans: Drive `17uUfgCJPmSYH-dLe-BG6v1WcJruv5ddy` ("AI Video Editor Setup", 74 sn, 720×1280). İmza: kareli kâğıt zemin (koyu vurgu sahneleri siyah kareli) · üstte seçim-kutulu kelime kelime altyazı (gri metin; anahtar kelime siyah kutu / mavi italik-serif / sarı highlight) · altta büyüyen fiş-HUD: checklist + yeşil monospace geri sayım + TOPLAM ₺0,00 + DONE · sallanan beige etiket · avatar (Kalem bust, mavi halka) · zikzak prompt fişi · macOS pencere / Finder / telefon mockup · kupon kapanış kartı · Caveat el yazısı notlar · ses kesintisiz. Pilot: `src/stil2/VID003S2.tsx` = VID_003 senaryosu (`out/VID003-Stil2.mp4`).

### §11.4 STİL 3 (kayıtlı 2026-12-02; isim kullanıcıda — kaynak referans: Drive `1xe34qgxraCP40YPmMBsecV5LCN0nJZ2l`)
Kavram: **Maskot Kalem ekranın ORTASINDA BÜYÜK — videoyu anlatan influencer/sunucu gibi**; neyden bahsediyorsa **eliyle işaret eder** (banka, belge, para, adım öğeleri). İmza: sıcak vektör stüdyo zemini (tablo+lamba+bitki+vinyet) · göğüs hizasında **tek kelime serif italik beyaz altyazı** (koyu perde ile) · altta **komut çubuğu** (`✦ Kalem Notu > /konu <sahne>|`, mono, koyu cam) · açılış başlık kartı (serif+italik) · sahne overlay'leri: banka penceresi, **gazete kağıdı efekti** (tam ekran, sarı highlight manşet), **cam toggle/checklist panelleri**, kırmızı X damgası, **spot kararması** (S3: kararır → X'te aydınlanır), para/kutlama, **telefon yorum ekranı** + "Rehberin burada" DM kartı + yoruma SİGORTA yaz (sarı highlight). Kalem elleri `L`/`R` serbest pozlanır; jestler anlatıma göre (işaret/explain/dur/kutlama/pointDown); ağız ses senkronu + blink sürekli; imza kırpılır (yalnız başlık/marka kartında). Pilot: `src/stil3/VID003S3.tsx` = VID_003 (`out/VID003-Stil3.mp4`).

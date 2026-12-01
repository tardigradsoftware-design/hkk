# AÇIK DEVRE — özgün Shorts sistemi

VID_015 için açılan, açık temalı ve yüksek enerjili görsel kimlik. Önceki YapayTU kart/robot dilinden ayrılır.

## Görsel imza
- Sıcak, açık kâğıt zemini (`#FFFDF7`); ince nokta dokusu ve düşük opaklıklı devre/çizgi motifleri.
- Büyük, siyah çerçeveli esnek paneller; yuvarlak köşeler ve sağ-alt yönde sert gölge. Katmanlar kadrajda sekerek yer değiştirir.
- Özgün “kıvılcım” maskotu: mavi yıldız-kıvılcım formu, yüzü ve kısa jest kolları. Eski Robot Tu kullanılmaz.
- Her sahnede bir ana vurgu rengi; mavi `#23B9E8`, mercan `#FF5638`, sarı `#FFD84C`, pembe `#FF78A8`, mint `#A9EED4` paletinden seçilir. Metin için koyu mürekkep `#17171B`.

## Tipografi ve altyazı
- Başlık/etiket: Unbounded 900, büyük harf, kompakt satır aralığı ve negatif tracking.
- Teknik mikro etiketler: JetBrains Mono.
- Alt-orta altyazı: bir seferde en çok iki kelime; aktif kelime sarı vurgulu, siyah konturlu ve ritmik zıplar.
- Başlık, altyazı ve önemli sayı birbirinin güvenli alanına girmez. Platform arayüzü için alt kenar boşluğu korunur.

## Hareket dili
- Her sahneye yaylı, overshoot'lu düşüş; küçük squash/stretch, dönüş ve yerleşme titremesi.
- Önemli mesajlar: comic-impact yıldız patlaması, hız çizgileri ve kısa damga vurgusu.
- Mesaj sahneleri konuşma balonu / arama arayüzü davranışıyla; CTA finali küçük konfeti/kıvılcım patlamasıyla.
- Geçişler 7–9 karelik zoom/blur darbesi; düz, doğrusal kaydırma yok.
- Her sahnede dekoratif öğeler sürüklenir, titreşir veya nefes alır; iki saniyeden uzun hareketsiz kalmaz. Hareket yoğun olsa da ana metin daima en yüksek kontrasta sahip olur.

## Ses
- Onaylı anlatım kesilmez; ses ve müzik baştan sona devam eder.
- Müzik anlatımın altında; SFX en az 12 dB düşük tutulur.
- SFX yalnızca sözcük/başlık vuruşlarına bağlanır; konuşma anlaşılabilirliği önceliklidir.

## Kaynak yaklaşımı
- Kinetik yazı, comic-burst, stamp-slam, chat-bubbles ve confetti-burst fikirleri [Opus Motion Library](https://github.com/GovinduSasanka/opus-motion-library) örneklerinden seçildi.
- Proje Remotion 4.0.294 / React 18 kullanırken kütüphane Remotion 4.0.532+ / React 19 bekliyor. Bu nedenle tam kütüphane bağımlılığı eklenmedi; VID_015'e uygun hareket dili mevcut Remotion sürümüyle özgün olarak uyarlandı.

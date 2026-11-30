# Video üretim kontrol listesi

1. **Kaynağı doğrula:** senaryo ID'sini, ses dosyasını, örnek/stil dosyasını ve Remotion composition'ı eşleştir. Ses süresini ölç; konuşmayı kesme veya uzatmak için sessizlik ekleme.
2. **Kelime zamanları:** Türkçe Whisper çıktısını kelime bazlı `startMs`/`endMs` ve confidence ile JSON'a yaz. Zamanı hece hesabıyla tahmin etme. JSON'u senaryoyla karşılaştır; transcript uyuşmazsa önce düzelt.
3. **Önce plan:** 10 sahne için başlangıç kelimesi/kare, görsel, metin ve SFX listesini kullanıcıya sun. Kod/render ancak plan onaylandıktan sonra.
4. **Uygula:** Remotion caption/animation/render yönergelerinde `.agents/skills` altındaki resmi Remotion becerilerini kullan; biçim ve süreleri tek kaynak JSON'dan al.
5. **Düşük kalite önizleme:** 540x960, 30 fps. Ses ve müzik baştan sona sürsün; her SFX seviyesi voice'a göre en az 12 dB düşük olsun.
6. **Render denetimi:** kaynak ve çıktı süresini karşılaştır; `silencedetect` ile 0.25 sn üzeri istenmeyen sessizlik ara. 2 fps kare örneklemesi yap; taşma, kesik yazı, örtüşme, yanlış sahne/kelime ve ritim kaymasını kare kare incele.
7. **Onay:** Drive'a yalnızca düşük kalite taslağı koy. Kullanıcı onayından sonra yüksek kaliteli master render et.

**Transkripsiyon aracı:** Sandbox'ta GPU/ONNX yüklemesi NuGet erişiminde kaldı. Bunun yerine NPM'den parçalı Whisper Small modelini (`.cache/whisper-model`, git dışı) kurup `faster-whisper` CPU/int8 ile kelime zamanlarını çıkar. `scripts/transcribe_words.py` kaynak metinle her kelimeyi doğrular; uyuşmazlıkta durur, tahminle devam etmez. Modeli `scripts/setup_whisper.sh` ile tekrar kur.

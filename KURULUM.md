# Video Araçları Kurulum Raporu

**Tarih:** 1 Aralık 2026 · **Dal:** `arena/0a4ea448-hkk`
Kaynak: `claudevideo-repolar-benkarsininyazilimcisiyim.pdf` (12 ücretsiz GitHub reposu)

## Durum Tablosu

| # | Araç | Durum | Not |
|---|------|-------|-----|
| 01 | yt-dlp | ✅ Kuruldu | `yt-dlp 2026.11.23`, PATH'te. Bu ortamda video siteleri ağ engelli olduğundan indirme yalnızca erişilebilir kaynaklardan çalışır |
| 02 | Whisper (OpenAI) | ✅ Kuruldu | `openai-whisper` + PyTorch 2.15 (`tools/pyenv`). ⚠️ Model ağırlıkları (openaipublic.azureedge.net) bu ortamdan indirilemiyor; transkripsiyon için model dosyası gerekir |
| 03 | FFmpeg Skill | ✅ Kuruldu | `ffmpeg-skill 4.37.3`, 42 araç `.claude/skills/ffmpeg-skill` içinde. FFmpeg n9.0.2 (libass/libvpx/libx264'lı) + ffprobe eklendi |
| 04 | Remotion | ✅ Kuruldu + Test edildi | `remotion 4.0.548`, proje: `video/remotion/`. Demo render başarıyla alındı (`video/remotion/out/demo.mp4`) |
| 05 | HyperFrames | ✅ Kuruldu + Test edildi | `hyperframes 0.10.4` CLI + 9 skill. 10 sn'lik test render'ı başarılı (19 sn'de). `HYPERFRAMES_BROWSER_PATH=/usr/local/bin/chromium` gerekli |
| 06 | Ghost Editor | ⚠️ Kısmi | Skill kuruldu, doctor temel kontrolleri geçti (ffmpeg, node, hyperframes 0.8.159 pinli, fontlar). ❌ Ses efektleri (freesound.org) ve müzik yatakları (mixkit.co) ağ engelli nedeniyle indirilemedi; animasyonlu emoji de indirilemedi (font glifi fallback çalışıyor). GEMINI_API_KEY isteğe bağlı ama önerilir (B-roll QA). Linux resmi olarak "test edilmemiş" platform |
| 07 | Claude Shorts | ✅ Kuruldu | `setup.sh` + `install.sh` çalıştı (rsync yoktu, kopyalama elle tamamlandı). Venv: `~/.video-skill` (faster-whisper, mediapipe, opencv-headless). ⚠️ Transkripsiyon model indirme (HuggingFace) ağ engelli |
| 08 | Motion Skills | ✅ Kuruldu | 19 pack'in tamamı klonlandı → 56 skill kuruldu (kinetic-typography, manim, tiktok, data-animation, webgl...) |
| 09 | Motion Graphics | ✅ Kuruldu | 6 skill (explainer x3, motion-broll, object-separation, sound-effects). ⚠️ Lisans dosyası belirsiz (NOASSERTION) |
| 10 | Motion Editor | ✅ Kuruldu | `motion-video-director` skill. ⚠️ Lisans dosyası yok — ticari kullanım öncesi kontrol edin |
| 11 | Three.js Skills | ✅ Kuruldu | 13 skill (r186 hedefli) |
| 12 | Awesome Skills | ✅ Klonlandı | 582 repoluk liste/rehber (kurulacak bir bileşeni yok) |

## Ek Kurulan Altyapı

- **FFmpeg n9.0.2** (imageio-ffmpeg, libass+libvpx+libx264'lı) → `/usr/local/bin/ffmpeg`
- **ffprobe** (static build) → `/usr/local/bin/ffprobe` (⚠️ ffmpeg ile farklı build; doctor uyarısı verir, araçlar çalışır)
- **Chromium 158** (`@sparticuz/chromium` paketinden çıkarıldı) → `/usr/local/bin/chromium` (LD_LIBRARY_PATH sarmalayıcısı ile) — Remotion ve HyperFrames render'ları bunu kullanır
- **Python ortamları:** `tools/pyenv` (yt-dlp, whisper), `~/.video-skill` (claude-shorts), `~/.venvs/media` (ghost-editor medya)
- **Skill sayısı:** `.claude/skills/` altında **86 skill** (proje bazlı kurulum)

## Ağ Kısıtları (önemli)

Bu sandbox'ta yalnızca `github.com`, `api.github.com`, `codeload.github.com`, `registry.npmjs.org`, `pypi.org`, `files.pythonhosted.org` açık. Bu yüzden:
- YouTube/platform indirmeleri (yt-dlp), Whisper/faster-whisper model ağırlıkları, Mixkit/Freesound ses varlıkları, HuggingFace → **engelli**
- Kendi video/ses/dosyalarını yükleyerek tüm araçlar tam çalışır

## Hızlı Kullanım

```bash
# Remotion (React ile video)
cd video/remotion && npx remotion studio        # önizleme
npx remotion render Demo out/demo.mp4 --browser-executable=/home/user/hkk/tools/chromium-bin/run-chromium

# HyperFrames (HTML ile video)
export HYPERFRAMES_BROWSER_PATH=/usr/local/bin/chromium
hyperframes init --non-interactive --example=blank projem && cd projem && npm run render

# İndirme / transkripsiyon
yt-dlp <url>                                     # ağ izin verirse
whisper video.mp4 --model small --language tr     # model dosyası gerekir

# FFmpeg skill araçları
python3 /home/user/hkk/.claude/skills/ffmpeg-skill/scripts/_contract.py doctor
```

## Sonraki Adımlar

1. **GEMINI_API_KEY** (ücretsiz: aistudio.google.com/apikey) → ghost-editor B-roll/ QA kontrollerini açar
2. Whisper model ağırlıkları ortama yüklendiğinde transkripsiyon açılır (tiny/base/small...)
3. ghost-editor ses/müzik kütüphanesi ağ izni gelince: `python3 .claude/skills/ghost-editor/scripts/library_restore.py`

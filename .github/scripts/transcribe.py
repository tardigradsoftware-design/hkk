import json
import os

from faster_whisper import WhisperModel

AUDIO = "video/remotion/public/ses.mp3"
OUT = "video/remotion/src/word_timing.json"
MODEL = os.environ.get("WHISPER_MODEL") or "large-v3"

print(f"model: {MODEL} (cpu/int8) - {AUDIO}")
model = WhisperModel(MODEL, device="cpu", compute_type="int8")
segments, info = model.transcribe(
    AUDIO, language="tr", word_timestamps=True, beam_size=5, vad_filter=False
)

words, segs = [], []
for s in segments:
    segs.append({"start": round(s.start, 3), "end": round(s.end, 3), "text": s.text})
    for w in s.words or []:
        words.append({"word": w.word, "start": round(w.start, 3), "end": round(w.end, 3)})

out = {
    "language": info.language,
    "duration": round(info.duration, 3),
    "text": " ".join(s["text"].strip() for s in segs),
    "segments": segs,
    "words": words,
}
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print(f"{len(words)} kelime, {len(segs)} segment -> {OUT}")

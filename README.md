# Remotion Shorts — Açık Devre

The VID_015 narration is available in three independent art directions so you can choose the one that fits. See [VIDEO_OPTIONS.md](VIDEO_OPTIONS.md) for the concepts, [STIL.md](STIL.md) for the Açık Devre style, [MOTION_REFERENCES.md](MOTION_REFERENCES.md) for motion references, and [WORKFLOW.md](WORKFLOW.md) for approval/QC rules.

```bash
npm install
bash scripts/setup_whisper.sh  # one-time local CPU Whisper setup; model stays ignored in .cache/
.venv/bin/python scripts/transcribe_words.py \
  --audio public/audio/VID_015_kisa.mp3 \
  --transcript public/audio/VID_015_script.txt \
  --output public/audio/VID_015_captions.json
npm run render                   # low-quality preview (540x960)
npm run audit                    # 2 fps contact sheets + audio/silence logs
```

Captions are word-level Whisper timestamps; the script validates them against the scenario text before emitting Remotion `Caption` JSON. You can also run `.github/workflows/whisper-transcribe.yml` manually from GitHub Actions (`workflow_dispatch`); it downloads/caches the CPU Whisper model, checks the transcription against the script, and publishes the JSON timings as a 14-day artifact. The action does not push changes back to the branch.

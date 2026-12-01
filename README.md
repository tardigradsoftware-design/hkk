# Remotion Shorts — Açık Devre

The active cut is VID_015 in the original Açık Devre style. See [STIL.md](STIL.md) for visual rules, [MOTION_REFERENCES.md](MOTION_REFERENCES.md) for the Opus Motion Library references and compatibility choice, and [WORKFLOW.md](WORKFLOW.md) for the approval and QC sequence.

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

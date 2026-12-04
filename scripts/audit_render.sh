#!/usr/bin/env bash
set -euo pipefail
VIDEO="${1:-out/VID_015_YapayTU_preview.mp4}"
FFMPEG="node_modules/@ffmpeg-installer/linux-x64/ffmpeg"
OUT="out/audit"
mkdir -p "$OUT"

# Three contact sheets: every 0.5 seconds, 15 frames per sheet at 270x480.
"$FFMPEG" -y -i "$VIDEO" -vf 'fps=2,scale=270:480,tile=3x5' -frames:v 4 "$OUT/frame-audit-%02d.jpg"
# Inspect logs for unintended long gaps and verify the mixed track has audio.
"$FFMPEG" -hide_banner -i "$VIDEO" -af 'silencedetect=noise=-42dB:d=0.25' -f null - 2> "$OUT/silence.log" || true
"$FFMPEG" -hide_banner -i "$VIDEO" -af volumedetect -f null - 2> "$OUT/volume.log" || true
printf 'Review %s/frame-audit-*.jpg, then check %s/silence.log and volume.log\n' "$OUT" "$OUT"

#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
mkdir -p .cache/whisper-parts .cache/whisper-model
if [[ -s .cache/whisper-model/model.bin ]]; then
  echo 'Whisper Small model already assembled.'
  exit 0
fi
for i in 0 1 2 3; do
  pkg="@skillninja/shortmovie-telop-model-p${i}"
  archive="$(npm pack "$pkg" --pack-destination .cache/whisper-parts --silent | tail -n 1)"
  tar -xzf ".cache/whisper-parts/$archive" -C .cache/whisper-model --strip-components=1
  mv ".cache/whisper-model/model.bin.part${i}" ".cache/whisper-model/model.bin.part${i}.ready"
done
cat .cache/whisper-model/model.bin.part{0,1,2,3}.ready > .cache/whisper-model/model.bin
sha256sum .cache/whisper-model/model.bin

#!/usr/bin/env bash
# Prepara as ferramentas do ZappSong dentro da própria pasta (nada global). Rode uma vez por ambiente: ./preparar.sh
set -euo pipefail
cd "$(dirname "$0")"
[ -e .venv ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt
npm install --silent
mkdir -p .tools/bin .tools/hf
FF=$(.venv/bin/python -c "import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())")
ln -sf "$FF" .tools/bin/ffmpeg
ok=1
node -e "require('@napi-rs/canvas')" 2>/dev/null || { echo "FALTA @napi-rs/canvas: rode 'npm install'"; ok=0; }
.venv/bin/python -c "import numpy, imageio_ffmpeg, faster_whisper" 2>/dev/null || { echo "FALTA pacote Python"; ok=0; }
for f in Inter-Variavel.ttf Sora-Variavel.ttf NotoColorEmoji.ttf; do [ -s assets/fontes/$f ] || { echo "FALTA a fonte $f"; ok=0; }; done
echo "ffmpeg: $(.tools/bin/ffmpeg -version | head -1 | cut -c1-40)"
[ $ok = 1 ] && echo "ambiente conferido: tudo presente"

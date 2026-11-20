#!/usr/bin/env bash
# Prepara as ferramentas do projeto dentro da própria pasta (nada global).
# Rode uma vez por ambiente novo: ./preparar.sh
# Baixa (só se faltar): pacotes PyPI e npm, vozes Piper (Hugging Face, rhasspy/piper-voices)
# e, no primeiro alinhamento, o modelo "small" do faster-whisper (~460 MB).
set -euo pipefail
cd "$(dirname "$0")"

[ -e .venv ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt
npm install --silent

mkdir -p .tools/bin .tools/voz .tools/hf
FF=$(.venv/bin/python -c "import imageio_ffmpeg as f; print(f.get_ffmpeg_exe())")
ln -sf "$FF" .tools/bin/ffmpeg

BASE=https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR
for VOZ in faber/medium/pt_BR-faber-medium cadu/medium/pt_BR-cadu-medium; do
  N=$(basename $VOZ)
  [ -s .tools/voz/$N.onnx ] || curl -sfL -o .tools/voz/$N.onnx $BASE/$VOZ.onnx
  [ -s .tools/voz/$N.onnx.json ] || curl -sfL -o .tools/voz/$N.onnx.json $BASE/$VOZ.onnx.json
done

ok=1
node -e "require('@napi-rs/canvas')" 2>/dev/null || { echo "FALTA @napi-rs/canvas: rode 'npm install' de novo"; ok=0; }
.venv/bin/python -c "import numpy, imageio_ffmpeg, piper, faster_whisper, onnx" 2>/dev/null || { echo "FALTA pacote Python: rode '.venv/bin/pip install -r requirements.txt'"; ok=0; }
[ -s .tools/voz/pt_BR-faber-medium.onnx ] || { echo "FALTA a voz Piper faber"; ok=0; }
[ -s assets/fontes/ArchivoBlack-Regular.ttf ] || { echo "FALTA a fonte Archivo Black"; ok=0; }
echo "ffmpeg: $(.tools/bin/ffmpeg -version | head -1 | cut -c1-40)"
[ $ok = 1 ] && echo "ambiente conferido: tudo presente"

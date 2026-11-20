#!/usr/bin/env bash
# Um comando do áudio ao vídeo conferido.
#   ./produzir.sh <episodio> <gravacao|guia> <versao>
#   ./produzir.sh ep00-piloto guia v1                 (voz-guia Piper, tempos exatos)
#   ./produzir.sh ep00-piloto entrada/voz.m4a v2      (gravação do dono: qualquer formato que o ffmpeg abra)
set -euo pipefail
cd "$(dirname "$0")"
EP=$1; VOZ=$2; VER=$3
if [ "$VOZ" = guia ]; then
  .venv/bin/python motor/voz.py guia "$EP"
else
  .venv/bin/python motor/voz.py alinhar "$EP" "$VOZ"
fi
node testes/folha_episodio.js "$EP" "$VER" 0.3
node motor/render.js "$EP" --versao "$VER"
.venv/bin/python motor/conferir.py "$EP" "$VER"

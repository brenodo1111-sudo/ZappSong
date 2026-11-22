"""Transcreve uma gravação inteira (Whisper small, palavras com tempo) e lista os trechos de voz.
Serve para conferir a gravação do dono antes do alinhamento: ordem das falas, repetições, cortes.
  .venv/bin/python testes/transcrever.py <arquivo> [saida.json]
"""
import json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'motor'))
import voz, numpy as np

arq = sys.argv[1]
tmp = os.path.join(voz.RAIZ, 'saida', 'testes'); os.makedirs(tmp, exist_ok=True)
w48 = os.path.join(tmp, 'transcrever48k.wav')
voz.para_48k(arq, w48)
x = voz.ler_wav(w48)
db = voz.db_10ms(x)
print(f'duração {len(x)/voz.SR:.1f} s · pico {db.max():.1f} dB · percentil 10 (ruído) {np.percentile(db, 10):.1f} dB')
reg = voz.regioes_de_fala(x)
print(f'{len(reg)} trechos de voz (pausas >= 0,3 s)')
segs, _ = voz.whisper().transcribe(w48, language='pt', word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
out = []
for s in segs:
    out.append({'ini': round(s.start, 2), 'fim': round(s.end, 2), 'texto': s.text.strip(), 'palavras': [(w.word.strip(), round(w.start, 2), round(w.end, 2)) for w in s.words]})
    print(f'{s.start:7.2f}–{s.end:7.2f}  {s.text.strip()}')
json.dump({'regioes': reg, 'segmentos': out}, open(sys.argv[2] if len(sys.argv) > 2 else os.path.join(tmp, 'transcricao.json'), 'w'), ensure_ascii=False, indent=1)

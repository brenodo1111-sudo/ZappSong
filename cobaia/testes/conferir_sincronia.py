# uso: .venv/bin/python testes/conferir_sincronia.py [tempos.json]   (rodar de dentro de cobaia/)
# Conferência do alinhamento: para cada palavra que vem depois de um silêncio,
# compara o início marcado com o início real da voz (subida de energia no áudio).
import json, sys, wave
import numpy as np

ep = 'episodios/' + (sys.argv[2] if len(sys.argv) > 2 else 'ep01-acordar-5h') + '/narracao/'
d = json.load(open(sys.argv[1] if len(sys.argv) > 1 else ep + 'tempos.json'))
w = wave.open(ep + 'voz48k.wav')
sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels()
x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768
if ch > 1: x = x.reshape(-1, ch).mean(1)
hop = int(sr * 0.01)
e = np.array([np.sqrt(np.mean(x[i:i + hop * 2] ** 2) + 1e-12) for i in range(0, len(x) - hop * 2, hop)])
db = 20 * np.log10(e)
limiar = np.percentile(db, 99.5) - 40  # mesmo critério de voz do alinhador (o silêncio aqui é digital)
def onset(t0, janela=0.6):
    a = max(0, int((t0 - janela) * 100)); b = min(len(db), int((t0 + janela) * 100))
    seg = db[a:b] > limiar
    # primeira subida depois de pelo menos 150 ms de silêncio
    for i in range(15, len(seg) - 8):
        # voz de verdade: pelo menos 80 ms seguidos acima do limiar (estalos de boca duram 10 a 30 ms)
        if seg[i] and not seg[i - 15:i].any() and seg[i:i + 8].all():
            return (a + i) / 100
    return None
erros = []
for L, l in d['linhas'].items():
    ps = l['palavras']
    for k, p in enumerate(ps):
        gap = p['ini'] - (ps[k - 1]['fim'] if k else l['ini'] - 1)
        if k == 0 or gap > 0.3:
            o = onset(p['ini'])
            if o is None: continue
            erros.append((L, p['p'], p['ini'], o, p['ini'] - o))
err = np.array([abs(e_[4]) for e_ in erros])
print(f'palavras depois de pausa: {len(erros)}; erro médio {err.mean()*1000:.0f} ms; mediana {np.median(err)*1000:.0f} ms; >150 ms: {(err > 0.15).sum()}')
for e_ in erros:
    if abs(e_[4]) > 0.15: print(f'  {e_[0]} "{e_[1]}" marcado {e_[2]:.2f} voz {e_[3]:.2f} ({e_[4]*1000:+.0f} ms)')

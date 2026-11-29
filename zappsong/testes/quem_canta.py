# quem canta cada linha (episódios em dueto, modo D):  .venv/bin/python testes/quem_canta.py ep07
# altura mediana da voz (autocorrelação em quadros de 40 ms, 80–500 Hz) em cada linha cantada,
# comparada com a voz pedida na ficha ([... Male Vocal ...] / [... Female Vocal ...]). Só uma conferência grosseira:
# a base (cavaquinho, violão) também tem altura, então vale a diferença entre as linhas, não o número exato.
import json, re, subprocess, sys, numpy as np
EP = sys.argv[1]
FF = '.tools/bin/ffmpeg'
r = subprocess.run([FF, '-v', 'error', '-i', f'saida/{EP}/musica.wav', '-ac', '1', '-ar', '16000', '-af', 'highpass=f=90,lowpass=f=1200', '-f', 'f32le', '-'], capture_output=True)
x = np.frombuffer(r.stdout, dtype=np.float32); SR = 16000
d = json.load(open(f'musicas/{EP}/musica.json'))
voz, pedida = None, {}
for ln in open(f'musicas/{EP}/letra_cantada.txt', encoding='utf-8'):
    ln = ln.strip()
    m = re.match(r'\[.*?(Male|Female) Vocal', ln)
    if m: voz = 'vô' if m.group(1) == 'Male' else 'Duda'; continue
    if ln and not ln.startswith('['): pedida.setdefault(ln, voz)
def f0(seg):
    N = int(0.04 * SR); out = []
    for i in range(0, len(seg) - N, N // 2):
        q = seg[i:i + N] * np.hanning(N)
        if np.sqrt(np.mean(q ** 2)) < 0.01: continue
        c = np.fft.irfft(np.abs(np.fft.rfft(q, 2 * N)) ** 2)[:N]
        lo, hi = SR // 500, SR // 80
        k = lo + int(np.argmax(c[lo:hi]))
        if c[k] > 0.4 * c[0]: out.append(SR / k)
    return np.median(out) if out else float('nan')
erros = 0
for L in d['letra']:
    hz = f0(x[int(L['ini'] * SR):int(L['fim'] * SR)])
    p = pedida.get(L['linha'], '?'); ouvida = 'vô' if hz < 190 else 'Duda'
    ok = p == ouvida or p == '?'
    erros += not ok
    print(f"{L['ini']:6.1f} s  {hz:5.0f} Hz  pedida {p:4s}  ouvida {ouvida:4s}  {'ok' if ok else 'CONFERIR'}  {L['linha']}")
print('linhas a conferir:', erros)

# linhas na dúvida: quanto do tempo a voz fica na faixa dele (< 190 Hz) e na dela (> 230 Hz)
def faixas(seg):
    N = int(0.04 * SR); out = []
    for i in range(0, len(seg) - N, N // 2):
        q = seg[i:i + N] * np.hanning(N)
        if np.sqrt(np.mean(q ** 2)) < 0.01: continue
        c = np.fft.irfft(np.abs(np.fft.rfft(q, 2 * N)) ** 2)[:N]
        lo, hi = SR // 500, SR // 80
        k = lo + int(np.argmax(c[lo:hi]))
        if c[k] > 0.4 * c[0]: out.append(SR / k)
    a = np.array(out); return (a < 190).mean(), (a > 230).mean(), len(a)
print()
for L in d['letra']:
    if 188 < f0(x[int(L['ini'] * SR):int(L['fim'] * SR)]) < 215:
        b, a, n = faixas(x[int(L['ini'] * SR):int(L['fim'] * SR)])
        print(f"{L['ini']:6.1f} s  grave {b:4.0%}  agudo {a:4.0%}  ({n} quadros)  {L['linha']}")

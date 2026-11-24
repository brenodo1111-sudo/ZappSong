# Compara cadeias de equalização da voz em terços de oitava e mede a sibilância ("s").
# Foi assim que a EQ do episódio 2 (cadeia "A") foi escolhida, em 24/11/2026.
#   .venv/bin/python testes/eq_teste.py [episodios/<ep>/narracao/voz48k.wav]
# Saída: para cada cadeia, o nível de cada banda (dB relativo à banda mais forte) e o "s" (p99 de 5-10 kHz)
# em relação ao nível mediano da fala. Para testar outra cadeia, acrescente uma linha em CAD.
# (Estava em saida/testes/, que não vai para o git; copiado para testes/ na auditoria do Arquivo Mestre.)
import os, sys, subprocess
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'motor'))
import voz

V = sys.argv[1] if len(sys.argv) > 1 else 'episodios/ep02-21-dias/narracao/voz48k.wav'
CAD = {
    'original': 'anull',
    'v7(ep01)': 'highpass=f=80:p=2,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3000:t=q:w=0.9:g=2,highshelf=f=8500:g=1,deesser=i=0.15:m=0.5:f=0.5',
    'A': 'highpass=f=75:p=2,equalizer=f=170:t=q:w=0.8:g=-2.5,equalizer=f=1300:t=q:w=0.8:g=2.5,equalizer=f=3200:t=q:w=1:g=1.5,deesser=i=0.12:m=0.5:f=0.5',
    'B': 'highpass=f=75:p=2,equalizer=f=180:t=q:w=0.7:g=-3,equalizer=f=1100:t=q:w=0.7:g=2,equalizer=f=2800:t=q:w=0.9:g=2.5,deesser=i=0.15:m=0.5:f=0.5',
}
cs = [100, 160, 250, 400, 630, 1000, 1600, 2500, 4000, 6300, 10000]


def terco(x):
    n = 1 << 14; acc = np.zeros(n // 2 + 1)
    for i in range(0, len(x) - n, n // 2): acc += np.abs(np.fft.rfft(x[i:i + n] * np.hanning(n))) ** 2
    f = np.fft.rfftfreq(n, 1 / 48000)
    v = [10 * np.log10(acc[(f >= c / 2 ** (1 / 6)) & (f < c * 2 ** (1 / 6))].sum() + 1e-20) for c in cs]
    m = max(v); return [round(a - m) for a in v]


for k, af in CAD.items():
    r = subprocess.run([voz.FF, '-v', 'error', '-i', V, '-af', af, '-f', 'f32le', '-ac', '1', '-ar', '48000', '-'], capture_output=True)
    x = np.frombuffer(r.stdout, np.float32)
    # sibilância: 99º percentil da energia 5-10k em janelas de 20 ms, relativa ao nível médio da fala
    w = 960; S = []; E = []
    for i in range(0, len(x) - w, w):
        s = x[i:i + w]; F = np.abs(np.fft.rfft(s * np.hanning(w))) ** 2; f = np.fft.rfftfreq(w, 1 / 48000); t = F.sum()
        if 10 * np.log10(t + 1e-12) > -15: S.append(10 * np.log10(F[(f > 5000) & (f < 10000)].sum() + 1e-12)); E.append(10 * np.log10(t))
    print(f'{k:10s}', ' '.join(f'{c}:{v}' for c, v in zip(cs, terco(x))), '| "s" p99 vs fala p50: %.1f dB' % (np.percentile(S, 99) - np.percentile(E, 50)))

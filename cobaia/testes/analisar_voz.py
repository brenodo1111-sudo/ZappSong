# Diagnóstico de uma gravação de narração (antes de decidir qualquer tratamento).
#   .venv/bin/python testes/analisar_voz.py <arquivo> [arquivo2 ...]
# Mede: nível (LUFS), pico, ruído nas pausas, se as pausas são silêncio digital (gate/redutor do app),
# equilíbrio de graves/médios/agudos, sibilância (5-9 kHz) e "estalos" (picos curtos muito acima da fala).
import json, os, subprocess, sys
import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FF = os.path.join(RAIZ, '.tools/bin/ffmpeg')
SR = 48000


def ler(caminho):
    r = subprocess.run([FF, '-v', 'error', '-i', caminho, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32)


def lufs(caminho):
    r = subprocess.run([FF, '-hide_banner', '-i', caminho, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rfind('Summary'):]
    get = lambda chave: float(s.split(chave)[1].split()[0])
    return get('I:'), get('LRA:'), get('Peak:')


def bandas(x, sr=SR):
    n = 1 << 15
    hop = n // 2
    win = np.hanning(n)
    acc = np.zeros(n // 2 + 1)
    for i in range(0, len(x) - n, hop):
        acc += np.abs(np.fft.rfft(x[i:i + n] * win)) ** 2
    f = np.fft.rfftfreq(n, 1 / sr)
    tot = acc.sum()
    def b(a, z): return 10 * np.log10(acc[(f >= a) & (f < z)].sum() / tot + 1e-20)
    return {'<80 Hz (ronco)': b(20, 80), '80-250 (corpo)': b(80, 250), '250-500 (abafado)': b(250, 500), '500-2k (fala)': b(500, 2000),
            '2-5k (clareza)': b(2000, 5000), '5-9k (sibilância)': b(5000, 9000), '>9k (ar)': b(9000, 20000)}


def main(caminho):
    x = ler(caminho)
    hop = SR // 100
    nq = len(x) // hop
    rms = np.sqrt(np.mean(x[:nq * hop].reshape(nq, hop) ** 2, axis=1) + 1e-15)
    db = 20 * np.log10(rms)
    voz = db > np.percentile(db, 99.5) - 40
    I, LRA, pico = lufs(caminho)
    pausas = db[~voz]
    zero = np.mean(pausas < -100) if len(pausas) else 0
    ruido = np.percentile(pausas[pausas > -100], 50) if np.any(pausas > -100) else -120
    fala = db[voz]
    # estalos: blocos de 10 ms mais de 14 dB acima da mediana da fala vizinha (0,5 s)
    est = 0
    for i in np.where(voz)[0]:
        a, z = max(0, i - 25), min(nq, i + 25)
        if db[i] > np.median(db[a:z][voz[a:z]]) + 14:
            est += 1
    print(f'== {os.path.basename(caminho)}')
    print(f'  duração {len(x)/SR:.1f} s · {I:.1f} LUFS · LRA {LRA:.1f} LU · pico {pico:.1f} dBTP')
    print(f'  fala: mediana {np.median(fala):.1f} dB, 10%-90%: {np.percentile(fala,10):.1f} a {np.percentile(fala,90):.1f} dB')
    print(f'  pausas: {100*zero:.0f}% silêncio digital (o app cortou o ruído); ruído no resto: {ruido:.1f} dB · relação fala/ruído {np.median(fala)-ruido:.0f} dB')
    print(f'  estalos (picos curtos +14 dB): {est}')
    for k, v in bandas(x[np.repeat(voz, hop)[:len(x)] if len(x) >= nq * hop else slice(None)] if False else x).items():
        print(f'  {k:20s} {v:6.1f} dB')


for c in sys.argv[1:]:
    main(c)

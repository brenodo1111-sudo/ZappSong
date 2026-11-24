# Mede cada efeito sonoro contra a voz, separados (ep02 em diante).
# O conferir.py mede o mix pronto; quando o efeito toca por baixo da fala, a medida mistura os dois.
# Aqui a voz e os efeitos são gravados separados, com o MESMO ganho do master:
#   G=$(grep -o 'ganho [-0-9.]* dB' log | ...)   (o render imprime "master: ganho X dB")
#   PARTE=voz     GANHO=X node motor/render.js <ep> --versao <v>s --so-som
#   PARTE=efeitos GANHO=X node motor/render.js <ep> --versao <v>s --so-som
#   .venv/bin/python testes/medir_efeitos.py <ep> <v>      (lê eventos_<v>.json e os dois wav <v>s_*)
# Para cada efeito com nome: nível no celular (300 Hz-7 kHz) relativo à voz, e se a voz estava falando.
# Regra do canal: por baixo da voz, efeito de detalhe <= -15 dB, de ação <= -8 dB; sozinho, de -2 a -10 dB.
import json, os, subprocess, sys
import numpy as np
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FF = os.path.join(RAIZ, '.tools/bin/ffmpeg')
ep, v = sys.argv[1], sys.argv[2]
S = os.path.join(RAIZ, 'saida', ep)
SR = 16000


def ler(p, celular=True):
    af = 'highpass=f=300,lowpass=f=7000' if celular else 'anull'
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-af', af, '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32)


voz, fx = ler(os.path.join(S, f'{ep}_{v}s_voz.wav')), ler(os.path.join(S, f'{ep}_{v}s_efeitos.wav'))
h = SR // 20  # 50 ms
def rms_db(x, a, b):
    s = x[max(0, int(a * SR)):max(int(a * SR) + 1, int(b * SR))]
    return 10 * np.log10(np.mean(s ** 2) + 1e-14)
nb = len(voz) // h
vb = np.array([10 * np.log10(np.mean(voz[i * h:(i + 1) * h] ** 2) + 1e-14) for i in range(nb)])
ref = np.median(vb[vb > vb.max() - 35])
print(f'voz no celular: mediana {ref:.1f} dB (referência 0)')
ev = json.load(open(os.path.join(S, f'eventos_{v}.json')))
linhas = []
for e in ev:
    if not e['nome'] or e['nome'].startswith('voz ') or e['dur'] > 8:
        continue
    a, d = e['t'], min(max(e['dur'], 0.08), 0.6)
    # pico de curto prazo do efeito (janelas de 50 ms) dentro do evento
    segs = [rms_db(fx, a + k * 0.05, a + (k + 1) * 0.05) for k in range(max(1, int(d / 0.05)))]
    nivel = max(segs) - ref
    falando = np.max(vb[int(a * 20):int((a + d) * 20) + 1]) > ref - 12 if int(a * 20) < nb else False
    linhas.append((e['t'], e['nome'], e.get('funcao', ''), nivel, falando))
for t, nome, fn, nv, fal in sorted(linhas):
    alerta = ''
    if fal and fn in ('detalhe', 'espaço', 'tempo') and nv > -15: alerta = '  << alto para detalhe sob a voz'
    elif fal and nv > -8: alerta = '  << compete com a voz'
    print(f'{t:7.2f} s  {nv:+6.1f} dB  {"[sob a voz]" if fal else "[sozinho]  "}  {fn:15s} {nome}{alerta}')

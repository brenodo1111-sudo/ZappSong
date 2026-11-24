# Confere uma narração entregue em arquivos separados, uma fala por arquivo (ep02 em diante).
#   .venv/bin/python testes/analisar_falas.py <ep> <pasta> [saida.json]
# Para cada Lnn: duração, silêncio no início e no fim, pausas internas, nível (LUFS), pico, ruído de fundo,
# respirações prováveis, e o que o reconhecedor ouve SEM dica do texto (para não "ouvir o que espera"),
# comparado com o texto do falas.json. No fim, as bandas de frequência da narração inteira.
import json, os, subprocess, sys, difflib
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'motor'))
import voz

ep, pasta = sys.argv[1], sys.argv[2]
falas = json.load(open(os.path.join(voz.RAIZ, 'episodios', ep, 'falas.json')))
SR = voz.SR


def ler(caminho):
    r = subprocess.run([voz.FF, '-v', 'error', '-i', caminho, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, dtype=np.float32).copy()


def lufs(x):
    p = os.path.join(voz.RAIZ, 'saida', 'testes', '_l.wav'); voz.gravar_wav(p, x)
    r = subprocess.run([voz.FF, '-hide_banner', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = r[r.rfind('Summary'):]
    return float(s.split('I:')[1].split()[0]), float(s.split('Peak:')[1].split()[0])


def toks(t):
    out = []
    for w in t.split():
        out += [voz.norm(p) for p in voz.expandir(w)]
    return [w for w in out if w]


res, tudo = [], []
for f in falas:
    n = int(f['id'][1:])
    arq = os.path.join(pasta, f'L{n:02d}.mp3')
    x = ler(arq)
    db = voz.db_10ms(x)
    regs = voz.regioes_de_fala(x, junta=0.12, minimo=0.05)
    ini, fim = (regs[0][0], regs[-1][1]) if regs else (0, 0)
    pausas = [round(regs[i + 1][0] - regs[i][1], 2) for i in range(len(regs) - 1) if regs[i + 1][0] - regs[i][1] > 0.12]
    fala_db = db[db > np.percentile(db, 99.5) - 40]
    silencio = db[db <= np.percentile(db, 99.5) - 40]
    ruido = float(np.median(silencio[silencio > -110])) if np.any(silencio > -110) else -120
    # respiração provável: trecho curto (0,12 a 0,6 s) com energia baixa (15 a 30 dB abaixo da fala) antes da primeira palavra ou numa pausa
    resp = []
    for a, b in ([(0, ini)] + [(regs[i][1], regs[i + 1][0]) for i in range(len(regs) - 1)]):
        seg = db[int(a * 100):int(b * 100)]
        if len(seg) > 10:
            on = seg > np.median(fala_db) - 30
            if on.sum() >= 12: resp.append(round(a + np.argmax(on) / 100, 2))
    I, pk = lufs(x)
    ouvido = voz.transcrever_trecho(x, ini, fim, '')
    a, b = toks(f['texto']), [w for w, _, _ in ouvido]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    taxa = sum(m.size for m in sm.get_matching_blocks()) / max(1, len(a))
    dif = [f"{' '.join(a[i1:i2])} -> {' '.join(b[j1:j2])}" for op, i1, i2, j1, j2 in sm.get_opcodes() if op != 'equal']
    r = {'id': f['id'], 'dur': round(len(x) / SR, 2), 'voz': [round(ini, 2), round(fim, 2)], 'cauda_ini': round(ini, 2), 'cauda_fim': round(len(x) / SR - fim, 2),
         'pausas': pausas, 'lufs': I, 'pico': pk, 'ruido': round(ruido, 1), 'resp': resp, 'casa': round(taxa, 3), 'ouvido': ' '.join(b), 'dif': dif}
    res.append(r); tudo.append(x[int(ini * SR):int(fim * SR)])
    print(f"{r['id']:4s} {r['dur']:5.2f}s voz {r['voz'][0]:.2f}-{r['voz'][1]:.2f} ({r['cauda_ini']:.2f}/{r['cauda_fim']:.2f}) {I:6.1f} LUFS pico {pk:5.1f} ruído {r['ruido']:6.1f} "
          f"pausas {pausas} resp {resp} casa {100 * taxa:3.0f}% {'| ' + '; '.join(dif) if dif else ''}")
    sys.stdout.flush()
x = np.concatenate(tudo)
voz.gravar_wav(os.path.join(voz.RAIZ, 'saida', 'testes', 'falas_juntas.wav'), x)
if len(sys.argv) > 3: json.dump(res, open(sys.argv[3], 'w'), ensure_ascii=False, indent=1)

"""Mede o alinhamento de gravação (voz.py alinhar) contra uma referência exata.

Sintetiza as falas com Piper (que informa o início de cada palavra), junta com pausas de tamanho
variado, codifica em AAC como um áudio de celular e passa pelo mesmo voz.alinhar usado na
gravação real. Não toca nos arquivos do episódio: trabalha numa cópia em saida/testes/.

  .venv/bin/python testes/teste_alinhamento.py <falas.json> [-v]
"""
import json, os, shutil, subprocess, sys, wave, io, contextlib
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'motor'))
import voz

falas_arq = sys.argv[1]
falas = json.load(open(falas_arq))
EP = '_teste_alinhamento'
pasta = os.path.join(voz.RAIZ, 'episodios', EP)
os.makedirs(pasta, exist_ok=True)
shutil.copy(falas_arq, os.path.join(pasta, 'falas.json'))
tmp = os.path.join(voz.RAIZ, 'saida', 'testes'); os.makedirs(tmp, exist_ok=True)


def montar(modelo, lentidao, pausas):
    partes, verdade, t, sr = [], [], 0.7, None
    for i, f in enumerate(falas):
        y, inicios, _, sr = voz.sintetizar(f['texto'], lentidao, modelo)
        if not partes:
            partes.append(np.zeros(int(0.7 * sr), np.int16))
        verdade += [(f['id'], p, t + s / sr) for p, s in zip(f['texto'].split(), inicios)]
        pz = pausas[i % len(pausas)]
        partes += [y, np.zeros(int(pz * sr), np.int16)]
        t += len(y) / sr + pz
    w0 = os.path.join(tmp, 'alinh.wav')
    with wave.open(w0, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(np.concatenate(partes).tobytes())
    m4a = os.path.join(tmp, 'alinh.m4a')
    subprocess.run([voz.FF, '-v', 'error', '-y', '-i', w0, '-c:a', 'aac', '-b:a', '96k', m4a], check=True)
    return m4a, verdade


try:
    for modelo, lent, pausas in [('pt_BR-cadu-medium.onnx', 1.0, [0.5, 0.8, 0.45]), ('pt_BR-faber-medium.onnx', 1.25, [0.7, 1.1]), ('pt_BR-cadu-medium.onnx', 1.4, [1.5, 0.9]), ('pt_BR-faber-medium.onnx', 1.0, [0.12, 0.2, 0.9])]:
        arq, verdade = montar(modelo, lent, pausas)
        with contextlib.redirect_stdout(io.StringIO()):
            voz.alinhar(EP, arq)
        tj = json.load(open(os.path.join(pasta, 'narracao', 'tempos.json')))
        est = [p['ini'] for l in tj['linhas'].values() for p in l['palavras']]
        err = np.array([abs(e - r[2]) for e, r in zip(est, verdade)])
        print(f'{modelo} · lentidão {lent}: média {1000*err.mean():4.0f} ms · mediana {1000*np.median(err):4.0f} ms · '
              f'máx {1000*err.max():4.0f} ms · até 42 ms (1 quadro): {np.mean(err <= 0.042):4.0%} · até 84 ms: {np.mean(err <= 0.084):4.0%}')
        if '-v' in sys.argv:
            for e, r in zip(est, verdade):
                if abs(e - r[2]) > 0.084: print(f'    {r[0]} {r[1]:14s} real {r[2]:7.3f} medido {e:7.3f} erro {1000*(e-r[2]):+5.0f} ms')
finally:
    shutil.rmtree(pasta, ignore_errors=True)

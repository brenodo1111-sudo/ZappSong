#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
TESTE DE FIDELIDADE: o projeto restaurado produz o mesmo episódio que o dono aprovou?

    python3 teste_fidelidade.py <pasta cobaia/ restaurada> [--thumbs]

Precisa do ambiente pronto (./preparar.sh já rodado dentro de cobaia/). O teste:
  1. renderiza 14 quadros do ep02 e 4 do ep01 e compara o SHA-256 com o do repositório original;
  2. refaz o som inteiro do ep02 (--so-som, ~30 s) e compara com o master do vídeo aprovado;
  3. compara a legenda .srt do ep02;
  4. (com --thumbs) refaz as thumbnails do ep02 e compara.

Se um quadro der SHA-256 diferente (outra máquina, outra versão do Skia), o teste mede a semelhança
(PSNR) entre o quadro novo e o mesmo instante da cópia 720p aprovada. Acima de 30 dB, a imagem é a mesma
(as diferenças são de arredondamento); abaixo disso, algo mudou de verdade.
O som não depende da placa de vídeo: ele precisa sair idêntico.
"""
import hashlib
import json
import os
import re
import subprocess
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))


def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''):
            h.update(b)
    return h.hexdigest()


def psnr(ff, png, video, t):
    r = subprocess.run([ff, '-v', 'info', '-i', png, '-ss', str(t), '-i', video, '-frames:v', '1',
                        '-lavfi', '[0:v]scale=1280:720,format=yuv420p[a];[1:v]format=yuv420p[b];[a][b]psnr', '-f', 'null', '-'],
                       capture_output=True, text=True)
    m = re.search(r'average:([0-9.]+|inf)', r.stderr)
    return float('inf') if m and m.group(1) == 'inf' else (float(m.group(1)) if m else None)


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    cob = os.path.abspath(sys.argv[1])
    esp = json.load(open(os.path.join(AQUI, 'fidelidade_esperada.json'), encoding='utf-8'))
    ff = os.path.join(cob, '.tools/bin/ffmpeg')
    ok_total, linhas = True, []
    for ep, e in esp['episodios'].items():
        ts = list(e['quadros'])
        subprocess.run(['node', 'motor/render.js', ep, '--versao', 'fidelidade', '--quadros', ','.join(ts)], cwd=cob, check=True, capture_output=True)
        iguais, parecidos, ruins = 0, [], []
        for t in ts:
            png = os.path.join(cob, 'saida', ep, 'quadro_fidelidade_%.2f.png' % float(t))
            if sha(png) == e['quadros'][t]:
                iguais += 1
                continue
            v = psnr(ff, png, os.path.join(cob, e['video_720p']), float(t))
            (parecidos if v and v >= 30 else ruins).append('%ss (PSNR %s dB)' % (t, 'inf' if v == float('inf') else round(v, 1) if v else '?'))
        linhas.append('%s · quadros: %d de %d idênticos%s%s' % (ep, iguais, len(ts), ('; parecidos: ' + ', '.join(parecidos)) if parecidos else '',
                                                             ('; DIFERENTES: ' + ', '.join(ruins)) if ruins else ''))
        ok_total &= not ruins
        if 'som_wav' in e:
            subprocess.run(['node', 'motor/render.js', ep, '--versao', 'fidelidade', '--so-som'], cwd=cob, check=True, capture_output=True)
            w = sha(os.path.join(cob, 'saida', ep, '%s_fidelidade.wav' % ep))
            s = sha(os.path.join(cob, 'saida', ep, '%s_fidelidade.srt' % ep))
            linhas.append('%s · som: %s · legenda: %s' % (ep, 'IDÊNTICO ao aprovado' if w == e['som_wav'] else 'DIFERENTE (%s)' % w[:16],
                                                          'idêntica' if s == e['legenda_srt'] else 'DIFERENTE'))
            ok_total &= w == e['som_wav'] and s == e['legenda_srt']
    if '--thumbs' in sys.argv:
        subprocess.run(['node', 'canal/thumbs_ep02.js'], cwd=cob, check=True, capture_output=True)
        iguais = sum(sha(os.path.join(cob, p)) == h for p, h in esp['thumbnails'].items())
        linhas.append('thumbnails do ep02: %d de %d idênticas' % (iguais, len(esp['thumbnails'])))
    for l in linhas:
        print(l)
    print('FIDELIDADE CONFERIDA' if ok_total else 'HÁ DIFERENÇAS (veja acima)')
    return 0 if ok_total else 1


if __name__ == '__main__':
    sys.exit(main())

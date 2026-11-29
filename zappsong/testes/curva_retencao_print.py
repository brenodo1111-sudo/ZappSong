#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
CURVA DE RETENÇÃO a partir do print do YouTube Studio (29/11/2026).

    .venv/bin/python testes/curva_retencao_print.py <print.png> <duracao_s> <saida.csv> [--confere 5=98.6,10=62.6]

O Studio não exporta a curva de retenção de um Short em CSV, só mostra o gráfico. Este script lê a linha azul do
gráfico ("Modo avançado → Retenção de público") e devolve a retenção segundo a segundo.

Calibração: print de 1366×768 do Chrome, com o gráfico na posição do print 117 de 29/11/2026
(0:00 em x = 351, fim do vídeo em x = 1279; 0 % em y = 637 e 120 % em y = 483). Se o print vier de outro tamanho
ou com outro zoom, os números saem errados: passe --eixos x0,x1,y0,y120 com as posições lidas no print.
Use --confere com valores que o Studio mostra ao passar o mouse para medir o erro (no ep01 ficou abaixo de 0,6 ponto).
O fim do eixo é o fim do arquivo enviado (no ep01, 41,0 s, mesmo com o Studio escrevendo 0:42).
"""
import os
import subprocess
import sys

import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def ler_png(caminho):
    r = subprocess.run([ffmpeg(), '-v', 'error', '-i', caminho, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
                       capture_output=True, check=True)
    p = subprocess.run([ffmpeg(), '-i', caminho], capture_output=True, text=True).stderr
    import re
    w, h = map(int, re.search(r'rgba?\w*.*?, (\d+)x(\d+)', p).groups())
    return np.frombuffer(r.stdout, np.uint8).reshape(h, w, 3).astype(int)


def opcao(nome, padrao=None):
    return sys.argv[sys.argv.index(nome) + 1] if nome in sys.argv else padrao


def main():
    a = [x for i, x in enumerate(sys.argv[1:], 1) if not x.startswith('--') and not sys.argv[i - 1].startswith('--')]
    if len(a) < 3: print(__doc__); return 2
    im = ler_png(a[0]); dur = float(a[1])
    x0, x1, y0, y120 = map(float, opcao('--eixos', '351,1279,637,483').split(','))
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    azul = (b > 180) & (r < 120) & (b - r > 90)   # a linha da curva (o resto do gráfico é cinza)
    X, R = [], []
    for x in range(int(x0) + 1, int(x1) + 2):
        ys = np.nonzero(azul[int(y120) - 13:int(y0) + 8, x])[0]
        if len(ys): X.append(x); R.append((y0 - (ys.mean() + y120 - 13)) / (y0 - y120) * 120)
    if len(X) < (x1 - x0) * 0.9: raise SystemExit(f'achei a curva em só {len(X)} colunas: o print não bate com a calibração (use --eixos)')
    t = (np.array(X) - x0) / (x1 - x0) * dur; R = np.array(R)
    linhas = ['segundo,retencao_pct']
    for s in range(int(np.floor(dur)) + 1):
        v = R[-1] if s >= t[-1] else float(np.interp(s, t, R))
        linhas.append(f'{s},{v:.1f}')
    os.makedirs(os.path.dirname(os.path.abspath(a[2])), exist_ok=True)
    open(a[2], 'w', encoding='utf-8').write('\n'.join(linhas) + '\n')
    print(f'{a[2]}: {len(linhas) - 1} segundos, início {R[0]:.1f} %, fim {R[-1]:.1f} %')
    if opcao('--confere'):
        erros = []
        for par in opcao('--confere').split(','):
            s, v = map(float, par.split('='))
            lido = float(np.interp(s, t, R)); erros.append(abs(lido - v))
            print(f'  {s:g} s: Studio {v:.1f} %, lido {lido:.1f} %')
        print(f'  maior erro: {max(erros):.1f} ponto')


if __name__ == '__main__':
    sys.exit(main())

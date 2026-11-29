#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
LEGENDAS DO SHORT (.srt), cortadas da legenda do vídeo longo (25/11/2026).

    .venv/bin/python testes/legendas_short.py <ep>          # ex.: ep01
    .venv/bin/python testes/legendas_short.py todos

Lê entregas/<ep>/<ep>_legendas_letra.srt (a legenda aprovada do longo, presa ao canto) e a janela do Short em
episodios/shorts.json. O Short começa no instante MUS + musica_de do longo (o mesmo corte do áudio em motor/vertical.js),
então cada legenda é deslocada por esse valor e cortada nos limites do Short. Sai entregas/<ep>/<ep>_short_legendas_letra.srt.
Uma legenda que fica com menos de 0,4 s depois do corte é descartada. Nada termina depois de (duração − 0,5 s),
porque o Short v1/v2 escurece no último meio segundo. No short_v3 (modo "loop" em shorts.json, ep04 em diante) não há
escurecimento: o limite é a própria duração (29/11/2026).
"""
import json
import os
import re
import subprocess
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TS = re.compile(r'(\d+):(\d+):(\d+),(\d+)')


def seg(t):
    h, m, s, ms = map(int, TS.match(t).groups()); return h * 3600 + m * 60 + s + ms / 1000


def ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'


def mus(ep):
    r = subprocess.run(['node', '-e', f"process.stdout.write(String(require('./episodios/{ep}/episodio.js').MUS))"],
                       cwd=RAIZ, capture_output=True, text=True, check=True)
    return float(r.stdout.strip().splitlines()[-1])


def um(ep):
    j = json.load(open(os.path.join(RAIZ, 'episodios/shorts.json'), encoding='utf-8'))[ep]
    de = mus(ep) + j['musica_de']; dur = j['musica_ate'] - j['musica_de']
    teto = dur if j.get('modo') == 'loop' else dur - 0.5   # v1/v2: o último meio segundo escurece
    blocos = open(os.path.join(RAIZ, f'entregas/{ep}/{ep}_legendas_letra.srt'), encoding='utf-8').read().strip().split('\n\n')
    out = []
    for b in blocos:
        l = b.strip().split('\n'); a, z = [x.strip() for x in l[1].split('-->')]
        ini, fim = max(0.0, seg(a) - de), min(teto, seg(z) - de)
        if fim - ini < 0.4: continue
        out.append(f'{len(out) + 1}\n{ts(ini)} --> {ts(fim)}\n' + '\n'.join(l[2:]) + '\n')
    saida = os.path.join(RAIZ, f'entregas/{ep}/{ep}_short_legendas_letra.srt')
    open(saida, 'w', encoding='utf-8').write('\n'.join(out))
    print(f'{os.path.relpath(saida, RAIZ)}: {len(out)} legendas, Short de {dur:.1f} s (corte em {de:.2f} s do longo)')


if __name__ == '__main__':
    if len(sys.argv) < 2: print(__doc__); sys.exit(2)
    for ep in (['ep01', 'ep02', 'ep03', 'ep04', 'ep05'] if sys.argv[1] == 'todos' else [sys.argv[1]]): um(ep)

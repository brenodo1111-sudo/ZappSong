#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
LEGENDAS DA LETRA (.srt) para o YouTube, a partir da letra alinhada no canto (25/11/2026).

    .venv/bin/python testes/legendas_letra.py <musica.json> <deslocamento_em_s> <saida.srt> [--inicio-1a-linha 15.1]

Cada linha cantada vira uma legenda "♪ linha ♪", do início dela até o começo da seguinte (ou o fim dela + 0,6 s).
O deslocamento é o instante em que a música começa no vídeo (ep01 v2: 6,55). As mensagens da conversa não entram:
elas já estão escritas na tela.
"""
import json
import sys


def ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'


def main():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    if len(a) < 3: print(__doc__); return 2
    letra = json.load(open(a[0], encoding='utf-8'))['letra']
    d = float(a[1]); ini1 = float(sys.argv[sys.argv.index('--inicio-1a-linha') + 1]) if '--inicio-1a-linha' in sys.argv else None
    linhas = []
    for i, l in enumerate(letra):
        ini = l['ini'] if not (i == 0 and ini1 is not None) else ini1
        if ini is None or l['fim'] is None: raise SystemExit(f'linha sem tempo: "{l["linha"]}" (use --inicio-1a-linha se for a 1ª)')
        linhas.append([ini, l['fim'], l['linha']])
    out = []
    for i, (ini, fim, txt) in enumerate(linhas):
        prox = linhas[i + 1][0] if i + 1 < len(linhas) else fim + 2
        f = min(prox - 0.05, max(fim + 0.6, ini + 1.2))
        out.append(f'{i + 1}\n{ts(ini + d)} --> {ts(f + d)}\n♪ {txt} ♪\n')
    open(a[2], 'w', encoding='utf-8').write('\n'.join(out))
    print(f'{a[2]}: {len(out)} legendas, de {ts(linhas[0][0] + d)} a {ts(linhas[-1][1] + d)}')


if __name__ == '__main__':
    sys.exit(main())

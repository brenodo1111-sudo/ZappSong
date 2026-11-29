#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
JUNTA AS PARTES de uma música que o dono precisou cortar para caber no GitHub (24/11/2026, ep01).

    .venv/bin/python testes/juntar_partes.py <saida.wav> <parte_01.wav> <parte_02.wav> [...]

O LosslessCut repete um pedacinho no corte: no ep01, os últimos 34,5 ms (1654 amostras) da parte 1 eram iguais ao começo
da parte 2. Juntar direto deixaria a música 34 ms mais longa e com um "soluço". Aqui, para cada junção, procura o começo da
parte seguinte no fim da anterior (até 200 ms) e só junta depois de achar uma igualdade EXATA (amostra por amostra).
Se não achar, para com erro em vez de juntar errado. No fim, confere o salto na junção.
"""
import sys
import wave

import numpy as np


def ler(p):
    with wave.open(p) as w:
        fmt = (w.getnchannels(), w.getsampwidth(), w.getframerate())
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, fmt[0])
    return x, fmt


def main():
    if len(sys.argv) < 4:
        print(__doc__); return 2
    saida, partes = sys.argv[1], sys.argv[2:]
    tudo, fmt = ler(partes[0])
    for p in partes[1:]:
        b, f2 = ler(p)
        if f2 != fmt: raise SystemExit(f'{p}: formato diferente {f2} de {fmt}')
        # 1 ms do começo da parte seguinte. Era 10 ms; no ep07 (29/11/2026) o corte repetiu só 291 amostras (6,1 ms), menos
        # que a janela, e o script parava com erro. A igualdade exata de toda a sobra continua obrigatória (linha abaixo).
        sr = fmt[2]; janela = b[:sr // 1000]
        busca = tudo[-sr // 5 - len(janela):]
        achou = None
        for k in range(len(busca) - len(janela), -1, -1):
            if np.array_equal(busca[k:k + len(janela)], janela) and np.array_equal(busca[k:], b[:len(busca) - k]):
                achou = len(busca) - k; break                       # amostras repetidas no fim da anterior
        if achou is None: raise SystemExit(f'{p}: não achei o começo dela no fim da parte anterior (corte com perda?)')
        j = len(tudo) - achou
        tudo = np.concatenate([tudo[:j], b])
        d = np.abs(np.diff(tudo[j - sr:j + sr].astype(np.int32), axis=0)).max(1)
        print(f'{p}: {achou} amostras repetidas ({achou / sr * 1000:.1f} ms) tiradas; salto na junção {d[sr - 1]} '
              f'(típico em volta {np.percentile(d, 99):.0f})')
    with wave.open(saida, 'wb') as w:
        w.setnchannels(fmt[0]); w.setsampwidth(fmt[1]); w.setframerate(fmt[2]); w.writeframes(tudo.tobytes())
    print(f'{saida}: {len(tudo)} amostras = {len(tudo) / fmt[2]:.3f} s')


if __name__ == '__main__':
    sys.exit(main())

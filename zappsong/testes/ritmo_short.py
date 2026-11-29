#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
RITMO DO SHORT: o que acontece na tela a cada segundo, ao lado da retenção (29/11/2026).

    .venv/bin/python testes/ritmo_short.py <ep> [--versao short_v2] [--retencao desempenho/shorts/<ep>_short/retencao.csv]
                                             [--saida desempenho/shorts/<ep>_short/ritmo.md]

Junta quatro coisas, todas no tempo do Short:
  1. a tela: quantos pixels da conversa mudam (o mp4 de entregas/, só a coluna da conversa, sem o fundo e sem o player).
     "parada" = nada muda além do cursor piscando;
  2. a conversa: os acontecimentos do roteiro (escrever, apagar, mensagem, "digitando…", online), lidos do episodio.js;
  3. a letra cantada: entregas/<ep>/<ep>_short_legendas_letra.srt;
  4. a retenção (opcional): o CSV de testes/curva_retencao_print.py.

Sem a retenção, serve ANTES de publicar: mostra os trechos parados de um Short novo. Com ela, mostra quanto do público
que ainda estava assistindo saiu em cada trecho ("perda por segundo", em % de quem restava). Essa medida é melhor que a
queda em pontos, porque a curva sempre cai mais no começo, quando tem mais gente.
"""
import json
import os
import re
import subprocess
import sys

import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
COLUNA_V2 = (30, 360, 914, 1070)   # x, y, largura, altura da conversa no layout do short_v2 (motor/vertical.js)
LIMIAR_PIXEL, LIMIAR_QUADRO = 20, 25  # o cursor piscando muda ~23 pixels: abaixo de 25 é "parado"


def opcao(nome, padrao=None):
    return sys.argv[sys.argv.index(nome) + 1] if nome in sys.argv else padrao


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def movimento(mp4):
    x, y, w, h = COLUNA_V2; W, H = w // 4, h // 4
    r = subprocess.run([ffmpeg(), '-v', 'error', '-i', mp4, '-vf', f'crop={w}:{h}:{x}:{y},scale={W}:{H},format=gray',
                        '-f', 'rawvideo', '-'], capture_output=True, check=True)
    a = np.frombuffer(r.stdout, np.uint8).reshape(-1, H, W).astype(np.int16)
    return (np.abs(np.diff(a, axis=0)) > LIMIAR_PIXEL).sum((1, 2))   # pixels mudados entre um quadro e o seguinte


def seg(t):
    h, m, s, ms = map(int, re.match(r'(\d+):(\d+):(\d+),(\d+)', t).groups()); return h * 3600 + m * 60 + s + ms / 1000


def letra(ep):
    p = os.path.join(RAIZ, f'entregas/{ep}/{ep}_short_legendas_letra.srt')
    if not os.path.exists(p): return []
    out = []
    for b in open(p, encoding='utf-8').read().strip().split('\n\n'):
        l = b.strip().split('\n'); a, z = [x.strip() for x in l[1].split('-->')]
        out.append((seg(a), seg(z), ' '.join(l[2:]).replace('♪', '').strip()))
    return out


def eventos(ep):
    js = f"""
const E=require('./episodios/{ep}/episodio.js'); const J=require('./episodios/shorts.json')['{ep}'];
const de=E.MUS+J.musica_de, dur=J.musica_ate-J.musica_de, out=[];
const den=(t)=>+(t-de).toFixed(2), dentro=(a,b)=>b>=de-0.5&&a<=de+dur;
for(const e of E.roteiro.eventos){{
  if(e.escrita){{ for(let i=0;i+1<e.escrita.length;i++){{ const [a,sa]=e.escrita[i],[b,sb]=e.escrita[i+1];
      if(sa===sb||!dentro(a,b)) continue;
      out.push({{ini:den(a),fim:den(b),txt:(sb.length>sa.length?'escreve "':'apaga "')+(sb.length>sa.length?sb:sa)+'"'}}); }} continue; }}
  const a=e.t??e.ini, b=e.fim??a; if(!dentro(a,b)) continue;
  const quem=e.de?(e.de===E.roteiro.pov?'ele/ela (quem segura)':'a outra pessoa'):'';
  const t={{msg:'mensagem de '+quem+': "'+e.txt+'"',digita:'"digitando…" de '+quem,status:'status: '+e.txt,relogio:'relógio '+e.hora,data:'separador '+e.txt}}[e.tipo]||e.tipo;
  out.push({{ini:den(a),fim:den(b),txt:t}});
}}
process.stdout.write(JSON.stringify({{dur, ev:out.sort((x,y)=>x.ini-y.ini)}}));"""
    r = subprocess.run(['node', '-e', js], cwd=RAIZ, capture_output=True, text=True, check=True)
    return json.loads(r.stdout.strip().splitlines()[-1])


def retencao(caminho):
    v = {}
    for l in open(caminho, encoding='utf-8').read().strip().split('\n')[1:]:
        s, p = l.split(','); v[int(s)] = float(p)
    return v


def main():
    a = [x for i, x in enumerate(sys.argv[1:], 1) if not x.startswith('--') and not sys.argv[i - 1].startswith('--')]
    if not a: print(__doc__); return 2
    ep = a[0]; versao = opcao('--versao', 'short_v2')
    mp4 = os.path.join(RAIZ, f'entregas/{ep}/{ep}_{versao}.mp4')
    mov = movimento(mp4); info = eventos(ep); dur = info['dur']; L = letra(ep)
    ret = retencao(opcao('--retencao')) if opcao('--retencao') else None
    n = int(np.ceil(dur))
    mudou = [bool((mov[s * FPS:(s + 1) * FPS] > LIMIAR_QUADRO).any()) for s in range(n)]
    # os três pontinhos do "digitando…" mexem poucos pixels: ficam numa categoria própria, nem "muda" nem "parada"
    digita = [any(e['txt'].startswith('"digitando…"') and e['ini'] < s + 1 and e['fim'] >= s for e in info['ev']) for s in range(n)]

    linhas = [f'# Ritmo do Short · {ep} ({versao}, {dur:.1f} s)', '',
              'Gerado por `testes/ritmo_short.py`. "Tela" = a coluna da conversa mudou nesse segundo (o cursor piscando não conta).', '']
    cab = '| s | tela | conversa | letra cantada |' if not ret else '| s | retenção | perda no segundo (% de quem restava) | tela | conversa | letra cantada |'
    linhas += [cab, '|' + '---|' * (cab.count('|') - 1)]
    for s in range(n):
        conv = '; '.join(e['txt'] for e in info['ev'] if e['ini'] < s + 1 and e['fim'] >= s and not e['txt'].startswith('relógio')) or ''
        can = ' / '.join(t for (i, f, t) in L if i < s + 1 and f > s)
        tela = 'muda' if mudou[s] else ('só "digitando…"' if digita[s] else '**parada**')
        if ret:
            p0, p1 = ret.get(s), ret.get(s + 1, ret.get(s))
            perda = (1 - p1 / p0) * 100 if p0 else 0
            linhas.append(f'| {s} | {p0:.1f} % | {perda:.1f} % | {tela} | {conv} | {can} |')
        else:
            linhas.append(f'| {s} | {tela} | {conv} | {can} |')

    # trechos sem nada novo na conversa (2 s ou mais seguidos); o "digitando…" sozinho conta como sem nada novo
    linhas += ['', '## Trechos sem nada novo na conversa (2 s ou mais)', '',
               'Conta como "sem nada novo" a tela parada e o "digitando…" sozinho, sem texto novo.', '']
    trechos, i = [], 0
    while i < n:
        if not mudou[i]:
            j = i
            while j < n and not mudou[j]: j += 1
            if j - i >= 2: trechos.append((i, j))
            i = j
        else: i += 1
    for (i, j) in trechos:
        sd = sum(digita[i:j])
        t = f'- de {i} a {j} s ({j - i} s' + (f', {sd} s deles só com "digitando…")' if sd else ')')
        if ret and i in ret and j in ret: t += f': {ret[i]:.1f} % → {ret[j]:.1f} %, perda média de {(1 - (ret[j] / ret[i]) ** (1 / (j - i))) * 100:.1f} % por segundo'
        linhas.append(t)
    if not trechos: linhas.append('- nenhum')
    parado = sum(1 for m in mudou if not m); maior = max([j - i for i, j in trechos] or [0])
    linhas += ['', f'Segundos sem nada novo: {parado} de {n} ({parado / n * 100:.0f} %). Maior trecho: {maior} s.']
    if ret:
        def perda(ss):
            v = [(1 - ret[s + 1] / ret[s]) * 100 for s in ss if s in ret and s + 1 in ret and ret[s] > 0]
            return sum(v) / len(v) if v else float('nan')
        # sem os 10 primeiros segundos (é quando o público decide se fica, e a perda é alta em qualquer Short)
        # e sem os 3 últimos (a cartela e o escurecimento do fim)
        depois = [s for s in range(10, n - 3)]
        pm = perda([s for s in depois if mudou[s]]); pp = perda([s for s in depois if not mudou[s]])
        linhas += [f'Perda média por segundo, de 10 s até 3 s antes do fim: **{pm:.1f} %** com a tela mudando e **{pp:.1f} %** com a tela parada.']
    texto = '\n'.join(linhas) + '\n'
    if opcao('--saida'):
        open(os.path.join(RAIZ, opcao('--saida')) if not os.path.isabs(opcao('--saida')) else opcao('--saida'), 'w', encoding='utf-8').write(texto)
        print(f'gravado: {opcao("--saida")}')
    print(texto)


if __name__ == '__main__':
    sys.exit(main())

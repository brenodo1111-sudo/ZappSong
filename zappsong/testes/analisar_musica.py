#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ANÁLISE DA MÚSICA (ZappSong): transforma o áudio que o dono gerou no Suno num mapa de tempo para a conversa.

    .venv/bin/python testes/analisar_musica.py <musica.wav|mp3> <saida.json> [--voz faixa_de_voz.wav] [--letra letra.txt] [--bpm 60-100]

  --bpm MIN-MAX limita a busca do andamento. Use em balada: o violão dedilhado marca as colcheias, e sem limite
  o andamento sai dobrado (ep01: 145 em vez de 72,5).

Sai:
  - duração, andamento (BPM) e o instante de cada batida e de cada compasso;
  - energia a cada 0,1 s (0..1), que faz o fundo respirar e mostra onde a música cresce e cai;
  - seções (mudanças grandes de energia/timbre: introdução, verso, refrão, ponte...), com o instante de cada troca;
  - silêncios e pausas instrumentais;
  - com --voz (a faixa de voz separada, "stem", que o Suno exporta): os trechos cantados e, com --letra,
    o instante de cada palavra cantada (faster-whisper com a letra como dica, palavra casada com a letra).
  - uma imagem <saida>.png com tudo isso desenhado, para planejar a conversa em cima da música.

Estado (24/11/2026): batidas, energia, seções e silêncios testados na trilha sintética do protótipo.
Ep01 (24/11/2026): primeira música real. Sem stems, --voz pode ser a própria música: o Whisper reconheceu a letra na mixagem.
"""
import difflib
import json
import os
import re
import subprocess
import sys
import unicodedata

import numpy as np

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(AQUI)
FF = os.path.join(RAIZ, '.tools/bin/ffmpeg')
SR = 22050


def ler(caminho):
    r = subprocess.run([FF, '-v', 'error', '-i', caminho, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).copy()


def espectro(x, n=2048, passo=512):
    jan = np.hanning(n).astype(np.float32)
    q = 1 + (len(x) - n) // passo
    fr = np.lib.stride_tricks.as_strided(x, (q, n), (x.strides[0] * passo, x.strides[0]))
    return np.abs(np.fft.rfft(fr * jan, axis=1)), passo / SR


def batidas(x, faixa=(60, 180)):
    S, dt = espectro(x)
    logS = np.log1p(10 * S)
    f = np.fft.rfftfreq(2048, 1 / SR)
    peso = np.where(f < 180, 4.0, np.where(f < 2000, 1.0, 0.5))  # o bumbo e o baixo marcam o tempo; o chimbal marca o contratempo
    fluxo = (np.maximum(0, np.diff(logS, axis=0)) * peso).sum(axis=1)  # "novidade": onde o som ataca
    fluxo = (fluxo - fluxo.mean()) / (fluxo.std() + 1e-9)
    # andamento e fase por "pente": para cada BPM de 60 a 180 e cada fase, a média do fluxo nos pontos da grade.
    # Só conta onde a música está tocando (o começo em silêncio ou só com sons da interface não entra).
    vivo = np.convolve(S.sum(1)[1:] > np.percentile(S.sum(1), 60), np.ones(20) / 20, 'same') > 0.5
    eixo = np.arange(len(fluxo))
    melhor = (-1e9, 100.0, 0.0)
    for bpm in np.arange(faixa[0], faixa[1] + 0.01, 0.25):
        per = 60 / bpm / dt
        prior = np.exp(-0.5 * (np.log2(bpm / 100) / 0.6) ** 2)  # leve preferência pela faixa de 70 a 140
        for f in np.arange(0, per, max(0.5, per / 24)):
            pts = np.arange(f, len(fluxo) - 1, per)
            pts = pts[vivo[pts.astype(int)]]
            if len(pts) < 8: continue
            sc = np.interp(pts, eixo, fluxo).mean() * prior
            if sc > melhor[0]: melhor = (sc, float(bpm), float(f))
    _, bpm, fase = melhor
    per = 60 / bpm / dt
    atraso = (512 + 1024) / SR  # o fluxo i compara as janelas i e i+1, de 2048 amostras: o ataque aparece meia janela + um passo depois
    bat = [(fase + k * per) * dt + atraso for k in range(int((len(fluxo) - fase) / per) + 1)]
    return bpm, bat, fluxo, dt


def energia(x, passo=0.1):
    n = int(SR * passo)
    rms = np.array([np.sqrt(np.mean(x[i:i + n] ** 2) + 1e-12) for i in range(0, len(x) - n, n)])
    db = 20 * np.log10(rms)
    e = np.clip((db - (db.max() - 40)) / 40, 0, 1)  # 0 = 40 dB abaixo do mais alto
    k = 5; e = np.convolve(e, np.ones(k) / k, 'same')  # meio segundo de suavização
    return e, db


def secoes(x, e, passo=0.1, minimo=6.0):
    # troca de seção = mudança sustentada de energia e de brilho (centroide), olhando 4 s antes e depois
    S, dt = espectro(x)
    f = np.fft.rfftfreq(2048, 1 / SR)
    cent = (S * f).sum(1) / (S.sum(1) + 1e-9)
    c = np.interp(np.arange(len(e)) * passo, np.arange(len(cent)) * dt, cent) / 4000
    feat = np.stack([e, c], 1)
    w = int(4 / passo)
    nov = np.zeros(len(e))
    for i in range(w, len(e) - w):
        nov[i] = np.linalg.norm(feat[i:i + w].mean(0) - feat[i - w:i].mean(0))
    picos = []
    for i in np.argsort(-nov):
        if nov[i] < 0.12: break
        if all(abs(i - p) * passo >= minimo for p in picos): picos.append(i)
    trocas = sorted(p * passo for p in picos)
    return trocas, nov


def silencios(db, passo=0.1, abaixo=35, minimo=0.6):
    lim = db.max() - abaixo
    out, ini = [], None
    for i, v in enumerate(db):
        if v < lim and ini is None: ini = i
        if (v >= lim or i == len(db) - 1) and ini is not None:
            if (i - ini) * passo >= minimo: out.append([round(ini * passo, 2), round(i * passo, 2)])
            ini = None
    return out


def norm(p):
    p = unicodedata.normalize('NFD', p.lower())
    return re.sub(r'[^a-z0-9]', '', ''.join(c for c in p if unicodedata.category(c) != 'Mn'))


def letra_cantada(voz, letra):
    from faster_whisper import WhisperModel
    os.environ.setdefault('HF_HOME', os.path.join(RAIZ, '.tools/hf'))
    mod = WhisperModel(os.environ.get('VOZ_MODELO', 'large-v3-turbo'), device='cpu', compute_type='int8')
    texto = open(letra, encoding='utf-8').read()
    linhas = [l.strip() for l in texto.splitlines() if l.strip() and not l.strip().startswith('[')]  # [Refrão] etc. são marcações
    # Sem a letra como dica e sem condicionar no trecho anterior: com voz cantada (ep01, 24/11/2026) a dica fazia o
    # Whisper "pular" o último refrão; sem ela, 97% das palavras saíram certas. Segmentos depois do fim do canto que não
    # casam com a letra (alucinação do tipo "Legenda ...") somem no casamento com a letra.
    segs, _ = mod.transcribe(voz, language='pt', word_timestamps=True, condition_on_previous_text=False, beam_size=5, vad_filter=False,
                             initial_prompt=(' '.join(linhas)[:800] if os.environ.get('VOZ_DICA') else None))
    ouvidas = [(w.word.strip(), w.start, w.end) for s in segs for w in s.words]
    # "meia-noite" vira "meia" e "noite": o Whisper ouve duas palavras
    alvo = [(li, p) for li, l in enumerate(linhas) for q in l.split() for p in q.split('-') if p]
    sm = difflib.SequenceMatcher(a=[norm(p) for _, p in alvo], b=[norm(w) for w, _, _ in ouvidas], autojunk=False)
    tempos = [None] * len(alvo)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): tempos[a + k] = list(ouvidas[b + k][1:])
    # No canto, o Whisper costuma esticar a 1ª palavra de cada trecho para trás, até o fim do trecho anterior
    # (ep01: "Ficou" com 1,7 s). Palavra longa demais: o início vai para o ataque mais forte da voz (350 Hz a 3,5 kHz)
    # dentro dela. Conferido no ep01: a mediana do erro nos inícios de linha ficou em -40 ms.
    x = ler(voz); S, dt = espectro(x, 1024, 128)
    f = np.fft.rfftfreq(1024, 1 / SR); banda = (f > 350) & (f < 3500)
    fl = np.maximum(0, np.diff(np.log1p(10 * S[:, banda]), axis=0)).sum(1); atraso = (64 + 512) / SR
    # Só na 1ª palavra reconhecida de cada linha: no meio da linha, palavra longa é nota longa (melisma), e o ataque mais
    # forte dentro dela pode ser a 2ª sílaba.
    primeiras = {next((k for k, (lj, _) in enumerate(alvo) if lj == li and tempos[k]), None) for li in range(len(linhas))}
    for k, tp in enumerate(tempos):
        if k not in primeiras or not tp or tp[1] - tp[0] <= 0.8: continue
        i0, i1 = max(0, int((tp[0] - atraso) / dt)), min(len(fl), int((tp[1] - 0.25 - atraso) / dt))  # ep02: a voz começa no 0 s
        if i1 > i0 + 2: tp[0] = round(float((i0 + np.argmax(fl[i0:i1])) * dt + atraso), 2)
    res = []
    for li, l in enumerate(linhas):
        ps = [{'p': p, 'ini': tempos[i][0], 'fim': tempos[i][1]} if tempos[i] else {'p': p} for i, (lj, p) in enumerate(alvo) if lj == li]
        ach = [p for p in ps if 'ini' in p]
        res.append({'linha': l, 'ini': ach[0]['ini'] if ach else None, 'fim': ach[-1]['fim'] if ach else None, 'palavras': ps,
                    'reconhecidas': f'{len(ach)}/{len(ps)}'})
    return res


def desenhar(caminho, dur, e, bat, trocas, sil, letras):
    try:
        sys.path.insert(0, RAIZ)
    except Exception:
        pass
    # imagem simples em PPM -> PNG pelo ffmpeg (sem depender de bibliotecas de gráfico)
    W, H = 2400, 520
    img = np.full((H, W, 3), 12, np.uint8)
    px = lambda t: int(t / dur * (W - 1))
    for i, v in enumerate(e):
        x = px(i * 0.1); h = int(v * 300); img[400 - h:400, x:x + 3] = (108, 77, 255)
    for t in bat: img[405:415, px(t)] = (200, 200, 200)
    for t in bat[::4]: img[400:425, px(t)] = (255, 255, 255)
    for t in trocas: img[20:400, max(0, px(t) - 1):px(t) + 2] = (255, 92, 122)
    for a, b in sil: img[430:445, px(a):px(b)] = (63, 208, 255)
    for l in letras or []:
        if l['ini'] is not None: img[455:470, px(l['ini']):max(px(l['ini']) + 2, px(l['fim']))] = (240, 240, 240)
    for s in range(0, int(dur) + 1, 10): img[480:500, px(s)] = (120, 120, 120)
    ppm = caminho + '.ppm'
    with open(ppm, 'wb') as f: f.write(b'P6 %d %d 255\n' % (W, H)); f.write(img.tobytes())
    subprocess.run([FF, '-v', 'error', '-y', '-i', ppm, caminho], check=True); os.remove(ppm)


def main():
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    if len(a) < 2:
        print(__doc__); return 2
    opc = lambda k: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else None
    x = ler(a[0]); dur = len(x) / SR
    fx = tuple(float(v) for v in opc('--bpm').split('-')) if opc('--bpm') else (60, 180)
    bpm, bat, _, _ = batidas(x, fx)
    e, db = energia(x)
    trocas, _ = secoes(x, e)
    sil = silencios(db)
    out = {'arquivo': os.path.basename(a[0]), 'duracao': round(dur, 3), 'bpm': bpm, 'batidas': [round(t, 3) for t in bat],
           'compassos': [round(t, 3) for t in bat[::4]], 'energia_0.1s': [round(float(v), 3) for v in e],
           'trocas_de_secao': [round(float(t), 2) for t in trocas], 'silencios': sil}
    if opc('--voz'):
        v = ler(opc('--voz')); ev, dbv = energia(v)
        out['canto'] = [[round(s2, 2), round(s1, 2)] for s1, s2 in zip([s[0] for s in silencios(dbv, abaixo=30, minimo=0.35)][1:] + [round(dur, 2)], [0] + [s[1] for s in silencios(dbv, abaixo=30, minimo=0.35)])]
        if opc('--letra'): out['letra'] = letra_cantada(opc('--voz'), opc('--letra'))
    with open(a[1], 'w', encoding='utf-8') as f: json.dump(out, f, ensure_ascii=False, indent=1)
    desenhar(os.path.splitext(a[1])[0] + '.png', dur, e, bat, trocas, sil, out.get('letra'))
    print(f"{out['arquivo']}: {dur:.1f} s · {bpm:.1f} BPM · {len(bat)} batidas · trocas de seção em {out['trocas_de_secao']} · silêncios {sil}")
    if 'letra' in out:
        for l in out['letra']: print(f"  {l['ini'] if l['ini'] is not None else '?':>7} {l['reconhecidas']:>6}  {l['linha']}")


if __name__ == '__main__':
    sys.exit(main())

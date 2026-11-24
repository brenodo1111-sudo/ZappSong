"""Voz do episódio.

  python motor/voz.py guia    <episodio>            voz-guia Piper com tempos EXATOS por palavra
  python motor/voz.py alinhar <episodio> <arquivo>  alinha a gravação real (qualquer formato)
  python motor/voz.py falas   <episodio> <pasta>    narração entregue um arquivo por fala (L01.mp3 ... Lnn.mp3)

Saídas em episodios/<ep>/narracao/:
  voz48k.wav     a fala usada na mixagem (48 kHz, mono)
  tempos.json    início/fim de cada fala e de cada palavra, em segundos no arquivo
  relatorio.txt  o que foi medido e quanto bateu com o texto

Mudanças em relação ao motor do Quase Disse (20/11/2026, testadas no piloto):
  - guia: os tempos vêm do próprio Piper (duração de cada fonema), sem reconhecimento.
    O Whisper errava a voz-guia: no piloto, a fala L8 "começou" 0,5 s antes do fim da L7.
  - alinhar: primeiro separa as falas pelos silêncios (programação dinâmica, ideia do alinhar.mjs
    do Bovonel) e só depois roda o Whisper DENTRO de cada fala, com o texto como dica.
    Assim um erro do reconhecedor não atravessa de uma fala para outra.
  - números: "5", "11", "2003" ouvidos pelo Whisper viram "cinco", "onze", "dois mil e três"
    antes da comparação (antes, todo número contava como palavra não reconhecida).
"""
import difflib, json, os, re, subprocess, sys, unicodedata, wave
import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FF = os.path.join(RAIZ, '.tools/bin/ffmpeg')
SR = 48000
# atraso aplicado às palavras internas (o Whisper marca cedo); medido em 3 vozes x 3 ritmos no Quase Disse
CORRECAO_WHISPER = float(os.environ.get('VOZ_CORRECAO', '0.068'))
VOZ_GUIA = os.environ.get('VOZ_GUIA', 'pt_BR-faber-medium.onnx')


def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]', '', s)


# ------------------------------------------------------------------ números por extenso (pt-BR)
UN = 'zero um dois três quatro cinco seis sete oito nove dez onze doze treze catorze quinze dezesseis dezessete dezoito dezenove'.split()
DZ = [None, None, 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa']
CT = [None, 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos']


def extenso(n):
    """Lista de palavras de 0 a 999999 ("2003" -> dois mil e três)."""
    if n < 20:
        return [UN[n]]
    if n < 100:
        d, u = divmod(n, 10)
        return [DZ[d]] + (['e', UN[u]] if u else [])
    if n < 1000:
        c, r = divmod(n, 100)
        if n == 100:
            return ['cem']
        return [CT[c]] + (['e'] + extenso(r) if r else [])
    m, r = divmod(n, 1000)
    pre = [] if m == 1 else extenso(m)
    if not r:
        return pre + ['mil']
    junta = r < 100 or r % 100 == 0
    return pre + ['mil'] + (['e'] if junta else []) + extenso(r)


def expandir(palavra):
    """Uma palavra ouvida pode virar várias (número por extenso)."""
    p = norm(palavra)
    if p.isdigit() and len(p) <= 6:
        return [norm(w) for w in extenso(int(p))]
    return [p] if p else []


def silabas(p):
    return max(1, len(re.findall(r'[aeiouy]+', norm(p))))


# ------------------------------------------------------------------ áudio
def ler_wav(caminho):
    with wave.open(caminho) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return x


def gravar_wav(caminho, x, sr=SR):
    with wave.open(caminho, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes())


def para_48k(origem, destino, normalizar=False):
    # filtro leve: corta ronco abaixo de 70 Hz; mantém o resto como foi gravado.
    # normalizar (gravação real): leva a voz ao nível da voz-guia (~ -16 LUFS), com que a mixagem foi
    # calibrada. A gravação do ep01 chegou a -37 LUFS (mono), 21 dB abaixo.
    af = 'highpass=f=70'
    if normalizar:
        af += ',acompressor=threshold=-30dB:ratio=2.5:attack=5:release=90:makeup=1,loudnorm=I=-16:TP=-2:LRA=9'
    subprocess.run([FF, '-y', '-v', 'error', '-i', origem, '-ac', '1', '-af', af, '-ar', str(SR),
                    '-c:a', 'pcm_s16le', destino], check=True)


def db_10ms(x):
    hop = int(0.01 * SR)
    n = len(x) // hop
    rms = np.sqrt(np.mean(x[: n * hop].reshape(n, hop) ** 2, axis=1) + 1e-12)
    return 20 * np.log10(rms)


def regioes_de_fala(x, abaixo=40, junta=0.3, minimo=0.12):
    """Trechos com voz (limiar = pico - 'abaixo' dB), juntando lacunas menores que 'junta' s."""
    db = db_10ms(x)
    lim = np.percentile(db, 99.5) - abaixo
    on = db > lim
    reg, i = [], 0
    while i < len(on):
        if on[i]:
            j = i
            while j < len(on) and on[j]:
                j += 1
            reg.append([i * 0.01, j * 0.01])
            i = j
        else:
            i += 1
    out = []
    for r in reg:
        if out and r[0] - out[-1][1] < junta:
            out[-1][1] = r[1]
        else:
            out.append(r)
    return [r for r in out if r[1] - r[0] >= minimo]


# menor pausa (s) que conta como separação dentro de uma fala. 0,3 s serviu no ep01 (pausas longas);
# no ep02 o dono leu mais corrido e as listas têm pausas de ~0,2 s. VOZ_PAUSA muda o valor.
PAUSA_INTERNA = float(os.environ.get('VOZ_PAUSA', '0.14'))  # 0,14 s: ep01 17 ms, ep02 8 ms de erro médio


def encostar_na_voz(x, ini, fim, palavras):
    """Fronteira de fala caída no meio de um silêncio (método por texto, fala corrida): o início vai
    para onde a voz começa e o fim para onde ela termina. Sem isso a primeira palavra fica adiantada
    até 0,5 s (ep02: L38, L40, L43)."""
    a, b = int(ini * SR), int(fim * SR)
    regs = regioes_de_fala(x[a:b], junta=0.12, minimo=0.05)
    if not regs:
        return ini, fim, palavras
    n_ini = ini + max(0.0, regs[0][0] - 0.03)
    n_fim = ini + min(fim - ini, regs[-1][1] + 0.05)
    d = n_ini - ini
    out = [dict(p) for p in palavras]
    if out and d > 0.05:
        out[0]['ini'] = round(max(out[0]['ini'], n_ini + 0.015), 3)
        for k in range(1, len(out)):
            out[k]['ini'] = round(max(out[k]['ini'], out[k - 1]['ini'] + 0.04), 3)
            out[k]['fim'] = round(max(out[k]['fim'], out[k]['ini'] + 0.04), 3)
        out[0]['fim'] = round(max(out[0]['fim'], out[0]['ini'] + 0.04), 3)
    return round(n_ini, 3), round(n_fim, 3), out


def ancorar_nas_pausas(x, ini, fim, palavras, pausa=None):
    """Corrige as palavras de uma fala usando as pausas internas (v6, 22/11/2026).

    O Whisper erra até 0,45 s a primeira palavra depois de uma pausa (estica a palavra por cima
    do silêncio). Aqui cada trecho de voz da fala (separado por pausa >= 0,3 s) recebe um grupo
    contíguo de palavras (programação dinâmica: custo = quanto as palavras caem fora do trecho,
    com bônus para cortar em pontuação) e o grupo é esticado para caber exatamente no trecho.
    Trechos curtos sem palavra (respiração, estalo) podem ficar vazios."""
    pausa = PAUSA_INTERNA if pausa is None else pausa
    a, b = int(ini * SR), int(fim * SR)
    resp = respiracoes(x[a:b], ini)
    regs = [[ini + r0, ini + r1] for r0, r1 in regioes_de_fala(x[a:b], junta=pausa, minimo=0.06)]
    regs = [r for r in regs if not any(r[0] >= p - 0.02 and r[1] <= q + 0.02 for p, q in resp)] or regs
    n, R = len(palavras), len(regs)
    if R < 2 or n < 2:
        return palavras, 0
    INF = 1e9
    def custo_grupo(i, j, r):  # palavras i..j-1 no trecho r
        s0, s1 = regs[r]
        c = 0.0
        for k in range(i, j):
            p = palavras[k]
            c += max(0, s0 - p['ini']) + max(0, p['fim'] - s1)
        if j < n and not re.search(r'[,.;:!?]$', palavras[j - 1]['p']):
            c += 0.25  # corte sem pontuação: possível, mas menos provável
        return c
    # dp[r][i] = menor custo usando trechos < r e palavras < i
    dp = [[INF] * (n + 1) for _ in range(R + 1)]
    ant = [[None] * (n + 1) for _ in range(R + 1)]
    dp[0][0] = 0
    for r in range(R):
        pulo = 0.4 + (regs[r][1] - regs[r][0]) * 3  # deixar um trecho sem palavra custa caro se ele for longo
        for i in range(n + 1):
            if dp[r][i] >= INF:
                continue
            if dp[r][i] + pulo < dp[r + 1][i]:
                dp[r + 1][i] = dp[r][i] + pulo; ant[r + 1][i] = (i, None)
            for j in range(i + 1, n + 1):
                c = dp[r][i] + custo_grupo(i, j, r)
                if c < dp[r + 1][j]:
                    dp[r + 1][j] = c; ant[r + 1][j] = (i, r)
    if dp[R][n] >= INF:
        return palavras, 0
    grupos, r, i = [], R, n
    while r > 0:
        pi, rr = ant[r][i]
        if rr is not None:
            grupos.append((pi, i, rr))
        r, i = r - 1, pi
    grupos.reverse()
    out = [dict(p) for p in palavras]
    mexidas = 0
    for gi, (i, j, r) in enumerate(grupos):
        s0, s1 = regs[r]
        p0, p1 = palavras[i]['ini'], palavras[j - 1]['fim']
        if p1 - p0 < 0.05:
            continue
        esc = (s1 - s0) / (p1 - p0)
        if not (0.55 <= esc <= 1.8):
            # o trecho tem respiração ou estalo junto: não estica, só põe a primeira palavra no início da voz
            d = s0 - p0
            if abs(d) <= 0.5:
                for k in range(i, j):
                    out[k]['ini'], out[k]['fim'] = round(palavras[k]['ini'] + d, 3), round(palavras[k]['fim'] + d, 3)
                mexidas += sum(1 for k in range(i, j)) if abs(d) > 0.08 else 0
            continue
        for k in range(i, j):
            na = s0 + (palavras[k]['ini'] - p0) * esc
            nf = s0 + (palavras[k]['fim'] - p0) * esc
            if abs(na - palavras[k]['ini']) > 0.08:
                mexidas += 1
            out[k]['ini'], out[k]['fim'] = round(na, 3), round(max(na + 0.04, nf), 3)
    # a primeira palavra continua presa ao início da fala; a ordem nunca inverte
    out[0]['ini'] = palavras[0]['ini']
    for k in range(1, n):
        out[k]['ini'] = round(max(out[k]['ini'], out[k - 1]['ini'] + 0.04), 3)
        out[k]['fim'] = round(max(out[k]['fim'], out[k]['ini'] + 0.04), 3)
    return out, mexidas


def separar_falas(reg, falas):
    """Atribui grupos consecutivos de trechos de voz a cada fala (programação dinâmica).
    Custo: duração real x esperada (pelas sílabas) e pausas internas longas."""
    N, M = len(falas), len(reg)
    if M < N:
        return None
    sil = [sum(silabas(p) for p in f['texto'].split()) for f in falas]
    total_voz = sum(b - a for a, b in reg)
    taxa = sum(sil) / max(0.1, total_voz)  # sílabas por segundo de voz
    INF = float('inf')
    custo = [[INF] * (M + 1) for _ in range(N + 1)]
    volta = [[0] * (M + 1) for _ in range(N + 1)]
    custo[0][0] = 0
    for i in range(1, N + 1):
        for j in range(i, M - (N - i) + 1):
            for k in range(i - 1, j):  # fala i usa os trechos k..j-1
                if custo[i - 1][k] == INF:
                    continue
                dur = reg[j - 1][1] - reg[k][0]
                esperado = sil[i - 1] / taxa
                c = 4 * np.log(max(0.05, dur) / esperado) ** 2
                for q in range(k, j - 1):  # pausas que ficaram dentro da fala
                    c += 1.5 * max(0, (reg[q + 1][0] - reg[q][1]) - 0.35)
                if custo[i - 1][k] + c < custo[i][j]:
                    custo[i][j] = custo[i - 1][k] + c
                    volta[i][j] = k
    if custo[N][M] == INF:
        return None
    seg, j = [], M
    for i in range(N, 0, -1):
        k = volta[i][j]
        seg.append((reg[k][0], reg[j - 1][1]))
        j = k
    return seg[::-1]


def refinar(x, ini, fim):
    """Ajusta as bordas pela energia: inclui o ataque da primeira sílaba e a cauda da última."""
    db = db_10ms(x)
    n = len(db)
    lim = db.max() - 42
    a = int(ini / 0.01)
    fim_i = min(int(fim / 0.01), n - 1)
    while a < fim_i and db[a] < lim:
        a += 1
    while fim_i > a and db[fim_i] < lim:
        fim_i -= 1
    for _ in range(25):  # até 250 ms antes
        if a <= 0 or db[a - 1] < lim:
            break
        a -= 1
    b = fim_i
    for _ in range(40):  # até 400 ms depois
        if b >= n - 1 or db[b + 1] < lim:
            break
        b += 1
    return max(0.0, a * 0.01 - 0.04), min(len(x) / SR, b * 0.01 + 0.08)


# ------------------------------------------------------------------ reconhecimento
_MODELO = None


def whisper():
    global _MODELO
    if _MODELO is None:
        os.environ.setdefault('HF_HOME', os.path.join(RAIZ, '.tools/hf'))
        from faster_whisper import WhisperModel
        # VOZ_MODELO=large-v3-turbo reconhece muito melhor falas curtas e voz cansada (ep02: "Dia um", "Ou dez")
        _MODELO = WhisperModel(os.environ.get('VOZ_MODELO', 'small'), device='cpu', compute_type='int8')
    return _MODELO


def transcrever_trecho(x, a, b, dica):
    pad = 0.25
    i0, i1 = max(0, int((a - pad) * SR)), min(len(x), int((b + pad) * SR))
    # o faster-whisper espera numpy a 16 kHz: passa-baixa (sinc janelado) e fica com 1 de cada 3 amostras
    k = np.arange(-48, 49)
    h = np.sinc(k * 7600 / (SR / 2) / 1) * (7600 / (SR / 2)) * np.hamming(len(k))
    trecho = np.convolve(x[i0:i1], h / h.sum(), mode='same')[::3].astype(np.float32)
    segs, _ = whisper().transcribe(trecho, language='pt', word_timestamps=True, vad_filter=False,
                                   initial_prompt=dica, condition_on_previous_text=False)
    off = i0 / SR
    out = []
    for s in segs:
        for w in s.words:
            partes = expandir(w.word)
            if not partes:
                continue
            d = (w.end - w.start) / len(partes)
            for k, p in enumerate(partes):  # número por extenso: divide o tempo entre as palavras
                out.append((p, off + w.start + k * d, off + w.start + (k + 1) * d))
    return out


def casar(texto, ouvido, ini, fim):
    """Tempos de cada palavra do texto dentro de [ini, fim]. Devolve (tempos, casadas, ouvidas)."""
    pal = texto.split()
    a = [norm(p) for p in pal]
    b = [w for w, _, _ in ouvido]
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    tempo, casados = [None] * len(a), [False] * len(a)
    for op, a0, a1, b0, b1 in sm.get_opcodes():
        if op == 'equal':
            for k in range(a1 - a0):
                _, s, e = ouvido[b0 + k]
                tempo[a0 + k] = (s, e); casados[a0 + k] = True
        elif op == 'replace' and (a1 - a0) == (b1 - b0):  # mesma quantidade: troca palavra a palavra
            for k in range(a1 - a0):
                _, s, e = ouvido[b0 + k]
                tempo[a0 + k] = (s, e); casados[a0 + k] = 'troca'
    # sem tempo: distribui pelas sílabas entre as vizinhas que têm tempo
    i = 0
    while i < len(a):
        if tempo[i] is not None:
            i += 1
            continue
        j = i
        while j < len(a) and tempo[j] is None:
            j += 1
        t0 = tempo[i - 1][1] if i > 0 else ini
        t1 = tempo[j][0] if j < len(a) else fim
        sil = [silabas(pal[k]) for k in range(i, j)]
        tot, acc = sum(sil), 0
        for k in range(i, j):
            s = t0 + (t1 - t0) * acc / tot
            acc += sil[k - i]
            tempo[k] = (s, t0 + (t1 - t0) * acc / tot)
        i = j
    return tempo, casados


def separar_falas_global(x, caminho, falas):
    """Fronteiras das falas pelo texto (20/11/2026, gravação real do ep01): a gravação do dono não
    tem pausas regulares (falas coladas: 96 trechos de voz para 48 falas). O Whisper transcreve o
    arquivo inteiro, o texto é casado com o roteiro, e cada corte entre falas vai para o ponto de
    menor energia entre a última palavra de uma e a primeira da seguinte."""
    os.environ.setdefault('HF_HOME', os.path.join(RAIZ, '.tools/hf'))
    segs, _ = whisper().transcribe(caminho, language='pt', word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
    ouvido = []
    for s in segs:
        for w in s.words:
            partes = expandir(w.word)
            d = (w.end - w.start) / max(1, len(partes))
            for k, p in enumerate(partes):
                ouvido.append((p, w.start + k * d, w.start + (k + 1) * d))
    texto = ' '.join(f['texto'] for f in falas)
    tempo, casados = casar(texto, ouvido, 0.0, len(x) / SR)
    # índice da primeira e última palavra de cada fala
    idx, k = [], 0
    for f in falas:
        n = len(f['texto'].split()); idx.append((k, k + n - 1)); k += n
    db = db_10ms(x)
    lim = db.max() - 42
    cortes = []
    for i in range(len(falas) - 1):
        b = tempo[idx[i][1]][1]           # fim da última palavra desta fala
        a = tempo[idx[i + 1][0]][0]       # início da primeira da próxima
        j0, j1 = int(min(a, b) / 0.01) - 15, int(max(a, b) / 0.01) + 15
        j0, j1 = max(0, j0), min(len(db) - 1, max(j1, j0 + 1))
        # o corte fica no meio do trecho mais silencioso (média móvel de 60 ms)
        janela = np.convolve(db[j0:j1 + 1], np.ones(6) / 6, mode='same')
        jc = j0 + int(np.argmin(janela))
        jc = max(0, jc - 6) + int(np.argmin(db[max(0, jc - 6):jc + 7]))  # o ponto mais baixo de verdade, a até 60 ms
        cortes.append(jc * 0.01)
    bordas = [0.0] + cortes + [len(x) / SR]
    seg = []
    for i in range(len(falas)):
        c0, c1 = bordas[i], bordas[i + 1]
        a = int(c0 / 0.01); b = min(int(c1 / 0.01), len(db) - 1)
        while a < b and db[a] < lim: a += 1
        while b > a and db[b] < lim: b -= 1
        seg.append((max(c0, a * 0.01 - 0.05), min(c1, b * 0.01 + 0.09)))
    taxa = sum(1 for c in casados if c is True) / max(1, len(casados))
    return seg, taxa, ouvido


def separar_falas_hibrido(x, caminho, falas):
    """Gravação com pausas de ~1 s entre as falas (pedido ao dono, 22/11/2026), mas com pausas
    internas e com o Whisper errando algumas fronteiras. Junta os dois sinais:
    o texto diz ONDE mais ou menos fica cada fronteira; os silêncios dizem EXATAMENTE onde cortar.
    Programação dinâmica escolhe, em ordem, um silêncio para cada fronteira: perto da estimativa
    do texto e, entre os próximos, o mais longo."""
    seg_txt, taxa, _ = separar_falas_global(x, caminho, falas)
    est = [(seg_txt[i][1] + seg_txt[i + 1][0]) / 2 for i in range(len(falas) - 1)]
    reg = regioes_de_fala(x, junta=0.25)
    gaps = [(reg[i][1], reg[i + 1][0]) for i in range(len(reg) - 1)]
    N, G = len(est), len(gaps)
    INF = float('inf')
    def c(i, j):
        a, b = gaps[j]; L = b - a; m = (a + b) / 2
        return abs(m - est[i]) - 1.2 * min(L, 1.6)
    D = [[INF] * G for _ in range(N)]; P = [[-1] * G for _ in range(N)]
    for j in range(G):
        D[0][j] = c(0, j)
    for i in range(1, N):
        best, bj = INF, -1
        for j in range(G):
            if j - 1 >= 0 and D[i - 1][j - 1] < best:
                best, bj = D[i - 1][j - 1], j - 1
            if best < INF:
                D[i][j] = best + c(i, j); P[i][j] = bj
    j = min(range(G), key=lambda k: D[N - 1][k])
    escolha = []
    for i in range(N - 1, -1, -1):
        escolha.append(j); j = P[i][j]
    escolha = escolha[::-1]
    cortes = [gaps[k] for k in escolha]
    seg = []
    for i in range(len(falas)):
        a = 0.0 if i == 0 else cortes[i - 1][1]
        b = len(x) / SR if i == len(falas) - 1 else cortes[i][0]
        ini, fim = refinar(x, a + 0.02, b)
        seg.append((max(ini, a - 0.03 if i else 0.0), fim))
    pausas = [cortes[i][1] - cortes[i][0] for i in range(N)]
    return seg, taxa, pausas


def alinhar(ep, origem):
    pasta = os.path.join(RAIZ, 'episodios', ep)
    falas = json.load(open(os.path.join(pasta, 'falas.json')))
    nar = os.path.join(pasta, 'narracao')
    os.makedirs(nar, exist_ok=True)
    v48 = os.path.join(nar, 'voz48k.wav')
    para_48k(origem, v48, normalizar=True)
    x = ler_wav(v48)

    reg = regioes_de_fala(x)
    rel = [f'origem: {origem}', f'duração: {len(x)/SR:.2f} s', f'trechos de voz encontrados: {len(reg)} para {len(falas)} falas']
    if os.environ.get('VOZ_SEPARA') == 'pausas':  # método antigo: exige ~1 s de pausa entre as falas
        seg = separar_falas(reg, falas)
        if seg is None:
            sys.exit('menos trechos de voz que falas')
        seg = [refinar(x, a, b) for a, b in seg]
        rel.append('fronteiras: pelas pausas')
    elif os.environ.get('VOZ_SEPARA') == 'texto':  # falas coladas (gravação sem pausas)
        seg, taxa_g, _ = separar_falas_global(x, v48, falas)
        rel.append(f'fronteiras: pelo texto (transcrição do arquivo inteiro, {taxa_g:.0%} das palavras casaram)')
    else:  # padrão: texto + silêncios
        seg, taxa_g, pausas = separar_falas_hibrido(x, v48, falas)
        curtas = [f"L{i+1}/L{i+2} ({p:.2f} s)" for i, p in enumerate(pausas) if p < 0.5]
        rel.append(f'fronteiras: texto ({taxa_g:.0%}) + silêncios; pausa entre falas: menor {min(pausas):.2f} s, mediana {sorted(pausas)[len(pausas)//2]:.2f} s')
        if curtas:
            rel.append('ATENÇÃO: fronteiras sem pausa clara: ' + ', '.join(curtas))

    saida = {'arquivo': 'voz48k.wav', 'origem': os.path.basename(origem), 'metodo': 'whisper por fala', 'linhas': {}}
    tot_c = tot_p = 0
    deslocs = []
    ancoradas = 0
    for f, (ini, fim) in zip(falas, seg):
        ouvido = transcrever_trecho(x, ini, fim, f['texto'])
        tempo, casados = casar(f['texto'], ouvido, ini, fim)
        pal = f['texto'].split()
        tot_c += sum(1 for c in casados if c is True); tot_p += len(pal)
        ant = None
        palavras = []
        for k, p in enumerate(pal):
            s, e = tempo[k]
            s0 = s
            if k > 0 and casados[k]:
                s += CORRECAO_WHISPER
            if k == 0:
                s = ini + 0.045  # a primeira palavra começa no início da voz (a borda é a subida de energia - 50 ms)
            s = min(max(s, ini + 0.04), fim - 0.04)
            if ant is not None:
                s = max(s, ant + 0.04)
            ant = s
            deslocs.append(abs(s - s0))
            palavras.append({'p': p, 'ini': round(s, 3), 'fim': round(max(s + 0.04, min(e, fim)), 3)})
        ini, fim, palavras = encostar_na_voz(x, ini, fim, palavras)
        palavras, mx = ancorar_nas_pausas(x, ini, fim, palavras)
        ancoradas += mx
        saida['linhas'][f['id']] = {'ini': round(ini, 3), 'fim': round(fim, 3), 'palavras': palavras}
        rel.append(f"{f['id']}: {ini:.2f}–{fim:.2f} s · ouvido: {' '.join(w for w, _, _ in ouvido)}")
    json.dump(saida, open(os.path.join(nar, 'tempos.json'), 'w'), ensure_ascii=False, indent=1)
    taxa = tot_c / max(1, tot_p)
    rel.insert(3, f'palavras do texto reconhecidas: {tot_c}/{tot_p} ({taxa:.0%})')
    rel.insert(4, f'ajuste dos inícios (correção de {1000*CORRECAO_WHISPER:.0f} ms e bordas): médio {1000*np.mean(deslocs):.0f} ms, máximo {1000*max(deslocs):.0f} ms')
    rel.insert(5, f'palavras reancoradas nas pausas internas: {ancoradas}')
    if taxa < 0.7:
        rel.append('ATENÇÃO: o texto lido difere bastante do roteiro; conferir os disparos por palavra.')
    open(os.path.join(nar, 'relatorio.txt'), 'w').write('\n'.join(rel) + '\n')
    print('\n'.join(rel))


# ------------------------------------------------------------------ voz-guia com tempos exatos
def sintetizar(texto, lentidao, modelo=VOZ_GUIA):
    """Fala Piper + início de cada palavra (amostras), pela duração dos fonemas."""
    from piper import PiperVoice, SynthesisConfig
    v = sintetizar.vozes.get(modelo)
    if v is None:
        v = sintetizar.vozes[modelo] = PiperVoice.load(os.path.join(RAIZ, '.tools/voz', modelo), include_alignments=True)
    audio, inicios, n, marca, fim_fala = [], [], 0, None, 0
    for ch in v.synthesize(texto, syn_config=SynthesisConfig(length_scale=lentidao), include_alignments=True):
        if ch.phoneme_alignments is None:
            raise SystemExit('Piper sem alinhamento de fonemas: instale piper-tts[alignment] (requirements.txt)')
        for al in ch.phoneme_alignments:
            k = int(al.num_samples)
            if al.phoneme == '^':
                marca = n + k
            elif al.phoneme == ' ':
                marca = n + k // 2
            elif marca is not None and al.phoneme not in ('.', ',', '$', '_', '!', '?', ':', ';'):
                inicios.append(marca); marca = None
            if al.phoneme not in ('$', '_', '^', ' ', '.', ',', '!', '?', ':', ';'):
                fim_fala = n + k
            n += k
        audio.append(ch.audio_int16_array)
    return np.concatenate(audio), inicios, fim_fala, v.config.sample_rate


def guia(ep):
    pasta = os.path.join(RAIZ, 'episodios', ep)
    falas = json.load(open(os.path.join(pasta, 'falas.json')))
    nar = os.path.join(pasta, 'narracao')
    tmp = os.path.join(nar, '_guia')
    os.makedirs(tmp, exist_ok=True)
    PAUSA = 1.6
    partes, t, saida = [], PAUSA, {'arquivo': 'voz48k.wav', 'origem': 'guia Piper ' + VOZ_GUIA, 'metodo': 'piper (exato)', 'linhas': {}}
    sr = None
    for f in falas:
        y, inicios, fim_fala, sr = sintetizar(f['texto'], f.get('guia_lentidao', 1.08))
        pal = f['texto'].split()
        if len(inicios) != len(pal):
            # o Piper às vezes junta duas palavras na fala ("que escurece" vira uma só): distribui pelas sílabas
            print(f"aviso {f['id']}: Piper deu {len(inicios)} palavras para {len(pal)}; tempos por sílaba nesta fala")
            s0, s1 = inicios[0], fim_fala
            sil = [silabas(p) for p in pal]; tot, acc, inicios = sum(sil), 0, []
            for s in sil:
                inicios.append(int(s0 + (s1 - s0) * acc / tot)); acc += s
        ini = t + max(0, inicios[0] / sr - 0.04)
        fim = t + fim_fala / sr + 0.06
        palavras = []
        for k, p in enumerate(pal):
            s = t + inicios[k] / sr
            e = t + (inicios[k + 1] / sr if k + 1 < len(pal) else fim_fala / sr)
            palavras.append({'p': p, 'ini': round(s, 3), 'fim': round(e, 3)})
        saida['linhas'][f['id']] = {'ini': round(ini, 3), 'fim': round(fim, 3), 'palavras': palavras}
        partes += [np.zeros(int(PAUSA * sr), np.int16), y]  # cada fala é precedida por uma pausa
        t += len(y) / sr + PAUSA
    partes.append(np.zeros(int(PAUSA * sr), np.int16))
    bruto = os.path.join(tmp, 'guia_completa.wav')
    with wave.open(bruto, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(np.concatenate(partes).tobytes())
    para_48k(bruto, os.path.join(nar, 'voz48k.wav'))
    json.dump(saida, open(os.path.join(nar, 'tempos.json'), 'w'), ensure_ascii=False, indent=1)
    rel = [f'voz-guia {VOZ_GUIA}: tempos exatos pelos fonemas do Piper (sem reconhecimento)', f'duração: {t:.2f} s']
    rel += [f"{k}: {l['ini']:.2f}–{l['fim']:.2f} s" for k, l in saida['linhas'].items()]
    open(os.path.join(nar, 'relatorio.txt'), 'w').write('\n'.join(rel) + '\n')
    print('\n'.join(rel))


sintetizar.vozes = {}

# ------------------------------------------------------------------ narração entregue fala por fala (ep02 em diante)
def respiracoes(x, base=0.0):
    """Respirações e ruídos de boca: trechos curtos (< 0,25 s) muito abaixo da fala (18 dB ou mais) antes de uma
    palavra. Medido no ep02 (voz clonada): 15 casos de -20 a -33 dB. Devolve [(ini, fim)] em s (+ base)."""
    db = db_10ms(x)
    regs = regioes_de_fala(x, junta=0.1, minimo=0.03)
    voz_db = db[db > np.percentile(db, 99.5) - 40]
    if not len(voz_db) or len(regs) < 2:
        return []
    med = np.median(voz_db)
    out = []
    for i, (p, q) in enumerate(regs[:-1]):
        pk = db[int(p * 100):int(q * 100) + 1].max()
        if q - p < 0.25 and pk < med - 18 and regs[i + 1][0] - q > 0.08:
            out.append((base + p, base + q))
    return out

def lufs_de(x):
    tmp = os.path.join(RAIZ, 'saida', 'testes'); os.makedirs(tmp, exist_ok=True)
    p = os.path.join(tmp, '_lufs.wav'); gravar_wav(p, x)
    r = subprocess.run([FF, '-hide_banner', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(r[r.rfind('Summary'):].split('I:')[1].split()[0])


def montar_falas(ep, pasta):
    """Monta a narração a partir de um arquivo por fala (Lnn.mp3 = fala Lnn do falas.json).

    Cada fala: corta o silêncio da ponta (deixa 70 ms antes da primeira sílaba e 180 ms depois da última,
    com fade de 15/70 ms), iguala o volume entre falas pela metade (VOZ_IGUALA, padrão 0,75: sobra um pouco da
    variação de interpretação) e aplica os ajustes de intenção de falas.json ("ganho_db"). As pausas DENTRO de
    cada fala não são mexidas (são interpretação). As falas vão para voz48k.wav com 1 s de silêncio entre elas
    (só um recipiente: quem decide o intervalo no vídeo é a montagem, pelos blocos do episódio).
    Depois o Whisper (VOZ_MODELO) marca as palavras de cada fala com o texto como dica."""
    pasta_ep = os.path.join(RAIZ, 'episodios', ep)
    falas = json.load(open(os.path.join(pasta_ep, 'falas.json')))
    nar = os.path.join(pasta_ep, 'narracao'); os.makedirs(nar, exist_ok=True)
    alvo, iguala = -21.0, float(os.environ.get('VOZ_IGUALA', '0.75'))
    pedacos, posicoes, rel = [np.zeros(int(0.5 * SR), np.float32)], [], []
    t = 0.5
    for f in falas:
        n = int(f['id'][1:])
        arq = next((os.path.join(pasta, nome) for nome in (f'L{n:02d}.mp3', f'L{n}.mp3', f'L{n:02d}.wav') if os.path.exists(os.path.join(pasta, nome))), None)
        if not arq:
            sys.exit(f'falta o arquivo da fala {f["id"]} em {pasta}')
        r = subprocess.run([FF, '-v', 'error', '-i', arq, '-ac', '1', '-ar', str(SR), '-af', 'highpass=f=40', '-f', 'f32le', '-'], capture_output=True, check=True)
        x = np.frombuffer(r.stdout, dtype=np.float32).copy()
        regs = regioes_de_fala(x, junta=0.12, minimo=0.05)
        a, b = max(0.0, regs[0][0] - 0.07), min(len(x) / SR, regs[-1][1] + 0.18)
        y = x[int(a * SR):int(b * SR)].copy()
        fi, fo = int(0.015 * SR), int(0.07 * SR)
        y[:fi] *= np.linspace(0, 1, fi); y[-fo:] *= np.linspace(1, 0, fo) ** 1.5
        # respirações: abaixa (não apaga) — tirar de vez deixa buracos e a fala soa colada
        resp_db = float(os.environ.get('VOZ_RESPIRA_DB', '-10'))
        nresp = 0
        for p, q in respiracoes(y):
            i0, i1, r = int((p - 0.02) * SR), int((q + 0.02) * SR), int(0.015 * SR)
            env = np.ones(i1 - i0, np.float32) * 10 ** (resp_db / 20)
            env[:r] = np.linspace(1, env[r], r); env[-r:] = np.linspace(env[-r - 1], 1, r)
            y[max(0, i0):i1] *= env[:len(y[max(0, i0):i1])]; nresp += 1
        L = lufs_de(y)
        g = float(np.clip(iguala * (alvo - L), -3, 3)) + f.get('ganho_db', 0)
        y *= 10 ** (g / 20)
        pedacos += [y, np.zeros(SR, np.float32)]
        posicoes.append((t, t + len(y) / SR))
        rel.append(f"{f['id']}: arquivo {os.path.basename(arq)} · {len(x)/SR:.2f} s, voz {a:.2f}–{b:.2f} s · {L:.1f} LUFS, ganho {g:+.1f} dB, respirações abaixadas: {nresp}")
        t += len(y) / SR + 1.0
    v = np.concatenate(pedacos)
    pk = np.abs(v).max()
    if pk > 0.89:
        v *= 0.89 / pk
    gravar_wav(os.path.join(nar, 'voz48k.wav'), v)
    saida = {'arquivo': 'voz48k.wav', 'origem': os.path.relpath(pasta, RAIZ), 'metodo': f"uma fala por arquivo + whisper {os.environ.get('VOZ_MODELO', 'small')} por fala", 'linhas': {}}
    tot_c = tot_p = 0
    for f, (ini, fim) in zip(falas, posicoes):
        ouvido = transcrever_trecho(v, ini, fim, f['texto'])
        tempo, casados = casar(f['texto'], ouvido, ini, fim)
        pal = f['texto'].split()
        tot_c += sum(1 for c in casados if c is True); tot_p += len(pal)
        palavras, ant = [], None
        for k, p in enumerate(pal):
            s, e = tempo[k]
            if k > 0 and casados[k]:
                s += CORRECAO_WHISPER
            if k == 0:
                s = ini + 0.07  # a primeira sílaba começa 70 ms depois do corte
            s = min(max(s, ini + 0.04), fim - 0.04)
            if ant is not None:
                s = max(s, ant + 0.04)
            ant = s
            palavras.append({'p': p, 'ini': round(s, 3), 'fim': round(max(s + 0.04, min(e, fim)), 3)})
        palavras, _ = ancorar_nas_pausas(v, ini, fim, palavras)
        saida['linhas'][f['id']] = {'ini': round(ini, 3), 'fim': round(fim, 3), 'palavras': palavras}
        rel.append(f"{f['id']} ouvido: {' '.join(w for w, _, _ in ouvido)}")
    json.dump(saida, open(os.path.join(nar, 'tempos.json'), 'w'), ensure_ascii=False, indent=1)
    rel.insert(0, f'origem: {os.path.relpath(pasta, RAIZ)} ({len(falas)} arquivos, um por fala)')
    rel.insert(1, f'palavras do texto reconhecidas: {tot_c}/{tot_p} ({tot_c / max(1, tot_p):.0%})')
    open(os.path.join(nar, 'relatorio.txt'), 'w').write('\n'.join(rel) + '\n')
    print('\n'.join(rel[:2]))


if __name__ == '__main__':
    cmd, ep = sys.argv[1], sys.argv[2]
    if cmd == 'guia':
        guia(ep)
    elif cmd == 'alinhar':
        alinhar(ep, sys.argv[3])
    elif cmd == 'falas':  # narração em arquivos separados, um por fala (Lnn.mp3)
        montar_falas(ep, sys.argv[3])
    elif cmd == 'ancorar':  # só reancora as palavras de um tempos.json já feito (sem rodar o Whisper de novo)
        nar = os.path.join(RAIZ, 'episodios', ep, 'narracao')
        x = ler_wav(os.path.join(nar, 'voz48k.wav'))
        d = json.load(open(os.path.join(nar, 'tempos.json')))
        tot = 0
        for lid, l in d['linhas'].items():
            l['ini'], l['fim'], l['palavras'] = encostar_na_voz(x, l['ini'], l['fim'], l['palavras'])
            l['palavras'], mx = ancorar_nas_pausas(x, l['ini'], l['fim'], l['palavras'])
            tot += mx
        json.dump(d, open(os.path.join(nar, 'tempos.json'), 'w'), ensure_ascii=False, indent=1)
        print(f'palavras reancoradas: {tot}')
    else:
        sys.exit(__doc__)

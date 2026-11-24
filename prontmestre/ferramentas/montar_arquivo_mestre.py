#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
MONTAR O ARQUIVO MESTRE DO COBAIA PROFISSIONAL (roda dentro do repositório de produção)

    python3 prontmestre/ferramentas/montar_arquivo_mestre.py

O que faz:
  1. escolhe os arquivos (regras em SELECAO, abaixo): o projeto de produção (cobaia/ e .kiro/), o material
     histórico que explica a origem do canal e o acervo (vídeo final aprovado do ep02 em 1080p);
  2. divide sem perda todo arquivo maior que FATIA em fatias numeradas (.fatia01, .fatia02...);
  3. distribui tudo em pacotes parte_NNN_<assunto>.zip com no máximo MAX_ZIP bytes e MAX_ARQ arquivos;
  4. confere cada zip (reabre, testa o CRC de cada arquivo, conta, mede) e registra o SHA-256 de cada
     arquivo e de cada pacote em prontmestre/conhecimento/inventario.json e 09_INVENTARIO.md;
  5. grava prontmestre/SHA256SUMS.txt e prontmestre/CONFERENCIA_DOS_PACOTES.md (tamanhos, quantidades,
     limites e o plano de transferências).

Os zips são determinísticos (data fixa, ordem fixa): rodar de novo sem mudar nada dá os mesmos arquivos.
Só usa a biblioteca padrão do Python 3.8+.

Limites (pedido do dono, 24/11/2026): arquivo < 25 MB (preferência 20 MB), até ~80 arquivos e até 30 MB
por transferência (preferência 60-70 arquivos e 25 MB). Usamos margem: zip <= 20 000 000 bytes e <= 70
arquivos; transferência sugerida <= 25 000 000 bytes e <= 60 arquivos.
"""
import fnmatch
import hashlib
import json
import os
import subprocess
import sys
import zipfile
import zlib

MAX_ZIP = 20_000_000       # bytes por pacote (decimal: 20 MB = 19,07 MiB)
MAX_ARQ = 70               # arquivos dentro de cada pacote
FATIA = 19_000_000         # arquivos maiores que isto viram fatias deste tamanho
MAX_TRANSF = 25_000_000    # tamanho sugerido por transferência
MAX_TRANSF_ARQ = 60        # arquivos sugeridos por transferência
DATA_FIXA = (2026, 11, 24, 0, 0, 0)

AQUI = os.path.dirname(os.path.abspath(__file__))
PM = os.path.dirname(AQUI)                 # .../prontmestre
RAIZ = os.path.dirname(PM)                 # raiz do repositório
PACOTES = os.path.join(PM, 'pacotes')
CONHEC = os.path.join(PM, 'conhecimento')

# ---------------------------------------------------------------- seleção
# Cada grupo vira um ou mais pacotes seguidos. "essencial" = precisa para reconstruir;
# "historico" = só referência; "acervo" = opcional (vídeo final 1080p, pode ser refeito pelo render).
MIDIA_FINAL = 'cobaia/entregas/*/*_1080p_parte-*.mp4'
SELECAO = [
    # (assunto do pacote, grupo, filtro sobre os arquivos do git, função caminho no repo -> caminho no arquivo)
    ('motor_ferramentas_e_manual', 'essencial',
     lambda p: p.startswith('.kiro/') or (p.startswith('cobaia/') and (p.count('/') == 1 or p.split('/')[1] in ('motor', 'testes', 'MANUAL'))),
     lambda p: 'repositorio/' + p),
    ('artes_fontes_e_thumbnails', 'essencial',
     lambda p: p.split('/')[:2] in (['cobaia', 'assets'], ['cobaia', 'canal']),
     lambda p: 'repositorio/' + p),
    ('episodios', 'essencial',
     lambda p: p.startswith('cobaia/episodios/'),
     lambda p: 'repositorio/' + p),
    ('narracoes_originais', 'essencial',
     lambda p: p.startswith('cobaia/entrada/'),
     lambda p: 'repositorio/' + p),
    ('entregas_relatorios_e_720p', 'essencial',
     lambda p: p.startswith('cobaia/entregas/') and not fnmatch.fnmatch(p, MIDIA_FINAL),
     lambda p: 'repositorio/' + p),
]
# material histórico, fora de cobaia/ (só conhecimento; nada operacional de outros canais)
HISTORICO = [(f'2/{n}', f'historico/pacote_de_conhecimento_original/{n}') for n in (
    '01_proposta_do_canal.md', '02_pesquisa_monke_e_mercado.md', '03_aprendizados_quase_disse.md', '04_aprendizados_bovonel.md',
    '05_referencias_discipline_ifverse_ifhumans.md', '06_roteiro_metodo.md', '07_personagens_e_atuacao.md', '08_direcao_de_arte_e_camera.md',
    '09_arquitetura_do_motor.md', '10_audio_narracao_sincronia.md', '11_render_qa_entrega.md', '12_titulos_thumbs_publicacao.md',
    '13_reconstrucao_do_zero.md', '14_historico_decisoes_e_pendencias.md', '15_o_que_construir_para_o_canal_novo.md', 'PROMPT_MESTRE_NOVO_CANAL.md')] + [
    ('1/33-canal-novo-pesquisa-e-proposta.md', 'historico/pesquisa_monke_e_mercado/33-canal-novo-pesquisa-e-proposta.md'),
    ('1/monke_videos.json', 'historico/pesquisa_monke_e_mercado/dados/monke_videos.json'),
    ('1/detalhes.json', 'historico/pesquisa_monke_e_mercado/dados/detalhes.json'),
    ('2/coletar.py', 'historico/pesquisa_monke_e_mercado/dados/coletar.py'),
    ('2/ids.txt', 'historico/pesquisa_monke_e_mercado/dados/ids.txt'),
    ('Narracaocobaia1.mp3', 'historico/gravacoes/Narracaocobaia1.mp3'),
    ('prontmestre/ferramentas/textos/LEIA_historico.md', 'historico/LEIA.md'),
]
EXTRAS_REPOSITORIO = [('prontmestre/ferramentas/textos/LEIA_repositorio.md', 'repositorio/LEIA.md')]
ACERVO = ('acervo_ep02_1080p', 'acervo', lambda p: fnmatch.fnmatch(p, 'cobaia/entregas/ep02/*_1080p_parte-*.mp4'),
          lambda p: 'acervo/ep02_v2_1080p/' + os.path.basename(p))
EXTRAS_ACERVO = [('cobaia/entregas/ep02/COMO_JUNTAR.md', 'acervo/ep02_v2_1080p/COMO_JUNTAR.md')]


# cópia em texto da documentação de produção, para ler sem extrair nada (refeita a cada montagem)
DOCS = ['cobaia/MANUAL/*.md', 'cobaia/BIBLIA.md', 'cobaia/DECISOES.md', 'cobaia/README.md', 'cobaia/GRAVACAO.md',
        '.kiro/steering/*.md', 'cobaia/canal/CANAL.md', 'cobaia/episodios/*/ROTEIRO.md', 'cobaia/episodios/*/FONTES.md',
        'cobaia/episodios/*/GRAVAR.md', 'cobaia/episodios/*/PUBLICACAO.md', 'cobaia/entregas/*/COMO_JUNTAR.md']


def sincronizar_docs(rastreados):
    import shutil
    dest = os.path.join(CONHEC, 'documentacao_do_projeto')
    if os.path.isdir(dest):
        shutil.rmtree(dest)
    n = 0
    for p in sorted(rastreados):
        if any(fnmatch.fnmatch(p, g) for g in DOCS):
            alvo = os.path.join(dest, *p.split('/'))
            os.makedirs(os.path.dirname(alvo), exist_ok=True)
            shutil.copyfile(os.path.join(RAIZ, p), alvo)
            n += 1
    return n


def sha(b):
    return hashlib.sha256(b).hexdigest()


def ler(p):
    with open(os.path.join(RAIZ, p), 'rb') as f:
        return f.read()


def git(*a):
    return subprocess.run(['git', '-C', RAIZ, *a], capture_output=True, text=True, check=True).stdout


def comprimido(dados):
    # deflate só quando vale a pena (texto, código, wav); mp3/mp4/jpg/png vão guardados como estão
    c = zlib.compressobj(9, zlib.DEFLATED, -15)
    z = c.compress(dados) + c.flush()
    return (zipfile.ZIP_DEFLATED, len(z)) if len(z) < 0.95 * len(dados) else (zipfile.ZIP_STORED, len(dados))


class Montador:
    def __init__(self):
        self.pacotes = []      # {nome, grupo, assunto, entradas: [(arcname, bytes, modo, exec)]}
        self.arquivos = []     # inventário por arquivo original
        self.n = 1             # parte_001 fica reservada para o conhecimento

    def novo(self, assunto, grupo):
        self.n += 1
        p = {'nome': 'parte_%03d_%s.zip' % (self.n, assunto), 'grupo': grupo, 'assunto': assunto, 'entradas': [], 'est': 22}
        self.pacotes.append(p)
        return p

    def adicionar_grupo(self, assunto, grupo, itens):
        # itens: [(caminho no repo, caminho no arquivo)] em ordem
        atual = None
        for orig, arc in itens:
            dados = ler(orig)
            exe = os.access(os.path.join(RAIZ, orig), os.X_OK) and orig.endswith(('.sh', '.py'))
            reg = {'caminho': arc, 'origem': orig, 'tamanho': len(dados), 'sha256': sha(dados), 'grupo': grupo}
            if exe:
                reg['executavel'] = True
            pedacos = [(arc, dados)] if len(dados) <= FATIA else [
                ('%s.fatia%02d' % (arc, i + 1), dados[k:k + FATIA]) for i, k in enumerate(range(0, len(dados), FATIA))]
            if len(pedacos) > 1:
                reg['fatias'] = []
            for nome, b in pedacos:
                modo, tam = comprimido(b)
                custo = 30 + 46 + 2 * len(nome.encode()) + tam
                if atual is None or atual['est'] + custo > MAX_ZIP * 0.995 or len(atual['entradas']) >= MAX_ARQ:
                    atual = self.novo(assunto, grupo)
                atual['entradas'].append((nome, b, modo, exe))
                atual['est'] += custo
                if 'fatias' in reg:
                    reg['fatias'].append({'nome': nome, 'pacote': atual['nome'], 'tamanho': len(b), 'sha256': sha(b)})
                else:
                    reg['pacote'] = atual['nome']
            self.arquivos.append(reg)


def gravar_zip(caminho, entradas):
    tmp = caminho + '.tmp'
    with zipfile.ZipFile(tmp, 'w', compresslevel=9) as zf:
        for nome, b, modo, exe in entradas:
            zi = zipfile.ZipInfo(nome, date_time=DATA_FIXA)
            zi.compress_type = modo
            zi.create_system = 3
            zi.external_attr = (0o100755 if exe else 0o100644) << 16
            zf.writestr(zi, b)
    with zipfile.ZipFile(tmp) as zf:  # confere antes de aceitar
        ruim = zf.testzip()
        if ruim:
            raise SystemExit('zip corrompido: %s em %s' % (ruim, caminho))
        if len(zf.namelist()) != len(entradas):
            raise SystemExit('quantidade errada em ' + caminho)
    os.replace(tmp, caminho)
    with open(caminho, 'rb') as f:
        b = f.read()
    return len(b), sha(b)


def plano_transferencias(lista):
    # lista: [(nome, tamanho, grupo)]; um lote nunca mistura grupos (o essencial fica separado do opcional)
    lotes, atual, tam, gr = [], [], 0, None
    for nome, t, g in lista:
        g = 'essencial' if g == 'conhecimento' else g
        if atual and (tam + t > MAX_TRANSF or len(atual) + 1 > MAX_TRANSF_ARQ or g != gr):
            lotes.append((gr, atual)); atual, tam = [], 0
        atual.append(nome); tam += t; gr = g
    if atual:
        lotes.append((gr, atual))
    return lotes


def main():
    rastreados = [p for p in git('ls-files', '-z').split('\0') if p]
    sujos = [l[3:] for l in git('status', '--porcelain').splitlines() if not l[3:].startswith('prontmestre/')]
    commit = git('rev-parse', '--short', 'HEAD').strip()
    print('documentação copiada para conhecimento/documentacao_do_projeto/:', sincronizar_docs(rastreados), 'arquivos')
    import shutil
    shutil.copyfile(os.path.join(CONHEC, '00_LEIA_PRIMEIRO.md'), os.path.join(PM, 'LEIA_PRIMEIRO.md'))  # a mesma página na raiz
    M = Montador()

    # 1 · projeto (só o que o git guarda: o resto é gerado ou baixado pelo preparar.sh)
    usados = set()
    for assunto, grupo, filtro, mapa in SELECAO:
        itens = [(p, mapa(p)) for p in sorted(rastreados) if p not in usados and filtro(p) and not fnmatch.fnmatch(p, MIDIA_FINAL)]
        usados.update(p for p, _ in itens)
        if assunto == 'motor_ferramentas_e_manual':
            itens = EXTRAS_REPOSITORIO + itens
        M.adicionar_grupo(assunto, grupo, itens)
    # 2 · histórico
    M.adicionar_grupo('historico', 'historico', HISTORICO)
    # 3 · acervo
    assunto, grupo, filtro, mapa = ACERVO
    M.adicionar_grupo(assunto, grupo, EXTRAS_ACERVO + [(p, mapa(p)) for p in sorted(rastreados) if filtro(p)])

    # arquivos do projeto que ficaram de fora de propósito (vídeos 1080p dos episódios fora do acervo)
    fora = sorted(p for p in rastreados if p.startswith(('cobaia/', '.kiro/')) and p not in usados and not ACERVO[2](p))

    os.makedirs(PACOTES, exist_ok=True)
    for p in M.pacotes:
        p['tamanho'], p['sha256'] = gravar_zip(os.path.join(PACOTES, p['nome']), p['entradas'])
        p['arquivos'] = len(p['entradas'])

    # 4 · conhecimento (parte_001): os textos e as ferramentas, mais o inventário de tudo
    conhec = []
    for base, pref in ((CONHEC, 'conhecimento/'), (AQUI, 'ferramentas/')):
        for dp, dn, fn in os.walk(base):
            dn[:] = sorted(d for d in dn if d != '__pycache__')
            for f in sorted(fn):
                rel = os.path.relpath(os.path.join(dp, f), base).replace(os.sep, '/')
                if pref == 'conhecimento/' and rel in ('inventario.json', '09_INVENTARIO.md'):
                    continue
                conhec.append((os.path.relpath(os.path.join(dp, f), RAIZ).replace(os.sep, '/'), pref + rel))
    regs = []
    for orig, arc in conhec:
        b = ler(orig)
        regs.append({'caminho': arc, 'origem': orig, 'tamanho': len(b), 'sha256': sha(b), 'grupo': 'conhecimento', 'pacote': 'parte_001_conhecimento.zip',
                     **({'executavel': True} if arc.endswith('.py') else {})})
    n001 = len(conhec) + 2  # + inventario.json + 09_INVENTARIO.md
    pac = [{'nome': 'parte_001_conhecimento.zip', 'grupo': 'conhecimento', 'assunto': 'conhecimento', 'arquivos': n001, 'tamanho': None, 'sha256': None}] + \
          [{k: p[k] for k in ('nome', 'grupo', 'assunto', 'arquivos', 'tamanho', 'sha256')} for p in M.pacotes]
    inv_md = inventario_md(pac, regs + M.arquivos, fora, commit)
    with open(os.path.join(CONHEC, '09_INVENTARIO.md'), 'w', encoding='utf-8') as f:
        f.write(inv_md)
    b = inv_md.encode('utf-8')
    regs.append({'caminho': 'conhecimento/09_INVENTARIO.md', 'origem': 'prontmestre/conhecimento/09_INVENTARIO.md', 'tamanho': len(b), 'sha256': sha(b), 'grupo': 'conhecimento', 'pacote': 'parte_001_conhecimento.zip'})
    inv = {'versao': '2026-11-24', 'commit': commit, 'limites': {'max_zip': MAX_ZIP, 'max_arquivos_por_zip': MAX_ARQ, 'fatia': FATIA},
           'pacotes': pac, 'arquivos': regs + M.arquivos, 'fora_de_proposito': fora}
    with open(os.path.join(CONHEC, 'inventario.json'), 'w', encoding='utf-8') as f:
        json.dump(inv, f, ensure_ascii=False, indent=1)
    ent = [(arc, ler(orig), comprimido(ler(orig))[0], arc.endswith('.py')) for orig, arc in conhec + [
        ('prontmestre/conhecimento/09_INVENTARIO.md', 'conhecimento/09_INVENTARIO.md'), ('prontmestre/conhecimento/inventario.json', 'conhecimento/inventario.json')]]
    t1, s1 = gravar_zip(os.path.join(PACOTES, 'parte_001_conhecimento.zip'), sorted(ent))
    todos = [('parte_001_conhecimento.zip', t1, s1, n001, 'conhecimento')] + [(p['nome'], p['tamanho'], p['sha256'], p['arquivos'], p['grupo']) for p in M.pacotes]

    # 5 · limpar pacotes antigos, conferir limites e gravar SHA256SUMS e a conferência
    validos = {t[0] for t in todos}
    for f in os.listdir(PACOTES):
        if f not in validos:
            os.remove(os.path.join(PACOTES, f))
    erros = [f'{n}: {t} bytes' for n, t, *_ in todos if t > MAX_ZIP] + [f'{n}: {k} arquivos' for n, _, _, k, _ in todos if k > MAX_ARQ]
    with open(os.path.join(PM, 'SHA256SUMS.txt'), 'w', encoding='utf-8', newline='\n') as f:
        for n, t, s, k, g in todos:
            f.write(f'{s}  pacotes/{n}\n')
    with open(os.path.join(PM, 'CONFERENCIA_DOS_PACOTES.md'), 'w', encoding='utf-8') as f:
        f.write(conferencia_md(todos, erros, commit, sujos))
    print(f'{len(todos)} pacotes, {sum(t for _, t, *_ in todos) / 1e6:.1f} MB, {len(inv["arquivos"])} arquivos no inventário')
    for n, t, s, k, g in todos:
        print(f'  {n:48s} {t / 1e6:6.2f} MB {k:3d} arquivos  [{g}]')
    if sujos:
        print('AVISO: há arquivos não commitados fora de prontmestre/ (o pacote usa o que está no disco):', *sujos[:10], sep='\n  ')
    if erros:
        raise SystemExit('LIMITE ULTRAPASSADO: ' + '; '.join(erros))
    print('limites conferidos: todo pacote <= %d bytes e <= %d arquivos' % (MAX_ZIP, MAX_ARQ))


def inventario_md(pac, arquivos, fora, commit):
    L = ['# 9 · Inventário do Arquivo Mestre', '',
         f'Gerado por `ferramentas/montar_arquivo_mestre.py` a partir do commit `{commit}` do repositório `Kerleyteodoro/Canal-novo`. '
         'O mesmo conteúdo, em formato para programa, está em `inventario.json` (é ele que o `restaurar.py` usa).', '',
         'O tamanho e o SHA-256 da `parte_001_conhecimento.zip` não cabem aqui, porque este arquivo está dentro dela. Eles estão em `SHA256SUMS.txt` e em `CONFERENCIA_DOS_PACOTES.md`, na pasta `prontmestre/`.', '',
         '## Pacotes', '', '| Pacote | Grupo | Arquivos | Tamanho | SHA-256 |', '|---|---|---|---|---|']
    for p in pac:
        L.append('| `%s` | %s | %d | %s | %s |' % (p['nome'], p['grupo'], p['arquivos'], '%.2f MB' % (p['tamanho'] / 1e6) if p['tamanho'] else 'ver SHA256SUMS.txt',
                                                 '`%s`' % p['sha256'] if p['sha256'] else 'ver SHA256SUMS.txt'))
    L += ['', '## Arquivos divididos em fatias (sem perda)', '',
          'Arquivos maiores que %d bytes foram cortados em fatias. O `restaurar.py` junta e confere. À mão: Windows `copy /b A.fatia01 + A.fatia02 A`; Mac e Linux `cat A.fatia01 A.fatia02 > A`.' % FATIA, '',
          '| Arquivo | Tamanho | Fatias (pacote) | SHA-256 do arquivo inteiro |', '|---|---|---|---|']
    for a in arquivos:
        if a.get('fatias'):
            L.append('| `%s` | %.2f MB | %s | `%s` |' % (a['caminho'], a['tamanho'] / 1e6, ', '.join('%s (`%s`)' % (os.path.basename(z['nome']).split('.')[-1], z['pacote'][:9]) for z in a['fatias']), a['sha256']))
    L += ['', '## Todos os arquivos', '', '| Caminho no arquivo | Origem no repositório | Tamanho (bytes) | Pacote | SHA-256 |', '|---|---|---|---|---|']
    for a in arquivos:
        pk = a.get('pacote') or ', '.join(sorted({z['pacote'][:9] for z in a['fatias']}))
        L.append('| `%s` | `%s` | %d | %s | `%s` |' % (a['caminho'], a['origem'], a['tamanho'], pk[:9], a['sha256']))
    L.append('| `conhecimento/inventario.json` | (gerado) | – | parte_001 | (o próprio inventário) |')
    L += ['', '## Ficaram de fora de propósito', '',
          'Estes arquivos do projeto não entram nos pacotes. Eles continuam no repositório e podem ser refeitos pelo render (ver `08_AUDITORIA_E_LIMITES.md`):', '']
    L += ['- `%s`' % p for p in fora] or ['- (nenhum)']
    return '\n'.join(L) + '\n'


def conferencia_md(todos, erros, commit, sujos):
    tot = sum(t for _, t, *_ in todos)
    L = ['# Conferência dos pacotes do Arquivo Mestre', '',
         f'Gerado por `ferramentas/montar_arquivo_mestre.py` (commit `{commit}`). Cada zip foi reaberto, cada arquivo de dentro teve o CRC testado, e a quantidade e o tamanho foram medidos depois de gravar.', '',
         '| Limite pedido pelo dono | Limite usado | Resultado |', '|---|---|---|',
         '| arquivo individual < 25 MB (preferência 20 MB) | pacote ≤ %d bytes (20 MB) | maior pacote: %.2f MB |' % (MAX_ZIP, max(t for _, t, *_ in todos) / 1e6),
         '| até ~80 arquivos por transferência (preferência 60-70) | ≤ %d arquivos por pacote, ≤ %d por transferência | maior pacote: %d arquivos |' % (MAX_ARQ, MAX_TRANSF_ARQ, max(k for *_, k, _ in todos)),
         '| até 30 MB por transferência (preferência 25 MB) | ≤ %d bytes por transferência | ver plano abaixo |' % MAX_TRANSF, '',
         'Resultado: **%s**' % ('todos os pacotes dentro dos limites' if not erros else 'LIMITE ULTRAPASSADO: ' + '; '.join(erros)), '',
         f'Total: {len(todos)} pacotes, {tot / 1e6:.1f} MB.', '',
         '## Pacotes', '', '| Pacote | Grupo | Arquivos dentro | Tamanho | SHA-256 |', '|---|---|---|---|---|']
    for n, t, s, k, g in todos:
        L.append(f'| `{n}` | {g} | {k} | {t / 1e6:.2f} MB ({t} bytes) | `{s}` |')
    L += ['', '## Plano de transferências (para baixar ou enviar em lotes)', '',
          'Cada lote fica abaixo de 25 MB e de 60 arquivos. Os grupos: **conhecimento** e **essencial** são obrigatórios para reconstruir; **historico** é só referência; **acervo** é opcional (vídeo final 1080p do ep02).', '']
    pares = [('LEIA_PRIMEIRO.md', 8000, 'conhecimento'), ('SHA256SUMS.txt', 4000, 'conhecimento')] + [(n, t, g) for n, t, _, _, g in todos]
    for i, (g, lote) in enumerate(plano_transferencias(pares), 1):
        L.append('- **Lote %d** (%s): %s' % (i, g, ', '.join('`%s`' % x for x in lote)))
    if sujos:
        L += ['', 'Aviso: no momento da montagem havia arquivos não commitados fora de `prontmestre/`: ' + ', '.join('`%s`' % s for s in sujos[:10])]
    return '\n'.join(L) + '\n'


if __name__ == '__main__':
    main()

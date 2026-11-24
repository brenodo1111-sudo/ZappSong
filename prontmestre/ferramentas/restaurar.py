#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
RESTAURAR O ARQUIVO MESTRE DO COBAIA PROFISSIONAL

Junta os pacotes parte_NNN_*.zip, confere cada um e devolve a estrutura original, arquivo por arquivo,
com o SHA-256 conferido. Só usa a biblioteca padrão do Python (3.8 ou mais novo): funciona em Windows,
Mac e Linux, sem instalar nada.

Uso:
    python3 restaurar.py <pasta com os .zip> [pasta de destino]
    python3 restaurar.py <pasta com os .zip> --so-conferir      (só confere os pacotes, não extrai)

Exemplos:
    python3 restaurar.py ~/Downloads/prontmestre/pacotes
    python3 restaurar.py C:\\Users\\Kerley\\Downloads\\pacotes C:\\Cobaia-restaurado

O destino padrão é "Cobaia-Profissional-restaurado", ao lado da pasta dos pacotes. Dentro dele:
    conhecimento/   os textos do Arquivo Mestre (comece por 00_LEIA_PRIMEIRO.md)
    ferramentas/    este programa e o que monta os pacotes
    repositorio/    o projeto de produção (cobaia/ e .kiro/), pronto para virar um repositório git
    historico/      material de origem (pesquisa, pacote de conhecimento original, primeira gravação)
    acervo/         o vídeo final aprovado do episódio 2 em 1080p (só se os pacotes do acervo estiverem lá)

No fim ele grava RELATORIO_DA_RESTAURACAO.txt no destino. "TUDO CONFERIDO" quer dizer que cada arquivo
tem exatamente o tamanho e o SHA-256 registrados no inventário.
"""
import hashlib
import json
import os
import sys
import zipfile

INVENTARIO = 'conhecimento/inventario.json'


def sha256(caminho, bloco=1 << 20):
    h = hashlib.sha256()
    with open(caminho, 'rb') as f:
        while True:
            b = f.read(bloco)
            if not b:
                break
            h.update(b)
    return h.hexdigest()


def caminho_seguro(destino, nome):
    # nunca escreve fora do destino (zip com "../" ou caminho absoluto)
    alvo = os.path.normpath(os.path.join(destino, *nome.split('/')))
    if os.path.commonpath([os.path.abspath(destino), os.path.abspath(alvo)]) != os.path.abspath(destino):
        raise ValueError('caminho inseguro dentro do zip: ' + nome)
    return alvo


def achar_inventario(pasta):
    zips = sorted(f for f in os.listdir(pasta) if f.lower().endswith('.zip'))
    for z in zips:
        if z.startswith('parte_001'):
            with zipfile.ZipFile(os.path.join(pasta, z)) as zf:
                return json.loads(zf.read(INVENTARIO).decode('utf-8')), z
    # alternativa: o inventário solto (pasta conhecimento/ baixada do GitHub)
    for cand in (os.path.join(pasta, '..', INVENTARIO), os.path.join(pasta, 'inventario.json')):
        if os.path.exists(cand):
            with open(cand, encoding='utf-8') as f:
                return json.load(f), None
    return None, None


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    so_conferir = '--so-conferir' in sys.argv
    if not args:
        print(__doc__)
        return 2
    pasta = os.path.abspath(args[0])
    destino = os.path.abspath(args[1]) if len(args) > 1 else os.path.join(os.path.dirname(pasta), 'Cobaia-Profissional-restaurado')
    linhas, problemas, avisos = [], [], []

    def diga(s=''):
        print(s)
        linhas.append(s)

    inv, z1 = achar_inventario(pasta)
    if not inv:
        print('ERRO: não achei a parte_001_conhecimento.zip (ela traz o inventário). Ponha todos os .zip na mesma pasta.')
        return 1
    diga('Arquivo Mestre do Cobaia Profissional · versão %s · %s' % (inv['versao'], inv.get('commit', '')))
    diga('pasta dos pacotes: %s' % pasta)

    # 1 · conferir os pacotes (presença, tamanho e SHA-256 de cada zip; integridade interna com testzip)
    presentes = {f for f in os.listdir(pasta) if f.lower().endswith('.zip')}
    somas = {}  # SHA256SUMS.txt (na pasta dos pacotes ou na pasta de cima), formato "sha256  pacotes/nome.zip"
    for cand in (os.path.join(pasta, 'SHA256SUMS.txt'), os.path.join(pasta, '..', 'SHA256SUMS.txt')):
        if os.path.exists(cand):
            with open(cand, encoding='utf-8') as fs:
                for ln in fs:
                    partes_ln = ln.split()
                    if len(partes_ln) == 2:
                        somas[os.path.basename(partes_ln[1].lstrip('*'))] = partes_ln[0]
            break
    usar = []
    diga('')
    diga('1. Pacotes')
    for p in inv['pacotes']:
        nome = p['nome']
        if nome not in presentes:
            (problemas if p['grupo'] != 'acervo' else avisos).append('falta o pacote %s (%s)' % (nome, p['grupo']))
            diga('  FALTA     %s  [%s]' % (nome, p['grupo']))
            continue
        f = os.path.join(pasta, nome)
        # a parte_001 traz o próprio inventário, então o tamanho e o SHA-256 dela ficam no SHA256SUMS.txt
        esperado = p.get('sha256') or somas.get(nome)
        ok_tam = p.get('tamanho') is None or os.path.getsize(f) == p['tamanho']
        ok_sha = esperado is None or sha256(f) == esperado
        if esperado is None:
            avisos.append('%s: sem SHA-256 para comparar (ponha o SHA256SUMS.txt junto dos pacotes)' % nome)
        try:
            with zipfile.ZipFile(f) as zf:
                ruim = zf.testzip()
                n = len(zf.namelist())
        except zipfile.BadZipFile as e:
            ruim, n = str(e), 0
        ok = ok_tam and ok_sha and ruim is None and n == p['arquivos']
        if not ok:
            problemas.append('pacote %s com defeito (tamanho %s, sha %s, zip %s, arquivos %d/%d)' % (nome, ok_tam, ok_sha, ruim or 'ok', n, p['arquivos']))
        diga('  %s  %s  %d arquivos, %.1f MB' % ('OK    ' if ok else 'DEFEITO', nome, n, os.path.getsize(f) / 1e6))
        if ok:
            usar.append(nome)  # pacote com defeito não é extraído: baixe de novo e rode outra vez
    extras = sorted(presentes - {p['nome'] for p in inv['pacotes']})
    for e in extras:
        avisos.append('zip que não está no inventário (ignorado): ' + e)

    if so_conferir:
        diga('')
        for a in avisos:
            diga('aviso: ' + a)
        for pr in problemas:
            diga('PROBLEMA: ' + pr)
        diga('PACOTES CONFERIDOS' if not problemas else 'HÁ PROBLEMAS NOS PACOTES (veja acima)')
        return 0 if not problemas else 1

    # 2 · extrair tudo no destino
    diga('')
    diga('2. Extraindo em %s' % destino)
    os.makedirs(destino, exist_ok=True)
    for nome in usar:
        with zipfile.ZipFile(os.path.join(pasta, nome)) as zf:
            for info in zf.infolist():
                alvo = caminho_seguro(destino, info.filename)
                if info.is_dir():
                    os.makedirs(alvo, exist_ok=True)
                    continue
                os.makedirs(os.path.dirname(alvo), exist_ok=True)
                with zf.open(info) as src, open(alvo, 'wb') as dst:
                    while True:
                        b = src.read(1 << 20)
                        if not b:
                            break
                        dst.write(b)

    # 3 · juntar as fatias e conferir cada arquivo
    diga('')
    diga('3. Conferindo %d arquivos' % len(inv['arquivos']))
    conferidos = 0
    faltando_por_grupo = {}
    for a in inv['arquivos']:
        alvo = caminho_seguro(destino, a['caminho'])
        if a.get('fatias'):
            partes = [caminho_seguro(destino, fz['nome']) for fz in a['fatias']]
            if all(os.path.exists(x) for x in partes):
                with open(alvo, 'wb') as dst:
                    for x in partes:
                        with open(x, 'rb') as src:
                            while True:
                                b = src.read(1 << 20)
                                if not b:
                                    break
                                dst.write(b)
                for x in partes:
                    os.remove(x)
        if not os.path.exists(alvo):
            faltando_por_grupo.setdefault(a['grupo'], []).append(a['caminho'])
            continue
        if os.path.getsize(alvo) != a['tamanho'] or sha256(alvo) != a['sha256']:
            problemas.append('arquivo diferente do original: ' + a['caminho'])
            continue
        if a.get('executavel') and os.name != 'nt':
            os.chmod(alvo, 0o755)
        conferidos += 1
    for g, lista in faltando_por_grupo.items():
        msg = '%d arquivo(s) do grupo "%s" não vieram (pacote ausente ou com defeito). Ex.: %s' % (len(lista), g, lista[0])
        (avisos if g == 'acervo' else problemas).append(msg)

    diga('  conferidos: %d de %d' % (conferidos, len(inv['arquivos'])))
    diga('')
    for a in avisos:
        diga('aviso: ' + a)
    for pr in problemas:
        diga('PROBLEMA: ' + pr)
    final = 'TUDO CONFERIDO' if not problemas else 'HÁ PROBLEMAS (veja acima)'
    if not problemas and avisos:
        final += ' (com avisos, veja acima)'
    diga(final)
    diga('')
    diga('Próximo passo: abra %s e siga o 02_GUIA_DE_RECUPERACAO.md.' % os.path.join(destino, 'conhecimento', '00_LEIA_PRIMEIRO.md'))
    with open(os.path.join(destino, 'RELATORIO_DA_RESTAURACAO.txt'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(linhas) + '\n')
    return 0 if not problemas else 1


if __name__ == '__main__':
    sys.exit(main())

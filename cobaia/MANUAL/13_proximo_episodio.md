# 13 · Checklist para o próximo episódio

Atualizado em 24/11/2026, depois da aprovação do episódio 2. O próximo tema já foi anunciado no fim do episódio 2 (L47 e L48: banho gelado, com a Cobaia de toalha, tremendo). A etiqueta "PRÓXIMO: BANHO GELADO" e a toalha (`OB.toalha`) já existem no motor.

**Modelo de produção: o episódio 2** (`episodios/ep02-21-dias/`). O dono o aprovou como referência de qualidade ("APROVADÍSSIMO"). Copie o **processo** e o **padrão de acabamento**, não as piadas nem a estrutura das cenas: cada episódio tem a sua piada que repete e a sua virada (ver `10_licoes_aprendidas.md`, seção Roteiro).

## Preparar

- [ ] Ler `00` a `12` deste manual, a `BIBLIA.md`, o fim do `DECISOES.md` e `prontmestre/conhecimento/06_PADRAO_DE_QUALIDADE.md`.
- [ ] `./preparar.sh` e o teste rápido de `02_ambiente.md`.
- [ ] Branch nova a partir da `main`. Exemplo: `git checkout main && git pull && git checkout -b ep03-banho-gelado`.

## Pesquisa e roteiro

- [ ] Hipótese da `BIBLIA.md` §11: FUNCIONA, MAS... **Confira nas fontes primárias** antes de escrever. O veredito sai da evidência.
- [ ] `episodios/ep03-banho-gelado/FONTES.md`, `ROTEIRO.md` (com mapa de retenção), `GRAVAR.md`, `falas.json` e `textos.json`.
- [ ] Os primeiros 30 s funcionam para quem nunca viu o canal (o ep02 não citou o ep01 na fala).
- [ ] Uma pergunta aberta nos primeiros 15 s, respondida mais adiante.
- [ ] Nunca mais de ~30 s seguidos só de informação: ponha uma reação da Cobaia no meio.
- [ ] `node testes/repeticao.mjs <pasta com narracao-texto.txt>`.
- [ ] Compare a estrutura com o ep01 e o ep02 antes de mandar para o dono gravar.

## Narração

- [ ] Pedir ao dono os arquivos por fala (`L01.mp3` … `LNN.mp3`), como no ep02. É o formato que dá mais controle de montagem.
- [ ] `testes/analisar_falas.py`, depois `voz.py falas` com `VOZ_MODELO=large-v3-turbo`, depois `conferir_sincronia.py` (meta do ep02: ~8 ms).
- [ ] Rodar `testes/analisar_voz.py` e `testes/eq_teste.py` se a voz mudar de gravação ou de modelo. Se for a mesma voz clonada, mantenha a EQ do ep02.

## Produção

- [ ] Copiar `episodios/ep02-21-dias/episodio.js`, a estrutura de `cenas.js` (blocos, marcas, atuação, câmera, desenho) e a estrutura de `som.js` (camadas e duck). Apagar as cenas do ep02.
- [ ] Páginas com `CD.camFixa` e escrita à mão (`CD.ESCRITA.mao = true`). Nenhuma página parada sem nada sendo desenhado por mais de ~5 s.
- [ ] Mudança de dia ou de lugar = corte seco na pausa da fala. A ação acontece antes de a narração comentar.
- [ ] Som: camadas espaço / detalhe / ação / marca, duck de 4 dB sob a voz, e `testes/medir_efeitos.py` com as partes separadas.
- [ ] Folhas de quadros, `qa_quadros.js`, folha de modelo (se mexer no rig) e comparação com o ep02 nos planos recorrentes (tela final, habitat, páginas).

## Entrega e registro

- [ ] Render, `conferir.py`, transcrição do mix (`testes/transcrever.py`), partes com menos de 95 MB, 720p, `.srt`, `COMO_JUNTAR.md`.
- [ ] Thumbnails (`canal/thumbs_ep03.js`, modelo `thumbs_ep02.js`) e `PUBLICACAO.md` (modelo do ep02), com os capítulos recalculados.
- [ ] Trocar a tela final do ep02 no YouTube para apontar para o ep03 (ver `09_publicacao_youtube.md`).
- [ ] Atualizar `DECISOES.md`, `10_licoes_aprendidas.md`, a tabela de episódios em `00_COMECE_AQUI.md`, a lista de temas da `BIBLIA.md` e este checklist.
- [ ] Refazer o Arquivo Mestre: `python3 prontmestre/ferramentas/montar_arquivo_mestre.py`.

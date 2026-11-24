# 11 · Referências e materiais do repositório

O repositório `Kerleyteodoro/Canal-novo` chegou, em 20/11/2026, com 1.085 arquivos (1,27 GB) do dono. **Tudo fora de `cobaia/` é material original dele: não altere, não mova e não apague.**

## Mapa dos materiais originais

| Onde | O que é | Como foi usado |
|---|---|---|
| Pastas `1/` a `7/` | **Não são categorias.** O dono dividiu o envio ao GitHub em partes. Têm imagens, vídeos, GIFs e documentos misturados. | Pesquisa de referência. |
| `2/01_...md` a `2/15_...md` e `2/PROMPT_MESTRE_NOVO_CANAL.md` | O **pacote de conhecimento** que o dono trouxe: proposta de canal, pesquisa sobre o MONKE e o mercado, aprendizados do Quase Disse e do Bovonel, referências (DISCIPLINE, IFverse, IFhumans), método de roteiro, atuação, arte e câmera, arquitetura de motor, áudio e sincronia, render, títulos e thumbnails, reconstrução do zero, histórico e "o que construir para o canal novo". | Base das decisões iniciais. A biblioteca de atuação implementa o "docs/15, prioridade 1". |
| `1/33-canal-novo-pesquisa-e-proposta.md`, `1/34-...jpg` a `1/36-...jpg` | Pesquisa do dono sobre thumbnails (MONKE mais e menos vistos, concorrentes brasileiros) | Referência de thumbnails. |
| `quase-disse/` | O canal anterior do dono: motor por código (Node + canvas), episódios `ep01-elevador`, `ep02-porteiro` e testes `prova-bolo*`. Tem `DECISOES.md`, `IDENTIDADE.md` e `README.md` próprios. | **Origem do motor do Cobaia**: `desenho.js`, `som.js`, `tempo.js`, `render.js`, `conferir.py`, `folha.js` e a "fala escrita" das letras de madeira. O alinhamento de lá foi testado e era pior que o documentado, por isso foi refeito (`voz.py`). |
| `referencia-bovonel/` | Análise de um canal de referência: `manual-mestre.md`, `ARQUIVO_MESTRE_DO_CANAL.md`, `estilo-do-canal.md`, `catalogo-visual.md` e ferramentas em `tools/` (`alinhar.mjs`, `repeticao.mjs`, `silencios.mjs`, `sync.mjs`, `qa.mjs`, `folhas.mjs`, `thumbs.mjs`...). | Técnicas aproveitadas: câmera com quadros-chave e deriva ("vídeo 05", `fx.js`: `evalCam`/`liveCam`), programação dinâmica para separar falas (`alinhar.mjs`), conferência de palavras repetidas (`repeticao.mjs`, que roda com Node; copiada para `cobaia/testes/repeticao.mjs` em 24/11/2026) e entrega em partes. Algumas ferramentas pedem Playwright. |
| Sons, músicas, GIFs, PNGs, fontes e transições soltos na raiz e em pastas como `EFEITOS/`, `MUSICAS/`, `SFX Suspense/`, `Transições 1/`, `Fonte Essenciais/`, `Miniaturas para Youtubers/`, `Paper Assets/` | **Pacote de edição** do dono (de editor de vídeo) | **Não usado.** Ver licenças abaixo. |
| `Narracaocobaia1.mp3`, `Cobaiavideo1.mp3` (raiz da `main`) | Gravações do episódio 1 (a primeira e a regravação final) | Copiadas para `cobaia/entrada/`. Os originais ficaram intactos. |

## Licenças do pacote de edição: por que nada é usado

Entre os arquivos há material **claramente protegido**, como trilhas e efeitos de obras famosas:

- *Toy Story* "You've Got a Friend in Me", tema do *Batman*, sons de *Super Mario Bros*, *Resident Evil 4 Remake*;
- som de erro do Windows, toque do iPhone, *TOUCHGRIND BMX*;
- trechos de programas de TV (`.m4a` "128k").

Outros arquivos dizem "sem direitos autorais" no nome, mas sem uma licença que dê para conferir, ou exigem atribuição (Kevin MacLeod, CC BY). **Usar qualquer um deles arrisca Content ID e strike.** Regra do canal:

- Os sons são **sintetizados** em `motor/sfx.js` e as fontes são OFL (`cobaia/assets/fontes/`, com as licenças).
- Um arquivo do pacote só entra se a licença for verificada na fonte original e registrada em `DECISOES.md`, com link e exigência de atribuição.

## Referências criativas (inspiração, não modelo)

- **MONKE** (canal de animação de desenvolvimento pessoal). O dono gostava, e a pesquisa está em `2/02_pesquisa_monke_e_mercado.md`. A diferença do Cobaia:
  - o Monke é o guru que ensina;
  - a Cobaia é o espectador que acredita na promessa e erra.
  - Não copiamos a fórmula de lista de dicas.
- **DISCIPLINE, IFverse, IFhumans** (`2/05_...`): curtas sem fala. O dono não quis copiar essa fórmula.
- **Quase Disse:** a assinatura da fala escrita em peças de madeira e o motor.

## O que foi criado em `cobaia/` (resumo)

| Pasta ou arquivo | Conteúdo |
|---|---|
| `motor/` | Motor completo, ver `04_motor.md`. |
| `episodios/ep00-piloto/` | Piloto aprovado (1:28, voz-guia). |
| `episodios/ep01-acordar-5h/` | Episódio 1 (v7). |
| `canal/` | Identidade do YouTube. |
| `entregas/` | O que foi entregue: piloto 720p, folha de modelo da Cobaia, ep01 em partes. |
| `testes/` | Ferramentas de conferência. |
| `BIBLIA.md`, `DECISOES.md`, `GRAVACAO.md`, `README.md`, `MANUAL/` | Documentação. |

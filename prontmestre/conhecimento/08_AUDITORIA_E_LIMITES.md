# 8 · Auditoria: o que foi testado, o que é recuperável e os limites

Auditoria feita em 24/11/2026, antes de entregar o Arquivo Mestre. Cada afirmação "recuperável" abaixo foi **testada**: os pacotes foram copiados para uma pasta vazia, fora do repositório, e o projeto foi reconstruído só com eles.

## 1. Resumo

- **O projeto de produção inteiro é recuperável e foi reconstruído no teste.** Ele inclui o motor, os episódios 0, 1 e 2, as artes, as fontes, as narrações originais, o manual e as decisões.
- **O episódio 2 renderizado do projeto restaurado é idêntico, byte a byte, ao master aprovado.** O mp4 1080p de 420.947.311 bytes tem o mesmo SHA-256 (`fa57ead6825cc63d…`).
- **O episódio 1 renderizado do projeto restaurado tem imagem e som idênticos ao master v7.** A comparação foi feita quadro a quadro (8.713 quadros, PSNR infinito) e pelo MD5 do áudio decodificado. Só o contêiner mp4 difere em alguns bytes, o que não muda nada no que se vê e ouve.
- **Dependências de fora:** a instalação baixa pacotes do npm, do PyPI e do Hugging Face (versões e impressões digitais registradas na seção 4). A voz clonada do dono fica na conta dele no Fish Audio.

## 2. Testes realizados (24/11/2026)

| # | Teste | Resultado |
|---|---|---|
| 1 | Montar os pacotes (`montar_arquivo_mestre.py`) | 37 pacotes, 545,7 MB. Maior pacote 19,90 MB; maior quantidade 61 arquivos. Todos ≤ 20.000.000 bytes e ≤ 70 arquivos |
| 2 | Conferir cada zip depois de gravar (reabrir, CRC de cada arquivo, contar, medir) | 37 de 37 OK |
| 3 | `unzip -t` (ferramenta padrão, independente do Python) | 37 de 37 sem erro |
| 4 | Restaurar numa pasta vazia, só com os pacotes e o `SHA256SUMS.txt` (`restaurar.py`) | `TUDO CONFERIDO`: 299 de 299 arquivos com o SHA-256 do inventário, em 3,3 s |
| 5 | Comparar o projeto restaurado com o repositório | 218 de 218 arquivos do projeto idênticos (`cmp`), mais o `LEIA.md`; as 7 partes 1080p do acervo idênticas às do repositório |
| 6 | Restaurar com um pacote faltando e outro corrompido (1 byte trocado) | `FALTA` e `DEFEITO` apontados; o pacote estragado não é extraído; 57 arquivos dados como ausentes; saída com erro (código 1) |
| 7 | `./preparar.sh` no projeto restaurado, sem nada instalado | `ambiente conferido: tudo presente`. Vozes Piper baixadas com o mesmo SHA-256 do original |
| 8 | `teste_fidelidade.py --thumbs` no projeto restaurado | Ep02: 14 de 14 quadros idênticos, **som idêntico ao aprovado**, legenda idêntica. Ep01: 4 de 4 quadros idênticos. Thumbnails do ep02: 3 de 3 idênticas |
| 9 | Render completo do ep02 no projeto restaurado (5 min 25 s) | mp4 **byte a byte igual** ao master v2; −14,0 LUFS; −1,9 dBTP; limitador 0,4% / 3,6 dB; alcance 0,0 px |
| 10 | Juntar as 7 partes do acervo e comparar com o render restaurado | PSNR infinito (imagem idêntica); duração 4:55,60 |
| 11 | Render completo do ep01 no projeto restaurado (7 min 12 s) | imagem e som idênticos ao master v7 (MD5 do áudio e do vídeo decodificados iguais; 8.713 quadros com PSNR infinito) |
| 12 | Refazer a montagem da narração do ep02 a partir das 49 falas (`voz.py falas`, baixando o `large-v3-turbo`, 1,6 GB) | `voz48k.wav` e `relatorio.txt` idênticos. O `tempos.json` sai **equivalente, não idêntico**: 444 de 482 palavras dentro de 1 ms, 12 com mais de 10 ms (a maior com 0,38 s), e a sincronia medida continua em 8 ms. Por isso o `tempos.json` aprovado vai nos pacotes e **não deve ser refeito** em episódios aprovados |
| 13 | Importar todos os módulos Python usados pelo motor e pelos testes no ambiente restaurado | nenhum faltando (`numpy`, `faster_whisper`, `piper` e a biblioteca padrão) |

## 3. O que é recuperável, e como

| Item | Situação | Como |
|---|---|---|
| Motor, episódios, artes, fontes, manual, decisões, testes | **Totalmente recuperável** (testado) | pacotes 002 a 005 |
| Narrações originais do dono (ep01 `Cobaiavideo1.mp3`, ep02 `cobaia02.mp3` e as 49 falas `L01`–`L49.mp3`) | **Totalmente recuperável** | pacote 006 |
| Narração montada e tempos aprovados (`voz48k.wav`, `tempos.json` de cada episódio) | **Totalmente recuperável** (os wav acima de 19 MB vão em fatias) | pacotes 004 e 005 |
| Vídeo final 1080p do ep02 | **Totalmente recuperável** de duas formas: o acervo (opcional) ou o render, que sai idêntico | acervo 013–037, ou `node motor/render.js ep02-21-dias` |
| Vídeo final 1080p do ep01 | **Recuperável pelo render** (imagem e som idênticos, testado). As partes 1080p não estão nos pacotes para não dobrar o tamanho | `node motor/render.js ep01-acordar-5h --versao v7` + corte em partes |
| Cópias 720p de revisão (ep00, ep01, ep02), legendas, relatórios, folha de modelo | **Totalmente recuperável** | pacotes 007 a 011 |
| Thumbnails, banner, perfil, marca-d'água | **Totalmente recuperável** e regenerável (`thumbs_ep02.js` testado idêntico) | pacote 003 |
| Pacotes de publicação (títulos, descrição, tags, capítulos) | **Totalmente recuperável** | `PUBLICACAO.md` de cada episódio |
| Identidade, método, lições, história | **Totalmente recuperável** em texto | parte_001 (`conhecimento/`) |
| Ambiente (Node, Python, bibliotecas, ffmpeg, vozes, Whisper) | **Exige procedimento** (`./preparar.sh`) e **internet** | seção 4 |
| Voz clonada do dono para episódios **novos** | **Depende de serviço externo** (conta do dono no Fish Audio). Alternativa: gravar pelo celular, como no ep01; o pipeline aceita os dois | — |
| Canal do YouTube, estatísticas, comentários | **Depende de serviço externo** (conta do dono) | o dono deve guardar os números do Studio (ver seção 7) |
| Repositório no GitHub | **Depende de serviço externo**. Este arquivo existe exatamente para não depender só dele | seção 3 do guia de recuperação |
| Material original do dono e de outros canais (pacote de edição, motores do Quase Disse e do Bovonel, pastas `1/` a `7/`) | **Não incluído de propósito** | continua no repositório original. Ver seção 6 |

## 4. Dependências e versões registradas

| Dependência | Versão no ambiente original | Fixada? | Risco |
|---|---|---|---|
| Linux x86_64 (Amazon Linux 2023) | — | — | outra plataforma pode mudar quadros em arredondamento (o teste de fidelidade aceita PSNR ≥ 30 dB) |
| Node.js | 22.23.4 | não (use a 22) | baixo |
| `@napi-rs/canvas` | 1.1.1 (+ `canvas-linux-x64-gnu` 1.1.1) | **sim**, `package-lock.json` | o pacote sumir do npm (baixo) |
| Python | 3.11.15 | não (use a 3.11) | `numpy 2.4.6` exige 3.11+ |
| `numpy`, `imageio-ffmpeg`, `piper-tts[alignment]`, `faster-whisper` | 2.4.6, 0.8.1, 1.8.0, 1.2.1 | **sim**, `requirements.txt` | — |
| Dependências indiretas (ctranslate2, av, onnxruntime...) | lista completa em `ferramentas/ambiente_original.txt` | **não** no `requirements.txt` | numa instalação nova vieram versões menores diferentes (ctranslate2 4.9.1 em vez de 4.9.0, av 18.1.1 em vez de 18.1.0) sem mudar nada. Se uma versão futura quebrar: `.venv/bin/pip install -r ambiente_original.txt` |
| ffmpeg | n9.0.2 (vem no `imageio-ffmpeg` 0.8.1) | sim, pelo pacote | ele faz a EQ da voz e o limitador do master: trocar de versão pode mudar o som |
| Vozes Piper | faber e cadu medium, SHA-256 em `ambiente_original.txt` | baixadas pelo `preparar.sh` do Hugging Face | só servem para voz-guia |
| Whisper `small` e `large-v3-turbo` | revisões `536b0662` e `0a363e91` | baixados no primeiro uso | o modelo sumir (baixo); nesse caso use outro modelo faster-whisper e confira com `conferir_sincronia.py` |
| Fish Audio | conta do dono | — | serviço pago e externo; as falas do ep02 já estão guardadas |

## 5. Achados da auditoria (e o que foi feito)

| Achado | Gravidade | O que foi feito |
|---|---|---|
| `eq_teste.py` (a comparação que escolheu a EQ da voz do ep02) estava em `saida/testes/`, que o git não guarda | perda de conhecimento | copiado para `cobaia/testes/eq_teste.py` (aceita o caminho do wav); manual atualizado |
| O fluxo mandava rodar `../referencia-bovonel/tools/repeticao.mjs`: o Cobaia dependia da pasta de outro canal | dependência escondida | copiado para `cobaia/testes/repeticao.mjs`, sem mudar a lógica; manual atualizado |
| O checklist do próximo episódio (`MANUAL/13`) ainda falava do ep02; o estado no `MANUAL/00` era de 22/11 | informação velha | atualizados para o ep03 e para o estado de 24/11 |
| A Cobaia é "ele" em duas falas do ep01 (L8, L41) e "ela" no ep02 | contradição de identidade | registrado: vale "ela"; o ep01 publicado não é regravado (`03_IDENTIDADE_DO_CANAL.md` §4) |
| Documentos antigos (`historico/`) discordam da prática atual em 12 pontos | contradição | tabela em `07_ORIGENS_E_REFERENCIAS.md` §6; vale a prática atual |
| `render.js` aponta para uma fonte do sistema (`/usr/share/fonts/.../NotoSans`) | baixa | só é usada se o episódio pedir legenda queimada (`legendas: true`), o que o canal não faz. Nenhum episódio depende dela |
| Refazer o alinhamento não dá o mesmo `tempos.json` (teste 12) | média | o `tempos.json` aprovado vai nos pacotes. Regra: não realinhar episódio aprovado |
| Dependências Python indiretas não fixadas | baixa | lista exata em `ferramentas/ambiente_original.txt` |
| A `BIBLIA.md` §11 numera os temas numa ordem que não é a dos episódios ("21 dias" é o item 3, mas foi o ep02) | baixa | a ordem real está em `05_EPISODIOS_E_EVOLUCAO.md`; a BIBLIA não foi mexida (é histórico de decisão) |
| Conhecimento que só existia nas conversas | perda de conhecimento | registrado na seção 7 e nos textos 01 a 07 |

## 6. O que ficou de fora, de propósito

- **Pacote de edição do dono** (músicas, efeitos, GIFs, PNGs, transições, fontes de terceiros; pastas como `EFEITOS/`, `MUSICAS/`, `Fonte Essenciais/` e arquivos soltos na raiz do repositório). Ele tem material claramente protegido (trilhas de *Toy Story*, *Batman*, *Super Mario*, *Resident Evil 4*, som de erro do Windows, toque do iPhone) e arquivos "sem direitos autorais" sem licença conferível. **O canal não usa nada dele.** Usar arrisca Content ID e strike. Ele continua no repositório original e no computador do dono.
- **Motores e arquivos de produção do Quase Disse e do Bovonel** (`quase-disse/`, `referencia-bovonel/`): o dono pediu para não misturar arquivos operacionais de outros canais. O que o Cobaia aproveitou já está dentro de `cobaia/` e explicado em `07_ORIGENS_E_REFERENCIAS.md`. Os documentos de conhecimento de origem estão em `historico/`.
- **Imagens de terceiros da pesquisa** (grades de thumbnails do MONKE e de concorrentes, `1/34` a `1/36`): a análise delas está no texto da pesquisa.
- **Versões antigas dos vídeos** (ep01 v1 a v6, ep02 v1): estão no histórico do git do repositório original. As lições delas estão nos textos.
- **Saídas temporárias** (`saida/`, 6,9 GB): são geradas pelo render.
- **Senhas, tokens e credenciais:** nenhum. O arquivo não guarda nenhuma conta.

## 7. Conhecimento que estava só nas conversas (agora registrado)

- **Os limites de transferência do dono** (24/11/2026): arquivo < 25 MB, até ~80 arquivos e até 30 MB por transferência. Ele prefere 20 MB por arquivo, 60 a 70 arquivos e 25 MB.
- **Como o dono vê os arquivos:** só pelo navegador, no GitHub. Ele prefere links que "já têm a parte pra baixar" (página do arquivo com o botão de baixar). Ele não usa terminal nem editor.
- **Como ele grava:** no ep01, pelo celular (o app corta o ruído nas pausas, e as pausas de 1 a 2 s entre falas ajudam). No ep02, no Fish Audio, com a clonagem profissional da própria voz, um arquivo por fala. Ele chamou essa narração de "a nova fonte oficial".
- **Como ele junta as partes do vídeo:** LosslessCut (recomendado) ou CapCut em 1080p e 24 qps.
- **Publicação:** o ep01 foi agendado para 22/11/2026, às 18h30. Os números do YouTube Studio ainda não tinham chegado em 24/11. **Peça a ele** a retenção aos 30 s, a retenção média e a taxa de cliques de cada thumbnail, e registre em `cobaia/DECISOES.md`.
- **O jeito dele de aprovar:** "pode" (merge do PR #1), "ficou muito bom ja salva… vamos para o proximo" (PR #2), "APROVADÍSSIMO" (ep02, PR #6).
- **O ambiente da Kiro Web:**
  - `gh pr create` não funciona; use `gh api`;
  - um merge logo depois do push pode dar 405 (espere `mergeable_state` = `clean`);
  - o upload de anexos de release não funciona (por isso as partes);
  - processos em segundo plano morrem;
  - a `/tmp` não sobrevive entre comandos;
  - uma imagem recém-gravada pode dar "não encontrado" na primeira leitura.
- **Histórico de pull requests:** #1 canal e ep01 v7 + manual; #2 thumbnails do ep01; #3 pesquisa e roteiro do ep02; #4 roteiro v2; #5 roteiro v3; #6 ep02 v1 e v2, thumbnails e publicação (juntado em 24/11, commit `c9bda16`).

## 8. Limitações deste arquivo

- É uma **foto de 24/11/2026**. O que acontecer depois só entra se o arquivo for refeito (`02_GUIA_DE_RECUPERACAO.md` §8).
- Não substitui o **backup das contas** do dono (YouTube, GitHub, Fish Audio, e-mail). Recuperar essas contas é com cada serviço.
- A fidelidade byte a byte foi testada em Linux x86_64. Em Mac (ARM) ou Windows/WSL, o som deve sair idêntico, porque é cálculo em JavaScript mais o ffmpeg fixado. Os quadros podem diferir em arredondamento, e o teste de fidelidade aceita PSNR ≥ 30 dB nesse caso.
- O teste de "IA nova" foi feito pela mesma IA que escreveu o arquivo, seguindo só os textos e os pacotes. A prova final é uma IA realmente nova responder às 10 perguntas de `01_ORIENTACAO_PARA_IA_NOVA.md` e passar no teste de fidelidade.

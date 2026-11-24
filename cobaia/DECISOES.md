# Decisões e aprendizados · Cobaia Profissional

Registro com data. A mais nova vale. Rótulos: **[TESTADO]** = medido no arquivo final; **[DECIDIDO]** = escolha da direção (Kiro, por delegação do dono); **[DONO]** = frase do dono; **[PENDENTE]**.

## 20/11/2026 · início

- **[DONO]** "Agora quero que você assuma a direção criativa, estratégica e técnica deste projeto." / "Só preciso que você converse comigo antes de mudanças irreversíveis, gastos adicionais, exclusão de materiais importantes ou alterações que dependam de uma escolha pessoal minha." / "Minha participação será fornecer a narração quando você precisar da minha voz e avaliar os resultados criativos."
- **[DECIDIDO]** Direção: **Cobaia Profissional** (bíblia em `BIBLIA.md`). Mantive o núcleo da proposta "A Cobaia" do pacote anterior e corrigi três fraquezas que encontrei no diagnóstico:
  1. **Honestidade.** Títulos nunca dizem "testei de verdade"; o veredito vem do estudo citado.
  2. **Nome buscável.** "Cobaia" sozinho já é usado por vários canais (@cobaia e @acobaia existem). "Cobaia Profissional" estava livre.
  3. **O narrador é personagem**, com uma mão física no mundo (a luva). Assim a voz do dono participa da ação, não só explica.
- **[DECIDIDO]** Trabalho na pasta nova `cobaia/`, na branch `canal-cobaia`. Nada dos materiais originais foi movido ou alterado. O motor do Quase Disse foi copiado; o original segue intacto em `quase-disse/`.
- **[DECIDIDO]** O piloto usa a voz-guia Piper `pt_BR-faber-medium` só para medir tempos. Licença conforme o cartão do modelo: dados CC0, ajuste fino a partir do modelo base `hifi_tts_92`. Não é para publicar; a narração final é a do dono.
- **[DECIDIDO]** Nenhum som, imagem ou fonte do pacote de edição foi usado: as licenças não estão verificadas. Todo som do piloto é sintetizado em código. Fontes: só as OFL de `assets/fontes` (Archivo Black e Kalam no piloto).

## Ferramentas novas ou corrigidas (todas [TESTADO] em 20/11/2026)

| O quê | Arquivo | Resultado medido |
|---|---|---|
| Protagonista com rig: vira de frente a perfil (contínuo), costas, estica e achata preservando a área, braço de tamanho fixo (IK), topete com mola | `motor/cobaia.js` | Folha de modelo `entregas/cobaia_folha_de_modelo.png`; alcance de 0,0 px nos contatos do piloto |
| Biblioteca de atuação: 12 expressões, gestos com antecipação (pulo, susto, nega, sim, tranco, cochilo, espreguiça, olhar para a câmera), piscar automático fora das reações, linha do tempo por personagem | `motor/atuacao.js` | O piloto inteiro foi atuado com ela (sem pose escrita à mão quadro a quadro) |
| Câmera do Bovonel portada: quadros-chave com deriva + câmera viva (respiração e tremida em impactos) + camadas com paralaxe | `motor/camera.js` | Usada em todos os planos do piloto |
| Luz, vinheta e grão saíram de dentro dos episódios | `motor/luz.js` | — |
| Cinemática inversa saiu dos episódios; o relatório de alcance só conta mãos que tocam algo (`gesto` + `contatoMao`) | `motor/ik.js` | Antes, gestos livres (braços para cima no susto) apareciam como falta de 46 px |
| Fala escrita generalizada: peças que aparecem, tremem, caem com g = 3000 px/s², quicam e assentam; um contato por peça | `motor/letras.js` | Contatos usados pelo som; o espaço não é peça |
| Habitat (cenário fixo) com fundo e chão em cache | `motor/habitat.js` | 1080p em 1 min 43 s para 88 s de vídeo |
| Kit do experimento: luva, despertador, livro, celular, etiqueta, escrita à mão, prancheta, carimbo | `motor/kit.js` | — |
| **Voz-guia com tempos exatos** pelos fonemas do Piper (sem Whisper) | `motor/voz.py guia` | Antes, o Whisper fazia a fala L8 do piloto começar 0,5 s antes do fim da L7 |
| **Alinhamento de gravação reescrito**: separa as falas pelos silêncios (programação dinâmica), roda o Whisper dentro de cada fala com o texto como dica e escreve números por extenso ("2003" → "dois mil e três") | `motor/voz.py alinhar`, `testes/teste_alinhamento.py` | Ver a tabela abaixo |
| `requirements.txt` com versões fixas e `piper-tts[alignment]` (faltava; o teste de alinhamento do Quase Disse quebrava sem ele) | `requirements.txt`, `preparar.sh` | — |

### Alinhamento: antes e depois (voz sintética, 3 vozes/ritmos, AAC 96k)

Erro médio por palavra contra a referência exata do Piper. Antes = motor do Quase Disse (medido no diagnóstico). Depois = motor novo.

| Texto | Antes | Depois | Pior palavra, depois |
|---|---|---|---|
| ep02 do Quase Disse | 61–69 ms | **36–54 ms** | 100–259 ms (antes 300–430) |
| ep01 do Quase Disse | 44–54 ms | **38–48 ms** | 138–252 ms |
| prova-bolo-3 (onde a correção foi calibrada) | 28–42 ms | 31–45 ms | 75–179 ms |
| Piloto (com números) | — | **45–51 ms** | 159–185 ms |

A correção de +68 ms continua a melhor: testei 40 e 90 ms e as duas pioraram. **[PENDENTE]** Calibrar com a voz real do dono.

## Aprendizados de produção do piloto

- **Pessoas pequenas no geral não atuam.** Com a Cobaia a 340 px de altura, a expressão não se lê. Regra: aproximar a câmera (z de 1,45 a 1,6) sempre que a gag depende do rosto.
- **Letras de dias anteriores poluem o quadro.** Cada dia começa com o habitat limpo; só as letras do último dia ficam (na cabeça dela, acompanhando o balanço do corpo).
- **Texto atrás de objeto não se lê.** O bebedouro foi para x = 1755 para a fala escrita do dia 1 caber à direita da Cobaia.
- **Mixagem:** baques com só grave somem no celular (carimbo −6,9 dB, pés −17 dB relativos à voz). Com corpo entre 300 e 900 Hz: carimbo −0,1 dB e pés −8 dB. As letras baixaram 4 dB para não competir com a voz.
- **Plano contínuo entre blocos:** a câmera usa o início do plano (`ini`), não do bloco. Senão a deriva recomeça e o quadro dá um pulo no meio da cena.
- **Tamanho:** o master 1080p tem 10 Mbps (116 MB em 88 s; o grão encarece). No repositório vai uma cópia em 720p, CRF 25 (7 MB). O master pode ser refeito a qualquer momento com `node motor/render.js ep00-piloto --versao v1`.

## Pendências

| # | Pendência | Quem |
|---|---|---|
| 1 | Avaliar o piloto: o humor funciona? O ritmo? A Cobaia é carismática? | Dono |
| 2 | Gravar a narração do piloto (`GRAVACAO.md`) | Dono |
| 3 | Criar a conta do canal "Cobaia Profissional" (@cobaiaprofissional) | Dono |
| 4 | Recalibrar o alinhamento com a voz real | Kiro, depois do 2 |
| 5 | Episódio 1 completo (cronotipo, tentativa certa, veredito) | Kiro |
| 6 | Conferência de texto (portar `qa.mjs` do Bovonel) e de ritmo | Kiro |
| 7 | Andar com passos (a Cobaia ainda não anda; nos dias ela já aparece no lugar) | Kiro |
| 8 | Thumbnail do episódio 1 (plano planejado, rosto grande, 3 palavras) | Kiro |
| 9 | Triagem de licenças do pacote de edição (pode liberar efeitos sonoros reais) | Kiro |

## 20/11/2026 · episódio 1 e identidade do canal

- **[DONO]** "gostei demais do primeiro piloto e quero que você preserve tudo o que já funcionou bem." Pedido: episódio 1 completo e toda a identidade do canal no YouTube.
- **[DECIDIDO]** Nome definitivo **Cobaia Profissional**, `@cobaiaprofissional` (reserva: `@cobaiaprofissionaloficial`; os dois livres em 20/11). Existe "Cobaia Humana" (@cobaiahumana, desafios extremos com pessoa). Por isso o nome nunca é encurtado para "Cobaia".
- **[DECIDIDO]** Tema do episódio 1: o próprio piloto, ampliado. O piloto vira o ato 1 sem cortes (preserva o que foi aprovado). Atos novos: a segunda tentativa que falha ("deitar às dez" ≠ dormir às dez), o relógio interno (genética, idade, celular), o acampamento dentro do terrário e o veredito. Roteiro: `episodios/ep01-acordar-5h/ROTEIRO.md`. Texto para gravar: `GRAVAR.md`. Fontes: `FONTES.md`.
- **[DECIDIDO]** Identidade visual: azul da luva (`#3d8fd1`) como fundo da marca, contra o caramelo da Cobaia; logotipo "COBAIA" em Archivo Black com "profissional" à mão (Kalam) numa fita de laboratório; âmbar `#ffb347` só nas thumbnails. Artes geradas pelo mesmo código dos vídeos (`canal/gerar.js`), que também confere as medidas contra a Ajuda do YouTube.
- **[DECIDIDO]** Thumbnail principal do ep01: A (dormindo em pé, "TÔ ÓTIMO" na cabeça, "5H"). B e C para o "Testar e comparar" do Studio.
- **[TESTADO]** `repeticao.mjs` (Bovonel) no roteiro: de 6 para 4 avisos. Os que restam ("manhã", "cinco", "noite") são o tema do episódio, e "dois mil" são dois anos diferentes (2003 e 2013).
- **[TESTADO]** Voz-guia: o Piper juntou "que escurece" numa palavra só no L37. O `voz.py guia` agora distribui os tempos por sílaba nesse caso, em vez de parar.
- **[PENDENTE, dono]** Gravar `episodios/ep01-acordar-5h/GRAVAR.md`.
- **[PENDENTE, Kiro]** Peças novas do motor listadas no fim do `ROTEIRO.md` (deitar, andar, raio X, barraca, variantes de idade, tela final). Produção depois da gravação, sobre os tempos da voz real.

## 21/11/2026 · episódio 1 produzido com a narração do dono

- **[DONO]** Enviou `Narracaocobaia1.mp3` (na raiz da `main`): 4 min 26 s, 48 falas na ordem, sem regravações. Copiado para `cobaia/entrada/narracaocobaia1.mp3`; o original na `main` não foi mexido.
- **[TESTADO]** A gravação real não tem pausas regulares (92 trechos de voz para 48 falas; quatro pares de falas colados). O alinhamento por pausas não serve. **Novo método** (`voz.py alinhar`, padrão): o Whisper transcreve o arquivo inteiro, o texto é casado com o roteiro, e o corte entre falas vai para o ponto de menor energia entre elas; depois o Whisper roda de novo dentro de cada fala, com o texto como dica. Resultado na gravação do dono: **530 de 540 palavras reconhecidas (98%)**. Voz sintética com falas coladas (0,12 s): erro médio de 55 ms. O método antigo continua com `VOZ_SEPARA=pausas`.
- **[TESTADO]** A gravação chegou a −37 LUFS (21 dB abaixo da voz-guia). `voz.py` agora normaliza (compressor leve + loudnorm) para cerca de −20 LUFS; o episódio usa `ganhoVoz: 2`.
- **[TESTADO]** Pico depois do AAC: o wav estava a −1,3 dBTP e o mp4 passou de 0 (+0,3). Corrigido no master com um limitador a −3 dBFS antes do AAC (mp4 final: −2,2 dBTP, −14,4 LUFS). `render.js` agora mira −2,5 dBTP.
- **[DECIDIDO]** O piloto aprovado virou o ato 1 sem mudança de imagem (`ato1.js`, falas renumeradas); entrou só o L6 com os tapinhas da luva. Os atos 2 a 6 estão em `atos.js`. O episódio monta os dois (`episodio.js`).
- **[TESTADO]** Ferramentas novas: `motor/sfx.js` (biblioteca de sons sintetizados), `motor/acampamento.js` (relógio interno, etiqueta de fábrica, barraca, fogueira, lâmpada "sol", caixa, calendário, cobertor de quem deita, óculos, adesivo), raio X por filtro de canvas, Cobaia deitada (o rig inteiro girado 90°), prancheta montada por dados (escrita, linhas, círculos, rabiscos, carimbo) com som automático para cada traço.
- **[TESTADO]** Erro achado no piloto: a fonte Kalam não tem "→", "↑" nem "✓"; o "dias →" do gráfico saía com um quadrado. Trocado por texto sem seta; os ✓ agora são desenhados.
- **Medidas da v5 (final):** 5 min 42 s; −14,4 LUFS; −1,6 dBTP no master, −1,8 no arquivo de publicação; correlação 0,99; alcance das mãos 0,0 px em todos os contatos; 86 contatos com som no mesmo instante; render 1080p em 5 min 52 s.
- **[PENDENTE, dono]** Assistir à versão de revisão e publicar. Dois pontos para o seu ouvido: na L35 o Whisper ouviu "no fim **de** semana" (o roteiro diz "da semana"); na L48 você disse "ela não **tem** escolha" (o roteiro e a legenda foram ajustados para "tem").
- **[PENDENTE, Kiro]** Andar com passos (ainda não usado: as trocas de lugar são feitas por corte); conferência automática de texto na tela; episódio 2 ("21 dias para criar um hábito").
- **[TESTADO] v4/v5:** a etiqueta do dia ficava fora do quadro no acampamento (a câmera fica à direita); foi para o vidro perto da barraca. Os blocos que continuam um plano agora mantêm a câmera (antes o "contar" dava um pulo de zoom). Texto "APÓS 19H" cabia mal na caixa: fonte menor.
- **[TESTADO] Entrega:** o GitHub deste ambiente não aceita anexar arquivos a releases (o upload passa por uma rota bloqueada). O master de 438 MB (10 Mbps) não cabe no repositório (limite de 100 MB por arquivo). Solução: arquivo de publicação em H.264 2 passagens a 1,95 Mbps (90 MB). Comparado ao master: as linhas e o texto ficam limpos; só o grão perde detalhe, e o próprio YouTube recomprime para uma taxa parecida. O master pode ser refeito com `node motor/render.js ep01-acordar-5h --versao v5`.

## 22/11/2026 · episódio 1, versão 6 (retorno do dono)

- **[DONO]** Retorno em 14 pontos sobre a v5, com narração nova (`Cobaiavideo1.mp3`, pausas de 1 a 2 s entre falas). Mandou manter o que não citou, igualar o resto do vídeo à qualidade dos 2 primeiros minutos, pôr mais câmera nas partes paradas e entregar em várias partes para subir a qualidade. Confirmou a L35 corrigida e o "**teve**" na L48 (falado rápido, não é erro).
- **[TESTADO] Alinhamento híbrido** (`voz.py`, padrão novo): fronteiras pelo texto + silêncios, escolhidas por programação dinâmica. Na gravação nova: 534/536 palavras (100%), menor pausa entre falas 1,17 s. Só pausas não serve, porque a gravação tem pausas dentro das falas.
- **[TESTADO] Reancoragem nas pausas internas** (`ancorar_nas_pausas`): o Whisper errava até 0,45 s a primeira palavra depois de uma pausa. Agora cada trecho de voz recebe o seu grupo de palavras. Medido com `testes/conferir_sincronia.py` (início marcado × início real da voz): erro médio de 92 para 30 ms; palavras com mais de 150 ms de erro: de 17 para 3 (as 3 restantes são respiração antes da palavra).
- **[DECIDIDO] Cabeça esférica** (`cobaia.js`): virar a cabeça gira os olhos numa esfera e encurta o olho de trás. A ¾ e o perfil não ficam mais vesgos. A mão "aponta" usa o indicador na horizontal e os outros dedos fechados; antes parecia o dedo do meio.
- **[DECIDIDO] Caderno como sistema** (`motor/caderno.js`): toda escrita senta numa linha pautada (`linha(n)`), a câmera segue a caneta e **nunca corta escrita**. Ela encaixa tudo o que já foi escrito, com 0,5 s de antecedência para o que vai ser escrito. Tem um dolly lento contínuo para a página não ficar parada. Correção: quando a vista era mais larga que a área permitida, a câmera prendia num lado e a folha saía deslocada (fim do Harvard).
- **[TESTADO] Conferência automática de quadros** (`testes/qa_quadros.js`): acha PEDACINHO (objeto pequeno cortado na borda), BORDA (lasca fina de móvel), CORTADO (escrita cortada) e SOBREPOSTO (texto sobre texto ou carimbo). v6: sobram só 4 avisos, todos de objetos entrando ou saindo em movimento (barraca e fogueira caindo, lâmpada descendo, "Z" subindo). Corrigidos: livro no chão no susto, lasca da cama em "serve", "dia 1" e no acampamento, despertador "de fora" cortado no raio X (agora some suave).
- **[DECIDIDO]** Câmera nova onde estava parado: cama (22h30 percorre o corpo, meia-noite empurra quando ela olha para a câmera, celular embaixo do cobertor aproxima e dá um passo a mais quando a tela acende), raio X (peito, despertador de fora, peito, três cobaias) e todas as páginas.
- **[DECIDIDO]** Linha do tempo do acampamento: "da manhã" em cima, "da noite" embaixo e as horas duas linhas abaixo, sem encostar. Tela final sem a seta. "Inscrita" em vermelho. Fundo sonoro suave na tela final (acorde grave de dó maior + ar de sala, −31 dB, com eco de duas notas da vinheta).
- **[TESTADO] Pico depois do AAC:** com 192 kb/s o AAC subia o pico de −2,0 para −1,0 dBTP. Com 320 kb/s fica em −1,9. `render.js` agora usa 320 kb/s.
- **[DECIDIDO] Entrega em partes:** master 1080p a 10 Mbps (470 MB) dividido sem recompressão em 8 partes de 37 a 82 MB, cortadas em trocas de cena (quadros-chave) numa pausa da narração. Junção conferida: 363,0 s, −14,4 LUFS, igual ao master. Passo a passo para o dono: `entregas/ep01/COMO_JUNTAR.md`. A v5 de 1,95 Mbps saiu da pasta de entrega (continua no histórico do git).
- **Medidas da v6:** 6 min 3 s; −14,4 LUFS; −1,9 dBTP; correlação 0,99; alcance das mãos 0,0 px; render 1080p em 7 min 13 s.

## 22/11/2026 · episódio 1, versão 7 (final) e manual do canal

- **[DONO]** Sobre a v6:
  - Os gráficos ficaram "movimentados demais, principalmente por causa de alguns zooms muito fortes". De resto, "ficou ótimo", e ele gostou da entrega em partes.
  - O final piorou: "detalhe estranho na orelha", "não ficou no mesmo canto" e "o texto acima dela ficou pior".
  - Quer a voz melhor **sem mudar a identidade** e efeitos só com função.
  - Deu liberdade criativa com responsabilidade: "não quero que você simplesmente execute tudo o que eu digo sem analisar".
  - Pediu um espaço com todo o conhecimento do canal, autossuficiente e sempre atualizado.
  - Considera o episódio 1 "praticamente pronto" e não quer ciclo de mudanças.
- **[TESTADO] Causa da piora no final**, achada comparando v5 e v6 quadro a quadro (`git worktree` do commit 999aaf0):
  - O código da tela final era o mesmo nas duas versões. Mudou o rig.
  - Com a cabeça esférica, `vira 0.3` deslocava o rosto 66 px, contra 25 px no modelo antigo. A personagem parecia "mais para o lado".
  - A orelha do lado do giro saía da cabeça, e a sobrancelha passava por cima dela.
  - O logotipo estava idêntico, pixel a pixel. O texto "PRÓXIMO EXPERIMENTO" tinha recentralizado sem a seta.
- **[DECIDIDO] Correções do final:**
  - Tela final com `vira 0.15`, que põe o rosto no lugar da v5.
  - Orelhas no modelo antigo até `|vira|` 0,45, passando para a esfera até 0,85. O perfil, que estava aprovado, não muda.
  - O texto começa onde começava na v5, sem a seta.
- **[DECIDIDO] Câmera dos gráficos:**
  - Zoom máximo de 1,28 (era de 1,42 a 1,6).
  - A câmera acompanha a caneta só pela metade do caminho, com média de 1,6 s (era 1 s).
  - Deriva de ±1,2% de zoom e ±5 px (era ±3,5% e ±14 px).
  - Raio X com zoom máximo de 1,5 (era 2,0).
- **[TESTADO] Master:** da v3 à v6, o loudnorm "linear" passava sozinho para o modo **dinâmico** (controle automático de volume), porque o pico estouraria o teto.
  - Agora: ganho fixo até −14 LUFS + limitador a 192 kHz (teto −2 dBFS).
  - Carimbo baixou de +1 para −5 dB e alarme de −4 para −9 dB. Antes, o limitador os reduzia 10 dB e abaixava a voz junto.
  - Resultado: limitador ativo em 1,0% do tempo, redução máxima de 4,9 dB.
- **[TESTADO] Voz:** diagnóstico da gravação com `testes/analisar_voz.py`.
  - Medido: −33,6 LUFS, 89% das pausas em silêncio digital (o app corta o ruído), fala/ruído de 39 dB, graves fortes e pouca energia de 2 a 5 kHz.
  - Tratamento: só EQ leve (−2 dB em 250 Hz, +2 dB em 3 kHz, +1 dB de ar e de-esser suave) e envio de sala de 0,03 para a narração. Sem pitch, reverb ou redutor de ruído.
  - Resultado: voz no celular simulado de −15,3 para −14,5 dB.
- **[DECIDIDO] Efeitos de preenchimento removidos:**
  - 41 riscos de caneta viraram só os traços visíveis (`d ≥ 0,5`, sem `semCamera`), a −27 dB.
  - O tique saiu do acampamento, onde a fogueira já faz o espaço. Fica só na manhã em que o despertador importa.
- **Medidas da v7:** 6 min 3 s; −14,0 LUFS; pico real −1,7 dBTP no mp4; alcance das mãos 0,0 px; sincronia de 30 ms de erro médio; QA com 5 avisos, todos de objetos em movimento entrando ou saindo. Entregue em 8 partes (35 a 79 MB) + 720p de 28 MB.
- **[DECIDIDO] Manual do canal** em `cobaia/MANUAL/` (capítulos 00 a 13). A regra de manter o manual atualizado está no `00_COMECE_AQUI.md` e no steering `.kiro/steering/canal-cobaia.md`.
- **[DONO] Autorizou juntar o PR #1 na `main`** ("pode", 22/11/2026). Juntado com merge commit, preservando o histórico. A `main` recebeu a pasta `cobaia/` e o steering; os materiais originais dele não foram alterados. Daqui em diante, cada trabalho novo sai de uma branch nova a partir da `main`.

## 22/11/2026 · thumbnails e pacote de publicação do episódio 1 (final)

- **[DONO]** Pediu thumbnails, títulos e descrição atualizados para o vídeo final. As thumbnails de 20/11 eram de antes do vídeo pronto.
- **[DECIDIDO] Thumbnails novas** (`canal/thumbs_ep01.js`), feitas com o desenho final da Cobaia e com cenas que existem no vídeo:
  - **A:** "5H" e "TÔ ÓTIMO", com a Cobaia exausta fazendo joinha (fundo noite).
  - **B:** carimbo "FUNCIONA, MAS..." e a Cobaia desconfiada (fundo claro).
  - **C:** raio X com "MODELO: CORUJA" e "E VOCÊ?" (fundo azul).
  - As três são diferentes de propósito, para o teste A/B. O `gerar.js` não faz mais thumbnails.
- **[DECIDIDO] Títulos para o teste A/B** (título + miniatura juntos):
  - A: "Acordar às 5 da manhã muda sua vida? A ciência respondeu" (principal);
  - B: "Acordar às 5 da manhã funciona? A resposta tem um "mas"";
  - C: "Por que acordar às 5 da manhã não funciona pra todo mundo".
- **[TESTADO]** Regras do teste A/B conferidas na Ajuda do YouTube (answer/13861714):
  - até 3 opções, decididas por tempo de exibição, em até 2 semanas;
  - só no Studio pelo computador e só com os recursos avançados ativados;
  - sem vencedor, vale a primeira opção enviada.
  - Na página de miniaturas (answer/72431): o tamanho recomendado é 3840×2160, e o limite é 2 MB pelo celular e 50 MB pelo computador.
- **[TESTADO]** Os 6 links de fontes foram conferidos pela API do PubMed (títulos batem). Chang 2015 agora tem link do PubMed (25535358). Watson 2015 ganhou link (26039963).
- Descrição reescrita para o conteúdo final, com 3 hashtags e o bordão. Tags com 393 de 500 caracteres. Comentário fixado ligado ao gancho dos 21 dias.

## 22/11/2026 · episódio 2 ("21 dias para criar um hábito"): pesquisa e roteiro

- **[DONO]** Aprovou as thumbnails do ep01 ("ficou muito bom") e pediu para salvar (PR #2 juntado na `main`). Depois pediu para seguir ao próximo episódio.
- **[DECIDIDO]** O tema é o anunciado no fim do ep01. Veredito: **MITO**.
  - O "21 dias" vem do prefácio de *Psycho-Cybernetics* (Maltz, 1960) e fala de pacientes de cirurgia plástica se acostumando ao rosto novo, no mínimo em uns 21 dias.
  - Lally 2010 (UCL, 96 pessoas, 84 dias): mediana de 66 dias, de 18 a 254; um dia perdido quase não atrapalha; exercício leva ~1,5 vez mais.
  - Singh 2024 (revisão de 20 estudos): medianas de 59 a 66 dias, de 4 a 335 dias.
  - Fontes e cuidados (mediana × "em média", autorrelato) em `episodios/ep02-21-dias/FONTES.md`.
- **[DECIDIDO]** Roteiro de 48 falas (`GRAVAR.md`, `falas.json`, `ROTEIRO.md`), com callbacks do ep01:
  - "Experimento número dois" e "Então eu mudei o protocolo";
  - o despertador como gatilho do hábito;
  - o "se inscreve" no fim ("agora é um hábito").
  - A tentativa ingênua (10 hábitos de uma vez, a "regra da internet" de voltar pro zero) contra a tentativa certa (um hábito pequeno ligado ao despertador, dias 1, 30 e 66).
  - Conferido com `repeticao.mjs`: as repetições que sobraram são o tema ("vinte e um", "hábito") e a regra repetida de propósito ("sempre depois da mesma coisa").
- **[DECIDIDO]** O gancho do ep03 é "banho gelado" (BIBLIA §11, item 2). O dono pode trocar antes de gravar.
- **[PENDENTE, dono]** Gravar `episodios/ep02-21-dias/GRAVAR.md`.
- **[PENDENTE, Kiro]** Peças novas do motor listadas no `ROTEIRO.md`, e a produção sobre a gravação.

## 22/11/2026 · episódio 2, roteiro v2 (antes da gravação)

- **[DONO]** O ep01 está programado para hoje, 18h30. Ele perguntou, como espectador, se o canal não cai no genérico, "com um vídeo empurrando o outro", e lembrou que isso já aconteceu com o Bovonel. Preferiu corrigir antes de gravar.
- **[TESTADO]** Análise honesta da v1:
  - O tema e a origem do número são fortes.
  - A estrutura repetia o ep01 passo a passo. No Bovonel, o dono achou o roteiro do vídeo 05 "muito repetitivo" (`referencia-bovonel/ARQUIVO_MESTRE_DO_CANAL.md`).
  - A fala L1 ("No último experimento...") excluía quem chega sem ter visto o ep01. O YouTube recomenda cada vídeo sozinho, então isso era um erro.
- **[DECIDIDO] Roteiro v2** (47 falas):
  - começa direto na promessa;
  - a lista dos dez hábitos virou fala;
  - piada nova que repete ("Dia um. Dia um. Dia um.", "onze vezes");
  - o dado do estudo fecha a piada ("Ninguém precisou voltar pro dia um.");
  - a segunda tentativa tem falhas e continuação;
  - quem decide o método é a Cobaia.
  - `repeticao.mjs`: de 13 para 9 avisos. Os que sobraram são de propósito (a pergunta do veredito espelha a promessa, e a receita repete a regra do estudo).
- **[DECIDIDO]** Regra para todos os episódios, no manual: o formato fica e o jeito de contar muda; os primeiros 30 s funcionam para quem nunca viu o canal.

## 22/11/2026 · episódio 2, roteiro v3 (análise de retenção para o público brasileiro)

- **[DONO]** "Pra manter uma pessoa no vídeo, o que manda mais é o roteiro... essa análise aí é você mesmo quem tem que fazer." Ele lembrou que o público é humano e brasileiro.
- **[DECIDIDO]** Mudanças pequenas na v2, guiadas pelo que segura o público:
  - **Pergunta aberta cedo:** "Só não dizem quem disse isso." (L2), respondida em ~1:35.
  - **Identificação:** a lista virou a das resoluções de ano-novo do brasileiro (academia, inglês, guardar dinheiro, largar o celular).
  - Piada no dia 4: "Pegou o celular só pra ver a hora."
  - Toque brasileiro: "Que nem dieta: sempre recomeça na segunda." (L17).
  - Reação no meio do bloco de dados: "Três vezes o que a Cobaia tinha planejado." (L29). O bloco do estudo tinha ~60 s seguidos só de informação, o mesmo problema que o dono sentiu nos gráficos do ep01.
- 49 falas, ~3,4 min de voz. Os avisos de `repeticao.mjs` que sobraram são as repetições de propósito já registradas na v2.
- **[REGRA]** Num roteiro, conferir sempre:
  1. existe uma pergunta aberta nos primeiros 15 s?
  2. o espectador se reconhece na tentativa da Cobaia?
  3. há mais de ~30 s seguidos só de informação, sem reação da Cobaia?

## 23/11/2026 · episódio 2 produzido (v1) com a narração do dono

- **[DONO]** Enviou `Cobaia02.mp3` (raiz da `main`), copiado para `cobaia/entrada/cobaia02.mp3`. São 4 min 9 s e 49 falas, todas na ordem e sem regravações. Desta vez a leitura foi mais corrida: pausa mediana de 0,6 s entre falas (no ep01 eram 2,6 s).
- **[TESTADO] Alinhamento:**
  - O método híbrido errou fronteiras por uma fala (L1/L2, L10/L11, L35 a L44) por causa das pausas curtas.
  - O método por texto (`VOZ_SEPARA=texto`) acertou todas: 96% das palavras.
  - Duas melhorias no `voz.py`, que valem para todo episódio:
    - `encostar_na_voz`: a fronteira que cai num silêncio é puxada para onde a voz começa;
    - pausa interna de 0,18 s (antes 0,3), e grupos que não cabem no trecho são só deslocados, não esticados.
  - `conferir_sincronia.py` agora ignora estalos de boca (exige 80 ms de voz).
  - Resultado: ep02 com erro médio de 39 ms e mediana de 10 ms. O ep01, medido de novo com as mesmas regras, ficou em 21 a 26 ms, então nada piorou.
- **[TESTADO]** Conferência da voz depois do corte: o mix final foi transcrito e comparado com o roteiro, com 93% de casamento. As diferenças são erros do reconhecedor ("pra"/"para", "cobaia"/"kobay") e um trecho que o dono disse diferente: "depois do café" em vez de "depois do café da manhã" (L26). O texto da L26 foi ajustado ao que ele disse, para a legenda bater.
- **[DECIDIDO] Peças novas:**
  - `motor/objetos.js`: copo d'água, lista comprida pendurada no vidro, post-it, papel amassado e pilha, marcas de giz, lista de caixinhas, toalha na cabeça e nariz desenhado à mão.
  - Gestos `tremer` e `beber`.
  - Sons `rasga`, `amassa`, `vidro`, `gole` e `dentes`.
- **[DECIDIDO] Mixagem:**
  - Despertador curto (0,55 s) e abaixo da voz (−23 dB), porque é gatilho, não susto.
  - Carimbo a −9 dB. Tique só nas cenas de quarto.
- **Medidas da v1:** 4 min 38 s; −14,1 LUFS; pico real −2,0 dBTP; alcance das mãos 0,0 px em todos os contatos; QA de quadros com 2 avisos, ambos de objeto cruzando a borda durante um movimento de câmera.
- Entregue em `entregas/ep02/`: 6 partes de 53 a 83 MB, cópia 720p de 23 MB, legendas e `COMO_JUNTAR.md`.
- **[PENDENTE, dono]** Assistir e dar retorno.
- **[PENDENTE, Kiro]** Thumbnails e pacote de publicação do ep02 (depois da aprovação do vídeo, como manda o manual).

## 24/11/2026 · episódio 2, versão 2 (narração nova em 49 arquivos, som e imagem refeitos)

- **[DONO]** Refez a narração no Fish Audio, com clonagem profissional da própria voz: 49 arquivos, um por fala, em `Cobaia video 02/` (raiz da `main`). Copiados para `cobaia/entrada/ep02_falas/`. Pedidos:
  - montagem temporal das falas pela Kiro (~1 s, ajustado pela cena);
  - tratamento profissional da voz sem mudar o timbre;
  - design de som com função e camadas;
  - gráficos sem zoom repetitivo;
  - escrita à mão refeita;
  - manter os sons das datas e dos traços (gostou);
  - corrigir a parte 4 (traços em cima do calendário) e a parte 5 (dias 12 e 31).
- **[TESTADO] Conferência das 49 falas:**
  - Cada arquivo foi transcrito sem dica do texto (para não "ouvir o que espera"). Os ambíguos foram reconferidos com um modelo maior (`large-v3-turbo`) e em contexto.
  - Resultado: as 49 estão presentes, na ordem, com o texto do `GRAVAR.md`.
  - "Ou dez" (L4) e os três "Dia um" (L13–L15) só são reconhecidos em contexto, por serem curtos e cansados de propósito.
  - A L26 diz "café da manhã", como no `GRAVAR.md`. O `falas.json` foi restaurado (na v1 tinha sido mudado para "café", seguindo a gravação antiga).
- **[DECIDIDO] Montagem** (`voz.py falas`):
  - Cada arquivo é cortado na voz (70 ms antes, 180 ms depois, fades de 15/70 ms) e o volume é igualado entre falas pela metade (0,75).
  - Respirações curtas são abaixadas 10 dB, não apagadas (13 casos). As pausas dentro das falas não são mexidas, porque são interpretação.
  - Quem decide o intervalo no vídeo é a montagem (blocos `antes/depois`): ~0,5 s dentro da mesma ideia, ~1 s entre cenas, ~2 s em troca de seção e 3 s no carimbo.
  - "Dia um" ×3: 0,75 s, 0,9 s e uma pausa de reação de 1,2 s depois do último.
- **[TESTADO] Sincronia:** erro médio de 8 ms, zero palavras acima de 150 ms. Pausa interna padrão 0,14 s (o ep01 também melhora: 17 ms). Mix final transcrito: 99,8% das palavras do roteiro.
- **[DECIDIDO] Voz:**
  - Diagnóstico: voz escura, com 100–400 Hz dominando e 1–2,5 kHz cerca de 10 dB abaixo do normal de narração.
  - Correção: passa-altas 75 Hz, −2,5 dB em 170 Hz, +2,5 dB em 1,3 kHz, +1,5 dB em 3,2 kHz, de-esser leve, compressão 2:1 e um pega-picos de consoante.
  - Resultado: limitador do master ativo em só 0,4% do tempo; as falas ficaram com σ de 0,4 dB entre si.
- **[DECIDIDO] Som:**
  - Tudo que toca por baixo da voz abaixa 4 dB sozinho (duck), e o ar do laboratório também.
  - Nova ferramenta `testes/medir_efeitos.py` mede cada efeito contra a voz, com voz e efeitos gravados separados no mesmo ganho do master. Regra: detalhe sob a voz ≤ −15 dB, ação ≤ −8 dB.
  - Saíram do nível da voz: lista caindo, plops dos calendários, despertadores sob a fala, copo, gole, carimbo "hábito automático" (passou para depois da última palavra).
- **[DECIDIDO] Escrita à mão** (`motor/escrita.js`):
  - Letra por letra, com tempo proporcional à largura; a caneta levanta entre palavras e a ponta sobe e desce nos traços.
  - O som (`X.atrito`) segue a mesma curva de pressão, em −31 dB (≈ −28 dB sob a voz no celular). Antes, a caneta medida no ep01 ficava quase no nível da voz.
  - O ep01 continua com a escrita original (`CD.ESCRITA.mao = false`).
- **[DECIDIDO] Gráficos:**
  - Câmera fixa por página (`CD.camFixa`): enquadra tudo o que a página terá, o mais perto possível (z 1,23 a 1,5), sem respiração. Só o carimbo dá um tranco.
  - O estudo ganhou uma página própria antes do gráfico (96 bolinhas, 12 semanas, café → água), porque o gráfico ficava ~17 s vazio enquanto a narração apresentava o estudo.
- **[DECIDIDO] Parte 4:** a contagem de giz foi para (1010, 335), à esquerda dos calendários e abaixo da borda de todos os planos. Cada traço cresce no seu instante, com um som de giz por traço (antes os 11 apareciam de uma vez).
- **[DECIDIDO] Parte 5:** L39 em dois planos.
  - Dia 12: o alarme toca e ela volta a dormir ANTES de "Ela esqueceu no dia doze".
  - Corte seco na pausa da fala para o dia 31, com o alarme e "E no dia trinta e um". No fim ela olha o copo cheio e depois a câmera.
  - L40: alarme, ela pega o copo em "continuou" e bebe.
  - O X do calendário agora tem dois traços, com a caneta levantando entre eles, e o som acompanha.
- **Medidas da v2:** 4 min 56 s; −14,0 LUFS; pico real −1,9 dBTP; alcance das mãos 0,0 px; QA com 1 aviso (o pote aparece aos poucos numa descida da câmera, sem lasca parada).
- Entregue em `entregas/ep02/`: 7 partes de 32 a 82 MB e uma cópia 720p de 20 MB.

## 24/11/2026 · episódio 2, thumbnails e pacote de publicação

O dono pediu as miniaturas e o resto do pacote ("pode fazer as miniaturas e etc"), entregues com links do GitHub que já mostram o botão de baixar.

- **[DECIDIDO] Thumbnails** (`canal/thumbs_ep02.js`), 3 ideias diferentes para o teste A/B:
  - A: "DIA 1 / DE NOVO" (a piada que repete; fundo do habitat);
  - B: carimbo "MITO" no calendário de 21 dias (a resposta; fundo de lousa escura);
  - C: "21 DIAS?" + flecha até o curativo no nariz (a curiosidade; fundo de papel claro).
  - Conferidas a 168×94 e no feed claro e escuro. 345 a 450 KB cada.
- **[DECIDIDO] Títulos:** 1 "21 dias para criar um hábito? A ciência diz outra coisa" (A); 2 "21 dias para criar um hábito é mito. Quanto tempo leva de verdade?" (B); 3 "A regra dos 21 dias para criar hábito veio de um cirurgião plástico" (C).
- **[DECIDIDO] "Uso de IA" = Não:** a Ajuda do YouTube (conferida em 24/11/2026) lista "clonar a própria voz para narração" entre o que não precisa ser declarado. O manual foi atualizado.
- **[DECIDIDO] Telas finais cruzadas:** a do ep02 aponta para o ep01. Depois de publicar o ep02, a do ep01 passa a apontar para o ep02.
- **[TESTADO] Links da descrição:** UCL, BPS e os dois PubMed abrem; os títulos dos PubMed batem pela API do NCBI. O DOI do Lally resolve para a Wiley (que bloqueia robôs com 403, normal).
- Os textos para copiar do `PUBLICACAO.md` agora ficam em blocos de código: o GitHub mostra um botão de copiar.

## 24/11/2026 · episódio 2 aprovado e Arquivo Mestre (`prontmestre/`)

- **[APROVADO pelo dono]** Episódio 2 v2, thumbnails, títulos e pacote de publicação: "APROVADÍSSIMO", "Finalmente chegamos ao nível de qualidade que eu estava procurando", "principalmente da integração entre narração, animações, edição e efeitos sonoros". Pedido dele: **considerar esta versão uma das principais referências de qualidade para os próximos episódios.** O PR #6 foi juntado na `main` (c9bda16).
- **[DECIDIDO] Referência de qualidade:** ep02 v2. Medidas que viram meta (detalhes em `prontmestre/conhecimento/06_PADRAO_DE_QUALIDADE.md`): sincronia média 8 ms e nenhuma palavra acima de 150 ms; −14,0 LUFS; pico −1,9 dBTP; limitador ativo 0,4% do tempo; σ 0,4 dB entre falas; alcance das mãos 0,0 px; QA com 1 aviso aceito; transcrição do mix 99,8% do roteiro.
- **[DECIDIDO] Arquivo Mestre** em `prontmestre/` (pedido do dono: cópia independente para recuperar o canal sem a conta da Kiro e sem as conversas antigas). Pacotes `.zip` numerados, cada um com no máximo 20 MB e 70 arquivos, porque os limites práticos dele são: arquivo < 25 MB, até ~80 arquivos e até 30 MB por transferência. Arquivos maiores são divididos em fatias de 19 MB, sem perda, e juntados pelo `restaurar.py`, que confere o SHA-256 de tudo.
  - O conteúdo de outros canais (motores do Quase Disse e do Bovonel, pacote de edição) não entra; entram só os aprendizados, com a origem explicada.
  - Para refazer depois de um episódio novo: `python3 prontmestre/ferramentas/montar_arquivo_mestre.py` (ver `prontmestre/conhecimento/02_GUIA_DE_RECUPERACAO.md`, seção "Manter o arquivo atualizado").
- **[TESTADO] Determinismo:** o som do ep02 renderizado de novo em 24/11 é idêntico byte a byte ao master v2 entregue (SHA-256 `de3b743b…`), e a legenda também. Isso permite refazer o vídeo 1080p a partir do código e da narração.
- **[CORRIGIDO na auditoria]** Duas ferramentas citadas no manual estavam fora do que o git guarda ou em pasta de outro canal:
  - `saida/testes/eq_teste.py` (comparação das cadeias de EQ da voz) foi copiado para `testes/eq_teste.py` (aceita o caminho do wav);
  - `../referencia-bovonel/tools/repeticao.mjs` foi copiado para `testes/repeticao.mjs`, sem mudar a lógica. O Cobaia não depende mais da pasta do Bovonel.
- **[TESTADO] Restauração só com os pacotes** (pasta vazia, fora do repositório, 24/11/2026): 37 pacotes, todos ≤ 20 MB e ≤ 70 arquivos, `unzip -t` sem erro; `restaurar.py` com `TUDO CONFERIDO` (299 arquivos pelo SHA-256); projeto idêntico ao repositório (218 arquivos); `preparar.sh` do zero; `teste_fidelidade.py` com os quadros, o som, a legenda e as thumbnails idênticos.
  - Render completo do ep02 no projeto restaurado: mp4 **byte a byte igual** ao master v2 (SHA-256 `fa57ead6…`).
  - Ep01: imagem e som idênticos ao master v7 (8.713 quadros com PSNR infinito, MD5 do áudio igual); só o contêiner difere.
  - Refazer o alinhamento do ep02 (`voz.py falas`, com o `large-v3-turbo` baixado de novo) dá `voz48k.wav` idêntico e `tempos.json` equivalente (8 ms de sincronia), mas não idêntico: 12 de 482 palavras mudam mais de 10 ms. **Regra:** não realinhar episódio aprovado; o `tempos.json` aprovado é parte do episódio.
  - Detalhes: `prontmestre/conhecimento/08_AUDITORIA_E_LIMITES.md`.

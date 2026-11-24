# 5 · Episódios, versões e o que aprendemos em cada uma

A história completa, com as palavras do dono quando elas importam. O registro detalhado com todas as medidas está em `cobaia/DECISOES.md` (cópia em `documentacao_do_projeto/`). As lições em forma de tabela estão em `cobaia/MANUAL/10_licoes_aprendidas.md`.

## Linha do tempo do projeto (20 a 24/11/2026)

| Data | O dono pediu | O que foi feito |
|---|---|---|
| 20/11 | Diagnóstico do repositório, sem mexer em nada | Inventário dos 1.085 arquivos e teste dos motores do Quase Disse e do Bovonel numa cópia |
| 20/11 | "Agora quero que você assuma a direção criativa, estratégica e técnica deste projeto." | Canal **Cobaia Profissional**, pasta `cobaia/`, motor novo e **piloto** (1:28, voz-guia sintética) |
| 20/11 | "Gostei demais do primeiro piloto e quero que você preserve tudo o que já funcionou bem." Pediu o episódio 1 e a identidade no YouTube | Roteiro, fontes, artes do canal (`canal/gerar.js`) |
| 21/11 | Enviou `Narracaocobaia1.mp3` | Episódio 1, v1 a v5 |
| 22/11 | 14 pontos sobre a v5 + regravação (`Cobaiavideo1.mp3`) + entrega em partes de alta qualidade | v6 |
| 22/11 | Gráficos "movimentados demais", final pior, voz mais clara sem mudar a identidade, efeitos só com função, liberdade com responsabilidade, **um manual do canal** | v7 (final) e `cobaia/MANUAL/` (00 a 13). PR #1 juntado ("pode") |
| 22/11 | Thumbnails, títulos e descrição do ep01 | `canal/thumbs_ep01.js`, `PUBLICACAO.md` (PR #2). "ficou muito bom ja salva… vamos para o proximo" |
| 22/11 | Ep02: pesquisa e roteiro; "me manda o roteiro direito... lá no GitHub" | `FONTES.md`, `ROTEIRO.md`, `GRAVAR.md` (PR #3) |
| 22/11 | "O canal não está ficando genérico, com um vídeo empurrando o outro?" (o ep01 foi agendado para 18h30) | Roteiro v2 do ep02 (PR #4) |
| 22/11 | "Pra manter uma pessoa no vídeo, o que manda mais é o roteiro... essa análise aí é você mesmo quem tem que fazer." | Roteiro v3 (49 falas) e regras de retenção no manual (PR #5) |
| 23/11 | Enviou `Cobaia02.mp3` | Ep02 v1 (4:38, 6 partes) |
| 24/11 | Narração nova em 49 arquivos (Fish Audio, voz clonada dele) e 12 pontos de revisão | **Ep02 v2** (4:56, 7 partes) |
| 24/11 | Thumbnails "igual ao link da 720p, que já tem a parte pra baixar" | `canal/thumbs_ep02.js`, `PUBLICACAO.md` |
| 24/11 | **"APROVADÍSSIMO"**. Ep02 vira referência de qualidade. Pediu este Arquivo Mestre | PR #6 juntado; `prontmestre/` |

**Publicação:** o ep01 foi agendado para 22/11/2026 às 18h30. Até 24/11, os números do YouTube Studio (retenção aos 30 s e taxa de cliques) ainda não tinham sido enviados. O ep02 está pronto para publicar.

## Episódio 0 · piloto (20/11/2026)

- 1:28, só o "ato 1" do tema "acordar às 5", com a **voz-guia sintética** (Piper `pt_BR-faber-medium`) para medir os tempos antes de existir gravação.
- O que nasceu nele e ficou: o rig da Cobaia com cabeça que vira, a biblioteca de atuação, a câmera viva, a fala escrita em peças de madeira, o habitat e o kit (luva, despertador, prancheta, carimbo).
- Lições:
  - **pessoas pequenas no plano geral não atuam**: com a Cobaia a 340 px, a expressão não se lê, então aproxime (z 1,45 a 1,6) sempre que a gag depende do rosto;
  - as letras de dias anteriores poluem o quadro: cada dia começa com o habitat limpo;
  - baques só com grave somem no celular: ponha corpo entre 300 e 900 Hz.
- O dono: "gostei demais". O piloto virou o ato 1 do episódio 1 **sem mudança de imagem**.

## Episódio 1 · "Acordar às 5 da manhã muda sua vida?" (v1 a v7, 21 e 22/11)

FUNCIONA, MAS... (o que importa é dormir o suficiente). 6:03, 48 falas. Estudos: Van Dongen 2003, Jones 2019, Roenneberg 2004, Chang 2015, Wright 2013, Watson 2015.

**O que o dono gostou e foi preservado:** a regra de três dos dias com "TÔ ÓTIMO" caindo; o raio X com a etiqueta de fábrica "MODELO: CORUJA"; as mini-Cobaias de idades diferentes nos gráficos; a mini-Cobaia exausta que faz joinha ("eles achavam que estavam bem"); o acampamento dentro do terrário; o carimbo "SEM ESCOLHA"; a tela final azul com a Cobaia acenando.

| Versão | O que mudou | Por quê |
|---|---|---|
| v1–v5 (21/11) | Alinhamento por texto, atos 2 a 6, raio X, acampamento, prancheta por dados | Primeira gravação real: −37 LUFS e pausas irregulares. A v5 tinha um arquivo único de 1,95 Mbps para caber em 100 MB. |
| v6 (22/11) | Alinhamento **híbrido** + reancoragem nas pausas (erro médio de 92 para 30 ms); **cabeça esférica** (acabou o olho vesgo); `caderno.js` (escrita nas linhas, câmera que segue a caneta e nunca corta texto); `qa_quadros.js`; câmera nas partes paradas; **entrega em 8 partes** a 10 Mbps | Os 14 pontos do dono: "pedacinho" da etiqueta na troca de cena (0:49), gráficos chatos, sincronia piorando depois de 2 min, escrita fora da linha, olhos vesgos, cenas "paradonas", final |
| v7 (22/11, final) | Câmera dos gráficos mais calma (zoom máximo 1,28; segue a caneta só pela metade); tela final de volta à posição da v5 (`vira 0.15`); EQ leve da voz; master sem modo dinâmico; 41 riscos de caneta de preenchimento removidos; tique só onde o despertador importa | O dono: gráficos "movimentados demais, principalmente por causa de alguns zooms muito fortes"; o final piorou ("detalhe estranho na orelha", "não ficou no mesmo canto", "o texto acima dela ficou pior"); voz melhor **sem mudar a identidade**; efeitos só com função |

**As três lições que mais custaram no ep01:**

1. **Seguir um pedido ao pé da letra pode estragar o que funcionava.** "Mais dinamismo" virou zoom forte na v6. Desde então a regra é: dinamismo = movimento lento e contínuo, nunca zoom forte. O dono pediu que a IA analise e proponha, mesmo que seja diferente do que ele sugeriu.
2. **Mudar o motor muda o que estava aprovado.** A cabeça esférica da v6 consertou os olhos e estragou a tela final, que não tinha mudado de código. A causa foi achada comparando v5 e v6 quadro a quadro (`git worktree`).
3. **Medir antes de afirmar.** Da v3 à v6, o master "respirava" (loudnorm em modo dinâmico) e ninguém percebeu de ouvido. Só a medição mostrou.

## Episódio 2 · "21 dias para criar um hábito" (roteiro v1 a v3, vídeo v1 e v2, 22 a 24/11)

MITO (o número veio de um livro de 1960 sobre se acostumar com um rosto novo; estudos dão uns 2 meses, com muita variação). 4:56, 49 falas. Estudos: Maltz 1960, Lally 2010, Singh 2024, Gardner 2012.

### O roteiro

| Versão | Problema | Correção |
|---|---|---|
| v1 | Repetia o ep01 passo a passo (dias piorando, "então eu mudei o protocolo", dias melhorando); começava com "No último experimento...", o que exclui quem chega sem ter visto o ep01 | — |
| v2 | — | Começa direto na promessa; piada nova que repete ("Dia um. Dia um. Dia um.", "onze vezes"); a segunda tentativa falha e continua; quem decide é a Cobaia. **Regra:** o formato fica, o jeito de contar muda; os primeiros 30 s funcionam para quem nunca viu o canal |
| v3 | Nada puxava o espectador até a melhor surpresa (1:35); a lista de hábitos era genérica; o bloco do estudo tinha ~60 s só de informação | Pergunta aberta na L2 ("Só não dizem quem disse isso."); lista de ano-novo do brasileiro; "só pra ver a hora"; "Que nem dieta: sempre recomeça na segunda."; reação no meio dos dados ("Três vezes o que a Cobaia tinha planejado.") |

### Vídeo v1 (23/11)

- Gravação única `Cobaia02.mp3`, lida mais corrida (pausa mediana de 0,6 s, contra 2,6 s no ep01). O método híbrido trocou fronteiras de falas, e `VOZ_SEPARA=texto` acertou todas. Nasceram `encostar_na_voz` e a pausa interna de 0,18 s.
- Peças novas: `motor/objetos.js` (copo, pergaminho, post-it, pilha de papel, giz, caixinhas, toalha, nariz), os gestos `tremer` e `beber`, e os sons `rasga`, `amassa`, `vidro`, `gole` e `dentes`.
- 4:38, −14,1 LUFS, 6 partes.

### Vídeo v2 (24/11): os 12 pontos do dono e como foram resolvidos

O dono refez a narração no Fish Audio, com a clonagem profissional da própria voz, em 49 arquivos (`Cobaia video 02/`). Ele disse que essa era "a nova fonte oficial".

| # | Pedido | Solução |
|---|---|---|
| 1 | Usar só a narração nova | `entrada/ep02_falas/` (cópia idêntica); as 49 falas conferidas presentes e em ordem com `large-v3-turbo` (as curtas, em contexto) |
| 2 | Montagem temporal das falas pela IA, ~1 s, ajustado pela cena; atenção ao "Dia um" ×3 (cansaço progressivo) | `voz.py falas` + intervalos por bloco; os três "Dia um" com olheira e pausa crescentes |
| 3 | Tratamento profissional da voz sem mudar o timbre ("sem transformar minha voz em outra"; nada "grave, radiofônica ou artificial") | Diagnóstico (voz escura), EQ "A" com no máximo 2,5 dB por banda, de-esser leve, compressão suave, respirações −10 dB, volume igualado em 0,75 (σ 0,4 dB) |
| 4 | Design de som de nível de cinema: "qualidade e intenção em cada efeito, não quantidade" | `som.js` reescrito em 4 camadas, duck de 4 dB, foley no instante exato, `medir_efeitos.py` |
| 5 | Gráficos sem o zoom repetitivo; enquadramento estável e mais perto | `CD.camFixa`: página inteira, parada; só o carimbo dá tranco |
| 6 | Refazer a escrita à mão; o som dela estava "muito alto e artificial" | `motor/escrita.js` (letra por letra, caneta levanta entre palavras) + `X.atrito` na mesma curva, a −31 dB |
| 7 | Manter e melhorar os sons das marcações de datas e dos "números romanos" (as marcas de contagem) | Um som de giz por traço; o X do calendário em dois traços com a caneta levantando |
| 8 | Parte 4: as marcas de contagem em cima do calendário | Marcas movidas para (1010, 335), à esquerda dos três calendários empilhados |
| 9 | Parte 5: o dia 12 aparecia sem a fala, e o dia 31 estava fora de sincronia | L39 em dois planos com corte seco na pausa; a ação de cada dia acontece antes da fala; dia 32 pega o copo em "continuou" |
| 10 | Comparar com o ep01 | O ep02 ficou no mesmo padrão de volume do ep01. O erro de sincronia passou de 30 ms (ep01) para 8 ms (ep02). Com a mesma melhoria, o ep01 cai para 17 ms |
| 11 | Revisão crítica final | Transcrição do mix (99,8% do roteiro), QA de quadros (1 aviso aceito), alcance 0,0 px |
| 12 | Dizer quais decisões ou arquivos eram necessários dele | Aprovar a v2 e o merge; thumbnails depois |

**Melhorias que a IA fez sem o dono pedir:** a página "pessoas" (o gráfico ficava ~17 s vazio); a ordem palavra-depois-ação nas piadas ("Ou dez" e o carimbo final); a L26 voltou a "depois do café da manhã" (o texto do roteiro), porque a voz nova dizia isso.

**O que o dono disse ao aprovar (24/11):** "APROVADÍSSIMO", "Finalmente chegamos ao nível de qualidade que eu estava procurando. Gostei muito do resultado, principalmente da integração entre narração, animações, edição e efeitos sonoros." Ele pediu que a versão fosse **uma das principais referências de qualidade para os próximos episódios**.

## O que mudou do ep01 para o ep02 (a evolução do padrão)

| Área | ep01 v7 | ep02 v2 |
|---|---|---|
| Narração | gravação única do celular, alinhada | 49 arquivos de voz clonada, montados fala a fala |
| Sincronia | 30 ms de erro médio | **8 ms**, nenhuma palavra acima de 150 ms |
| Voz | EQ leve genérica | EQ medida para a voz, com 3 cadeias comparadas |
| Páginas | câmera que segue a caneta, zoom até 1,28 | câmera fixa por página |
| Escrita | "cortina" reta em velocidade constante | letra por letra, com o som no mesmo plano |
| Som | efeitos medidos sozinhos | 4 camadas, duck sob a voz, medido contra a voz com as partes separadas |
| Roteiro | estrutura do formato | mesma estrutura, outro jeito de contar; regras de retenção |
| Piadas | regra de três dos dias | piada que repete + palavra antes da ação |

## Como usar esta história sem virar fórmula

- Copie o **processo e o padrão de acabamento** do ep02 (sincronia, voz, camadas de som, páginas estáveis, conferências).
- **Não copie a estrutura das cenas nem as piadas.** O ep03 precisa da sua própria piada que repete, da sua virada e de um lugar especial novo, como foram o raio X e o acampamento no ep01, e a ficha do nariz no ep02.
- Antes de gravar, compare o roteiro novo com os dois anteriores e responda: o que este episódio tem que os outros não têm?

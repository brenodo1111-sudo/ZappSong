# 5 · Animação e câmera: a linguagem do canal em números

Os valores abaixo saíram do episódio 1 aprovado. Use-os como ponto de partida. Mudar muito qualquer um deles muda o estilo do canal.

## Ritmo e atuação

| Regra | Valor | Por quê |
|---|---|---|
| Reação depois do som ou da frase | 0,2 a 0,3 s | A piada precisa de um respiro. |
| Olhar para a câmera depois da gag | `['gesto','olhaCamera', t, { dur: 0.9 }]` | O "você viu isso?" da Cobaia. |
| Antecipação do pulo | 0,12 s agachando | Peso. |
| Piscar | a cada 2 a 5 s, nunca numa reação | Vida sem atrapalhar a expressão. |
| Letras da fala escrita | 0,045 s entre peças; a queda é contato por letra | Assinatura do canal (herdada do Quase Disse). |
| Troca de expressão | `dur` de 0,12 a 0,3 s | Mais rápido parece estalo, mais lento parece sono. |
| Regra de três | dia 1, 3, 7 (tentativa ingênua) e dia 1, 4, 7 (tentativa certa) | Repetição com variação: cada vez pior, depois cada vez melhor. |
| Cena sem movimento | nunca mais de ~2 s | O dono chamou de "paradão" (v5). |

## Linguagem de câmera

- **Cortes secos** entre planos, no limite dos blocos. A câmera não começa de novo em blocos que continuam o plano (`CONTINUA`).
- **Câmera viva:** respiração leve em todo plano (`CAM.viva`, `resp` de 0,6 a 1) e tremida curta nos impactos (carimbo 0,5, barraca 0,6, alarme 0,8, pulo 1,0).
- **Deriva:** depois de chegar a cada chave, a câmera continua andando devagar (`dz` de 0,003 a 0,012 por segundo). Nenhum plano fica morto.
- **Aproximação quando a expressão precisa ser lida.** O plano geral do terrário (z 1,0) nunca dura muito com a Cobaia pequena.

Zooms usados e aprovados:

| Plano | z | Observação |
|---|---|---|
| Geral do terrário | 1,0 | estabelece o espaço |
| Cobaia de corpo inteiro no terrário | 1,3 a 1,6 | o plano mais comum |
| Cama (quarto) | 1,5 a 1,9 | aproxima em ação: tela acende 2,2 |
| Detalhe do despertador | 4,4 | detalhe de objeto, curto |
| Etiqueta de fábrica no raio X | 2,0 | impacto curto |
| Raio X (movimentos) | 1,0 a 1,5 | v6 tinha 2,0 e ficou forte |
| **Prancheta / gráficos** | **1,0 a 1,28** | **v6 tinha 1,42 a 1,6: "zooms muito fortes"** |

**Movimento com motivo.** Cada movimento novo nasce de uma palavra ou de uma ação. Exemplos:

- No raio X, a câmera vai ao peito em "relógio", ao despertador de fora em "despertador", de volta ao peito em "decide", e abre em "cada pessoa".
- Na cama, aproxima quando a tela do celular acende.

### O meio-termo que o dono pediu

| Versão | Como era | O que o dono disse |
|---|---|---|
| v5 | Páginas paradas | "paradão" |
| v6 | Câmera colada na caneta com zoom de 1,42 a 1,6 | "movimentado demais", "zooms muito fortes" |
| v7 | Zoom máximo 1,28; acompanha a caneta só pela metade (`segue 0.6`); média de 1,6 s; deriva de ±1,2% de zoom e ±5 px | aprovado |

**Regra:** dinamismo vem de **movimento lento e contínuo**, nunca de zoom forte.

## Prancheta e gráficos

- **Desde o ep02: câmera FIXA nas páginas** (`CD.camFixa(t, itens, { folga, zMax, trocas })`). O dono não quer o zoom que aproxima e afasta. A câmera enquadra de uma vez tudo o que a página vai ter, o mais perto possível, e não se mexe. Um reenquadramento só entra quando for justificado (`trocas`, 1,2 s, suave). O carimbo pode dar um tranco curto. A atenção vem dos dados sendo desenhados, das mini-Cobaias e do som.
- **Página nunca fica vazia esperando o gráfico:** se a narração apresenta o estudo por muito tempo antes dos dados, faça uma página de apresentação (ep02: 96 bolinhas, 12 semanas, café → água) e troque de página no gráfico.
- **Escrita à mão** (`motor/escrita.js`, `CD.ESCRITA.mao = true`): letra por letra, caneta levantando entre palavras, ponta subindo e descendo; som `X.atrito` com a mesma curva.


- Escrita sempre **na linha** (`Lh(n)`), começando na margem (`CD.MARGEM`). Títulos com `tam` de 42 a 58, linhas de dado de 34 a 44, rótulos de 30.
- **Gráficos que prendem a atenção** (pedido do dono): algo vivo dentro do gráfico. No episódio 1:
  - mini-Cobaias andam sobre as linhas enquanto a caneta desenha (a das 8 h vai bem, a das 6 h escorrega e fica exausta);
  - uma Cobaia de cada idade aparece sobre a curva, com a mais nova circulada;
  - os pontos "da manhã" e "da noite" deslizam na linha do tempo.
- **Espaço:** nada pode encostar na borda da folha.
  - No acampamento, a barraca e a fogueira quase saíam do caderno, e foram puxadas para dentro.
  - Rótulos não ficam em cima de números: na linha do tempo, "da manhã" fica em cima, "da noite" embaixo e as horas duas linhas abaixo.
- O carimbo entra **abaixo** do "Resultado:", sem cobrir nada, e a câmera abre para a página inteira nele.

## Raio X

- **Entrada:** varredura de 0,9 s com o fundo escuro descendo e a linha ciano brilhando.
- **HUD:** cantos do monitor, régua, linha de leitura descendo e o relógio interno em texto. Fica sempre se mexendo, de forma discreta.
- O despertador "de fora" fica à direita. Ele **some suave** quando a câmera volta ao peito, em vez de ficar cortado na borda.

## Tela final (12 s)

- Fundo azul `#3d8fd1` com grade, logo "COBAIA / profissional" no alto à esquerda, Cobaia acenando embaixo à esquerda e "PRÓXIMO EXPERIMENTO" em âmbar no alto à direita.
- A metade direita fica livre para os elementos do YouTube.
- Valores aprovados: `cobaia(g, 430, 1080, 1.45, { ...EXPR.alegre, vira: 0.15, mãos acenando })`. O texto começa em `x = 1380 − largura("PRÓXIMO EXPERIMENTO →")/2`, que é a posição da v5.
- Sem seta, por pedido do dono. Ao tirar a seta, o texto não pode voltar ao meio ("flutuando"): ele mantém o começo da v5.
- Som: acorde grave suave e o eco da vinheta (ver `07_som.md`).

## Transições e continuidade

- **Etiqueta do dia:** entra com a fita (som `X.fita`), e só é desenhada **inteira** dentro do quadro.
- **Objetos de uma cena não sobram na próxima:** as letras de cada dia só existem naquele dia, porque "o pesquisador limpa o habitat".
- **Objetos que caem ou entram** (barraca, fogueira, lâmpada): podem cruzar a borda em movimento. O QA aponta, mas isso é aceitável.
- **Fim do vídeo:** escurece no último 1 s (`LZ.escurece`).

## Expressões e vistas: cuidados

- **Três-quartos e perfil:** use `vira` entre 0,3 e 0,6 para três-quartos e 1 para perfil. Confira na folha de modelo:
  - o olho de trás estreita e nunca fica vesgo;
  - as orelhas não sobem sobre a sobrancelha.
- **Mão "aponta":** indicador na horizontal, outros dedos dobrados e polegar por cima. A versão antiga parecia o dedo do meio.
- **Abraçar travesseiro e capuz de cobertor** deram problemas de forma (v5). Prefira gestos simples e legíveis (tranco, olhar para a câmera) a poses complexas de contato.

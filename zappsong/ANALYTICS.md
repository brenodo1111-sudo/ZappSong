# ZappSong · o que o Analytics mostra (análise de 27/11/2026)

Rótulos:
- **[FATO]**: número lido direto no export ou no print;
- **[CONTA]**: calculado por mim a partir dos fatos;
- **[HIPÓTESE]**: explicação possível, ainda sem prova;
- **[LIMITE]**: o que os dados não deixam saber.

Esta análise **não muda** a estratégia, a identidade, o calendário, a estrutura dos vídeos nem a produção. Ela muda só a forma de ler os números.

## Material analisado

| O quê | Onde |
|---|---|
| Export do Studio (3 CSVs) | `analytics/2026-11-27/exportacao_7dias/` |
| Conteúdo › Vídeos, 28 dias, métricas principais | `analytics/2026-11-27/prints/106_videos_28dias_metricas.png` |
| Modo avançado › Origem do tráfego, 28 dias (visualizações) | `analytics/2026-11-27/prints/107_avancado_origem_trafego_a.png` |
| Conteúdo › Vídeos, 28 dias, funil e origens | `analytics/2026-11-27/prints/108_videos_28dias_funil_origens.png` |
| Modo avançado › Origem do tráfego, 28 dias (impressões) | `analytics/2026-11-27/prints/109_avancado_origem_trafego_impressoes.png` |
| Totais de 365, 90, 28 e 7 dias | mensagem do dono de 27/11 |
| Visualizações públicas dos vídeos antigos | `PESQUISA.md` §1 |

- **[FATO]** Os 3 CSVs são o export de **7 dias**: a linha "Total" tem 13 visualizações, 52 impressões e CTR de 11,54%, os mesmos números da linha de 7 dias. **Os exports de 365, 90 e 28 dias não chegaram.**
- **[FATO]** O `Dados do gráfico.csv` veio só com o cabeçalho, e o `Total.csv` tem uma linha ("2026", 13). Ou seja, **o export não traz a série dia a dia.** Os dias abaixo foram lidos na posição dos picos nos prints. A margem de erro é de 1 dia. Os prints 106 e 107 foram lidos separadamente e deram o mesmo dia para o pico.
- Os prints são de 27/11, 15h52, e o período deles vai de 30/10 a 26/11.

## Linha do tempo (relato do dono)

1. Fez os 3 vídeos longos num dia só, cortou os áudios em Shorts e agendou tudo.
2. Achou o CTR ruim e abandonou o canal, sem postar nem mexer em nada.
3. **21/11:** deixou todo o conteúdo antigo privado.
4. **25/11, 20h:** publicou o ep01.
5. **26/11:** apagou de vez o conteúdo antigo.
6. **27/11:** viu o movimento no histórico.

## 1. Fatos

### 1.1 Os números batem entre si

28 dias (30/10 a 26/11), **todo o conteúdo** (modo avançado, prints 107 e 109):

| Origem | Impressões | CTR | Visualizações | Duração média | Parte do tempo de exibição |
|---|---:|---:|---:|---:|---:|
| Páginas do canal | 30 | 16,7% | 9 | 2:56 | 73,6% |
| Pesquisa do YouTube | 68 | 4,4% | 6 | 0:45 | 6,8% |
| Recursos de navegação | 1 | 0% | 4 | 2:11 | 19,6% |
| Vídeos sugeridos | 3 | 0% | 0 | — | — |
| Origem direta ou desconhecida | — | — | 0 | — | — |
| **Total** | **102** | **7,8%** | **19** | **2:08** | 0,6 h |

28 dias, **só a aba Vídeos** (prints 106 e 108):
- **[FATO]** 38 impressões, 16 visualizações, CTR de 18,4% e duração média de 2:20;
- **[FATO]** 7 visualizações vieram de impressões, com duração média de 2:24;
- **[FATO]** Páginas do canal 56,2%, Recursos de navegação 25,0% e Pesquisa 18,8%.

As contas que ligam as duas telas:
- **[CONTA]** 56,2% de 16 dá 9, 25% dá 4 e 18,8% dá 3. Então **as 9 visualizações pela página do canal e as 4 por navegação foram em vídeos longos**. Das 6 pela pesquisa, 3 foram em vídeos longos e 3 em Shorts.
- **[CONTA]** Os Shorts tiveram 102 − 38 = **64 impressões e 3 visualizações** em 28 dias.
- **[CONTA]** 7 de 38 é 18,4%, e 8 de 102 é 7,8%. O CTR mostrado é o das visualizações que vieram de impressões, como diz a [ajuda do YouTube](https://support.google.com/youtube/answer/7628154?hl=en).
- **Conclusão desta parte:** a diferença entre o painel e o modo avançado é **o filtro**. A aba Vídeos mostra só os vídeos longos, e o modo avançado mostra Vídeos + Shorts. Não encontrei bug.

365 dias:
- **[CONTA]** Em `PESQUISA.md` §1, os vídeos longos antigos somavam 69 + 14 + 16 = 99 visualizações e os Shorts somavam 1.097. Juntos dão 1.196. Com a 1 visualização do ep01, dá **1.197**, exatamente o total de 365 dias.
- Isso quer dizer duas coisas:
  - quase toda a história do canal antigo cabe nos últimos 365 dias;
  - **92% dela veio dos Shorts.**
- **[CONTA]** Em 365 dias foram 3.005 impressões a 2,13%, ou seja, cerca de 64 visualizações vindas de impressões. Então **95% das 1.197 visualizações não vieram de miniatura**. Vieram, em grande parte, do feed de Shorts.
- **[CONTA]** Nos últimos 28 dias os Shorts tiveram 3 visualizações. **Eles já tinham parado.**

### 1.2 Em que dia as visualizações aconteceram

Leitura do gráfico do print 107 (todo o conteúdo, 28 dias):

| Dia (±1) | Pesquisa | Navegação | Página do canal |
|---|---:|---:|---:|
| 01/11 | 1 | | |
| 03/11 | 1 | | |
| 06/11 | 1 | | |
| 14/11 | | 1 | |
| 15/11 | 1 | | |
| 19/11 | 1 | | |
| **21/11** | | **2** | **9** |
| 23/11 | 1 | | |
| 25/11 | | 1 | |
| **Soma** | **6** | **4** | **9** |

- **[CONTA]** A soma dá 19, igual ao total.
- **[FATO]** **O dia 21/11 tem 11 das 19 visualizações (58%). É o dia em que o dono deixou tudo privado.**
- **[FATO]** No print 106 (só vídeos longos), o pico de visualizações (~11) e o pico de impressões (~20 das 38) caem no mesmo dia, 21/11.
- **[CONTA]** Fora o dia 21/11, foram 8 visualizações em 27 dias, **cerca de 1 a cada 3 dias**. Nenhum outro dia passou de 1.

### 1.3 Por trecho de tempo

- **[CONTA]** As janelas se sobrepõem: os 7 dias estão dentro dos 28, que estão dentro dos 90. Subtraindo uma da outra, saem 3 trechos que não se sobrepõem.
- As visualizações vindas de impressões são o CTR vezes as impressões: 10 em 90 dias, 8 em 28 dias e 6 em 7 dias.

| Trecho | Dias | Impressões | Por dia | Visualizações | Por dia | Vindas de impressão | CTR |
|---|---:|---:|---:|---:|---:|---:|---:|
| 28/08 a 29/10 | 62 | 84 | 1,4 | 12 | 0,19 | 2 | 2,4% |
| 30/10 a 19/11 | 21 | 50 | 2,4 | 6 | 0,29 | 2 | 4,0% |
| 20/11 a 26/11 | 7 | 52 | 7,4 | 13 | 1,9 | 6 | 11,5% |

- **[FATO]** Das 13 visualizações dos últimos 7 dias, 11 são do dia 21/11 e 1 é do ep01.

### 1.4 De onde veio o público

- **[FATO]** A página inicial e os sugeridos praticamente não mostraram os vídeos: houve 1 impressão em navegação e 3 em sugeridos, em 28 dias.
- **[CONTA]** **A única origem que mostrou os vídeos a desconhecidos foi a pesquisa:** 68 impressões e 3 cliques. As visualizações pela pesquisa foram curtas (0:45 em média, contando os Shorts).
- **[CONTA]** As visualizações longas (2:56 em média) vieram da página do canal, que é onde está quem já chegou ao canal.

### 1.5 O ep01 no export

- **[FATO]** No export de 7 dias, o ep01 tem 1 visualização, 0,0499 h de exibição (2:59 dos 3:26), **0 impressões** e 0 inscritos.
- **[CONTA]** O export vai até 26/11, e o ep01 entrou em 25/11 às 20h. Então ele cobre **no máximo umas 28 horas** do ep01.

### 1.6 Por que os números "apareceram ligados ao ep01"

- **[FATO]** A tabela do export tem uma linha "Total" (13 visualizações e 52 impressões). Embaixo dela há **uma linha só**, a do ep01 (1 e 0).
- **[CONTA]** As outras 12 visualizações e as 52 impressões são do conteúdo apagado.
- O YouTube explica as duas coisas:
  - os relatórios por item podem deixar de fora os itens apagados, enquanto os totais continuam contando com eles ([documentação da API do Analytics](https://developers.google.com/youtube/analytics/v1));
  - o "Total" pode ser diferente da soma das linhas ([ajuda do YouTube](https://support.google.com/youtube/answer/9101241?hl=en)).
- Com o ep01 sendo a única linha, o total parece ser dele. **Não é.** O número do ep01 é 1 visualização e 0 impressões.

## 2. Hipóteses

**H1, forte, depende de o dono confirmar: o pico de 21/11 foi a visita do próprio dono, ou de alguém a quem ele mostrou o canal.** Os sinais:
- é o mesmo dia da privatização;
- 9 das 11 visualizações vieram da página do canal;
- são as visualizações mais longas do período (2:56, quase o vídeo inteiro);
- desde 24/08/2026, uma visualização conta a partir do primeiro quadro ([ajuda do YouTube](https://support.google.com/youtube/answer/2991785?hl=en));
- não encontrei, na ajuda do YouTube, regra que tire do Analytics as visualizações do dono do canal.

A alternativa é uma pessoa de fora que chegou pela página do canal e assistiu a vários vídeos nesse dia. Os dados não separam as duas.

**H2, fraca: um vídeo antigo começava a ser distribuído.**

A favor:
- as impressões subiram de 1,4 para 2,4 por dia entre os dois trechos antes de 21/11. Se cada impressão fosse independente, isso não seria acaso (p ≈ 0,002). Mas as impressões vêm em pacotes: uma visita à página do canal mostra várias miniaturas de uma vez. Então esse teste exagera a força do sinal;
- no print 106 aparecem pequenos picos de impressões perto de 16/11 (~5) e 19/11 (~7).

Contra:
- as visualizações não subiram: foram de 0,19 para 0,29 por dia, 12 contra 6, o que é compatível com acaso (p ≈ 0,42);
- as visualizações de fora vieram da pesquisa e foram curtas;
- a página inicial e os sugeridos ficaram no zero;
- nenhum dia, fora o 21/11, passou de 1 visualização.

**Veredito:** os dados não sustentam a H2, mas também não a descartam.

**H3: o CTR "perto de 50%" num dia foi efeito de número pequeno.**
- Um dia com 2 impressões e 1 clique dá 50%. Com 2 impressões, o intervalo de confiança vai de 9% a 91%.
- O print com esse dia não veio no material, e nos prints 106 a 109 o maior CTR diário passa pouco de 25%.

## 3. Limites dos dados

- **[LIMITE]** Com o conteúdo apagado, **não dá mais para saber qual vídeo antigo teve cada visualização**. O dado por vídeo se perdeu.
- **[LIMITE]** Só chegou o export de 7 dias, e sem série diária. A leitura por dia foi feita no print, com margem de 1 dia. Por isso, a visualização de pesquisa em "23/11" (depois da privatização) pode ser do dia 21 ou 22.
- **[LIMITE]** São números muito pequenos. Intervalos de 95% (Wilson):

  | Recorte | Cliques / impressões | CTR | Intervalo |
  |---|---:|---:|---:|
  | Vídeos longos, 28 dias | 7 / 38 | 18,4% | 9% a 33% |
  | Página do canal, 28 dias | 5 / 30 | 16,7% | 7% a 34% |
  | Pesquisa, 28 dias | 3 / 68 | 4,4% | 1,5% a 12% |
  | Todo o conteúdo, 28 dias | 8 / 102 | 7,8% | 4% a 15% |
  | Todo o conteúdo, 365 dias | 64 / 3.005 | 2,1% | 1,7% a 2,7% |

- **[LIMITE]** Os CTRs de 2,1% (365 dias), 5,4% (90), 7,8% (28) e 11,5% (7) parecem uma subida, mas **não formam uma série no tempo**. Uma janela está dentro da outra, e as menores são dominadas pelo dia 21/11. O YouTube diz que o CTR é mais alto quando as impressões vêm da página do canal, e mais baixo quando há muitas impressões, como na página inicial ([ajuda](https://support.google.com/youtube/answer/7628154?hl=en)).
- **[LIMITE]** O cartão de métricas principais e o funil ("Como as impressões levam ao tempo de exibição") são atualizados em momentos diferentes, e podem mostrar números um pouco diferentes ([ajuda](https://support.google.com/youtube/answer/9314486?hl=en)).
- **[LIMITE]** A divisão do tempo de exibição por origem não bate exatamente com visualizações × duração média. Por exemplo, a página do canal dá 26,4 min, ou 67% de 39,6 min, e o Studio mostra 73,6%. É arredondamento sobre só 0,6 h e não muda nenhuma conclusão.
- **[LIMITE]** Não dá para separar as visualizações do dono das do público.
- **[LIMITE]** Não encontrei número confiável de "quanto tempo este formato leva para achar público". Não vou inventar um. O que o YouTube publica: canais e vídeos novos (menos de uma semana ou menos de 100 visualizações) variam muito mais. E não se deve decidir pelo CTR sem um número grande de impressões, nem logo depois de publicar ([ajuda](https://support.google.com/youtube/answer/7628154?hl=en)).

## 4. Conclusões

1. **Os dados não mostram um vídeo antigo encontrando público.** Eles mostram três coisas:
   - os Shorts já tinham parado;
   - os vídeos longos recebiam cerca de 1 visualização a cada 3 dias, quase só pela pesquisa e de curta duração;
   - um pico único em 21/11, que provavelmente é a visita do próprio dono (H1).
2. **A privatização em 21/11 não cortou uma subida visível de visualizações.** No máximo, cortou uma pequena subida de impressões, fraca demais para dizer que algo começava. Isso fica em aberto, e não há mais como verificar.
3. A leitura "abandonei e o canal cresceu sozinho" não se sustenta. A leitura **"desisti antes de ter dados para julgar" se sustenta**: com ~100 impressões por mês, CTR com intervalo de 4% a 15% e nenhuma impressão na página inicial, não dava para julgar o CTR nem o formato.
4. Painel × modo avançado: a diferença é o filtro (Vídeos × todo o conteúdo). "Ligado ao ep01": é o total com o conteúdo apagado, mais a única linha que sobrou. Nenhum dos dois é bug.
5. **O ep01 ainda não pode ser julgado.**
   - O export cobre no máximo 28 horas dele.
   - Zero impressões no primeiro dia é um fato e não é bom sinal, mas está dentro do que o YouTube chama de "cedo demais".
   - O canal parte de quase nada: nos 28 dias anteriores, a página inicial deu 1 impressão e os sugeridos deram 3.
   - O plano já prevê revisar depois de uns 6 episódios (`PLANEJAMENTO.md`). Isso continua igual.

## 5. Como ler os números daqui pra frente

O que **não muda**: estratégia, identidade, calendário, estrutura dos vídeos e produção.

- **Não julgar um episódio antes de 28 dias publicado e de umas 500 impressões.**
  - Com 500 impressões, um CTR de 5% tem intervalo de 3,4% a 7,3%.
  - Com as 38 impressões de agora, o intervalo vai de 9% a 33%.
- **Não julgar o formato antes da revisão já marcada** (uns 6 episódios).
- **Não privatizar nem apagar um vídeo enquanto ele está sendo avaliado.** Quem decide é o dono. A Kiro não propõe isso antes do prazo acima.
- Comparar sempre com **o mesmo filtro** (aba Vídeos) e **a mesma janela** (28 dias).
- Ler o CTR **por origem**: o da página do canal é naturalmente alto, e o da página inicial é naturalmente baixo.
- Anotar os dias em que o dono assistiu aos próprios vídeos pela página do canal. Assim o pico dele não é confundido com público.
- **Sugestão, o dono decide:** exportar toda quinta a tabela "Conteúdo" de 28 dias, por vídeo, e subir em `analytics/AAAA-MM-DD/`. Leva um minuto e guarda o dado por vídeo mesmo que algo seja apagado.

## 6. Perguntas em aberto para o dono

1. Em 21/11, antes de deixar privado, você abriu o canal e assistiu aos vídeos antigos (ou mostrou para alguém)? A resposta decide a H1.
2. Você ainda tem os exports de 365, 90 e 28 dias? Só chegou o de 7 dias.
3. O print do dia com CTR perto de 50% não veio. Se ainda tiver, ele confirma ou derruba a H3.

# Short do ep01 · "Ele escreve e apaga a mesma mensagem até a meia-noite"

**Primeira análise de um Short do canal. É a base da `../REFERENCIA.md`.**

- Arquivo publicado: `entregas/ep01/ep01_short_v2.mp4` (41,0 s, 1080×1920). Trecho de 28,0 a 69,0 s da música.
- Publicado em 27/11/2026, às 18h. Prints de 29/11/2026, das 00:38 às 00:43, **cerca de 31 h depois**.
- Material do dono em `studio_2026-11-29/`: 14 prints (112 a 125) e o PDF `analise_desempenho_short.pdf`, uma análise feita fora daqui.

Rótulos: **[FATO]** o Studio mostra · **[CONTA]** calculado a partir dos fatos · **[HIPÓTESE]** explicação possível, ainda sem prova · **[LIMITE]** o que os dados não permitem dizer.

## 1. Os números

| Métrica | Valor | De onde |
|---|---|---|
| Visualizações | 969 (970 no PDF) | print 120 |
| Visualizações intencionais | 555 | print 116 |
| Espectadores únicos | 355 | print 120 |
| Continuaram assistindo | 54,3 % (Ignorado 45,7 %) | print 124 |
| Duração média da visualização | 0:18 (44,3 % no PDF) | print 120 |
| Tempo de exibição | 3,4 h | print 120 |
| Gostei | 9 (100 % de gostei) | prints 116 e 121 |
| Comentários, compartilhamentos, inscritos | 0, 0, 0 | prints 116 e 121 |
| Origem | Feed dos Shorts 931 (96,1 %), Pesquisa 31 (3,2 %), outros 7 (0,7 %) | print 119 |
| País | Brasil 98 % | print 125 |
| Gênero (visualizações) | feminino 52,5 %, masculino 47,5 % | print 113 |
| Idade (visualizações) | 13–17: 37,7 % · 18–24: sem dado · 25–34: 22,4 % · 35–44: 29,1 % · 45–54: 10,9 % · 55+: sem dado | print 113 |

- **[FATO]** A página de Retenção (print 117) mostra outro período ("25–27 de nov., desde o envio") e números um pouco diferentes: 53,8 % continuaram, 0:19 e 46,5 %. Vale o resumo, com "Desde a publicação".
- **[FATO]** Desde 31/03/2025, a visualização de um Short conta **cada vez que ele começa ou recomeça**, sem tempo mínimo. A contagem antiga virou "visualizações intencionais" ([anúncio do YouTube](https://support.google.com/youtube/thread/333869549?hl=en&msgid=346142311)).
- **[CONTA]** Por isso, 969 não são 969 pessoas. Foram **355 pessoas**, com 2,7 começos e 1,6 visualização intencional por pessoa, em média. Parte do público assistiu de novo.
- **[CONTA]** 9 gostei dão 1,6 % das visualizações intencionais e 2,5 % das pessoas.

## 2. A retenção, segundo a segundo

A curva foi lida do print 117 com `testes/curva_retencao_print.py`. Nos cinco pontos que o PDF traz (5, 10, 15, 20 e 33 s), o erro foi de no máximo 0,5 ponto. A tabela completa, com a tela e a letra, está em `ritmo.md`.

A coluna "perda" mostra quanto do público **que ainda estava assistindo** saiu em cada segundo. Essa medida compara melhor os trechos, porque a curva sempre cai mais no começo, quando ainda tem mais gente.

| Trecho | O que está na tela | Retenção | Perda por segundo |
|---|---|---|---|
| 0–4 s | ele escreve "oi" e apaga; começa "eu sei que é tarde" | 111 → 103 % | 2 % |
| 4–9 s | escreve "eu sei que é tarde"; ela fica online; ele apaga | 103 → 67 % | **8 %** |
| 9–16 s | **nada muda na conversa (7 s)**, só a música | 67 → 43 % | **6,2 %** |
| 16–26 s | ele escreve, devagar, a mensagem longa ("marina, eu sei que faz um ano…") | 43 → 32 % | **2,8 %** |
| 27–34 s | **a mensagem fica parada no campo (só o relógio vira 00:00)** | 32 → 21 % | **5,7 %** |
| 35–38 s | ele apaga tudo | 20 → 17,5 % | 4 % |
| 38–41 s | cartela "Vídeo completo no canal" e escurecimento | 17,5 → 8,2 % | **22 %** |

**[CONTA]** Entre 10 s e 3 s antes do fim, a perda foi de **3,1 % por segundo com a tela mudando e 5,9 % com a tela parada**. É quase o dobro.

O que isso mostra, ponto a ponto:

1. **[FATO]** O começo passa de 100 % (111 % no 0 s) e só cai abaixo de 100 % depois de 4 s. Mais gente viu o início do que o número de visualizações: o vídeo foi reassistido do começo.
2. **[FATO]** **45,7 % passaram para o próximo vídeo logo no início** ("Ignorado").
   - **[FATO]** O primeiro quadro do Short é **preto**. O vídeo começa com 0,3 s de escurecimento (`motor/vertical.js`), e no quadro 6 (0,2 s) a imagem ainda está escura. Conferido nos quadros do mp4.
   - **[HIPÓTESE]** Quem chega pelo feed vê primeiro uma tela preta e depois uma conversa escura, com o "oi" pequeno no campo de baixo. Isso pode estar contribuindo para os 45,7 %.
   - **[LIMITE]** Não existe meta oficial do YouTube para esse número. Um estudo de fora (não é do YouTube), com 3,3 bilhões de visualizações, achou resultado fraco nos Shorts abaixo de 60 % e melhor entre 70 e 90 % ([Lacombe, Medium](https://medium.com/@antoinelacombled/cracking-the-youtube-shorts-algorithm-a-study-of-3-3-billion-views-4711fdf7931b)). Pelo critério desse estudo, 54,3 % está abaixo do ponto em que costuma funcionar.
3. **[FATO]** A maior perda por segundo (8 %) acontece entre 4 e 9 s, com a tela mudando. **[LIMITE]** É a fase em que o público decide se fica, e a perda costuma ser alta em qualquer Short. Não dá para culpar o conteúdo só por isso.
4. **[CONTA]** Logo depois, de 9 a 16 s, nada muda na conversa por 7 s e a perda continua alta (6,2 % por segundo).
5. **[CONTA]** A escrita da mensagem longa (16–26 s) teve **a menor perda do vídeo**. Em 19 s e em 24 s, a curva não caiu (dentro do erro de leitura). Os dois segundos coincidem com "Se eu mandar só "parabéns"" e "Será que você lê o resto entre nós?", e com o campo crescendo para duas linhas (22 s).
6. **[CONTA]** Assim que a mensagem fica parada (27–34 s), a perda dobra, para 5,7 % por segundo. Isso acontece **mais tarde no vídeo**, quando a perda costuma ser menor, e mesmo assim dobra. É o indício mais forte desta análise de que a tela parada faz o público sair.
   - **[LIMITE]** No mesmo trecho, o refrão repete "Ainda é esse número?". A repetição da música também pode ter pesado.
7. **[FATO]** A cartela final perde 22 % por segundo, e só 17,5 % chegam até ela. **[HIPÓTESE]** A cartela avisa que o vídeo acabou, e quem vê sai. O link para o vídeo longo também aparece no "Vídeo relacionado", acima do título. A cartela pode estar gastando 3 s com pouca gente para ver.

## 3. Engajamento

- **[FATO]** 9 gostei, 0 comentários, 0 compartilhamentos, 0 inscritos, com 355 pessoas.
- **[PERGUNTA AO DONO]** O comentário fixado do `shorts/PUBLICACAO.md` ("Quase mandou. A história inteira, com o final, está aqui: …") foi publicado e fixado? E o "Vídeo relacionado" foi marcado? Sem isso, não dá para saber se o problema está no texto do comentário ou na falta dele.
- **[HIPÓTESE]** O comentário fixado aponta para o vídeo longo, mas não faz uma pergunta. Nada no Short convida a responder.

## 4. Distribuição e público

- **[FATO]** 96 % das visualizações vieram do feed dos Shorts. Nas primeiras ~3 h vieram ~650 (barras de ~190, ~210 e ~245 por hora). Depois de uma pausa de ~10 h, veio uma segunda onda de ~25 a 40 por hora, por ~10 h (print 118).
- **[LIMITE]** O YouTube não explica as ondas. Não dá para dizer, com um Short só, se a segunda onda é bom sinal.
- **[FATO]** O maior grupo foi o de 13 a 17 anos: 37,7 % das visualizações e 39,5 % do tempo de exibição. Esse grupo assiste tanto quanto os outros.
- **[LIMITE]** A faixa de 18 a 24 aparece sem dado ("—"), e não dá para saber se é zero ou um dado escondido. Nas faixas de 25 a 54 anos estão 62 % das visualizações.

## 5. O que o PDF disse e o que os dados confirmam

| O PDF diz | Leitura daqui |
|---|---|
| "Gancho inicial forte" (54,28 %) | **Não confirmado.** 45,7 % passaram no início, o que fica abaixo do ponto de 60 % do estudo citado acima. 54,3 % é a nossa base, mas não é um gancho forte |
| Reexibição até 4 s | **Confirmado** (111 % → 103 %) |
| Estabiliza entre 19 e 25 s, no "parabéns" | **Confirmado.** O que acontece na tela nesse trecho é **a mensagem longa sendo escrita** |
| A queda de 5 a 10 s vem das "pausas de digitação" | **Em parte.** De 4 a 8 s ele está escrevendo. A pausa de verdade começa em 8,5 s e dura até 16,4 s |
| O desfecho fica esticado | **Corrigindo:** não há desfecho no Short (ele acaba antes de enviar, de propósito). O que estica é a mensagem **parada** de 27 a 34 s e a cartela |
| Encerrar em 25 a 30 s | **A perda vem da tela parada, não da duração.** Cortar no fim tiraria a frase mais forte ("E eu ainda sou um pouco seu"). Melhor: nenhum trecho parado longo |
| Fazer um loop | **Possível e barato:** o Short começa e termina com o campo vazio. Vale testar no lugar da cartela |
| Pergunta no comentário | **Vale testar.** Primeiro, confirmar se o comentário fixado foi publicado |

## 6. O que fazer nos próximos Shorts (ep04 em diante)

Os itens estão na `../REFERENCIA.md`, com os critérios para medir cada um. Em resumo:

- **Manter:** abrir com a ação de escrever já no primeiro segundo, junto com a letra; e ter uma mensagem longa sendo escrita devagar no meio, junto com a frase mais forte.
- **Mudar:**
  - sem quadro preto no começo;
  - nenhum trecho de mais de 3 s sem nada novo na conversa (no ep01 foram 7 s e 6 s).
- **Testar:**
  - um loop no lugar da cartela;
  - uma pergunta no comentário fixado;
  - se o "digitando…" sozinho segura o público (o ep02 vai mostrar isso).

## 7. Limites desta análise

- **Um Short só, com ~31 h e 355 pessoas.** Todas as conclusões são a nossa primeira referência, não uma regra.
- **Retenção:** a curva foi lida de um print, com erro de até ~1 ponto. O Studio não exporta essa curva.
- **Tela:** "tela parada" foi medido nos pixels da coluna da conversa. O player "tocando agora" fica de fora, e ele se mexe o tempo todo.
- **Causa:** com um Short só, a perda ligada à tela parada é uma associação, não prova. A confirmação vem dos próximos Shorts.

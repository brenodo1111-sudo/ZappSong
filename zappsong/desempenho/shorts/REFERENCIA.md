# Referência de desempenho dos Shorts

**Versão 1.2 · 29/11/2026 · base: 1 Short (ep01, ~31 h publicado, 355 pessoas).** A 1.2 não traz dado novo: registra a decisão do dono de manter o formato dos Shorts (seção 0) e o que continua sendo testado (seção 4).

Esta é a nossa primeira referência, não uma regra. Cada Short novo é comparado com ela, e ela muda quando os dados mudarem. A análise completa do ep01 está em `ep01_short/ANALISE.md`. Os números de todos os Shorts estão em `HISTORICO.csv`.

## 0. O formato dos Shorts não muda

- **[DONO]** (29/11/2026) "não sei o que fez aí, mas aí acabou com a identidade do canal, que já fica tudo sincronizado. Do jeito antigo tá melhor pra mim. Só falta escolher o melhor momento direito e deixa como tava mesmo."
- **O formato dos Shorts é o do short_v2 e é identidade do canal:** o escurecimento curto no começo, o "tocando agora" com a logo, a cartela "Vídeo completo no canal" nos últimos 3 s, os fades de áudio de 0,25 s e 1,2 s e a conversa presa à letra desde o 1º segundo. Ele não muda.
- O que esta referência pode orientar é **a escolha do trecho**, dentro desse formato. Uma mudança de formato só entra se o dono aprovar uma proposta antes.
- O short_v3 (loop, quadro 0 aceso, sem cartela) do ep04 e do ep05 foi recusado e não é usado. Os arquivos ficam na pasta só como registro.

## 1. A base: o que o ep01 fez

| Medida | ep01 | Como comparar |
|---|---|---|
| Continuaram assistindo (× Ignorado) | **54,3 %** | quanto maior, melhor. É a primeira medida a olhar |
| Retenção aos 5 s · 10 s · 15 s | 98 % · 62 % · 48 % | mesma idade do Short (~31 h) |
| Momento em que a curva passa de 50 % | **13,9 s** (34 % do vídeo) | em segundos e em % da duração |
| Duração média · % visualizada | 0:18 · 44 % | o % compara Shorts de durações diferentes |
| Chegaram ao último segundo | 8 % | |
| Perda por segundo com a tela mudando × parada (de 10 s até 3 s antes do fim) | **3,1 % × 5,9 %** | o objetivo é ter menos segundos parados, e não só uma perda menor |
| Segundos sem nada novo na conversa · maior trecho | 44 % · 7 s | medido antes de publicar (`ritmo_short.py`) |
| Gostei por visualização intencional | 1,6 % (9 de 555) | |
| Comentários · compartilhamentos · inscritos | 0 · 0 · 0 | o ep01 ficou **sem comentário fixado**: o 0 não testa o texto do comentário |
| Visualizações intencionais por pessoa | 1,6 | mostra quanto o público reassistiu |
| Feed dos Shorts | 96 % | |
| Público | Brasil 98 %; 13–17 anos 38 %; F 52 % / M 48 % | contexto, não meta |

## 2. O que está funcionando (manter)

- **M1 · A ação começa no primeiro segundo, junto com a letra.** No ep01, o "oi" é escrito em 0,09 s, enquanto a música canta "Escrevo "oi"". A curva começou em 111 % e ficou acima de 100 % até os 4 s: quem viu, reassistiu o começo.
- **M2 · Uma mensagem longa sendo escrita devagar, junto com a frase mais forte da música.** De 16 a 26 s, a perda foi de 2,8 % por segundo, a menor do vídeo. Nos trechos parados, foi de 5,7 a 6,2 %.

## 3. Problemas encontrados (mudar)

- **P1 · Quase metade passa para o próximo vídeo no início (45,7 %).**
  - O primeiro quadro é preto, por causa dos 0,3 s de escurecimento.
  - **[DONO]** O escurecimento do começo é parte do formato e fica (seção 0). A mudança "quadro 0 aceso" saiu por decisão dele.
  - O que dá para fazer dentro do formato: escolher um trecho em que a conversa reage à 1ª frase cantada.
- **P2 · Trechos longos sem nada novo na conversa.** No ep01, de 9 a 16 s (7 s) e de 27 a 34 s (6 s), a perda foi o dobro dos trechos com escrita.
  - **O que continua valendo:** entre os trechos que seguem o formato e o critério do canal (começa no início de uma frase cantada, termina no fim de uma frase forte, para antes do desfecho, ~33 a 42 s), preferir o que tem **menos segundos sem nada novo** na conversa. É um desempate, e não uma regra acima do critério.
  - Conferir com `testes/ritmo_short.py <ep> --versao short_v2` antes de publicar.
  - Sem mexer na música nem no roteiro: o Short é o mesmo roteiro do longo. Um trecho parado que é a própria letra (um rascunho que ela segura enquanto a música canta essa frase) faz parte da sincronia e fica.
- **P3 · A cartela final perde 22 % por segundo, e só 17,5 % chegam a ela.** **[DONO]** A cartela é parte do formato e fica (seção 0). O teste T1 (loop no lugar dela) saiu por decisão dele.
- **P4 · Engajamento: 0 comentários, 0 compartilhamentos, 0 inscritos.** **[DONO]** O Short do ep01 ficou **sem comentário fixado**: o comentário só pode ser publicado depois que o vídeo sai, e ele não publicou. Então os 0 comentários não dizem nada sobre o texto do comentário (ver T2).

## 4. Testes em andamento

Cada teste muda **uma coisa** e diz com qual número vai ser julgado. Um teste não é aprovado com um Short só.

| Teste | O que muda | Julgado por | Onde | Situação |
|---|---|---|---|---|
| **Janela com menos tela parada** | dentro do formato short_v2, entre as janelas boas, a que tem menos segundos sem nada novo (P2) | Continuaram assistindo (ep01: 54,3 %), % visualizada (ep01: 44 %) e a perda nos segundos parados | ep04 em diante | **no ep04 (18/12) e no ep05 (24/12)**. ep04: 36 % dos segundos sem nada novo, maior trecho 7 s; ep05: 37 %, maior trecho 3 s (ep01: 44 % e 7 s) |
| **T2 · pergunta no comentário fixado** | uma pergunta ligada à história, que o público responde com a própria vida, publicada e fixada logo depois que o Short sai | comentários por 100 pessoas (ep01: 0, **sem comentário fixado**) | ep04 em diante | **no ep04 e no ep05** (`shorts/PUBLICACAO.md` §5b e §5c). O ep02 já tem uma pergunta; o do ep03 não, e há uma sugestão em pergunta para o dono escolher |
| **T3 · o "digitando…" sozinho segura?** | nada: o ep02 já tem 6 s só com o "digitando…" | a perda nesses segundos, comparada com a escrita e com a tela parada | ep02 (04/12) | à espera dos dados |
| ~~T1 · loop no lugar da cartela~~ | | | | **saiu por decisão do dono (29/11/2026):** a cartela é parte do formato |
| ~~T4 · abertura com o quadro 0 aceso e ação no quadro 0~~ | | | | **saiu por decisão do dono:** o escurecimento curto do começo é parte do formato. Fica só a escolha de um trecho em que a conversa reage à 1ª frase cantada |
| ~~T5 · duração de ~30 a 35 s~~ | | | | **saiu por decisão do dono:** a duração fica na faixa dos Shorts do ep01 ao ep03 (~33 a 42 s) |

### O que entra em cada Short

| Short | Versão | Janela | Duração | Sem nada novo · maior trecho | T2 pergunta no comentário |
|---|---|---|---|---|---|
| ep01 (publicado 27/11) | short_v2 | "Escrevo oi, apago o oi" → fim do 1º refrão | 41,0 s | 44 % · 7 s | não (**sem comentário fixado**) |
| ep02 (programado 04/12) | short_v2 | "Você me liga pra contar das outras" → fim do 1º "Vai de azul" | 33,7 s | 71 % · 7 s | já é uma pergunta |
| ep03 (programado 11/12) | short_v2 | caixa do correio → fim do 1º refrão | 40,6 s | 54 % · 6 s | não (sugestão em pergunta para o dono) |
| **ep04 (18/12)** | **short_v2** | "Tirei o tênis molhado e sentei no chão" → fim do 1º refrão | 39,0 s | **36 % · 7 s** | **sim** |
| **ep05 (24/12)** | **short_v2** | "Esse ano eu disse que não dava pra ir" → "É o jeito dela de dizer saudade" | 37,9 s | **37 % · 3 s** | **sim** |
| **ep06 (31/12)** | **short_v2** | "E a nossa música parou no meio do refrão" → "Era o único lugar onde eu nunca fui sozinho" | 33,1 s | **65 % · 6 s** | **sim** |
| **ep07 (08/01/2027)** | **short_v2** | "Bronca eu não tô dando, é esse aparelho" → "aqui é o vô" (fim do 1º refrão) | 39,4 s | **25 % · 3 s** | **sim** |

- **[DECIDIDO]** **O ep02 e o ep03 ficam como estão:** já estão programados e não mudam. Eles testam o P2 e o T3 com a tela parada: 71 % e 54 % dos segundos sem nada novo, e o ep02 com 6 s só com o "digitando…".
- **[LIMITE]** No ep04 e no ep05 mudam duas coisas em relação ao ep01: a janela com menos tela parada e a pergunta no comentário fixado (T2). A comparação vai ser **"janela escolhida com menos tela parada × base ep01–03"**, com o T2 lido à parte, nos comentários.
- **[LIMITE]** O ep04 ainda tem um trecho de 7 s com o rascunho parado no campo (o fim do 1º refrão). Ele foi mantido porque é a própria letra ("O guarda-chuva tá comigo / Encostado aqui na porta"), e terminar antes cortaria o refrão no meio.
- **[LIMITE]** O ep06 é uma balada de 70 BPM e tem 65 % dos segundos sem nada novo, o pior valor depois do ep02. Todas as janelas candidatas ficaram entre 60 % e 72 %. A janela escolhida não termina no fim do 1º refrão (a alternativa A, 39,8 s e 60 %, termina). O ep07 é um samba e tem só 25 %.
- **[LIMITE]** O ep06 sai numa quinta, 31/12, e não numa sexta, como o ep05. O ep07 sai na sexta, 08/01/2027.
- **[LIMITE]** O ep05 sai numa quinta, véspera de Natal, e não numa sexta (`shorts/PUBLICACAO.md` §1). O dia diferente também entra na comparação.

## 5. Como saber se estamos evoluindo

Na análise de cada Short novo, responder:

1. O **Continuaram assistindo** subiu ou caiu em relação a 54,3 %?
2. Quantos segundos ficaram **sem nada novo**, e qual foi a perda neles? O padrão "parado perde o dobro" se repetiu?
3. A curva passou de 50 % **mais tarde** que 34 % do vídeo?
4. Houve **comentário, compartilhamento ou inscrito**?
5. Os testes da seção 4 andaram? Algum já pode ser mantido ou descartado?

Para comparar, use a **mesma idade** (~31 h) e o mesmo período ("Desde a publicação").

## 6. O que ainda não dá para dizer

- A **duração ideal**. O ep01 mostra que a tela parada perde mais gente que o tempo em si, mas um Short só não define a duração.
- Se o horário (sexta, 18h) é bom.
- O que faz o YouTube mandar uma segunda onda de visualizações.
- Nada sobre os vídeos longos (ver `../longos/README.md`).

## Histórico desta referência

- **v1 · 29/11/2026:** criada com o Short do ep01.
- **v1.1 · 29/11/2026:** o que entra no ep04 e no ep05 (short_v3), o ep02 e o ep03 como estão, e o ep01 sem comentário fixado. Sem dado novo.
- **v1.2 · 29/11/2026:** **[DONO]** o formato dos Shorts (escurecimento no começo, cartela no fim, player e sincronia com a letra desde o 1º segundo) é identidade do canal e não muda. Saem o T1 (loop), o P1 (quadro aceso), o T4 (ação no quadro 0) e o T5 (duração). Continuam a escolha da janela com menos trechos parados, dentro do formato, e o T2. O ep04 e o ep05 voltam ao short_v2, com janelas novas. Sem dado novo.
- **v1.3 · 29/11/2026:** o que entra no ep06 e no ep07 (short_v2, janela com menos tela parada e T2). Mantida a decisão do dono sobre o formato. Sem dado novo.

# Referência de desempenho dos Shorts

**Versão 1 · 29/11/2026 · base: 1 Short (ep01, ~31 h publicado, 355 pessoas).**

Esta é a nossa primeira referência, não uma regra. Cada Short novo é comparado com ela, e ela muda quando os dados mudarem. A análise completa do ep01 está em `ep01_short/ANALISE.md`. Os números de todos os Shorts estão em `HISTORICO.csv`.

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
| Comentários · compartilhamentos · inscritos | 0 · 0 · 0 | |
| Visualizações intencionais por pessoa | 1,6 | mostra quanto o público reassistiu |
| Feed dos Shorts | 96 % | |
| Público | Brasil 98 %; 13–17 anos 38 %; F 52 % / M 48 % | contexto, não meta |

## 2. O que está funcionando (manter)

- **M1 · A ação começa no primeiro segundo, junto com a letra.** No ep01, o "oi" é escrito em 0,09 s, enquanto a música canta "Escrevo "oi"". A curva começou em 111 % e ficou acima de 100 % até os 4 s: quem viu, reassistiu o começo.
- **M2 · Uma mensagem longa sendo escrita devagar, junto com a frase mais forte da música.** De 16 a 26 s, a perda foi de 2,8 % por segundo, a menor do vídeo. Nos trechos parados, foi de 5,7 a 6,2 %.

## 3. Problemas encontrados (mudar)

- **P1 · Quase metade passa para o próximo vídeo no início (45,7 %).**
  - O primeiro quadro é preto, por causa dos 0,3 s de escurecimento.
  - **Mudança:** começar com a imagem já acesa no quadro 0.
  - **[HIPÓTESE]** O escurecimento sozinho não explica tudo. Ver o teste T4.
- **P2 · Trechos longos sem nada novo na conversa.** No ep01, de 9 a 16 s (7 s) e de 27 a 34 s (6 s), a perda foi o dobro dos trechos com escrita.
  - **Mudança:** nenhum trecho de mais de 3 s sem nada novo na conversa (texto escrito ou apagado, mensagem nova, status).
  - Conferir com `testes/ritmo_short.py <ep>` antes de publicar.
  - O jeito de fazer, sem mexer na música:
    - escolher um trecho da música com mais acontecimentos;
    - ou fazer a conversa reagir mais vezes à letra, nos instrumentais.
- **P3 · A cartela final perde 22 % por segundo, e só 17,5 % chegam a ela.** Ela vira o teste T1.
- **P4 · Engajamento: 0 comentários, 0 compartilhamentos, 0 inscritos.** Ainda falta saber se o comentário fixado foi publicado (ver T2).

## 4. Testes em andamento

Cada teste muda **uma coisa** e diz com qual número vai ser julgado. Um teste não é aprovado com um Short só.

| Teste | O que muda | Julgado por | Onde | Situação |
|---|---|---|---|---|
| **T1 · loop no lugar da cartela** | o Short termina com o campo vazio, igual ao começo, sem a cartela de 3 s; o link continua no "Vídeo relacionado" | visualizações intencionais por pessoa (ep01: 1,6) e o fim da curva (ep01: 8 %) | ep04 em diante | a fazer |
| **T2 · pergunta no comentário fixado** | uma pergunta ligada à história, que o público responde com a própria vida | comentários por 100 pessoas (ep01: 0) | ep04 em diante | a fazer (antes, confirmar se o do ep01 foi publicado) |
| **T3 · o "digitando…" sozinho segura?** | nada: o ep02 já tem 6 s só com o "digitando…" | a perda nesses segundos, comparada com a escrita e com a tela parada | ep02 (04/12) | à espera dos dados |
| **T4 · abertura mais legível** | quadro 0 aceso (P1) e, no primeiro segundo, algo grande e claro acontecendo na conversa | Continuaram assistindo (ep01: 54,3 %) | ep04 em diante | a fazer |
| **T5 · duração** | trechos de ~30 a 35 s, todos com ação (P2), no lugar de 41 s com partes paradas | % visualizada (ep01: 44 %) e o momento em que a curva passa de 50 % (ep01: 34 % do vídeo) | ep04 em diante | a fazer |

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

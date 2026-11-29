# Desempenho do canal ZappSong

Aqui ficam os números do YouTube Studio e o que aprendemos com eles. **Shorts e vídeos longos ficam separados**, porque o YouTube distribui e mede os dois de jeitos diferentes.

| Pasta | O que é |
|---|---|
| `shorts/REFERENCIA.md` | **a referência viva dos Shorts**: os números de base, o que funciona, os problemas e os testes em andamento. Atualizada a cada Short analisado |
| `shorts/HISTORICO.csv` | uma linha por Short analisado, com as mesmas colunas, para comparar um com o outro |
| `shorts/<ep>_short/` | a análise de cada Short: `ANALISE.md`, `retencao.csv`, `ritmo.md` e o material do dono (prints e PDF) numa pasta com a data |
| `longos/` | os vídeos longos. **Ainda sem análise**: veja `longos/README.md` |

## Como analisar um Short novo

1. **Pedir ao dono** os prints do Studio do Short, em "Modo avançado", com o período "Desde a publicação":
   - Retenção de público (o gráfico inteiro, como o print 117 de 29/11/2026);
   - a tabela de Conteúdo com Visualizações, Visualizações intencionais, Espectadores únicos, Tempo de exibição, Duração média, Gostei, Comentários, Compartilhamentos e Inscritos;
   - Engajamento dos espectadores (Continuaram assistindo × Ignorado);
   - Origem do tráfego e Público por idade e gênero.

   Anotar a hora dos prints. Comparar Shorts só com a **mesma idade** (horas desde a publicação).
2. **Ler a curva:** `testes/curva_retencao_print.py <print> <duração do mp4> shorts/<ep>_short/retencao.csv --confere <valores do Studio>`. O maior erro tem que ficar abaixo de 1 ponto.
3. **Juntar a curva com a tela:** `testes/ritmo_short.py <ep> --retencao shorts/<ep>_short/retencao.csv --saida shorts/<ep>_short/ritmo.md`.
4. **Escrever o `ANALISE.md`**, separando fato (o Studio mostra), conta (calculado daqui), hipótese e limite. Comparar com a `REFERENCIA.md`: evoluiu, repetiu o problema ou ainda não dá para saber.
5. **Acrescentar a linha** no `HISTORICO.csv`, **atualizar a `REFERENCIA.md`** e registrar no `DECISOES.md`.

Antes de publicar um Short novo, o passo 3 roda sem a retenção e mostra os trechos parados (`ritmo_antes_de_publicar.md`).

## Como os Shorts entram na análise dos longos

Os Shorts servem de **contexto**: quem é o público que o canal está alcançando, o que segura a atenção numa conversa na tela e quanta gente vai do Short para o vídeo longo. Eles **não servem de conclusão** sobre os longos. No longo, quem chega escolheu clicar numa miniatura, e no Short o vídeo começa sozinho no feed.

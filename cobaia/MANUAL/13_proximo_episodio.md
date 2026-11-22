# 13 · Checklist para o próximo episódio

O próximo episódio já foi anunciado no fim do episódio 1 (L46: "no próximo experimento, dizem que são vinte e um dias pra criar um hábito"). A etiqueta "DIA 1/21" e o calendário de 21 dias já existem no motor (`AC.calendario`).

## Preparar

- [ ] Ler `00` a `12` deste manual, a `BIBLIA.md` e o fim do `DECISOES.md`.
- [ ] `./preparar.sh` e o teste rápido de `02_ambiente.md`.
- [ ] Branch nova a partir da branch do canal (ou da `main`, se o PR já tiver sido juntado). Exemplo: `git checkout -b ep02-21-dias`.

## Pesquisa e roteiro

- [ ] Hipótese da `BIBLIA.md`: MITO (o "21 dias" vem de um livro de 1960; o estudo de Lally et al., 2010, deu em média ~66 dias, com variação de 18 a 254). **Confira nas fontes primárias** antes de escrever.
- [ ] `episodios/ep02-21-dias/FONTES.md`, `ROTEIRO.md` (com mapa de retenção), `GRAVAR.md`, `falas.json` e `textos.json`.
- [ ] A estrutura da `BIBLIA.md` §6, com gag antes de 25 s e regra de três com variação.
- [ ] Callbacks do episódio 1 que o público vai reconhecer: luva, prancheta, carimbo, raio X, letras que caem, etiqueta do dia, tela final azul.

## Produção

- [ ] Copiar `episodios/ep01-acordar-5h/` como modelo de estrutura (`episodio.js`, `ato*.js`, `som_*.js`) e apagar as cenas do ep01.
- [ ] Opcional: voz-guia (`voz.py guia`) para produzir antes da gravação.
- [ ] Gravação do dono, depois `alinhar` e `conferir_sincronia.py`.
- [ ] Prancheta pelo `caderno.js` (escrita em `Lh(n)`, zoom ≤ 1,28, algo vivo em todo gráfico).
- [ ] Câmera: movimentos lentos presos às palavras; nenhum plano parado por mais de ~2 s.
- [ ] Som: só efeitos com função; carimbo e alarme sem esmagar no limitador.
- [ ] Folhas de quadros, `qa_quadros.js`, folha de modelo (se mexer no rig) e comparação com o episódio 1 nos planos recorrentes (tela final, habitat geral).

## Entrega e registro

- [ ] Render, `conferir.py`, partes com menos de 95 MB, 720p, `.srt`, `COMO_JUNTAR.md` e `PUBLICACAO.md` com os capítulos recalculados.
- [ ] Atualizar `DECISOES.md`, `10_licoes_aprendidas.md`, a tabela de episódios em `00_COMECE_AQUI.md` e a lista de temas da `BIBLIA.md`.

# 1 · Identidade e formato

A fonte de verdade da identidade é `cobaia/BIBLIA.md`. Ela traz o conceito, o público, os personagens, o mundo, a estrutura do episódio, as regras de humor e de honestidade, a direção de arte, o som e a lista de temas. Este capítulo resume o que **não pode mudar** e acrescenta o que a produção do episódio 1 confirmou.

## O que não muda

- **Conceito:** a Cobaia testa o conselho no próprio corpo para o espectador não precisar. A ação contradiz a narração, o estudo explica e o carimbo dá o veredito.
- **Nome:** sempre "Cobaia Profissional", nunca só "Cobaia", porque existe o canal "Cobaia Humana". O @ é `@cobaiaprofissional` (reserva: `@cobaiaprofissionaloficial`). Bordão: "Eu testo. Você decide."
- **Personagens:**
  - **A Cobaia** é um porquinho-da-índia de pé: corpo de ovo, olhos grandes, dois dentes sempre à mostra, listra creme da testa ao focinho e topete de três mechas. **Ela não fala.** Quando "diz" algo, as palavras aparecem como peças de madeira que caem, no máximo 2 ou 3 vezes por episódio.
  - **O Pesquisador** é a voz do dono. Dele só aparecem a **luva azul** e a manga do jaleco. Ele fala sério, e a imagem faz a graça.
- **O mundo:**
  - O cenário fixo é o **terrário** em cima da bancada, mobiliado como uma quitinete: cama, criado-mudo, abajur, despertador, bebedouro, pote e chão de maravalha.
  - A ciência acontece na **prancheta** em cima da bancada.
  - Planos especiais: raio X (fundo azul-escuro e silhueta em linha ciano) e tela final azul.
- **Estrutura:**
  - A promessa, a primeira gag antes dos 25 s, o protocolo com vinheta, a tentativa ingênua em dias crescentes (regra de três) e o estudo de verdade.
  - Depois vêm a virada, a tentativa certa e o veredito, com silêncio curto antes do carimbo.
  - Fecha com o gancho para o próximo experimento e a tela final de 12 s.
- **Vereditos possíveis:** FUNCIONA · FUNCIONA, MAS... · MITO.
- **Sem legenda queimada.** A narração vai num `.srt` separado. Só aparece texto na tela quando ele pertence à cena: prancheta, etiqueta, capa ou fala escrita. Todos esses textos vêm de `textos.json`.

## Paleta e tipografia (valores do código)

| Uso | Valor | Onde está |
|---|---|---|
| Tinta (todo contorno) | `#17141f` | `motor/desenho.js` (`TINTA`) |
| Pelo caramelo da Cobaia | `#d98a4b` (e tons em `COR`) | `motor/cobaia.js` (`COR`) |
| Luva do pesquisador | azul claro `#8cc3e6` | `motor/kit.js` |
| Fundo da marca / tela final | azul `#3d8fd1` | `episodios/ep01-acordar-5h/atos.js` (`telaFinal`) e `canal/gerar.js` |
| Vermelho do carimbo e da caneta vermelha | `#c8323a` | `motor/kit.js` (`COR.vermelho`) |
| Destaque "PRÓXIMO EXPERIMENTO" e thumbnails | âmbar `#ffb347` | `telaFinal`, `canal/gerar.js` |
| Caneta azul da prancheta | `COR.caneta` | `motor/kit.js` |
| Verde dos ✓ e de "normal" | `#2f8a4f` | `atos.js` |

- **Fontes:** todas OFL, com as licenças em `cobaia/assets/fontes/`.
  - **Kalam:** escrita à mão na prancheta e nas etiquetas.
  - **Archivo Black:** logotipo, carimbo e cartelas.
  - **Kalam não tem os caracteres ✓ → ↑.** Eles saem como quadrado: desenhe ✓ e setas com traços, nunca com texto.
- **Traço:** a linha "ferve", ou seja, é redesenhada 12 vezes por segundo com tremor leve (`D.ferv`). O vídeo roda a 24 qps em 1920×1080, com cores chapadas, sombra de célula e grão leve (`LZ.grao(g, 0.07)`).

## Tom (o que o dono aprovou no episódio 1)

- A narração é seca, como um relatório de laboratório. As piadas funcionam **sem** tom de piada.
- A Cobaia é querida. Ela erra com convicção e nunca é humilhada.
- O dono gostou de:
  - a regra de três dos dias, com as letras "TÔ ÓTIMO" caindo;
  - o raio X com a etiqueta de fábrica "MODELO: CORUJA";
  - as mini-Cobaias de idades diferentes dentro dos gráficos;
  - a mini-Cobaia exausta que faz joinha ("eles achavam que estavam bem");
  - o acampamento dentro do terrário;
  - o carimbo "SEM ESCOLHA";
  - a tela final azul com a Cobaia acenando.
- Ele **não** gostou de:
  - gráficos parados;
  - cenas longas sem movimento;
  - **excesso de movimento ou zoom forte** (o meio-termo está em `05_animacao_e_camera.md`).

## Regras de honestidade (inegociáveis)

- Todo fato dito tem fonte em `episodios/<ep>/FONTES.md`, com link, e a lista vai para a descrição do vídeo.
- O que é encenação da Cobaia fica marcado como encenação no `FONTES.md`.
- Títulos sem "testei de verdade" e sem "provado".
- Saúde: nada de diagnóstico, suplemento ou tratamento.
- Evidência fraca vira "FUNCIONA, MAS..." ou "MITO", nunca "FUNCIONA".

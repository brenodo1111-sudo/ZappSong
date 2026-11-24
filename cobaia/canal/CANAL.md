# Configurar o canal no YouTube · passo a passo

Tudo o que você precisa subir está nesta pasta (`cobaia/canal/`). Nenhuma arte precisa ser editada. As medidas foram conferidas na Ajuda do YouTube em 20/11/2026 e o script `gerar.js` mede cada arquivo.

## 1. Nome e identificador

- **Nome do canal:** Cobaia Profissional
- **Identificador (@):** `@cobaiaprofissional`. Estava livre em 20/11/2026. Se alguém pegar antes, use `@cobaiaprofissionaloficial` (também livre na mesma data).
- Existe um canal chamado "Cobaia Humana" (@cobaiahumana), de pessoa que faz desafios extremos. O nosso é diferente o suficiente (animação, ciência), mas por isso o nome nunca deve ser encurtado para só "Cobaia".

**YouTube Studio → Personalização → Informações básicas.**

## 2. Imagens

**YouTube Studio → Personalização → Branding (ou "Perfil").**

| Onde | Arquivo | Medida | Regra do YouTube |
|---|---|---|---|
| Foto do perfil | `perfil_800x800.png` | 800×800, 119 KB | até 15 MB; aparece com 98×98 px |
| Imagem do banner | `banner_2560x1440.jpg` | 2560×1440, 230 KB | mínimo 2048×1152, até 6 MB; texto e logo dentro da área segura central |
| Marca-d'água do vídeo | `marca_dagua_300x300.png` | 300×300, 42 KB | quadrada, mínimo 150×150, menos de 1 MB |

- **Banner:** o YouTube vai mostrar uma tela de recorte. Não mexa: o arquivo já está centralizado. A prévia `previa/banner_recortes.png` mostra o que aparece na TV, no computador e no celular. O nome, a Cobaia e o bordão ficam dentro da área do celular.
- **Marca-d'água:** em "Horário de exibição", escolha **Fim do vídeo**. Ela não cobre a imagem durante as piadas (prévia: `previa/marca_dagua_no_video.jpg`).
- `logo_horizontal.png` (fundo transparente) serve para outros lugares: redes sociais, assinatura, comunidade. Não precisa subir no YouTube.

## 3. Descrição do canal

**Personalização → Informações básicas → Descrição.** Copie o texto entre as linhas:

---
Uma cobaia de laboratório testa os conselhos de autoajuda mais famosos da internet: acordar às 5 da manhã, banho gelado, 21 dias para criar um hábito, dopamine detox...

Ela faz tudo errado com muita convicção. A ciência explica o que aconteceu. E um carimbo dá o veredito: FUNCIONA, FUNCIONA MAS... ou MITO.

Animação com humor e fontes de verdade em todo episódio (os estudos estão na descrição de cada vídeo).

Eu testo. Você decide.

Novos experimentos sempre que a Cobaia se recuperar do anterior.
---

## 4. Outras configurações

- **Palavras-chave do canal** (Configurações → Canal → Informações básicas): `desenvolvimento pessoal, autoajuda, ciência, hábitos, produtividade, sono, animação, humor, mito ou verdade, cobaia`
- **País:** Brasil. **Idioma do vídeo e do título:** Português (Brasil).
- **Público:** "Não, não é conteúdo para crianças". O tom é de jovem adulto. Marcar "para crianças" desliga comentários e a marca-d'água.
- **Links do canal:** nenhum por enquanto.
- **Layout da página** (Personalização → Layout): quando houver 2 vídeos ou mais, escolha o episódio 1 como "vídeo em destaque para quem não é inscrito".

## 5. O que fica em `previa/` (só para conferir, não subir)

- `perfil_tamanhos_reais.png`: o perfil a 98, 40 e 24 px em fundo claro e escuro
- `banner_recortes.png` e `banner_como_no_celular.png`
- `thumbs_no_feed.jpg`: as 3 thumbnails do episódio 1 nos tamanhos do feed (até 168×94)
- `thumbs_feed_celular_escuro.jpg` e `thumbs_feed_celular_claro.jpg`: as thumbnails no feed do celular, com título (simulação)
- `ep02_thumbs_no_feed.jpg`, `ep02_thumbs_feed_celular_escuro.jpg` e `ep02_thumbs_feed_celular_claro.jpg`: o mesmo para o episódio 2
- `marca_dagua_no_video.jpg`

## 6. Refazer as artes

`node canal/gerar.js` refaz a identidade do canal (perfil, banner, marca-d'água, logo) e confere as medidas. As thumbnails de cada episódio têm gerador próprio (`node canal/thumbs_ep01.js`, `node canal/thumbs_ep02.js`). As cores e a Cobaia vêm do mesmo código dos vídeos, então a marca nunca fica diferente do desenho.

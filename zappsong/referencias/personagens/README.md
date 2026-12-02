# Personagens · rostos e elenco

**O ZappSong é uma antologia:** personagens diferentes a cada vídeo, sem casal fixo. Cada rosto pertence a **um** episódio, com o nome e a história dele. Decisão do dono e da Kiro, registrada em `../../DECISOES.md` (24/11/2026).

## Rostos recebidos (24/11/2026, gerados por IA pelo dono)

| Rosto | Arquivos | Como é | Situação |
|---|---|---|---|
| **H01** | `rostos/H01/H01_01` a `_03` | homem de 25 a 30 anos, pele morena clara, cabelo preto curto e cacheado, barba curta, sorriso largo, pulseira preta. Fotos: ao ar livre de camiseta branca; de moletom preto no quarto com estante e plantas; de camiseta preta com a mão na cabeça | **ep01** |
| **M02** | `rostos/M02/M02_01` a `_04` | mulher de 22 a 27 anos, cabelo castanho-escuro **longo** e ondulado com reflexo avermelhado, sardas leves, pinta no queixo, sorriso de canto. Blusa preta (01 a 03) e moletom bege (04), quarto à noite com abajur | **ep01** |
| **M01** | `rostos/M01/M01_01` | mulher de rosto mais redondo, cabelo **na altura dos ombros** com franja, argolas, moletom bege, quarto com hera e polaroids. É a descrição do `PROPOSTA.md` §9 | reserva (só 1 foto) |

- **H01 e M02 são consistentes:** é a mesma pessoa em todas as fotos de cada um.
- **M01 é outra pessoa.** O arquivo chegou como "mulher 01", mas o rosto não bate com o das outras quatro. Por isso virou um rosto separado.
- No tamanho real do app (76 px, `../../propostas/avatares_76px.png`), os três rostos se reconhecem bem. **M01 e M02 ficam parecidos nesse tamanho** (as duas são morenas de cabelo ondulado). Por isso nunca aparecem em episódios seguidos.

## Regras do elenco

1. **Um rosto = um personagem = um episódio.** Os rostos usados vão para a tabela "Elenco por episódio", e nenhum volta em outro papel.
2. **Os vizinhos têm que ser bem diferentes.** De um episódio para o seguinte, mude pelo menos dois destes: tom de pele, cabelo (cor, tamanho ou tipo), idade, óculos, barba. Assim quem vê dois vídeos seguidos não acha que é a mesma pessoa.
3. **Na conversa, o rosto aparece como foto de perfil** (76 px no cabeçalho) e, se a história pedir, numa "foto enviada". O que segura o vídeo é a mensagem.
4. **Na thumbnail, a tela da conversa vem primeiro** (lição do Biollo, `../../REFERENCIAS.md`). O rosto entra numa das 3 opções do teste A/B.
5. Os rostos são de IA e fictícios: não podem lembrar pessoas famosas. Se um rosto do dono (as duas fotos dele) for usado, é só como **um** personagem de um episódio, como qualquer outro.
6. Os nomes mudam a cada episódio: nomes brasileiros comuns, sem repetir. Todos ficam na tabela abaixo.

## Elenco por episódio

| Ep | Personagem | Rosto | Nome | Quem segura o celular |
|---|---|---|---|---|
| 01 | ele | H01 | Caio | sim |
| 01 | ela | M02 | Marina | não |
| 02 | ele | (sem rosto) | Rafa | sim |
| 02 | ela | M03 (`rostos/M03/M03_01` a `_03`) | Bia (salva como "Bia 💙") | não |
| 03 | ela | (sem rosto) | Júlia | sim |
| 03 | ele | H02 (`rostos/H02/H02_01` a `_03`) | Diego | não |
| 04 | ela | (sem rosto) | Carol | sim |
| 04 | ele | H03 (`rostos/H03/H03_01` e `_02`) | Gabriel | não |
| 05 | o filho | (sem rosto) | (sem nome: "filho", "menino") | sim |
| 05 | a mãe | M04 (`rostos/M04/M04_01` e `_02`) | salva como "Mãe ❤️" | não |
| 06 | ele | (sem rosto) | Pedro | sim |
| 06 | o amigo | H04 (`rostos/H04/H04_01` e `_02`) | Juninho (salvo como "Juninho 🎸") | não |
| 07 | a neta | (sem rosto) | Duda | sim |
| 07 | o avô | H05 (`rostos/H05/H05_01` e `_02`) | Benedito (salvo como "Vô Bené 👴🏾") | não |
| 08 | a filha | (sem rosto) | Cami (Camila) | sim |
| 08 | o pai | H06 (`rostos/H06/H06_01` e `_02`) | Roberto (salvo como "Pai ❤️") | não |

Nomes já usados (não repetir): Caio, Marina, Rafa, Bia, Júlia, Diego, Carol, Gabriel, Pedro, Juninho, Duda, Benedito (Bené), Cami (Camila), Roberto. Também Natália (Nat) e Teodoro (Téo) — personagens do ep08 descartado que nunca saíram, mas os nomes ficam reservados. Também Lu (citada no ep02), seu Antônio (porteiro no ep03) e Paçoca (o cachorro do ep03). Theo e Lívia eram só do protótipo e estão livres. O canal antigo (vídeos privados) usava Caio e Lara: a Lara também fica fora.

## Receita para gerar um rosto novo

Mantenha o mesmo jeito de foto dos rostos recebidos. Ele combina com o app no modo noite.

> Foto de celular realista, tipo selfie, de uma pessoa brasileira fictícia: **[idade]**, **[pele]**, **[cabelo]**, **[um traço que identifica: pinta, sardas, óculos, cicatriz pequena…]**. Expressão **[tranquila / meio sorriso / rindo]**. Roupa **[peça simples, cor lisa]**. Quarto à noite com luz quente de abajur, fundo desfocado. Do peito para cima, rosto no centro, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.

- Para cada personagem: **1 foto de frente** (é a foto de perfil) e, se a história tiver foto enviada, **mais 2 ou 3 da mesma pessoa**. Use a função de manter o personagem da ferramenta, ou a mesma semente (seed).
- Envie para `rostos/<código>/` (H02, M03…). Eu confiro a consistência e o tamanho de 76 px e escrevo a linha na tabela.

## M03 · Bia (ep02)

**Ela precisa ser bem diferente da Marina (M02),** que é a anterior. Mudam a pele, o cabelo e os óculos. A Marina tem pele clara, cabelo longo, liso e ondulado, e sardas.

Cole na ferramenta de IA:

> Foto de celular realista, tipo selfie, de uma brasileira fictícia de 24 anos. Pele negra, marrom-escura. Cabelo crespo e volumoso, preto, na altura do queixo. Óculos redondos de armação fina dourada. Uma pinta pequena na bochecha esquerda. Sorriso tímido de boca fechada, olhando para a câmera. Moletom azul-marinho liso. Quarto à noite com luz quente de abajur e um violão encostado na parede, desfocado ao fundo. Do peito para cima, rosto no centro, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.

- **1 foto de frente,** que vira a foto de perfil. Se der, **mais 2 da mesma pessoa** (rindo e olhando para o lado), para a thumbnail.
- Use a função de manter o personagem ou a mesma semente (seed), como fez com a Marina.
- **Por que esses detalhes:**
  - o violão diz que é ela quem faz músicas;
  - o moletom azul combina com a história da camisa azul sem chamar atenção;
  - os óculos e o cabelo crespo e curto fazem ela se distinguir da Marina até na foto pequena de 76 px.
- Envie para `rostos/M03/` (ou junto com a música, que eu organizo).

## H02 · Diego (ep03)

**Ele precisa ser bem diferente do Caio (H01).** O Caio tem pele morena clara, cabelo preto cacheado, barba curta e foi fotografado no quarto, à noite. No Diego mudam a pele, o cabelo, a barba, a idade e o lugar (no carro, de dia).

Cole na ferramenta de IA:

> Foto de celular realista, tipo selfie, de um brasileiro fictício de 31 anos. Pele clara com sardas leves, cabelo castanho-claro liso e curto, um pouco bagunçado, barba castanha cheia e bem aparada, olhos castanho-esverdeados. Expressão cansada com meio sorriso triste, olhando para a câmera. Camiseta cinza-mescla lisa. Dentro de um carro, de dia, luz natural suave de tarde entrando pela janela, banco do carro desfocado ao fundo. Do peito para cima, rosto no centro, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.

- **1 foto de frente,** que vira a foto de perfil. Se der, **mais 2 da mesma pessoa** (olhando pela janela do carro e com um meio sorriso), para a thumbnail.
- **Por que esses detalhes:** o carro de dia é o lugar de onde ele canta ("Eu tô no carro com a caixa no banco"). A barba cheia, o cabelo claro e liso e a pele clara com sardas fazem ele se distinguir do Caio até na foto pequena de 76 px.
- Envie para `rostos/H02/` (ou junto com a música, que eu organizo).

## H03 · Gabriel (ep04)

**Ele precisa ser bem diferente do Diego (H02),** que é o anterior. O Diego tem pele clara com sardas, cabelo castanho-claro liso, barba cheia e 31 anos, e foi fotografado no carro. No Gabriel mudam a pele, o cabelo, a barba e a idade.

Cole na ferramenta de IA:

> Foto de celular realista, tipo selfie, de um brasileiro fictício de 26 anos. Pele negra, marrom-escura. Cabelo crespo preto, curto, com degradê nas laterais. Rosto sem barba. Uma covinha na bochecha direita. Sorriso largo e aberto, olhando para a câmera. Camiseta verde-oliva lisa. Numa calçada de cidade no fim da tarde, luz dourada de sol baixo, prédios e árvores desfocados ao fundo. Do peito para cima, rosto no centro, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.

- **1 foto de frente,** que vira a foto de perfil. Se der, **mais 2 da mesma pessoa** (rindo de olho fechado e olhando para o lado), para a thumbnail.
- **Por que esses detalhes:** o sorriso largo e a covinha são de quem acabou de ter um bom encontro. A pele negra, o cabelo crespo curto e o rosto sem barba fazem ele se distinguir do Diego até na foto pequena de 76 px.
- Envie para `rostos/H03/` (ou junto com a música, que eu organizo).

## M04 · Mãe (ep05, especial de Natal)

**Ela precisa ser bem diferente do Gabriel (H03),** que é o anterior: rapaz de 26 anos, pele negra, cabelo crespo curto, sem barba, na rua ao pôr do sol. Na mãe mudam o gênero, a idade, o cabelo, os óculos e o lugar.

Cole na ferramenta de IA:

> Foto de celular realista, tipo selfie, de uma brasileira fictícia de 56 anos. Pele morena clara, rosto redondo e simpático, ruguinhas nos cantos dos olhos. Cabelo castanho-escuro com fios grisalhos, na altura dos ombros, preso de lado com uma presilha. Óculos de leitura de armação vermelha fina. Brincos pequenos de pérola. Sorriso largo e carinhoso, olhando para a câmera. Blusa estampada de florzinhas, em tons de vinho. Numa cozinha de casa do interior à noite, azulejo claro e panelas desfocadas ao fundo, luz quente. Do peito para cima, rosto no centro, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.

- **1 foto de frente,** que vira a foto de perfil. Se der, **mais 2 da mesma pessoa** (rindo e mexendo numa panela), para a thumbnail.
- **Por que esses detalhes:** a cozinha é de onde vem o "já jantou?" e o "guardei um prato pra vc". Os óculos vermelhos, os fios grisalhos e a blusa de florzinha fazem ela ser reconhecida como mãe até na foto pequena de 76 px.
- Envie para `rostos/M04/` (ou junto com a música, que eu organizo).

## H04 · Juninho (ep06, especial da virada)

**Ele precisa ser bem diferente da mãe (M04),** a anterior, e também não pode parecer o Caio (H01, cabelo curto cacheado, barba curta, quarto à noite). Mudam o gênero, a idade, o cabelo e o lugar.

Cole na ferramenta de IA:

> Foto de celular realista, tipo selfie, de um brasileiro fictício de 30 anos, músico. Pele parda, cabelo castanho-escuro ondulado até os ombros, preso num coque meio solto, cavanhaque, uma argola pequena na orelha. Sorriso de canto, olhando para a câmera. Camiseta preta lisa, sem estampa. Numa laje à noite, com um varal de luzinhas amarelas e a cidade desfocada ao fundo, um violão encostado na mureta. Do peito para cima, rosto no centro, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.

- **1 foto de frente,** que vira a foto de perfil. Se der, **mais 2 da mesma pessoa** (rindo e segurando o violão), para a thumbnail.
- **Por que esses detalhes:** a laje é de onde ele canta ("Eu tô na mesma laje, com o celular na mão"). O cabelo comprido preso, o cavanhaque e a argola fazem ele se distinguir do Caio até na foto pequena de 76 px.
- Envie para `rostos/H04/` (ou junto com a música, que eu organizo).

## H05 · Vô Bené (ep07)

**Ele precisa ser bem diferente do Juninho (H04),** o anterior: mudam a idade, o cabelo, a pele, a barba e o lugar. Também é o primeiro rosto de dia, e não à noite.

Cole na ferramenta de IA:

> Foto de celular realista, tipo selfie, de um brasileiro fictício de 74 anos, avô. Pele negra, cabelo branco bem curto, bigode branco cheio, sem barba. Óculos de leitura de armação dourada fina empurrados para a testa. Camisa de botão de manga curta, azul-clara, lisa. É a primeira selfie da vida dele: o celular está um pouco baixo e perto demais, a foto saiu levemente torta, e ele olha para a tela, concentrado, com um meio sorriso. Sala de uma casa simples à tarde, luz natural da janela, sofá com capa de crochê desfocado ao fundo. Do peito para cima, rosto no centro, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.

- **1 foto de frente,** que vira a foto de perfil. Se der, **mais 1 ou 2 da mesma pessoa** (rindo, segurando o celular longe do rosto e apertando os olhos), para a thumbnail.
- **Por que esses detalhes:** os óculos na testa estão na letra ("põe os óculos, vô, que eles tão na sua testa"). A selfie torta é a foto de perfil que um avô põe sozinho, e já conta a história no cabeçalho. O bigode branco e os óculos fazem ele se distinguir na foto pequena de 76 px.
- Envie para `rostos/H05/` (ou junto com a música, que eu organizo).

## H06 · Roberto (ep08)

**Ele precisa ser bem diferente do Vô Bené (H05),** o anterior. O Vô Bené tem 74 anos, pele negra, cabelo branco muito curto, bigode branco cheio, óculos dourados na testa, camisa azul e está numa sala de casa à tarde. No Roberto mudam a idade (56 anos vs 74), a pele (morena vs negra), o cabelo (castanho com fios grisalhos nas têmporas vs branco completamente), o bigode (nenhum vs branco cheio), os óculos (nenhum), o lugar e a luz (varanda de manhã com luz natural vs sala à tarde).

Cole na ferramenta de IA:

> Foto de celular realista, tipo selfie, de um brasileiro fictício de 56 anos. Pele morena, rosto de expressão tranquila com ruguinhas nos cantos dos olhos. Cabelo castanho-escuro com fios grisalhos naturais nas têmporas, curto e bem arrumado. Rosto sem barba ou com barba curtíssima de 2 dias. Sem óculos. Meio sorriso relaxado de fim de semana, olhando para a câmera. Camiseta polo cinza ou azul-marinho, simples. Numa varanda ou quintal de casa, de manhã, luz natural suave de sol baixo, plantas ou gradil desfocados ao fundo. Do peito para cima, rosto no centro, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.

- **1 foto de frente** (foto de perfil). Se der, **mais 1 ou 2 da mesma pessoa** (sorrindo, olhando para o lado) para a thumbnail.
- Envie para `rostos/H06/`.
- **Por que esses detalhes:**
  - o meio sorriso relaxado de fim de semana é de quem ainda não sabe que a filha está prestes a mandar a mensagem que ficava apagando;
  - a camiseta polo e a varanda de manhã combinam com o sábado — ele está em casa, sem pressa;
  - cabelo grisalho nas têmporas, sem barba e sem óculos fazem ele se distinguir do Vô Bené (H05, 74 anos, bigode e óculos dourados) até na foto pequena de 76 px.

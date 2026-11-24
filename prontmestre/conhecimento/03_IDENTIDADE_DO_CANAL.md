# 3 · A identidade do Cobaia Profissional

Este texto explica o canal para quem nunca o viu. A fonte de verdade da identidade continua sendo `cobaia/BIBLIA.md` (cópia em `documentacao_do_projeto/cobaia/BIBLIA.md`). Aqui está a mesma identidade, mais o que os episódios 1 e 2 confirmaram na prática, com exemplos reais.

## 1. A proposta em uma frase

**Uma cobaia de laboratório testa, no próprio corpo, os conselhos de autoajuda mais famosos da internet, para você não precisar.** O Pesquisador (a voz do narrador) aplica o protocolo, a ciência explica o que aconteceu, e um carimbo dá o veredito: **FUNCIONA**, **FUNCIONA, MAS...** ou **MITO**.

- Nome: **Cobaia Profissional**, sempre completo. Existe o canal "Cobaia Humana" (@cobaiahumana, desafios extremos com uma pessoa), e "@cobaia" e "@acobaia" já existiam em 20/11/2026.
- @: `@cobaiaprofissional` (reserva: `@cobaiaprofissionaloficial`).
- Bordão: **"Eu testo. Você decide."** (descrição do canal e de cada vídeo).
- Idioma: português do Brasil. Formato: vídeos de 5 a 9 min em 16:9 (o ep01 tem 6:03, o ep02 tem 4:56). A duração sai do conteúdo, nunca de uma meta de tamanho. Sem Shorts por enquanto (ver seção 12).

## 2. Posicionamento

- **O canal cético e engraçado de desenvolvimento pessoal em português.** Ele é contra a autoajuda vazia e a favor do que tem evidência.
- Nasce da pergunta que o público já faz: "isso funciona mesmo?".
- **A Cobaia somos nós.** Ela acredita na promessa, faz tudo errado com convicção, e só a evidência mostra o que funciona. O canal nunca debocha do espectador.
- Diferença central em relação ao canal que inspirou o projeto (MONKE): o MONKE é o guru que sabe e ensina uma lista de dicas. **A Cobaia é o espectador que testa e erra por ele.** O humor vem da distância entre o que o conselho promete e o que acontece.

## 3. Público

- Brasileiros de 16 a 30 anos (vestibular, faculdade, primeiro emprego), **dos dois gêneros**. O MONKE fala só com meninos; aqui não.
- Vivem no celular, já foram atingidos por conteúdo de coach e desconfiam dele.
- Tom de jovem adulto: boleto, ônibus, chefe, insônia, dieta que recomeça na segunda. Nada infantil, apesar do bichinho.
- O que segura esse público (análise de retenção do ep02, pedida pelo dono, que lembrou que "o que manda mais é o roteiro"):
  - **identificação:** a tentativa da Cobaia é a do espectador (no ep02, a lista de ano-novo: academia, inglês, guardar dinheiro, largar o celular);
  - **pergunta aberta cedo:** "Só não dizem quem disse isso." (ep02 L2), respondida aos 1:35;
  - **nada de mais de ~30 s seguidos só de informação** sem reação da Cobaia.

## 4. Os personagens

### A Cobaia (protagonista)

- **Aparência:** porquinho-da-índia de pé, corpo de ovo sem pescoço, olhos grandes, **dois dentinhos sempre à mostra**, listra creme da testa ao focinho, barriga creme e **topete de três mechas**.
  - O topete é a silhueta que se reconhece até de costas. Ele tem mola: continua balançando depois que o corpo para.
  - Pelo caramelo `#d98a4b`, contorno `#17141f`. Desenhada por código em `cobaia/motor/cobaia.js`. Folha de modelo: `cobaia/entregas/cobaia_folha_de_modelo.png`.
- **Personalidade:**
  - **desejo:** virar a melhor versão de si mesma;
  - **defeito:** acredita em toda promessa e faz 100% no primeiro dia;
  - **virtude:** nunca desiste, e é isso que a torna querida.
- **Ela não fala.** Quando "diz" algo, as palavras aparecem como **peças de madeira** que caem com peso de verdade (`cobaia/motor/letras.js`). No máximo 2 ou 3 vezes por episódio, sempre como arremate de piada. Exemplo do ep01: "TÔ ÓTIMO" caindo na cabeça dela, exausta.
- **Atuação:** a Cobaia atua com o corpo e o rosto. Ela tem 12 expressões nomeadas (alegre, confiante, deslumbrado, culpado, exausto, assustado, desconfiado, aliviado, determinado, sonolento, dormindo, neutro). Os gestos têm antecipação e mola: pulo, susto, tapinha, nega, sim, tranco, cochilo, espreguiça, olhar para a câmera, tremer e beber. Ela olha para a câmera depois de uma gag: é o "você viu isso?".
- **Gênero gramatical:** "a Cobaia", no feminino ("Inscrita: a Cobaia"; ep02: "Ela esqueceu no dia doze"). **Atenção:** a narração do ep01, já publicada, usa "ele" em duas falas (L8 "Ele não sentiu diferença nenhuma" e L41 "Ele não acordou às cinco"), e a `BIBLIA.md` tem um exemplo antigo no masculino. **A decisão em vigor é "ela"**, como no ep02, que foi aprovado. Não regrave o ep01.

### O Pesquisador (narrador)

- **É a voz do dono.** No ep01 ele gravou pelo celular. No ep02 usou a clonagem profissional da própria voz no Fish Audio. Calmo, preciso, seco, um pouco orgulhoso da própria ciência. Gosta da Cobaia, mas a trata como dado.
- **Nunca aparece inteiro.** Só a **mão de luva azul** (`#8cc3e6`) e a manga do jaleco entram no habitat, sempre de cima: trazem objetos, prendem a lista no vidro, põem o copo no criado-mudo. É o elo físico entre a voz e o mundo.
- **É o "escada" da comédia:** diz a frase séria, e a imagem contradiz.
- Fala em primeira pessoa quando decide algo ("Então eu mudei o protocolo", ep01 L33; "Eu não podia levar a Cobaia pra acampar. Então trouxe o acampamento pra ela", L36). No ep02, de propósito, **quem decide o método novo é a Cobaia** ("Então a Cobaia tentou do jeito do estudo", L35), para o episódio não repetir o ep01.

## 5. O mundo

- **O habitat:** um terrário de vidro em cima da bancada do laboratório, mobiliado como uma quitinete: cama, criado-mudo, abajur, despertador, bebedouro, pote de comida e chão de maravalha. É o cenário fixo do canal (`cobaia/motor/habitat.js`, coordenadas em `HAB`: chão em y 830, pés da Cobaia em y 862). Cada episódio troca os objetos.
- **Fora do vidro:** o laboratório, sempre desfocado.
- **A bancada e a prancheta:** quando o assunto é a ciência, a câmera sai do habitat para a prancheta do protocolo. É uma folha pautada, com margem vermelha, onde tudo é escrito à mão nas linhas (`cobaia/motor/caderno.js`).
- **Etiquetas no vidro** ("DIA 1/21", "DIA 12", "PRÓXIMO: BANHO GELADO"): marcam o tempo sem legenda.
- **Planos especiais já criados:** raio X (fundo azul-escuro, silhueta em linha ciano, ep01), acampamento dentro do terrário (ep01) e tela final azul.

## 6. Narrador, experimento e imagem: como os três se relacionam

- **A narração manda no tempo.** A duração de cada bloco sai da fala gravada, e toda ação ligada à fala é presa a uma palavra da gravação (`T.W('L13', 'dia')`).
- **A narração não descreve a imagem: ela é contradita, completada ou adiantada pela imagem.**
  - Contradição: ep01 L8, "Ele não sentiu diferença nenhuma", sobre a Cobaia de olheira até o chão, sorrindo e fazendo joinha.
  - Completar: ep02 L5, a lista é lida sem emoção enquanto a câmera desce pelo pergaminho que se desenrolou até o chão.
  - **A ação acontece antes de a narração comentar** (regra do ep02 v2). No dia 12, o alarme toca e ela volta a dormir; só depois vem "Ela esqueceu no dia doze".
- **O experimento é encenação e isso é óbvio** (é um desenho). Os resultados vêm dos estudos citados. O carimbo dá o veredito do estudo, não da Cobaia.

## 7. Como estudos e pesquisas viram entretenimento

1. **Comece pela crença popular**, que tem busca alta no Brasil e uma promessa testável ("acordar às 5 muda sua vida", "21 dias para criar um hábito").
2. **Ache a fonte primária** (PubMed, a revista, a universidade) e anote no `FONTES.md`: a fala, o que a narração diz, a referência com link e o que o estudo realmente mostra.
3. **A informação real é a punchline.** O dado precisa surpreender:
   - ep02: o "21 dias" veio de um cirurgião plástico de 1960 falando de pacientes se acostumando a um nariz novo ("Se acostumar com um nariz novo. Não criar um hábito.");
   - ep01: dormir 6 h por duas semanas deixa tão lento quanto duas noites sem dormir, "e o mais estranho: eles achavam que estavam bem".
4. **Transforme o número numa reação da Cobaia.** Ex.: ep02 L29, "Três vezes o que a Cobaia tinha planejado" (66 ÷ 21), com mais dois calendários aparecendo no vidro e ela se assustando.
5. **Feche a piada do episódio com o dado.** Ex.: ep02 L33, "Ninguém precisou voltar pro dia um", com a câmera indo para a pilha de calendários amassados.
6. **Honestidade (inegociável):**
   - todo fato dito tem fonte em `FONTES.md`, e a lista vai para a descrição do vídeo;
   - o título nunca diz "testei de verdade" nem "provado";
   - nada de diagnóstico, suplemento ou tratamento; temas sexuais e hormonais ficam fora;
   - evidência fraca vira "FUNCIONA, MAS..." ou "MITO";
   - detalhes de método vão para o `FONTES.md` (ep02: "em média 66 dias" é a mediana; o "automático" era autorrelato).

## 8. A estrutura narrativa de um episódio

O **formato** fica igual em todo episódio. **O jeito de contar muda** em cada um (ver seção 11).

| Bloco | Função | ep01 | ep02 |
|---|---|---|---|
| A promessa (0–15 s) | o conselho famoso, em uma frase, para quem nunca viu o canal | "Existe um livro famoso que promete mudar a sua vida com um único hábito." | "Dizem que são vinte e um dias pra criar um hábito. Qualquer hábito. Só não dizem quem disse isso." |
| Primeira gag (antes de 25 s) | a Cobaia exagera | leu o livro inteiro "em uma noite" | "escolheu um... ou dez", e a lista se desenrola até o chão |
| Protocolo | prancheta com a vinheta de 3 notas | "Experimento número um. Acordar às cinco, durante sete dias." | "Experimento número dois. Dez hábitos, durante vinte e um dias." + "a regra da internet" |
| Tentativa ingênua | regra de três com variação, cada vez pior | dias 1, 3 e 7, com "TÔ ÓTIMO" | dias 1 a 4 e a piada que repete "Dia um. Dia um. Dia um." |
| O estudo | a prancheta vira gráfico desenhado à mão, com algo vivo dentro | 2003, 48 adultos, 6 h de sono | a origem (1960) e depois Londres, 96 pessoas, 66 dias |
| A virada | o que realmente funciona | dormir cedo ≠ conseguir dormir; o relógio interno | um hábito só, pequeno, sempre depois da mesma coisa |
| Tentativa certa | a mesma regra de três, agora melhorando | acampamento no terrário, dias 1, 4 e 7 | esquece no dia 12 e no 31, continua no dia seguinte; dia 66 de olhos fechados |
| Veredito | silêncio curto (~0,6 s) e carimbo | FUNCIONA, MAS... | MITO |
| Gancho | o próximo experimento | "21 dias pra criar um hábito. A Cobaia já começou a contar." | "banho gelado. A Cobaia já está tremendo." |
| Inscrição + tela final (12 s) | piada final com o "se inscreve" | "Ela não teve escolha." | "Agora é um hábito." + carimbo pequeno "HÁBITO AUTOMÁTICO" |

## 9. Como as piadas são construídas

As regras da `BIBLIA.md` §7, com o que funcionou na prática:

1. **A ação contradiz a narração.** O narrador diz algo sério, e a imagem desmente.
2. **Tempo:** a reação vem 0,2 a 0,3 s depois do som. Depois da gag, a Cobaia olha para a câmera (`['gesto','olhaCamera', t, { dur: 0.9 }]`).
3. **A palavra primeiro, a ação logo depois** (regra do ep02 v2): a lista cai em `T.fala('L4').fim − 0,12 s`, logo depois de "Ou dez"; o carimbo "HÁBITO AUTOMÁTICO" entra depois da última palavra de "Agora é um hábito".
4. **Regra de três com variação.** Cada repetição piora. No ep02, os três "Dia um" têm o mesmo plano, e só a pilha de papel e a olheira crescem (olheira 0,35, 0,65 e 0,95; pausa de reação maior no último).
5. **O narrador subestima** ("Ele continuava ótimo. Segundo ele.").
6. **A informação real é a punchline** (seção 7).
7. **Identificação brasileira:** "Pegou o celular só pra ver a hora" (relógio da tela marcando 1h40); "Que nem dieta: sempre recomeça na segunda".
8. **Cada episódio tem a sua piada que repete e a sua virada.** ep01: os dias piorando com "TÔ ÓTIMO". ep02: "Dia um" e a pilha de calendários, que volta no veredito.
9. **A Cobaia nunca é humilhada.** Ela erra com convicção e o público torce por ela.

## 10. Como imagem, expressão, ação e som passam informação

- **Um contato é um instante.** Quando algo toca algo, o mesmo instante (`C('nome', t)`) serve para a imagem e para o som. Ex.: o calendário arrancado em `m.b.um1 + 0.08` recebe o som de rasgar no mesmo tempo.
- **O som de uma ação sai do mesmo plano que a imagem.** A escrita à mão (`motor/escrita.js`) calcula quando cada letra é traçada, e o atrito da caneta segue a mesma curva de pressão. O X do calendário tem dois traços com a caneta levantando entre eles, e o som também levanta.
- **Objetos dizem o tempo:** a etiqueta do dia, a pilha de calendários, as 11 marcas de giz (um som de giz por traço), o despertador (7h00 nas manhãs).
- **Expressão conta o estado:** olheira crescente nos "Dia um"; o olho culpado no dia 31; no dia 66, ela bebe de olhos fechados e depois abre um olho sem entender por que o copo está vazio.
- **Gráficos sempre com algo vivo:** mini-Cobaias andando sobre as linhas (ep01: a das 8 h vai bem, a das 6 h escorrega; ep02: a do copo d'água chega cedo ao topo, a do exercício sobe devagar, uma tropeça e a curva quase não cai).
- **Texto na tela só quando pertence à cena** (prancheta, etiqueta, capa, fala escrita) e sempre vindo de `textos.json`. **Sem legenda queimada:** a narração vai num `.srt`.

## 11. O que nunca muda e o que muda a cada episódio

**Nunca muda:** a Cobaia (rig, cores, topete, dentes, não fala), o Pesquisador (voz do dono + luva azul), o habitat, a prancheta pautada, o carimbo com os três vereditos, a vinheta de três notas, a tela final azul de 12 s, sem música de fundo, sem legenda queimada, a honestidade científica, o traço que ferve a 12 desenhos/s em 24 qps e 1920×1080.

**Muda a cada episódio (de propósito):** o tema, os objetos do habitat, a piada que repete, a virada, quem decide (o Pesquisador no ep01, a Cobaia no ep02), o lugar especial (raio X e acampamento no ep01; ficha do cirurgião e página das 96 pessoas no ep02), o ritmo da tentativa (dias crescentes no ep01; recomeços e falhas no ep02).

**Regra nascida do erro do ep02 v1:** o roteiro v1 do ep02 repetia o ep01 passo a passo, e o dono perguntou se o canal não estava ficando genérico, "com um vídeo empurrando o outro", como aconteceu no Bovonel. **O formato fica, o jeito de contar muda. Os primeiros 30 s funcionam para quem nunca viu o canal.** A ligação com o episódio anterior fica só na imagem ou numa piada que funciona sozinha.

## 12. Identidade visual e sonora (valores do código)

| Elemento | Valor | Onde |
|---|---|---|
| Contorno (tinta) | `#17141f`, traço que "ferve" 12 vezes por segundo (`D.ferv`) | `motor/desenho.js` |
| Pelo da Cobaia | caramelo `#d98a4b` e tons em `COR` | `motor/cobaia.js` |
| Luva do Pesquisador | azul claro `#8cc3e6` | `motor/kit.js` |
| Fundo da marca e tela final | azul `#3d8fd1` com grade | `canal/gerar.js`, `telaFinal()` |
| Carimbo e caneta vermelha | `#c8323a` | `kit.js` (`COR.vermelho`) |
| Thumbnails e "PRÓXIMO EXPERIMENTO" | âmbar `#ffb347`, contorno grosso de tinta | `canal/thumbs_ep0N.js` |
| ✓ e "normal" | verde `#2f8a4f` | episódios |
| Fontes (todas OFL) | Archivo Black (logotipo, carimbo, cartelas, peças de madeira), Kalam (escrita à mão) | `cobaia/assets/fontes/` |
| Acabamento | grão leve (`LZ.grao(g, 0.07)`), vinheta 0,42, luz pontual quente | `motor/luz.js` |
| Vídeo | 1920×1080, 24 qps | `episodio.js` |

**Som:** sem música de fundo. Todos os sons são sintetizados em código (`motor/sfx.js`). O ambiente é o ar do laboratório; o tique do despertador só toca no quarto, onde o tempo importa. A assinatura é a **vinheta de três notas** (marimba: mi, sol, dó) no protocolo e no resultado, e uma de quatro notas na tela final. Há ~0,6 s de silêncio antes do carimbo. A voz fica seca e perto (envio de sala 0,03). Detalhes em `04_PRODUCAO_PASSO_A_PASSO.md`, passos 8 e 9.

**Canal no YouTube:** foto de perfil, banner e marca-d'água em `cobaia/canal/` (passo a passo em `cobaia/canal/CANAL.md`), todos gerados pelo mesmo código dos vídeos (`node canal/gerar.js`).

## 13. A experiência que queremos entregar

O espectador ri de si mesmo pela Cobaia, aprende uma coisa verdadeira e surpreendente que pode usar no dia seguinte, e sai com uma regra simples (a "receita" do veredito, com ✓ desenhados). Tudo isso num desenho caprichado, em que cada som e cada movimento acontecem no instante certo. O dono descreveu o que o fez aprovar o ep02: "a integração entre narração, animações, edição e efeitos sonoros".

## 14. Ainda em aberto

- **Shorts:** o dono não quis no Quase Disse ("depois começa a fazer bagunça"). Aqui continua só como proposta: cada gag da regra de três daria um corte vertical. Não produza sem pedir.
- **Lista de temas** (`BIBLIA.md` §11): banho gelado (anunciado no fim do ep02), dopamine detox, Pomodoro, multitarefa, 2 litros de água, 10 mil passos, leitura dinâmica, celular no modo cinza. A hipótese de veredito é só um ponto de partida: a pesquisa decide.

# 7 · Origens: o que veio de outros projetos e o que é nosso

O Cobaia Profissional nasceu de três fontes: o canal anterior do dono (**Quase Disse**), um canal de economia feito antes (**Bovonel**) e a pesquisa sobre o canal **MONKE**. Também vieram lições de três curtas sem fala (DISCIPLINE, IFverse e IF HUMANS). Este texto explica o que cada um ensinou, como foi adaptado e o que foi criado do zero. **O Cobaia não é cópia de nenhum deles.**

> O dono às vezes escreve "Quem Disse". O nome do projeto é **Quase Disse** (`@quasedisse`).

Os documentos de origem estão em `historico/` (pesquisa do MONKE, pacote de conhecimento original). Os motores e arquivos de produção do Quase Disse e do Bovonel **não** estão neste arquivo, de propósito. Eles continuam no repositório original (`quase-disse/`, `referencia-bovonel/`). O que o Cobaia aproveitou deles já está dentro de `cobaia/`.

## 1. Quase Disse (canal anterior do dono, 18–19/11/2026, nunca publicado)

**O que era:**
- Curtas de 1 a 3 min "sobre o que as pessoas não dizem", num prédio e numa vizinhança: Dona Lurdes (501), Caio (601), o porteiro Seu Arlindo, Nico e Bia (302).
- Os personagens não falavam em voz alta. As palavras deles apareciam como **objetos escritos** que pesam, penduram, caem e encaixam.
- Tom quieto e agridoce, **sem piada como objetivo**.
- Episódios: `prova-bolo` (v1 a v6), `ep01-elevador` (93,5 s, aprovado: "Ficou ótimo") e `ep02-porteiro` (137 s, o dono não comentou).
- Tecnologia: Node + `@napi-rs/canvas`, 24 qps, traço que ferve a 12 desenhos/s, som sintetizado em JS, ffmpeg do `imageio-ffmpeg`, voz Piper como narração final, alinhamento com faster-whisper `small` e correção de +68 ms, e `conferir.py`.

**O que o Cobaia herdou:**
- **O motor:** `tempo.js`, `conferir.py`, `folha.js` e `teste_alinhamento.py`, copiados; `desenho.js`, `som.js`, `render.js` e `voz.py`, modificados.
- **A fala escrita em peças de madeira** (Archivo Black, cor `#fbf8f1`, queda com gravidade): no Cobaia, usada no máximo 2 ou 3 vezes por episódio, como arremate.
- **Regras do dono que valem até hoje:**
  - "Só tem a metade do corpo?": todo pedaço de corpo em quadro é desenhado;
  - o braço tem tamanho fixo (IK): mova os lugares, nunca estique o braço;
  - a mão fica no objeto até soltar;
  - um contato = um instante;
  - sem legenda queimada (a narração vai no `.srt`);
  - revisão dupla, uma sem som e outra com som;
  - pacote de publicação pronto para colar.
- **Linguagem:** a reação vem logo depois do som do contato (~0,22 s); algo continua se mexendo depois que o corpo para (no Cobaia, o topete com mola); som sem música de fundo; mixagem pensada para celular, com corpo em 300 a 800 Hz.

**O que foi mudado:**
- A voz final é a do dono, não a sintética. O Piper virou só voz-guia para medir tempo.
- O tom passou a ser **cômico**, com piada como objetivo (no Quase Disse, humor era "nunca testado").
- O alinhamento foi reescrito. O documentado era 27 a 44 ms, mas a medição real deu 44 a 69 ms. Hoje ele separa por texto + silêncios, reancora nas pausas e usa `large-v3-turbo` (8 ms no ep02).
- O master foi refeito (ganho fixo + limitador a 192 kHz) e a voz ganhou tratamento.
- Saíram `elenco.js`, `alturas.js`, `varrer.js` e `recorte.js` (altura fixa de vários personagens e varredura de quadros). O Cobaia tem uma protagonista só, e a conferência virou `ik.js` (relatório de alcance) + `qa.js`/`testes/qa_quadros.js`.

## 2. Bovonel (canal de economia, 12–16/11/2026)

**O que era:**
- "Por que X custa o que custa no Brasil": abrir o preço e mostrar quem fica com cada centavo.
- 6 vídeos (gasolina, iPhone, conta de luz, carne, cerveja, passagem aérea), de 6:33 a 12:25.
- Motion graphic em código (fundo azul-marinho, números brilhando), numa página HTML com canvas gravada pelo Playwright/Chromium e com o áudio feito por Web Audio.
- **Não há dados de público:** a publicação nunca foi confirmada.

**O que funcionou (pelas palavras do dono):** "as coisas vão aparecendo de acordo com a voz" (o que ele chamou de "o principal"); "Acertou o tempo"; "é tipo um motion graphic, mas no estilo nosso". Também funcionaram a mixagem com fundo ~22 dB abaixo da voz e a entrega em partes de alta qualidade.

**O que não funcionou:**
- **Vídeo 05 (cerveja, 12:25): "Muito repetitivo, não adianta ser mais longo se não faz o público continuar assistindo."** A ferramenta `repeticao.mjs` mediu "quatro reais" dito 6 vezes, "imposto" 30 vezes e a mesma lista em 4 cenas. A causa: o dono tinha pedido vídeos mais longos, e o texto andou em círculo para preencher. As regras que nasceram: cada número dito uma vez, sem recapitulação no meio, e a duração decidida pelo conteúdo.
- O vídeo 01 v1 ficou "parado" porque foi animado antes de a voz existir. Regra: nunca animar antes da voz.
- Os vídeos 01 e 02 repetiam as mesmas soluções visuais. Daí nasceu o "catálogo visual", para não repetir.
- Outras queixas: a conta de luz desenhada estava "sem graça e fora da realidade" (regra: objetos reais); a trilha "não bateu em nada", a música estava alta demais, as transições exageradas e a câmera "meio paradona".

**O que o Cobaia herdou:**
- **A câmera** por quadros-chave com deriva e a "câmera viva", com respiração e tremida (`fx.js` `evalCam`/`liveCam`, portada para `motor/camera.js`). A deriva foi reduzida, porque no Cobaia o dono depois pediu calma.
- **A separação das falas** por programação dinâmica (ideia do `alinhar.mjs`), dentro do `voz.py`.
- **A conferência de repetição** `repeticao.mjs`, copiada sem mudança para `cobaia/testes/repeticao.mjs` em 24/11/2026.
- **A entrega em partes** abaixo de 95 MB, cortadas em pausas, sem perder qualidade.
- **A lição mais importante:** o ep02 v1 repetia o ep01, e o dono lembrou do vídeo 05. Daí a regra do canal: **o formato fica, o jeito de contar muda**.
- **O modelo de arquivo mestre:** o Bovonel tinha um `ARQUIVO_MESTRE_DO_CANAL.md` com rótulos de honestidade, regras substituídas, retorno do dono por tipo e um prompt para outra conta. A fraqueza dele: dependia de uma conta só, sem SHA-256 e com o material grande só no GitHub. Este `prontmestre/` corrige isso com pacotes verificáveis guardados fora.

**O que foi deixado:** o visual de motion graphic, as cores fixas por fatia, o formato "abrir o preço" e o motor de navegador (que só existia porque lá não havia ffmpeg).

## 3. MONKE (inspiração estudada, nunca modelo)

**O que é:** `@monkebiznis`, canal em inglês de autoajuda animado: um gorila desenhado à mão, traço grosso e fundo creme. Em 19/11/2026: 210 mil inscritos, 53 vídeos, 18,7 milhões de visualizações, mediana de 75 mil. É o funil de um aplicativo de hábitos (a receita de anúncios é pequena). O público estimado é 95% masculino, de 13 a 24 anos.

**O que a pesquisa achou** (`historico/pesquisa_monke_e_mercado/`):
- Temas campeões: sono ("5 habits for good sleep.", 1,8 mi), estudo (mediana de 567 mil), corpo e biologia.
- Os títulos que funcionam: "5 habits for [resultado concreto]" (mediana de 304 mil) e "[crença comum] is BS. Do this instead" (mediana de 632 mil). Títulos abstratos ou emocionais vão mal ("The algorithm will show you this…", 4,6 mil).
- **O mesmo tema muda com a embalagem:** "Lack Of Sleep Shrinks Your Balls" teve 13 mil; "5 habits for good sleep." teve 1,8 milhão.
- A estrutura é quase sempre problema → 4 a 6 passos → resumo, igual nos sucessos e nos fracassos. Conclusão da pesquisa: "uma lista bem embalada, com um personagem", não uma narrativa.
- Thumbnails com 2 ou 3 palavras grandes e o corpo mostrando antes e depois. O estilo é o mesmo nos sucessos e nos fracassos.
- **Limite da pesquisa:** o YouTube bloqueou o player, e os vídeos não foram assistidos. Nada sobre a atuação, o ritmo de corte ou o humor do MONKE foi verificado.

**O que o Cobaia aproveitou** (adaptado):
- um protagonista reconhecível em 1 segundo (corpo de ovo, topete de três mechas);
- temas de conselho popular com resultado concreto e desejado;
- o veredito contra a crença (MITO), que conversa com o "is BS";
- thumbnails com rosto grande e no máximo 3 palavras;
- vídeos de 5 a 9 min sem enchimento.

**O que foi recusado de propósito:**
- O "MONKE brasileiro" (mascote que ensina lista de dicas): "Seria cópia", num espaço cheio de clones (canais de capivara feitos em massa, com 0 a 174 visualizações).
- A posição de guru. **O MONKE sabe e ensina; a Cobaia acredita, erra e testa por nós.**
- Temas sexuais e hormonais (metade da tração do MONKE), por risco de desmonetização, de público menor de idade e de proximidade com a "machosfera".
- O público só masculino: o Cobaia fala com os dois gêneros, de 16 a 30 anos.

**Mercado brasileiro** (mesma pesquisa): Tudo Explicadim (113 mil inscritos) e Bem Facin (66 mil) fazem listas com bonecos de palito. Há demanda por truques de sono, energia, estudo e corpo em português, e ninguém faz isso com protagonista, história e boa animação. Essa é a lacuna do Cobaia.

## 4. DISCIPLINE, IFverse e IF HUMANS (curtas sem fala)

O dono estudou os três e mediu os instantes (o caderno original dele não chegou ao disco; sobrou o resumo em `historico/pacote_de_conhecimento_original/05_...`).

| Referência | O que ensinou | Como virou regra no Cobaia |
|---|---|---|
| DISCIPLINE | o som ataca no quadro do contato (~10 ms no saco de pancada); mudança visual pequena não ganha som; uma "família de impactos" | um contato = um instante; mudanças pequenas da prancheta ficam em silêncio |
| IFverse | a regra do mundo aparece por uma ação previsível; textura vale mais que volume; nem todo corte ganha acento | sons com textura (o celular com som de cassino, a cama que "chama"); cortes secos sem efeito |
| IF HUMANS | planos sustentados e o olhar de quem reage; silêncio depois do corte cria expectativa | ~0,6 s de silêncio antes do carimbo; mostrar a reação primeiro e a causa depois |

**Recusado:** a fórmula do DISCIPLINE (vilão de sombra com contorno brilhante, contador "DIA 1" estilizado, nascer do sol no clímax). O dono disse: "Trocar o vermelho por roxo não a torna nossa." No Cobaia, o "DIA 1" é um objeto da cena (etiqueta de fita, calendário de papel), não um contador gráfico.

## 5. O que o Cobaia criou de original

- **O formato experimento + estudo + carimbo de veredito**, com a Cobaia como espectador que erra e o narrador como cientista seco.
- **O Pesquisador como personagem físico**: a voz do dono e a luva azul que entra no habitat.
- **O habitat-quitinete** e a prancheta pautada como os dois espaços do canal.
- **O rig da Cobaia** (`cobaia.js`): cabeça esférica, olho de trás estreitando, topete com mola, estica e achata preservando a área, mãos com formas.
- **A biblioteca de atuação** (`atuacao.js`) e o caderno por dados com câmera fixa (`caderno.js`).
- **A escrita à mão com som do mesmo plano** (`escrita.js`).
- **A montagem por fala** (`voz.py falas`), com igualamento parcial e respirações abaixadas.
- **A mixagem por camadas com duck** e a medição de cada efeito contra a voz (`medir_efeitos.py`).
- **As conferências automáticas**: `qa_quadros.js`, `conferir_sincronia.py`, `transcrever.py`, `analisar_voz.py`, `analisar_falas.py`, `eq_teste.py`.
- **As regras de retenção para o público brasileiro** (pergunta aberta, identificação, ≤ 30 s só de dados) e a regra "o formato fica, o jeito de contar muda".
- **Este Arquivo Mestre**, com pacotes verificáveis e a restauração testada.

## 6. Contradições entre os documentos antigos e a prática atual

Os documentos de `historico/` foram escritos antes das decisões do Cobaia. Quando discordam, **vale a prática atual**:

| Assunto | Documento antigo | Prática atual do Cobaia |
|---|---|---|
| Nome | `@cobaiatesta`; "A Cobaia" ainda sem resposta | **Cobaia Profissional**, `@cobaiaprofissional` |
| Voz | Piper (sintética) aprovado como voz final no Quase Disse | voz do dono (celular no ep01; clonagem dele no Fish Audio no ep02); Piper só como guia |
| Espaçamento das letras de madeira | ≥ 0,11 s entre peças ("a 0,05 s os sons se misturam") | 0,045 s entre peças, aprovado no ep01. Se os sons das peças se misturarem, aumente |
| "DIA 1" | rejeitado no Quase Disse (fórmula do DISCIPLINE) | etiqueta de fita e calendário como objetos da cena |
| Loudness | −14 a −17 LUFS, ≤ −1 dBTP | −14 LUFS, ≤ −1,5 dBTP, medido no mp4 |
| Alinhamento | 27–44 ms com Whisper | reescrito; 8 ms no ep02 |
| Thumbnails | planejadas no roteiro, a partir de um quadro do vídeo; 5 títulos | depois do vídeo aprovado, montadas com as peças do motor; 3 títulos ligados a 3 thumbnails para o teste A/B |
| Título | modelo "Testei [crença] por 7 dias" | proibido dizer que o teste é real ("testei de verdade", "provado") |
| Shorts | contra (o dono não quis) | ainda só proposta; não produzir sem pedir |
| Entrega | só pelos Artifacts, porque o GitHub dava 403 | branch + pull request no GitHub, partes com menos de 95 MB |
| Conferência | `varrer.js` com 0 linhas e `alturas.js` com ≤ 3% obrigatórios | relatório de alcance do `ik.js` (0,0 px) + `qa_quadros.js` |
| Gênero da Cobaia | exemplos no masculino ("Ele continuava ótimo") | "ela" desde o ep02 (o ep01 publicado usa "ele" em L8 e L41; não regravar) |

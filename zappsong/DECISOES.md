# Decisões e aprendizados · ZappSong

Registro com data; a mais nova vale. Rótulos: **[DONO]** frase ou decisão do dono · **[DECIDIDO]** escolha da direção (Kiro, por delegação) · **[PROPOSTA]** aguardando o dono · **[TESTADO]** medido · **[PENDENTE]**.

## 24/11/2026 · início

- **[DONO]** Nome definitivo: **ZappSong**. Músicas criadas por ele, manualmente, no Suno pago. A Kiro faz a direção musical (tema, letra, configurações a partir das capturas de tela dele), a conversa, a sincronia, a edição, a identidade e a publicação. Não gerar música automaticamente. Gastos, publicação, contas externas e mudanças importantes de identidade passam por ele. O homem usa a foto dele; a mulher é criada por IA a partir das características que a Kiro passar.
- **[TESTADO]** Existe `@zappsong` no YouTube, com 5 inscritos, 3 vídeos longos (14 a 69 visualizações) e Shorts (50 a 315). Provavelmente é o canal antigo dele (a confirmar). Leitura em `PESQUISA.md` §1.
- **[DECIDIDO]** Pasta própria `zappsong/` no mesmo repositório, separada de `cobaia/`, com dependências próprias. Branch `zappsong-proposta`.
- **[DECIDIDO]** Interface de mensagens **própria** (sem marca, cores ou ícones do WhatsApp e do iMessage), no modo noite, com o comportamento real dos apps. Coluna central de 880 px e texto de 42 px no vídeo 16:9.
- **[DECIDIDO]** 30 qps (o Cobaia usa 24): a rolagem e o texto ficam mais lisos.
- **[DECIDIDO]** Fontes Inter (interface) e Sora (marca), e emojis Noto Color Emoji, todas OFL.
- **[DECIDIDO]** Sons da interface sintetizados e baixos (−30 a −40 dB, abaixo da música). Nenhum som copiado de aplicativo.
- **[TESTADO]** Protótipo de 28 s (`propostas/prototipo_conversa_28s.mp4`): 1080p30, render em 24 s. Funciona:
  - escrever e apagar no campo, com cursor;
  - "digitando…" que para e volta;
  - online e "visto por último";
  - a mensagem de áudio com o progresso preso à música;
  - reação, tiques de lida, separador de data e rolagem que gruda no fim.
- **[TESTADO]** `testes/analisar_musica.py` na trilha de teste: 84,0 BPM (certo), cada batida a 15 ms da real, e as trocas de seção encontradas. Erros corrigidos no caminho:
  - o andamento por autocorrelação dava 161 BPM, e a busca por "pente" deu o valor certo;
  - a grade ficava 85 ms adiantada, porque faltava somar o atraso da janela de análise.
- **[TESTADO]** Erro achado no protótipo: `som.env(x, fn)` passa **segundos** para `fn`, não 0..1. Os envelopes escritos como 0..1 deixavam a trilha "inchando" e cortando a cada acorde. Corrigido. Regra: nos sons, o envelope recebe o tempo em segundos.
- **[PROPOSTA]** Direção, identidade (logo A recomendado), dupla fixa em temporada, três modos narrativos e o plano de Shorts estão em `PROPOSTA.md`. Aguardando o dono.
- **[PENDENTE, dono]** As capturas do Suno, a foto dele com a autorização, a imagem da personagem, as decisões do `PROPOSTA.md` §9.

## 24/11/2026 · retorno do dono sobre a proposta

- **[DONO]** "acredito que seja melhor com personagens diferentes": **antologia**, com personagens novos a cada vídeo. Pode ter "só homem cantando os dois", ou os dois juntos (dueto). Citou como referências o Biollo ("Ainda te amo", "Olha pra mim", conversas com a letra passando) e o Beluga (canal só de conversa que "quebrou o algoritmo"), e pediu que a pesquisa seja feita pela Kiro.
- **[TESTADO]** Pesquisa em `REFERENCIAS.md`:
  - Biollo: de 17 a 48 milhões nos vídeos com a conversa na tela, contra 10 mil a 118 mil nos recentes, com o cantor filmado;
  - as thumbnails dele são a própria conversa, com uma frase-gancho, e os nomes das músicas são frases de conversa;
  - Beluga: de 0,5 a 41 milhões, com ~3 min, premissa no título e o mesmo universo em situações novas.
- **[DECIDIDO]** Por causa disso:
  - músicas de 2:20 a 3:30;
  - o nome da música é uma frase de conversa;
  - a thumbnail principal em teste é a tela da conversa;
  - um quarto modo narrativo, o dueto.
- **[TESTADO]** O zoom de 1,4× na conversa lê melhor, mas corta o cabeçalho (o nome e o "online" são parte da história). Próximo: texto ~50 px sem zoom.
- **[PENDENTE, dono]** Escolher como ficam os rostos com personagens diferentes (`REFERENCIAS.md` §5), as capturas do Suno e as outras decisões do `PROPOSTA.md` §9.

## 24/11/2026 · nova conta e decisões permanentes do dono

O repositório passou a ser `tinaluciano/ZappSong` (antes, `Kerleyteodoro/Canal-novo`). O dono pediu para registrar estas decisões "para não precisarmos explicá-las novamente". Elas também estão em `.kiro/steering/zappsong.md`.

- **[DONO]** O ZappSong **é o canal antigo dele** no YouTube (`@zappsong`). Vamos **reutilizar esse canal**, sem criar outro.
- **[DONO]** Os vídeos antigos **já estão privados**. O histórico fica preservado: **nunca apagar** esses vídeos. O registro deles está em `PESQUISA.md` §1 e `propostas/canal_antigo_thumbs.jpg`.
- **[DONO]** **Shorts ficam para o futuro.** O foco agora são os vídeos principais (16:9). Isso substitui a proposta de Shorts do `PROPOSTA.md` §9, item 4. O corte vertical sai do plano técnico até o dono pedir.
- **[DONO]** As músicas são geradas **por ele, à mão, na conta paga do Suno**. A Kiro entrega, para cada música: a letra, o estilo, as configurações e as orientações, sempre a partir das capturas de tela da conta dele.
- **[DONO]** As **duas fotografias dele** servem de base para o **personagem masculino**. Registro de autorização: o próprio dono pediu, por escrito nesta conversa, que as fotos dele sejam usadas como base do personagem do canal.
- **[DONO]** A **personagem feminina é fictícia**. As imagens aprovadas por ele são a referência, e a consistência dela deve ser preservada.
- **[DONO]** Aproveitar o conhecimento técnico e criativo dos projetos anteriores (Cobaia, Quase Disse, Bovonel), **sem copiar** personagens, roteiros ou identidade visual. "Não precisamos reconstruir o que já funciona, nem repetir os erros que já superamos."
- **[TESTADO]** O motor chegou inteiro na nova conta. Rodei `preparar.sh` (tudo presente; ffmpeg n9.0.2) e o render do protótipo: 28 s em 23 s, e o mp4 saiu **idêntico byte a byte** ao aprovado (SHA-256 `99eab352…`). `analisar_musica.py` também deu o mesmo resultado: 84,0 BPM e as trocas de seção em 5,8, 11,8 e 23,8 s. O Arquivo Mestre do Cobaia também está inteiro: os 37 pacotes conferem com o `SHA256SUMS.txt`.
- **[PENDENTE, dono]** **As capturas do Suno, as duas fotos e as imagens da personagem não estão no repositório.** Procurei em todas as branches e no histórico do git, e abri as imagens com nome de foto ou de captura. Todas são do pacote de edição (fundos, telas verdes, um filhote). Os lugares para enviar estão em `referencias/suno/` e `referencias/personagens/`.
- **[PENDENTE, dono]** A decisão "personagens diferentes a cada vídeo" (antologia, retorno anterior) não combina com "a personagem feminina com consistência" e "o personagem masculino baseado nas fotos". Veja a pergunta em `DIAGNOSTICO.md` §6.
- **[DECIDIDO]** Os links do `BAIXAR.md` foram corrigidos para o repositório novo. Os links antigos dentro de `cobaia/` e `prontmestre/` são histórico do Cobaia e não foram mexidos (ver `DIAGNOSTICO.md` §4).

## 24/11/2026 · antologia confirmada, materiais recebidos, Kiro decide

- **[DONO]** "nao, eu falei errado e diferentes mesmo e nao casal". **Antologia: personagens diferentes a cada vídeo, sem casal fixo.** Isso encerra a pergunta do `DIAGNOSTICO.md` §6 e substitui a "dupla fixa" do `PROPOSTA.md` §3 e §9.
- **[DONO]** "quem vai decidir e vc". As decisões de criação que estavam abertas (rostos, logo, nomes) passam para a Kiro. Gastos, publicação e contas continuam com ele.
- **[TESTADO]** Os materiais estavam na branch `zappsong-proposta`, que eu não tinha olhado, e foram trazidos para esta. Organizei com `git mv` (o histórico fica):
  - 89 capturas do Suno → `referencias/suno/capturas/captura_01.png` a `_89.png`, na ordem original. O `desktop.ini` do Windows saiu, porque não é material;
  - 8 imagens de IA → `referencias/personagens/rostos/`, em três rostos (H01, M01 e M02).
- **[TESTADO]** Nas capturas do Suno:
  - **o português é a tradução automática do Chrome** (a captura 82 mostra o site em inglês). As marcações da letra vão em inglês: `[Verse]`, `[Chorus]`, `[Outro]`;
  - **o "Meu gosto" (Personalizar) tem o perfil do Bovonel** (crime real, fala em inglês). No ZappSong: Personalizar sempre desligado e sem varinha;
  - **o plano é Pro**: aparece "Upgrade to Premier", e o Estúdio pede "Upgrade to edit";
  - os stems saem por **Editar › Get stems** (Pro);
  - só existem 3 modelos: v6 Pro, v6-wild Pro e v6-mini;
  - ainda não vi as janelas do Download e do Get stems, nem a tela do plano.

  O guia completo está em `referencias/suno/SUNO.md`.
- **[TESTADO]** Nas imagens: **H01** (3 fotos) é o mesmo homem em todas, e **M02** (4 fotos) é a mesma mulher em todas. **M01** é outra mulher: rosto mais redondo, cabelo nos ombros, com franja. É a descrição que eu tinha passado no `PROPOSTA.md` §9. Os três se reconhecem a 76 px (`propostas/avatares_76px.png`), mas M01 e M02 ficam parecidas nesse tamanho.
- **[DECIDIDO]** **Rostos:**
  - cada rosto de IA é **um personagem de um episódio só**, e nunca volta em outro papel;
  - de um episódio para o seguinte, mudam pelo menos dois traços (pele, cabelo, idade, óculos, barba);
  - o rosto entra como foto de perfil e em "fotos enviadas" quando a história pedir;
  - a thumbnail principal continua sendo a tela da conversa, e o rosto entra numa das opções A/B/C.

  Por quê: é a antologia que o dono pediu, e assim ninguém confunde dois vídeos. Também segue a lição do Biollo (a conversa vende, não o rosto). Isso substitui a recomendação do `REFERENCIAS.md` §5 (sem rosto na conversa), porque agora há rostos bons e consistentes.
- **[DECIDIDO]** **As duas fotos do dono** continuam autorizadas, mas não são um personagem fixo. Se H01 foi feito a partir delas, ele é o Caio do ep01 e não volta em outro episódio. A regra está em `referencias/personagens/README.md`.
- **[DECIDIDO]** **Nomes:** novos a cada episódio, brasileiros comuns, sem repetir. Os usados ficam na tabela do `referencias/personagens/README.md`. Ep01: **Caio** (H01) e **Marina** (M02). M01 fica de reserva para outro episódio, longe do ep01.
- **[DECIDIDO]** **Logo A, "o balão que toca"** (`propostas/logo_opcoes.png`). Por quê:
  - é o único dos três que continua legível a 24 px;
  - junta a conversa e a música num símbolo só;
  - numa antologia, a marca precisa carregar sozinha a identidade, porque não há rosto fixo.

  O B parece marca de tecnologia, e o C some quando fica pequeno. Cores e fontes ficam como no `PROPOSTA.md` §4.
- **[DECIDIDO]** **Ep01 = "Ainda é esse número?"**, no modo B (rascunho), com voz masculina. As três ideias e o porquê da escolha estão em `episodios/ep01/IDEIAS.md`, e a ficha do Suno em `musicas/ep01/FICHA.md`. As outras duas ideias ficam de reserva: uma amizade no modo A e uma separação no modo C, para variar a situação e o modo.
- **[PENDENTE, dono]** Gerar a música com a ficha, baixar só a versão escolhida, com os stems, e mandar as capturas das janelas do Download e do Get stems.

## 24/11/2026 · a primeira música chegou e o ep01 v1 foi feito

- **[DONO]** Gerou "Ainda é esse número?" com a ficha e escolheu a versão de 2:52. Baixou em WAV e cortou em duas partes no LosslessCut para caber no limite de 25 MB do GitHub, com a captura do corte (1:07,976 e total 2:52,360). Disse: "escutei ainda não ficou faltando nada... então já pode começar". Os arquivos foram de novo para a branch `zappsong-proposta` e foram trazidos para esta, organizados com `git mv` em `musicas/ep01/` e `referencias/suno/capturas/captura_90` a `_93`.
- **[TESTADO]** **O corte do LosslessCut repete 34,5 ms** (1654 amostras): o fim da parte 1 é igual, amostra por amostra, ao começo da parte 2. Juntando direto, a música ficaria 34 ms mais longa e com um soluço. O `testes/juntar_partes.py` acha a repetição exata e tira. O resultado tem 172,360 s, igual à captura dele, e o salto na junção é 20 (o típico em volta é 875). Se não achar a igualdade exata, ele para com erro. Regra: **música em partes sempre passa pelo `juntar_partes.py`**.
- **[TESTADO]** **Sem stems, o alinhamento funcionou na música inteira.** O Whisper large-v3-turbo reconheceu 237 de 246 palavras (96%). Três ajustes no `analisar_musica.py`:
  - sem a letra como dica e sem condicionar no trecho anterior. Com a dica, ele pulava o último refrão;
  - "meia-noite" é contada como duas palavras;
  - a 1ª palavra de cada linha vinha esticada para trás (até 1,7 s). Agora o início vai para o ataque mais forte da voz dentro dela. Depois disso, os inícios de linha ficaram a 2 ms (mediana) do ataque da voz.
- **[TESTADO]** O andamento saiu **145 BPM** (dobrado, porque o violão marca as colcheias). O certo é **72,5**: as linhas caem uma por compasso, a cada 3,3 s. A opção nova `--bpm 60-100` limita a busca. Regra: em balada, use `--bpm`.
- **[TESTADO]** O Suno cantou a letra como estava, com uma repetição a mais de "Ainda é esse número?" no fim (`musicas/ep01/letra_cantada.txt`). Também não cantou a palavra "Bridge": `[Bridge]` funciona.
- **[DECIDIDO]** A música começa aos 0:04 do vídeo. Antes dela, em silêncio, aparece a conversa de um ano atrás ("vc vem hoje? 🎂" / "acho melhor não" / "desculpa" / "tá."), e ele escreve e apaga "nem sei se ainda é esse número". Os 15 s de introdução de violão ficam com "faz um ano hoje", escrito e apagado.
- **[DECIDIDO]** No modo B, o que a letra diz que ele escreve, ele escreve na tela, **na palavra cantada**: "oi", "lembra da gente?", "parabéns", "feliz aniversário". Onde a letra não diz o que ele escreve, a tela mostra o que a letra esconde ("eu sei que é tarde", "eu ainda penso em vc"). As ações dela (online, digitando, sair, ler) nunca repetem a letra. O relógio vira 00:00 em "meia-noite" e anda até 00:05 no fim. A tabela completa está em `episodios/ep01/ROTEIRO.md`.
- **[TESTADO]** **Motor:**
  - eventos `relogio` (o relógio do celular pode pular) e `rascunho` (texto escrito e apagado sem mandar);
  - o campo de texto conta por caractere de verdade, para nunca desenhar meio emoji;
  - `motor/partitura.js`: as âncoras `P.w(linha, palavra)`, `P.l`, `P.b` e `P.musica`. Âncora que não existe é erro;
  - `testes/conferir_leitura.js` (14 caracteres por segundo + 0,8 s): pegou um rascunho 0,03 s curto, que foi encurtado;
  - `testes/tabela_roteiro.js`.

  O protótipo continua saindo idêntico byte a byte.
- **[TESTADO]** **ep01 v1:** 3:23, 1080p30, 33,5 MB, render em 158 s.
  - Som medido no mp4: −14,0 LUFS e pico real −1,7 dBTP, com ganho fixo de +2,0 dB e limitador a 192 kHz;
  - a música está 4 ms atrás do original, igual no começo, no meio e no fim (sem deriva);
  - quadros conferidos nos momentos de sincronia, inclusive tirados do próprio mp4;
  - uma falha corrigida no caminho: a energia do fundo lia além do fim do mapa da música, e o render parava aos 170 s.

  Entrega em `entregas/ep01/`, com a cópia de 720p e a conferência.
- **[PENDENTE, dono]** Assistir no celular, com som, e dar o retorno. Thumbnails, títulos e publicação só depois do vídeo aprovado (regra do Cobaia).

## 25/11/2026 · ep01 v2: análise do retorno e aprovação

- **[DONO]** "eu mesmo gostei, mas vc que tem que analisar pra mim... a ideia e sua entao so vc que aprova". Ele mandou a análise que pediu ao ChatGPT/Codex. A aprovação de criação é da Kiro.
- **[TESTADO]** As medições do ChatGPT foram refeitas no mp4 v1 e **batem**:
  - os toques da digitação na abertura têm picos entre −50 e −43 dBFS, a cada 0,14 s exatos;
  - a música entra com −7 dBFS de uma vez aos 4,15 s (o 1º toque do violão está a 0,15 s do arquivo do Suno).

  Os estudos que ele citou não foram conferidos, e as decisões abaixo se apoiam nas medições, não neles.
- **[TESTADO]** **Erro meu na v1, que nem o ChatGPT nem o `conferir_leitura` pegaram:** a frase do gancho "nem sei se ainda é esse número" **nunca ficava inteira na tela**. O roteiro mandava apagar aos 4,6 s, mas a escrita só terminava aos 5,29 s. Com isso, a frase chegava completa e, no quadro seguinte, pulava para o meio do apagamento. O mesmo aconteceu com "eu sei que é tarde". O `conferir_leitura` agora dá erro quando o tempo volta dentro de um rascunho ou quando a frase completa fica parada menos de 0,6 s.
- **[TESTADO]** **Outro problema que eu achei:** o rascunho longo do 1º refrão ("marina, eu sei que faz um ano...") só aparecia pelo fim, porque o campo tinha uma linha e o começo sumia para a esquerda. Era o rascunho mais importante e não dava para ler inteiro. O campo agora cresce até 4 linhas, como nos apps (`campoLinhas`).
- **[DECIDIDO]** O que entra na v2, e por quê:
  1. **A música nasce do primeiro apagamento** (proposta do ChatGPT, aceita). Ela entra aos 0:06,55, no instante em que o Caio desiste da frase e começa a apagar. Assim a música tem uma causa na tela: a canção assume o que ele não mandou. A abertura com "vc vem hoje? 🎂 / acho melhor não / desculpa / tá." fica igual.
  2. **A música cresce de −18 dB até o volume normal em 1,2 s.** Só o violão da introdução é tocado, nenhuma voz. É a **única exceção** à regra "a música não é mexida": um fade curto de entrada quando a música nasce de um gesto na tela. Medido: a música agora sobe de −24 para −5 dBFS em ~1,7 s, em vez de pular para −7.
  3. **Hesitação antes de "esse número"** (proposta do ChatGPT, aceita): pausa de 0,7 s depois de "nem sei se ainda é". Depois, a frase inteira fica 0,9 s parada antes de apagar.
  4. **Digitação humana** (`digitacao: 'humana'`): o ritmo é irregular, com pausa maior depois de espaço e pontuação. A imagem e o som usam os mesmos instantes (`conversa.teclas`). Medido: intervalos de 0,07 a 0,28 s (v1: 0,14 fixo).
  5. **Digitação no silêncio +6 dB** (de −40 para −34; picos até −36 dBFS). Na música, ela continua a −38, porque a música manda.
  6. "eu sei que é tarde" agora é apagado quando ela fica **online** (em "Você online"), em vez de antes de terminar de escrever.
- **[DECIDIDO]** **Rejeitado: manter a voz aos 0:19.** Com a música nascendo do apagamento e a hesitação, a voz entra aos **0:21,6**. Esses 2,6 s a mais compram a causa da música. "faz um ano hoje" continua nos 15 s de violão.
- **[DECIDIDO]** **Não mudou:** o final ("ainda é esse número." / "obrigada por lembrar" / "eu nunca esqueci" apagado / "🙂" / "eu sei."), o volume geral (−14 LUFS) e a ordem da história. O ChatGPT também mediu o final e achou que funciona.
- **[TESTADO]** **ep01 v2:** 3:25,6, render em 142 s, −14,0 LUFS, pico real −1,6 dBTP, a música 4 ms atrás do original e sem deriva, e a leitura sem erros. O protótipo continua idêntico byte a byte (as novidades do motor são opcionais).
- **[DECIDIDO]** **A Kiro aprova a v2 como a versão do ep01.** O próximo passo são as thumbnails A/B/C, os títulos e o pacote de publicação, seguindo a regra do Cobaia (só com o vídeo pronto).
- **[PROPOSTA]** O teste que o ChatGPT sugeriu, de perguntar a 2 ou 3 pessoas depois de 20 s "Pra você, de quem era essa música?", é bom e de graça. Se o dono puder, que mostre a v2 a alguém, no celular e em volume baixo. A resposta esperada é "era o que ele queria dizer pra Marina".

## 25/11/2026 · pacote de publicação do ep01 e identidade do canal

- **[DONO]** "cade a que vai ficar no youtube? ja pode me entregar o restante tmb".
- **[DECIDIDO]** **O arquivo para o YouTube é o `entregas/ep01/ep01_v2.mp4`** (1080p, 33 MB). É um arquivo só, porque está abaixo do limite de 95 MB por arquivo: não precisa dividir em partes como no Cobaia. O 720p é só para revisar.
- **[DECIDIDO]** **Thumbnails** (`canal/thumbs_ep01.js`), três ideias diferentes:
  - **A**, "1 ANO DEPOIS", com "tá." e "feliz aniversário 🎂", no fundo noturno;
  - **B**, "ELE APAGOU TUDO", com o rascunho do 1º refrão no campo de texto, no fundo claro;
  - **C**, "ELA RESPONDEU", com o rosto da Marina e "ainda é esse número.".

  Conferidas no feed escuro e no claro e a 168×94. A C saiu com "RESPONDEU" cortado na borda e foi corrigida.
- **[DECIDIDO]** **Títulos:** o principal é o nome da música com a premissa, "Ainda é esse número? (1 ano depois, no aniversário dela)". Os do teste A/B usam a premissa sozinha. Todos têm até 56 caracteres e nenhum usa "fake".
- **[DECIDIDO]** **Uso de IA = Sim, e categoria Música.** A Ajuda do YouTube pede a declaração quando a IA "cria músicas que sejam o foco principal do vídeo" (conferido em 25/11/2026). A descrição diz "Música gerada com IA (Suno), a partir da letra" e "História e personagens fictícios", que é honesto sem quebrar a imersão.
- **[TESTADO]** **Monetização:** a Ajuda do Suno diz que músicas feitas com o plano Pro ou Premier ativo têm direito de uso comercial, inclusive no YouTube. A do ep01 foi feita e baixada com o Pro.
- **[DECIDIDO]** **Legendas** só com a letra cantada (`testes/legendas_letra.py`): 43 linhas, presas ao canto, de 0:21,6 a 2:48. As mensagens já estão escritas na tela. **Sem capítulos**, porque é uma música.
- **[DECIDIDO]** **Tela final** de 3:19,6 a 3:25,6, só com o "Inscrever-se", porque os vídeos antigos estão privados. O vídeo do ep02 entra lá quando sair.
- **[DECIDIDO]** **Identidade do canal** (`canal/gerar.js`, `canal/CANAL.md`): perfil, banner e marca-d'água com o logo A. A descrição do canal começa com a frase da descrição antiga do dono, "Toda música vira uma conversa.".
- **[DECIDIDO]** O canal antigo usava os nomes Caio e Lara. O Caio do ep01 repete o nome, mas os vídeos antigos estão privados, então não há confusão. A Lara entrou na lista de nomes que não serão usados.
- **[PENDENTE, dono]** Configurar o canal (`CANAL.md`), publicar com o `PUBLICACAO.md` e, depois de 48 h, mandar a retenção aos 30 s, a retenção média, a taxa de cliques e de onde veio o público.

## 25/11/2026 · revisão das thumbnails, dos títulos, do logo e do banner

- **[DONO]** "em questao das thumb e isso mesmo, agora logo do canal no banner e isso mesmo? pq pra mim nao fez sentido.. confere titulos e thumbs ai por favor".
- **[DECIDIDO]** **O dono tinha razão sobre o logo.** O A (barras de áudio no balão) foi pensado para o modo A, a música mandada como mensagem de áudio. Quem vê sem saber disso lê "mensagem de voz", e no ep01 nem existe mensagem de voz. O logo novo, **N**, é o mesmo balão com uma **nota musical**: lê "mensagem + música" sozinho e continua legível a 24 px (`propostas/logo_antes_depois.png`). Cores e escrita da marca não mudaram. O N já está no perfil, no banner, na marca-d'água e no vídeo (v3). **Isso substitui a escolha do logo A.**
- **[DECIDIDO]** **O banner não dizia o que o canal é:** só tinha o logo e a frase sobre um fundo borrado. O novo mantém a marca e a frase e acrescenta uma conversa curta, "vc ainda ouve aquela música?" / "toda vez". Tudo fica dentro da área segura (conferido em `canal/previa/banner_recortes.png`).
- **[DECIDIDO]** **Thumbnails v2:**
  - eram "arte de YouTube" (texto grande e balões soltos). Agora são **a própria tela da conversa, com o cabeçalho do contato** (foto, "Marina", "digitando…"), como as do Biollo que funcionaram;
  - **o texto de fora não repete o título:** a A ficou sem texto, a B ficou com "ELE APAGOU" (antes "ELE APAGOU TUDO") e a C perdeu o "ELA RESPONDEU";
  - corrigidos o balão da C saindo pela borda e a faixa vazia na B.
- **[DECIDIDO]** **Títulos v2:** os três agora dizem que é música, porque a thumbnail só mostra a conversa:
  1. "Ainda é esse número? 🎵 1 ano depois, no aniversário dela" (56);
  2. "Ele escreveu uma música pra ex e mandou só feliz aniversário" (60);
  3. "Ele mandou feliz aniversário pra ex. Ela respondeu isso 🎵" (57).
- **[TESTADO]** **ep01 v3:** a v2 com o logo N. O som é idêntico ao da v2 amostra a amostra: −14,0 LUFS e pico de −1,6 dBTP. **O arquivo para o YouTube passa a ser o `entregas/ep01/ep01_v3.mp4`.**

## 25/11/2026 · títulos de volta, descrição do canal e regra de trabalho

- **[DONO]** "vc comecou a fazer por conta propria isso e bom vc analisar, mas eu notei foi as thumbs antes agr melhorou viu", "os titulos de antes tava melhor... entao me de o titulos antigos sem mecher em mas nada" e "quero uma descriacao melhor pro canal vc mesmo disse ne nao sitar coisas de fake e ficticios".
- **[DONO]** **Os títulos voltaram a ser os da primeira versão, sem nenhuma mudança:**
  1. "Ainda é esse número? (1 ano depois, no aniversário dela)";
  2. "Ele escreveu tudo pra ex e mandou só feliz aniversário";
  3. "Ele mandou feliz aniversário pra ex. Ela respondeu isso".

  As thumbnails v2 ficam, porque o dono aprovou. Elas continuam iguais bit a bit.
- **[DONO]** **O ep01 v3 é o vídeo final**, e o dono já baixou. Ele não será trocado: 33.424.433 bytes, 3:25,6.
  Conferi no próprio arquivo:
  - as trilhas de vídeo e de som têm a mesma duração;
  - não há quadro preto nem imagem parada;
  - o único silêncio é o de 1,2 s logo depois que a música acaba, de propósito;
  - −14,0 LUFS;
  - quadros a cada 6 s do começo ao fim, todos certos.
- **[DECIDIDO]** **A descrição do canal foi reescrita** sem "fake", "falso", "fictício" e sem falar de IA. O aviso de IA que o YouTube exige continua no envio de cada vídeo (Uso de IA = Sim).
- **[DONO]** **Regra de trabalho:** quando o dono pede para conferir ou melhorar uma coisa, mexer **só nela**. O que mais a Kiro achar que pode melhorar, ela sugere e espera a resposta antes de aplicar. Nesta rodada, os títulos foram mudados sem ele pedir.
- **[DONO]** "quero uai eu pago a suno entendeu, entao eu nao preciso patrocinar ela nao". Tirei da descrição do ep01 as linhas "Letra e roteiro: ZappSong. Música gerada com IA (Suno), a partir da letra." e "História e personagens fictícios.". Nada mais mudou. **[TESTADO]** A Ajuda do Suno confirma que, no plano pago, não é preciso dar crédito ao Suno (help.suno.com/en/articles/2410177). Regra: nas descrições, não citar o Suno. O aviso de IA continua só no campo "Uso de IA = Sim" do envio.
- **[DONO]** "a marca d agua ficou legal não, qualidade muito ruim". **[TESTADO]** A marca-d'água tinha três problemas:
  - a pontinha do balão saía pela borda de baixo do quadrado e ficava cortada;
  - havia uma linha fina sem cor entre o corpo do balão e a pontinha;
  - o arquivo tinha só 300×300.

  **[DECIDIDO]** A nova é a `canal/marca_dagua_600x600.png`: 600×600, com o desenho inteiro dentro do quadrado e o balão sem a linha (opção `limpo` no `logoN`). Ela ganhou uma borda branca, que separa o logo do fundo escuro e roxo do vídeo. A antiga (300×300) saiu da pasta, para ninguém subir a errada. O perfil, o banner, as thumbnails e o vídeo não mudaram: os arquivos continuam iguais bit a bit.

## 25/11/2026 · ep01 aprovado e programado, frequência decidida, ep02 começado

- **[DONO]** "fico aprovado o modelo e eu programei para sair hj dia 25 as 20hrs, frequência e dias vai ser vc que ira definir... vamos pro proximo video mas nao faz de qualque jeito nao".
- **[DECIDIDO]** **Um vídeo por semana, às quartas, 20h.** Fontes e motivos em `PLANEJAMENTO.md`:
  - a Ajuda do YouTube pede uma programação sustentável e com dias fixos;
  - a vidIQ (10,2 milhões de canais) sugere um vídeo por semana como base;
  - a AIR (282 canais) achou o melhor resultado total em canais de música com 3 a 4 vídeos por mês;
  - estudos de streaming mostram que a música calma é mais ouvida à noite.

  Revisar o dia e a hora depois de uns 6 episódios, com o mapa "Quando seus espectadores estão no YouTube". Pensar em dois vídeos por semana só em janeiro e só com bons números. Especiais de Natal (23/12) e da virada (30/12) entram no calendário.
- **[DECIDIDO]** **ep02 = "Escuta até o fim"**: melhores amigos, modo A (a música é o áudio que ela manda), voz feminina, quem segura o celular é quem recebe, e o final é esperançoso ("vem de azul."). A tabela do que muda em relação ao ep01, as ideias de reserva e o porquê estão em `episodios/ep02/IDEIAS.md`.
- **[TESTADO]** **"Vai de azul" foi descartado como nome.** Já existe uma música com esse nome (Dendê & Band), e no Brasil "vai de azul / vai de rosa" lembra a frase política de 2019. Não achei nenhuma música chamada "Escuta até o fim". O tema "amigo apaixonado" voltou com "Seu Melhor Amigo" (Zé Neto & Cristiano, 2026), e o ângulo do ZappSong é outro: a amiga fala, e ele responde.
- **[DECIDIDO]** **Ficha do ep02** em `musicas/ep02/`. A voz é feminina, e o estilo é pop acústico com MPB, violão de nylon e 84 BPM, para soar diferente do ep01. "sertanejo", "funk" e "male vocals" vão em Excluir estilos. Sem stems.
- **[DECIDIDO]** **Rosto M03 (Bia):** pele negra, cabelo crespo curto, óculos dourados, moletom azul-marinho e um violão ao fundo. Ela fica bem diferente da Marina (M02), inclusive a 76 px. O Rafa segura o celular, então não precisa de rosto. A receita está em `referencias/personagens/README.md`.
- **[PENDENTE, dono]** Gerar a música e o rosto da Bia até sábado, 28/11.

## 25/11/2026 · ep02 "Escuta até o fim" v2 feito

- **[DONO]** Escolheu a versão de **2:37** ("a segunda... no meio foi muito boa"). A voz entra em 2 s e o final tem instrumental. Mandou o WAV em duas partes, com o print do corte e 3 fotos da Bia.
- **[TESTADO]** `juntar_partes.py` de novo: o corte repetiu 2024 amostras (42,2 ms), que foram tiradas. O resultado tem 157,200 s, igual ao print.
- **[TESTADO]** O alinhamento reconheceu 261 de 270 palavras (97%), sem stems. Duas correções no caminho:
  - **o andamento saía 94,8 BPM** com `--bpm 60-110`. Medindo as candidatas, 63,2 bate muito mais forte (0,60 contra 0,24), e as linhas caem uma por compasso. **Regra: medir as candidatas antes de aceitar o BPM.** Para estas baladas, use `--bpm 55-75`;
  - a voz começa em 1,3 s, e a correção do início da 1ª palavra buscava um índice negativo. O script agora limita a busca ao começo do arquivo.
- **[TESTADO]** **Uma âncora pegou um erro real:** "Nem precisa falar" foi ouvido como "e precisa falar", e a `partitura` deu erro em vez de chutar. A âncora passou a usar o começo da linha (`P.l`).
- **[DECIDIDO]** **Modo A de verdade:**
  - a música começa no play do áudio, aos 0:21,4. Não precisou de fade: o arquivo do Suno já começa baixo e sobe sozinho em 0,2 s;
  - **o arco do Rafa** são 6 rascunhos que ele escreve e apaga, cada um mais perto de dizer o que sente. Todos ficam presos à letra: "kkkkk" em "açaí", "eu só ligava pra" em "contar das outras", "bia, eu" depois do 1º refrão, "não tô rindo" em "Se você rir", "o filme ruim era de propósito" em "o filme ruim", e "eu também" em "Bater por mim", apagado em "Nem precisa falar";
  - ela manda "esquece isso" em "Se amanhã ficar estranho" e apaga em "ficar calada";
  - ele reage com ❤ em "Escutou até o fim?";
  - no instrumental final ele escreve, apaga e manda "escutei." no fim exato do áudio.
- **[TESTADO]** **Motor:**
  - `apagadaEm`: a mensagem chega com o texto e vira "Mensagem apagada" no mesmo lugar;
  - o balão apagado ganhou largura para o ícone, porque a hora encostava no texto;
  - o `conferir_leitura` conta a mensagem apagada até ela sumir.

  O protótipo continua idêntico byte a byte, e o ep01 passa na conferência.
- **[TESTADO]** Na primeira versão, o trecho mais longo sem nada acontecendo na tela era de 34 s, no 1º verso e no 1º refrão. Com os rascunhos novos e o "digitando…" dela, o maior caiu para 13 s.
- **[TESTADO]** **ep02 v2:** 3:23,4, render em 149 s, −14,0 LUFS, pico real −1,8 dBTP, a música 4 ms atrás do original e sem deriva, nenhum quadro preto e nenhuma imagem parada por mais de 6 s. Entrega em `entregas/ep02/`, com as legendas da letra.
- **[PENDENTE, dono]** Assistir no celular. Thumbnails, títulos e o pacote de publicação vêm depois da aprovação.

## 25/11/2026 · ep02 aprovado e pacote de publicação

- **[DONO]** "ficou muito bom ta aprovadissimo". Sobre a versão leve: "essa versao mas leve ai e necessaria... eu nem escuta ela aqui no pc". **[DECIDIDO]** Ela não é necessária. Era só uma cópia para revisar no celular. **A partir do ep03, entrego só o 1080p**, a menos que ele peça. As cópias que já existem ficam onde estão.
- **[DECIDIDO]** **Thumbnails do ep02** (`canal/thumbs_ep02.js`), no formato aprovado no ep01, com a tela e o contato no topo:
  - **A**: "azul ou preta?", "azul" e o áudio de 2:37 tocando, sem texto de fora;
  - **B**: "MELHOR AMIGA" e ele escrevendo "eu também";
  - **C**: o rosto da Bia, "fiz uma coisa." e o áudio.

  Corrigido no caminho: "AMIGA" saía cortado na borda. O áudio também ficou maior na A. As thumbnails do ep01 continuam iguais bit a bit (o `canal/desenho.js` só ganhou a peça do áudio).
- **[DECIDIDO]** **Títulos**, no mesmo jeito do ep01 (o nome da música e a premissa):
  1. "Escuta até o fim (ela mandou uma música pro melhor amigo)" (57);
  2. "Ele ia sair com outra. Ela mandou essa música antes" (51);
  3. "Ela se declarou pro melhor amigo numa música" (44).
- **[DECIDIDO]** Descrição com a letra exata cantada, conferida por script, sem citar o Suno e sem "fictício". 355 caracteres de tags, o comentário fixado sobre o "vem de azul.", Uso de IA = Sim, categoria Música e as 46 linhas de legenda.
- **[DECIDIDO]** **Tela final** com "Inscrever-se" e o ep01. Depois de publicar, pôr o ep02 na tela final do ep01. **Playlist** pública "ZappSong · histórias em música", com todos os episódios: quem gostou de um continua ouvindo o próximo.
- **[PENDENTE, dono]** Programar o ep02 para quarta, 02/12, às 20h, com o `episodios/ep02/PUBLICACAO.md`.
- **[PENDENTE, Kiro]** Ficha do ep03 na quinta, 26/11, como no `PLANEJAMENTO.md`. Usar os primeiros números do ep01 se já existirem.

## 25/11/2026 · ep03 "E o Paçoca?" começado

- **[DONO]** "analisa sem pressa e vamos para o proximo".
- **[TESTADO]** Ainda não há números: o ep01 sai hoje às 20h. A escolha seguiu a variedade e as referências. Reviso quando o dono mandar a retenção e a taxa de cliques.
- **[DECIDIDO]** **ep03 = "E o Paçoca?"**: um casal se separando hoje, domingo às 14h, resolvendo por mensagem a caixa, a chave, a internet e o cachorro.
  - **Modo C**: a música é o coração dele (voz masculina), e ela não ouve. Os rascunhos dela são o coração dela, e ele não vê;
  - **o final é triste**: ele pergunta "e você?", ela escreve "fica" e apaga, e manda só "cuido.";
  - a tabela do que muda em relação aos dois primeiros está em `episodios/ep03/IDEIAS.md`. Mudam a relação, de quem é a música, a hora (de dia), o final e o som (violão de aço, vassourinha, 96 BPM, "piano ballad" excluído).
- **[TESTADO]** Nenhuma música com o nome "E o Paçoca?". "Quem fica com o pet" é uma dúvida real e comum nas separações (há vários artigos jurídicos sobre isso).
- **[DECIDIDO]** **O dueto (modo D) ficou para depois.** Guias de Suno relatam que, com marcações de voz masculina e feminina, muitas vezes uma voz só canta tudo, e isso não aparece nas capturas da conta. Antes, um teste curto, só se o dono quiser.
- **[DECIDIDO]** **A ideia do Natal (ep05) está guardada:** mãe e filho, "Já jantou?".
- **[DECIDIDO]** **Rosto H02 (Diego):** pele clara com sardas, cabelo castanho-claro liso, barba cheia, 31 anos, no carro, de dia. É bem diferente do Caio (H01). A Júlia segura o celular, então não precisa de rosto.
- **[PENDENTE, dono]** Gerar a música e o rosto do Diego até sábado, 05/12. Mandar os primeiros números do ep01 quando tiver 48 h.

## 25/11/2026 · ep03 "E o Paçoca?" v1 feito

- **[DONO]** Mandou a música (3:17, em duas partes, com o print do corte) e 3 fotos do Diego. "sem pressa, analisa e pode começar".
- **[TESTADO]** `juntar_partes.py`: o corte repetiu 3502 amostras (73 ms), que foram tiradas. O resultado tem 197,560 s, igual ao print. 274 de 281 palavras foram reconhecidas (97%). "Paçoca" foi bem pronunciado. **O BPM foi conferido contra as outras candidatas antes de aceitar** (a regra do ep02): 63 marcou 0,90, e a seguinte, 126, marcou 0,70.
- **[TESTADO]** O H02 (Diego) é a mesma pessoa nas 3 fotos e é bem diferente do Caio.
- **[DECIDIDO]** **Modo C:**
  - a música nasce no "peguei.", com a subida de 1,2 s só no violão. O arquivo do Suno pula para −15 dBFS em 0,15 s, e é a mesma exceção do ep01 v2;
  - cada mensagem prática cai na palavra cantada: "chave", "internet", "ok", "moletom" e "pode deixar";
  - o "digitando…" dele aparece e some três vezes em "apago três vezes", e "e você?" chega em "na quarta eu **mando**";
  - ela escreve "fica" no instante do "fica" cantado e apaga em "antes de escurecer".
- **[TESTADO]** O `conferir_leitura` pegou dois rascunhos encostados no começo e a mensagem do moletom no limite do tempo de leitura. Os dois foram corrigidos. O maior trecho sem mensagem nova caiu de 15,3 s para 10,5 s, com um "digitando…" dele em "boa sorte, rapaz".
- **[TESTADO]** **ep03 v1:** 3:56,9 (o mais longo até agora, porque a música tem 3:17), render em 167 s, −14,0 LUFS, pico real −1,8 dBTP, a música 4 ms atrás do original e sem deriva, nenhum quadro preto e nenhuma imagem parada por mais de 6 s. Só o 1080p, como o dono pediu. O protótipo continua idêntico.
- **[PENDENTE, dono]** Assistir. As thumbnails e o pacote de publicação vêm depois da aprovação.

## 25/11/2026 · ep03 aprovado e pacote de publicação

- **[DONO]** "aprovadaçoooooo, agr as outras coisas".
- **[DECIDIDO]** **Thumbnails do ep03** (`canal/thumbs_ep03.js`), no formato aprovado:
  - **A**: "cancelo a internet dia 10", "ok." e "e o paçoca?" grande;
  - **B**: "SÓ UMA PALAVRA" e ela escrevendo "fica";
  - **C**: o rosto do Diego, "pode deixar." e "e você?".

  Corrigido no caminho: "PALAVRA" ia até a borda (1912 de 1920 px). **Regra nova: nas thumbnails, as mensagens aparecem na mesma ordem do vídeo.** A primeira versão da A e da C juntava mensagens que, no vídeo, não vêm uma depois da outra. As thumbnails do ep01 e do ep02 continuam iguais bit a bit.
- **[DECIDIDO]** **Títulos:**
  1. "E o Paçoca? (o casal se separando por mensagem)" (47);
  2. "Ele veio buscar as coisas. Ela quase pediu pra ele ficar" (56);
  3. "Ele perguntou do cachorro, mas era dela que queria saber" (56).

  A descrição tem a letra exata (conferida por script), sem citar o Suno e sem "fictício". Tags com 289 caracteres. O comentário fixado é sobre o "fica" apagado. Uso de IA = Sim, categoria Música, 46 linhas de legenda.
- **[DECIDIDO]** **Tela final** com "Inscrever-se" e a playlist. Depois de publicar, a tela final do ep02 passa a apontar para o ep03, e a corrente fica ep01 → ep02 → ep03 → playlist.
- **[PENDENTE, dono]** Programar o ep03 para quarta, 09/12, às 20h, com o `episodios/ep03/PUBLICACAO.md`.
- **[PENDENTE, Kiro]** Ficha do ep04 (16/12). Usar os números do ep01 assim que o dono mandar.

## 25/11/2026 · Shorts dos ep01, ep02 e ep03

- **[DONO]** Aprovou a proposta: um Short por episódio, com o trecho mais forte da música (30 a 50 s), vertical 1080×1920, com o mesmo roteiro e a mesma sincronia, terminando antes do desfecho para levar ao vídeo completo. Pediu também as datas dos Shorts. Trabalho na branch `zappsong-shorts`, criada de `origin/zappsong-diagnostico`.
- **[DECIDIDO]** **Como foi feito:** `node motor/render.js <ep> --vertical --versao short_v1` (`motor/vertical.js`). A coluna do celular ocupa a tela (fora das zonas do app: topo e base), o "tocando agora" fica embaixo e, nos últimos 3 s, entra a cartela "Vídeo completo no canal". O áudio é cortado do master do longo, com fade de entrada de 0,25 s e de saída de 1,2 s, e o ganho é refeito para −14 LUFS no trecho. Sem a flag, o render dos longos é o mesmo de antes. Nos episódios só foram acrescentados `conversa` e `energia` ao `module.exports`.
- **[DECIDIDO]** **Trechos** (`episodios/shorts.json`, tempos de música):
  - **ep01**, 28,0 a 69,0 s (41,0 s): de "Escrevo oi, apago o oi" até o fim do 1º refrão. O gancho é ele escrever e apagar, e a frase mais forte é "E eu ainda sou um pouco seu". Para antes do envio e da resposta dela;
  - **ep02**, 16,8 a 50,5 s (33,7 s): de "Você me liga pra contar das outras" até o fim do 1º "Vai de azul". Tem o "azul ou preta?" e o áudio dela começando. Para antes do "eu te amo";
  - **ep03**, 33,4 a 74,0 s (40,6 s): da caixa do correio ao 1º refrão. Tem o "ok.", o "e o paçoca?" e o "fica". Para antes do moletom, do "e você?" e do "cuido.".
- **[TESTADO]** Medido nos mp4: os três em 1080×1920, 30 qps; ep01 41,0 s, ep02 33,7 s, ep03 40,6 s; −14,0 LUFS nos três; pico real −2,0, −2,4 e −1,9 dBTP; nenhum quadro preto e nenhuma imagem parada por mais de 6 s. Os quadros de 30, 90 e 150 s dos três longos ficaram iguais bit a bit (sha256) antes e depois da mudança, e `entregas/ep01/ep01_v3.mp4`, `ep02_v2.mp4`, `ep03_v1.mp4` e o protótipo não foram tocados.
- **[DECIDIDO]** **Datas** (horário de Brasília): Short do ep01 na sexta, 27/11, do ep02 na sexta, 04/12 e do ep03 na sexta, 11/12, sempre às 18h, dois dias depois de cada longo (25/11, 02/12 e 09/12, às 20h). Títulos, descrições, tags e comentários fixados em `shorts/PUBLICACAO.md`: sem "fake", sem citar o Suno, "Uso de IA" = Sim.
- **[PENDENTE, dono]** Assistir aos Shorts, programar nas datas acima e colar o link do vídeo longo no comentário fixado depois de publicar.

## 25/11/2026 · Shorts v2 (fora dos botões do app) e miniaturas dos Shorts

- **[DONO]** Mandou prints do app do YouTube no celular (tela 1152×2048; o vídeo ocupa x 37–1114 e y 0–1910, quase 1:1 com 1080×1920). No v1, três coisas ficavam embaixo dos botões do app:
  - o cabeçalho da conversa (nome e "online"/"visto por último"/"digitando…", que fazem parte da história) ficava embaixo da 2ª linha de botões do topo;
  - as mensagens da direita e o botão de enviar ficavam embaixo da coluna de botões;
  - a cartela "Vídeo completo no canal" ficava embaixo do @canal e do título.

  Pediu também uma miniatura para cada Short.
- **[TESTADO]** **Medidas das zonas do app**, no quadro 1080×1920:
  - topo: a barra do app em y 75–170 e, às vezes, a 2ª linha ("Inscrições", "Live", "Trends") em y 195–315;
  - direita: os botões em x 950–1080, de y 1080 até o fim;
  - base: avatar, @canal e "Inscrever-se" em y 1700–1800, o título em y 1815–1875 e a barra de progresso em y 1905–1920.
- **[DECIDIDO]** **Layout do short_v2** (`motor/vertical.js`, `LAYOUTS.short_v2`):

  | | v1 | v2 |
  |---|---|---|
  | coluna da conversa | x 30–1050, y 190–1500 | x 30–944, y 360–1430 |
  | cabeçalho (nome e status) | y 190–358 | y 360–528 |
  | ponta das mensagens da direita | até x 1032 | até x 926 |
  | botão de enviar | até x 1020 | até x 914 |
  | "tocando agora" | x 340, y 1590–1706 | x 40, y 1530–1646 |
  | logo ZappSong | no topo (y ≈ 70–115, embaixo da barra do app) | ao lado do "tocando agora" (x 511–810, y ≈ 1560–1620) |
  | cartela final | x 60–1020, y 1570–1740 | x 40–920, y 1494–1660 |

  - A coluna foi estreitada inteira, de cima a baixo, e não só embaixo: a tela da conversa continua um retângulo só. O texto das mensagens ficou no mesmo tamanho (42 px). As frases longas quebram um pouco antes.
  - A coluna ficou 240 px mais baixa. Ela perdeu altura no espaço vazio que havia entre o cabeçalho e as primeiras mensagens: a lista gruda no fim, então o que se lê não mudou. No ep02 e no ep03, uma mensagem antiga a mais sai por cima.
  - **A logo saiu do topo.** No topo, ela ficaria sempre embaixo da barra do app, e entre a 2ª linha (y 315) e o cabeçalho (y 360) não cabe. Ela foi para o lado do "tocando agora", que é um lugar livre e à vista, e some junto com ele quando entra a cartela (a cartela tem a própria logo).
  - O v1 continua com o layout dele (`LAYOUTS.short_v1`): `--versao short_v1` refaz quadros iguais bit a bit aos do v1 (conferido em 3 quadros do ep01).
- **[DECIDIDO]** **O início do ep01 ficou como estava** (`musica_de` 28,0 s). O primeiro "nada se mexe" não vem do corte:
  - o "oi" é escrito de 0,1 a 0,9 s, junto com o "Escrevo 'oi'" cantado (a linha vai de 28,09 a 30,60 s da música), e é apagado em 1,7 s;
  - a parada vai de 1,7 a 3,8 s, quando começa "eu sei que é tarde";
  - depois de 28,0 s, o único lugar entre frases é de 30,60 a 31,80 s. Começar ali tiraria o "Escrevo 'oi', apago o 'oi'", que é o gancho escolhido para esse Short (a letra diz o que a tela faz). Seria trocar 2 s de pausa pela melhor imagem do começo.
- **[TESTADO]** **Os três short_v2** (`entregas/<ep>/<ep>_short_v2.mp4`, medido nos mp4):

  | Short | duração | som | pico real |
  |---|---|---|---|
  | ep01 | 41,0 s | −14,0 LUFS | −2,0 dBTP |
  | ep02 | 33,7 s | −14,0 LUFS | −2,4 dBTP |
  | ep03 | 40,6 s | −14,0 LUFS | −1,9 dBTP |

  - Todos em 1080×1920, 30 qps. O som é o mesmo do v1.
  - Quadro preto só dentro dos fades: os primeiros 0,1 s e, no ep01, os últimos 0,07 s.
  - Nenhuma imagem parada por mais de 6 s com o `freezedetect` padrão. Com uma tolerância mais frouxa (n=0,003), o v2 tem 1 trecho de pouco mais de 6 s por episódio (ep01 e ep02; ep03 nenhum), contra 4, 2 e 2 trechos no v1, porque a conversa sobe menos.
  - As entregas e os quadros dos longos não mudaram: o mesmo trecho, o mesmo roteiro, a mesma sincronia e o mesmo fim.
- **[TESTADO]** **Conferência das zonas** (`testes/conferir_zonas_short.js`). O script desenha todos os quadros sem o fundo e conta os pixels claros fora dos limites com folga: acima de y 340, à direita de x 930 a partir de y 1060 e abaixo de y 1680.
  - Resultado: 0 quadros nos três short_v2 (1230, 1011 e 1218 quadros conferidos).
  - No v1, o mesmo teste acusa 122 de 123 quadros no topo e na direita.
  - As folhas `shorts/conferencia/<ep>_short_v2_zonas.jpg` têm um quadro a cada 3 s, mais um com a cartela, e mostram as zonas em vermelho. Conferidas olhando: nada da história fica embaixo do vermelho em nenhum quadro, nem nos últimos 3 s. A folha do v1 (`ep01_short_v1_zonas.jpg`) ficou para comparar.
- **[TESTADO]** **Os longos não mudaram.** Os quadros 30, 90 e 150 s do ep01, do ep02 e do ep03, renderizados agora, têm o mesmo sha256 dos de antes dos Shorts (9 de 9). As entregas dos longos não foram regravadas.
- **[DECIDIDO]** **Miniaturas dos Shorts** (`canal/thumbs_shorts.js`, `canal/<ep>_short_thumb_2160x3840.jpg`). Seguem o formato aprovado dos longos: a tela da conversa com o contato e uma frase grande. Só entra o que aparece dentro do Short, na ordem do vídeo:
  - **ep01 · "ELA ESTÁ ONLINE"**: "desculpa", "tá.", a Marina online e o texto longo que ele escreve no 1º refrão, antes de apagar;
  - **ep02 · "ELA MANDOU UMA MÚSICA"**: "fiz uma coisa.", "escuta até o fim, sem responder no meio. por favor", o áudio tocando (0:48) e ele começando "bia, eu";
  - **ep03 · "ELA NÃO MANDOU"**: "ok.", "e o paçoca?" e ela escrevendo "ele chora na porta. eu também" (ela apaga dentro do Short). Não aparecem o "fica" apagado, o "e você?" nem o "cuido.".

  As frases não repetem os títulos dos Shorts e não usam "fake". O texto importante fica entre y 250 e 1430 de 1920 (13% a 74%), com pelo menos 70 px de margem. O script confere margem, sobreposição e zona, e o resultado deu "ok" nos três. Conferidas olhando, também em 180×320 e na prateleira com o título por cima (`canal/previa/shorts_thumbs_prateleira.jpg`). Corrigido no caminho: a quebra automática deixava "eu" sozinho no fim da linha do campo, e agora as linhas são quebradas à mão.
- **[DECIDIDO]** `shorts/PUBLICACAO.md` aponta para o short_v2 e ganhou a seção da miniatura. O v1 não deve ser subido.
- **[PENDENTE, dono]** Se o Short do ep01 (v1) já foi enviado como privado: excluir esse rascunho privado no Studio (não dá para trocar o arquivo) e subir o `ep01_short_v2.mp4` com a miniatura. Uso de IA = Sim.

## 25/11/2026 · descrições sem hashtags

- **[DONO]** Gostou dos títulos, das descrições e das miniaturas dos Shorts. Não gostou das hashtags no fim das descrições ("já tem o campo tags pra isso, que fica oculto"). Pediu a análise e depois confirmou: "pode nos dois" (Shorts e longos).
- **[TESTADO]** Pela Ajuda do YouTube, as tags (campo oculto) "têm papel mínimo na descoberta" (support.google.com/youtube/answer/146402). As hashtags ficam visíveis e levam a uma página com todos os vídeos que usam a mesma hashtag (support.google.com/youtube/answer/6390658). Vídeo vertical de até 3 min vira Short sozinho, então `#Shorts` não é preciso. `#musica` e `#musicatriste` têm milhões de vídeos, e um canal pequeno não aparece nessas páginas.
- **[DECIDIDO]** As hashtags saíram das 6 descrições: os 3 Shorts (`shorts/PUBLICACAO.md`) e os 3 longos (`episodios/ep01..ep03/PUBLICACAO.md`). Nada mais mudou nos textos, nas tags nem nos comentários. **Regra: as descrições do ZappSong não levam hashtags.** As palavras-chave vão no campo Tags.
- **[PENDENTE, dono]** O ep01 já está publicado: no Studio, abrir o vídeo → Detalhes → apagar a última linha da descrição (`#musica #musicatriste #conversa`) → Salvar. O ep02 e o ep03 estão programados: fazer o mesmo antes de 02/12 e 09/12 (as linhas são `#musica #declaracao #melhoramigo` e `#musica #musicatriste #termino`). Editar a descrição não muda o vídeo nem a data.

## 25/11/2026 · legendas dos Shorts

- **[DONO]** Achou as legendas dos longos, mas não as dos Shorts, e pediu os arquivos para baixar.
- **[DECIDIDO]** `testes/legendas_short.py` corta a legenda aprovada de cada longo na janela do Short (`episodios/shorts.json`), a partir de MUS + musica_de (34,55 s, 38,20 s e 49,50 s), o mesmo ponto do corte do áudio. Nada termina no último 0,5 s (o escurecimento). Saem `entregas/epNN/epNN_short_legendas_letra.srt`: 12, 12 e 11 linhas.
- **[TESTADO]** A 1ª linha do ep01 ("Escrevo "oi", apago o "oi"") começa em 0,09 s, igual ao canto (28,09 s da música). Todas terminam antes de 38,8 s. A última de cada Short é a última frase cantada do trecho.
## 27/11/2026 · Analytics do canal antigo e do ep01

- **[DONO]** Contou a linha do tempo: os 3 vídeos antigos foram feitos num dia só e agendados com os Shorts, e depois o canal ficou abandonado. Em **21/11** ele deixou tudo privado, em **25/11** publicou o ep01, em **26/11 apagou de vez o conteúdo antigo** e em **27/11** viu um movimento no histórico. Pediu uma análise imparcial, sem mudar a estratégia. Mandou o export de 7 dias e 4 prints (106 a 109).
- **[FATO]** **Os vídeos antigos não existem mais.** Isso substitui o "nunca apagar" de 24/11, e a regra do steering foi atualizada para dizer o que aconteceu.
- **[FATO]** Material guardado em `analytics/2026-11-27/`. Os 3 CSVs são o export de **7 dias** (sem série diária). Os de 365, 90 e 28 dias não chegaram.
- **[TESTADO]** A leitura completa está em `ANALYTICS.md`. O principal:
  - o painel e o modo avançado batem, e a diferença é o filtro (Vídeos × todo o conteúdo);
  - "ligado ao ep01" é o total com o conteúdo apagado, mais a única linha que sobrou. O ep01 tem 1 visualização e 0 impressões;
  - o total de 365 dias (1.197) é a soma das visualizações públicas antigas (1.196) mais a 1 do ep01, e 92% veio dos Shorts. Em 28 dias, os Shorts fizeram 3 visualizações;
  - **11 das 19 visualizações dos 28 dias caíram em 21/11, o dia da privatização**, 9 delas pela página do canal e com 2:56 de média;
  - fora esse dia, houve cerca de 1 visualização a cada 3 dias, quase só pela pesquisa e curta (0:45). A página inicial e os sugeridos deram 4 impressões em 28 dias.
- **[HIPÓTESE]** O pico de 21/11 foi a visita do próprio dono (falta ele confirmar). Os dados não mostram um vídeo antigo encontrando público. Mostram também que ainda não havia dado para julgar o formato.
- **[DECIDIDO]** Nada muda na estratégia, na identidade, no calendário, na estrutura nem na produção. Entraram no steering regras de leitura: não julgar um episódio antes de 28 dias e de umas 500 impressões, e não propor privatizar ou apagar um vídeo em avaliação.
- **[PENDENTE, dono]** Responder as 3 perguntas do fim de `ANALYTICS.md`. A primeira é se ele assistiu aos vídeos antigos em 21/11.

## 27/11/2026 · ep04, a ficha do Suno

- **[DONO]** "esquece tudo isso lembra so do que ta no canal agr e vamos para o video 4". O canal antigo e a análise dele saem das decisões (regra no steering). O `ANALYTICS.md` fica guardado, sem uso.
- **[DECIDIDO]** **ep04 = "O guarda-chuva tá comigo"**: o primeiro encontro, modo B (a música é o que a Carol pensa), voz feminina e o primeiro final feliz e engraçado do canal. Às 18h52, depois de um temporal, ela não sabe se manda mensagem primeiro, e os dois mandam "chegou bem?" no mesmo segundo. A tabela do que muda e o porquê estão em `episodios/ep04/IDEIAS.md`.
- **[TESTADO]** **"Chegou bem?" foi descartado como nome:** já existe uma música com esse nome e o mesmo tema (Davi Shamá). Não achei nenhuma música chamada "O guarda-chuva tá comigo".
- **[DECIDIDO]** **A primeira música alegre:** pop animado com guitarra limpa, baixo saltado e palmas, 104 BPM pedido. As três primeiras saíram mais lentas que o pedido, então o estilo diz "upbeat" e "slow ballad" e "sad" entram em Excluir estilos. A ficha está em `musicas/ep04/`.
- **[DECIDIDO]** Elenco: Carol segura o celular (sem rosto), e Gabriel é o contato, com o rosto **H03** (receita em `referencias/personagens/README.md`). Mudam a pele, o cabelo, a barba e a idade em relação ao Diego.
- **[PENDENTE, dono]** Gerar a música, baixar só a escolhida, gerar o rosto H03 e mandar tudo na `zappsong-proposta`.

## 27/11/2026 · ep04 v1

- **[DONO]** Mandou a música (2:34, em duas partes, com o print do corte) e 2 fotos do Gabriel. "te enviei, pode começar". Desta vez os arquivos vieram na `zappsong-diagnostico`.
- **[TESTADO]** `juntar_partes.py`: o corte repetiu 2668 amostras (55,6 ms), que foram tiradas. O resultado tem 154,400 s, igual ao print.
- **[TESTADO]** **A música saiu alegre, como a ficha pedia.**
  - **Andamento:** 106 BPM, conferido contra as outras candidatas. 53 BPM marcou mais (2,40 contra 2,06), mas é a metade: as linhas cabem uma por compasso a 106, cantadas a umas 4,5 sílabas por segundo, e 212 (1,66) são as colcheias.
  - **Sem introdução:** a voz entra aos 0,7 s.
  - **Letra:** cantada igual à ficha. O "kkk" saiu "cacacá".
- **[TESTADO]** O Whisper não achou o "Um, dois, três", que é a âncora principal do vídeo.
  - Uma 2ª passada só no trecho achou "Um" em 80,40, "dois" em 81,06 e "três" em 82,76 s. Esses tempos caem em cima das batidas 80,49, 81,06 e 82,76.
  - Os 7 tempos foram gravados no `musica.json`, marcados com a fonte. O resultado é 339 de 340 palavras com tempo.
- **[TESTADO]** O H03 (Gabriel) é a mesma pessoa nas 2 fotos e é bem diferente do Diego. A foto de frente virou o perfil (`episodios/ep04/gabriel_perfil.jpg`).
- **[DECIDIDO]** **Sem a subida de 1,2 s:**
  - a exceção do ep01 e do ep03 comeria a primeira palavra, porque a voz entra aos 0,7 s;
  - a música nasce no instante em que a Carol apaga o primeiro "chegou bem?", aos 0:07,9;
  - leva só um anti-estalo de 50 ms.
- **[DECIDIDO]** **Modo B, como na ficha:**
  - "adorei hoje", "foi legal" e "kkk" aparecem e somem na palavra cantada;
  - no 1º refrão ela escreve "o guarda-chuva tá comigo, se quiser buscar" e apaga em "a desculpa";
  - o "digitando…" dele aparece e some em "Digitando, parou, voltou de novo";
  - o relógio vira o minuto em "quarenta segundos";
  - **no "três", os dois mandam "chegou bem?"**;
  - na ponte, "vc me deixou NA PORTA" cai em "porta";
  - no último refrão ela manda "adorei hoje" e a frase do título;
  - no fim vem "não leva.".
- **[TESTADO]** O `conferir_leitura` pegou 6 erros na primeira versão e todos foram corrigidos:
  - dois rascunhos encostados;
  - mensagens dele trocadas cedo demais;
  - o "adorei hoje" completo só 0,5 s;
  - duas mensagens dela com pouco tempo no campo.

  O maior trecho sem nada novo na conversa tem 9,4 s.
- **[DECIDIDO]** **Motor:** o cartão "tocando agora" ganhou a opção `largura`, porque o título deste episódio passava da borda. O padrão continua 400, então o ep01, o ep02 e o ep03 não mudam, e o protótipo continua idêntico byte a byte (`99eab352…`).
- **[TESTADO]** **ep04 v1:** 3:03,5, render em 140 s, −14,0 LUFS, pico real −1,9 dBTP, a música 4 ms atrás do original e sem deriva, nenhum quadro preto e nenhuma imagem parada por mais de 6 s. Só o 1080p. A entrega está em `entregas/ep04/`, com as legendas da letra (52 linhas).
- **[PENDENTE, dono]** Assistir. As thumbnails e o pacote de publicação vêm depois da aprovação.

## 27/11/2026 · ep04 aprovado e pacote de publicação

- **[DONO]** "ta aprovado".
- **[DECIDIDO]** **Thumbnails do ep04** (`canal/thumbs_ep04.js`), no formato aprovado:
  - **A**: os dois "chegou bem?" no mesmo minuto e o "kkkkkkkk" dele;
  - **B**: "MANDO PRIMEIRO?" e ela escrevendo "adorei hoje";
  - **C**: o Gabriel rindo, "vc me deixou NA PORTA" e "cheguei, aliás. ensopado".

  As mensagens seguem a ordem do vídeo, e o "não leva." ficou de fora porque é o final. Na primeira versão da C, a mensagem dele estava partida em dois balões, que no vídeo é um só; foi corrigido. As thumbnails do ep01 ao ep03 não mudaram.
- **[DECIDIDO]** **Títulos:**
  1. "O guarda-chuva tá comigo (depois do primeiro encontro)" (54);
  2. "Ela apagou "adorei hoje" duas vezes antes de mandar" (51);
  3. "Ele deixou ela na porta e perguntou se ela chegou bem" (53).

  O 2 trocou "Depois do primeiro encontro, quem manda mensagem primeiro?", que repetia o "PRIMEIRO?" da thumbnail B. A descrição tem a letra exata (52 linhas, conferida por script), sem citar o Suno e sem "fictício". Tags com 278 caracteres. Uso de IA = Sim, categoria Música, 52 linhas de legenda.
- **[DECIDIDO]** **Tela final** de 2:56,3 a 3:03,5, com "Inscrever-se" e a playlist. Depois de publicar, a tela final do ep03 troca a playlist pelo ep04, e a corrente fica ep01 → ep02 → ep03 → ep04 → playlist.
- **[PENDENTE, dono]** Programar o ep04 para quarta, 16/12, às 20h, com o `episodios/ep04/PUBLICACAO.md`.
- **[PENDENTE, Kiro]** Ficha do ep05, o especial de Natal (23/12): mãe e filho, "Já jantou?".

- **[DONO]** "nos proximo quero que mande alem dos trem que vc me mando isso ai viu tmb". **Regra nova (steering):** no pacote de publicação, a descrição inteira vai colada na resposta do chat, além dos links.
- **[DONO]** "nao chat vc entendeu errado so o link da descricao ja ta bom". A regra foi corrigida: a descrição vai num `DESCRICAO.txt` próprio, e a resposta leva só o link.

## 27/11/2026 · ep05, especial de Natal, a ficha do Suno

- **[DONO]** "agora vamos para o proximo".
- **[DECIDIDO]** **ep05 = "Já jantou?"** (a ideia guardada desde o ep03): mãe e filho, modo C (a música é tudo o que ele não conta), voz masculina jovem, na noite de 24/12. Ele mente "já, mãe" todo dia, e a música e a tela seguem a mentira. No último refrão ele finalmente manda "não jantei, mãe. tô com saudade". Depois da música, ela responde "eu sei." e "abre a porta.": ela veio com a ceia. É a primeira história sem romance. A tabela do que muda e o porquê estão em `episodios/ep05/IDEIAS.md`.
- **[TESTADO]** Não achei nenhuma música brasileira chamada "Já jantou?". A frase aparece, em chinês, numa letra do Jackson Wang, com outra história.
- **[DECIDIDO]** **Som:** MPB com violão, sanfona suave e celesta, 88 BPM pedido. "forró", "sertanejo" e "piseiro" vão em Excluir estilos, para a sanfona não puxar para dança, e "children choir" e "jingle bells" evitam o Natal de propaganda. A ficha está em `musicas/ep05/`.
- **[DECIDIDO]** Elenco: o filho segura o celular, sem rosto e sem nome. A mãe é o contato "Mãe ❤️", com o rosto **M04** (receita em `referencias/personagens/README.md`). Em relação ao Gabriel, mudam o gênero, a idade, o cabelo, os óculos e o lugar.
- **[PENDENTE, dono]** Gerar a música, baixar só a escolhida, gerar o rosto M04 e mandar tudo.

## 28/11/2026 · ep05 v1 (especial de Natal)

- **[DONO]** Perguntou se a Kiro faz o rosto. **[FATO]** Não: aqui não há ferramenta que gere foto realista. Ele preferiu criar: "deixa eu mesmo crio". Mandou a música (3:22, em duas partes, com o print do corte) e 2 fotos da mãe, que batem com a receita (fios grisalhos, óculos vermelhos, pérola, presilha, blusa de florzinha, cozinha).
- **[TESTADO]** `juntar_partes.py`: 1130 amostras (23,5 ms) repetidas no corte, tiradas. O resultado tem 202,400 s, igual ao print.
- **[TESTADO]** **O BPM pegou a regra de novo:** o 1º cálculo deu 91,2 BPM. Medindo as candidatas, 68,4 marcou 1,26, contra 0,47 do 91,2. As linhas cantadas vêm a cada 3,5 s, que é um compasso a 68,5 e não fecha a 91. A análise foi refeita com `--bpm 60-75`. 276 de 278 palavras com tempo.
- **[DECIDIDO]** **Com a subida de 1,2 s:** o arquivo do Suno pula para −13 dBFS em 0,2 s e tem 10,5 s de violão antes da voz. É a exceção do ep01 e do ep03. A música nasce no "já jantou? ❤️" de hoje, aos 0:09,5.
- **[DECIDIDO]** **Modo C:**
  - na introdução ele escreve "ainda não" e apaga;
  - "já mãe" em "Eu respondo 'já, mãe'", e "miojo" escrito, apagado e trocado por "lasanha" na palavra;
  - "fiz o pavê que vc gosta" em "volta pra casa", e "não jantei" escrito e apagado em "guardo a fome";
  - "bastante" em "muito trabalho", "mãe a verdade é que" apagado em "sem nada", e a tia e o pai na palavra;
  - as pistas: "guardei um prato pra vc", "o sinal aqui tá ruim filho" em "Ela pega a estrada", e ela fica offline;
  - na ponte o relógio pula para 21:19 em "sumiu do online faz uma hora", e ele manda "mãe?" e "já jantou? ❤️" (agora quem pergunta é ele);
  - a verdade é escrita em "Não, mãe" e enviada no "não" de "Então eu digo 'não'";
  - ela volta e lê tudo no último "Já jantou?". Depois da música: "eu sei.", "abre a porta.", "trouxe a ceia 🎄", "MÃE???" e "e põe uma camisa, menino".
- **[TESTADO]** O `conferir_leitura` pegou 5 erros e todos foram corrigidos. Três trechos sem nada novo passavam de 12 s (até 17,7 s) e ganharam o "digitando…" dela, o pavê e um rascunho dele. O maior agora tem 9,0 s.
- **[TESTADO]** **ep05 v1:** 3:56,6, render em 161 s, −14,0 LUFS, pico real −1,8 dBTP, a música 4 ms atrás do original e sem deriva, nenhum quadro preto e nenhuma imagem parada por mais de 6 s. Só o 1080p. A entrega está em `entregas/ep05/`, com as legendas da letra. O protótipo continua idêntico.
- **[PENDENTE, dono]** Assistir. As thumbnails e o pacote de publicação vêm depois da aprovação.

## 28/11/2026 · ep05 aprovado e pacote de publicação

- **[DONO]** "ta aprovado".
- **[DECIDIDO]** **Thumbnails do ep05** (`canal/thumbs_ep05.js`), no formato aprovado:
  - **A**: "já jantou? ❤️" e "já mãe" de ontem, e o de hoje sem resposta;
  - **B**: "PELA PRIMEIRA VEZ" e ele escrevendo "não jantei, mãe.";
  - **C**: a mãe na cozinha, "já jantou? ❤️" e "já mãe".

  A surpresa do fim fica fora. Na primeira versão, a A tinha três dias e os balões ficavam pequenos no feed; ficou com dois, maiores.
- **[DECIDIDO]** **Títulos:**
  1. "Já jantou? (a mãe na noite de Natal)" (36);
  2. "Todo dia ela pergunta se ele jantou. Todo dia ele mente" (55);
  3. "No Natal, ele finalmente contou a verdade pra mãe" (49).

  A descrição está em `episodios/ep05/DESCRICAO.txt` (regra nova), com a letra exata (46 linhas, conferida por script), sem citar o Suno e sem "fictício". Tags com 261 caracteres. Uso de IA = Sim, categoria Música, 46 linhas de legenda.
- **[DECIDIDO]** **Tela final** de 3:49,4 a 3:56,6, com "Inscrever-se" e a playlist. Depois de publicar, a tela final do ep04 troca a playlist pelo ep05.
- **[PENDENTE, dono]** Programar o ep05 para quarta, 23/12, às 20h, com o `episodios/ep05/PUBLICACAO.md`.
- **[PENDENTE, Kiro]** Ficha do ep06, o especial da virada (30/12). Não pode ser outro "ex à meia-noite".

## 29/11/2026 · primeira análise de desempenho dos Shorts (referência)

- **[DONO]** Mandou 14 prints do Studio do Short do ep01 e uma análise em PDF (`analise do youtube studio do shorts/`). Pediu que isso vire a referência de desempenho dos Shorts, separada dos longos e usada como contexto para eles. Não quer conclusões sobre os longos ainda. Quer recomendações tiradas dos dados de cada vídeo e a comparação de cada Short novo com essa referência.
- **[DECIDIDO]** A pasta nova é `desempenho/`, com `shorts/` e `longos/` separados. O método está em `desempenho/README.md`. A referência viva é `desempenho/shorts/REFERENCIA.md` (v1), o histórico fica em `desempenho/shorts/HISTORICO.csv`, e a análise do ep01 em `desempenho/shorts/ep01_short/`, com os prints e o PDF. A regra também foi para o steering.
- **[DECIDIDO]** Duas ferramentas novas:
  - `testes/curva_retencao_print.py` lê a curva de retenção do print, porque o Studio não a exporta. Conferida contra os 5 pontos do PDF, deu no máximo 0,5 ponto de erro;
  - `testes/ritmo_short.py` junta, segundo a segundo, a curva com o que muda na tela, com os acontecimentos do roteiro e com a letra.
- **[TESTADO]** O principal do ep01 (~31 h, 355 pessoas, 54,3 % continuaram):
  - com a tela parada, a perda foi de **5,9 % por segundo**; com a tela mudando, de **3,1 %** (de 10 s até 3 s antes do fim);
  - a escrita da mensagem longa (16–26 s) teve a menor perda (2,8 % por segundo);
  - os 7 s parados (9–16 s) e os 6 s parados (27–34 s) perderam o dobro disso;
  - a cartela final perdeu 22 % por segundo;
  - **o primeiro quadro do Short é preto**, por causa dos 0,3 s de escurecimento.
- **[TESTADO]** O PDF disse "gancho forte", e isso não se confirma. 45,7 % passaram para o próximo vídeo no início, abaixo dos 60 % de um estudo de fora com 3,3 bilhões de visualizações. O "desfecho esticado" do PDF, na verdade, é a mensagem parada e a cartela, porque o Short não tem desfecho. A tabela do que se confirma está na `ANALISE.md` §5.
- **[TESTADO]** `ritmo_short.py` antes de publicar:
  - **ep02:** 71 % dos segundos sem nada novo e um trecho de 7 s parado;
  - **ep03:** 54 % sem nada novo e 6 s parado.

  Os dois também começam com o quadro preto.
- **[PROPOSTA]** Para o ep04 em diante:
  - quadro 0 aceso;
  - nenhum trecho de mais de 3 s sem nada novo;
  - testes T1 a T5 (`REFERENCIA.md` §4): loop no lugar da cartela, pergunta no comentário fixado, "digitando…" sozinho, abertura mais legível e duração de ~30 a 35 s.
- **[PENDENTE, dono]**
  - O comentário fixado e o "Vídeo relacionado" do Short do ep01 foram publicados?
  - Os Shorts do ep02 e do ep03 já foram enviados ou programados?

## 29/11/2026 · Shorts do ep04 e do ep05 (short_v3, em loop)

- **[DONO]** Pediu os Shorts do ep04 e do ep05 com o que a referência de desempenho propôs (P1, P2, T1, T2, T4 e T5), sem mudar nada dos Shorts do ep01 ao ep03 nem dos longos. Datas: ep04 na sexta, 18/12, às 18h; ep05 na **quinta, 24/12, às 18h**. Contou que o Short do ep01 ficou **sem comentário fixado** (o comentário só pode ser publicado depois que o vídeo sai).
- **[DECIDIDO]** **Modo novo `short_v3`** (`motor/vertical.js`, `LAYOUTS.short_v3`): o mesmo layout do v2 (as mesmas zonas do app), em loop:
  - sem o escurecimento do começo: o quadro 0 já mostra a conversa acesa, com o "tocando agora" e a logo;
  - sem a cartela e sem escurecer no fim. O link para o longo fica no "Vídeo relacionado" e no comentário;
  - áudio com fade de entrada de 20 ms e de saída de 150 ms (no v1 e no v2: 0,25 s e 1,2 s);
  - a janela tem um número inteiro de compassos, para o ritmo seguir no recomeço.

  O v1 e o v2 não mudaram. No ep04 e no ep05, só foram acrescentados `conversa` e `energia` ao `module.exports`, como no ep01 ao ep03.
- **[DECIDIDO]** **As janelas** (`episodios/shorts.json`). Medi, quadro a quadro, o que muda na coluna da conversa nos dois longos inteiros e comparei todas as janelas entre frases cantadas, de 20 a 40 s, antes do desfecho. Não inventei nenhum acontecimento: o Short é o mesmo roteiro do longo.
  - **ep04, de 21,06 a 48,23 s da música** (0:28,96 a 0:56,13 do longo), 27,2 s, 48 batidas (12 compassos):
    - começa com ela escrevendo "obrigada pelo guarda-chuva", em "Com o celular na mão";
    - tem o "adorei hoje" trocado por "foi legal kkk" e apagado, cada um na palavra cantada;
    - no refrão, ela escreve devagar "o guarda-chuva tá comigo, se quiser buscar" (o M2);
    - termina com o rascunho no campo, no fim do 2º "O guarda-chuva tá comigo";
    - ela não manda nenhuma mensagem, então a lista é a mesma no começo e no fim.
  - **Por que 27,2 s e não 30:** logo depois, o rascunho fica parado 7,6 s (45,5 a 53,2 s da música) e, antes, o campo fica vazio até 20,3 s. Esticar para 29,0 s dá 4 s parado. Começar em 18,6 s dá 29,2 s, mas o 1º segundo fica sem nada (contra o T4). Fiquei com o P2 e o T4, e o T5 ficou 2,8 s abaixo.
  - **ep05, de 63,88 a 98,916 s da música** (1:13,38 a 1:48,42 do longo), 35,0 s, 10 compassos:
    - começa com "não jantei" no campo, apagado em "E guardo a fome";
    - tem "tá trabalhando muito?" / "bastante";
    - tem "mãe a verdade é que", escrito devagar em "A verdade é que a passagem tá cara" e apagado em "sem nada" (o M2);
    - termina com a tia, o pai e "guardei um prato pra vc", no fim de "E a mãe guarda um prato no forno pra mim".
  - Os dois param antes do desfecho: no ep04, antes do "chegou bem?" dos dois, do "adorei hoje" enviado e do "não leva."; no ep05, antes de ela sumir do online, da verdade enviada e do "eu sei. abre a porta.".
- **[TESTADO]** **Medido nos mp4** (`entregas/<ep>/<ep>_short_v3_conferencia.txt`):

  | Short | duração | som | pico real | sem nada novo | maior trecho | zonas |
  |---|---|---|---|---|---|---|
  | ep04 | 27,17 s (815 quadros) | −14,0 LUFS | −2,0 dBTP | 9 de 28 s (32 %) | 3 s | 0 de 815 quadros |
  | ep05 | 35,03 s (1051 quadros) | −14,0 LUFS | −2,0 dBTP | 13 de 36 s (36 %) | 3 s | 0 de 1051 quadros |

  - Os dois em 1080×1920, 30 qps.
  - Nenhum quadro preto (blackdetect: 0). O quadro 0 tem a mesma luz do resto (luma média 28,5 e 29,0).
  - Nenhuma imagem parada por mais de 6 s (freezedetect padrão).
  - Para comparar, na mesma medida: ep01 44 % e 7 s, ep02 71 % e 7 s, ep03 54 % e 6 s.
- **[TESTADO]** **O loop** (último quadro × quadro 0, pixels com diferença acima de 20 de 255):
  - **ep04:** 0,52 % da coluna da conversa e 2,52 % do quadro. A lista, o cabeçalho ("visto por último hoje às 18:52") e o relógio (18:52) são os mesmos. Mudam o campo ("o guarda-chuva tá comigo" × "obriga"), o tempo do player (0:48 × 0:21) e o fundo animado. O áudio termina no 2º tempo do compasso, 0,4 s depois de "comigo", e volta no mesmo tempo do compasso, 40 ms antes de "Com";
  - **ep05:** 33,5 % da conversa e 21,7 % do quadro. O cabeçalho ("Mãe ❤ online") e o relógio (20:01) são os mesmos. A lista subiu com as 5 mensagens do trecho, e o campo passa de vazio para "não jantei". Toda janela do longo com ação acumula mensagens, e chegar mais perto exigiria inventar. O áudio termina 0,7 s depois de "pra mim", 0,1 s antes do compasso, e volta no "E" de "E guardo", na mesma posição do compasso.
- **[TESTADO]** **O que não podia mudar não mudou** (sha256):
  - os quadros 30, 90 e 150 s do ep01 ao ep05 longos, antes e depois: 15 de 15 iguais;
  - 3 quadros de cada `short_v1` e `short_v2` do ep01 ao ep03: 18 de 18 iguais. A cadeia de áudio do v1 e do v2 gera o mesmo texto de filtro de antes;
  - as miniaturas dos Shorts do ep01 ao ep03 e a prateleira `canal/previa/shorts_thumbs_prateleira.jpg`: iguais;
  - as legendas dos Shorts do ep01 ao ep03, refeitas com o script novo: iguais;
  - o `ritmo_antes_de_publicar.md` do ep02 e do ep03, refeito: igual;
  - nenhum mp4 entregue antes foi regravado.
- **[DECIDIDO]** **Ferramentas:**
  - `legendas_short.py` não corta o último meio segundo no modo loop: 12 linhas no ep04 e 9 no ep05;
  - `conferir_zonas_short.js` põe o quadro 0 e o último na folha do v3;
  - o `ritmo_short.py` não precisou mudar, porque a coluna do v3 é a do v2.
- **[DECIDIDO]** **Miniaturas** (`canal/thumbs_shorts.js`, conferência "ok" nas duas, olhadas também em 180×320, `canal/previa/shorts_thumbs_prateleira_ep04_ep05.jpg`):
  - **ep04 · "ELA VAI MANDAR?"**: "trouxe guarda-chuva. vai cair um temporal", "exagerado", o Gabriel "visto por último hoje às 18:52" e o rascunho "o guarda-chuva tá comigo, se quiser buscar";
  - **ep05 · "ELE QUASE CONTOU"**: "tá trabalhando muito?", "bastante" e ele escrevendo "mãe a verdade é que".
- **[DECIDIDO]** **Pacote** (`shorts/PUBLICACAO.md` §5b e §5c, calendário atualizado):
  - títulos: "Ela escreve "adorei hoje", acha demais e apaga" (46) e "Ele escreve "mãe a verdade é que" e apaga, na noite de Natal" (60). Sem "fake", sem citar o Suno, descrições sem hashtags, Uso de IA = Sim;
  - **comentário fixado (T2):** ep04 "Qual mensagem você já escreveu e apagou depois de um encontro?"; ep05 "Na sua casa, quem pergunta "já jantou?" todo dia?". O link vai numa 2ª frase opcional. O aviso "publicar e fixar logo depois que o Short sair, às 18h" foi para as seções do ep02 ao ep05, sem mudar os textos aprovados;
  - no ep03, o comentário aprovado não é pergunta: ficou uma **sugestão** ("Num término, quem ficou com o cachorro: você ou a outra pessoa?") para o dono escolher.
- **[DECIDIDO]** **Exceção de data:** o Short do ep05 sai na **quinta, 24/12, às 18h**, um dia depois do longo. A história se passa na noite de 24/12, e a sexta seria o dia 25.
- **[DECIDIDO]** `desempenho/shorts/REFERENCIA.md` v1.1:
  - o que entra no ep04 e no ep05 (P1, P2, T1, T2, T4 e T5);
  - o ep02 e o ep03 ficam como estão: eles testam o P2 e o T3 com a tela parada;
  - o ep01 ficou sem comentário fixado, então os 0 comentários não testam o texto;
  - **[LIMITE]** o ep04 e o ep05 mudam várias coisas ao mesmo tempo, então a comparação vai ser "pacote de mudanças × base ep01–03".

  No `HISTORICO.csv`, a obs do ep01 virou "sem comentário fixado".
- **[PENDENTE, dono]**
  - Assistir aos dois Shorts.
  - Programar o ep04 para 18/12 e o ep05 para 24/12, às 18h, com o Vídeo relacionado.
  - Publicar e fixar as perguntas logo que cada um sair.
  - Escolher se troca o comentário do ep03 pela sugestão.
- **[PENDENTE, Kiro]** Analisar os dois com 28 dias e comparar o pacote com o ep01 ao ep03.

## 29/11/2026 · Shorts do ep04 e do ep05 de volta ao formato do canal (short_v2)

- **[DONO]** Sobre os short_v3 do ep04 e do ep05: "não sei o que fez aí, mas aí acabou com a identidade do canal, que já fica tudo sincronizado. Do jeito antigo tá melhor pra mim. Só falta escolher o melhor momento direito e deixa como tava mesmo." Disse também que o jeito novo "tinha falas que nem estavam na tela", e pediu para usar a criatividade sem atrapalhar a identidade do canal.
- **[DONO]** **O formato dos Shorts é o do short_v2 e é identidade do canal:** escurecimento curto no começo, "tocando agora" com a logo, cartela "Vídeo completo no canal" nos últimos 3 s, fades de áudio de 0,25 s e 1,2 s e a conversa presa à letra desde o 1º segundo. Uma análise de desempenho pode orientar a escolha do trecho. Mudança de formato só entra com proposta aprovada por ele. A regra foi para o steering (Produção).
- **[DECIDIDO]** **Os `ep04_short_v3.mp4` e `ep05_short_v3.mp4` ficam na pasta, mas não devem ser usados.** O `shorts/PUBLICACAO.md` avisa isso nas seções 2, 5b e 5c. O código do v3 continua em `motor/vertical.js`, sem uso. Nada foi apagado.
- **[DECIDIDO]** **Como a janela foi escolhida** (o mesmo critério do ep01 ao ep03): começa no início de uma frase cantada, com a conversa reagindo a ela; termina no fim de uma frase forte, de preferência no fim do 1º refrão, com a cartela depois; nenhuma palavra cortada no começo nem no fim; para antes do desfecho; ~33 a 42 s. Entre as janelas boas, o desempate foi o `testes/ritmo_short.py --versao short_v2` (menos segundos sem nada novo). Cada candidata foi renderizada e medida. Nenhum acontecimento foi inventado.
  - **ep04, candidatas** (tempos de música; todas terminam em 57,4 s, no fim do 1º refrão):

    | começo | duração | sem nada novo · maior | por que sim ou não |
    |---|---|---|---|
    | **18,4 s, "Tirei o tênis molhado e sentei no chão"** | **39,0 s** | **36 % · 7 s** | **escolhida.** Campo vazio, nada pela metade; ela começa a escrever em "sentei" (1,9 s) |
    | 13,5 s, "Vendo você virar a esquina" | 43,9 s | 36 % · 7 s | acima da faixa, mais 4 s parado no começo, e "boba" emenda em "Vendo" (o corte pegaria o fim da palavra) |
    | 25,15 s, "E esse minuto aqui, olhando a tela" | 32,2 s | 36 % · 7 s | começa com o rascunho já escrito, no meio da ação |
    | 18,4 s até 48,5 s (2º "O guarda-chuva tá comigo") | 30,1 s | 29 % · 4 s | corta o 1º refrão no meio, a cartela entra durante a frase e termina com o rascunho no campo (no meio da mensagem) |

    O trecho de 7 s parado é o rascunho "o guarda-chuva tá comigo" seguro no campo enquanto a música canta "O guarda-chuva tá comigo / Encostado aqui na porta / É só um guarda-chuva, eu sei". Ele é a própria letra, e ela apaga em "a desculpa pra você voltar". Para tirá-lo, seria preciso cortar o refrão.
  - **ep05, candidatas:**

    | janela | duração | sem nada novo · maior | por que sim ou não |
    |---|---|---|---|
    | **69,85 a 107,7 s, "Esse ano eu disse que não dava pra ir" → "É o jeito dela de dizer saudade"** | **37,85 s** | **37 % · 3 s** | **escolhida.** Toda frase tem a conversa na tela: "tá trabalhando muito?" no "ano", "bastante" em "muito trabalho", "mãe a verdade é que" em "A verdade é que", a tia em "A tia pergunta", o pai em "O pai finge", o prato em "a mãe guarda um prato", "obrigado mãe ❤" em "saudade" |
    | 69,85 a 100,45 s (até "E a mãe guarda um prato no forno pra mim") | 30,6 s | 35 % · 3 s | abaixo da faixa |
    | 63,7 a 100,45 s (de "E guardo a fome e o medo") | 36,75 s | 43 % · 4 s | começa com "não jantei" já escrito, no meio da ação, e tem mais tela parada |
    | 31,0 a 69,6 s ("Ela pergunta o quê?" → fim do 1º refrão) | 38,6 s | 59 % · 8 s | o 1º refrão tem 9 s com "não jantei" parado no campo, e o fim cai no "digitando…" da mãe (no meio de uma mensagem) |

    No ep05, o fim do 1º refrão ficou de fora por isso. A janela escolhida termina no fim da primeira frase do 2º refrão, que é a frase do título ("É o jeito dela de dizer saudade"), e ele manda "obrigado mãe ❤" nela. O "obrigado" não é o desfecho: o desfecho é ela sumir e chegar com a ceia.
- **[DECIDIDO]** **As janelas** (`episodios/shorts.json`, `cartela_s` 3, sem `versao` nem `modo`; o ep04 mantém `largura_player` 450, a do longo, por causa do título):
  - **ep04: 18,4 a 57,4 s da música (0:26,3 a 1:05,3 do longo), 39,0 s.** Começa em "Tirei o tênis molhado e sentei no chão" e termina em "Mas é a desculpa pra você voltar". O áudio acaba quando começa "Você tá online" (57,4 s). A cartela entra em 36,0 s, na última palavra ("voltar"). Para antes de ele ficar online, do "chegou bem?" dos dois, do "adorei hoje" enviado e do "não leva.".
  - **ep05: 69,85 a 107,7 s da música (1:19,35 a 1:57,2 do longo), 37,85 s.** Começa em "Esse ano eu disse que não dava pra ir", com a mãe digitando ("tá trabalhando muito?" chega em 0,95 s, como o "cancelo a internet" no começo do ep03), e termina em "É o jeito dela de dizer saudade". O áudio acaba antes do "Já jantou?" seguinte (107,77 s). A cartela entra em 34,85 s, depois do "obrigado mãe ❤" enviado. Para antes do "o sinal aqui tá ruim", de ela sumir do online, da verdade enviada e do "eu sei. abre a porta.".
  - Nos dois, a cartela entra durante a última palavra da frase final (1,0 s e 0,9 s antes do fim dela), como no ep01 (0,2 s) e no ep03 (0,6 s). Com a cartela de 3 s, entrar depois da frase faria o áudio pegar a frase seguinte.
- **[TESTADO]** **Medido nos mp4** (`node motor/render.js ep0X --vertical --versao short_v2`; `entregas/<ep>/<ep>_short_v2_conferencia.txt`):

  | Short | duração | som | pico real | sem nada novo | maior trecho | zonas |
  |---|---|---|---|---|---|---|
  | ep04 | 39,00 s (1170 quadros) | −14,0 LUFS | −2,0 dBTP | 14 de 39 s (36 %) | 7 s | 0 de 1170 quadros |
  | ep05 | 37,85 s (1136 quadros) | −14,1 LUFS | −2,3 dBTP | 14 de 38 s (37 %) | 3 s | 0 de 1136 quadros |

  - Os dois em 1080×1920, 30 qps.
  - Quadro preto só dentro dos fades: os primeiros 0,1 s e, no ep04, o último quadro.
  - Nenhuma imagem parada por mais de 6 s (freezedetect padrão).
  - Para comparar, na mesma medida: ep01 44 % e 7 s, ep02 71 % e 7 s, ep03 54 % e 6 s.
  - Folhas `shorts/conferencia/ep04_short_v2_zonas.jpg` e `ep05_short_v2_zonas.jpg`, conferidas olhando: nada embaixo das zonas do app; no ep04, o campo vazio em 1 s e "obrigada pelo |" em 4 s; no ep05, "tá trabalhando muito?" chegando em 1 s; a cartela no fim dos dois.
- **[TESTADO]** **O que não podia mudar não mudou** (sha256, antes e depois):
  - `motor/vertical.js`, `motor/render.js`, os episódios e os testes: sem nenhuma mudança;
  - quadros 30, 90 e 150 s do ep01 ao ep05 longos: 15 de 15 iguais;
  - 3 quadros de cada `short_v2` do ep01 ao ep03: 9 de 9 iguais;
  - as legendas dos Shorts do ep01 ao ep03, refeitas: iguais;
  - as 5 miniaturas dos Shorts e as 2 prateleiras: iguais. Nenhum mp4 entregue antes foi regravado.
- **[DECIDIDO]** **Legendas:** `entregas/ep04/ep04_short_legendas_letra.srt` (16 linhas) e `entregas/ep05/ep05_short_legendas_letra.srt` (10 linhas), refeitas com `testes/legendas_short.py` no comportamento do v2: nada termina nos últimos 0,5 s.
- **[DECIDIDO]** **Miniaturas sem mudança.** Tudo o que elas mostram está dentro das janelas novas, na ordem do vídeo:
  - ep04 "ELA VAI MANDAR?": "trouxe guarda-chuva…" e "exagerado" (na lista desde o 1º quadro), Gabriel "visto por último hoje às 18:52" (desde o 1º quadro) e o rascunho "o guarda-chuva tá comigo, se quiser buscar" (de 20,3 a 24,9 s);
  - ep05 "ELE QUASE CONTOU": "tá trabalhando muito?" (0,95 s), "bastante" (5,3 s) e "mãe a verdade é que" sendo escrito (7,6 s).
- **[DECIDIDO]** **Pacote** (`shorts/PUBLICACAO.md`): o calendário, a seção 2, as seções 5b e 5c e a lista final apontam para o `ep0X_short_v2.mp4`, com o aviso de não subir o v3. A duração, o som e a descrição do trecho foram ajustados. **Títulos, descrições, tags e perguntas do comentário ficaram iguais**, porque continuam dentro do trecho novo: o "adorei hoje" apagado no ep04 e o "mãe a verdade é que" no ep05. Datas iguais: ep04 sexta, 18/12, e ep05 quinta, 24/12, às 18h.
- **[DECIDIDO]** `desempenho/shorts/REFERENCIA.md` v1.2: o formato não muda (seção 0); saem o T1, o P1, o T4 e o T5; continuam a janela com menos tela parada e o T2; a comparação passa a ser "janela escolhida com menos tela parada × base ep01–03". O ritmo novo está em `desempenho/shorts/ep0X_short/ritmo_antes_de_publicar_v2.md` (o do v3 ficou como registro).
- **[PENDENTE, dono]**
  - Assistir aos dois Shorts novos.
  - Programar o `ep04_short_v2.mp4` para 18/12 e o `ep05_short_v2.mp4` para 24/12, às 18h, com o Vídeo relacionado. Se algum v3 já foi enviado como rascunho, excluir esse rascunho e subir o v2.
  - Publicar e fixar as perguntas logo que cada um sair.
- **[PENDENTE, Kiro]** Analisar os dois com 28 dias e comparar com o ep01 ao ep03.

## 29/11/2026 · pacote dos Shorts no formato definitivo

- **[DONO]** "prefiro clicar no link e ir até a página, você deixou tudo certinho, só faltou o da publicação e faltou ajeitar para o jeito que eu falei que vai ser o definitivo".
- **[DECIDIDO]** Do ep04 em diante, cada Short tem o pacote no mesmo formato dos longos: `shorts/ep04/PUBLICACAO.md` + `shorts/ep04/DESCRICAO.txt`, e o mesmo para o ep05. Os pacotes apontam só para o short_v2. O `shorts/PUBLICACAO.md` virou o calendário e o índice, e as seções 5b e 5c agora são links para essas páginas. Os textos (título, descrição, tags, pergunta do comentário) não mudaram. A 2ª frase opcional do comentário, com o link, saiu, e a pergunta vai sozinha. Regra no steering.
- **[PENDENTE, dono]** As descrições dos longos do ep04 e do ep05 (`episodios/ep04/DESCRICAO.txt` e `ep05`) ainda terminam com hashtags, feitas antes da regra "sem hashtags". Não mexi: perguntar.

## 29/11/2026 · ep06, especial da virada, a ficha do Suno

- **[DONO]** "pode começar".
- **[FATO]** Chegaram também, nesta branch, 14 prints e um PDF de análise do primeiro Short (`analisar o primeiro shorts imagens/` e `analise do youtube studio do shorts/`). Essa análise já foi feita na branch `zappsong-shorts`, que cuida dos Shorts (commit `97b4838`). Os arquivos ficaram onde o dono pôs.
- **[DECIDIDO]** **ep06 = "Pra mim não era"**: dois amigos de uma banda de escola, brigados desde março de 2025 ("é só uma banda, ju" / "pra mim não era"). Na virada, o Juninho manda a música que os dois prometeram terminar em 2016. É o modo A (a música enviada), com voz masculina. À meia-noite a mensagem do Pedro trava com o reloginho, porque a rede congestiona. Depois da música, ele confessa que vendeu a guitarra, e o Juninho responde "eu sei. quem comprou fui eu". É a primeira amizade entre dois homens e a primeira música com banda. Não é "ex à meia-noite". A tabela do que muda e o porquê estão em `episodios/ep06/IDEIAS.md`.
- **[TESTADO]** Não achei nenhuma música chamada "Pra mim não era". A frase só aparece no meio de outras letras.
- **[DECIDIDO]** **Som:** pop rock de garagem que cresce até um último refrão de banda inteira, 84 BPM pedido. "heavy metal", "screaming vocals", "accordion" e "piano ballad" vão em Excluir estilos. A ficha está em `musicas/ep06/`.
- **[DECIDIDO]** Elenco: o Pedro segura o celular, sem rosto. O Juninho é o contato "Juninho 🎸", com o rosto **H04** (receita em `referencias/personagens/README.md`).
- **[DECIDIDO]** A descrição do ep06 vai sem hashtags, pela regra de 25/11 registrada na branch `zappsong-shorts`.
- **[PENDENTE, dono]** Gerar a música, baixar só a escolhida, gerar o rosto H04 e mandar tudo. Decidir se tira as hashtags das descrições do ep04 e do ep05.
- **[DONO]** "viu tmb que falei pra nao mecher na inteendidade do canl , e isso de # sim pode tirar".
- **[DECIDIDO]** **O ep06 fica sem nada novo na tela.** A mensagem "travada com o reloginho" seria um elemento novo da interface, e o dono pediu para não mexer na identidade do canal. A tensão do fim passa a usar o que o app já mostra: o Juninho fica offline na virada, e a mensagem do Pedro fica sem ler (tiques cinzas) até depois da música. A história, a letra e o estilo não mudaram. A regra foi para o steering: a identidade do canal (interface, conversa presa à letra, "tocando agora", marca e tela final) só muda com proposta aprovada.
- **[DECIDIDO]** **As hashtags saíram das descrições do ep04 e do ep05** (`DESCRICAO.txt` e a caixa do `PUBLICACAO.md`). Nada mais mudou nos textos. A regra "sem hashtags" foi para o steering desta branch também.

## 29/11/2026 · ep06 v1, "Pra mim não era"

- **[DONO]** "te enviei agr pode começar": a música em duas partes, o print do corte e duas fotos do H04.
- **[FATO]** Os arquivos estavam na raiz do repositório e foram para `musicas/ep06/` (`parte_01_suno.wav`, `parte_02_suno.wav`, `captura_corte_losslesscut.png`) e `referencias/personagens/rostos/H04/` (`H04_01.png`, `H04_02.png`).
- **[TESTADO]** **O H04 confere com a receita** nas duas fotos: a mesma pessoa, cabelo cacheado preso num coque, cavanhaque, argola na orelha, camiseta preta, laje à noite com luzinhas e violão. A foto de perfil (`episodios/ep06/juninho_perfil.jpg`) sai da selfie, com o coque inteiro.
- **[TESTADO]** `juntar_partes.py`: o corte repetiu 667 amostras (13,9 ms), que foram tiradas. O resultado tem 243,120 s, igual ao print (2:03,805 + 1:59,315).
- **[TESTADO]** **BPM conferido contra as outras candidatas** (a regra do ep02): 70,25 marcou 0,57, contra 0,21 do 84 pedido, 0,38 do 105 e 0,47 do 140,5 (o dobro). As linhas caem a cada um ou dois compassos de 3,4 s. Saiu mais lento que o pedido, como nas baladas.
- **[TESTADO]** 356 de 363 palavras na 1ª passada. As 7 que faltavam ("dezessete", "a", "e aí", "era", "você estiver") saíram de uma 2ª passada do Whisper só nos trechos e foram gravadas no `musica.json` com a nota `fonte`. O "e aí" é âncora de um rascunho.
- **[DECIDIDO]** **Som:** a voz entra em 0,16 s, então não tem subida longa (só 50 ms contra o clique, como no ep04); o play do áudio é a causa na tela, como no ep02. O arquivo do Suno acaba ainda soando (−22 dBFS): a música sai em 1,5 s no fim, para não cortar seco.
- **[DECIDIDO]** **Mais tempo para o histórico:** a briga de 2025 fica sozinha na tela até os 0:07, e a 1ª mensagem nova chega aos 0:11. O "vc vendeu a guitarra?" é a pista do final e precisa ser lido.
- **[DECIDIDO]** **A virada usa só o que o app já tem:** o relógio (23:59 em "Daqui a pouco o ano vira", 00:00 em "virando"), o status ("visto por último hoje às 23:59", que vira "ontem às 23:59" à meia-noite), o separador de data "1 DE JAN." antes da mensagem dele, os tiques cinzas e o ❤ no áudio, que já existia no ep02. Nada novo na tela.
- **[DECIDIDO]** **O fim:** depois de "tá aqui. o refrão ainda é seu", o Pedro escreve "afina ela que eu tô chegando" e o vídeo acaba antes de ele mandar ("ela" é a guitarra).
- **[FATO]** A música tem 4:03 (a ficha pedia até 3:30) e o vídeo ficou com 5:12, o mais longo até agora. Não pedi outra versão: a letra está inteira e clara.
- **[TESTADO]** ep06 v1: −14,1 LUFS, pico real −2,7 dBTP, música 4 ms atrás em três pontos, sem quadro preto nem imagem parada, maior trecho sem nada novo 9,6 s, `conferir_leitura` 24 ok e 0 erro, protótipo idêntico (99eab352d07eb690…).
- **[FEITO]** O dono viu a v1 (a seguir).

## 29/11/2026 · ep06, o pacote de publicação

- **[DONO]** "agr as outras coias": li como aprovação da v1, como no "ta aprovado" do ep04 e do ep05. O vídeo não mudou.
- **[DECIDIDO]** **Thumbnails do ep06** (`canal/thumbs_ep06.js`), no formato aprovado:
  - **A**: a virada na conversa, com "terminei.", a música, o separador "1 DE JAN." e o "feliz ano novo, irmão. desculpa" das 00:00 com tique cinza;
  - **B**: "DOIS ANOS DEPOIS" e o Pedro escrevendo "desculpa por aquilo";
  - **C**: o Juninho na laje com o violão (H04_02), "é só uma banda, ju" e "pra mim não era".

  A reviravolta ("quem comprou fui eu.") fica fora. Na primeira versão, a A tinha também o separador "31 DE DEZ." e os balões ficavam pequenos a 168×94; ficou sem ele, com balões maiores.
- **[DECIDIDO]** **Títulos:**
  1. "Pra mim não era (o amigo da banda, na virada)" (45);
  2. "Ele terminou sozinho a música da banda e mandou pro amigo" (57);
  3. "O amigo que ele largou mandou uma música à meia-noite" (53).

  A descrição está em `episodios/ep06/DESCRICAO.txt`, com a letra exata (47 linhas, conferida por script), sem hashtags, sem citar o Suno e sem "fictício". Tags com 287 caracteres. Uso de IA = Sim, categoria Música, 47 linhas de legenda.
- **[DECIDIDO]** **Tela final** de 5:05,2 a 5:12,4, com "Inscrever-se" e a playlist. Depois de publicar, a tela final do ep05 troca a playlist pelo ep06.
- **[PENDENTE, dono]** Programar o ep06 para quarta, 30/12, às 20h, com o `episodios/ep06/PUBLICACAO.md`.
- **[PENDENTE]** Nada planejado depois do ep06. O `PLANEJAMENTO.md` manda rever dia e hora depois de uns 6 episódios.

## 29/11/2026 · o rumo do canal e a ficha do ep07

- **[DONO]** "pode pesquisar sem pressa e observa o rumo que o canal tá tomando, não quero que você se perca, e você tem total liberdade para isso, e então seguimos para o próximo vídeo".
- **[FATO]** A leitura está em `RUMO_DO_CANAL.md`. Olhei os 6 episódios em sequência, a página oficial de monetização do YouTube (29/11/2026) e guias de dueto no Suno v6. Os números do Studio ficaram de fora: o ep01 ainda não tem 28 dias.
- **[TESTADO]** A página oficial cita, como conteúdo que não monetiza, "personagens na mesma situação com o mesmo desfecho" e, desde julho de 2026, "fórmulas emocionais repetidas". O revisor olha os vídeos mais novos.
- **[DECIDIDO]** **Onde o canal começa a se repetir:**
  - o ep05 e o ep06 têm o mesmo final (o segredo revelado no silêncio, com "eu sei.");
  - em 3 dos 6 finais alguém vai até o outro;
  - a mensagem fica sem ler duas vezes seguidas;
  - 5 de 6 músicas são lentas, e só o ep04 é leve;
  - os dois últimos têm voz de homem;
  - o ep06 tem 5:12;
  - o modo D nunca foi usado.

  As regras para as próximas fichas estão no §5 do `RUMO_DO_CANAL.md`, e uma linha no steering manda conferir.
- **[FATO]** A partir de 1º/02/2027, um canal novo vai precisar de 8.000 horas de exibição (hoje são 4.000) e 1.000 inscritos para entrar no Programa de Parcerias.
- **[DECIDIDO]** **ep07 = "Aqui é o vô"**, que sai em 06/01/2027. O Vô Bené ganhou o celular no Natal e manda a primeira mensagem para a neta, a Duda, tudo em maiúscula. É o primeiro dueto (modo D) e o primeiro episódio engraçado. É um samba com cavaquinho, de tarde. A virada é a primeira mensagem dele em letra pequena e com acento ("tô com saudade, neta"). O final é uma risada: "COMO VOLTA AS LETRA GRANDE". Não tem segredo revelado nem visita. A história está em `episodios/ep07/IDEIAS.md`.
- **[TESTADO]** Não achei nenhuma música chamada "Aqui é o vô". O emoji 👴🏾 do nome do contato e o 😡 aparecem inteiros na fonte do vídeo.
- **[DECIDIDO]** **Dueto no Suno:** o Gênero Vocal fica sem nada marcado. A letra troca de voz a cada 2 linhas no máximo, e cada parte diz quem canta (`[Verse 1: Male Vocal, Grandpa]`). A 1ª linha avisa que é um dueto. A 1ª coisa a conferir na versão é se cada linha saiu na voz certa. A ficha está em `musicas/ep07/`.
- **[DECIDIDO]** Elenco: a Duda segura o celular, sem rosto. O Vô Bené (Benedito) é o contato "Vô Bené 👴🏾", com o rosto **H05**. É o primeiro rosto de dia: a primeira selfie torta dele, com os óculos na testa. A receita está em `referencias/personagens/README.md`.
- **[PENDENTE, dono]** Gerar a música (pode precisar de mais tentativas, por ser dueto), baixar só a escolhida, gerar o rosto H05 e mandar tudo.

## 29/11/2026 · ep07 "Aqui é o vô", v1

- **[DONO]** "te enviei, pode começar": a música do Suno em duas partes (WAV), o print do corte no LosslessCut e as duas fotos do H05.
- **[FATO]** A música é a versão `0ed53073-6239-4f72-850c-77d750233090`, de 2:44 (pedido: 2:40–3:30). O andamento medido é 96,5 BPM (pedido 96), conferido contra 48,25 e 193. A letra saiu igual à ficha, e as 291 palavras têm tempo. 27 delas vieram da 2ª passada do Whisper, porque ele ouve "vô" como "vou".
- **[DECIDIDO]** **`testes/juntar_partes.py`:** a janela de busca no começo da 2ª parte caiu de 10 ms para 1 ms. O corte do ep07 repetiu só 291 amostras (6,1 ms), menos que a janela antiga, e o script parava com erro. A igualdade exata de toda a sobra continua obrigatória.
- **[TESTADO]** Com o script novo, ep01 a ep06 saem idênticos byte a byte ao script antigo.
- **[FATO]** As fotos do H05 vieram com os nomes trocados: a de perto (a que vira foto de perfil) era a `_02`. Troquei os nomes, e agora a `H05_01.png` é a de perto, e a `H05_02.png` é a selfie de longe, rindo, no sofá de crochê. A foto de perfil (`episodios/ep07/vo_perfil.jpg`) sai da `H05_01` (conferido pixel a pixel).
- **[TESTADO]** **Quem canta cada linha:** medi a altura da voz linha por linha (`testes/quem_canta.py ep07`). 29 de 35 linhas saem claramente na voz pedida. Em 6 linhas dele, a medição fica no meio, provavelmente porque a voz dela entra junto no refrão. A medição não decide, e o dono confere ouvindo (os tempos estão na conferência).
- **[DECIDIDO]** **Na tela:** ele escreve em MAIÚSCULA e sem acento, e ela digita mais rápido (9 letras por segundo, contra 7). A música começa quando ele fica online pela primeira vez (0:06,5). No instrumental, ele fica "digitando…" e ela quase pergunta "vô?". A primeira mensagem dele em letra pequena e com acento chega em "Tô com saudade, neta" (2:23,4), e ela põe um ❤ nela em "acento". Depois da música vêm "COMO VOLTA AS LETRA GRANDE" e "kkkkkkkkk VÔ", e ele volta a digitar. Tudo usa só o que a interface já tem.
- **[TESTADO]** Na 1ª montagem, a abertura ficava 6 s parada (a conferência de imagem parada acusou de 0,5 s a 6,5 s). Agora a Duda escreve "aprendeu, vô? 😄" e apaga antes da música. O maior trecho sem nada novo caiu para 6,4 s.
- **[TESTADO]** O mp4 tem 3:07,9, −14,0 LUFS e pico real de −1,4 dBTP. A música fica 4 ms atrás do original, sem deriva. A leitura dá 38 ok e 0 erro. O protótipo continua idêntico byte a byte. Tudo está em `entregas/ep07/ep07_v1_conferencia.txt`.
- **[PENDENTE, dono]** Ver a v1, ouvir as 6 linhas marcadas e aprovar. Depois vem o pacote de publicação (thumbs, títulos, descrição, tags, tela final).

## 29/11/2026 · ep07, pacote de publicação

- **[DONO]** "ta aprovado" (a v1 do ep07).
- **[DECIDIDO]** **Thumbnails** (`canal/thumbs_ep07.js`):
  - A: o "O" sozinho, o "AQUI E O VO TA CHEGANDO AI" e o "tá chegando vô kkkkk";
  - B: "VÔ NO ZAP" e a piada da carinha (😡, "TO FELIZ", "vô essa carinha é de bravo kkkkk");
  - C: a selfie `H05_02` no sofá, com "vô eu ligo domingo, prometo" / "DOMINGO E LONGE".

  As mensagens seguem a ordem do vídeo, e a virada (a primeira mensagem em letra pequena) ficou de fora.
- **[DECIDIDO]** **Títulos:** "Aqui é o vô (a primeira mensagem do avô)" (40), "O avô ganhou um celular no Natal e só escreve em maiúscula" (58) e "A neta prometeu ligar no domingo e o avô respondeu" (50).
- **[TESTADO]** **Descrição** em `episodios/ep07/DESCRICAO.txt`, sem hashtags e sem citar o Suno. A letra é igual à cantada (35 linhas, conferidas por script contra o `musica.json`). Ficaram de fora a linha que avisa o Suno do dueto e os nomes das partes. Tem 1794 caracteres.
- **[DECIDIDO]** Tags com 291 caracteres. Comentário fixado: "Qual foi a primeira mensagem que seu avô ou sua avó te mandou? A do Vô Bené foi "O" 😂👴🏾".
- **[DECIDIDO]** **Tela final** de 3:00,7 a 3:07,9, com "Inscrever-se" e a playlist. Depois de publicar, a tela final do ep06 troca a playlist pelo ep07.
- **[PENDENTE, dono]** Programar o ep07 para quarta, 06/01/2027, às 20h, com o `episodios/ep07/PUBLICACAO.md`.
- **[PENDENTE]** Nada planejado depois do ep07. A próxima ficha segue o §5 do `RUMO_DO_CANAL.md`: depois de um dueto engraçado à tarde, vem outra voz, outro andamento e outro horário, e o final não pode repetir o do ep06 nem o do ep07.

## 29/11/2026 · Shorts do ep06 e do ep07

- **[DONO]** O formato dos Shorts (escurecimento no começo, cartela no fim, player e sincronia com a letra) continua o short_v2, sem mudança.
- **[DECIDIDO]** **ep06 "Pra mim não era":** janela B, música de 39,94 a 73,05 s (longo 0:59,9 a 1:33,1), 33,1 s, de "E a nossa música parou no meio do refrão" a "Era o único lugar onde eu nunca fui sozinho". Não inclui a virada nem o desfecho. Candidatas (sem nada novo · maior trecho): A 48,18–87,94, 39,8 s, 24 de 40 (60 %) · 6 s; **B** 39,94–73,05, 33,1 s, **22 de 34 (65 %)** · 6 s; C 26,70–61,70, 35,0 s, 23 de 35 (66 %) · 6 s; D 39,94–79,70, 39,8 s, 29 de 40 (72 %) · 7 s; F 33,28–73,05, 39,8 s, 25 de 40 (62 %) · 5 s. Escolhi a B pelo desempate (menos segundos sem nada novo, 22).
- **[DECIDIDO]** A janela escolhida do ep06 **não termina no fim do 1º refrão**. A alternativa **A** termina nele e é a melhor em percentual (60 %), mas abre com 3 s sem nada novo e tem 24 s parados. Para trocar: `musica_de` 48.18 e `musica_ate` 87.94 em `episodios/shorts.json`, e rodar de novo o render, `legendas_short.py`, `ritmo_short.py`, as miniaturas e as conferências.
- **[TESTADO]** ep06: 1080×1920, 30 qps, 33,1 s, −14,1 LUFS, pico real −3,7 dBTP, 0 quadros fora das zonas em 993. A música é uma balada de 70 BPM e o ritmo geral fica em 65 % de segundos sem nada novo (ep05: 37 %). Com a sensibilidade padrão do freezedetect não há parada; com n=0,003 o maior trecho é de 7,5 s, e todas as candidatas passam de 6 s nessa sensibilidade.
- **[DECIDIDO]** ep06: título "Terminei." Ele manda a música que os dois prometeram na virada de 2016; miniatura "ELE VAI RESPONDER?"; comentário "Com qual amigo você prometeu terminar alguma coisa e nunca terminou?". Data: **quinta, 31/12/2026, às 18h**, exceção igual à do ep05 (a história é na virada 31/12 para 01/01, e a sexta seria 01/01). Longo na quarta, 30/12, às 20h.
- **[DECIDIDO]** **ep07 "Aqui é o vô":** janela B, música de 19,6 a 59,05 s (longo 0:26,1 a 1:05,55), 39,4 s, de "Bronca eu não tô dando, é esse aparelho" ao fim do 1º refrão ("aqui é o vô"). Não inclui a virada (2:23 do longo). Candidatas (sem nada novo · maior trecho): A 12,04–46,66, 34,6 s, 8 de 35 (23 %) · 2 s; **B** 26,10–65,55 (tempos do longo), 39,4 s, **10 de 40 (25 %)** · 3 s; C 29,00–65,55, 36,6 s, 10 de 37 (27 %) · 3 s; D 31,92–65,55, 33,6 s, 10 de 34 (29 %) · 3 s; G 12,04–51,32, 39,3 s, 10 de 40 (25 %) · 2 s.
- **[DECIDIDO]** No ep07 o desempate literal daria a A (8 s, 23 %), mas ela termina antes do refrão. Escolhi a B (diferença de 2 s e 2 pontos), que termina no fim do 1º refrão e fecha com o título "aqui é o vô". Alternativa **A**: `musica_de` 5.54 e `musica_ate` 40.16 em `episodios/shorts.json`, e repetir render, legenda, ritmo e conferências.
- **[TESTADO]** ep07: 1080×1920, 30 qps, 39,4 s, −14,0 LUFS, pico real −2,0 dBTP, 0 quadros fora das zonas em 1183, nenhuma imagem parada com a sensibilidade padrão (maior 4,9 s com n=0,003).
- **[DECIDIDO]** ep07: a legenda do longo não identifica as vozes, e a do Short mantém "♪ linha ♪" (10 linhas). Título "O vô só escreve em letra grande e a neta acha que ele está brigando"; miniatura "NÃO É BRONCA!"; comentário "Seu avô ou sua avó já te mandou mensagem só em letra grande?". Data: **sexta, 08/01/2027, às 18h**, sem exceção (cena às 15h12, sem dia marcado).
- **[DECIDIDO]** Para exportar a conversa no vertical, `episodios/ep06/episodio.js` e `episodios/ep07/episodio.js` passaram a exportar `conversa` e `energia`, como os do ep01 ao ep05. Os longos seguem iguais (quadros conferidos). `ref/conferir_nao_mudou.sh`: tudo igual.
- **[FATO]** Não foi verificado: a aparência no app do YouTube no celular, a retenção real, a faixa "Com sincronização" no Studio.
- **[PENDENTE, dono]** Programar os Shorts (ep06 na quinta, 31/12, às 18h; ep07 na sexta, 08/01/2027, às 18h) e publicar e fixar os comentários só depois das 18h, com o Short já no ar. Dizer se prefere a alternativa A em algum dos dois.
- **[TESTADO]** (29/11/2026) Miniatura do Short do ep07 conferida nos quadros de `entregas/ep07/ep07_short_v2.mp4`: a ordem real é "tá chegando vô kkkkk" e "mas tá tudo gritando, parece bronca 😂" (dela, já na tela ao abrir), "NAO E BRONCA E ESSE APARELHO", "ELE NAO DEIXA A LETRA PEQUENA" e o campo "aperta a setinha do c". A miniatura pulava o "mas tá tudo gritando". Miniatura do ep06 conferida (lembra da virada, terminei., áudio, campo): ordem certa, não mudou. ep01 a ep06 iguais bit a bit (sem diferença no git).
- **[DECIDIDO]** (29/11/2026) ep07: o 1º balão da miniatura passou de "tá chegando vô kkkkk" para "mas tá tudo gritando, parece bronca 😂" (dela), seguido dos dois balões em maiúscula e do campo. Os quatro balões não cabem acima do campo sem encostar nele, então o "tá chegando" sai; o que fica é uma sequência contínua do vídeo. `balaoLinhas` ganhou a opção `meu` (balão roxo à direita). `shorts/ep07/PUBLICACAO.md` não cita as mensagens da miniatura, não mudou.

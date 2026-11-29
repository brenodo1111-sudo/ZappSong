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

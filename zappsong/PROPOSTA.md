# ZappSong · proposta para avaliação (24/11/2026)

> **Atualização 3 (24/11/2026):** antologia confirmada pelo dono ("diferentes mesmo e nao casal"), e as decisões de criação passaram para a Kiro: **logo A**, rostos por episódio e nomes novos a cada vídeo. Onde esta proposta fala em dupla fixa, Theo e Lívia, ou na foto do dono como personagem fixo, vale o `DECISOES.md` (24/11/2026, "antologia confirmada").
>
> **Atualização 2 (24/11/2026), decisões do dono:**
> - o canal é o `@zappsong` antigo, com os vídeos antigos privados e preservados;
> - **Shorts ficam para o futuro**, então o item 4 do §9 e o corte vertical do §6 estão suspensos;
> - o homem é baseado nas fotos do dono, e a mulher é fictícia, com as referências aprovadas.
>
> Ver `DECISOES.md` e `DIAGNOSTICO.md`.

> **Atualização (24/11/2026):** você escolheu **personagens diferentes a cada vídeo** e citou o Biollo e o Beluga. O que isso mudou nesta proposta está em `REFERENCIAS.md` §4: músicas mais curtas, o nome da música como frase de conversa, a thumbnail com a tela da conversa e o modo **dueto**. Onde esta proposta fala em "dupla fixa", vale a antologia.

Esta é a proposta inicial, antes da primeira música. Nada aqui é definitivo antes da sua aprovação, principalmente a identidade visual. As fontes e o que eu verifiquei estão em `PESQUISA.md`.

**O que já existe para você ver:**
- `propostas/prototipo_conversa_28s.mp4`: 28 s da conversa animada, com uma trilha de teste que eu sintetizei. **Não é música do canal.**
- `propostas/logo_opcoes.png`: três opções de logo.
- `propostas/paleta_e_tipos.png`: as cores e as fontes.
- `propostas/interface_quadro.png` e `interface_sequencia.jpg`: a interface parada e em sequência.

---

## 1. Análise da ideia e das oportunidades

**A ideia é forte por um motivo simples:** o brasileiro vive no zap, e as histórias de amor, saudade e briga de hoje acontecem por mensagem. Uma música sobre isso, com a conversa acontecendo na tela, é algo que o público reconhece na hora.

**O que a pesquisa mostrou:**
- **O seu canal antigo** (@zappsong, se for o seu) já testou a ideia:
  - os Shorts tiveram de 3 a 20 vezes mais visualizações que os vídeos longos (até 315 contra até 69);
  - os títulos diziam "conversa fake", o que avisa que é falso e quebra a imersão;
  - a interface parecia montagem: letra pequena e a foto da pessoa ao lado de cada balão.
- **Vídeos de conversa existem aos montes**, e muitos são feitos em massa por aplicativos. Já existe até app que transforma print de conversa em música com IA. **O YouTube não monetiza o que "parece feito com um modelo pronto".** Esse é o maior risco do formato.
- **A oportunidade:** não achei um canal brasileiro que una **música composta para a história** e **conversa com acabamento de verdade** (sincronia, ritmo, silêncio, interface convincente). Essa união é o que os geradores automáticos não conseguem fazer, e é exatamente o que o motor do Cobaia já sabe fazer. A busca foi curta, então isso ainda é hipótese.

**A conclusão:** o diferencial do ZappSong não pode ser "música com mensagens". Tem que ser **a história**: personagens que voltam, uma música que muda o rumo da conversa e um capricho que se nota no primeiro segundo.

## 2. O que aproveito dos projetos anteriores (e o que não)

| De onde | O que entra no ZappSong | Como muda |
|---|---|---|
| **Cobaia** | o motor por código (cada quadro é função do tempo), a linha do tempo presa a palavras, o "um contato = um instante", a mixagem por camadas, as conferências automáticas, as thumbnails por código com prévia no feed, o teste A/B, o manual vivo e o Arquivo Mestre | as palavras-âncora agora vêm da **letra cantada** e das **batidas**, não da narração; a música é a camada principal, e os sons da interface ficam por baixo dela |
| **Cobaia** (lições) | câmera calma ("dinamismo = movimento lento e contínuo"), ação antes do comentário, os primeiros 30 s funcionam sozinhos, "o formato fica, o jeito de contar muda", nada de efeito para preencher | aqui a câmera quase não se mexe: quem se mexe é a conversa |
| **Bovonel** | "as coisas aparecem de acordo com a voz", que você chamou de "o principal"; a ferramenta de repetição; a lição do vídeo 05 ("muito repetitivo"); objetos reais em vez de desenho genérico | a voz agora é cantada; o "objeto real" é a interface do app, que precisa convencer |
| **Quase Disse** | as palavras escritas como objetos com peso; o silêncio no momento-chave (no ep02, 14 s sem narração); a reação logo depois do som; a revisão sem som e com som | o texto do chat que é digitado e apagado é o "objeto com peso" do ZappSong |
| **MONKE** | a embalagem decide (o mesmo tema teve 13 mil e 1,8 milhão só trocando título e thumbnail); thumbnail de 2 ou 3 palavras; tema concreto | nada da lista de dicas nem do mascote |
| **DISCIPLINE, IFverse, IF HUMANS** | o som no quadro do contato, a expectativa criada pelo silêncio e a reação mostrada antes da causa | aplicados à chegada das mensagens e ao "digitando…" |

**O que não entra:** o traço desenhado, a Cobaia, o habitat, a estrutura de experimento e carimbo, o motion graphic do Bovonel e qualquer arquivo operacional desses canais. O pacote de edição também fica de fora: ele tem músicas e sons protegidos (ver `cobaia/MANUAL/11`).

## 3. Direção criativa

**Ideia central: no ZappSong, a música é parte da conversa.** Ela não é trilha de fundo. Isso aparece de três formas, e cada episódio escolhe a sua (variar é o que protege o canal do "modelo pronto"):

| Modo | Como funciona | Exemplo |
|---|---|---|
| **A · A música enviada** | um personagem manda a música como áudio; ela toca de verdade na conversa (a barra do áudio anda com a música), e o outro reage enquanto escuta | ele manda "fiz isso pra você"; ela escuta e a letra revela o que ele nunca disse; quando a música acaba, vêm o silêncio e o "digitando…" |
| **B · O rascunho** | a letra canta o que o personagem **pensa**; a conversa mostra o que ele **manda**; ele escreve, apaga e reescreve no campo, no ritmo da música | a música inteira grita "volta"; na tela, ele só consegue mandar "oi, tudo bem?" |
| **C · A trilha** | a música é a emoção da cena, e a conversa é o acontecimento | uma briga que esfria verso a verso, até o refrão cair junto com "acho melhor a gente parar por aqui" |

O protótipo de 28 s mostra o **modo A** em miniatura: ele escreve "oi", apaga, manda "lembra disso?" e um áudio; a música começa quando o áudio toca; ela fica online no primeiro acorde, começa a digitar e para (suspense), volta quando a batida entra; ele escreve "guardei tudo", apaga o "tudo" e manda "guardei" no primeiro tempo do refrão; a música acaba e, no silêncio, chega "eu também".

**Personagens:** proponho **uma dupla fixa** (ele, com a sua foto, e ela, criada por IA), numa **temporada**: cada música é um capítulo da história dos dois. Cada episódio precisa funcionar sozinho para quem chega pela primeira vez (lição do Cobaia), mas quem acompanha ganha um motivo para ver o próximo. A alternativa seria uma antologia, com personagens novos a cada vídeo, que é mais livre mas sem continuidade. **Decisão sua.**
- Nomes provisórios do protótipo: Theo e Lívia (podem mudar).
- Cada personagem terá um **jeito de escrever** fixo, registrado num guia de estilo: ela escreve "vc", "tbm", minúsculas e risada "kkkk"; ele escreve com pontuação e quase sem emoji. Assim a conversa soa real, e o erro de digitação proposital nunca se confunde com erro de revisão.

**Estrutura de um episódio** (3 a 5 min, a duração da música e mais o silêncio final):

| Trecho | Função |
|---|---|
| 0–5 s | **gancho:** a mensagem mais forte da história, ou uma pergunta, antes de qualquer música |
| 5–30 s | contexto pela conversa (quem são, o que aconteceu), ainda sem música ou com a introdução |
| música | a história avança com a música: a revelação cai no refrão, e as pausas instrumentais ficam para o "digitando…" e para as hesitações |
| depois da música | **silêncio** e a última mensagem: a resposta, o "visto" sem resposta ou a mensagem apagada |
| fim | tela final com a próxima música e "inscreva-se" |

**Tom:** real, nunca novela. Nada de frases de efeito sem contexto nem reviravolta forçada. A emoção vem do que as pessoas **não** mandam: a demora, o "digitando…" que some, a mensagem apagada.

## 4. Identidade visual (proposta)

- **Nome:** ZappSong. O nome está decidido e não muda.
- **Logo** (`propostas/logo_opcoes.png`):
  - **A, "o balão que toca"** (minha recomendação): uma mensagem de áudio. A conversa e a música no mesmo símbolo, e o único dos três que continua legível na foto de perfil de 24 px.
  - **B, "Z de onda":** o Z do Zapp como onda sonora. É mais "marca de tecnologia".
  - **C, "dois balões, uma nota":** duas pessoas e a música entre elas. É o mais explicado, mas o menos legível pequeno.
- **Escrita da marca:** "Zapp" forte e "Song" leve, em degradê, na fonte Sora.
- **Cores:**
  - noite `#07090d`;
  - violeta Zapp `#6c4dff` (o balão de quem segura o celular);
  - coral `#ff5c7a` (emoção, coração);
  - ciano `#3fd0ff` (só luz de fundo);
  - balão do outro `#1e232d`.

  Não uso o verde do WhatsApp nem o azul do iMessage.
- **Tipografia:** Inter na interface (é a fonte usada em apps de verdade) e Sora na marca e nas thumbnails. As duas são de licença aberta (OFL), e os emojis coloridos são do Noto (também OFL).
- **Composição do vídeo (16:9, 1080p):**
  - a conversa ocupa uma coluna central de 880 px, como a tela de um celular sem o aparelho;
  - a letra da mensagem tem 42 px, o tamanho de uma legenda de cinema, para ser legível no celular;
  - dos lados, um fundo noturno com luzes que respiram com a música;
  - no alto à esquerda, a marca; embaixo à esquerda, o cartão "tocando agora", que liga a conversa à música;
  - o lado direito fica livre para a tela final do YouTube.
- **Interface:** um app de mensagens **próprio**, no modo noite, com o comportamento que todo mundo reconhece. Já funcionam no protótipo:
  - barra do celular com hora;
  - cabeçalho com foto, nome e "online", "visto por último…" e "digitando…";
  - separador de data e hora dentro do balão;
  - dois tiques próprios (cinza = entregue, lilás = lida);
  - balões agrupados com a pontinha só no primeiro;
  - texto sendo escrito e apagado no campo, com cursor;
  - botão que muda de microfone para enviar;
  - mensagem de áudio com onda e tempo;
  - reações, mensagem apagada e rolagem que gruda no fim.
- **Thumbnails** (depois de ter as fotos):
  - os dois personagens com a luz do celular no rosto;
  - **um balão enorme** com a frase-gancho (de 2 a 5 palavras, a mensagem que ninguém queria receber);
  - no máximo 3 palavras grandes fora do balão;
  - nunca "fake" nem "conversa falsa";
  - três opções por vídeo para o teste A/B, com prévia no feed do celular, como no Cobaia.
- **Banner, foto de perfil, descrição do canal, tela final e marca-d'água:** saem do mesmo código depois que você escolher o logo.

## 5. Como música e conversa vão ser feitas juntas

1. **Tema e pesquisa:** situações reais e reconhecíveis do público (vácuo, ex que volta às 3 h, amizade que vira outra coisa, distância, mãe, briga por ciúme), com o que gera identificação e comentário.
2. **A história primeiro:** começo, meio, fim e o momento da revelação, num roteiro de cenas da conversa.
3. **A letra é escrita para a história.** Ela complementa a conversa e não repete o que está na tela. A letra já deixa os **espaços** que a conversa vai usar: uma pausa instrumental depois de um verso para o "digitando…", e o refrão no momento da revelação. Marcações de estrutura ([Verso], [Refrão], [Ponte], [Instrumental]) só se o seu Suno aceitar.
4. **As configurações do Suno:** eu defino estilo, voz, andamento e o resto **depois de ver as suas capturas de tela**. Eu não invento controle.
5. **Você gera no Suno**, ouve no próprio app e baixa só a melhor versão. **Cada download conta no seu limite mensal**: 20 no Pro e 60 no Premier. A voz e o instrumental separados (stems) contam junto com a música, então peça os stems.
6. **Eu analiso o áudio real** (`testes/analisar_musica.py`):
   - andamento e o instante de cada batida e compasso (no teste, 84 BPM certos e cada batida a 15 ms da real);
   - energia, trocas de seção e silêncios;
   - com a faixa de voz, o instante de cada palavra cantada.
7. **A partitura da conversa:** cada mensagem é presa a um acontecimento da música (uma palavra cantada, o primeiro tempo do refrão, um silêncio), como as ações do Cobaia eram presas às palavras da narração. Se a música gerada sair diferente do planejado, **a conversa se adapta à música, e a música não é mexida**.
8. **Regras automáticas:**
   - toda mensagem fica legível pelo tempo necessário (até 14 caracteres por segundo, mais 0,8 s);
   - nada importante chega enquanto a pessoa ainda lê a anterior;
   - o "digitando…" tem duração coerente com o tamanho da mensagem;
   - as horas e os "visto" fazem sentido.

## 6. O sistema técnico

Está em `zappsong/` (pasta própria no mesmo repositório, separada do Cobaia).

| Peça | Estado | O que faz |
|---|---|---|
| `motor/chat.js` | **feito e testado no protótipo** | a interface inteira, como função do tempo, a partir de um roteiro em dados |
| `motor/marca.js` | **feito** | os três logos, a marca escrita, o fundo que respira com a música e o cartão "tocando agora" |
| `motor/render.js` | **feito** | 1080p a 30 qps, H.264 + AAC 320k; 28 s renderizam em 24 s |
| `motor/som.js`, `motor/camera.js` | copiados do Cobaia | síntese dos sons da interface (próprios, nenhum copiado de app) e câmera suave |
| `testes/analisar_musica.py` | **feito**; letra cantada ainda **não testada** | batidas, energia, seções, silêncios e a imagem do mapa da música |
| partitura (`episodios/<ep>/partitura`) | a fazer | a conversa presa a âncoras da música (`L3.fim`, `refrao1`, `compasso 32`) |
| `testes/conferir_leitura.py` | a fazer | tempo de leitura, sobreposição e coerência de horas |
| `testes/qa_quadros.js` | a adaptar do Cobaia | texto cortado e balão fora da tela |
| prévia "como no celular" | a fazer | o vídeo em 25% do tamanho, para conferir a leitura |
| corte vertical para Shorts | a fazer | o mesmo roteiro renderizado em 1080×1920: a coluna vira a tela inteira |
| thumbnails, banner, perfil | a fazer depois da escolha do logo | o mesmo método do Cobaia |
| manual, decisões, Arquivo Mestre | começa agora (`DECISOES.md`) | o Arquivo Mestre do ZappSong sai com o primeiro episódio aprovado, com as mesmas ferramentas do `prontmestre/` |

Como rodar: `cd zappsong && ./preparar.sh && node motor/render.js prototipo --versao teste`.

## 7. Riscos e como tratar

| Risco | Tratamento |
|---|---|
| **"Conteúdo inautêntico" (parecer modelo pronto) e não monetizar** | história e música originais em todo vídeo, os três modos narrativos alternados, temporada com personagens, variações visuais por episódio (hora do dia, situação, tipo de mensagem) e nada de produção em massa |
| **Música de IA precisa ser declarada** | "Uso de IA: Sim" em todo vídeo, já no padrão de envio |
| **Limite de downloads e direito comercial do Suno** | ouvir e escolher no app; baixar só a versão final (com stems); gerar e baixar sempre com o plano pago ativo; registrar cada música (data, plano, link) em `DECISOES.md` |
| **O Suno mudou de modelo (v6) e os tutoriais estão velhos** | configuro só pelo que aparece nas suas telas |
| **Content ID com reclamação falsa** (música de IA parecida com algo registrado) | guardar o link e a data de geração de cada música como prova; antes de publicar, subir como "não listado" para ver se aparece reivindicação |
| **Letra cantada difícil de alinhar** (o reconhecedor erra mais no canto) | usar a faixa de voz separada, a letra como dica e uma ferramenta para corrigir à mão os pontos em que o reconhecedor errar |
| **Leitura: muita coisa para ler com a música tocando** | regra automática de leitura, letra de 42 px, mensagens curtas, e as mensagens longas nas pausas instrumentais |
| **Parecer novela** | guia de estilo de cada personagem, revisão em voz alta e teste com 2 ou 3 pessoas antes de publicar |
| **Uso de marca de terceiros** | app próprio, sem logo nem cores do WhatsApp ou do iMessage |
| **Pessoas reais** | só você (com autorização registrada) e personagens fictícios; a imagem da personagem não pode lembrar alguém conhecido |
| **Arquivo grande** (a fonte de emoji tem 25 MB) | ela vai em fatias no Arquivo Mestre, como os wav do Cobaia |

## 8. Plano de testes

**Automáticos, a cada render:**
1. tempo de leitura de cada mensagem e sobreposição de leituras (`conferir_leitura.py`);
2. sincronia: cada mensagem presa à âncora certa da música, com o erro medido em milissegundos;
3. texto cortado ou balão fora da coluna (`qa_quadros.js` adaptado);
4. ortografia dos textos de tela com uma lista de exceções do jeito de escrever de cada personagem (o "vc" é proposital; "voçê" é erro);
5. coerência: as horas sempre crescentes, o "visto" depois de "online" e o "digitando…" antes da mensagem;
6. volume: a música chega como o Suno entregou, os sons da interface ficam no máximo −15 dB abaixo dela, o pico fica ≤ −1 dBTP e nada é comprimido na música;
7. prévia a 25% para conferir a leitura no celular.

**Artísticos (os testes automáticos não bastam):**
1. eu assisto quadro a quadro e em tempo real, uma vez sem som e uma vez só ouvindo;
2. **você assiste no celular**, como espectador, e diz onde sentiu falso, rápido ou lento;
3. antes de publicar o primeiro vídeo, mostrar para 2 ou 3 pessoas do público e perguntar só "o que aconteceu na história?" e "em que momento você sentiu algo?";
4. depois de publicar: retenção aos 30 s e no refrão, e a taxa de cliques de cada thumbnail (teste A/B).

## 9. O que preciso de você

**Capturas de tela do Suno** (pelo computador, se der, com a tela inteira):
1. A tela de **criar música** no modo mais completo (Custom/Avançado, ou o nome que aparecer), com todos os campos visíveis: letra, estilo, título e o seletor de **modelo aberto** (para eu ver a lista).
2. Cada **opção extra aberta**: o que aparecer como "More options", "Advanced", controles deslizantes, "excluir estilos", gênero da voz, modo de letra etc. Uma captura para cada menu aberto.
3. O menu de **Persona / Voices / vozes**, se existir na sua conta.
4. O menu de **editar** uma música já gerada (os três pontinhos): cover, extend, replace, editor ou o que tiver.
5. O menu de **download** aberto (MP3, WAV, vídeo, **stems**).
6. A página do seu **plano**: Pro ou Premier, créditos e **downloads restantes no mês**.
7. Se aparecer, a tela da letra com o tempo de cada linha (algumas versões mostram a letra sincronizada).

**Personagens:**
- **A sua foto** para o personagem masculino:
  - de frente, com luz natural, sem óculos escuros, fundo simples, rosto ocupando metade da foto, com pelo menos 1000 px;
  - e uma confirmação por escrito de que autoriza o uso dela no canal.
- **A personagem feminina**, para você gerar por IA. Use sempre o mesmo texto para manter a mesma pessoa:
  > Mulher brasileira fictícia, 24 anos. Pele morena clara com subtom quente; cabelo castanho-escuro ondulado na altura dos ombros, com franja cortininha leve; olhos castanhos grandes; sobrancelhas naturais; poucas sardas no nariz; uma pinta pequena perto do canto direito da boca (o traço que identifica a personagem); argolas douradas pequenas; maquiagem leve. Expressão tranquila com meio sorriso. Moletom bege, luz de abajur quente de um lado e luz fria de tela do outro, fundo de quarto desfocado. Foto de celular realista, de frente, enquadramento do peito para cima, formato quadrado. Não deve se parecer com nenhuma pessoa famosa.
  - Preciso de **1 foto de perfil** e, depois, de 3 ou 4 fotos da **mesma** pessoa em situações diferentes (para fotos enviadas no chat e para as thumbnails).
  - Na ferramenta de IA, use a mesma "semente" (seed) ou a função de manter o personagem, se ela tiver.

**Decisões:**
1. O @zappsong é o seu canal antigo? Usamos ele e deixamos os vídeos antigos **privados** (sem apagar) quando a identidade nova estrear, ou criamos outro canal?
2. Qual logo: A, B ou C? Alguma cor que você não quer?
3. Dupla fixa numa temporada, ou personagens novos a cada vídeo?
4. Fazemos **Shorts**? No seu canal antigo eles trouxeram mais gente. Minha proposta é um Short por música, com o trecho mais forte e "a história completa no canal", e não a música cortada em 4 partes.
5. Os nomes dos personagens: Theo e Lívia, ou você prefere outros?
6. Opcional: os vídeos antigos (ou links) para eu ver o movimento e a sincronia que você fazia antes.

## 10. Próximas etapas

1. **Você:** as capturas do Suno, as fotos e as decisões do §9.
2. **Eu:**
   - pesquisa funda de temas e do mercado brasileiro de música com conversa (canais, comentários, buscas);
   - três ideias de história para o episódio 1, com o modo narrativo de cada uma;
   - a escolhida em roteiro completo, com a letra.
3. **Eu:** as configurações exatas do Suno para essa música, a partir das suas telas.
4. **Você:** gera de 2 a 4 versões, ouve, escolhe e baixa a melhor com os stems.
5. **Eu:**
   - análise da música real;
   - a partitura da conversa;
   - as ferramentas que faltam (`conferir_leitura`, QA, prévia de celular);
   - o render do episódio 1.
6. **Você** assiste no celular e dá o retorno. **Eu** ajusto.
7. **Eu:** a identidade final do canal (logo, banner, perfil, descrição), as thumbnails A/B/C, os títulos, a descrição, as tags, as configurações de envio e o Short.
8. **Você** publica. **Eu** registro os números e começo o episódio 2.
9. Com o primeiro episódio aprovado: o manual do ZappSong e o Arquivo Mestre dele.

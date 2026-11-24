# ZappSong · diagnóstico do repositório (24/11/2026)

O que existe, o que dá para aproveitar, o que falta e como vamos trabalhar. As decisões do dono estão em `DECISOES.md` e `.kiro/steering/zappsong.md`.

## 1. Resumo

- **O motor do ZappSong chegou inteiro na nova conta.** O protótipo renderizou de novo em 23 s e saiu idêntico byte a byte ao aprovado. A análise de música também deu o mesmo resultado.
- **O conhecimento dos projetos anteriores está todo aqui.** Cobaia (manual com 13 capítulos, decisões, motor e testes), Quase Disse (motor, episódios e decisões) e Bovonel (arquivo mestre, estilo e ferramentas). O Arquivo Mestre do Cobaia está íntegro: os 37 pacotes conferem com o `SHA256SUMS.txt`.
- **Não encontrei as capturas do Suno, as duas fotos do dono nem as imagens da personagem feminina** (§3). Sem as capturas, ainda não dá para escrever as configurações do Suno.

## 2. O que existe no repositório (2,8 GB, 1.499 arquivos)

| Onde | O que é | Situação para o ZappSong |
|---|---|---|
| `zappsong/` | o projeto novo: motor da conversa, análise de música, proposta, pesquisa, referências (Biollo e Beluga), logos e protótipo de 28 s | **ativo**. Funciona (§1) |
| `cobaia/` | o canal Cobaia Profissional: motor, testes, manual, episódios 1 e 2 (o ep02 v2 é a referência de qualidade) | **fonte de método e ferramentas**. Histórico: não mexer |
| `prontmestre/` | Arquivo Mestre do Cobaia: 37 pacotes, restauração e teste de fidelidade | **modelo** para o Arquivo Mestre do ZappSong. Hoje ele **não** cobre o `zappsong/` |
| `quase-disse/` | canal Quase Disse: motor, 2 episódios e 3 provas | **fonte de método**. Material original do dono: não mexer |
| `referencia-bovonel/` | canal Bovonel: arquivo mestre, estilo, ferramentas e o vídeo 06 | **fonte de lições**. Material original do dono: não mexer |
| `2/` e partes de `1/` | o "Prompt Mestre" antigo: pesquisas (MONKE, mercado), aprendizados, método, arquitetura, som e publicação | **fonte de lições** |
| `1/` a `7/`, `EFEITOS/`, `MUSICAS/`, `Fonte Essenciais/`, sons da raiz… | o pacote de edição do dono (fundos, telas verdes, gifs, sons, músicas) | **não usar sem verificar a licença**: há músicas e sons protegidos (Toy Story, Batman, Resident Evil…), com risco de Content ID |

As pastas `1/` a `7/` só dividiram o envio ao GitHub; não são categorias.

## 3. Os materiais que você disse ter enviado

| Material | Encontrei? | Onde procurei |
|---|---|---|
| Capturas do Suno pago | **não** | todas as 9 branches e as 102 versões do histórico do git. Também abri todas as imagens com nome de foto ou captura (`Screenshot_…`, `IMG_…`, `2023…`) |
| As 2 fotos do dono | **não** | idem. As fotos com nome de câmera são fundos, telas verdes e um filhote |
| Imagens da personagem feminina | **não** | idem |

O repositório `tinaluciano/ZappSong` foi criado hoje às 19:26 (UTC), com o mesmo conteúdo do repositório antigo. Depois disso não entrou nenhum arquivo novo. **Provavelmente o envio ficou no repositório antigo, numa conta que eu não acesso, ou não terminou.** Também não encontrei um repositório chamado `zap`: o que tenho aberto é `tinaluciano/ZappSong`.

**Para enviar:** use `referencias/suno/capturas/`, `referencias/personagens/ele/` e `referencias/personagens/ela/`. As instruções estão no `SUNO.md` e no `README.md` dessas pastas.

## 4. O que falta ou está desatualizado

**Materiais do dono:** os três itens do §3.

**No motor do ZappSong** (planejados no `PROPOSTA.md` §6, ainda não feitos):

| Peça | Para que serve |
|---|---|
| partitura com âncoras na música (`refrao1`, `verso3.fim`, `compasso 32`) | hoje o protótipo usa contas de batida escritas à mão, e nada lê o `musica.json` |
| alinhamento da letra **cantada** | só foi testado com fala. Voz cantada sobre instrumental é mais difícil; os stems do Suno ajudam |
| detecção de compasso e de andamento que muda | hoje a grade tem andamento fixo e supõe 4/4 |
| `conferir_leitura.py` | tempo de leitura, sobreposição e horas coerentes |
| `qa_quadros.js` | balão cortado e texto fora da tela (adaptar do Cobaia) |
| `conferir.py` | volume e pico no mp4 final (adaptar do Cobaia) |
| prévia "como no celular" | conferir a leitura no tamanho real |
| thumbnails, banner, foto de perfil | depois da escolha do logo |
| Arquivo Mestre do ZappSong | depois do primeiro episódio aprovado |

**Detalhes do motor:**
- "relógio" (pulo de horas) não foi implementado;
- só existe conversa a dois (falta grupo e dueto);
- a onda do áudio é desenhada, não vem do som real.

**Links antigos:** `Kerleyteodoro/Canal-novo` aparecia nos documentos.
- **Corrigido** em `zappsong/BAIXAR.md`.
- **Não mexido** no manual do Cobaia e no `prontmestre/`. São histórico, e o gerador do Arquivo Mestre (`montar_arquivo_mestre.py`, linha 289) escreve o nome antigo de novo. Corrijo quando formos fechar um Arquivo Mestre.

**Faltas antigas, que não afetam o ZappSong:**
- vozes Piper e ambientes (refeitos pelo `preparar.sh`);
- a narração mp3 do Bovonel 06;
- o estudo dos três filmes (DISCIPLINE e outros), que nunca chegou;
- as partes 1080p do Cobaia ep01 (refeitas por render).

## 5. O que aproveitar e o que não copiar

### Aproveitar (técnica e método)

| De onde | O quê | No ZappSong |
|---|---|---|
| Cobaia | cada quadro como função do tempo; "um contato = um instante" para imagem e som; âncora por palavra `T.W()`, com erro se a palavra não existe | âncora na **palavra cantada**, na batida ou na seção |
| Cobaia | alinhamento (`voz.py`): Whisper com o texto como dica, +68 ms, reancoragem nas pausas, que levou o erro de 92 para 30 ms (no ep02, 8 ms) | base do alinhamento da letra, usando o stem de voz |
| Cobaia | master com ganho fixo e limitador a 192 kHz; −14 LUFS e pico ≤ −1,5 dBTP **medidos no mp4**; AAC 320k | medir a música do Suno antes de mexer: ela já vem masterizada |
| Cobaia | QA quadro a quadro, folhas de quadros, comparação com a versão anterior | balão cortado, sobreposto ou fora da coluna |
| Cobaia | entrega em partes sem recompressão (< 95 MB), cópia 720p para revisão | igual |
| Cobaia | thumbnails só com o vídeo pronto; 3 opções A/B/C com prévia no feed; títulos com no máximo ~60 caracteres | thumbnail com a tela da conversa (lição do Biollo) |
| Quase Disse | a palavra escrita como objeto com peso; o silêncio no momento-chave; corte para quem espera a resposta; revisão sem som e com som | o "digitando…" que some e a mensagem apagada são os nossos silêncios |
| Quase Disse | celular: grave não cresce, corpo entre 300 e 800 Hz; som agudo curto começa 8 a 10 dB mais baixo; impactos em grupo somam | os sons da interface por baixo da música |
| Bovonel | "as coisas aparecem de acordo com a voz" (o principal para o dono); `repeticao.mjs`; "muito repetitivo" | a letra e a conversa não repetem a mesma informação |
| MONKE | a embalagem decide (13 mil × 1,8 milhão com o mesmo tema); tema concreto | título = frase de conversa ou premissa |

### Erros já superados que não podem voltar

- Animar antes de existir o áudio (Bovonel v01).
- Zoom forte e câmera nervosa. Dinamismo é movimento lento e contínuo (Cobaia v6).
- Pedaço de objeto na borda do quadro (Cobaia v5). Aqui: balão cortado.
- Som de preenchimento, som de escrita artificial e efeitos no nível da voz.
- Volume "respirando": o loudnorm virava modo dinâmico sozinho.
- Pico medido no wav e não no mp4.
- Repetir a estrutura e as piadas do episódio anterior: "o formato fica, o jeito de contar muda".
- Primeiros 30 s que dependem de ter visto o episódio anterior.
- Caractere que a fonte não tem (virava quadrado). Aqui, os emojis.
- Render em segundo plano, que morre no ambiente.
- Thumbnail feita antes do vídeo pronto.
- Título com "conversa fake" e foto ao lado de cada balão (canal antigo).

### Não copiar

- A Cobaia, o habitat, o caderno, o carimbo e o formato de experimento.
- O prédio e o elenco do Quase Disse, o traço desenhado e a paleta noturna dele.
- Os gráficos e as "fatias" do Bovonel.
- Os roteiros e as piadas de todos eles.
- Do Cobaia, a regra "sem música de fundo": aqui a música **é** o produto.

## 6. Pergunta: os personagens

No retorno anterior, você escolheu **personagens diferentes a cada vídeo** (antologia). Agora você disse que **o personagem masculino é baseado nas suas fotos** e que **a personagem feminina precisa de consistência**. As duas coisas juntas indicam um **elenco fixo**. Há dois caminhos:

1. **Casal fixo, histórias independentes.** Os mesmos dois rostos e nomes, e cada vídeo é uma história completa (como o Beluga, com o mesmo elenco em situações novas). O canal ganha rostos reconhecíveis, e ninguém precisa ver o vídeo anterior.
2. **Os mesmos rostos como "atores", com nomes e papéis novos a cada música.** Mais liberdade, mas pode confundir quem vê dois vídeos seguidos.

**Minha recomendação: o 1.** Ele protege a regra dos primeiros 30 s, ajuda contra o "conteúdo inautêntico" (a identidade fica no elenco e na escrita, não num modelo pronto) e combina com a consistência que você pediu. **Preciso da sua confirmação.**

## 7. Organização proposta (sem apagar nem mover o que existe)

```
ZappSong/                  (repositório)
├── zappsong/              o canal novo: tudo o que é do ZappSong mora aqui
│   ├── README.md · DIAGNOSTICO.md · PROPOSTA.md · PESQUISA.md · REFERENCIAS.md · DECISOES.md · BAIXAR.md
│   ├── referencias/
│   │   ├── personagens/ele/ · ela/     as fotos aprovadas (criado agora, aguardando envio)
│   │   └── suno/SUNO.md · capturas/    o guia dos controles do Suno (criado agora, aguardando envio)
│   ├── musicas/<ep>/                   ficha de cada música: letra, estilo, configurações, data e link (a criar no ep01)
│   ├── episodios/<ep>/                 roteiro da conversa + partitura + episodio.js
│   ├── motor/ · testes/ · canal/ · assets/ · propostas/
│   └── MANUAL/                         o manual do ZappSong, a partir do ep01 aprovado
├── cobaia/ · prontmestre/              histórico do Cobaia (consulta; não mexer)
├── quase-disse/ · referencia-bovonel/ · 2/   histórico dos outros canais (consulta; não mexer)
└── 1/ a 7/ e a raiz                    pacote de edição (só com licença verificada)
```

**Por que não mover o histórico para uma pasta `arquivo/`:** mover 1.400 arquivos e 2,7 GB quebraria os caminhos citados no manual do Cobaia, no Arquivo Mestre e nas regras. O ganho seria só visual. A separação fica garantida pela regra "tudo do ZappSong em `zappsong/`" e pelo mapa acima.

**Ferramentas:** o ZappSong continua com **cópias próprias** das ferramentas do Cobaia (como já fez com `som.js` e `camera.js`), com a origem anotada no topo. Assim, mudar o ZappSong nunca quebra o Cobaia aprovado.

## 8. Como vamos trabalhar em cada música

1. **Eu:** três ideias de história, cada uma com o modo narrativo (A música enviada, B rascunho, C trilha, D dueto). Você escolhe uma.
2. **Eu:** a história em cenas da conversa e a letra escrita para ela, deixando os espaços para o "digitando…" e para a revelação no refrão.
3. **Eu:** a ficha do Suno: título, letra com as marcações que o seu Suno aceita, estilo e cada configuração, com o nome exato da tela.
4. **Você:** gera, ouve no app, escolhe uma versão e baixa **só ela, com os stems**.
5. **Eu:** análise da música real, partitura da conversa, render, conferências automáticas e revisão quadro a quadro.
6. **Você:** assiste no celular e dá o retorno. **Eu** ajusto e preparo thumbnails, títulos e publicação.

## 9. Próximo passo

1. **Você** envia as capturas do Suno e as imagens dos personagens (§3) e responde à pergunta do §6. Duas decisões do `PROPOSTA.md` §9 continuam abertas: o logo (A, B ou C) e os nomes dos personagens.
2. **Eu**, enquanto isso: as três ideias de história do episódio 1, que não dependem do Suno.
3. **Eu**, com as capturas: o `SUNO.md` completo e a ficha da primeira música.

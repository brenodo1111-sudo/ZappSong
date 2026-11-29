# ZappSong · diagnóstico do repositório (24/11/2026)

O que existe, o que dá para aproveitar, o que falta e como vamos trabalhar. As decisões do dono estão em `DECISOES.md` e `.kiro/steering/zappsong.md`.

## 1. Resumo

- **O motor do ZappSong chegou inteiro na nova conta.** O protótipo renderizou de novo em 23 s e saiu idêntico byte a byte ao aprovado. A análise de música também deu o mesmo resultado.
- **O conhecimento dos projetos anteriores está todo aqui.** Cobaia (manual com 13 capítulos, decisões, motor e testes), Quase Disse (motor, episódios e decisões) e Bovonel (arquivo mestre, estilo e ferramentas). O Arquivo Mestre do Cobaia está íntegro: os 37 pacotes conferem com o `SHA256SUMS.txt`.
- **Atualização (24/11/2026, mais tarde):** as capturas do Suno e as imagens dos personagens estavam na branch `zappsong-proposta` e já foram organizadas (§3). O guia do Suno está pronto, e a pergunta do §6 foi respondida (antologia).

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

**Atualização:** os materiais chegaram depois da primeira busca, na branch `zappsong-proposta` (pastas `Screenshots/` e `ia imagens homem e mulher/`). Foram trazidos para esta branch e organizados com `git mv`:

| Material | Agora em | O que tem |
|---|---|---|
| 89 capturas do Suno | `referencias/suno/capturas/captura_01.png` a `_89.png` | criar, modelos, mais opções, vozes, discurso, sons, visuais, estúdio, biblioteca e menus. Guia: `referencias/suno/SUNO.md` |
| 3 imagens "homem" | `referencias/personagens/rostos/H01/` | o mesmo homem nas 3 |
| 5 imagens "mulher" | `rostos/M02/` (4) e `rostos/M01/` (1) | duas mulheres diferentes: a "mulher 01" não é a mesma das outras quatro |

As duas fotos originais do dono não vieram separadas. Se o H01 foi feito a partir delas, está registrado em `DECISOES.md`.

## 4. O que falta ou está desatualizado

**Materiais do dono:** recebidos (§3). Do Suno, faltam só as janelas do Download e do Get stems e a tela do plano (`referencias/suno/SUNO.md` §5).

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

## 6. Os personagens (respondido)

**Resposta do dono:** "diferentes mesmo e nao casal", e "quem vai decidir e vc". É uma **antologia**, e a recomendação de casal fixo que estava aqui foi descartada.

**O que ficou decidido** (detalhes em `DECISOES.md` e `referencias/personagens/README.md`):
- cada rosto é um personagem de um episódio só;
- de um episódio para o seguinte, mudam pelo menos dois traços;
- os nomes nunca se repetem;
- a "consistência" vale **dentro** do episódio: a mesma pessoa na foto de perfil e nas fotos enviadas;
- a identidade do canal fica na marca (logo A), na interface e no jeito de escrever, e não num rosto.

## 7. Organização proposta (sem apagar nem mover o que existe)

```
ZappSong/                  (repositório)
├── zappsong/              o canal novo: tudo o que é do ZappSong mora aqui
│   ├── README.md · DIAGNOSTICO.md · PROPOSTA.md · PESQUISA.md · REFERENCIAS.md · DECISOES.md · BAIXAR.md
│   ├── referencias/
│   │   ├── personagens/rostos/H01 · M01 · M02…   os rostos de IA e o elenco por episódio
│   │   └── suno/SUNO.md · capturas/              o guia dos controles do Suno e as 89 capturas
│   ├── musicas/<ep>/FICHA.md           ficha de cada música: letra, estilo, configurações, data e link (ep01 criada)
│   ├── episodios/<ep>/                 ideias, roteiro da conversa, partitura e episodio.js (ep01: IDEIAS.md)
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

**Atualização:** os itens que estavam aqui foram feitos:
- o `SUNO.md` completo;
- as três ideias do ep01 (`episodios/ep01/IDEIAS.md`);
- a ficha da primeira música (`musicas/ep01/FICHA.md`);
- o logo A e os nomes decididos.

1. **Você:** gerar "Ainda é esse número?" com a ficha, escolher uma versão e baixar só ela, com os stems.
2. **Eu**, enquanto isso: as peças do motor que não dependem da música (`conferir_leitura.py` e a partitura com âncoras).
3. **Eu**, com a música: análise, partitura da conversa, render e conferências.

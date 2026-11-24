# 4 · Como produzir um episódio do zero, na prática

Este texto mostra **como** cada etapa é feita, com os comandos e com trechos reais do episódio 2 aprovado (`cobaia/episodios/ep02-21-dias/`). O detalhe técnico de cada peça está no manual (`cobaia/MANUAL/03` a `09`). Aqui está o caminho inteiro, em ordem, com o porquê de cada escolha.

Todos os comandos rodam dentro de `cobaia/`, depois do `./preparar.sh` (ver `02_GUIA_DE_RECUPERACAO.md`).

## 0. Como o sistema funciona (5 ideias)

1. **Não existe editor de vídeo.** Tudo é código: o desenho, a animação, a câmera, os sons e a mixagem. Node.js com `@napi-rs/canvas` desenha; Python cuida da voz; o ffmpeg codifica.
2. **Cada quadro é uma função do tempo:** `desenhar(g, t, T)` desenha o instante `t` num canvas de 1920×1080, sem estado entre quadros. Qualquer instante pode ser renderizado sozinho, e as folhas de quadros mostram exatamente o que o vídeo vai mostrar.
3. **A narração manda no tempo.** O episódio é uma lista de **blocos**, cada um preso a uma fala (`{ id: 'um1', fala: 'L13', antes: 0.35, depois: 0.25 }`). A duração do bloco é `antes + duração da fala + depois`. Muda a gravação, o vídeo inteiro se reajusta sozinho.
4. **Toda ação ligada à fala usa a palavra:** `T.W('L13', 'dia').ini` é o segundo exato em que a palavra "dia" começa no vídeo final. Se a palavra não existe, o código dá erro (é um aviso útil).
5. **Um contato é um instante:** `C('calendário arrancado', t)` registra o instante, e a imagem e o som usam o mesmo `t`.

Mapa do motor (`cobaia/motor/`):

| Arquivo | Papel |
|---|---|
| `tempo.js` | linha do tempo: `T.B(id)`, `T.W(fala, palavra, n)`, `T.fala(id)`, `T.total` |
| `desenho.js` | primitivas: forma com contorno que ferve, traço à mão, olho, boca, curvas (`fr`, `suave`, `voltaAtras`, `mola`) |
| `cobaia.js` | o rig da protagonista: `cobaia(g, x, y, esc, pose)` devolve onde ficaram mãos, olhos, boca e topo |
| `atuacao.js` | expressões (`EXPR`), gestos com antecipação, piscar automático; `atuacao([...eventos])` vira uma função `pose(t)` |
| `camera.js` | câmera por quadros-chave com deriva, respiração e tremida (`chaves`, `viva`, `camada`) |
| `caderno.js` | a prancheta como dados: páginas, linhas pautadas, câmera fixa (`camFixa`) |
| `escrita.js` | escrita à mão letra por letra; o som sai do mesmo plano |
| `habitat.js`, `kit.js`, `objetos.js`, `acampamento.js` | cenário, luva, despertador, prancheta, carimbo, copo, calendário, pilha de papel etc. |
| `letras.js` | a fala escrita em peças de madeira que caem |
| `luz.js` | luz pontual, brilho, vinheta, grão, escurecer |
| `ik.js` | braço de tamanho fixo e o relatório de alcance (precisa dar 0,0 px) |
| `som.js`, `sfx.js` | síntese a 48 kHz e a biblioteca de efeitos (todos sintetizados) |
| `voz.py` | voz-guia, alinhamento da gravação, montagem por fala |
| `render.js` | mixagem, master, vídeo H.264, `.srt`, planilha de som, relatório |
| `conferir.py`, `qa.js`, `folha.js` | conferências |

Estrutura de um episódio (modelo: ep02):

```
episodios/epNN-tema/
  FONTES.md      fatos e estudos, fala por fala
  ROTEIRO.md     mapa de retenção e o que acontece na imagem em cada bloco
  GRAVAR.md      o texto que o dono lê (L1, L2...)
  falas.json     [{ "id": "L1", "texto": "..." }]   exatamente o que é dito (o .srt sai daqui)
  textos.json    todo texto que aparece na tela
  episodio.js    junta tudo: FPS 24, blocos, desenhar, som, EQ da voz
  cenas.js       blocos, marcas, atuação, câmera, desenho
  som.js         efeitos e ambiente, por camadas
  narracao/      voz48k.wav, tempos.json, relatorio.txt (gerados pelo voz.py)
  PUBLICACAO.md  títulos, descrição, capítulos, tags
```

## 1. Pesquisar e escolher o tema

- **De onde vêm os temas:** a lista da `BIBLIA.md` §11. Critérios: busca alta no Brasil, promessa testável em casa e evidência disponível. Exemplos: "acordar às 5 da manhã", "21 dias para criar um hábito", "banho gelado", "dopamine detox".
- **O teste do tema:** dá para mostrar a Cobaia tentando do jeito da internet, falhando de um jeito engraçado e reconhecível, e depois tentando do jeito que a ciência diz? Se não dá, o tema não serve para o formato.
- **Não decida o veredito antes da pesquisa.** A hipótese da BIBLIA é só um ponto de partida. No ep02 a hipótese era MITO e a pesquisa confirmou; poderia não ter confirmado.

## 2. Verificar informações e organizar as fontes

- Procure o **estudo primário** (PubMed, a revista, a universidade), não a matéria que fala dele.
- Para cada fato que a narração vai dizer, uma linha no `FONTES.md`:

  | Fala | O que a narração diz | Fonte e o que ela mostra |
  |---|---|---|
  | L25–L33 | Londres, quase 100 pessoas, 12 semanas, 66 dias em média, de 18 a mais de 8 meses | Lally et al. 2010, Eur J Soc Psychol 40(6):998–1009, doi:10.1002/ejsp.674. 96 participantes (82 com dados), 84 dias, mediana 66 (18–254) |

- **Confira os links** e os títulos (o ep02 conferiu os IDs do PubMed pela API do NCBI).
- **Marque o que é encenação** (o resultado da Cobaia) e os cuidados de honestidade. Ex. do ep02: "em média" na fala, "mediana" no artigo; "automático" é autorrelato.
- Guarde as fontes de reserva (pesquisadas, mas fora do roteiro) no fim do `FONTES.md`.

## 3. Escrever o roteiro

1. **Estrutura fixa** (`03_IDENTIDADE_DO_CANAL.md` §8): promessa, gag antes de 25 s, protocolo, tentativa ingênua, estudo, virada, tentativa certa, veredito, gancho e inscrição.
2. **Escreva o mapa de retenção** no `ROTEIRO.md`, com o tempo aproximado e o que segura o espectador em cada trecho. Ex. do ep02: "0–8 s: a promessa em uma frase e uma pergunta que só é respondida em ~1:35".
3. **Escreva as falas** no `GRAVAR.md`, numeradas, com notas de tom entre colchetes. Regras de texto:
   - frases curtas, uma ideia por fala;
   - cada número dito uma vez;
   - a narração não descreve a imagem;
   - o tom é seco, como um relatório de laboratório: as piadas funcionam **sem** tom de piada.
4. **Copie as falas para `falas.json`** (exatamente o que será dito) e todo texto de tela para `textos.json`.
5. **Confira a repetição:** ponha as falas num `narracao-texto.txt` (um parágrafo por bloco) e rode `node testes/repeticao.mjs <pasta>`. Ela aponta números repetidos, palavras em excesso e frases parecidas. Os avisos que sobram precisam ser de propósito (no ep02, a receita repete a regra do estudo).
6. **As três perguntas antes de mandar gravar** (`DECISOES.md`, 22/11):
   1. existe uma pergunta aberta nos primeiros 15 s?
   2. o espectador se reconhece na tentativa da Cobaia?
   3. há mais de ~30 s seguidos só de informação, sem reação da Cobaia?
7. **Compare com os episódios anteriores:** a piada que repete e a virada são novas? Os primeiros 30 s funcionam para quem nunca viu o canal?

## 4. Criar piadas, situações, reviravoltas e momentos de retenção

Como as piadas do ep02 foram construídas (receitas reutilizáveis, não para copiar):

| Mecanismo | Exemplo do ep02 | Como foi feito |
|---|---|---|
| Exagero imediato | "Então a Cobaia escolheu um." / "Ou dez." | Duas falas separadas. A lista cai logo depois de "Ou dez" (`T.fala('L4').fim − 0.12`), com o rolo batendo no chão. |
| Lista lida sem emoção | L5, nove hábitos | A câmera desce pela lista item a item, em `W('L5', 'Academia')`, `W('L5', 'Inglês')`... |
| Callback que funciona sozinho | "E acordar às cinco. De novo." | Quem viu o ep01 ri; quem não viu entende. |
| Piada que repete | "Dia um." ×3 | Mesmo plano, cada vez mais cansada: olheira 0,35, 0,65 e 0,95; pausas 0,35/0,25, 0,25/0,3 e 0,35/0,95 (antes/depois); a pilha de papel cresce. |
| Número vira reação | "Três vezes o que a Cobaia tinha planejado." | Mais dois calendários aparecem no vidro (`m.calExtra`), ela olha para cima, se assusta e olha para a câmera. |
| O dado fecha a piada | "Ninguém precisou voltar pro dia um." | A câmera vai para a Cobaia olhando a pilha de calendários, com expressão culpada. |
| Ação antes do comentário | "Ela esqueceu no dia doze." | O alarme toca e ela volta a dormir **antes** da fala; corte seco na pausa para o dia 31. |
| Final que fecha a ideia | "Se inscreve... Agora é um hábito." | O carimbo pequeno "HÁBITO AUTOMÁTICO" entra **depois** da última palavra. |

**Reviravolta do ep02:** a pergunta da L2 ("quem disse isso?") volta na L20 com uma resposta que ninguém espera (um cirurgião plástico falando de nariz). **Retenção:** pergunta aberta cedo, identificação (lista de ano-novo), nenhuma sequência longa só de dados (a L29 quebra o estudo no meio).

## 5. Planejar cenas e animações

- **Uma lista de blocos, presos às falas.** Trecho real (`cenas.js` do ep02):

  ```js
  const B = (id, fala, antes, depois, tipo, pag) => ({ id, fala, antes, depois, tipo, pag });
  const blocos = [
    B('abre', 'L1', 1.0, 0.25, 'hab'), B('qualquer', 'L2', 0.15, 0.5, 'hab'),
    B('um1', 'L13', 0.35, 0.25, 'hab'), B('um2', 'L14', 0.25, 0.3, 'hab'), B('um3', 'L15', 0.35, 0.95, 'hab'),
    B('pergunta', 'L20', 0.7, 0.2, 'pag', 'ficha'),            // página "ficha" na prancheta
    B('doze', 'L39', 1.3, 0.6, 'cama'),                         // 1,3 s antes: o alarme e ela dormindo, antes da fala
    { id: 'carimbo', dur: 2.2, tipo: 'pag', pag: 'veredito' },  // bloco sem fala
    { id: 'final', dur: 12, tipo: 'final' },
  ];
  ```

- **Tipos de plano:** `hab` (habitat de pé), `cama` (noite e madrugada), `pag` (prancheta; blocos seguidos com a mesma página continuam o plano, sem recomeçar a câmera), `final` (tela final).
- **Intervalos entre falas** (ep02): mesma ideia ~0,5 s; troca de plano ~1 s; troca de seção ~2 s; antes de piada, pausa curta; depois de piada, 0,9 a 1,2 s de reação.
- **Lugares como constantes**, para nada depender de número solto. Ex.: `const CAL = { x: 1560, y: 700, esc: 0.62 }`, `const PILHA = { x: 1250, y: 850 }`, `const TRACOS = { x: 1010, y: 335 }`.
- **Marcas:** todos os instantes da cena, calculados das palavras:

  ```js
  m.listaCai = C('a lista cai e desenrola', T.fala('L4').fim - 0.12);
  m.listaChao = C('rolo da lista bate no chão', m.listaCai + 0.55);
  m.itens = ['Academia', 'Inglês', 'Ler', ...].map((p) => W('L5', p));
  m.corte31 = W('L39', 'e', 1) - 0.28;   // corte seco na pausa antes de "E no dia trinta e um"
  ```

- **Câmera dos planos do habitat:** quadros-chave por bloco, com deriva lenta. Ex.: `case 'um3': keys = [{ t: p.ini, cx: 1490, cy: 640, z: 1.9, dz: 0.014 }]`. Zooms aprovados: corpo inteiro 1,3 a 1,6; cama 1,5 a 1,9; detalhe curto até 4,4.
- **Câmera das páginas: fixa.** `CD.camFixa(t, itens, { folga, zMax })` enquadra de uma vez tudo o que a página vai ter, o mais perto possível, e não se mexe. Só o carimbo dá um tranco curto. Por quê: no ep01 v6 a câmera seguia a caneta com zoom forte ("movimentado demais"); no ep02 v1 ainda aproximava e afastava ("cansa"). A atenção vem dos dados sendo desenhados, das mini-Cobaias e do som.
- **Páginas como dados**, tudo nas linhas pautadas (`Lh(n)`) a partir da margem (`X`):

  ```js
  P.ficha = [
    { tipo: 'txt', txt: TX.ficha[0], x: X, y: Lh(2), tam: 56, t0: W('L20', 'onde'), d: 1.0, cor: K.COR.vermelho },
    { tipo: 'fig', fn: (g, x, y, q) => OB.nariz(g, x, y, 1.1, 'antes', q), x: NX - 170, y: NY, caixa: [...], t0: W('L22', 'pacientes'), d: 0.6 },
    { tipo: 'risca', x0: X + 10, y0: Lh(13) - 12, x1: X + 190, y1: Lh(13) - 14, t0: W('L24', 'sumiu') - 0.2, d: 0.4 },
  ];
  ```

- **Nenhuma página parada:** se a narração apresenta o estudo por muito tempo antes dos dados, faça uma página de apresentação. O ep02 ganhou a página "pessoas" (96 bolinhas, 12 semanas, café → água) porque o gráfico ficava ~17 s vazio.
- **Mudança de dia ou de lugar = corte seco** na pausa da fala.

## 6. Construir e movimentar personagens e objetos

- **A Cobaia:** `cobaia(g, x, y, esc, pose)`, com origem nos pés e 420 px de altura em `esc = 1`. No habitat ela fica em `HAB.pe = 862` com `esc 0.82`.
- **A pose** vem da linha do tempo de atuação, nunca escrita quadro a quadro:

  ```js
  A.pe = atuacao([
    ['expr', 'determinado', m.umDedo, { dur: 0.2 }],
    ['pose', { maos: [null, { x: 120, y: -330 }], maoForma: [null, 'aponta'] }, m.umDedo, { dur: 0.25 }],
    ['gesto', 'susto', m.listaChao, { forca: 0.6 }],
    ['expr', 'deslumbrado', m.listaChao + 0.2, { dur: 0.3, mais: { brilho: 0.5 } }],
    ['gesto', 'olhaCamera', r.x1 + 0.4, { dur: 0.9 }],
  ], { seed: 31 });
  cobaia(g, lugar.x, lugar.y, lugar.esc, A.pe(t));
  ```

- **Mãos que tocam objetos:** o alvo da mão é a posição do objeto convertida para o espaço do personagem, e `contatoMao` marca que é contato. Ex. do ep02: a mão vai à ponta do giz no calendário com `p.maos = [null, { x: (alvo.x − lugar.x) / lugar.esc, y: (alvo.y − lugar.y) / lugar.esc }]`.
- **O braço tem tamanho fixo.** Se a mão não alcança, **mude o objeto ou a Cobaia de lugar**, nunca estique o braço. O relatório do render precisa dar `Maior falta em qualquer quadro: 0.0 px`. Ex.: no ep02 a Cobaia fica em `PE_CAL` (x 1300) nos "Dia um" para alcançar o calendário, e o despertador vai para `RELOGIO2` quando o copo entra no criado-mudo.
- **Objetos novos** vão para `motor/objetos.js` (copo, pergaminho, post-it, pilha de papel, marcas de giz, lista de caixinhas, toalha, nariz), reutilizáveis nos próximos episódios. Cada função tem assinatura simples e um parâmetro de progresso (`q`, `nivel`, `cai`).
- **Objetos que entram ou saem só aparecem inteiros** (`etiquetaInteira(cam, x, y)`). Sem isso aparece "um pedacinho" na troca de cena, que foi uma das queixas do dono no ep01.
- **Cuidados de vista:** `vira` 0,3 a 0,6 para três-quartos e 1 para perfil. A cabeça é esférica desde o ep01 v6 (`vira 0.15` hoje equivale ao antigo 0,3).

## 7. Sincronizar ações com a narração

- Todo instante sai de `W(fala, palavra)` ou de `T.fala(id).ini/fim`. Exemplos reais:
  - a caneta começa a escrever "De onde veio o 21?" em `W('L20', 'onde')`;
  - o despertador do dia 66 toca em `W('L42', 'tocou') − 0.25`;
  - ela pega o copo em `W('L40', 'continuou')`.
- Palavra repetida na mesma fala: use o terceiro argumento (`W('L34', 'dois', 2)` é o segundo "dois").
- **Antecipação pequena:** a ação começa 0,05 a 0,3 s **antes** da palavra quando o gesto precisa estar no ar quando a palavra soa (`W('L22', 'mínimo')` para a escrita; `W('L23', 'criar') − 0.1`).
- **Conferir:** `.venv/bin/python testes/conferir_sincronia.py episodios/<ep>/narracao/tempos.json <ep>` compara o início marcado de cada palavra depois de uma pausa com a subida real da voz. Meta: erro médio ≤ 30 ms (ep02: **8 ms**, nenhuma palavra acima de 150 ms).
- **Folhas de quadros:** `node testes/folha_episodio.js <ep> <versao>` e `node testes/amostras.js <ep> saida/testes/x.jpg <de> <até> 0.5 6 0.2`. Olhe de verdade.

## 8. Preparar e tratar os arquivos de voz

**Formato preferido (ep02 em diante):** um arquivo por fala (`L01.mp3` … `L49.mp3`). A montagem controla cada fala e cada pausa.

```bash
mkdir -p entrada/<ep>_falas && cp "<pasta do dono>"/L*.mp3 entrada/<ep>_falas/       # o original do dono nunca é alterado
.venv/bin/python testes/analisar_falas.py <ep> entrada/<ep>_falas saida/testes/falas.json   # transcreve cada arquivo sem dica e compara
HF_HOME=$(readlink -f .tools/hf) VOZ_MODELO=large-v3-turbo .venv/bin/python motor/voz.py falas <ep> entrada/<ep>_falas
.venv/bin/python testes/conferir_sincronia.py episodios/<ep>/narracao/tempos.json <ep>
```

O que o `voz.py falas` faz, e por quê:

| Passo | Valor | Por quê |
|---|---|---|
| Cortar cada arquivo na voz | 70 ms antes, 180 ms depois, fades de 15/70 ms | sem cortar respiração final nem a cauda da última sílaba |
| Igualar o volume entre falas | 0,75 da diferença até −21 LUFS (`VOZ_IGUALA`) | igualar 100% mataria a intenção (uma fala cansada é mais baixa); `ganho_db` no `falas.json` ajusta uma fala de propósito |
| Respirações | −10 dB (`VOZ_RESPIRA_DB`), 13 achadas no ep02 | apagar soa artificial; abaixar mantém a naturalidade |
| Pausas dentro da fala | **não mexe** | são interpretação do narrador |
| Recipiente | `voz48k.wav` com 1 s entre falas | o intervalo no vídeo é decidido pelos blocos (`antes`/`depois`) |
| Reconhecedor | Whisper `large-v3-turbo` | o `small` errava falas curtas ("Ou dez" virou "old days", "Dia um" virou "tchau"); confira em contexto antes de declarar erro |

**Gravação única (ep01):** `voz.py alinhar <ep> entrada/<arquivo>`, com o método híbrido (texto + silêncios) para pausas longas e `VOZ_SEPARA=texto` para leitura corrida. Ver `cobaia/MANUAL/06_narracao_e_sincronia.md`.

**Tratamento da voz** (ep02, no `episodio.js`). A voz clonada é escura: 100 a 400 Hz dominam, e 1 a 2,5 kHz ficam ~10 dB abaixo do normal de narração. O dono pediu para "melhorar a apresentação da minha voz sem transformar minha voz em outra" e para ela não ficar "grave, radiofônica ou artificial". Por isso, no máximo 2,5 dB por banda:

```js
vozEQ: 'highpass=f=75:p=2,equalizer=f=170:t=q:w=0.8:g=-2.5,equalizer=f=1300:t=q:w=0.8:g=2.5,' +
       'equalizer=f=3200:t=q:w=1:g=1.5,deesser=i=0.12:m=0.5:f=0.5,acompressor=threshold=-11dB:ratio=4:attack=0.5:release=40:knee=4',
vozComp: { limiar: -24, razao: 2, ataque: 12, soltura: 160 },
ganhoVoz: 2.5,
```

- Passa-altas em 75 Hz tira só o ronco; −2,5 dB em 170 Hz tira o "embolado"; +2,5 dB em 1,3 kHz põe o corpo da fala na frente; +1,5 dB em 3,2 kHz dá clareza no celular. O de-esser é leve, e o compressor rápido no fim pega só os picos de consoante. Depois vem a compressão suave da mixagem (2:1).
- A escolha foi feita comparando três cadeias em terços de oitava: `testes/eq_teste.py` (original, a do ep01 v7, "A" e "B"). Ganhou a "A". A "B" dava mais presença, mas mudava mais a voz.
- Sem pitch, sem reverb, sem redutor de ruído. Envio de sala de só 0,03 (a voz fica seca e perto).
- **Confira depois:** desvio de volume entre falas (ep02: σ 0,4 dB) e o limitador do master ativo em menos de 1% do tempo (ep02: 0,4%).

**Voz-guia** (antes de o dono gravar): `voz.py guia <ep>` gera uma narração sintética Piper com o tempo exato de cada palavra, para produzir e revisar antes da gravação real.

## 9. Design de som: foley, efeitos, dinâmica e silêncio

**Princípios:** sem música de fundo; todos os sons são sintetizados (`motor/sfx.js`); cada som tem uma função e um dono visível na cena. O dono pediu "qualidade e intenção em cada efeito, não quantidade" e "não quero efeitos simplesmente para preencher".

**As quatro camadas do ep02** (`som.js`):

| Camada | O que entra | Nível |
|---|---|---|
| Espaço | ar do laboratório (sempre, −35 a −46 dB conforme o plano); tique do despertador **só no quarto** (−33 dB), onde o tempo importa | baixo |
| Detalhe | caneta no papel (−31 dB), giz, papel, tecido | ≤ −15 dB em relação à voz quando toca por baixo dela |
| Ação | rasgar, amassar, copo, gole, plop, fita | ≤ −8 dB em relação à voz quando toca por baixo dela |
| Marca | vinheta (−18 dB), carimbo (−9 dB), despertador | alto, tocando sozinho |

**Duck automático:** tudo o que toca enquanto a voz fala é abaixado 4 dB sozinho, inclusive o ar do laboratório:

```js
const va = (t) => { let v = 0; for (const [a, b] of falas) v = Math.max(v, Math.min(fr(t, a - 0.12, a), 1 - fr(t, b, b + 0.25))); return v; };
const por = (z, t, g, info = {}) => { const d = info.destaque ? 0 : (info.duck ?? 4) * va(t); mesa.por(z, t, { g: g - d, ...info }); };
por(X.rasga(960 + i, 0.3), r.arranca, -14 - i, { nome: 'calendário arrancado', funcao: 'gag', destaque: true });
```

**Som no instante exato da imagem** (foley sincronizado):
- o X do calendário tem dois traços de giz, com a caneta levantando entre eles (45% / 10% no ar / 45%), e o som segue;
- as onze marcas de giz têm um som cada, no instante em que cada traço cresce (`m.tracosT`);
- os ✓ das caixinhas, um risquinho por caixa;
- o copo pego e devolvido, o gole;
- a escrita à mão: `X.atrito` com a curva de pressão do plano de escrita (`EM.pressao(plano, u)`), a −31 dB.

**Silêncio e dinâmica:**
- o ar do laboratório cai 14 dB nos 0,6 s antes do carimbo: o "silêncio antes do veredito";
- o alarme tem −21 dB quando toca sozinho e −25 dB por baixo da fala, porque é gatilho, não susto;
- a tela final tem um acorde grave suave (`X.fimSuave`, −31 dB) e o eco da vinheta, para o fim não ficar vazio.

**Medir efeito contra a voz** (o `conferir.py` não separa os dois quando tocam juntos):

```bash
G=<"master: ganho X dB" do log do render>
PARTE=voz GANHO=$G node motor/render.js <ep> --versao vNs --so-som
PARTE=efeitos GANHO=$G node motor/render.js <ep> --versao vNs --so-som
.venv/bin/python testes/medir_efeitos.py <ep> vN       # avisa "<<" o que compete com a voz
```

**Master** (`render.js`): mixagem crua → ganho fixo até −14 LUFS → limitador a 192 kHz (teto −2 dBFS) → 48 kHz → AAC 320 kb/s. Não use `loudnorm` "linear": ele passava sozinho para o modo dinâmico e o volume "respirava" (ep01 v3 a v6). Se um efeito faz o limitador trabalhar, **baixe o efeito**, não esmague.

## 10. Organizar os materiais e a estrutura do projeto

- **Tudo do canal fica em `cobaia/`.** O original que o dono sobe vai para a raiz da `main` e é **copiado** para `cobaia/entrada/`, sem ser alterado.
- **Texto de tela sempre em `textos.json`**, falas em `falas.json`, fontes em `FONTES.md`.
- **Peças reutilizáveis vão para `motor/`**, e as específicas ficam no episódio.
- **Saídas** (`saida/`) nunca vão para o git. Entregas vão para `entregas/epNN/`, e a versão anterior sai com `git rm` (fica no histórico).
- **Git:** branch nova por trabalho, pull request para a `main`, juntar só com o OK do dono. Nunca force push. O `gh pr create` não funciona no ambiente da Kiro Web; use `gh api repos/<dono>/<repo>/pulls -f title=... -f head=... -f base=main`.
- **Registro:** cada decisão com data em `DECISOES.md` (rótulos [DONO], [DECIDIDO], [TESTADO], [PENDENTE]) e cada erro corrigido em `MANUAL/10_licoes_aprendidas.md`.

## 11. Renderizar, revisar e finalizar

```bash
node testes/qa_quadros.js <ep> 0.125                      # PEDACINHO, BORDA, CORTADO, SOBREPOSTO
node motor/render.js <ep> --versao vN                     # 1080p 24 qps (~5,6 min para o ep02)
.venv/bin/python motor/conferir.py <ep> vN                # loudness e pico no mp4, celular simulado
.venv/bin/python testes/transcrever.py saida/<ep>/<ep>_vN.wav   # transcreve o mix e compara com o roteiro
```

- `--escala 0.5` faz uma prévia; `--so-som` faz só a mixagem (~30 s); `--quadros 12.5,80` grava PNGs.
- **Metas:** −14 LUFS e pico ≤ −1,5 dBTP **no mp4**; alcance das mãos 0,0 px; QA só com objetos em movimento cruzando a borda; sincronia ~30 ms ou menos.
- **Compare com a versão anterior** nos mesmos instantes: `git worktree add ../vAnterior <commit>` e as mesmas amostras. Foi assim que se achou a piora da tela final no ep01 v6.
- **Entrega em partes** (o GitHub recusa arquivos acima de 100 MB):

  ```bash
  ffmpeg -i <ep>_vN.mp4 -map 0 -c copy -f segment -segment_times <inícios de bloco com pausa> \
    -segment_start_number 1 -reset_timestamps 1 -segment_format_options movflags=+faststart parte-%02d.mp4
  ```

  Cada parte < 95 MB, cortada numa troca de cena. Some uma cópia 720p (`-crf 26`, AAC 160k, ~20 MB), o `.srt` e um `COMO_JUNTAR.md` em português simples (LosslessCut, ou CapCut em 1080p e **24 qps**).

## 12. Títulos, thumbnails, descrição e publicação

- **Só depois de o vídeo estar aprovado.** As thumbnails são feitas com o desenho final.
- **Thumbnails:** um gerador por episódio (`canal/thumbs_ep02.js`). Três opções **bem diferentes** para o teste A/B. Cada cena é montada à mão com as peças do motor, sem tirar um quadro do vídeo, para o rosto ser maior e a expressão mais forte. No ep02:
  - A, "DIA 1 / DE NOVO", a piada que repete, com fundo do habitat;
  - B, o carimbo "MITO" no calendário, com fundo de lousa escura;
  - C, "21 DIAS?" e uma flecha até um curativo no nariz, com fundo de papel claro.

  As regras: 3840×2160 com menos de 2 MB, no máximo 3 palavras, rosto grande, legível a 168×94 e nada no canto inferior direito (onde fica a duração). O gerador faz as prévias do feed claro e escuro; confira sempre.
- **Títulos:** três, cada um combinando com uma thumbnail, começando pela busca principal, até ~60-70 caracteres, honestos com o veredito. Ex.: "21 dias para criar um hábito? A ciência diz outra coisa".
- **Descrição** (num bloco de código no `PUBLICACAO.md`, para o GitHub mostrar o botão de copiar):
  - gancho de 2 linhas e a lista do que o episódio responde;
  - uma pergunta para os comentários;
  - as fontes com link e o aviso de encenação;
  - os capítulos recalculados de `T.B(bloco).ini`, começando em 0:00, cada um com 10 s ou mais;
  - 3 hashtags e o bordão.
- **Tags** até 500 caracteres. **Comentário fixado** com uma "atualização do laboratório" e uma pergunta.
- **Configurações:** "Uso de IA" = **Não**. A animação não é realista, e o YouTube dispensa declarar "clonar a própria voz para narração". Ver o `PUBLICACAO.md` do ep02.
- **Telas finais cruzadas:** a tela final do episódio novo aponta para o anterior, e a do anterior passa a apontar para o novo.
- **Depois de publicar:** peça ao dono a retenção aos 30 s e a taxa de cliques depois de ~48 h, e registre em `DECISOES.md`.

# 4 · O motor: arquitetura e funções

Todo quadro é uma **função pura do tempo**: `desenhar(g, t, T)` desenha o instante `t` num canvas de 1920×1080. Não há estado entre quadros. Por isso qualquer instante pode ser renderizado sozinho, e as folhas de quadros mostram exatamente o que o vídeo vai mostrar.

## Mapa dos arquivos (`cobaia/motor/`)

| Arquivo | Exporta | Papel |
|---|---|---|
| `tempo.js` | `montarTempo(blocos, tempos)` | Linha do tempo: `T.B(id)` dá `{ini, fim, dur}` do bloco; `T.W('L12','sete')` dá `{ini, fim}` da palavra; `T.fala('L12')`; `T.total`. |
| `desenho.js` | `TINTA, lerp, clamp, suave, fr, voltaAtras, mola, forma, traco, elipsePts, olho, boca, caminho, ferv, hash...` | Primitivas: forma preenchida com contorno "fervendo", traço à mão, olho, curvas de animação (`fr(t,a,b)` = 0..1 entre a e b; `suave`; `voltaAtras` = entrada com ultrapassagem). |
| `cobaia.js` | `cobaia(g, x, y, esc, pose)`, `COR`, `NEUTRO` | O rig da protagonista (abaixo). Devolve onde ficaram mãos, olhos, boca e topo, no mundo. |
| `atuacao.js` | `EXPR`, `GESTOS`, `atuacao(eventos)` | Expressões nomeadas, gestos com antecipação e mola, piscar automático. |
| `camera.js` | `chaves(keys, t)`, `viva(c, t, impactos)`, `camada(g, c, k, fn)` | Câmera por quadros-chave com deriva, respiração e tremida nos impactos, paralaxe por camada. |
| `caderno.js` | `pagina, camCaderno, linha, MARGEM, pontoLinha, caixaVisivel` | A prancheta como sistema: escrita nas linhas, itens por dados, câmera que segue a caneta sem cortar texto. |
| `habitat.js` | `HAB, fundo, chao, vidro, cama, cobertor, criadoMudo, abajur, bebedouro, pote` | O terrário (cenário fixo). `HAB` tem as coordenadas de cada móvel e da linha do chão (`HAB.pe = 862`). |
| `kit.js` | `luva, despertador, livro, celular, etiqueta, escreve, prancheta, carimbo, COR` | Objetos que voltam em todo episódio. |
| `acampamento.js` | `relogioInterno, etiquetaFabrica, barraca, fogueira, lampadaSol, coneSol, caixa, calendario, cobertorDeitado, oculos, adesivo` | Objetos criados no episódio 1 (reutilizáveis). |
| `letras.js` | `fala(txt, {...})`, `peca`, `largura` | A "fala escrita": peças de madeira que aparecem e caem com gravidade. Cada batida é um contato. |
| `luz.js` | `luz, brilho, escurece, vinheta, grao` | Acabamento: luz pontual, vinheta, grão, escurecer. |
| `ik.js` | `ik, FALTA` | Cinemática inversa do braço (tamanho fixo). `FALTA` registra quantos px faltaram para a mão alcançar o alvo (o relatório precisa dar 0). |
| `som.js` | `Mesa`, `biquad, env, seno, ruido, ruidoRosa, soma, escala, comprimir, curva, dB, n, SR` | Síntese e mixagem a 48 kHz. |
| `sfx.js` | `require('./sfx')(S)` | Biblioteca de efeitos sintetizados (ver `07_som.md`). |
| `voz.py` | `guia`, `alinhar`, `ancorar` | Voz-guia Piper com tempos exatos; alinhamento da gravação real. |
| `render.js` | | Render: mixagem, master, vídeo H.264, `.srt`, planilha de som, relatório. |
| `conferir.py` | | Conferência do mp4: loudness, pico, celular simulado, quadros. |
| `qa.js` | `QA, reg` | Registro das caixas dos objetos desenhados (usado por `testes/qa_quadros.js`). |
| `folha.js` | | Folha de quadros. |

## O rig da Cobaia (`cobaia.js`)

```js
const r = cobaia(g, x, y, esc, pose);   // origem nos pés, altura 420 px com esc = 1 (+60 de topete)
// r.maos[0|1], r.olhos, r.boca, r.topo: pontos no mundo (para pôr objetos na mão, óculos, letras na cabeça)
```

Parâmetros da `pose` (os neutros estão em `NEUTRO`):

- **Corpo:**
  - `sq`: estica (>0) ou achata (<0), preservando a área;
  - `rot`: inclinação em radianos;
  - `dx`, `dy`: deslocamento; `dy` < 0 é no ar.
- **Cabeça:**
  - `vira` vai de −1 a 1: 0 é de frente, ±0,5 é três-quartos, ±1 é perfil;
  - `costas: 1` mostra as costas.
  - Desde a v6, a cabeça gira como **esfera**: o olho do lado do giro estreita (`kx`) e some no perfil. Isso acabou com o olhar vesgo.
  - **Atenção:** na esfera, o rosto anda mais que no modelo antigo. `vira 0.15` agora equivale ao antigo `vira 0.3`.
  - As orelhas seguem o modelo antigo até `|vira|` 0,45 e passam para a esfera até 0,85.
- **Olhos:**
  - `olhoX`, `olhoY` (−1..1): para onde olha;
  - `pupila` (0..1);
  - `palpS`, `palpI`: pálpebras superior e inferior, de 0 a 1;
  - `olheira`, `brilho` (olho deslumbrado).
- **Sobrancelhas:** `sobr` (sobe/desce) e `sobrInc` (−1 bravo .. 1 preocupado).
- **Boca:** `abre` (0..1), `cantoE`, `cantoD` (px; positivo sobe), `dentes`, `bochecha`.
- **Extras:** `orelha` (0 em pé .. 1 caída; <0 arrepiada), `topete` (mola, em rad) e `arrepio`.
- **Mãos:**
  - `maos: [alvoEsq, alvoDir]` em px no espaço do personagem (origem nos pés). `null` deixa o braço em repouso.
  - `maoForma: ['aberta'|'fechada'|'aponta'|'joinha', ...]`.
  - `contatoMao: [bool, bool]` marca a mão que toca um objeto e entra no relatório de alcance; `gesto: 'nome'` é o nome usado no relatório.
- **Braços:** têm tamanho fixo (`L1 = 60`, `L2 = 56`). Se a mão não alcança, **mude o objeto de lugar**. Nunca estique o braço.
- **Folha de modelo:** `node testes/folha_cobaia.js`, que gera `entregas/cobaia_folha_de_modelo.png`. Confira sempre que mexer no rig.

## Atuação (`atuacao.js`)

```js
const A = atuacao([
  ['expr', 'confiante', m.t1, { dur: 0.2, mais: { olheira: 0.3 } }], // troca de expressão (fica)
  ['pose', { vira: 0.4, olhoX: 1, maos: [null, { x: 46, y: -176 }] }, m.t2, { dur: 0.3 }],
  ['gesto', 'pulo', m.t3, { alt: 80 }],    // soma por cima e volta sozinho
  ['reacao', m.t4],                         // não pisca perto daqui
], { seed: 7 });
cobaia(g, x, y, esc, A(t));
```

- **Expressões (`EXPR`):** neutro, alegre, confiante, deslumbrado, culpado, exausto, assustado, desconfiado, aliviado, determinado, sonolento, dormindo.
- **Gestos (`GESTOS`):** pulo (antecipação de 0,12 s), susto, tapinha, nega, sim, tranco, cochilo, espreguica, olhaCamera.
- **Piscar automático:** a cada 2 a 5 s, nunca dentro de uma reação.

## Tempo, marcas e contatos (o padrão de todo ato)

```js
const blocos = [{ id: 'dia1', fala: 'L7', antes: 0.3, depois: 1.6 }, ...];
function marcas(T) {
  const W = (l, p, k) => T.W(l, p, k).ini;            // início da palavra (k = qual ocorrência)
  const m = { b: {}, f: {}, C: [] };
  for (const bl of blocos) { m.b[bl.id] = T.B(bl.id).ini; m.f[bl.id] = T.B(bl.id).fim; }
  const C = (nome, t) => { m.C.push({ nome, t }); return t; };   // contato: imagem e som no mesmo instante
  m.tag1 = C('etiqueta DIA 1', W('L7', 'dia') - 0.1);
  ...
}
```

No som: `por(X.fita(840), um('etiqueta DIA 1'), -17, {...})`, onde `um(nome)` pega o instante do contato.

## Câmera (`camera.js`)

```js
const c = CAM.chaves([
  { t: p.ini, cx: 960, cy: 540, z: 1.0, dz: 0.003 },          // início do plano + deriva lenta (zoom/s)
  { t: m.vira0, cx: 500, cy: 480, z: 1.4, d: 0.8 },           // move até aqui em 0,8 s (inOut cúbico)
], t);
const cam = CAM.viva(c, t, [{ t: m.carimbo, forca: 0.5 }], { resp: 1, seed: 6 });  // respiração + tremida
CAM.camada(g, cam, 1, () => { /* desenha o mundo */ });
```

- `cx`, `cy`: ponto do mundo no centro da tela. `z` é o zoom, e `dx`, `dy`, `dz` são derivas por segundo depois de chegar.
- O movimento seguinte parte de onde a câmera está, então não há pulos.
- `D.linhaK.k = 1 / max(1, z * 0.7)` mantém a espessura do traço parecida com zoom.

## O caderno (`caderno.js`): prancheta por dados

Cada página é uma lista de itens. O caderno desenha os itens, anima a caneta e decide a câmera:

```js
const Lh = CD.linha, X = CD.MARGEM;               // Lh(n) = base da linha pautada n; X = logo depois da margem vermelha
P.harvard = [
  { tipo: 'txt', txt: TX.harvard[0], x: X, y: Lh(2), tam: 42, t0: W('L31', 'harvard'), d: 1.1 },
  { tipo: 'txt', txt: TX.harvard[2], x: 900, y: Lh(7), tam: 34, t0: W('L31','mais'), d: 0.6, cor: K.COR.vermelho },
  { tipo: 'linha', pts: [[720, Lh(5)], [720, Lh(15)], [1285, Lh(15)]], t0, d: 0.8, larg: 5 },
  { tipo: 'circ', cx, cy, rx, ry, t0, d },  { tipo: 'risca', x0, y0, x1, y1, t0, d, zig: true },
  { tipo: 'fig', fn: (g, x, y, q, t) => {...}, x, y, caixa: [x0, y0, x1, y1], t0, d },
  { tipo: 'carimbo', linhas: ['FUNCIONA,', 'MAS...'], x, y, t0, tam: 80 },
  { tipo: 'fn', fn: (g, t) => {...}, t0, caixa: [...], foco: () => ({x, y}), som: 'mini' },
];
// no desenhar:
const cam = CAM.viva(CD.camCaderno(t, itens, { ini: p.ini }), t, impactos, { resp: 0.6, seed: 4 });
CAM.camada(g, cam, 1, () => { bancada(g); CD.pagina(g, t, itens); });
```

- **Toda escrita senta numa linha** (`y: Lh(n)`) e começa na margem (`X`). A folha inteira gira junto (`P.rot`).
- **A câmera segue a caneta** pela metade do caminho (`segue 0.6`), com zoom de no máximo 1,28. Ela **abre para a página inteira** no carimbo e nos itens com `abre: true`.
- **Nada é cortado:** a câmera sempre enquadra tudo o que já foi escrito, e o que vai ser escrito 0,5 s depois, com 46 px de folga. Figuras e funções precisam de `caixa` para entrar nessa conta.
- Opções de `camCaderno(t, itens, cfg)`: `zPerto` (1,2), `zMax` (1,28), `zMeio` (1,08), `segue` (0,6), `zAbre` (1,0), `geral {x, y}`.
- Itens com `semCamera: true` não puxam a câmera (rótulos pequenos, números do eixo, mini-Cobaias).
- O som de cada traço sai sozinho em `som_atos.js`. **Só os traços com `d ≥ 0,5` e sem `semCamera` fazem som.**

## Objetos do kit (assinaturas)

```js
K.luva(g, x, y, ang, { pinca, esc, aponta })      // mão do pesquisador (entra sempre de cima)
K.despertador(g, x, y, r, { min, toca, t })        // min = minutos do dia (ponteiros)
K.livro(g, x, y, larg, { rot, aberto, titulo, deitado })
K.celular(g, x, y, alt, { rot, acesa, t })
K.etiqueta(g, x, y, txt, { rot, entra, tam })      // etiqueta de fita no vidro ("DIA 1")
K.escreve(g, txt, x, y, tam, q, { cor, fonte })    // escrita progressiva (q = 0..1)
K.prancheta(g, x, y, larg)
K.carimbo(g, x, y, linhas, u, { rot, tam })        // u = tempo desde a batida
AC.barraca / fogueira / lampadaSol / caixa / calendario / relogioInterno / etiquetaFabrica / oculos / adesivo
```

## Objetos que entram e saem do quadro

Etiquetas e rótulos só são desenhados **quando estão inteiros dentro do quadro**: `etiquetaInteira(cam)` em `ato1.js` e `inteira()` em `atos.js`. Sem isso, aparece "um pedacinho" na troca de cena, que foi uma das queixas do dono. `testes/qa_quadros.js` acha esses casos automaticamente.

## Raio X (técnica)

O personagem é desenhado num canvas fora da tela. Depois:

1. uma cópia vira silhueta azul translúcida (`source-in`);
2. outra cópia passa pelo filtro CSS `grayscale(1) invert(1) contrast(3.5) brightness(0.9) sepia(1) hue-rotate(150deg) saturate(5)` e é somada com `screen`, o que deixa o contorno ciano brilhando.

Por cima ficam a grade, os cantos do monitor, a linha de leitura descendo e o texto "RELÓGIO INTERNO 22:00". Ver `raioX()` em `atos.js`.

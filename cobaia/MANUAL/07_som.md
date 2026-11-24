# 7 · Som: efeitos, mixagem e master

## Princípios

1. **Sem música de fundo.** O "relógio" do episódio é o tique do despertador, e o espaço vem do ambiente do laboratório e da fogueira.
2. **Cada som tem uma função** e um dono na cena. A planilha de som (`saida/<ep>/planilha_som_<v>.md`) registra instante, origem, distância e função de cada um. As funções usadas são:

   | Função | Exemplo |
   |---|---|
   | contato | algo toca algo |
   | ação | a caneta escreve |
   | tempo | o tique |
   | espaço | ambiente, fogueira |
   | gag | plop, olhos que abrem |
   | marca do canal | vinheta |
   | veredito | carimbo |
   | transição | varredura do raio X |
   | emoção | nota quente, fundo da tela final |

   **Se um som não tem função, ele sai.** Foi pedido explícito do dono: "não quero efeitos simplesmente para preencher".
3. **Contato = instante único.** O mesmo `C('nome', t)` serve à imagem e ao som.
4. **Todos os sons são sintetizados** (`motor/sfx.js`). Nenhum arquivo do pacote de edição do dono é usado sem verificar a licença (ver `11_referencias_e_materiais.md`).
5. **Mixagem para celular:** os impactos têm corpo entre 300 e 900 Hz, senão somem no alto-falante pequeno. `conferir.py` simula o celular (mono, de 300 Hz a 7 kHz) e mede cada evento em relação à voz.

## Biblioteca (`const X = require('../../motor/sfx')(S)`)

| Função | Som | Usado em |
|---|---|---|
| `X.tique(alto, seed)` | tique-taque do despertador | quarto e manhã do acampamento (a cada 1 s, −32 dB) |
| `X.campainha(dur, seed)` / `X.tlin()` | alarme / uma batida do sino | alarme dos dias / ela aperta o despertador |
| `X.risco(dur, seed, f, chia)` | caneta ou marcador no papel | prancheta (só traços visíveis, `d ≥ 0,5`, −27 dB) |
| `X.vinheta()` / `X.vinhetaFim()` | 3 notas (mi, sol, dó) / 4 notas | protocolo, parte 2, protocolo novo, resultado / tela final |
| `X.nota(f, dur)` | nota de marimba | "as letras ficam", eco da vinheta |
| `X.carimbo(seed)` | carimbo do veredito | veredito (−5 dB, depois de 0,6 s de silêncio) e "SEM ESCOLHA" (−8 dB) |
| `X.baque(seed, f)` / `X.fofo` / `X.bonk` / `X.toc` / `X.clack` | batidas com corpo | objetos caindo, pés no chão, presilhas |
| `X.peca(f, seed)` | peça de madeira | cada letra da fala escrita (−26 dB) |
| `X.fita` / `X.etiqueta` / `X.adesivo` | fita adesiva, etiqueta, adesivo | etiquetas do dia, etiqueta de fábrica |
| `X.latex(seed)` | rangido da luva | antes de a luva pegar algo (−22 a −28 dB) |
| `X.plop(f)` | "plop" de desenho | olhos que abrem, mini-Cobaias que aparecem |
| `X.whoosh(dur, seed, f0, f1)` / `X.ar(...)` | deslocamento de ar | barraca caindo, pontos que deslizam, susto |
| `X.varredura(dur)` / `X.zumbidoRaioX(dur)` | varredura e zumbido do aparelho | raio X |
| `X.fogo(dur, seed)` | fogueira (chiado + estalos) | leito contínuo no acampamento |
| `X.lampada()` / `X.interruptor(seed)` | lâmpada "sol" acendendo / interruptor | sol de manhã, abajur |
| `X.lona` / `X.tampa` / `X.giz` / `X.espreguica` / `X.ronco` / `X.folha` | lona, tampa, giz de cera, roupa, ronco, folhas | ações específicas |
| `X.fimSuave(dur)` | acorde grave de dó maior com batimento lento + ar de sala | tela final (−31 dB) |

Para criar um som novo, monte com as primitivas de `motor/som.js` (`ruido`, `ruidoRosa`, `seno`, `biquad`, `env`, `soma`, `escala`) e normalize com `X.norm`. Documente aqui.

## Ambiente (`som_comum.js`)

Leito contínuo em todo o episódio: zumbido de 120 Hz com harmônicos e ar rosa filtrado.

| Plano | Nível |
|---|---|
| Habitat | −34 dB |
| Prancheta | −40 dB |
| Raio X | −44 dB |
| Tela final | −46 dB |

O leito cai 14 dB nos 0,6 s antes do carimbo, para dar o "silêncio antes do veredito".

## Mixagem (`render.js`, `Mesa`)

```js
mesa.por(som, t, { g: -20, pan: 0.2, dist: 0.3, nome, origem, funcao });   // um evento
mesa.porLeito(som, t0, gFn, panFn, envio, info);                           // leito com ganho variando
mesa.sala(0.74, 0.4, 0.45);                                                // sala pequena (reverb) no fim
```

- `dist` abafa e aumenta o envio para a sala. Use 0 para colado e 0,8 para longe.
- A voz entra com `ganhoVoz: 2` dB, tratada (ver `06_narracao_e_sincronia.md`) e com envio de sala de 0,03.
- **Hierarquia medida no episódio 1** (celular, relativa à voz):
  - carimbo de −4 a −1 dB e alarme a +2 dB, os únicos no nível da voz;
  - batidas e etiquetas de −2 a −10 dB;
  - tique de −30 a −34 dB;
  - a caneta fica bem abaixo da voz.

## Master (v7)

```
mixagem crua → volume fixo até −14 LUFS → alimiter a 192 kHz (teto −2,0 dBFS, ataque 4 ms) → 48 kHz → AAC 320 kb/s
```

- **Por que não loudnorm "linear":** quando o pico subiria acima do teto, o loudnorm passava sozinho para o modo **dinâmico**, que é um controle automático de volume que "respira" nas pausas da voz. Isso aconteceu da v3 à v6 sem aviso. Agora o render calcula o ganho e corrige até 3 vezes, até chegar a ±0,1 LU do alvo.
- **Por que 192 kHz no limitador:** o AAC cria picos entre amostras. A 192 kHz o limitador enxerga esses picos.
- **Por que AAC a 320 kb/s:** a 192 kb/s, o AAC subia o pico em +1 dB.
- **O render mostra** quanto o limitador trabalhou e os picos que ele mais segurou. Meta: limitador ativo em até ~1% do tempo e redução máxima abaixo de 5 dB. Se algum efeito bater mais forte, **baixe o ganho dele na mixagem** em vez de deixar o limitador esmagar. No episódio 1, o carimbo foi de +1 para −5 dB e o alarme de −4 para −9 dB. Antes eles eram reduzidos 10 dB pelo limitador e abaixavam a voz junto.
- **Resultado no mp4 do episódio 1:** −14,0 LUFS, pico real −1,7 dBTP, limitador ativo em 1,0% do tempo, redução máxima de 4,9 dB.

## Camadas, duck e medição contra a voz (ep02 v2, padrão daqui em diante)

- **Camadas:**

  | Camada | O que entra | Nível |
  |---|---|---|
  | Espaço | ar do laboratório, tique só no quarto | baixo |
  | Detalhe | caneta, giz, papel, tecido | −15 dB ou menos sob a voz |
  | Ação | rasgar, amassar, copo, gole, plop, fita | até −8 dB sob a voz |
  | Marca | vinheta, carimbo, despertador | alto, sozinho |

- **Duck automático:** `som.js` do ep02 calcula quando a voz está falando (`T.falas`) e abaixa 4 dB tudo o que toca por baixo, inclusive o ar. Use `destaque: true` só para o que precisa ficar alto e toca sozinho (vinheta, carimbo).
- **Som de ação no instante exato da imagem:** X do calendário em dois traços, onze traços de giz com um som cada, ✓ das caixinhas um a um, copo pego e devolvido, gole.
- **Medir cada efeito contra a voz:** o `conferir.py` não separa efeito e fala quando tocam juntos. Grave as partes com o mesmo ganho do master e meça:
  ```bash
  G=<"master: ganho X dB" do log do render>
  PARTE=voz GANHO=$G node motor/render.js <ep> --versao vNs --so-som
  PARTE=efeitos GANHO=$G node motor/render.js <ep> --versao vNs --so-som
  .venv/bin/python testes/medir_efeitos.py <ep> vN
  ```
  Os avisos `<<` mostram o que compete com a voz. Dois efeitos no mesmo instante, ou um efeito durante a vinheta, aparecem somados: isso não é erro.
- **Piada:** a palavra vem primeiro e a ação logo depois (ep02: a lista cai depois de "Ou dez."; o carimbo "hábito automático" depois de "Agora é um hábito.").

## Checklist de som antes de entregar

- [ ] Cada evento da planilha tem função e acontece numa ação visível ou numa marca do canal.
- [ ] Nada de leito contínuo além do ambiente e da fogueira. O tique só onde o despertador importa.
- [ ] `conferir.py`: −14 LUFS e pico ≤ −1,5 dBTP **no mp4**. Voz no celular como referência, e só carimbo e alarme perto dela.
- [ ] O render mostra "limitador ativo" em ~1% e redução máxima < 5 dB.
- [ ] Ouça os 0,6 s antes do carimbo (silêncio) e a tela final (fundo suave, sem cortes).

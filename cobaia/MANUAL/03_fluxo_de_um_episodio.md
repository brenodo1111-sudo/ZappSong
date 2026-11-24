# 3 · Fluxo de um episódio, do tema à publicação

Este é o caminho que o episódio 1 percorreu, já corrigido com o que aprendemos. Siga na ordem. Cada etapa diz o que entra, o que sai e onde.

## Visão geral

| # | Etapa | Quem | Sai |
|---|---|---|---|
| 1 | Tema e pesquisa | Kiro | `FONTES.md` com estudos conferidos |
| 2 | Roteiro de produção e texto para gravar | Kiro | `ROTEIRO.md`, `GRAVAR.md`, `falas.json`, `textos.json` |
| 3 | Gravação | **Dono** | um arquivo de áudio (mp3, m4a, WhatsApp...) |
| 4 | Alinhamento palavra por palavra | Kiro | `narracao/voz48k.wav`, `tempos.json`, `relatorio.txt` |
| 5 | Cenas (código) | Kiro | `ato*.js`, `som_*.js`, `episodio.js` |
| 6 | Revisão por folhas de quadros e QA | Kiro | `saida/testes/*.jpg`, relatórios de QA |
| 7 | Render 1080p e conferências | Kiro | mp4 master, `.srt`, relatórios |
| 8 | Entrega em partes + cópia 720p | Kiro | `entregas/epNN/` |
| 9 | Retorno do dono e versões | Dono + Kiro | `DECISOES.md` atualizado |
| 10 | Pacote de publicação | Kiro | `PUBLICACAO.md` (título, descrição, capítulos, tags, tela final) |

## 1. Tema e pesquisa

- Escolha na lista da `BIBLIA.md` §11. Critérios: busca alta no Brasil, promessa testável e evidência disponível.
- Pesquise os estudos primários (PubMed, a revista ou a universidade). Para cada fato que vai ser dito, anote no `FONTES.md`:
  - a fala onde ele aparece;
  - o que a narração diz;
  - a referência completa com link;
  - o que o estudo realmente mostra.
- O veredito sai da evidência, não da hipótese inicial.
- Marque no `FONTES.md` o que é **encenação** (o resultado da Cobaia).

## 2. Roteiro e texto para gravar

- **Estrutura** (ver `BIBLIA.md` §6): promessa, gag antes de 25 s, protocolo, tentativa ingênua com regra de três, estudo, virada, tentativa certa, veredito e gancho.
- **`ROTEIRO.md`:** mapa de retenção (o que segura o espectador a cada trecho) e o que acontece na imagem em cada bloco.
- **`GRAVAR.md`:** o texto numerado para o dono ler (L1, L2...), com notas de tom entre colchetes. O cabeçalho explica:
  - ler na ordem, com **1 a 2 s de pausa** entre as falas;
  - errou, pausa e repete a fala inteira;
  - o tom é seco, e "não leia as notas".
- **`falas.json`:** `[{ id: 'L1', texto: '...' }, ...]`, com exatamente o texto que vai ser dito. Números por extenso ou em algarismo, tanto faz: o alinhador converte "2003" em "dois mil e três".
- **`textos.json`:** todo texto que aparece na tela (prancheta, etiquetas, carimbo). Nunca escreva texto de tela direto no código.
- Rode `node testes/repeticao.mjs <pasta>` ou releia em voz alta, procurando palavras repetidas demais.
- **Antes de mandar para o dono gravar**, compare a estrutura com os episódios anteriores:
  - os primeiros 30 s funcionam para quem nunca viu o canal?
  - a piada que repete e a virada são novas, ou é a mesma sequência do episódio anterior?
  - O formato (experimento, estudo, carimbo, gancho) se mantém, mas o jeito de contar muda.
- **Retenção (o que segura o público brasileiro de 16 a 30 anos):**
  - uma pergunta aberta nos primeiros 15 s, respondida mais adiante (ep02: "Só não dizem quem disse isso.");
  - identificação: a tentativa da Cobaia tem que ser a do espectador (lista de ano-novo, "só pra ver a hora", "começa na segunda");
  - nunca mais de ~30 s seguidos só de informação. Ponha uma reação da Cobaia no meio, de preferência transformando o número numa piada ("Três vezes o que a Cobaia tinha planejado.").
- Para conferir repetição: `node testes/repeticao.mjs <pasta>`, com um arquivo `narracao-texto.txt` na pasta (um parágrafo por bloco). A ferramenta veio do Bovonel e foi copiada para `testes/` em 24/11/2026.

## 3. Gravação (o dono)

- Ver `GRAVACAO.md` e o cabeçalho do `GRAVAR.md`. O dono grava no celular. O app dele **corta o ruído nas pausas** (silêncio digital), e isso está ok.
- As pausas mais longas que ele já deixa (1 a 2 s) ajudam muito o alinhamento. Peça para manter.
- Copie o arquivo recebido para `cobaia/entrada/`, sem alterar o original que ele subiu na raiz da `main`.

## 4. Alinhamento

```bash
.venv/bin/python motor/voz.py alinhar <ep> entrada/<arquivo>
.venv/bin/python testes/conferir_sincronia.py      # erro médio precisa ficar em ~30 ms
```

- Leia o `relatorio.txt` e o capítulo `06_narracao_e_sincronia.md`.
- **Compare o "ouvido" de cada fala com o texto.** Quando o dono disse diferente do roteiro, ajuste o `falas.json` para o que ele **realmente disse** (o `.srt` sai daí) e avise o dono. Foi o caso de L31, L35 e L48 no episódio 1.

## 5. Cenas (o código)

**Modelo atual: o episódio 2** (`episodios/ep02-21-dias/`: `cenas.js` com blocos, marcas, atuação, câmera e desenho num arquivo só, e `som.js` com camadas e duck). Ele é a referência de qualidade aprovada pelo dono em 24/11/2026. A estrutura do episódio 1, em vários atos, é esta:

| Arquivo | Papel |
|---|---|
| `episodio.js` | Junta os atos: `blocos`, `desenhar`, `marcas`, `som`, `ganhoVoz`, `FPS: 24`, `srt: true`. |
| `ato1.js`, `atos.js` | Cada ato exporta `blocos`, `marcas(T)`, `planoEm(t)`, `desenhar(g, t, T)`, `som(...)`, `revisao(m)`, `contatos`. |
| `som_comum.js` | Ambiente do laboratório no episódio inteiro. |
| `som_ato1.js`, `som_atos.js` | Efeitos de cada ato. |
| `textos.json`, `falas.json` | Textos. |

A receita de cada cena:

1. **Blocos** (`blocos`): uma lista em ordem, presa à fala que cada bloco contém. Exemplo: `{ id: 'dia1', fala: 'L7', antes: 0.3, depois: 1.6 }`, ou `{ id: 'final', dur: 12 }` para blocos sem fala. A duração do episódio **sai da narração**.
2. **Tipo de plano** de cada bloco (`TIPO`): `quarto`, `pagina`, `raiox`, `acamp` ou `final`. Os blocos em `CONTINUA` seguem o plano anterior sem corte e sem reiniciar a câmera.
3. **Marcas** (`marcas(T)`): todos os instantes da cena, calculados das palavras com `W('L12', 'sete')`. Contatos com som são registrados com `C('nome do contato', t)`.
4. **Atuação** (`atuacao([...])`): expressões, poses e gestos nos instantes das marcas (ver `05_animacao_e_camera.md`).
5. **Câmera** (`cameraEm`): quadros-chave por bloco.
6. **Desenho** (`desenhar`): cenário, objetos e personagem com a câmera aplicada.
7. **Som** (`som_*.js`): cada contato recebe o seu som **no mesmo instante** (`um('nome do contato')`).

Para um tema novo, troque os objetos do habitat e escreva as páginas da prancheta como dados (ver `04_motor.md`, caderno).

## 6. Revisão antes do render (rápida, sem gerar vídeo)

```bash
node testes/folha_episodio.js <ep> <versao>                       # quadros nos instantes-chave
node testes/amostras.js <ep> saida/testes/x.jpg <de> <ate> 0.5 6 0.2   # um trecho a cada 0,5 s
node testes/qa_quadros.js <ep> 0.125                              # pedaços na borda, texto cortado, sobreposto
node testes/folha_cobaia.js saida/testes/folha.png                # folha de modelo (depois de mexer no rig)
```

Olhe as folhas de verdade. A maior parte dos problemas que o dono apontou aparecia nelas: pedacinho de objeto na troca de cena, texto fora da linha, olho vesgo, cena parada.

## 7. Render e conferências

```bash
node motor/render.js <ep> --versao vN             # ~7 min para 6 min de vídeo; mp4 + wav + srt + planilha de som
.venv/bin/python motor/conferir.py <ep> vN        # loudness, pico depois do AAC, celular simulado
```

Metas:

- −14 LUFS e pico real ≤ −1,5 dBTP **no mp4**;
- voz no celular simulado como referência, e efeitos abaixo dela (exceto carimbo e alarme);
- alcance das mãos: 0,0 px.

Detalhes em `08_render_qa_entrega.md`.

## 8. Entrega

Divida em partes com menos de 95 MB, sem recomprimir, faça uma cópia 720p de revisão e as legendas, e escreva `COMO_JUNTAR.md`. Ver `08_render_qa_entrega.md`.

## 9. Retorno do dono

Ver `12_trabalhar_com_o_dono.md`. Para cada ponto: entenda o que o espectador sentiu, escolha a melhor solução (que pode ser diferente da sugerida), aplique, compare com a versão anterior e registre.

## 10. Publicação

Ver `09_publicacao_youtube.md`. **Recalcule os capítulos** sempre que a narração mudar, porque eles saem de `T.B(bloco).ini`.

## Atalho: tudo em um comando

```bash
./produzir.sh <ep> entrada/<gravacao> <versao>   # alinha, folha de quadros, render 1080p e conferência
```

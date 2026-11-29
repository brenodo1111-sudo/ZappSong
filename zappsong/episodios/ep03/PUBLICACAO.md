# Episódio 3 · "E o Paçoca?" · pacote de publicação

Feito em 25/11/2026 para o vídeo aprovado (v1). Os textos para copiar estão em caixas cinza. No GitHub, cada caixa tem um botão de copiar no canto direito.

**Quando:** quarta, **09/12, às 20h** (horário de Brasília). Programe em Visibilidade → Programar.

## 0. O arquivo que vai para o YouTube

**`zappsong/entregas/ep03/ep03_v1.mp4`**

- 1920×1080, 30 qps, 3:57, 41 MB, −14,0 LUFS;
- um arquivo só;
- [baixar](https://github.com/tinaluciano/ZappSong/raw/zappsong-diagnostico/zappsong/entregas/ep03/ep03_v1.mp4).

## 1. Thumbnails

No mesmo formato aprovado: a tela da conversa com o contato no topo.

| Opção | Arquivo | A ideia |
|---|---|---|
| **A** (principal) | `canal/ep03_thumb_A_3840x2160.jpg` | **A própria conversa**, com "Diego · online": "cancelo a internet dia 10", o "ok." dela e **"e o paçoca?"** em letra grande. Sem texto de fora. É o nome do vídeo dentro da conversa |
| **B** | `canal/ep03_thumb_B_3840x2160.jpg` | **"SÓ UMA PALAVRA"** e ela escrevendo **"fica"** no campo, com o Diego online. Curiosidade: ela vai mandar? No fundo claro |
| **C** | `canal/ep03_thumb_C_3840x2160.jpg` | **O rosto do Diego** no carro, o "pode deixar." dela e o **"e você?"** dele. É a única com rosto |

- **Formato:** 3840×2160, de 168 a 578 KB cada (o limite é 2 MB).
- **Feitas para o feed:** no máximo 3 palavras fora dos balões, legíveis a 168×94, nada no canto da duração, e o texto não repete o título.
- **As mensagens aparecem na mesma ordem do vídeo.**
- **Prévias** (só para conferir): `canal/previa/ep03_thumbs_feed_celular_escuro.jpg`, `_claro.jpg` e `ep03_thumbs_no_feed.jpg`.
- **Refazer:** `node canal/thumbs_ep03.js`.

## 2. Título

**Principal:** **E o Paçoca? (o casal se separando por mensagem)** (47 caracteres)

O mesmo jeito dos outros: o nome da música e a premissa entre parênteses.

### Teste A/B (título e thumbnail juntos)

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | E o Paçoca? (o casal se separando por mensagem) | 47 |
| 2 | B | Ele veio buscar as coisas. Ela quase pediu pra ele ficar | 56 |
| 3 | C | Ele perguntou do cachorro, mas era dela que queria saber | 56 |

Os três são fiéis ao vídeo. Nenhum usa "fake", "falso" nem "fictício".

**Como fazer:** publique com a combinação 1. Depois, no Studio pelo computador, abra o vídeo, clique em **Teste A/B** e envie as combinações 2 e 3 em **Título e miniatura**.

## 3. Descrição

```text
Domingo, 14h. Ele veio buscar a última caixa. Por mensagem, os dois resolvem a chave, a internet, o moletom e o cachorro.

A música é tudo o que ele não manda. Na tela, tudo o que ela escreve e apaga.

Você já terminou com alguém e ficou na parte prática, fingindo que tava tudo bem? Conta aqui embaixo.

🎵 "E o Paçoca?" · ZappSong

Letra:
O seu Antônio me entregou a caixa na portaria
Falou "boa sorte, rapaz", e eu só disse "valeu"
Três anos cabem direitinho numa caixa
Só não coube o que era meu e virou seu

A chave eu deixo na caixa do correio
A internet eu cancelo no dia dez
Você responde tudo com "ok" e ponto
E eu leio esse ponto umas dez vezes

E o Paçoca?
Quem leva ele pra passear?
Quem segura a porta quando chove
E ele não quer entrar?
E o Paçoca?
É dele que eu pergunto, mas é de você
Se você disser "fica"
Eu fico, nem precisa dizer por quê

Tem um moletom meu ainda no seu armário
Você disse "pode deixar", e eu fingi que é normal
Ele dorme no tapete esperando a porta
Igual quem não entendeu o ponto final

Eu tô no carro com a caixa no banco
O motor ligado e eu não consigo sair
Escrevo "e você?" e apago três vezes
Na quarta eu mando, antes de desistir

E o Paçoca?
Quem leva ele pra passear?
Quem segura a porta quando chove
E ele não quer entrar?
E o Paçoca?
É dele que eu pergunto, mas é de você
Se você disser "fica"
Eu fico, nem precisa dizer por quê

A gente brigou por coisa tão pequena
E foi deixando crescer devagar
Eu sei que foi orgulho de nós dois
Mas alguém tem que voltar

E você?
Ainda deixa a luz da sala acesa?
Ainda dorme do lado da janela
Pra sobrar o meu lugar?
E você?
É só isso que eu queria saber
Se você disser "fica"
Eu subo agora, antes de escurecer

Antes de escurecer
E o Paçoca?

#musica #musicatriste #termino
```

- As 2 primeiras linhas aparecem antes do "mais".
- A letra é exatamente a cantada.
- Não cita o Suno nem tem "fictício".
- 1759 de 5.000 caracteres.

## 4. Tags (Studio → Mostrar mais → Tags; 289 de 500 caracteres)

```text
e o paçoca, música de separação, música de término, fim de namoro, música triste, separação, término de namoro, quem fica com o cachorro, ex namorado, saudade do ex, conversa de whatsapp, história em mensagens, conversa com música, música brasileira, folk brasileiro, música nova, zappsong
```

## 5. Comentário fixado

Publique com a conta do canal e fixe no topo ("⋮" → Fixar):

```text
Ela escreveu "fica" duas vezes e apagou as duas. Se fosse você, mandava? 🐶
```

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | **Não é conteúdo para crianças** |
| Restrição de idade | Não |
| **Uso de IA** (em "Atributos") | **Sim**, como nos outros |
| Categoria | **Música** |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | `entregas/ep03/ep03_legendas_letra.srt` (Legendas → Adicionar idioma → Português → Enviar arquivo → **Com sincronização**). São as 46 linhas cantadas, presas à voz |
| Licença | Licença padrão do YouTube |
| Comentários | Ativados |

## 7. Tela final

- **Quando:** de **3:49,7 a 3:56,9** (7 s), quando a conversa escurece e a marca aparece no centro.
- **Elementos:** **Inscrever-se** e **Playlist → "ZappSong · histórias em música"**. Coloque os dois na metade de baixo, um de cada lado da marca. A playlist leva para os outros dois episódios, um atrás do outro.
- **No ep02, depois que o ep03 for publicado:** abra a tela final do ep02 e troque o vídeo do ep01 por **Vídeo específico → "E o Paçoca?"**. Assim a corrente fica ep01 → ep02 → ep03 → playlist.

## 8. Playlist

Acrescente o ep03 à playlist **"ZappSong · histórias em música"**.

## 9. Lista final antes de programar

- [ ] Vídeo: `ep03_v1.mp4`
- [ ] Título da combinação 1
- [ ] Thumbnail A
- [ ] Descrição colada
- [ ] Tags coladas
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Legenda `.srt` enviada "Com sincronização"
- [ ] Tela final de 3:49,7 a 3:56,9 com "Inscrever-se" e a playlist
- [ ] Programar para **quarta, 09/12, às 20h**
- [ ] Depois de publicar: fixar o comentário, ativar o Teste A/B com as combinações 2 e 3, pôr o ep03 na tela final do ep02 e na playlist

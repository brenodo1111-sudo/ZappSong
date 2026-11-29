# Episódio 7 · "Aqui é o vô" (o primeiro dueto) · pacote de publicação

Feito em 29/11/2026 para o vídeo v1. Os textos para copiar estão em caixas cinza. No GitHub, cada caixa tem um botão de copiar no canto direito.

**Quando:** quarta, **06/01/2027, às 20h** (horário de Brasília). Programe em Visibilidade → Programar.

## 0. O arquivo que vai para o YouTube

**`zappsong/entregas/ep07/ep07_v1.mp4`**

- 1920×1080, 30 qps, 3:07, 35 MB, −14,0 LUFS;
- um arquivo só;
- [baixar](https://github.com/tinaluciano/ZappSong/raw/zappsong-diagnostico/zappsong/entregas/ep07/ep07_v1.mp4).

## 1. Thumbnails

No mesmo formato aprovado: a tela da conversa com o contato no topo.

| Opção | Arquivo | A ideia |
|---|---|---|
| **A** (principal) | `canal/ep07_thumb_A_3840x2160.jpg` | **A primeira mensagem dele**, com "Vô Bené 👴🏾 · online": o "O" sozinho, o **"AQUI E O VO TA CHEGANDO AI"** todo em maiúscula e o "tá chegando vô kkkkk" da Duda. Sem texto de fora |
| **B** | `canal/ep07_thumb_B_3840x2160.jpg` | **"VÔ NO ZAP"** e a piada da carinha: ele manda 😡 e "TO FELIZ", e ela responde "vô essa carinha é de bravo kkkkk". No fundo claro |
| **C** | `canal/ep07_thumb_C_3840x2160.jpg` | **O Vô Bené rindo no sofá de crochê**, com os óculos na testa, e o "vô eu ligo domingo, prometo" / **"DOMINGO E LONGE"**. É a única com rosto |

- **Formato:** 3840×2160, de 228 a 535 KB cada (o limite é 2 MB).
- **Feitas para o feed:** no máximo 3 palavras fora dos balões, legíveis a 168×94, nada no canto da duração, e o texto não repete o título.
- **As mensagens aparecem na mesma ordem do vídeo.** A virada do fim (a primeira mensagem dele em letra pequena) ficou de fora de propósito.
- **Prévias** (só para conferir): `canal/previa/ep07_thumbs_feed_celular_escuro.jpg`, `_claro.jpg` e `ep07_thumbs_no_feed.jpg`.
- **Refazer:** `node canal/thumbs_ep07.js`.

## 2. Título

**Principal:** **Aqui é o vô (a primeira mensagem do avô)** (40 caracteres)

O mesmo jeito dos outros: o nome da música e a premissa entre parênteses.

### Teste A/B (título e thumbnail juntos)

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | Aqui é o vô (a primeira mensagem do avô) | 40 |
| 2 | B | O avô ganhou um celular no Natal e só escreve em maiúscula | 58 |
| 3 | C | A neta prometeu ligar no domingo e o avô respondeu | 50 |

Os três são fiéis ao vídeo e não contam a virada do fim. Nenhum usa "fake", "falso" nem "fictício".

**Como fazer:** publique com a combinação 1. Depois, no Studio pelo computador, abra o vídeo, clique em **Teste A/B** e envie as combinações 2 e 3 em **Título e miniatura**.

## 3. Descrição

Também está sozinha em [`DESCRICAO.txt`](DESCRICAO.txt), para copiar.

```text
No Natal, o Vô Bené ganhou um celular. Uma semana depois, ele manda a primeira mensagem pra neta, a Duda. Tudo em letra maiúscula.

A música é a conversa dos dois: cada um canta o que manda.

Tem um avô ou uma avó aprendendo a mexer no celular? Manda esse vídeo pra eles (com a letra grande) 👴🏾❤️

🎵 "Aqui é o vô" · ZappSong

Letra:
Aqui é o vô, tá chegando aí?
Escrevi sozinho, ninguém me ajudou
Tá chegando, vô, mas tá tudo gritando
Cada letra grandona, parece bronca
Bronca eu não tô dando, é esse aparelho
Que não deixa a letra pequena de jeito nenhum
É a setinha do canto, aperta uma vez
E põe os óculos, vô, que eles tão na sua testa

Levei uma semana pra aprender a te escrever
Uma semana inteira? E por que não me ligou?

É que a casa ficou grande depois que você foi
O café sobra na garrafa, eu ainda passo pra dois
Vô, eu ligo no domingo, prometo que eu ligo
Domingo é longe, neta, aqui é o vô

Mandei uma carinha pra dizer que tô feliz
A amarela vermelhinha, que parece envergonhada
Vô, essa carinha é de bravo, de quem vai brigar
Tô rindo sozinha aqui no meio do trabalho
Então apaga, como apaga? Já foi, não volta mais
Aprendi a mandar tudo, só não sei desmandar
Deixa ela aí, vô, que eu vou guardar
Vou guardar pra sempre o seu primeiro "oi"

É que a casa ficou grande depois que você foi
O café sobra na garrafa, eu ainda passo pra dois
Vô, eu ligo no domingo, prometo que eu ligo
Domingo é longe, neta, aqui é o vô

Eu achei que o senhor nem queria celular
Que a gente só se via no Natal e olhe lá
Eu aprendo o que for preciso pra ficar perto de você
Me espera um pouquinho, que eu escrevo devagar

Tô com saudade, neta, olha, saiu pequeno
Sem gritar e com acento, do jeitinho que você falou
Eu também, vô, eu ligo hoje, não domingo
Hoje é perto, neta, aqui é o vô

Aqui é o vô
```

- As 2 primeiras linhas aparecem antes do "mais".
- A letra é exatamente a cantada (conferida por script: 35 linhas iguais e na mesma ordem). A linha de cima da ficha, que avisa o Suno que é um dueto, e os nomes das partes ficaram de fora.
- Não cita o Suno nem tem "fictício".
- 1794 de 5.000 caracteres.
- Sem hashtags: as palavras-chave vão no campo Tags.

## 4. Tags (Studio → Mostrar mais → Tags; 291 de 500 caracteres)

```text
aqui é o vô, avô e neta, vovô, avô no celular, avô no whatsapp, primeira mensagem, letra maiúscula, música engraçada, música pra avô, saudade do avô, família, dueto, samba, cavaquinho, conversa de whatsapp, história em mensagens, conversa com música, música brasileira, música nova, zappsong
```

## 5. Comentário fixado

Publique com a conta do canal e fixe no topo ("⋮" → Fixar):

```text
Qual foi a primeira mensagem que seu avô ou sua avó te mandou? A do Vô Bené foi "O" 😂👴🏾
```

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | **Não é conteúdo para crianças** |
| Restrição de idade | Não |
| **Uso de IA** (em "Atributos") | **Sim**, como nos outros |
| Categoria | **Música** |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | `entregas/ep07/ep07_legendas_letra.srt` (Legendas → Adicionar idioma → Português → Enviar arquivo → **Com sincronização**). São as 35 linhas cantadas, presas à voz |
| Licença | Licença padrão do YouTube |
| Comentários | Ativados |

## 7. Tela final

- **Quando:** de **3:00,7 a 3:07,9** (7 s), quando a conversa escurece e a marca aparece no centro.
- **Elementos:** **Inscrever-se** e **Playlist → "ZappSong · histórias em música"**. Coloque os dois na metade de baixo, um de cada lado da marca.
- **No ep06, depois que o ep07 for publicado:** abra a tela final do ep06 e troque a playlist por **Vídeo específico → "Aqui é o vô"**. Assim a corrente fica ep01 → ep02 → … → ep06 → ep07 → playlist.

## 8. Playlist

Acrescente o ep07 à playlist **"ZappSong · histórias em música"**.

## 9. Lista final antes de programar

- [ ] Vídeo: `ep07_v1.mp4`
- [ ] Título da combinação 1
- [ ] Thumbnail A
- [ ] Descrição colada
- [ ] Tags coladas
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Legenda `.srt` enviada "Com sincronização"
- [ ] Tela final de 3:00,7 a 3:07,9 com "Inscrever-se" e a playlist
- [ ] Programar para **quarta, 06/01/2027, às 20h**
- [ ] Depois de publicar: fixar o comentário, ativar o Teste A/B com as combinações 2 e 3, pôr o ep07 na tela final do ep06 e na playlist

# Episódio 5 · especial de Natal · "Já jantou?" · pacote de publicação

Feito em 28/11/2026 para o vídeo aprovado (v1). Os textos para copiar estão em caixas cinza. No GitHub, cada caixa tem um botão de copiar no canto direito.

**Quando:** quarta, **23/12, às 20h** (horário de Brasília). Programe em Visibilidade → Programar.

## 0. O arquivo que vai para o YouTube

**`zappsong/entregas/ep05/ep05_v1.mp4`**

- 1920×1080, 30 qps, 3:57, 41 MB, −14,0 LUFS;
- um arquivo só;
- [baixar](https://github.com/tinaluciano/ZappSong/raw/zappsong-diagnostico/zappsong/entregas/ep05/ep05_v1.mp4).

## 1. Thumbnails

No mesmo formato aprovado: a tela da conversa com o contato no topo.

| Opção | Arquivo | A ideia |
|---|---|---|
| **A** (principal) | `canal/ep05_thumb_A_3840x2160.jpg` | **A própria conversa**, com "Mãe ❤️ · online": "já jantou? ❤️" e "já mãe" de **ontem**, e o "já jantou? ❤️" de **hoje** sem resposta. Sem texto de fora |
| **B** | `canal/ep05_thumb_B_3840x2160.jpg` | **"PELA PRIMEIRA VEZ"** e ele escrevendo **"não jantei, mãe."** no campo, com a mãe offline. No fundo claro |
| **C** | `canal/ep05_thumb_C_3840x2160.jpg` | **A mãe na cozinha**, rindo, com o "já jantou? ❤️" dela e o "já mãe" dele. É a única com rosto |

- **Formato:** 3840×2160, de 183 a 603 KB cada (o limite é 2 MB).
- **Feitas para o feed:** no máximo 3 palavras fora dos balões, legíveis a 168×94, nada no canto da duração, e o texto não repete o título.
- **As mensagens aparecem na mesma ordem do vídeo.** A surpresa do fim ("abre a porta.") ficou de fora de propósito.
- **Prévias** (só para conferir): `canal/previa/ep05_thumbs_feed_celular_escuro.jpg`, `_claro.jpg` e `ep05_thumbs_no_feed.jpg`.
- **Refazer:** `node canal/thumbs_ep05.js`.

## 2. Título

**Principal:** **Já jantou? (a mãe na noite de Natal)** (36 caracteres)

O mesmo jeito dos outros: o nome da música e a premissa entre parênteses.

### Teste A/B (título e thumbnail juntos)

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | Já jantou? (a mãe na noite de Natal) | 36 |
| 2 | B | Todo dia ela pergunta se ele jantou. Todo dia ele mente | 55 |
| 3 | C | No Natal, ele finalmente contou a verdade pra mãe | 49 |

Os três são fiéis ao vídeo e não contam a surpresa do fim. Nenhum usa "fake", "falso" nem "fictício".

**Como fazer:** publique com a combinação 1. Depois, no Studio pelo computador, abra o vídeo, clique em **Teste A/B** e envie as combinações 2 e 3 em **Título e miniatura**.

## 3. Descrição

Também está sozinha em [`DESCRICAO.txt`](DESCRICAO.txt), para copiar.

```text
Noite de Natal, 20h. Todo dia a mãe pergunta "já jantou?". Todo dia ele responde "já, mãe", e não é verdade.

A música é tudo o que ele não conta. Na tela, só o que ele tem coragem de responder.

Quem aí também tem uma mãe que pergunta "já jantou?" todo dia? Marca ela aqui embaixo. Feliz Natal ❤️

🎵 "Já jantou?" · ZappSong

Letra:
Todo dia às oito o celular acende
Nem preciso olhar, eu já sei quem é
"Já jantou?", com ponto de interrogação
E um coração que ela não sabe tirar

Eu respondo "já, mãe" antes de pensar
Do lado do fogão que eu nem sei usar
Ela pergunta "o quê?", eu digo "lasanha"
E o miojo esfria enquanto eu minto

Já jantou?
É o jeito dela de dizer saudade
Já jantou?
É "volta pra casa" com outra palavra
Se eu disser que não
Ela pega a estrada amanhã cedo
Então eu digo "já"
E guardo a fome e o medo

Esse ano eu disse que não dava pra ir
Que era muito trabalho, que ficava pra depois
A verdade é que a passagem tá cara
E eu tenho vergonha de chegar sem nada

Lá a mesa é grande, aqui cabe um prato
A tia pergunta da namorada que eu não tenho
O pai finge que não liga, mas pergunta de mim
E a mãe guarda um prato no forno pra mim

Já jantou?
É o jeito dela de dizer saudade
Já jantou?
É "volta pra casa" com outra palavra
Se eu disser que não
Ela pega a estrada amanhã cedo
Então eu digo "já"
E guardo a fome e o medo

Ela sumiu do online faz uma hora
Logo ela, que responde antes de eu mandar
Será que dormiu? Será que tá bem?
Agora quem pergunta sou eu

Já jantou?
Dessa vez eu vou dizer a verdade
Já jantou?
Não, mãe, e eu tô morrendo de saudade
Se eu disser que não
Ela pega a estrada, eu sei
Então eu digo "não"
Pela primeira vez

Já jantou?
Não, mãe
```

- As 2 primeiras linhas aparecem antes do "mais".
- A letra é exatamente a cantada (conferida por script: 46 linhas iguais).
- Não cita o Suno nem tem "fictício".
- 1674 de 5.000 caracteres.
- Sem hashtags: as palavras-chave vão no campo Tags.

## 4. Tags (Studio → Mostrar mais → Tags; 261 de 500 caracteres)

```text
já jantou, música de natal, natal, especial de natal, música para mãe, mãe e filho, saudade de casa, saudade da mãe, morar longe, música emocionante, conversa de whatsapp, história em mensagens, conversa com música, música brasileira, mpb, música nova, zappsong
```

## 5. Comentário fixado

Publique com a conta do canal e fixe no topo ("⋮" → Fixar):

```text
"e põe uma camisa, menino" 😂 Toda mãe é igual. Qual é a frase que a sua sempre manda? ❤️🎄
```

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | **Não é conteúdo para crianças** |
| Restrição de idade | Não |
| **Uso de IA** (em "Atributos") | **Sim**, como nos outros |
| Categoria | **Música** |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | `entregas/ep05/ep05_legendas_letra.srt` (Legendas → Adicionar idioma → Português → Enviar arquivo → **Com sincronização**). São as 46 linhas cantadas, presas à voz |
| Licença | Licença padrão do YouTube |
| Comentários | Ativados |

## 7. Tela final

- **Quando:** de **3:49,4 a 3:56,6** (7 s), quando a conversa escurece e a marca aparece no centro.
- **Elementos:** **Inscrever-se** e **Playlist → "ZappSong · histórias em música"**. Coloque os dois na metade de baixo, um de cada lado da marca.
- **No ep04, depois que o ep05 for publicado:** abra a tela final do ep04 e troque a playlist por **Vídeo específico → "Já jantou?"**. Assim a corrente fica ep01 → ep02 → ep03 → ep04 → ep05 → playlist.

## 8. Playlist

Acrescente o ep05 à playlist **"ZappSong · histórias em música"**.

## 9. Lista final antes de programar

- [ ] Vídeo: `ep05_v1.mp4`
- [ ] Título da combinação 1
- [ ] Thumbnail A
- [ ] Descrição colada
- [ ] Tags coladas
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Legenda `.srt` enviada "Com sincronização"
- [ ] Tela final de 3:49,4 a 3:56,6 com "Inscrever-se" e a playlist
- [ ] Programar para **quarta, 23/12, às 20h**
- [ ] Depois de publicar: fixar o comentário, ativar o Teste A/B com as combinações 2 e 3, pôr o ep05 na tela final do ep04 e na playlist

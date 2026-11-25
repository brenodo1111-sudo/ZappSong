# Episódio 2 · "Escuta até o fim" · pacote de publicação

Feito em 25/11/2026 para o vídeo aprovado (v2). Os textos para copiar estão em caixas cinza. No GitHub, cada caixa tem um botão de copiar no canto direito.

**Quando:** quarta, **02/12, às 20h** (horário de Brasília). Programe em Visibilidade → Programar.

## 0. O arquivo que vai para o YouTube

**`zappsong/entregas/ep02/ep02_v2.mp4`**

- 1920×1080, 30 qps, 3:23, 34 MB, −14,0 LUFS;
- um arquivo só;
- [baixar](https://github.com/tinaluciano/ZappSong/raw/zappsong-diagnostico/zappsong/entregas/ep02/ep02_v2.mp4).

## 1. Thumbnails

No mesmo formato das do ep01, que você aprovou: a tela da conversa com o contato no topo.

| Opção | Arquivo | A ideia |
|---|---|---|
| **A** (principal) | `canal/ep02_thumb_A_3840x2160.jpg` | **A própria conversa**, com o contato "Bia 💙 · online": "azul ou preta?", "azul" e o áudio de 2:37 tocando. Sem texto de fora. Quem viu a pergunta da camisa quer saber o que tem no áudio |
| **B** | `canal/ep02_thumb_B_3840x2160.jpg` | **"MELHOR AMIGA"** e a conversa com ela, com ele escrevendo **"eu também"** no campo. Curiosidade: ele vai mandar? No fundo claro |
| **C** | `canal/ep02_thumb_C_3840x2160.jpg` | **O rosto da Bia**, o "fiz uma coisa." e o áudio de 2:37, ainda sem tocar. É a única com rosto |

- **Formato:** 3840×2160, de 172 a 535 KB cada (o limite é 2 MB).
- **Feitas para o feed:**
  - no máximo 2 palavras fora dos balões;
  - legíveis a 168×94;
  - nada no canto inferior direito, onde o YouTube põe a duração;
  - o texto não repete o título.
- **Prévias** (só para conferir, não subir):
  - `canal/previa/ep02_thumbs_feed_celular_escuro.jpg` e `_claro.jpg`;
  - `canal/previa/ep02_thumbs_no_feed.jpg`.
- Tudo o que aparece nelas está no vídeo.
- **Refazer:** `node canal/thumbs_ep02.js`.

## 2. Título

**Principal:** **Escuta até o fim (ela mandou uma música pro melhor amigo)** (57 caracteres)

O mesmo jeito do ep01: o nome da música e a premissa entre parênteses.

### Teste A/B (título e thumbnail juntos)

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | Escuta até o fim (ela mandou uma música pro melhor amigo) | 57 |
| 2 | B | Ele ia sair com outra. Ela mandou essa música antes | 51 |
| 3 | C | Ela se declarou pro melhor amigo numa música | 44 |

Os três são fiéis ao vídeo: ela manda uma música para o melhor amigo, que ia sair com outra, e se declara nela. Nenhum usa "fake", "falso" nem "fictício".

**Como fazer:** publique com a combinação 1. Depois, no Studio pelo computador, abra o vídeo, clique em **Teste A/B** e envie as combinações 2 e 3 em **Título e miniatura**.

## 3. Descrição

```text
Ela passou a noite ajudando o melhor amigo a escolher a camisa pro encontro com outra. À 1h12, mandou um áudio: "escuta até o fim, sem responder no meio".

O áudio é essa música. A gente escuta junto com ele, e vê tudo o que ele quase responde.

Você já gostou do seu melhor amigo, ou da sua melhor amiga? Conta aqui embaixo.

🎵 "Escuta até o fim" · ZappSong

Letra:
Desde a sétima série dividindo o fone
Você sempre com o lado que funciona
Eu sei de cor teu açaí, teu sobrenome
E a música que te faz chorar à toa

Você me liga pra contar das outras
E eu dou conselho como quem não sente
Hoje você me perguntou "azul ou preta?"
E eu disse azul, a cor que eu queria na minha frente

Vai de azul
Que ela vai gostar
Fica bem em você
Eu sei, eu vivo de olhar
Vai de azul
Só lembra, tá?
Quem escolheu fui eu
Quem queria te ver chegar

Eu gravei de novo umas vinte vezes
Em todas a voz tremeu no refrão
Se você rir, ri baixinho, eu entendo
Só escuta até o fim, não me deixa na mão

Eu não queria estragar o que a gente tem
O sofá, o filme ruim, a pizza de domingo
Mas eu não caibo mais no papel de amiga
Que te empresta o ombro e te devolve sorrindo

Vai de azul
Que ela vai gostar
Fica bem em você
Eu sei, eu vivo de olhar
Vai de azul
Só lembra, tá?
Quem escolheu fui eu
Quem queria te ver chegar

Então se for pra perder, eu perco dizendo
Eu te amo desde a sétima série, Rafa
Se amanhã ficar estranho, eu aguento
O que eu não aguento é ficar calada

Vai de azul
Se for pra ela, vai
Mas se esse teu coração
Bater por mim um pouco mais
Vem de azul
Nem precisa falar
Eu já escolhi a cor
Que eu quero ver chegar

Escutou até o fim?
Então agora é com você

#musica #declaracao #melhoramigo
```

- As 2 primeiras linhas aparecem antes do "mais".
- A letra é exatamente a cantada.
- Não cita o Suno nem tem "fictício", como no ep01.
- 1680 de 5.000 caracteres.

## 4. Tags (Studio → Mostrar mais → Tags; 355 de 500 caracteres)

```text
escuta até o fim, música pro melhor amigo, apaixonada pelo melhor amigo, declaração de amor, música de declaração, melhor amigo, amor de amigo, friendzone, música romântica, música para melhor amigo, música de amor, conversa de whatsapp, história em mensagens, conversa com música, mensagem de áudio, música brasileira, pop acústico, música nova, zappsong
```

## 5. Comentário fixado

Publique com a conta do canal e fixe no topo ("⋮" → Fixar):

```text
Quem prestou atenção na primeira mensagem entendeu o "vem de azul." 💙 Você teria mandado esse áudio?
```

Ele recompensa quem reparou na camisa e puxa a conversa nos comentários.

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | **Não é conteúdo para crianças** |
| Restrição de idade | Não |
| **Uso de IA** (em "Atributos") | **Sim**, como no ep01: música feita com IA como foco do vídeo |
| Categoria | **Música** |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | `entregas/ep02/ep02_legendas_letra.srt` (Legendas → Adicionar idioma → Português → Enviar arquivo → **Com sincronização**). São as 46 linhas cantadas, presas à voz |
| Licença | Licença padrão do YouTube |
| Comentários | Ativados |

## 7. Tela final

- **Quando:** de **3:16,2 a 3:23,4** (7 s), quando a conversa escurece e a marca aparece no centro.
- **Elementos:** **Inscrever-se** e **Vídeo específico → "Ainda é esse número?"** (o ep01). Coloque os dois na metade de baixo, um de cada lado da marca.
- **No ep01, depois que o ep02 for publicado:** abra a tela final do ep01 e acrescente **Vídeo específico → "Escuta até o fim"**. Assim quem termina um vídeo cai no outro.

## 8. Playlist (uma vez só)

Crie a playlist **"ZappSong · histórias em música"**, pública, com o ep01 e o ep02. Ponha os próximos episódios nela também. No YouTube, a playlist toca um vídeo atrás do outro, e quem gostou de um continua ouvindo.

## 9. Lista final antes de programar

- [ ] Vídeo: `ep02_v2.mp4`
- [ ] Título da combinação 1
- [ ] Thumbnail A
- [ ] Descrição colada
- [ ] Tags coladas
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Legenda `.srt` enviada "Com sincronização"
- [ ] Tela final de 3:16,2 a 3:23,4 com "Inscrever-se" e o ep01
- [ ] Programar para **quarta, 02/12, às 20h**
- [ ] Depois de publicar: fixar o comentário, ativar o Teste A/B com as combinações 2 e 3, pôr o ep02 na tela final do ep01 e na playlist

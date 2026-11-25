# Episódio 1 · "Ainda é esse número?" · pacote de publicação

Feito em 25/11/2026 para o vídeo final (**v3**: a v2 com o logo novo do canal; o som é idêntico). Os textos para copiar estão em caixas cinza. No GitHub, cada caixa tem um botão de copiar no canto direito.

**Antes do primeiro envio,** configure o canal com o `canal/CANAL.md` (foto, banner, descrição). Faça isso uma vez só.

## 0. O arquivo que vai para o YouTube

**`zappsong/entregas/ep01/ep01_v3.mp4`**

- 1920×1080, 30 qps, 3:25, 33 MB, −14,0 LUFS;
- é um arquivo só, sem partes para juntar;
- [baixar](https://github.com/tinaluciano/ZappSong/raw/zappsong-diagnostico/zappsong/entregas/ep01/ep01_v3.mp4).

O `ep01_v3_720p.mp4` é só para revisar no celular. **Não suba o 720p.** As versões v1 e v2 que estão na pasta são antigas: também não suba.

## 1. Thumbnails

| Opção | Arquivo | A ideia |
|---|---|---|
| **A** (principal) | `canal/ep01_thumb_A_3840x2160.jpg` | **A própria conversa**, com o cabeçalho "Marina · digitando…": o "tá." de 25/11/2025, o "HOJE" e o "feliz aniversário 🎂" dele, lido. Sem texto de fora, como as thumbnails do Biollo que funcionaram |
| **B** | `canal/ep01_thumb_B_3840x2160.jpg` | **"ELE APAGOU"** e a tela da conversa com a Marina, com o rascunho do 1º refrão no campo ("marina, eu sei que faz um ano e que fui eu que fui embora. eu só queria"). Curiosidade, no fundo claro |
| **C** | `canal/ep01_thumb_C_3840x2160.jpg` | **O rosto da Marina** e a troca: o "feliz aniversário 🎂" dele e a resposta dela, "ainda é esse número.". É a única com rosto |

- **Formato:** 3840×2160, de 184 a 540 KB cada (o limite é 2 MB).
- **O texto da thumbnail não repete o título.** O título já diz "1 ano depois" e "ela respondeu", e a thumbnail mostra o que ele não diz.
- **Feitas para o feed:**
  - no máximo 3 palavras fora dos balões;
  - legíveis a 168×94;
  - nada no canto inferior direito, onde o YouTube põe a duração "3:25".
- **Prévias** (só para conferir, não subir):
  - `canal/previa/ep01_thumbs_feed_celular_escuro.jpg` e `_claro.jpg`: o feed do celular, com título;
  - `canal/previa/ep01_thumbs_no_feed.jpg`: os tamanhos pequenos reais.
- Tudo o que aparece nelas está no vídeo.
- **Refazer:** `node canal/thumbs_ep01.js`.

## 2. Título

**Principal:** **Ainda é esse número? 🎵 1 ano depois, no aniversário dela** (56 caracteres)

O nome da música vem primeiro, porque é a frase de conversa e é o que se busca depois de ouvir. O 🎵 avisa que é uma música (a thumbnail mostra só a conversa), e o resto dá a premissa para quem nunca ouviu.

### Teste A/B (título e thumbnail juntos)

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | Ainda é esse número? 🎵 1 ano depois, no aniversário dela | 56 |
| 2 | B | Ele escreveu uma música pra ex e mandou só feliz aniversário | 60 |
| 3 | C | Ele mandou feliz aniversário pra ex. Ela respondeu isso 🎵 | 57 |

Os três são fiéis ao vídeo: a música é o que ele escreve e apaga, ele manda só "feliz aniversário", e ela responde. Os três dizem que é música ("🎵" ou "uma música"), porque as thumbnails mostram só a conversa. Nenhum usa "fake" nem "conversa falsa".

**Como fazer:**
1. Publique com a combinação 1.
2. No YouTube Studio **pelo computador**, abra o vídeo e clique em **Teste A/B**, na caixa do título ou da miniatura.
3. Escolha **Título e miniatura** e envie as combinações 2 e 3.

Se a opção "Teste A/B" não aparecer (ela pede os recursos avançados do canal), use só a combinação 1 e me mande a taxa de cliques depois de uns 3 dias.

## 3. Descrição

```text
Faz um ano que ele foi embora no aniversário dela. Hoje é aniversário de novo, são 23:58, e ele abre a conversa.

A música é tudo o que ele escreve e apaga. Na tela, só vai o que ele teve coragem de mandar.

Você já escreveu uma mensagem inteira e apagou antes de mandar? Conta aqui embaixo.

🎵 "Ainda é esse número?" · ZappSong
Letra e roteiro: ZappSong. Música gerada com IA (Suno), a partir da letra.
História e personagens fictícios.

Letra:
Onze e cinquenta e oito no relógio
E eu sei teu número sem precisar olhar
Um ano inteiro dizendo que passou
E o meu dedo ainda lembra onde tocar

Escrevo "oi", apago o "oi"
Escrevo um texto e apago depois
Você online do outro lado
E eu aqui com medo de nós dois

Ainda é esse número?
Ainda é a tua voz?
Se eu mandar só "parabéns"
Será que você lê o resto entre nós?
Ainda é esse número?
Fui eu quem disse adeus
E já deu meia-noite
E eu ainda sou um pouco seu

Vi que você mudou de cidade
Numa foto que eu jurei não ver
O cabelo tá maior, o riso igual
E eu treinando um jeito de não te querer

Escrevo "lembra da gente?"
Apago antes de mandar
Tem coisa que a gente só escreve
Pra ter coragem de apagar

Ainda é esse número?
Ainda é a tua voz?
Se eu mandar só "parabéns"
Será que você lê o resto entre nós?
Ainda é esse número?
Fui eu quem disse adeus
E já deu meia-noite
E eu ainda sou um pouco seu

Eu podia dizer que errei
Que foi o medo que falou por mim
Mas um ano não cabe na tela
E eu só sei te escrever assim

Ainda é esse número?
Tomara que seja, sim
Mandei só "feliz aniversário"
E o resto ficou aqui em mim

Ficou aqui em mim
Ainda é esse número?
Ainda é esse número?

#musica #musicatriste #conversa
```

**Sobre a descrição:**
- As 2 primeiras linhas aparecem antes do "mais" e são o gancho.
- A letra ajuda quem busca um verso que ouviu.
- **Sem capítulos.** Numa música, capítulos fazem a pessoa pular partes, e o vídeo é uma história do começo ao fim.

## 4. Tags (Studio → Mostrar mais → Tags; 360 de 500 caracteres)

```text
ainda é esse número, música triste, música para ex, música de saudade, aniversário da ex, feliz aniversário ex, mensagem para ex, conversa de whatsapp, conversa com música, história em mensagens, música sobre ex, saudade de alguém, música romântica triste, um ano depois, escrevi e apaguei, música nova, música brasileira, pop acústico, balada triste, zappsong
```

## 5. Comentário fixado

Publique este comentário com a conta do canal e fixe no topo ("⋮" → Fixar):

```text
Ela respondeu "eu sei." O que você acha que ela sabe? 👀
```

Ele puxa a conversa que o final deixa aberta. O ChatGPT levantou essa pergunta na análise dele, e é a mesma que o vídeo deixa.

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | **Não é conteúdo para crianças** |
| Restrição de idade | Não |
| **Uso de IA** (em "Atributos") | **Sim.** A Ajuda do YouTube manda declarar quando a IA "cria músicas que sejam o foco principal do vídeo", e a foto da Marina também é realista. Declarar não reduz o alcance nem a monetização, segundo a mesma página ([Ajuda do YouTube](https://support.google.com/youtube/answer/14328491?hl=pt-BR), conferida em 25/11/2026) |
| Categoria | **Música** |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | Subir o `entregas/ep01/ep01_legendas_letra.srt` (Legendas → Adicionar idioma → Português → Enviar arquivo → **Com sincronização**). São as 43 linhas cantadas, com ♪, presas ao canto |
| Licença | Licença padrão do YouTube |
| Comentários | Ativados |
| Cards | Nenhum |
| Marca-d'água | Configurada no canal (`canal/CANAL.md`) |

**A música pode ser monetizada.** Ela foi feita e baixada com o plano Pro ativo, e o Suno dá o direito de uso comercial para isso, inclusive no YouTube ([Ajuda do Suno](https://help.suno.com/en/articles/2410177)).

## 7. Tela final

- **Quando:** de **3:19,6 a 3:25,6** (6 s). Nesse trecho a conversa escurece e a marca ZappSong (logo novo) fica no centro, com a metade de baixo livre.
- **Agora:** use só o elemento **Inscrever-se**, na metade de baixo, à esquerda ou à direita da marca. Os vídeos antigos estão privados, então ainda não há outro vídeo para indicar.
- **Quando sair o ep02:** volte nesta tela final e acrescente **Vídeo específico → ep02**.

## 8. Quando publicar

- **Quando:** num dia de semana, às **20h** (horário de Brasília). A história acontece à noite, e é a hora em que mais gente vê vídeo de música e conversa no celular.
- **Por que 20h:** é uma escolha razoável, não um dado. O canal ainda não tem público para o Studio mostrar.
- **Depois de 48 h:** me mande a retenção aos 30 s, a retenção média, a taxa de cliques (de cada opção, se o teste A/B rodar) e de onde veio o público.

## 9. Lista final antes de clicar em Publicar

- [ ] Vídeo: `ep01_v3.mp4` (o de 33 MB, não o 720p)
- [ ] Título da combinação 1
- [ ] Thumbnail A
- [ ] Descrição colada
- [ ] Tags coladas
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Legenda `.srt` enviada "Com sincronização"
- [ ] Tela final de 3:19,6 a 3:25,6 com "Inscrever-se"
- [ ] Depois de publicar: comentário fixado e Teste A/B com as combinações 2 e 3

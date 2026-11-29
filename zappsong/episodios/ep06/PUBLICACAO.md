# Episódio 6 · especial da virada · "Pra mim não era" · pacote de publicação

Feito em 29/11/2026 para o vídeo v1. Os textos para copiar estão em caixas cinza. No GitHub, cada caixa tem um botão de copiar no canto direito.

**Quando:** quarta, **30/12, às 20h** (horário de Brasília), véspera do Ano-Novo. Programe em Visibilidade → Programar.

## 0. O arquivo que vai para o YouTube

**`zappsong/entregas/ep06/ep06_v1.mp4`**

- 1920×1080, 30 qps, 5:12, 48 MB, −14,1 LUFS;
- um arquivo só;
- [baixar](https://github.com/tinaluciano/ZappSong/raw/zappsong-diagnostico/zappsong/entregas/ep06/ep06_v1.mp4).

## 1. Thumbnails

No mesmo formato aprovado: a tela da conversa com o contato no topo.

| Opção | Arquivo | A ideia |
|---|---|---|
| **A** (principal) | `canal/ep06_thumb_A_3840x2160.jpg` | **A virada na própria conversa**, com "Juninho 🎸 · visto por último ontem às 23:59": o "terminei." e a música de 4:03, depois o separador **1 DE JAN.** e o "feliz ano novo, irmão. desculpa" das **00:00**, com tique cinza (sem ler). Sem texto de fora |
| **B** | `canal/ep06_thumb_B_3840x2160.jpg` | **"DOIS ANOS DEPOIS"** e o Pedro escrevendo **"desculpa por aquilo"** no campo, com o Juninho online. No fundo claro |
| **C** | `canal/ep06_thumb_C_3840x2160.jpg` | **O Juninho na laje, com o violão**, e a frase que separou os dois: "é só uma banda, ju" e "pra mim não era". É a única com rosto |

- **Formato:** 3840×2160, de 207 a 549 KB cada (o limite é 2 MB).
- **Feitas para o feed:** no máximo 3 palavras fora dos balões, legíveis a 168×94, nada no canto da duração, e o texto não repete o título.
- **As mensagens aparecem na mesma ordem do vídeo.** A reviravolta do fim ("quem comprou fui eu.") ficou de fora de propósito.
- **Prévias** (só para conferir): `canal/previa/ep06_thumbs_feed_celular_escuro.jpg`, `_claro.jpg` e `ep06_thumbs_no_feed.jpg`.
- **Refazer:** `node canal/thumbs_ep06.js`.

## 2. Título

**Principal:** **Pra mim não era (o amigo da banda, na virada)** (45 caracteres)

O mesmo jeito dos outros: o nome da música e a premissa entre parênteses.

### Teste A/B (título e thumbnail juntos)

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | Pra mim não era (o amigo da banda, na virada) | 45 |
| 2 | B | Ele terminou sozinho a música da banda e mandou pro amigo | 57 |
| 3 | C | O amigo que ele largou mandou uma música à meia-noite | 53 |

Os três são fiéis ao vídeo e não contam a reviravolta do fim. Nenhum usa "fake", "falso" nem "fictício".

**Como fazer:** publique com a combinação 1. Depois, no Studio pelo computador, abra o vídeo, clique em **Teste A/B** e envie as combinações 2 e 3 em **Título e miniatura**.

## 3. Descrição

Também está sozinha em [`DESCRICAO.txt`](DESCRICAO.txt), para copiar.

```text
31 de dezembro, 23h55. Dois amigos de banda, sem se falar há quase dois anos. Na virada, o Juninho manda pro Pedro a música que os dois prometeram terminar em 2016.

A música é o áudio que ele mandou. Na tela, tudo o que o Pedro quase responde.

Tem um amigo com quem você parou de falar? Manda esse vídeo pra ele antes da virada. Feliz ano novo 🎸

🎵 "Pra mim não era" · ZappSong

Letra:
Lembra da garagem do seu pai, do ventilador quebrado
Duas guitarras velhas e um caderno cheio de "um dia"
A gente tinha dezessete e uma música pela metade
E jurou que terminava antes do ano virar

Na laje da sua mãe, o céu estourando de cor
Você disse "ano que vem a gente grava"
E o ano veio, veio outro, e mais outro depois
E a nossa música parou no meio do refrão

Pra mim não era só uma banda
Era você do meu lado num palco que não existiu
Pra mim não era só uma banda
Era o único lugar onde eu nunca fui sozinho
Eu terminei a nossa música
Do jeito que deu, sem você
Mas toda vez que eu canto o refrão
Ainda falta a sua voz pra responder

Você arrumou emprego de crachá, eu fiquei tocando em bar
Você falou "é só uma banda", e eu fingi que entendi
Dois anos sem um "e aí", sem um "parabéns" sequer
E eu tocando a nossa música pra quem nunca te viu

Eu sei que eu também fui duro, eu sei que eu também sumi
Orgulho é um instrumento que eu toco bem demais
Guardei uma coisa sua que você deixou pra trás
Tá aqui do meu lado enquanto eu canto pra você

Pra mim não era só uma banda
Era você do meu lado num palco que não existiu
Pra mim não era só uma banda
Era o único lugar onde eu nunca fui sozinho
Eu terminei a nossa música
Do jeito que deu, sem você
Mas toda vez que eu canto o refrão
Ainda falta a sua voz pra responder

Daqui a pouco o ano vira
O céu vai estourar de novo
Eu tô na mesma laje, com o celular na mão
Se você ouviu até aqui
Me responde antes da virada

Pra mim não era só uma banda
E o ano tá virando agora
Pra mim nunca foi só uma banda
Feliz ano novo, irmão, onde você estiver
Eu terminei a nossa música
Mas ela só acaba com você
Então canta comigo o refrão
Que o ano que vem chegou

Pra mim não era
Pra mim nunca foi
```

- As 2 primeiras linhas aparecem antes do "mais".
- A letra é exatamente a cantada (conferida por script: 47 linhas iguais).
- Não cita o Suno nem tem "fictício".
- 2129 de 5.000 caracteres.
- Sem hashtags: as palavras-chave vão no campo Tags.

## 4. Tags (Studio → Mostrar mais → Tags; 287 de 500 caracteres)

```text
pra mim não era, música de ano novo, virada do ano, réveillon, especial de ano novo, amizade, melhor amigo, banda, música de amizade, briga de amigos, música emocionante, conversa de whatsapp, história em mensagens, conversa com música, música brasileira, pop rock, música nova, zappsong
```

## 5. Comentário fixado

Publique com a conta do canal e fixe no topo ("⋮" → Fixar):

```text
Quem pegou a pista antes do final? 🎸 Feliz ano novo pra quem ficou até depois da música ❤️
```

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | **Não é conteúdo para crianças** |
| Restrição de idade | Não |
| **Uso de IA** (em "Atributos") | **Sim**, como nos outros |
| Categoria | **Música** |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | `entregas/ep06/ep06_legendas_letra.srt` (Legendas → Adicionar idioma → Português → Enviar arquivo → **Com sincronização**). São as 47 linhas cantadas, presas à voz |
| Licença | Licença padrão do YouTube |
| Comentários | Ativados |

## 7. Tela final

- **Quando:** de **5:05,2 a 5:12,4** (7 s), quando a conversa escurece e a marca aparece no centro.
- **Elementos:** **Inscrever-se** e **Playlist → "ZappSong · histórias em música"**. Coloque os dois na metade de baixo, um de cada lado da marca.
- **No ep05, depois que o ep06 for publicado:** abra a tela final do ep05 e troque a playlist por **Vídeo específico → "Pra mim não era"**. Assim a corrente fica ep01 → ep02 → ep03 → ep04 → ep05 → ep06 → playlist.

## 8. Playlist

Acrescente o ep06 à playlist **"ZappSong · histórias em música"**.

## 9. Lista final antes de programar

- [ ] Vídeo: `ep06_v1.mp4`
- [ ] Título da combinação 1
- [ ] Thumbnail A
- [ ] Descrição colada
- [ ] Tags coladas
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Legenda `.srt` enviada "Com sincronização"
- [ ] Tela final de 5:05,2 a 5:12,4 com "Inscrever-se" e a playlist
- [ ] Programar para **quarta, 30/12, às 20h**
- [ ] Depois de publicar: fixar o comentário, ativar o Teste A/B com as combinações 2 e 3, pôr o ep06 na tela final do ep05 e na playlist

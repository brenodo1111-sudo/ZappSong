# Shorts dos episódios 1 a 5 · pacote de publicação

Feito em 25/11/2026 e atualizado no mesmo dia para a **versão short_v2** (layout fora dos botões do app do YouTube) e as miniaturas. Em 29/11/2026 entraram os Shorts do ep04 e do ep05 (seções 5b e 5c). Eles foram feitos primeiro na versão short_v3 (em loop, sem a cartela), que o dono recusou no mesmo dia. **Agora os cinco Shorts são short_v2**, o formato do canal. Os textos para copiar estão em caixas cinza. Cada Short é um corte vertical do vídeo longo aprovado, com a mesma música e a mesma sincronia. Para quem quer ver como foi feito: `motor/vertical.js` e `episodios/shorts.json`.

**Regra:** o Short sai **depois** do vídeo longo, dois dias depois, e leva para ele. Não publique o Short antes do longo.

## 1. Calendário (horário de Brasília)

| Ordem | Data | Hora | O que sai | Arquivo |
|---|---|---|---|---|
| 1 | quarta, 25/11/2026 | 20h | ep01 longo "Ainda é esse número?" | `entregas/ep01/ep01_v3.mp4` |
| 2 | sexta, 27/11/2026 | 18h | **Short do ep01** | `entregas/ep01/ep01_short_v2.mp4` |
| 3 | quarta, 02/12/2026 | 20h | ep02 longo "Escuta até o fim" | `entregas/ep02/ep02_v2.mp4` |
| 4 | sexta, 04/12/2026 | 18h | **Short do ep02** | `entregas/ep02/ep02_short_v2.mp4` |
| 5 | quarta, 09/12/2026 | 20h | ep03 longo "E o Paçoca?" | `entregas/ep03/ep03_v1.mp4` |
| 6 | sexta, 11/12/2026 | 18h | **Short do ep03** | `entregas/ep03/ep03_short_v2.mp4` |
| 7 | quarta, 16/12/2026 | 20h | ep04 longo "O guarda-chuva tá comigo" | `entregas/ep04/ep04_v1.mp4` |
| 8 | sexta, 18/12/2026 | 18h | **Short do ep04** | `entregas/ep04/ep04_short_v2.mp4` |
| 9 | quarta, 23/12/2026 | 20h | ep05 longo "Já jantou?" (especial de Natal) | `entregas/ep05/ep05_v1.mp4` |
| 10 | **quinta, 24/12/2026** | 18h | **Short do ep05** | `entregas/ep05/ep05_short_v2.mp4` |

Os Shorts saem 2 dias depois de cada longo, às sextas, às 18h. Programe em Visibilidade → Programar.

**Exceção do ep05:** o Short sai na **quinta, 24/12, às 18h**, um dia depois do longo. A história se passa na noite de Natal (24/12, 20h), e a sexta seria o dia 25, depois da noite em que ela acontece. Na véspera, a hora do Short bate com a hora da história.

## 2. Os arquivos

**Suba o `short_v2` nos cinco.** **Não suba o `ep04_short_v3.mp4` nem o `ep05_short_v3.mp4`**: o formato em loop foi recusado em 29/11/2026, e os arquivos ficam na pasta só como registro. O `short_v1` também não deve ser subido: nele, o nome do contato e o "online"/"digitando…", as mensagens da direita e a cartela final ficavam embaixo dos botões do app do YouTube. Os arquivos v1 e v3 continuam na pasta só como registro.

| Short | Arquivo | Formato | Duração | Som |
|---|---|---|---|---|
| ep01 | `entregas/ep01/ep01_short_v2.mp4` | 1080×1920, 30 qps | 41,0 s | −14,0 LUFS, pico −2,0 dBTP |
| ep02 | `entregas/ep02/ep02_short_v2.mp4` | 1080×1920, 30 qps | 33,7 s | −14,0 LUFS, pico −2,4 dBTP |
| ep03 | `entregas/ep03/ep03_short_v2.mp4` | 1080×1920, 30 qps | 40,6 s | −14,0 LUFS, pico −1,9 dBTP |
| ep04 | `entregas/ep04/ep04_short_v2.mp4` | 1080×1920, 30 qps | 39,0 s | −14,0 LUFS, pico −2,0 dBTP |
| ep05 | `entregas/ep05/ep05_short_v2.mp4` | 1080×1920, 30 qps | 37,9 s | −14,1 LUFS, pico −2,3 dBTP |

Links para baixar: [ep01](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep01/ep01_short_v2.mp4) · [ep02](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep02/ep02_short_v2.mp4) · [ep03](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep03/ep03_short_v2.mp4) · [ep04](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep04/ep04_short_v2.mp4) · [ep05](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep05/ep05_short_v2.mp4)

Os cinco Shorts (short_v2) começam com um escurecimento curto, têm o "tocando agora" embaixo e terminam com a cartela "Vídeo completo no canal" nos últimos 3 s. A conferência de cada um está em `entregas/<ep>/<ep>_short_v2_conferencia.txt`, e a folha com as zonas do app desenhadas em vermelho está em `shorts/conferencia/<ep>_short_v2_zonas.jpg`.

### Se você já enviou o Short do ep01 (v1) como privado

No Studio não dá para trocar o arquivo de um vídeo que já foi enviado. Então:

1. No YouTube Studio, abra **Conteúdo** → **Shorts** e ache o Short do ep01 (privado).
2. Passe o mouse sobre ele → os três pontinhos (**Opções**) → **Excluir para sempre**. Só esse rascunho privado do Short v1: os vídeos antigos do canal continuam como estão.
3. Envie o `ep01_short_v2.mp4` (link acima) e preencha tudo de novo com este pacote, incluindo a miniatura (seção 7).

## 3. Short do ep01 · "Ainda é esse número?"

**O trecho:** ele escreve e apaga a mensagem até a meia-noite e para em "E eu ainda sou um pouco seu". Não mostra o envio nem a resposta dela.

**Título** (53 caracteres):

```text
Ele escreve e apaga a mesma mensagem até a meia-noite
```

**Descrição:**

```text
Faz um ano. Ele sabe o número de cor e não consegue mandar nada.

A história inteira, com a música até o fim, está no vídeo completo aqui no canal: ZappSong.

🎵 "Ainda é esse número?" · ZappSong
```

**Tags:** `ainda é esse número, música triste, mensagem apagada, ex, meia-noite, história em mensagens, música brasileira, zappsong`

**Comentário fixado** (troque o texto entre colchetes pelo link do vídeo longo depois de publicar):

```text
Quase mandou. A história inteira, com o final, está aqui: [LINK DO VÍDEO LONGO ep01]
```

## 4. Short do ep02 · "Escuta até o fim"

**O trecho:** ele pergunta "azul ou preta?", ela responde "azul" e começa a tocar o áudio dela. Para antes de ela dizer o que sente.

**Título** (58 caracteres):

```text
Ele perguntou "azul ou preta?" e ela quase disse a verdade
```

**Descrição:**

```text
Desde a sétima série dividindo o fone. Ele pede ajuda para escolher, e ela responde "azul".

O que ela gravou depois está no vídeo completo aqui no canal: ZappSong.

🎵 "Escuta até o fim" · ZappSong
```

**Tags:** `escuta até o fim, vai de azul, música de amizade, amor não dito, áudio de amor, história em mensagens, música brasileira, zappsong`

**Comentário fixado:**

```text
Ela mandou o áudio. Você ouviria até o fim? O vídeo completo está aqui: [LINK DO VÍDEO LONGO ep02]
```

**Quando:** publicar e fixar logo depois que o Short sair, às 18h.

## 5. Short do ep03 · "E o Paçoca?"

**O trecho:** a chave, a internet, o "ok." e a pergunta "e o paçoca?". Para antes do moletom, do "e você?" e do final.

**Título** (51 caracteres):

```text
Ele pergunta do cachorro, mas é dela que quer saber
```

**Descrição:**

```text
Domingo, 14h. Ele veio buscar a última caixa. Por mensagem, os dois resolvem a chave, a internet e o cachorro.

O final, o que ela escreve e apaga, está no vídeo completo aqui no canal: ZappSong.

🎵 "E o Paçoca?" · ZappSong
```

**Tags:** `e o paçoca, música de separação, quem fica com o cachorro, fim de namoro, música triste, história em mensagens, música brasileira, zappsong`

**Comentário fixado:**

```text
Ele perguntou do Paçoca. Era dela que queria saber. O vídeo completo está aqui: [LINK DO VÍDEO LONGO ep03]
```

**Quando:** publicar e fixar logo depois que o Short sair, às 18h.

**Sugestão (você escolhe):** o comentário aprovado acima não é uma pergunta. Se quiser testar a pergunta (teste T2 da referência de desempenho), dá para usar este no lugar dele:

```text
Num término, quem ficou com o cachorro: você ou a outra pessoa? O vídeo completo está aqui: [LINK DO VÍDEO LONGO ep03]
```

## 5b. Short do ep04 · "O guarda-chuva tá comigo"

**Quando:** **sexta, 18/12/2026, às 18h** (o longo sai na quarta, 16/12, às 20h).

**Arquivo:** [`entregas/ep04/ep04_short_v2.mp4`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep04/ep04_short_v2.mp4) (1080×1920, 30 qps, 39,0 s, −14,0 LUFS, pico −2,0 dBTP). Conferência: `entregas/ep04/ep04_short_v2_conferencia.txt`.

**Atenção:** não suba o `ep04_short_v3.mp4`. Ele é a versão em loop, recusada em 29/11/2026, e fica na pasta só como registro.

**O trecho** (de "Tirei o tênis molhado e sentei no chão" ao fim do 1º refrão, "Mas é a desculpa pra você voltar"): ela escreve "obrigada pelo guarda-chuva" e apaga, escreve "adorei hoje", troca por "foi legal kkk" e apaga tudo, e no refrão escreve "o guarda-chuva tá comigo, se quiser buscar", volta para "o guarda-chuva tá comigo" e apaga em "a desculpa pra você voltar". Ela não manda nada. Para antes de ele ficar online, do "chegou bem?" dos dois, do "adorei hoje" enviado e do "não leva.".

**Título** (46 caracteres):

```text
Ela escreve "adorei hoje", acha demais e apaga
```

**Descrição:**

```text
18h52. Ela acabou de voltar do primeiro encontro, com o guarda-chuva dele. Escreve, troca e apaga tudo antes de mandar.

Quem manda mensagem primeiro? O final está no vídeo completo aqui no canal: ZappSong.

🎵 "O guarda-chuva tá comigo" · ZappSong
```

**Tags:** `o guarda-chuva tá comigo, primeiro encontro, adorei hoje, mensagem apagada, quem manda primeiro, música romântica, história em mensagens, música brasileira, zappsong`

**Comentário fixado** (teste T2: uma pergunta, sem link; a 2ª frase, com o link, é opcional):

```text
Qual mensagem você já escreveu e apagou depois de um encontro?
```

2ª frase opcional (troque o texto entre colchetes pelo link do vídeo longo):

```text
A história inteira, com o final, está aqui: [LINK DO VÍDEO LONGO ep04]
```

**Quando:** publicar e fixar logo depois que o Short sair, às 18h.

**Configurações:** as mesmas da seção 6 (Não é para crianças, **Uso de IA = Sim**, Música, Português, Vídeo relacionado = o longo do ep04 "O guarda-chuva tá comigo").

**Miniatura:** [`canal/ep04_short_thumb_2160x3840.jpg`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/canal/ep04_short_thumb_2160x3840.jpg), com "ELA VAI MANDAR?" (seção 7).

**Legenda:** [`entregas/ep04/ep04_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep04/ep04_short_legendas_letra.srt), 16 linhas (seção 7b).

## 5c. Short do ep05 · "Já jantou?" (especial de Natal)

**Quando:** **quinta, 24/12/2026, às 18h**, véspera de Natal (o longo sai na quarta, 23/12, às 20h). É a exceção da seção 1: a história se passa na noite de Natal, e a sexta seria o dia 25.

**Arquivo:** [`entregas/ep05/ep05_short_v2.mp4`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep05/ep05_short_v2.mp4) (1080×1920, 30 qps, 37,9 s, −14,1 LUFS, pico −2,3 dBTP). Conferência: `entregas/ep05/ep05_short_v2_conferencia.txt`.

**Atenção:** não suba o `ep05_short_v3.mp4`. Ele é a versão em loop, recusada em 29/11/2026, e fica na pasta só como registro.

**O trecho** (de "Esse ano eu disse que não dava pra ir" a "É o jeito dela de dizer saudade", no 2º refrão): a mãe pergunta "tá trabalhando muito?" e ele responde "bastante", escreve "mãe a verdade é que" e apaga, ela conta da tia, do pai e do prato guardado, e ele manda "obrigado mãe ❤". Para antes do "o sinal aqui tá ruim", de ela sumir do online, da verdade enviada e do "eu sei." / "abre a porta.".

**Título** (60 caracteres):

```text
Ele escreve "mãe a verdade é que" e apaga, na noite de Natal
```

**Descrição:**

```text
Noite de Natal. Todo dia a mãe pergunta "já jantou?", e todo dia ele responde "já". Hoje ele quase conta a verdade.

O final está no vídeo completo aqui no canal: ZappSong.

🎵 "Já jantou?" · ZappSong
```

**Tags:** `já jantou, mãe e filho, natal, saudade de casa, morar longe, música de natal, história em mensagens, música brasileira, zappsong`

**Comentário fixado** (teste T2: uma pergunta, sem link; a 2ª frase, com o link, é opcional):

```text
Na sua casa, quem pergunta "já jantou?" todo dia?
```

2ª frase opcional (troque o texto entre colchetes pelo link do vídeo longo):

```text
O vídeo completo, com o final, está aqui: [LINK DO VÍDEO LONGO ep05]
```

**Quando:** publicar e fixar logo depois que o Short sair, às 18h.

**Configurações:** as mesmas da seção 6 (Não é para crianças, **Uso de IA = Sim**, Música, Português, Vídeo relacionado = o longo do ep05 "Já jantou?").

**Miniatura:** [`canal/ep05_short_thumb_2160x3840.jpg`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/canal/ep05_short_thumb_2160x3840.jpg), com "ELE QUASE CONTOU" (seção 7).

**Legenda:** [`entregas/ep05/ep05_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep05/ep05_short_legendas_letra.srt), 10 linhas (seção 7b).

## 6. Configurações do envio (iguais em todos)

| Campo | Valor |
|---|---|
| Público | **Não é conteúdo para crianças** |
| **Uso de IA** (em "Atributos") | **Sim** |
| Categoria | **Música** |
| Idioma | Português (Brasil) |
| Vídeo relacionado | No Studio, em "Vídeo relacionado", escolha o **vídeo longo do mesmo episódio** (assim o Short leva para ele) |
| Licença | Licença padrão do YouTube |
| Comentários | Ativados |
| Miniatura | a do Short, em 9:16 (seção 7) |

## 7. Miniatura de cada Short

O Studio aceita miniatura de Short em 9:16, até 2160×3840, JPG ou PNG, com menos de 50 MB. Cada uma tem 2160×3840 e uns 300 KB.

| Short | Arquivo | Frase grande |
|---|---|---|
| ep01 | [`canal/ep01_short_thumb_2160x3840.jpg`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/canal/ep01_short_thumb_2160x3840.jpg) | ELA ESTÁ ONLINE |
| ep02 | [`canal/ep02_short_thumb_2160x3840.jpg`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/canal/ep02_short_thumb_2160x3840.jpg) | ELA MANDOU UMA MÚSICA |
| ep03 | [`canal/ep03_short_thumb_2160x3840.jpg`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/canal/ep03_short_thumb_2160x3840.jpg) | ELA NÃO MANDOU |
| ep04 | [`canal/ep04_short_thumb_2160x3840.jpg`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/canal/ep04_short_thumb_2160x3840.jpg) | ELA VAI MANDAR? |
| ep05 | [`canal/ep05_short_thumb_2160x3840.jpg`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/canal/ep05_short_thumb_2160x3840.jpg) | ELE QUASE CONTOU |

Como pôr: no envio (ou depois, no Studio, abrindo o Short), em **Detalhes** → **Miniatura** → **Enviar arquivo** → escolha o JPG do mesmo episódio.

Tudo o que aparece na miniatura está dentro do próprio Short, na mesma ordem, e nenhuma delas mostra o final. Como ela fica na prateleira de Shorts e bem pequena: `canal/previa/shorts_thumbs_prateleira.jpg` (ep01 a ep03) e `canal/previa/shorts_thumbs_prateleira_ep04_ep05.jpg`.

Lembrete: em "Atributos", **Uso de IA = Sim**.

## 7b. Legendas de cada Short

São as linhas cantadas, com ♪, cortadas da legenda aprovada do vídeo longo e presas ao canto do trecho do Short. As mensagens não entram, porque já estão escritas na tela.

| Short | Arquivo | Linhas |
|---|---|---|
| ep01 | [`entregas/ep01/ep01_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep01/ep01_short_legendas_letra.srt) | 12 |
| ep02 | [`entregas/ep02/ep02_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep02/ep02_short_legendas_letra.srt) | 12 |
| ep03 | [`entregas/ep03/ep03_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep03/ep03_short_legendas_letra.srt) | 11 |
| ep04 | [`entregas/ep04/ep04_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep04/ep04_short_legendas_letra.srt) | 16 |
| ep05 | [`entregas/ep05/ep05_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep05/ep05_short_legendas_letra.srt) | 10 |

Como pôr: no Studio, abra o Short → **Legendas** → **Adicionar idioma** → Português → **Enviar arquivo** → **Com sincronização** → escolha o `.srt` do mesmo episódio. Use o `_short_`: o `.srt` do longo tem outros tempos e fica fora de sincronia no Short.

## 8. Depois de publicar

1. **Publique e fixe o comentário logo depois que o Short sair, às 18h.** Antes disso não dá: o comentário só pode ser publicado com o vídeo no ar. No ep02 e no ep03, cole o link do vídeo longo no lugar do texto entre colchetes. No ep04 e no ep05, a pergunta vai sozinha, e a frase com o link é opcional.
2. Confira o "Vídeo relacionado".
3. Se o vídeo longo ainda não estiver publicado, não publique o Short.

## 9. Lista final antes de programar (cada Short)

- [ ] Arquivo `epNN_short_v2.mp4` nos cinco (nunca o v1 nem o v3)
- [ ] Miniatura `epNN_short_thumb_2160x3840.jpg` (Detalhes → Miniatura → Enviar arquivo)
- [ ] Título e descrição colados (sem hashtags)
- [ ] Tags coladas
- [ ] Legenda `epNN_short_legendas_letra.srt` enviada "Com sincronização"
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Vídeo relacionado: o longo do mesmo episódio
- [ ] Programar para as 18h: sexta 27/11, 04/12, 11/12 ou 18/12; o ep05 na **quinta, 24/12**
- [ ] Logo depois que sair, às 18h: publicar e fixar o comentário

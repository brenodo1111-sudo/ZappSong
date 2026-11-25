# Shorts dos episódios 1, 2 e 3 · pacote de publicação

Feito em 25/11/2026 e atualizado no mesmo dia para a **versão short_v2** (layout fora dos botões do app do YouTube) e as miniaturas. Os textos para copiar estão em caixas cinza. Cada Short é um corte vertical do vídeo longo aprovado, com a mesma música e a mesma sincronia. Para quem quer ver como foi feito: `motor/vertical.js` e `episodios/shorts.json`.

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

Os Shorts saem 2 dias depois de cada longo, às sextas, às 18h. Programe em Visibilidade → Programar.

## 2. Os arquivos

**Suba o `short_v2`.** O `short_v1` não deve ser subido: nele, o nome do contato e o "online"/"digitando…", as mensagens da direita e a cartela final ficavam embaixo dos botões do app do YouTube. Os arquivos v1 continuam na pasta só como registro.

| Short | Arquivo | Formato | Duração | Som |
|---|---|---|---|---|
| ep01 | `entregas/ep01/ep01_short_v2.mp4` | 1080×1920, 30 qps | 41,0 s | −14,0 LUFS, pico −2,0 dBTP |
| ep02 | `entregas/ep02/ep02_short_v2.mp4` | 1080×1920, 30 qps | 33,7 s | −14,0 LUFS, pico −2,4 dBTP |
| ep03 | `entregas/ep03/ep03_short_v2.mp4` | 1080×1920, 30 qps | 40,6 s | −14,0 LUFS, pico −1,9 dBTP |

Links para baixar: [ep01](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep01/ep01_short_v2.mp4) · [ep02](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep02/ep02_short_v2.mp4) · [ep03](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep03/ep03_short_v2.mp4)

Cada Short termina com a cartela "Vídeo completo no canal" nos últimos 3 s. A conferência de cada um está em `entregas/<ep>/<ep>_short_v2_conferencia.txt`, e a folha com as zonas do app desenhadas em vermelho está em `shorts/conferencia/<ep>_short_v2_zonas.jpg`.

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

## 6. Configurações do envio (iguais nos 3)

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

Como pôr: no envio (ou depois, no Studio, abrindo o Short), em **Detalhes** → **Miniatura** → **Enviar arquivo** → escolha o JPG do mesmo episódio.

Tudo o que aparece na miniatura está dentro do próprio Short, na mesma ordem, e nenhuma delas mostra o final. Como ela fica na prateleira de Shorts e bem pequena: `canal/previa/shorts_thumbs_prateleira.jpg`.

Lembrete: em "Atributos", **Uso de IA = Sim**.

## 7b. Legendas de cada Short

São as linhas cantadas, com ♪, cortadas da legenda aprovada do vídeo longo e presas ao canto do trecho do Short. As mensagens não entram, porque já estão escritas na tela.

| Short | Arquivo | Linhas |
|---|---|---|
| ep01 | [`entregas/ep01/ep01_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep01/ep01_short_legendas_letra.srt) | 12 |
| ep02 | [`entregas/ep02/ep02_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep02/ep02_short_legendas_letra.srt) | 12 |
| ep03 | [`entregas/ep03/ep03_short_legendas_letra.srt`](https://github.com/tinaluciano/ZappSong/raw/zappsong-shorts/zappsong/entregas/ep03/ep03_short_legendas_letra.srt) | 11 |

Como pôr: no Studio, abra o Short → **Legendas** → **Adicionar idioma** → Português → **Enviar arquivo** → **Com sincronização** → escolha o `.srt` do mesmo episódio. Use o `_short_`: o `.srt` do longo tem outros tempos e fica fora de sincronia no Short.

## 8. Depois de publicar

1. Cole o link do vídeo longo no comentário fixado e fixe o comentário.
2. Confira o "Vídeo relacionado".
3. Se o vídeo longo ainda não estiver publicado, não publique o Short.

## 9. Lista final antes de programar (cada Short)

- [ ] Arquivo `epNN_short_v2.mp4` (nunca o v1)
- [ ] Miniatura `epNN_short_thumb_2160x3840.jpg` (Detalhes → Miniatura → Enviar arquivo)
- [ ] Título e descrição colados (sem hashtags)
- [ ] Tags coladas
- [ ] Legenda `epNN_short_legendas_letra.srt` enviada "Com sincronização"
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Vídeo relacionado: o longo do mesmo episódio
- [ ] Programar para a sexta, às 18h (27/11, 04/12 ou 11/12)
- [ ] Depois de publicar: link no comentário e comentário fixado

# Episódio 4 · "O guarda-chuva tá comigo" · pacote de publicação

Feito em 27/11/2026 para o vídeo aprovado (v1). Os textos para copiar estão em caixas cinza. No GitHub, cada caixa tem um botão de copiar no canto direito.

**Quando:** quarta, **16/12, às 20h** (horário de Brasília). Programe em Visibilidade → Programar.

## 0. O arquivo que vai para o YouTube

**`zappsong/entregas/ep04/ep04_v1.mp4`**

- 1920×1080, 30 qps, 3:04, 32 MB, −14,0 LUFS;
- um arquivo só;
- [baixar](https://github.com/tinaluciano/ZappSong/raw/zappsong-diagnostico/zappsong/entregas/ep04/ep04_v1.mp4).

## 1. Thumbnails

No mesmo formato aprovado: a tela da conversa com o contato no topo.

| Opção | Arquivo | A ideia |
|---|---|---|
| **A** (principal) | `canal/ep04_thumb_A_3840x2160.jpg` | **A própria conversa**, com "Gabriel · online": o **"chegou bem?"** dela e o **"chegou bem?"** dele no mesmo minuto, e o "kkkkkkkk" dele. Sem texto de fora. É a cena que mais vai gerar comentário |
| **B** | `canal/ep04_thumb_B_3840x2160.jpg` | **"MANDO PRIMEIRO?"** e ela escrevendo **"adorei hoje"** no campo, com o Gabriel online. É a dúvida que todo mundo já teve. No fundo claro |
| **C** | `canal/ep04_thumb_C_3840x2160.jpg` | **O rosto do Gabriel rindo**, o "vc me deixou NA PORTA" dela e o "cheguei, aliás. ensopado" dele. É a única com rosto |

- **Formato:** 3840×2160, de 184 a 570 KB cada (o limite é 2 MB).
- **Feitas para o feed:** no máximo 2 palavras fora dos balões, legíveis a 168×94, nada no canto da duração, e o texto não repete o título.
- **As mensagens aparecem na mesma ordem do vídeo.** O "não leva." do fim ficou de fora de propósito: é o final.
- **Prévias** (só para conferir): `canal/previa/ep04_thumbs_feed_celular_escuro.jpg`, `_claro.jpg` e `ep04_thumbs_no_feed.jpg`.
- **Refazer:** `node canal/thumbs_ep04.js`.

## 2. Título

**Principal:** **O guarda-chuva tá comigo (depois do primeiro encontro)** (54 caracteres)

O mesmo jeito dos outros: o nome da música e a premissa entre parênteses.

### Teste A/B (título e thumbnail juntos)

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | O guarda-chuva tá comigo (depois do primeiro encontro) | 54 |
| 2 | B | Ela apagou "adorei hoje" duas vezes antes de mandar | 51 |
| 3 | C | Ele deixou ela na porta e perguntou se ela chegou bem | 53 |

Os três são fiéis ao vídeo: ela apaga o "adorei hoje" no pré-refrão e no 2º refrão, e só manda no último. Nenhum usa "fake", "falso" nem "fictício".

**Como fazer:** publique com a combinação 1. Depois, no Studio pelo computador, abra o vídeo, clique em **Teste A/B** e envie as combinações 2 e 3 em **Título e miniatura**.

## 3. Descrição

Também está sozinha em [`DESCRICAO.txt`](DESCRICAO.txt), para copiar.

```text
18h52. Ela acabou de voltar do primeiro encontro, com o guarda-chuva dele na mão. E agora, quem manda mensagem primeiro?

A música é tudo o que ela pensa. Na tela, só o que ela tem coragem de mandar.

Depois de um encontro, você manda primeiro ou espera a outra pessoa? Conta aqui embaixo.

🎵 "O guarda-chuva tá comigo" · ZappSong

Letra:
Você me trouxe até a porta e voltou na chuva
"Leva ele, eu moro perto, vou correndo"
Eu fiquei parada no portão feito boba
Vendo você virar a esquina se molhando inteiro

Tirei o tênis molhado e sentei no chão
Com o celular na mão e a cara de quem gostou
Três horas de café passaram num minuto
E esse minuto aqui, olhando a tela, não passou

Escrevo "adorei hoje", acho demais
Troco por "foi legal", parece que tanto faz
Boto um "kkk" no fim pra disfarçar
E apago tudo antes de mandar

O guarda-chuva tá comigo
Pode vir buscar quando quiser
Não vou dizer que adorei hoje
Nem que eu tô rindo à toa, se quer saber
O guarda-chuva tá comigo
Encostado aqui na porta
É só um guarda-chuva, eu sei
Mas é a desculpa pra você voltar

Você tá online, eu tô vendo daqui
"Digitando", parou, voltou de novo
Será que você também escreve e apaga
E tem medo de parecer bobo?

Minha amiga disse "espera ele mandar"
Eu esperei, foram quarenta segundos
A regra diz que eu não mando primeiro
Mas a regra nunca andou na chuva com você

Então eu conto até três e aperto enviar
Um, dois, três

O guarda-chuva tá comigo
Pode vir buscar quando quiser
Não vou dizer que adorei hoje
Nem que eu tô rindo à toa, se quer saber
O guarda-chuva tá comigo
Encostado aqui na porta
É só um guarda-chuva, eu sei
Mas é a desculpa pra você voltar

A gente mandou junto, no mesmo segundo
Você me deixou na porta e pergunta se eu cheguei
Ninguém queria saber se o outro chegou
A gente só queria um motivo, eu sei

O guarda-chuva tá comigo
Vem buscar amanhã, se quiser
Agora eu disse que adorei hoje
E o resto é com você, seja o que vier
O guarda-chuva tá comigo
E se amanhã chover de novo
Não precisa trazer outro
A gente divide, como hoje

O guarda-chuva tá comigo
Vem buscar
```

- As 2 primeiras linhas aparecem antes do "mais".
- A letra é exatamente a cantada (conferida por script contra `musicas/ep04/letra_cantada.txt`: 52 linhas iguais).
- Não cita o Suno nem tem "fictício".
- 2073 de 5.000 caracteres.
- Sem hashtags: as palavras-chave vão no campo Tags.

## 4. Tags (Studio → Mostrar mais → Tags; 278 de 500 caracteres)

```text
o guarda-chuva tá comigo, primeiro encontro, música romântica, música de amor, quem manda mensagem primeiro, chegou bem, depois do encontro, música alegre, conversa de whatsapp, história em mensagens, conversa com música, música brasileira, pop brasileiro, música nova, zappsong
```

## 5. Comentário fixado

Publique com a conta do canal e fixe no topo ("⋮" → Fixar):

```text
Os dois mandaram "chegou bem?" no mesmo segundo 😂 E você, depois de um encontro, manda primeiro ou espera? ☂️
```

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | **Não é conteúdo para crianças** |
| Restrição de idade | Não |
| **Uso de IA** (em "Atributos") | **Sim**, como nos outros |
| Categoria | **Música** |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | `entregas/ep04/ep04_legendas_letra.srt` (Legendas → Adicionar idioma → Português → Enviar arquivo → **Com sincronização**). São as 52 linhas cantadas, presas à voz |
| Licença | Licença padrão do YouTube |
| Comentários | Ativados |

## 7. Tela final

- **Quando:** de **2:56,3 a 3:03,5** (7 s), quando a conversa escurece e a marca aparece no centro.
- **Elementos:** **Inscrever-se** e **Playlist → "ZappSong · histórias em música"**. Coloque os dois na metade de baixo, um de cada lado da marca.
- **No ep03, depois que o ep04 for publicado:** abra a tela final do ep03 e troque a playlist por **Vídeo específico → "O guarda-chuva tá comigo"**. Assim a corrente fica ep01 → ep02 → ep03 → ep04 → playlist.

## 8. Playlist

Acrescente o ep04 à playlist **"ZappSong · histórias em música"**.

## 9. Lista final antes de programar

- [ ] Vídeo: `ep04_v1.mp4`
- [ ] Título da combinação 1
- [ ] Thumbnail A
- [ ] Descrição colada
- [ ] Tags coladas
- [ ] Não é para crianças
- [ ] Uso de IA: **Sim**
- [ ] Categoria: Música
- [ ] Legenda `.srt` enviada "Com sincronização"
- [ ] Tela final de 2:56,3 a 3:03,5 com "Inscrever-se" e a playlist
- [ ] Programar para **quarta, 16/12, às 20h**
- [ ] Depois de publicar: fixar o comentário, ativar o Teste A/B com as combinações 2 e 3, pôr o ep04 na tela final do ep03 e na playlist

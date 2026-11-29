# Canal ZappSong · regras para a Kiro

- O ZappSong fica em `zappsong/`, separado do Cobaia (`cobaia/`). Comece por `zappsong/README.md`, `zappsong/DIAGNOSTICO.md`, `zappsong/PROPOSTA.md` e o fim de `zappsong/DECISOES.md`.
- O repositório é `tinaluciano/ZappSong`. Os links para o dono usam esse endereço; `Kerleyteodoro/Canal-novo` é o endereço antigo.
- O nome **ZappSong** é definitivo: não proponha outro.

## Decisões permanentes do dono (24/11/2026), não pergunte de novo

- **O canal é o `@zappsong` antigo dele**, reutilizado. Não crie nem proponha outro canal.
- **Os vídeos antigos foram apagados pelo próprio dono em 26/11/2026** (ficaram privados de 21/11 a 26/11). O que sobrou deles está em `zappsong/PESQUISA.md` §1, `zappsong/propostas/canal_antigo_thumbs.jpg` e `zappsong/ANALYTICS.md`.
- **Shorts:** o dono pediu em 25/11/2026 um Short por episódio, vertical, depois do vídeo longo (sexta, 18h). Pacote em `zappsong/shorts/PUBLICACAO.md`.
- **Desempenho dos Shorts:** a referência viva está em `zappsong/desempenho/shorts/REFERENCIA.md`, e cada Short analisado tem a sua pasta em `zappsong/desempenho/shorts/`. A cada Short novo, compare com a referência, diga se melhorou ou repetiu o problema e atualize a referência. Shorts e longos ficam separados (`desempenho/longos/`). Os Shorts servem de contexto para os longos, mas nunca de conclusão sobre eles.
- **Antologia: personagens diferentes a cada vídeo, sem casal fixo** ("diferentes mesmo e nao casal"). Nunca proponha dupla fixa nem temporada com o mesmo casal.
- **As decisões de criação são da Kiro** ("quem vai decidir e vc"): rostos, nomes, histórias, logo. Gastos, publicação e contas continuam com o dono.
- **Rostos:** cada rosto de IA é um personagem de **um** episódio e não volta em outro papel. De um episódio para o seguinte, mudam pelo menos dois traços. As fotos do dono estão autorizadas, mas como um personagem qualquer, não fixo. Registro e receita: `zappsong/referencias/personagens/README.md`. Os rostos usados e os nomes ficam na tabela de lá, e os nomes nunca se repetem.
- **Publicação: um vídeo por semana, toda quarta-feira, às 20h (horário de Brasília).** O motivo e o calendário estão em `zappsong/PLANEJAMENTO.md`. A ficha do episódio seguinte sai na quinta, e o vídeo vai para aprovação na terça.
- **Logo N (o balão de mensagem com uma nota musical)**, decidido em 25/11/2026. Substitui o logo A (barras de áudio), que era lido como "mensagem de voz".
- As referências ficam em `zappsong/referencias/personagens/rostos/` e as capturas do Suno em `zappsong/referencias/suno/capturas/`.
- Aproveite técnica e método dos projetos anteriores. Não copie personagens, roteiros nem identidade visual do Cobaia, do Quase Disse ou do Bovonel.

## Suno

- **As músicas são feitas pelo dono, à mão, no Suno pago.** Nunca gere música nem diga que opera o Suno.
- Para cada música, a Kiro entrega a letra, o estilo, as configurações e as orientações, numa ficha em `zappsong/musicas/<ep>/FICHA.md`. Use só os controles que aparecem nas capturas da conta dele (`zappsong/referencias/suno/SUNO.md`) e nunca invente controle.
- As capturas estão em português por causa da **tradução automática do Chrome**: o site é em inglês. As marcações da letra vão em inglês (`[Verse]`, `[Chorus]`, `[Outro]`).
- **O dono envia pelo GitHub na branch `zappsong-proposta`** (é a branch padrão do repositório). Antes de dizer que um arquivo não chegou, faça `git fetch --all` e olhe todas as branches.
- Música em partes (limite de 25 MB do GitHub): junte sempre com `zappsong/testes/juntar_partes.py`. O LosslessCut repete uns 34 ms no corte.
- Análise da música: `analisar_musica.py <musica> <saida.json> --voz <musica> --letra <letra_cantada.txt> --bpm 60-100` (em balada, sem `--bpm` o andamento sai dobrado). Sem stems funciona: no ep01, 96% das palavras foram reconhecidas na mixagem.
- Antes de cada render: `node zappsong/testes/conferir_leitura.js <ep>` sem erro.
- O plano dele é o **Pro**. Use **v6 Pro**, o modo **Avançado** e **Personalizar Desligado**, sem a varinha: o "Meu gosto" da conta tem o perfil do Bovonel (crime real, fala em inglês). Os stems saem por **Editar › Get stems**.
- Depois que ele mandar o áudio, a conversa se adapta à música, e a música não é mexida.
- Cada download do Suno conta no limite mensal dele (Pro 20, Premier 60), e os stems contam junto com a música. Peça para ele baixar só a versão escolhida, com os stems.

## Produção

- Interface de mensagens **própria**: sem logotipo, cores, ícones ou papel de parede do WhatsApp ou do iMessage.
- Sincronia: toda mensagem é presa a um acontecimento da música (palavra cantada, batida, seção, silêncio). Tempo de leitura de até 14 caracteres por segundo, mais 0,8 s. O silêncio da conversa também é uma escolha.
- **Formato dos Shorts = o do short_v2, e é identidade do canal** (dono, 29/11/2026): escurecimento curto no começo, player "tocando agora", cartela "Vídeo completo no canal" no fim e a conversa presa à letra desde o 1º segundo. Uma análise de desempenho pode orientar **a escolha do trecho**. Mudança de formato só entra depois de o dono aprovar uma proposta.
- Variar o modo narrativo e a situação a cada vídeo: o YouTube não monetiza conteúdo que "parece feito com um modelo pronto".
- As descrições (longos e Shorts) **não levam hashtags**: as palavras-chave vão no campo Tags (decisão do dono, 25/11/2026).
- **A identidade do canal não muda sem o dono aprovar uma proposta** (29/11/2026): a interface própria, a conversa presa à letra, o cartão "tocando agora" com a logo, a marca e a tela final. A criatividade vai na história, na música e no ritmo; um elemento novo na tela só entra como proposta.
- **As descrições (longos e Shorts) não levam hashtags.** As palavras-chave vão no campo Tags (dono, 25/11/2026).
- **Antes de cada ficha nova, confira o §5 do `zappsong/RUMO_DO_CANAL.md`** (29/11/2026). O final, o tom, a voz, o andamento e a hora não repetem os dos episódios anteriores, e a música tem de 2:20 a 3:30. A tabela do `IDEIAS.md` mostra isso.
- Na publicação, "Uso de IA" = **Sim** (música gerada por IA como foco do vídeo). Nunca use "fake" nem "conversa falsa" no título.
- Sem o pacote de edição (as pastas `1/` a `7/` e os sons e músicas da raiz) sem verificar a licença: há músicas e sons protegidos, com risco de Content ID.

## Como trabalhar com o dono

- **Mexa só no que ele pediu.** Quando ele pede para conferir ou melhorar uma coisa (por exemplo, as thumbnails), não mude outras (títulos, logo, vídeo) por conta própria. Aponte o que achar e espere a resposta. Ele reclamou disso em 25/11/2026.
- **Depois que ele baixa um arquivo para publicar, não troque mais esse arquivo.**
- **Nas thumbnails, as mensagens aparecem na mesma ordem do vídeo** (nada de juntar mensagens que não vêm uma depois da outra).
- **Os Shorts seguem o mesmo pacote dos longos** (29/11/2026): cada Short tem `zappsong/shorts/<ep>/PUBLICACAO.md` e `zappsong/shorts/<ep>/DESCRICAO.txt`. Na resposta, mande só links clicáveis: o pacote e a descrição como página do GitHub (`/blob/`), e o vídeo, a miniatura e a legenda para baixar (`/raw/`). Não mande tabelas nem detalhes técnicos que o dono não pediu.
- **No pacote de publicação, a descrição também vai num arquivo próprio**, `zappsong/episodios/<ep>/DESCRICAO.txt`, e o link dele entra na resposta, junto com os links de sempre (vídeo, thumbnails, legenda, `PUBLICACAO.md`). Não cole a descrição no chat: o dono só quer o link (27/11/2026).
- **Entregue só o vídeo em 1080p.** O dono assiste no PC, e a cópia em 720p não é usada (25/11/2026). Faça a 720p só se ele pedir.
- Nos textos públicos (títulos, descrição do canal e dos vídeos) não use "fake", "falso" nem "fictício", e não cite o Suno (o plano pago não exige crédito). O aviso de IA vai só no campo "Uso de IA" do envio.

## O canal antigo ficou para trás (27/11/2026)

- **O dono pediu para esquecer o canal antigo e a análise dele** ("esquece tudo isso, lembra só do que tá no canal agora"). Decida só pelo que está no canal agora (ep01 em diante) e pelo que já está pronto. Não use os vídeos antigos, os números deles nem o `ANALYTICS.md` como argumento, e não volte ao assunto.

## Como ler o Analytics dos episódios novos

- **Não julgue um episódio antes de 28 dias publicado e de umas 500 impressões.** Com menos, o CTR não diz nada: 7 cliques em 38 impressões dão um intervalo de 9% a 33%. Não julgue o formato antes da revisão de uns 6 episódios (`PLANEJAMENTO.md`).
- **Não proponha privatizar, apagar nem trocar a miniatura de um vídeo em avaliação** antes desse prazo. Quem decide é o dono.
- Separe sempre fato, conta, hipótese e limite. Compare com o mesmo filtro (aba Vídeos) e a mesma janela (28 dias), leia o CTR por origem e dê o intervalo quando o número for pequeno.
- Janelas de 7, 28, 90 e 365 dias se sobrepõem: subtraia uma da outra antes de falar em subida ou queda.
- Um pico vindo da "Página do canal" num dia em que o dono mexeu no canal é, provavelmente, o dono. Pergunte antes de chamar de público.

- As regras gerais valem aqui também (`.kiro/steering/canal-cobaia.md`):
  - português simples;
  - branch + pull request;
  - preservar o aprovado;
  - perguntar antes de gastos, publicação e decisões pessoais;
  - registrar tudo em `zappsong/DECISOES.md`.

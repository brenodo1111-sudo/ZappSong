# Episódio 1 · pacote de publicação (final, v7)

Atualizado em 22/11/2026 para o vídeo final: thumbnails novas, títulos para o teste A/B, descrição, capítulos e tags. Tudo pronto para copiar e colar.

**Estado:** pronto para publicar. O vídeo tem 6 min 3 s, 1920×1080 e 24 qps, com a sua narração (`Cobaiavideo1.mp3`).

**Arquivo para subir:** 8 partes em alta qualidade em `cobaia/entregas/ep01/` (`ep01_v7_1080p_parte-01.mp4` a `parte-08.mp4`: 1920×1080, 10 Mbps, −14,0 LUFS). Junte as partes em ordem antes de subir, seguindo `cobaia/entregas/ep01/COMO_JUNTAR.md`. As legendas estão em `cobaia/entregas/ep01/ep01_legendas.srt`.

---

## 1. Thumbnails (novas, feitas com o desenho final do vídeo)

| Opção | Arquivo | A ideia | Por que funciona |
|---|---|---|---|
| **A** (principal) | `canal/ep01_thumb_A_3840x2160.jpg` | **"5H"** + a Cobaia acabada, com olheira e olho morto, sorrindo e fazendo joinha. Em cima da cabeça, as peças de madeira **"TÔ ÓTIMO"**. | É a primeira piada do vídeo. Entende-se numa olhada, sem ler o título. |
| **B** | `canal/ep01_thumb_B_3840x2160.jpg` | O carimbo vermelho **"FUNCIONA, MAS..."** na prancheta e a Cobaia desconfiada olhando para o "MAS...". | Responde metade da pergunta e cria a curiosidade "mas o quê?". O fundo claro se destaca no feed escuro. |
| **C** | `canal/ep01_thumb_C_3840x2160.jpg` | A Cobaia no raio X, com a etiqueta **"MODELO: CORUJA"**, e a pergunta **"E VOCÊ?"**. | Fala direto com quem não é da manhã, que é a maioria do público de 16 a 30 anos. O azul também se destaca. |

- **Formato:** 3840×2160 (o tamanho que o YouTube recomenda), com 330 a 450 KB cada. Cabem no limite de 2 MB do celular e de 50 MB do computador.
- **Feitas para o feed:**
  - no máximo 3 palavras;
  - rosto grande;
  - legíveis a 168×94, o tamanho na barra lateral do celular;
  - nada importante no canto inferior direito, onde o YouTube põe a duração "6:03".
- **Como ficam no YouTube** (simulação):
  - `canal/previa/thumbs_feed_celular_escuro.jpg` e `thumbs_feed_celular_claro.jpg`: o feed do celular com título e canal (os números de visualização são de mentira, só para ver o layout);
  - `canal/previa/thumbs_no_feed.jpg`: os tamanhos reais.
- **Substituem** as thumbnails de 20/11, que foram feitas antes de o vídeo ficar pronto, com o desenho antigo e cenas que não são as do vídeo final.
- **Refazer:** `node canal/thumbs_ep01.js`.

## 2. Título

**Principal:** **Acordar às 5 da manhã muda sua vida? A ciência respondeu** (56 caracteres; o limite é 100)

A busca "acordar às 5 da manhã" fica no começo. A pergunta é a mesma do carimbo, e o título não promete um teste real com pessoa.

### Teste A/B (título + thumbnail juntos)

O YouTube Studio deixa testar até 3 combinações de título e thumbnail. Ele mostra cada uma para uma parte do público e, em até 2 semanas, fica com a que deu **mais tempo de exibição**.

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | Acordar às 5 da manhã muda sua vida? A ciência respondeu | 56 |
| 2 | B | Acordar às 5 da manhã funciona? A resposta tem um "mas" | 55 |
| 3 | C | Por que acordar às 5 da manhã não funciona pra todo mundo | 57 |

Os três títulos começam pela busca e são honestos com o veredito: funciona, mas o que importa é dormir o suficiente, e o horário depende do relógio de cada um. Cada título combina com a sua thumbnail: a pergunta com a piada, o "mas" com o carimbo, e "pra todo mundo" com a coruja.

**Como fazer:**
1. Publique com a combinação 1.
2. No YouTube Studio **pelo computador**, abra o vídeo e clique em **Teste A/B**, na caixa do título ou da miniatura.
3. Escolha **Título e miniatura** e envie as combinações 2 e 3.

**Ponha a combinação 1 primeiro:** se o teste não tiver um vencedor claro, o YouTube fica com a primeira enviada.

**Se a opção "Teste A/B" não aparecer:** o YouTube só libera esse recurso para canais com os **recursos avançados** ativados. Ative em YouTube Studio → Configurações → Canal → Qualificação do recurso. Normalmente basta confirmar o número de celular. Enquanto não estiver liberado, use só a combinação 1. Se depois de uns 3 dias a taxa de cliques estiver bem abaixo da média que o Studio mostra para vídeos parecidos, me mande os números e decidimos juntos se vale trocar pela B. Troca manual não é um teste de verdade, então não convém trocar várias vezes.

Fonte: [Ajuda do YouTube, teste A/B de títulos e miniaturas](https://support.google.com/youtube/answer/13861714?hl=pt-BR) e [miniaturas personalizadas](https://support.google.com/youtube/answer/72431?hl=pt-BR), conferidas em 22/11/2026.

## 3. Descrição (copiar entre as linhas)

---
A Cobaia leu um livro inteiro sobre acordar às 5 da manhã. Em uma noite. Depois tentou por 7 dias. Não foi bem como o livro prometia.

Neste experimento:
• por que acordar cedo sem dormir cedo deixa você lento, e por que quase ninguém percebe
• por que "ir dormir às 10" não é o mesmo que conseguir dormir às 10
• o relógio que existe dentro de você: o DNA, a idade (aos 20 anos ele está no horário mais atrasado da vida) e o celular na cama
• o que aconteceu com pessoas que passaram uma semana acampando, sem lanterna e sem celular
• e o veredito do carimbo: FUNCIONA, MAS...

Que horas o seu despertador toca? E você é da manhã ou da noite? Conta aqui embaixo.

📚 Fontes
• Van Dongen et al. (2003), Sleep: 6 h por noite durante 14 dias. https://pubmed.ncbi.nlm.nih.gov/12683469/
• Jones et al. (2019), Nature Communications: a genética do cronotipo em 697.828 pessoas. https://www.nature.com/articles/s41467-018-08259-7
• Roenneberg et al. (2004), Current Biology: o cronotipo ao longo da idade. https://pubmed.ncbi.nlm.nih.gov/15620633/
• Chang et al. (2015), PNAS: tablet × livro de papel antes de dormir. https://pubmed.ncbi.nlm.nih.gov/25535358/
• Wright et al. (2013), Current Biology: uma semana acampando. https://pubmed.ncbi.nlm.nih.gov/23910656/
• Watson et al. (2015), Sleep: 7 horas ou mais para adultos. https://pubmed.ncbi.nlm.nih.gov/26039963/

Os gráficos do vídeo são simplificados. A Cobaia é um desenho, e o experimento dela é encenação; os resultados vêm dos estudos acima. Este vídeo não substitui orientação médica.

⏱️ Capítulos
0:00 A promessa do livro
0:24 Experimento nº 1
0:44 Dias 1, 3 e 7
1:11 O estudo de 2003
1:45 Parte 2: deitar às 22h
2:10 O relógio de dentro
2:58 E tem o celular
3:31 O acampamento
4:51 Veredito
5:25 Próximo experimento

Eu testo. Você decide.

#acordarcedo #sono #habitos
---

**Sobre a descrição:**
- As 2 primeiras linhas aparecem antes do "mais" e servem de gancho.
- Conferi os 6 links em 22/11/2026, e cada um leva ao estudo certo. O link do estudo de Harvard agora vai para o PubMed, igual aos outros, e o estudo de 2015 sobre as 7 horas ganhou link (antes não tinha).
- Deixei só 3 hashtags. O YouTube mostra as 3 primeiras acima do título, e muitas hashtags parecem spam.
- Os capítulos foram medidos no vídeo final e começam em 0:00, como o YouTube exige.

## 4. Tags (Studio → Mostrar mais → Tags; 393 de 500 caracteres)

acordar às 5 da manhã, acordar cedo, clube das 5 da manhã, o clube das 5 da manhã, rotina matinal, como acordar cedo, sono, quantas horas dormir, privação de sono, cronotipo, relógio biológico, você é da manhã ou da noite, melatonina, celular antes de dormir, luz azul, hábitos, produtividade, desenvolvimento pessoal, autoajuda, ciência do sono, mito ou verdade, animação, cobaia profissional

## 5. Comentário fixado

> Atualização do laboratório: a Cobaia agora dorme 7 horas e se recusa a ler qualquer livro depois das 19h. Ela já começou a contar os 21 dias do próximo experimento. Qual conselho de autoajuda ela deve testar depois desse?

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | Não é conteúdo para crianças |
| Restrição de idade | Não |
| Conteúdo alterado ou sintético | **Não** (é animação feita por código, e a voz é sua; o aviso vale para conteúdo realista que possa enganar) |
| Categoria | Educação |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | Subir o `ep01_legendas.srt` (Legendas → Adicionar → Enviar arquivo → "Com sincronização") |
| Licença | Licença padrão do YouTube |
| Tela final | Os últimos 12 s (de **5:51 a 6:03**) são a tela final: fundo azul, logo à esquerda e a Cobaia acenando. Use o modelo "1 vídeo + inscrever" e ponha os dois elementos na metade **direita**, abaixo de "PRÓXIMO EXPERIMENTO". Enquanto não houver o episódio 2, escolha "Melhor para o espectador" no elemento de vídeo. |
| Cards | Nenhum (o vídeo não precisa) |
| Marca-d'água | Já configurada no canal (fim do vídeo) |

## 7. Melhor horário para publicar

Ponto de partida, sem dados ainda: o público (16 a 30 anos, Brasil) costuma assistir mais à noite, então publique entre **18h e 20h** (horário de Brasília), num dia de semana. Quando o canal tiver público, o Studio mostra em "Público → Quando seus espectadores estão no YouTube" o horário certo, e essa informação passa a valer mais que esta sugestão. Depois de 48 h, mande para mim a retenção aos 30 s e a taxa de cliques que estão no Studio. Eu registro e uso no episódio 2.

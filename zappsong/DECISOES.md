# Decisões e aprendizados · ZappSong

Registro com data; a mais nova vale. Rótulos: **[DONO]** frase ou decisão do dono · **[DECIDIDO]** escolha da direção (Kiro, por delegação) · **[PROPOSTA]** aguardando o dono · **[TESTADO]** medido · **[PENDENTE]**.

## 24/11/2026 · início

- **[DONO]** Nome definitivo: **ZappSong**. Músicas criadas por ele, manualmente, no Suno pago. A Kiro faz a direção musical (tema, letra, configurações a partir das capturas de tela dele), a conversa, a sincronia, a edição, a identidade e a publicação. Não gerar música automaticamente. Gastos, publicação, contas externas e mudanças importantes de identidade passam por ele. O homem usa a foto dele; a mulher é criada por IA a partir das características que a Kiro passar.
- **[TESTADO]** Existe `@zappsong` no YouTube, com 5 inscritos, 3 vídeos longos (14 a 69 visualizações) e Shorts (50 a 315). Provavelmente é o canal antigo dele (a confirmar). Leitura em `PESQUISA.md` §1.
- **[DECIDIDO]** Pasta própria `zappsong/` no mesmo repositório, separada de `cobaia/`, com dependências próprias. Branch `zappsong-proposta`.
- **[DECIDIDO]** Interface de mensagens **própria** (sem marca, cores ou ícones do WhatsApp e do iMessage), no modo noite, com o comportamento real dos apps. Coluna central de 880 px e texto de 42 px no vídeo 16:9.
- **[DECIDIDO]** 30 qps (o Cobaia usa 24): a rolagem e o texto ficam mais lisos.
- **[DECIDIDO]** Fontes Inter (interface) e Sora (marca), e emojis Noto Color Emoji, todas OFL.
- **[DECIDIDO]** Sons da interface sintetizados e baixos (−30 a −40 dB, abaixo da música). Nenhum som copiado de aplicativo.
- **[TESTADO]** Protótipo de 28 s (`propostas/prototipo_conversa_28s.mp4`): 1080p30, render em 24 s. Funciona:
  - escrever e apagar no campo, com cursor;
  - "digitando…" que para e volta;
  - online e "visto por último";
  - a mensagem de áudio com o progresso preso à música;
  - reação, tiques de lida, separador de data e rolagem que gruda no fim.
- **[TESTADO]** `testes/analisar_musica.py` na trilha de teste: 84,0 BPM (certo), cada batida a 15 ms da real, e as trocas de seção encontradas. Erros corrigidos no caminho:
  - o andamento por autocorrelação dava 161 BPM, e a busca por "pente" deu o valor certo;
  - a grade ficava 85 ms adiantada, porque faltava somar o atraso da janela de análise.
- **[TESTADO]** Erro achado no protótipo: `som.env(x, fn)` passa **segundos** para `fn`, não 0..1. Os envelopes escritos como 0..1 deixavam a trilha "inchando" e cortando a cada acorde. Corrigido. Regra: nos sons, o envelope recebe o tempo em segundos.
- **[PROPOSTA]** Direção, identidade (logo A recomendado), dupla fixa em temporada, três modos narrativos e o plano de Shorts estão em `PROPOSTA.md`. Aguardando o dono.
- **[PENDENTE, dono]** As capturas do Suno, a foto dele com a autorização, a imagem da personagem, as decisões do `PROPOSTA.md` §9.

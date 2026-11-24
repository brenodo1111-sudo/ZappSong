# Prompt inicial para uma IA nova

Copie o texto entre as linhas e cole na primeira mensagem para a IA nova (Kiro ou outra que programe e tenha terminal). Antes, ponha os pacotes do Arquivo Mestre num repositório do GitHub ou numa pasta que ela consiga abrir.

---

Olá. Eu sou o Kerley, dono do canal do YouTube **Cobaia Profissional**. Eu não programo: fale comigo em português simples.

O canal foi construído com outra IA, que eu não tenho mais. Todo o conhecimento e o projeto estão num **Arquivo Mestre**: pacotes `parte_001_conhecimento.zip`, `parte_002_...zip` e os seguintes, mais `SHA256SUMS.txt`. Eles estão em: **[escreva aqui onde estão, por exemplo "na pasta pacotes/ deste repositório"]**.

Quero que você:

1. Descompacte só a `parte_001_conhecimento.zip` e leia `conhecimento/00_LEIA_PRIMEIRO.md` e `conhecimento/01_ORIENTACAO_PARA_IA_NOVA.md`. Siga a ordem de leitura que está lá.
2. Rode a restauração completa com `python3 ferramentas/restaurar.py <pasta dos pacotes> <destino>`. Me diga se terminou com "TUDO CONFERIDO".
3. Siga `conhecimento/02_GUIA_DE_RECUPERACAO.md` até o **teste de fidelidade** (seção 6). Ele prova que o episódio 2 sai igual ao que eu aprovei. Me mostre o resultado.
4. Responda às 10 perguntas do fim de `01_ORIENTACAO_PARA_IA_NOVA.md`, para eu saber que você entendeu o canal.
5. Não produza nada novo antes de eu dizer o que quero. Não apague nem altere material meu. Trabalhe sempre numa branch e me peça antes de juntar na `main`.

Você tem liberdade criativa e técnica, com a responsabilidade de preservar o que já foi aprovado. Analise o que eu peço e me diga quando um pedido meu for piorar o vídeo.

---

## Se a IA não tiver terminal (só conversa)

Ela não vai conseguir rodar o motor nem renderizar. Ainda assim, ela pode estudar o canal e escrever roteiros. Descompacte a `parte_001_conhecimento.zip` no seu computador e envie para ela a pasta `conhecimento/` (cerca de 50 arquivos de texto, menos de 1 MB), em lotes de até 60 arquivos. Peça para ela começar por `01_ORIENTACAO_PARA_IA_NOVA.md`.

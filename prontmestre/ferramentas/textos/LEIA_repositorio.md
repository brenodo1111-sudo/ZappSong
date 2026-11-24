# repositorio/ · o projeto de produção do Cobaia Profissional

Esta pasta é o **conteúdo de um repositório git pronto para produzir**. É a cópia de `cobaia/` e `.kiro/` do repositório `Kerleyteodoro/Canal-novo` no dia em que o Arquivo Mestre foi montado.

- `cobaia/`: o canal inteiro (motor de animação, episódios, artes, narrações, manual, decisões, ferramentas de conferência).
- `.kiro/steering/canal-cobaia.md`: as regras que a Kiro lê sozinha ao abrir o repositório. Se a IA nova não for a Kiro, entregue este arquivo para ela ler primeiro.

**Para usar:** siga `conhecimento/02_GUIA_DE_RECUPERACAO.md`. O resumo é este:

1. Crie um repositório novo, privado, no GitHub e ponha nele o conteúdo desta pasta (`cobaia/` e `.kiro/` na raiz).
2. Num Linux ou Mac (no Windows, use o WSL), entre em `cobaia/` e rode `./preparar.sh`. Ele baixa as dependências: pacotes npm e PyPI, as vozes Piper e o ffmpeg que vem no pacote Python.
3. Faça o teste rápido (`cobaia/MANUAL/02_ambiente.md`) e o teste de fidelidade do guia de recuperação.

**O que não está aqui e por quê:**

- Os vídeos 1080p em partes dos episódios 1 e 2 (`cobaia/entregas/ep0N/*_1080p_parte-*.mp4`). Os do ep02 estão no **acervo** (pacotes opcionais). Os dois podem ser refeitos com `node motor/render.js`: o som e a imagem saem idênticos (testado).
- `node_modules/`, `.venv/`, `.tools/` e `saida/`. São gerados ou baixados pelo `preparar.sh` e pelo render, e nunca foram para o git.
- O material original do dono e de outros canais (pastas `1/` a `7/`, `quase-disse/`, `referencia-bovonel/`, pacote de edição). Eles ficam no repositório original. O que o Cobaia aproveitou deles já está dentro de `cobaia/`.

# Arquivo Mestre do Cobaia Profissional · leia primeiro

Montado em 24/11/2026, logo depois da aprovação do episódio 2 ("APROVADÍSSIMO").

Este arquivo guarda **tudo o que é preciso para reconstruir o canal sem a conta da Kiro e sem as conversas antigas**. Ele contém o código que desenha, anima e sonoriza os vídeos. Contém também as narrações, os roteiros, as artes, as decisões, os métodos e a identidade do canal, explicados para quem nunca participou do projeto.

O repositório do GitHub continua sendo o lugar onde os episódios são produzidos. Esta pasta é a **cópia de segurança** que você guarda no seu computador.

---

## 1. O que tem aqui

| Parte | O que é | Precisa? |
|---|---|---|
| `LEIA_PRIMEIRO.md` | este texto | sim |
| `SHA256SUMS.txt` | a "impressão digital" de cada pacote, para conferir que nada estragou no download | sim |
| `CONFERENCIA_DOS_PACOTES.md` | a lista dos pacotes com tamanho, quantidade de arquivos e os lotes para baixar | para consulta |
| `pacotes/parte_001_conhecimento.zip` | **todos os textos** (como produzir, identidade, episódios, lições, recuperação) e o programa que remonta tudo | **sim, o mais importante** |
| `pacotes/parte_002` a `parte_011` (grupo **essencial**) | o projeto: motor de animação, episódios, artes, fontes, narrações, manual, relatórios e as cópias 720p dos episódios | **sim** |
| `pacotes/parte_012_historico.zip` | de onde vieram as ideias: pesquisa do MONKE, pacote de conhecimento antigo, primeira gravação do ep01 | recomendado |
| `pacotes/parte_013` a `parte_037` (grupo **acervo**) | o vídeo final aprovado do episódio 2 em 1080p (as 7 partes), em fatias | opcional (dá para refazer pelo código) |
| `conhecimento/` e `ferramentas/` | os mesmos textos e programas da parte_001, soltos, para ler direto no GitHub | não precisa baixar |

Em números: o **essencial** (parte_001 a parte_011) tem 11 pacotes e 121 MB, e cabe em 6 lotes. O **historico** tem 1 pacote de 3,6 MB. O **acervo** tem 25 pacotes e 421 MB. A lista exata está em `CONFERENCIA_DOS_PACOTES.md`.

**Testado em 24/11/2026:** os pacotes foram copiados para uma pasta vazia e o projeto foi reconstruído só com eles. Os 299 arquivos voltaram com a impressão digital certa. Depois de instalar as ferramentas, o episódio 2 foi renderizado de novo e saiu **idêntico, byte a byte, ao vídeo que você aprovou**. O episódio 1 saiu com imagem e som idênticos aos da versão final. Detalhes em `conhecimento/08_AUDITORIA_E_LIMITES.md`.

**Limites que você pediu, e como ficou:** cada pacote tem **no máximo 20 MB e no máximo 70 arquivos dentro**. Os arquivos maiores que 19 MB (as narrações em wav e os vídeos) foram cortados em fatias sem perder nada, e o programa de restauração junta as fatias de novo e confere cada arquivo. Os lotes sugeridos para baixar ou enviar têm até 25 MB e até 60 arquivos.

## 2. Como baixar e guardar

1. No GitHub, abra `prontmestre/pacotes/`.
2. Clique em cada arquivo `.zip`. Na página que abrir, clique no botão de baixar (a setinha ↓ no canto direito, "Download raw file").
3. Baixe também `prontmestre/LEIA_PRIMEIRO.md` e `prontmestre/SHA256SUMS.txt`.
4. No computador, crie uma pasta `Cobaia-Arquivo-Mestre`, com uma pasta `pacotes` dentro. Ponha todos os `.zip` em `pacotes/`, e os outros dois arquivos na pasta de fora.
5. **Não descompacte nem renomeie os zips.** Guarde assim.
6. Faça **uma segunda cópia** em outro lugar (pen drive, HD externo ou Google Drive). Uma cópia só, no mesmo computador, não é segurança.

**Para conferir se o download deu certo**, compare a impressão digital de cada zip com a do `SHA256SUMS.txt`:
- Windows (PowerShell): `Get-FileHash .\pacotes\parte_001_conhecimento.zip`
- Mac: `shasum -a 256 pacotes/parte_001_conhecimento.zip`
- Com Python instalado, um comando confere todos: `python restaurar.py pacotes --so-conferir`. O `restaurar.py` vem dentro da parte_001, na pasta `ferramentas/`.

## 3. Se um dia precisar recuperar o canal

Você vai precisar de uma conta nova (Kiro ou outra IA que programe), de uma conta no GitHub e destes pacotes.

1. Crie um repositório novo e privado no GitHub, por exemplo `cobaia-profissional`.
2. Envie os pacotes para ele, **em lotes** ("Add file → Upload files"), seguindo os lotes de `CONFERENCIA_DOS_PACOTES.md`. Cada lote cabe nos limites que você testou.
3. Abra a IA nova nesse repositório e cole o texto de `conhecimento/PROMPT_INICIAL_PARA_IA.md`, que fica dentro da parte_001.

A IA vai rodar o `restaurar.py`, remontar o projeto, instalar as ferramentas e conferir que o vídeo sai igual ao aprovado. O passo a passo técnico completo, que é para ela, está em `conhecimento/02_GUIA_DE_RECUPERACAO.md`.

**O que depende de serviços de fora:**
- A clonagem da sua voz fica na sua conta do **Fish Audio**. As 49 falas do episódio 2 estão guardadas aqui, mas para gravar um episódio novo com a voz clonada você precisa da conta (ou de gravar pelo celular, como no episódio 1).
- O canal no **YouTube** e o repositório no **GitHub** são contas suas.
- Ao instalar, as ferramentas são baixadas de serviços públicos (npm, PyPI, Hugging Face). As versões exatas estão anotadas. Ver `conhecimento/08_AUDITORIA_E_LIMITES.md`.

## 4. Manter atualizado

O arquivo é uma foto do dia 24/11/2026. A cada episódio novo aprovado, peça à IA: **"atualize o Arquivo Mestre"**. Ela atualiza os textos e refaz os pacotes com um comando. Depois baixe de novo os pacotes que mudaram (a lista de impressões digitais mostra quais).

## 5. O que ler, se quiser entender o canal

- `conhecimento/03_IDENTIDADE_DO_CANAL.md`: o que é o Cobaia Profissional e o que nunca muda.
- `conhecimento/05_EPISODIOS_E_EVOLUCAO.md`: tudo o que aconteceu nos episódios 1 e 2, os erros e como foram corrigidos.
- `conhecimento/06_PADRAO_DE_QUALIDADE.md`: por que o episódio 2 é a referência, com os números.

# 2 · Guia de recuperação: do zero ao episódio renderizado

Este guia é para a IA (ou pessoa técnica) que vai reconstruir o ambiente de produção do Cobaia Profissional usando **só** este Arquivo Mestre. Cada passo diz o comando e o resultado esperado. O procedimento foi testado em 24/11/2026, numa pasta vazia, só com os pacotes (resultado em `08_AUDITORIA_E_LIMITES.md`).

## 1. O que você precisa

- **Os pacotes:** `parte_001_conhecimento.zip` até a última parte, mais o `SHA256SUMS.txt`. Os grupos **conhecimento** e **essencial** são obrigatórios; **historico** é recomendado; **acervo** é opcional. A lista está em `09_INVENTARIO.md` e em `CONFERENCIA_DOS_PACOTES.md`.
- **Um computador Linux ou Mac** (no Windows, use o WSL2 com Ubuntu), com:
  - Node.js **22** (testado com 22.23.4) e npm;
  - Python **3.11** (testado com 3.11.15; o `numpy 2.4.6` pede 3.11 ou mais novo);
  - git, curl e bash;
  - **internet na primeira instalação**: npm, PyPI e Hugging Face;
  - ~6 GB livres (dependências, modelos do Whisper e saídas do render).
- Para publicar e guardar: uma conta no GitHub e a conta do canal no YouTube (do dono).

## 2. Conferir e restaurar os pacotes

Ponha todos os `.zip` numa pasta só, com o `SHA256SUMS.txt` na mesma pasta ou na pasta de cima. Depois:

```bash
mkdir -p /tmp/pm && cd /tmp/pm && unzip -q <pasta>/parte_001_conhecimento.zip   # só para pegar o restaurar.py
python3 ferramentas/restaurar.py <pasta dos pacotes> --so-conferir             # confere os zips (presença, tamanho, SHA-256, CRC)
python3 ferramentas/restaurar.py <pasta dos pacotes> <destino>                  # extrai, junta as fatias, confere cada arquivo
```

**Esperado:** a lista de pacotes com `OK` e, no fim, `TUDO CONFERIDO`. Sem os pacotes do acervo, aparece um aviso de que eles ficaram de fora; isso é normal. O relatório fica em `<destino>/RELATORIO_DA_RESTAURACAO.txt`.

O destino fica assim:

```
<destino>/
  conhecimento/    estes textos
  ferramentas/     restaurar.py, montar_arquivo_mestre.py, teste_fidelidade.py
  repositorio/     cobaia/ e .kiro/  →  o repositório de produção
  historico/       material de origem (só referência)
  acervo/          vídeo final 1080p do ep02 em 7 partes (se baixado)
```

**Sem Python** (só para emergência): descompacte cada zip na mesma pasta (Windows: botão direito → Extrair tudo, todos para o mesmo destino). Depois junte cada arquivo fatiado. No Windows: `copy /b voz48k.wav.fatia01 + voz48k.wav.fatia02 voz48k.wav`. No Mac/Linux: `cat voz48k.wav.fatia01 voz48k.wav.fatia02 > voz48k.wav`. Apague as fatias e confira o SHA-256 de cada arquivo inteiro com a tabela "Arquivos divididos em fatias" do `09_INVENTARIO.md` (PowerShell: `Get-FileHash`).

## 3. Recriar o repositório no GitHub

O repositório antigo (`Kerleyteodoro/Canal-novo`) pode continuar existindo. Se não existir, crie um novo e **privado** (exemplo: `cobaia-profissional`). Ele terá na raiz o que está em `<destino>/repositorio/`: as pastas `cobaia/` e `.kiro/`, e o `LEIA.md`.

**Com terminal (recomendado):**

```bash
cd <destino>/repositorio
git init -b main && git add -A && git commit -m "Restauração do Cobaia Profissional a partir do Arquivo Mestre (24/11/2026)"
git remote add origin https://github.com/<conta>/<repositorio>.git && git push -u origin main
```

- O push mostra avisos de arquivos acima de 50 MB? Não deveria: o maior arquivo do projeto restaurado é o `voz48k.wav` do ep01 (35,5 MB). Todos ficam abaixo de 100 MB, o limite do GitHub.
- Guarde também os pacotes no repositório, numa pasta `prontmestre/pacotes/`, para o arquivo continuar existindo lá.

**Só pelo navegador** (sem terminal): o GitHub aceita arquivos de até 25 MB e até 100 arquivos por envio. Os pacotes respeitam isso.
1. Crie o repositório.
2. Use "Add file → Upload files" e envie os `.zip` em lotes, seguindo `CONFERENCIA_DOS_PACOTES.md`.
3. Depois peça a uma IA com terminal para restaurar dentro do repositório. Descompactar os arquivos do projeto à mão e subir um por um não é prático (são mais de 230), por isso o arquivo é feito de pacotes.

## 4. Montar o ambiente

```bash
cd <repositorio>/cobaia
chmod +x preparar.sh produzir.sh       # o zip pode perder a permissão de execução no Windows
./preparar.sh
```

O `preparar.sh` cria tudo **dentro** de `cobaia/`, sem instalação global:

| O quê | Versão registrada | De onde vem |
|---|---|---|
| `.venv/` com `numpy==2.4.6`, `imageio-ffmpeg==0.8.1`, `piper-tts[alignment]==1.8.0`, `faster-whisper==1.2.1` | `requirements.txt` | PyPI |
| `node_modules/@napi-rs/canvas` | `1.1.1` (fixada em `package.json` e `package-lock.json`) | npm (baixa o binário da plataforma, ex. `canvas-linux-x64-gnu`) |
| `.tools/bin/ffmpeg` | link para o ffmpeg do `imageio-ffmpeg` (n9.0.2 em 24/11/2026) | PyPI |
| `.tools/voz/pt_BR-faber-medium.onnx` e `pt_BR-cadu-medium.onnx` (63 MB cada) | SHA-256 faber `75e913eb463db0b6…`, cadu `d5a662e3f606d5a4…` | Hugging Face `rhasspy/piper-voices` (licença no cartão do modelo: dados CC0) |
| `.tools/hf/` (cache do Whisper) | `small` (Systran/faster-whisper-small, revisão `536b0662`) e `large-v3-turbo` (mobiuslabsgmbh/faster-whisper-large-v3-turbo, revisão `0a363e91`, ~1,6 GB) | Hugging Face, baixados no primeiro uso |

A lista completa dos pacotes Python instalados no ambiente original está em `08_AUDITORIA_E_LIMITES.md`, seção 4.

**Esperado no fim:** `ambiente conferido: tudo presente`.

**Se `.tools/` vier com links quebrados** (acontece ao copiar um ambiente antigo): apague `.tools/` e rode `./preparar.sh` de novo.

## 5. Teste rápido

```bash
node testes/folha_cobaia.js saida/testes/folha.png                        # folha de modelo da Cobaia
node motor/render.js ep02-21-dias --versao teste --quadros 20,140          # dois PNGs em saida/ep02-21-dias/
node motor/render.js ep02-21-dias --versao teste --so-som                   # mixagem (~30 s)
```

## 6. Teste de fidelidade (obrigatório antes de produzir)

```bash
python3 <destino>/ferramentas/teste_fidelidade.py <repositorio>/cobaia --thumbs
```

**Esperado:**
- `ep02-21-dias · som: IDÊNTICO ao aprovado · legenda: idêntica`: o som refeito tem o mesmo SHA-256 (`de3b743b…`) do master do vídeo que o dono aprovou;
- quadros: 14 de 14 idênticos no ep02 e 4 de 4 no ep01, na mesma plataforma (Linux x86_64). Em outra máquina ou versão do Skia, os quadros podem sair "parecidos" (PSNR ≥ 30 dB contra a cópia 720p aprovada), e isso também é aprovado;
- thumbnails do ep02: 3 de 3 idênticas;
- `FIDELIDADE CONFERIDA`.

Se o **som** sair diferente, não produza: confira as versões do Node, do `imageio-ffmpeg` (é o ffmpeg que faz a EQ e o limitador) e se o `voz48k.wav` e o `tempos.json` restaurados têm o SHA-256 do inventário.

## 7. Refazer o episódio 2 inteiro (opcional, ~6 min)

```bash
node motor/render.js ep02-21-dias --versao restaurado
.venv/bin/python motor/conferir.py ep02-21-dias restaurado      # esperado: −14,0 LUFS, pico ≈ −1,9 dBTP, 4:55,6
.venv/bin/python testes/conferir_sincronia.py episodios/ep02-21-dias/narracao/tempos.json ep02-21-dias   # esperado: erro médio 8 ms
```

Para refazer a montagem da narração a partir das 49 falas originais (baixa o modelo `large-v3-turbo`, ~1,6 GB), rode `HF_HOME=$(readlink -f .tools/hf) VOZ_MODELO=large-v3-turbo .venv/bin/python motor/voz.py falas ep02-21-dias entrada/ep02_falas`. **Antes, guarde uma cópia de `episodios/ep02-21-dias/narracao/`**, porque o comando a reescreve. Depois compare o `tempos.json` novo com o restaurado.

Para refazer o **episódio 1** em 1080p (as partes não estão nos pacotes): `node motor/render.js ep01-acordar-5h --versao v7`. Depois corte em partes como em `cobaia/MANUAL/08_render_qa_entrega.md`, nos instantes da tabela de `cobaia/entregas/ep01/COMO_JUNTAR.md`.

## 8. Manter o Arquivo Mestre atualizado

A cada episódio aprovado (ou mudança grande no motor):

1. Atualize os textos de `prontmestre/conhecimento/` que mudaram: o estado em `01`, os episódios em `05`, as referências em `06` se o padrão subir, a auditoria em `08`.
2. Se o episódio novo deve ser a referência, renderize os quadros e o som (`--quadros` e `--so-som`) e atualize `prontmestre/ferramentas/fidelidade_esperada.json`.
3. Commite tudo e rode, na raiz do repositório:

   ```bash
   python3 prontmestre/ferramentas/montar_arquivo_mestre.py
   ```

   Ele copia a documentação de produção para `conhecimento/documentacao_do_projeto/`, refaz os pacotes, confere cada zip (CRC, quantidade e tamanho) e grava o inventário, o `SHA256SUMS.txt` e o `CONFERENCIA_DOS_PACOTES.md`. **Ele para com erro** se algum pacote passar de 20 MB ou 70 arquivos. Os zips são determinísticos: o que não mudou sai com o mesmo SHA-256.
4. Teste: `python3 prontmestre/ferramentas/restaurar.py prontmestre/pacotes /tmp/teste-restauro` deve dar `TUDO CONFERIDO`.
5. Commite os pacotes e avise o dono: quais pacotes mudaram (compare o `SHA256SUMS.txt` novo com o antigo) e que ele precisa baixá-los de novo.

**O que entra nos pacotes** é decidido pelas listas no topo do `montar_arquivo_mestre.py` (`SELECAO`, `HISTORICO`, `ACERVO`). Para o acervo guardar também o vídeo final de um episódio novo, acrescente o filtro dele no `ACERVO`.

## 9. Problemas conhecidos

| Sintoma | Causa | O que fazer |
|---|---|---|
| `Error: Cannot find module '@napi-rs/canvas'` | `npm install` não rodou ou foi em outra plataforma | `rm -rf node_modules && npm install` dentro de `cobaia/` |
| `palavra "x" não encontrada em L12` | a palavra-âncora não existe no `tempos.json` (o dono disse diferente) | ajuste a âncora no `cenas.js` para a palavra que existe. O erro é de propósito |
| Render parou sozinho no meio | o ambiente mata processos em segundo plano (Kiro Web) | rode em primeiro plano, com tempo limite de até 30 min |
| Imagem nova dá "não encontrado" na primeira leitura | atraso de sincronização de arquivos (Kiro Web) | espere 3 a 5 s e leia de novo |
| `gh pr create` falha | o ambiente da Kiro Web não aceita | `gh api repos/<conta>/<repo>/pulls -f title=... -f head=<branch> -f base=main` |
| Merge logo depois do push dá 405 | o GitHub ainda está calculando | espere `mergeable_state` virar `clean` |
| Push recusado acima de 100 MB | limite do GitHub | vídeos sempre em partes com menos de 95 MB |
| Um `//` dentro de uma linha inserida por `sed` "engoliu" uma chave | comentário de linha no meio de código de uma linha só | use `/* */` em inserções automáticas |
| O Whisper confunde falas curtas ("Ou dez", "Dia um") | pouco contexto | `VOZ_MODELO=large-v3-turbo` e confira em contexto antes de declarar erro |

# 2 · Ambiente: montar tudo do zero

Tudo roda dentro da pasta `cobaia/`, sem instalação global, num Linux ou Mac. As versões abaixo foram conferidas em 20 a 22/11/2026.

## Pré-requisitos

| Ferramenta | Versão usada | Para quê |
|---|---|---|
| Node.js | 22 | motor de animação e render |
| Python | 3.11 | voz (alinhamento e voz-guia) e conferências |
| git | qualquer | baixar o repositório |
| Internet na primeira vez | | pacotes npm/PyPI, vozes Piper (Hugging Face) e o modelo Whisper "small" (~460 MB) |

O ffmpeg **não** precisa estar instalado: o `preparar.sh` usa o binário que vem no pacote Python `imageio-ffmpeg` e cria o link `.tools/bin/ffmpeg`.

## Passo a passo

```bash
git clone --branch canal-cobaia https://github.com/Kerleyteodoro/Canal-novo.git
cd Canal-novo/cobaia
./preparar.sh          # cria .venv, instala npm/PyPI, baixa as vozes Piper e confere tudo
```

O que o `preparar.sh` faz:

1. Cria `.venv` e instala `requirements.txt`:
   - `numpy==2.4.6`
   - `imageio-ffmpeg==0.8.1`
   - `piper-tts[alignment]==1.8.0`
   - `faster-whisper==1.2.1`
2. Roda `npm install`. A única dependência é `@napi-rs/canvas@1.1.1`, um canvas 2D nativo com filtros CSS e `getTransform`.
3. Cria `.tools/bin/ffmpeg` (link), `.tools/voz/` (vozes `pt_BR-faber-medium` e `pt_BR-cadu-medium`) e `.tools/hf/`, onde fica o cache do Whisper baixado no primeiro alinhamento.
4. Confere se o canvas, os pacotes Python, a voz e as fontes estão presentes, e termina com "ambiente conferido: tudo presente".

As pastas `.venv`, `.tools`, `node_modules` e `saida/` **não vão para o git**. São refeitas pelo `preparar.sh` ou geradas pelo render.

## Teste rápido de que funciona

```bash
node testes/folha_cobaia.js saida/testes/folha.png                 # folha de modelo da Cobaia
node testes/amostras.js ep01-acordar-5h saida/testes/x.jpg 0 30 5 6 0.2   # quadros do episódio 1
node motor/render.js ep01-acordar-5h --versao teste --so-som          # só a mixagem (~50 s)
```

Se os três funcionarem, o ambiente está pronto. O render completo do episódio 1 em 1080p leva **cerca de 7 minutos** numa máquina com 8 núcleos e gera um mp4 de 460 MB.

## Problemas conhecidos do ambiente

- **Processo em segundo plano morre** no sandbox da Kiro Web (`nohup ... &`). Rode o render em primeiro plano, com tempo limite de até 30 min.
- **Imagem recém-gravada dá "ENOENT"** na primeira leitura pela ferramenta de arquivos. Espere 3 a 5 s e leia de novo.
- **`.tools` com links quebrados:** num ambiente antigo, `.tools/bin`, `.tools/voz` e `.tools/hf` apontavam para `/projects/sandbox/_analise/...`. Num ambiente novo, apague `.tools` e rode `./preparar.sh` de novo.
- **Push para o GitHub:**
  - Arquivos acima de 100 MB são recusados, e acima de 50 MB aparece um aviso, que é normal.
  - O upload de anexos de "release" não funciona no ambiente da Kiro Web. Por isso os vídeos vão divididos em partes (ver `08_render_qa_entrega.md`).
- **`gh pr create`** não funciona no ambiente da Kiro Web. Use `gh api repos/Kerleyteodoro/Canal-novo/pulls -f title=... -f head=... -f base=main`.

## Ferramentas de origem (referência)

O motor nasceu do motor do canal anterior do dono, **Quase Disse** (`/quase-disse` na raiz do repositório), mais técnicas tiradas da análise do **Bovonel** (`/referencia-bovonel`). Os dois são só referência. O motor do canal é `cobaia/motor/`, que já incorpora e corrige o que foi aproveitado (ver `11_referencias_e_materiais.md`).

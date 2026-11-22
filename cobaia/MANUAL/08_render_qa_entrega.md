# 8 · Render, conferências automáticas e entrega

## Render

```bash
node motor/render.js <ep> --versao vN                 # 1080p, 24 qps (~7 min para 6 min de vídeo)
node motor/render.js <ep> --versao vN --escala 0.5    # prévia 540p
node motor/render.js <ep> --versao vN --so-som        # só a mixagem (~50 s): para ajustar som
node motor/render.js <ep> --versao vN --quadros 12.5,80   # PNGs de instantes
SEM_VOZ=1 node motor/render.js ...                     # sem a voz: para conferir só os efeitos
```

| Saída em `saida/<ep>/` | Conteúdo |
|---|---|
| `<ep>_vN.mp4` | H.264 `-preset medium -crf 18 -tune animation`, yuv420p, ~10 Mbps; AAC 320 kb/s; faststart |
| `<ep>_vN.wav` | master do som |
| `<ep>_vN.srt` | legendas, saídas do `falas.json` com os tempos reais |
| `planilha_som_vN.md`, `eventos_vN.json` | todos os sons |
| `contatos_vN.json`, `relatorio_vN.txt` | contatos e alcance das mãos (precisa dar 0,0 px) |

**Áudio corrigido sem refazer o vídeo:** a imagem não depende do som. Rode `--so-som`, codifique o wav em AAC 320k e troque a trilha com `ffmpeg -i video.mp4 -i audio.m4a -map 0:v -map 1:a -c copy -shortest -movflags +faststart saida.mp4`.

## Conferências (todas antes de entregar)

| Ferramenta | O que acha | Meta |
|---|---|---|
| `node testes/folha_episodio.js <ep> vN` | folha com os instantes-chave de cada cena | olhar tudo |
| `node testes/amostras.js <ep> saida.jpg de ate passo cols esc` | um trecho, quadro a quadro | trechos com movimento |
| `node testes/qa_quadros.js <ep> 0.125` | **PEDACINHO** (objeto pequeno cortado na borda), **BORDA** (lasca fina de móvel), **CORTADO** (escrita cortada pela tela), **SOBREPOSTO** (texto em cima de texto ou carimbo) | só objetos em movimento entrando ou saindo |
| `node testes/folha_cobaia.js` | folha de modelo da Cobaia | olhos, orelhas e mãos em todas as vistas |
| `.venv/bin/python testes/conferir_sincronia.py` | início das palavras × voz real | erro médio ~30 ms |
| `.venv/bin/python testes/analisar_voz.py <arquivo>` | nível, ruído, bandas, sibilância da gravação | diagnóstico |
| `.venv/bin/python motor/conferir.py <ep> vN` | loudness, pico real do mp4, mono, celular simulado, níveis por evento | −14 LUFS, ≤ −1,5 dBTP |
| comparação com a versão anterior | `git worktree add ../vAnterior <commit>` e as mesmas amostras nos mesmos instantes | nada aprovado piorou |

A última linha importa muito. Na v6, uma mudança no rig (cabeça esférica) piorou a tela final, que estava aprovada. Isso só aparece quando se compara com a versão anterior.

## Entrega em partes (limite de 100 MB do GitHub)

O master tem ~460 MB. O GitHub recusa arquivos acima de 100 MB, e o anexo em "release" não funciona no ambiente da Kiro. A solução aprovada pelo dono é dividir **sem recomprimir**, em trocas de cena:

```bash
ffmpeg -i <ep>_vN.mp4 -map 0 -c copy -f segment \
  -segment_times 44.0,71.9,130.6,199.7,246.9,291.4,337.3 -segment_start_number 1 \
  -reset_timestamps 1 -segment_format_options movflags=+faststart parte-%02d.mp4
```

- **Escolha dos cortes:** inícios de bloco com pausa na narração (`T.B(id).ini`). O ffmpeg corta no próximo quadro-chave, e os quadros-chave caem nas trocas de cena porque o x264 detecta o corte. Confira com `ffmpeg -skip_frame nokey -i X.mp4 -vf showinfo -f null -`.
- **Cada parte com menos de ~95 MB.** A ~10 Mbps, isso dá no máximo ~70 s por parte.
- **Prove a junção:** `ffmpeg -f concat -safe 0 -i lista.txt -c copy junto.mp4`. Confira se a duração é igual à do master e se o loudness é o mesmo.
- **Na pasta de entrega** (`entregas/epNN/`):
  - `epNN_vN_1080p_parte-01.mp4` ... `parte-08.mp4`;
  - `epNN_vN_720p_revisao.mp4`, um arquivo único de ~28 MB para assistir no celular (`-crf 26`, AAC 160k);
  - `epNN_legendas.srt`;
  - relatórios: conferência, folha, planilha de som, QA, sincronia e diagnóstico da voz;
  - `COMO_JUNTAR.md`, o passo a passo em português simples: LosslessCut sem perder qualidade, ou CapCut a 1080p e **24 qps** (30 qps faz o movimento tremer). Também a tabela das partes e os instantes das junções para conferir.
- Ao entregar uma versão nova, **remova a anterior** da pasta de entrega com `git rm`. Ela continua no histórico do git.
- Avisos de "arquivo maior que 50 MB" no push são normais.

## Como o dono vê os arquivos

Ele não tem terminal nem editor. Mande o link do GitHub do arquivo (`https://github.com/Kerleyteodoro/Canal-novo/blob/<branch>/cobaia/entregas/...`) e diga para clicar em **"View raw"** (ou Download). Para vídeo no celular, mande primeiro a cópia 720p.

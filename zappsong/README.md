# ZappSong

Canal do YouTube que une músicas originais (criadas pelo dono no Suno) e histórias contadas por conversas de mensagens realistas, sincronizadas com a música.

**Estado (29/11/2026): ep01 publicado em 25/11, 20h. ep02 (02/12) e ep03 (09/12) prontos para programar. ep04 (16/12) pronto para programar. ep05, especial de Natal (23/12), pronto para programar. ep06, especial da virada (30/12), pronto para programar. ep07 (06/01/2027), o primeiro dueto, pronto para programar. A leitura do rumo do canal está em [`RUMO_DO_CANAL.md`](RUMO_DO_CANAL.md). Um vídeo por semana, às quartas, 20h ([`PLANEJAMENTO.md`](PLANEJAMENTO.md)). Links em [`BAIXAR.md`](BAIXAR.md).** Comece por [`DIAGNOSTICO.md`](DIAGNOSTICO.md), depois [`PROPOSTA.md`](PROPOSTA.md). A pesquisa está em [`PESQUISA.md`](PESQUISA.md), e o diário de decisões em [`DECISOES.md`](DECISOES.md).

**Decisões permanentes do dono:**
- o canal é o `@zappsong` antigo, reutilizado;
- os vídeos antigos foram apagados pelo dono em 26/11/2026 (antes ficavam privados). O registro deles está em `PESQUISA.md` §1;
- Shorts: um por episódio, depois do vídeo longo; pacote em `shorts/PUBLICACAO.md`;
- desempenho: `desempenho/` (Shorts e longos separados; a referência dos Shorts é `desempenho/shorts/REFERENCIA.md`);
- as músicas são feitas por ele, à mão, no Suno pago;
- antologia: personagens diferentes a cada vídeo, sem casal fixo;
- as decisões de criação são da Kiro (rostos, nomes, histórias, logo N com a nota musical).

O detalhe está em `DECISOES.md`.

| Pasta | O que é |
|---|---|
| `motor/` | o motor: `chat.js` (interface de conversa), `marca.js` (logo, fundo, "tocando agora"), `render.js` (vídeo), `som.js` e `camera.js` (copiados do Cobaia), `util.js` |
| `episodios/<ep>/` | cada episódio: `IDEIAS.md`, roteiro da conversa e `episodio.js`. `prototipo/` é o teste de 28 s |
| `testes/analisar_musica.py` | mapa de tempo da música: batidas, energia, seções, silêncios e letra cantada (`--bpm` em balada) |
| `testes/juntar_partes.py` | junta a música que chegou em partes, tirando a repetição do corte |
| `testes/conferir_leitura.js` | tempo de leitura das mensagens e dos rascunhos, rascunhos sobrepostos, relógio |
| `testes/tabela_roteiro.js` | a tabela "o que acontece em cada palavra" de um episódio |
| `motor/partitura.js` | as âncoras na música: palavra cantada, linha, batida |
| `entregas/<ep>/` | os vídeos entregues (1080p e 720p), os Shorts verticais (`<ep>_short_v2.mp4` do ep01 ao ep03; `<ep>_short_v3.mp4`, em loop, do ep04 em diante; o `short_v1` fica só como registro) e a conferência |
| `shorts/` | `PUBLICACAO.md`: pacote e calendário de publicação dos Shorts. As janelas de corte estão em `episodios/shorts.json` e o motor vertical em `motor/vertical.js` (`node motor/render.js <ep> --vertical --versao short_v2`; do ep04 em diante, `--versao short_v3`). A conferência das zonas do app: `testes/conferir_zonas_short.js` e as folhas em `shorts/conferencia/`. Miniaturas dos Shorts: `canal/thumbs_shorts.js` |
| `canal/` | identidade do canal (`gerar.js`, `CANAL.md`), thumbnails por episódio (`thumbs_ep01.js`) e prévias. `propostas.js` faz as pranchas antigas de logo e paleta |
| `propostas/` | o que foi gerado para o dono avaliar |
| `referencias/personagens/` | os rostos de IA (`rostos/H01`, `M01`, `M02`…), as regras do elenco e os nomes já usados |
| `musicas/<ep>/FICHA.md` | a ficha do Suno de cada música: letra, estilos, configurações e registro |
| `referencias/suno/` | `SUNO.md` (o guia dos controles da conta do dono) e as 89 `capturas/` |
| `analytics/<data>/` | exports e prints do YouTube Studio que o dono mandou. A leitura está em `ANALYTICS.md` |
| `assets/fontes/` | Inter, Sora e Noto Color Emoji (todas OFL, com as licenças) |

```bash
cd zappsong && ./preparar.sh                                # Node + Python + ffmpeg, tudo dentro da pasta
node motor/render.js prototipo --versao teste               # 28 s em 1080p30 (~25 s de render)
node motor/render.js prototipo --versao teste --quadros 9,18.9
.venv/bin/python testes/analisar_musica.py <musica.wav> saida/musica.json [--voz voz.wav --letra letra.txt]
node canal/propostas.js
```

O motor foi adaptado do Cobaia Profissional (`../cobaia/`), mas é independente dele: tem dependências, fontes e ferramentas próprias.

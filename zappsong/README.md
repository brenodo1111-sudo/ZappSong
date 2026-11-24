# ZappSong

Canal do YouTube que une músicas originais (criadas pelo dono no Suno) e histórias contadas por conversas de mensagens realistas, sincronizadas com a música.

**Estado (24/11/2026): diagnóstico feito, aguardando as capturas do Suno e as imagens dos personagens.** Comece por [`DIAGNOSTICO.md`](DIAGNOSTICO.md), depois [`PROPOSTA.md`](PROPOSTA.md). A pesquisa está em [`PESQUISA.md`](PESQUISA.md), e o diário de decisões em [`DECISOES.md`](DECISOES.md).

**Decisões permanentes do dono:**
- o canal é o `@zappsong` antigo, reutilizado;
- os vídeos antigos ficam privados, sem apagar;
- Shorts ficam para o futuro;
- as músicas são feitas por ele, à mão, no Suno pago;
- o personagem masculino é baseado nas fotos dele;
- a personagem feminina é fictícia, com as referências aprovadas.

O detalhe está em `DECISOES.md`.

| Pasta | O que é |
|---|---|
| `motor/` | o motor: `chat.js` (interface de conversa), `marca.js` (logo, fundo, "tocando agora"), `render.js` (vídeo), `som.js` e `camera.js` (copiados do Cobaia), `util.js` |
| `episodios/<ep>/episodio.js` | cada episódio: roteiro da conversa, desenho e áudio. `prototipo/` é o teste de 28 s |
| `testes/analisar_musica.py` | mapa de tempo da música: batidas, energia, seções, silêncios e letra cantada |
| `canal/propostas.js` | as pranchas de logo e paleta |
| `propostas/` | o que foi gerado para o dono avaliar |
| `referencias/personagens/` | as fotos aprovadas: `ele/` (o dono) e `ela/` (personagem fictícia) |
| `referencias/suno/` | `SUNO.md` (o guia dos controles da conta do dono) e `capturas/` |
| `assets/fontes/` | Inter, Sora e Noto Color Emoji (todas OFL, com as licenças) |

```bash
cd zappsong && ./preparar.sh                                # Node + Python + ffmpeg, tudo dentro da pasta
node motor/render.js prototipo --versao teste               # 28 s em 1080p30 (~25 s de render)
node motor/render.js prototipo --versao teste --quadros 9,18.9
.venv/bin/python testes/analisar_musica.py <musica.wav> saida/musica.json [--voz voz.wav --letra letra.txt]
node canal/propostas.js
```

O motor foi adaptado do Cobaia Profissional (`../cobaia/`), mas é independente dele: tem dependências, fontes e ferramentas próprias.

# Cobaia Profissional · sistema de produção

**Para continuar a produção (outra pessoa ou outra instância da Kiro): comece por [`MANUAL/00_COMECE_AQUI.md`](MANUAL/00_COMECE_AQUI.md).**

Canal de animação sobre desenvolvimento pessoal. Uma cobaia de laboratório testa os conselhos de autoajuda da internet, a ciência explica e um carimbo dá o veredito. Tudo é desenhado, animado, sonorizado e renderizado por código. Só a narração é da voz do dono.

- `MANUAL/`: como reproduzir e continuar tudo (ambiente, fluxo, motor, animação, narração, som, entrega, publicação, lições aprendidas)
- `BIBLIA.md`: identidade do canal (personagens, mundo, formato, regras de humor e de honestidade)
- `DECISOES.md`: decisões com data, ferramentas testadas, medidas e pendências
- `GRAVACAO.md`: como o dono grava a narração
- `entregas/`: o que está pronto para avaliar (piloto em 720p, folha de quadros, folha de modelo da Cobaia, relatórios)

## Para ver

- **Episódio 1 (v7, final, pronto para publicar):** alta qualidade em 8 partes `entregas/ep01/ep01_v7_1080p_parte-01.mp4` a `parte-08.mp4` (juntar com `entregas/ep01/COMO_JUNTAR.md`); versão leve para o celular `entregas/ep01/ep01_v7_720p_revisao.mp4`. Pacote de publicação: `episodios/ep01-acordar-5h/PUBLICACAO.md`.
- **Canal:** artes e passo a passo em `canal/CANAL.md`.
- Piloto: `entregas/ep00-piloto_v1_720p.mp4`.

## Estrutura

```
motor/                  compartilhado por todos os episódios
  cobaia.js             o protagonista (rig, vistas, expressões, braços de tamanho fixo)
  atuacao.js            expressões e gestos nomeados, linha do tempo de atuação, piscar
  habitat.js            o cenário fixo (terrário no laboratório)
  kit.js                luva do pesquisador, despertador, livro, celular, prancheta, carimbo...
  caderno.js            páginas da prancheta: escrita nas linhas, câmera que segue a caneta sem cortar texto
  qa.js                 registro dos objetos desenhados (para a conferência automática de quadros)
  letras.js             fala escrita: peças de madeira que caem
  camera.js             quadros-chave com deriva, câmera viva, paralaxe
  luz.js, ik.js         luz e acabamento; cinemática inversa
  desenho.js, som.js, tempo.js, render.js, conferir.py, folha.js   (vindos do Quase Disse)
  voz.py                voz-guia exata (Piper) e alinhamento da gravação real
episodios/<ep>/         falas.json, textos.json, episodio.js, som_ep.js, ROTEIRO.md, FONTES.md, narracao/
testes/                 folhas de modelo, cenário, folha de quadros do episódio, teste de alinhamento
assets/fontes/          fontes OFL (com licenças)
saida/                  tudo que o render gera (fora do git; regenerável)
```

## Comandos

```bash
./preparar.sh                                            # uma vez por ambiente
.venv/bin/python motor/voz.py guia ep00-piloto           # voz-guia + tempos exatos
.venv/bin/python motor/voz.py alinhar ep00-piloto entrada/voz.m4a   # gravação do dono
node testes/folha_episodio.js ep00-piloto r1 0.3         # folha de quadros (segundos)
node motor/render.js ep00-piloto --versao v1 --escala 0.5   # prévia 540p (~40 s)
node motor/render.js ep00-piloto --versao v1             # 1080p (~1 min 45 s)
./produzir.sh ep01-acordar-5h entrada/cobaiavideo1.mp3 v7   # episódio 1 inteiro: alinhamento, folha, 1080p (~6 min), conferência
.venv/bin/python motor/conferir.py ep00-piloto v1 20.0   # loudness, celular, quadros do mp4
node testes/folha_cobaia.js                              # folha de modelo da Cobaia
.venv/bin/python testes/teste_alinhamento.py episodios/ep00-piloto/falas.json   # precisão do alinhamento
node testes/qa_quadros.js ep01-acordar-5h 0.125             # pedaços na borda, escrita cortada, texto sobreposto
node testes/amostras.js ep01-acordar-5h saida/testes/x.jpg 120 135 0.5 6 0.2   # quadros a cada 0,5 s de um trecho
.venv/bin/python testes/conferir_sincronia.py               # início marcado de cada palavra × início real da voz
.venv/bin/python motor/voz.py ancorar ep01-acordar-5h       # reancora as palavras nas pausas (sem rodar o Whisper)
```

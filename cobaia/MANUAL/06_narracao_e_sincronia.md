# 6 · Narração: gravação, alinhamento e tratamento da voz

A narração é do dono e manda no tempo do episódio. As ações acontecem nas palavras, e a duração de cada bloco sai da fala gravada.

## O que o dono entrega

- Um arquivo do celular. No episódio 1 foi `Cobaiavideo1.mp3`: 6 min 10 s, 44,1 kHz, 128 kb/s, 48 falas, com pausas de 1 a 2 s.
- Características medidas com `testes/analisar_voz.py`:
  - nível de −33,6 LUFS, muito baixo, que é normal no celular;
  - 89% das pausas são silêncio digital, porque o app corta o ruído;
  - relação fala/ruído de 39 dB, que é boa;
  - voz grave e encorpada (80 a 250 Hz dominam) e pouca energia em 2 a 5 kHz, que é a faixa de clareza.
- **As pausas longas que ele deixa ajudam.** "É melhor ter mais do que menos." Peça para manter 1 a 2 s entre falas.

## Pipeline de alinhamento (`motor/voz.py`)

```bash
.venv/bin/python motor/voz.py alinhar <ep> entrada/<arquivo>   # faz tudo
.venv/bin/python motor/voz.py ancorar <ep>                     # só reancora nas pausas (sem Whisper)
.venv/bin/python testes/conferir_sincronia.py                  # mede o erro
```

1. **Conversão** (`para_48k`): mono, 48 kHz, passa-altas de 70 Hz, compressor leve (−30 dB, 2,5:1) e loudnorm até ~−16 LUFS. Sai `narracao/voz48k.wav`, o arquivo da mixagem. O original nunca é alterado.
2. **Separar as falas** (`separar_falas_hibrido`, o padrão):
   - O Whisper transcreve o arquivo inteiro, e o texto é casado com o roteiro.
   - As fronteiras entre falas são escolhidas por programação dinâmica entre o ponto que o texto indica e os silêncios reais.
   - Alternativas: `VOZ_SEPARA=texto` para fala colada sem pausas (gravação antiga) e `VOZ_SEPARA=pausas` só para voz sintética.
   - **Não use só as pausas:** o dono faz pausas **dentro** das falas.
3. **Palavras dentro de cada fala:** o Whisper roda de novo só naquele trecho, com o texto como dica. As palavras são casadas com o roteiro (`casar`), e os números viram extenso antes da comparação. As palavras internas recebem +68 ms de correção, porque o Whisper marca cedo.
4. **Reancorar nas pausas internas** (`ancorar_nas_pausas`, desde a v6):
   - O Whisper erra até 0,45 s a primeira palavra depois de uma pausa, porque estica a palavra por cima do silêncio.
   - Cada trecho de voz da fala recebe um grupo contíguo de palavras (programação dinâmica com bônus para cortar na pontuação), e o grupo é esticado para caber no trecho.
5. **Saídas:**
   - `tempos.json`: `{ linhas: { L1: { ini, fim, palavras: [{ p, ini, fim }] } } }`;
   - `relatorio.txt`: o que foi ouvido por fala, a porcentagem reconhecida e a menor pausa entre falas.

### Leitura corrida (episódio 2)

No ep02 o dono leu mais rápido: a pausa mediana entre falas foi de 0,6 s (no ep01, 2,6 s).
- O método híbrido trocou fronteiras de lugar. Use `VOZ_SEPARA=texto`, que acertou todas as falas.
- O `voz.py` também prende a fronteira na voz real (`encostar_na_voz`) e usa pausa interna de 0,18 s (`VOZ_PAUSA` muda o valor).
- **Escolha do método:** rode o padrão. Se o `relatorio.txt` mostrar "fronteiras sem pausa clara" ou um "ouvido" com palavras da fala vizinha, rode de novo com `VOZ_SEPARA=texto` e compare com `conferir_sincronia.py`.
- **Depois do render**, transcreva o mix final (`testes/transcrever.py saida/<ep>/<ep>_vN.wav`) e compare com o roteiro. Isso acha palavra cortada na emenda e trecho que o dono disse diferente (ep02: "depois do café", na L26).

### Metas medidas no episódio 1

| Medida | Valor |
|---|---|
| Palavras reconhecidas | 534/536 (100%) |
| Erro médio do início das palavras depois de pausa | **30 ms** (antes da reancoragem: 92 ms) |
| Palavras com erro acima de 150 ms | 3, todas com respiração antes da palavra |

`testes/conferir_sincronia.py` compara o início marcado de cada palavra depois de pausa com a subida real de energia no áudio. Rode sempre depois de alinhar.

### Quando o dono fala diferente do roteiro

Leia o "ouvido" do `relatorio.txt`. Se for diferente do texto:

- **Diferença pequena e natural** (o dono confirmou "teve", falado rápido, na L48): ajuste o `falas.json` para o que foi dito. O `.srt` acompanha.
- **Trecho que ele cortou** (L31 perdeu ", o hormônio do sono,"): ajuste o texto e qualquer item de tela preso à palavra que sumiu. Na L31, o item ficou em `W('L31','melatonina') + 0.6`.
- **Erro de leitura** (L35, "de semana"): avise o dono. No episódio 1 ele regravou o arquivo inteiro.

`T.W(fala, palavra)` dá erro se a palavra não existir. Isso é bom: avisa na hora que uma ação ficou sem âncora.

## Tratamento da voz na mixagem (v7)

**Objetivo do dono:** mais clareza **sem mudar a voz**, a identidade ou o jeito de narrar. Por isso o tratamento é só uma equalização leve e controle de nível. Não usamos pitch, reverb, redutor de ruído (o app dele já faz isso) nem "voz de rádio".

Em `motor/render.js` (`VOZ_EQ`, que o episódio pode trocar com `E.vozEQ`):

```
highpass=f=80:p=2                       tira ronco e batida de mão no celular
equalizer=f=250:t=q:w=1:g=-2            tira um pouco do "abafado"
equalizer=f=3000:t=q:w=0.9:g=2          presença: a faixa em que a voz é entendida no celular
highshelf=f=8500:g=1                    um pouco de ar
deesser=i=0.15:m=0.5:f=0.5              segura os "s" que a presença poderia realçar
```

Depois vêm o compressor da mixagem (`som.comprimir(voz, −26 dB, 2,5:1)`) e o envio de sala de só **0,03**, para a narração ficar seca e perto (os efeitos usam de 0,08 a 0,58). Os filtros atrasam menos de 1 ms, então os tempos das palavras continuam valendo.

**Resultado medido:** a voz no celular simulado subiu de −15,3 para −14,5 dB, sem mudar o loudness total. A faixa de clareza (2 a 5 kHz) ganhou cerca de 3 dB.

**Para outro narrador ou gravação muito diferente:** rode `testes/analisar_voz.py` no arquivo e compare as bandas com as do episódio 1 (`entregas/ep01/ep01_v7_voz_diagnostico.txt`) antes de mudar a EQ.

## Voz-guia (antes da gravação)

`motor/voz.py guia <ep>` gera uma narração sintética (Piper, voz `pt_BR-faber-medium`) com o tempo exato de cada palavra. Serve para produzir e revisar o episódio inteiro antes de o dono gravar, como foi feito no piloto. Depois, `alinhar` com a gravação real recalcula tudo, e a animação acompanha sozinha.

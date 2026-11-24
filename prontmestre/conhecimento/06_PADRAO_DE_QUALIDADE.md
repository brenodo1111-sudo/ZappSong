# 6 · O padrão de qualidade (a régua é o episódio 2 v2)

O dono aprovou o episódio 2 v2 em 24/11/2026 como **uma das principais referências de qualidade** do canal. Este texto transforma essa aprovação em critérios que dá para medir. Todo episódio novo é comparado com estes números e com o próprio ep02, nos planos recorrentes.

O vídeo de referência está em `cobaia/entregas/ep02/`: a cópia 720p para assistir e as 7 partes 1080p no acervo (`acervo/ep02_v2_1080p/`).

## 1. Números de referência (medidos no ep02 v2)

| Área | Medida | ep02 v2 | Meta para episódios novos | Como medir |
|---|---|---|---|---|
| Duração | total | 4:56 (295,6 s) | sai do conteúdo (5 a 9 min é a faixa do formato) | `T.total` |
| Volume | loudness integrada no mp4 | −14,0 LUFS | −14,0 ± 0,3 | `motor/conferir.py` |
| Pico | pico real no mp4 | −1,9 dBTP | ≤ −1,5 dBTP | `motor/conferir.py` |
| Limitador | tempo ativo / maior redução | 0,4% / 3,6 dB | ≤ ~1% / < 5 dB | log do `render.js` |
| Voz | desvio de volume entre falas | σ 0,4 dB | ≤ 0,6 dB | `narracao/relatorio.txt` |
| Sincronia | erro médio do início das palavras depois de pausa | 8 ms (mediana 10 ms) | ≤ 30 ms; nenhuma acima de 150 ms | `testes/conferir_sincronia.py` |
| Texto | transcrição do mix contra o roteiro | 99,8% | ≥ 98%, e cada diferença explicada | `testes/transcrever.py` |
| Reconhecimento das falas | palavras do texto reconhecidas | 477/482 (99%) | ≥ 97% | `narracao/relatorio.txt` |
| Mãos | maior falta de alcance em qualquer quadro | 0,0 px | 0,0 px | `relatorio_vN.txt` |
| Quadros | avisos do QA | 1 (pote aparecendo durante a descida da câmera) | só objetos em movimento cruzando a borda | `testes/qa_quadros.js <ep> 0.125` |
| Efeitos sob a voz | detalhe / ação | detalhe ≤ −15 dB, ação ≤ −8 dB (banda do celular) | igual | `testes/medir_efeitos.py` |
| Arquivo | vídeo / áudio | H.264 1080p 24 qps ~11 Mbps / AAC 320k 48 kHz | igual | `ffprobe` |

## 2. O que o dono valorizou (as palavras dele)

- "a **integração** entre narração, animações, edição e efeitos sonoros";
- "melhorar a apresentação da minha voz **sem transformar minha voz em outra**";
- "qualidade e intenção em cada efeito, **não quantidade**";
- gráficos com enquadramento **estável e mais perto**, sem o zoom que aproxima e afasta;
- escrita à mão que pareça escrita, com som discreto;
- cada ação no instante da fala (o dia 12 e o dia 31).

## 3. Critérios por área

### Roteiro e ritmo
- A promessa em uma frase nos primeiros 8 s, e os primeiros 30 s funcionam sem ter visto outro episódio.
- Uma pergunta aberta nos primeiros 15 s, respondida mais adiante.
- A primeira gag antes de 25 s.
- Nenhum trecho com mais de ~30 s só de informação: uma reação da Cobaia no meio.
- A piada que repete e a virada são **novas** em relação aos episódios anteriores.
- Cada número é dito uma vez (`testes/repeticao.mjs`), e cada fato tem fonte em `FONTES.md`.

### Imagem e animação
- **Nenhum plano parado** por mais de ~2 s no habitat. **Nenhuma página** sem nada sendo desenhado por mais de ~5 s.
- **Câmera:** movimento lento e contínuo, preso a palavras. Nunca zoom forte. Páginas com câmera fixa.
- **Nada cortado** na borda: etiquetas e textos só entram inteiros, e o QA aponta o resto.
- **Rosto legível** quando a piada depende dele (z 1,45 ou mais).
- **Expressões e gestos** a partir da biblioteca (`atuacao.js`), com a reação de 0,2 a 0,3 s e o olhar para a câmera depois da gag.
- **Escrita** sempre nas linhas, letra por letra.
- **Mudança de dia ou de lugar = corte seco** na pausa da fala, e a ação acontece antes de a narração comentar.

### Voz
- O timbre do dono, sem pitch, reverb nem "voz de rádio"; correções de EQ de no máximo ~2,5 dB por banda, escolhidas medindo (`testes/analisar_voz.py`, `testes/eq_teste.py`).
- Respirações abaixadas, nunca apagadas. As pausas internas ficam como ele interpretou.
- Volume parecido entre falas, preservando a intenção (igualar 0,75, não 100%).

### Som
- Cada som tem função e um dono visível na cena (`saida/<ep>/planilha_som_vN.md` lista instante, origem e função).
- Camadas espaço / detalhe / ação / marca; duck de 4 dB sob a voz.
- O som de uma ação sai do mesmo instante (ou do mesmo plano) que a imagem.
- Silêncio antes do veredito (~0,6 s), tique só onde o tempo importa, e um fundo suave na tela final.

### Entrega
- Partes 1080p com menos de 95 MB, cortadas em troca de cena e sem recompressão; cópia 720p; `.srt`; `COMO_JUNTAR.md`; relatórios (conferência, sincronia, QA, efeitos contra voz, narração).
- A versão anterior sai da pasta de entrega (`git rm`).

## 4. Checklist antes de dizer "pronto"

1. `node testes/qa_quadros.js <ep> 0.125`: só avisos de objetos em movimento.
2. `node testes/folha_episodio.js <ep> vN`: olhar todas as folhas.
3. `.venv/bin/python testes/conferir_sincronia.py episodios/<ep>/narracao/tempos.json <ep>`: ≤ 30 ms.
4. `node motor/render.js <ep> --versao vN` e conferir no log: limitador ≤ ~1% e redução < 5 dB.
5. `.venv/bin/python motor/conferir.py <ep> vN`: −14 LUFS e ≤ −1,5 dBTP.
6. Partes de voz e de efeitos separadas + `testes/medir_efeitos.py`: nenhum `<<` sem justificativa.
7. `testes/transcrever.py` no wav final: diferenças explicadas.
8. `relatorio_vN.txt`: alcance 0,0 px.
9. **Comparação** com o ep02 (e com a versão anterior do mesmo episódio) nos planos recorrentes: habitat geral, páginas, tela final.
10. Assistir uma vez **sem som** (só imagem) e uma vez **só ouvindo**. Essa regra veio do Quase Disse: "Quero levar esse cuidado para o canal inteiro."

## 5. Consistência sem fórmula

O padrão de **acabamento** é fixo: sincronia, voz, mixagem, legibilidade, honestidade. O jeito de **contar** muda a cada episódio. Se o roteiro novo puder ser descrito como "o ep02 com outro tema", ele ainda não está pronto. Ver `05_EPISODIOS_E_EVOLUCAO.md`, última seção.

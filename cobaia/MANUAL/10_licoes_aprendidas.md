# 10 · Lições aprendidas: o que deu errado e como evitar

Cada linha tem o **sintoma** (o que se viu ou ouviu), a **causa**, a **correção** e a **regra** para não repetir. As datas e as medidas completas estão em `DECISOES.md`.

## Sincronia e narração

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| A sincronia piorava depois de ~2 min (v5, "a partir da meia-noite") | O alinhador só por texto, feito para fala colada, errava as fronteiras numa gravação com pausas longas | Separação **híbrida** (texto + silêncios por programação dinâmica) | Escolha o método pelo tipo de gravação; o padrão é o híbrido |
| Ação adiantada até 0,45 s depois de uma pausa dentro da fala | O Whisper estica a palavra por cima do silêncio | `ancorar_nas_pausas`: cada trecho de voz recebe o seu grupo de palavras | Sempre rode `conferir_sincronia.py` (meta: ~30 ms) |
| Separar só por pausas falhou | O dono faz pausas **dentro** das falas | Não usar `VOZ_SEPARA=pausas` com voz real | |
| Fronteiras trocadas de lugar no ep02 (L1/L2, L10/L11, L35 a L44) | Leitura corrida, com pausas de 0,25 a 0,6 s; o método híbrido conta com pausas longas | `VOZ_SEPARA=texto` + `encostar_na_voz` + pausa interna de 0,18 s | Ler o "ouvido" do relatório fala por fala; com pausas curtas, usar o método por texto |
| Despertador no nível da voz, embaixo da narração | Mesma força do alarme do ep01, que tocava sozinho | Campainha curta (0,55 s) a −23 dB | Som embaixo da voz fica pelo menos 6 dB abaixo dela, a menos que seja o impacto da cena |
| A gravação chegou a −37 LUFS | Gravador do celular | `para_48k(normalizar=True)`: compressor leve + loudnorm −16 | Normalize sempre a gravação real antes de mixar |
| Legenda diferente do que foi dito (L35, L48) | O dono leu diferente do roteiro | Ajustar o `falas.json` ao que foi dito, ou pedir regravação se for erro | Leia o "ouvido" do `relatorio.txt` fala por fala |
| Item de tela sem âncora depois de o dono cortar um trecho (L31) | A palavra-âncora sumiu | `T.W` dá erro; ancorar na palavra vizinha + deslocamento | Mantenha o erro de palavra inexistente (é um aviso útil) |

## Imagem: continuidade e enquadramento

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| "Pedacinho" da etiqueta ou da lista aparecendo na troca de cena (v5, 0:49) | O objeto era desenhado mesmo com a câmera mostrando só a borda dele | Etiquetas e rótulos só são desenhados inteiros (`etiquetaInteira`, `inteira`) + `qa_quadros.js` | Rode `qa_quadros.js` antes de todo render |
| Lasca da cama na borda, livro meio fora do quadro no chão | Enquadramento perto do limite do móvel | Câmera deslocada 50 a 90 px e livro mais alto | O QA aponta BORDA e PEDACINHO |
| Escrita fora das linhas do caderno, gráfico bagunçado (v5) | Posições escritas à mão, sem relação com a pauta | `caderno.js`: tudo em `linha(n)`, folha girando junto | Nunca posicione texto de prancheta fora de `Lh(n)` |
| Câmera cortando texto e folha deslocada para um lado (v6, fim do Harvard) | O limite da câmera prendia num lado quando a vista era mais larga que a área permitida | `encaixa()`: enquadra tudo o que já foi escrito; centraliza quando não cabe | O QA tem o tipo CORTADO |
| Barraca e fogueira quase saindo do caderno; "da noite" em cima das horas | Espaço mal dividido na página | Caixa explícita para figuras e rótulos em linhas diferentes | Cada item de página tem uma caixa; nada encosta na borda |
| Carimbo "Funciona" em cima de "Resultado:" e da receita | Posição fixa sem conferir a vizinhança | Carimbo abaixo do "Resultado:", receita na linha 14 | O QA tem o tipo SOBREPOSTO |
| Despertador "de fora" cortado na borda do raio X | A câmera aproximava e ele ficava pela metade | Some suave (alfa) quando a câmera volta ao peito | Objeto que sai do enquadramento some ou sai inteiro |

## Imagem: movimento e câmera

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| Cenas "paradonas" (v5: troca do banco, gráficos, Funciona, inscrição) | Câmera fixa e nada vivo na tela | Movimentos presos às palavras; mini-Cobaias nos gráficos | Nenhum plano sem movimento por mais de ~2 s |
| Gráficos "movimentados demais", "zooms muito fortes" (v6) | A correção de "parado" foi longe demais: zoom de 1,42 a 1,6 colado na caneta | zMax 1,28, `segue 0.6`, média de 1,6 s, deriva de ±1,2% | **Dinamismo = movimento lento e contínuo, não zoom forte** |
| Gráficos que davam vontade de sair do vídeo (v5) | Linhas sendo desenhadas sem nada vivo | Mini-Cobaias andando nas linhas, pontos deslizando, reação no fim | Todo gráfico tem um personagem ou objeto vivo dentro |

## Imagem: personagem

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| Cobaia vesga em três-quartos e perfil (v5) | Os olhos se deslocavam em linha reta com o giro | Cabeça **esférica** (`TH = vira*1,15`), olho de trás estreitando | Confira a folha de modelo depois de mexer no rig |
| Tela final pior na v6: orelha estranha, personagem "mais para o lado" | A esfera mexe o rosto mais que o modelo antigo com o mesmo `vira`, a orelha do giro foi para fora da cabeça e a sobrancelha passou por cima dela | Tela final com `vira 0.15` (o rosto volta ao lugar da v5); orelhas no modelo antigo até `vira` 0,45 | **Depois de mudar o rig, compare cada plano aprovado com a versão anterior** |
| Mão "aponta" parecendo o dedo do meio | Dedo vertical sozinho | Indicador horizontal, dedos dobrados, polegar por cima | Leia a silhueta da mão no tamanho real do vídeo |
| Abraço no travesseiro com defeito; capuz de cobertor estranho (v5) | Pose de contato complexa demais para o rig | Gesto simples (tranco) e capuz redesenhado em arco | Prefira gestos legíveis a contatos complicados |
| "Pulo no ar" cobrindo o nome na folha de modelo | Altura do quadro | Rótulo deslocado | |

## Composição

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| "PRÓXIMO EXPERIMENTO" pior sem a seta (v6) | Ao tirar a seta, o texto recentralizou e "flutuou" | O texto começa onde começava com a seta | Ao remover um elemento, refaça o equilíbrio da composição |

## Som

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| Volume "respirando" nas pausas (v3 a v6, ninguém percebeu) | O loudnorm "linear" passava sozinho para o modo dinâmico quando o pico estourava o teto | Ganho fixo + limitador a 192 kHz | O render mostra quanto o limitador trabalha |
| Carimbo e alarme esmagados 6 a 10 dB, abaixando a voz junto | Ganho alto demais desses eventos (+1 e −4 dB) | −5 e −9 dB | Limitador abaixo de 5 dB; baixe o evento, não esmague |
| Pico do mp4 acima de 0 dBTP (v3) e −0,5 dBTP (v7 antes do ajuste) | O AAC cria picos entre amostras | AAC 320k + limitador a 192 kHz, teto −2 dBFS | Meça o pico **no mp4**, não no wav |
| Chiado constante de caneta por baixo da voz (41 riscos) | Todo texto da prancheta tinha som, até rótulos de 0,2 s | Só traços visíveis com `d ≥ 0,5` | Som com função; "não quero efeitos para preencher" |
| Tique por cima da fogueira no acampamento inteiro | Leito de tempo onde o tempo não importava | Tique só no quarto e na manhã em que o despertador importa | Um leito por espaço |
| O fim parecia vazio ("silêncio desagradável") | Só o ambiente a −46 dB | `X.fimSuave` (acorde grave + ar) + eco da vinheta | |
| Glifos ✓ → ↑ viravam quadrado | A fonte Kalam não tem esses caracteres | Desenhar com traços | Teste todo caractere especial na fonte |

## Entrega e ambiente

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| O push recusa o vídeo master (>100 MB) e o upload de release falha | Limite do GitHub e bloqueio do ambiente | Partes sem recompressão nos cortes de cena + `COMO_JUNTAR.md` | Partes com menos de 95 MB |
| Arquivo único de 1,95 Mbps (v5) com perda de qualidade | Tentativa de caber em 100 MB | Abandonado: partes a 10 Mbps | |
| O render em segundo plano parou sozinho | O sandbox mata processos `nohup` | Render em primeiro plano com tempo limite longo | |
| Imagem nova dá ENOENT na leitura | Atraso de sincronização de arquivos | Esperar 3 a 5 s | |

## Roteiro

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| O roteiro v1 do ep02 repetia o ep01 passo a passo (dias piorando, "então eu mudei o protocolo", dias melhorando) | Copiar a estrutura que deu certo | v2: piada que repete própria ("Dia um. Dia um. Dia um."); segunda tentativa com falhas e continuação; quem decide é a Cobaia | **O formato fica, o jeito de contar muda.** Cada episódio tem a sua piada que repete e a sua virada. Foi o que derrubou o vídeo 05 do Bovonel ("muito repetitivo") |
| O ep02 v1 começava com "No último experimento..." | Escrever pensando em quem viu o episódio anterior | Começar direto na promessa; a ligação com o episódio anterior fica só na imagem ou numa piada que funciona sozinha | **Os primeiros 30 s funcionam para quem nunca viu o canal.** O YouTube recomenda cada vídeo sozinho; o gancho para o próximo fica no fim |

## Episódio 2 v2

| Sintoma | Causa | Correção | Regra |
|---|---|---|---|
| Zoom que aproxima, afasta e volta a aproximar nos gráficos | A câmera do caderno seguia a caneta | Câmera fixa por página (`camFixa`) | Página estável; a informação conduz o olhar |
| Escrita que não parecia escrita, com som alto e artificial | Cortina reta em velocidade constante; som de ruído filtrado perto do nível da voz | `motor/escrita.js` + `X.atrito` na mesma curva, −31 dB | Imagem e som da mesma ação saem do mesmo plano de tempo |
| Traços de giz em cima do calendário (parte 4) | Posição pensada para um calendário só; no "três vezes" eram três empilhados | Contagem à esquerda dos calendários | Conferir cada elemento no plano mais cheio em que ele aparece |
| Dia 12 sem a fala e troca para o dia 31 no meio do plano (parte 5) | A etiqueta mudava sem corte e a ação vinha depois da fala | Dois planos com corte na pausa da fala; a ação acontece antes de a narração comentar | Mudança de dia = corte; a narração comenta o que já se viu |
| Efeitos no nível da voz quando tocam juntos | Níveis pensados para efeitos sozinhos | Duck automático + `medir_efeitos.py` | Medir efeito contra voz com as partes separadas |
| Gráfico vazio ~17 s | A narração apresenta o estudo antes dos dados | Página de apresentação do estudo | Nunca mais de ~5 s de página parada sem nada sendo desenhado |
| "Ou dez" virou "old days" e "Dia um" virou "tchau" no reconhecedor | Falas curtas e cansadas, sem contexto | Reconferir em contexto com `large-v3-turbo` | Não declarar erro de fala sem a segunda conferência |

## Processo

- **Seguir uma sugestão ao pé da letra pode estragar o que funcionava.** Foi o caso de "mais dinamismo" virar zoom forte. O dono pediu, em 22/11/2026, que a Kiro **analise e proponha a melhor solução**, mesmo que seja diferente da sugestão, e explique quando um pedido prejudicaria o ritmo, a estética, a sincronia ou a identidade. Ver `12_trabalhar_com_o_dono.md`.
- **Comparar versões quadro a quadro** (`git worktree` da versão anterior + `amostras.js` nos mesmos instantes) achou a causa exata da piora da tela final em minutos.
- **Medir antes de afirmar:** os problemas de som da v3 à v6 (modo dinâmico, efeitos de preenchimento) só apareceram quando a mixagem foi medida, porque não eram fáceis de perceber de ouvido.

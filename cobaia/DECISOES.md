# Decisões e aprendizados · Cobaia Profissional

Registro com data. A mais nova vale. Rótulos: **[TESTADO]** = medido no arquivo final; **[DECIDIDO]** = escolha da direção (Kiro, por delegação do dono); **[DONO]** = frase do dono; **[PENDENTE]**.

## 20/11/2026 · início

- **[DONO]** "Agora quero que você assuma a direção criativa, estratégica e técnica deste projeto." / "Só preciso que você converse comigo antes de mudanças irreversíveis, gastos adicionais, exclusão de materiais importantes ou alterações que dependam de uma escolha pessoal minha." / "Minha participação será fornecer a narração quando você precisar da minha voz e avaliar os resultados criativos."
- **[DECIDIDO]** Direção: **Cobaia Profissional** (bíblia em `BIBLIA.md`). Mantive o núcleo da proposta "A Cobaia" do pacote anterior e corrigi três fraquezas que encontrei no diagnóstico:
  1. **Honestidade.** Títulos nunca dizem "testei de verdade"; o veredito vem do estudo citado.
  2. **Nome buscável.** "Cobaia" sozinho já é usado por vários canais (@cobaia e @acobaia existem). "Cobaia Profissional" estava livre.
  3. **O narrador é personagem**, com uma mão física no mundo (a luva). Assim a voz do dono participa da ação, não só explica.
- **[DECIDIDO]** Trabalho na pasta nova `cobaia/`, na branch `canal-cobaia`. Nada dos materiais originais foi movido ou alterado. O motor do Quase Disse foi copiado; o original segue intacto em `quase-disse/`.
- **[DECIDIDO]** O piloto usa a voz-guia Piper `pt_BR-faber-medium` só para medir tempos. Licença conforme o cartão do modelo: dados CC0, ajuste fino a partir do modelo base `hifi_tts_92`. Não é para publicar; a narração final é a do dono.
- **[DECIDIDO]** Nenhum som, imagem ou fonte do pacote de edição foi usado: as licenças não estão verificadas. Todo som do piloto é sintetizado em código. Fontes: só as OFL de `assets/fontes` (Archivo Black e Kalam no piloto).

## Ferramentas novas ou corrigidas (todas [TESTADO] em 20/11/2026)

| O quê | Arquivo | Resultado medido |
|---|---|---|
| Protagonista com rig: vira de frente a perfil (contínuo), costas, estica e achata preservando a área, braço de tamanho fixo (IK), topete com mola | `motor/cobaia.js` | Folha de modelo `entregas/cobaia_folha_de_modelo.png`; alcance de 0,0 px nos contatos do piloto |
| Biblioteca de atuação: 12 expressões, gestos com antecipação (pulo, susto, nega, sim, tranco, cochilo, espreguiça, olhar para a câmera), piscar automático fora das reações, linha do tempo por personagem | `motor/atuacao.js` | O piloto inteiro foi atuado com ela (sem pose escrita à mão quadro a quadro) |
| Câmera do Bovonel portada: quadros-chave com deriva + câmera viva (respiração e tremida em impactos) + camadas com paralaxe | `motor/camera.js` | Usada em todos os planos do piloto |
| Luz, vinheta e grão saíram de dentro dos episódios | `motor/luz.js` | — |
| Cinemática inversa saiu dos episódios; o relatório de alcance só conta mãos que tocam algo (`gesto` + `contatoMao`) | `motor/ik.js` | Antes, gestos livres (braços para cima no susto) apareciam como falta de 46 px |
| Fala escrita generalizada: peças que aparecem, tremem, caem com g = 3000 px/s², quicam e assentam; um contato por peça | `motor/letras.js` | Contatos usados pelo som; o espaço não é peça |
| Habitat (cenário fixo) com fundo e chão em cache | `motor/habitat.js` | 1080p em 1 min 43 s para 88 s de vídeo |
| Kit do experimento: luva, despertador, livro, celular, etiqueta, escrita à mão, prancheta, carimbo | `motor/kit.js` | — |
| **Voz-guia com tempos exatos** pelos fonemas do Piper (sem Whisper) | `motor/voz.py guia` | Antes, o Whisper fazia a fala L8 do piloto começar 0,5 s antes do fim da L7 |
| **Alinhamento de gravação reescrito**: separa as falas pelos silêncios (programação dinâmica), roda o Whisper dentro de cada fala com o texto como dica e escreve números por extenso ("2003" → "dois mil e três") | `motor/voz.py alinhar`, `testes/teste_alinhamento.py` | Ver a tabela abaixo |
| `requirements.txt` com versões fixas e `piper-tts[alignment]` (faltava; o teste de alinhamento do Quase Disse quebrava sem ele) | `requirements.txt`, `preparar.sh` | — |

### Alinhamento: antes e depois (voz sintética, 3 vozes/ritmos, AAC 96k)

Erro médio por palavra contra a referência exata do Piper. Antes = motor do Quase Disse (medido no diagnóstico). Depois = motor novo.

| Texto | Antes | Depois | Pior palavra, depois |
|---|---|---|---|
| ep02 do Quase Disse | 61–69 ms | **36–54 ms** | 100–259 ms (antes 300–430) |
| ep01 do Quase Disse | 44–54 ms | **38–48 ms** | 138–252 ms |
| prova-bolo-3 (onde a correção foi calibrada) | 28–42 ms | 31–45 ms | 75–179 ms |
| Piloto (com números) | — | **45–51 ms** | 159–185 ms |

A correção de +68 ms continua a melhor: testei 40 e 90 ms e as duas pioraram. **[PENDENTE]** Calibrar com a voz real do dono.

## Aprendizados de produção do piloto

- **Pessoas pequenas no geral não atuam.** Com a Cobaia a 340 px de altura, a expressão não se lê. Regra: aproximar a câmera (z de 1,45 a 1,6) sempre que a gag depende do rosto.
- **Letras de dias anteriores poluem o quadro.** Cada dia começa com o habitat limpo; só as letras do último dia ficam (na cabeça dela, acompanhando o balanço do corpo).
- **Texto atrás de objeto não se lê.** O bebedouro foi para x = 1755 para a fala escrita do dia 1 caber à direita da Cobaia.
- **Mixagem:** baques com só grave somem no celular (carimbo −6,9 dB, pés −17 dB relativos à voz). Com corpo entre 300 e 900 Hz: carimbo −0,1 dB e pés −8 dB. As letras baixaram 4 dB para não competir com a voz.
- **Plano contínuo entre blocos:** a câmera usa o início do plano (`ini`), não do bloco. Senão a deriva recomeça e o quadro dá um pulo no meio da cena.
- **Tamanho:** o master 1080p tem 10 Mbps (116 MB em 88 s; o grão encarece). No repositório vai uma cópia em 720p, CRF 25 (7 MB). O master pode ser refeito a qualquer momento com `node motor/render.js ep00-piloto --versao v1`.

## Pendências

| # | Pendência | Quem |
|---|---|---|
| 1 | Avaliar o piloto: o humor funciona? O ritmo? A Cobaia é carismática? | Dono |
| 2 | Gravar a narração do piloto (`GRAVACAO.md`) | Dono |
| 3 | Criar a conta do canal "Cobaia Profissional" (@cobaiaprofissional) | Dono |
| 4 | Recalibrar o alinhamento com a voz real | Kiro, depois do 2 |
| 5 | Episódio 1 completo (cronotipo, tentativa certa, veredito) | Kiro |
| 6 | Conferência de texto (portar `qa.mjs` do Bovonel) e de ritmo | Kiro |
| 7 | Andar com passos (a Cobaia ainda não anda; nos dias ela já aparece no lugar) | Kiro |
| 8 | Thumbnail do episódio 1 (plano planejado, rosto grande, 3 palavras) | Kiro |
| 9 | Triagem de licenças do pacote de edição (pode liberar efeitos sonoros reais) | Kiro |

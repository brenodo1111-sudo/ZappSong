# 9 · Publicação no YouTube e identidade do canal

## Configuração do canal (uma vez)

Passo a passo completo em `cobaia/canal/CANAL.md`:

- nome e @;
- foto de perfil 800×800, banner 2560×1440 e marca-d'água 300×300 (no fim do vídeo);
- descrição, palavras-chave, país e público ("não é para crianças").

Todas as artes saem de `node canal/gerar.js`, que usa o mesmo desenho dos vídeos e confere as medidas exigidas pelo YouTube. As prévias ficam em `canal/previa/`.

## Pacote de publicação de cada episódio (`episodios/<ep>/PUBLICACAO.md`)

Modelo: `episodios/ep02-21-dias/PUBLICACAO.md` (o mais novo). Ponha cada texto para copiar (descrição, tags, comentário) num bloco de código ```` ```text ````: no GitHub aparece um botão de copiar, e o dono não precisa selecionar o texto na mão.

1. **Arquivo para subir**, com o caminho e como juntar as partes.
2. **Título** com a busca principal no começo, até ~60 caracteres. Inclua de 3 a 4 reservas para teste. Nunca use "testei de verdade" nem "provado".
3. **Thumbnails:** um gerador por episódio, `canal/thumbs_epNN.js`. Modelos: `canal/thumbs_ep01.js` e `canal/thumbs_ep02.js`.
   - **Faça as thumbnails só com o vídeo pronto**, com o desenho final e cenas que existem no vídeo. As de 20/11 do episódio 1 foram feitas antes e precisaram ser refeitas.
   - 3 opções **bem diferentes entre si** (A, B, C), em 3840×2160, com menos de 2 MB cada. O teste A/B não acha vencedor quando as opções se parecem.
   - Cada opção usa uma ideia diferente do episódio. No ep01: a piada ("TÔ ÓTIMO" + 5H), a curiosidade (carimbo "FUNCIONA, MAS...") e a identificação com o público ("MODELO: CORUJA" + "E VOCÊ?"). Também variam o fundo: escuro, claro e azul. No ep02: a piada que repete ("DIA 1 / DE NOVO", fundo do habitat), a resposta (carimbo "MITO" no calendário, fundo de lousa escura) e a curiosidade ("21 DIAS?" + flecha até o curativo no nariz, fundo de papel claro).
   - Monte a cena à mão com as peças do motor (não tire um quadro do vídeo): na thumbnail o rosto precisa ser maior e a expressão mais forte que no vídeo. Tudo o que aparece precisa existir no vídeo.
   - Rosto grande, no máximo 3 palavras, legível a 168×94 e nada no canto inferior direito (onde fica a duração).
   - O gerador também faz as prévias do feed do celular (modo escuro e claro, com título) e dos tamanhos reais, em `canal/previa/`. Confira sempre.
   - **Títulos para o teste A/B:** 3 títulos, cada um combinando com uma thumbnail. Todos começam pela busca principal. Teste "Título e miniatura" juntos, no Studio pelo computador, com a combinação principal enviada **primeiro** (ela vale se não houver vencedor). O recurso exige os "recursos avançados" do canal ativados.
4. **Descrição:**
   - gancho de 2 linhas, o que o episódio responde e o veredito;
   - uma pergunta para os comentários;
   - **fontes com link** (do `FONTES.md`);
   - aviso: "gráficos simplificados; a Cobaia é desenho e o experimento é encenação; não substitui orientação médica";
   - capítulos e hashtags.
5. **Capítulos:** saem dos blocos. **Recalcule sempre que a narração mudar:**
   ```bash
   node -e "const E=require('./episodios/<ep>/episodio.js');const {montarTempo}=require('./motor/tempo');
   const T=montarTempo(E.blocos,require('./episodios/<ep>/narracao/tempos.json'));
   for(const id of [/* ids dos blocos que abrem cada capítulo, ex. no ep02: */ 'abre','protocolo','dia1','um1','pergunta','londres','revisao','jeito','doze','veredito','banho','final'])
   console.log(id, Math.floor(T.B(id).ini/60)+':'+String(Math.floor(T.B(id).ini%60)).padStart(2,'0'))"
   ```
   O primeiro capítulo é sempre 0:00, e o YouTube exige no mínimo 3 capítulos de pelo menos 10 s.
6. **Tags:** até 500 caracteres, com o tema e as variações de busca.
7. **Comentário fixado:** uma piada de continuação ("Atualização do laboratório: ...") e uma pergunta sobre o próximo tema.
8. **Configurações:**

   | Item | Valor |
   |---|---|
   | Público | não é para crianças |
   | Uso de IA (antes "Conteúdo alterado ou sintético") | **Não** (animação não realista; a voz é do dono, gravada ou clonada por ele mesmo, e o YouTube dispensa a declaração para "clonar a própria voz para narração") |
   | Categoria | Educação |
   | Idioma | Português (Brasil) |
   | Legendas | `.srt`, "Com sincronização" |

9. **Tela final:** os últimos 12 s. Use o modelo "1 vídeo + inscrever", com os elementos na metade **direita**, abaixo de "PRÓXIMO EXPERIMENTO". Anote no pacote os segundos exatos (episódio 1: de 5:51 a 6:03; episódio 2: de 4:43 a 4:56). O elemento de vídeo aponta para o episódio anterior até o próximo sair. Quando um episódio novo é publicado, troque a tela final do anterior para apontar para ele.

## Depois de publicar

Registre em `DECISOES.md`:

- data, link e título escolhido;
- retenção aos 30 s e média, CTR das thumbnails A, B e C, e de onde veio o público;
- o que os comentários pediram.

Esses números orientam o próximo tema e a duração. O episódio 1 ainda não tinha sido publicado em 22/11/2026.

# 9 · Publicação no YouTube e identidade do canal

## Configuração do canal (uma vez)

Passo a passo completo em `cobaia/canal/CANAL.md`:

- nome e @;
- foto de perfil 800×800, banner 2560×1440 e marca-d'água 300×300 (no fim do vídeo);
- descrição, palavras-chave, país e público ("não é para crianças").

Todas as artes saem de `node canal/gerar.js`, que usa o mesmo desenho dos vídeos e confere as medidas exigidas pelo YouTube. As prévias ficam em `canal/previa/`.

## Pacote de publicação de cada episódio (`episodios/<ep>/PUBLICACAO.md`)

Modelo: `episodios/ep01-acordar-5h/PUBLICACAO.md`.

1. **Arquivo para subir**, com o caminho e como juntar as partes.
2. **Título** com a busca principal no começo, até ~60 caracteres. Inclua de 3 a 4 reservas para teste. Nunca use "testei de verdade" nem "provado".
3. **Thumbnail:**
   - 3 opções (A, B, C) em 3840×2160 com menos de 2 MB, para o "Testar e comparar" do Studio;
   - conferidas no tamanho do feed (168×94);
   - rosto grande da Cobaia, até 3 palavras e a piada legível sem o título.
   - Elas são geradas em `canal/gerar.js`.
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
   for(const id of ['abre','protocolo','dia1','estudo','parte2','dentro','celular','mudei','pergunta','proximo','final'])
   console.log(id, Math.floor(T.B(id).ini/60)+':'+String(Math.floor(T.B(id).ini%60)).padStart(2,'0'))"
   ```
   O primeiro capítulo é sempre 0:00, e o YouTube exige no mínimo 3 capítulos de pelo menos 10 s.
6. **Tags:** até 500 caracteres, com o tema e as variações de busca.
7. **Comentário fixado:** uma piada de continuação ("Atualização do laboratório: ...") e uma pergunta sobre o próximo tema.
8. **Configurações:**

   | Item | Valor |
   |---|---|
   | Público | não é para crianças |
   | Conteúdo alterado/sintético | **Não** (animação, voz real) |
   | Categoria | Educação |
   | Idioma | Português (Brasil) |
   | Legendas | `.srt`, "Com sincronização" |

9. **Tela final:** os últimos 12 s. Use o modelo "1 vídeo + inscrever", com os elementos na metade **direita**, abaixo de "PRÓXIMO EXPERIMENTO". Anote no pacote os segundos exatos (no episódio 1: de 5:51 a 6:03).

## Depois de publicar

Registre em `DECISOES.md`:

- data, link e título escolhido;
- retenção aos 30 s e média, CTR das thumbnails A, B e C, e de onde veio o público;
- o que os comentários pediram.

Esses números orientam o próximo tema e a duração. O episódio 1 ainda não tinha sido publicado em 22/11/2026.

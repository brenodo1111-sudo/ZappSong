# Episódio 2 · pacote de publicação (v2)

Feito em 24/11/2026 para o vídeo final (v2): thumbnails, títulos para o teste A/B, descrição, capítulos, tags e configurações. Os textos para copiar estão em caixas cinza. No GitHub, cada caixa tem um botão de copiar no canto direito.

**Estado:** pronto para publicar. O vídeo tem 4 min 56 s, 1920×1080 e 24 qps, com a sua narração nova (as 49 falas da pasta `Cobaia video 02`).

**Arquivo para subir:** 7 partes em alta qualidade em `cobaia/entregas/ep02/` (`ep02_v2_1080p_parte-01.mp4` a `parte-07.mp4`, −14,0 LUFS). Junte as partes em ordem antes de subir, seguindo `cobaia/entregas/ep02/COMO_JUNTAR.md`. As legendas estão em `cobaia/entregas/ep02/ep02_legendas.srt`.

---

## 1. Thumbnails

| Opção | Arquivo | A ideia | Por que funciona |
|---|---|---|---|
| **A** (principal) | `canal/ep02_thumb_A_3840x2160.jpg` | **"DIA 1 / DE NOVO"**: a Cobaia acabada riscando o dia 1 outra vez, com as 11 marcas no vidro e a pilha de calendários amassados. | É a piada que repete no vídeo. Quem já recomeçou uma meta na segunda-feira se reconhece. |
| **B** | `canal/ep02_thumb_B_3840x2160.jpg` | O calendário de **21 DIAS** nas mãos dela, com o carimbo vermelho **MITO** por cima, e ela assustada. | Dá a resposta e faz a pergunta "então quanto é?". O fundo escuro se destaca no feed claro. |
| **C** | `canal/ep02_thumb_C_3840x2160.jpg` | **"21 DIAS?"** e uma flecha vermelha até o curativo no nariz da Cobaia, na ficha do cirurgião de 1960. | Curiosidade: o que um nariz tem a ver com hábito? O fundo de papel claro se destaca no feed escuro. |

- **Formato:** 3840×2160, de 345 a 450 KB cada (o limite é 2 MB pelo celular).
- **Feitas para o feed:** no máximo 3 palavras, rosto grande, legíveis a 168×94 (barra lateral do celular) e nada importante no canto inferior direito, onde o YouTube põe a duração "4:56".
- **Como ficam no YouTube** (simulação, os números de visualização são de mentira):
  - `canal/previa/ep02_thumbs_feed_celular_escuro.jpg` e `ep02_thumbs_feed_celular_claro.jpg`;
  - `canal/previa/ep02_thumbs_no_feed.jpg`: os tamanhos reais.
- Tudo o que aparece nelas existe no vídeo: o calendário, as marcas, a pilha, o carimbo, a ficha e os narizes. O curativo no rosto da Cobaia é a única licença: no vídeo o curativo está no desenho do nariz da ficha.
- **Refazer:** `node canal/thumbs_ep02.js`.

## 2. Título

**Principal:** **21 dias para criar um hábito? A ciência diz outra coisa** (55 caracteres)

A busca "21 dias para criar um hábito" fica no começo. O título não entrega o número, que é o motivo para assistir.

### Teste A/B (título + thumbnail juntos)

| Combinação | Thumbnail | Título | Caracteres |
|---|---|---|---|
| 1 (principal) | A | 21 dias para criar um hábito? A ciência diz outra coisa | 55 |
| 2 | B | 21 dias para criar um hábito é mito. Quanto tempo leva de verdade? | 66 |
| 3 | C | A regra dos 21 dias para criar hábito veio de um cirurgião plástico | 67 |

Os três são honestos com o vídeo: o número 21 não veio de um estudo sobre hábito (veio do livro de um cirurgião plástico, de 1960), e o estudo de 2010 achou uns 66 dias, com muita variação.

**Como fazer** (igual ao episódio 1):
1. Publique com a combinação 1.
2. No YouTube Studio **pelo computador**, abra o vídeo e clique em **Teste A/B**, na caixa do título ou da miniatura.
3. Escolha **Título e miniatura** e envie as combinações 2 e 3.

Se a opção "Teste A/B" não aparecer, use só a combinação 1 e me mande a taxa de cliques depois de uns 3 dias.

## 3. Descrição

```text
A Cobaia leu que 21 dias bastam para criar qualquer hábito. Então ela escolheu dez. E recomeçou do dia um onze vezes.

Neste experimento:
• quem inventou a regra dos 21 dias (e o que um nariz novo tem a ver com isso)
• o que aconteceu quando pesquisadores de Londres acompanharam 96 pessoas por 12 semanas
• por que beber água vira hábito antes de fazer exercício
• o que acontece quando você esquece um dia
• e o veredito do carimbo: MITO

Qual hábito você já recomeçou do dia um mais vezes? Conta aqui embaixo.

📚 Fontes
• Maltz (1960), Psycho-Cybernetics, prefácio: a origem do "no mínimo uns 21 dias" (pacientes de cirurgia plástica se acostumando com o rosto novo).
• Gardner e Meisel (2012), University College London: como o mito dos 21 dias surgiu. https://blogs.ucl.ac.uk/bsh/2012/06/29/busting-the-21-days-habit-formation-myth/
• Lally et al. (2010), European Journal of Social Psychology: 96 pessoas, 12 semanas, de 18 a 254 dias. https://doi.org/10.1002/ejsp.674
• Singh et al. (2024), Healthcare: revisão de 20 estudos com 2.601 pessoas. https://pubmed.ncbi.nlm.nih.gov/39685110/
• Gardner, Lally e Wardle (2012), British Journal of General Practice: como transformar uma ação em hábito. https://pubmed.ncbi.nlm.nih.gov/23211256/

Os gráficos do vídeo são simplificados. A Cobaia é um desenho, e o experimento dela é encenação; os resultados vêm dos estudos acima. Os "66 dias" são a mediana do estudo de 2010, e o "automático" era a própria pessoa que respondia.

⏱️ Capítulos
0:00 Dizem que são 21 dias
0:35 Experimento nº 02
0:48 Os primeiros dias
1:06 Dia um. Dia um. Dia um.
1:34 De onde veio o 21?
2:06 O estudo de Londres
3:03 A revisão de 2024
3:18 Do jeito do estudo
3:34 A segunda tentativa
3:56 Veredito
4:22 Próximo experimento

Eu testo. Você decide.

#habitos #21dias #produtividade
```

**Sobre a descrição:**
- As 2 primeiras linhas aparecem antes do "mais" e servem de gancho.
- Conferi os links em 24/11/2026. O da UCL e os dois do PubMed abrem o estudo certo. O link `doi.org` leva à página oficial da revista (Wiley). Se você abrir pelo celular, talvez ela peça para confirmar que não é robô.
- O livro de 1960 não tem link porque não existe uma cópia oficial gratuita. A citação dele está no texto da UCL.
- Os capítulos foram medidos no vídeo final v2 e começam em 0:00, como o YouTube exige. Cada um tem mais de 10 s.

## 4. Tags (Studio → Mostrar mais → Tags; 353 de 500 caracteres)

```text
21 dias para criar um hábito, regra dos 21 dias, quanto tempo leva para criar um hábito, como criar um hábito, hábitos, criar hábitos, 66 dias, formação de hábitos, hábito automático, disciplina, rotina, produtividade, desenvolvimento pessoal, autoajuda, psicologia, mito ou verdade, ciência, resoluções de ano novo, metas, animação, cobaia profissional
```

## 5. Comentário fixado

```text
Atualização do laboratório: a Cobaia está no dia 90 da água e continua sem lembrar de ter bebido nenhum copo. Agora ela está de toalha, esperando o banho gelado. Qual hábito você já recomeçou do dia um mais vezes?
```

## 6. Configurações do envio (YouTube Studio)

| Campo | Valor |
|---|---|
| Público | Não é conteúdo para crianças |
| Restrição de idade | Não |
| Uso de IA (antes: "Conteúdo alterado ou sintético") | **Não.** A narração é a sua própria voz clonada, e o YouTube põe "clonar a própria voz para fazer narração" na lista do que **não** precisa ser declarado. A animação também não é realista. ([Ajuda do YouTube](https://support.google.com/youtube/answer/14328491?hl=pt-BR), conferida em 24/11/2026) |
| Categoria | Educação |
| Idioma do vídeo e do título | Português (Brasil) |
| Legendas | Subir o `ep02_legendas.srt` (Legendas → Adicionar → Enviar arquivo → "Com sincronização") |
| Licença | Licença padrão do YouTube |
| Tela final | Os últimos 12 s (de **4:43 a 4:56**) são a mesma tela final do episódio 1: fundo azul, logo à esquerda e a Cobaia acenando. Use o modelo "1 vídeo + inscrever", com os dois elementos na metade **direita**, abaixo de "PRÓXIMO EXPERIMENTO". No elemento de vídeo, escolha **Vídeo específico → episódio 1**. Quando o episódio 3 sair, troque por ele. |
| Cards | Nenhum |
| Marca-d'água | Já configurada no canal (fim do vídeo) |

**No episódio 1, depois de publicar este:** abra a tela final do episódio 1 e troque o elemento de vídeo de "Melhor para o espectador" para **Vídeo específico → episódio 2**. Assim quem termina um vídeo cai no outro.

## 7. Melhor horário para publicar

Use o mesmo horário do episódio 1 (18h30, horário de Brasília) num dia de semana, para o público se acostumar. Se o Studio já mostrar "Público → Quando seus espectadores estão no YouTube", siga o Studio. Depois de 48 h, me mande a retenção aos 30 s e a taxa de cliques dos **dois** episódios. Com eles eu comparo as duas aberturas e as thumbnails e uso no episódio 3.

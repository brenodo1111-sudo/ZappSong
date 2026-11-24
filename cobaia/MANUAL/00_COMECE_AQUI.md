# Manual do canal Cobaia Profissional · comece aqui

Este manual existe para que **qualquer pessoa ou outra instância da Kiro, sem conhecer nada do projeto**, consiga entender o canal e continuar a produção com a mesma identidade e qualidade, sem depender de nenhuma conversa antiga.

Ele explica **como reproduzir tudo**: as ferramentas, os passos, as configurações, as decisões e os erros que já aconteceram. Leia na ordem na primeira vez. Depois, use como consulta.

Criado em 22/11/2026, ao fechar o episódio 1 (versão final v7).

---

## 1. O projeto em 30 segundos

- **O canal:** "Cobaia Profissional", no YouTube, em português do Brasil. Uma cobaia de laboratório testa conselhos famosos de autoajuda. O narrador, chamado Pesquisador, explica a ciência, e um carimbo dá o veredito: FUNCIONA, FUNCIONA MAS... ou MITO.
- **Como é feito:** **tudo é desenhado, animado, sonorizado e renderizado por código** (Node.js + canvas, Python para a voz, ffmpeg). Não existe editor de vídeo, arquivo de projeto de After Effects nem banco de imagens. Os desenhos são funções, e os sons são sintetizados.
- **Quem faz o quê:**
  - **O dono** (Kerley): grava a narração com o celular, assiste, dá retorno de espectador e publica. Ele **não programa**.
  - **A Kiro**: faz o resto (roteiro, pesquisa, animação, som, render, conferência, entrega e pacote de publicação), por delegação explícita do dono.
- **Estado em 24/11/2026:** o episódio 1 ("Acordar às 5 da manhã", 6:03) foi agendado para publicação em 22/11. O episódio 2 ("21 dias para criar um hábito", 4:56, MITO) foi **aprovado pelo dono** e é a referência de qualidade do canal; o pacote de publicação dele está em `episodios/ep02-21-dias/PUBLICACAO.md`. O próximo tema anunciado é "banho gelado" (fim do episódio 2). O Arquivo Mestre de recuperação está em `prontmestre/`.

## 2. Onde está cada coisa

Repositório: `github.com/Kerleyteodoro/Canal-novo`.

| Caminho | O que é |
|---|---|
| `cobaia/` | **O canal inteiro.** Motor, episódios, artes, entregas e documentação. É autossuficiente. |
| `cobaia/MANUAL/` | Este manual: como reproduzir e continuar. |
| `cobaia/BIBLIA.md` | Identidade do canal (conceito, personagens, mundo, estrutura, regras de humor e honestidade). Fonte de verdade da identidade. |
| `cobaia/DECISOES.md` | Diário com data: o que foi decidido, testado e medido, e o que ficou pendente. |
| `cobaia/motor/` | O motor compartilhado por todos os episódios. |
| `cobaia/episodios/<ep>/` | Cada episódio: roteiro, falas, textos da tela, código das cenas e do som, narração alinhada, publicação. |
| `cobaia/canal/` | Artes do YouTube (perfil, banner, marca-d'água, thumbnails) e o passo a passo `CANAL.md`. |
| `cobaia/entregas/` | O que foi entregue ao dono (vídeos, legendas, relatórios). |
| `cobaia/testes/` | Ferramentas de conferência (folhas de quadros, QA automático, sincronia, diagnóstico de voz). |
| Raiz do repositório (pastas `1/` a `7/`, `quase-disse/`, `referencia-bovonel/` e muitos sons e imagens soltos) | **Materiais originais do dono.** Só servem de referência. **Nunca altere nem apague.** Ver `11_referencias_e_materiais.md`. |
| `.kiro/steering/canal-cobaia.md` | Regras que a Kiro carrega sozinha ao abrir o repositório. |
| `prontmestre/` (raiz do repositório) | **Arquivo Mestre de recuperação** (24/11/2026): conhecimento do canal em texto e pacotes `.zip` numerados (até 20 MB e 70 arquivos cada) para o dono guardar no computador e reconstruir tudo sem a conta da Kiro. Começa por `prontmestre/LEIA_PRIMEIRO.md`. |

> **Branch:** desde 22/11/2026, o canal está na `main` (pull request #1 juntado com autorização do dono). Basta `git clone https://github.com/Kerleyteodoro/Canal-novo.git`. Trabalho novo começa numa branch nova a partir da `main` e volta por pull request.

## 3. Ordem de leitura

1. `01_identidade_e_formato.md`: o que o canal é e o que nunca pode mudar.
2. `02_ambiente.md`: como montar as ferramentas do zero (um comando).
3. `03_fluxo_de_um_episodio.md`: o passo a passo do tema até a publicação.
4. `04_motor.md`: como o código é organizado, e as funções de desenho, tempo, câmera e som.
5. `05_animacao_e_camera.md`: a linguagem visual em números (expressões, gestos, câmera, caderno, transições).
6. `06_narracao_e_sincronia.md`: gravação, alinhamento palavra por palavra e tratamento da voz.
7. `07_som.md`: efeitos, mixagem e master.
8. `08_render_qa_entrega.md`: render, conferências automáticas e entrega em partes.
9. `09_publicacao_youtube.md`: título, descrição, capítulos, tela final, thumbnails e canal.
10. `10_licoes_aprendidas.md`: **tudo o que deu errado, por quê e como evitar.** Leia antes de mexer em algo aprovado.
11. `11_referencias_e_materiais.md`: o que existe no repositório, o que pode e o que não pode ser usado.
12. `12_trabalhar_com_o_dono.md`: como o dono se comunica, o que ele aprova e como conduzir as revisões.
13. `13_proximo_episodio.md`: checklist para começar o episódio 2.

## 4. Regras que valem sempre

1. **Preserve o que foi aprovado.** Antes de mudar algo aprovado, compare quadro a quadro com a versão anterior. Mudanças grandes em partes aprovadas são apresentadas ao dono antes de serem feitas.
2. **Narração primeiro.** Toda ação ligada à fala é presa a uma palavra da gravação (`T.W('L12', 'sete')`). Um contato é um instante, usado pela imagem e pelo som ao mesmo tempo.
3. **Nunca trabalhe na `main`.** Use uma branch e entregue por pull request. Os materiais originais do dono não são tocados.
4. **Medir antes de dizer que está pronto.** Rode a folha de quadros, `qa_quadros.js`, `conferir_sincronia.py`, `conferir.py` (volume e celular) e o relatório de alcance das mãos (0,0 px). Registre as medidas em `DECISOES.md`.
5. **Honestidade científica.** Todo fato tem fonte em `FONTES.md`, e o título nunca diz que o experimento da Cobaia é real.
6. **Som com função.** Nada de efeito para preencher. Cada som pertence a uma ação visível, a uma marca de tempo ou à marca do canal.
7. **Fale com o dono em português simples**, com o caminho exato dos arquivos e as medidas.

## 5. Como manter este manual vivo

O manual **precisa ser atualizado a cada episódio** e sempre que uma solução nova for descoberta. Na prática:

- **Depois de cada retorno do dono:** registre em `DECISOES.md` (data, pedido, decisão, medida). Se o retorno virar regra para os próximos episódios, leve a regra para o capítulo certo deste manual.
- **Depois de cada erro corrigido:** acrescente uma linha em `10_licoes_aprendidas.md` com sintoma, causa, correção e como evitar.
- **Ao criar uma peça nova no motor** (objeto, gesto, efeito sonoro): documente em `04_motor.md` ou `07_som.md`, com a assinatura da função e um exemplo.
- **Ao fechar um episódio:** atualize a seção "Estado" deste arquivo, a tabela de episódios em `03_fluxo_de_um_episodio.md` e os temas usados ou adiados em `BIBLIA.md` §11.
- Mantenha o histórico: o que foi substituído fica marcado como antigo, sem ser apagado.
- **Ao fechar um episódio, refaça o Arquivo Mestre:** `python3 prontmestre/ferramentas/montar_arquivo_mestre.py` e atualize os textos de `prontmestre/conhecimento/` que mudaram (estado, episódios, padrão de qualidade). Ver `prontmestre/conhecimento/02_GUIA_DE_RECUPERACAO.md`.

## 6. Episódios

| # | Pasta | Tema | Versão final | Duração | Entrega |
|---|---|---|---|---|---|
| 0 | `episodios/ep00-piloto` | Piloto (acordar às 5h, só o ato 1) | v1 | 1:28 | `entregas/ep00-piloto_v1_720p.mp4` |
| 1 | `episodios/ep01-acordar-5h` | Acordar às 5 da manhã muda sua vida? | v7 (22/11/2026) | 6:03 | `entregas/ep01/` (8 partes 1080p + 720p) |
| 2 | `episodios/ep02-21-dias` | 21 dias para criar um hábito (veredito: MITO) | v2 (24/11/2026), narração clonada em 49 arquivos. **Aprovado pelo dono como referência de qualidade** | 4:56 | `entregas/ep02/` (7 partes 1080p + 720p) |

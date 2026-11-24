# Canal Cobaia Profissional · regras para a Kiro

- **Comece por `cobaia/MANUAL/00_COMECE_AQUI.md`.** O manual explica como reproduzir e continuar tudo (ambiente, fluxo, motor, animação, narração, som, render, entrega, publicação, lições aprendidas). Depois leia `cobaia/BIBLIA.md` e o fim de `cobaia/DECISOES.md`.
- O trabalho do canal está em `cobaia/`, na `main` (desde 22/11/2026). Trabalho novo: branch nova a partir da `main` e pull request.
- As pastas `1/` a `7/` só dividiram o envio ao GitHub; não são categorias. `quase-disse/`, `referencia-bovonel/` e o pacote de edição na raiz são material original do dono: não altere nem apague.
- O dono delegou a direção criativa, estratégica e técnica. Ele dá retorno de espectador. A Kiro analisa e escolhe a melhor solução, mesmo diferente da sugerida, e explica quando um pedido prejudicaria ritmo, estética, sincronia, identidade ou qualidade. Preserve tudo o que foi aprovado e apresente antes as mudanças grandes em partes aprovadas. Converse antes de ações irreversíveis, gastos ou escolhas pessoais dele.
- O dono não programa. Fale em português simples, dê o caminho exato e o link "View raw" dos arquivos e mostre o que foi medido.
- Narração primeiro: toda ação ligada à fala usa `T.W(fala, palavra)`. Um contato = um instante, usado pela imagem e pelo som.
- Braço de tamanho fixo; se a mão não alcança, mude os lugares. O relatório de alcance precisa dar 0,0 px.
- Sem legenda queimada; a narração vai no `.srt`. Texto na tela só quando pertence à cena e vem de `textos.json`.
- Honestidade: todo fato com fonte em `FONTES.md`. O título nunca diz que o experimento da Cobaia é real.
- Som só com função. Não use recursos do pacote de edição sem verificar a licença e registrar em `DECISOES.md`.
- Antes de entregar: folhas de quadros, `testes/qa_quadros.js`, `testes/conferir_sincronia.py`, `motor/conferir.py` no mp4 (−14 LUFS, pico ≤ −1,5 dBTP) e comparação com a versão anterior. Registre as medidas.
- Trabalhe numa branch (nunca direto na `main`) e entregue por pull request.
- **Referência de qualidade: o episódio 2 v2** (aprovado pelo dono em 24/11/2026, "APROVADÍSSIMO"). Todo episódio novo é comparado com ele em sincronia, voz, som e imagem. Repita o padrão de acabamento, não a estrutura nem as piadas: o formato fica, o jeito de contar muda.
- **Arquivo Mestre (`prontmestre/`):** não mexa nos pacotes à mão. Ao fechar um episódio, atualize `prontmestre/conhecimento/` e rode `python3 prontmestre/ferramentas/montar_arquivo_mestre.py`, que refaz e confere os pacotes (até 20 MB e 70 arquivos cada).
- **Mantenha o manual vivo:** a cada retorno do dono, erro corrigido, peça nova do motor ou episódio fechado, atualize `cobaia/DECISOES.md` e o capítulo certo de `cobaia/MANUAL/` (ver seção 5 de `00_COMECE_AQUI.md`).

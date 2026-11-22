// Registro de elementos desenhados no quadro, para conferências automáticas (22/11/2026).
// Cada objeto chama QA.reg(g, nome, tipo, x0, y0, x1, y1) com a caixa no seu próprio referencial;
// a caixa é levada para a tela pela transformação atual do canvas.
// testes/qa_quadros.js usa isso para achar:
//  - "pedacinhos": um objeto pequeno (etiqueta, letra, livro...) ou um móvel aparecendo só um pouco na borda
//  - textos que se sobrepõem a outros textos ou ao carimbo
//  - escrita fora das linhas do caderno
const QA = { ativo: false, itens: [] };
function reg(g, nome, tipo, x0, y0, x1, y1, extra = {}) {
  if (!QA.ativo) return;
  const m = g.getTransform();
  const pts = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  QA.itens.push({ nome, tipo, x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys), alfa: g.globalAlpha, ...extra });
}
function limpa() { QA.itens = []; }
module.exports = { QA, reg, limpa };

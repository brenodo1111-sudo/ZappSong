// Conferência automática de continuidade e de leitura, quadro a quadro (22/11/2026).
//   node testes/qa_quadros.js <ep> [passo=0.125] [de] [ate]
// Acha:
//  PEDACINHO  objeto pequeno aparecendo só em parte na borda do quadro (o "pedaço da etiqueta" do dono)
//  BORDA      móvel/cenário com menos de 20% à vista (lasca na borda)
//  CORTADO    escrita da prancheta cortada pela borda da tela
//  SOBREPOSTO texto da prancheta em cima de outro texto ou do carimbo
// Junta quadros seguidos do mesmo problema e só mostra os que duram 0,25 s ou mais.
const path = require('path');
const { createCanvas } = require('@napi-rs/canvas');
const RAIZ = path.join(__dirname, '..');
const { QA, reg, limpa } = require(path.join(RAIZ, 'motor/qa'));
const K = require(path.join(RAIZ, 'motor/kit'));
const H = require(path.join(RAIZ, 'motor/habitat'));
const AC = require(path.join(RAIZ, 'motor/acampamento'));
const LT = require(path.join(RAIZ, 'motor/letras'));
const CB = require(path.join(RAIZ, 'motor/cobaia'));
const D = require(path.join(RAIZ, 'motor/desenho'));

// ---- instrumentação: caixa de cada objeto no referencial de quem chama
const embrulha = (mod, f, nome, tipo, caixa) => { const o = mod[f]; mod[f] = function (g, ...a) { const c = caixa(...a); if (c) reg(g, nome, tipo, ...c); return o.call(this, g, ...a); }; };
embrulha(K, 'etiqueta', 'etiqueta', 'pequeno', (x, y, txt, o = {}) => ((o.entra ?? 1) > 0 ? [x - 90, y - 56, x + 90, y + 42] : null));
embrulha(K, 'livro', 'livro', 'pequeno', (x, y, l, o = {}) => { const h = l * 0.65 * (1 - 0.68 * (o.deitado || 0)); return [x - l / 2, y - h, x + l / 2, y + h]; });
embrulha(K, 'despertador', 'despertador', 'pequeno', (x, y, r) => [x - r * 1.1, y - r * 1.5, x + r * 1.1, y + r * 1.25]);
embrulha(K, 'celular', 'celular', 'pequeno', (x, y, a) => [x - a * 0.27, y - a / 2, x + a * 0.27, y + a / 2]);
embrulha(K, 'escreve', 'texto', 'texto', (txt, x, y, tam, q, o = {}) => { if (q <= 0) return null; const w = LT.largura(txt, tam, o.fonte || 'Kalam') * Math.min(1, q); const x0 = o.alinha === 'center' ? x - w / 2 : x; return [x0, y - tam * 0.75, x0 + w, y + tam * 0.2]; });
embrulha(K, 'carimbo', 'carimbo', 'carimbo', (x, y, linhas, u, o = {}) => { if (u < 0) return null; const tam = o.tam || 110, w = Math.max(...linhas.map((l) => LT.largura(l, tam, 'Archivo'))) / 2 + tam * 0.3, h = (linhas.length * tam * 1.05 + tam * 0.45) / 2; return [x - w, y - h, x + w, y + h]; });
embrulha(AC, 'caixa', 'caixa', 'pequeno', (x, y, l) => [x - l / 2, y - l * 0.75, x + l / 2, y]);
embrulha(AC, 'adesivo', 'adesivo', 'pequeno', (x, y, r) => [x - r, y - r, x + r, y + r]);
embrulha(AC, 'lampadaSol', 'lâmpada', 'pequeno', (x, y) => [x - 90, y - 90, x + 90, y + 115]);
embrulha(AC, 'fogueira', 'fogueira', 'pequeno', (x, y, e) => [x - 95 * e, y - 150 * e, x + 95 * e, y + 20 * e]);
embrulha(AC, 'barraca', 'barraca', 'cenario', (x, y, l) => [x - l / 2, y - l * 0.8, x + l * 0.62, y]);
embrulha(H, 'cama', 'cama', 'cenario', () => [H.HAB.cama.x0 - 10, H.HAB.cama.colchao - 140, H.HAB.cama.x1 + 10, H.HAB.cama.pes]);
embrulha(H, 'criadoMudo', 'criado-mudo', 'cenario', () => [H.HAB.criado.x0 - 10, H.HAB.criado.topo - 14, H.HAB.criado.x1 + 10, H.HAB.criado.pes]);
embrulha(H, 'bebedouro', 'bebedouro', 'cenario', () => [H.HAB.bebedouro.x - 64, H.HAB.bebedouro.y0, H.HAB.bebedouro.x + 64, H.HAB.bebedouro.y1 + 90]);
embrulha(H, 'pote', 'pote', 'cenario', () => [H.HAB.pote.x - 80, H.HAB.pote.y - 50, H.HAB.pote.x + 80, H.HAB.pote.y + 6]);
embrulha(LT, 'peca', 'letra', 'pequeno', (ch, x, y, tam, o = {}) => (ch === ' ' || (o.alfa ?? 1) <= 0 ? null : [x - tam * 0.35, y - tam * 0.8, x + tam * 0.35, y + tam * 0.1]));
embrulha(CB, 'cobaia', 'Cobaia', 'personagem', (x, y, e) => [x - 160 * e, y - 480 * e, x + 160 * e, y]);

const [ep, passoS = '0.125', deS = '0', ateS = '1e9'] = process.argv.slice(2);
const E = require(path.join(RAIZ, 'episodios', ep, 'episodio.js'));
const { montarTempo } = require(path.join(RAIZ, 'motor/tempo'));
const T = montarTempo(E.blocos, require(path.join(RAIZ, 'episodios', ep, 'narracao/tempos.json')));
E.marcas(T);
const esc = 0.25, W = 1920 * esc, Hh = 1080 * esc;
const c = createCanvas(W, Hh), g = c.getContext('2d');
const area = (b) => Math.max(0, b.x1 - b.x0) * Math.max(0, b.y1 - b.y0);
const corta = (b) => ({ x0: Math.max(0, b.x0), y0: Math.max(0, b.y0), x1: Math.min(W, b.x1), y1: Math.min(Hh, b.y1) });
const inter = (a, b) => area({ x0: Math.max(a.x0, b.x0), y0: Math.max(a.y0, b.y0), x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1) });
const abertos = {}, achados = [];
const passo = parseFloat(passoS);
function fecha(chave, t) { const a = abertos[chave]; if (a && t - a.de >= 0.25) achados.push({ ...a, ate: t }); delete abertos[chave]; }
QA.ativo = true;
for (let t = Math.max(0, parseFloat(deS)); t < Math.min(T.total, parseFloat(ateS)); t += passo) {
  limpa();
  D.ferv.passo = Math.floor(t * 12);
  g.save(); g.scale(esc, esc); E.desenhar(g, t, T, D); g.restore();
  const vistos = new Set();
  const bloco = E.planoEm(t).bloco;
  for (const it of QA.itens) {
    if (it.alfa < 0.3) continue;
    const a = area(it); if (a < 4) continue;
    const vis = area(corta(it)) / a;
    let tipo = null;
    const cv = corta(it), lv = Math.max(0, cv.x1 - cv.x0), av = Math.max(0, cv.y1 - cv.y0);
    // a lâmpada é pendurada no teto: cortada só em cima é normal
    const soTopo = it.y0 < 0 && it.x0 >= 0 && it.x1 <= W && it.y1 <= Hh;
    if (it.tipo === 'pequeno' && vis > 0.02 && vis < 0.9 && !(it.nome === 'lâmpada' && soTopo && vis > 0.5)) tipo = 'PEDACINHO';
    if (it.tipo === 'texto' && vis > 0.02 && vis < 0.97) tipo = 'CORTADO'; // escrita cortada pela borda da tela
    // móvel: só é "lasca" se o que aparece também for fino na tela (menos de 8% da largura ou da altura)
    if (it.tipo === 'cenario' && vis > 0.01 && vis < 0.2 && (lv < W * 0.08 || av < Hh * 0.08)) tipo = 'BORDA';
    if (tipo) { const k = `${tipo}|${it.nome}|${bloco}`; vistos.add(k); if (!abertos[k]) abertos[k] = { tipo, nome: it.nome, bloco, de: t, vis }; abertos[k].vis = Math.min(abertos[k].vis, vis); }
  }
  const txt = QA.itens.filter((i) => (i.tipo === 'texto' || i.tipo === 'carimbo') && i.alfa > 0.3);
  for (let i = 0; i < txt.length; i++) for (let j = i + 1; j < txt.length; j++) {
    const ov = inter(txt[i], txt[j]) / Math.min(area(txt[i]), area(txt[j]));
    if (ov > 0.12) { const k = `SOBREPOSTO|${txt[i].nome}×${txt[j].nome}|${bloco}|${Math.round(txt[i].y0)}`; vistos.add(k); if (!abertos[k]) abertos[k] = { tipo: 'SOBREPOSTO', nome: `${txt[i].nome} × ${txt[j].nome} (${(ov * 100).toFixed(0)}%)`, bloco, de: t, vis: ov }; }
  }
  for (const k of Object.keys(abertos)) if (!vistos.has(k)) fecha(k, t);
}
for (const k of Object.keys(abertos)) fecha(k, T.total);
achados.sort((a, b) => a.de - b.de);
const mmss = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
for (const a of achados) console.log(`${a.tipo.padEnd(10)} ${mmss(a.de)}–${mmss(a.ate)}  ${a.bloco.padEnd(10)} ${a.nome}${a.tipo !== 'SOBREPOSTO' ? `  (à vista: ${(a.vis * 100).toFixed(0)}%)` : ''}`);
console.log(`${achados.length} problema(s)`);

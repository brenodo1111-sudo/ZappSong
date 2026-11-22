// Folha de quadros de um episódio nos instantes-chave (marcas), para revisão sem renderizar o vídeo.
//   node testes/folha_episodio.js <ep> <versao> [escala] [de] [ate]
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('@napi-rs/canvas');
const [ep, versao = 'f', escS = '0.5', deS = '0', ateS = '1e9'] = process.argv.slice(2);
const RAIZ = path.join(__dirname, '..');
const E = require(path.join(RAIZ, 'episodios', ep, 'episodio.js'));
const { montarTempo } = require(path.join(RAIZ, 'motor/tempo'));
const D = require(path.join(RAIZ, 'motor/desenho'));
const T = montarTempo(E.blocos, require(path.join(RAIZ, 'episodios', ep, 'narracao/tempos.json')));
const m = E.marcas(T);
const inst = (E.revisao ? E.revisao(m, T) : m.planos.map((p) => (p.de + p.ate) / 2)).filter((t) => t >= 0 && t < T.total && t >= parseFloat(deS) && t < parseFloat(ateS));
const esc = parseFloat(escS), W = Math.round(1920 * esc), H = Math.round(1080 * esc);
const cols = 6, rows = Math.ceil(inst.length / cols);
const folha = createCanvas(cols * W + (cols + 1) * 6, rows * H + (rows + 1) * 6), f = folha.getContext('2d');
f.fillStyle = '#777'; f.fillRect(0, 0, folha.width, folha.height);
const c = createCanvas(W, H), g = c.getContext('2d');
inst.forEach((t, i) => {
  D.ferv.passo = Math.floor(t * 12);
  g.save(); g.scale(esc, esc); E.desenhar(g, t, T, D); g.restore();
  const x = 6 + (i % cols) * (W + 6), y = 6 + Math.floor(i / cols) * (H + 6);
  f.drawImage(c, x, y);
  f.fillStyle = 'rgba(0,0,0,.65)'; f.fillRect(x, y, 230, 30);
  f.fillStyle = '#ff0'; f.font = '20px sans-serif'; f.fillText(`${t.toFixed(2)} s ${E.planoEm(t).bloco}`, x + 6, y + 22);
});
const out = path.join(RAIZ, 'saida', ep, `folha_${versao}.jpg`);
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, folha.toBuffer('image/jpeg', 82));
console.log(out, inst.length, 'quadros');

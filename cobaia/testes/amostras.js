// Folha de quadros a intervalos fixos (revisão de um trecho).
//   node testes/amostras.js <ep> <saida.jpg> <de> <ate> [passo=1] [colunas=6] [escala=0.25]
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('@napi-rs/canvas');
const [ep, out, deS, ateS, passoS = '1', colS = '6', escS = '0.25'] = process.argv.slice(2);
const RAIZ = path.join(__dirname, '..');
const E = require(path.join(RAIZ, 'episodios', ep, 'episodio.js'));
const { montarTempo } = require(path.join(RAIZ, 'motor/tempo'));
const D = require(path.join(RAIZ, 'motor/desenho'));
const T = montarTempo(E.blocos, require(path.join(RAIZ, 'episodios', ep, 'narracao/tempos.json')));
E.marcas(T);
const inst = []; for (let t = parseFloat(deS); t < Math.min(T.total, parseFloat(ateS)); t += parseFloat(passoS)) inst.push(t);
const esc = parseFloat(escS), W = Math.round(1920 * esc), H = Math.round(1080 * esc), cols = parseInt(colS, 10), rows = Math.ceil(inst.length / cols);
const folha = createCanvas(cols * W + (cols + 1) * 4, rows * (H + 20) + (rows + 1) * 4), f = folha.getContext('2d');
f.fillStyle = '#777'; f.fillRect(0, 0, folha.width, folha.height);
const c = createCanvas(W, H), g = c.getContext('2d');
inst.forEach((t, i) => {
  D.ferv.passo = Math.floor(t * 12);
  g.save(); g.scale(esc, esc); E.desenhar(g, t, T, D); g.restore();
  const x = 4 + (i % cols) * (W + 4), y = 4 + Math.floor(i / cols) * (H + 24);
  f.drawImage(c, x, y);
  f.fillStyle = '#ff0'; f.font = '16px sans-serif'; f.fillText(`${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')} ${E.planoEm(t).bloco}`, x + 4, y + H + 17); // rótulo fora do quadro
});
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, folha.toBuffer('image/jpeg', 80));
console.log(out, inst.length);

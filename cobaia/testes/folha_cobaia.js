// Folha de modelo da Cobaia: vistas, expressões e poses lado a lado.
//   node testes/folha_cobaia.js [saida.png]
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const { cobaia } = require('../motor/cobaia');
const A = require('../motor/atuacao');
const D = require('../motor/desenho');

GlobalFonts.registerFromPath(path.join(__dirname, '../assets/fontes/ArchivoBlack-Regular.ttf'), 'Archivo');
const out = process.argv[2] || path.join(__dirname, '../saida/testes/folha_cobaia.png');
fs.mkdirSync(path.dirname(out), { recursive: true });

const itens = [
  ['frente', {}],
  ['três-quartos', { vira: 0.55 }],
  ['perfil', { vira: 1 }],
  ['costas', { costas: 1 }],
  ...Object.keys(A.EXPR).map((n) => [n, A.EXPR[n]]),
  ['pulo: agacha', { sq: -0.16 }],
  ['pulo: no ar', { sq: 0.14, dy: -90, topete: -0.6, maos: [{ x: -170, y: -330 }, { x: 170, y: -330 }] }],
  ['segura livro', { olhoY: 0.6, palpS: 0.25, maos: [{ x: -62, y: -170 }, { x: 62, y: -170 }], gesto: 'livro' }],
  ['aponta', { vira: 0.4, maos: [null, { x: 205, y: -260 }], maoForma: [null, 'aponta'] }],
];
const COLS = 6, CW = 320, CH = 360;
const rows = Math.ceil(itens.length / COLS);
const c = createCanvas(COLS * CW, rows * CH), g = c.getContext('2d');
g.fillStyle = '#efe6d6'; g.fillRect(0, 0, c.width, c.height);
D.ferv.passo = 3;
itens.forEach(([nome, pose], i) => {
  const x = (i % COLS) * CW + CW / 2, y = Math.floor(i / COLS) * CH + CH - 50;
  g.fillStyle = '#d9cdb8'; g.beginPath(); g.ellipse(x, y, 110, 14, 0, 0, Math.PI * 2); g.fill();
  cobaia(g, x, y, 0.62, pose);
  g.fillStyle = '#17141f'; g.font = '20px Archivo'; g.textAlign = 'center'; g.fillText(nome, x, y + 38);
});
fs.writeFileSync(out, c.toBuffer('image/png'));
console.log(out);

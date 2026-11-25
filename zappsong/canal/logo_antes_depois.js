// Comparação do logo antigo (A, barras de áudio) com o novo (N, nota musical), nos tamanhos reais do YouTube.
//   node canal/logo_antes_depois.js  ->  propostas/logo_antes_depois.png
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const R = path.join(__dirname, '..');
for (const [a, n] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora']]) GlobalFonts.registerFromPath(path.join(R, 'assets/fontes', a), n);
const M = require('../motor/marca');
const W = 1600, H = 760, c = createCanvas(W, H), g = c.getContext('2d');
g.fillStyle = '#0b0e14'; g.fillRect(0, 0, W, H);
[['ANTES · barras de áudio', M.logoA, 400], ['DEPOIS · nota musical', M.logoN, 1200]].forEach(([t, fn, x]) => {
  fn(g, x, 190, 1.05); M.palavra(g, x, 370, 70, { alinha: 'center' });
  g.fillStyle = '#fff'; g.font = '700 34px Inter'; g.textAlign = 'center'; g.fillText(t, x, 460);
  const pf = createCanvas(800, 800), h = pf.getContext('2d'); M.fundo(h, 3, 0.35, { W: 800, H: 800 }); fn(h, 400, 418, 2.35);
  [['#0f0f0f', 520], ['#ffffff', 630]].forEach(([cor, y]) => {
    g.fillStyle = cor; g.fillRect(x - 330, y, 660, 100);
    [[98, -300], [40, -120], [24, 20]].forEach(([d, dx]) => { g.save(); g.beginPath(); g.arc(x + dx + d / 2, y + 50, d / 2, 0, Math.PI * 2); g.clip(); g.drawImage(pf, x + dx, y + 50 - d / 2, d, d); g.restore(); });
    g.fillStyle = cor === '#ffffff' ? '#0f0f0f' : '#f1f1f1'; g.font = '600 24px Inter'; g.textAlign = 'left'; g.fillText('ZappSong', x + 90, y + 58);
  });
});
fs.writeFileSync(path.join(R, 'propostas/logo_antes_depois.png'), c.toBuffer('image/png'));

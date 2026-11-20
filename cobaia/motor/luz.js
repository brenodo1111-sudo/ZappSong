// Luz e acabamento do quadro (antes copiados em cada episódio do Quase Disse).
const { criarGrao, ferv } = require('./desenho');

const GRANDE = [-4000, -4000, 10000, 10000];

// sombra colorida em volta de um ponto de luz (multiply): centro claro, borda escura
function luz(g, cx, cy, r, centro, borda, meio = '#c9c0d8') {
  g.save(); g.globalCompositeOperation = 'multiply';
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
  gr.addColorStop(0, centro); gr.addColorStop(0.55, meio); gr.addColorStop(1, borda);
  g.fillStyle = gr; g.fillRect(...GRANDE); g.restore();
}
// brilho aditivo (screen)
function brilho(g, cx, cy, r, cor, a) {
  if (a <= 0.001) return;
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = Math.min(1, a);
  const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r);
  gr.addColorStop(0, cor); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(...GRANDE); g.restore();
}
function escurece(g, a, cor = '8,6,16') {
  if (a > 0.001) { g.save(); g.fillStyle = `rgba(${cor},${Math.min(1, a)})`; g.fillRect(...GRANDE); g.restore(); }
}
// vinheta em coordenadas de tela (chamar fora da câmera)
function vinheta(g, forca = 0.45) {
  g.save();
  const gr = g.createRadialGradient(960, 540, 420, 960, 540, 1150);
  gr.addColorStop(0, 'rgba(10,8,18,0)'); gr.addColorStop(1, `rgba(10,8,18,${forca})`);
  g.fillStyle = gr; g.fillRect(0, 0, 1920, 1080); g.restore();
}
// grão em overlay, deslocado a cada passo da fervura (12 por segundo)
let GRAO = null;
function grao(g, alfa = 0.07) {
  if (!GRAO) GRAO = criarGrao(512, 512);
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = alfa;
  const ox = (ferv.passo * 137) % 512, oy = (ferv.passo * 251) % 512;
  g.translate(-ox, -oy);
  for (let y = 0; y < 1080 + 512; y += 512) for (let x = 0; x < 1920 + 512; x += 512) g.drawImage(GRAO, x, y);
  g.restore();
}

module.exports = { luz, brilho, escurece, vinheta, grao };

// MARCA do ZappSong: as três propostas de logo, o fundo noturno que reage à música e o cartão "tocando agora".
// Tudo desenhado por código (nada de imagem pronta), para a marca nunca ficar diferente do vídeo.
const { clamp, lerp, hash, rr } = require('./util');

const COR = { noite: '#07090d', violeta: '#6c4dff', coral: '#ff5c7a', ciano: '#3fd0ff', branco: '#f4f6fb', cinza: '#9aa3b2' };

function gradiente(g, x0, y0, x1, y1, a = COR.violeta, b = COR.coral) {
  const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr;
}
function balao(g, x, y, w, h, { r = 0.42, cauda = 'esq' } = {}) { // balão de mensagem com a pontinha embaixo
  const rad = h * r;
  rr(g, x, y, w, h, rad);
  const X = (f) => (cauda === 'esq' ? x + f * w : x + w - f * w); // pontinha embaixo, perto do canto
  g.moveTo(X(0.16), y + h - 2); g.quadraticCurveTo(X(0.16), y + h + h * 0.2, X(0.07), y + h + h * 0.3);
  g.quadraticCurveTo(X(0.27), y + h + h * 0.22, X(0.36), y + h - 2); g.closePath();
}

// A · "o balão que toca": balão com as barras de uma mensagem de áudio dentro
function logoA(g, cx, cy, s) {
  const w = 220 * s, h = 168 * s, x = cx - w / 2, y = cy - h / 2 - 12 * s;
  g.save(); g.fillStyle = gradiente(g, x, y, x + w, y + h); balao(g, x, y, w, h); g.fill();
  const alt = [0.28, 0.62, 0.95, 0.5, 0.78, 0.36];
  g.fillStyle = '#fff';
  alt.forEach((a, i) => { const bw = 17 * s, bx = x + 38 * s + i * 25.5 * s, bh = a * h * 0.6; rr(g, bx, y + h / 2 - bh / 2, bw, bh, bw / 2); g.fill(); });
  g.restore();
}
// N · "o balão com a nota" (25/11/2026, substitui o A como logo do canal): o mesmo balão de mensagem, com uma nota musical.
// O A (barras de áudio) era lido como "mensagem de voz", e no ep01 nem há mensagem de voz. A nota diz "música" sozinha.
// limpo: desenha o corpo e a pontinha em dois preenchimentos. No balao() original os dois contornos giram em sentidos
// opostos, e a faixa de 2 px onde se encostam fica vazia (uma linha fina, visível em tamanho grande). O vídeo do ep01
// usa o original (ali a linha some, menor que um pixel). contorno: largura de uma borda branca (marca-d'água).
function logoN(g, cx, cy, s, { limpo = false, contorno = 0 } = {}) {
  const w = 220 * s, h = 168 * s, x = cx - w / 2, y = cy - h / 2 - 12 * s;
  g.save(); g.fillStyle = gradiente(g, x, y, x + w, y + h);
  if (limpo) {
    const corpo = () => { rr(g, x, y, w, h, h * 0.42); };
    const ponta = () => { const X = (f) => x + f * w; g.beginPath(); g.moveTo(X(0.16), y + h - h * 0.2); g.lineTo(X(0.16), y + h - 2); g.quadraticCurveTo(X(0.16), y + h + h * 0.2, X(0.07), y + h + h * 0.3); g.quadraticCurveTo(X(0.27), y + h + h * 0.22, X(0.36), y + h - 2); g.lineTo(X(0.36), y + h - h * 0.2); g.closePath(); };
    if (contorno) { g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = contorno * 2; g.lineJoin = 'round'; corpo(); g.stroke(); ponta(); g.stroke(); g.restore(); }
    corpo(); g.fill(); ponta(); g.fill();
  } else { balao(g, x, y, w, h); g.fill(); }
  g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.lineJoin = 'round';
  const nx = cx - 22 * s, ny = y + h * 0.70; // cabeça da nota
  g.beginPath(); g.ellipse(nx, ny, 25 * s, 19 * s, -0.42, 0, Math.PI * 2); g.fill();
  g.lineWidth = 13 * s; g.beginPath(); g.moveTo(nx + 21 * s, ny - 6 * s); g.lineTo(nx + 21 * s, y + h * 0.17); g.stroke();
  g.beginPath(); g.moveTo(nx + 21 * s, y + h * 0.17); g.quadraticCurveTo(nx + 50 * s, y + h * 0.27, nx + 62 * s, y + h * 0.44); g.stroke();
  g.restore();
}
// B · "Z de onda": o Z do Zapp é uma onda sonora em zigue-zague (zap = choque, mensagem; onda = música)
function logoB(g, cx, cy, s) {
  const w = 220 * s, h = 168 * s, x = cx - w / 2, y = cy - h / 2 - 12 * s;
  g.save(); g.fillStyle = COR.noite; balao(g, x, y, w, h); g.fill();
  g.lineWidth = 12 * s; g.strokeStyle = gradiente(g, x, y, x + w, y + h); balao(g, x, y, w, h); g.stroke();
  g.lineWidth = 15 * s; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#fff';
  // a diagonal do Z vira uma onda em zigue-zague (4 picos), as duas barras ficam retas
  const A = [x + 166 * s, y + 52 * s], Bp = [x + 56 * s, y + 120 * s], n = 8, px = -(Bp[1] - A[1]), py = Bp[0] - A[0], L = Math.hypot(px, py);
  g.beginPath(); g.moveTo(x + 52 * s, y + 52 * s); g.lineTo(A[0], A[1]);
  for (let i = 1; i < n; i++) { const q = i / n, o = (i % 2 ? 1 : -1) * 8 * s; g.lineTo(A[0] + (Bp[0] - A[0]) * q + (px / L) * o, A[1] + (Bp[1] - A[1]) * q + (py / L) * o); }
  g.lineTo(Bp[0], Bp[1]); g.lineTo(x + 170 * s, y + 120 * s); g.stroke();
  g.restore();
}
// C · "dois balões, uma nota": a conversa (dois balões) e a música (a nota que nasce entre eles)
function logoC(g, cx, cy, s) {
  g.save();
  g.fillStyle = '#2a3040'; balao(g, cx - 130 * s, cy - 92 * s, 170 * s, 118 * s); g.fill();
  g.fillStyle = gradiente(g, cx - 40 * s, cy - 40 * s, cx + 130 * s, cy + 80 * s); balao(g, cx - 40 * s, cy - 36 * s, 170 * s, 118 * s, { cauda: 'dir' }); g.fill();
  g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 9 * s; g.lineCap = 'round';
  g.beginPath(); g.ellipse(cx + 28 * s, cy + 46 * s, 19 * s, 14 * s, -0.4, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.moveTo(cx + 45 * s, cy + 42 * s); g.lineTo(cx + 45 * s, cy - 14 * s); g.quadraticCurveTo(cx + 66 * s, cy - 2 * s, cx + 84 * s, cy + 4 * s); g.stroke();
  g.restore();
}
function palavra(g, x, y, tam, { alinha = 'left', cor = COR.branco } = {}) { // "ZappSong" em Sora: Zapp forte, Song leve
  g.save(); g.textBaseline = 'middle'; g.textAlign = 'left';
  g.font = `800 ${tam}px Sora`; const w1 = g.measureText('Zapp').width;
  g.font = `300 ${tam}px Sora`; const w2 = g.measureText('Song').width;
  const x0 = alinha === 'center' ? x - (w1 + w2) / 2 : x;
  g.font = `800 ${tam}px Sora`; g.fillStyle = cor; g.fillText('Zapp', x0, y);
  g.font = `300 ${tam}px Sora`; g.fillStyle = gradiente(g, x0 + w1, y - tam / 2, x0 + w1 + w2, y + tam / 2, '#b9acff', COR.coral); g.fillText('Song', x0 + w1, y);
  g.restore();
  return w1 + w2;
}

// fundo da noite: três manchas de luz que respiram com a energia da música (0..1)
function fundo(g, t, energia = 0, { W = 1920, H = 1080, paleta = [COR.violeta, COR.coral, COR.ciano] } = {}) {
  g.fillStyle = COR.noite; g.fillRect(0, 0, W, H);
  const manchas = [[0.16, 0.3, 0.42, 0], [0.86, 0.72, 0.38, 1], [0.78, 0.18, 0.26, 2], [0.22, 0.85, 0.3, 1]];
  g.save(); g.globalCompositeOperation = 'lighter';
  manchas.forEach(([mx, my, mr, k], i) => {
    const x = (mx + 0.03 * Math.sin(t * 0.11 + i * 2)) * W, y = (my + 0.03 * Math.cos(t * 0.09 + i)) * H;
    const r = mr * W * (1 + 0.12 * energia), a = 0.16 + 0.22 * energia;
    const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, hexA(paleta[k], a)); gr.addColorStop(1, hexA(paleta[k], 0));
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  });
  g.restore();
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)');
  g.fillStyle = v; g.fillRect(0, 0, W, H);
}
function hexA(hex, a) { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }

// cartão "tocando agora": liga a conversa à música (nome da faixa, onda e tempo)
function tocando(g, t, { x = 60, y = 900, titulo = '', ini = 0, dur = 1, energia = 0, alfa = 1, barras = 22, logo = logoA, largura = 400 } = {}) { // barras: 19 cabem com tempo de 3 dígitos (2:17)
  if (alfa <= 0) return;  // largura: 400 nos ep01 a ep03; o título longo do ep04 pede mais (27/11/2026)
  const w = largura, h = 116, q = clamp((t - ini) / dur);
  g.save(); g.globalAlpha = alfa;
  g.fillStyle = 'rgba(17,21,29,0.78)'; rr(g, x, y, w, h, 26); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 2; g.stroke();
  logo(g, x + 58, y + 58, 0.3);
  g.fillStyle = COR.branco; g.font = '600 26px Inter, Emoji'; g.textBaseline = 'alphabetic'; g.fillText(titulo, x + 108, y + 48);
  for (let i = 0; i < barras; i++) { const hh = 6 + 22 * hash(i + Math.floor(t * 8) * 0.13) * (0.4 + energia); g.fillStyle = i / barras < q ? '#b9acff' : 'rgba(255,255,255,0.25)'; rr(g, x + 108 + i * 11, y + 82 - hh / 2, 6, hh, 3); g.fill(); }
  const s = Math.max(0, Math.floor(t - ini)); g.fillStyle = COR.cinza; g.font = '500 20px Inter'; g.textAlign = 'right';
  g.fillText(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, x + w - 22, y + 90); g.textAlign = 'left';
  g.restore();
}
module.exports = { COR, logoA, logoN, logoB, logoC, palavra, fundo, tocando, balao, gradiente };

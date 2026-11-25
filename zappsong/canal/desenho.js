// Peças de desenho do app de mensagens em tamanho grande, para thumbnails e banner (25/11/2026).
// Mesmo desenho e cores do motor/chat.js, mas em escala livre.
const M = require('../motor/marca');
const { TEMA, FONTE } = require('../motor/chat');
const { rr } = require('../motor/util');

// balão grande, no mesmo desenho do app do vídeo. x é a borda esquerda (recebido) ou a direita (enviado).
function balao(g, x, y, txt, { meu = false, tam = 80, hora = '', lida = false } = {}) {
  g.font = FONTE(450, tam); const tw = g.measureText(txt).width;
  g.font = FONTE(450, tam * 0.42); const hw = g.measureText(hora).width + (meu ? tam * 0.75 : 0);
  const pad = tam * 0.62, w = tw + hw + pad * 2 + tam * 0.3, h = tam * 1.9, x0 = meu ? x - w : x;
  g.fillStyle = meu ? TEMA.eu : TEMA.outro; rr(g, x0, y, w, h, tam * 0.62); g.fill();
  g.beginPath(); // pontinha
  if (meu) { g.moveTo(x0 + w - tam * 0.6, y); g.lineTo(x0 + w + tam * 0.32, y); g.quadraticCurveTo(x0 + w - tam * 0.04, y + tam * 0.2, x0 + w, y + tam * 0.7); }
  else { g.moveTo(x0 + tam * 0.6, y); g.lineTo(x0 - tam * 0.32, y); g.quadraticCurveTo(x0 + tam * 0.04, y + tam * 0.2, x0, y + tam * 0.7); }
  g.closePath(); g.fill();
  g.fillStyle = meu ? TEMA.euTexto : TEMA.outroTexto; g.font = FONTE(450, tam); g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillText(txt, x0 + pad, y + h * 0.5);
  g.fillStyle = meu ? TEMA.euHora : TEMA.outroHora; g.font = FONTE(500, tam * 0.42);
  const xh = x0 + w - pad - hw; g.fillText(hora, xh, y + h * 0.66);
  if (meu) { // dois tiques
    g.strokeStyle = lida ? TEMA.lida : TEMA.naoLida; g.lineWidth = tam * 0.07; g.lineCap = 'round'; g.lineJoin = 'round';
    const s = tam / 42, bx = xh + g.measureText(hora).width + 8 * s, by = y + h * 0.66;
    for (const dx of [0, 9]) { g.beginPath(); g.moveTo(bx + dx * s, by); g.lineTo(bx + (6 + dx) * s, by + 6 * s); g.lineTo(bx + (18 + dx) * s, by - 8 * s); g.stroke(); }
  }
  return { w, h, x0 };
}
function chip(g, cx, y, txt, tam = 34) {
  g.font = FONTE(650, tam); const w = g.measureText(txt).width + tam * 1.6;
  g.fillStyle = TEMA.chip; rr(g, cx - w / 2, y, w, tam * 1.7, tam * 0.85); g.fill();
  g.fillStyle = '#b8c0cc'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, cx, y + tam * 0.88); g.textAlign = 'left';
}
function titulo(g, x, y, txt, tam, cor) { g.font = `800 ${tam}px Sora`; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = cor; g.fillText(txt, x, y); return g.measureText(txt).width; }
const coral = (g, x0, x1, y) => M.gradiente(g, x0, y, x1, y, '#ff8a9f', M.COR.coral);


// cabeçalho do app: seta, foto redonda, nome e status (como no vídeo)
function cabecalho(g, x, y, w, h, { nome, status = '', destaque = false, foto = null }) {
  g.fillStyle = TEMA.cabecalho; g.fillRect(x, y, w, h); g.fillStyle = TEMA.linha; g.fillRect(x, y + h - 2, w, 2);
  const cy = y + h / 2, r = h * 0.33, s = h / 168;
  g.strokeStyle = '#e9edf3'; g.lineWidth = 6 * s; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(x + 58 * s, cy - 22 * s); g.lineTo(x + 38 * s, cy); g.lineTo(x + 58 * s, cy + 22 * s); g.stroke();
  const ax = x + 90 * s + r;
  g.save(); g.beginPath(); g.arc(ax, cy, r, 0, Math.PI * 2); g.clip();
  if (foto) { const k = Math.max(2 * r / foto.width, 2 * r / foto.height); g.drawImage(foto, ax - foto.width * k / 2, cy - foto.height * k / 2, foto.width * k, foto.height * k); }
  g.restore();
  g.fillStyle = TEMA.nome; g.font = FONTE(650, h * 0.3); g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillText(nome, ax + r + 28 * s, cy - 2 * s);
  g.fillStyle = destaque ? TEMA.destaque : TEMA.status; g.font = FONTE(500, h * 0.2); g.fillText(status, ax + r + 28 * s, cy + h * 0.25);
}
module.exports = { balao, chip, titulo, coral, cabecalho };

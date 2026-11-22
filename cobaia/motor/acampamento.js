// Objetos novos do episódio 1 (reutilizáveis): o relógio interno do raio X, a etiqueta de fábrica,
// a barraca, a fogueira de brinquedo, a lâmpada "sol", a caixa do celular, o calendário de 21 dias,
// o cobertor de quem está deitado, os óculos da Cobaia velhinha e o adesivo.
const D = require('./desenho');
const { forma, traco, elipsePts, lerp, clamp, hash, TINTA } = D;

// ---------------------------------------------------------------- relógio interno (raio X): só traço que brilha
function relogioInterno(g, x, y, r, min, { cor = '#7ff3ff', alfa = 1, pulso = 0 } = {}) {
  g.save(); g.translate(x, y); g.globalAlpha = alfa;
  g.shadowColor = cor; g.shadowBlur = 18 + pulso * 20;
  g.strokeStyle = cor; g.lineCap = 'round';
  g.lineWidth = r * 0.09; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.lineWidth = r * (i % 3 ? 0.03 : 0.06); g.beginPath(); g.moveTo(Math.sin(a) * r * 0.78, -Math.cos(a) * r * 0.78); g.lineTo(Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9); g.stroke(); }
  const h = (min / 60) % 12, m = min % 60;
  g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(h / 12 * Math.PI * 2) * r * 0.5, -Math.cos(h / 12 * Math.PI * 2) * r * 0.5); g.stroke();
  g.lineWidth = r * 0.05; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(m / 60 * Math.PI * 2) * r * 0.75, -Math.cos(m / 60 * Math.PI * 2) * r * 0.75); g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- etiqueta de fábrica (bate com mola)
function etiquetaFabrica(g, x, y, linhas, { entra = 1, rot = -0.1, seed = 1100 } = {}) {
  if (entra <= 0) return;
  const e = entra < 1 ? lerp(1.8, 1, D.saida(entra)) : 1;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(e, e); g.globalAlpha = Math.min(1, entra * 3);
  forma(g, [[-150, -70], [150, -70], [150, 70], [-150, 70]], '#f7f4ea', { seed, linha: 5, reto: true });
  for (let i = 0; i < 26; i++) { const w = hash(seed + i) > 0.6 ? 6 : 3; g.fillStyle = TINTA; g.fillRect(-120 + i * 9.2, 18, w, 38); } // código de barras
  g.fillStyle = TINTA; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '28px Archivo'; g.fillText(linhas[0], 0, -40);
  g.font = '20px Archivo'; g.fillText(linhas[1] || '', 0, -8);
  g.restore();
}

// ---------------------------------------------------------------- barraca (lona laranja), boca aberta 0..1
function barraca(g, x, y, larg, { aberta = 0, seed = 1200, noite = 0 } = {}) {
  const k = larg / 400, h = 300 * k, L = 5;
  const cor = noite ? '#b5632f' : '#e07a3c', esc = noite ? '#7c3f1c' : '#a9542a';
  g.save(); g.translate(x, y);
  // corpo
  forma(g, [[-200 * k, 0], [0, -h], [200 * k, 0]], cor, { seed, linha: L, reto: true });
  forma(g, [[0, -h], [60 * k, -h * 0.9], [250 * k, -6 * k], [200 * k, 0]], esc, { seed: seed + 1, linha: L, reto: true });
  // boca: triângulo escuro que abre
  const ab = 70 * k * clamp(aberta);
  forma(g, [[-ab - 6 * k, 0], [0, -h * 0.78], [ab + 6 * k, 0]], '#2a1a14', { seed: seed + 2, linha: L * 0.8, reto: true });
  // abas
  forma(g, [[-ab - 6 * k, 0], [0, -h * 0.78], [-ab * 0.3 - 2, -h * 0.1]], cor, { seed: seed + 3, linha: L * 0.8, reto: true });
  forma(g, [[ab + 6 * k, 0], [0, -h * 0.78], [ab * 0.3 + 2, -h * 0.1]], cor, { seed: seed + 4, linha: L * 0.8, reto: true });
  traco(g, [[0, -h], [0, -h - 26 * k]], 6, { seed: seed + 5 }); // vareta
  traco(g, [[-200 * k, 0], [-240 * k, 10 * k]], 3, { seed: seed + 6, tinta: '#5b5040' }); // cordinhas
  traco(g, [[250 * k, -6 * k], [290 * k, 8 * k]], 3, { seed: seed + 7, tinta: '#5b5040' });
  g.restore();
}

// ---------------------------------------------------------------- fogueira de brinquedo (gravetos + chama de papel)
function fogueira(g, x, y, esc, t, { acesa = 1, seed = 1300 } = {}) {
  const k = esc;
  g.save(); g.translate(x, y);
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI; forma(g, elipsePts(Math.cos(a) * 70 * k, Math.sin(a) * 8 * k + 4, 24 * k, 14 * k, 8), '#8f8a84', { seed: seed + i, linha: 4 }); }
  traco(g, [[-60 * k, -6 * k], [50 * k, -40 * k]], 18 * k, { seed: seed + 8, tinta: '#6d4527' });
  traco(g, [[60 * k, -6 * k], [-50 * k, -40 * k]], 18 * k, { seed: seed + 9, tinta: '#7d5230' });
  if (acesa > 0.01) {
    const fl = (i) => 1 + 0.12 * Math.sin(t * 9 + i * 2) + 0.06 * Math.sin(t * 23 + i);
    g.globalAlpha = clamp(acesa);
    forma(g, [[-48 * k, -20 * k], [-30 * k, -110 * k * fl(0)], [-8 * k, -60 * k], [6 * k, -150 * k * fl(1)], [22 * k, -70 * k], [40 * k, -105 * k * fl(2)], [52 * k, -20 * k]], '#f08a2c', { seed: seed + 10, linha: 4 });
    forma(g, [[-26 * k, -24 * k], [-10 * k, -76 * k * fl(3)], [6 * k, -100 * k * fl(4)], [20 * k, -66 * k * fl(5)], [30 * k, -24 * k]], '#ffd35a', { seed: seed + 11, linha: 0 });
  }
  g.restore();
}

// ---------------------------------------------------------------- lâmpada "sol" presa na borda do vidro
function lampadaSol(g, x, y, { acesa = 0, seed = 1400 } = {}) {
  g.save(); g.translate(x, y);
  forma(g, [[-26, -90], [26, -90], [22, -40], [-22, -40]], '#4d4a57', { seed, linha: 5, reto: true }); // presilha
  traco(g, [[0, -40], [0, 10]], 10, { seed: seed + 1, tinta: '#4d4a57' });
  forma(g, [[-90, 90], [-30, 10], [30, 10], [90, 90]], '#c9ccd2', { seed: seed + 2, linha: 5, reto: true }); // cúpula
  forma(g, elipsePts(0, 92, 52, 22, 12), acesa > 0.5 ? '#fff7c2' : '#e8e2c8', { seed: seed + 3, linha: 4 });
  g.restore();
}
// cone de luz da lâmpada (desenhar por cima do cenário, antes do vidro)
function coneSol(g, x, y, alfa) {
  if (alfa <= 0.01) return;
  g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = clamp(alfa);
  const gr = g.createLinearGradient(x, y, x, y + 800);
  gr.addColorStop(0, 'rgba(255,246,200,0.75)'); gr.addColorStop(1, 'rgba(255,230,160,0)');
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - 60, y); g.lineTo(x + 60, y); g.lineTo(x + 520, y + 800); g.lineTo(x - 520, y + 800); g.closePath(); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- caixa do celular com etiqueta
function caixa(g, x, y, larg, { tampa = 1, texto = '', seed = 1500 } = {}) {
  const k = larg / 160, w = 160 * k, h = 100 * k;
  g.save(); g.translate(x, y);
  forma(g, [[-w / 2, -h], [w / 2, -h], [w / 2, 0], [-w / 2, 0]], '#c69a62', { seed, linha: 5, reto: true });
  forma(g, [[-w / 2 + 16 * k, -h + 26 * k], [w / 2 - 16 * k, -h + 26 * k], [w / 2 - 16 * k, -h + 66 * k], [-w / 2 + 16 * k, -h + 66 * k]], '#fbf7ec', { seed: seed + 1, linha: 3, reto: true });
  g.fillStyle = '#c8323a'; g.font = `${24 * k}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(texto, 0, -h + 47 * k);
  // tampa: gira em torno da borda de trás
  g.save(); g.translate(-w / 2, -h); g.rotate(-1.9 * (1 - clamp(tampa)));
  forma(g, [[-6 * k, -14 * k], [w + 6 * k, -14 * k], [w + 6 * k, 4 * k], [-6 * k, 4 * k]], '#b0844f', { seed: seed + 2, linha: 5, reto: true });
  g.restore();
  g.restore();
}

// ---------------------------------------------------------------- calendário de N dias (papel colado no vidro)
// marcados: quantos X; q: o quanto do último X já foi riscado (0..1)
function calendario(g, x, y, { total = 21, marcados = 0, q = 1, titulo = '21 DIAS', seed = 1600, esc = 1 } = {}) {
  const cols = 7, rows = Math.ceil(total / cols), cw = 46, ch = 40, w = cols * cw + 24, h = rows * ch + 70;
  g.save(); g.translate(x, y); g.scale(esc, esc);
  forma(g, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], '#fbf7ec', { seed, linha: 4, reto: true });
  g.fillStyle = 'rgba(235,225,170,0.85)'; g.fillRect(-30, -h / 2 - 14, 60, 24);
  g.fillStyle = '#c8323a'; g.font = '28px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(titulo, 0, -h / 2 + 24);
  const x0 = -w / 2 + 12, y0 = -h / 2 + 50;
  let ponta = null;
  for (let i = 0; i < total; i++) {
    const cx = x0 + (i % cols) * cw, cy = y0 + Math.floor(i / cols) * ch;
    g.strokeStyle = '#9aa6b5'; g.lineWidth = 2; g.strokeRect(cx, cy, cw, ch);
    g.fillStyle = '#5b6170'; g.font = '16px Archivo'; g.textAlign = 'left'; g.fillText(String(i + 1), cx + 4, cy + 12);
    if (i < marcados) {
      const qq = i === marcados - 1 ? clamp(q) : 1;
      const a1 = clamp(qq * 2), a2 = clamp(qq * 2 - 1);
      g.strokeStyle = '#c8323a'; g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(cx + 8, cy + 8); g.lineTo(cx + 8 + (cw - 16) * a1, cy + 8 + (ch - 16) * a1); g.stroke();
      if (a2 > 0) { g.beginPath(); g.moveTo(cx + cw - 8, cy + 8); g.lineTo(cx + cw - 8 - (cw - 16) * a2, cy + 8 + (ch - 16) * a2); g.stroke(); }
      if (i === marcados - 1 && qq < 1) ponta = a2 > 0 ? { x: cx + cw - 8 - (cw - 16) * a2, y: cy + 8 + (ch - 16) * a2 } : { x: cx + 8 + (cw - 16) * a1, y: cy + 8 + (ch - 16) * a1 };
    }
  }
  g.restore();
  return { ponta: ponta && { x: x + ponta.x * esc, y: y + ponta.y * esc }, celula: (i) => ({ x: x + (x0 + (i % cols) * cw + cw / 2) * esc, y: y + (y0 + Math.floor(i / cols) * ch + ch / 2) * esc }), topo: { x, y: y - (h / 2) * esc } };
}

// ---------------------------------------------------------------- cobertor de quem está deitado na cama
// cobre de xa a xb, com o topo em yTopo (o pescoço) e a borda caindo até o estrado
function cobertorDeitado(g, xa, xb, yTopo, yBase, { seed = 1700, ondas = 0 } = {}) {
  const pts = [[xa, yTopo + 8], [xa + 40, yTopo - 6], [lerp(xa, xb, 0.45), yTopo - 14 + ondas], [lerp(xa, xb, 0.8), yTopo - 4], [xb, yTopo + 10], [xb + 18, yBase - 30], [xb + 20, yBase], [xa - 6, yBase], [xa - 4, yTopo + 40]];
  forma(g, pts, '#5b7bb5', { seed });
  traco(g, [[xa + 6, yTopo + 18], [lerp(xa, xb, 0.5), yTopo + 4], [xb - 6, yTopo + 20]], 5, { seed: seed + 1, tinta: '#f2efe6' });
  for (let i = 0; i < 4; i++) traco(g, [[lerp(xa, xb, 0.2 + i * 0.2), yTopo + 36], [lerp(xa, xb, 0.18 + i * 0.2), yBase - 10]], 3, { seed: seed + 2 + i, tinta: '#49669e', tremor: 0.6 });
}

// ---------------------------------------------------------------- óculos (velhinha) e chupeta (bebê) sobre os olhos/boca
function oculos(g, olhos, esc, seed = 1800) {
  if (!olhos) return;
  const dx = 56 * esc, r = 44 * esc;
  for (const s of [-1, 1]) { g.save(); g.lineWidth = 6 * esc; g.strokeStyle = TINTA; g.beginPath(); g.arc(olhos.x + s * dx, olhos.y, r, 0, Math.PI * 2); g.stroke(); g.restore(); }
  traco(g, [[olhos.x - dx + r, olhos.y], [olhos.x + dx - r, olhos.y]], 5 * esc, { seed, tremor: 0.3 });
}

// ---------------------------------------------------------------- adesivo redondo (o "7" por cima do "5")
function adesivo(g, x, y, r, txt, { entra = 1, rot = -0.15, cor = '#ffd23f' } = {}) {
  if (entra <= 0) return;
  const e = entra < 1 ? lerp(1.6, 1, D.saida(entra)) : 1;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(e, e);
  forma(g, elipsePts(0, 0, r, r, 16), cor, { seed: 1900, linha: 5 });
  g.fillStyle = TINTA; g.font = `${r * 1.25}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, r * 0.08);
  g.restore();
}

module.exports = { relogioInterno, etiquetaFabrica, barraca, fogueira, lampadaSol, coneSol, caixa, calendario, cobertorDeitado, oculos, adesivo };

// Objetos criados no episódio 2 (22/11/2026). Todos reutilizáveis nos próximos episódios.
//   copo(g, x, y, { nivel, rot, esc })            copo d'água; (x, y) = fundo do copo; nivel 0..1
//   pergaminho(g, x, y0, y1, itens, { q, destaque, larg, curvaChao }) lista comprida pendurada no vidro
//   postit(g, x, y, txt, { rot, cai })            post-it amarelo; cai 0..1 descola e cai
//   bolinha(g, x, y, r, seed)                     papel amassado (calendário rasgado)
//   pilhaPapel(g, x, y, n)                        pilha de n bolinhas no chão (n pode ser fracionário: a última entra)
//   tracos(g, x, y, n, { q })                     marcas de contagem ("||||") no vidro
//   checklist(g, x, y, titulo, feitos, { total, q })  lista de 10 caixinhas presa no vidro
//   toalha(g, r, esc, t)                          toalha nos ombros da Cobaia (usa o retorno de cobaia())
//   nariz(g, x, y, esc, tipo)                     desenho à mão do nariz (ficha do cirurgião): 'antes' | 'depois'
const D = require('./desenho');
const { forma, traco, elipsePts, lerp, clamp, hash, TINTA } = D;

function copo(g, x, y, { nivel = 1, rot = 0, esc = 1, seed = 3000 } = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(esc, esc);
  const w0 = 17, w1 = 22, h = 58; // fundo mais estreito que a boca
  const pts = [[-w0, 0], [w0, 0], [w1, -h], [-w1, -h]];
  // água: a superfície fica na horizontal do mundo (compensa o giro do copo)
  const n = clamp(nivel);
  if (n > 0.02) {
    g.save(); D.caminho(g, pts, true, seed, 0.3); g.clip();
    g.rotate(-rot);
    const ys = -h * 0.92 * n;
    g.fillStyle = 'rgba(120,190,235,0.75)'; g.fillRect(-60, ys, 120, 120);
    g.fillStyle = 'rgba(255,255,255,0.55)'; g.fillRect(-60, ys, 120, 3);
    g.restore();
  }
  g.save(); g.globalAlpha = 0.28; forma(g, pts, '#e8f4fb', { seed, linha: 0, reto: true }); g.restore();
  traco(g, [...pts, pts[0]], 4, { seed: seed + 1, tremor: 0.3 });
  traco(g, [[-w1 + 6, -h + 8], [-w0 + 5, -10]], 3, { seed: seed + 2, tinta: 'rgba(255,255,255,0.8)', tremor: 0.2 }); // brilho
  g.restore();
}

// lista comprida: topo preso no vidro (fita), desce até o chão e faz uma curva no fim.
// q 0..1 = quanto já desenrolou; destaque = índice do item que está sendo lido (fica em negrito vermelho).
function pergaminho(g, x, y0, y1, itens, { q = 1, destaque = -1, larg = 300, seed = 3100, riscados = [] } = {}) {
  const yb = lerp(y0 + 30, y1, D.saida(clamp(q)));
  g.save();
  forma(g, [[x - larg / 2, y0], [x + larg / 2, y0], [x + larg / 2 + 3, yb], [x - larg / 2 - 3, yb]], '#fbf7ec', { seed, linha: 4, reto: true });
  // pauta
  g.save(); D.caminho(g, [[x - larg / 2, y0], [x + larg / 2, y0], [x + larg / 2, yb], [x - larg / 2, yb]], true, seed, 0); g.clip();
  g.strokeStyle = '#c9d6e3'; g.lineWidth = 2;
  const passo = (y1 - y0 - 70) / itens.length;
  for (let i = 0; i <= itens.length; i++) { const yy = y0 + 70 + i * passo - 6; g.beginPath(); g.moveTo(x - larg / 2, yy); g.lineTo(x + larg / 2, yy); g.stroke(); }
  g.fillStyle = '#c8323a'; g.font = '34px Archivo'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.fillText('HÁBITOS', x, y0 + 46);
  itens.forEach((t, i) => {
    const yy = y0 + 70 + (i + 1) * passo - 16;
    if (yy > yb - 6) return;
    const on = i === destaque;
    g.fillStyle = on ? '#c8323a' : '#1d3d8f'; g.font = `${on ? 34 : 30}px Kalam`; g.textAlign = 'left';
    g.fillText(`${i + 1}. ${t}`, x - larg / 2 + 18, yy);
    if (riscados.includes(i)) traco(g, [[x - larg / 2 + 14, yy - 10], [x + larg / 2 - 14, yy - 12]], 5, { seed: seed + 20 + i, tinta: '#c8323a', tremor: 0.5 });
  });
  g.restore();
  // rolo no fim (enquanto desenrola) ou a ponta curvada no chão
  forma(g, elipsePts(x, yb, larg / 2 + 8, 16, 14), '#efe8d6', { seed: seed + 3, linha: 4 });
  // fita no topo
  g.fillStyle = 'rgba(235,225,170,0.9)'; g.fillRect(x - 40, y0 - 14, 80, 26);
  g.restore();
}

function postit(g, x, y, txt, { rot = 0.06, cai = 0, seed = 3200, tam = 40 } = {}) {
  const c = clamp(cai);
  g.save(); g.translate(x + 30 * c, y + 640 * c * c); g.rotate(rot + 0.9 * c + Math.sin(c * 9) * 0.15);
  forma(g, [[-62, -58], [62, -58], [62, 50], [56, 60], [-62, 60]], '#ffe36e', { seed, linha: 4, reto: true });
  g.fillStyle = '#1d3d8f'; g.font = `${tam}px Kalam`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(txt, 0, 4);
  g.restore();
}

function bolinha(g, x, y, r, seed) {
  const pts = [];
  for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2; const k = 0.78 + 0.3 * hash(seed + i); pts.push([x + Math.cos(a) * r * k, y + Math.sin(a) * r * k * 0.82]); }
  forma(g, pts, '#f4efe2', { seed, linha: 3.5, reto: true });
  for (let i = 0; i < 3; i++) traco(g, [[x - r * 0.5 + hash(seed + 20 + i) * r * 0.4, y - r * 0.4 + i * r * 0.3], [x + r * 0.2 * hash(seed + 30 + i), y - r * 0.1 + i * r * 0.25]], 2.5, { seed: seed + 40 + i, tinta: '#c8323a', tremor: 0.6 });
}
// pilha: as bolinhas se ajeitam num monte em volta de (x, y) no chão
function pilhaPapel(g, x, y, n) {
  const total = Math.ceil(n);
  for (let i = 0; i < total; i++) {
    const entra = i < Math.floor(n) ? 1 : n - Math.floor(n);
    if (entra <= 0) continue;
    const anel = Math.floor(Math.sqrt(i)), ang = i * 2.4;
    const px = x + Math.cos(ang) * anel * 26 + (hash(i * 3) - 0.5) * 10;
    const py = y - anel * 4 - (i > 6 ? 18 : 0) - (i > 9 ? 14 : 0) - 26 * (1 - D.saida(entra));
    bolinha(g, px, py, 20, 3300 + i * 7);
  }
}
function tracos(g, x, y, n, { q = 1, cor = '#c8323a', tempos = null, t = 0 } = {}) { // giz de cera vermelho (o mesmo do X no calendário)
  // tempos = [{ t, d }] por traço: cada traço cresce de cima para baixo no seu instante (sincronizado com o som)
  for (let i = 0; i < n; i++) {
    const e = tempos ? clamp((t - tempos[i].t) / tempos[i].d) : (i < Math.floor(n * clamp(q) + 1e-6) ? 1 : 0);
    if (e <= 0) continue;
    const grupo = Math.floor(i / 5), k = i % 5, gx = x + grupo * 92;
    const [a, b] = k < 4 ? [[gx + k * 16, y], [gx + k * 16 + 2, y + 62]] : [[gx - 8, y + 50], [gx + 62, y + 10]];
    traco(g, [a, [lerp(a[0], b[0], e), lerp(a[1], b[1], e)]], 6, { seed: 3400 + i, tinta: cor, tremor: 0.5 });
  }
}
function checklist(g, x, y, titulo, feitos, { total = 10, q = 1, seed = 3500 } = {}) {
  const w = 220, h = 70 + total * 30;
  g.save(); g.translate(x, y); g.rotate(-0.03);
  forma(g, [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]], '#fbf7ec', { seed, linha: 4, reto: true });
  g.fillStyle = 'rgba(235,225,170,0.9)'; g.fillRect(-36, -14, 72, 26);
  g.fillStyle = '#c8323a'; g.font = '34px Archivo'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(titulo, 0, 34);
  const vis = feitos * clamp(q);
  for (let i = 0; i < total; i++) {
    const yy = 76 + i * 30;
    g.strokeStyle = '#5b6170'; g.lineWidth = 3; g.strokeRect(-w / 2 + 22, yy - 11, 22, 22);
    traco(g, [[-w / 2 + 58, yy], [w / 2 - 24, yy]], 3, { seed: seed + 10 + i, tinta: '#9aa6b5', tremor: 0.6 });
    const e = clamp(vis - i);
    if (e > 0) traco(g, [[-w / 2 + 22, yy - 2], [-w / 2 + 30, yy + 8], [-w / 2 + 30 + 20 * e, yy - 16 * e]], 5, { seed: seed + 30 + i, tinta: '#2f8a4f', tremor: 0.3 });
  }
  g.restore();
}
// toalha na cabeça (saiu do banho gelado): cobre o alto da cabeça e as orelhas; duas abas caem ao lado do rosto
function toalha(g, r, esc, t, { treme = 0 } = {}) {
  const dx = treme * 3 * Math.sin(t * 60);
  const cx = r.olhos.x + dx, cy = r.olhos.y; // altura dos olhos
  const k = esc;
  const arco = []; for (let i = 0; i <= 16; i++) { const a = Math.PI + (i / 16) * Math.PI; arco.push([cx + Math.cos(a) * 178 * k, cy - 40 * k + Math.sin(a) * 150 * k]); }
  forma(g, [[cx - 184 * k, cy + 120 * k], ...arco, [cx + 184 * k, cy + 120 * k], [cx + 126 * k, cy + 128 * k], [cx + 136 * k, cy - 40 * k],
    [cx + 60 * k, cy - 130 * k], [cx - 60 * k, cy - 130 * k], [cx - 136 * k, cy - 40 * k], [cx - 126 * k, cy + 128 * k]], '#f2f7fb', { seed: 3600, linha: 5 * k });
  for (let j = 0; j < 3; j++) traco(g, [[cx - 120 * k + j * 120 * k, cy - 150 * k], [cx - 100 * k + j * 100 * k, cy - 175 * k]], 4 * k, { seed: 3620 + j, tinta: '#8cc3e6', tremor: 0.4 });
  for (const s of [-1, 1]) traco(g, [[cx + s * 160 * k, cy + 40 * k], [cx + s * 150 * k, cy + 110 * k]], 4 * k, { seed: 3630 + s, tinta: '#8cc3e6', tremor: 0.4 });
}
// nariz desenhado à caneta, de perfil (a ficha do cirurgião plástico de 1960)
function nariz(g, x, y, esc, tipo, q = 1) {
  const p = tipo === 'antes'
    ? [[-60, -120], [-40, -80], [-10, -50], [30, -10], [55, 30], [40, 48], [5, 50], [-15, 70], [-40, 82]]
    : [[-60, -120], [-48, -80], [-34, -45], [-12, -5], [10, 30], [0, 44], [-18, 50], [-30, 70], [-46, 82]];
  const pts = p.map(([a, b]) => [x + a * esc, y + b * esc]);
  const n = Math.max(2, Math.ceil(pts.length * clamp(q)));
  traco(g, pts.slice(0, n), 6, { seed: tipo === 'antes' ? 3700 : 3710, tinta: '#1d3d8f', tremor: 0.4 });
  if (tipo === 'depois' && q >= 1) { // curativo de cirurgia
    g.save(); g.translate(x - 20 * esc, y - 40 * esc); g.rotate(0.9);
    forma(g, [[-34 * esc, -10 * esc], [34 * esc, -10 * esc], [34 * esc, 10 * esc], [-34 * esc, 10 * esc]], '#f3d7c3', { seed: 3720, linha: 3, reto: true });
    g.restore();
  }
}
module.exports = { copo, pergaminho, postit, bolinha, pilhaPapel, tracos, checklist, toalha, nariz };

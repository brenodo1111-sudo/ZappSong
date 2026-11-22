// Kit do experimento: objetos que voltam em todo episódio do canal.
// A mão do pesquisador (luva azul), o despertador, o livro, o celular, a prancheta com o
// protocolo, o gráfico desenhado à mão, a etiqueta do dia e o carimbo do veredito.
// Todo texto vem do episódio (arquivo de idioma), nunca fixo aqui.
const D = require('./desenho');
const { createCanvas } = require('@napi-rs/canvas');
const { forma, traco, elipsePts, lerp, clamp, TINTA } = D;

const COR = {
  luva: '#8cc3e6', luvaSombra: '#6aa6cf', jaleco: '#f4f3ee', jalecoSombra: '#d7d6cf',
  papel: '#fbf7ec', linhaPapel: '#c9d6e3', prancheta: '#9b6a3c', clipe: '#b9bcc2',
  vermelho: '#c8323a', caneta: '#1d3d8f', metal: '#c9ccd2', metalEsc: '#8d9199',
  sino: '#d8463b', sinoEsc: '#a8302a',
};

// ---------------------------------------------------------------- mão do pesquisador
// (x, y) = centro da palma; ang = direção do braço (de onde ele vem: -PI/2 = vem de cima);
// pinca 0 aberta .. 1 dedão e indicador juntos. esc = tamanho.
function luva(g, x, y, ang = -Math.PI / 2, { pinca = 0, esc = 1, seed = 300, aponta = 0 } = {}) {
  const L = 5 / esc;
  g.save(); g.translate(x, y); g.rotate(ang + Math.PI / 2); g.scale(esc, esc);
  // manga do jaleco até fora do quadro (para cima no referencial da mão)
  forma(g, [[-62, -70], [62, -70], [70, -900], [-70, -900]], COR.jaleco, { seed, linha: L, reto: true });
  traco(g, [[-50, -96], [50, -96]], L * 0.8, { seed: seed + 1, tremor: 0.5, tinta: COR.jalecoSombra });
  // punho da luva
  forma(g, [[-50, -82], [50, -82], [46, -20], [-46, -20]], COR.luva, { seed: seed + 2, linha: L, reto: true });
  // dedos (apontam para +y no referencial)
  const dedos = [[-34, 0.15], [-11, 0.05], [12, 0], [34, -0.1]];
  dedos.forEach(([dx, a], i) => {
    const fecha = i === 0 ? aponta * 0 : aponta; // indicador (i = 0) fica esticado quando aponta
    const comp = (i === 0 ? 92 : 84 - i * 6) * (1 - fecha * 0.55) * (i === 0 ? 1 - pinca * 0.25 : 1);
    const ax = dx + Math.sin(a + (i === 0 ? pinca * 0.5 : 0)) * comp;
    D.membro(g, [[dx, 20], [dx * 1.02, 20 + comp * 0.5], [ax, 20 + comp]], 22, COR.luva, { seed: seed + 3 + i, borda: L });
  });
  // palma
  forma(g, elipsePts(0, 10, 56, 50, 14), COR.luva, { seed: seed + 8, linha: L });
  // dedão: vai em direção ao indicador quando faz pinça
  const pol = { x: lerp(66, -18, pinca), y: lerp(40, 100, pinca) };
  D.membro(g, [[44, 6], [58, 24], [pol.x, pol.y]], 24, COR.luva, { seed: seed + 9, borda: L });
  traco(g, [[-20, 30], [-4, 38]], L * 0.6, { seed: seed + 10, tremor: 0.4, tinta: COR.luvaSombra });
  g.restore();
}

// ---------------------------------------------------------------- despertador de dois sinos
// hora em minutos desde a meia-noite (aceita fração). toca 0..1: martelo e tremida.
function despertador(g, x, y, r, { min = 0, toca = 0, t = 0, seed = 400 } = {}) {
  const L = 5 * (r / 60) / Math.max(0.25, D.linhaK.k ? 1 : 1);
  const tr = toca ? { dx: Math.sin(t * 2 * Math.PI * 22) * 3 * toca * (r / 60), r: Math.sin(t * 2 * Math.PI * 22 + 1) * 0.06 * toca } : { dx: 0, r: 0 };
  g.save(); g.translate(x + tr.dx, y); g.rotate(tr.r);
  const k = r / 60, Lk = 5 * k;
  // pés
  traco(g, [[-34 * k, 50 * k], [-46 * k, 74 * k]], Lk * 2.2, { seed: seed + 1 });
  traco(g, [[34 * k, 50 * k], [46 * k, 74 * k]], Lk * 2.2, { seed: seed + 2 });
  // sinos e martelo
  const mart = toca ? Math.sin(t * 2 * Math.PI * 22) : 0;
  for (const s of [-1, 1]) {
    const bx = s * 38 * k, by = -56 * k;
    forma(g, elipsePts(bx, by, 28 * k, 22 * k, 12, s * 0.5), COR.sino, { seed: seed + 3 + s, linha: Lk });
    forma(g, elipsePts(bx - s * 4 * k, by - 6 * k, 10 * k, 6 * k, 8, s * 0.5), '#ef7a6e', { seed: seed + 5 + s, linha: 0 });
  }
  traco(g, [[0, -60 * k], [0, -80 * k]], Lk * 1.4, { seed: seed + 7 });
  traco(g, [[0, -80 * k], [mart * 26 * k, -86 * k]], Lk * 1.4, { seed: seed + 8 });
  forma(g, elipsePts(mart * 26 * k, -86 * k, 7 * k, 7 * k, 8), COR.metal, { seed: seed + 9, linha: Lk * 0.8 });
  // corpo e mostrador
  forma(g, elipsePts(0, 0, 60 * k, 60 * k, 16), COR.sino, { seed: seed + 10, linha: Lk });
  forma(g, elipsePts(0, 0, 47 * k, 47 * k, 16), '#fbf7ec', { seed: seed + 11, linha: Lk * 0.8 });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, r0 = (i % 3 ? 40 : 36) * k;
    traco(g, [[Math.sin(a) * r0, -Math.cos(a) * r0], [Math.sin(a) * 44 * k, -Math.cos(a) * 44 * k]], Lk * (i % 3 ? 0.5 : 0.8), { seed: seed + 12 + i, tremor: 0.2 });
  }
  const h = (min / 60) % 12, m = min % 60;
  const ah = (h / 12) * Math.PI * 2, am = (m / 60) * Math.PI * 2;
  traco(g, [[0, 0], [Math.sin(ah) * 24 * k, -Math.cos(ah) * 24 * k]], Lk * 1.3, { seed: seed + 30, tremor: 0.2 });
  traco(g, [[0, 0], [Math.sin(am) * 37 * k, -Math.cos(am) * 37 * k]], Lk * 0.9, { seed: seed + 31, tremor: 0.2 });
  // ponteiro do alarme (amarelo) nas 5h
  const aa = (5 / 12) * Math.PI * 2;
  traco(g, [[0, 0], [Math.sin(aa) * 30 * k, -Math.cos(aa) * 30 * k]], Lk * 0.55, { seed: seed + 32, tremor: 0.2, tinta: '#e0a22a' });
  forma(g, elipsePts(0, 0, 5 * k, 5 * k, 8), TINTA, { seed: seed + 33, linha: 0 });
  g.restore();
}

// ---------------------------------------------------------------- livro (capa em pé ou deitado)
// aberto 0 fechado .. 1 aberto; titulo: linhas da capa
function livro(g, x, y, larg, { rot = 0, aberto = 0, titulo = [], seed = 500, cor = '#f2b23a', deitado = 0 } = {}) {
  const k = larg / 200, L = 5 * k;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, lerp(1, 0.32, deitado));
  if (aberto > 0.02) {
    const w = 200 * k, h = 260 * k;
    forma(g, [[-w * aberto, -h / 2], [0, -h / 2 + 8 * k], [0, h / 2], [-w * aberto, h / 2 - 4 * k]], '#fbf7ec', { seed, linha: L, reto: true });
    forma(g, [[0, -h / 2 + 8 * k], [w, -h / 2], [w, h / 2 - 4 * k], [0, h / 2]], '#fbf7ec', { seed: seed + 1, linha: L, reto: true });
    for (let i = 0; i < 7; i++) {
      const yy = -h / 2 + 40 * k + i * 28 * k;
      traco(g, [[20 * k, yy], [w - 22 * k, yy]], L * 0.35, { seed: seed + 2 + i, tremor: 0.3, tinta: '#9a96a6' });
      if (aberto > 0.6) traco(g, [[-w * aberto + 20 * k, yy], [-22 * k, yy]], L * 0.35, { seed: seed + 12 + i, tremor: 0.3, tinta: '#9a96a6' });
    }
  } else {
    const w = 200 * k, h = 260 * k;
    forma(g, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], cor, { seed, linha: L, reto: true });
    traco(g, [[-w / 2 + 16 * k, -h / 2 + 4 * k], [-w / 2 + 16 * k, h / 2 - 4 * k]], L * 0.6, { seed: seed + 1, tremor: 0.3 });
    // sol nascendo na capa (embaixo), título em cima, ajustado à largura
    g.save(); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip();
    forma(g, elipsePts(8 * k, 104 * k, 50 * k, 50 * k, 14), '#fbf7ec', { seed: seed + 2, linha: L * 0.8 });
    g.restore();
    traco(g, [[-w / 2 + 20 * k, 104 * k], [w / 2 - 6 * k, 104 * k]], L * 0.8, { seed: seed + 3, tremor: 0.3 });
    g.fillStyle = TINTA; g.textAlign = 'center'; g.textBaseline = 'middle';
    const tams = [50, 50, 20], ys = [-88, -36, 14];
    titulo.forEach((ln, i) => {
      let tm = (tams[i] || 20) * k; g.font = `${tm}px Archivo`;
      const mw = g.measureText(ln).width, max = w - 44 * k;
      if (mw > max) { tm *= max / mw; g.font = `${tm}px Archivo`; }
      g.fillText(ln, 8 * k, (ys[i] ?? 14 + i * 26) * k);
    });
  }
  g.restore();
}

// ---------------------------------------------------------------- celular (tela acesa)
function celular(g, x, y, alt, { rot = 0, acesa = 1, seed = 520, t = 0 } = {}) {
  const k = alt / 120, L = 4 * k;
  g.save(); g.translate(x, y); g.rotate(rot);
  forma(g, [[-32 * k, -60 * k], [32 * k, -60 * k], [32 * k, 60 * k], [-32 * k, 60 * k]], '#2a2833', { seed, linha: L, reto: true });
  g.fillStyle = acesa > 0 ? `rgba(150,205,255,${0.35 + 0.65 * acesa})` : '#1a1920';
  g.fillRect(-26 * k, -52 * k, 52 * k, 100 * k);
  if (acesa > 0) { // conteúdo rolando
    g.save(); g.beginPath(); g.rect(-26 * k, -52 * k, 52 * k, 100 * k); g.clip();
    const off = (t * 60) % 30;
    for (let i = -1; i < 5; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,0.75)' : 'rgba(255,140,170,0.7)'; g.fillRect(-20 * k, (-50 + i * 30 - off) * k, 40 * k, 18 * k); }
    g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- etiqueta do dia (presa no vidro)
function etiqueta(g, x, y, txt, { rot = -0.05, entra = 1, seed = 540, fonte = 'Kalam', tam = 54 } = {}) {
  if (entra <= 0) return;
  g.save(); g.translate(x, y); g.rotate(rot); const e = D.voltaAtras(clamp(entra)); g.scale(e, e);
  forma(g, [[-90, -42], [90, -42], [90, 42], [-90, 42]], COR.papel, { seed, linha: 4, reto: true });
  g.fillStyle = 'rgba(235,225,170,0.85)'; g.fillRect(-36, -56, 72, 26); // fita
  g.fillStyle = COR.caneta; g.font = `${tam}px ${fonte}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(txt, 0, 6);
  g.restore();
}

// ---------------------------------------------------------------- texto escrito à mão (revela da esquerda)
// q 0..1 do quanto já foi escrito; devolve a ponta da caneta { x, y }
function escreve(g, txt, x, y, tam, q, { fonte = 'Kalam', cor = COR.caneta, alinha = 'left' } = {}) {
  g.save(); g.font = `${tam}px ${fonte}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  const w = g.measureText(txt).width, x0 = alinha === 'center' ? x - w / 2 : x;
  const ate = w * clamp(q);
  g.beginPath(); g.rect(x0 - 10, y - tam * 1.2, ate + 10, tam * 1.7); g.clip();
  g.fillStyle = cor; g.fillText(txt, x0, y);
  g.restore();
  return { x: x0 + ate, y: y - tam * 0.25 + Math.sin(q * 60) * tam * 0.12 };
}

// ---------------------------------------------------------------- prancheta com papel
function prancheta(g, x, y, larg, { rot = 0, seed = 560 } = {}) {
  const k = larg / 900, L = 6 * k, h = 1200 * k, w = larg;
  g.save(); g.translate(x, y); g.rotate(rot);
  g.fillStyle = 'rgba(20,16,30,0.25)'; g.fillRect(-w / 2 + 18 * k, -h / 2 + 22 * k, w, h); // sombra
  forma(g, [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], COR.prancheta, { seed, linha: L, reto: true });
  forma(g, [[-w / 2 + 40 * k, -h / 2 + 70 * k], [w / 2 - 40 * k, -h / 2 + 70 * k], [w / 2 - 40 * k, h / 2 - 40 * k], [-w / 2 + 40 * k, h / 2 - 40 * k]], COR.papel, { seed: seed + 1, linha: L * 0.7, reto: true });
  for (let i = 0; i < 18; i++) {
    const yy = -h / 2 + 220 * k + i * 52 * k;
    if (yy > h / 2 - 70 * k) break;
    g.fillStyle = COR.linhaPapel; g.fillRect(-w / 2 + 60 * k, yy, w - 120 * k, 2 * k);
  }
  g.fillStyle = COR.vermelho; g.fillRect(-w / 2 + 120 * k, -h / 2 + 90 * k, 2.5 * k, h - 150 * k);
  forma(g, [[-170 * k, -h / 2 - 30 * k], [170 * k, -h / 2 - 30 * k], [150 * k, -h / 2 + 90 * k], [-150 * k, -h / 2 + 90 * k]], COR.clipe, { seed: seed + 2, linha: L, reto: true });
  forma(g, elipsePts(0, -h / 2 - 2 * k, 26 * k, 14 * k, 10), COR.metalEsc, { seed: seed + 3, linha: L * 0.8 });
  g.restore();
}

// ---------------------------------------------------------------- carimbo do veredito
// u = tempo desde a batida (negativo: ainda não bateu). Entra de cima grande e bate.
function carimbo(g, x, y, linhas, u, { rot = -0.12, tam = 110, cor = COR.vermelho, seed = 600 } = {}) {
  if (u < -0.09) return;
  const key = linhas.join('|') + tam + cor;
  if (!carimbo.cache[key]) { // a arte do carimbo (com falhas de tinta) é feita uma vez numa tela própria
    const m = createCanvas(10, 10).getContext('2d');
    m.font = `${tam}px Archivo`;
    const w = Math.max(...linhas.map((l) => m.measureText(l).width)) + tam * 0.6, h = linhas.length * tam * 1.05 + tam * 0.45;
    const c = createCanvas(Math.ceil(w + 20), Math.ceil(h + 20)), s = c.getContext('2d');
    s.translate(c.width / 2, c.height / 2);
    s.strokeStyle = cor; s.lineWidth = tam * 0.09; s.lineJoin = 'round';
    s.strokeRect(-w / 2, -h / 2, w, h);
    s.strokeRect(-w / 2 + tam * 0.12, -h / 2 + tam * 0.12, w - tam * 0.24, h - tam * 0.24);
    s.fillStyle = cor; s.font = `${tam}px Archivo`; s.textAlign = 'center'; s.textBaseline = 'middle';
    linhas.forEach((l, i) => s.fillText(l, 0, (i - (linhas.length - 1) / 2) * tam * 1.05));
    s.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 90; i++) {
      const px = (D.hash(seed + i) - 0.5) * w, py = (D.hash(seed + i * 1.7) - 0.5) * h;
      s.beginPath(); s.arc(px, py, 1.5 + D.hash(seed + i * 2.3) * tam * 0.05, 0, Math.PI * 2); s.fill();
    }
    carimbo.cache[key] = c;
  }
  const c = carimbo.cache[key];
  const q = clamp((u + 0.09) / 0.09);
  const esc = lerp(1.6, 1, q * q), alfa = lerp(0.2, 0.92, q);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(esc, esc); g.globalAlpha = alfa;
  g.drawImage(c, -c.width / 2, -c.height / 2);
  g.restore();
}
carimbo.cache = {};

module.exports = { COR, luva, despertador, livro, celular, etiqueta, escreve, prancheta, carimbo };

// O HABITAT: o cenário fixo do canal. Um terrário de vidro em cima da bancada do laboratório,
// mobiliado como uma quitinete de gente (cama, criado-mudo, abajur, despertador, bebedouro).
// Do lado de fora do vidro, desfocado, fica o laboratório do pesquisador.
// Coordenadas do mundo: 1920 x 1080 no plano geral (câmera cx 960, cy 540, z 1).
const { createCanvas } = require('@napi-rs/canvas');
const D = require('./desenho');
const { forma, traco, elipsePts, lerp, clamp, hash, TINTA } = D;

const HAB = {
  chao: 830,            // linha onde os móveis tocam a maravalha
  pe: 862,              // linha onde a Cobaia pisa no plano geral
  vidroE: 70, vidroD: 1850, topo: 70,
  cama: { x0: 170, x1: 700, colchao: 640, estrado: 700, pes: 830, travesseiro: [205, 345] },
  criado: { x0: 760, x1: 960, topo: 660, pes: 830 },
  relogio: { x: 822, y: 616, r: 40 },
  abajur: { x: 905, base: 660 },
  bebedouro: { x: 1755, y0: 250, y1: 560 },
  pote: { x: 1560, y: 846 },
  etiqueta: { x: 250, y: 190 },
  escala: 0.82,         // escala da Cobaia de pé no plano geral
};

// ---------------------------------------------------------------- fundo: laboratório desfocado (em cache)
const CACHE = {};
function fundo(estado = 'noite') {
  if (CACHE[estado]) return CACHE[estado];
  const W = 2400, H = 1500, c = createCanvas(W, H), g = c.getContext('2d');
  g.translate(240, 210); // o mundo vai de -240 a 2160 em x e de -210 a 1290 em y
  const noite = estado === 'noite';
  g.fillStyle = noite ? '#28304a' : '#9fb3c8'; g.fillRect(-240, -210, W, H);
  // azulejo da parede do laboratório
  g.strokeStyle = noite ? 'rgba(160,180,220,0.10)' : 'rgba(255,255,255,0.35)'; g.lineWidth = 3;
  for (let x = -240; x < 2160; x += 120) { g.beginPath(); g.moveTo(x, -210); g.lineTo(x, 760); g.stroke(); }
  for (let y = -210; y < 760; y += 120) { g.beginPath(); g.moveTo(-240, y); g.lineTo(2160, y); g.stroke(); }
  // prateleira com frascos
  g.fillStyle = noite ? '#1c2236' : '#7d8ea3'; g.fillRect(-100, 300, 1250, 26);
  const frascos = [[0, 90, '#5fae8f'], [110, 130, '#d9a94b'], [230, 70, '#c86b6b'], [330, 150, '#6f95c9'], [470, 100, '#5fae8f'], [600, 120, '#b37cc4'], [760, 80, '#d9a94b'], [880, 140, '#6f95c9'], [1010, 95, '#c86b6b']];
  for (const [x, h, cor] of frascos) {
    g.fillStyle = noite ? 'rgba(120,140,190,0.35)' : cor; g.globalAlpha = noite ? 1 : 0.8;
    g.beginPath(); g.roundRect(x, 300 - h, 70, h, 14); g.fill();
    g.fillRect(x + 22, 300 - h - 30, 26, 34);
  }
  g.globalAlpha = 1;
  // janela grande do laboratório (à direita)
  g.fillStyle = noite ? '#141a2c' : '#dfeaf2'; g.fillRect(1300, 40, 700, 520);
  if (noite) { g.fillStyle = 'rgba(255,240,200,0.9)'; for (let i = 0; i < 40; i++) g.fillRect(1310 + hash(i) * 680, 60 + hash(i * 3.1) * 320, 3, 3); g.fillStyle = '#e8e3c8'; g.beginPath(); g.arc(1820, 150, 44, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = noite ? '#0d1120' : '#8c9db0'; g.lineWidth = 18; g.strokeRect(1300, 40, 700, 520);
  g.beginPath(); g.moveTo(1650, 40); g.lineTo(1650, 560); g.stroke();
  // bancada do laboratório (onde o terrário está)
  g.fillStyle = noite ? '#1a1e2c' : '#c9cfd6'; g.fillRect(-240, 620, W, 900);
  // desfoque: o lado de fora do vidro fica longe
  const b = createCanvas(W, H), bg = b.getContext('2d');
  bg.filter = 'blur(14px)'; bg.drawImage(c, 0, 0);
  CACHE[estado] = b;
  return b;
}

// maravalha (o chão do terrário): lascas claras, em cache
let CHAO = null;
function chao() {
  if (CHAO) return CHAO;
  const W = 2400, H = 520, c = createCanvas(W, H), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#d9bf8c'); gr.addColorStop(1, '#c4a46f');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 2600; i++) {
    const x = hash(i * 1.3) * W, y = Math.pow(hash(i * 2.7), 0.8) * H, s = 0.4 + (y / H) * 1.1;
    g.save(); g.translate(x, y); g.rotate(hash(i * 5.1) * Math.PI); g.scale(s, s * 0.55);
    g.fillStyle = hash(i * 7.7) > 0.5 ? '#ecd7a8' : '#b8955f';
    g.beginPath(); g.ellipse(0, 0, 9 + hash(i) * 10, 4 + hash(i * 9) * 3, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  g.fillStyle = 'rgba(70,50,30,0.25)'; g.fillRect(0, 0, W, 14); // sombra na parede de vidro de trás
  CHAO = c;
  return c;
}

// ---------------------------------------------------------------- vidro do terrário
function vidro(g, noite) {
  // reflexos no vidro de trás
  g.save(); g.globalAlpha = noite ? 0.06 : 0.12; g.fillStyle = '#ffffff';
  for (const [x, w] of [[300, 60], [390, 18], [1290, 80], [1400, 24]]) {
    g.beginPath(); g.moveTo(x, HAB.topo); g.lineTo(x + w, HAB.topo); g.lineTo(x + w - 260, HAB.chao); g.lineTo(x - 260, HAB.chao); g.closePath(); g.fill();
  }
  g.restore();
  // borda de cima (o terrário é aberto em cima: é por ali que entra a mão)
  g.fillStyle = noite ? 'rgba(170,200,230,0.20)' : 'rgba(200,225,240,0.45)';
  g.fillRect(-300, HAB.topo - 12, 2520, 14);
  // quinas de vidro e silicone
  for (const x of [HAB.vidroE, HAB.vidroD]) {
    g.fillStyle = noite ? 'rgba(170,200,230,0.18)' : 'rgba(220,235,245,0.5)'; g.fillRect(x - 14, -300, 28, 1700);
    g.fillStyle = 'rgba(40,60,70,0.35)'; g.fillRect(x - 3, -300, 6, 1700);
  }
}

// ---------------------------------------------------------------- móveis
function cama(g, { coberta = true, seed = 700 } = {}) {
  const C = HAB.cama;
  // pés e estrado
  forma(g, [[C.x0 + 10, C.estrado], [C.x0 + 34, C.estrado], [C.x0 + 34, C.pes], [C.x0 + 10, C.pes]], '#8a5a34', { seed, reto: true });
  forma(g, [[C.x1 - 34, C.estrado], [C.x1 - 10, C.estrado], [C.x1 - 10, C.pes], [C.x1 - 34, C.pes]], '#8a5a34', { seed: seed + 1, reto: true });
  forma(g, [[C.x0 - 10, C.colchao - 140], [C.x0 + 26, C.colchao - 140], [C.x0 + 26, C.pes], [C.x0 - 10, C.pes]], '#9b6a3c', { seed: seed + 2, reto: true }); // cabeceira
  forma(g, [[C.x0, C.estrado - 8], [C.x1, C.estrado - 8], [C.x1, C.estrado + 26], [C.x0, C.estrado + 26]], '#9b6a3c', { seed: seed + 3, reto: true });
  // colchão
  forma(g, [[C.x0 + 20, C.colchao], [C.x1, C.colchao], [C.x1 + 6, C.estrado - 6], [C.x0 + 20, C.estrado - 6]], '#eef0f4', { seed: seed + 4, reto: true });
  // travesseiro
  forma(g, elipsePts((C.travesseiro[0] + C.travesseiro[1]) / 2 + 10, C.colchao - 22, 78, 34, 14), '#f7f3ea', { seed: seed + 5 });
}
// cobertor por cima de quem está deitado/sentado (desenhar depois do personagem)
function cobertor(g, { dobra = 0, seed = 720 } = {}) {
  const C = HAB.cama, y0 = lerp(C.colchao + 8, C.colchao + 30, dobra); // na altura da cintura de quem está sentado
  forma(g, [[C.x0 + 290 - 70, y0 + 6], [C.x0 + 330, y0 - 8], [C.x1 - 30, y0 - 4], [C.x1 + 14, C.colchao + 4], [C.x1 + 18, C.estrado + 30], [C.x0 + 230, C.estrado + 30], [C.x0 + 220, y0 + 30]], '#5b7bb5', { seed });
  traco(g, [[C.x0 + 250, y0 + 26], [C.x0 + 360, y0 + 14], [C.x1 - 10, y0 + 18]], 5, { seed: seed + 1, tinta: '#f2efe6' });
  for (let i = 0; i < 4; i++) traco(g, [[C.x0 + 300 + i * 90, y0 + 40], [C.x0 + 280 + i * 90, C.estrado + 20]], 3, { seed: seed + 2 + i, tinta: '#49669e', tremor: 0.6 });
}
function criadoMudo(g, seed = 740) {
  const K = HAB.criado;
  forma(g, [[K.x0, K.topo], [K.x1, K.topo], [K.x1, K.pes], [K.x0, K.pes]], '#b07a46', { seed, reto: true });
  forma(g, [[K.x0 - 10, K.topo - 14], [K.x1 + 10, K.topo - 14], [K.x1 + 10, K.topo + 6], [K.x0 - 10, K.topo + 6]], '#c48a52', { seed: seed + 1, reto: true });
  forma(g, [[K.x0 + 22, K.topo + 50], [K.x1 - 22, K.topo + 50], [K.x1 - 22, K.topo + 120], [K.x0 + 22, K.topo + 120]], '#a06c3c', { seed: seed + 2, reto: true });
  forma(g, elipsePts((K.x0 + K.x1) / 2, K.topo + 85, 10, 10, 8), '#e6c27a', { seed: seed + 3, linha: 4 });
}
function abajur(g, acesa, seed = 760) {
  const A = HAB.abajur;
  forma(g, elipsePts(A.x, A.base - 8, 32, 10, 10), '#3e3a48', { seed, linha: 4 });
  traco(g, [[A.x, A.base - 10], [A.x + 4, A.base - 110]], 7, { seed: seed + 1 });
  forma(g, [[A.x - 48, A.base - 108], [A.x + 52, A.base - 108], [A.x + 30, A.base - 176], [A.x - 26, A.base - 176]], acesa ? '#f6d48a' : '#cdb07a', { seed: seed + 2, linha: 5 });
}
function bebedouro(g, seed = 780) {
  const B = HAB.bebedouro;
  forma(g, [[B.x - 50, B.y0], [B.x + 50, B.y0], [B.x + 50, B.y1], [B.x - 50, B.y1]], 'rgba(190,220,240,0.55)', { seed, reto: true, linha: 5 });
  g.fillStyle = 'rgba(90,160,220,0.55)'; g.fillRect(B.x - 44, B.y0 + 90, 88, B.y1 - B.y0 - 94);
  forma(g, [[B.x - 20, B.y1], [B.x + 20, B.y1], [B.x + 20, B.y1 + 30], [B.x - 20, B.y1 + 30]], '#e2604f', { seed: seed + 1, reto: true });
  traco(g, [[B.x, B.y1 + 30], [B.x - 6, B.y1 + 90]], 8, { seed: seed + 2, tinta: '#b9bcc2' });
  forma(g, [[B.x - 64, B.y0 + 130], [B.x + 64, B.y0 + 130], [B.x + 64, B.y0 + 150], [B.x - 64, B.y0 + 150]], '#b9bcc2', { seed: seed + 3, reto: true, linha: 4 });
}
function pote(g, seed = 800) {
  const P = HAB.pote;
  forma(g, [[P.x - 80, P.y - 40], [P.x + 80, P.y - 40], [P.x + 64, P.y + 6], [P.x - 64, P.y + 6]], '#e2604f', { seed, linha: 5 });
  for (let i = 0; i < 9; i++) forma(g, elipsePts(P.x - 56 + i * 14, P.y - 44 - (i % 3) * 5, 10, 6, 6), '#9ccf6a', { seed: seed + 1 + i, linha: 3 });
}

// ---------------------------------------------------------------- o quadro do habitat inteiro (sem personagem)
// estado: 'noite' (abajur aceso) | 'escuro' (tudo apagado, 5h) ; desenhar(g, cam, t, { antes, depois })
function fundoHabitat(g, noite) {
  g.drawImage(fundo(noite ? 'noite' : 'dia'), -240, -210);
  g.drawImage(chao(), -240, HAB.chao - 40);
}

module.exports = { HAB, fundo, chao, fundoHabitat, vidro, cama, cobertor, criadoMudo, abajur, bebedouro, pote };

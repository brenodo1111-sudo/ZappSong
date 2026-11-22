// A COBAIA: o protagonista do canal, desenhado por código.
// Porquinho-da-índia de pé, corpo de ovo sem pescoço, olhos grandes, dentinhos sempre à mostra
// e um topete de três mechas (a silhueta que se reconhece de costas e que continua mexendo depois do corpo).
//
//   cobaia(g, x, y, esc, pose) -> { maos:[{x,y},{x,y}], topo:{x,y}, boca:{x,y}, olhos:{x,y} } em coordenadas do mundo
//
// Origem nos pés (centro, no chão). Altura do corpo: 420 px com esc = 1 (topete: +60 px).
// pose (todos opcionais; os valores neutros estão em NEUTRO):
//   corpo:  sq (estica >0 / achata <0, preservando a área), rot (inclinação, rad), dx, dy (px, dy<0 = no ar)
//   rosto:  vira (-1..1: de frente = 0, três-quartos/perfil para os lados), costas (0/1)
//           olhoX, olhoY (-1..1), pupila (0..1), palpS, palpI (0..1), olheira (0..1), brilho (0..1)
//           sobr (-1..1 sobe/desce), sobrInc (-1 bravo .. 1 preocupado)
//           abre (0..1), cantoE, cantoD (px; + sobe), dentes (0..1), bochecha (0..1)
//           orelha (0 em pé .. 1 caída; <0 arrepiada), topete (rad, a mola), arrepio (0..1)
//   membros: maos [alvoEsq, alvoDir] no espaço do personagem (origem nos pés, sem achatamento; null = repouso)
//            maoForma ['aberta'|'fechada'|'aponta'|'joinha', ...], pes [{x,y},{x,y}] deslocamento de cada pé
//   gesto: nome do contato para o relatório de alcance; contatoMao [bool, bool]: quais mãos tocam o objeto
const D = require('./desenho');
const { forma, traco, elipsePts, olho, lerp, clamp, TINTA } = D;
const { ik, anota } = require('./ik');

const COR = {
  pelo: '#d98a4b', sombra: '#b56a33', creme: '#f8ebd5', cremeSombra: '#e5d0ad',
  nariz: '#e7878b', orelha: '#eba7a0', dente: '#fdfaf2', pata: '#f1c6b1',
  olheira: '#6a3f6e', bochecha: '#ec7d7d', costas: '#c97a3f',
};
const ALTURA = 420;
const L1 = 60, L2 = 56; // braço e antebraço: fixos
const NEUTRO = {
  sq: 0, rot: 0, dx: 0, dy: 0, vira: 0, costas: 0,
  olhoX: 0, olhoY: 0, pupila: 0.5, palpS: 0.1, palpI: 0, olheira: 0, brilho: 0,
  sobr: 0, sobrInc: 0, abre: 0, cantoE: 4, cantoD: 4, dentes: 1, bochecha: 0.35,
  orelha: 0, topete: 0, arrepio: 0,
};

// contorno do corpo: ovo um pouco mais largo embaixo
function pontosCorpo(k = 22) {
  const out = [];
  for (let i = 0; i < k; i++) {
    const a = (i / k) * Math.PI * 2, s = Math.sin(a);
    const rx = 150 * (1 + 0.1 * s), ry = 210;
    out.push([Math.cos(a) * rx, -210 + s * ry]);
  }
  return out;
}
const CORPO = pontosCorpo();
// altura do topo da cabeça (sem topete) num x local, para objetos que caem na cabeça
function topoLocal(x) {
  const u = clamp(x / 150, -0.98, 0.98);
  return -210 - 210 * Math.sqrt(1 - u * u);
}

function corpoPath(g, vira) {
  // focinho aparece na silhueta quando ele vira (três-quartos e perfil): mesmo caminho, união por "nonzero"
  D.caminho(g, CORPO, true, 11, 0.8);
  if (Math.abs(vira) > 0.15) {
    const s = Math.sign(vira), q = clamp((Math.abs(vira) - 0.15) / 0.85);
    D.caminho(g, elipsePts(s * lerp(104, 136, q), -256, lerp(34, 60, q), 46, 12), true, 12, 0.6, true);
  }
}

function mao(g, H, ang, formaMao, L, seed) {
  g.save(); g.translate(H.x, H.y); g.rotate(ang);
  forma(g, elipsePts(0, 0, 19, 17, 10), COR.pata, { seed, linha: L * 0.85 });
  if (formaMao === 'aponta') { // indicador esticado para o lado, os outros dedos dobrados e o polegar por cima
    g.rotate(-ang); const lado = Math.cos(ang) >= 0 ? 1 : -1; g.scale(lado, 1); g.rotate(-0.35);
    forma(g, [[8, -14], [46, -12], [48, -3], [10, -2]], COR.pata, { seed: seed + 1, linha: L * 0.8 });
    forma(g, elipsePts(0, 0, 20, 17, 10), COR.pata, { seed: seed + 5, linha: L * 0.85 });
    traco(g, [[4, 2], [14, 4]], L * 0.55, { seed: seed + 2, tremor: 0.3 });
    traco(g, [[2, 9], [12, 10]], L * 0.55, { seed: seed + 3, tremor: 0.3 });
    forma(g, [[-6, -14], [4, -24], [12, -20], [4, -10]], COR.pata, { seed: seed + 4, linha: L * 0.7 });
  }
  else if (formaMao === 'joinha') { // punho fechado com o polegar para cima (no mundo, não no braço)
    g.rotate(-ang);
    forma(g, [[-7, -8], [7, -10], [8, -44], [-6, -46]], COR.pata, { seed: seed + 1, linha: L * 0.8 });
    traco(g, [[-12, 2], [12, 2]], L * 0.55, { seed: seed + 2, tremor: 0.3 });
  }
  else if (formaMao !== 'fechada') { // dedinhos
    traco(g, [[8, -10], [17, -12]], L * 0.6, { seed: seed + 2, tremor: 0.3 });
    traco(g, [[11, -2], [20, -2]], L * 0.6, { seed: seed + 3, tremor: 0.3 });
    traco(g, [[8, 7], [16, 9]], L * 0.6, { seed: seed + 4, tremor: 0.3 });
  }
  g.restore();
}

function cobaia(g, x, y, esc = 1, pose = {}) {
  const p = { ...NEUTRO, ...pose };
  const L = 5 / Math.max(0.35, esc); // contorno com espessura constante na tela
  const s = 1 + p.sq, SX = 1 / s, SY = s; // estica/achata preservando a área (SX·SY = 1)
  const v = clamp(p.vira, -1, 1), av = Math.abs(v), sv = Math.sign(v) || 1;
  const costas = p.costas > 0.5;
  // a cabeça gira como uma esfera (22/11/2026): cada traço do rosto fica num ângulo da esfera;
  // o que está do lado do giro fica estreito e perto da borda; o do outro lado fica de frente.
  const TH = v * 1.15, ALFA = Math.asin(56 / 122);
  const olhoEm = (lado) => { const f = TH + lado * ALFA; return { x: 122 * Math.sin(f), k: clamp(Math.cos(f) / Math.cos(ALFA), 0, 1), vis: Math.cos(f) > 0.25 }; };
  const nx0 = 195 * Math.sin(TH);

  // transformação do corpo (mundo <- local): T(x,y)·esc·T(dx,dy)·R(rot)·S(SX,SY)
  const local = (lx, ly) => {
    const ax = lx * SX, ay = ly * SY, c = Math.cos(p.rot), sn = Math.sin(p.rot);
    return { x: ax * c - ay * sn + p.dx, y: ax * sn + ay * c + p.dy };
  };
  g.save();
  g.translate(x, y); g.scale(esc, esc);

  // ----- pés (fora da rotação: o corpo inclina, os pés ficam no chão)
  const pes = p.pes || [{ x: 0, y: 0 }, { x: 0, y: 0 }];
  const peX = [-58 + v * 22, 58 + v * 22];
  const pe = (i) => {
    const px = peX[i] + pes[i].x + p.dx * 0.6, py = -12 + pes[i].y + Math.min(0, p.dy) * 0.9;
    forma(g, elipsePts(px + v * 10, py, 42, 17, 12), COR.pata, { seed: 40 + i, linha: L });
    if (!costas) for (let k = -1; k <= 1; k++) traco(g, [[px + v * 10 + k * 13 + 22 * (v || 0) * 0.3, py - 4], [px + v * 10 + k * 13 + 22 * (v || 0) * 0.3, py + 6]], L * 0.55, { seed: 44 + i * 3 + k, tremor: 0.3 });
  };

  // ----- braços: ombro no corpo (segue o achatamento), comprimento fixo
  const ombro = (i) => local(i ? 128 - v * 30 : -128 - v * 30, -205);
  const repouso = (i) => { const S = ombro(i); return { x: S.x + (i ? 24 : -24), y: S.y + 108 }; }; // braço caído, quase reto
  const braco = (i) => {
    const S = ombro(i), alvo = (p.maos && p.maos[i]) || repouso(i);
    const r = ik(S, alvo, L1, L2, 'fora');
    // só conta como falta quando a mão precisa tocar algo (pose.gesto = contato); gesto livre só para no limite
    if (p.gesto && p.maos && p.maos[i] && (!p.contatoMao || p.contatoMao[i])) anota(`${p.gesto} (mão ${i ? 'dir' : 'esq'})`, r.falta);
    D.membro(g, [[r.S.x, r.S.y], [r.E.x, r.E.y], [r.H.x, r.H.y]], 30, COR.pelo, { seed: 50 + i, borda: L });
    const ang = Math.atan2(r.H.y - r.E.y, r.H.x - r.E.x);
    mao(g, r.H, ang, (p.maoForma || [])[i], L, 60 + i * 5);
    return r.H;
  };

  // ----- topete (atrás do contorno da cabeça; as pontas aparecem por cima)
  const topete = () => {
    const base = local(v * 34, -404);
    g.save(); g.translate(base.x, base.y); g.rotate(p.rot + p.topete * 0.55);
    const ar = 1 + p.arrepio * 0.35;
    [[-30, -52, -0.5], [2, -70, 0], [30, -48, 0.5]].forEach(([tx, ty, ab], i) => {
      const tip = [tx * ar, ty * ar];
      forma(g, [[-14 + i * 6, 14], [tip[0] * 0.45 + ab * -8, tip[1] * 0.55], tip, [tip[0] * 0.55 + ab * 10, tip[1] * 0.4], [12 + i * 4, 14]], COR.pelo, { seed: 70 + i, linha: L });
    });
    g.restore();
  };

  // ----- orelhas
  const orelha = (i) => {
    const lado = i ? 1 : -1;
    // giro pequeno (até ~0,45): orelhas como na v5, aprovada (quase paradas, a de longe um pouco mais estreita).
    // Giro grande (perfil): orelhas na esfera. A esfera em giro pequeno jogava a orelha do lado do giro para fora
    // da cabeça e a sobrancelha passava por cima dela (tela final da v6).
    const fo = TH + lado * 1.0;
    const wE = D.suave(clamp((av - 0.45) / 0.4));
    const lx = lerp(lado * 110 - v * 34, 131 * Math.sin(fo), wE), ly = -380 + p.orelha * 16;
    const c = local(lx, ly);
    const ang = lado * (0.45 + p.orelha * 0.7) + p.rot - p.arrepio * lado * 0.25;
    const enc = lerp(i === (sv > 0 ? 0 : 1) ? 1 - av * 0.35 : 1, 0.6 + 0.4 * Math.abs(Math.cos(fo)), wE); // a orelha que gira fica mais estreita
    forma(g, elipsePts(c.x, c.y, 38 * enc, 30, 12, ang), COR.pelo, { seed: 80 + i, linha: L });
    if (!costas) forma(g, elipsePts(c.x + lado * 4, c.y + 3, 22 * enc, 15, 10, ang), COR.orelha, { seed: 82 + i, linha: 0 });
  };

  if (costas) { braco(0); braco(1); }
  else if (av > 0.35) braco(sv > 0 ? 0 : 1); // braço de longe atrás do corpo
  orelha(0); orelha(1);
  topete();
  pe(0); pe(1);

  // ----- corpo
  g.save();
  g.translate(p.dx, p.dy); g.rotate(p.rot); g.scale(SX, SY);
  // contorno de união: traço com o dobro da espessura e o preenchimento por cima
  // (assim o focinho e o corpo viram uma silhueta só, sem linha no meio)
  corpoPath(g, costas ? 0 : v);
  g.lineWidth = (2 * L) / Math.sqrt(SX * SY); g.strokeStyle = TINTA; g.lineJoin = 'round'; g.stroke();
  g.fillStyle = costas ? COR.costas : COR.pelo; g.fill();
  g.save(); g.clip();
  // sombra de célula: luz de cima à esquerda
  g.fillStyle = COR.sombra;
  D.caminho(g, elipsePts(70, -150, 200, 260, 16), true, 13, 0.6); g.fill();
  g.fillStyle = costas ? COR.costas : COR.pelo;
  D.caminho(g, elipsePts(18, -205, 190, 252, 16), true, 14, 0.6); g.fill();
  if (!costas) {
    // listra branca da testa até o focinho, e a barriga
    const bx = 0.62 * nx0; // a listra segue o focinho na esfera
    g.fillStyle = COR.creme;
    D.caminho(g, [[bx - 18, -430], [bx + 18, -430], [bx + 26, -330], [bx + 60 + v * 30, -282], [bx + 62 + v * 40, -236], [bx + v * 30, -206], [bx - 62 + v * 40, -236], [bx - 60 + v * 30, -282], [bx - 26, -330]], true, 15, 0.6);
    g.fill();
    g.fillStyle = COR.creme;
    D.caminho(g, elipsePts(v * 34, -108, 104, 96, 14), true, 16, 0.6); g.fill();
    g.fillStyle = COR.cremeSombra;
    D.caminho(g, elipsePts(v * 34 + 46, -88, 70, 76, 12), true, 17, 0.5); g.globalAlpha = 0.55; g.fill(); g.globalAlpha = 1;
  } else {
    g.fillStyle = COR.sombra; g.globalAlpha = 0.35;
    D.caminho(g, elipsePts(0, -300, 70, 120, 12), true, 18, 0.5); g.fill(); g.globalAlpha = 1;
  }
  if (costas) { // pelo de costas: três mechas desenhadas
    for (let k = -1; k <= 1; k++) traco(g, [[k * 40 - 12, -250 + Math.abs(k) * 20], [k * 40, -236 + Math.abs(k) * 20], [k * 40 + 12, -250 + Math.abs(k) * 20]], L * 0.7, { seed: 19 + k, tremor: 0.4, tinta: COR.sombra });
  }
  g.restore();

  let info = {};
  if (!costas) {
    // ----- rosto
    const ex = (lado) => olhoEm(lado).x; // x do olho na esfera
    const kOlho = (lado) => Math.max(0.3, olhoEm(lado).k);
    const longe = sv; // o olho do lado do giro é o que fica estreito e some no perfil
    const eyeY = -300 - p.sobr * 0;
    // olheiras
    if (p.olheira > 0.01) {
      g.save(); g.globalAlpha = 0.45 * p.olheira; g.fillStyle = COR.olheira;
      for (const lado of [-1, 1]) { if (!olhoEm(lado).vis) continue; const k = kOlho(lado); D.caminho(g, elipsePts(ex(lado), eyeY + 34, 38 * k, 20, 10), true, 20 + lado, 0.4); g.fill(); }
      g.restore();
      for (const lado of [-1, 1]) { if (!olhoEm(lado).vis) continue; const k = kOlho(lado); traco(g, [[ex(lado) - 26 * k, eyeY + 46], [ex(lado), eyeY + 54], [ex(lado) + 26 * k, eyeY + 46]], L * 0.55, { seed: 23 + lado, tremor: 0.4, tinta: COR.olheira }); }
    }
    // bochechas
    if (p.bochecha > 0.01) {
      g.save(); g.globalAlpha = 0.3 * p.bochecha; g.fillStyle = COR.bochecha;
      for (const lado of [-1, 1]) { if (!olhoEm(lado).vis || olhoEm(lado).k < 0.5) continue; const k = kOlho(lado); g.beginPath(); g.ellipse(ex(lado) + lado * 30 * k, eyeY + 70, 26 * k, 15, 0, 0, Math.PI * 2); g.fill(); }
      g.restore();
    }
    for (const lado of [-1, 1]) {
      const k = kOlho(lado);
      if (!olhoEm(lado).vis) continue; // de perfil, o olho do outro lado some
      olho(g, ex(lado), eyeY, 37 * k, 43, { lx: p.olhoX, ly: p.olhoY, pupila: p.pupila, palpS: p.palpS, palpI: p.palpI, pele: COR.pelo, linha: L * 0.9, seed: 30 + lado, kx: k });
      if (p.brilho > 0.01) { // olho brilhando (deslumbrado)
        g.save(); g.globalAlpha = p.brilho; g.fillStyle = '#fdfaf2';
        const bx2 = ex(lado) + (p.olhoX * 10 + 8) * k, by2 = eyeY - 10;
        g.beginPath(); for (let a = 0; a < 8; a++) { const r = a % 2 ? 4 : 12; g.lineTo(bx2 + Math.cos(a * Math.PI / 4) * r, by2 + Math.sin(a * Math.PI / 4) * r); } g.closePath(); g.fill(); g.restore();
      }
      // sobrancelha: lado interno sobe com sobrInc > 0 (preocupado), desce com < 0 (bravo)
      const by = eyeY - 62 - p.sobr * 16, inc = p.sobrInc * 13 * (lado === -1 ? 1 : 1);
      const xi = ex(lado) - lado * 22 * k, xo = ex(lado) + lado * 26 * k;
      traco(g, [[xi, by - inc], [(xi + xo) / 2, by - 4 + Math.abs(p.sobrInc) * 2], [xo, by + inc * 0.4]], L * 1.25, { seed: 34 + lado, tremor: 0.4 });
    }
    // nariz e boca
    const nx = nx0, ny = -258;
    const kb = lerp(1, 0.62, av); // boca, dentes e nariz estreitam com o giro
    forma(g, [[nx - 15 * kb, ny - 7], [nx + 15 * kb, ny - 7], [nx + 3 * kb, ny + 7], [nx - 3 * kb, ny + 7]], COR.nariz, { seed: 36, linha: L * 0.8, tremor: 0.4 });
    const my = ny + 18;
    if (p.abre > 0.05) { // boca aberta: abaixo do "w", com a língua no fundo; os dentes ficam por cima
      const h = 14 + 52 * p.abre, w = (40 + 26 * p.abre) * kb;
      const pts = [[nx - w / 2, my + 2 - p.cantoE * 0.6], [nx, my + 4], [nx + w / 2, my + 2 - p.cantoD * 0.6], [nx + w * 0.34, my + h * 0.82], [nx, my + h], [nx - w * 0.34, my + h * 0.82]];
      forma(g, pts, '#6b2633', { seed: 37, linha: L * 0.85 });
      g.save(); D.caminho(g, pts, true, 37, 1); g.clip();
      g.fillStyle = '#e7737c'; g.beginPath(); g.ellipse(nx, my + h * 0.95, w * 0.32, h * 0.32, 0, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    traco(g, [[nx - 28 * kb, my - p.cantoE], [nx - 13 * kb, my + 6], [nx, my - 1], [nx + 13 * kb, my + 6], [nx + 28 * kb, my - p.cantoD]], L * 0.85, { seed: 38, tremor: 0.4 });
    if (p.dentes > 0.02) {
      const dh = 22 * p.dentes;
      forma(g, [[nx - 12 * kb, my + 1], [nx, my + 1], [nx, my + 1 + dh], [nx - 12 * kb, my + dh]], COR.dente, { seed: 39, linha: L * 0.7, reto: true, tremor: 0.4 });
      forma(g, [[nx, my + 1], [nx + 12 * kb, my + 1], [nx + 12 * kb, my + dh], [nx, my + 1 + dh]], COR.dente, { seed: 41, linha: L * 0.7, reto: true, tremor: 0.4 });
    }
    // bigodes
    for (const lado of [-1, 1]) {
      if (lado === longe && av > 0.5) continue;
      for (let k = 0; k < 2; k++) traco(g, [[nx + lado * 34, my - 10 + k * 10], [nx + lado * 70, my - 16 + k * 16]], L * 0.45, { seed: 90 + lado * 3 + k, tremor: 0.5 });
    }
    info = { boca: { lx: nx, ly: my }, olhos: { lx: (ex(-1) + ex(1)) / 2, ly: eyeY } };
  }
  g.restore(); // fim do corpo

  // braço de perto e, de frente, os dois por cima do corpo
  const maos = [];
  if (!costas) {
    if (av > 0.35) { const i = sv > 0 ? 1 : 0; maos[i] = braco(i); }
    else { maos[0] = braco(0); maos[1] = braco(1); }
  }
  g.restore();

  const mundo = (pt) => pt && { x: x + pt.x * esc, y: y + pt.y * esc };
  const loc = (lx, ly) => mundo(local(lx, ly));
  return {
    maos: maos.map(mundo),
    topo: loc(v * 20, -420),
    boca: info.boca ? loc(info.boca.lx, info.boca.ly) : null,
    olhos: info.olhos ? loc(info.olhos.lx, info.olhos.ly) : null,
    // y do topo da cabeça num x do mundo (para letras e objetos que caem na cabeça)
    topoEm: (wx) => { const lx = (wx - x) / esc - p.dx; return y + (topoLocal(lx / SX) * SY + p.dy) * esc; },
    esc,
  };
}

module.exports = { cobaia, COR, ALTURA, NEUTRO, L1, L2 };

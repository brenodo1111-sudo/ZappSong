// Thumbnails do episódio 2 ("21 dias para criar um hábito"), feitas com o mesmo desenho do vídeo v2.
//   node canal/thumbs_ep02.js   -> canal/ep02_thumb_{A,B,C}_3840x2160.jpg e canal/previa/ep02_thumbs_*.jpg
// Três opções bem diferentes entre si (o teste A/B do YouTube decide melhor quando elas não se parecem):
//   A "DIA 1 · DE NOVO"  a piada que repete: exausta, riscando o dia 1 outra vez, a pilha de calendários e as 11 marcas (identificação)
//   B "MITO"             o calendário de 21 dias nas mãos dela com o carimbo vermelho por cima (a resposta; fundo escuro)
//   C "21 DIAS?"         a Cobaia com curativo no nariz e a flecha: o número veio de um cirurgião plástico (curiosidade; fundo claro)
// Regras: no máximo 3 palavras grandes, rosto grande, legível a 168×94 (barra lateral do celular),
// nada importante no canto inferior direito (o YouTube põe a duração ali).
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts, loadImage } = require('@napi-rs/canvas');
const D = require('../motor/desenho');
const K = require('../motor/kit');
const H = require('../motor/habitat');
const AC = require('../motor/acampamento');
const OB = require('../motor/objetos');
const LZ = require('../motor/luz');
const { cobaia } = require('../motor/cobaia');
const { EXPR } = require('../motor/atuacao');
const { peca, largura } = require('../motor/letras');

const RAIZ = path.join(__dirname, '..');
const F = (a, n) => GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
F('ArchivoBlack-Regular.ttf', 'Archivo'); F('Kalam-Regular.ttf', 'Kalam');
const TX = require(path.join(RAIZ, 'episodios/ep02-21-dias/textos.json'));
const OUT = __dirname, PRE = path.join(__dirname, 'previa');
fs.mkdirSync(PRE, { recursive: true });
D.ferv.passo = 7;
const AMBAR = '#ffb347', TINTA = D.TINTA, VERMELHO = K.COR.vermelho;
const DURACAO = '4:56';

function texto(g, linhas, x, y, tam, { cor = AMBAR, rot = -0.04, alinha = 'left' } = {}) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.font = `${tam}px Archivo`; g.textAlign = alinha; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  linhas.forEach((l, i) => { const yy = i * tam * 1.02; g.lineWidth = tam * 0.22; g.strokeStyle = TINTA; g.strokeText(l, 0, yy); g.fillStyle = cor; g.fillText(l, 0, yy); });
  g.restore();
}
// fileira de peças de madeira (a fala escrita do canal), centrada em xc
function pecas(g, txt, xc, y, tam, rot) {
  let x = xc - largura(txt, tam) / 2;
  for (const ch of txt) { const w = largura(ch, tam); if (ch !== ' ') peca(g, ch, x + w / 2, y + (x + w / 2 - xc) * Math.tan(rot), tam, { r: rot }); x += w + 3; }
}
const mundo = (g, cam, fn) => { g.save(); g.translate(960, 540); g.scale(cam.z, cam.z); g.translate(-cam.cx, -cam.cy); fn(); g.restore(); };
const local = (r, p) => ({ x: (p.x - r.x) / r.esc, y: (p.y - r.y) / r.esc }); // ponto do mundo -> coordenada da mão

// ---------------------------------------------------------------- A · "DIA 1" de novo
function thumbA(g) {
  const CAL = { x: 1560, y: 640, esc: 0.78 };
  const EU = { x: 1265, y: H.HAB.pe, esc: H.HAB.escala };
  mundo(g, { cx: 1235, cy: 600, z: 2.0 }, () => {
    g.drawImage(H.fundo('dia'), -240, -210);
    g.drawImage(H.chao(), -240, H.HAB.chao - 40);
    // as 11 marcas de giz no vidro: cada uma é um recomeço
    g.save(); g.translate(1490, 455); g.scale(0.95, 0.95); OB.tracos(g, 0, 0, 11); g.restore();
    const cal = AC.calendario(g, CAL.x, CAL.y, { marcados: 1, q: 0.72, titulo: TX.calendario, esc: CAL.esc });
    // a pilha de calendários amassados nos pés
    g.save(); g.translate(1085, 846); g.scale(1.25, 1.25); OB.pilhaPapel(g, 0, 0, 11); g.restore();
    // exausta, olheira até o chão, riscando o dia 1 mais uma vez e olhando para quem assiste
    const alvo = cal.ponta || cal.celula(0);
    const p = { ...EXPR.exausto, olheira: 1, palpS: 0.5, palpI: 0.2, pupila: 0.4, sobr: -0.1, sobrInc: 0.55, cantoE: -8, cantoD: -4, orelha: 0.9,
      vira: 0.18, olhoX: -0.15, olhoY: 0.05, rot: 0.03, maos: [null, local(EU, alvo)], maoForma: [null, 'fechada'] };
    const r = cobaia(g, EU.x, EU.y, EU.esc, p);
    if (r.maos[1]) D.traco(g, [[r.maos[1].x - 4, r.maos[1].y + 10], [r.maos[1].x + 10, r.maos[1].y - 26]], 10, { seed: 2801, tinta: VERMELHO }); // giz de cera
  });
  LZ.luz(g, 900, 420, 1500, '#fffdf2', '#a8a2ae', '#ece6dc');
  LZ.brilho(g, 760, 420, 700, '#fff4c8', 0.25);
  LZ.vinheta(g, 0.34);
  texto(g, ['DIA 1'], 55, 300, 250);
  texto(g, ['DE NOVO'], 70, 455, 120, { cor: '#fbf7ec', rot: -0.04 });
}

// ---------------------------------------------------------------- B · o carimbo "MITO" no calendário de 21 dias
function lousa(g) {
  g.fillStyle = '#1e2a35'; g.fillRect(0, 0, 1920, 1080);
  g.fillStyle = 'rgba(255,255,255,0.035)';
  for (let i = 0; i < 40; i++) { g.save(); g.translate(D.hash(i) * 1920, D.hash(i * 2.1) * 1080); g.rotate(D.hash(i * 5) * 3); g.fillRect(-160, -10, 320, 20); g.restore(); }
  // contas de giz apagadas ao fundo (textura de laboratório, sem informação)
  g.save(); g.globalAlpha = 0.12; g.fillStyle = '#ffffff'; g.font = '54px Kalam';
  [['21 + 21 + 21 = ?', 120, 140, -0.05], ['66 dias?', 300, 980, 0.04], ['18 ... 254', 1280, 130, 0.03]].forEach(([s, x, y, r]) => { g.save(); g.translate(x, y); g.rotate(r); g.fillText(s, 0, 0); g.restore(); });
  g.restore();
}
function thumbB(g) {
  lousa(g);
  const EU = { x: 1330, y: 1290, esc: 2.0 };
  // a Cobaia segura o calendário na frente do corpo e olha o carimbo, assustada
  const CAL = { x: 680, y: 640, esc: 2.3, rot: -0.07 };
  const p = { ...EXPR.assustado, abre: 0.55, sobr: 1, sobrInc: 0.5, pupila: 0.24, olhoX: -0.85, olhoY: 0.35, vira: -0.3, rot: -0.06, orelha: -0.4,
    maos: [{ x: -135, y: -300 }, { x: 185, y: -330 }], maoForma: ['fechada', 'aberta'] };
  const r = cobaia(g, EU.x, EU.y, EU.esc, p);
  g.save(); g.translate(CAL.x, CAL.y); g.rotate(CAL.rot);
  AC.calendario(g, 0, 0, { marcados: 0, titulo: TX.calendario, esc: CAL.esc });
  K.carimbo(g, 0, 40, TX.carimbo, 1, { tam: 215, rot: -0.16, seed: 640 });
  g.restore();
  // as mãos por cima da borda do papel (ela segura de verdade)
  for (const m of r.maos.slice(0, 1)) if (m) { D.forma(g, D.elipsePts(m.x - 6, m.y, 24, 20, 12), '#f1c6b1', { seed: 8100 + Math.round(m.x), linha: 5 }); } // os dedos por cima da borda
  LZ.luz(g, 820, 420, 1500, '#fff6e6', '#3b4654');
  LZ.brilho(g, 800, 600, 760, '#ffe2b0', 0.28);
  LZ.vinheta(g, 0.4);
}

// ---------------------------------------------------------------- C · "21 DIAS?" e o curativo no nariz
function fichaFundo(g) {
  g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, 1920, 1080);
  g.fillStyle = '#c9d6e3'; for (let y = 120; y < 1080; y += 64) g.fillRect(0, y, 1920, 3);
  g.fillStyle = VERMELHO; g.fillRect(150, 0, 4, 1080);
  // os dois narizes da ficha do cirurgião, à esquerda e embaixo (contexto, não informação principal)
  g.save(); g.globalAlpha = 0.9;
  OB.nariz(g, 330, 760, 1.5, 'antes'); OB.nariz(g, 610, 760, 1.5, 'depois');
  g.fillStyle = '#1d3d8f'; g.font = '46px Kalam'; g.textAlign = 'center';
  g.fillText(TX.ficha[2], 300, 940); g.fillText(TX.ficha[3], 590, 940);
  D.traco(g, [[400, 760], [520, 760]], 6, { seed: 8200, tinta: '#1d3d8f' }); D.traco(g, [[495, 742], [522, 760], [495, 778]], 6, { seed: 8201, tinta: '#1d3d8f' });
  g.restore();
}
function curativo(g, x, y, esc, rot) { // esparadrapo em X por cima do nariz
  for (const [a, s] of [[rot + 0.55, 8300], [rot - 0.55, 8301]]) {
    g.save(); g.translate(x, y); g.rotate(a);
    D.forma(g, [[-62 * esc, -15 * esc], [62 * esc, -15 * esc], [62 * esc, 15 * esc], [-62 * esc, 15 * esc]], '#f6dcc6', { seed: s, linha: 4.5 * esc, reto: true });
    g.fillStyle = 'rgba(150,110,90,0.35)'; for (let k = -3; k <= 3; k++) { g.beginPath(); g.arc(k * 15 * esc, 0, 2.6 * esc, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }
}
function thumbC(g) {
  fichaFundo(g);
  const EU = { x: 1360, y: 1330, esc: 2.15 };
  const p = { ...EXPR.desconfiado, olhoX: -0.2, olhoY: 0.1, palpS: 0.35, sobr: 0.3, sobrInc: 0.5, cantoE: -3, cantoD: 6, vira: -0.05, rot: 0.04, orelha: 0.2 };
  const r = cobaia(g, EU.x, EU.y, EU.esc, p);
  const nz = { x: r.boca.x, y: r.boca.y - 20 * EU.esc };
  curativo(g, nz.x, nz.y, EU.esc * 0.75, 0.04);
  // a flecha vermelha, desenhada à mão, do texto até o nariz
  const fl = [[640, 420], [830, 500], [1010, 680], [nz.x - 175, nz.y + 25]];
  D.traco(g, fl, 16, { seed: 8400, tinta: VERMELHO, tremor: 0.3 });
  const [ax, ay] = fl[fl.length - 1], ang = Math.atan2(ay - fl[2][1], ax - fl[2][0]);
  D.traco(g, [[ax - 54 * Math.cos(ang - 0.5), ay - 54 * Math.sin(ang - 0.5)], [ax, ay], [ax - 54 * Math.cos(ang + 0.5), ay - 54 * Math.sin(ang + 0.5)]], 16, { seed: 8401, tinta: VERMELHO, tremor: 0.3 });
  K.etiqueta(g, 1720, 150, '1960', { tam: 58, rot: 0.06 });
  LZ.luz(g, 900, 420, 1600, '#fffaf0', '#b7ad99');
  LZ.vinheta(g, 0.28);
  texto(g, ['21 DIAS?'], 60, 330, 230, { rot: -0.05 });
}

function ajustar(c) { // um pouco mais de contraste e cor que o vídeo (o feed é pequeno e concorrido)
  const o = createCanvas(c.width, c.height), g = o.getContext('2d');
  g.filter = 'contrast(1.1) saturate(1.22)'; g.drawImage(c, 0, 0); return o;
}
const thumbs = {};
for (const [id, fn] of [['A', thumbA], ['B', thumbB], ['C', thumbC]]) {
  const c = createCanvas(3840, 2160), g = c.getContext('2d');
  g.save(); g.scale(2, 2); fn(g); g.restore();
  thumbs[id] = ajustar(c);
  fs.writeFileSync(path.join(OUT, `ep02_thumb_${id}_3840x2160.jpg`), thumbs[id].toBuffer('image/jpeg', 86));
}

// ---------------------------------------------------------------- prévias: como aparecem no YouTube
const TITULOS = {
  A: '21 dias para criar um hábito? A ciência diz outra coisa',
  B: '21 dias para criar um hábito é mito. Quanto tempo leva de verdade?',
  C: 'A regra dos 21 dias para criar hábito veio de um cirurgião plástico',
};
function quebra(g, txt, larg) { const out = []; let l = ''; for (const w of txt.split(' ')) { const t = l ? l + ' ' + w : w; if (g.measureText(t).width > larg && l) { out.push(l); l = w; } else l = t; } out.push(l); return out.slice(0, 2); }
function duracao(g, x, y, w, h) { // selo da duração que o YouTube põe no canto
  const s = Math.max(10, h * 0.1); g.font = `${s}px sans-serif`; const tw = g.measureText(DURACAO).width;
  g.fillStyle = 'rgba(0,0,0,0.8)'; g.beginPath(); g.roundRect(x + w - tw - s * 0.9, y + h - s * 1.5, tw + s * 0.6, s * 1.25, 4); g.fill();
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(DURACAO, x + w - tw - s * 0.6, y + h - s * 0.88);
}
(async () => {
  const selo = await loadImage(fs.readFileSync(path.join(OUT, 'perfil_800x800.png')));
  for (const modo of ['escuro', 'claro']) {
    const bg = modo === 'escuro' ? '#0f0f0f' : '#ffffff', fg = modo === 'escuro' ? '#f1f1f1' : '#0f0f0f', cinza = '#909090';
    const W = 3 * 420 + 80, c = createCanvas(W, 420), g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, W, 420);
    ['A', 'B', 'C'].forEach((id, i) => {
      const x = 20 + i * 440, w = 400, h = 225;
      g.save(); g.beginPath(); g.roundRect(x, 20, w, h, 12); g.clip(); g.drawImage(thumbs[id], x, 20, w, h); g.restore();
      duracao(g, x, 20, w, h);
      g.drawImage(selo, x, 260, 36, 36);
      g.fillStyle = fg; g.font = 'bold 17px sans-serif'; g.textBaseline = 'top';
      quebra(g, TITULOS[id], w - 50).forEach((l, k) => g.fillText(l, x + 48, 262 + k * 22));
      g.fillStyle = cinza; g.font = '14px sans-serif'; g.fillText('Cobaia Profissional · 1 mil visualizações · há 1 dia', x + 48, 312);
      g.fillStyle = AMBAR; g.font = 'bold 15px sans-serif'; g.fillText(`opção ${id}`, x, 350);
    });
    fs.writeFileSync(path.join(PRE, `ep02_thumbs_feed_celular_${modo}.jpg`), c.toBuffer('image/jpeg', 88));
  }
  { // tamanhos reais (640×360 home do computador, 320×180, 168×94 barra lateral do celular)
    const c = createCanvas(40 + 3 * 700, 3 * 400 + 40), g = c.getContext('2d');
    g.fillStyle = '#0f0f0f'; g.fillRect(0, 0, c.width, c.height);
    ['A', 'B', 'C'].forEach((id, i) => {
      let x = 20; const y = 20 + i * 400;
      for (const [w, h] of [[640, 360], [320, 180], [168, 94]]) { g.drawImage(thumbs[id], x, y, w, h); duracao(g, x, y, w, h); x += w + 30; }
      g.fillStyle = '#f1f1f1'; g.font = '26px Archivo'; g.fillText(`opção ${id}`, x, y + 40);
    });
    fs.writeFileSync(path.join(PRE, 'ep02_thumbs_no_feed.jpg'), c.toBuffer('image/jpeg', 85));
  }
  for (const id of ['A', 'B', 'C']) {
    const f = path.join(OUT, `ep02_thumb_${id}_3840x2160.jpg`), mb = fs.statSync(f).size / 1048576;
    console.log(`${mb < 2 ? 'OK  ' : 'ERRO'} ${path.basename(f)}  3840x2160  ${(mb * 1024).toFixed(0)} KB  (limite: 2 MB pelo celular, 50 MB pelo computador)`);
  }
})();

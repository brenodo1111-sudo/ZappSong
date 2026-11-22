// Thumbnails do episódio 1, versão final (22/11/2026), feitas com o desenho atual da Cobaia (o mesmo da v7).
//   node canal/thumbs_ep01.js   -> canal/ep01_thumb_{A,B,C}_3840x2160.jpg e canal/previa/thumbs_*.jpg
// Três opções bem diferentes entre si (o teste A/B do YouTube decide melhor quando elas não se parecem):
//   A "TÔ ÓTIMO"   olheira até o chão, sorriso e joinha às 5h        (a primeira gag do vídeo; fundo noite)
//   B "FUNCIONA, MAS..."  o carimbo do veredito e a Cobaia desconfiada (a curiosidade: "mas o quê?"; fundo claro)
//   C "MODELO: CORUJA"  o raio X com a etiqueta de fábrica + "E VOCÊ?"  (fala direto com quem não é da manhã; azul)
// Regras: no máximo 3 palavras grandes, rosto grande, legível a 168×94 (barra lateral do celular),
// nada importante no canto inferior direito (o YouTube põe a duração ali).
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts, loadImage } = require('@napi-rs/canvas');
const D = require('../motor/desenho');
const K = require('../motor/kit');
const H = require('../motor/habitat');
const AC = require('../motor/acampamento');
const LZ = require('../motor/luz');
const { cobaia } = require('../motor/cobaia');
const { EXPR } = require('../motor/atuacao');
const { peca, largura } = require('../motor/letras');

const RAIZ = path.join(__dirname, '..');
const F = (a, n) => GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
F('ArchivoBlack-Regular.ttf', 'Archivo'); F('Kalam-Regular.ttf', 'Kalam');
const TX = require(path.join(RAIZ, 'episodios/ep01-acordar-5h/textos.json'));
const OUT = __dirname, PRE = path.join(__dirname, 'previa');
fs.mkdirSync(PRE, { recursive: true });
D.ferv.passo = 7;
const AMBAR = '#ffb347', TINTA = D.TINTA;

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

// ---------------------------------------------------------------- A · "TÔ ÓTIMO" às 5h
function thumbA(g) {
  mundo(g, { cx: 1120, cy: 590, z: 2.45 }, () => {
    g.drawImage(H.fundo('noite'), -240, -210);
    g.drawImage(H.chao(), -240, H.HAB.chao - 40);
    H.criadoMudo(g); // sem o abajur: a cúpula ficava atrás do "5H" e virava uma mancha
    K.despertador(g, 905, 612, 58, { min: 5 * 60, toca: 1, t: 0.013 });
    // a piada em uma imagem: olheira até o chão, olho morto, sorriso de propaganda e joinha
    const p = { ...EXPR.exausto, olheira: 1, palpS: 0.6, palpI: 0.18, pupila: 0.36, sobr: 0.2, sobrInc: 0.35, abre: 0.3, cantoE: 15, cantoD: 15, orelha: 0.85,
      rot: 0.05, vira: -0.12, maos: [null, { x: 150, y: -262 }], maoForma: [null, 'joinha'] };
    const r = cobaia(g, 1235, H.HAB.pe, H.HAB.escala, p);
    pecas(g, 'ÓTIMO', 1240, r.topoEm(1240) + 6, 62, 0.06);
    pecas(g, 'TÔ', 1205, r.topoEm(1240) - 54, 62, -0.08);
  });
  LZ.luz(g, 900, 420, 1300, '#fff1d6', '#3a3a5e');
  LZ.brilho(g, 760, 360, 520, '#ffcc77', 0.3);
  LZ.brilho(g, 1250, 470, 700, '#ffb866', 0.38); // recorte quente atrás dela: separa do fundo no feed escuro
  LZ.vinheta(g, 0.38);
  texto(g, ['5H'], 70, 330, 300);
}

// ---------------------------------------------------------------- B · o carimbo do veredito
function bancada(g) {
  g.fillStyle = '#d9dde1'; g.fillRect(-500, -500, 3000, 2200);
  g.fillStyle = 'rgba(120,130,140,0.14)';
  for (let i = 0; i < 260; i++) { g.beginPath(); g.arc(D.hash(i) * 1920, D.hash(i * 3.3) * 1080, 1 + D.hash(i * 7) * 2, 0, Math.PI * 2); g.fill(); }
}
function thumbB(g) {
  bancada(g);
  // a folha do protocolo, grande e inclinada, com o carimbo
  g.save(); g.translate(640, 560); g.rotate(-0.06);
  K.prancheta(g, 0, 40, 1000);
  K.carimbo(g, -10, 60, TX.carimbo, 1, { tam: 150, rot: -0.1 }); // inteiro, sem nada por cima
  g.restore();
  // a Cobaia entra pela direita, desconfiada, olhando para o "MAS..."
  const p = { ...EXPR.desconfiado, olhoX: -0.95, olhoY: 0.25, sobr: 0.15, sobrInc: -0.4, palpS: 0.4, cantoE: -2, cantoD: 7, vira: -0.35, rot: -0.1,
    maos: [{ x: -150, y: -250 }, null], maoForma: ['fechada', null] };
  cobaia(g, 1530, 1230, 2.15, p);
  LZ.luz(g, 900, 420, 1500, '#fffaf0', '#8d8a9a');
  LZ.vinheta(g, 0.3);
}

// ---------------------------------------------------------------- C · raio X "MODELO: CORUJA"
function thumbC(g) {
  g.fillStyle = '#0a1828'; g.fillRect(0, 0, 1920, 1080);
  g.save(); g.strokeStyle = 'rgba(127,243,255,0.08)'; g.lineWidth = 2;
  for (let x = 0; x < 1920; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1080); g.stroke(); }
  for (let y = 0; y < 1080; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(1920, y); g.stroke(); }
  g.restore();
  // a Cobaia em linha ciano (mesma técnica do raio X do vídeo: silhueta translúcida + contorno invertido)
  const X0 = 1230, Y0 = 1200, ESC = 1.95;
  const off = createCanvas(1920, 1080), o = off.getContext('2d');
  cobaia(o, X0, Y0, ESC, { ...EXPR.desconfiado, olhoX: -0.35, olhoY: 0.6, palpS: 0.3, sobrInc: -0.2, vira: -0.08 });
  const sil = createCanvas(1920, 1080), s = sil.getContext('2d');
  s.drawImage(off, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = 'rgba(40,110,160,0.6)'; s.fillRect(0, 0, 1920, 1080);
  g.drawImage(sil, 0, 0);
  g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'grayscale(1) invert(1) contrast(3.5) brightness(0.9) sepia(1) hue-rotate(150deg) saturate(5)';
  g.drawImage(off, 0, 0); g.restore();
  // a etiqueta de fábrica, grande e inteira, colada no peito (como no vídeo)
  g.save(); g.translate(X0 - 20, Y0 - 175 * ESC); g.scale(1.65, 1.65); AC.etiquetaFabrica(g, 0, 0, TX.fabrica, { rot: -0.12 }); g.restore();
  // cantos do aparelho
  g.save(); g.strokeStyle = 'rgba(127,243,255,0.6)'; g.lineWidth = 6;
  for (const [x, y, dx, dy] of [[60, 60, 1, 1], [1860, 60, -1, 1], [60, 1020, 1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * 80); g.lineTo(x, y); g.lineTo(x + dx * 80, y); g.stroke(); }
  g.restore();
  texto(g, ['E VOCÊ?'], 90, 300, 210, { rot: -0.05 });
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
  fs.writeFileSync(path.join(OUT, `ep01_thumb_${id}_3840x2160.jpg`), thumbs[id].toBuffer('image/jpeg', 86));
}

// ---------------------------------------------------------------- prévias: como aparecem no YouTube
const TITULOS = {
  A: 'Acordar às 5 da manhã muda sua vida? A ciência respondeu',
  B: 'Acordar às 5 da manhã funciona? A resposta tem um "mas"',
  C: 'Por que acordar às 5 da manhã não funciona pra todo mundo',
};
function quebra(g, txt, larg) { const out = []; let l = ''; for (const w of txt.split(' ')) { const t = l ? l + ' ' + w : w; if (g.measureText(t).width > larg && l) { out.push(l); l = w; } else l = t; } out.push(l); return out.slice(0, 2); }
function duracao(g, x, y, w, h) { // selo "6:03" que o YouTube põe no canto
  const s = Math.max(10, h * 0.1); g.font = `${s}px sans-serif`; const tw = g.measureText('6:03').width;
  g.fillStyle = 'rgba(0,0,0,0.8)'; g.beginPath(); g.roundRect(x + w - tw - s * 0.9, y + h - s * 1.5, tw + s * 0.6, s * 1.25, 4); g.fill();
  g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText('6:03', x + w - tw - s * 0.6, y + h - s * 0.88);
}
(async () => {
const selo = await loadImage(fs.readFileSync(path.join(OUT, 'perfil_800x800.png')));
// feed do celular (cartão grande), modo escuro e claro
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
  fs.writeFileSync(path.join(PRE, `thumbs_feed_celular_${modo}.jpg`), c.toBuffer('image/jpeg', 88));
}
// tamanhos reais (640×360 home do computador, 320×180, 168×94 barra lateral do celular)
{
  const c = createCanvas(40 + 3 * 700, 3 * 400 + 40), g = c.getContext('2d');
  g.fillStyle = '#0f0f0f'; g.fillRect(0, 0, c.width, c.height);
  ['A', 'B', 'C'].forEach((id, i) => {
    let x = 20; const y = 20 + i * 400;
    for (const [w, h] of [[640, 360], [320, 180], [168, 94]]) { g.drawImage(thumbs[id], x, y, w, h); duracao(g, x, y, w, h); x += w + 30; }
    g.fillStyle = '#f1f1f1'; g.font = '26px Archivo'; g.fillText(`opção ${id}`, x, y + 40);
  });
  fs.writeFileSync(path.join(PRE, 'thumbs_no_feed.jpg'), c.toBuffer('image/jpeg', 85));
}
// marca-d'água sobre a thumbnail A (como o YouTube põe no fim do vídeo)
{
  const marca = await loadImage(fs.readFileSync(path.join(OUT, 'marca_dagua_300x300.png')));
  const c = createCanvas(1280, 720), g = c.getContext('2d');
  g.drawImage(thumbs.A, 0, 0, 1280, 720);
  g.globalAlpha = 0.85; g.drawImage(marca, 1280 - 80 - 24, 720 - 80 - 24, 80, 80);
  fs.writeFileSync(path.join(PRE, 'marca_dagua_no_video.jpg'), c.toBuffer('image/jpeg', 85));
  for (const id of ['A', 'B', 'C']) {
    const f = path.join(OUT, `ep01_thumb_${id}_3840x2160.jpg`), mb = fs.statSync(f).size / 1048576;
    console.log(`${mb < 2 ? 'OK  ' : 'ERRO'} ${path.basename(f)}  3840x2160  ${(mb * 1024).toFixed(0)} KB  (limite: 2 MB pelo celular, 50 MB pelo computador)`);
  }
}
})();

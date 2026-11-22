// Identidade do canal no YouTube: foto de perfil, banner, marca-d'água, logo, thumbnails do episódio 1
// e as prévias de conferência (tamanhos reais e áreas de segurança).
//   node canal/gerar.js            -> cobaia/canal/*.png|jpg e cobaia/canal/previa/*
// Especificações conferidas na Ajuda do YouTube em 20/11/2026 (ver canal/CANAL.md).
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const D = require('../motor/desenho');
const K = require('../motor/kit');
const H = require('../motor/habitat');
const LZ = require('../motor/luz');
const { cobaia, COR } = require('../motor/cobaia');
const { EXPR } = require('../motor/atuacao');
const { fala, peca } = require('../motor/letras');

const RAIZ = path.join(__dirname, '..');
const F = (a, n) => GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
F('ArchivoBlack-Regular.ttf', 'Archivo'); F('Kalam-Regular.ttf', 'Kalam');
const OUT = __dirname, PRE = path.join(__dirname, 'previa');
fs.mkdirSync(PRE, { recursive: true });
D.ferv.passo = 7;

const MARCA = {
  azul: '#3d8fd1',        // fundo da marca: o azul da luva, mais saturado (contraste com o caramelo)
  azulClaro: '#8cc3e6',
  ambar: '#ffb347',       // texto de thumbnail (Quase Disse: aprovado para thumbs)
  tinta: D.TINTA,
  creme: '#fbf7ec',
  vermelho: '#c8323a',
  noite: '#28304a',
};
const salvar = (c, nome, tipo = 'image/png', q) => { const f = path.join(nome.startsWith('previa') ? __dirname : OUT, nome); fs.writeFileSync(f, tipo === 'image/png' ? c.toBuffer(tipo) : c.toBuffer(tipo, q)); return f; };
const tam = (f) => (fs.statSync(f).size / 1024).toFixed(0) + ' KB';

// ---------------------------------------------------------------- rosto da Cobaia num círculo (perfil, marca-d'água)
const ROSTO = { ...EXPR.neutro, pupila: 0.56, palpS: 0.06, sobr: 0.25, sobrInc: 0.15, cantoE: 10, cantoD: 10, bochecha: 0.6, olhoX: 0.12, olhoY: 0.1, topete: -0.15 };
function selo(S, { fundo = MARCA.azul, aro = true, transparente = false } = {}) {
  const c = createCanvas(S, S), g = c.getContext('2d');
  const k = S / 800;
  g.save(); g.scale(k, k);
  g.beginPath(); g.arc(400, 400, 398, 0, Math.PI * 2); g.closePath();
  if (!transparente || true) { g.fillStyle = fundo; g.fill(); }
  g.save(); g.clip();
  // raios de luz atrás (lembra a luz do laboratório)
  g.globalAlpha = 0.16; g.fillStyle = '#ffffff';
  for (let i = 0; i < 12; i++) { const a0 = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(400, 430); g.arc(400, 430, 700, a0, a0 + 0.22); g.closePath(); g.fill(); }
  g.globalAlpha = 1;
  cobaia(g, 400, 1010, 2.05, ROSTO);
  g.restore();
  if (aro) { g.lineWidth = 22; g.strokeStyle = MARCA.tinta; g.beginPath(); g.arc(400, 400, 388, 0, Math.PI * 2); g.stroke(); }
  g.restore();
  return c;
}

// ---------------------------------------------------------------- logotipo (palavra)
// "COBAIA" em Archivo Black e "profissional" escrito à mão numa fita de laboratório
function logotipo(g, x, y, escala = 1, { cor = MARCA.creme, fita = true } = {}) {
  g.save(); g.translate(x, y); g.scale(escala, escala);
  g.font = '170px Archivo'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.lineJoin = 'round'; g.lineWidth = 26; g.strokeStyle = MARCA.tinta; g.strokeText('COBAIA', 0, 0);
  g.fillStyle = cor; g.fillText('COBAIA', 0, 0);
  if (fita) {
    g.save(); g.translate(40, 58); g.rotate(-0.035);
    D.forma(g, [[-300, -46], [300, -46], [312, 46], [-290, 48]], '#efe2b8', { seed: 950, linha: 6, reto: true });
    for (let i = 0; i < 8; i++) D.traco(g, [[-300 + i * 4, -46 + (i % 2) * 6], [-296 + i * 4, 48]], 2, { seed: 951 + i, tinta: 'rgba(120,100,60,0.25)', tremor: 0.3 });
    g.fillStyle = MARCA.vermelho; g.font = '78px Kalam'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('profissional', 4, 6);
    g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- 1. perfil 800×800 e marca-d'água
const perfil = selo(800);
const fPerfil = salvar(perfil, 'perfil_800x800.png');
const marca = createCanvas(300, 300); { const g = marca.getContext('2d'); g.drawImage(selo(300, { aro: true }), 0, 0); }
const fMarca = salvar(marca, 'marca_dagua_300x300.png');

// ---------------------------------------------------------------- 2. logo horizontal (fundo transparente)
const logo = createCanvas(1600, 600); { const g = logo.getContext('2d'); g.drawImage(selo(520), 20, 40); logotipo(g, 1050, 300, 1.05); }
const fLogo = salvar(logo, 'logo_horizontal.png');

// ---------------------------------------------------------------- 3. banner 2560×1440 (área segura 1546×423 no centro)
const BW = 2560, BH = 1440, SAFE = { w: 1546, h: 423 }; SAFE.x = (BW - SAFE.w) / 2; SAFE.y = (BH - SAFE.h) / 2;
const banner = createCanvas(BW, BH);
{
  const g = banner.getContext('2d');
  // fundo: azulejo do laboratório em azul da marca, com anotações à mão (só decoração, fora da área segura importa pouco)
  g.fillStyle = MARCA.azul; g.fillRect(0, 0, BW, BH);
  g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 4;
  for (let x = 0; x < BW; x += 160) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, BH); g.stroke(); }
  for (let y = 0; y < BH; y += 160) { g.beginPath(); g.moveTo(0, y); g.lineTo(BW, y); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,0.16)'; g.font = '46px Kalam';
  const notas = ['dia 1: tô ótimo', 'hipótese?', 'n = 1 cobaia', 'dia 7: ???', '21 dias?', 'banho gelado?', 'café às 16h?', 'p < 0,05', 'sono: 7 h ou mais', 'luz de manhã: sim'];
  notas.forEach((n, i) => { g.save(); g.translate(120 + (i * 523) % (BW - 300), 130 + ((i * 7) % 5) * 260); g.rotate(-0.08 + (i % 3) * 0.06); g.fillText(n, 0, 0); g.restore(); });
  // faixa clara atrás do conteúdo seguro (lê bem em qualquer recorte)
  g.fillStyle = 'rgba(20,16,40,0.22)'; g.fillRect(0, SAFE.y - 6, BW, SAFE.h + 12);
  // a Cobaia (à esquerda, dentro da área segura), segurando a prancheta
  g.save(); g.beginPath(); g.rect(0, SAFE.y - 6, BW, SAFE.h + 12); g.clip();
  const cx = SAFE.x + 230, pe = SAFE.y + SAFE.h + 150;
  const r = cobaia(g, cx, pe, 1.25, { ...ROSTO, vira: 0.35, olhoX: 0.5, maos: [{ x: 60, y: -200 }, { x: 150, y: -230 }] });
  K.prancheta(g, (r.maos[0].x + r.maos[1].x) / 2 + 40, (r.maos[0].y + r.maos[1].y) / 2 + 40, 170, { rot: 0.12 });
  g.restore();
  // logotipo e bordão
  logotipo(g, SAFE.x + 800, SAFE.y + 225, 0.9);
  g.fillStyle = MARCA.creme; g.font = '50px Archivo'; g.textAlign = 'center';
  g.lineWidth = 12; g.strokeStyle = MARCA.tinta; g.lineJoin = 'round';
  g.strokeText('Eu testo. Você decide.', SAFE.x + 800, SAFE.y + 372); g.fillText('Eu testo. Você decide.', SAFE.x + 800, SAFE.y + 372);
  // à direita: o carimbo (o veredito é a marca do canal)
  K.carimbo(g, SAFE.x + SAFE.w - 215, SAFE.y + 210, ['FUNCIONA?', 'MITO?'], 1, { tam: 54, rot: -0.1, cor: '#ffd9d9' });
}
const fBanner = salvar(banner, 'banner_2560x1440.jpg', 'image/jpeg', 90);

// ---------------------------------------------------------------- 4. thumbnails do episódio 1 (3840×2160; testar e comparar)
function cenaThumb(g, tipo) {
  // mundo 1920×1080 desenhado em 2× (3840×2160)
  g.save(); g.scale(2, 2);
  const cam = { otimo: { cx: 1130, cy: 560, z: 2.35 }, susto: { cx: 1120, cy: 600, z: 2.35 }, carimbo: { cx: 1120, cy: 560, z: 2.3 } }[tipo];
  g.save(); g.translate(960, 540); g.scale(cam.z, cam.z); g.translate(-cam.cx, -cam.cy);
  g.drawImage(H.fundo('noite'), -240, -210);
  g.drawImage(H.chao(), -240, H.HAB.chao - 40);
  H.criadoMudo(g); H.abajur(g, true);
  if (tipo === 'otimo') {
    K.despertador(g, 1060, 690, 62, { min: 5 * 60, toca: 1, t: 0.013 });
    const p = { ...EXPR.dormindo, olheira: 1, abre: 0.22, rot: 0.06, dx: 4, maos: [{ x: -150, y: -110 }, { x: 70, y: -196 }] };
    const r = cobaia(g, 1250, H.HAB.pe, H.HAB.escala, p);
    K.celular(g, r.maos[1].x + 4, r.maos[1].y - 36, 62, { rot: -0.2, t: 0.3 });
    // as peças "TÔ ÓTIMO" em cima da cabeça, grandes, empilhadas tortas
    // "TÔ ÓTIMO" legível: "ÓTIMO" deitado na cabeça, "TÔ" empilhado por cima, as duas fileiras um pouco tortas
    const { largura } = require('../motor/letras');
    const linha = (txt, xc, y, tamL, rot) => { let x = xc - largura(txt, tamL) / 2; for (const ch of txt) { const w = largura(ch, tamL); peca(g, ch, x + w / 2, y + (x + w / 2 - xc) * Math.tan(rot), tamL, { r: rot }); x += w + 2; } };
    linha('ÓTIMO', 1262, r.topoEm(1262) + 8, 50, 0.06);
    linha('TÔ', 1240, r.topoEm(1262) - 40, 50, -0.08);
  } else if (tipo === 'susto') {
    const p = { ...EXPR.assustado, olheira: 1, sq: 0.12, dy: -18, arrepio: 1, topete: -0.8, maos: [{ x: -95, y: -150 }, { x: 95, y: -150 }], vira: 0 };
    const r = cobaia(g, 1250, H.HAB.pe, H.HAB.escala, p);
    K.despertador(g, (r.maos[0].x + r.maos[1].x) / 2, (r.maos[0].y + r.maos[1].y) / 2 - 20, 78, { min: 5 * 60, toca: 1, t: 0.02 });
  } else { // 'carimbo': cara de culpa com o celular e o relógio às 22h
    const p = { ...EXPR.culpado, olheira: 0.9, olhoX: -0.7, olhoY: -0.2, vira: -0.15, maos: [{ x: -36, y: -176 }, { x: 40, y: -190 }] };
    const r = cobaia(g, 1250, H.HAB.pe, H.HAB.escala, p);
    K.celular(g, r.maos[1].x + 4, r.maos[1].y - 36, 62, { rot: -0.2, t: 0.6 });
    K.despertador(g, 1085, 450, 58, { min: 22 * 60 });
    K.luva(g, 1091, 312, -Math.PI / 2 + 0.15, { pinca: 0.9, esc: 0.9 });
  }
  g.restore();
  // luz quente recortando o personagem sobre fundo escuro
  LZ.luz(g, 960 + (1150 - cam.cx) * cam.z * 0.5, 420, 1300, '#fff1d6', '#3a3a5e');
  LZ.brilho(g, 900, 380, 600, '#ffcc77', 0.35);
  LZ.brilho(g, 1180, 470, 760, '#ffb866', 0.42); // luz de recorte atrás da Cobaia: separa do fundo no feed escuro
  LZ.vinheta(g, 0.4);
  g.restore();
}
function textoThumb(g, linhas, x, y, tamanho, { cor = MARCA.ambar, rot = -0.04 } = {}) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.font = `${tamanho}px Archivo`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
  linhas.forEach((l, i) => { const yy = i * tamanho * 1.02; g.lineWidth = tamanho * 0.2; g.strokeStyle = MARCA.tinta; g.strokeText(l, 0, yy); g.fillStyle = cor; g.fillText(l, 0, yy); });
  g.restore();
}
function ajustar(c) { // mais contraste e cor do que o vídeo (regra de thumbnail do Quase Disse)
  const o = createCanvas(c.width, c.height), g = o.getContext('2d');
  g.filter = 'contrast(1.12) saturate(1.25)'; g.drawImage(c, 0, 0); return o;
}
const thumbs = {};
for (const [id, tipo, texto] of [['A', 'otimo', null], ['B', 'susto', ['5 DA', 'MANHÃ?']], ['C', 'carimbo', ['ÀS 22H?']]]) {
  const c = createCanvas(3840, 2160), g = c.getContext('2d');
  cenaThumb(g, tipo);
  if (texto) textoThumb(g, texto, 150, 500, 300);
  if (id === 'A') textoThumb(g, ['5H'], 170, 760, 560);
  const f = ajustar(c);
  thumbs[id] = f;
  salvar(f, `ep01_thumb_${id}_3840x2160.jpg`, 'image/jpeg', 86);
}

// ---------------------------------------------------------------- 5. prévias de conferência
// perfil em tamanho real (98 px é o que o YouTube mostra; 40 e 24 px aparecem em comentários e no celular)
{
  const c = createCanvas(900, 300), g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 450, 300); g.fillStyle = '#0f0f0f'; g.fillRect(450, 0, 450, 300);
  for (const [i, base] of [[0, 0], [1, 450]]) {
    let x = base + 30;
    for (const s of [98, 40, 24]) {
      const t = createCanvas(s, s), tg = t.getContext('2d');
      tg.beginPath(); tg.arc(s / 2, s / 2, s / 2, 0, Math.PI * 2); tg.clip(); tg.drawImage(perfil, 0, 0, s, s);
      g.drawImage(t, x, 100); x += s + 40;
    }
    g.fillStyle = i ? '#f1f1f1' : '#0f0f0f'; g.font = '22px Archivo'; g.fillText('Cobaia Profissional', base + 30, 250);
  }
  salvar(c, 'previa/perfil_tamanhos_reais.png');
}
// banner: TV (inteiro), computador (faixa) e celular (área segura)
{
  const s = 0.4, c = createCanvas(BW * s + 40, BH * s + 40), g = c.getContext('2d');
  g.fillStyle = '#888'; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(banner, 20, 20, BW * s, BH * s);
  const ret = (x, y, w, h, cor, txt) => { g.strokeStyle = cor; g.lineWidth = 4; g.strokeRect(20 + x * s, 20 + y * s, w * s, h * s); g.fillStyle = cor; g.font = '18px Archivo'; g.fillText(txt, 26 + x * s, 40 + y * s); };
  ret(0, (BH - 423) / 2, BW, 423, '#ffe14d', '');
  g.fillStyle = '#ffe14d'; g.font = '18px Archivo'; g.fillText('computador: faixa 2560×423', 26, 20 + ((BH + 423) / 2) * s + 22);
  ret(SAFE.x, SAFE.y, SAFE.w, SAFE.h, '#ff4d4d', 'celular / área segura 1546×423');
  ret(0, 0, BW, BH, '#4dff88', 'TV (inteiro)');
  salvar(c, 'previa/banner_recortes.png');
  const m = createCanvas(SAFE.w * 0.5, SAFE.h * 0.5), mg = m.getContext('2d');
  mg.drawImage(banner, SAFE.x, SAFE.y, SAFE.w, SAFE.h, 0, 0, m.width, m.height);
  salvar(m, 'previa/banner_como_no_celular.png');
}
// thumbnails como aparecem no feed: 168×94 (barra lateral), 320×180 e 640×360
{
  const ids = Object.keys(thumbs), c = createCanvas(40 + 3 * 700, ids.length * 400 + 40), g = c.getContext('2d');
  g.fillStyle = '#0f0f0f'; g.fillRect(0, 0, c.width, c.height);
  ids.forEach((id, i) => {
    let x = 20; const y = 20 + i * 400;
    for (const [w, h] of [[640, 360], [320, 180], [168, 94]]) { g.drawImage(thumbs[id], x, y, w, h); x += w + 30; }
    g.fillStyle = '#f1f1f1'; g.font = '26px Archivo'; g.fillText(`opção ${id}`, x, y + 40);
  });
  salvar(c, 'previa/thumbs_no_feed.jpg', 'image/jpeg', 85);
}
// marca-d'água sobre um quadro do vídeo (canto inferior direito, como o YouTube põe)
{
  const c = createCanvas(1280, 720), g = c.getContext('2d');
  g.drawImage(thumbs.A, 0, 0, 1280, 720);
  g.globalAlpha = 0.85; g.drawImage(marca, 1280 - 80 - 24, 720 - 80 - 24, 80, 80); g.globalAlpha = 1;
  salvar(c, 'previa/marca_dagua_no_video.jpg', 'image/jpeg', 85);
}

const lista = fs.readdirSync(OUT).filter((f) => /\.(png|jpg)$/.test(f));
// conferência contra as especificações da Ajuda do YouTube (20/11/2026)
const { loadImage } = require('@napi-rs/canvas');
const REGRA = {
  'perfil_800x800.png': { w: 800, h: 800, mb: 15, nota: 'perfil: até 15 MB, exibido a 98×98' },
  'banner_2560x1440.jpg': { w: 2560, h: 1440, mb: 6, nota: 'banner: mínimo 2048×1152, 16:9, até 6 MB' },
  'marca_dagua_300x300.png': { w: 300, h: 300, mb: 1, nota: 'marca-d’água: quadrada, mínimo 150×150, menos de 1 MB' },
  'ep01_thumb_A_3840x2160.jpg': { w: 3840, h: 2160, mb: 2, nota: 'thumbnail: 16:9, até 2 MB (limite do celular; computador aceita 50 MB)' },
  'ep01_thumb_B_3840x2160.jpg': { w: 3840, h: 2160, mb: 2, nota: '' },
  'ep01_thumb_C_3840x2160.jpg': { w: 3840, h: 2160, mb: 2, nota: '' },
};
(async () => {
  for (const f of lista) {
    const p = path.join(OUT, f), im = await loadImage(fs.readFileSync(p)), mb = fs.statSync(p).size / 1048576, r = REGRA[f];
    const ok = !r || (im.width === r.w && im.height === r.h && mb < r.mb);
    console.log(`${ok ? 'OK  ' : 'ERRO'} ${f.padEnd(30)} ${im.width}x${im.height}  ${tam(p).padStart(7)}  ${r ? r.nota : ''}`);
  }
})();

// THUMBNAILS do ep01 "Ainda é esse número?" (25/11/2026), feitas com o vídeo v2 pronto.
//   node canal/thumbs_ep01.js  ->  canal/ep01_thumb_A|B|C_3840x2160.jpg e as prévias em canal/previa/
// Três ideias bem diferentes (o teste A/B não acha vencedor quando as opções se parecem):
//   A · a premissa  "1 ANO DEPOIS" + o último "tá." e o "feliz aniversário 🎂" que ele mandou   (fundo noturno)
//   B · o rascunho  "ELE APAGOU TUDO" + o texto longo que ele escreveu no 1º refrão e apagou      (fundo claro)
//   C · o rosto     a Marina e a resposta dela, "ainda é esse número."                           (foto quente)
// Tudo existe no vídeo: as mensagens, as horas, o rascunho e a foto de perfil dela (rosto M02).
// Regras do Cobaia: no máximo 3 palavras fora dos balões, legível a 168×94, nada no canto inferior direito (a duração).
const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas');
const M = require('../motor/marca');
const { TEMA, FONTE } = require('../motor/chat');
const { rr } = require('../motor/util');
const RAIZ = path.join(__dirname, '..');
for (const [a, n] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora'], ['NotoColorEmoji.ttf', 'Emoji']]) GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
const OUT = path.join(RAIZ, 'canal'), PREV = path.join(OUT, 'previa');
fs.mkdirSync(PREV, { recursive: true });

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

async function main() {
  const fotoM = await loadImage(path.join(RAIZ, 'referencias/personagens/rostos/M02/M02_01.png'));
  const feitos = [];
  const nova = () => { const c = createCanvas(3840, 2160), g = c.getContext('2d'); g.scale(2, 2); return [c, g]; };

  // ---------------------------------------------------------------- A · a premissa
  {
    const [c, g] = nova();
    M.fundo(g, 4.0, 0.7);
    titulo(g, 80, 470, '1 ANO', 250, '#ffffff');
    const w = titulo(g, 84, 650, 'DEPOIS', 150, '#ffffff'); titulo(g, 84, 650, 'DEPOIS', 150, coral(g, 84, 84 + w, 650));
    // a tela do app, à direita, terminando acima do canto da duração
    g.fillStyle = TEMA.tela; rr(g, 900, 170, 940, 620, 48); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 3; g.stroke();
    balao(g, 960, 230, 'tá.', { tam: 82, hora: '21:52' });
    chip(g, 1370, 450, 'HOJE', 36);
    balao(g, 1790, 580, 'feliz aniversário 🎂', { meu: true, tam: 76, hora: '00:03', lida: true });
    feitos.push(['A', c]);
  }
  // ---------------------------------------------------------------- B · o rascunho apagado
  {
    const [c, g] = nova();
    const fd = g.createLinearGradient(0, 0, 1920, 1080); fd.addColorStop(0, '#f6f1ea'); fd.addColorStop(1, '#ece3f7'); g.fillStyle = fd; g.fillRect(0, 0, 1920, 1080);
    const w1 = titulo(g, 110, 300, 'ELE APAGOU', 205, '#0b0e14');
    const w2 = titulo(g, 110, 520, 'TUDO', 205, M.COR.coral);
    // a barra do campo de texto, grande, com o rascunho do 1º refrão e o cursor
    g.fillStyle = TEMA.cabecalho; rr(g, 90, 600, 1640, 330, 54); g.fill();
    g.fillStyle = TEMA.campo; rr(g, 130, 640, 1360, 250, 70); g.fill();
    g.fillStyle = TEMA.campoTexto; g.font = FONTE(450, 70); g.textBaseline = 'middle';
    const ls = ['marina, eu sei que faz um ano', 'e que fui eu que fui embora.', 'eu só queria'];
    ls.forEach((l, i) => g.fillText(l, 190, 690 + i * 78));
    g.fillStyle = TEMA.destaque; g.fillRect(190 + g.measureText(ls[2]).width + 8, 654 + 2 * 78, 7, 74);
    g.fillStyle = TEMA.botao; g.beginPath(); g.arc(1610, 800, 74, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(1584, 772); g.lineTo(1642, 800); g.lineTo(1584, 828); g.lineTo(1595, 800); g.closePath(); g.fill();
    void w1; void w2;
    feitos.push(['B', c]);
  }
  // ---------------------------------------------------------------- C · o rosto e a resposta
  {
    const [c, g] = nova();
    g.fillStyle = '#1a1210'; g.fillRect(0, 0, 1920, 1080);
    const s = 1080 / 1199, fw = fotoM.width * (1250 / fotoM.height); // a foto ocupa a altura toda, à esquerda
    g.drawImage(fotoM, -170, -60, fw, 1250);
    const esc = g.createLinearGradient(700, 0, 1250, 0); esc.addColorStop(0, 'rgba(14,10,12,0)'); esc.addColorStop(1, 'rgba(14,10,12,0.96)');
    g.fillStyle = esc; g.fillRect(0, 0, 1920, 1080);
    void s;
    titulo(g, 990, 250, 'ELA', 128, '#ffffff');
    const w = titulo(g, 990, 385, 'RESPONDEU', 128, '#ffffff'); titulo(g, 990, 385, 'RESPONDEU', 128, coral(g, 990, 990 + w, 385));
    balao(g, 1840, 470, 'feliz aniversário 🎂', { meu: true, tam: 50, hora: '00:03', lida: true });
    balao(g, 1000, 610, 'ainda é esse número.', { tam: 72, hora: '00:04' });
    feitos.push(['C', c]);
  }

  for (const [id, c] of feitos) {
    const f = path.join(OUT, `ep01_thumb_${id}_3840x2160.jpg`); fs.writeFileSync(f, c.toBuffer('image/jpeg', 90));
    console.log(`${path.basename(f)}: ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);
  }
  // ---------------------------------------------------------------- prévias
  // feed do celular (miniatura na largura da tela, com título e duração) e os tamanhos pequenos reais
  const perfil = await loadImage(path.join(OUT, 'perfil_800x800.png'));
  const titulos = { A: 'Ainda é esse número? (1 ano depois, no aniversário dela)', B: 'Ele escreveu tudo pra ex e mandou só feliz aniversário', C: 'Ele mandou feliz aniversário pra ex. Ela respondeu isso' };
  for (const [modo, fundo, texto, sub] of [['escuro', '#0f0f0f', '#f1f1f1', '#aaaaaa'], ['claro', '#ffffff', '#0f0f0f', '#606060']]) {
    const W = 720, TH = 405, IT = TH + 150, p = createCanvas(W, IT * 3), h = p.getContext('2d');
    h.fillStyle = fundo; h.fillRect(0, 0, W, p.height);
    feitos.forEach(([id, c], i) => {
      const y = i * IT;
      h.drawImage(c, 0, y, W, TH);
      h.fillStyle = 'rgba(0,0,0,0.82)'; rr(h, W - 76, y + TH - 40, 64, 30, 5); h.fill();
      h.fillStyle = '#fff'; h.font = '600 19px Inter'; h.textBaseline = 'middle'; h.textAlign = 'center'; h.fillText('3:25', W - 44, y + TH - 25); h.textAlign = 'left';
      h.save(); h.beginPath(); h.arc(42, y + TH + 46, 24, 0, Math.PI * 2); h.clip(); h.drawImage(perfil, 18, y + TH + 22, 48, 48); h.restore();
      h.fillStyle = texto; h.font = '600 25px Inter'; h.textBaseline = 'alphabetic';
      const pal = titulos[id].split(' '); let l = '', yy = y + TH + 42, n = 0;
      for (const q of pal) { const t = l ? l + ' ' + q : q; if (h.measureText(t).width > W - 110 && l) { h.fillText(l, 84, yy); yy += 32; l = q; n++; } else l = t; }
      h.fillText(l, 84, yy);
      h.fillStyle = sub; h.font = '400 20px Inter'; h.fillText(`ZappSong · opção ${id}`, 84, yy + 30);
    });
    fs.writeFileSync(path.join(PREV, `ep01_thumbs_feed_celular_${modo}.jpg`), p.toBuffer('image/jpeg', 88));
  }
  { // tamanhos pequenos: 168×94 (sugeridos ao lado) e 246×138 (busca no computador)
    const p = createCanvas(3 * 270 + 20, 300), h = p.getContext('2d');
    h.fillStyle = '#0f0f0f'; h.fillRect(0, 0, p.width, 150); h.fillStyle = '#ffffff'; h.fillRect(0, 150, p.width, 150);
    feitos.forEach(([, c], i) => { h.drawImage(c, 20 + i * 270, 6, 246, 138); h.drawImage(c, 20 + i * 270, 190, 168, 94); });
    fs.writeFileSync(path.join(PREV, 'ep01_thumbs_no_feed.jpg'), p.toBuffer('image/jpeg', 90));
  }
}
main();

// THUMBNAILS do ep03 "E o Paçoca?" (25/11/2026), no formato aprovado no ep01 e no ep02: a tela da conversa com o contato.
//   node canal/thumbs_ep03.js  ->  canal/ep03_thumb_A|B|C_3840x2160.jpg e as prévias em canal/previa/
// Três ideias diferentes (o teste A/B não acha vencedor quando as opções se parecem):
//   A · a conversa  "cancelo a internet dia 10" / "ok." e "e o paçoca?" grande, na ordem do vídeo   (fundo noturno)
//   B · a palavra   "SÓ UMA PALAVRA" e ela escrevendo "fica" no campo, com o Diego online            (fundo claro)
//   C · o rosto     o Diego, o "pode deixar." dela e o "e você?" dele, na ordem do vídeo              (foto do carro)
// Tudo existe no vídeo. Regras: no máximo 3 palavras fora dos balões, legível a 168×94, nada no canto inferior
// direito (a duração), e o texto da thumbnail não repete o título.
const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas');
const M = require('../motor/marca');
const { TEMA, FONTE } = require('../motor/chat');
const { rr } = require('../motor/util');
const { balao, titulo, cabecalho } = require('./desenho');
const RAIZ = path.join(__dirname, '..');
for (const [a, n] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora'], ['NotoColorEmoji.ttf', 'Emoji']]) GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
const OUT = path.join(RAIZ, 'canal'), PREV = path.join(OUT, 'previa');
fs.mkdirSync(PREV, { recursive: true });
const TITULOS = {
  A: 'E o Paçoca? (o casal se separando por mensagem)',
  B: 'Ele veio buscar as coisas. Ela quase pediu pra ele ficar',
  C: 'Ele perguntou do cachorro, mas era dela que queria saber',
};

async function main() {
  const foto = await loadImage(path.join(RAIZ, 'referencias/personagens/rostos/H02/H02_01.png'));
  const perfil = await loadImage(path.join(RAIZ, 'episodios/ep03/diego_perfil.jpg'));
  const feitos = [];
  const nova = () => { const c = createCanvas(3840, 2160), g = c.getContext('2d'); g.scale(2, 2); return [c, g]; };
  const contato = { nome: 'Diego', status: 'online', destaque: true, foto: perfil };

  // ---------------------------------------------------------------- A · a conversa
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    cabecalho(g, 0, 0, 1920, 200, contato);
    balao(g, 90, 290, 'cancelo a internet dia 10', { tam: 64, hora: '14:05' });
    balao(g, 1800, 450, 'ok.', { meu: true, tam: 72, hora: '14:05', lida: true });
    balao(g, 90, 640, 'e o paçoca?', { tam: 104, hora: '14:06' });
    feitos.push(['A', c]);
  }
  // ---------------------------------------------------------------- B · a palavra que ela não manda
  {
    const [c, g] = nova();
    const fd = g.createLinearGradient(0, 0, 1920, 1080); fd.addColorStop(0, '#f6f1ea'); fd.addColorStop(1, '#f3e6e6'); g.fillStyle = fd; g.fillRect(0, 0, 1920, 1080);
    const w1 = titulo(g, 100, 300, 'SÓ UMA', 168, '#0b0e14');
    titulo(g, 100 + w1 + 46, 300, 'PALAVRA', 168, M.COR.coral);
    g.save(); rr(g, 90, 380, 1640, 520, 54); g.clip();
    g.fillStyle = TEMA.tela; g.fillRect(90, 380, 1640, 520);
    cabecalho(g, 90, 380, 1640, 160, contato);
    g.fillStyle = TEMA.cabecalho; g.fillRect(90, 540, 1640, 360);
    g.fillStyle = TEMA.campo; rr(g, 130, 620, 1360, 200, 70); g.fill();
    g.fillStyle = TEMA.campoTexto; g.font = FONTE(450, 110); g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillText('fica', 200, 722);
    g.fillStyle = TEMA.destaque; g.fillRect(200 + g.measureText('fica').width + 10, 666, 8, 112);
    g.fillStyle = TEMA.botao; g.beginPath(); g.arc(1610, 720, 80, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(1582, 690); g.lineTo(1644, 720); g.lineTo(1582, 750); g.lineTo(1594, 720); g.closePath(); g.fill();
    g.restore();
    feitos.push(['B', c]);
  }
  // ---------------------------------------------------------------- C · o rosto e a pergunta
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    g.drawImage(foto, -200, -90, 1250, 1250);
    const esc = g.createLinearGradient(560, 0, 960, 0); esc.addColorStop(0, 'rgba(11,14,20,0)'); esc.addColorStop(1, 'rgba(11,14,20,1)');
    g.fillStyle = esc; g.fillRect(0, 0, 1920, 1080);
    balao(g, 1820, 300, 'pode deixar.', { meu: true, tam: 62, hora: '14:06', lida: true });
    balao(g, 930, 500, 'e você?', { tam: 110, hora: '14:06' });
    feitos.push(['C', c]);
  }

  for (const [id, c] of feitos) {
    const f = path.join(OUT, `ep03_thumb_${id}_3840x2160.jpg`); fs.writeFileSync(f, c.toBuffer('image/jpeg', 90));
    console.log(`${path.basename(f)}: ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);
  }
  // ---------------------------------------------------------------- prévias: feed do celular e tamanhos pequenos
  const marca = await loadImage(path.join(OUT, 'perfil_800x800.png'));
  for (const [modo, fundo, texto, sub] of [['escuro', '#0f0f0f', '#f1f1f1', '#aaaaaa'], ['claro', '#ffffff', '#0f0f0f', '#606060']]) {
    const W = 720, TH = 405, IT = TH + 150, p = createCanvas(W, IT * 3), h = p.getContext('2d');
    h.fillStyle = fundo; h.fillRect(0, 0, W, p.height);
    feitos.forEach(([id, c], i) => {
      const y = i * IT;
      h.drawImage(c, 0, y, W, TH);
      h.fillStyle = 'rgba(0,0,0,0.82)'; rr(h, W - 76, y + TH - 40, 64, 30, 5); h.fill();
      h.fillStyle = '#fff'; h.font = '600 19px Inter'; h.textBaseline = 'middle'; h.textAlign = 'center'; h.fillText('3:57', W - 44, y + TH - 25); h.textAlign = 'left';
      h.save(); h.beginPath(); h.arc(42, y + TH + 46, 24, 0, Math.PI * 2); h.clip(); h.drawImage(marca, 18, y + TH + 22, 48, 48); h.restore();
      h.fillStyle = texto; h.font = '600 25px Inter, Emoji'; h.textBaseline = 'alphabetic';
      const pal = TITULOS[id].split(' '); let l = '', yy = y + TH + 42;
      for (const q of pal) { const t = l ? l + ' ' + q : q; if (h.measureText(t).width > W - 110 && l) { h.fillText(l, 84, yy); yy += 32; l = q; } else l = t; }
      h.fillText(l, 84, yy);
      h.fillStyle = sub; h.font = '400 20px Inter'; h.fillText(`ZappSong · opção ${id}`, 84, yy + 30);
    });
    fs.writeFileSync(path.join(PREV, `ep03_thumbs_feed_celular_${modo}.jpg`), p.toBuffer('image/jpeg', 88));
  }
  {
    const p = createCanvas(3 * 270 + 20, 300), h = p.getContext('2d');
    h.fillStyle = '#0f0f0f'; h.fillRect(0, 0, p.width, 150); h.fillStyle = '#ffffff'; h.fillRect(0, 150, p.width, 150);
    feitos.forEach(([, c], i) => { h.drawImage(c, 20 + i * 270, 6, 246, 138); h.drawImage(c, 20 + i * 270, 190, 168, 94); });
    fs.writeFileSync(path.join(PREV, 'ep03_thumbs_no_feed.jpg'), p.toBuffer('image/jpeg', 90));
  }
}
main();

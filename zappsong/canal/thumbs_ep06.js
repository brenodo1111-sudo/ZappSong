// THUMBNAILS do ep06 "Pra mim não era" (especial da virada, 29/11/2026), no formato aprovado: a tela da conversa com o contato.
//   node canal/thumbs_ep06.js  ->  canal/ep06_thumb_A|B|C_3840x2160.jpg e as prévias em canal/previa/
// Três ideias diferentes (o teste A/B não acha vencedor quando as opções se parecem):
//   A · a virada     "terminei." e a música; em 1 DE JAN. o "feliz ano novo, irmão. desculpa" sem ler  (fundo noturno)
//   B · o perdão     "DOIS ANOS DEPOIS" e ele escrevendo "desculpa por aquilo" no campo                      (fundo claro)
//   C · o rosto      o Juninho com o violão na laje, o "é só uma banda, ju" do Pedro e o "pra mim não era"     (foto da laje)
// Tudo existe no vídeo, na mesma ordem, e a reviravolta do fim ("quem comprou fui eu.") fica fora. Regras: no máximo
// 3 palavras fora dos balões, legível a 168×94, nada no canto inferior direito (a duração), e o texto não repete o título.
const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas');
const M = require('../motor/marca');
const { TEMA, FONTE } = require('../motor/chat');
const { rr } = require('../motor/util');
const { balao, titulo, cabecalho, chip, audio } = require('./desenho');
const RAIZ = path.join(__dirname, '..');
for (const [a, n] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora'], ['NotoColorEmoji.ttf', 'Emoji']]) GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
const OUT = path.join(RAIZ, 'canal'), PREV = path.join(OUT, 'previa');
fs.mkdirSync(PREV, { recursive: true });
const TITULOS = {
  A: 'Pra mim não era (o amigo da banda, na virada)',
  B: 'Ele terminou sozinho a música da banda e mandou pro amigo',
  C: 'O amigo que ele largou mandou uma música à meia-noite',
};

async function main() {
  const foto = await loadImage(path.join(RAIZ, 'referencias/personagens/rostos/H04/H04_02.png'));
  const perfil = await loadImage(path.join(RAIZ, 'episodios/ep06/juninho_perfil.jpg'));
  const feitos = [];
  const nova = () => { const c = createCanvas(3840, 2160), g = c.getContext('2d'); g.scale(2, 2); return [c, g]; };
  const contato = { nome: 'Juninho 🎸', status: 'online', destaque: true, foto: perfil };

  // ---------------------------------------------------------------- A · a virada: a música chegou, a resposta ficou sem ler
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    cabecalho(g, 0, 0, 1920, 200, { ...contato, status: 'visto por último ontem às 23:59', destaque: false });
    balao(g, 90, 240, 'terminei.', { tam: 92, hora: '23:55' });
    audio(g, 90, 440, { tam: 80, dur: '4:03', hora: '23:55', prog: 1, semente: 6 });
    chip(g, 960, 658, '1 DE JAN.', 40);
    balao(g, 1830, 760, 'feliz ano novo, irmão. desculpa', { meu: true, tam: 90, hora: '00:00', lida: false });
    feitos.push(['A', c]);
  }
  // ---------------------------------------------------------------- B · dois anos depois, o pedido de desculpa no campo
  {
    const [c, g] = nova();
    const fd = g.createLinearGradient(0, 0, 1920, 1080); fd.addColorStop(0, '#f6f1ea'); fd.addColorStop(1, '#efe7f3'); g.fillStyle = fd; g.fillRect(0, 0, 1920, 1080);
    let tam = 168; g.font = `800 ${tam}px Sora`;
    while (g.measureText('DOIS ANOS DEPOIS').width + 46 > 1700) { tam -= 2; g.font = `800 ${tam}px Sora`; }
    const w1 = titulo(g, 110, 300, 'DOIS ANOS', tam, '#0b0e14');
    titulo(g, 110 + w1 + 40, 300, 'DEPOIS', tam, M.COR.coral);
    g.save(); rr(g, 90, 380, 1640, 520, 54); g.clip();
    g.fillStyle = TEMA.tela; g.fillRect(90, 380, 1640, 520);
    cabecalho(g, 90, 380, 1640, 160, contato);
    g.fillStyle = TEMA.cabecalho; g.fillRect(90, 540, 1640, 360);
    g.fillStyle = TEMA.campo; rr(g, 130, 620, 1360, 200, 70); g.fill();
    g.fillStyle = TEMA.campoTexto; g.font = FONTE(450, 96); g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillText('desculpa por aquilo', 200, 722);
    g.fillStyle = TEMA.destaque; g.fillRect(200 + g.measureText('desculpa por aquilo').width + 10, 672, 8, 100);
    g.fillStyle = TEMA.botao; g.beginPath(); g.arc(1610, 720, 80, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(1582, 690); g.lineTo(1644, 720); g.lineTo(1582, 750); g.lineTo(1594, 720); g.closePath(); g.fill();
    g.restore();
    feitos.push(['B', c]);
  }
  // ---------------------------------------------------------------- C · o rosto e a frase que separou os dois
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    g.drawImage(foto, -160, -60, 1200, 1200);
    const esc = g.createLinearGradient(600, 0, 1000, 0); esc.addColorStop(0, 'rgba(11,14,20,0)'); esc.addColorStop(1, 'rgba(11,14,20,1)');
    g.fillStyle = esc; g.fillRect(0, 0, 1920, 1080);
    balao(g, 1840, 300, 'é só uma banda, ju', { meu: true, tam: 76, hora: '21:33', lida: true });
    balao(g, 900, 560, 'pra mim não era', { tam: 96, hora: '21:33' });
    feitos.push(['C', c]);
  }

  for (const [id, c] of feitos) {
    const f = path.join(OUT, `ep06_thumb_${id}_3840x2160.jpg`); fs.writeFileSync(f, c.toBuffer('image/jpeg', 90));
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
      h.fillStyle = '#fff'; h.font = '600 19px Inter'; h.textBaseline = 'middle'; h.textAlign = 'center'; h.fillText('5:12', W - 44, y + TH - 25); h.textAlign = 'left';
      h.save(); h.beginPath(); h.arc(42, y + TH + 46, 24, 0, Math.PI * 2); h.clip(); h.drawImage(marca, 18, y + TH + 22, 48, 48); h.restore();
      h.fillStyle = texto; h.font = '600 25px Inter, Emoji'; h.textBaseline = 'alphabetic';
      const pal = TITULOS[id].split(' '); let l = '', yy = y + TH + 42;
      for (const q of pal) { const t = l ? l + ' ' + q : q; if (h.measureText(t).width > W - 110 && l) { h.fillText(l, 84, yy); yy += 32; l = q; } else l = t; }
      h.fillText(l, 84, yy);
      h.fillStyle = sub; h.font = '400 20px Inter'; h.fillText(`ZappSong · opção ${id}`, 84, yy + 30);
    });
    fs.writeFileSync(path.join(PREV, `ep06_thumbs_feed_celular_${modo}.jpg`), p.toBuffer('image/jpeg', 88));
  }
  {
    const p = createCanvas(3 * 270 + 20, 300), h = p.getContext('2d');
    h.fillStyle = '#0f0f0f'; h.fillRect(0, 0, p.width, 150); h.fillStyle = '#ffffff'; h.fillRect(0, 150, p.width, 150);
    feitos.forEach(([, c], i) => { h.drawImage(c, 20 + i * 270, 6, 246, 138); h.drawImage(c, 20 + i * 270, 190, 168, 94); });
    fs.writeFileSync(path.join(PREV, 'ep06_thumbs_no_feed.jpg'), p.toBuffer('image/jpeg', 90));
  }
}
main();

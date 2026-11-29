// THUMBNAILS do ep04 "O guarda-chuva tá comigo" (27/11/2026), no formato aprovado: a tela da conversa com o contato.
//   node canal/thumbs_ep04.js  ->  canal/ep04_thumb_A|B|C_3840x2160.jpg e as prévias em canal/previa/
// Três ideias diferentes (o teste A/B não acha vencedor quando as opções se parecem):
//   A · a conversa   o "chegou bem?" dela e o "chegou bem?" dele, no mesmo minuto, na ordem do vídeo   (fundo noturno)
//   B · a dúvida     "MANDO PRIMEIRO?" e ela escrevendo "adorei hoje" no campo, com o Gabriel online  (fundo claro)
//   C · o rosto      o Gabriel rindo, o "vc me deixou NA PORTA" dela e o "cheguei, aliás. ensopado" dele (foto da rua)
//   (A também tem o "kkkkkkkk" dele, que vem logo depois no vídeo)
// Tudo existe no vídeo, e o "não leva." do fim fica fora (é o final). Regras: no máximo 3 palavras fora dos balões,
// legível a 168×94, nada no canto inferior direito (a duração), e o texto da thumbnail não repete o título.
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
  A: 'O guarda-chuva tá comigo (depois do primeiro encontro)',
  B: 'Ela apagou "adorei hoje" duas vezes antes de mandar',
  C: 'Ele deixou ela na porta e perguntou se ela chegou bem',
};

async function main() {
  const foto = await loadImage(path.join(RAIZ, 'referencias/personagens/rostos/H03/H03_02.png'));
  const perfil = await loadImage(path.join(RAIZ, 'episodios/ep04/gabriel_perfil.jpg'));
  const feitos = [];
  const nova = () => { const c = createCanvas(3840, 2160), g = c.getContext('2d'); g.scale(2, 2); return [c, g]; };
  const contato = { nome: 'Gabriel', status: 'online', destaque: true, foto: perfil };

  // ---------------------------------------------------------------- A · os dois "chegou bem?" no mesmo minuto
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    cabecalho(g, 0, 0, 1920, 200, contato);
    balao(g, 1820, 270, 'chegou bem?', { meu: true, tam: 112, hora: '18:54', lida: true });
    balao(g, 100, 560, 'chegou bem?', { tam: 112, hora: '18:54' });
    balao(g, 100, 830, 'kkkkkkkk', { tam: 84, hora: '18:54' });
    feitos.push(['A', c]);
  }
  // ---------------------------------------------------------------- B · quem manda primeiro
  {
    const [c, g] = nova();
    const fd = g.createLinearGradient(0, 0, 1920, 1080); fd.addColorStop(0, '#f6f1ea'); fd.addColorStop(1, '#eee6f3'); g.fillStyle = fd; g.fillRect(0, 0, 1920, 1080);
    let tam = 168; g.font = `800 ${tam}px Sora`;
    while (g.measureText('MANDO PRIMEIRO?').width + 46 > 1700) { tam -= 2; g.font = `800 ${tam}px Sora`; }
    const w1 = titulo(g, 110, 300, 'MANDO', tam, '#0b0e14');
    titulo(g, 110 + w1 + 46, 300, 'PRIMEIRO?', tam, M.COR.coral);
    g.save(); rr(g, 90, 380, 1640, 520, 54); g.clip();
    g.fillStyle = TEMA.tela; g.fillRect(90, 380, 1640, 520);
    cabecalho(g, 90, 380, 1640, 160, contato);
    g.fillStyle = TEMA.cabecalho; g.fillRect(90, 540, 1640, 360);
    g.fillStyle = TEMA.campo; rr(g, 130, 620, 1360, 200, 70); g.fill();
    g.fillStyle = TEMA.campoTexto; g.font = FONTE(450, 100); g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillText('adorei hoje', 200, 722);
    g.fillStyle = TEMA.destaque; g.fillRect(200 + g.measureText('adorei hoje').width + 10, 670, 8, 104);
    g.fillStyle = TEMA.botao; g.beginPath(); g.arc(1610, 720, 80, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(1582, 690); g.lineTo(1644, 720); g.lineTo(1582, 750); g.lineTo(1594, 720); g.closePath(); g.fill();
    g.restore();
    feitos.push(['B', c]);
  }
  // ---------------------------------------------------------------- C · o rosto e a piada
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    g.drawImage(foto, -220, -110, 1280, 1280);
    const esc = g.createLinearGradient(560, 0, 960, 0); esc.addColorStop(0, 'rgba(11,14,20,0)'); esc.addColorStop(1, 'rgba(11,14,20,1)');
    g.fillStyle = esc; g.fillRect(0, 0, 1920, 1080);
    balao(g, 1850, 300, 'vc me deixou NA PORTA', { meu: true, tam: 76, hora: '18:54', lida: true });
    balao(g, 830, 580, 'cheguei, aliás. ensopado', { tam: 76, hora: '18:54' });
    feitos.push(['C', c]);
  }

  for (const [id, c] of feitos) {
    const f = path.join(OUT, `ep04_thumb_${id}_3840x2160.jpg`); fs.writeFileSync(f, c.toBuffer('image/jpeg', 90));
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
      h.fillStyle = '#fff'; h.font = '600 19px Inter'; h.textBaseline = 'middle'; h.textAlign = 'center'; h.fillText('3:04', W - 44, y + TH - 25); h.textAlign = 'left';
      h.save(); h.beginPath(); h.arc(42, y + TH + 46, 24, 0, Math.PI * 2); h.clip(); h.drawImage(marca, 18, y + TH + 22, 48, 48); h.restore();
      h.fillStyle = texto; h.font = '600 25px Inter, Emoji'; h.textBaseline = 'alphabetic';
      const pal = TITULOS[id].split(' '); let l = '', yy = y + TH + 42;
      for (const q of pal) { const t = l ? l + ' ' + q : q; if (h.measureText(t).width > W - 110 && l) { h.fillText(l, 84, yy); yy += 32; l = q; } else l = t; }
      h.fillText(l, 84, yy);
      h.fillStyle = sub; h.font = '400 20px Inter'; h.fillText(`ZappSong · opção ${id}`, 84, yy + 30);
    });
    fs.writeFileSync(path.join(PREV, `ep04_thumbs_feed_celular_${modo}.jpg`), p.toBuffer('image/jpeg', 88));
  }
  {
    const p = createCanvas(3 * 270 + 20, 300), h = p.getContext('2d');
    h.fillStyle = '#0f0f0f'; h.fillRect(0, 0, p.width, 150); h.fillStyle = '#ffffff'; h.fillRect(0, 150, p.width, 150);
    feitos.forEach(([, c], i) => { h.drawImage(c, 20 + i * 270, 6, 246, 138); h.drawImage(c, 20 + i * 270, 190, 168, 94); });
    fs.writeFileSync(path.join(PREV, 'ep04_thumbs_no_feed.jpg'), p.toBuffer('image/jpeg', 90));
  }
}
main();

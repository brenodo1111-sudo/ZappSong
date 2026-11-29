// THUMBNAILS do ep07 "Aqui é o vô" (o primeiro dueto, 29/11/2026), no formato aprovado: a tela da conversa com o contato.
//   node canal/thumbs_ep07.js  ->  canal/ep07_thumb_A|B|C_3840x2160.jpg e as prévias em canal/previa/
// Três ideias diferentes (o teste A/B não acha vencedor quando as opções se parecem):
//   A · a primeira mensagem   o "O" sozinho, o "AQUI E O VO TA CHEGANDO AI" e o "tá chegando vô kkkkk"   (fundo do app)
//   B · a carinha             "VÔ NO ZAP" e o 😡 que ele manda achando que é de feliz                     (fundo claro)
//   C · o rosto               o Vô Bené rindo no sofá, o "vô eu ligo domingo, prometo" e o "DOMINGO E LONGE" (foto da sala)
// Tudo existe no vídeo, na mesma ordem, e a virada do fim (a primeira mensagem em letra pequena) fica fora. Regras: no
// máximo 3 palavras fora dos balões, legível a 168×94, nada no canto inferior direito (a duração), e o texto não repete o título.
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
  A: 'Aqui é o vô (a primeira mensagem do avô)',
  B: 'O avô ganhou um celular no Natal e só escreve em maiúscula',
  C: 'A neta prometeu ligar no domingo e o avô respondeu',
};
const DURACAO = '3:07';

async function main() {
  const foto = await loadImage(path.join(RAIZ, 'referencias/personagens/rostos/H05/H05_02.png'));
  const perfil = await loadImage(path.join(RAIZ, 'episodios/ep07/vo_perfil.jpg'));
  const feitos = [];
  const nova = () => { const c = createCanvas(3840, 2160), g = c.getContext('2d'); g.scale(2, 2); return [c, g]; };
  const contato = { nome: 'Vô Bené 👴🏾', status: 'online', destaque: true, foto: perfil };
  // o maior tamanho de letra (até tam) em que o balão cabe na largura
  const cabe = (txt, tam, largura) => { for (;; tam -= 2) { const g = createCanvas(10, 10).getContext('2d'); g.font = FONTE(450, tam); if (g.measureText(txt).width * 1.12 + tam * 2.4 <= largura) return tam; } };

  // ---------------------------------------------------------------- A · a primeira mensagem dele, toda em maiúscula
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    cabecalho(g, 0, 0, 1920, 200, contato);
    balao(g, 90, 250, 'O', { tam: 92, hora: '15:12' });
    const t = cabe('AQUI E O VO TA CHEGANDO AI', 96, 1760);
    balao(g, 90, 460, 'AQUI E O VO TA CHEGANDO AI', { tam: t, hora: '15:12' });
    balao(g, 1830, 700, 'tá chegando vô kkkkk', { meu: true, tam: 90, hora: '15:12', lida: true });
    feitos.push(['A', c]);
  }
  // ---------------------------------------------------------------- B · "VÔ NO ZAP" e a carinha de bravo que é de feliz
  {
    const [c, g] = nova();
    const fd = g.createLinearGradient(0, 0, 1920, 1080); fd.addColorStop(0, '#f6f1ea'); fd.addColorStop(1, '#efe7f3'); g.fillStyle = fd; g.fillRect(0, 0, 1920, 1080);
    const tam = 170;
    const w1 = titulo(g, 110, 215, 'VÔ NO', tam, '#0b0e14');
    titulo(g, 110 + w1 + 44, 215, 'ZAP', tam, M.COR.coral);
    g.save(); rr(g, 90, 270, 1640, 760, 54); g.clip();
    g.fillStyle = TEMA.tela; g.fillRect(90, 270, 1640, 760);
    cabecalho(g, 90, 270, 1640, 150, contato);
    balao(g, 140, 450, '😡', { tam: 100, hora: '15:13' });
    balao(g, 140, 660, 'TO FELIZ', { tam: 84, hora: '15:13' });
    balao(g, 1690, 860, 'vô essa carinha é de bravo kkkkk', { meu: true, tam: cabe('vô essa carinha é de bravo kkkkk', 76, 1500), hora: '15:13', lida: true });
    g.restore();
    feitos.push(['B', c]);
  }
  // ---------------------------------------------------------------- C · o rosto e o "domingo é longe"
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    g.drawImage(foto, -250, -60, 1200, 1200);
    const esc = g.createLinearGradient(560, 0, 940, 0); esc.addColorStop(0, 'rgba(11,14,20,0)'); esc.addColorStop(1, 'rgba(11,14,20,1)');
    g.fillStyle = esc; g.fillRect(0, 0, 1920, 1080);
    balao(g, 1860, 250, 'vô eu ligo domingo, prometo', { meu: true, tam: cabe('vô eu ligo domingo, prometo', 90, 1130), hora: '15:13', lida: true });
    balao(g, 830, 520, 'DOMINGO E LONGE', { tam: cabe('DOMINGO E LONGE', 120, 1060), hora: '15:13' });
    feitos.push(['C', c]);
  }

  for (const [id, c] of feitos) {
    const f = path.join(OUT, `ep07_thumb_${id}_3840x2160.jpg`); fs.writeFileSync(f, c.toBuffer('image/jpeg', 90));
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
      h.fillStyle = '#fff'; h.font = '600 19px Inter'; h.textBaseline = 'middle'; h.textAlign = 'center'; h.fillText(DURACAO, W - 44, y + TH - 25); h.textAlign = 'left';
      h.save(); h.beginPath(); h.arc(42, y + TH + 46, 24, 0, Math.PI * 2); h.clip(); h.drawImage(marca, 18, y + TH + 22, 48, 48); h.restore();
      h.fillStyle = texto; h.font = '600 25px Inter, Emoji'; h.textBaseline = 'alphabetic';
      const pal = TITULOS[id].split(' '); let l = '', yy = y + TH + 42;
      for (const q of pal) { const t = l ? l + ' ' + q : q; if (h.measureText(t).width > W - 110 && l) { h.fillText(l, 84, yy); yy += 32; l = q; } else l = t; }
      h.fillText(l, 84, yy);
      h.fillStyle = sub; h.font = '400 20px Inter'; h.fillText(`ZappSong · opção ${id}`, 84, yy + 30);
    });
    fs.writeFileSync(path.join(PREV, `ep07_thumbs_feed_celular_${modo}.jpg`), p.toBuffer('image/jpeg', 88));
  }
  {
    const p = createCanvas(3 * 270 + 20, 300), h = p.getContext('2d');
    h.fillStyle = '#0f0f0f'; h.fillRect(0, 0, p.width, 150); h.fillStyle = '#ffffff'; h.fillRect(0, 150, p.width, 150);
    feitos.forEach(([, c], i) => { h.drawImage(c, 20 + i * 270, 6, 246, 138); h.drawImage(c, 20 + i * 270, 190, 168, 94); });
    fs.writeFileSync(path.join(PREV, 'ep07_thumbs_no_feed.jpg'), p.toBuffer('image/jpeg', 90));
  }
}
main();

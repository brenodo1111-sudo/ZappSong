// THUMBNAILS do ep01 "Ainda é esse número?" (v2, 25/11/2026).
//   node canal/thumbs_ep01.js  ->  canal/ep01_thumb_A|B|C_3840x2160.jpg e as prévias em canal/previa/
// v2, depois do dono achar que "não fez sentido":
//   - a tela da conversa com o cabeçalho do contato (foto, nome, status), como nas thumbnails do Biollo que funcionaram:
//     quem vê no feed entende na hora que é uma conversa com a Marina;
//   - o texto da thumbnail não repete o título (o título já diz "1 ano depois" e "ela respondeu").
// Três ideias diferentes:
//   A · a conversa  o "tá." de um ano atrás, o "feliz aniversário 🎂" lido e ela "digitando…" (sem texto de fora)
//   B · o rascunho  "ELE APAGOU" + o texto longo que ele escreveu no 1º refrão                 (fundo claro)
//   C · o rosto     a Marina e a resposta dela, "ainda é esse número." (sem texto de fora)
// Tudo existe no vídeo. Regras do Cobaia: no máximo 3 palavras fora dos balões, legível a 168×94, nada no canto
// inferior direito (a duração).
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

const { balao, chip, titulo, coral, cabecalho } = require('./desenho');

async function main() {
  const fotoM = await loadImage(path.join(RAIZ, 'referencias/personagens/rostos/M02/M02_01.png'));
  const feitos = [];
  const nova = () => { const c = createCanvas(3840, 2160), g = c.getContext('2d'); g.scale(2, 2); return [c, g]; };

  const perfilM = await loadImage(path.join(RAIZ, 'episodios/ep01/marina_perfil.jpg'));
  // ---------------------------------------------------------------- A · a conversa
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    cabecalho(g, 0, 0, 1920, 200, { nome: 'Marina', status: 'digitando…', destaque: true, foto: perfilM });
    chip(g, 960, 250, '25 DE NOVEMBRO DE 2025', 36);
    balao(g, 90, 360, 'tá.', { tam: 100, hora: '21:52' });
    chip(g, 960, 610, 'HOJE', 36);
    balao(g, 1800, 720, 'feliz aniversário 🎂', { meu: true, tam: 96, hora: '00:03', lida: true });
    feitos.push(['A', c]);
  }
  // ---------------------------------------------------------------- B · o rascunho apagado
  {
    const [c, g] = nova();
    const fd = g.createLinearGradient(0, 0, 1920, 1080); fd.addColorStop(0, '#f6f1ea'); fd.addColorStop(1, '#ece3f7'); g.fillStyle = fd; g.fillRect(0, 0, 1920, 1080);
    titulo(g, 110, 300, 'ELE', 230, '#0b0e14');
    const w = titulo(g, 600, 300, 'APAGOU', 230, M.COR.coral); void w;
    // o app: cabeçalho da Marina e o campo com o rascunho do 1º refrão e o cursor
    g.save(); rr(g, 90, 380, 1640, 520, 54); g.clip();
    g.fillStyle = TEMA.tela; g.fillRect(90, 380, 1640, 520);
    cabecalho(g, 90, 380, 1640, 160, { nome: 'Marina', status: 'online', destaque: true, foto: perfilM });
    g.fillStyle = TEMA.cabecalho; g.fillRect(90, 540, 1640, 360);
    g.fillStyle = TEMA.campo; rr(g, 130, 580, 1360, 280, 70); g.fill();
    g.fillStyle = TEMA.campoTexto; g.font = FONTE(450, 76); g.textBaseline = 'middle';
    const ls = ['marina, eu sei que faz um ano', 'e que fui eu que fui embora.', 'eu só queria'];
    ls.forEach((l, i) => g.fillText(l, 190, 638 + i * 84));
    g.fillStyle = TEMA.destaque; g.fillRect(190 + g.measureText(ls[2]).width + 8, 600 + 2 * 84, 7, 78);
    g.fillStyle = TEMA.botao; g.beginPath(); g.arc(1610, 720, 74, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(1584, 692); g.lineTo(1642, 720); g.lineTo(1584, 748); g.lineTo(1595, 720); g.closePath(); g.fill();
    g.restore();
    feitos.push(['B', c]);
  }
  // ---------------------------------------------------------------- C · o rosto e a resposta
  {
    const [c, g] = nova();
    g.fillStyle = TEMA.tela; g.fillRect(0, 0, 1920, 1080);
    g.drawImage(fotoM, -170, -60, fotoM.width * (1250 / fotoM.height), 1250);
    const esc = g.createLinearGradient(560, 0, 960, 0); esc.addColorStop(0, 'rgba(11,14,20,0)'); esc.addColorStop(1, 'rgba(11,14,20,1)');
    g.fillStyle = esc; g.fillRect(0, 0, 1920, 1080);
    balao(g, 1820, 260, 'feliz aniversário 🎂', { meu: true, tam: 62, hora: '00:03', lida: true });
    balao(g, 930, 470, 'ainda é esse número.', { tam: 76, hora: '00:04' });
    feitos.push(['C', c]);
  }

  for (const [id, c] of feitos) {
    const f = path.join(OUT, `ep01_thumb_${id}_3840x2160.jpg`); fs.writeFileSync(f, c.toBuffer('image/jpeg', 90));
    console.log(`${path.basename(f)}: ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);
  }
  // ---------------------------------------------------------------- prévias
  // feed do celular (miniatura na largura da tela, com título e duração) e os tamanhos pequenos reais
  const perfil = await loadImage(path.join(OUT, 'perfil_800x800.png'));
  const titulos = { A: 'Ainda é esse número? 🎵 1 ano depois, no aniversário dela', B: 'Ele escreveu uma música pra ex e mandou só feliz aniversário', C: 'Ele mandou feliz aniversário pra ex. Ela respondeu isso 🎵' };
  for (const [modo, fundo, texto, sub] of [['escuro', '#0f0f0f', '#f1f1f1', '#aaaaaa'], ['claro', '#ffffff', '#0f0f0f', '#606060']]) {
    const W = 720, TH = 405, IT = TH + 150, p = createCanvas(W, IT * 3), h = p.getContext('2d');
    h.fillStyle = fundo; h.fillRect(0, 0, W, p.height);
    feitos.forEach(([id, c], i) => {
      const y = i * IT;
      h.drawImage(c, 0, y, W, TH);
      h.fillStyle = 'rgba(0,0,0,0.82)'; rr(h, W - 76, y + TH - 40, 64, 30, 5); h.fill();
      h.fillStyle = '#fff'; h.font = '600 19px Inter'; h.textBaseline = 'middle'; h.textAlign = 'center'; h.fillText('3:25', W - 44, y + TH - 25); h.textAlign = 'left';
      h.save(); h.beginPath(); h.arc(42, y + TH + 46, 24, 0, Math.PI * 2); h.clip(); h.drawImage(perfil, 18, y + TH + 22, 48, 48); h.restore();
      h.fillStyle = texto; h.font = '600 25px Inter, Emoji'; h.textBaseline = 'alphabetic';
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

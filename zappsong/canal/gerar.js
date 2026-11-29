// IDENTIDADE DO CANAL ZappSong no YouTube (25/11/2026), com o logo N (o balão com a nota; v2, 25/11/2026).
//   node canal/gerar.js  ->  canal/perfil_800x800.png, banner_2560x1440.jpg, marca_dagua_300x300.png, logo_horizontal.png
//                            e as prévias em canal/previa/
// Medidas da Ajuda do YouTube: perfil 800×800 (aparece com 98 px), banner mínimo 2048×1152 com a área segura central de
// 1235×338 (é o que aparece em todos os aparelhos), marca-d'água quadrada com pelo menos 150×150 e menos de 1 MB.
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const M = require('../motor/marca');
const RAIZ = path.join(__dirname, '..');
for (const [a, n] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora'], ['NotoColorEmoji.ttf', 'Emoji']]) GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
const OUT = path.join(RAIZ, 'canal'), PREV = path.join(OUT, 'previa');
fs.mkdirSync(PREV, { recursive: true });
const salva = (c, nome, tipo = 'image/png', q) => { const f = path.join(OUT, nome); fs.writeFileSync(f, tipo === 'image/jpeg' ? c.toBuffer(tipo, q) : c.toBuffer(tipo)); return f; };
const rel = [];

// ------------------------------------------------------------------ foto de perfil: o logo sozinho, sobre a noite
{
  const c = createCanvas(800, 800), g = c.getContext('2d');
  M.fundo(g, 3.0, 0.35, { W: 800, H: 800 });
  M.logoN(g, 400, 418, 2.35);
  rel.push(['perfil_800x800.png', salva(c, 'perfil_800x800.png')]);
  // prévia nos tamanhos reais (98, 40 e 24 px), no fundo escuro e no claro
  const p = createCanvas(700, 300), h = p.getContext('2d');
  [['#0f0f0f', 0], ['#ffffff', 150]].forEach(([cor, y]) => {
    h.fillStyle = cor; h.fillRect(0, y, 700, 150);
    [[98, 80], [40, 300], [24, 460]].forEach(([d, x]) => { h.save(); h.beginPath(); h.arc(x + d / 2, y + 75, d / 2, 0, Math.PI * 2); h.clip(); h.drawImage(c, x, y + 75 - d / 2, d, d); h.restore(); });
    h.fillStyle = cor === '#ffffff' ? '#0f0f0f' : '#f1f1f1'; h.font = '600 22px Inter'; h.fillText('ZappSong', 520, y + 82);
  });
  fs.writeFileSync(path.join(PREV, 'perfil_tamanhos_reais.png'), p.toBuffer('image/png'));
}

// ------------------------------------------------------------------ banner: marca e frase na área segura do centro
{
  const W = 2560, H = 1440, c = createCanvas(W, H), g = c.getContext('2d');
  M.fundo(g, 7.0, 0.55, { W, H });
  // balões fora da área segura, só como textura (aparecem na TV e no computador)
  g.save(); g.globalAlpha = 0.16;
  [[260, 520, 360, 'esq'], [2080, 640, 300, 'dir'], [420, 900, 240, 'esq'], [1900, 380, 220, 'dir']].forEach(([x, y, w, lado]) => {
    g.fillStyle = lado === 'dir' ? M.COR.violeta : '#2a3040'; M.balao(g, x, y, w, w * 0.42, { cauda: lado }); g.fill();
  });
  g.restore();
  // área segura: 1235×338 no centro (x 662–1897, y 551–889). À esquerda a marca; à direita, uma conversa que mostra
  // o que o canal é: mensagem e música juntas (v2: o banner antigo só tinha o logo e a frase, e não dizia o que era o canal)
  M.logoN(g, 770, 724, 0.78);
  M.palavra(g, 880, 708, 100);
  g.fillStyle = '#c9cfda'; g.font = '500 36px Inter'; g.textBaseline = 'middle'; g.textAlign = 'left';
  g.fillText('Toda música vira uma conversa.', 886, 798);
  const { balao } = require('./desenho');
  balao(g, 1388, 612, 'vc ainda ouve aquela música?', { tam: 32, hora: '23:58' });
  balao(g, 1870, 712, 'toda vez', { meu: true, tam: 32, hora: '23:59', lida: true });
  rel.push(['banner_2560x1440.jpg', salva(c, 'banner_2560x1440.jpg', 'image/jpeg', 92)]);
  // prévia dos recortes: TV (tudo), computador (2560×423 no centro), celular (1546×423) e a área segura
  const p = createCanvas(1280, 720), h = p.getContext('2d');
  h.drawImage(c, 0, 0, 1280, 720);
  h.lineWidth = 3;
  [['#3fd0ff', 2560, 423, 'computador'], ['#ff5c7a', 1546, 423, 'celular'], ['#ffffff', 1235, 338, 'área segura']].forEach(([cor, w, hh, nome], i) => {
    h.strokeStyle = cor; h.strokeRect((W - w) / 4, (H - hh) / 4, w / 2, hh / 2);
    h.fillStyle = cor; h.font = '600 18px Inter'; h.fillText(nome, (W - w) / 4 + 8, (H - hh) / 4 - 8 - i * 0);
  });
  fs.writeFileSync(path.join(PREV, 'banner_recortes.png'), p.toBuffer('image/png'));
}

// ------------------------------------------------------------------ marca-d'água: o logo com fundo transparente
// v2 (25/11/2026): 600×600 (o YouTube reduz e fica mais nítido em tela de alta densidade), a pontinha inteira dentro do
// quadrado (na v1 ela saía pela borda de baixo), sem a linha entre o corpo e a pontinha e com borda branca, que separa o
// logo do fundo escuro e roxo dos vídeos.
{
  const c = createCanvas(600, 600), g = c.getContext('2d');
  M.logoN(g, 300, 268, 2.15, { limpo: true, contorno: 14 });
  rel.push(['marca_dagua_600x600.png', salva(c, 'marca_dagua_600x600.png')]);
}
// ------------------------------------------------------------------ logo horizontal (redes sociais), fundo transparente
{
  const c = createCanvas(1400, 360), g = c.getContext('2d');
  M.logoN(g, 190, 190, 1.1);
  M.palavra(g, 340, 176, 150);
  rel.push(['logo_horizontal.png', salva(c, 'logo_horizontal.png')]);
}

for (const [nome, f] of rel) console.log(`${nome}: ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);

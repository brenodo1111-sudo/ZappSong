// Pranchas da proposta de identidade (para o dono avaliar antes de virar definitiva).
//   node canal/propostas.js  ->  propostas/logo_opcoes.png, propostas/paleta_e_tipos.png
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const M = require('../motor/marca');
const RAIZ = path.join(__dirname, '..');
for (const [a, n] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora'], ['NotoColorEmoji.ttf', 'Emoji']]) GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
const OUT = path.join(RAIZ, 'propostas');
fs.mkdirSync(OUT, { recursive: true });

// ------------------------------------------------------------------ as três opções de logo
{
  const W = 2400, H = 1500, c = createCanvas(W, H), g = c.getContext('2d');
  g.fillStyle = '#0b0e14'; g.fillRect(0, 0, W, H);
  const ops = [['A', 'O balão que toca', 'uma mensagem de áudio: a conversa e a música no mesmo símbolo', M.logoA],
    ['B', 'Z de onda', 'o Z do Zapp desenhado como onda sonora em zigue-zague', M.logoB],
    ['C', 'Dois balões, uma nota', 'duas pessoas conversando e a música nascendo entre elas', M.logoC]];
  ops.forEach(([id, nome, desc, fn], i) => {
    const x = 400 + i * 800;
    g.fillStyle = '#11151d'; g.beginPath(); g.roundRect(x - 360, 80, 720, 1340, 40); g.fill();
    fn(g, x, 330, 1.25);
    M.palavra(g, x, 600, 84, { alinha: 'center' });
    g.fillStyle = '#ffffff'; g.font = '700 46px Inter'; g.textAlign = 'center'; g.fillText(`Opção ${id} · ${nome}`, x, 720);
    g.fillStyle = '#9aa3b2'; g.font = '400 30px Inter';
    const pal = desc.split(' '); let l = '', yy = 780; for (const p of pal) { if (g.measureText(l + ' ' + p).width > 600) { g.fillText(l, x, yy); yy += 42; l = p; } else l = l ? l + ' ' + p : p; } g.fillText(l, x, yy);
    // teste de tamanho: foto de perfil do YouTube (círculo) em 98, 40 e 24 px, no escuro e no claro
    [[160, '#0b0e14'], [160, '#ffffff']].forEach(([_, fundo], k) => {
      const y0 = 1000 + k * 200;
      g.fillStyle = fundo; g.beginPath(); g.roundRect(x - 320, y0, 640, 170, 24); g.fill();
      [[98, -200], [40, 0], [24, 120]].forEach(([d, dx]) => {
        const p = createCanvas(400, 400), q = p.getContext('2d');
        q.fillStyle = '#0b0e14'; q.fillRect(0, 0, 400, 400); fn(q, 200, 215, 1.25);
        g.save(); g.beginPath(); g.arc(x + dx, y0 + 85, d / 2, 0, Math.PI * 2); g.clip(); g.drawImage(p, x + dx - d / 2, y0 + 85 - d / 2, d, d); g.restore();
      });
    });
  });
  g.fillStyle = '#6f7889'; g.font = '400 26px Inter'; g.textAlign = 'center';
  g.fillText('Embaixo de cada opção: a foto de perfil nos tamanhos reais do YouTube (98, 40 e 24 px), em fundo escuro e claro.', W / 2, 1470);
  fs.writeFileSync(path.join(OUT, 'logo_opcoes.png'), c.toBuffer('image/png'));
}

// ------------------------------------------------------------------ paleta, tipos e a conversa
{
  const W = 2400, H = 1100, c = createCanvas(W, H), g = c.getContext('2d');
  M.fundo(g, 3, 0.6, { W, H });
  g.fillStyle = '#ffffff'; g.font = '700 54px Inter'; g.textAlign = 'left'; g.fillText('Paleta e tipografia do ZappSong (proposta)', 100, 120);
  const cores = [['Noite', '#07090d', 'fundo do canal e das telas'], ['Tela', '#0b0e14', 'fundo da conversa'], ['Violeta Zapp', '#6c4dff', 'balão de quem segura o celular, botões'],
    ['Coral', '#ff5c7a', 'emoção, coração, destaque da marca'], ['Ciano', '#3fd0ff', 'luz fria da madrugada (só no fundo)'], ['Balão do outro', '#1e232d', 'balão de quem recebe']];
  cores.forEach(([n, hex, uso], i) => {
    const x = 100 + (i % 3) * 740, y = 200 + Math.floor(i / 3) * 230;
    g.fillStyle = hex; g.beginPath(); g.roundRect(x, y, 170, 170, 30); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.15)'; g.lineWidth = 2; g.stroke();
    g.fillStyle = '#fff'; g.font = '600 38px Inter'; g.fillText(n, x + 200, y + 60);
    g.fillStyle = '#c3c9d4'; g.font = '400 28px Inter'; g.fillText(hex, x + 200, y + 104); g.fillText(uso, x + 200, y + 144);
  });
  g.fillStyle = '#fff'; g.font = '800 64px Sora'; g.fillText('Sora', 100, 760); g.font = '400 34px Inter'; g.fillStyle = '#c3c9d4'; g.fillText('marca, títulos e thumbnails (geométrica, forte, legível pequena)', 330, 750);
  g.fillStyle = '#fff'; g.font = '500 60px Inter'; g.fillText('Inter', 100, 880); g.font = '400 34px Inter'; g.fillStyle = '#c3c9d4'; g.fillText('a interface da conversa (feita para tela: igual a um app de verdade)', 330, 870);
  g.font = '44px Emoji'; g.fillText('😅 💔 ❤️ 🎵 🥺 😂', 100, 1000); g.font = '400 34px Inter'; g.fillText('emojis coloridos Noto (licença aberta OFL)', 560, 992);
  fs.writeFileSync(path.join(OUT, 'paleta_e_tipos.png'), c.toBuffer('image/png'));
}
console.log('propostas/logo_opcoes.png e propostas/paleta_e_tipos.png');

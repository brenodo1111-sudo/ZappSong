// CONFERÊNCIA DAS ZONAS DO APP num Short (25/11/2026).
//   node testes/conferir_zonas_short.js <ep> [--versao short_v2] [--passo 1]
// Duas conferências:
//   1. por conta: desenha cada quadro do Short SEM o fundo (só a conversa, o "tocando agora", a logo e a cartela) e conta
//      os pixels claros (algum canal > 60) fora dos limites: acima de y 340, à direita de x 930 a partir de y 1060 e
//      abaixo de y 1680. O fundo escuro da tela da conversa (#0b0e14 a #1e232d) não conta; balão, texto e botão contam.
//      --passo N: confere 1 quadro a cada N (1 = todos os quadros).
//   2. para olhar: a folha shorts/conferencia/<ep>_<versao>_zonas.jpg, um quadro a cada 3 s do mp4 entregue (mais um no
//      último segundo, com a cartela; no short_v3, em loop, mais o quadro 0 e o último quadro), com as zonas cobertas pelo app em vermelho translúcido e os limites em amarelo.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas');

const RAIZ = path.join(__dirname, '..');
const FF = path.join(RAIZ, '.tools/bin/ffmpeg');
for (const [arq, nome] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora'], ['NotoColorEmoji.ttf', 'Emoji']]) GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', arq), nome);
const args = process.argv.slice(2), ep = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };
const versao = opt('versao', 'short_v2'), passo = parseInt(opt('passo', '1'), 10);
const V = require('../motor/vertical');
const E = require(path.join(RAIZ, 'episodios', ep, 'episodio.js'));
const J = V.janela(RAIZ, ep, E);
V.configurar(E, versao);
const { W, H, ZONAS_APP: Z, LIMITES: LIM } = V;

(async () => {
  if (E.preparar) await E.preparar();
  // ---------------------------------------------------------------- 1. por conta
  const c = createCanvas(W, H), g = c.getContext('2d');
  const regioes = { topo: [0, W, 0, LIM.topo], direita: [LIM.direita, W, LIM.direitaDesde, H], base: [0, W, LIM.base, H] };
  const res = Object.fromEntries(Object.keys(regioes).map((k) => [k, { quadros: 0, pior: 0, t: null }]));
  const total = Math.round((J.ate - J.de) * E.FPS);
  for (let f = 0; f < total; f += passo) {
    const t = J.de + f / E.FPS;
    V.desenhar(g, t, E, J, { semFundo: true });
    const d = g.getImageData(0, 0, W, H).data;
    for (const [k, [x0, x1, y0, y1]] of Object.entries(regioes)) {
      let n = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = (y * W + x) * 4; if (d[i] > 60 || d[i + 1] > 60 || d[i + 2] > 60) n++; }
      if (n) { res[k].quadros++; if (n > res[k].pior) { res[k].pior = n; res[k].t = f / E.FPS; } }
    }
  }
  const linhas = [`${ep} ${versao}: ${Math.ceil(total / passo)} quadros conferidos (1 a cada ${passo})`];
  for (const [k, r] of Object.entries(res)) linhas.push(`  ${k.padEnd(8)} ${r.quadros ? `${r.quadros} quadros com conteúdo fora do limite (pior: ${r.pior} px em ${r.t.toFixed(2)} s)` : '0 quadros com conteúdo fora do limite'}`);
  console.log(linhas.join('\n'));

  // ---------------------------------------------------------------- 2. folha para olhar
  const mp4 = path.join(RAIZ, 'entregas', ep, `${ep}_${versao}.mp4`);
  if (!fs.existsSync(mp4)) { console.log(`sem ${mp4}: folha não gerada`); return; }
  const dur = J.ate - J.de, ts = [];
  for (let t = 1; t < dur - 1; t += 3) ts.push(t);
  if (J.modo === 'loop') { ts.unshift(0); ts.push(Math.round(dur * E.FPS - 1) / E.FPS); } // short_v3: o quadro 0 e o último (o loop)
  else ts.push(dur - 1.0); // a cartela inteira, antes do fade final
  const tmp = path.join(RAIZ, 'saida', ep, 'zonas'); fs.mkdirSync(tmp, { recursive: true });
  const cols = 5, lw = 360, lh = 640, rot = 44, linhasF = Math.ceil(ts.length / cols);
  const F = createCanvas(cols * lw + (cols + 1) * 12, 90 + linhasF * (lh + rot + 12)), h = F.getContext('2d');
  h.fillStyle = '#16181d'; h.fillRect(0, 0, F.width, F.height);
  h.fillStyle = '#f4f6fb'; h.font = '700 30px Inter'; h.textBaseline = 'middle';
  h.fillText(`${ep} · ${versao} · zonas cobertas pelo app do YouTube (vermelho) e limites com folga (amarelo)`, 16, 44);
  for (let i = 0; i < ts.length; i++) {
    const png = path.join(tmp, `q_${i}.png`);
    const r = spawnSync(FF, ['-v', 'error', '-y', '-ss', ts[i].toFixed(3), '-i', mp4, '-frames:v', '1', png]);
    if (r.status !== 0) throw new Error(String(r.stderr));
    const img = await loadImage(png), x = 12 + (i % cols) * (lw + 12), y = 90 + Math.floor(i / cols) * (lh + rot + 12), s = lw / W;
    h.drawImage(img, x, y, lw, lh);
    h.fillStyle = 'rgba(255,40,40,0.42)';
    for (const z of Z) h.fillRect(x + z.x0 * s, y + z.y0 * s, (z.x1 - z.x0) * s, (z.y1 - z.y0) * s);
    h.strokeStyle = 'rgba(255,214,0,0.9)'; h.lineWidth = 1.5; h.beginPath();
    h.moveTo(x, y + LIM.topo * s); h.lineTo(x + lw, y + LIM.topo * s);
    h.moveTo(x + LIM.direita * s, y + LIM.direitaDesde * s); h.lineTo(x + LIM.direita * s, y + lh);
    h.moveTo(x, y + LIM.base * s); h.lineTo(x + lw, y + LIM.base * s); h.stroke();
    h.fillStyle = '#f4f6fb'; h.font = '600 24px Inter'; h.fillText(`${ts[i].toFixed(1)} s`, x + 4, y + lh + rot / 2);
  }
  const dir = path.join(RAIZ, 'shorts', 'conferencia'); fs.mkdirSync(dir, { recursive: true });
  const out = path.join(dir, `${ep}_${versao}_zonas.jpg`);
  fs.writeFileSync(out, F.toBuffer('image/jpeg', 88));
  fs.writeFileSync(path.join(dir, `${ep}_${versao}_zonas.txt`), linhas.join('\n') + '\n');
  console.log(out);
})();

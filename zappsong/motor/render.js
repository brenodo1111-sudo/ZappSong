// Render de um episódio do ZappSong: imagem quadro a quadro + áudio -> mp4 1080p.
//   node motor/render.js <episodio> [--versao v1] [--quadros 3.2,10.5] [--escala 0.5] [--de 0 --ate 20]
//   node motor/render.js <episodio> --vertical [--versao short_v2]   Short 1080x1920 (janela em episodios/shorts.json; ver motor/vertical.js)
// O episódio (episodios/<ep>/episodio.js) exporta:
//   FPS, duracao, preparar() (async, opcional), desenhar(g, t), audio() -> caminho do wav final (música + sons da interface)
// Saídas em saida/<ep>/. Codificação herdada do Cobaia (H.264 CRF 18, AAC 320k), com -tune film (a interface tem
// gradientes e fotos; o "animation" do Cobaia é para traço chapado).
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');

const RAIZ = path.join(__dirname, '..');
const FF = path.join(RAIZ, '.tools/bin/ffmpeg');
for (const [arq, nome] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora'], ['NotoColorEmoji.ttf', 'Emoji']]) GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', arq), nome);

const args = process.argv.slice(2);
const ep = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true; };
const versao = opt('versao', 'v1'), escala = parseFloat(opt('escala', '1'));
const E = require(path.join(RAIZ, 'episodios', ep, 'episodio.js'));
const vertical = opt('vertical', false) === true;
const V = vertical ? require('./vertical') : null;
const J = vertical ? V.janela(RAIZ, ep, E) : null;
if (vertical) V.configurar(E, versao);
const saida = path.join(RAIZ, 'saida', ep);
fs.mkdirSync(saida, { recursive: true });

(async () => {
  if (E.preparar) await E.preparar();
  const W = Math.round((vertical ? V.W : 1920) * escala), H = Math.round((vertical ? V.H : 1080) * escala), c = createCanvas(W, H), g = c.getContext('2d');
  const quadro = (t) => { g.save(); g.setTransform(escala, 0, 0, escala, 0, 0); if (vertical) V.desenhar(g, t, E, J); else E.desenhar(g, t); g.restore(); };
  const qs = opt('quadros', null);
  if (qs) {
    for (const s of String(qs).split(',')) { const t = parseFloat(s); quadro(t); const f = path.join(saida, `quadro_${versao}_${t.toFixed(2)}.png`); fs.writeFileSync(f, c.toBuffer('image/png')); console.log(f); }
    return;
  }
  const wav0 = E.audio(saida);
  const de = parseFloat(opt('de', vertical ? String(J.de) : '0')), ate = parseFloat(opt('ate', vertical ? String(J.ate) : String(E.duracao)));
  if (vertical) { J.de = de; J.ate = ate; }
  const wav = vertical ? V.audio(FF, wav0, de, ate, saida, `${ep}_${versao}`) : wav0;
  const mp4 = path.join(saida, `${ep}_${versao}${escala !== 1 ? '_' + H + 'p' : ''}.mp4`);
  const ff = spawn(FF, ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(E.FPS), '-i', '-',
    ...(vertical ? [] : ['-ss', String(de)]), '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-tune', 'film', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.round((ate - de) * E.FPS), t0 = Date.now();
  for (let f = 0; f < total; f++) {
    quadro(de + f / E.FPS);
    const buf = Buffer.from(g.getImageData(0, 0, W, H).data.buffer);
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (f % (E.FPS * 10) === 0) process.stdout.write(`\r${(f / E.FPS).toFixed(0)} s / ${(total / E.FPS).toFixed(0)} s`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  console.log(`\nvídeo: ${mp4} (${((Date.now() - t0) / 1000).toFixed(0)} s de render)`);
})();

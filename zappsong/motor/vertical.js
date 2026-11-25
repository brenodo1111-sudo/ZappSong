// CORTE VERTICAL (Shorts, 1080x1920) do ZappSong. Usado por motor/render.js com --vertical.
// Reaproveita a conversa e a sincronia do episódio: só muda o layout (a coluna do celular ocupa a tela) e põe uma
// cartela "vídeo completo no canal" no fim. Não altera nada do vídeo longo: o layout vertical só é aplicado
// dentro do processo que renderiza o Short.
//   janelas: episodios/shorts.json (tempos em segundos de MÚSICA; o vídeo soma E.MUS)
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const M = require('./marca');
const { clamp, fr, rr } = require('./util');

const W = 1080, H = 1920;
// zonas seguras do Shorts: topo (~150 px) e base (~260 px) ficam com os botões e a legenda do app
const LAYOUT = { x0: 30, x1: 1050, topo: 190, base: 1500 };

function janela(raiz, ep, E) {
  const j = JSON.parse(fs.readFileSync(path.join(raiz, 'episodios/shorts.json'), 'utf-8'))[ep];
  if (!j) throw new Error(`shorts.json: sem janela para ${ep}`);
  return { ...j, de: E.MUS + j.musica_de, ate: E.MUS + j.musica_ate };
}

function configurar(E) {
  const c = E.conversa;
  if (!c) throw new Error('o episódio não exporta conversa (necessário para o corte vertical)');
  c.L = { ...c.L, ...LAYOUT }; c.L.w = c.L.x1 - c.L.x0;
}

function desenhar(g, t, E, J) {
  const e = 0.25 + 0.75 * clamp((E.energia(t) - 0.45) / 0.5);
  M.fundo(g, t, t < E.MUS || t > E.FIM_MUSICA ? 0.15 : e, { W, H });
  g.save(); g.globalAlpha = 0.9; M.logoN(g, 92, 92, 0.34); M.palavra(g, 140, 88, 40); g.restore();
  E.conversa.desenhar(g, t, { energia: e });
  const cart = fr(t, J.ate - J.cartela_s, J.ate - J.cartela_s + 0.5);
  const a = clamp(Math.min(fr(t, J.de, J.de + 0.6), 1 - fr(t, J.ate - J.cartela_s - 0.5, J.ate - J.cartela_s)));
  M.tocando(g, t, { x: 340, y: 1590, titulo: J.titulo, ini: E.MUS, dur: E.FIM_MUSICA - E.MUS, energia: e, alfa: a, barras: 19, logo: M.logoN });
  if (cart > 0) { // cartela final: leva ao vídeo completo, sem contar o desfecho
    g.save(); g.globalAlpha = cart;
    g.fillStyle = 'rgba(17,21,29,0.92)'; rr(g, 60, 1570, 960, 170, 40); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 2; g.stroke();
    M.logoN(g, 160, 1655, 0.5);
    g.fillStyle = '#f4f6fb'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    g.font = '700 46px Sora'; g.fillText('Vídeo completo no canal', 250, 1650);
    g.font = '500 32px Inter'; g.fillStyle = '#b9acff'; g.fillText('@zappsong · o final está lá', 250, 1700);
    g.restore();
  }
  const f = fr(t, J.de, J.de + 0.3); if (f < 1) { g.fillStyle = `rgba(0,0,0,${1 - f})`; g.fillRect(0, 0, W, H); }
  const o = fr(t, J.ate - 0.5, J.ate); if (o > 0) { g.fillStyle = `rgba(0,0,0,${o})`; g.fillRect(0, 0, W, H); }
}

// Áudio do Short: corta o master do episódio (som.wav), fade de entrada curto e de saída de 1,2 s, e refaz o ganho
// para −14 LUFS no próprio trecho (limitador a 192 kHz com teto −2 dBFS, como no master dos longos).
function audio(FF, wavEp, de, ate, saida, nome) {
  const dur = ate - de, fim = path.join(saida, `${nome}_audio.wav`);
  const cadeia = (G) => `afade=t=in:st=0:d=0.25,afade=t=out:st=${(dur - 1.2).toFixed(3)}:d=1.2,volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const base = ['-hide_banner', '-ss', String(de), '-t', String(dur), '-i', wavEp];
  const medir = (G) => { const r = spawnSync(FF, [...base, '-af', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', ...base.slice(1), '-af', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  console.log(`áudio do Short: ganho ${G.toFixed(2)} dB sobre o master do longo`);
  return fim;
}
module.exports = { W, H, LAYOUT, janela, configurar, desenhar, audio };

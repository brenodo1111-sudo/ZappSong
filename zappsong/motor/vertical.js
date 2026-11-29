// CORTE VERTICAL (Shorts, 1080x1920) do ZappSong. Usado por motor/render.js com --vertical.
// Reaproveita a conversa e a sincronia do episódio: só muda o layout (a coluna do celular ocupa a tela) e põe uma
// cartela "vídeo completo no canal" no fim (v1 e v2; o v3 não tem cartela e termina em loop). Não altera nada do vídeo longo: o layout vertical só é aplicado
// dentro do processo que renderiza o Short.
//   janelas: episodios/shorts.json (tempos em segundos de MÚSICA; o vídeo soma E.MUS)
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const M = require('./marca');
const { clamp, fr, rr } = require('./util');

const W = 1080, H = 1920;
// LAYOUTS por versão. Sem --versao (ou com outra versão), vale o mais novo (short_v2). O short_v1 fica aqui para o
// arquivo entregue poder ser refeito igual.
//   short_v1 (25/11/2026): zonas do app estimadas (topo ~150 px, base ~260 px). Os prints do dono mostraram que o
//            cabeçalho da conversa, as bolhas da direita e a cartela ficavam embaixo dos botões do app.
//   short_v2 (25/11/2026): medido nos prints do app do YouTube no celular (quadro 1080x1920):
//            topo   barra do app y 75–170 e a 2ª linha de botões y 195–315 (largura toda)
//            direita a coluna de botões x 950–1080, de y 1080 até o fim
//            base   avatar + @canal + "Inscrever-se" y 1700–1800, título y 1815–1875, barra de progresso y 1905–1920
//            Por isso: cabeçalho da conversa a partir de y 360; coluna inteira estreitada para x 30–944 (balões,
//            pontinha, campo e botão de enviar terminam em x ≤ 926); "tocando agora", logo e cartela entre y 1494 e
//            1660, à esquerda de x 920. A logo sai do topo (ficava embaixo da barra do app) e vai para o lado do
//            "tocando agora".
//   short_v3 (29/11/2026, ep04 em diante): o mesmo layout do v2 (as mesmas zonas do app), no MODO LOOP, tirado da
//            referência de desempenho (desempenho/shorts/REFERENCIA.md, P1 e T1):
//            - sem o escurecimento do começo: o quadro 0 já mostra a conversa inteira, acesa; o "tocando agora" e a logo
//              ficam acesos do primeiro ao último quadro;
//            - sem a cartela "Vídeo completo no canal" e sem escurecer no fim: o fim emenda com o começo (loop). O link
//              para o longo fica só no "Vídeo relacionado" do Studio;
//            - áudio com fade de entrada de 20 ms (só para não estalar) e de saída de 150 ms. A janela de
//              episodios/shorts.json tem um número inteiro de compassos, para o ritmo seguir no recomeço.
const LAYOUTS = {
  short_v1: {
    coluna: { x0: 30, x1: 1050, topo: 190, base: 1500 },
    logo: { cx: 92, cy: 92, x: 140, y: 88, comPlayer: false },
    tocando: { x: 340, y: 1590 },
    cartela: { x: 60, y: 1570, w: 960, h: 170 },
  },
  short_v2: {
    coluna: { x0: 30, x1: 944, topo: 360, base: 1430 },
    logo: { cx: 548, cy: 1592, x: 596, y: 1588, comPlayer: true },
    tocando: { x: 40, y: 1530 },
    cartela: { x: 40, y: 1494, w: 880, h: 166 },
  },
};
LAYOUTS.short_v3 = { ...LAYOUTS.short_v2, loop: true, fades: { entrada: 0.02, saida: 0.15 } };
const FADES = { entrada: 0.25, saida: 1.2 }; // v1 e v2
// zonas cobertas pelo app (short_v2), usadas na conferência (testes/conferir_zonas_short.js)
const ZONAS_APP = [
  { nome: 'topo · barra do app', x0: 0, x1: 1080, y0: 75, y1: 170 },
  { nome: 'topo · 2ª linha de botões', x0: 0, x1: 1080, y0: 195, y1: 315 },
  { nome: 'direita · botões', x0: 950, x1: 1080, y0: 1080, y1: 1920 },
  { nome: 'base · @canal e Inscrever-se', x0: 0, x1: 1080, y0: 1700, y1: 1800 },
  { nome: 'base · título', x0: 0, x1: 1080, y0: 1815, y1: 1875 },
  { nome: 'base · barra de progresso', x0: 0, x1: 1080, y0: 1905, y1: 1920 },
];
// limites com folga: nada da história fora daqui
const LIMITES = { topo: 340, direita: 930, direitaDesde: 1060, base: 1680 };
const LAYOUT = LAYOUTS.short_v2.coluna; // compatibilidade
let A = LAYOUTS.short_v2;

function janela(raiz, ep, E) {
  const j = JSON.parse(fs.readFileSync(path.join(raiz, 'episodios/shorts.json'), 'utf-8'))[ep];
  if (!j) throw new Error(`shorts.json: sem janela para ${ep}`);
  return { ...j, de: E.MUS + j.musica_de, ate: E.MUS + j.musica_ate };
}

function configurar(E, versao) {
  const c = E.conversa;
  if (!c) throw new Error('o episódio não exporta conversa (necessário para o corte vertical)');
  A = LAYOUTS[versao] || LAYOUTS.short_v2;
  c.L = { ...c.L, ...A.coluna }; c.L.w = c.L.x1 - c.L.x0;
  for (const m of [...(c.r.historico || []), ...c.r.eventos]) delete m._med; // a largura mudou: mede os balões de novo
}

function desenhar(g, t, E, J, { semFundo = false } = {}) {
  const e = 0.25 + 0.75 * clamp((E.energia(t) - 0.45) / 0.5);
  if (semFundo) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); } // conferência das zonas: só o que é da história
  else M.fundo(g, t, t < E.MUS || t > E.FIM_MUSICA ? 0.15 : e, { W, H });
  const loop = !!A.loop; // short_v3: sem cartela e sem escurecer, o player e a logo acesos do começo ao fim
  const cart = loop ? 0 : fr(t, J.ate - J.cartela_s, J.ate - J.cartela_s + 0.5);
  const a = loop ? 1 : clamp(Math.min(fr(t, J.de, J.de + 0.6), 1 - fr(t, J.ate - J.cartela_s - 0.5, J.ate - J.cartela_s)));
  const lg = A.logo;
  if (!lg.comPlayer) { g.save(); g.globalAlpha = 0.9; M.logoN(g, lg.cx, lg.cy, 0.34); M.palavra(g, lg.x, lg.y, 40); g.restore(); }
  E.conversa.desenhar(g, t, { energia: e });
  M.tocando(g, t, { x: A.tocando.x, y: A.tocando.y, titulo: J.titulo, ini: E.MUS, dur: E.FIM_MUSICA - E.MUS, energia: e, alfa: a, barras: 19, logo: M.logoN, ...(J.largura_player ? { largura: J.largura_player } : {}) });
  if (lg.comPlayer && a > 0) { g.save(); g.globalAlpha = 0.9 * a; M.logoN(g, lg.cx, lg.cy, 0.34); M.palavra(g, lg.x, lg.y, 40); g.restore(); }
  if (cart > 0) { // cartela final: leva ao vídeo completo, sem contar o desfecho
    const k = A.cartela;
    g.save(); g.globalAlpha = cart;
    g.fillStyle = 'rgba(17,21,29,0.92)'; rr(g, k.x, k.y, k.w, k.h, 40); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 2; g.stroke();
    M.logoN(g, k.x + 100, k.y + k.h / 2, 0.5);
    g.fillStyle = '#f4f6fb'; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    g.font = '700 46px Sora'; g.fillText('Vídeo completo no canal', k.x + 190, k.y + 80);
    g.font = '500 32px Inter'; g.fillStyle = '#b9acff'; g.fillText('@zappsong · o final está lá', k.x + 190, k.y + 130);
    g.restore();
  }
  if (loop) return;
  const f = fr(t, J.de, J.de + 0.3); if (f < 1) { g.fillStyle = `rgba(0,0,0,${1 - f})`; g.fillRect(0, 0, W, H); }
  const o = fr(t, J.ate - 0.5, J.ate); if (o > 0) { g.fillStyle = `rgba(0,0,0,${o})`; g.fillRect(0, 0, W, H); }
}

// Áudio do Short: corta o master do episódio (som.wav), fade de entrada curto e de saída de 1,2 s (v1 e v2; no v3,
// 20 ms e 150 ms), e refaz o ganho para −14 LUFS no próprio trecho (limitador a 192 kHz com teto −2 dBFS, como no
// master dos longos).
function audio(FF, wavEp, de, ate, saida, nome) {
  const dur = ate - de, fim = path.join(saida, `${nome}_audio.wav`), { entrada: fi, saida: fo } = A.fades || FADES;
  const cadeia = (G) => `afade=t=in:st=0:d=${fi},afade=t=out:st=${(dur - fo).toFixed(3)}:d=${fo},volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const base = ['-hide_banner', '-ss', String(de), '-t', String(dur), '-i', wavEp];
  const medir = (G) => { const r = spawnSync(FF, [...base, '-af', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', ...base.slice(1), '-af', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  console.log(`áudio do Short: ganho ${G.toFixed(2)} dB sobre o master do longo`);
  return fim;
}
module.exports = { W, H, LAYOUT, LAYOUTS, ZONAS_APP, LIMITES, janela, configurar, desenhar, audio };

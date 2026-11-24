// O CADERNO (prancheta) como sistema (22/11/2026), usado pelas páginas de todos os atos.
// 1. Linhas de verdade: toda escrita senta numa linha pautada (linha(n)) e gira junto com a folha.
// 2. Itens por dados: escrita, linhas, círculos, rabiscos, desenhos, carimbo, mini-Cobaias e funções.
// 3. Câmera que segue a caneta: chega perto do que está sendo escrito, abre para mostrar a página
//    nas revelações (carimbo, fim do gráfico) e desliza entre um ponto e outro (média no tempo).
const D = require('./desenho');
const K = require('./kit');
const { largura } = require('./letras');
const EM = require('./escrita');
// ESCRITA.mao = true liga a escrita à mão (ep02 em diante); o ep01 continua com a cortina original (aprovado)
const ESCRITA = { mao: false };
const { lerp, clamp, fr, traco, TINTA } = D;

// geometria da folha (K.prancheta em 960,560 com largura 820)
const P = { cx: 960, cy: 560, larg: 820, rot: -0.02 };
const k = P.larg / 900;
const LINHA0 = P.cy - (1200 * k) / 2 + 220 * k, PASSO = 52 * k;
const linha = (n) => LINHA0 + n * PASSO - 4; // a base da letra fica 4 px acima da linha
const MARGEM = P.cx - P.larg / 2 + 120 * k + 22; // primeira letra logo depois da margem vermelha
const DIREITA = P.cx + P.larg / 2 - 60 * k;     // última coluna útil

// ---------------------------------------------------------------- foco de um item (para a câmera)
function pontoLinha(pts, q) {
  let tot = 0; const seg = [];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
  let falta = tot * clamp(q); const out = [pts[0]];
  for (let i = 1; i < pts.length && falta > 0; i++) { const kk = Math.min(1, falta / seg[i - 1]); out.push([lerp(pts[i - 1][0], pts[i][0], kk), lerp(pts[i - 1][1], pts[i][1], kk)]); falta -= seg[i - 1]; }
  return out;
}
function foco(it, t) {
  const q = it.d ? fr(t, it.t0, it.t0 + it.d) : 1;
  switch (it.tipo) {
    case 'txt': { const w = largura(it.txt, it.tam, it.fonte || 'Kalam'); return { x: it.x + w * q, y: it.y - it.tam * 0.3, fim: { x: it.x + w / 2, y: it.y - it.tam * 0.3 } }; }
    case 'linha': { const o = pontoLinha(it.pts, q); const e = o[o.length - 1]; const a = pontoLinha(it.pts, 1); const m = a[Math.floor(a.length / 2)]; return { x: e[0], y: e[1], fim: { x: m[0], y: m[1] } }; }
    case 'circ': return { x: it.cx, y: it.cy, fim: { x: it.cx, y: it.cy } };
    case 'risca': return { x: lerp(it.x0, it.x1, q), y: lerp(it.y0, it.y1, q), fim: { x: (it.x0 + it.x1) / 2, y: (it.y0 + it.y1) / 2 } };
    case 'fig': case 'mini': case 'carimbo': return { x: it.x, y: it.y, fim: { x: it.x, y: it.y } };
    case 'fn': return it.foco ? it.foco(t) : null;
    default: return null;
  }
}
// caixa ocupada por um item já visível (para a câmera nunca cortar escrita pela metade)
function caixa(it, t) {
  if (it.caixa) return typeof it.caixa === 'function' ? it.caixa(t) : it.caixa;
  switch (it.tipo) {
    case 'txt': { const w = largura(it.txt, it.tam, it.fonte || 'Kalam'); return [it.x - 6, it.y - it.tam * 1.0, it.x + w + 6, it.y + it.tam * 0.4]; }
    case 'linha': { const xs = it.pts.map((p) => p[0]), ys = it.pts.map((p) => p[1]); return [Math.min(...xs) - 8, Math.min(...ys) - 8, Math.max(...xs) + 8, Math.max(...ys) + 8]; }
    case 'circ': return [it.cx - it.rx - 6, it.cy - it.ry - 6, it.cx + it.rx + 6, it.cy + it.ry + 6];
    case 'risca': return [Math.min(it.x0, it.x1) - 6, Math.min(it.y0, it.y1) - 40, Math.max(it.x0, it.x1) + 6, Math.max(it.y0, it.y1) + 24];
    case 'fig': return [it.x - 100, it.y - 100, it.x + 100, it.y + 100];
    default: return null; // carimbo e funções sem caixa não restringem
  }
}
function caixaVisivel(t, itens) {
  let b = null;
  for (const it of itens) {
    if (t < it.t0) continue;
    if ((it.tipo === 'fn' || it.tipo === 'carimbo') && !it.caixa) continue;
    const c = caixa(it, t); if (!c) continue;
    b = b ? [Math.min(b[0], c[0]), Math.min(b[1], c[1]), Math.max(b[2], c[2]), Math.max(b[3], c[3])] : c.slice();
  }
  return b;
}
// encaixa o enquadramento: tudo o que já está escrito fica inteiro dentro da tela (com folga)
function encaixa(a, b, cfg) {
  if (!b) return a;
  const folga = 46, zMin = cfg.zAbre ?? 1.0;
  const zFit = Math.min(1920 / (b[2] - b[0] + 2 * folga), 1080 / (b[3] - b[1] + 2 * folga));
  const z = Math.max(zMin, Math.min(a.z, zFit));
  const hw = 960 / z, hh = 540 / z;
  const fx = (lo, hi, v) => (lo > hi ? (lo + hi) / 2 : clamp(v, lo, hi));
  return { x: fx(b[2] + folga - hw, b[0] - folga + hw, a.x), y: fx(b[3] + folga - hh, b[1] - folga + hh, a.y), z };
}
// estado da câmera "crua" num instante: o item mais recente que já começou
function alvo(t, itens, cfg) {
  const a = alvoLivre(t, itens, cfg);
  // dolly lento e contínuo: a página nunca fica parada (o encaixe abaixo garante que nada é cortado)
  const v = { ...a, z: a.z * (1 + 0.012 * Math.sin(t * 0.42 + 0.7)), x: a.x + 5 * Math.sin(t * 0.31) };
  return encaixa(v, caixaVisivel(t + 0.5, itens), cfg); // antecipa: a câmera já abre para o que vai ser escrito
}
function alvoLivre(t, itens, cfg) {
  let atual = null;
  for (const it of itens) { if (it.t0 < 0 || it.semCamera) continue; if (it.t0 <= t && (!atual || it.t0 >= atual.t0)) atual = it; }
  const geral = { x: cfg.geral?.x ?? 985, y: cfg.geral?.y ?? 600, z: cfg.zLonge ?? 1.04 };
  if (!atual) return geral;
  const f = foco(atual, t); if (!f) return geral;
  const fim = atual.t0 + (atual.d || 0);
  const escrevendo = t <= fim + 0.35;
  // revelações: o carimbo (e itens marcados com abre) pedem a página inteira por um tempo
  if (atual.tipo === 'carimbo' || atual.abre) { if (t < atual.t0 + (atual.abreDur ?? 2.2)) return { ...geral, z: cfg.zAbre ?? 1.0 }; }
  // v6.1 (dono: "movimentado demais, zooms muito fortes"): a câmera chega só um pouco perto (1,2x, no máximo 1,28x)
  // e acompanha a caneta pela metade do caminho; o resto do movimento vem do deslize suave entre os pontos.
  const zP = Math.min(cfg.zMax ?? 1.28, atual.z ?? cfg.zPerto ?? 1.2);
  const segue = cfg.segue ?? 0.6;
  const perto = (q) => ({ x: lerp(geral.x, q.x, segue), y: lerp(geral.y, q.y, segue) });
  if (escrevendo) return { ...perto(f), z: zP };
  // depois de escrever: segura no último ponto e vai abrindo devagar
  const u = clamp((t - fim - 0.35) / 2.5);
  const p = perto(f.fim || f);
  return { x: lerp(p.x, geral.x, u * 0.6), y: lerp(p.y, geral.y, u * 0.6), z: lerp(zP, cfg.zMeio ?? 1.08, D.suave(u)) };
}
// câmera suavizada: média ponderada do alvo nos últimos ~1,6 s (função pura do tempo)
function camCaderno(t, itens, cfg = {}) {
  const ini = cfg.ini ?? 0;
  let sx = 0, sy = 0, sz = 0, sw = 0;
  for (let i = 0; i < 16; i++) {
    const tt = Math.max(ini, t - i * 0.1), w = Math.exp(-i * 0.14);
    const a = alvo(tt, itens, cfg);
    sx += a.x * w; sy += a.y * w; sz += a.z * w; sw += w;
  }
  let c = { cx: sx / sw, cy: sy / sw, z: sz / sw };
  // entrada do plano: começa aberto e empurra (estabelece a página)
  const e = D.suave(fr(t, ini, ini + 0.9));
  c = { cx: lerp(cfg.geral?.x ?? 985, c.cx, e), cy: lerp(cfg.geral?.y ?? 600, c.cy, e), z: lerp(cfg.zEntrada ?? 1.0, c.z, e) };
  // não deixa a câmera sair da folha
  // (se a vista for mais larga que a área permitida, centraliza em vez de prender num lado só)
  const hw = 960 / c.z, hh = 540 / c.z;
  const fx = (lo, hi, v) => (lo > hi ? (lo + hi) / 2 : clamp(v, lo, hi));
  c.cx = fx(P.cx - P.larg / 2 - 120 + hw, P.cx + P.larg / 2 + 260 - hw, c.cx);
  c.cy = fx(0 + hh, 1140 - hh, c.cy);
  c.rot = 0.006 * Math.sin(t * 0.23 + 1.3); // leve inclinação viva
  return c;
}

// câmera FIXA da página (ep02, pedido do dono: "gráficos estáveis, enquadramento mais próximo"):
// enquadra de uma vez tudo o que a página vai ter, o mais perto possível, e não se mexe.
// cfg.trocas = [{ t, caixa: [x0,y0,x1,y1] }]: reenquadramento pontual e suave (1,2 s), só quando justificado.
function enquadrar(b, folga = 56, zMax = 1.5) {
  const z = Math.min(zMax, 1920 / (b[2] - b[0] + 2 * folga), 1080 / (b[3] - b[1] + 2 * folga));
  return { cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2, z };
}
function camFixa(t, itens, cfg = {}) {
  const tudo = caixaVisivel(1e9, itens);
  let c = enquadrar(tudo, cfg.folga, cfg.zMax);
  for (const tr of cfg.trocas || []) {
    const u = D.suave(fr(t, tr.t, tr.t + (tr.d ?? 1.2)));
    if (u <= 0) continue;
    const n = enquadrar(tr.caixa, cfg.folga, cfg.zMax);
    c = { cx: lerp(c.cx, n.cx, u), cy: lerp(c.cy, n.cy, u), z: lerp(c.z, n.z, u) };
  }
  return { ...c, rot: 0 };
}

// ---------------------------------------------------------------- desenho dos itens
function desenha(g, t, itens) {
  g.save();
  g.translate(P.cx, P.cy); g.rotate(P.rot); g.translate(-P.cx, -P.cy); // tudo gira junto com a folha
  K.prancheta(g, P.cx, P.cy, P.larg, { rot: 0 });
  let ponta = null;
  for (const it of itens) {
    if (it.tipo !== 'carimbo' && it.tipo !== 'fn' && t < it.t0) continue;
    const q = it.d ? fr(t, it.t0, it.t0 + it.d) : 1;
    const marca = (p) => { if (q > 0 && q < 1 && !it.semCaneta) ponta = p; };
    if (it.tipo === 'txt') {
      g.save();
      if (it.rot) { g.translate(it.x, it.y); g.rotate(it.rot); g.translate(-it.x, -it.y); }
      if (ESCRITA.mao && it.d > 0) { // escrita à mão (motor/escrita.js): letra por letra, a caneta levanta entre palavras
        const pl = it._pl || (it._pl = EM.plano(it.txt, it.tam, it.fonte || 'Kalam', it.d, Math.round(it.t0 * 13)));
        const p = EM.desenha(g, pl, it.txt, it.x, it.y, it.tam, t - it.t0, { cor: it.cor || K.COR.caneta, fonte: it.fonte || 'Kalam' });
        g.restore();
        if (!it.rot && p && !it.semCaneta) ponta = p;
      } else {
        const p = K.escreve(g, it.txt, it.x, it.y, it.tam, q, { cor: it.cor || K.COR.caneta, fonte: it.fonte });
        g.restore();
        if (!it.rot) marca(p);
      }
    } else if (it.tipo === 'linha') {
      const out = pontoLinha(it.pts, q);
      if (out.length > 1) { g.save(); if (it.tracejada) g.setLineDash([18, 14]); traco(g, out, it.larg || 6, { seed: 2300 + Math.round(it.t0 * 7), tinta: it.cor || K.COR.caneta, tremor: 0.4 }); g.restore(); }
      marca({ x: out[out.length - 1][0], y: out[out.length - 1][1] });
    } else if (it.tipo === 'circ') {
      const pts = []; const n = 30;
      for (let i = 0; i <= n * q * 1.08; i++) { const a = -2.2 + (i / n) * Math.PI * 2; pts.push([it.cx + Math.cos(a) * it.rx * (1 + 0.03 * Math.sin(i)), it.cy + Math.sin(a) * it.ry]); }
      if (pts.length > 1) traco(g, pts, 6, { seed: 2400 + Math.round(it.t0 * 7), tinta: it.cor || K.COR.caneta, tremor: 0.5 });
      if (pts.length) marca({ x: pts[pts.length - 1][0], y: pts[pts.length - 1][1] });
    } else if (it.tipo === 'risca') {
      const pts = []; const n = it.zig ? 9 : 1;
      for (let i = 0; i <= n; i++) pts.push([lerp(it.x0, it.x1, i / n), lerp(it.y0, it.y1, i / n) + (it.zig ? (i % 2 ? -36 : 18) : 0)]);
      const qq = q * n; const out = pts.slice(0, Math.floor(qq) + 1);
      if (qq < n) { const i = Math.floor(qq), kk = qq - i; out.push([lerp(pts[i][0], pts[i + 1][0], kk), lerp(pts[i][1], pts[i + 1][1], kk)]); }
      traco(g, out, 7, { seed: 2500 + Math.round(it.t0 * 7), tinta: K.COR.vermelho, tremor: 0.5 });
      marca({ x: out[out.length - 1][0], y: out[out.length - 1][1] });
    } else if (it.tipo === 'fig') {
      it.fn(g, it.x, it.y, q, t);
      marca({ x: it.x + 50 * Math.sin(q * 9), y: it.y - 80 + 160 * q });
    } else if (it.tipo === 'carimbo') {
      K.carimbo(g, it.x, it.y, it.linhas, t - it.t0, { tam: it.tam, rot: it.rot ?? -0.12 });
    } else if (it.tipo === 'fn') {
      const p = it.fn(g, t); if (p) ponta = p;
    }
  }
  return { ponta, fim: () => g.restore() };
}

// mão do pesquisador com a caneta (a mesma do ato 1)
function luvaCaneta(g, ponta, esc = 1.15) {
  const ang = -2.45, dx = Math.cos(ang + Math.PI) * 120, dy = Math.sin(ang + Math.PI) * 120;
  const mao = { x: ponta.x + dx * esc, y: ponta.y + dy * esc };
  traco(g, [[ponta.x, ponta.y], [mao.x - dx * 0.3, mao.y - dy * 0.3]], 14, { seed: 910, tinta: TINTA });
  traco(g, [[ponta.x + 4, ponta.y + 3], [mao.x - dx * 0.3, mao.y - dy * 0.3]], 7, { seed: 911, tinta: K.COR.caneta });
  K.luva(g, mao.x, mao.y, ang + Math.PI, { pinca: 0.85, esc, seed: 920 });
}

// página inteira: folha, itens e a mão com a caneta (tudo no referencial da folha)
function pagina(g, t, itens) {
  const r = desenha(g, t, itens);
  if (r.ponta) luvaCaneta(g, r.ponta);
  r.fim();
}

module.exports = { ESCRITA, camFixa, enquadrar, caixaVisivel, P, linha, MARGEM, DIREITA, PASSO, pontoLinha, foco, camCaderno, desenha, pagina, luvaCaneta };

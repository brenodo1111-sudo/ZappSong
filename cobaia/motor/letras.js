// Fala escrita (assinatura herdada do Quase Disse): a Cobaia não fala; quando "diz" algo,
// as palavras aparecem como peças de madeira clara e caem com gravidade de verdade.
// Cada peça que bate tem um instante único (contato), usado pela imagem e pelo som.
//
//   const F = fala('TÔ ÓTIMO', { x, y, tam, t0, chao: (x) => yChao, solta: t1 })
//   F.desenha(g, t)       desenha no instante t
//   F.contatos            [{ nome, t, ch }] para o som (uma batida por letra; espaço não é peça)
const { lerp, clamp, voltaAtras, hash, TINTA } = require('./desenho');
const { createCanvas } = require('@napi-rs/canvas');

const G = 3000; // px/s², a mesma queda do Quase Disse
let MED = null;
function largura(txt, tam, f = 'Archivo') {
  if (!MED) MED = createCanvas(10, 10).getContext('2d');
  MED.font = `${tam}px ${f}`;
  return MED.measureText(txt).width;
}

// uma peça (letra solta): deitada 0 de pé .. 1 deitada (achata em perspectiva)
function peca(g, ch, x, y, tam, { r = 0, deitada = 0, alfa = 1, esc = 1, cor = '#fbf8f1' } = {}) {
  if (ch === ' ' || alfa <= 0 || esc <= 0.001) return;
  g.save(); g.globalAlpha = alfa; g.translate(x, y); g.rotate(r); g.scale(esc, esc * lerp(1, 0.42, deitada));
  g.font = `${tam}px Archivo`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.lineJoin = 'round'; g.lineWidth = tam * 0.16; g.strokeStyle = TINTA; g.strokeText(ch, 0, 0);
  g.fillStyle = cor; g.fillText(ch, 0, 0);
  g.restore();
}

// posição de cada caractere de uma linha centrada em x (base da letra em y)
function fileira(txt, x, y, tam) {
  const w = largura(txt, tam); let cx = x - w / 2; const out = [];
  for (const ch of txt) { const cw = largura(ch, tam); out.push({ ch, x: cx + cw / 2, y, w: cw }); cx += cw; }
  return out;
}

// Uma fala: aparece peça por peça (t0, com 0,045 s entre letras), fica no ar e, em "solta", cai.
// chao(x) devolve o y onde a peça daquele x para. torto: 0..1 o quanto ela gira na queda.
// tremor: o ar treme enquanto está suspensa (fala insegura). intervalo: tempo entre quedas (>= 0,11 s
// para cada batida se ouvir separada; 0 = todas juntas).
function fala(txt, { x, y, tam = 64, t0, solta = null, chao = () => y + 200, torto = 0.35, intervalo = 0.11, tremor = 0, seed = 1, ordem = 'esq', fica = true } = {}) {
  const pecas = fileira(txt, x, y, tam).map((p, i) => ({ ...p, i }));
  const reais = pecas.filter((p) => p.ch !== ' ');
  const ordemQueda = ordem === 'dir' ? [...reais].reverse() : ordem === 'aleatoria' ? [...reais].sort((a, b) => hash(a.i * 7 + seed) - hash(b.i * 7 + seed)) : reais;
  const contatos = [];
  ordemQueda.forEach((p, k) => {
    p.aparece = t0 + p.i * 0.045;
    if (solta == null) return;
    p.cai = solta + k * intervalo;
    p.yChao = chao(p.x);
    const h = Math.max(1, p.yChao - p.y);
    p.tq = Math.sqrt((2 * h) / G);
    p.bate = p.cai + p.tq;
    p.rFinal = (hash(p.i * 3.3 + seed) - 0.5) * 2 * torto;
    p.deitada = hash(p.i * 5.1 + seed) > 0.55 ? 1 : 0;
    contatos.push({ nome: `peça "${p.ch}" bate`, t: p.bate, ch: p.ch, x: p.x });
  });
  function estado(p, t) {
    if (t < p.aparece) return null;
    const ent = clamp((t - p.aparece) / 0.16);
    const esc = voltaAtras(ent);
    if (p.cai == null || t < p.cai) {
      const tr = tremor ? Math.sin(t * 40 + p.i) * tremor * 2.5 : 0;
      return { x: p.x, y: p.y + tr, r: tremor ? Math.sin(t * 33 + p.i * 2) * tremor * 0.05 : 0, esc, deitada: 0 };
    }
    const u = t - p.cai;
    if (u < p.tq) {
      const q = u / p.tq;
      return { x: p.x, y: p.y + 0.5 * G * u * u, r: p.rFinal * q * 1.4, esc: 1, deitada: 0 };
    }
    if (!fica) return null;
    const w = u - p.tq;
    // quique pequeno e assenta
    const qh = 10 * Math.exp(-w * 10) * Math.abs(Math.sin(w * 22));
    const assenta = clamp(w / 0.25);
    return { x: p.x + p.rFinal * 18 * assenta, y: p.yChao - qh, r: lerp(p.rFinal * 1.4, p.deitada ? 0 : p.rFinal, assenta), esc: 1, deitada: p.deitada * assenta };
  }
  return {
    pecas, contatos,
    desenha(g, t, opt = {}) {
      for (const p of pecas) { const e = estado(p, t); if (e) peca(g, p.ch, e.x, e.y, tam, { ...e, alfa: opt.alfa ?? 1 }); }
    },
    estado,
  };
}

module.exports = { fala, peca, fileira, largura, G };

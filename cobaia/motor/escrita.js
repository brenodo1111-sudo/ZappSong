// ESCRITA À MÃO (ep02, 23/11/2026). Substitui a "cortina" reta que andava com velocidade constante
// (ep01: o dono achou que não parecia alguém escrevendo, e o som estava alto e artificial).
//
// Um PLANO de escrita diz, para cada letra, quando a caneta começa e termina e por onde a ponta passa.
// A imagem (a letra aparecendo, a ponta e a mão) e o som (o atrito da caneta) saem do MESMO plano,
// então ficam sempre sincronizados:
//   - cada letra leva um tempo proporcional à sua largura (maiúscula pesa mais);
//   - entre palavras a caneta levanta (sem tinta, sem som) e a mão anda até a próxima palavra;
//   - a velocidade varia um pouco de palavra para palavra (mão humana);
//   - dentro da letra a ponta sobe e desce (traços), e o som segue a pressão dos traços que descem.
//   const pl = plano(txt, tam, fonte, d, seed)          // d = duração total (s)
//   desenha(g, pl, txt, x, y, tam, u, { cor, fonte })    // u = segundos desde o começo; devolve a ponta
//   pressao(pl, u)                                       // 0..1 (0 = caneta no ar) para o som
const { largura } = require('./letras');
const { clamp, lerp, hash } = require('./desenho');

const ALTAS = /[A-ZÁÉÍÓÚÂÊÔÃÕÀÇbdfhklt0-9]/, BAIXAS = /[gjpqyç]/;
function plano(txt, tam, fonte = 'Kalam', d = 1, seed = 1) {
  const letras = [];
  let x = 0, peso = 0, palavra = 0;
  const chars = [...txt];
  chars.forEach((ch, i) => {
    const w = largura(txt.slice(0, i + 1), tam, fonte) - x;
    if (ch === ' ') { letras.push({ ch, x0: x, x1: x + w, p: 0.9, ar: true }); palavra++; }
    else {
      const ritmo = 0.85 + 0.3 * hash(seed * 7.1 + palavra);           // cada palavra num ritmo
      const p = (w / tam) * (ALTAS.test(ch) ? 1.3 : 1) * ritmo + (/[.,:;!?]/.test(ch) ? 0.25 : 0);
      letras.push({ ch, x0: x, x1: x + w, p, alta: ALTAS.test(ch), baixa: BAIXAS.test(ch) });
    }
    x += w;
  });
  // a última letra é seguida de um pequeno levantar da caneta
  const tot = letras.reduce((s, l) => s + l.p, 0) || 1;
  let t = 0;
  for (const l of letras) { l.t0 = (t / tot) * d; t += l.p; l.t1 = (t / tot) * d; }
  return { letras, d, largura: x };
}
// fase dentro da letra: 2 traços por letra (desce-sobe-desce-sobe)
const fase = (l, u) => clamp((u - l.t0) / Math.max(1e-3, l.t1 - l.t0));
function pontaEm(pl, u, tam) {
  const L = pl.letras;
  if (!L.length) return { x: 0, y: 0, ar: true };
  if (u <= 0) return { x: L[0].x0, y: -tam * 0.6, ar: true };
  if (u >= pl.d) { const l = L[L.length - 1]; return { x: l.x1 + 6, y: -tam * 0.7, ar: true }; }
  const l = L.find((k) => u < k.t1) || L[L.length - 1];
  const q = fase(l, u);
  if (l.ar) return { x: lerp(l.x0, l.x1, q), y: -tam * (0.55 + 0.25 * Math.sin(Math.PI * q)), ar: true }; // levanta entre palavras
  const topo = l.alta ? 0.72 : 0.48, fundo = l.baixa ? -0.22 : 0;
  const v = 0.5 + 0.5 * Math.cos(q * Math.PI * 4);                  // 1 em cima, 0 embaixo: dois traços
  // a ponta anda para a direita aos trancos (mais devagar nos traços que descem)
  const xq = q + 0.06 * Math.sin(q * Math.PI * 4);
  return { x: lerp(l.x0, l.x1, clamp(xq)), y: -tam * lerp(fundo, topo, v), ar: false };
}
function pressao(pl, u) {
  const l = pl.letras.find((k) => u >= k.t0 && u < k.t1);
  if (!l || l.ar) return 0;
  const q = fase(l, u);
  // mais atrito quando a ponta desce (derivada negativa de y) e um pouco no resto
  return 0.35 + 0.65 * Math.max(0, Math.sin(q * Math.PI * 4));
}
function desenha(g, pl, txt, x, y, tam, u, { cor = '#1d3d8f', fonte = 'Kalam' } = {}) {
  if (u <= 0) return null;
  g.save(); g.font = `${tam}px ${fonte}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.fillStyle = cor;
  if (u >= pl.d) { g.fillText(txt, x, y); g.restore(); return null; }
  const p = pontaEm(pl, u, tam);
  // tudo o que a ponta já passou fica com tinta; a letra atual aparece até onde a ponta chegou,
  // com a borda inclinada como um traço (não uma cortina reta)
  const l = pl.letras.find((k) => u < k.t1) || pl.letras[pl.letras.length - 1];
  const feito = l.ar ? l.x0 : p.x;
  g.beginPath();
  g.moveTo(x - 12, y - tam * 1.25); g.lineTo(x + feito + tam * 0.12, y - tam * 1.25);
  g.lineTo(x + feito - tam * 0.12, y + tam * 0.45); g.lineTo(x - 12, y + tam * 0.45); g.closePath();
  g.clip();
  g.fillText(txt, x, y);
  g.restore();
  return { x: x + p.x, y: y + p.y, ar: p.ar };
}
module.exports = { plano, desenha, pressao, pontaEm };

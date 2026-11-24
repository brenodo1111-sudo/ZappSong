// Biblioteca de atuação (docs/15 do pacote, prioridade 1): expressões e gestos nomeados,
// uma linha do tempo de atuação por personagem e piscar automático.
// Substitui o "cada gesto escrito à mão dentro do episódio" do Quase Disse.
//
//   const atua = atuacao([
//     ['expr', 'confiante', t0, { dur: 0.2 }],          // troca de expressão (fica)
//     ['pose', { vira: 0.5, olhoX: 1 }, t1, { dur: 0.3 }],// valores que ficam
//     ['gesto', 'pulo', t2, { alt: 80 }],                 // movimento com antecipação, volta sozinho
//     ['reacao', t3],                                     // marca uma reação: não pisca perto dela
//   ], { base: 'neutro', seed: 7 });
//   const pose = atua(t);  // objeto de pose para motor/cobaia.js
const { clamp, lerp, suave, saida, voltaAtras, hash } = require('./desenho');

// ---------------------------------------------------------------- expressões (receitas de rosto)
const EXPR = {
  neutro: { pupila: 0.5, palpS: 0.1, palpI: 0, sobr: 0, sobrInc: 0, abre: 0, cantoE: 4, cantoD: 4, orelha: 0, olheira: 0, brilho: 0 },
  alegre: { pupila: 0.52, palpS: 0.05, palpI: 0.28, sobr: 0.35, sobrInc: 0.1, abre: 0.4, cantoE: 13, cantoD: 13, orelha: -0.1 },
  confiante: { pupila: 0.48, palpS: 0.38, palpI: 0.12, sobr: -0.1, sobrInc: -0.25, abre: 0, cantoE: 16, cantoD: 3 },
  deslumbrado: { pupila: 0.78, palpS: 0, palpI: 0, sobr: 0.7, sobrInc: 0.2, abre: 0.3, cantoE: 10, cantoD: 10, brilho: 1 },
  culpado: { pupila: 0.45, palpS: 0.28, palpI: 0.05, olhoX: -0.6, olhoY: 0.45, sobr: 0.1, sobrInc: 0.7, cantoE: -5, cantoD: -2, orelha: 0.55 },
  exausto: { pupila: 0.42, palpS: 0.56, palpI: 0.16, olheira: 1, sobr: -0.25, sobrInc: 0.25, abre: 0, cantoE: -6, cantoD: -6, orelha: 0.8 },
  assustado: { pupila: 0.26, palpS: 0, palpI: 0, sobr: 1, sobrInc: 0.4, abre: 0.75, cantoE: -4, cantoD: -4, orelha: -0.35 },
  desconfiado: { pupila: 0.45, palpS: 0.46, palpI: 0.24, olhoX: 0.7, sobr: -0.15, sobrInc: -0.55, cantoE: 0, cantoD: -4 },
  aliviado: { pupila: 0.5, palpS: 0.42, palpI: 0.1, sobr: 0.4, sobrInc: 0.35, abre: 0, cantoE: 8, cantoD: 8, orelha: 0.25 },
  determinado: { pupila: 0.46, palpS: 0.22, palpI: 0.08, sobr: -0.25, sobrInc: -0.7, abre: 0, cantoE: 5, cantoD: 5, orelha: -0.1 },
  sonolento: { pupila: 0.46, palpS: 0.74, palpI: 0.22, olheira: 0.8, sobr: -0.1, sobrInc: 0.15, cantoE: 0, cantoD: 0, orelha: 0.6 },
  dormindo: { pupila: 0.4, palpS: 1, palpI: 0, olheira: 0.8, sobr: -0.05, sobrInc: 0, abre: 0.16, cantoE: -2, cantoD: -2, orelha: 0.9 },
};
const ROSTO = ['pupila', 'palpS', 'palpI', 'sobr', 'sobrInc', 'abre', 'cantoE', 'cantoD', 'orelha', 'olheira', 'brilho', 'olhoX', 'olhoY'];
const NUM0 = { sq: 0, rot: 0, dx: 0, dy: 0, vira: 0, olhoX: 0, olhoY: 0, topete: 0, arrepio: 0, bochecha: 0.35 };

// ---------------------------------------------------------------- gestos (curvas que voltam a zero)
// Todos devolvem deslocamentos para somar à pose. u = tempo desde o início do gesto.
const GESTOS = {
  // pulo com antecipação (agacha 0,12 s), estica na subida, achata na queda e balança
  pulo(u, { alt = 90, ar = 0.42 } = {}) {
    const ag = 0.12;
    if (u < 0) return null;
    if (u < ag) { const q = suave(u / ag); return { sq: -0.17 * q, dy: 6 * q }; }
    const v = u - ag;
    if (v < ar) { const q = v / ar; return { sq: 0.15 * (1 - q * 1.6) , dy: -4 * alt * q * (1 - q), topete: -0.7 * Math.sin(Math.PI * q) }; }
    const w = v - ar;
    if (w < 0.6) { const amort = Math.exp(-w * 9); return { sq: -0.2 * amort * Math.cos(w * 26), topete: 0.6 * Math.exp(-w * 6) * Math.sin(w * 22) }; }
    return null;
  },
  // susto: estica para cima, arrepia, e assenta com mola
  susto(u, { forca = 1 } = {}) {
    if (u < 0 || u > 1.1) return null;
    const sub = Math.min(1, u / 0.07), desce = Math.exp(-Math.max(0, u - 0.07) * 5);
    return { sq: forca * 0.2 * sub * desce * Math.cos(Math.max(0, u - 0.07) * 18), dy: -forca * 40 * sub * Math.exp(-Math.max(0, u - 0.07) * 7), arrepio: forca * sub * Math.exp(-Math.max(0, u - 0.25) * 3.5), topete: -0.8 * forca * sub * desce };
  },
  // tapinha na cabeça: achata rápido e volta com mola; o topete balança
  tapinha(u) {
    if (u < 0 || u > 0.5) return null;
    const k = Math.exp(-u * 12);
    return { sq: -0.13 * k * Math.cos(u * 32), dy: 4 * k, topete: 0.7 * Math.exp(-u * 7) * Math.sin(u * 26), palpS: 0.6 * Math.exp(-u * 16) };
  },
  // negar com a cabeça: vira de um lado para o outro 3 vezes
  nega(u, { dur = 0.8, amp = 0.45 } = {}) {
    if (u < 0 || u > dur) return null;
    const env = Math.sin(Math.PI * u / dur);
    return { vira: amp * env * Math.sin(u / dur * Math.PI * 6), topete: 0.3 * env * Math.sin(u / dur * Math.PI * 6 - 0.8) };
  },
  // acenar que sim
  sim(u, { dur = 0.6 } = {}) {
    if (u < 0 || u > dur) return null;
    return { rot: 0, dy: 10 * Math.abs(Math.sin(u / dur * Math.PI * 3)) * Math.sin(Math.PI * u / dur), olhoY: 0.3 * Math.sin(u / dur * Math.PI * 3) };
  },
  // tranco de quem quase cochila em pé e acorda
  tranco(u) {
    if (u < 0 || u > 0.9) return null;
    return { rot: -0.08 * Math.exp(-u * 6) * Math.cos(u * 20), dy: -14 * Math.exp(-u * 8), topete: 0.5 * Math.exp(-u * 5) * Math.sin(u * 18) };
  },
  // balançar cochilando em pé (a cabeça pesa, o corpo vai e volta)
  cochilo(u, { dur = 3, amp = 0.09 } = {}) {
    if (u < 0 || u > dur) return null;
    const env = Math.min(1, u / 0.6) * Math.min(1, (dur - u) / 0.4);
    return { rot: amp * env * Math.sin(u * 1.7), sq: -0.03 * env, dx: 8 * env * Math.sin(u * 1.7) };
  },
  // espreguiçar: estica muito, braços para cima
  espreguica(u, { dur = 1.4 } = {}) {
    if (u < 0 || u > dur) return null;
    const q = Math.sin(Math.PI * clamp(u / dur));
    return { sq: 0.16 * q, maosAlto: q };
  },
  // tremer de frio (ep02): vibração rápida no corpo e no topete, um pouco encolhida
  tremer(u, { dur = 2, amp = 1 } = {}) {
    if (u < 0 || u > dur) return null;
    const env = Math.min(1, u / 0.2) * Math.min(1, (dur - u) / 0.25) * amp;
    return { dx: 4 * env * Math.sin(u * 70), rot: 0.02 * env * Math.sin(u * 53), sq: -0.05 * env, topete: 0.25 * env * Math.sin(u * 41), orelha: 0.3 * env };
  },
  // beber (ep02): a cabeça inclina para trás e volta; a mão vai à boca pela pose
  beber(u, { dur = 0.9 } = {}) {
    if (u < 0 || u > dur) return null;
    const q = Math.sin(Math.PI * clamp(u / dur));
    return { rot: -0.1 * q, olhoY: -0.4 * q, palpS: 0.5 * q };
  },
  // olhada rápida para a câmera (o "você viu isso?")
  olhaCamera(u, { dur = 0.9 } = {}) {
    if (u < 0 || u > dur) return null;
    const q = Math.min(1, u / 0.12) * Math.min(1, (dur - u) / 0.15);
    return { olhoX: -0.0, olhoY: 0.05, vira: 0, _olhar: q };
  },
};

// piscar: instantes semi-aleatórios (2 a 5 s), nunca dentro de uma reação
function piscadas(dur, seed, proibidos) {
  const out = []; let t = 0.8 + hash(seed) * 1.5, k = 0;
  while (t < dur) {
    if (!proibidos.some(([a, b]) => t > a && t < b)) out.push(t);
    t += 2 + hash(seed * 3.1 + ++k) * 3;
  }
  return out;
}

function atuacao(eventos, { base = 'neutro', seed = 1, dur = 600, pisca = true, respira = true } = {}) {
  const evs = eventos.map((e) => ({ tipo: e[0], v: e[1], t: e[2], o: e[3] || {} })).sort((a, b) => a.t - b.t);
  const fixos = evs.filter((e) => e.tipo === 'expr' || e.tipo === 'pose');
  const gestos = evs.filter((e) => e.tipo === 'gesto');
  const proibidos = evs.filter((e) => e.tipo === 'reacao' || e.tipo === 'gesto').map((e) => [e.tipo === 'reacao' ? e.v - 0.3 : e.t - 0.2, (e.tipo === 'reacao' ? e.v : e.t) + 0.7]);
  const pis = pisca ? piscadas(dur, seed, proibidos) : [];
  const ini = { ...NUM0, ...EXPR.neutro, ...EXPR[base] };

  return function (t, extra = {}) {
    // camadas que ficam: cada uma vai do valor atual ao alvo em "dur"
    const p = { ...ini };
    let maos = null, maoForma = null;
    for (const e of fixos) {
      if (e.t > t) break;
      const alvo = e.tipo === 'expr' ? { ...EXPR.neutro, ...EXPR[e.v], ...(e.o.mais || {}) } : e.v;
      if (e.tipo === 'expr' && !EXPR[e.v]) throw new Error(`expressão desconhecida: ${e.v}`);
      const q = (e.o.curva || suave)(clamp((t - e.t) / (e.o.dur ?? 0.18)));
      for (const [k, val] of Object.entries(alvo)) {
        if (k === 'maos') { maos = val; continue; }
        if (k === 'maoForma') { maoForma = val; continue; }
        if (k === 'contatoMao') { p.contatoMao = val; continue; }
        if (e.tipo === 'expr' && !ROSTO.includes(k)) continue;
        if (typeof val === 'number') p[k] = lerp(p[k] ?? 0, val, q);
        else if (typeof val === 'string' || val === null) p[k] = val; // ex.: gesto (nome do contato para o relatório)
      }
    }
    // gestos: somam por cima e voltam a zero sozinhos
    let maosAlto = 0;
    for (const e of gestos) {
      const fn = GESTOS[e.v];
      if (!fn) throw new Error(`gesto desconhecido: ${e.v}`);
      const d = fn(t - e.t, e.o);
      if (!d) continue;
      for (const [k, val] of Object.entries(d)) {
        if (k === 'maosAlto') maosAlto = Math.max(maosAlto, val);
        else if (k === '_olhar') { p.olhoX = lerp(p.olhoX, 0, val); p.olhoY = lerp(p.olhoY, 0.05, val); p.vira = lerp(p.vira, 0, val); }
        else p[k] = (p[k] ?? 0) + val;
      }
    }
    if (respira) p.sq += 0.012 * Math.sin((2 * Math.PI * t) / 3.4 + seed);
    for (const tp of pis) { const u = t - tp; if (u >= 0 && u < 0.14) p.palpS = Math.max(p.palpS, Math.sin(Math.PI * u / 0.14)); }
    if (maos) p.maos = maos;
    if (maoForma) p.maoForma = maoForma;
    if (maosAlto > 0) p.maos = [{ x: lerp(-150, -120, maosAlto), y: lerp(-112, -470, maosAlto) }, { x: lerp(150, 120, maosAlto), y: lerp(-112, -470, maosAlto) }];
    return Object.assign(p, extra);
  };
}

module.exports = { EXPR, GESTOS, atuacao, piscadas };

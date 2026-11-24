// Biblioteca de efeitos sonoros sintetizados (reunidos do piloto + novos do ep01).
// Todos devolvem Float32Array a 48 kHz, com pico ~0,9. Sem nenhum arquivo externo.
//   const X = require('./sfx')(S)   // S = motor/som.js
function sfx(S) {
  const { n, ruido, ruidoRosa, biquad, env, seno, soma, escala } = S;
  const norm = (z, alvo = 0.9) => { let pk = 0; for (const v of z) pk = Math.max(pk, Math.abs(v)); return escala(z, alvo / (pk || 1)); };
  const X = { norm };
  X.toc = (seed, corpoF = 620, grave = 190, dec = 0.035) => {
    const len = n(0.2);
    const corpo = env(biquad(ruido(len, seed), 'bp', corpoF, 3.5), (t) => Math.exp(-t / dec));
    const est = env(biquad(ruido(len, seed + 1), 'bp', 2400, 2), (t) => Math.exp(-t / 0.004));
    const gr = env(seno(len, (t) => grave - 300 * t), (t) => Math.exp(-t / 0.03));
    return norm(soma(escala(corpo, 5), escala(est, 1.2), escala(gr, 0.5)));
  };
  X.peca = (f, seed, abafa = 0) => {
    const len = n(0.14);
    let z = soma(env(seno(len, f), (t) => Math.exp(-t / 0.022)), escala(env(seno(len, f * 2.3), (t) => Math.exp(-t / 0.012)), 0.4),
      escala(env(biquad(ruido(len, seed), 'bp', 2200, 1.6), (t) => Math.exp(-t / 0.004)), 1.4));
    if (abafa) z = biquad(z, 'lp', 2600 - 1800 * abafa);
    return norm(z);
  };
  // baque com corpo entre 300 e 900 Hz (sem isso some no alto-falante do celular)
  X.baque = (seed, f = 160) => norm(soma(env(biquad(ruido(n(0.3), seed), 'lp', 420), (t) => Math.exp(-t / 0.05)), escala(env(seno(n(0.3), (t) => f - 90 * t), (t) => Math.exp(-t / 0.06)), 0.8), escala(env(biquad(ruido(n(0.3), seed + 1), 'bp', 600, 1.2), (t) => Math.exp(-t / 0.035)), 2.2), escala(env(biquad(ruido(n(0.3), seed + 2), 'bp', 1400, 1.5), (t) => Math.exp(-t / 0.012)), 0.8)));
  X.fofo = (seed) => biquad(X.baque(seed, 120), 'lp', 900);
  X.bonk = (seed) => norm(soma(X.toc(seed, 380, 230, 0.05), escala(env(seno(n(0.25), (t) => 330 - 120 * t), (t) => Math.exp(-t / 0.06)), 0.9)));
  X.tique = (alto, seed) => soma(escala(env(biquad(ruido(n(0.07), seed), 'hp', 2000), (t) => Math.exp(-t / 0.0015)), 0.6), escala(env(biquad(ruido(n(0.07), seed + 1), 'bp', alto ? 3600 : 2900, 14), (t) => Math.exp(-t / 0.012)), 3));
  X.folha = (seed, dur = 0.22) => norm(env(biquad(ruido(n(dur), seed), 'bp', 2600, 0.7), (t) => Math.sin(Math.PI * Math.min(1, t / dur)) ** 1.5));
  X.latex = (seed, sobe = 1) => { const len = n(0.16); return norm(soma(env(seno(len, (t) => 1700 + sobe * 1300 * t / 0.16), (t) => Math.sin(Math.PI * t / 0.16) ** 2), escala(env(biquad(ruido(len, seed), 'bp', 3200, 2), (t) => Math.sin(Math.PI * t / 0.16)), 0.5))); };
  X.fita = (seed) => norm(env(biquad(ruido(n(0.18), seed), 'bp', 3000, 0.9), (t) => (t < 0.02 ? t / 0.02 : Math.exp(-(t - 0.02) / 0.05))));
  X.clack = (seed) => norm(soma(X.toc(seed, 900, 150, 0.02), escala(env(biquad(ruido(n(0.1), seed + 2), 'hp', 3000), (t) => Math.exp(-t / 0.003)), 0.6)));
  X.risco = (dur, seed, f = 3800, chia = 0) => {
    const len = n(dur), mod = new Float32Array(len); let fase = 0;
    for (let i = 0; i < len; i++) { fase += (2 * Math.PI * (7 + 3 * Math.sin(i / 7000))) / S.SR; mod[i] = 0.3 + 0.7 * Math.max(0, Math.sin(fase)) ** 0.6; }
    let z = env(biquad(biquad(ruido(len, seed), 'bp', f, 1.2), 'hp', 1200), (t) => mod[Math.min(len - 1, n(t))] * Math.min(1, t / 0.03, (dur - t) / 0.05));
    if (chia) z = soma(z, escala(env(seno(len, (t) => 2300 + 200 * Math.sin(t * 9)), (t) => mod[Math.min(len - 1, n(t))] ** 3 * Math.min(1, t / 0.05, (dur - t) / 0.05)), 0.12 * chia));
    return z;
  };
  X.campainha = (dur, seed) => {
    const len = n(dur), y = new Float32Array(len), batida = n(1 / 22);
    const sinos = [[2350, 3470, 5120, 6890], [2510, 3690, 5440, 7210]];
    for (let k = 0, i0 = 0; i0 < len; k++, i0 += batida) {
      const parc = sinos[k % 2];
      for (let i = 0; i < n(0.09) && i0 + i < len; i++) {
        const t = i / S.SR; let v = 0;
        parc.forEach((f, j) => { v += Math.sin(2 * Math.PI * f * t + j) * Math.exp(-t / (0.05 - j * 0.008)) / (j + 1); });
        y[i0 + i] += v;
      }
    }
    return norm(env(soma(y, escala(biquad(ruido(len, seed), 'bp', 1200, 1.5), 0.15)), (t) => Math.min(1, t / 0.01) * Math.min(1, (dur - t) / 0.004)));
  };
  // uma batida só do sino (o alarme que ela desliga antes de tocar)
  X.tlin = () => { const len = n(0.9); let v = new Float32Array(len); [2350, 3470, 5120].forEach((f, j) => { const z = env(seno(len, f), (t) => Math.exp(-t / (0.35 - j * 0.08)) / (j + 1)); for (let i = 0; i < len; i++) v[i] += z[i]; }); return norm(v); };
  X.nota = (f, dur = 0.7) => { const len = n(dur); return soma(env(seno(len, f), (t) => Math.exp(-t / 0.28)), escala(env(seno(len, f * 4), (t) => Math.exp(-t / 0.05)), 0.35), escala(env(seno(len, f * 10.2), (t) => Math.exp(-t / 0.012)), 0.12)); };
  X.vinheta = () => { const y = new Float32Array(n(1.4)); [[0, 659.3], [0.13, 784], [0.26, 1046.5]].forEach(([t0, f]) => { const z = X.nota(f, 1.1); const i0 = n(t0); for (let i = 0; i < z.length && i0 + i < y.length; i++) y[i0 + i] += z[i] * (f > 1000 ? 0.8 : 1); }); return norm(y); };
  // fundo suave da tela final (v6, pedido do dono: "um silêncio mais agradável enquanto ela acena"):
  // acorde de dó maior bem grave e aberto (as notas da vinheta), batimento lento e um ar de sala por baixo.
  X.fimSuave = (dur) => {
    const len = n(dur), y = new Float32Array(len);
    [[130.81, 1], [196.0, 0.7], [261.63, 0.45], [329.63, 0.3], [392.0, 0.18]].forEach(([f, a], j) => {
      for (const det of [-0.6, 0.6]) {
        const z = seno(len, f + det);
        for (let i = 0; i < len; i++) { const t = i / S.SR; y[i] += z[i] * a * (0.75 + 0.25 * Math.sin(2 * Math.PI * (0.18 + j * 0.05) * t + j)); }
      }
    });
    const ar = biquad(biquad(ruidoRosa(len, 991), 'lp', 900), 'hp', 120);
    const fade = (t) => Math.min(1, t / 1.6) * Math.min(1, Math.max(0, (dur - t) / 2.4)) ** 1.5;
    return norm(env(soma(biquad(y, 'lp', 1400), escala(ar, 0.25)), fade));
  };
  // vinheta em tom menor (a parte que deu errado) e maior com a quarta nota (veredito / fim)
  X.vinhetaFim = () => { const y = new Float32Array(n(1.8)); [[0, 659.3], [0.13, 784], [0.26, 1046.5], [0.42, 1318.5]].forEach(([t0, f]) => { const z = X.nota(f, 1.3); const i0 = n(t0); for (let i = 0; i < z.length && i0 + i < y.length; i++) y[i0 + i] += z[i] * (f > 1000 ? 0.75 : 1); }); return norm(y); };
  X.ronco = (seed) => { const len = n(1.5); return norm(soma(escala(env(biquad(ruido(len, seed), 'bp', 500, 0.8), (t) => (t < 0.7 ? Math.sin(Math.PI * t / 0.7) : 0)), 0.8),
    escala(env(seno(len, (t) => (t < 0.8 ? 0 : 900 + 900 * Math.sin(Math.PI * Math.min(1, (t - 0.8) / 0.6) * 0.5))), (t) => (t < 0.8 ? 0 : Math.sin(Math.PI * Math.min(1, (t - 0.8) / 0.65)) ** 2)), 0.5))); };
  X.catraca = (seed) => norm(soma(env(biquad(ruido(n(0.04), seed), 'bp', 4200, 6), (t) => Math.exp(-t / 0.004)), escala(env(biquad(ruido(n(0.04), seed + 1), 'bp', 1800, 4), (t) => Math.exp(-t / 0.006)), 0.6)));
  X.carimbo = (seed) => norm(soma(X.baque(seed, 95), escala(env(biquad(ruido(n(0.25), seed + 1), 'bp', 1500, 0.8), (t) => Math.exp(-t / 0.014)), 1.6), escala(env(biquad(ruido(n(0.25), seed + 3), 'bp', 520, 2), (t) => Math.exp(-t / 0.05)), 2.4)));
  X.ar = (dur = 0.32, f0 = 500, f1 = 1900) => { const len = n(dur); return norm(env(seno(len, (t) => f0 + (f1 - f0) * (t / dur)), (t) => Math.sin(Math.PI * t / dur) ** 2)); };
  // ---- novos (ep02)
  X.rasga = (seed, dur = 0.35) => norm(env(biquad(ruido(n(dur), seed), 'bp', 3200, 0.8), (t) => Math.min(1, t / 0.02) * (0.6 + 0.4 * Math.sin(t * 90)) * Math.max(0, 1 - t / dur))); // papel rasgando
  X.amassa = (seed) => norm(env(biquad(ruido(n(0.3), seed), 'bp', 2400, 1.2), (t) => (0.4 + 0.6 * Math.abs(Math.sin(t * 55))) * Math.exp(-t / 0.12))); // papel amassado caindo
  X.vidro = (seed) => norm(soma(env(seno(n(0.35), 3150), (t) => Math.exp(-t / 0.06)), escala(env(seno(n(0.35), 4720), (t) => Math.exp(-t / 0.04)), 0.5), escala(X.toc(seed, 1400, 300, 0.01), 0.4))); // copo encostando na madeira
  X.gole = () => { const len = n(0.22); return norm(env(seno(len, (t) => 180 + 500 * t), (t) => Math.sin(Math.PI * Math.min(1, t / 0.22)) ** 2)); }; // gole d'água
  X.dentes = (dur, seed) => { const y = new Float32Array(n(dur)); for (let t = 0; t < dur; t += 0.045) { const z = X.toc(seed + Math.round(t * 100), 2600, 900, 0.006); const i0 = n(t); for (let i = 0; i < z.length && i0 + i < y.length; i++) y[i0 + i] += z[i] * 0.5; } return norm(y); }; // dentes batendo de frio
  // atrito de caneta esferográfica seguindo uma curva de pressão (0..1) no tempo: o som da escrita à mão (ep02).
  // Grão fino de papel (3-7 kHz, sem ressonância) + um corpo leve (~900 Hz) só quando a pressão é alta.
  X.atrito = (dur, pressao, seed = 1) => {
    const len = n(dur), y = new Float32Array(len);
    const fino = biquad(biquad(ruido(len, seed), 'hp', 2800), 'lp', 7500);
    const corpo = biquad(ruido(len, seed + 1), 'bp', 900, 1.2);
    let p = 0; const a = Math.exp(-1 / (S.SR * 0.006));
    for (let i = 0; i < len; i++) { p = a * p + (1 - a) * pressao(i / S.SR); const gr = 0.8 + 0.4 * Math.sin(i * 0.0021 + seed); y[i] = fino[i] * p * gr + corpo[i] * 0.35 * p * p; }
    return norm(y);
  };
  // ---- novos (ep01)
  X.interruptor = (seed) => norm(soma(X.toc(seed, 1500, 300, 0.012), escala(env(biquad(ruido(n(0.06), seed + 4), 'hp', 4000), (t) => Math.exp(-t / 0.002)), 0.8)));
  X.plop = (f = 900) => { const len = n(0.12); return norm(env(seno(len, (t) => f + 1400 * t / 0.12), (t) => Math.sin(Math.PI * Math.min(1, t / 0.12)) * Math.exp(-t / 0.05))); }; // olhos que abrem
  X.whoosh = (dur = 0.45, seed = 5, f0 = 400, f1 = 2400) => norm(env(biquad(ruidoRosa(n(dur), seed), 'bp', (t) => f0 + (f1 - f0) * Math.sin(Math.PI * t / dur), 1.2), (t) => Math.sin(Math.PI * t / dur) ** 1.6));
  X.varredura = (dur = 1.2) => { const len = n(dur); return norm(soma(env(seno(len, (t) => 220 + 60 * t), (t) => Math.min(1, t / 0.1, (dur - t) / 0.2) * 0.5), escala(env(biquad(ruido(len, 9), 'bp', (t) => 800 + 2400 * t / dur, 6), (t) => Math.min(1, t / 0.1, (dur - t) / 0.2)), 0.8))); };
  X.zumbidoRaioX = (dur) => { const len = n(dur); return norm(env(soma(escala(seno(len, 60), 0.4), escala(seno(len, 180), 0.5), escala(seno(len, 420), 0.35), escala(biquad(ruido(len, 31), 'bp', 900, 3), 0.3)), (t) => Math.min(1, t / 0.3, (dur - t) / 0.3))); };
  X.etiqueta = (seed) => norm(soma(X.fita(seed), escala(X.toc(seed + 1, 700, 160, 0.02), 0.7)));
  X.lona = (seed, dur = 0.6) => norm(env(biquad(ruido(n(dur), seed), 'bp', 1100, 0.6), (t) => Math.sin(Math.PI * t / dur) ** 0.8 * (0.6 + 0.4 * Math.sin(t * 40))));
  X.fogo = (dur, seed) => { // fogueira: chiado baixo + estalos aleatórios
    const len = n(dur), base = escala(biquad(ruidoRosa(len, seed), 'lp', 900), 0.35), r = S.rng(seed + 2);
    for (let i = 0; i < len; i += Math.floor(S.SR * (0.05 + r() * 0.35))) { const z = X.clack(seed + i % 97); const g = 0.15 + r() * 0.5; for (let k = 0; k < z.length && i + k < len; k++) base[i + k] += z[k] * g * 0.5; }
    return env(base, (t) => Math.min(1, t / 0.4, (dur - t) / 0.4));
  };
  X.lampada = () => norm(soma(X.interruptor(71), escala(env(seno(n(0.5), 120), (t) => Math.min(1, t / 0.05) * Math.exp(-t / 0.3)), 0.3))); // clique + zumbido que acende
  X.tampa = (seed) => norm(soma(X.toc(seed, 520, 140, 0.04), escala(X.toc(seed + 3, 900, 200, 0.02), 0.6)));
  X.giz = (dur, seed) => norm(env(biquad(ruido(n(dur), seed), 'bp', 2100, 2.5), (t) => (0.5 + 0.5 * Math.sin(t * 50)) * Math.min(1, t / 0.02, (dur - t) / 0.03))); // giz de cera no papel
  X.adesivo = (seed) => norm(soma(env(biquad(ruido(n(0.12), seed), 'bp', 3800, 1.5), (t) => Math.exp(-t / 0.02)), escala(X.toc(seed + 1, 800, 180, 0.015), 0.8)));
  X.espreguica = (seed, dur = 1.2) => norm(env(biquad(ruido(n(dur), seed), 'bp', 2400, 0.7), (t) => Math.sin(Math.PI * t / dur) * (0.5 + 0.5 * Math.sin(t * 9)))); // roupa e cobertor
  return X;
}
module.exports = sfx;

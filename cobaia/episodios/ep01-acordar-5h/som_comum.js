// Ambiente do laboratório no episódio inteiro (zumbido e ar), com o silêncio antes do carimbo
// e o ar mais baixo nas cenas de página. A fogueira tem o seu próprio leito no ato 4 (som_atos.js).
function som(mesa, T, S, ctx) {
  const { n, ruidoRosa, biquad, seno, soma, escala, dB } = S;
  const fr = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const len = n(T.total + 0.3);
  const hum = soma(...[120, 240, 360, 480, 600, 840].map((f, i) => escala(seno(len, f), [0.25, 0.5, 0.7, 0.55, 0.4, 0.25][i])));
  const ar = escala(biquad(ruidoRosa(len, 11), 'lp', 1400), 0.9);
  const leito = soma(escala(hum, 0.05), ar);
  const pl1 = ctx.a1.planos, pl2 = ctx.a2.planos;
  const habitat = new Set(['geral', 'cama', 'relogio', 'onze', 'empe', 'dez', 'quarto', 'acamp']);
  const plano = (t) => (t < ctx.fim1 ? pl1 : pl2).find((p) => t >= p.de && t < p.ate) || pl2[pl2.length - 1];
  const silencios = [ctx.a2.carimbo].filter(Boolean);
  const g = (t) => {
    const p = plano(t);
    let base = habitat.has(p.id) ? -34 : p.id === 'raiox' ? -44 : p.id === 'final' ? -46 : -40;
    for (const tc of silencios) if (t > tc - 0.6 && t < tc) base -= 14 * fr(t, tc - 0.6, tc - 0.4);
    return dB(base) * Math.min(1, t / 1.2) * Math.min(1, (T.total - t) / 1.0);
  };
  mesa.porLeito(leito, 0, g, () => 0, 0.1, { nome: 'ambiente do laboratório (zumbido e ar)', origem: 'laboratório', dist: 0.8, pan: 0, funcao: 'espaço' });
}
module.exports = { som };

// Som do episódio 2. Sem música. Regra do canal (22/11/2026): só som com função.
// Leitos: o ambiente do laboratório (o tempo todo, baixo) e o tique do despertador só nas cenas de quarto.
// Todo contato de M.contatos que faz barulho de verdade tem o seu som no mesmo instante.
function som(mesa, T, S, ctx) {
  const m = ctx.marcas(T), pl = (t) => ctx.planoEm(t);
  const X = require('../../motor/sfx')(S);
  const { n, ruidoRosa, biquad, seno, soma, escala, dB } = S;
  const fr = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const por = (z, t, g, info = {}) => mesa.por(z, t, { g, ...info });
  const C = {}; for (const c of m.contatos) (C[c.nome] = C[c.nome] || []).push(c.t);
  const todos = (nome) => C[nome] || [];
  const um = (nome) => todos(nome)[0];

  // ------------------------------------------------------------ ambiente do laboratório (espaço)
  {
    const len = n(T.total + 0.3);
    const hum = soma(...[120, 240, 360, 480, 600, 840].map((f, i) => escala(seno(len, f), [0.25, 0.5, 0.7, 0.55, 0.4, 0.25][i])));
    const leito = soma(escala(hum, 0.05), escala(biquad(ruidoRosa(len, 12), 'lp', 1400), 0.9));
    const g = (t) => {
      const p = pl(t);
      let base = p.id === 'hab' ? -34 : p.id === 'cama' ? -38 : p.id === 'final' ? -46 : -40;
      if (t > m.carimbo - 0.6 && t < m.carimbo) base -= 14 * fr(t, m.carimbo - 0.6, m.carimbo - 0.4); // silêncio antes do veredito
      return dB(base) * Math.min(1, t / 1.2) * Math.min(1, (T.total - t) / 1.0);
    };
    mesa.porLeito(leito, 0, g, () => 0, 0.1, { nome: 'ambiente do laboratório (zumbido e ar)', origem: 'laboratório', dist: 0.8, pan: 0, funcao: 'espaço' });
  }
  // ------------------------------------------------------------ tique do despertador: só no quarto, onde o tempo importa
  {
    let k = 0;
    for (let t = 0.2; t < m.f.percebeu; t += 1.0) {
      if (pl(t).id !== 'cama') continue;
      por(X.tique(k % 2, 500 + (k % 7)), t, -32, { pan: 0.2, dist: 0.5, nome: k++ === 0 ? 'tique do despertador (quarto)' : '', origem: 'despertador', funcao: 'tempo' });
    }
  }
  // ------------------------------------------------------------ páginas: só os traços que a gente vê sendo feitos
  for (const [run, itens] of Object.entries(m.paginas)) {
    for (const it of itens) {
      if (it.t0 < 0) continue;
      if (['txt', 'linha', 'circ', 'risca'].includes(it.tipo)) {
        if (it.tipo === 'txt' && (it.semCamera || (it.d || 0) < 0.5)) continue;
        if (it.tipo === 'linha' && it.semCamera) continue;
        const marcador = it.tipo !== 'txt';
        por(X.risco(Math.max(0.15, it.d), 700 + Math.round(it.t0 * 10), marcador ? 2600 : 3800, marcador ? 1 : 0), it.t0, it.tipo === 'risca' ? -19 : -27, { nome: `prancheta (${run}): ${it.tipo}`, origem: 'prancheta', funcao: 'ação' });
      } else if (it.tipo === 'fig') por(X.risco(it.d, 750 + Math.round(it.t0 * 10), 2600, 1), it.t0, -26, { nome: `prancheta (${run}): desenho`, origem: 'prancheta', funcao: 'ação' });
      else if (it.som === 'mini') por(X.plop(1100), it.t0, -22, { nome: 'Cobaia no gráfico aparece', origem: 'prancheta', funcao: 'gag' });
    }
  }
  // vinheta nas páginas que abrem um momento novo do experimento
  por(X.vinheta(), m.b.protocolo + 0.1, -18, { nome: 'vinheta do experimento (protocolo)', origem: 'fora de cena', funcao: 'marca do canal' });
  por(X.vinheta(), m.b.veredito + 0.1, -18, { nome: 'vinheta do experimento (resultado)', origem: 'fora de cena', funcao: 'marca do canal' });

  // ------------------------------------------------------------ 1 · a promessa
  por(X.latex(901, 1), um('a lista cai e desenrola') - 0.5, -28, { nome: 'luva (látex)', origem: 'mão do pesquisador', funcao: 'contato' });
  por(X.fita(902), um('a lista cai e desenrola'), -18, { nome: 'fita prende a lista no vidro', origem: 'vidro', funcao: 'contato' });
  por(X.folha(903, 0.5), um('a lista cai e desenrola') + 0.05, -16, { nome: 'a lista desenrola (papel)', origem: 'lista', funcao: 'gag' });
  por(X.fofo(904), um('rolo da lista bate no chão'), -12, { nome: 'rolo da lista bate no chão', origem: 'chão', funcao: 'gag' });
  // ------------------------------------------------------------ 2 · a tentativa
  for (const nome of ['etiqueta: lista do DIA 1', 'etiqueta: lista do DIA 2']) por(X.fita(910 + nome.length), um(nome), -20, { nome: nome + ' (fita)', origem: 'vidro', funcao: 'marca de tempo' });
  for (let i = 0; i < 10; i++) por(X.risco(0.08, 920 + i, 2600, 1), m.tique1 + i * 0.09, -30, i ? {} : { nome: 'dez caixinhas marcadas (marcador rápido)', origem: 'lista', funcao: 'ação' });
  for (let i = 0; i < 9; i++) por(X.risco(0.08, 940 + i, 2600, 1), m.tique2 + i * 0.1, -31, i ? {} : { nome: 'nove caixinhas', origem: 'lista', funcao: 'ação' });
  por(soma(X.clack(950), escala(X.nota(1568, 0.4), 0.3)), um('celular acende'), -22, { nome: 'celular acende', origem: 'celular', funcao: 'gag' });
  for (const t of todos('calendário arrancado')) por(X.rasga(960 + Math.round(t), 0.32), t, -14, { nome: 'calendário arrancado', origem: 'calendário', funcao: 'gag' });
  for (const t of todos('calendário arrancado (o último)')) por(X.rasga(965, 0.32), t, -15, { nome: 'calendário arrancado (o último)', origem: 'calendário', funcao: 'contato' });
  for (const t of todos('papel amassado cai na pilha')) por(X.amassa(970 + Math.round(t)), t, -20, { nome: 'papel amassado cai na pilha', origem: 'chão', funcao: 'contato' });
  for (const r of m.risca) por(X.giz(r.x1 - r.x0, 975 + Math.round(r.x0)), r.x0, -18, { nome: 'giz de cera: X no dia 1', origem: 'calendário', funcao: 'gag' });
  for (let i = 0; i < 11; i++) por(X.giz(0.08, 980 + i), um('giz: onze marcas no vidro') + 0.1 + i * 0.1, -24, i ? {} : { nome: 'onze marcas de giz no vidro', origem: 'vidro', funcao: 'gag' });
  por(X.etiqueta(985), um('calendário novo: SEGUNDA'), -18, { nome: 'calendário novo: SEGUNDA', origem: 'vidro', funcao: 'gag' });
  por(X.fita(986), um('post-it ÁGUA no vidro'), -20, { nome: 'post-it no vidro', origem: 'vidro', funcao: 'contato' });
  for (const t of todos('gole')) por(X.gole(), t, -18, { nome: 'gole d\'água', origem: 'Cobaia', funcao: 'contato' });
  // ------------------------------------------------------------ 4 · estudo
  for (const t of todos('mais um calendário (2 de 3)').concat(todos('mais um calendário (3 de 3)'))) por(X.plop(900), t, -19, { nome: 'mais um calendário aparece', origem: 'vidro', funcao: 'gag' });
  // ------------------------------------------------------------ 5 · protocolo novo
  por(X.latex(990, 1), um('copo pousa no criado-mudo') - 0.6, -28);
  por(X.vidro(991), um('copo pousa no criado-mudo'), -14, { nome: 'copo pousa no criado-mudo', origem: 'criado-mudo', funcao: 'contato' });
  // ------------------------------------------------------------ 6 · segunda tentativa: o despertador é o gatilho
  for (const [nome, a, d] of [['DIA 12', m.alarme12, 0.55], ['DIA 31', m.alarme31, 0.55], ['DIA 32', m.alarme32, 0.55], ['DIA 66', m.alarme66, 0.55]]) { // curto e abaixo da voz: é gatilho, não susto
    por(X.fita(995 + a), um(`etiqueta ${nome}`), -20, { nome: `etiqueta ${nome} (fita)`, origem: 'vidro', funcao: 'marca de tempo' });
    por(X.campainha(d, 996 + Math.round(a)), a, -23, { nome: `despertador toca (${nome})`, origem: 'despertador', funcao: 'gatilho' });
  }
  por(X.vidro(997), um('copo volta ao criado-mudo'), -16, { nome: 'copo volta ao criado-mudo', origem: 'criado-mudo', funcao: 'contato' });
  // ------------------------------------------------------------ 7 · veredito
  por(X.carimbo(998), um('carimbo MITO'), -9, { nome: 'CARIMBO do veredito (silêncio antes)', origem: 'prancheta', funcao: 'veredito' });
  // ------------------------------------------------------------ 8 · gancho e fim
  por(X.etiqueta(1001), um('etiqueta PRÓXIMO: BANHO GELADO'), -16, { nome: 'etiqueta PRÓXIMO: BANHO GELADO', origem: 'vidro', funcao: 'gancho' });
  por(X.dentes(1.4, 1002), m.treme - 0.1, -26, { nome: 'dentes batendo de frio', origem: 'Cobaia', funcao: 'gag' });
  por(X.carimbo(1003), um('carimbo pequeno: hábito automático'), -8, { nome: 'carimbo "hábito automático"', origem: 'prancheta', funcao: 'gag' });
  por(X.vinhetaFim(), m.vinhetaFim, -16, { nome: 'VINHETA final (4 notas)', origem: 'fora de cena', funcao: 'marca do canal' });
  por(X.fimSuave(m.f.final - m.b.final - 0.2), m.b.final + 0.2, -31, { nome: 'fundo suave da tela final', origem: 'fora de cena', funcao: 'emoção' });
  por(escala(X.nota(1046.5, 1.6), 0.5), m.vinhetaFim + 3.2, -34, { nome: 'eco da vinheta (uma nota)' });
  por(escala(X.nota(784, 1.6), 0.5), m.vinhetaFim + 6.4, -36);
}
module.exports = { som };

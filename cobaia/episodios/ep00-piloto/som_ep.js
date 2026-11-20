// Som do piloto. Todo som de contato cai no instante que comanda a imagem (M.contatos).
// Sem música: o tique do despertador é o "relógio" do episódio; a assinatura sonora do canal
// é a vinheta de três notas da prancheta (marimba sintetizada), que volta no veredito.
function som(mesa, T, S, ctx) {
  const m = ctx.marcas(T), pl = (t) => ctx.planoEm(Math.min(t, T.total - 0.001));
  const { n, ruido, ruidoRosa, biquad, env, seno, soma, escala, dB } = S;
  const DUR = T.total + 0.3;
  const norm = (z, alvo = 0.9) => { let pk = 0; for (const v of z) pk = Math.max(pk, Math.abs(v)); return escala(z, alvo / (pk || 1)); };
  const fr = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const habitat = (t) => ['geral', 'cama', 'relogio', 'onze', 'empe', 'dez'].includes(pl(t).id);
  const close = (t) => ['relogio'].includes(pl(t).id) || (pl(t).id === 'onze' && t > m.vaiRelogio + 0.5);

  // ------------------------------------------------------------ geradores
  const toc = (seed, corpoF = 620, grave = 190, dec = 0.035) => {
    const len = n(0.2);
    const corpo = env(biquad(ruido(len, seed), 'bp', corpoF, 3.5), (t) => Math.exp(-t / dec));
    const est = env(biquad(ruido(len, seed + 1), 'bp', 2400, 2), (t) => Math.exp(-t / 0.004));
    const gr = env(seno(len, (t) => grave - 300 * t), (t) => Math.exp(-t / 0.03));
    return norm(soma(escala(corpo, 5), escala(est, 1.2), escala(gr, 0.5)));
  };
  // peça de madeira (letra): agudo curto + ruído de estalo
  const peca = (f, seed, abafa = 0) => {
    const len = n(0.14);
    let z = soma(env(seno(len, f), (t) => Math.exp(-t / 0.022)), escala(env(seno(len, f * 2.3), (t) => Math.exp(-t / 0.012)), 0.4),
      escala(env(biquad(ruido(len, seed), 'bp', 2200, 1.6), (t) => Math.exp(-t / 0.004)), 1.4));
    if (abafa) z = biquad(z, 'lp', 2600 - 1800 * abafa);
    return norm(z);
  };
  const bonk = (seed) => norm(soma(toc(seed, 380, 230, 0.05), escala(env(seno(n(0.25), (t) => 330 - 120 * t), (t) => Math.exp(-t / 0.06)), 0.9)));
  const tique = (alto, seed) => soma(escala(env(biquad(ruido(n(0.07), seed), 'hp', 2000), (t) => Math.exp(-t / 0.0015)), 0.6), escala(env(biquad(ruido(n(0.07), seed + 1), 'bp', alto ? 3600 : 2900, 14), (t) => Math.exp(-t / 0.012)), 3));
  const folha = (seed, dur = 0.22) => norm(env(biquad(ruido(n(dur), seed), 'bp', 2600, 0.7), (t) => Math.sin(Math.PI * Math.min(1, t / dur)) ** 1.5));
  // baque com corpo entre 300 e 900 Hz: sem isso some no alto-falante do celular (lição do Quase Disse)
  const baque = (seed, f = 160) => norm(soma(env(biquad(ruido(n(0.3), seed), 'lp', 420), (t) => Math.exp(-t / 0.05)), escala(env(seno(n(0.3), (t) => f - 90 * t), (t) => Math.exp(-t / 0.06)), 0.8), escala(env(biquad(ruido(n(0.3), seed + 1), 'bp', 600, 1.2), (t) => Math.exp(-t / 0.035)), 2.2), escala(env(biquad(ruido(n(0.3), seed + 2), 'bp', 1400, 1.5), (t) => Math.exp(-t / 0.012)), 0.8)));
  const fofo = (seed) => biquad(baque(seed, 120), 'lp', 900); // cair no cobertor
  const latex = (seed, sobe = 1) => { const len = n(0.16); return norm(soma(env(seno(len, (t) => 1700 + sobe * 1300 * t / 0.16), (t) => Math.sin(Math.PI * t / 0.16) ** 2), escala(env(biquad(ruido(len, seed), 'bp', 3200, 2), (t) => Math.sin(Math.PI * t / 0.16)), 0.5))); };
  const fita = (seed) => norm(env(biquad(ruido(n(0.18), seed), 'bp', 3000, 0.9), (t) => (t < 0.02 ? t / 0.02 : Math.exp(-(t - 0.02) / 0.05))));
  const clack = (seed) => norm(soma(toc(seed, 900, 150, 0.02), escala(env(biquad(ruido(n(0.1), seed + 2), 'hp', 3000), (t) => Math.exp(-t / 0.003)), 0.6)));
  // risco de caneta / marcador: ruído agudo modulado pelos traços
  const risco = (dur, seed, f = 3800, chia = 0) => {
    const len = n(dur), mod = new Float32Array(len); let fase = 0;
    for (let i = 0; i < len; i++) { fase += (2 * Math.PI * (7 + 3 * Math.sin(i / 7000))) / S.SR; mod[i] = 0.3 + 0.7 * Math.max(0, Math.sin(fase)) ** 0.6; }
    let z = env(biquad(biquad(ruido(len, seed), 'bp', f, 1.2), 'hp', 1200), (t) => mod[Math.min(len - 1, n(t))] * Math.min(1, t / 0.03, (dur - t) / 0.05));
    if (chia) z = soma(z, escala(env(seno(len, (t) => 2300 + 200 * Math.sin(t * 9)), (t) => mod[Math.min(len - 1, n(t))] ** 3 * Math.min(1, t / 0.05, (dur - t) / 0.05)), 0.12 * chia));
    return z;
  };
  // campainha de dois sinos: martelo a 22 Hz alternando os sinos (parciais inarmônicas)
  const campainha = (dur, seed) => {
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
    const mec = escala(env(biquad(ruido(len, seed), 'bp', 1200, 1.5), () => 1), 0.15);
    return norm(env(soma(y, mec), (t) => Math.min(1, t / 0.01) * Math.min(1, (dur - t) / 0.004)));
  };
  const nota = (f, dur = 0.7) => { const len = n(dur); return soma(env(seno(len, f), (t) => Math.exp(-t / 0.28)), escala(env(seno(len, f * 4), (t) => Math.exp(-t / 0.05)), 0.35), escala(env(seno(len, f * 10.2), (t) => Math.exp(-t / 0.012)), 0.12)); };
  const vinheta = () => { const y = new Float32Array(n(1.4)); [[0, 659.3], [0.13, 784], [0.26, 1046.5]].forEach(([t0, f]) => { const z = nota(f, 1.1); const i0 = n(t0); for (let i = 0; i < z.length && i0 + i < y.length; i++) y[i0 + i] += z[i] * (f > 1000 ? 0.8 : 1); }); return norm(y); };
  const ronco = (seed) => { const len = n(1.5); return norm(soma(escala(env(biquad(ruido(len, seed), 'bp', 500, 0.8), (t) => (t < 0.7 ? Math.sin(Math.PI * t / 0.7) : 0)), 0.8),
    escala(env(seno(len, (t) => (t < 0.8 ? 0 : 900 + 900 * Math.sin(Math.PI * Math.min(1, (t - 0.8) / 0.6) * 0.5))), (t) => (t < 0.8 ? 0 : Math.sin(Math.PI * Math.min(1, (t - 0.8) / 0.65)) ** 2)), 0.5))); };
  const catraca = (seed) => norm(soma(env(biquad(ruido(n(0.04), seed), 'bp', 4200, 6), (t) => Math.exp(-t / 0.004)), escala(env(biquad(ruido(n(0.04), seed + 1), 'bp', 1800, 4), (t) => Math.exp(-t / 0.006)), 0.6)));
  const carimbo = (seed) => norm(soma(baque(seed, 95), escala(env(biquad(ruido(n(0.25), seed + 1), 'bp', 1500, 0.8), (t) => Math.exp(-t / 0.014)), 1.6), escala(env(biquad(ruido(n(0.25), seed + 3), 'bp', 520, 2), (t) => Math.exp(-t / 0.05)), 2.4)));
  const assobioPulo = () => { const len = n(0.32); return norm(env(seno(len, (t) => 500 + 1400 * (t / 0.32)), (t) => Math.sin(Math.PI * t / 0.32) ** 2)); };

  // ------------------------------------------------------------ ambiente
  {
    const len = n(DUR);
    const hum = soma(...[120, 240, 360, 480, 600, 840].map((f, i) => escala(seno(len, f), [0.25, 0.5, 0.7, 0.55, 0.4, 0.25][i])));
    const ar = escala(biquad(ruidoRosa(len, 11), 'lp', 1400), 0.9);
    const leito = soma(escala(hum, 0.05), ar);
    const g = (t) => {
      const base = habitat(t) ? -34 : -40;
      const antesCarimbo = t > m.carimbo - 0.55 && t < m.carimbo ? -14 * fr(t, m.carimbo - 0.55, m.carimbo - 0.35) : 0; // silêncio antes do veredito
      return dB(base + antesCarimbo) * Math.min(1, t / 1.2);
    };
    mesa.porLeito(leito, 0, g, () => 0, 0.1, { nome: 'ambiente do laboratório (zumbido e ar)', origem: 'laboratório', dist: 0.8, pan: 0, funcao: 'espaço' });
  }

  // ------------------------------------------------------------ tique do despertador
  {
    const tiques = [];
    let t = 0.3;
    while (t < T.total) {
      let passo = 1.0;
      const rapido = (t > m.b.leitura + 0.5 && t < m.fecha) || (t > m.corre0 && t < m.corre1) || (t > m.gira0 && t < m.gira1);
      if (rapido) passo = 0.09;
      const tocando = (t >= m.alarme1 && t < m.b.protocolo) || (t >= m.alarme3 && t < m.desliga3) || (t >= m.b.dia7 && t < m.desliga7);
      if (habitat(t) && !tocando) tiques.push(t);
      t += passo;
    }
    tiques.forEach((tt, i) => mesa.por(tique(i % 2, 300 + (i % 7)), tt, { g: close(tt) ? -15 : -31, pan: close(tt) ? 0 : -0.1, dist: close(tt) ? 0.05 : 0.5, nome: i === 0 ? 'tique do despertador (a cada 1 s; rápido quando o tempo corre)' : '', origem: 'despertador no criado-mudo', funcao: 'tempo' }));
    for (let tt = m.gira0; tt < m.gira1; tt += 0.06) mesa.por(catraca(500 + Math.round(tt * 100)), tt, { g: -20, pan: 0.1 });
  }

  // ------------------------------------------------------------ eventos
  const C = {};
  for (const c of m.contatos) (C[c.nome] = C[c.nome] || []).push(c);
  const um = (nome) => C[nome][0].t;
  mesa.por(latex(41, 1), m.solta - 0.04, { g: -27, pan: 0.15, nome: 'luva solta o livro (látex)', origem: 'mão do pesquisador', funcao: 'personagem' });
  mesa.por(fofo(42), um('livro cai no cobertor'), { g: -11, pan: 0.1, nome: 'livro cai no cobertor', origem: 'cama', funcao: 'contato' });
  for (const [i, c] of C['folha vira'].entries()) mesa.por(folha(60 + i), c.t, { g: -24 - Math.min(6, i * 0.5), pan: -0.05, dist: 0.2, nome: i === 0 ? 'folhas virando (cada vez mais rápido)' : '', origem: 'livro', funcao: 'tempo' });
  mesa.por(soma(baque(70, 200), escala(folha(71, 0.08), 1.2)), um('livro fecha'), { g: -14, nome: 'livro fecha', origem: 'livro', funcao: 'contato' });
  mesa.por(tique(1, 80), um('ponteiro 4:59'), { g: -10, nome: 'ponteiro pula para 4:59', origem: 'despertador', funcao: 'suspense' });
  // alarmes
  const tocar = (ini, fim, g, nome) => mesa.por(campainha(fim - ini, 90 + Math.round(ini)), ini, { g, pan: -0.05, nome, origem: 'despertador', funcao: 'gag' });
  tocar(m.alarme1, m.b.protocolo, -4, 'ALARME (corte seco no corte de plano)');
  tocar(m.alarme3, m.desliga3, -9, 'alarme do dia 3');
  tocar(m.b.dia7, m.desliga7, -11, 'alarme do dia 7 (ele não acorda)');
  for (const c of C['luva aperta o alarme']) mesa.por(clack(110 + Math.round(c.t)), c.t, { g: -10, nome: 'luva aperta o botão do alarme', origem: 'despertador', funcao: 'contato' });
  mesa.por(baque(120, 140), um('livro bate no chão'), { g: -12, pan: 0.2, nome: 'livro bate na maravalha', origem: 'chão', funcao: 'contato' });
  mesa.por(assobioPulo(), m.pula + 0.02, { g: -24, nome: 'susto: ar', origem: 'Cobaia', funcao: 'gag' });
  // prancheta
  mesa.por(vinheta(), m.b.protocolo + 0.1, { g: -12, nome: 'VINHETA do experimento (3 notas)', origem: 'fora de cena', funcao: 'marca do canal' });
  mesa.por(risco(1.3, 130), m.escreve1, { g: -24, nome: 'caneta escreve o título', origem: 'prancheta', funcao: 'ação' });
  mesa.por(risco(2.0, 131), m.escreve2, { g: -25, nome: 'caneta escreve o protocolo', origem: 'prancheta', funcao: 'ação' });
  mesa.por(risco(1.0, 132), m.escreve2 + 1.6, { g: -25 });
  // etiquetas, pulo
  for (const c of [...C['etiqueta DIA 1'], ...C['etiqueta DIA 3'], ...C['etiqueta DIA 7']]) mesa.por(fita(140 + Math.round(c.t)), c.t, { g: -17, pan: -0.6, nome: 'etiqueta presa no vidro (fita)', origem: 'vidro', funcao: 'marca de tempo' });
  mesa.por(assobioPulo(), m.pulo1 + 0.12, { g: -26 });
  mesa.por(baque(150, 120), um('pulo: pés no chão'), { g: -13, nome: 'pulo: pés na maravalha', origem: 'Cobaia', funcao: 'contato' });
  // letras: a madeira no chão de maravalha, no cobertor e na cabeça
  for (const c of m.contatos.filter((c) => c.nome.startsWith('peça'))) {
    const cab = c.cabeca, noCobertor = c.x > 390 && c.x < 712 && c.t < m.b.dia7;
    const z = cab ? bonk(200 + Math.round(c.t * 10)) : peca(1500 + ((c.x * 7) % 400), 210 + Math.round(c.t * 10), noCobertor ? 0.85 : 0.35);
    mesa.por(z, c.t, { g: cab ? -14 : noCobertor ? -22 : -18, pan: (c.x - 960) / 1400, nome: `letra ${c.nome.slice(5)}${cab ? ' (na cabeça)' : noCobertor ? ' (no cobertor)' : ''}`, origem: 'fala escrita', funcao: 'contato' });
  }
  mesa.por(peca(1460, 260, 0.35), um('o "O" escorrega e bate no chão'), { g: -12, pan: 0.25, nome: 'o "O" cai da cabeça', origem: 'fala escrita', funcao: 'gag' });
  mesa.por(ronco(270), m.ronco7, { g: -19, pan: 0.2, nome: 'ronco (assobio)', origem: 'Cobaia', funcao: 'gag' });
  mesa.por(ronco(271), m.ronco, { g: -17, pan: 0.15, nome: 'ronco (assobio)', origem: 'Cobaia', funcao: 'gag' });
  // gráfico: marcador
  for (const [t0, d, nome] of [[m.titEst, 1.6, 'caneta: título do estudo'], [m.adultos, 0.9, ''], [m.titEst + 1.7, 0.9, 'marcador: eixos'], [m.l8h, 0.9, 'marcador: linha das 8 h'], [m.l6h, m.lDuas - 0.1 - m.l6h, 'marcador: linha das 6 h'], [m.lDuas, 0.9, ''], [m.lSentiam, 1.4, 'marcador: como eles se sentiam']])
    mesa.por(risco(d, 300 + Math.round(t0), nome.startsWith('marcador') ? 2600 : 3800, nome.startsWith('marcador') ? 1 : 0), t0, { g: -26, nome, origem: 'prancheta', funcao: 'ação' });
  // relógio na luva, carimbo
  mesa.por(soma(clack(320), latex(321, -1)), um('luva pega o relógio'), { g: -16, nome: 'luva pega o relógio', origem: 'mão do pesquisador', funcao: 'contato' });
  mesa.por(clack(330), um('ponteiros param nas 22:00'), { g: -9, nome: 'ponteiros travam nas 22:00', origem: 'despertador', funcao: 'virada' });
  mesa.por(assobioPulo(), m.choque, { g: -22, nome: 'susto: ar', origem: 'Cobaia', funcao: 'reação' });
  mesa.por(carimbo(340), um('carimbo'), { g: -1, nome: 'CARIMBO do veredito (silêncio antes)', origem: 'prancheta', funcao: 'veredito' });
  mesa.por(vinheta(), um('carimbo') + 1.2, { g: -14, nome: 'vinheta do experimento (fecha)', origem: 'fora de cena', funcao: 'marca do canal' });
}
module.exports = { som };

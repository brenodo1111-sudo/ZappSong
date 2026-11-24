// Som do episódio 2 (v2, 24/11/2026). Sem música. Regra do canal: só som com função.
// Camadas, da mais baixa para a mais alta:
//   1. espaço: o ar do laboratório (sempre), o tique do despertador (só no quarto, onde o tempo importa);
//   2. detalhe: caneta no papel, giz, papel, toalha (baixos: são textura, não evento);
//   3. ação: rasgar, amassar, copo, gole, plop, fita (o que a piada ou a história precisam ouvir);
//   4. marca: vinheta, carimbo, despertador.
// Tudo que soa por baixo da voz é abaixado sozinho (duck, 4 dB) para nunca competir com a narração;
// o ar do laboratório também abaixa 4 dB enquanto ela fala. Um contato = um instante (imagem e som).
const EM = require('../../motor/escrita');
function som(mesa, T, S, ctx) {
  const m = ctx.marcas(T), pl = (t) => ctx.planoEm(t);
  const X = require('../../motor/sfx')(S);
  const { n, ruidoRosa, biquad, seno, soma, escala, dB, env, ruido } = S;
  const fr = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const C = {}; for (const c of m.contatos) (C[c.nome] = C[c.nome] || []).push(c.t);
  const todos = (nome) => C[nome] || [];
  const um = (nome) => todos(nome)[0];
  // voz ativa (0..1): entra 0,12 s antes da fala e sai 0,25 s depois
  const falas = Object.values(T.falas).map((f) => [f.ini, f.fim]);
  const va = (t) => { let v = 0; for (const [a, b] of falas) v = Math.max(v, Math.min(fr(t, a - 0.12, a), 1 - fr(t, b, b + 0.25))); return v; };
  const por = (z, t, g, info = {}) => { const d = info.destaque ? 0 : (info.duck ?? 4) * va(t); mesa.por(z, t, { g: g - d, ...info }); };

  // ------------------------------------------------------------ 1 · espaço
  {
    const len = n(T.total + 0.3);
    const hum = soma(...[120, 240, 360, 480, 600, 840].map((f, i) => escala(seno(len, f), [0.25, 0.5, 0.7, 0.55, 0.4, 0.25][i])));
    const leito = soma(escala(hum, 0.05), escala(biquad(ruidoRosa(len, 12), 'lp', 1400), 0.9));
    const g = (t) => {
      const p = pl(t);
      let base = p.id === 'hab' ? -35 : p.id === 'cama' ? -39 : p.id === 'final' ? -46 : -41;
      if (t > m.carimbo - 0.6 && t < m.carimbo) base -= 14 * fr(t, m.carimbo - 0.6, m.carimbo - 0.4); // silêncio antes do veredito
      base -= 4 * va(t);
      return dB(base) * Math.min(1, t / 1.2) * Math.min(1, (T.total - t) / 1.0);
    };
    mesa.porLeito(leito, 0, g, () => 0, 0.1, { nome: 'ar do laboratório (abaixa 4 dB quando ela fala)', origem: 'laboratório', dist: 0.8, pan: 0, funcao: 'espaço' });
    let k = 0;
    for (let t = 0.2; t < m.f.percebeu; t += 1.0) {
      if (pl(t).id !== 'cama') continue;
      por(X.tique(k % 2, 500 + (k % 7)), t, -33, { pan: 0.25, dist: 0.5, nome: k++ === 0 ? 'tique do despertador (só no quarto)' : '', origem: 'despertador', funcao: 'tempo', duck: 3 });
    }
  }
  // ------------------------------------------------------------ 2 · páginas: a caneta no papel segue o mesmo plano da letra
  const atrito = (dur, fn, seed) => biquad(X.atrito(dur, fn, seed), 'pico', 6000, 0.7, -4);
  for (const [run, itens] of Object.entries(m.paginas)) {
    for (const it of itens) {
      if (it.t0 < 0) continue;
      if (it.tipo === 'txt' && it.d > 0) {
        const pl2 = it._pl || (it._pl = EM.plano(it.txt, it.tam, it.fonte || 'Kalam', it.d, Math.round(it.t0 * 13)));
        por(atrito(it.d + 0.05, (u) => EM.pressao(pl2, u), 700 + Math.round(it.t0 * 10)), it.t0, it.semCamera ? -35 : -31, { nome: `caneta escreve (${run})`, origem: 'prancheta', funcao: 'detalhe' });
      } else if (it.tipo === 'linha' || it.tipo === 'circ') {
        const d = Math.max(0.12, it.d), curto = d < 0.3; // ✓ e traços curtos: um risco só; linhas longas: marcador contínuo
        por(atrito(d, (u) => (curto ? 1 : 0.75 + 0.25 * Math.sin(u * 23)), 760 + Math.round(it.t0 * 10)), it.t0, curto ? -32 : -35, { nome: `marcador (${run}): ${it.tipo}`, origem: 'prancheta', funcao: 'detalhe' });
      } else if (it.tipo === 'risca') {
        por(atrito(it.d, (u) => 0.6 + 0.4 * Math.abs(Math.sin(u * 40)), 780 + Math.round(it.t0 * 10)), it.t0, -27, { nome: `risca forte (${run})`, origem: 'prancheta', funcao: 'ação' });
      } else if (it.tipo === 'fig') {
        por(atrito(it.d, () => 0.8, 790 + Math.round(it.t0 * 10)), it.t0, -35, { nome: `desenho (${run})`, origem: 'prancheta', funcao: 'detalhe' });
      } else if (it.som === 'pessoas') { // 96 bolinhas aparecendo: um chuvisco de toquinhos de caneta
        for (let i = 0; i < 24; i++) por(X.toc(1200 + i, 2600 + 40 * (i % 5), 700, 0.004), it.t0 + (i / 24) * it.d, -35, i ? {} : { nome: '96 pessoas aparecem (toquinhos)', origem: 'prancheta', funcao: 'detalhe' });
      } else if (it.som === 'mini') por(X.plop(1000 + 120 * (Math.round(it.t0) % 3)), it.t0, -30, { nome: 'Cobaia/ponto no gráfico aparece', origem: 'prancheta', funcao: 'gag' });
    }
  }
  // a folha entra no quadro: um toque de papel na prancheta (só nas páginas sem vinheta)
  for (const b of ['pergunta', 'londres', 'todo', 'revisao', 'inscreve']) por(X.folha(810 + b.length, 0.18), m.b[b] + 0.02, -31, { nome: 'folha na prancheta (troca de página)', origem: 'prancheta', funcao: 'transição' });
  por(X.vinheta(), m.b.protocolo + 0.1, -18, { nome: 'vinheta do experimento (protocolo)', origem: 'fora de cena', funcao: 'marca do canal', destaque: true });
  por(X.vinheta(), m.b.veredito + 0.1, -18, { nome: 'vinheta do experimento (resultado)', origem: 'fora de cena', funcao: 'marca do canal', destaque: true });

  // ------------------------------------------------------------ 3 · a promessa
  por(X.latex(901, 1), um('a lista cai e desenrola') - 0.55, -36, { nome: 'luva (látex)', origem: 'mão do pesquisador', funcao: 'detalhe' });
  por(X.fita(902), um('a lista cai e desenrola'), -25, { nome: 'fita prende a lista no vidro', origem: 'vidro', funcao: 'contato' });
  por(X.folha(903, 0.55), um('a lista cai e desenrola') + 0.04, -17, { nome: 'a lista desenrola (papel)', origem: 'lista', funcao: 'gag' });
  por(soma(X.fofo(904), escala(X.folha(905, 0.12), 0.5)), um('rolo da lista bate no chão'), -11, { nome: 'rolo da lista bate no chão', origem: 'chão', funcao: 'gag', destaque: true });
  // ------------------------------------------------------------ 4 · a tentativa
  for (const nome of ['etiqueta: lista do DIA 1', 'etiqueta: lista do DIA 2']) por(X.fita(910 + nome.length), um(nome), -24, { nome: nome + ' (fita)', origem: 'vidro', funcao: 'marca de tempo' });
  // as caixinhas: um risquinho de marcador por caixa, no instante em que o ✓ aparece
  for (const [t0, feitos] of [[m.tique1, 10], [m.tique2, 9]]) for (let i = 0; i < feitos; i++) por(atrito(0.07, () => 1, 920 + i + feitos), t0 + (0.9 / feitos) * i, -31, i ? {} : { nome: `${feitos} caixinhas marcadas (um risco por ✓)`, origem: 'lista', funcao: 'ação' });
  por(X.baque(925, 150), m.tique1 + 0.95 + 0.54, -20, { nome: 'pulinho de alegria (pés na maravalha)', origem: 'chão', funcao: 'contato' });
  por(X.ronco(926), m.b.dia3 + 0.9, -30, { nome: 'ronquinho em cima do livro de inglês', origem: 'Cobaia', funcao: 'gag' });
  por(soma(X.clack(950), escala(X.nota(1568, 0.4), 0.3)), um('celular acende'), -24, { nome: 'celular acende', origem: 'celular', funcao: 'gag' });
  // "Dia um" x3: rasga, risca (X em dois traços, como na imagem), amassa e cai na pilha; cada vez mais cansado
  m.risca.forEach((r, i) => {
    por(X.rasga(960 + i, [0.3, 0.34, 0.42][i]), r.arranca, -14 - i, { nome: i ? '' : 'calendário arrancado', origem: 'calendário', funcao: 'gag', destaque: true });
    const d = r.x1 - r.x0;
    por(X.giz(0.45 * d, 975 + i * 2), r.x0, -24, { nome: i ? '' : 'giz de cera: X no dia 1 (dois traços)', origem: 'calendário', funcao: 'ação', duck: 2 });
    por(X.giz(0.45 * d, 976 + i * 2), r.x0 + 0.55 * d, -24, { duck: 2 });
    por(X.amassa(970 + i), r.cai, -25, { nome: i ? '' : 'papel amassado cai na pilha', origem: 'chão', funcao: 'contato' });
  });
  // a contagem no vidro: um traço de giz por marca, no instante em que ele aparece
  m.tracosT.forEach((tr, i) => por(X.giz(tr.d + 0.02, 980 + i), tr.t, i % 5 === 4 ? -20 : -23, i ? { duck: 2 } : { nome: 'onze traços de giz no vidro (um som por traço)', origem: 'vidro', funcao: 'gag', duck: 2 }));
  por(soma(X.fita(985), escala(X.folha(986, 0.15), 0.6)), um('calendário novo: SEGUNDA'), -24, { nome: 'calendário novo: SEGUNDA (papel e fita)', origem: 'vidro', funcao: 'gag' });
  por(X.toc(987, 1800, 400, 0.008), um('post-it ÁGUA no vidro'), -24, { nome: 'post-it colado no vidro', origem: 'vidro', funcao: 'contato' });
  for (const t of todos('gole')) por(X.gole(), t, va(t) > 0.5 ? -27 : -20, { nome: 'gole d\'água', origem: 'Cobaia', funcao: 'contato', duck: 2 });
  // o post-it descola e cai devagar (na noite em que ela esquece)
  por(env(X.folha(988, 1.0), (u) => 0.5 + 0.5 * Math.sin(u * 14)), m.postitCai, -30, { nome: 'post-it descola e cai', origem: 'vidro', funcao: 'gag' });
  por(X.toc(989, 1600, 500, 0.005), m.postitCai + 1.1, -30, { nome: 'post-it chega no chão' });
  // ------------------------------------------------------------ 5 · estudo
  [...todos('mais um calendário (2 de 3)'), ...todos('mais um calendário (3 de 3)')].forEach((t, i) => por(X.plop(850 + i * 220), t, -30, { nome: i ? '' : 'mais um calendário aparece (plop, cada vez mais agudo)', origem: 'vidro', funcao: 'gag' }));
  // ------------------------------------------------------------ 6 · protocolo novo
  por(X.latex(990, 1), um('copo pousa no criado-mudo') - 0.6, -30);
  por(X.vidro(991), um('copo pousa no criado-mudo'), -24, { nome: 'copo pousa no criado-mudo', origem: 'criado-mudo', funcao: 'contato' });
  por(X.rasga(992, 0.32), um('calendário arrancado (o último)'), -21, { nome: 'o último calendário arrancado', origem: 'calendário', funcao: 'ação' });
  por(X.amassa(994), m.calNaPilha, -26, { nome: 'vai para a pilha' });
  // ------------------------------------------------------------ 7 · segunda tentativa: o despertador é o gatilho
  for (const [nome, a, ga] of [['DIA 12', m.alarme12, -21], ['DIA 31', m.alarme31, -25], ['DIA 32', m.alarme32, -21], ['DIA 66', m.alarme66, -25]]) { // sozinho -21; por baixo da fala -25
    por(X.fita(995 + a), um(`etiqueta ${nome}`), -22, { nome: `etiqueta ${nome} (fita)`, origem: 'vidro', funcao: 'marca de tempo' });
    por(X.campainha(0.55, 996 + Math.round(a)), a, ga, { nome: `despertador toca (${nome})`, origem: 'despertador', funcao: 'gatilho', pan: 0.25 });
  }
  por(X.vidro(1010), m.pega32 + 0.3, -29, { nome: 'pega o copo (dia 32)', origem: 'criado-mudo', funcao: 'contato' });
  por(X.vidro(1011), m.pega66 + 0.3, -29, { nome: 'pega o copo (dia 66, de olhos fechados)', origem: 'criado-mudo', funcao: 'contato' });
  por(X.vidro(997), um('copo volta ao criado-mudo'), -26, { nome: 'copo volta ao criado-mudo', origem: 'criado-mudo', funcao: 'contato' });
  // ------------------------------------------------------------ 8 · veredito
  por(X.carimbo(998), um('carimbo MITO'), -9, { nome: 'CARIMBO do veredito (silêncio antes)', origem: 'prancheta', funcao: 'veredito', destaque: true });
  // ------------------------------------------------------------ 9 · gancho e fim
  por(X.espreguica(1000, 0.6), m.b.banho + 0.1, -36, { nome: 'toalha (tecido)', origem: 'Cobaia', funcao: 'detalhe' });
  por(soma(X.fita(1001), escala(X.etiqueta(1004), 0.5)), um('etiqueta PRÓXIMO: BANHO GELADO'), -24, { nome: 'etiqueta PRÓXIMO: BANHO GELADO', origem: 'vidro', funcao: 'gancho' });
  por(X.dentes(1.4, 1002), m.treme - 0.1, -26, { nome: 'dentes batendo de frio', origem: 'Cobaia', funcao: 'gag', duck: 2 });
  por(X.carimbo(1003), um('carimbo pequeno: hábito automático'), -11, { nome: 'carimbo "hábito automático"', origem: 'prancheta', funcao: 'gag' });
  por(X.vinhetaFim(), m.vinhetaFim, -16, { nome: 'VINHETA final (4 notas)', origem: 'fora de cena', funcao: 'marca do canal', destaque: true });
  por(X.fimSuave(m.f.final - m.b.final - 0.2), m.b.final + 0.2, -31, { nome: 'fundo suave da tela final', origem: 'fora de cena', funcao: 'emoção', destaque: true });
  por(escala(X.nota(1046.5, 1.6), 0.5), m.vinhetaFim + 3.2, -34, { nome: 'eco da vinheta (uma nota)', destaque: true });
  por(escala(X.nota(784, 1.6), 0.5), m.vinhetaFim + 6.4, -36, { destaque: true });
}
module.exports = { som };

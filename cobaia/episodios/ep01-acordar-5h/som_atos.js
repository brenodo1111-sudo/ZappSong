// Som dos atos 2 a 6. Sem música: o tique do despertador, o relógio interno, a fogueira e a vinheta.
// Todo contato de M.contatos tem o seu som no mesmo instante.
function som(mesa, T, S, ctx) {
  const m = ctx.marcas(T), pl = (t) => ctx.planoEm(t);
  const X = require('../../motor/sfx')(S);
  const { n, biquad, escala, soma } = S;
  const por = (z, t, g, info = {}) => mesa.por(z, t, { g, ...info });
  const C = {}; for (const c of m.contatos) (C[c.nome] = C[c.nome] || []).push(c.t);
  const um = (nome) => C[nome][0];

  // ------------------------------------------------------------ tique do despertador (quarto e acampamento)
  {
    let k = 0;
    for (let t = m.ini + 0.2; t < m.fim; t += 1.0) {
      const p = pl(t);
      // v6.1: no acampamento a fogueira já é o "espaço"; o tique só volta na manhã em que o despertador importa
      if (!(p.id === 'quarto' || (p.id === 'acamp' && p.bloco === 'acordou'))) continue;
      const perto = p.id === 'acamp';
      por(X.tique(k % 2, 400 + (k % 7)), t, perto ? -26 : -32, { pan: -0.15, dist: 0.5, nome: k++ === 0 ? 'tique do despertador (quarto e acampamento)' : '', origem: 'despertador', funcao: 'tempo' });
    }
  }
  // ------------------------------------------------------------ relógio interno no raio X: tique-taque "por dentro" (abafado), duas vezes mais rápido
  {
    let k = 0;
    for (let t = m.b.dentro + 0.6; t < m.f.fabrica; t += 0.5) {
      const p = pl(t); if (p.id !== 'raiox') continue;
      por(biquad(X.tique(k % 2, 450 + (k % 5)), 'lp', 1800), t, -20, { nome: k++ === 0 ? 'relógio interno (abafado, por dentro do corpo)' : '', origem: 'relógio interno', funcao: 'tempo' });
    }
    for (const id of ['dentro', 'fabrica']) por(X.zumbidoRaioX(m.f[id] - m.b[id] - (id === 'dentro' ? 0.2 : 0)), m.b[id] + (id === 'dentro' ? 0.2 : 0), -30, { nome: 'zumbido do aparelho de raio X', origem: 'laboratório', funcao: 'espaço' });
    por(X.zumbidoRaioX(m.f.cadaum - m.b.cadaum), m.b.cadaum, -30);
  }
  // ------------------------------------------------------------ fogueira (leito contínuo)
  for (const [ini, fim, g] of [[m.fogoAcende, m.f.regras, -24], [m.b.acamp1, m.f.acamp1, -22], [m.b.acamp4, m.f.acamp4, -23], [m.b.acamp7, m.f.acamp7, -28]])
    por(X.fogo(fim - ini, 600 + Math.round(ini)), ini, g, { pan: 0.25, dist: 0.3, nome: 'fogueira (chiado e estalos)', origem: 'fogueira', funcao: 'espaço' });

  // ------------------------------------------------------------ páginas da prancheta: cada traço tem o seu risco
  for (const [run, itens] of Object.entries(m.paginas)) {
    for (const it of itens) {
      if (it.t0 < 0) continue;
      if (['txt', 'linha', 'circ', 'risca'].includes(it.tipo)) {
        const marcador = it.tipo !== 'txt';
        // v6.1: só os traços que a gente vê sendo feitos (rótulos curtos e números do eixo ficam em silêncio:
        // 41 riscos seguidos por baixo da voz viravam um chiado constante)
        if (it.tipo === 'txt' && (it.semCamera || (it.d || 0) < 0.5)) continue;
        por(X.risco(Math.max(0.15, it.d), 700 + Math.round(it.t0 * 10), marcador ? 2600 : 3800, marcador ? 1 : 0), it.t0, it.tipo === 'risca' ? -19 : -27, { nome: `prancheta (${run}): ${it.tipo}`, origem: 'prancheta', funcao: 'ação' });
      } else if (it.tipo === 'fig') por(X.risco(it.d, 750 + Math.round(it.t0 * 10), 2600, 1), it.t0, -24, { nome: `prancheta (${run}): desenho`, origem: 'prancheta', funcao: 'ação' });
      else if (it.som === 'mini') por(X.plop(1100), it.t0, -20, { nome: 'Cobaia de outra idade aparece no gráfico', origem: 'prancheta', funcao: 'gag' });
      else if (it.som === 'pontos') { por(X.plop(900), it.t0, -21, { nome: 'pontos "da manhã" e "da noite"' }); por(X.whoosh(0.9, 31, 700, 1500), it.t1, -26); por(X.whoosh(0.8, 32, 900, 1700), it.t2, -26); }
    }
  }
  // vinhetas nas páginas que abrem um momento novo do experimento
  por(X.vinheta(), m.b.parte2 + 0.1, -18, { nome: 'vinheta do experimento (parte 2)', origem: 'fora de cena', funcao: 'marca do canal' });
  por(X.vinheta(), m.b.mudei + 0.1, -18, { nome: 'vinheta do experimento (protocolo novo)', origem: 'fora de cena', funcao: 'marca do canal' });
  por(X.vinheta(), m.b.pergunta + 0.1, -18, { nome: 'vinheta do experimento (resultado)', origem: 'fora de cena', funcao: 'marca do canal' });

  // ------------------------------------------------------------ ato 2
  por(X.latex(801, 1), um('luva apaga o abajur') - 0.5, -28);
  por(X.interruptor(802), um('luva apaga o abajur'), -12, { nome: 'interruptor do abajur', origem: 'abajur', funcao: 'contato' });
  por(X.plop(1300), um('olhos abrem de novo (plop)'), -23, { nome: 'olhos abrem (plop)', origem: 'Cobaia', funcao: 'gag' });
  for (const t of C['ela se vira na cama']) por(X.espreguica(803 + Math.round(t), 0.6), t - 0.05, -22, { nome: 'cobertor: ela se vira', origem: 'cama', funcao: 'corte' });
  por(soma(X.clack(804), escala(X.nota(1568, 0.4), 0.3)), um('celular acende embaixo do cobertor'), -20, { nome: 'celular acende', origem: 'celular', funcao: 'gag' });
  // ------------------------------------------------------------ ato 3
  por(X.varredura(1.0), um('varredura do raio X'), -14, { nome: 'varredura do raio X', origem: 'aparelho', funcao: 'transição' });
  por(X.plop(800), m.cada - 0.15, -20, { nome: 'mais duas cobaias aparecem' }); por(X.plop(1000), m.cada - 0.05, -20);
  por(soma(X.etiqueta(810), escala(X.bonk(811), 0.6)), um('etiqueta de fábrica bate'), -9, { nome: 'etiqueta de fábrica bate', origem: 'Cobaia', funcao: 'gag' });
  por(soma(X.ar(0.7, 300, 1300), escala(X.nota(1046, 0.8), 0.4)), m.vira0, -18, { nome: 'a tela vira um pedacinho de sol', origem: 'celular', funcao: 'gag' });
  // ------------------------------------------------------------ ato 4
  por(X.whoosh(0.7, 820, 300, 1000), um('barraca cai no terrário') - 0.45, -22, { nome: 'barraca caindo (ar)' });
  por(soma(X.baque(821, 130), escala(X.lona(822, 0.4), 0.7)), um('barraca cai no terrário'), -8, { nome: 'barraca cai no terrário', origem: 'barraca', funcao: 'contato' });
  por(soma(X.baque(823, 180), escala(X.clack(824), 0.5)), um('fogueira pousa'), -12, { nome: 'fogueira pousa', origem: 'fogueira', funcao: 'contato' });
  por(X.clack(825), um('lâmpada presa no vidro'), -12, { nome: 'presilha da lâmpada no vidro', origem: 'lâmpada', funcao: 'contato' });
  por(X.lampada(), um('lâmpada "sol" acende'), -9, { nome: 'lâmpada "sol" acende', origem: 'lâmpada', funcao: 'contato' });
  por(X.interruptor(826), um('lâmpada apaga'), -14, { nome: 'lâmpada apaga', origem: 'lâmpada', funcao: 'contato' });
  por(X.latex(827, 1), um('luva pega o celular'), -22, { nome: 'luva pega o celular', origem: 'mão do pesquisador', funcao: 'contato' });
  por(X.toc(828, 700, 220, 0.03), um('celular cai na caixa'), -12, { nome: 'celular cai na caixa', origem: 'caixa', funcao: 'contato' });
  por(X.tampa(829), um('tampa da caixa fecha'), -10, { nome: 'tampa da caixa fecha', origem: 'caixa', funcao: 'contato' });
  por(X.whoosh(0.5, 830, 200, 900), um('fogueira acende'), -18, { nome: 'fogueira acende (fuuu)', origem: 'fogueira', funcao: 'contato' });
  por(X.espreguica(831, 1.2), m.boceja0, -24, { nome: 'espreguiçada (roupa)' });
  for (const nome of ['etiqueta DIA 1', 'etiqueta DIA 4', 'etiqueta DIA 7']) por(X.fita(840 + nome.length), um(nome), -17, { nome: nome + ' (fita)', origem: 'vidro', funcao: 'marca de tempo' });
  por(X.espreguica(841, 1.3), m.boceja4, -24);
  por(X.ronco(842), m.zzz[0] + 0.2, -19, { nome: 'ronco dentro da barraca', origem: 'barraca', funcao: 'gag' }); por(X.ronco(843), m.zzz[2] + 0.2, -20);
  por(X.lampada(), um('lâmpada "sol" acende (manhã)'), -10, { nome: 'lâmpada "sol" acende (manhã)', origem: 'lâmpada', funcao: 'virada' });
  por(X.lona(844, 0.5), um('barraca abre'), -16, { nome: 'barraca abre', origem: 'barraca', funcao: 'contato' });
  por(X.baque(845, 140), um('barraca abre') + 0.54, -15, { nome: 'pulinho para fora (pés no chão)' });
  por(X.espreguica(846, 1.4), m.espreguica - 0.2, -22);
  por(soma(X.clack(847), escala(biquad(X.tlin(), 'lp', 3000), 0.25)), um('ela aperta o despertador antes de tocar'), -11, { nome: 'ELA aperta o despertador (só um "tlin")', origem: 'despertador', funcao: 'virada' });
  m.Fv.pecas.forEach((p, i) => { if (p.ch !== ' ') por(X.peca(1500 + i * 40, 850 + i, 0.3), p.aparece, -26); });
  por(escala(X.nota(784, 1.0), 0.8), m.otimoFica + 0.3, -26, { nome: 'as letras ficam (nota quente)', origem: 'fora de cena', funcao: 'emoção' });
  // ------------------------------------------------------------ ato 5
  por(X.carimbo(860), um('carimbo'), -5, { /* v6.1: +1 dB era esmagado 10 dB pelo limitador */ nome: 'CARIMBO do veredito (silêncio antes)', origem: 'prancheta', funcao: 'veredito' });
  por(X.espreguica(861, 1.4), m.b.sete + 0.3, -23);
  por(X.latex(862, 1), um('adesivo "7" no livro') - 0.8, -28);
  por(X.adesivo(863), um('adesivo "7" no livro'), -11, { nome: 'adesivo "7" no livro', origem: 'livro', funcao: 'gag' });
  por(X.baque(864, 150), um('adesivo "7" no livro') + 0.3 + 0.54, -16, { nome: 'pulinho de alegria (pés no chão)' });
  // ------------------------------------------------------------ ato 6
  por(X.etiqueta(870), um('etiqueta 1/21'), -14, { nome: 'etiqueta 1/21', origem: 'vidro', funcao: 'gancho' });
  por(X.folha(871, 0.3), m.calChega - 0.2, -20, { nome: 'calendário chega' });
  por(X.giz(m.risca1 - m.risca0, 872), m.risca0, -16, { nome: 'giz de cera: X no dia 1', origem: 'calendário', funcao: 'contato' });
  por(X.carimbo(873), um('carimbo pequeno: sem escolha'), -8, { nome: 'carimbo "sem escolha"', origem: 'prancheta', funcao: 'gag' });
  por(X.vinhetaFim(), m.vinhetaFim, -16, { nome: 'VINHETA final (4 notas)', origem: 'fora de cena', funcao: 'marca do canal' });
  // tela final: fundo quente e baixinho enquanto ela acena (some junto com o escurecimento)
  por(X.fimSuave(m.f.final - m.b.final - 0.2), m.b.final + 0.2, -31, { nome: 'fundo suave da tela final (acorde grave + ar de sala)', origem: 'fora de cena', funcao: 'emoção' });
  por(escala(X.nota(1046.5, 1.6), 0.5), m.vinhetaFim + 3.2, -34, { nome: 'eco da vinheta (uma nota)' });
  por(escala(X.nota(784, 1.6), 0.5), m.vinhetaFim + 6.4, -36);
}
module.exports = { som };

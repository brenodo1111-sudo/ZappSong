// COBAIA PROFISSIONAL · EP01 · ATOS 2 a 6 (o que o piloto não tinha)
// 2 · parte dois: deitar às 22h não é dormir às 22h      (L18–L22)
// 3 · o relógio de dentro: genes, idade, celular         (L23–L32)
// 4 · o acampamento dentro do terrário                   (L33–L42)
// 5 · veredito                                           (L43–L45)
// 6 · próximo experimento, inscrição e tela final        (L46–L48)
// Mesmas regras do ato 1: toda ação presa à fala usa T.W; um contato = um instante (imagem e som).
const { createCanvas } = require('@napi-rs/canvas');
const D = require('../../motor/desenho');
const H = require('../../motor/habitat');
const K = require('../../motor/kit');
const AC = require('../../motor/acampamento');
const LZ = require('../../motor/luz');
const CAM = require('../../motor/camera');
const { cobaia } = require('../../motor/cobaia');
const { atuacao, EXPR } = require('../../motor/atuacao');
const { fala, largura } = require('../../motor/letras');
const IK = require('../../motor/ik');
const TX = require('./textos.json');
const { fr, suave, saida, entrada, lerp, clamp, traco, forma, elipsePts, TINTA } = D;

const blocos = [
  // ato 2
  { id: 'parte2', fala: 'L18', antes: 0.7, depois: 0.6 },
  { id: 'apaga', fala: 'L19', antes: 0.5, depois: 1.7 },
  { id: 'meia1', fala: 'L20', antes: 0.3, depois: 1.4 },
  { id: 'meia2', fala: 'L21', antes: 0.3, depois: 1.3 },
  { id: 'conseguir', fala: 'L22', antes: 0.4, depois: 1.0 },
  // ato 3
  { id: 'dentro', fala: 'L23', antes: 1.0, depois: 0.5 },
  { id: 'cadaum', fala: 'L24', antes: 0.2, depois: 0.9 },
  { id: 'dna', fala: 'L25', antes: 0.4, depois: 0.6 },
  { id: 'fabrica', fala: 'L26', antes: 0.3, depois: 1.5 },
  { id: 'idade', fala: 'L27', antes: 0.4, depois: 0.2 },
  { id: 'curva20', fala: 'L28', antes: 0.2, depois: 0.5 },
  { id: 'voce', fala: 'L29', antes: 0.2, depois: 1.1 },
  { id: 'celular', fala: 'L30', antes: 0.5, depois: 0.4 },
  { id: 'harvard', fala: 'L31', antes: 0.4, depois: 0.8 },
  { id: 'sol', fala: 'L32', antes: 0.3, depois: 1.8 },
  // ato 4
  { id: 'mudei', fala: 'L33', antes: 0.6, depois: 0.8 },
  { id: 'acampar', fala: 'L34', antes: 0.3, depois: 0.5 },
  { id: 'adiantou', fala: 'L35', antes: 0.2, depois: 0.9 },
  { id: 'trouxe', fala: 'L36', antes: 0.4, depois: 2.0 },
  { id: 'regras', fala: 'L37', antes: 0.3, depois: 1.0 },
  { id: 'acamp1', fala: 'L38', antes: 0.5, depois: 1.9 },
  { id: 'acamp4', fala: 'L39', antes: 0.4, depois: 2.1 },
  { id: 'acamp7', fala: 'L40', antes: 0.4, depois: 2.3 },
  { id: 'acordou', fala: 'L41', antes: 1.2, depois: 1.0 },
  { id: 'verdade', fala: 'L42', antes: 0.3, depois: 2.8 },
  // ato 5
  { id: 'pergunta', fala: 'L43', antes: 0.7, depois: 0.3 },
  { id: 'carimbo', dur: 2.3 },
  { id: 'receita', fala: 'L44', antes: 0.2, depois: 1.0 },
  { id: 'sete', fala: 'L45', antes: 0.4, depois: 1.6 },
  // ato 6
  { id: 'proximo', fala: 'L46', antes: 0.6, depois: 0.3 },
  { id: 'contar', fala: 'L47', antes: 0.2, depois: 1.8 },
  { id: 'inscreve', fala: 'L48', antes: 0.5, depois: 1.2 },
  { id: 'final', dur: 12 },
];
// tipo de plano de cada bloco e quais continuam o plano anterior (sem corte)
const TIPO = {
  parte2: 'pagina', apaga: 'quarto', meia1: 'quarto', meia2: 'quarto', conseguir: 'quarto',
  dentro: 'raiox', cadaum: 'raiox', dna: 'pagina', fabrica: 'raiox', idade: 'pagina', curva20: 'pagina', voce: 'pagina',
  celular: 'quarto', harvard: 'pagina', sol: 'quarto',
  mudei: 'pagina', acampar: 'pagina', adiantou: 'pagina', trouxe: 'acamp', regras: 'acamp', acamp1: 'acamp', acamp4: 'acamp', acamp7: 'acamp', acordou: 'acamp', verdade: 'acamp',
  pergunta: 'pagina', carimbo: 'pagina', receita: 'pagina', sete: 'acamp', proximo: 'acamp', contar: 'acamp', inscreve: 'pagina', final: 'final',
};
const CONTINUA = ['cadaum', 'curva20', 'voce', 'adiantou', 'regras', 'carimbo', 'receita', 'contar'];

const HB = H.HAB;
const CAMA = { x: 470, y: 762, esc: 0.8 };
const PE = { x: 1150, y: HB.pe, esc: HB.escala };   // no acampamento ela fica um pouco à esquerda
const BARRACA = { x: 1600, y: 856, larg: 400 };
const FOGO = { x: 1360, y: 862 };
const SOL = { x: 1150, y: 150 };
const RELOGIO_CHAO = { x: 1010, y: 812, r: 40 };
const ETIQ = { x: 1430, y: 310 }; // no acampamento a câmera fica à direita: a etiqueta do dia vai para o vidro perto da barraca
const pulso = (t, t0, larg = 0.07) => Math.max(0, 1 - Math.abs(t - t0) / larg);

// ---------------------------------------------------------------- marcas
let M = null;
function marcas(T) {
  if (M) return M;
  const W = (l, p, k) => T.W(l, p, k).ini, F = (l) => T.fala(l);
  const m = { b: {}, f: {}, C: [] };
  for (const bl of blocos) { const B = T.B(bl.id); m.b[bl.id] = B.ini; m.f[bl.id] = B.fim; }
  const C = (nome, t, extra = {}) => { m.C.push({ nome, t, ...extra }); return t; };
  m.ini = m.b.parte2; m.fim = m.f.final;

  // ato 2
  m.apaga = C('luva apaga o abajur', W('L19', 'apagada'));
  m.fechaOlhos = W('L19', 'fechados') + 0.1;
  m.abreOlhos = C('olhos abrem de novo (plop)', F('L19').fim + 0.75);
  m.vira1 = C('ela se vira na cama', m.b.meia1 + 0.05);
  m.vira2 = C('ela se vira na cama', m.b.meia2 + 0.05);
  m.celAcende = C('celular acende embaixo do cobertor', W('L22', 'conseguir') - 0.1);
  // ato 3
  m.scan = C('varredura do raio X', m.b.dentro + 0.1);
  m.relInterno = W('L23', 'relógio');
  m.cada = W('L24', 'cada');
  m.desp = W('L23', 'despertador'); m.decide = W('L24', 'decide'); m.sonoRX = W('L24', 'sono');
  m.etiqFab = C('etiqueta de fábrica bate', W('L26', 'fábrica'));
  m.eleCel = W('L30', 'celular');
  m.vira0 = W('L32', 'pedacinho');
  // ato 4
  m.tenda = C('barraca cai no terrário', W('L36', 'trouxe') + 0.15);
  m.fogoChega = C('fogueira pousa', T.fala('L36').fim + 0.35);
  m.lampChega = C('lâmpada presa no vidro', T.fala('L36').fim + 1.5);
  m.solLiga = C('lâmpada "sol" acende', W('L37', 'luz'));
  m.escurece = W('L37', 'escurece');
  m.solDesliga = C('lâmpada apaga', m.escurece - 0.25);
  m.pegaCel = C('luva pega o celular', W('L37', 'tela') - 0.15);
  m.celCaixa = C('celular cai na caixa', W('L37', 'escurece') + 0.25);
  m.tampa = C('tampa da caixa fecha', m.celCaixa + 0.45);
  m.fogoAcende = C('fogueira acende', W('L37', 'deitar'));
  m.boceja0 = W('L37', 'sono') + 0.1;
  m.tagA1 = C('etiqueta DIA 1', m.b.acamp1 + 0.25);
  m.tagA4 = C('etiqueta DIA 4', m.b.acamp4 + 0.25);
  m.tagA7 = C('etiqueta DIA 7', m.b.acamp7 + 0.25);
  m.boceja4 = W('L39', 'quatro') + 0.35;
  m.manha = W('L41', 'seis');
  m.solManha = C('lâmpada "sol" acende (manhã)', m.manha - 0.1);
  m.abreTenda = C('barraca abre', m.manha + 0.35);
  m.espreguica = W('L41', 'sozinho');
  m.aperta = C('ela aperta o despertador antes de tocar', W('L41', 'despertador') - 0.1);
  m.otimoFica = F('L42').fim + 0.3;
  // ato 5
  m.resultado = W('L43', 'muda');
  m.carimbo = C('carimbo', m.b.carimbo + 0.8);
  m.r1 = W('L44', 'sete'); m.r2 = W('L44', 'luz'); m.r3 = W('L44', 'tela');
  m.adesivo = C('adesivo "7" no livro', W('L45', 'sete'));
  // ato 6
  m.trocaTag = C('etiqueta 1/21', W('L46', 'vinte'));
  m.calChega = W('L46', 'hábito') + 0.1;
  m.risca0 = W('L47', 'começou'); m.risca1 = m.risca0 + 0.9;
  m.fichaT = W('L48', 'acompanhar');
  m.ficha2 = W('L48', 'inscrita');
  m.semEscolha = C('carimbo pequeno: sem escolha', W('L48', 'escolha') + 0.1);
  m.vinhetaFim = m.b.final + 0.3;

  // fala escrita que NÃO cai (callback do ato 1)
  m.Fv = fala(TX.otimo, { x: PE.x, y: PE.y - 420 * PE.esc - 90, tam: 66, t0: m.otimoFica, solta: null, seed: 11 });
  // Zs que saem da barraca no dia 7 (sobem e somem)
  m.zzz = [0, 0.8, 1.6, 2.4].map((d) => m.b.acamp7 + 0.6 + d);

  // planos
  const P = [];
  for (const bl of blocos) P.push({ id: TIPO[bl.id], de: m.b[bl.id], ate: m.f[bl.id], bloco: bl.id });
  P.forEach((p, i) => { const c = CONTINUA.includes(p.bloco); p.run = c ? P[i - 1].run : p.bloco; p.ini = c ? P[i - 1].ini : p.de; });
  m.planos = P;
  m.paginas = paginas(m, T, W);
  m.contatos = m.C.sort((a, b) => a.t - b.t);
  M = m;
  return m;
}
const planoEm = (t) => M.planos.find((p) => t >= p.de && t < p.ate) || M.planos[M.planos.length - 1];

// ---------------------------------------------------------------- páginas da prancheta (dados -> desenho, câmera e som)
// Todo texto senta numa linha pautada: Lh(n). A margem é CD.MARGEM. A câmera segue a caneta (CD.camCaderno).
const CD = require('../../motor/caderno');
const Lh = CD.linha, X = CD.MARGEM;
function paginas(m, T, W) {
  const cab = [{ tipo: 'txt', txt: TX.protocolo[0], x: X, y: Lh(2), tam: 58, t0: -1, d: 0 }, { tipo: 'txt', txt: TX.protocolo[1], x: X, y: Lh(4), tam: 42, t0: -1, d: 0 }, { tipo: 'txt', txt: TX.protocolo[2], x: X, y: Lh(5), tam: 42, t0: -1, d: 0 }];
  const ok = (x, n, t0, cor = '#2f8a4f') => ({ tipo: 'linha', pts: [[x, Lh(n) - 16], [x + 14, Lh(n)], [x + 40, Lh(n) - 36]], t0, d: 0.25, larg: 7, cor });
  const P = {};
  P.parte2 = [...cab,
    { tipo: 'txt', txt: TX.parte2[0], x: X, y: Lh(8), tam: 56, t0: W('L18', 'parte'), d: 0.9, cor: K.COR.vermelho },
    { tipo: 'txt', txt: TX.parte2[1], x: X, y: Lh(10), tam: 44, t0: W('L18', 'deitar'), d: 1.0 }];
  P.dna = [{ tipo: 'txt', txt: TX.dna[0], x: X, y: Lh(2), tam: 44, t0: W('L25', 'estudo'), d: 1.1 },
    { tipo: 'fig', fn: helice, x: 1170, y: 560, caixa: [1100, 410, 1240, 710], t0: W('L25', 'dna'), d: 1.4 },
    { tipo: 'txt', txt: TX.dna[1], x: X, y: Lh(5), tam: 48, t0: W('L25', 'setecentas'), d: 1.0 },
    { tipo: 'txt', txt: TX.dna[2], x: X, y: Lh(8), tam: 62, t0: W('L25', 'trezentas'), d: 0.9, cor: K.COR.vermelho },
    { tipo: 'circ', cx: X + 145, cy: Lh(8) - 22, rx: 190, ry: 56, t0: W('L25', 'regiões') + 0.3, d: 0.6, cor: K.COR.vermelho },
    { tipo: 'txt', txt: TX.dna[3], x: X, y: Lh(11), tam: 42, t0: W('L25', 'manhã'), d: 0.9 }];
  // curva da idade: eixo x 10..60 anos em [720, 1270]; y (mais tarde = mais alto) de Lh(15) até Lh(7)
  const ax = (a) => lerp(720, 1270, (a - 10) / 50), ay = (v) => lerp(Lh(15) + 4, Lh(7) + 4, v);
  const curva = []; for (let a = 10; a <= 60; a += 1) { const v = a <= 20 ? lerp(0.35, 0.92, ((a - 10) / 10) ** 0.8) : lerp(0.92, 0.3, ((a - 20) / 40) ** 0.7); curva.push([ax(a), ay(v)]); }
  const sobe = curva.filter((p) => p[0] <= ax(20)), desce = curva.filter((p) => p[0] >= ax(20));
  const mini = (idade, x, y, t0) => ({ tipo: 'fn', som: 'mini', t0, semCamera: true, fn: (g, t) => { if (t >= t0) miniCobaia(g, x, y, D.voltaAtras(fr(t, t0, t0 + 0.3)), idade, t); } });
  const xMexe = W('L27', 'mexe');
  P.idade = [{ tipo: 'txt', txt: TX.idade[0], x: X, y: Lh(2), tam: 42, t0: W('L28', 'pesquisa'), d: 1.0 },
    { tipo: 'txt', txt: TX.idade[4], x: X, y: Lh(3), tam: 36, t0: W('L28', 'vinte'), d: 0.8 },
    { tipo: 'linha', pts: [[720, Lh(5) + 4], [720, Lh(15) + 4], [1285, Lh(15) + 4]], t0: W('L27', 'idade'), d: 0.8, larg: 5, cor: TINTA },
    { tipo: 'txt', txt: TX.idade[2], x: 736, y: Lh(4), tam: 30, t0: W('L27', 'relógio'), d: 0.6 },
    ...[10, 20, 40, 60].map((a, i) => ({ tipo: 'txt', txt: String(a), x: ax(a) - 14, y: Lh(16), tam: 30, t0: xMexe + i * 0.1, d: 0.2, semCamera: i > 0 })),
    { tipo: 'txt', txt: TX.idade[1], x: 1100, y: Lh(17), tam: 30, t0: xMexe + 0.4, d: 0.5 },
    { tipo: 'linha', pts: sobe, t0: W('L28', 'atrasando'), d: W('L28', 'anos') - W('L28', 'atrasando') + 0.2, larg: 8, cor: K.COR.vermelho },
    { tipo: 'linha', pts: desce, t0: W('L28', 'depois'), d: 1.3, larg: 8, cor: K.COR.vermelho },
    mini('bebe', ax(11), ay(0.42), W('L28', 'atrasando') + 0.1),
    mini('jovem', ax(20), ay(0.92), W('L28', 'anos')),
    mini('velha', ax(57), ay(0.34), W('L28', 'adiantar')),
    { tipo: 'circ', cx: ax(20), cy: ay(0.92) - 40, rx: 92, ry: 100, t0: W('L29', 'vinte'), d: 0.6, cor: K.COR.caneta, z: 1.6 },
    { tipo: 'txt', txt: TX.idade[3], x: ax(20) + 108, y: Lh(8), tam: 48, t0: W('L29', 'atrasado'), d: 0.8, cor: K.COR.caneta, z: 1.5 }];
  const C2 = 900, C3 = 1175;
  P.harvard = [{ tipo: 'txt', txt: TX.harvard[0], x: X, y: Lh(2), tam: 42, t0: W('L31', 'harvard'), d: 1.1 },
    { tipo: 'fig', fn: iconeTablet, x: C2 + 90, y: Lh(4) + 20, t0: W('L31', 'tablet'), d: 0.5 },
    { tipo: 'fig', fn: iconeLivro, x: C3 + 55, y: Lh(4) + 20, t0: W('L31', 'papel'), d: 0.5 },
    { tipo: 'txt', txt: TX.harvard[1], x: X, y: Lh(7), tam: 34, t0: W('L31', 'demorou'), d: 0.7 },
    { tipo: 'txt', txt: TX.harvard[2], x: C2, y: Lh(7), tam: 34, t0: W('L31', 'mais'), d: 0.6, cor: K.COR.vermelho },
    { tipo: 'txt', txt: TX.harvard[3], x: X, y: Lh(9), tam: 34, t0: W('L31', 'melatonina'), d: 0.7 },
    { tipo: 'txt', txt: TX.harvard[4], x: C2, y: Lh(9), tam: 34, t0: W('L31', 'melatonina') + 0.6, d: 0.5, cor: K.COR.vermelho },
    { tipo: 'txt', txt: TX.harvard[5], x: X, y: Lh(11), tam: 34, t0: W('L31', 'acordou'), d: 0.6 },
    { tipo: 'txt', txt: TX.harvard[6], x: C2, y: Lh(11), tam: 34, t0: W('L31', 'alerta'), d: 0.7, cor: K.COR.vermelho },
    ...[7, 9, 11].map((n, i) => ({ tipo: 'txt', txt: TX.harvard[7], x: C3, y: Lh(n), tam: 34, t0: W('L31', 'livro') + i * 0.25, d: 0.4, cor: '#2f8a4f', abre: i === 2, abreDur: 2.0 }))];
  P.mudei = [...cab, { tipo: 'txt', txt: TX.parte2[0], x: X, y: Lh(8), tam: 56, t0: -1, d: 0, cor: K.COR.vermelho }, { tipo: 'txt', txt: TX.parte2[1], x: X, y: Lh(10), tam: 44, t0: -1, d: 0 },
    { tipo: 'risca', x0: X - 10, y0: Lh(9), x1: X + 400, y1: Lh(9) + 6, t0: W('L33', 'mudei') - 0.2, d: 0.45, zig: true },
    { tipo: 'txt', txt: TX.novo, x: X + 10, y: Lh(13), tam: 60, t0: W('L33', 'protocolo'), d: 0.9, cor: K.COR.vermelho }];
  // linha do tempo do relógio interno (L35): 20h .. 2h em [730, 1270], na linha 12
  const hx = (h) => lerp(730, 1270, (h - 20) / 6), yT = Lh(12) + 4;
  m.hx = hx; m.yT = yT;
  P.acampar = [{ tipo: 'txt', txt: TX.acampar[0], x: X, y: Lh(2), tam: 44, t0: W('L34', 'dois'), d: 1.1 },
    { tipo: 'txt', txt: TX.acampar[1], x: X, y: Lh(4), tam: 38, t0: W('L34', 'oito'), d: 0.8 },
    { tipo: 'txt', txt: TX.acampar[2], x: X, y: Lh(5), tam: 38, t0: W('L34', 'lanterna'), d: 0.9 },
    { tipo: 'fig', fn: iconeAcampamento, x: 1080, y: Lh(8), caixa: [1080 - 130, Lh(8) - 125, 1080 + 175, Lh(8) + 115], t0: W('L34', 'acampar'), d: 1.2 },
    { tipo: 'linha', pts: [[730, yT], [1270, yT]], t0: W('L35', 'fim'), d: 0.7, larg: 5, cor: TINTA },
    ...[20, 22, 24, 26].map((h, i) => ({ tipo: 'txt', txt: TX.horas[i], x: hx(h) - 22, y: Lh(14), tam: 30, t0: W('L35', 'fim') + 0.2 + i * 0.1, d: 0.2, semCamera: i > 0 })),
    { tipo: 'fn', som: 'pontos', t1: W('L35', 'adiantado'), t2: W('L35', 'diminuiu'), t0: W('L35', 'relógio'), fn: (g, t) => pontosRelogio(g, t, { t0: W('L35', 'relógio'), t1: W('L35', 'adiantado'), t2: W('L35', 'diminuiu') }), foco: () => ({ x: hx(22.5), y: yT, fim: { x: hx(22.5), y: yT } }), caixa: [hx(20) - 50, yT - 70, hx(26) + 50, yT + 62] },
    { tipo: 'txt', txt: TX.acampar[3], x: hx(21.1), y: Lh(10), tam: 52, t0: W('L35', 'duas'), d: 0.6, cor: K.COR.vermelho, abre: false }];
  P.pergunta = [...cab, { tipo: 'txt', txt: TX.protocolo[3], x: X, y: Lh(7), tam: 42, t0: m.resultado, d: 0.7 },
    { tipo: 'carimbo', linhas: TX.carimbo, x: 1000, y: Lh(10) - 6, t0: m.carimbo, tam: 80 },
    ok(X, 14, m.r1), { tipo: 'txt', txt: TX.receita[0], x: X + 56, y: Lh(14), tam: 40, t0: m.r1 + 0.25, d: 0.8 },
    ok(X, 15, m.r2), { tipo: 'txt', txt: TX.receita[1], x: X + 56, y: Lh(15), tam: 40, t0: m.r2 + 0.25, d: 0.8 },
    ok(X, 16, m.r3), { tipo: 'txt', txt: TX.receita[2], x: X + 56, y: Lh(16), tam: 40, t0: m.r3 + 0.25, d: 0.8 }];
  P.inscreve = [{ tipo: 'txt', txt: TX.ficha[0], x: X, y: Lh(2), tam: 54, t0: m.b.inscreve + 0.2, d: 1.0 },
    { tipo: 'txt', txt: TX.ficha[1], x: X, y: Lh(5), tam: 42, t0: m.fichaT, d: 1.2 },
    { tipo: 'txt', txt: TX.ficha[2], x: X, y: Lh(7), tam: 42, t0: m.ficha2 - 0.2, d: 1.0, cor: K.COR.vermelho },
    ok(X + 370, 7, m.ficha2 + 0.85),
    { tipo: 'carimbo', linhas: TX.semEscolha, x: 1100, y: Lh(10), t0: m.semEscolha, tam: 56, rot: 0.1 }];
  return P;
}
function helice(g, x, y, q) { // fita de DNA desenhada à mão
  const n = 14, h = 280, pts1 = [], pts2 = [];
  for (let i = 0; i <= n * clamp(q); i++) { const u = i / n, yy = y - h / 2 + u * h, a = u * Math.PI * 3; pts1.push([x + Math.sin(a) * 55, yy]); pts2.push([x - Math.sin(a) * 55, yy]); }
  if (pts1.length > 1) { traco(g, pts1, 6, { seed: 2001, tinta: K.COR.caneta, tremor: 0.4 }); traco(g, pts2, 6, { seed: 2002, tinta: '#c8323a', tremor: 0.4 }); }
  for (let i = 1; i < pts1.length - 1; i += 1) traco(g, [pts1[i], pts2[i]], 3, { seed: 2003 + i, tinta: '#7d8796', tremor: 0.3 });
}
function iconeTablet(g, x, y, q) { g.save(); g.globalAlpha = clamp(q * 2); forma(g, [[x - 40, y - 54], [x + 40, y - 54], [x + 40, y + 54], [x - 40, y + 54]], '#2a2833', { seed: 2101, linha: 5, reto: true }); g.fillStyle = '#9fd0ff'; g.fillRect(x - 32, y - 45, 64, 86); g.restore(); }
function iconeLivro(g, x, y, q) { g.save(); g.globalAlpha = clamp(q * 2); K.livro(g, x, y, 92, { aberto: 1 }); g.restore(); }
function iconeAcampamento(g, x, y, q) { // dentro da folha: barraca, fogueira e sol
  g.save(); g.globalAlpha = clamp(q * 1.6);
  AC.barraca(g, x - 40, y + 50, 160, { aberta: 0.5 });
  AC.fogueira(g, x + 100, y + 54, 0.38, 0.7);
  forma(g, elipsePts(x + 140, y - 90, 26, 26, 12), '#ffd23f', { seed: 2201, linha: 4 });
  g.restore();
}
function miniCobaia(g, x, y, e, idade, t) {
  if (e <= 0.01) return;
  const esc = { bebe: 0.16, jovem: 0.2, velha: 0.19 }[idade] * e;
  const pose = idade === 'bebe' ? { ...EXPR.alegre, sq: -0.1 } : idade === 'jovem' ? { ...EXPR.exausto, olheira: 1, maos: [{ x: -30, y: -150 }, { x: 46, y: -176 }] } : { ...EXPR.aliviado, orelha: 0.7, sq: -0.06, rot: 0.08 };
  const r = cobaia(g, x, y + 4, esc, { ...pose, sq: (pose.sq || 0) + 0.02 * Math.sin(t * 5 + x) });
  if (idade === 'jovem' && r.maos[1]) K.celular(g, r.maos[1].x, r.maos[1].y - 8, 14, { rot: -0.15, t });
  if (idade === 'velha') AC.oculos(g, r.olhos, esc);
}
// dois pontos na linha do tempo: "da manhã" e "da noite"; adiantam ~2 h e se aproximam.
// "da manhã" fica acima da linha e "da noite" abaixo; as horas ficam duas linhas abaixo (sem encostar no rótulo).
function pontosRelogio(g, t, it) {
  const m = M;
  if (t < it.t0) return null;
  const q1 = suave(fr(t, it.t1, it.t1 + 1.2)), q2 = suave(fr(t, it.t2, it.t2 + 1.0));
  const manha = lerp(22.5, 20.6, q1) + lerp(0, 0.35, q2), noite = lerp(25.0, 23.0, q1) - lerp(0, 1.1, q2);
  const e = D.voltaAtras(fr(t, it.t0, it.t0 + 0.3));
  for (const [h, cor, rot, dy] of [[manha, '#2f8a4f', TX.acampar[4], -34], [noite, '#6b4fa8', TX.acampar[5], 48]]) {
    const x = m.hx(h);
    g.save(); g.translate(x, m.yT); g.scale(e, e);
    forma(g, elipsePts(0, 0, 18, 18, 12), cor, { seed: 2600 + dy, linha: 4 });
    g.fillStyle = cor; g.font = '30px Kalam'; g.textAlign = 'center'; g.fillText(rot, 0, dy);
    g.restore();
  }
  return null;
}
function bancada(g) {
  g.fillStyle = '#d9dde1'; g.fillRect(-500, -500, 3000, 2200);
  g.fillStyle = 'rgba(120,130,140,0.12)';
  for (let i = 0; i < 260; i++) { g.beginPath(); g.arc(D.hash(i) * 1920, D.hash(i * 3.3) * 1080, 1 + D.hash(i * 7) * 2, 0, Math.PI * 2); g.fill(); }
  forma(g, elipsePts(1640, 860, 110, 110, 18), '#e9e4da', { seed: 900 });
  forma(g, elipsePts(1640, 860, 84, 84, 16), '#4a2e1c', { seed: 901, linha: 3 });
  forma(g, [[1748, 836], [1800, 820], [1810, 890], [1748, 884]], '#e9e4da', { seed: 902 });
}

// ---------------------------------------------------------------- atuação
let ATUA = null;
function atua(m) {
  if (ATUA) return ATUA;
  const A = {};
  // ato 2: na cama no escuro (três posições, cortes secos)
  A.deitada = atuacao([
    ['expr', 'confiante', m.b.apaga, { dur: 0.01, mais: { olheira: 0.3 } }],
    ['pose', { olhoX: 0.9, olhoY: 0 }, m.b.apaga, { dur: 0.01 }],
    ['expr', 'dormindo', m.fechaOlhos, { dur: 0.12, mais: { olheira: 0.3, abre: 0, cantoE: 6, cantoD: 6 } }],
    ['expr', 'assustado', m.abreOlhos, { dur: 0.05, mais: { abre: 0, olheira: 0.35, cantoE: -2, cantoD: -2 } }],
    ['pose', { olhoX: 0.9, olhoY: 0.1 }, m.abreOlhos, { dur: 0.05 }],
    ['reacao', m.abreOlhos],
    ['pose', { olhoX: -0.5, olhoY: 0.4 }, m.abreOlhos + 1.2, { dur: 0.3 }],
    // 22:30: de cabeça para os pés, olhando o teto
    ['expr', 'neutro', m.b.meia1, { dur: 0.01, mais: { palpS: 0, pupila: 0.32, olheira: 0.55, sobr: 0.4, sobrInc: 0.4, cantoE: -3, cantoD: -3 } }],
    ['pose', { olhoX: -0.9, olhoY: 0 }, m.b.meia1, { dur: 0.01 }],
    ['pose', { olhoX: -0.2, olhoY: 0.9 }, m.b.meia1 + 1.4, { dur: 0.3 }],
  ], { seed: 21 });
  A.sentada = atuacao([
    ['expr', 'neutro', m.b.meia2, { dur: 0.01, mais: { palpS: 0, pupila: 0.28, olheira: 0.85, sobr: 0.5, sobrInc: 0.6, cantoE: -5, cantoD: -5 } }],
    ['pose', { maos: null }, m.b.meia2, { dur: 0.01 }],
    ['gesto', 'tranco', m.b.meia2 + 0.05],
    ['gesto', 'olhaCamera', m.b.meia2 + 0.8, { dur: 1.4 }],
    // L22: o celular embaixo do cobertor
    ['expr', 'neutro', m.b.conseguir, { dur: 0.01, mais: { palpS: 0.35, pupila: 0.4, olheira: 0.85, olhoX: 0.3, olhoY: 0.6 } }],
    ['pose', { maos: [{ x: -30, y: -150 }, { x: 46, y: -176 }], gesto: 'segura o celular', contatoMao: [false, true], olhoX: 0.3, olhoY: 0.6 }, m.b.conseguir, { dur: 0.01 }],
    ['expr', 'deslumbrado', m.celAcende + 0.15, { dur: 0.2, mais: { olheira: 0.85, olhoX: 0.3, olhoY: 0.6, brilho: 0.6 } }],
    // ato 3: celular de novo (L30) e o "pedacinho de sol" (L32)
    ['expr', 'neutro', m.b.celular, { dur: 0.01, mais: { palpS: 0.4, pupila: 0.42, olheira: 0.7, olhoX: 0.3, olhoY: 0.6, cantoE: 6, cantoD: 6 } }],
    ['expr', 'neutro', m.b.sol, { dur: 0.01, mais: { palpS: 0.3, pupila: 0.44, olheira: 0.7, olhoX: 0.3, olhoY: 0.6, cantoE: 6, cantoD: 6 } }],
    ['expr', 'neutro', m.vira0, { dur: 0.4, mais: { palpS: 0.62, palpI: 0.3, pupila: 0.2, olheira: 0.7, olhoX: 0.3, olhoY: 0.6, sobr: -0.4, sobrInc: -0.3, cantoE: 4, cantoD: 4 } }],
    ['reacao', m.vira0 + 0.4],
    ['gesto', 'olhaCamera', T_FIM('sol') - 1.4, { dur: 1.3 }],
  ], { seed: 22 });
  // ato 4 e 6: de pé no acampamento
  A.pe = atuacao([
    ['expr', 'desconfiado', m.b.trouxe, { dur: 0.01 }],
    ['pose', { vira: 0.4, olhoX: 0.9, olhoY: -0.6, maos: [{ x: -30, y: -150 }, { x: 46, y: -176 }], gesto: 'segura o celular', contatoMao: [false, true] }, m.b.trouxe, { dur: 0.01 }],
    ['gesto', 'susto', m.tenda, { forca: 0.7 }],
    ['reacao', m.tenda],
    ['pose', { vira: 0.5, olhoX: 1, olhoY: 0.3 }, m.tenda + 0.4, { dur: 0.3 }],
    ['expr', 'deslumbrado', m.fogoChega + 0.2, { dur: 0.2 }],
    ['gesto', 'olhaCamera', T_FIM('trouxe') - 1.3, { dur: 1.2 }],
    // regras: lâmpada acende (aperta os olhos), a luva tira o celular, boceja
    ['expr', 'neutro', m.solLiga + 0.05, { dur: 0.06, mais: { palpS: 0.75, palpI: 0.4, pupila: 0.2, sobr: -0.5, sobrInc: -0.6, cantoE: -4, cantoD: -4 } }],
    ['pose', { vira: 0.1, olhoX: 0, olhoY: -0.5 }, m.solLiga + 0.05, { dur: 0.1 }],
    ['reacao', m.solLiga],
    ['expr', 'culpado', m.pegaCel, { dur: 0.15 }],
    ['pose', { maos: [null, { x: 210, y: -310 }], gesto: null, olhoX: 0.9, olhoY: -0.9, vira: 0.45 }, m.pegaCel + 0.05, { dur: 0.25 }],
    ['pose', { maos: null, olhoX: 0.6, olhoY: 0.2 }, m.tampa + 0.1, { dur: 0.3 }],
    ['expr', 'sonolento', m.boceja0, { dur: 0.3, mais: { abre: 1, olheira: 0.4 } }],
    ['gesto', 'espreguica', m.boceja0, { dur: 1.2 }],
    ['expr', 'sonolento', m.boceja0 + 1.0, { dur: 0.3, mais: { abre: 0, olheira: 0.4 } }],
    // dia 1: 23:30, acordada olhando o fogo
    ['expr', 'neutro', m.b.acamp1, { dur: 0.01, mais: { palpS: 0.15, pupila: 0.5, olhoX: 0.9, olhoY: 0.5, olheira: 0.4, cantoE: 6, cantoD: 6 } }],
    ['pose', { vira: 0.55, maos: null }, m.b.acamp1, { dur: 0.01 }],
    ['gesto', 'olhaCamera', T_FIM('acamp1') - 1.3, { dur: 1.2 }],
    // dia 4: 22:40, boceja
    ['expr', 'sonolento', m.b.acamp4, { dur: 0.01, mais: { olheira: 0.25 } }],
    ['pose', { vira: 0.3 }, m.b.acamp4, { dur: 0.01 }],
    ['expr', 'sonolento', m.boceja4, { dur: 0.3, mais: { abre: 1, olheira: 0.25 } }],
    ['gesto', 'espreguica', m.boceja4, { dur: 1.3 }],
    ['expr', 'dormindo', m.boceja4 + 1.2, { dur: 0.5, mais: { olheira: 0.2 } }],
    ['gesto', 'cochilo', m.boceja4 + 1.3, { dur: 6, amp: 0.05 }],
    // manhã: sai da barraca, espreguiça, aperta o despertador antes de tocar
    ['expr', 'sonolento', m.b.acordou, { dur: 0.01, mais: { olheira: 0 } }],
    ['gesto', 'pulo', m.abreTenda, { alt: 50 }],
    ['expr', 'aliviado', m.abreTenda + 0.2, { dur: 0.3, mais: { olheira: 0 } }],
    ['gesto', 'espreguica', m.espreguica - 0.2, { dur: 1.4 }],
    ['pose', { vira: -0.35, olhoX: -0.8, olhoY: 0.6, maos: [{ x: -170, y: -130 }, null] }, m.aperta - 0.55, { dur: 0.3 }],
    ['pose', { maos: [{ x: -160, y: -128 }, null], gesto: 'aperta o despertador', contatoMao: [true, false] }, m.aperta, { dur: 0.06 }],
    ['pose', { maos: null, gesto: null }, m.aperta + 0.4, { dur: 0.3 }],
    ['expr', 'confiante', m.aperta + 0.35, { dur: 0.2, mais: { olheira: 0 } }],
    ['pose', { vira: 0, olhoX: 0, olhoY: 0.05 }, m.aperta + 0.55, { dur: 0.3 }],
    // verdade: as letras ficam; ela sorri
    ['expr', 'alegre', m.b.verdade + 0.2, { dur: 0.3, mais: { olheira: 0 } }],
    ['pose', { olhoX: 0, olhoY: -0.85 }, m.otimoFica + 0.3, { dur: 0.3 }],
    ['pose', { olhoX: 0, olhoY: 0.05, maos: [null, { x: 165, y: -265 }], maoForma: [null, 'joinha'] }, m.otimoFica + 1.4, { dur: 0.25 }],
    ['reacao', m.otimoFica + 1.4],
    // sete: espreguiça feliz de manhã
    ['expr', 'alegre', m.b.sete, { dur: 0.01, mais: { olheira: 0 } }],
    ['pose', { maos: null, maoForma: [null, null], vira: -0.3, olhoX: -0.9, olhoY: 0.3 }, m.b.sete, { dur: 0.01 }],
    ['gesto', 'espreguica', m.b.sete + 0.3, { dur: 1.4 }],
    ['gesto', 'pulo', m.adesivo + 0.3, { alt: 60 }],
    ['pose', { vira: 0, olhoX: 0, olhoY: 0.05 }, m.adesivo + 0.3, { dur: 0.2 }],
    // próximo: olha o calendário, risca o dia 1
    ['expr', 'determinado', m.b.proximo, { dur: 0.01, mais: { olheira: 0 } }],
    ['pose', { vira: 0.45, olhoX: 1, olhoY: -0.3, maos: null }, m.calChega, { dur: 0.3 }],
    ['pose', { olhoX: 1, olhoY: 0.2, gesto: 'risca o calendário', contatoMao: [false, true] }, m.risca0 - 0.3, { dur: 0.01 }],
    ['gesto', 'olhaCamera', m.risca1 + 0.3, { dur: 1.3 }],
    ['expr', 'confiante', m.risca1 + 0.35, { dur: 0.2 }],
  ], { seed: 23 });
  ATUA = A;
  return A;
}
let T_ = null;
const T_FIM = (id) => T_.B(id).fim;

// ---------------------------------------------------------------- hora no relógio de cada cena
function horaEm(t, bl) {
  const m = M;
  const h = { apaga: 22 * 60 + fr(t, m.b.apaga, m.f.apaga) * 4, meia1: 22 * 60 + 30, meia2: 24 * 60, conseguir: 24 * 60 + 2, celular: 24 * 60 + 5, sol: 24 * 60 + 6,
    trouxe: 18 * 60, regras: 7 * 60, acamp1: 23 * 60 + 30, acamp4: 22 * 60 + 40, acamp7: 22 * 60 + 10,
    acordou: t < m.aperta + 0.4 ? 5 * 60 + 58 + fr(t, m.b.acordou, m.aperta + 0.4) * 2 : 6 * 60, verdade: 6 * 60 + 1, sete: 7 * 60, proximo: 7 * 60 + 2, contar: 7 * 60 + 3 }[bl];
  return h ?? 22 * 60;
}

// ---------------------------------------------------------------- cenário do quarto (ato 2 e 3): abajur e luz
function quarto(g, t, cam, bl) {
  const m = M, A = atua(m);
  const acesa = bl === 'apaga' ? t < m.apaga : false;
  CAM.camada(g, cam, 0.6, () => H.fundoHabitat(g, true));
  CAM.camada(g, cam, 1, () => {
    g.drawImage(H.chao(), -240, HB.chao - 40);
    H.bebedouro(g); H.pote(g);
    H.cama(g); H.criadoMudo(g); H.abajur(g, acesa);
    K.despertador(g, HB.relogio.x, HB.relogio.y, HB.relogio.r, { min: horaEm(t, bl) });
    if (inteira(cam, HB.etiqueta.x, HB.etiqueta.y)) K.etiqueta(g, HB.etiqueta.x, HB.etiqueta.y, TX.etiqParte2, { tam: 40 });
    const C = HB.cama;
    if (bl === 'apaga') { // deitada de lado, cabeça no travesseiro
      deitada(g, 600, 520, -Math.PI / 2, A.deitada(t));
      AC.cobertorDeitado(g, 430, 712, 452, C.estrado + 30, { ondas: Math.sin(t * 1.2) * 2 });
    } else if (bl === 'meia1') { // ao contrário: cabeça nos pés da cama
      deitada(g, 300, 520, Math.PI / 2, A.deitada(t));
      AC.cobertorDeitado(g, 186, 440, 452, C.estrado + 30, {});
    } else { // sentada (meia2: abraça o travesseiro; conseguir/celular/sol: celular)
      const p = A.sentada(t);
      if (bl === 'conseguir') capuzFundo(g);
      const r = cobaia(g, CAMA.x, CAMA.y, CAMA.esc, p);
      if (bl !== 'meia2' && r.maos[1]) celularEm(g, t, r, bl);
      H.cobertor(g);
      if (bl === 'conseguir') capuz(g, r, t);
    }
    H.vidro(g, true);
    const L = bl === 'apaga' ? luvaInterruptor(t) : null;
    if (L) K.luva(g, L.x, L.y, -Math.PI / 2, { pinca: 0.2, esc: 0.9, aponta: 1 });
  });
  // luz: com o abajur aceso (como no ato 1); apagado, só o luar frio da janela e a tela
  const sx = (x) => 960 + (x - cam.cx) * cam.z, sy = (y) => 540 + (y - cam.cy) * cam.z;
  if (acesa) { LZ.luz(g, sx(HB.abajur.x), sy(500), 1400 * cam.z, '#fff3dc', '#4a4a6e'); LZ.brilho(g, sx(HB.abajur.x), sy(490), 380 * cam.z, '#ffcc77', 0.45); }
  else { LZ.luz(g, sx(560), sy(420), 1500 * cam.z, '#9aa6d6', '#1d2140', '#5a6290'); }
  if (['conseguir', 'celular', 'sol'].includes(bl)) {
    const forte = bl === 'sol' ? 0.55 * fr(t, m.vira0, m.vira0 + 0.5) : 0;
    const liga = bl === 'conseguir' ? fr(t, m.celAcende, m.celAcende + 0.12) : 1;
    LZ.brilho(g, sx(CAMA.x + 40), sy(CAMA.y - 300), (300 + 260 * forte) * cam.z, forte > 0 ? `rgb(${Math.round(lerp(140, 255, forte))},${Math.round(lerp(200, 225, forte))},${Math.round(lerp(255, 120, forte))})` : '#8cc8ff', (0.55 + 0.35 * forte) * liga);
  }
}
function deitada(g, x, y, ang, pose) { g.save(); g.translate(x, y); g.rotate(ang); cobaia(g, 0, 0, 0.8, { ...pose, maos: null }); g.restore(); }
// o cobertor puxado por cima da cabeça (22/11/2026): um arco que cobre as orelhas e o alto da cabeça,
// com o lado de dentro escuro; a abertura mostra só o rosto e deixa as mãos e o celular livres.
function arcoCapuz(rx, ry, cy, ini, fim, n = 18) { const o = []; for (let i = 0; i <= n; i++) { const a = lerp(ini, fim, i / n); o.push([CAMA.x + Math.cos(a) * rx, CAMA.y + cy + Math.sin(a) * ry]); } return o; }
function capuzFundo(g) { // o escuro de dentro do capuz (atrás da cabeça)
  forma(g, [...arcoCapuz(172, 160, -250, Math.PI, 2 * Math.PI), [CAMA.x + 166, CAMA.y - 100], [CAMA.x - 166, CAMA.y - 100]], '#1f2a4a', { seed: 708, linha: 0, reto: true });
}
function capuz(g, r, t) {
  const fora = [[CAMA.x - 168, CAMA.y - 92], ...arcoCapuz(176, 166, -250, Math.PI, 2 * Math.PI), [CAMA.x + 168, CAMA.y - 92]];
  const dentro = [[CAMA.x + 112, CAMA.y - 100], ...arcoCapuz(112, 96, -218, 2 * Math.PI, Math.PI), [CAMA.x - 112, CAMA.y - 100]];
  forma(g, [...fora, ...dentro], '#5b7bb5', { seed: 707, reto: true });
  D.traco(g, arcoCapuz(150, 140, -250, Math.PI * 1.15, Math.PI * 1.85), 4, { seed: 709, tinta: '#49669e', tremor: 0.5 });
}
// a etiqueta do dia só aparece se couber inteira no quadro (nada de "pedacinho" na borda)
function inteira(cam, x, y) {
  const sx = (wx) => 960 + (wx - cam.cx) * cam.z, sy = (wy) => 540 + (wy - cam.cy) * cam.z;
  return sx(x - 96) >= 0 && sx(x + 96) <= 1920 && sy(y - 60) >= 0 && sy(y + 46) <= 1080;
}
function celularEm(g, t, r, bl) {
  K.celular(g, r.maos[1].x + 2, r.maos[1].y - 34, 58, { rot: -0.15, t, acesa: bl === 'conseguir' ? fr(t, M.celAcende, M.celAcende + 0.12) : 1 });
  if (bl === 'sol') { // a tela vira um pedacinho de sol
    const q = suave(fr(t, M.vira0, M.vira0 + 0.6));
    if (q > 0) {
      const x = r.maos[1].x + 2, y = r.maos[1].y - 34;
      g.save(); g.globalAlpha = q; g.translate(x, y); g.rotate(t * 0.6);
      for (let i = 0; i < 10; i++) { g.rotate(Math.PI / 5); traco(g, [[0, -46], [0, -46 - 34 * q]], 8, { seed: 2700 + i, tinta: '#ffc93c', tremor: 0.4 }); }
      g.restore();
      g.save(); g.globalAlpha = q; forma(g, elipsePts(x, y, 38, 38, 14), '#ffd23f', { seed: 2711, linha: 5 }); g.restore();
    }
  }
}
function luvaInterruptor(t) { // a luva desce, aperta o botão do abajur e sobe
  const m = M;
  if (t < m.apaga - 1.0 || t > m.apaga + 1.0) return null;
  const desce = saida(fr(t, m.apaga - 0.95, m.apaga - 0.05)), sobe = entrada(fr(t, m.apaga + 0.2, m.apaga + 1.0));
  return { x: HB.abajur.x + 4, y: lerp(-260, HB.abajur.base - 250, desce) + 14 * pulso(t, m.apaga, 0.1) - 560 * sobe };
}

// ---------------------------------------------------------------- raio X
let OFF = null, OFF2 = null;
function raioX(g, t, cam, bl) {
  const m = M;
  if (!OFF) { OFF = createCanvas(1920, 1080); OFF2 = createCanvas(1920, 1080); }
  g.fillStyle = '#0a1828'; g.fillRect(0, 0, 1920, 1080);
  // grade de "monitor"
  g.save(); g.strokeStyle = 'rgba(127,243,255,0.06)'; g.lineWidth = 2;
  for (let x = 0; x < 1920; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1080); g.stroke(); }
  for (let y = 0; y < 1080; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(1920, y); g.stroke(); }
  g.restore();
  const tres = bl === 'cadaum' && t > m.cada - 0.2;
  const lista = tres ? [{ x: 600, min: 21 * 60 + 30 }, { x: 960, min: 23 * 60 }, { x: 1320, min: 25 * 60 }] : [{ x: 960, min: bl === 'fabrica' ? 25 * 60 : 22 * 60 + lerp(0, 180, suave(fr(t, m.relInterno, m.relInterno + 1.6))) }];
  const entra3 = tres ? D.voltaAtras(fr(t, m.cada - 0.2, m.cada + 0.25)) : 1;
  const o = OFF.getContext('2d');
  o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 1920, 1080);
  CAM.camada(o, cam, 1, () => {
    lista.forEach((c, i) => {
      const esc = (tres ? 0.62 : 0.95) * (tres && i !== 1 ? entra3 : 1);
      const pose = bl === 'fabrica' && t > m.etiqFab + 0.25 ? { ...EXPR.desconfiado, olhoX: 0, olhoY: 0.9, vira: 0 } : { ...EXPR.neutro, olhoX: tres ? (i - 1) * -0.6 : 0, olhoY: 0.1 };
      cobaia(o, c.x, 960, esc, { ...pose, sq: 0.008 * Math.sin(t * 2 + i) });
    });
  });
  // corpo: silhueta azul translúcida
  const o2 = OFF2.getContext('2d');
  o2.setTransform(1, 0, 0, 1, 0, 0); o2.globalCompositeOperation = 'source-over'; o2.clearRect(0, 0, 1920, 1080);
  o2.drawImage(OFF, 0, 0); o2.globalCompositeOperation = 'source-in'; o2.fillStyle = 'rgba(40,110,160,0.55)'; o2.fillRect(0, 0, 1920, 1080);
  g.drawImage(OFF2, 0, 0);
  // traço: a tinta vira linha ciano que brilha
  g.save(); g.globalCompositeOperation = 'screen'; g.filter = 'grayscale(1) invert(1) contrast(3.5) brightness(0.9) sepia(1) hue-rotate(150deg) saturate(5)';
  g.drawImage(OFF, 0, 0); g.restore();
  // relógios internos no peito
  CAM.camada(g, cam, 1, () => {
    lista.forEach((c, i) => {
      const esc = (tres ? 0.62 : 0.95) * (tres && i !== 1 ? entra3 : 1);
      if (bl === 'dentro' && t < m.relInterno - 0.2) return;
      const ap = bl === 'dentro' ? D.voltaAtras(fr(t, m.relInterno - 0.2, m.relInterno + 0.2)) : 1;
      AC.relogioInterno(g, c.x, 960 - 150 * esc, 60 * esc * ap, c.min, { cor: '#ffe07a', pulso: 0.5 + 0.5 * Math.sin(t * 6) });
      if (tres) { g.save(); g.fillStyle = '#ffe07a'; g.font = '44px Kalam'; g.textAlign = 'center'; g.globalAlpha = entra3; g.fillText(TX.horasInternas[i], c.x, 960 + 70); g.restore(); }
    });
    // o despertador "de fora", que ela não obedece: continua no início de L24 e some suave quando a câmera volta ao peito
    const aDesp = bl === 'dentro' ? 1 : bl === 'cadaum' && !tres ? 1 - fr(t, m.decide - 0.3, m.decide + 0.25) : 0;
    if (aDesp > 0) {
      g.save(); g.globalAlpha = aDesp;
      K.despertador(g, 1460, 700, 80, { min: 22 * 60 });
      g.fillStyle = '#cfe7ff'; g.font = '40px Kalam'; g.textAlign = 'center'; g.fillText(TX.despertadorFora, 1460, 840); g.restore();
    }
    if (bl === 'fabrica') AC.etiquetaFabrica(g, 960, 960 - 200, TX.fabrica, { entra: fr(t, m.etiqFab - 0.12, m.etiqFab) });
  });
  // varredura (entrada do raio X)
  if (bl === 'dentro') {
    const q = fr(t, m.scan, m.scan + 0.9);
    if (q < 1) {
      const y = lerp(-60, 1140, q);
      g.save(); g.fillStyle = '#05101c'; g.fillRect(0, y, 1920, 1140 - y); g.restore();
      g.save(); g.globalCompositeOperation = 'screen'; const gr = g.createLinearGradient(0, y - 60, 0, y + 10); gr.addColorStop(0, 'rgba(127,243,255,0)'); gr.addColorStop(1, 'rgba(127,243,255,0.9)'); g.fillStyle = gr; g.fillRect(0, y - 60, 1920, 70); g.restore();
    }
  }
  // painel do aparelho: cantos, régua e leitura do relógio interno (mexe o tempo todo, discreto)
  g.save(); g.strokeStyle = 'rgba(127,243,255,0.55)'; g.lineWidth = 5;
  for (const [x, y, dx, dy] of [[70, 70, 1, 1], [1850, 70, -1, 1], [70, 1010, 1, -1], [1850, 1010, -1, -1]]) { g.beginPath(); g.moveTo(x, y + dy * 70); g.lineTo(x, y); g.lineTo(x + dx * 70, y); g.stroke(); }
  const yv = 120 + ((t * 0.32) % 1) * 840; // linha de leitura que desce sem parar
  g.globalCompositeOperation = 'screen'; const gv = g.createLinearGradient(0, yv - 40, 0, yv); gv.addColorStop(0, 'rgba(127,243,255,0)'); gv.addColorStop(1, 'rgba(127,243,255,0.22)'); g.fillStyle = gv; g.fillRect(90, yv - 40, 1740, 40);
  g.globalCompositeOperation = 'source-over';
  g.fillStyle = 'rgba(127,243,255,0.75)'; g.font = '26px Archivo'; g.textAlign = 'left';
  const relMin = lista.length === 1 ? lista[0].min : 23 * 60;
  const hh = Math.floor(relMin / 60) % 24, mm = Math.floor(relMin % 60);
  g.fillText(`RELÓGIO INTERNO  ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`, 110, 120);
  g.fillText(`SCAN ${String(Math.floor((t * 7) % 100)).padStart(2, '0')}%`, 1650, 120);
  for (let i = 0; i < 36; i++) { const hgt = 8 + 26 * Math.abs(Math.sin(t * 3 + i * 0.7)) * (0.5 + 0.5 * Math.sin(i * 1.3)); g.fillRect(110 + i * 12, 1000 - hgt, 6, hgt); }
  g.restore();
  // linhas de tela
  g.save(); g.globalAlpha = 0.07; g.fillStyle = '#000'; for (let y = (t * 40) % 6; y < 1080; y += 6) g.fillRect(0, y, 1920, 2); g.restore();
}

// ---------------------------------------------------------------- acampamento (ato 4 a 6)
function luzDoDia(t, bl) {
  const m = M;
  if (bl === 'trouxe') return 0;
  if (bl === 'regras') return t < m.solLiga ? 0 : t < m.solDesliga ? 1 : 0;
  if (['acamp1', 'acamp4', 'acamp7'].includes(bl)) return 0;
  if (bl === 'acordou') return fr(t, m.solManha, m.solManha + 0.4);
  return 1;
}
function fogoAceso(t, bl) {
  const m = M;
  if (bl === 'regras') return fr(t, m.fogoAcende, m.fogoAcende + 0.3);
  if (bl === 'acamp7') return 0.55;
  if (['acamp1', 'acamp4'].includes(bl)) return 1;
  return 0;
}
function acampamento(g, t, cam, bl) {
  const m = M, A = atua(m);
  const dia = luzDoDia(t, bl), fogo = fogoAceso(t, bl);
  CAM.camada(g, cam, 0.6, () => {
    g.drawImage(H.fundo('noite'), -240, -210);
    if (dia > 0) { g.save(); g.globalAlpha = dia; g.drawImage(H.fundo('dia'), -240, -210); g.restore(); }
  });
  CAM.camada(g, cam, 1, () => {
    g.drawImage(H.chao(), -240, HB.chao - 40);
    H.bebedouro(g); H.pote(g);
    H.cama(g); H.criadoMudo(g); H.cobertor(g);
    // caixa do celular no criado-mudo (no lugar do abajur)
    const tampaQ = bl === 'regras' ? (t < m.celCaixa ? 0 : fr(t, m.tampa - 0.15, m.tampa)) : 1;
    if (bl !== 'trouxe') AC.caixa(g, 880, HB.criado.topo - 14, 150, { tampa: tampaQ, texto: TX.caixa });
    if (bl === 'trouxe') H.abajur(g, true);
    // barraca
    const tendaQ = bl === 'trouxe' ? fr(t, m.tenda - 0.45, m.tenda) : 1;
    if (tendaQ > 0) { // a luva solta em y = 130 e a barraca cai até o chão
      const y = bl === 'trouxe' && t < m.tenda ? lerp(130, BARRACA.y, entrada(tendaQ)) : BARRACA.y + (bl === 'trouxe' ? 10 * Math.exp(-(t - m.tenda) * 12) * Math.sin((t - m.tenda) * 30) : 0);
      const aberta = bl === 'acamp7' ? 0 : bl === 'acordou' ? fr(t, m.abreTenda - 0.2, m.abreTenda + 0.2) : 0.7;
      AC.barraca(g, BARRACA.x, y, BARRACA.larg, { aberta, noite: dia < 0.5 ? 1 : 0 });
    }
    // fogueira
    const fogoQ = bl === 'trouxe' ? fr(t, m.fogoChega - 0.5, m.fogoChega) : 1;
    if (fogoQ > 0) AC.fogueira(g, FOGO.x, bl === 'trouxe' && t < m.fogoChega ? lerp(60, FOGO.y, entrada(fogoQ)) : FOGO.y, 0.9, t, { acesa: fogo });
    // despertador no chão
    K.despertador(g, RELOGIO_CHAO.x, RELOGIO_CHAO.y, RELOGIO_CHAO.r, { min: horaEm(t, bl), t, toca: 0 });
    // etiqueta do dia
    const tag = { acamp1: ['DIA 1', m.tagA1], acamp4: ['DIA 4', m.tagA4], acamp7: ['DIA 7', m.tagA7], acordou: ['DIA 7', -1], verdade: ['DIA 7', -1], sete: ['DIA 7', -1], proximo: [t > m.trocaTag ? TX.etiq21 : 'DIA 7', m.trocaTag], contar: [TX.etiq21, -1] }[bl];
    if (tag && inteira(cam, ETIQ.x, ETIQ.y)) K.etiqueta(g, ETIQ.x, ETIQ.y, tag[0], { entra: tag[1] < 0 ? 1 : fr(t, tag[1], tag[1] + 0.25), tam: tag[0].length > 6 ? 42 : 54 });
    // livro "ACORDE ÀS 5" encostado no criado-mudo (o adesivo "7" entra no ato 5)
    if (['sete', 'proximo', 'contar'].includes(bl)) livroComAdesivo(g, t, bl);
    // a Cobaia
    let r = null;
    if (bl !== 'acamp7' && !(bl === 'acordou' && t < m.abreTenda)) {
      const p = A.pe(t);
      if (bl === 'contar') { const cal = calendarioEm(t); if (cal.alvo) p.maos = [null, { x: (cal.alvo.x - PE.x) / PE.esc, y: (cal.alvo.y - PE.y) / PE.esc }]; }
      const saindo = bl === 'acordou' ? D.saida(fr(t, m.abreTenda, m.abreTenda + 0.5)) : 1;
      const x = bl === 'acordou' ? lerp(BARRACA.x, PE.x, saindo) : PE.x;
      r = cobaia(g, x, PE.y, PE.esc, p);
      if (['trouxe'].includes(bl) || (bl === 'regras' && t < m.pegaCel + 0.05)) if (r.maos[1]) K.celular(g, r.maos[1].x + 4, r.maos[1].y - 36, 62, { rot: -0.2, t });
      if (bl === 'contar' && r.maos[1]) traco(g, [[r.maos[1].x - 4, r.maos[1].y + 10], [r.maos[1].x + 10, r.maos[1].y - 26]], 10, { seed: 2801, tinta: '#c8323a' }); // giz de cera
    }
    if (bl === 'acamp7') zzz(g, t);
    if (bl === 'verdade') m.Fv.desenha(g, t, {});
    if (['proximo', 'contar'].includes(bl)) calendarioEm(t, g);
    // lâmpada "sol" presa na borda do vidro (chega no fim do "trouxe")
    const lampQ = bl === 'trouxe' ? fr(t, m.lampChega - 1.1, m.lampChega) : 1; // a luva traz a lâmpada na mão até prender
    if (lampQ > 0) AC.lampadaSol(g, SOL.x, bl === 'trouxe' && t < m.lampChega ? lerp(-150, SOL.y, suave(lampQ)) : SOL.y, { acesa: dia });
    AC.coneSol(g, SOL.x, SOL.y + 100, dia * 0.8);
    H.vidro(g, dia < 0.5);
    const L = luvaAcamp(t, bl);
    if (L) {
      if (L.leva === 'barraca') AC.barraca(g, L.x, L.y + 330, BARRACA.larg, { aberta: 0.7, noite: 1 });
      if (L.leva === 'fogo') AC.fogueira(g, L.x, L.y + 210, 0.9, t, { acesa: 0 });
      if (L.leva === 'celular') K.celular(g, L.x, L.y + 120, 62, { rot: 0.3, t });
      if (L.leva === 'adesivo') AC.adesivo(g, L.x, L.y + 120, 26, '7');
      K.luva(g, L.x, L.y, L.ang ?? -Math.PI / 2, { pinca: L.pinca ?? 0.8, esc: 0.9 });
    }
  });
  // luz
  const sx = (x) => 960 + (x - cam.cx) * cam.z, sy = (y) => 540 + (y - cam.cy) * cam.z;
  if (dia > 0.01) { LZ.luz(g, sx(SOL.x), sy(560), 1800 * cam.z, '#fffdf2', lerp(0, 1, dia) > 0.5 ? '#c9c4cc' : '#4a4a6e', '#ece6dc'); LZ.brilho(g, sx(SOL.x), sy(400), 700 * cam.z, '#fff4c8', 0.35 * dia); }
  else if (fogo > 0.01) { const fl = 1 + 0.06 * Math.sin(t * 11) + 0.04 * Math.sin(t * 27); LZ.luz(g, sx(FOGO.x), sy(780), 1250 * cam.z * fl, '#ffe2b8', '#241a2c', '#a87a6a'); LZ.brilho(g, sx(FOGO.x), sy(760), 480 * cam.z * fl, '#ff9a3c', 0.5 * fogo); }
  else if (bl === 'trouxe') { LZ.luz(g, sx(HB.abajur.x), sy(500), 1400 * cam.z, '#fff3dc', '#4a4a6e'); LZ.brilho(g, sx(HB.abajur.x), sy(490), 380 * cam.z, '#ffcc77', 0.45); }
  else LZ.luz(g, sx(1300), sy(500), 1500 * cam.z, '#8e98c8', '#1a1d38', '#4e5584');
}
function zzz(g, t) {
  for (const t0 of M.zzz) {
    const u = t - t0; if (u < 0 || u > 2.4) continue;
    const x = BARRACA.x - 40 + u * 70 + Math.sin(u * 3) * 14, y = BARRACA.y - 300 - u * 110;
    g.save(); g.globalAlpha = Math.min(1, u * 3, (2.4 - u) * 2);
    require('../../motor/letras').peca(g, 'Z', x, y, 54 + u * 14, { r: -0.2 + Math.sin(u * 2) * 0.15 });
    g.restore();
  }
}
function livroComAdesivo(g, t, bl) {
  const x = 700, y = 760, k = 140 / 200;
  K.livro(g, x, y, 140, { titulo: TX.capa, rot: -0.12 });
  const q = bl === 'sete' ? fr(t, M.adesivo - 0.1, M.adesivo) : 1;
  if (q > 0) { g.save(); g.translate(x, y); g.rotate(-0.12); AC.adesivo(g, 40 * k, -36 * k, 24, '7', { entra: q, rot: 0.1 }); g.restore(); }
}
function calendarioEm(t, g) {
  const m = M;
  const ent = D.saida(fr(t, m.calChega - 0.6, m.calChega));
  const cx = 1386, cy = lerp(-200, 656, ent);
  const marcados = t > m.risca0 ? 1 : 0, q = fr(t, m.risca0, m.risca1);
  const cfg = { marcados, q, titulo: TX.calendario, esc: 0.62 };
  let res;
  if (g) { res = AC.calendario(g, cx, cy, cfg); K.luva(g, cx + 4, cy - 70 - 40, -Math.PI / 2, { pinca: 0.9, esc: 0.75 }); }
  else { const c = createCanvas(4, 4).getContext('2d'); res = AC.calendario(c, cx, cy, cfg); }
  const cel = res.celula(0);
  // a mão vai até o canto da célula antes de começar, segue a ponta durante o X e fica no fim
  let alvo = null;
  if (t > m.risca0 - 0.35 && t < m.risca1 + 0.25) alvo = res.ponta || (t <= m.risca0 ? { x: cel.x - 10, y: cel.y - 8 } : { x: cel.x - 10, y: cel.y + 10 });
  return { alvo };
}
function luvaAcamp(t, bl) {
  const m = M;
  if (bl === 'trouxe') {
    if (t > m.tenda - 1.4 && t < m.tenda + 0.9) { const d = suave(fr(t, m.tenda - 1.4, m.tenda - 0.45)), s = entrada(fr(t, m.tenda + 0.05, m.tenda + 0.9)); return { x: BARRACA.x, y: lerp(-500, -200, d) - 400 * s, leva: t < m.tenda - 0.45 ? 'barraca' : null }; }
    if (t > m.fogoChega - 1.2 && t < m.fogoChega + 0.8) { const d = suave(fr(t, m.fogoChega - 1.2, m.fogoChega - 0.5)), s = entrada(fr(t, m.fogoChega + 0.1, m.fogoChega + 0.8)); return { x: FOGO.x, y: lerp(-400, -150, d) - 300 * s, leva: t < m.fogoChega - 0.5 ? 'fogo' : null }; }
    if (t > m.lampChega - 1.1 && t < m.lampChega + 0.9) { const d = suave(fr(t, m.lampChega - 1.1, m.lampChega)), s = entrada(fr(t, m.lampChega + 0.15, m.lampChega + 0.9)); return { x: SOL.x + 40, y: lerp(-300, SOL.y - 150, d) - 400 * s, pinca: 0.9 }; }
  }
  if (bl === 'regras' && t > m.pegaCel - 0.8 && t < m.tampa + 0.9) {
    // desce até a mão dela, pega o celular, leva até a caixa, solta, fecha a tampa, sobe
    const maoDela = { x: PE.x + 50 * PE.esc, y: PE.y - 212 * PE.esc }; // onde está o celular na mão dela
    const caixa = { x: 880, y: HB.criado.topo - 190 };
    const d = suave(fr(t, m.pegaCel - 0.8, m.pegaCel)), leva = suave(fr(t, m.pegaCel + 0.1, m.celCaixa - 0.1)), s = entrada(fr(t, m.tampa + 0.1, m.tampa + 0.9));
    const p = t < m.pegaCel + 0.1 ? { x: maoDela.x, y: lerp(-300, maoDela.y - 120, d) } : { x: lerp(maoDela.x, caixa.x, leva), y: lerp(maoDela.y - 120, caixa.y, leva) - Math.sin(Math.PI * leva) * 120 };
    return { x: p.x, y: p.y - 500 * s, leva: t > m.pegaCel && t < m.celCaixa ? 'celular' : null, pinca: t > m.pegaCel && t < m.celCaixa ? 0.9 : 0.3 };
  }
  if (bl === 'sete' && t > m.adesivo - 1.0 && t < m.adesivo + 0.8) {
    const alvo = { x: 700 + 28, y: 760 - 25 - 120 };
    const d = suave(fr(t, m.adesivo - 1.0, m.adesivo)), s = entrada(fr(t, m.adesivo + 0.1, m.adesivo + 0.8));
    return { x: alvo.x, y: lerp(-300, alvo.y, d) + 10 * pulso(t, m.adesivo, 0.1) - 500 * s, leva: t < m.adesivo ? 'adesivo' : null, pinca: t < m.adesivo ? 0.9 : 0.2 };
  }
  if (bl === 'proximo' && t > m.trocaTag - 0.9 && t < m.trocaTag + 0.7) {
    const d = suave(fr(t, m.trocaTag - 0.9, m.trocaTag)), s = entrada(fr(t, m.trocaTag + 0.1, m.trocaTag + 0.7));
    return { x: ETIQ.x + 20, y: lerp(-250, ETIQ.y - 110, d) + 10 * pulso(t, m.trocaTag, 0.1) - 400 * s, pinca: 0.2 };
  }
  return null;
}

// ---------------------------------------------------------------- tela final (12 s: espaço para os elementos do YouTube)
function telaFinal(g, t) {
  const m = M, u = t - m.b.final;
  g.fillStyle = '#3d8fd1'; g.fillRect(0, 0, 1920, 1080);
  g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 3;
  for (let x = 0; x < 1920; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1080); g.stroke(); }
  for (let y = 0; y < 1080; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(1920, y); g.stroke(); }
  // logotipo no alto, à esquerda; a Cobaia acenando embaixo à esquerda; a direita fica livre para o vídeo e o botão de inscrição
  g.save(); g.translate(470, 210); g.font = '120px Archivo'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = TINTA; g.strokeText('COBAIA', 0, 0); g.fillStyle = '#fbf7ec'; g.fillText('COBAIA', 0, 0);
  g.rotate(-0.035); forma(g, [[-210, 22], [215, 22], [222, 92], [-205, 94]], '#efe2b8', { seed: 950, linha: 5, reto: true }); g.fillStyle = '#c8323a'; g.font = '56px Kalam'; g.textBaseline = 'middle'; g.fillText('profissional', 4, 60); g.restore();
  const acena = Math.sin(u * 7) * 40;
  // vira 0.12: com a cabeça esférica (v6), é o que deixa o rosto no mesmo lugar da v5 (vira 0.3 no modelo antigo)
  cobaia(g, 430, 1080, 1.45, { ...EXPR.alegre, vira: 0.15, maos: [null, { x: 170 + acena * 0.3, y: -330 + Math.abs(acena) * 0.2 }], sq: 0.01 * Math.sin(u * 3) });
  // o texto começa onde começava na v5 (com a seta, centralizado em 1380); sem a seta ele não "flutua" para o meio
  const xCard = 1380 - largura('PRÓXIMO EXPERIMENTO →', 64, 'Archivo') / 2;
  g.save(); g.font = '64px Archivo'; g.textAlign = 'left'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = TINTA; g.strokeText(TX.proximoCard, xCard, 250); g.fillStyle = '#ffb347'; g.fillText(TX.proximoCard, xCard, 250); g.restore();
  LZ.vinheta(g, 0.3);
}

// ---------------------------------------------------------------- câmeras
function cameraEm(t) {
  const p = planoEm(t), m = M, b = p.run; // a câmera segue o plano (blocos que continuam não recomeçam a câmera)
  let keys;
  switch (b) {
    case 'apaga': keys = [{ t: p.ini, cx: 560, cy: 520, z: 1.55, dz: 0.004 }, { t: m.fechaOlhos - 0.2, cx: 420, cy: 520, z: 2.1, d: 1.2 }]; break;
    // v6 ("paradão"): cada posição na cama tem um movimento próprio
    // 22:30 deitada ao contrário: a câmera percorre o corpo dela até o rosto
    case 'meia1': keys = [{ t: p.ini, cx: 470, cy: 545, z: 1.5, dz: 0 }, { t: p.ini + 0.05, cx: 650, cy: 520, z: 1.75, d: Math.max(1, p.ate - p.ini - 0.1), dz: 0.004 }]; break;
    // meia-noite: abre no tranco e empurra quando ela olha para a câmera
    case 'meia2': keys = [{ t: p.ini, cx: 600, cy: 565, z: 1.42, dz: 0.01 }, { t: m.b.meia2 + 0.75, cx: 560, cy: 525, z: 1.85, d: 0.5, dz: 0.012 }]; break;
    // o celular embaixo do cobertor: aproxima devagar e dá um passo a mais quando a tela acende
    case 'conseguir': keys = [{ t: p.ini, cx: 560, cy: 560, z: 1.5, dz: 0 }, { t: p.ini + 0.05, cx: 525, cy: 515, z: 1.85, d: Math.max(0.8, m.celAcende - p.ini - 0.1), dz: 0 },
      { t: m.celAcende, cx: 520, cy: 490, z: 2.2, d: 0.7, dz: 0.01 }]; break;
    case 'celular': keys = [{ t: p.ini, cx: 560, cy: 540, z: 1.7, dz: 0.006 }]; break;
    case 'sol': keys = [{ t: p.ini, cx: 500, cy: 500, z: 2.1, dz: 0.004 }, { t: m.vira0, cx: 500, cy: 480, z: 2.4, d: 0.8 }]; break;
    // raio X (22/11/2026: "muito paradão"): a câmera entra no peito no "relógio", vai até o despertador de fora,
    // volta ao peito e abre para as três cobaias em "cada pessoa tem o seu"
    // v6.1: mesmos pontos, zoom mais contido (máx. 1,5x) e movimentos mais longos
    case 'dentro': keys = [{ t: p.ini, cx: 1060, cy: 660, z: 1.0, dz: 0.004 }, { t: m.relInterno - 0.5, cx: 1080, cy: 760, z: 1.45, d: 1.3, dz: 0.004 },
      { t: m.desp - 0.4, cx: 1180, cy: 720, z: 1.4, d: 1.0, dz: 0.003 }, { t: m.decide - 0.3, cx: 990, cy: 770, z: 1.5, d: 1.0, dz: 0.004 },
      { t: m.sonoRX + 0.1, cx: 960, cy: 700, z: 1.25, d: 1.6, dz: 0.003 }, { t: m.cada - 0.45, cx: 960, cy: 650, z: 1.0, d: 0.8, dz: 0.003 }]; break;
    case 'fabrica': keys = [{ t: p.ini, cx: 960, cy: 720, z: 1.3, dz: 0.006 }, { t: m.etiqFab - 0.35, cx: 960, cy: 760, z: 2.0, d: 0.35, dz: 0.01 }, { t: m.etiqFab + 1.8, cx: 960, cy: 720, z: 1.45, d: 1.4, dz: 0.004 }]; break;
    case 'trouxe': keys = [{ t: p.ini, cx: 1250, cy: 520, z: 1.12, dz: 0.002 }]; break;
    case 'acamp1': case 'acamp4': keys = [{ t: p.ini, cx: 1230, cy: 655, z: 1.45, dz: 0.006 }]; break;
    case 'acamp7': keys = [{ t: p.ini, cx: 1450, cy: 668, z: 1.35, dz: 0.006 }]; break;
    case 'acordou': keys = [{ t: p.ini, cx: 1340, cy: 540, z: 1.15, dz: 0.004 }, { t: m.aperta - 0.8, cx: 1110, cy: 650, z: 1.65, d: 0.9 }]; break;
    case 'verdade': keys = [{ t: p.ini, cx: 1150, cy: 505, z: 1.25, dz: 0.01 }]; break;
    case 'sete': keys = [{ t: p.ini, cx: 960, cy: 525, z: 1.2, dz: 0.004 }]; break;
    case 'proximo': keys = [{ t: p.ini, cx: 1200, cy: 505, z: 1.25, dz: 0.004 }]; break;
    default: keys = [{ t: p.ini, cx: 960, cy: 540, z: 1, dz: 0.003 }];
  }
  if (p.run === 'regras') keys = [{ t: p.ini, cx: 1150, cy: 540, z: 1.3, dz: 0.003 }];
  const ims = [];
  for (const [n, f] of [['tenda', 0.6], ['etiqFab', 0.7], ['aperta', 0.15]]) if (t >= m[n] && t < m[n] + 0.8) ims.push({ t: m[n], forca: f });
  return CAM.viva(CAM.chaves(keys, t), t, ims, { resp: 1, seed: 6 });
}

// ---------------------------------------------------------------- o quadro
function desenhar(g, t, T) {
  T_ = T; marcas(T); atua(M);
  const p = planoEm(t);
  D.linhaK.k = 1;
  if (p.id === 'pagina') {
    const itens = M.paginas[p.run];
    const base = CD.camCaderno(t, itens, { ini: p.ini });
    const ims = M.carimbo <= t && t < M.carimbo + 0.6 ? [{ t: M.carimbo, forca: 0.5 }] : M.semEscolha <= t && t < M.semEscolha + 0.6 ? [{ t: M.semEscolha, forca: 0.35 }] : [];
    const cam = CAM.viva(base, t, ims, { resp: 0.6, seed: 4 });
    CAM.camada(g, cam, 1, () => { bancada(g); CD.pagina(g, t, itens); });
    LZ.luz(g, 900, 420, 1500, '#fffaf0', '#8d8a9a');
  } else if (p.id === 'quarto') {
    const cam = cameraEm(t); D.linhaK.k = 1 / Math.max(1, cam.z * 0.7); quarto(g, t, cam, p.bloco);
  } else if (p.id === 'raiox') {
    const cam = cameraEm(t); D.linhaK.k = 1 / Math.max(1, cam.z * 0.7); raioX(g, t, cam, p.bloco);
  } else if (p.id === 'acamp') {
    const cam = cameraEm(t); D.linhaK.k = 1 / Math.max(1, cam.z * 0.7); acampamento(g, t, cam, p.bloco);
  } else telaFinal(g, t);
  D.linhaK.k = 1;
  if (p.id !== 'raiox') LZ.vinheta(g, 0.42);
  LZ.grao(g, 0.07);
  LZ.escurece(g, fr(t, T.total - 1.0, T.total - 0.1));
}

function revisao(m) {
  return [m.b.parte2 + 2.5, m.apaga - 0.3, m.fechaOlhos + 0.3, m.abreOlhos + 0.3, m.b.meia1 + 0.8, m.b.meia2 + 1.2, m.celAcende + 0.6,
    m.scan + 0.5, m.relInterno + 1.0, m.cada + 0.6, m.b.dna + 3.5, m.f.dna - 0.3, m.etiqFab + 0.6, m.b.idade + 1.5, m.f.curva20 - 0.3, m.f.voce - 0.3,
    m.eleCel + 0.3, m.f.harvard - 0.5, m.vira0 + 0.8, m.f.mudei - 0.3, m.f.acampar - 0.3, m.f.adiantou - 0.3, m.tenda + 0.4, m.fogoChega + 0.3, m.lampChega + 0.4,
    m.solLiga + 0.3, m.pegaCel + 0.5, m.tampa + 0.3, m.boceja0 + 0.6, m.b.acamp1 + 1.5, m.boceja4 + 0.5, m.b.acamp7 + 1.8, m.abreTenda + 0.6, m.espreguica + 0.5,
    m.aperta + 0.05, m.otimoFica + 1.0, m.f.verdade - 0.3, m.carimbo + 0.5, m.f.receita - 0.3, m.adesivo + 0.5, m.trocaTag + 0.5, m.risca1 - 0.3, m.f.inscreve - 0.3, m.b.final + 4];
}

module.exports = {
  blocos, desenhar, revisao,
  marcas: (T) => marcas(T), planoEm: (t) => planoEm(t),
  som: (mesa, T, S) => require('./som_atos').som(mesa, T, S, { marcas, planoEm: (t) => planoEm(t) }),
  contatos: (T) => marcas(T).contatos,
};

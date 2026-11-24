// COBAIA PROFISSIONAL · EP02 · "21 dias para criar um hábito"
// Roteiro v3 (49 falas). Regras do canal: toda ação presa à fala usa W(fala, palavra); um contato = um instante
// (imagem e som); páginas pelo caderno (zoom até 1,28); etiquetas só inteiras no quadro; braço de tamanho fixo.
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const D = require('../../motor/desenho');
const H = require('../../motor/habitat');
const K = require('../../motor/kit');
const AC = require('../../motor/acampamento');
const OB = require('../../motor/objetos');
const LZ = require('../../motor/luz');
const CAM = require('../../motor/camera');
const CD = require('../../motor/caderno');
const IK = require('../../motor/ik');
const { cobaia } = require('../../motor/cobaia');
const { atuacao, EXPR } = require('../../motor/atuacao');
const TX = require('./textos.json');
const { fr, suave, saida, entrada, lerp, clamp, traco, forma, elipsePts, TINTA } = D;
const RAIZ = path.join(__dirname, '..', '..');
const fonte = (arq, nome) => GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', arq), nome);
fonte('ArchivoBlack-Regular.ttf', 'Archivo'); fonte('Kalam-Regular.ttf', 'Kalam');

// ---------------------------------------------------------------- blocos (a duração sai da narração)
const B = (id, fala, antes, depois, tipo, pag) => ({ id, fala, antes, depois, tipo, pag });
const blocos = [
  // 1 · a promessa
  B('abre', 'L1', 1.0, 0.25, 'hab'), B('qualquer', 'L2', 0.15, 0.5, 'hab'), B('escolheu', 'L3', 0.3, 0.35, 'hab'),
  B('oudez', 'L4', 0.45, 1.0, 'hab'), B('lista', 'L5', 0.2, 0.3, 'hab'), B('cinco', 'L6', 0.2, 1.1, 'hab'),
  B('protocolo', 'L7', 0.8, 0.25, 'pag', 'protocolo'), B('regra', 'L8', 0.15, 0.9, 'pag', 'protocolo'),
  // 2 · a tentativa
  B('dia1', 'L9', 0.35, 0.7, 'hab'), B('dia2', 'L10', 0.15, 0.4, 'hab'), B('dia3', 'L11', 0.2, 0.6, 'cama'), B('dia4', 'L12', 0.2, 0.8, 'cama'),
  B('um1', 'L13', 0.35, 0.25, 'hab'), B('um2', 'L14', 0.25, 0.3, 'hab'), B('um3', 'L15', 0.35, 0.95, 'hab'),
  B('onze', 'L16', 0.3, 0.6, 'hab'), B('segunda', 'L17', 0.15, 0.9, 'hab'), B('sobrou', 'L18', 0.4, 0.4, 'hab'), B('esqueceu', 'L19', 0.2, 1.3, 'cama'),
  // 3 · de onde veio o 21
  B('pergunta', 'L20', 0.7, 0.2, 'pag', 'ficha'), B('livro', 'L21', 0.15, 0.3, 'pag', 'ficha'), B('pacientes', 'L22', 0.15, 0.4, 'pag', 'ficha'),
  B('nariz', 'L23', 0.2, 0.6, 'pag', 'ficha'), B('sumiu', 'L24', 0.2, 1.1, 'pag', 'ficha'),
  // 4 · o estudo
  B('londres', 'L25', 0.7, 0.2, 'pag', 'pessoas'), B('cada', 'L26', 0.15, 0.45, 'pag', 'pessoas'), B('todo', 'L27', 0.5, 0.25, 'pag', 'estudo'),
  B('media', 'L28', 0.15, 0.5, 'pag', 'estudo'), B('tres', 'L29', 0.3, 0.8, 'hab'),
  B('dezoito', 'L30', 0.35, 0.3, 'pag', 'estudo'), B('agua', 'L31', 0.15, 0.3, 'pag', 'estudo'), B('esquecer', 'L32', 0.15, 0.6, 'pag', 'estudo'),
  B('ninguem', 'L33', 0.4, 0.9, 'hab'), B('revisao', 'L34', 0.7, 0.9, 'pag', 'revisao'),
  // 5 · do jeito do estudo
  B('jeito', 'L35', 0.7, 0.2, 'hab'), B('so', 'L36', 0.2, 0.3, 'hab'), B('copo', 'L37', 0.2, 0.6, 'hab'), B('semcal', 'L38', 0.2, 0.9, 'hab'),
  // 6 · a segunda tentativa
  B('doze', 'L39', 1.3, 0.6, 'cama'), B('seguinte', 'L40', 1.0, 0.9, 'cama'), B('d66', 'L41', 0.7, 0.35, 'cama'),
  B('bebeu', 'L42', 0.15, 0.35, 'cama'), B('percebeu', 'L43', 0.15, 1.1, 'cama'),
  // 7 · veredito
  B('veredito', 'L44', 0.8, 0.4, 'pag', 'veredito'), { id: 'carimbo', dur: 2.2, tipo: 'pag', pag: 'veredito' },
  B('receita', 'L45', 0.2, 0.4, 'pag', 'veredito'), B('esqueceu2', 'L46', 0.2, 1.1, 'pag', 'veredito'),
  // 8 · gancho e fim
  B('banho', 'L47', 0.6, 0.3, 'hab'), B('tremendo', 'L48', 0.15, 0.8, 'hab'), B('inscreve', 'L49', 0.5, 1.4, 'pag', 'inscreve'),
  { id: 'final', dur: 12, tipo: 'final' },
];

// ---------------------------------------------------------------- lugares
const HB = H.HAB;
const PE = { x: 1150, y: HB.pe, esc: HB.escala };       // de pé no meio do terrário
const PE_CAL = { x: 1300, y: HB.pe, esc: HB.escala };   // de pé à esquerda do calendário (não cobre o dia 1)
const CAL = { x: 1560, y: 700, esc: 0.62 };             // calendário de 21 dias no vidro (da tela do ep01)
const LISTA = { x: 1500, y0: 96, y1: 846 };             // a lista dos dez hábitos pendurada no vidro
const CHECK = { x: 1560, y: 230 };                      // a lista de caixinhas dos dias 1 e 2
const PILHA = { x: 1250, y: 850 };                      // calendários amassados no chão
const TRACOS = { x: 1010, y: 335 };                     // contagem no vidro ("onze vezes"): à esquerda dos calendários, nunca em cima deles
const POSTIT = { x: 910, y: 430 };
const CAMA = { x: 470, y: 762, esc: 0.8 };              // sentada na cama (dias 3, 4 e a noite do copo esquecido)
const CAMA2 = { x: 640, y: 762, esc: 0.8 };             // sentada na ponta da cama (alcança o copo no criado-mudo)
const COPO = { x: 800, y: HB.criado.topo + 2 };         // copo no criado-mudo (protocolo novo)
const COPO_CHAO = { x: 735, y: 836 };                   // copo no chão ao lado da cama (dia 22)
const RELOGIO2 = { x: 885, y: HB.relogio.y, r: HB.relogio.r }; // o despertador vai para a direita quando o copo entra
const ETQ = { x: 1560, y: 520 };                        // etiqueta "DIA 1/21" logo acima do calendário
const ETQ_CAMA = { x: 390, y: 395 };                    // etiqueta do dia no vidro acima da cama (dentro dos planos fechados)

// ---------------------------------------------------------------- marcas
let M = null, T_ = null;
function marcas(T) {
  if (M) return M;
  const W = (l, p, k) => T.W(l, p, k).ini, F = (l) => T.fala(l);
  const m = { b: {}, f: {}, C: [] };
  for (const bl of blocos) { const b = T.B(bl.id); m.b[bl.id] = b.ini; m.f[bl.id] = b.fim; }
  const C = (nome, t) => { m.C.push({ nome, t }); return t; };
  m.ini = 0; m.fim = m.f.final;
  // 1 · promessa
  m.umDedo = W('L3', 'escolheu');
  m.listaCai = C('a lista cai e desenrola', T.fala('L4').fim - 0.12); // a lista cai logo DEPOIS de "Ou dez." (a palavra, depois a piada)
  m.listaChao = C('rolo da lista bate no chão', m.listaCai + 0.55);
  m.itens = ['Academia', 'Inglês', 'Ler', 'Meditar', 'Guardar', 'Largar', 'Nada', 'Dormir', 'Beber'].map((p) => W('L5', p));
  m.itens.push(W('L6', 'acordar'));
  m.deNovo = W('L6', 'novo');
  // 2 · tentativa
  m.tique1 = W('L9', 'dez'); m.tique2 = W('L10', 'nove');
  m.tag1 = C('etiqueta: lista do DIA 1', m.b.dia1 + 0.15); m.tag2 = C('etiqueta: lista do DIA 2', m.b.dia2 + 0.1);
  m.celAcende = C('celular acende', W('L12', 'celular') - 0.1); m.verHora = W('L12', 'hora');
  m.risca = ['um1', 'um2', 'um3'].map((b, i) => ({ arranca: C('calendário arrancado', m.b[b] + 0.08), x0: W(`L${13 + i}`, 'dia') + 0.05 }));
  m.risca.forEach((r, i) => { r.x1 = r.x0 + [0.42, 0.55, 0.75][i]; r.cai = C('papel amassado cai na pilha', r.arranca + 0.35); });
  m.onze = W('L16', 'onze'); m.tracos0 = C('giz: onze marcas no vidro', m.onze - 0.1);
  m.tracosT = []; { let tt = m.tracos0; for (let i = 0; i < 11; i++) { const diag = i % 5 === 4; m.tracosT.push({ t: tt, d: diag ? 0.13 : 0.07 }); tt += diag ? 0.2 : (i % 5 === 3 ? 0.13 : 0.1); } }
  m.segunda = C('calendário novo: SEGUNDA', W('L17', 'segunda') - 0.1);
  m.dieta = W('L17', 'dieta');
  m.postit = C('post-it ÁGUA no vidro', W('L18', 'sobrou'));
  m.bebe1 = W('L18', "d'água"); m.gole1 = C('gole', m.bebe1 + 0.35);
  m.postitCai = W('L19', 'esqueceu');
  // 3 · origem
  // 4 · estudo
  m.calExtra = [C('mais um calendário (2 de 3)', W('L29', 'vezes') + 0.05), C('mais um calendário (3 de 3)', W('L29', 'vezes') + 0.4)];
  m.olhaPilha = W('L33', 'precisou');
  // 5 · protocolo novo
  m.pegaPostit = W('L35', 'jeito');
  m.copoPousa = C('copo pousa no criado-mudo', W('L37', 'despertador') - 0.05);
  m.semCal = W('L38', 'calendário'); m.calArranca = C('calendário arrancado (o último)', m.semCal + 0.1); m.calNaPilha = C('papel amassado cai na pilha', m.semCal + 0.55);
  // 6 · segunda tentativa
  // L39 em dois planos: "Ela esqueceu no dia doze." | corte na pausa | "E no dia trinta e um."
  m.dia12 = C('etiqueta DIA 12', m.b.doze + 0.08); m.alarme12 = m.b.doze + 0.3;
  m.corte31 = W('L39', 'e', 1) - 0.28; m.dia31 = C('etiqueta DIA 31', m.corte31 + 0.06); m.alarme31 = m.corte31 + 0.1;
  m.dia32 = C('etiqueta DIA 32', m.b.seguinte + 0.08); m.alarme32 = m.b.seguinte + 0.25;
  m.pega32 = W('L40', 'continuou'); m.gole32 = C('gole', m.pega32 + 0.75);
  m.dia66 = C('etiqueta DIA 66', W('L41', 'dia')); m.alarme66 = W('L42', 'tocou') - 0.25;
  m.pega66 = W('L42', 'bebeu') - 0.35; m.gole66 = C('gole', W('L42', 'bebeu') + 0.3); m.copoVolta = C('copo volta ao criado-mudo', W('L42', 'abrir') + 0.2);
  m.abreOlho = W('L43', 'percebeu');
  // 7 · veredito
  m.resultado = W('L44', 'criam');
  m.carimbo = C('carimbo MITO', m.b.carimbo + 0.75);
  m.r1 = W('L45', 'hábito'); m.r2 = W('L45', 'mesma'); m.r3 = W('L45', 'meses'); m.r4 = W('L46', 'esquecer');
  // 8 · gancho
  m.trocaTag = C('etiqueta PRÓXIMO: BANHO GELADO', W('L47', 'banho') - 0.1);
  m.treme = W('L48', 'tremendo');
  m.fichaT = W('L49', 'acompanhar'); m.ficha2 = W('L49', 'inscrita');
  m.automatico = C('carimbo pequeno: hábito automático', T.fala('L49').fim - 0.1); // depois da última palavra: o carimbo é o arremate
  m.vinhetaFim = m.b.final + 0.3;
  // planos: cada bloco é um plano; páginas seguidas com o mesmo nome continuam (sem recomeçar a câmera)
  const P = blocos.map((bl) => ({ id: bl.tipo, de: m.b[bl.id], ate: m.f[bl.id], bloco: bl.id, pag: bl.pag }));
  P.forEach((p, i) => { const ant = P[i - 1]; const cont = p.id === 'pag' && ant && ant.id === 'pag' && ant.pag === p.pag; p.ini = cont ? ant.ini : p.de; });
  m.planos = P;
  m.paginas = paginas(m, W);
  m.contatos = m.C.sort((a, b) => a.t - b.t);
  M = m;
  return m;
}
const planoEm = (t) => M.planos.find((p) => t >= p.de && t < p.ate) || M.planos[M.planos.length - 1];

// ---------------------------------------------------------------- páginas (caderno: escrita nas linhas, câmera segue a caneta)
const Lh = CD.linha, X = CD.MARGEM;
const ok = (x, n, t0, cor = '#2f8a4f') => ({ tipo: 'linha', pts: [[x, Lh(n) - 16], [x + 14, Lh(n)], [x + 40, Lh(n) - 36]], t0, d: 0.25, larg: 7, cor });
const xis = (x, n, t0) => [{ tipo: 'linha', pts: [[x, Lh(n) - 34], [x + 34, Lh(n)]], t0, d: 0.15, larg: 7, cor: K.COR.vermelho }, { tipo: 'linha', pts: [[x + 34, Lh(n) - 34], [x, Lh(n)]], t0: t0 + 0.15, d: 0.15, larg: 7, cor: K.COR.vermelho, semCamera: true }];
function paginas(m, W) {
  const P = {};
  const cab = [{ tipo: 'txt', txt: TX.protocolo[0], x: X, y: Lh(2), tam: 58, t0: -1, d: 0 }, { tipo: 'txt', txt: TX.protocolo[1], x: X, y: Lh(4), tam: 42, t0: -1, d: 0 }, { tipo: 'txt', txt: TX.protocolo[2], x: X, y: Lh(5), tam: 42, t0: -1, d: 0 }];
  P.protocolo = [
    { tipo: 'txt', txt: TX.protocolo[0], x: X, y: Lh(2), tam: 58, t0: W('L7', 'experimento'), d: 1.1 },
    { tipo: 'txt', txt: TX.protocolo[1], x: X, y: Lh(4), tam: 42, t0: W('L7', 'dez'), d: 1.0 },
    { tipo: 'txt', txt: TX.protocolo[2], x: X, y: Lh(5), tam: 42, t0: W('L7', 'durante'), d: 1.1 },
    { tipo: 'txt', txt: TX.regra[0], x: X, y: Lh(8), tam: 40, t0: W('L8', 'regra'), d: 0.8 },
    { tipo: 'txt', txt: TX.regra[1], x: X, y: Lh(9), tam: 44, t0: W('L8', 'falhou'), d: 1.2, cor: K.COR.vermelho },
    { tipo: 'circ', cx: X + 330, cy: Lh(9) - 16, rx: 150, ry: 40, t0: W('L8', 'volta') + 0.5, d: 0.5, cor: K.COR.vermelho, semCamera: true },
  ];
  // a ficha do cirurgião (1960): de onde veio o 21
  const NX = 1020, NY = Lh(8) - 4;
  P.ficha = [
    { tipo: 'txt', txt: TX.ficha[0], x: X, y: Lh(2), tam: 56, t0: W('L20', 'onde'), d: 1.0, cor: K.COR.vermelho },
    { tipo: 'txt', txt: TX.ficha[1], x: X, y: Lh(4), tam: 40, t0: W('L21', 'sessenta') - 0.6, d: 1.4 },
    { tipo: 'fig', fn: (g, x, y, q) => OB.nariz(g, x, y, 1.1, 'antes', q), x: NX - 170, y: NY, caixa: [NX - 230, NY - 110, NX - 110, NY + 80], t0: W('L22', 'pacientes'), d: 0.6 },
    { tipo: 'txt', txt: TX.ficha[2], x: NX - 230, y: Lh(11), tam: 34, t0: W('L22', 'pacientes') + 0.5, d: 0.3, semCamera: true },
    { tipo: 'linha', pts: [[NX - 90, NY - 10], [NX - 30, NY - 10]], t0: W('L22', 'levavam'), d: 0.3, larg: 5, cor: TINTA, semCamera: true },
    { tipo: 'linha', pts: [[NX - 46, NY - 24], [NX - 30, NY - 10], [NX - 46, NY + 4]], t0: W('L22', 'levavam') + 0.3, d: 0.15, larg: 5, cor: TINTA, semCamera: true },
    { tipo: 'fig', fn: (g, x, y, q) => OB.nariz(g, x, y, 1.1, 'depois', q), x: NX + 60, y: NY, caixa: [NX, NY - 110, NX + 120, NY + 80], t0: W('L22', 'levavam') + 0.45, d: 0.6 },
    { tipo: 'txt', txt: TX.ficha[4], x: NX + 10, y: Lh(11), tam: 34, t0: W('L22', 'rosto'), d: 0.5 },
    { tipo: 'txt', txt: TX.ficha[5], x: X, y: Lh(13), tam: 40, t0: W('L22', 'mínimo'), d: 1.2 },
    { tipo: 'txt', txt: TX.ficha[6], x: X + 56, y: Lh(15), tam: 40, t0: W('L23', 'acostumar') - 0.1, d: 0.7 }, ok(X, 15, W('L23', 'nariz')),
    { tipo: 'txt', txt: TX.ficha[7], x: X + 56, y: Lh(16), tam: 40, t0: W('L23', 'criar') - 0.1, d: 0.6 }, ...xis(X + 2, 16, W('L23', 'hábito')),
    // "com o tempo, o 'no mínimo' sumiu" e "o nariz novo virou qualquer coisa"
    { tipo: 'risca', x0: X + 10, y0: Lh(13) - 12, x1: X + 190, y1: Lh(13) - 14, t0: W('L24', 'sumiu') - 0.2, d: 0.4 },
    { tipo: 'risca', x0: NX + 4, y0: Lh(11) - 10, x1: NX + 150, y1: Lh(11) - 12, t0: W('L24', 'virou') - 0.15, d: 0.35 },
    { tipo: 'txt', txt: TX.ficha[8], x: NX - 40, y: Lh(12), tam: 40, t0: W('L24', 'qualquer'), d: 0.8, cor: K.COR.vermelho, abre: true, abreDur: 2.4 },
  ];
  // o estudo (Lally 2010): curva da automaticidade, com mini-Cobaias andando nas linhas
  const X0 = 720, X1 = 1275, Y0 = Lh(16) + 4, Y1 = Lh(7) + 4;
  const dx = (d) => lerp(X0, X1, Math.min(d, 110) / 110), dy = (v) => lerp(Y0, Y1, v);
  const curva = (k, ate = 110) => { const o = []; for (let d = 0; d <= ate; d += 2) o.push([dx(d), dy(0.92 * (1 - Math.exp(-d / k)))]); return o; };
  const media = curva(22), rapida = curva(6, 60), lenta = curva(70);
  // o tropeço de L32: um degrauzinho na curva principal perto do dia 30
  const comTropeco = media.map(([x, y]) => { const d = (x - X0) / (X1 - X0) * 110; const dip = d > 28 && d < 40 ? 10 * Math.sin(Math.PI * (d - 28) / 12) : 0; return [x, y + dip]; });
  m.estudo = { dx, dy, comTropeco, rapida, lenta };
  // página 1 do estudo (L25-L26): quem, quantos, quanto tempo e o que fizeram. Antes o gráfico ficava vazio ~17 s.
  const GX = X, GY = Lh(5) + 2;
  P.pessoas = [
    { tipo: 'txt', txt: TX.estudo[0], x: X, y: Lh(2), tam: 42, t0: W('L25', 'universidade'), d: 1.2 },
    { tipo: 'txt', txt: TX.pessoas[0], x: X, y: Lh(4), tam: 40, t0: W('L25', 'quase'), d: 0.8 },
    { tipo: 'fn', som: 'pessoas', t0: W('L25', 'pessoas'), d: 1.3, caixa: [GX - 10, GY - 12, GX + 16 * 24 + 10, GY + 5 * 22 + 12],
      fn: (g, t) => { const t0 = W('L25', 'pessoas'); for (let i = 0; i < 96; i++) { const e = D.voltaAtras(fr(t, t0 + (i / 96) * 1.3, t0 + (i / 96) * 1.3 + 0.15)); if (e <= 0) continue;
        const x = GX + (i % 16) * 24 + 8, y = GY + Math.floor(i / 16) * 22; forma(g, elipsePts(x, y, 6.5 * e, 6.5 * e, 8), '#d98a4b', { seed: 4000 + i, linha: 2.5 }); } return null; } },
    { tipo: 'txt', txt: TX.pessoas[1], x: X, y: Lh(9), tam: 40, t0: W('L25', 'doze'), d: 0.8 },
    ...Array.from({ length: 12 }, (_, i) => { const x0 = X + 250 + i * 34, y0 = Lh(9) - 30; return { tipo: 'linha', pts: [[x0, y0], [x0 + 28, y0], [x0 + 28, y0 + 28], [x0, y0 + 28], [x0, y0]], t0: W('L25', 'semanas') + i * 0.07, d: 0.06, larg: 4, cor: TINTA, semCamera: true }; }),
    { tipo: 'txt', txt: TX.pessoas[2], x: X, y: Lh(12), tam: 40, t0: W('L26', 'hábito'), d: 0.8 },
    { tipo: 'txt', txt: TX.pessoas[3], x: X, y: Lh(13), tam: 40, t0: W('L26', 'sempre'), d: 1.3 },
    { tipo: 'fig', fn: (g, x, y, q) => { g.save(); g.globalAlpha = clamp(q * 2); OB.copo(g, x, y, { esc: 1.4, nivel: 0.8 }); g.restore(); }, x: X + 420, y: Lh(16) + 4, caixa: [X + 380, Lh(16) - 90, X + 460, Lh(16) + 10], t0: W('L26', 'copo'), d: 0.4 },
    { tipo: 'txt', txt: TX.pessoas[5], x: X + 385, y: Lh(17), tam: 30, t0: W('L26', 'copo') + 0.35, d: 0.3, semCamera: true },
    { tipo: 'fig', fn: (g, x, y, q) => { g.save(); g.globalAlpha = clamp(q * 2); xicara(g, x, y); g.restore(); }, x: X + 70, y: Lh(16) - 20, caixa: [X + 10, Lh(16) - 80, X + 150, Lh(16) + 10], t0: W('L26', 'café'), d: 0.4 },
    { tipo: 'txt', txt: TX.pessoas[4], x: X + 40, y: Lh(17), tam: 30, t0: W('L26', 'café') + 0.3, d: 0.3, semCamera: true },
    { tipo: 'linha', pts: [[X + 180, Lh(16) - 34], [X + 340, Lh(16) - 34]], t0: W('L26', 'manhã'), d: 0.35, larg: 5, cor: TINTA },
    { tipo: 'linha', pts: [[X + 318, Lh(16) - 50], [X + 340, Lh(16) - 34], [X + 318, Lh(16) - 18]], t0: W('L26', 'manhã') + 0.35, d: 0.12, larg: 5, cor: TINTA, semCamera: true },
  ];
  P.estudo = [
    { tipo: 'txt', txt: TX.estudo[0], x: X, y: Lh(2), tam: 42, t0: -1, d: 0 },
    { tipo: 'txt', txt: TX.estudo[1], x: X, y: Lh(3), tam: 36, t0: -1, d: 0 },
    { tipo: 'linha', pts: [[X0, Y1 - 52], [X0, Y0], [X1 + 10, Y0]], t0: W('L27', 'todo'), d: 0.9, larg: 5, cor: TINTA },
    { tipo: 'txt', txt: TX.estudo[3], x: X0 + 14, y: Lh(6), tam: 30, t0: W('L27', 'automático'), d: 0.5 },
    { tipo: 'txt', txt: TX.estudo[4], x: X1 - 50, y: Lh(17), tam: 30, t0: W('L27', 'automático') + 0.3, d: 0.3, semCamera: true },
    { tipo: 'linha', pts: comTropeco, t0: W('L28', 'hábito'), d: W('L28', 'sessenta') - W('L28', 'hábito'), larg: 8, cor: '#1d3d8f' },
    { tipo: 'linha', pts: [[dx(66), Y0], [dx(66), dy(0.92 * (1 - Math.exp(-66 / 22))) - 6]], t0: W('L28', 'sessenta'), d: 0.5, larg: 4, cor: K.COR.vermelho, tracejada: true },
    { tipo: 'txt', txt: TX.estudo[5], x: dx(66) - 22, y: Lh(17), tam: 40, t0: W('L28', 'sessenta') + 0.4, d: 0.4, cor: K.COR.vermelho, abre: true, abreDur: 1.6 },
    mini('caminha', m, comTropeco, W('L28', 'hábito'), W('L28', 'sessenta') - W('L28', 'hábito')),
    // L30: o mais rápido (18) e o mais lento (8 meses: passa do fim do gráfico)
    { tipo: 'linha', pts: rapida, t0: W('L30', 'dezoito') - 0.3, d: 0.8, larg: 6, cor: '#2f8a4f' },
    { tipo: 'txt', txt: TX.estudo[6], x: dx(18) - 10, y: dy(0.95) - 18, tam: 32, t0: W('L30', 'dezoito') + 0.3, d: 0.3, cor: '#2f8a4f', semCamera: true },
    { tipo: 'linha', pts: lenta, t0: W('L30', 'outros'), d: 1.4, larg: 6, cor: '#c97a3f' },
    { tipo: 'linha', pts: [[X1 + 10, dy(0.72)], [X1 + 60, dy(0.78)]], t0: W('L30', 'oito') - 0.1, d: 0.25, larg: 6, cor: '#c97a3f', semCamera: true },
    { tipo: 'txt', txt: TX.estudo[7], x: X1 - 150, y: dy(0.62) + 8, tam: 32, t0: W('L30', 'oito'), d: 0.5, cor: '#c97a3f' },
    // L31: quem chega rápido é a água; o exercício sobe devagar
    mini('agua', m, rapida, W('L31', 'água'), 0.7),
    mini('exercicio', m, lenta, W('L31', 'exercício'), 1.4),
    // L32: a mini-Cobaia tropeça no degrau e segue
    { tipo: 'txt', txt: TX.estudo[10], x: dx(26), y: dy(0.62) + 70, tam: 28, t0: W('L32', 'esquecer') + 0.2, d: 0.6, cor: K.COR.vermelho, semCamera: true },
    mini('tropeca', m, comTropeco, W('L32', 'esquecer') - 0.2, 2.6),
  ];
  // a revisão (Singh 2024): régua do tempo
  const RX = (v) => lerp(760, 1250, v), RY = Lh(11);
  P.revisao = [
    { tipo: 'txt', txt: TX.revisao[0], x: X, y: Lh(2), tam: 40, t0: W('L34', 'revisão'), d: 1.4 },
    { tipo: 'linha', pts: [[RX(0), RY], [RX(1), RY]], t0: W('L34', 'chegou'), d: 0.8, larg: 6, cor: TINTA },
    ...[[0.035, 1, 'vinte', 2], [0.17, 2, 'dois', 2], [0.95, 3, 'ano', 1]].map(([v, k, pal, n], i) => ({ tipo: 'fn', t0: W('L34', pal, n), som: 'mini', semCamera: i > 0, caixa: [RX(v) - 90, RY - 80, RX(v) + 90, RY + 70],
      fn: (g, t) => { const t0 = W('L34', pal, n); if (t < t0) return null; const e = D.voltaAtras(fr(t, t0, t0 + 0.3)); const cor = k === 2 ? '#2f8a4f' : k === 1 ? '#9aa6b5' : '#c97a3f';
        g.save(); g.translate(RX(v), RY); g.scale(e, e); forma(g, elipsePts(0, 0, k === 2 ? 22 : 14, k === 2 ? 22 : 14, 12), cor, { seed: 3900 + k, linha: 4 }); g.restore();
        g.save(); g.globalAlpha = clamp(e); g.fillStyle = cor; g.font = `${k === 2 ? 38 : 30}px Kalam`; g.textAlign = 'center'; g.fillText(TX.revisao[k], RX(v), RY + (k === 2 ? -40 : 56)); g.restore(); return null; } })),
    { tipo: 'txt', txt: TX.revisao[4], x: RX(0.17) - 120, y: Lh(14), tam: 34, t0: W('L34', 'começar'), d: 0.9, cor: '#2f8a4f' },
    mini('regua', m, [[RX(0), RY], [RX(0.95), RY]], W('L34', 'dois', 2) - 0.4, W('L34', 'ano') - W('L34', 'dois', 2) + 0.4),
  ];
  // o veredito
  P.veredito = [...cab, { tipo: 'txt', txt: TX.protocolo[3], x: X, y: Lh(7), tam: 42, t0: m.resultado, d: 0.7 },
    { tipo: 'carimbo', linhas: TX.carimbo, x: 990, y: Lh(10) - 6, t0: m.carimbo, tam: 120, caixa: [800, Lh(8), 1180, Lh(12)] },
    ok(X, 13, m.r1), { tipo: 'txt', txt: TX.receita[0], x: X + 56, y: Lh(13), tam: 40, t0: m.r1 + 0.2, d: 0.8 },
    ok(X, 14, m.r2), { tipo: 'txt', txt: TX.receita[1], x: X + 56, y: Lh(14), tam: 40, t0: m.r2 + 0.2, d: 1.0 },
    ok(X, 15, m.r3), { tipo: 'txt', txt: TX.receita[2], x: X + 56, y: Lh(15), tam: 40, t0: m.r3 + 0.15, d: 0.6 },
    ok(X, 16, m.r4), { tipo: 'txt', txt: TX.receita[3], x: X + 56, y: Lh(16), tam: 40, t0: m.r4 + 0.2, d: 1.1, cor: K.COR.vermelho }];
  P.inscreve = [{ tipo: 'txt', txt: TX.inscricao[0], x: X, y: Lh(2), tam: 54, t0: m.b.inscreve + 0.2, d: 1.0 },
    { tipo: 'txt', txt: TX.inscricao[1], x: X, y: Lh(5), tam: 42, t0: m.fichaT, d: 1.2 },
    { tipo: 'txt', txt: TX.inscricao[2], x: X, y: Lh(7), tam: 42, t0: m.ficha2 - 0.2, d: 1.0, cor: K.COR.vermelho },
    ok(X + 370, 7, m.ficha2 + 0.85),
    { tipo: 'carimbo', linhas: TX.automatico, x: 1060, y: Lh(10), t0: m.automatico, tam: 52, rot: 0.1, caixa: [840, Lh(9) - 30, 1290, Lh(11) + 30] }];
  return P;
}
function xicara(g, x, y) { // xícara de café (ícone da página do estudo)
  forma(g, [[x - 36, y - 44], [x + 36, y - 44], [x + 28, y + 8], [x - 28, y + 8]], '#fbf7ec', { seed: 4100, linha: 4, reto: true });
  forma(g, elipsePts(x, y - 44, 36, 9, 12), '#6b3f22', { seed: 4101, linha: 3 });
  traco(g, [[x + 34, y - 32], [x + 54, y - 26], [x + 52, y - 6], [x + 30, y - 6]], 4, { seed: 4102 });
  for (let k = 0; k < 2; k++) traco(g, [[x - 10 + k * 18, y - 60], [x - 4 + k * 18, y - 76], [x - 12 + k * 18, y - 92]], 3, { seed: 4103 + k, tinta: '#9aa6b5' });
}
// mini-Cobaia que anda sobre uma linha do gráfico (o "algo vivo" de todo gráfico do canal)
function mini(tipo, m, pts, t0, d) {
  return { tipo: 'fn', som: 'mini', t0, semCamera: true, fn: (g, t) => {
    if (t < t0) return null;
    const q = clamp((t - t0) / d), o = CD.pontoLinha(pts, q), a = o[o.length - 1];
    const ent = D.voltaAtras(fr(t, t0, t0 + 0.3));
    let pose = { ...EXPR.determinado, dy: q < 1 ? -8 * Math.abs(Math.sin(t * 9)) : 0, vira: q < 1 ? 0.4 : 0, olhoX: q < 1 ? 0.7 : 0 };
    if (tipo === 'agua') pose = { ...EXPR.alegre, dy: pose.dy, vira: pose.vira, maos: [null, { x: 60, y: -215 }] };
    if (tipo === 'exercicio') pose = { ...EXPR.exausto, olheira: 0.5, dy: pose.dy, vira: pose.vira, sq: -0.06 * Math.abs(Math.sin(t * 6)) };
    if (tipo === 'tropeca') { const tr = Math.max(0, 1 - Math.abs(q - 0.32) / 0.06); pose = { ...(tr > 0 ? EXPR.assustado : EXPR.determinado), dy: pose.dy, vira: pose.vira, rot: 0.5 * tr, olhoX: pose.olhoX }; }
    const r = cobaia(g, a[0], a[1] + 2, 0.18 * ent, pose);
    if (tipo === 'agua' && r.maos[1]) OB.copo(g, r.maos[1].x, r.maos[1].y + 3, { esc: 0.3, nivel: 0.7 });
    return null;
  } };
}

// ---------------------------------------------------------------- atuação
let ATUA = null;
function atua(m) {
  if (ATUA) return ATUA;
  const A = {};
  const corte = (b, expr, mais = {}, pose = {}) => [['expr', expr, m.b[b], { dur: 0.01, mais }], ['pose', { maos: null, maoForma: [null, null], vira: 0, olhoX: 0, olhoY: 0.05, gesto: null, ...pose }, m.b[b], { dur: 0.01 }]];
  A.pe = atuacao([
    // 1 · a promessa: confiante; "escolheu um" (um dedo); "ou dez" (a lista cai); lê a lista olhando para cima
    ...corte('abre', 'confiante', {}, { vira: 0.15, olhoX: 0.4 }),
    ['gesto', 'olhaCamera', W_('L2', 'qualquer') + 0.1, { dur: 1.0 }],
    ['expr', 'determinado', m.umDedo, { dur: 0.2 }],
    ['pose', { maos: [null, { x: 120, y: -330 }], maoForma: [null, 'aponta'] }, m.umDedo, { dur: 0.25 }],
    ['pose', { maos: null, maoForma: [null, null] }, m.listaCai - 0.1, { dur: 0.2 }],
    ['gesto', 'susto', m.listaChao, { forca: 0.6 }],
    ['expr', 'deslumbrado', m.listaChao + 0.2, { dur: 0.3, mais: { brilho: 0.5 } }],
    ['pose', { vira: 0.5, olhoX: 1, olhoY: -0.9 }, m.listaChao + 0.2, { dur: 0.4 }],
    ...m.itens.slice(0, 9).map((t, i) => ['pose', { olhoY: lerp(-0.9, 0.7, i / 9) }, t, { dur: 0.25 }]),
    ['expr', 'determinado', m.itens[9], { dur: 0.2 }],
    ['pose', { vira: 0, olhoX: 0, olhoY: 0.05 }, m.deNovo, { dur: 0.25 }],
    ['reacao', m.deNovo + 0.1],
    // dia 1 e dia 2
    ...corte('dia1', 'determinado', {}, { vira: 0.25, olhoX: 0.6 }),
    ['gesto', 'pulo', m.tique1 + 0.95, { alt: 70 }],
    ['expr', 'alegre', m.tique1 + 1.0, { dur: 0.2 }],
    ...corte('dia2', 'neutro', { olheira: 0.35, palpS: 0.3 }, { vira: 0.25, olhoX: 0.6 }),
    ['gesto', 'olhaCamera', m.tique2 + 1.2, { dur: 1.0 }],
    // "dia um" três vezes: arranca o calendário e risca o dia 1 de novo; cada vez mais cansada
    ...m.risca.flatMap((r, i) => [
      ...corte(['um1', 'um2', 'um3'][i], i < 2 ? 'determinado' : 'exausto', { olheira: 0.35 + i * 0.3 }, { vira: 0.45, olhoX: 1, olhoY: 0.2 }),
      ['pose', { maos: [null, { x: 150, y: -230 }] }, r.arranca - 0.06, { dur: 0.06 }],
      ['pose', { maos: [null, { x: 120, y: -140 }] }, r.arranca + 0.12, { dur: 0.15 }],
      ['pose', { gesto: 'risca o dia 1', contatoMao: [false, true] }, r.x0 - 0.3, { dur: 0.01 }],
      ['pose', { maos: null, gesto: null }, r.x1 + 0.3, { dur: 0.25 }],
      ...(i === 2 ? [['gesto', 'olhaCamera', r.x1 + 0.4, { dur: 0.9 }]] : []),
    ]),
    ...corte('onze', 'exausto', { olheira: 1 }, { vira: -0.3, olhoX: -0.6, olhoY: 0.6 }),
    ['pose', { vira: 0.2, olhoX: 0.5, olhoY: -0.6 }, m.onze, { dur: 0.3 }],
    ...corte('segunda', 'confiante', { olheira: 0.7 }, { vira: 0.3, olhoX: 0.8 }),
    ['gesto', 'olhaCamera', m.dieta - 0.1, { dur: 1.6 }],
    // sobrou o copo d'água: bebe
    ...corte('sobrou', 'aliviado', { olheira: 0.4 }, { vira: -0.2, maos: [null, { x: 70, y: -150 }] }),
    ['pose', { maos: [null, { x: 62, y: -212 }], gesto: 'segura o copo', contatoMao: [false, true] }, m.bebe1 - 0.1, { dur: 0.3 }],
    ['gesto', 'beber', m.bebe1 + 0.2, { dur: 0.8 }],
    ['pose', { maos: [null, { x: 70, y: -150 }] }, m.bebe1 + 1.1, { dur: 0.3 }],
    // 4 · "três vezes": mais dois calendários aparecem
    ...corte('tres', 'neutro', { olheira: 0.4 }, { vira: 0.45, olhoX: 1, olhoY: 0.1 }),
    ['pose', { olhoY: -0.6 }, m.calExtra[0], { dur: 0.2 }], ['pose', { olhoY: -0.95 }, m.calExtra[1], { dur: 0.2 }],
    ['expr', 'assustado', m.calExtra[1] + 0.15, { dur: 0.1 }],
    ['gesto', 'susto', m.calExtra[1] + 0.15, { forca: 0.7 }],
    ['gesto', 'olhaCamera', m.calExtra[1] + 0.9, { dur: 1.0 }],
    // "ninguém precisou voltar pro dia um": olha para a pilha
    ...corte('ninguem', 'neutro', {}, { vira: 0.3, olhoX: 0.7, olhoY: 0.1 }),
    ['expr', 'culpado', m.olhaPilha, { dur: 0.3 }],
    ['pose', { vira: 0.35, olhoX: 0.8, olhoY: 0.85 }, m.olhaPilha, { dur: 0.35 }],
    ['gesto', 'olhaCamera', m.f.ninguem - 0.9, { dur: 0.8 }],
    // 5 · do jeito do estudo
    ...corte('jeito', 'determinado', {}, { vira: -0.25, olhoX: -0.7, olhoY: -0.3 }),
    ['pose', { maos: [{ x: -130, y: -250 }, null] }, m.pegaPostit, { dur: 0.3 }],
    ['pose', { maos: [{ x: -175, y: -285 }, null], vira: 0, olhoX: -0.5, olhoY: -0.5 }, m.pegaPostit + 0.6, { dur: 0.3 }],
    ['pose', { maos: null }, m.f.so - 0.2, { dur: 0.3 }],
    ...corte('copo', 'aliviado', {}, { vira: -0.4, olhoX: -1, olhoY: 0.3 }),
    ...corte('semcal', 'determinado', {}, { vira: 0.45, olhoX: 1, olhoY: 0.1 }),
    ['pose', { maos: [null, { x: 150, y: -230 }] }, m.calArranca - 0.1, { dur: 0.1 }],
    ['pose', { maos: [null, { x: 120, y: -140 }] }, m.calArranca + 0.15, { dur: 0.2 }],
    ['pose', { maos: null }, m.calNaPilha + 0.1, { dur: 0.3 }],
    ['gesto', 'olhaCamera', m.calNaPilha + 0.3, { dur: 1.0 }],
    // 8 · banho gelado: toalha, tremendo
    ...corte('banho', 'assustado', { abre: 0.2, cantoE: -6, cantoD: -6 }, {}),
    ['gesto', 'tremer', m.b.banho + 0.3, { dur: 3.5, amp: 0.6 }],
    ['gesto', 'tremer', m.treme - 0.2, { dur: 2.6, amp: 1.3 }],
    ['gesto', 'olhaCamera', m.treme + 0.2, { dur: 1.2 }],
  ], { seed: 31 });
  // na cama: dias 3 e 4, a noite do copo esquecido e a segunda tentativa
  A.cama = atuacao([
    ...corte('dia3', 'dormindo', { olheira: 0.6, abre: 0.3 }, { maos: [{ x: -70, y: -200 }, { x: 70, y: -200 }], gesto: 'segura o livro', contatoMao: [true, true] }),
    ['gesto', 'cochilo', m.b.dia3 + 0.3, { dur: 5, amp: 0.05 }],
    ...corte('dia4', 'neutro', { palpS: 0.35, pupila: 0.4, olheira: 0.85, olhoX: 0.3, olhoY: 0.6 }, { maos: [{ x: -30, y: -150 }, { x: 46, y: -176 }], gesto: 'segura o celular', contatoMao: [false, true], olhoX: 0.3, olhoY: 0.6 }),
    ['expr', 'deslumbrado', m.celAcende + 0.15, { dur: 0.2, mais: { olheira: 0.85, olhoX: 0.3, olhoY: 0.6, brilho: 0.6 } }],
    ['pose', { vira: 0.35, olhoX: 1, olhoY: 0.1 }, m.verHora, { dur: 0.25 }],
    ['pose', { vira: 0, olhoX: 0.3, olhoY: 0.6 }, m.verHora + 0.8, { dur: 0.3 }],
    ...corte('esqueceu', 'dormindo', { olheira: 0.3 }, {}),
    // segunda tentativa
    // dia 12: o alarme toca, ela abre um olho para o despertador e volta a dormir (o copo fica cheio)
    ...corte('doze', 'dormindo', { olheira: 0.4 }, { vira: 0.1 }),
    ['expr', 'sonolento', m.alarme12 + 0.15, { dur: 0.15, mais: { olheira: 0.4 } }],
    ['pose', { vira: 0.35, olhoX: 1, olhoY: 0.3 }, m.alarme12 + 0.15, { dur: 0.25 }],
    ['expr', 'dormindo', m.alarme12 + 0.8, { dur: 0.35, mais: { olheira: 0.4 } }],
    ['pose', { vira: -0.15, olhoX: 0, olhoY: 0.05 }, m.alarme12 + 0.8, { dur: 0.4 }],
    // dia 31 (depois do corte): mesma cena, de novo; no fim da fala ela olha o copo cheio e depois a câmera
    ['expr', 'dormindo', m.corte31, { dur: 0.01, mais: { olheira: 0.45 } }],
    ['pose', { vira: -0.15, olhoX: 0, olhoY: 0.05 }, m.corte31, { dur: 0.01 }],
    ['expr', 'culpado', m.f.doze - 0.9, { dur: 0.2, mais: { olheira: 0.45 } }],
    ['pose', { vira: 0.35, olhoX: 1, olhoY: 0.5 }, m.f.doze - 0.9, { dur: 0.25 }],
    ['pose', { vira: 0, olhoX: 0, olhoY: 0.05 }, m.f.doze - 0.35, { dur: 0.25 }],
    ['reacao', m.f.doze - 0.35],
    ...corte('seguinte', 'sonolento', { olheira: 0.3 }, { vira: 0.3, olhoX: 1, olhoY: 0.4 }),
    ['pose', { maos: [null, { x: 200, y: -165 }], gesto: 'pega o copo', contatoMao: [false, true] }, m.pega32, { dur: 0.35 }],
    ['pose', { maos: [null, { x: 62, y: -212 }], vira: 0.1, gesto: null }, m.pega32 + 0.4, { dur: 0.3 }],
    ['gesto', 'beber', m.gole32 - 0.2, { dur: 0.8 }],
    ['expr', 'aliviado', m.gole32 + 0.5, { dur: 0.3 }],
    ...corte('d66', 'dormindo', { olheira: 0, abre: 0.1 }, { vira: 0.1 }),
    ['pose', { maos: [null, { x: 200, y: -165 }], vira: 0.3, gesto: 'pega o copo', contatoMao: [false, true] }, m.pega66, { dur: 0.35 }],
    ['pose', { maos: [null, { x: 62, y: -212 }], vira: 0.1, gesto: null }, m.pega66 + 0.4, { dur: 0.3 }],
    ['gesto', 'beber', m.gole66 - 0.2, { dur: 0.8 }],
    ['pose', { maos: [null, { x: 200, y: -165 }], vira: 0.3, gesto: 'devolve o copo', contatoMao: [false, true] }, m.copoVolta - 0.35, { dur: 0.35 }],
    ['pose', { maos: null, vira: 0.15, gesto: null }, m.copoVolta + 0.3, { dur: 0.3 }],
    ['expr', 'desconfiado', m.abreOlho, { dur: 0.25, mais: { palpS: 0.55 } }],
    ['pose', { vira: 0.3, olhoX: 1, olhoY: 0.5 }, m.abreOlho, { dur: 0.3 }],
    ['gesto', 'olhaCamera', m.abreOlho + 1.0, { dur: 1.1 }],
  ], { seed: 33 });
  ATUA = A;
  return A;
}
const W_ = (l, p, k) => T_.W(l, p, k).ini;

// ---------------------------------------------------------------- objetos que dependem do tempo
function etiquetaInteira(cam, x, y) {
  const sx = (wx) => 960 + (wx - cam.cx) * cam.z, sy = (wy) => 540 + (wy - cam.cy) * cam.z;
  return sx(x - 96) >= 0 && sx(x + 96) <= 1920 && sy(y - 60) >= 0 && sy(y + 46) <= 1080;
}
function quantosAmassados(t) { // quantos calendários já estão na pilha (o último entra caindo)
  const m = M;
  let n = 0; for (const r of m.risca) n += fr(t, r.cai - 0.25, r.cai);
  if (t >= m.b.onze) n = 11;
  if (t >= m.calNaPilha - 0.25) n = 11 + fr(t, m.calNaPilha - 0.25, m.calNaPilha);
  return n;
}
// o X tem dois traços: a caneta levanta entre eles (45% / 10% no ar / 45%), igual ao som (som.js)
const levanta = (q) => (q < 0.45 ? (q / 0.45) * 0.5 : q < 0.55 ? 0.5 : 0.5 + ((q - 0.55) / 0.45) * 0.5);
function calendarioEm(g, t, bl) {
  const m = M;
  // título e dia riscado de cada cena
  let titulo = TX.calendario, marcados = 1, q = 1, alfa = 1, voa = 0;
  const i = ['um1', 'um2', 'um3'].indexOf(bl);
  if (['abre', 'qualquer', 'escolheu', 'oudez'].includes(bl)) marcados = 0;
  if (['dia1', 'dia2'].includes(bl)) marcados = bl === 'dia1' ? 0 : 1;
  if (i >= 0) { const r = m.risca[i]; marcados = t > r.x0 ? 1 : 0; q = levanta(fr(t, r.x0, r.x1)); voa = t > r.arranca ? 0 : 1; }
  if (bl === 'segunda') { titulo = TX.calSegunda; marcados = 0; }
  if (bl === 'tres') marcados = 0;
  if (['jeito', 'so', 'copo'].includes(bl)) { titulo = TX.calSegunda; marcados = 0; }
  if (bl === 'semcal') { titulo = TX.calSegunda; marcados = 0; if (t > m.calArranca) return null; }
  const res = AC.calendario(g, CAL.x, CAL.y, { marcados, q, titulo, esc: CAL.esc });
  // o calendário velho saindo na mão dela (o arrancado) aparece por 0,3 s por cima
  if (i >= 0 && t > M.risca[i].arranca && t < M.risca[i].arranca + 0.3) { const u = fr(t, M.risca[i].arranca, M.risca[i].arranca + 0.3); g.save(); g.globalAlpha = 1 - u; g.translate(-80 * u, 160 * u); g.rotate(-0.6 * u); AC.calendario(g, CAL.x, CAL.y, { marcados: 1, titulo, esc: CAL.esc * (1 - 0.5 * u) }); g.restore(); }
  return { res, alvo: i >= 0 && t > M.risca[i].x0 - 0.3 && t < M.risca[i].x1 + 0.25 ? (res.ponta || res.celula(0)) : null };
}

// ---------------------------------------------------------------- habitat (de pé)
function habitat(g, t, cam, bl) {
  const m = M, A = atua(m);
  const noite = false;
  CAM.camada(g, cam, 0.6, () => g.drawImage(H.fundo('dia'), -240, -210));
  CAM.camada(g, cam, 1, () => {
    g.drawImage(H.chao(), -240, HB.chao - 40);
    H.bebedouro(g); H.pote(g);
    H.cama(g); H.criadoMudo(g); H.cobertor(g);
    const protocoloNovo = ['copo', 'semcal'].includes(bl) && (bl !== 'copo' || t > m.copoPousa - 0.6);
    if (!['copo', 'semcal'].includes(bl)) { H.abajur(g, false); K.despertador(g, HB.relogio.x, HB.relogio.y, HB.relogio.r, { min: 7 * 60 }); }
    else K.despertador(g, RELOGIO2.x, RELOGIO2.y, RELOGIO2.r, { min: 7 * 60 });
    if (bl === 'semcal' || (bl === 'copo' && t > m.copoPousa)) OB.copo(g, COPO.x, COPO.y, { nivel: 0.85 });
    // etiqueta do dia (canto do vidro)
    const tag = ['abre', 'qualquer', 'escolheu', 'oudez', 'lista', 'cinco'].includes(bl) ? TX.etiq21 : ['banho', 'tremendo'].includes(bl) ? (t > m.trocaTag ? null : TX.etiq21) : null;
    if (tag && etiquetaInteira(cam, ETQ.x, ETQ.y)) K.etiqueta(g, ETQ.x, ETQ.y, tag, { tam: 42 });
    if (['banho', 'tremendo'].includes(bl) && t > m.trocaTag) {
      const e = fr(t, m.trocaTag, m.trocaTag + 0.25);
      if (etiquetaInteira(cam, 1500, 250)) { K.etiqueta(g, 1500, 240, TX.proximo, { tam: 40, entra: e }); g.save(); g.translate(1500, 340); g.scale(1.35, 1.35); K.etiqueta(g, 0, 0, TX.proximo2, { tam: 27, entra: fr(t, m.trocaTag + 0.15, m.trocaTag + 0.4), rot: 0.04 }); g.restore(); /* a informação principal maior */ }
    }
    // calendário, lista de caixinhas, contagem, pilha, post-it
    const temCal = !['lista', 'cinco', 'dia1', 'banho', 'tremendo'].includes(bl) && !(bl === 'oudez' && t > m.listaCai + 0.3);
    let cal = null;
    if (temCal) cal = calendarioEm(g, t, bl);
    if (bl === 'tres') { // "três vezes": mais dois calendários aparecem ao lado
      m.calExtra.forEach((t0, k) => {
        const e = D.voltaAtras(fr(t, t0, t0 + 0.3)); if (e <= 0) return;
        const cx = CAL.x, cy = CAL.y - (k + 1) * 190; // empilhados no vidro: 21 + 21 + 21
        g.save(); g.translate(cx, cy); g.scale(e, e); g.translate(-cx, -cy); AC.calendario(g, cx, cy, { marcados: 0, titulo: TX.calendario, esc: CAL.esc }); g.restore();
      });
    }
    if (['dia1', 'dia2'].includes(bl)) OB.checklist(g, CHECK.x, CHECK.y, bl === 'dia1' ? TX.dias[0] : TX.dias[1], bl === 'dia1' ? 10 : 9, { q: fr(t, bl === 'dia1' ? m.tique1 : m.tique2, (bl === 'dia1' ? m.tique1 : m.tique2) + 0.9) });
    if (['onze', 'segunda', 'tres', 'ninguem', 'jeito', 'so', 'copo', 'semcal'].includes(bl)) OB.tracos(g, TRACOS.x, TRACOS.y, 11, { tempos: bl === 'onze' ? m.tracosT : null, t });
    const n = quantosAmassados(t);
    if (n > 0 && !['abre', 'qualquer', 'escolheu', 'oudez', 'lista', 'cinco', 'dia1', 'dia2', 'banho', 'tremendo'].includes(bl)) OB.pilhaPapel(g, PILHA.x, PILHA.y, n);
    if (['sobrou'].includes(bl)) OB.postit(g, POSTIT.x, POSTIT.y, TX.postit, { rot: 0.06 * (1 - fr(t, m.postit - 0.2, m.postit)) + 0.06 });
    // a Cobaia
    const p = A.pe(t);
    const lugar = ['um1', 'um2', 'um3', 'semcal', 'tres', 'ninguem'].includes(bl) ? PE_CAL : PE;
    if (cal && cal.alvo) p.maos = [null, { x: (cal.alvo.x - lugar.x) / lugar.esc, y: (cal.alvo.y - lugar.y) / lugar.esc }];
    const r = cobaia(g, lugar.x, lugar.y, lugar.esc, p);
    if (['um1', 'um2', 'um3'].includes(bl) && r.maos[1] && cal && cal.alvo) traco(g, [[r.maos[1].x - 4, r.maos[1].y + 10], [r.maos[1].x + 10, r.maos[1].y - 26]], 10, { seed: 2801, tinta: '#c8323a' }); // giz de cera
    if (bl === 'sobrou' && r.maos[1]) OB.copo(g, r.maos[1].x + 2, r.maos[1].y + 26, { nivel: lerp(0.9, 0.35, fr(t, m.bebe1 + 0.2, m.bebe1 + 0.9)), rot: -0.5 * Math.sin(Math.PI * fr(t, m.bebe1 + 0.15, m.bebe1 + 1.0)) });
    if (['jeito', 'so'].includes(bl) && r.maos[0] && t > m.pegaPostit + 0.25) OB.postit(g, r.maos[0].x, r.maos[0].y - 40, TX.postit, { rot: -0.05, tam: 36 });
    if (['jeito'].includes(bl) && t <= m.pegaPostit + 0.25) OB.postit(g, POSTIT.x - 60, POSTIT.y + 60, TX.postit, { rot: 0.08 });
    if (['banho', 'tremendo'].includes(bl)) OB.toalha(g, r, lugar.esc, t, { treme: bl === 'tremendo' ? 1 : 0.5 });
    // a lista dos dez hábitos (cai na frente do calendário)
    if (bl === 'oudez' || bl === 'lista' || bl === 'cinco') {
      const q = bl === 'oudez' ? fr(t, m.listaCai, m.listaChao) : 1;
      let dest = -1; m.itens.forEach((ti, i) => { if (t >= ti - 0.05) dest = i; });
      if (bl === 'oudez') dest = -1;
      if (q > 0) OB.pergaminho(g, LISTA.x, LISTA.y0, LISTA.y1, TX.lista, { q, destaque: dest });
    }
    H.vidro(g, noite);
    const L = luvaEm(t, bl);
    if (L) { if (L.leva === 'copo') OB.copo(g, L.x, L.y + 120, { nivel: 0.85 }); K.luva(g, L.x, L.y, -Math.PI / 2, { pinca: L.pinca ?? 0.8, esc: 0.9 }); }
  });
  const sx = (x) => 960 + (x - cam.cx) * cam.z, sy = (y) => 540 + (y - cam.cy) * cam.z;
  LZ.luz(g, sx(1150), sy(520), 1800 * cam.z, '#fffdf2', '#c9c4cc', '#ece6dc');
  LZ.brilho(g, sx(1300), sy(300), 700 * cam.z, '#fff4c8', 0.22);
}
function luvaEm(t, bl) {
  const m = M;
  if (bl === 'oudez' && t > m.listaCai - 0.7 && t < m.listaCai + 0.9) { // traz o topo da lista e prende no vidro
    const d = suave(fr(t, m.listaCai - 0.7, m.listaCai - 0.05)), s = entrada(fr(t, m.listaCai + 0.15, m.listaCai + 0.9));
    return { x: LISTA.x, y: lerp(-300, LISTA.y0 - 120, d) - 400 * s, pinca: t < m.listaCai ? 0.9 : 0.2 };
  }
  if (bl === 'copo' && t > m.copoPousa - 1.1 && t < m.copoPousa + 0.8) {
    const d = suave(fr(t, m.copoPousa - 1.1, m.copoPousa)), s = entrada(fr(t, m.copoPousa + 0.1, m.copoPousa + 0.8));
    return { x: COPO.x, y: lerp(-300, COPO.y - 120, d) - 400 * s, leva: t < m.copoPousa ? 'copo' : null, pinca: t < m.copoPousa ? 0.9 : 0.2 };
  }
  if (bl === 'banho' && t > m.trocaTag - 0.9 && t < m.trocaTag + 0.7) {
    const d = suave(fr(t, m.trocaTag - 0.9, m.trocaTag)), s = entrada(fr(t, m.trocaTag + 0.1, m.trocaTag + 0.7));
    return { x: 1520, y: lerp(-250, 240 - 110, d) - 400 * s, pinca: 0.2 };
  }
  return null;
}

// ---------------------------------------------------------------- cama (noite e madrugada)
function cama(g, t, cam, bl) {
  const m = M, A = atua(m);
  const madrugada = ['doze', 'seguinte', 'd66', 'bebeu', 'percebeu'].includes(bl);
  const abajurAceso = bl === 'dia3';
  CAM.camada(g, cam, 0.6, () => H.fundoHabitat(g, true));
  CAM.camada(g, cam, 1, () => {
    g.drawImage(H.chao(), -240, HB.chao - 40);
    H.bebedouro(g); H.pote(g); H.cama(g); H.criadoMudo(g);
    // relógio, abajur e copo de cada noite
    const toca = madrugada && [[m.alarme12, 0.55], [m.alarme31, 0.55], [m.alarme32, 0.55], [m.alarme66, 0.55]].some(([a, d]) => t >= a && t < a + d);
    if (madrugada) {
      const hora = 7 * 60 + (toca ? 0 : 1);
      K.despertador(g, RELOGIO2.x, RELOGIO2.y, RELOGIO2.r, { min: hora, toca: toca ? 1 : 0, t });
    } else {
      H.abajur(g, abajurAceso);
      K.despertador(g, HB.relogio.x, HB.relogio.y, HB.relogio.r, { min: bl === 'dia4' ? 1 * 60 + 40 : bl === 'dia3' ? 23 * 60 + 50 : 2 * 60 + 15 });
    }
    // etiqueta do dia
    const tag = bl === 'doze' ? (t < m.corte31 ? TX.tags[0] : TX.tags[1]) : bl === 'seguinte' ? TX.tags[2] : ['d66', 'bebeu', 'percebeu'].includes(bl) ? TX.tags[3] : null;
    const tagT = bl === 'doze' ? (t < m.corte31 ? m.dia12 : m.dia31) : bl === 'seguinte' ? m.dia32 : bl === 'd66' ? m.dia66 : -1;
    if (tag && etiquetaInteira(cam, ETQ_CAMA.x, ETQ_CAMA.y)) K.etiqueta(g, ETQ_CAMA.x, ETQ_CAMA.y, tag, { tam: 48, entra: tagT < 0 ? 1 : fr(t, tagT, tagT + 0.25) });
    // a Cobaia
    const lugar = madrugada ? CAMA2 : CAMA;
    const p = A.cama(t);
    if (bl === 'esqueceu') { // deitada, dormindo, e o copo cheio no chão
      g.save(); g.translate(430, 640); g.rotate(-Math.PI / 2); cobaia(g, 0, 0, 0.8, { ...p, maos: null }); g.restore();
      AC.cobertorDeitado(g, 300, 650, 452, HB.cama.estrado + 30, { ondas: Math.sin(t * 1.2) * 2 });
      OB.copo(g, COPO_CHAO.x, COPO_CHAO.y, { nivel: 0.9 });
      OB.postit(g, POSTIT.x, POSTIT.y, TX.postit, { cai: fr(t, m.postitCai, m.postitCai + 1.1) });
    } else {
      const r = cobaia(g, lugar.x, lugar.y, lugar.esc, p);
      if (bl === 'dia3') K.livro(g, r.boca.x - 24, r.boca.y + 44, 52, { aberto: 1, rot: 0.08 }); // aberto, caído em cima da boca: os olhos fechados aparecem
      if (bl === 'dia4' && r.maos[1]) K.celular(g, r.maos[1].x + 2, r.maos[1].y - 34, 58, { rot: -0.15, t, acesa: fr(t, m.celAcende, m.celAcende + 0.12) });
      H.cobertor(g);
      if (madrugada) {
        // o copo: no criado-mudo, ou na mão dela quando pega
        const naMao = (bl === 'seguinte' && t > m.pega32 + 0.3) || (bl === 'bebeu' && t > m.pega66 + 0.3 && t < m.copoVolta - 0.05) || (bl === 'd66' && false);
        const bebido = (bl === 'seguinte' && t > m.gole32 + 0.3) || ['bebeu', 'percebeu'].includes(bl) && t > m.gole66 + 0.3;
        const nivel = bl === 'seguinte' ? lerp(0.85, 0.1, fr(t, m.gole32 - 0.2, m.gole32 + 0.5)) : bl === 'bebeu' ? lerp(0.85, 0.05, fr(t, m.gole66 - 0.2, m.gole66 + 0.5)) : bl === 'percebeu' ? 0.05 : 0.85;
        if (naMao && r.maos[1]) OB.copo(g, r.maos[1].x + 2, r.maos[1].y + 26, { nivel, rot: -0.5 * Math.sin(Math.PI * fr(t, (bl === 'seguinte' ? m.gole32 : m.gole66) - 0.35, (bl === 'seguinte' ? m.gole32 : m.gole66) + 0.5)) });
        else OB.copo(g, COPO.x, COPO.y, { nivel: bebido ? 0.05 : nivel });
      }
    }
    H.vidro(g, true);
  });
  const sx = (x) => 960 + (x - cam.cx) * cam.z, sy = (y) => 540 + (y - cam.cy) * cam.z;
  if (abajurAceso) { LZ.luz(g, sx(HB.abajur.x), sy(500), 1400 * cam.z, '#fff3dc', '#4a4a6e'); LZ.brilho(g, sx(HB.abajur.x), sy(490), 380 * cam.z, '#ffcc77', 0.45); }
  else if (madrugada) { const sol = bl === 'd66' || bl === 'bebeu' || bl === 'percebeu' ? 0.5 : 0.25; LZ.luz(g, sx(560), sy(420), 1500 * cam.z, '#c9c2d8', '#2a2c48', '#7a7fa6'); LZ.brilho(g, sx(1300), sy(200), 900 * cam.z, '#ffd9a8', sol); }
  else LZ.luz(g, sx(560), sy(420), 1500 * cam.z, '#9aa6d6', '#1d2140', '#5a6290');
  if (bl === 'dia4') LZ.brilho(g, sx(CAMA.x + 40), sy(CAMA.y - 300), 300 * cam.z, '#8cc8ff', 0.55 * fr(t, m.celAcende, m.celAcende + 0.12));
}

// ---------------------------------------------------------------- câmeras
function cameraEm(t) {
  const p = planoEm(t), m = M, b = p.bloco;
  const geral = { cx: 1250, cy: 590, z: 1.3 };
  let keys;
  switch (b) {
    case 'abre': keys = [{ t: p.ini, cx: 1180, cy: 600, z: 1.15, dz: 0.012 }]; break;
    case 'qualquer': keys = [{ t: p.ini, cx: 1180, cy: 590, z: 1.32, dz: 0.006 }]; break;
    case 'escolheu': keys = [{ t: p.ini, cx: 1160, cy: 600, z: 1.55, dz: 0.008 }]; break;
    case 'oudez': keys = [{ t: p.ini, cx: 1180, cy: 590, z: 1.5, dz: 0 }, { t: m.listaCai - 0.1, cx: 1330, cy: 520, z: 1.12, d: 0.6, dz: 0.004 }]; break;
    case 'lista': keys = [{ t: p.ini, cx: 1625, cy: 300, z: 1.55, dz: 0 }, ...m.itens.slice(0, 9).map((ti, i) => ({ t: ti - 0.15, cx: 1625, cy: lerp(300, 720, i / 8), z: 1.55, d: 0.45, dz: 0 }))]; break;
    case 'cinco': keys = [{ t: p.ini, cx: 1520, cy: 740, z: 1.6, dz: 0 }, { t: m.deNovo - 0.3, cx: 1260, cy: 600, z: 1.35, d: 0.7, dz: 0.006 }]; break;
    case 'dia1': case 'dia2': keys = [{ t: p.ini, cx: 1260, cy: 520, z: 1.38, dz: 0.008 }]; break;
    case 'dia3': keys = [{ t: p.ini, cx: 520, cy: 560, z: 1.8, dz: 0.008 }]; break;
    case 'dia4': keys = [{ t: p.ini, cx: 600, cy: 560, z: 1.6, dz: 0.004 }, { t: m.verHora - 0.3, cx: 700, cy: 560, z: 1.75, d: 0.5, dz: 0.004 }]; break;
    case 'um1': keys = [{ t: p.ini, cx: 1470, cy: 620, z: 1.6, dz: 0.01 }]; break;
    case 'um2': keys = [{ t: p.ini, cx: 1520, cy: 630, z: 1.75, dz: 0.012 }]; break;
    case 'um3': keys = [{ t: p.ini, cx: 1490, cy: 640, z: 1.9, dz: 0.014 }]; break;
    case 'onze': keys = [{ t: p.ini, cx: 1250, cy: 600, z: 1.2, dz: 0.004 }, { t: m.onze - 0.3, cx: 1445, cy: 480, z: 1.35, d: 0.6, dz: 0.004 }]; break;
    case 'segunda': keys = [{ t: p.ini, cx: 1520, cy: 620, z: 1.5, dz: 0.008 }]; break;
    case 'sobrou': keys = [{ t: p.ini, cx: 1080, cy: 560, z: 1.45, dz: 0.008 }]; break;
    case 'esqueceu': keys = [{ t: p.ini, cx: 560, cy: 600, z: 1.4, dz: 0 }, { t: p.ini + 0.1, cx: 760, cy: 700, z: 2.0, d: Math.max(1, p.ate - p.ini - 0.4), dz: 0 }]; break;
    case 'tres': keys = [{ t: p.ini, cx: 1500, cy: 640, z: 1.55, dz: 0 }, { t: m.calExtra[0] - 0.25, cx: 1520, cy: 560, z: 1.22, d: 0.6, dz: 0.004 }]; break;
    case 'ninguem': keys = [{ t: p.ini, cx: 1400, cy: 640, z: 1.4, dz: 0 }, { t: m.olhaPilha - 0.2, cx: 1330, cy: 720, z: 1.6, d: 0.8, dz: 0.006 }]; break;
    case 'jeito': case 'so': keys = [{ t: p.ini, cx: 1080, cy: 580, z: 1.45, dz: 0.006 }]; break;
    case 'copo': keys = [{ t: p.ini, cx: 1000, cy: 600, z: 1.3, dz: 0 }, { t: m.copoPousa - 0.9, cx: 850, cy: 620, z: 1.6, d: 0.8, dz: 0.006 }]; break;
    case 'semcal': keys = [{ t: p.ini, cx: 1440, cy: 640, z: 1.45, dz: 0.006 }]; break;
    case 'doze': keys = [{ t: p.ini, cx: 700, cy: 600, z: 1.7, dz: 0.006 }, { t: m.corte31, cx: 690, cy: 590, z: 1.9, d: 0.001, dz: 0.008 }]; break; // corte seco na pausa da fala
    case 'seguinte': keys = [{ t: p.ini, cx: 700, cy: 600, z: 1.75, dz: 0.008 }]; break;
    case 'd66': keys = [{ t: p.ini, cx: 640, cy: 560, z: 1.3, dz: 0.01 }]; break;
    case 'bebeu': keys = [{ t: p.ini, cx: 700, cy: 590, z: 1.65, dz: 0.006 }]; break;
    case 'percebeu': keys = [{ t: p.ini, cx: 690, cy: 580, z: 1.8, dz: 0.012 }]; break;
    case 'banho': keys = [{ t: p.ini, cx: 1260, cy: 560, z: 1.3, dz: 0.004 }]; break;
    case 'tremendo': keys = [{ t: p.ini, cx: 1120, cy: 600, z: 1.7, dz: 0.012 }]; break;
    default: keys = [{ t: p.ini, ...geral, dz: 0.004 }];
  }
  const ims = [];
  for (const [n, f] of [['listaChao', 0.5]]) if (t >= m[n] && t < m[n] + 0.8) ims.push({ t: m[n], forca: f });
  for (const tt of m.calExtra) if (t >= tt && t < tt + 0.6) ims.push({ t: tt, forca: 0.25 });
  return CAM.viva(CAM.chaves(keys, t), t, ims, { resp: 1, seed: 7 });
}

// ---------------------------------------------------------------- tela final (a mesma do ep01)
function telaFinal(g, t) {
  const m = M, u = t - m.b.final;
  g.fillStyle = '#3d8fd1'; g.fillRect(0, 0, 1920, 1080);
  g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 3;
  for (let x = 0; x < 1920; x += 120) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1080); g.stroke(); }
  for (let y = 0; y < 1080; y += 120) { g.beginPath(); g.moveTo(0, y); g.lineTo(1920, y); g.stroke(); }
  g.save(); g.translate(470, 210); g.font = '120px Archivo'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = TINTA; g.strokeText('COBAIA', 0, 0); g.fillStyle = '#fbf7ec'; g.fillText('COBAIA', 0, 0);
  g.rotate(-0.035); forma(g, [[-210, 22], [215, 22], [222, 92], [-205, 94]], '#efe2b8', { seed: 950, linha: 5, reto: true }); g.fillStyle = '#c8323a'; g.font = '56px Kalam'; g.textBaseline = 'middle'; g.fillText('profissional', 4, 60); g.restore();
  const acena = Math.sin(u * 7) * 40;
  cobaia(g, 430, 1080, 1.45, { ...EXPR.alegre, vira: 0.15, maos: [null, { x: 170 + acena * 0.3, y: -330 + Math.abs(acena) * 0.2 }], sq: 0.01 * Math.sin(u * 3) });
  const { largura } = require('../../motor/letras');
  const xCard = 1380 - largura('PRÓXIMO EXPERIMENTO →', 64, 'Archivo') / 2;
  g.save(); g.font = '64px Archivo'; g.textAlign = 'left'; g.lineJoin = 'round'; g.lineWidth = 14; g.strokeStyle = TINTA; g.strokeText(TX.proximoCard, xCard, 250); g.fillStyle = '#ffb347'; g.fillText(TX.proximoCard, xCard, 250); g.restore();
  LZ.vinheta(g, 0.3);
}
function bancada(g) {
  g.fillStyle = '#d9dde1'; g.fillRect(-500, -500, 3000, 2200);
  g.fillStyle = 'rgba(120,130,140,0.12)';
  for (let i = 0; i < 260; i++) { g.beginPath(); g.arc(D.hash(i) * 1920, D.hash(i * 3.3) * 1080, 1 + D.hash(i * 7) * 2, 0, Math.PI * 2); g.fill(); }
  forma(g, elipsePts(1640, 860, 110, 110, 18), '#e9e4da', { seed: 900 });
  forma(g, elipsePts(1640, 860, 84, 84, 16), '#4a2e1c', { seed: 901, linha: 3 });
  forma(g, [[1748, 836], [1800, 820], [1810, 890], [1748, 884]], '#e9e4da', { seed: 902 });
}

// enquadramento de cada página (folga em px em volta do que vai ser escrito; zMax limita o quão perto)
const PAGINA_CAM = { pessoas: { folga: 75, zMax: 1.4 }, protocolo: { folga: 70, zMax: 1.45 }, ficha: { folga: 60 }, estudo: { folga: 50 }, revisao: { folga: 70, zMax: 1.4 }, veredito: { folga: 60 }, inscreve: { folga: 70, zMax: 1.45 } };
CD.ESCRITA.mao = true; // escrita à mão (motor/escrita.js) no ep02

// ---------------------------------------------------------------- o quadro
function desenhar(g, t, T) {
  T_ = T; marcas(T); atua(M);
  const p = planoEm(t);
  D.linhaK.k = 1;
  if (p.id === 'pag') {
    const itens = M.paginas[p.pag];
    // v2: câmera FIXA nas páginas (o dono: "o zoom aproxima, afasta e volta a aproximar, cansa"). Enquadra a página
    // inteira o mais perto possível e não se mexe; só o carimbo dá um tranco curto (é o impacto do veredito).
    const base = CD.camFixa(t, itens, PAGINA_CAM[p.pag] || {});
    const ims = M.carimbo <= t && t < M.carimbo + 0.6 ? [{ t: M.carimbo, forca: 0.5 }] : M.automatico <= t && t < M.automatico + 0.6 ? [{ t: M.automatico, forca: 0.3 }] : [];
    const cam = CAM.viva(base, t, ims, { resp: 0, seed: 4 });
    CAM.camada(g, cam, 1, () => { bancada(g); CD.pagina(g, t, itens); });
    LZ.luz(g, 900, 420, 1500, '#fffaf0', '#8d8a9a');
  } else if (p.id === 'hab') {
    const cam = cameraEm(t); D.linhaK.k = 1 / Math.max(1, cam.z * 0.7); habitat(g, t, cam, p.bloco);
  } else if (p.id === 'cama') {
    const cam = cameraEm(t); D.linhaK.k = 1 / Math.max(1, cam.z * 0.7); cama(g, t, cam, p.bloco);
  } else telaFinal(g, t);
  D.linhaK.k = 1;
  LZ.vinheta(g, 0.42);
  LZ.grao(g, 0.07);
  LZ.escurece(g, Math.max(fr(t, T.total - 1.0, T.total - 0.1), 1 - fr(t, 0, 0.6)));
}

function revisao(m) {
  return [m.b.abre + 1.5, m.umDedo + 0.5, m.listaChao + 0.3, m.itens[2], m.itens[6], m.deNovo + 0.4, m.f.regra - 0.4,
    m.tique1 + 1.0, m.tique2 + 1.0, m.b.dia3 + 1.0, m.verHora + 0.3, m.risca[0].x1, m.risca[2].x1, m.onze + 1.2, m.dieta + 0.5, m.bebe1 + 0.5, m.postitCai + 0.8,
    m.f.sumiu - 0.4, m.f.media - 0.3, m.calExtra[1] + 0.5, m.f.esquecer - 0.3, m.olhaPilha + 0.5, m.f.revisao - 0.4,
    m.pegaPostit + 0.8, m.copoPousa + 0.2, m.calNaPilha + 0.3, m.alarme12 + 0.5, m.alarme31 + 0.6, m.gole32, m.dia66 + 0.5, m.gole66, m.abreOlho + 0.5,
    m.carimbo + 0.5, m.f.esqueceu2 - 0.3, m.trocaTag + 0.6, m.treme + 0.5, m.f.inscreve - 0.3, m.b.final + 4];
}

module.exports = {
  blocos: blocos.map(({ id, fala, antes, depois, dur }) => (fala ? { id, fala, antes, depois } : { id, dur })),
  desenhar, revisao, marcas, planoEm,
  contatos: (T) => marcas(T).contatos,
};

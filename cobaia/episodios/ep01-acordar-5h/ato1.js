// COBAIA PROFISSIONAL · EP01 · ATO 1 (o piloto aprovado, preservado)
// Vem de episodios/ep00-piloto/episodio.js com as falas renumeradas (L6 do piloto = L7 aqui) e um bloco
// novo, "serve" (L6: "é pra isso que serve uma cobaia"). O veredito e o fim saíram para o ato 5.
// Fontes em FONTES.md. Toda ação ligada à narração usa T.W(fala, palavra): com a gravação do dono,
// os tempos se ajustam sozinhos.
const path = require('path');
const { GlobalFonts } = require('@napi-rs/canvas');
const D = require('../../motor/desenho');
const H = require('../../motor/habitat');
const K = require('../../motor/kit');
const LZ = require('../../motor/luz');
const CAM = require('../../motor/camera');
const { cobaia } = require('../../motor/cobaia');
const { atuacao, EXPR } = require('../../motor/atuacao');
const { fala } = require('../../motor/letras');
const IK = require('../../motor/ik');
const TX = require('./textos.json');
const { fr, suave, saida, entrada, lerp, clamp, chave, traco, forma, elipsePts, TINTA } = D;

const RAIZ = path.join(__dirname, '../..');
const fonte = (arq, nome) => GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', arq), nome);
fonte('ArchivoBlack-Regular.ttf', 'Archivo'); fonte('Kalam-Regular.ttf', 'Kalam');

const FPS = 24;
const blocos = [
  { id: 'abre', dur: 1.6 },
  { id: 'livro', fala: 'L1', antes: 0.5, depois: 1.3 },
  { id: 'capa', fala: 'L2', antes: 0.3, depois: 1.4 },
  { id: 'leitura', fala: 'L3', antes: 0.3, depois: 2.8 },
  { id: 'noite', fala: 'L4', antes: 0.25, depois: 0.9 },
  { id: 'relogio', dur: 3.2 },
  { id: 'susto', dur: 2.5 },
  { id: 'protocolo', fala: 'L5', antes: 0.7, depois: 0.6 },
  { id: 'serve', fala: 'L6', antes: 0.35, depois: 1.3 },
  { id: 'dia1', fala: 'L7', antes: 0.5, depois: 1.2 },
  { id: 'otimo1', fala: 'L8', antes: 0.1, depois: 2.4 },
  { id: 'onze', fala: 'L9', antes: 0.5, depois: 0.5 },
  { id: 'seis', fala: 'L10', antes: 0.2, depois: 1.3 },
  { id: 'dia3', fala: 'L11', antes: 0.5, depois: 4.2 },
  { id: 'dia7', fala: 'L12', antes: 0.5, depois: 5.6 },
  { id: 'estudo', fala: 'L13', antes: 0.6, depois: 0.4 },
  { id: 'curva', fala: 'L14', antes: 0.2, depois: 0.8 },
  { id: 'achavam', fala: 'L15', antes: 0.2, depois: 0.5 },
  { id: 'bem', dur: 3.4 },
  { id: 'jeito', fala: 'L16', antes: 0.3, depois: 0.5 },
  { id: 'dez', fala: 'L17', antes: 0.2, depois: 1.0 },
  { id: 'reacao', dur: 3.4 },
];

const HB = H.HAB;
const CAMA = { x: 470, y: 762, esc: 0.8 };      // Cobaia sentada na cama
const PE = { x: 1250, y: HB.pe, esc: HB.escala }; // Cobaia de pé
const TOPO_COBERTOR = HB.cama.colchao + 8;
// onde uma peça que cai para, em cada x do habitat
function chaoEm(x) {
  if (x > HB.cama.x0 + 220 && x < HB.cama.x1 + 12) return TOPO_COBERTOR + 6;
  if (x > HB.criado.x0 - 8 && x < HB.criado.x1 + 8) return HB.criado.topo - 12;
  return HB.pe + 14;
}
const pulso = (t, t0, larg = 0.07) => Math.max(0, 1 - Math.abs(t - t0) / larg);

// ---------------------------------------------------------------- marcas (todos os instantes)
let M = null;
function marcas(T) {
  if (M) return M;
  const b = (id) => T.B(id).ini, W = (l, p, n) => T.W(l, p, n).ini;
  const m = { b: {}, C: [] };
  for (const bl of blocos) m.b[bl.id] = b(bl.id);
  const C = (nome, t) => { m.C.push({ nome, t }); return t; };
  // livro: a luva desce, solta em "hábito"; cai no cobertor
  m.luvaDesce = m.b.livro + 0.3;
  m.solta = W('L1', 'hábito');
  m.livroH = TOPO_COBERTOR + 4 - 360;
  m.livroCai = C('livro cai no cobertor', m.solta + Math.sqrt((2 * (TOPO_COBERTOR + 4 - 360)) / 3000));
  m.olhaLivro = m.livroCai + 0.22;
  m.cinco = W('L2', 'cinco');
  m.encanta = m.cinco + 0.25;
  // leitura: o relógio corre das 23:10 até 4:58
  m.pega = m.b.leitura + 0.15;
  m.fecha = C('livro fecha', T.B('leitura').fim - 0.7);
  m.abraca = T.B('leitura').fim - 0.35;
  m.folhas = [];
  { let t = m.b.leitura + 0.6, dt = 0.5; while (t < m.fecha - 0.25) { m.folhas.push(C('folha vira', t)); t += dt; dt = Math.max(0.12, dt * 0.84); } }
  // 4:58 -> 4:59 -> 5:00
  m.tic59 = C('ponteiro 4:59', m.b.relogio + 1.0);
  m.alarme1 = C('alarme toca', m.b.relogio + 2.2);
  m.pula = m.b.susto + 0.05;
  m.livroVoa = m.pula + 0.06;
  m.livroChao = C('livro bate no chão', m.livroVoa + 0.62);
  m.olhaCam1 = m.b.susto + 1.25;
  // protocolo
  m.escreve1 = W('L5', 'experimento');
  m.escreve2 = W('L5', 'acordar');
  // dia 1
  m.tag1 = C('etiqueta DIA 1', m.b.dia1 + 0.25);
  m.pulo1 = W('L7', 'um') + 0.35;
  m.aterra1 = C('pulo: pés no chão', m.pulo1 + 0.12 + 0.42);
  m.otimo1 = T.fala('L8').fim + 0.25;
  m.cai1 = m.otimo1 + 1.0;
  // onze: a câmera vai até o relógio
  m.vaiRelogio = W('L9', 'onze') - 0.35;
  // seis: os ponteiros correm 6 horas; alarme
  m.corre0 = m.b.seis + 0.1; m.corre1 = T.B('seis').fim - 0.25;
  m.alarme3 = C('alarme toca', T.B('seis').fim);
  // dia 3: ele acorda no tranco, a luva desliga o alarme
  m.tag3 = C('etiqueta DIA 3', m.b.dia3 + 0.2);
  m.tranco3 = m.b.dia3 + 0.35;
  m.desliga3 = C('luva aperta o alarme', T.fala('L11').fim + 0.25);
  m.otimo3 = m.desliga3 + 0.9;
  m.cai3 = m.otimo3 + 1.1;
  // dia 7: dorme em pé; letras caem na cabeça
  m.tag7 = C('etiqueta DIA 7', m.b.dia7 + 0.2);
  m.desliga7 = C('luva aperta o alarme', T.fala('L12').fim + 0.3);
  m.otimo7 = m.desliga7 + 1.0;
  m.cai7 = m.otimo7 + 1.2;
  m.ronco7 = T.B('dia7').fim - 1.2;
  // estudo e curvas
  m.titEst = W('L13', 'dois');
  m.adultos = W('L13', 'quarenta');
  m.l8h = W('L14', 'quem');
  m.l6h = W('L14', 'ritmo'); // L14 foi reescrita no ep01 ("nesse ritmo")
  m.lDuas = W('L14', 'duas', 2);
  m.lSentiam = W('L15', 'achavam');
  // bem: o "O" escorrega da cabeça
  m.escorrega = m.b.bem + 1.3;
  m.ronco = m.b.bem + 2.3;
  // jeito / dez: a luva pega o relógio e acerta para as 22:00
  m.pegaRel = C('luva pega o relógio', W('L16', 'funciona'));
  m.chegaRel = T.fala('L16').fim + 0.2;
  m.acorda = C('relógio chega perto: ele acorda', m.chegaRel + 0.1);
  m.gira0 = m.b.dez + 0.15; m.gira1 = W('L17', 'dez');
  m.dezCerto = C('ponteiros param nas 22:00', m.gira1);
  m.choque = m.gira1 + 0.24;
  m.olhaCel = m.b.reacao + 0.5;
  m.olhaCam2 = m.b.reacao + 1.55;
  m.abracaCel = m.b.reacao + 2.0;
  // serve (L6): a luva dá dois tapinhas na cabeça dela em "cobaia"; ela sorri e faz joinha
  m.brilhaServe = W('L6', 'muda');
  m.luvaServe = W('L6', 'bom') - 0.2;
  m.tap1 = C('luva: tapinha na cabeça', W('L6', 'cobaia', 2));
  m.tap2 = C('luva: tapinha na cabeça', m.tap1 + 0.32);
  m.joinha = m.tap2 + 0.35;

  // letras (fala escrita da Cobaia): todas usam o texto do arquivo de idioma
  const yAcima = PE.y - 420 * PE.esc - 70;
  m.F1 = fala(TX.otimo, { x: 1525, y: 500, tam: 70, t0: m.otimo1, solta: m.cai1, chao: chaoEm, seed: 3 });
  m.F3 = fala(TX.otimo, { x: 690, y: 430, tam: 64, t0: m.otimo3, solta: m.cai3, chao: chaoEm, tremor: 1, intervalo: 0.17, ordem: 'aleatoria', seed: 8 });
  m.F7 = fala(TX.otimo, { x: PE.x, y: yAcima, tam: 58, t0: m.otimo7, solta: m.cai7, tremor: 0.4, intervalo: 0.13, seed: 5, chao: (x) => (Math.abs(x - PE.x) < 108 ? topoCabeca(x) : HB.pe + 14) });
  for (const F of [m.F1, m.F3, m.F7]) for (const c of F.contatos) m.C.push({ nome: c.nome, t: c.t, x: c.x, cabeca: F === m.F7 && Math.abs(c.x - PE.x) < 108 });
  // o "O" final cai da cabeça em "bem"
  m.oFinal = m.F7.pecas.filter((p) => p.ch !== ' ').slice(-2)[0];
  m.oCai = C('o "O" escorrega e bate no chão', m.escorrega + 0.45);

  // planos (um por bloco, mais os cortes internos)
  const P = [];
  const plano = (id, de, ate, bloco) => P.push({ id, de, ate, bloco });
  for (const bl of blocos) {
    const B = T.B(bl.id);
    const tipo = { abre: 'geral', livro: 'geral', capa: 'cama', leitura: 'geral', noite: 'cama', relogio: 'relogio', susto: 'geral', protocolo: 'prancheta', serve: 'geral', dia1: 'geral', otimo1: 'geral', onze: 'onze', seis: 'relogio', dia3: 'geral', dia7: 'geral', estudo: 'grafico', curva: 'grafico', achavam: 'grafico', bem: 'empe', jeito: 'geral', dez: 'dez', reacao: 'dez' }[bl.id];
    plano(tipo, B.ini, B.fim, bl.id);
  }
  // blocos que continuam o plano anterior (sem corte): a câmera não recomeça
  const CONTINUA = ['otimo1', 'curva', 'achavam', 'reacao'];
  P.forEach((p, i) => { p.run = CONTINUA.includes(p.bloco) ? P[i - 1].run : p.bloco; p.ini = CONTINUA.includes(p.bloco) ? P[i - 1].ini : p.de; });
  m.planos = P;
  m.contatos = m.C.sort((a, b2) => a.t - b2.t);
  M = m;
  return m;
}
const planoEm = (t) => M.planos.find((p) => t >= p.de && t < p.ate) || M.planos[M.planos.length - 1];
const bloco = (t) => planoEm(t).bloco;
const noBloco = (t, ...ids) => ids.includes(bloco(t));

// ---------------------------------------------------------------- atuação da Cobaia (uma linha do tempo)
let ATUA = null;
function atua(m) {
  if (ATUA) return ATUA;
  const ev = [
    ['expr', 'neutro', 0, { mais: { palpS: 0.32, olhoY: 0.55, olhoX: 0.2 } }],
    ['pose', { maos: [{ x: -30, y: -150 }, { x: 46, y: -176 }], gesto: 'segura o celular', contatoMao: [false, true] }, 0],          // celular na mão
    ['gesto', 'susto', m.livroCai, { forca: 0.35 }],
    ['reacao', m.livroCai],
    ['pose', { olhoX: 0.75, olhoY: 0.6, vira: 0.25 }, m.olhaLivro, { dur: 0.2 }],
    ['expr', 'deslumbrado', m.encanta, { dur: 0.22, mais: { olhoX: 0.6, olhoY: 0.55 } }],
    ['reacao', m.encanta],
    // leitura: segura o livro aberto, olhos descendo nas linhas
    ['pose', { vira: 0, maos: [{ x: -62, y: -138 }, { x: 62, y: -138 }], gesto: 'segura o livro', contatoMao: [true, true] }, m.pega, { dur: 0.25 }],
    ['expr', 'determinado', m.pega + 0.2, { mais: { olhoY: 0.85 } }],
    ['expr', 'alegre', m.fecha + 0.1, { dur: 0.2 }],
    ['pose', { maos: [{ x: -58, y: -150 }, { x: 58, y: -150 }] }, m.abraca, { dur: 0.25 }],
    ['expr', 'confiante', m.b.noite + 0.3, { dur: 0.3 }],
    // susto do alarme (no geral, depois do close do relógio)
    ['gesto', 'susto', m.pula, { forca: 1.2 }],
    ['expr', 'assustado', m.pula, { dur: 0.06 }],
    ['pose', { maos: [{ x: -170, y: -300 }, { x: 170, y: -300 }], vira: 0.4, gesto: null }, m.pula, { dur: 0.08 }],
    ['pose', { maos: null, olhoX: 0.9, olhoY: 0.1 }, m.pula + 0.5, { dur: 0.3 }],
    ['gesto', 'olhaCamera', m.olhaCam1, { dur: 1.2 }],
    ['expr', 'exausto', m.olhaCam1 + 0.15, { dur: 0.35, mais: { olheira: 0.5 } }],
    ['reacao', m.olhaCam1],
  ];
  const evPe = [ // de pé (serve, dias 1 e 7)
    // serve (L6): esperança, a luva, dois tapinhas, joinha inocente
    ['expr', 'exausto', m.b.serve, { dur: 0.01, mais: { olheira: 0.6 } }],
    ['pose', { vira: 0.1, maos: null }, m.b.serve, { dur: 0.01 }],
    ['expr', 'deslumbrado', m.brilhaServe, { dur: 0.2, mais: { olheira: 0.5 } }],
    ['pose', { maos: [{ x: -170, y: -320 }, { x: 170, y: -320 }] }, m.brilhaServe, { dur: 0.2 }],
    ['reacao', m.brilhaServe],
    ['pose', { maos: null, olhoX: 0.25, olhoY: -0.85, vira: 0 }, m.luvaServe + 0.15, { dur: 0.25 }],
    ['expr', 'neutro', m.luvaServe + 0.15, { dur: 0.25, mais: { olheira: 0.5, palpS: 0, pupila: 0.42, olhoY: -0.85, olhoX: 0.25 } }],
    ['gesto', 'tapinha', m.tap1],
    ['gesto', 'tapinha', m.tap2],
    ['reacao', m.tap2],
    ['expr', 'alegre', m.tap2 + 0.15, { dur: 0.2, mais: { olheira: 0.5 } }],
    ['pose', { olhoX: 0, olhoY: 0.05, maos: [null, { x: 165, y: -265 }], maoForma: [null, 'joinha'] }, m.joinha, { dur: 0.2 }],
    ['gesto', 'olhaCamera', m.joinha, { dur: 1.2 }],
    ['pose', { maos: null, maoForma: [null, null] }, m.b.dia1 - 0.01, { dur: 0.01 }],
    ['expr', 'determinado', m.b.dia1],
    ['pose', { vira: 0.15, maos: null }, m.b.dia1],
    ['gesto', 'pulo', m.pulo1, { alt: 110 }],
    ['expr', 'alegre', m.pulo1 + 0.1, { dur: 0.15 }],
    ['pose', { maos: [{ x: -175, y: -330 }, { x: 175, y: -330 }] }, m.pulo1 + 0.1, { dur: 0.15 }],
    ['pose', { maos: [{ x: -150, y: -110 }, { x: 196, y: -250 }], maoForma: [null, 'aponta'] }, m.aterra1 + 0.3, { dur: 0.25 }],
    ['expr', 'confiante', m.aterra1 + 0.3, { dur: 0.2 }],
    ['gesto', 'sim', m.otimo1 + 0.1, { dur: 0.6 }],
    ['pose', { olhoX: 0.7, olhoY: 0.3 }, m.cai1 + 0.1, { dur: 0.2 }],
    ['gesto', 'olhaCamera', m.cai1 + 0.9, { dur: 1.1 }],
    ['reacao', m.cai1 + 0.9],
    // dia 7: dormindo em pé, celular aceso na mão
    ['expr', 'dormindo', m.b.dia7, { dur: 0.01, mais: { olheira: 1 } }],
    ['pose', { vira: 0, maos: [{ x: -150, y: -110 }, { x: 70, y: -196 }], maoForma: [null, null], gesto: 'segura o celular (em pé)', contatoMao: [false, true] }, m.b.dia7, { dur: 0.01 }],
    ['gesto', 'cochilo', m.b.dia7 + 0.1, { dur: 9, amp: 0.05 }],
    ['gesto', 'cochilo', m.b.dia7 + 9.1, { dur: 30, amp: 0.05 }],
    ['gesto', 'tranco', m.acorda],
    ['expr', 'sonolento', m.acorda, { dur: 0.15 }],
    ['pose', { olhoX: -0.6, olhoY: -0.15, vira: -0.2 }, m.acorda + 0.2, { dur: 0.2 }],
    ['expr', 'assustado', m.choque, { dur: 0.08, mais: { olhoX: -0.65, olhoY: -0.1, olheira: 0.8 } }],
    ['gesto', 'susto', m.choque, { forca: 0.6 }],
    ['reacao', m.choque],
    ['pose', { olhoX: 0.55, olhoY: 0.75, vira: 0.1 }, m.olhaCel, { dur: 0.2 }],
    ['expr', 'culpado', m.olhaCel + 0.1, { dur: 0.25, mais: { olheira: 0.8, olhoX: 0.55, olhoY: 0.75 } }],
    ['gesto', 'olhaCamera', m.olhaCam2, { dur: 3 }],
    ['pose', { maos: [{ x: -36, y: -176 }, { x: 40, y: -190 }] }, m.abracaCel, { dur: 0.3 }],
    ['reacao', m.olhaCam2],
  ];
  const evCama3 = [ // dia 3, na cama
    ['expr', 'dormindo', m.b.dia3, { dur: 0.01, mais: { olheira: 0.7 } }],
    ['pose', { maos: null, vira: 0 }, m.b.dia3, { dur: 0.01 }],
    ['gesto', 'tranco', m.tranco3],
    ['expr', 'exausto', m.tranco3 + 0.05, { dur: 0.2, mais: { olheira: 0.8 } }],
    ['pose', { olhoX: 0.8, olhoY: 0.3, vira: 0.3 }, m.tranco3 + 0.4, { dur: 0.4 }],
    ['pose', { olhoX: 0.2, olhoY: 0, vira: 0 }, m.otimo3 - 0.2, { dur: 0.3 }],
    ['expr', 'sonolento', m.otimo3 + 0.5, { dur: 0.6, mais: { olheira: 0.8, cantoE: 6, cantoD: 6 } }],
    ['pose', { olhoY: 0.6 }, m.cai3 + 0.4, { dur: 0.5 }],
  ];
  ATUA = { cama: atuacao(ev, { seed: 3 }), pe: atuacao(evPe, { seed: 5 }), cama3: atuacao(evCama3, { seed: 7 }) };
  return ATUA;
}

// estado da Cobaia de pé no dia 7 (para as letras pousarem na cabeça)
function poseDia7(t) { return atua(M).pe(t); }
function topoCabeca(x) { // topo da cabeça em pé, sem balanço (é onde as peças batem)
  const u = clamp((x - PE.x) / (150 * PE.esc), -0.98, 0.98);
  return PE.y - (210 + 210 * Math.sqrt(1 - u * u)) * PE.esc;
}

// ---------------------------------------------------------------- relógio: hora em cada instante
function horaEm(t) {
  const m = M;
  const B = (id) => ({ ini: m.b[id], fim: m.planos.find((p) => p.bloco === id).ate });
  if (t < B('leitura').ini + 0.5) return 23 * 60 + 8 + t / 60;
  if (t < m.fecha) return 23 * 60 + 10 + (4 * 60 + 58 + 24 * 60 - (23 * 60 + 10)) * D.suave(fr(t, B('leitura').ini + 0.5, m.fecha));
  if (t < m.tic59) return 24 * 60 + 4 * 60 + 58;
  if (t < m.alarme1) return 24 * 60 + 4 * 60 + 59;
  if (t < B('onze').ini) return 24 * 60 + 5 * 60 + (t - m.alarme1) / 60;
  if (t < m.corre0) return 23 * 60 + (t - B('onze').ini) / 60;
  if (t < m.corre1) return 23 * 60 + 6 * 60 * D.suave(fr(t, m.corre0, m.corre1));
  if (t < m.gira0) return 29 * 60 + Math.max(0, t - m.corre1) / 60;
  if (t < m.gira1) return lerp(29 * 60 + 1, 22 * 60, D.suave(fr(t, m.gira0, m.gira1)));
  return 22 * 60;
}

// ---------------------------------------------------------------- luva do pesquisador no habitat
function luvaHabitat(t) {
  const m = M;
  // 0) serve: desce até a cabeça dela, dois tapinhas, sobe
  if (t > m.luvaServe - 0.1 && t < m.joinha + 1.2 && bloco(t) === 'serve') {
    const topo = topoCabeca(PE.x) - 46;
    const desce = saida(fr(t, m.luvaServe, m.tap1 - 0.15)), sobe = entrada(fr(t, m.tap2 + 0.3, m.joinha + 1.1));
    const bate = Math.max(pulso(t, m.tap1, 0.12), pulso(t, m.tap2, 0.12));
    return { x: PE.x + 10, y: lerp(-260, topo - 30, desce) + 30 * bate - 700 * sobe, ang: -Math.PI / 2 + 0.1, pinca: 0, aberta: true };
  }
  // 1) traz o livro
  if (t > m.luvaDesce - 0.1 && t < m.solta + 1.4) {
    const desce = saida(fr(t, m.luvaDesce, m.luvaDesce + 1.3)), sobe = entrada(fr(t, m.solta + 0.35, m.solta + 1.3));
    const y = lerp(-260, 300, desce) - 620 * sobe;
    return { x: 600, y, ang: -Math.PI / 2 + 0.08, pinca: t < m.solta ? 0.75 : lerp(0.75, 0, fr(t, m.solta, m.solta + 0.12)), livro: t < m.solta };
  }
  // 2) desliga o alarme (dias 3 e 7)
  for (const td of [m.desliga3, m.desliga7]) {
    if (t > td - 0.9 && t < td + 0.9) {
      const q = suave(fr(t, td - 0.85, td)), v = entrada(fr(t, td + 0.15, td + 0.9));
      return { x: HB.relogio.x + 6, y: lerp(-220, HB.relogio.y - 150, q) - 520 * v, ang: -Math.PI / 2, pinca: 0, aperta: pulso(t, td, 0.12) };
    }
  }
  // 4) segura o relógio na frente da cara dele (dez e reação)
  if (t >= m.chegaRel && ['dez', 'reacao'].includes(bloco(t))) {
    const sai = entrada(fr(t, m.b.reacao + 2.6, m.b.reacao + 3.4));
    return { x: 1066 + Math.sin(t * 1.3) * 3, y: 330 - 700 * sai, ang: -Math.PI / 2 + 0.15, pinca: 0.9, segura: true, fixo: true };
  }
  // 3) pega o relógio e leva até a cara dele
  if (t > m.pegaRel - 1.0 && planoEm(t).id === 'geral') {
    const desce = suave(fr(t, m.pegaRel - 1.0, m.pegaRel)), leva = suave(fr(t, m.pegaRel + 0.2, m.chegaRel));
    const x = lerp(HB.relogio.x + 6, 1060, leva), y = lerp(lerp(-220, HB.relogio.y - 145, desce), 330, leva);
    return { x, y, ang: -Math.PI / 2 + 0.15 * leva, pinca: t > m.pegaRel ? 0.9 : 0, segura: t > m.pegaRel };
  }
  return null;
}
// relógio na mão da luva (dez e reação)
function relogioNaLuva(t) {
  const m = M;
  if (t < m.pegaRel) return null;
  const L = luvaHabitat(t);
  if (L && L.segura) return { x: L.x - 6, y: L.y + 150 };
  return null;
}

// ---------------------------------------------------------------- o livro
function livroEm(t) {
  const m = M;
  if (t < m.solta) { const L = luvaHabitat(t); return L ? { x: L.x, y: L.y + 140, rot: 0.05, larg: 120 } : null; }
  if (t < m.livroCai) { const u = t - m.solta; return { x: 600, y: 440 + 0.5 * 3000 * u * u, rot: 0.05 + u * 1.2, larg: 120 }; }
  if (t < m.pega) { const k = Math.exp(-(t - m.livroCai) * 12); return { x: 600, y: TOPO_COBERTOR - 8 - 12 * k * Math.abs(Math.sin((t - m.livroCai) * 20)), rot: 0.55, larg: 120, deitado: 0.55 }; }
  return null; // depois disso está nas mãos dela (desenhado junto com a Cobaia)
}

// ---------------------------------------------------------------- a Cobaia em cada instante
function cobaiaEm(g, t) {
  const m = M, A = atua(m), bl = bloco(t);
  const naCama = ['abre', 'livro', 'capa', 'leitura', 'noite', 'relogio', 'susto', 'onze', 'seis', 'dia3'].includes(bl);
  if (naCama) {
    const p = bl === 'dia3' || (bl === 'seis') ? A.cama3(t) : A.cama(t);
    if (bl === 'onze' || bl === 'seis') { // de novo no celular, às 23h
      Object.assign(p, { maos: [{ x: -30, y: -150 }, { x: 46, y: -176 }], palpS: 0.5, olheira: 0.4, olhoX: 0.3, olhoY: 0.6, vira: 0.05, abre: 0, cantoE: 2, cantoD: 2, brilho: 0, pupila: 0.45 });
    }
    // no susto a Cobaia pula de dentro da cama: o cobertor continua por cima
    const r = cobaia(g, CAMA.x, CAMA.y, CAMA.esc, p);
    // objetos nas mãos
    const temCel = ['abre', 'livro', 'capa', 'onze', 'seis'].includes(bl) && t < m.pega + 0.0 || bl === 'onze' || bl === 'seis';
    if (temCel && r.maos[1]) K.celular(g, r.maos[1].x + 2, r.maos[1].y - 34, 58, { rot: -0.15, t });
    if (t >= m.pega && t < m.pula + 0.06 && r.maos[0] && r.maos[1]) {
      const cx = (r.maos[0].x + r.maos[1].x) / 2, cy = (r.maos[0].y + r.maos[1].y) / 2;
      if (t < m.fecha) {
        K.livro(g, cx, cy - 34, 72, { aberto: 1 });
        const vira = m.folhas.find((tf) => t >= tf && t < tf + 0.22);
        if (vira !== undefined) paginaVirando(g, cx, cy - 34, 72, (t - vira) / 0.22);
      } else K.livro(g, cx, cy - 20, 118, { titulo: TX.capa, rot: -0.06 }); // abraçado, capa para a câmera
    }
    H.cobertor(g);
    return r;
  }
  if (['serve', 'dia1', 'otimo1', 'dia7', 'bem', 'jeito', 'dez', 'reacao'].includes(bl)) {
    const p = A.pe(t);
    const r = cobaia(g, PE.x, PE.y, PE.esc, p);
    if (['dia7', 'bem', 'jeito', 'dez', 'reacao'].includes(bl) && r.maos[1]) K.celular(g, r.maos[1].x + 4, r.maos[1].y - 36, 62, { rot: -0.2, t, acesa: 1 });
    return r;
  }
  return null;
}

function paginaVirando(g, cx, cy, larg, q) {
  const k = larg / 200, w = 200 * k, h = 260 * k, sx = Math.cos(Math.PI * clamp(q));
  g.save(); g.translate(cx, cy); g.scale(sx, 1);
  forma(g, [[0, -h / 2 + 6 * k], [w * 0.98, -h / 2 - 10 * k * Math.sin(Math.PI * q)], [w * 0.98, h / 2 - 8 * k], [0, h / 2]], '#f3eee2', { seed: 590, linha: 4, reto: true });
  g.restore();
}

// a etiqueta do dia só aparece se couber inteira no quadro (22/11/2026: o "pedacinho da lista" na volta para a cama)
function etiquetaInteira(cam) {
  const x = HB.etiqueta.x, y = HB.etiqueta.y, sx = (wx) => 960 + (wx - cam.cx) * cam.z, sy = (wy) => 540 + (wy - cam.cy) * cam.z;
  return sx(x - 96) >= 0 && sx(x + 96) <= 1920 && sy(y - 60) >= 0 && sy(y + 46) <= 1080;
}
// ---------------------------------------------------------------- o habitat inteiro num instante
function habitat(g, t, cam) {
  const m = M, bl = bloco(t);
  CAM.camada(g, cam, 0.6, () => H.fundoHabitat(g, true));
  CAM.camada(g, cam, 1, () => {
    g.drawImage(H.chao(), -240, HB.chao - 40);
    H.bebedouro(g); H.pote(g);
    H.cama(g); H.criadoMudo(g); H.abajur(g, true);
    // relógio no criado-mudo (ou na mão da luva)
    const rl = relogioNaLuva(t);
    const toca = (t >= m.alarme1 && t < m.b.protocolo) || (t >= m.alarme3 && t < m.desliga3) || (t >= m.b.dia7 && t < m.desliga7);
    if (!rl) K.despertador(g, HB.relogio.x, HB.relogio.y, HB.relogio.r, { min: horaEm(t), toca: toca ? 1 : 0, t });
    // etiqueta do dia
    const tag = t >= m.tag7 ? ['DIA 7', m.tag7] : t >= m.tag3 ? ['DIA 3', m.tag3] : t >= m.tag1 ? ['DIA 1', m.tag1] : null;
    if (tag && etiquetaInteira(cam)) K.etiqueta(g, HB.etiqueta.x, HB.etiqueta.y, tag[0], { entra: fr(t, tag[1], tag[1] + 0.25) });
    // livro voando no susto e no chão depois
    const lv = livroEm(t);
    if (lv) K.livro(g, lv.x, lv.y, lv.larg, { rot: lv.rot, titulo: TX.capa, deitado: lv.deitado || 0 });
    if (t >= m.livroVoa && t < m.b.protocolo) {
      const u = Math.min(t - m.livroVoa, m.livroChao - m.livroVoa);
      const x = 470 + 520 * u, y = 600 - 900 * u + 0.5 * 3000 * u * u;
      const no = t >= m.livroChao;
      K.livro(g, no ? 470 + 520 * 0.62 : x, no ? HB.pe - 25 : Math.min(y, HB.pe - 25), 110, /* cai inteiro dentro do quadro do susto */ { rot: no ? 0.2 : u * 9, titulo: TX.capa, deitado: no ? 0.7 : 0 });
    }
    if (!['abre', 'livro', 'capa', 'leitura', 'noite', 'relogio', 'susto', 'onze', 'seis', 'dia3'].includes(bl)) H.cobertor(g); // cama feita
    const r = cobaiaEm(g, t);
    // letras: as de cada dia só existem naquele dia (o pesquisador limpa o habitat)
    if (['dia1', 'otimo1'].includes(bl)) m.F1.desenha(g, t);
    if (bl === 'dia3') m.F3.desenha(g, t);
    if (t >= m.otimo7) letras7(g, t, r);
    // vidro e luva
    H.vidro(g, true);
    const L = luvaHabitat(t);
    if (L) {
      if (L.livro) K.livro(g, L.x, L.y + 140, 120, { titulo: TX.capa, rot: 0.05 });
      K.luva(g, L.x, L.y - (L.aperta || 0) * 14, L.ang, { pinca: L.pinca, esc: 0.9 });
    }
    if (rl) K.despertador(g, rl.x, rl.y, 44, { min: horaEm(t), t });
  });
  // luz da noite: abajur quente, laboratório frio
  LZ.luz(g, 960 + (HB.abajur.x - cam.cx) * cam.z, 540 + (500 - cam.cy) * cam.z, 1400 * cam.z, '#fff3dc', '#4a4a6e');
  LZ.brilho(g, 960 + (HB.abajur.x - cam.cx) * cam.z, 540 + (490 - cam.cy) * cam.z, 380 * cam.z, '#ffcc77', 0.45);
}

// letras do dia 7: as que caíram na cabeça acompanham o balanço do corpo
function letras7(g, t, r) {
  const m = M, F = m.F7;
  for (const p of F.pecas) {
    if (p.ch === ' ') continue;
    let e = F.estado(p, t);
    if (!e) continue;
    const naCabeca = Math.abs(p.x - PE.x) < 108 && p.bate && t >= p.bate;
    if (naCabeca && r) {
      const pose = poseDia7(t);
      e = { ...e, x: e.x + pose.dx * PE.esc, y: r.topoEm(e.x + pose.dx * PE.esc) + (e.y - topoCabeca(p.x)), r: e.r + pose.rot };
      if (p === m.oFinal && t >= m.escorrega) { // escorrega pela cabeça e cai
        const u = t - m.escorrega, ul = m.oCai - m.escorrega;
        const x = e.x + 150 * Math.min(u, ul) / ul;
        const y = u < ul ? r.topoEm(x) - 4 + 0.5 * 2500 * Math.max(0, u - 0.25) ** 2 : HB.pe + 14;
        e = { x, y: Math.min(y, HB.pe + 14), r: e.r + u * 4, deitada: u >= ul ? 1 : 0, esc: 1 };
      }
    }
    require('../../motor/letras').peca(g, p.ch, e.x, e.y, 58, e);
  }
}

// ---------------------------------------------------------------- a prancheta (insertos na bancada)
function bancada(g) {
  g.fillStyle = '#d9dde1'; g.fillRect(-500, -500, 3000, 2200);
  g.fillStyle = 'rgba(120,130,140,0.12)';
  for (let i = 0; i < 260; i++) { g.beginPath(); g.arc(D.hash(i) * 1920, D.hash(i * 3.3) * 1080, 1 + D.hash(i * 7) * 2, 0, Math.PI * 2); g.fill(); }
  // caneca de café do pesquisador (fora de foco não: é inserto de cima)
  forma(g, elipsePts(1640, 860, 110, 110, 18), '#e9e4da', { seed: 900 });
  forma(g, elipsePts(1640, 860, 84, 84, 16), '#4a2e1c', { seed: 901, linha: 3 });
  forma(g, [[1748, 836], [1800, 820], [1810, 890], [1748, 884]], '#e9e4da', { seed: 902 });
}
function luvaCaneta(g, ponta, t, esc = 1.15) {
  // a caneta sai da ponta e vai até a mão; a mão vem de baixo à direita
  const ang = -2.45, dx = Math.cos(ang + Math.PI) * 120, dy = Math.sin(ang + Math.PI) * 120;
  const mao = { x: ponta.x + dx * esc, y: ponta.y + dy * esc };
  traco(g, [[ponta.x, ponta.y], [mao.x - dx * 0.3, mao.y - dy * 0.3]], 14, { seed: 910, tinta: TINTA });
  traco(g, [[ponta.x + 4, ponta.y + 3], [mao.x - dx * 0.3, mao.y - dy * 0.3]], 7, { seed: 911, tinta: K.COR.caneta });
  K.luva(g, mao.x, mao.y, ang + Math.PI, { pinca: 0.85, esc, seed: 920 });
}
// páginas do ato 1 no sistema do caderno (22/11/2026): escrita nas linhas, câmera que segue a caneta
const CD = require('../../motor/caderno');
const Lh = CD.linha, XM = CD.MARGEM;
let PAG = null;
function paginasAto1(m) {
  if (PAG) return PAG;
  const protocolo = [
    { tipo: 'txt', txt: TX.protocolo[0], x: XM, y: Lh(2), tam: 58, t0: m.escreve1, d: 1.3 },
    { tipo: 'txt', txt: TX.protocolo[1], x: XM, y: Lh(4), tam: 42, t0: m.escreve2, d: 2.0 },
    { tipo: 'txt', txt: TX.protocolo[2], x: XM, y: Lh(5), tam: 42, t0: m.escreve2 + 1.6, d: 1.0 }];
  const X0 = 720, X1 = 1275, Y1 = Lh(5) + 4, Y0 = Lh(15) + 4;
  const my = (y) => Y1 + ((y - 400) / 460) * (Y0 - Y1); // escala do desenho antigo para as linhas novas
  const pts8 = [[X0 + 10, 470], [X0 + 150, 476], [X0 + 300, 468], [X0 + 450, 474], [X1 - 20, 470]].map(([x, y]) => [x, my(y)]);
  const pts6 = [[X0 + 10, 470], [X0 + 150, 540], [X0 + 300, 610], [X0 + 450, 680], [X1 - 20, 760]].map(([x, y]) => [x, my(y)]);
  const ptsD = [[X0 + 10, my(760)], [X1 - 20, my(760)]];
  const ptsS = [[X0 + 10, 472], [X0 + 200, 462], [X0 + 400, 470], [X1 - 20, 458]].map(([x, y]) => [x, my(y)]);
  const d6 = m.lDuas - 0.1 - m.l6h;
  // duas mini-Cobaias andam no gráfico junto com a caneta: a das 8 h segue bem; a das 6 h escorrega
  const passeio = (pts, t0, d, tipo) => ({ tipo: 'fn', t0, semCamera: true, fn: (g, t) => {
    if (t < t0) return null;
    const q = clamp((t - t0) / d - 0.07, 0, 1), o = CD.pontoLinha(pts, q), a = o[o.length - 1], b = o.length > 1 ? o[o.length - 2] : [a[0] - 1, a[1]];
    const ang = Math.atan2(a[1] - b[1], a[0] - b[0]), ent = D.voltaAtras(fr(t, t0, t0 + 0.3));
    let pose;
    if (tipo === 'bem') pose = { ...EXPR.alegre, dy: q < 1 ? -10 * Math.abs(Math.sin(t * 9)) : 0, vira: q < 1 ? 0.4 : 0.1, olhoX: q < 1 ? 0.6 : 0 };
    else if (t < m.lSentiam + 0.8) pose = { ...EXPR.exausto, olheira: q, palpS: lerp(0.15, 0.62, q), rot: q < 1 ? ang * 0.8 : 0.05, sq: -0.05 * q, orelha: lerp(0, 0.9, q) };
    else pose = { ...EXPR.alegre, olheira: 1, palpS: 0.45, maos: [null, { x: 165, y: -265 }], maoForma: [null, 'joinha'] }; // "eles achavam que estavam bem"
    cobaia(g, a[0], a[1] + 2, 0.19 * ent, pose);
    return null;
  } });
  const grafico = [
    { tipo: 'txt', txt: TX.estudo[0], x: XM, y: Lh(2), tam: 44, t0: m.titEst, d: 1.6 },
    { tipo: 'txt', txt: TX.estudo[1], x: XM, y: Lh(3), tam: 36, t0: m.adultos, d: 0.9 },
    { tipo: 'linha', pts: [[X0, Y1], [X0, Y0], [X1, Y0]], t0: m.titEst + 1.7, d: 0.9, larg: 5, cor: D.TINTA },
    { tipo: 'txt', txt: TX.eixoX, x: X1 - 70, y: Lh(16), tam: 30, t0: m.titEst + 2.5, d: 0.3, semCamera: true },
    { tipo: 'txt', txt: TX.eixoY, x: X0 - 24, y: Y1 + 170, tam: 30, t0: m.titEst + 2.5, d: 0.3, rot: -Math.PI / 2, semCamera: true },
    { tipo: 'linha', pts: pts8, t0: m.l8h, d: 0.9, larg: 8, cor: '#2f8a4f' },
    passeio(pts8, m.l8h, 0.9, 'bem'),
    { tipo: 'txt', txt: TX.rotulos[0], x: X1 - 60, y: pts8[4][1] - 18, tam: 34, t0: m.l8h + 0.9, d: 0.25, cor: '#2f8a4f', semCamera: true },
    { tipo: 'linha', pts: pts6, t0: m.l6h, d: d6, larg: 8, cor: K.COR.vermelho, z: 1.55 },
    passeio(pts6, m.l6h, d6, 'mal'),
    { tipo: 'txt', txt: TX.rotulos[1], x: X1 - 60, y: pts6[4][1] - 22, tam: 34, t0: m.l6h + d6, d: 0.25, cor: K.COR.vermelho, semCamera: true },
    { tipo: 'linha', pts: ptsD, t0: m.lDuas, d: 0.9, larg: 5, cor: '#6b6f7a', tracejada: true },
    { tipo: 'txt', txt: TX.rotulos[2], x: X0 + 20, y: Lh(14), tam: 30, t0: m.lDuas + 0.9, d: 0.5, cor: '#6b6f7a' },
    { tipo: 'linha', pts: ptsS, t0: m.lSentiam, d: 1.4, larg: 5, cor: K.COR.vermelho, tracejada: true },
    { tipo: 'txt', txt: TX.rotulos[3], x: X0 + 220, y: Lh(6), tam: 30, t0: m.lSentiam + 1.4, d: 0.6, cor: K.COR.vermelho, abre: true, abreDur: 3.0 },
  ];
  PAG = { protocolo, grafico };
  return PAG;
}

// ---------------------------------------------------------------- câmeras de cada plano
function cameraEm(t) {
  const p = planoEm(t), m = M, u = t - p.de;
  const ims = [];
  if (t >= m.alarme1 && t < m.alarme1 + 0.8) ims.push({ t: m.alarme1, forca: 0.8 });
  if (t >= m.pula && t < m.pula + 0.8) ims.push({ t: m.pula, forca: 1 });
  let c;
  // aproximações dentro do plano geral: a expressão precisa ser lida (o geral sozinho deixa a Cobaia pequena)
  const GERAL = {
    serve: [{ t: p.ini, cx: 1335, cy: 540, z: 1.55, d: 0.01 }, { t: m.luvaServe, cx: 1385, cy: 470, z: 1.45, d: 0.8 }], // sem a lasca da cama na borda
    susto: [{ t: m.pula + 0.55, cx: 560, cy: 560, z: 1.6, d: 0.7 }],
    dia1: [{ t: m.aterra1 + 0.25, cx: 1385, cy: 560, z: 1.45, d: 0.9 }],
    dia3: [{ t: m.tranco3 + 0.2, cx: 610, cy: 600, z: 1.5, d: 0.9 }],
    dia7: [{ t: p.ini, cx: 1150, cy: 600, z: 1.3, d: 0.01 }, { t: m.cai7 - 0.6, cx: 1220, cy: 590, z: 1.55, d: 1.2 }],
  }[p.run] || [];
  switch (p.id) {
    case 'geral': c = CAM.chaves([{ t: p.ini, cx: 960, cy: 540, z: 1.0, dz: 0.003 }, ...GERAL], t); break;
    case 'cama': c = CAM.chaves([{ t: p.ini, cx: 540, cy: 560, z: 1.85, dz: 0.006 }], t); break;
    case 'relogio': c = CAM.chaves([{ t: p.ini, cx: HB.relogio.x, cy: HB.relogio.y - 8, z: 4.4, dz: 0.012 }], t); break;
    case 'onze': c = CAM.chaves([{ t: p.ini, cx: 640, cy: 560, z: 1.5, dz: 0.004 }, { t: m.vaiRelogio, cx: HB.relogio.x, cy: HB.relogio.y - 8, z: 4.4, d: 0.9 }], t); break;
    case 'empe': c = CAM.chaves([{ t: p.ini, cx: PE.x + 18, cy: 600, z: 1.75, dz: 0.008 }], t); break;
    case 'dez': c = CAM.chaves([{ t: p.ini, cx: 1198, cy: 520, z: 2.0, dz: 0.006 }], t); break;
    default: c = { cx: 960, cy: 540, z: 1 };
  }
  for (const td of [m.desliga3, m.desliga7]) if (t >= td && t < td + 0.6) ims.push({ t: td, forca: 0.25 });
  return CAM.viva(c, t, ims, { resp: p.id === 'relogio' ? 0.5 : 1, seed: 2 });
}

// ---------------------------------------------------------------- o quadro
function desenhar(g, t, T) {
  marcas(T); atua(M);
  const p = planoEm(t), m = M;
  D.linhaK.k = 1;
  if (['geral', 'cama', 'relogio', 'onze', 'empe', 'dez'].includes(p.id)) {
    const cam = cameraEm(t);
    D.linhaK.k = 1 / Math.max(1, cam.z * 0.7);
    habitat(g, t, cam);
  } else {
    const itens = paginasAto1(m)[p.id === 'grafico' ? 'grafico' : 'protocolo'];
    const cam = CAM.viva(CD.camCaderno(t, itens, { ini: p.ini }), t, [], { resp: 0.6, seed: 4 });
    CAM.camada(g, cam, 1, () => { bancada(g); CD.pagina(g, t, itens); });
    LZ.luz(g, 900, 420, 1500, '#fffaf0', '#8d8a9a');
  }
  D.linhaK.k = 1;
  LZ.vinheta(g, 0.42);
  LZ.grao(g, 0.07);
  // abertura e fim
  LZ.escurece(g, 1 - fr(t, 0, 1.2));
}

// instantes para a folha de revisão (testes/folha_episodio.js)
function revisao(m) {
  return [m.b.livro + 1.0, m.solta + 0.15, m.olhaLivro + 0.4, m.encanta + 0.5, m.b.leitura + 1.4, m.fecha + 0.45,
    m.b.noite + 0.9, m.b.relogio + 1.5, m.alarme1 + 0.3, m.pula + 0.15, m.livroChao + 0.1, m.olhaCam1 + 0.7,
    m.escreve1 + 0.8, m.escreve2 + 2.2, m.pulo1 + 0.3, m.otimo1 + 0.6, m.cai1 + 0.6, m.b.onze + 0.8,
    m.vaiRelogio + 1.2, (m.corre0 + m.corre1) / 2, m.tranco3 + 0.6, m.otimo3 + 0.7, m.cai3 + 1.2, m.b.dia7 + 0.4,
    m.otimo7 + 0.6, m.cai7 + 1.4, m.adultos + 1.2, m.l6h + 1.5, m.lSentiam + 1.6, m.escorrega + 0.3,
    m.oCai + 0.6, m.pegaRel + 0.3, m.chegaRel + 0.3, m.gira1 + 0.3, m.olhaCel + 0.5, m.olhaCam2 + 0.8, m.brilhaServe + 0.3, m.tap1 + 0.05, m.joinha + 0.4];
}

module.exports = {
  FPS, blocos, desenhar, ganhoVoz: 0, legendas: false, srt: true, revisao,
  marcas: (T) => marcas(T), planoEm: (t) => planoEm(t),
  som: (mesa, T, S) => require('./som_ato1').som(mesa, T, S, { marcas, planoEm: (t) => planoEm(t), HB, PE, CAMA, fim: T.B('reacao').fim }),
  fim: (T) => T.B('reacao').fim,
  contatos: (T) => marcas(T).contatos,
  relatorio: () => {
    const linhas = ['Alcance das mãos (px que faltaram; precisa ser 0):'];
    for (const [k, v] of Object.entries(IK.FALTA.porGesto)) linhas.push(`  ${k}: ${v.toFixed(1)}`);
    linhas.push(`Maior falta em qualquer quadro: ${IK.FALTA.max.toFixed(1)} px`, '', 'Contatos (o som é posto no mesmo instante):');
    for (const c of M.contatos) linhas.push(`  ${c.t.toFixed(3)} s  ${c.nome}`);
    return linhas.join('\n');
  },
};

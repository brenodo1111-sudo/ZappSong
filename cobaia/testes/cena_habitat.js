// Prova do cenário: o habitat à noite, com a Cobaia na cama e de pé, mais objetos do kit.
//   node testes/cena_habitat.js
const fs = require('fs');
const path = require('path');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const D = require('../motor/desenho');
const H = require('../motor/habitat');
const K = require('../motor/kit');
const L = require('../motor/luz');
const { cobaia } = require('../motor/cobaia');
const { EXPR } = require('../motor/atuacao');

const F = (a, n) => GlobalFonts.registerFromPath(path.join(__dirname, '../assets/fontes', a), n);
F('ArchivoBlack-Regular.ttf', 'Archivo'); F('Kalam-Regular.ttf', 'Kalam');
const out = path.join(__dirname, '../saida/testes');
fs.mkdirSync(out, { recursive: true });

function quadro(nome, fn) {
  const c = createCanvas(1920, 1080), g = c.getContext('2d');
  D.ferv.passo = 5;
  fn(g);
  L.vinheta(g, 0.4); L.grao(g, 0.07);
  fs.writeFileSync(path.join(out, nome), c.toBuffer('image/png'));
  console.log(path.join(out, nome));
}

const HB = H.HAB;
quadro('habitat_noite.png', (g) => {
  H.fundoHabitat(g, true);
  H.bebedouro(g); H.pote(g);
  H.cama(g); H.criadoMudo(g); H.abajur(g, true);
  K.despertador(g, HB.relogio.x, HB.relogio.y, HB.relogio.r, { min: 23 * 60 + 4 });
  cobaia(g, 470, 735, 0.8, { ...EXPR.neutro, olhoY: 0.5, maos: [{ x: -40, y: -180 }, { x: 40, y: -180 }] });
  K.celular(g, 470, 735 - 0.8 * 180, 70, { t: 1 });
  H.cobertor(g);
  cobaia(g, 1250, HB.pe, HB.escala, { ...EXPR.confiante, vira: 0.3 });
  K.etiqueta(g, HB.etiqueta.x, HB.etiqueta.y, 'DIA 1');
  H.vidro(g, true);
  K.luva(g, 1500, 260, -Math.PI / 2, { pinca: 0.6, esc: 0.9 });
  L.luz(g, HB.abajur.x, 500, 1300, '#fff3dc', '#5a5878');
  L.brilho(g, HB.abajur.x, 500, 420, '#ffcc77', 0.5);
});
quadro('kit_prancheta.png', (g) => {
  g.fillStyle = '#dfe3e6'; g.fillRect(0, 0, 1920, 1080);
  K.prancheta(g, 960, 560, 760, { rot: -0.03 });
  K.escreve(g, 'EXPERIMENTO Nº 01', 680, 300, 58, 1);
  K.escreve(g, 'Acordar às 5h por 7 dias', 680, 400, 46, 0.7);
  K.carimbo(g, 1000, 760, ['FUNCIONA,', 'MAS...'], 0.5);
  K.livro(g, 300, 420, 220, { titulo: ['ACORDE', 'ÀS 5', 'e mude sua vida'] });
  K.livro(g, 330, 850, 200, { aberto: 1 });
  K.despertador(g, 1600, 300, 120, { min: 4 * 60 + 58 });
  K.luva(g, 1500, 800, -0.9, { pinca: 0.9 });
});

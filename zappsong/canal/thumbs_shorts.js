// MINIATURAS dos Shorts do ep01, ep02 e ep03 (25/11/2026) e do ep04 e ep05 (29/11/2026, short_v3), no formato aprovado das thumbnails dos longos: a tela da
// conversa é a miniatura, com uma frase-gancho grande. Vertical 9:16, 2160x3840 (o máximo que o YouTube Studio aceita).
//   node canal/thumbs_shorts.js  ->  canal/epNN_short_thumb_2160x3840.jpg e as prévias em canal/previa/
// Regras:
//   - só o que aparece DENTRO do Short (as janelas de episodios/shorts.json), sem o desfecho;
//   - as mensagens na mesma ordem do vídeo;
//   - texto importante entre 12% e 75% da altura (nas prateleiras de Shorts, o título e as visualizações ficam por cima
//     da parte de baixo); legível numa redução para 180x320;
//   - a frase-gancho não repete o título do Short (shorts/PUBLICACAO.md) e nunca usa "fake";
//   - margem mínima de 60 px (no quadro 1080x1920) até a borda, e nenhum bloco encostando em outro (conferido no fim).
//   ep01 · "ELA ESTÁ ONLINE": "desculpa" / "tá." de um ano atrás, a Marina online e o texto longo que ele escreve
//          no 1º refrão (antes de apagar). Nada do que ele manda depois nem da resposta dela.
//   ep02 · "ELA MANDOU UMA MÚSICA": "fiz uma coisa." / "escuta até o fim…" / o áudio tocando (0:48) e ele começando
//          "bia, eu" no campo (o último rascunho dentro do Short). Nada do que vem depois.
//   ep03 · "ELA NÃO MANDOU": "ok." / "e o paçoca?" e ela escrevendo "ele chora na porta. eu também" (rascunho que ela
//          apaga dentro do Short). Nada do "fica" apagado, do "e você?" nem do "cuido.".
//   ep04 · "ELA VAI MANDAR?": "trouxe guarda-chuva. vai cair um temporal" / "exagerado" (de mais cedo, na tela desde o
//          quadro 0), o Gabriel "visto por último hoje às 18:52" e o rascunho "o guarda-chuva tá comigo, se quiser buscar"
//          (19–22 s do Short). Nada do "chegou bem?" dos dois, do "adorei hoje" enviado nem do "não leva.".
//   ep05 · "ELE QUASE CONTOU": "tá trabalhando muito?" / "bastante" e ele escrevendo "mãe a verdade é que" (13–19 s do
//          Short, antes de apagar). Nada do sumiço dela, do "não jantei, mãe" enviado nem do "eu sei. abre a porta.".
//   ep06 · "ELE VAI RESPONDER?" (short_v2, 30/11/2026): "lembra da virada de 2016? a gente prometeu terminar a nossa música" /
//          "terminei." / o áudio tocando (0:56) e o Pedro escrevendo "eu sei que não era" (11–21 s do Short, antes de
//          apagar). Nada da virada, do "feliz ano novo, irmão", do "ju?" nem da guitarra.
//   ep07 · "NÃO É BRONCA!" (short_v2, dueto): a Duda "mas tá tudo gritando, parece bronca 😂" (já na tela quando o Short abre; o
//          "tá chegando vô kkkkk" de antes sai para caber), o vô "NAO E BRONCA E ESSE APARELHO" / "ELE NAO DEIXA A LETRA PEQUENA" e a Duda escrevendo "aperta a setinha do c" (2–6 s do Short).
//          Nada da letra pequena dele, do "tô com saudade, neta" nem do ❤ dela.
const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage, GlobalFonts } = require('@napi-rs/canvas');
const M = require('../motor/marca');
const { TEMA, FONTE } = require('../motor/chat');
const { rr } = require('../motor/util');
const { balao, cabecalho, audio } = require('./desenho');
const RAIZ = path.join(__dirname, '..');
for (const [a, n] of [['Inter-Variavel.ttf', 'Inter'], ['Sora-Variavel.ttf', 'Sora'], ['NotoColorEmoji.ttf', 'Emoji']]) GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes', a), n);
const OUT = path.join(RAIZ, 'canal'), PREV = path.join(OUT, 'previa');
fs.mkdirSync(PREV, { recursive: true });

const W = 1080, H = 1920, MARGEM = 60, ZONA = [0.12 * H, 0.75 * H]; // desenho em 1080x1920, gravado em 2x
const TITULOS = { // títulos dos Shorts (shorts/PUBLICACAO.md): o gancho não pode repetir
  ep01: 'Ele escreve e apaga a mesma mensagem até a meia-noite',
  ep02: 'Ele perguntou "azul ou preta?" e ela quase disse a verdade',
  ep03: 'Ele pergunta do cachorro, mas é dela que quer saber',
  ep04: 'Ela escreve "adorei hoje", acha demais e apaga',
  ep05: 'Ele escreve "mãe a verdade é que" e apaga, na noite de Natal',
  ep06: '"Terminei." Ele manda a música que os dois prometeram na virada de 2016',
  ep07: 'O vô só escreve em letra grande e a neta acha que ele está brigando',
};

// quebra um texto em linhas que cabem em max (fonte já escolhida)
function quebrar(g, txt, max) {
  const ls = []; let l = '';
  for (const p of txt.split(' ')) { const c = l ? l + ' ' + p : p; if (g.measureText(c).width > max && l) { ls.push(l); l = p; } else l = c; }
  ls.push(l); return ls;
}
// balão de mais de uma linha (o balao() do desenho.js é de uma linha só), no mesmo desenho
function balaoLinhas(g, x, y, txt, { tam = 60, hora = '', max = 600, meu = false } = {}) {
  g.font = FONTE(450, tam); const ls = quebrar(g, txt, max), lh = tam * 1.28;
  const tw = Math.max(...ls.map((l) => g.measureText(l).width));
  g.font = FONTE(500, tam * 0.42); const hw = g.measureText(hora).width;
  const pad = tam * 0.62, w = Math.max(tw, g.measureText(ls[ls.length - 1]).width + hw + tam * 0.5) + pad * 2, h = ls.length * lh + tam * 1.25;
  if (meu) { x -= w; hora = hora; }
  g.fillStyle = meu ? TEMA.eu : TEMA.outro; rr(g, x, y, w, h, tam * 0.62); g.fill();
  g.beginPath();
  if (meu) { g.moveTo(x + w - tam * 0.6, y); g.lineTo(x + w + tam * 0.32, y); g.quadraticCurveTo(x + w - tam * 0.04, y + tam * 0.2, x + w, y + tam * 0.7); } else { g.moveTo(x + tam * 0.6, y); g.lineTo(x - tam * 0.32, y); g.quadraticCurveTo(x + tam * 0.04, y + tam * 0.2, x, y + tam * 0.7); }
  g.closePath(); g.fill();
  g.fillStyle = meu ? TEMA.euTexto : TEMA.outroTexto; g.font = FONTE(450, tam); g.textBaseline = 'middle'; g.textAlign = 'left';
  ls.forEach((l, i) => g.fillText(l, x + pad, y + tam * 0.95 + i * lh));
  g.fillStyle = meu ? TEMA.euHora : TEMA.outroHora; g.font = FONTE(500, tam * 0.42); g.textAlign = 'right'; g.fillText(hora, x + w - pad, y + h - tam * 0.5); g.textAlign = 'left';
  return { w, h };
}
// campo de mensagem com o rascunho, o cursor e o botão de enviar. linhas: o mesmo texto do vídeo, quebrado à mão
// onde lê melhor (a quebra automática deixava "eu" sozinho no fim da linha)
function campo(g, x, y, w, linhas, { tam = 52 } = {}) {
  g.font = FONTE(450, tam); const ls = linhas, lh = tam * 1.25, h = ls.length * lh + tam * 1.2;
  for (const l of ls) if (g.measureText(l).width > w - 260) throw new Error(`campo: "${l}" não cabe`);
  g.fillStyle = TEMA.campo; rr(g, x, y, w - 150, h, Math.min(60, h / 2)); g.fill();
  g.fillStyle = TEMA.campoTexto; g.textBaseline = 'middle'; g.textAlign = 'left';
  ls.forEach((l, i) => g.fillText(l, x + 48, y + tam * 1.0 + i * lh));
  const ul = ls[ls.length - 1], cy = y + tam * 1.0 + (ls.length - 1) * lh;
  g.fillStyle = TEMA.destaque; g.fillRect(x + 52 + g.measureText(ul).width, cy - tam * 0.6, 6, tam * 1.2);
  const bx = x + w - 66, by = y + h - 66;
  g.fillStyle = TEMA.botao; g.beginPath(); g.arc(bx, by, 58, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(bx - 20, by - 22); g.lineTo(bx + 25, by); g.lineTo(bx - 20, by + 22); g.lineTo(bx - 11, by); g.closePath(); g.fill();
  return h;
}
// frase-gancho: duas linhas em Sora 800, branca e coral, ajustada para caber entre as margens
function gancho(g, l1, l2, y, blocos) {
  let tam = 150;
  g.font = `800 ${tam}px Sora`;
  while (Math.max(g.measureText(l1).width, g.measureText(l2).width) > W - 2 * MARGEM - 20) { tam -= 2; g.font = `800 ${tam}px Sora`; }
  g.textBaseline = 'alphabetic'; g.textAlign = 'center';
  g.fillStyle = M.COR.branco; g.fillText(l1, W / 2, y + tam * 0.78);
  g.fillStyle = M.gradiente(g, 0, 0, W, 0, '#ff8a9f', M.COR.coral); g.fillText(l2, W / 2, y + tam * 0.78 + tam * 1.02);
  g.textAlign = 'left';
  const w = Math.max(g.measureText(l1).width, g.measureText(l2).width);
  blocos.push({ nome: 'gancho', x0: W / 2 - w / 2, x1: W / 2 + w / 2, y0: y, y1: y + tam * 1.02 + tam * 0.98, texto: true });
  return y + tam * 2.05;
}
// a marca no alto (fora da zona importante, que não precisa dela): logo N + ZappSong
function marca(g, blocos) {
  g.font = '800 54px Sora'; const w1 = g.measureText('Zapp').width; g.font = '300 54px Sora'; const w2 = g.measureText('Song').width;
  const tot = 92 + 16 + w1 + w2, x0 = W / 2 - tot / 2;
  M.logoN(g, x0 + 46, 128, 0.42, { limpo: true }); M.palavra(g, x0 + 108, 122, 54);
  blocos.push({ nome: 'marca', x0, x1: x0 + tot, y0: 80, y1: 170 });
}
function fundo(g) {
  M.fundo(g, 7, 0.55, { W, H });
}
// a tela do app (cartão): cabeçalho do contato + o conteúdo
function tela(g, y0, y1, contato, blocos) {
  const x = MARGEM - 10, w = W - 2 * (MARGEM - 10);
  g.save(); rr(g, x, y0, w, y1 - y0, 56); g.clip();
  g.fillStyle = TEMA.tela; g.fillRect(x, y0, w, y1 - y0);
  cabecalho(g, x, y0, w, 190, contato);
  g.restore();
  g.save(); rr(g, x, y0, w, y1 - y0, 56); g.strokeStyle = 'rgba(255,255,255,0.10)'; g.lineWidth = 3; g.stroke(); g.restore();
  blocos.push({ nome: 'tela', x0: x, x1: x + w, y0, y1, texto: true });
  return { x, w, topo: y0 + 190 };
}

async function main() {
  const perfil = { ep01: 'episodios/ep01/marina_perfil.jpg', ep02: 'episodios/ep02/bia_perfil.jpg', ep03: 'episodios/ep03/diego_perfil.jpg',
    ep04: 'episodios/ep04/gabriel_perfil.jpg', ep05: 'episodios/ep05/mae_perfil.jpg', ep06: 'episodios/ep06/juninho_perfil.jpg', ep07: 'episodios/ep07/vo_perfil.jpg' };
  const foto = {}; for (const [k, f] of Object.entries(perfil)) foto[k] = await loadImage(path.join(RAIZ, f));
  const feitos = [], relatorio = [];
  const nova = () => { const c = createCanvas(2 * W, 2 * H), g = c.getContext('2d'); g.scale(2, 2); return [c, g]; };

  // ---------------------------------------------------------------- ep01 · ELA ESTÁ ONLINE
  {
    const [c, g] = nova(), B = []; fundo(g); marca(g, B);
    const y = gancho(g, 'ELA ESTÁ', 'ONLINE', 250, B);
    const T = tela(g, y + 40, 1430, { nome: 'Marina', status: 'online', destaque: true, foto: foto.ep01 }, B);
    g.save(); rr(g, T.x, T.topo, T.w, 1430 - T.topo, 56); g.clip();
    balao(g, T.x + T.w - 46, T.topo + 46, 'desculpa', { meu: true, tam: 58, hora: '21:47', lida: true });
    balao(g, T.x + 46, T.topo + 46 + 58 * 1.9 + 34, 'tá.', { tam: 64, hora: '21:52' });
    g.fillStyle = TEMA.cabecalho; const yc = 1430 - 320; g.fillRect(T.x, yc, T.w, 1430 - yc); g.fillStyle = TEMA.linha; g.fillRect(T.x, yc, T.w, 2);
    campo(g, T.x + 26, yc + 26, T.w - 26, ['marina, eu sei que faz um ano', 'e que fui eu que fui embora.', 'eu só queria'], { tam: 50 });
    g.restore();
    feitos.push(['ep01', c, B]);
  }
  // ---------------------------------------------------------------- ep02 · ELA MANDOU UMA MÚSICA
  {
    const [c, g] = nova(), B = []; fundo(g); marca(g, B);
    const y = gancho(g, 'ELA MANDOU', 'UMA MÚSICA', 250, B);
    const T = tela(g, y + 40, 1430, { nome: 'Bia 💙', status: 'online', destaque: true, foto: foto.ep02 }, B);
    g.save(); rr(g, T.x, T.topo, T.w, 1430 - T.topo, 56); g.clip();
    let yy = T.topo + 36;
    yy += balao(g, T.x + 46, yy, 'fiz uma coisa.', { tam: 50, hora: '01:12' }).h + 14;
    yy += balaoLinhas(g, T.x + 46, yy, 'escuta até o fim, sem responder no meio. por favor', { tam: 50, hora: '01:12', max: 680 }).h + 14;
    audio(g, T.x + 46, yy, { tam: 56, dur: '0:48', hora: '01:12', prog: 48 / 157, tocando: true });
    g.fillStyle = TEMA.cabecalho; const yc = 1430 - 170; g.fillRect(T.x, yc, T.w, 1430 - yc); g.fillStyle = TEMA.linha; g.fillRect(T.x, yc, T.w, 2);
    campo(g, T.x + 26, yc + 26, T.w - 26, ['bia, eu'], { tam: 54 });
    g.restore();
    feitos.push(['ep02', c, B]);
  }
  // ---------------------------------------------------------------- ep03 · ELA NÃO MANDOU
  {
    const [c, g] = nova(), B = []; fundo(g); marca(g, B);
    const y = gancho(g, 'ELA NÃO', 'MANDOU', 250, B);
    const T = tela(g, y + 40, 1430, { nome: 'Diego', status: 'online', destaque: true, foto: foto.ep03 }, B);
    g.save(); rr(g, T.x, T.topo, T.w, 1430 - T.topo, 56); g.clip();
    balao(g, T.x + T.w - 46, T.topo + 46, 'ok.', { meu: true, tam: 58, hora: '14:05', lida: true });
    balao(g, T.x + 46, T.topo + 46 + 58 * 1.9 + 34, 'e o paçoca?', { tam: 76, hora: '14:06' });
    g.fillStyle = TEMA.cabecalho; const yc = 1430 - 250; g.fillRect(T.x, yc, T.w, 1430 - yc); g.fillStyle = TEMA.linha; g.fillRect(T.x, yc, T.w, 2);
    campo(g, T.x + 26, yc + 26, T.w - 26, ['ele chora na porta.', 'eu também'], { tam: 54 });
    g.restore();
    feitos.push(['ep03', c, B]);
  }

  // ---------------------------------------------------------------- ep04 · ELA VAI MANDAR? (short_v3)
  {
    const [c, g] = nova(), B = []; fundo(g); marca(g, B);
    const y = gancho(g, 'ELA VAI', 'MANDAR?', 250, B);
    const T = tela(g, y + 40, 1430, { nome: 'Gabriel', status: 'visto por último hoje às 18:52', foto: foto.ep04 }, B);
    g.save(); rr(g, T.x, T.topo, T.w, 1430 - T.topo, 56); g.clip();
    let yy = T.topo + 40;
    yy += balaoLinhas(g, T.x + 46, yy, 'trouxe guarda-chuva. vai cair um temporal', { tam: 52, hora: '15:41', max: 640 }).h + 30;
    balao(g, T.x + T.w - 46, yy, 'exagerado', { meu: true, tam: 58, hora: '15:43', lida: true });
    g.fillStyle = TEMA.cabecalho; const yc = 1430 - 250; g.fillRect(T.x, yc, T.w, 1430 - yc); g.fillStyle = TEMA.linha; g.fillRect(T.x, yc, T.w, 2);
    campo(g, T.x + 26, yc + 26, T.w - 26, ['o guarda-chuva tá comigo,', 'se quiser buscar'], { tam: 52 });
    g.restore();
    feitos.push(['ep04', c, B]);
  }
  // ---------------------------------------------------------------- ep05 · ELE QUASE CONTOU (short_v3)
  {
    const [c, g] = nova(), B = []; fundo(g); marca(g, B);
    const y = gancho(g, 'ELE QUASE', 'CONTOU', 250, B);
    const T = tela(g, y + 40, 1430, { nome: 'Mãe ❤️', status: 'online', destaque: true, foto: foto.ep05 }, B);
    g.save(); rr(g, T.x, T.topo, T.w, 1430 - T.topo, 56); g.clip();
    balao(g, T.x + 46, T.topo + 46, 'tá trabalhando muito?', { tam: 62, hora: '20:01' });
    balao(g, T.x + T.w - 46, T.topo + 46 + 62 * 1.9 + 34, 'bastante', { meu: true, tam: 62, hora: '20:01', lida: true });
    g.fillStyle = TEMA.cabecalho; const yc = 1430 - 190; g.fillRect(T.x, yc, T.w, 1430 - yc); g.fillStyle = TEMA.linha; g.fillRect(T.x, yc, T.w, 2);
    campo(g, T.x + 26, yc + 26, T.w - 26, ['mãe a verdade é que'], { tam: 56 });
    g.restore();
    feitos.push(['ep05', c, B]);
  }

  // ---------------------------------------------------------------- ep06 · ELE VAI RESPONDER? (short_v2)
  {
    const [c, g] = nova(), B = []; fundo(g); marca(g, B);
    const y = gancho(g, 'ELE VAI', 'RESPONDER?', 250, B);
    const T = tela(g, y + 40, 1430, { nome: 'Juninho 🎸', status: 'online', destaque: true, foto: foto.ep06 }, B);
    g.save(); rr(g, T.x, T.topo, T.w, 1430 - T.topo, 56); g.clip();
    let yy = T.topo + 22;
    yy += balaoLinhas(g, T.x + 46, yy, 'lembra da virada de 2016? a gente prometeu terminar a nossa música', { tam: 42, hora: '23:55', max: 820 }).h + 10;
    yy += balao(g, T.x + 46, yy, 'terminei.', { tam: 46, hora: '23:55' }).h + 10;
    audio(g, T.x + 46, yy, { tam: 46, dur: '0:56', hora: '23:55', prog: 56 / 243, tocando: true });
    g.fillStyle = TEMA.cabecalho; const yc = 1430 - 190; g.fillRect(T.x, yc, T.w, 1430 - yc); g.fillStyle = TEMA.linha; g.fillRect(T.x, yc, T.w, 2);
    campo(g, T.x + 26, yc + 26, T.w - 26, ['eu sei que não era'], { tam: 54 });
    g.restore();
    feitos.push(['ep06', c, B]);
  }

  // ---------------------------------------------------------------- ep07 · NÃO É BRONCA! (short_v2, dueto)
  {
    const [c, g] = nova(), B = []; fundo(g); marca(g, B);
    const y = gancho(g, 'NÃO É', 'BRONCA!', 250, B);
    const T = tela(g, y + 40, 1430, { nome: 'Vô Bené 👴🏾', status: 'online', destaque: true, foto: foto.ep07 }, B);
    g.save(); rr(g, T.x, T.topo, T.w, 1430 - T.topo, 56); g.clip();
    let yy = T.topo + 18;
    yy += balaoLinhas(g, T.x + T.w - 46, yy, 'mas tá tudo gritando, parece bronca 😂', { tam: 46, hora: '15:12', max: 640, meu: true }).h + 8;
    yy += balaoLinhas(g, T.x + 46, yy, 'NAO E BRONCA E ESSE APARELHO', { tam: 46, hora: '15:12', max: 760 }).h + 8;
    yy += balaoLinhas(g, T.x + 46, yy, 'ELE NAO DEIXA A LETRA PEQUENA', { tam: 46, hora: '15:12', max: 760 }).h + 8;
    g.fillStyle = TEMA.cabecalho; const yc = 1430 - 190; g.fillRect(T.x, yc, T.w, 1430 - yc); g.fillStyle = TEMA.linha; g.fillRect(T.x, yc, T.w, 2);
    campo(g, T.x + 26, yc + 26, T.w - 26, ['aperta a setinha do c'], { tam: 54 });
    g.restore();
    feitos.push(['ep07', c, B]);
  }

  // ---------------------------------------------------------------- conferência dos blocos: margem, sobreposição, zona
  for (const [ep, , B] of feitos) {
    const erros = [];
    for (const b of B) {
      const m = Math.min(b.x0, W - b.x1, b.y0, H - b.y1);
      if (m < MARGEM - 12) erros.push(`${b.nome} a ${m.toFixed(0)} px da borda`);
      if (b.texto && (b.y0 < ZONA[0] || b.y1 > ZONA[1])) erros.push(`${b.nome} fora da zona 12–75% (y ${b.y0.toFixed(0)}–${b.y1.toFixed(0)})`);
    }
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
      const a = B[i], b = B[j];
      if (a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1) erros.push(`${a.nome} encosta em ${b.nome}`);
    }
    const desc = B.map((b) => `${b.nome} x ${b.x0.toFixed(0)}–${b.x1.toFixed(0)} y ${b.y0.toFixed(0)}–${b.y1.toFixed(0)}`).join(' · ');
    relatorio.push(`${ep}: ${erros.length ? 'ERRO ' + erros.join('; ') : 'ok'} · ${desc}`);
  }
  console.log(relatorio.join('\n'));

  for (const [ep, c] of feitos) {
    const f = path.join(OUT, `${ep}_short_thumb_2160x3840.jpg`); fs.writeFileSync(f, c.toBuffer('image/jpeg', 92));
    console.log(`${path.basename(f)}: ${(fs.statSync(f).size / 1024).toFixed(0)} KB`);
  }
  // ---------------------------------------------------------------- prévias: prateleira de Shorts e 180x320
  // prateleira (como na página inicial e no canal): título e visualizações por cima da parte de baixo da miniatura
  // ep01 a ep03 na prateleira aprovada (o mesmo arquivo de antes); ep04 e ep05 numa prateleira própria
  const prateleira = (lista, arquivo) => {
    const tw = 300, th = 533, p = createCanvas(lista.length * tw + (lista.length + 1) * 24, th + 48 + 380), h = p.getContext('2d');
    h.fillStyle = '#0f0f0f'; h.fillRect(0, 0, p.width, p.height);
    lista.forEach(([ep, c], i) => {
      const x = 24 + i * (tw + 24), y = 24;
      h.save(); rr(h, x, y, tw, th, 14); h.clip(); h.drawImage(c, x, y, tw, th);
      const gr = h.createLinearGradient(0, y + th * 0.66, 0, y + th); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.85)');
      h.fillStyle = gr; h.fillRect(x, y + th * 0.66, tw, th * 0.34);
      h.fillStyle = '#fff'; h.font = '600 19px Inter, Emoji'; h.textBaseline = 'alphabetic';
      const ls = quebrar(h, TITULOS[ep], tw - 28).slice(0, 2); ls.forEach((l, k) => h.fillText(l, x + 14, y + th - 62 + k * 24));
      h.font = '400 16px Inter'; h.fillStyle = '#d0d0d0'; h.fillText('1,2 mil visualizações', x + 14, y + th - 14);
      h.restore();
      h.drawImage(c, x + (tw - 180) / 2, y + th + 30, 180, 320); // o tamanho pequeno de verdade
    });
    h.fillStyle = '#aaa'; h.font = '400 16px Inter'; h.fillText('em cima: prateleira de Shorts (título e visualizações por cima) · embaixo: 180x320', 24, p.height - 12);
    fs.writeFileSync(path.join(PREV, arquivo), p.toBuffer('image/jpeg', 90));
  };
  prateleira(feitos.filter(([ep]) => ['ep01', 'ep02', 'ep03'].includes(ep)), 'shorts_thumbs_prateleira.jpg');
  prateleira(feitos.filter(([ep]) => ['ep04', 'ep05'].includes(ep)), 'shorts_thumbs_prateleira_ep04_ep05.jpg');
  prateleira(feitos.filter(([ep]) => ep === 'ep06'), 'shorts_thumbs_prateleira_ep06.jpg');
  prateleira(feitos.filter(([ep]) => ep === 'ep07'), 'shorts_thumbs_prateleira_ep07.jpg');
}
main();

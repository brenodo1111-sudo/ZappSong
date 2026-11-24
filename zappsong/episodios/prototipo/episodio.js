// PROTÓTIPO do ZappSong (24/11/2026): 28 s para provar a interface e a sincronia antes da primeira música do Suno.
// A trilha é SINTETIZADA aqui só para teste (acordes e batida a 84 BPM). Não é música do canal.
// Modo narrativo demonstrado: "a música enviada" (o áudio do chat É a música; ela começa quando o áudio toca).
// Personagens e nomes são provisórios (Theo e Lívia), com fotos de teste.
const fs = require('fs');
const path = require('path');
const { Conversa } = require('../../motor/chat');
const M = require('../../motor/marca');
const S = require('../../motor/som');
const { fr, clamp } = require('../../motor/util');

const FPS = 30;                 // 30 qps: a rolagem e o texto ficam mais lisos que a 24 (e o celular grava a 30/60)
const BPM = 84, BAT = 60 / BPM; // uma batida = 0,714 s
const MUS = 5.71;               // a música começa quando o áudio "toca" no chat
const m = (n) => MUS + n * BAT; // n-ésima batida da música
const duracao = 28;

// energia da música (0..1): é o que faz o fundo respirar. Numa música real, sai da análise do áudio (testes/analisar_musica.py).
const energia = (t) => t < MUS ? 0 : t < m(8) ? 0.25 * fr(t, MUS, MUS + 2) : t < m(16) ? 0.45 : t < m(24) ? 0.85 : 0.85 * (1 - fr(t, m(24), m(24) + 2.5));

const roteiro = {
  pov: 'theo', inicio: '00:12', statusInicial: 'visto por último às 23:48',
  pessoas: { theo: { nome: 'Theo' }, livia: { nome: 'Lívia' } },
  historico: [
    { tipo: 'data', txt: 'ONTEM' },
    { de: 'livia', txt: 'boa noite 😴', hora: '23:02' },
    { de: 'theo', txt: 'boa noite', hora: '23:03', lida: true },
    { tipo: 'data', txt: 'HOJE' },
  ],
  eventos: [
    // ele escreve "oi", desiste, apaga e escreve outra coisa (o campo de texto mostra a hesitação)
    { tipo: 'msg', id: 'lembra', de: 'theo', t: m(-2), txt: 'lembra disso?', hora: '00:12', lida: m(2) + 0.4,
      escrita: [[0.7, ''], [1.3, 'oi'], [2.4, 'oi', 0], [2.7, ''], [3.95, 'lembra disso?', 0.25]] },
    { tipo: 'audio', id: 'musica', de: 'theo', t: MUS - 0.05, toca: MUS, dur: m(24) + 1.2 - MUS, hora: '00:12', lida: m(2) + 0.4, semente: 7,
      reacoes: [{ emoji: '❤️', t: m(18) }] },
    { tipo: 'status', t: m(2), txt: 'online' },                         // ela entra no primeiro acorde
    { tipo: 'digita', de: 'livia', ini: m(4) - 0.2, fim: m(6) + 0.3 },  // começa a escrever... e para (suspense)
    { tipo: 'digita', de: 'livia', ini: m(8), fim: m(12) - 0.1 },       // volta quando a batida entra
    { tipo: 'msg', id: 'guardou', de: 'livia', t: m(12), txt: 'você guardou isso?', hora: '00:13' },
    { tipo: 'msg', id: 'guardei', de: 'theo', t: m(16), txt: 'guardei', hora: '00:13', lida: m(16) + 0.5,
      escrita: [[m(12) + 0.9, ''], [m(14) + 0.2, 'guardei tudo'], [m(15) + 0.2, 'guardei tudo', 0], [m(15) + 0.55, 'guardei']] }, // "tudo" some antes de enviar
    { tipo: 'digita', de: 'livia', ini: m(20), fim: m(23) + 0.3 },      // escreve no fim do refrão e para quando a música acaba
    { tipo: 'status', t: m(24) + 2.6, txt: 'online' },
    { tipo: 'msg', id: 'final', de: 'livia', t: 25.2, txt: 'eu também', hora: '00:14' }, // depois da música: o silêncio pesa mais
  ],
};
const conversa = new Conversa(roteiro);

async function preparar() { await conversa.preparar(); }
function desenhar(g, t) {
  const e = energia(t);
  M.fundo(g, t, e);
  // a marca no alto à esquerda, discreta
  g.save(); g.globalAlpha = 0.9; M.logoA(g, 112, 92, 0.34); M.palavra(g, 160, 88, 40); g.restore();
  // ZOOM=1.4: a conversa em primeiro plano (como os vídeos de conversa que mais funcionaram), ancorada no campo de texto
  const z = parseFloat(process.env.ZOOM || '1');
  g.save(); if (z !== 1) { g.translate(960, 1080); g.scale(z, z); g.translate(-960, -1080); }
  conversa.desenhar(g, t, { energia: e });
  g.restore();
  const a = clamp(Math.min(fr(t, MUS, MUS + 0.5), 1 - fr(t, m(24) + 1.5, m(24) + 2.5)));
  M.tocando(g, t, { x: 60, y: 912, titulo: 'nossa música · demo', ini: MUS, dur: m(24) + 1.2 - MUS, energia: e, alfa: a });
  if (t > duracao - 0.8) { g.fillStyle = `rgba(0,0,0,${fr(t, duracao - 0.8, duracao)})`; g.fillRect(0, 0, 1920, 1080); }
}

// ------------------------------------------------------------------ áudio: trilha de teste + sons da interface
function serra(len, f, seed) { const x = new Float32Array(len); let ph = S.rng(seed)(); for (let i = 0; i < len; i++) { ph += f / S.SR; ph -= Math.floor(ph); x[i] = 2 * ph - 1; } return x; }
function trilha(mesa) {
  const acordes = [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 220, 261.6, 329.6], [196, 246.9, 293.7, 329.6]]; // Cmaj7 Am7 Fmaj7 G6
  const graves = [65.4, 55, 43.7, 49];
  for (let c = 0; c < 7; c++) {
    const t0 = m(c * 4), dur = BAT * 4 + 0.4, len = S.n(dur), ac = acordes[c % 4];
    const pad = S.soma(...ac.map((f, k) => S.escala(S.soma(serra(len, f * 0.998, 10 + k), serra(len, f * 1.003, 20 + k)), 0.12)));
    const pf = S.env(S.biquad(pad, 'lp', 1800 + 1200 * (c >= 4 ? 1 : 0), 0.7), (s) => Math.min(1, s / 0.35) * Math.max(0, Math.min(1, (dur - s) / 0.5)));
    mesa.por(pf, t0, { g: c >= 6 ? -20 : -16, pan: 0, dist: 0.2, nome: c ? '' : 'trilha de teste (acordes)' });
    if (c >= 2) mesa.por(S.env(S.escala(S.seno(len, graves[c % 4]), 0.5), (s) => Math.min(1, s / 0.02) * Math.exp(-s * 0.5) * Math.max(0, Math.min(1, (dur - s) / 0.3))), t0, { g: -12 });
  }
  for (let b = 8; b < 24; b++) { // batida a partir do verso; chimbal só no refrão
    const kick = new Float32Array(S.n(0.35)); for (let i = 0; i < kick.length; i++) kick[i] = Math.sin(2 * Math.PI * (52 + 90 * Math.exp(-i / 900)) * i / S.SR) * Math.exp(-i / 4500);
    if (b % 2 === 0) mesa.por(kick, m(b), { g: -10 });
    if (b % 4 === 2) mesa.por(S.env(S.biquad(S.ruido(S.n(0.18), b), 'bp', 1900, 0.8), (s) => Math.exp(-s * 25)), m(b), { g: -18, pan: 0.05 });
    if (b >= 16) mesa.por(S.env(S.biquad(S.ruido(S.n(0.05), 99 + b), 'hp', 7000), (s) => Math.exp(-s * 90)), m(b) + BAT / 2, { g: -26, pan: 0.3 });
  }
}
function sonsInterface(mesa) { // baixos e curtos: a música manda; nenhum som copiado de aplicativo
  const toque = (seed) => S.env(S.biquad(S.ruido(S.n(0.03), seed), 'bp', 3200, 1.2), (s) => Math.exp(-s * 140)); // o envelope recebe segundos
  const envio = () => { const len = S.n(0.16), x = new Float32Array(len); for (let i = 0; i < len; i++) { const u = i / len; x[i] = Math.sin(2 * Math.PI * (500 + 900 * u) * i / S.SR) * Math.sin(Math.PI * u) * 0.6; } return x; };
  const chega = () => S.soma(S.env(S.seno(S.n(0.22), 880), (s) => Math.min(1, s / 0.004) * Math.exp(-s * 30)), S.env(S.escala(S.seno(S.n(0.22), 1320), 0.6), (s) => s < 0.055 ? 0 : Math.min(1, (s - 0.055) / 0.004) * Math.exp(-(s - 0.055) * 32)));
  mesa.porLeito(S.biquad(S.ruidoRosa(S.n(duracao), 5), 'lp', 900), 0, (t) => S.dB(-52) * Math.min(1, t / 0.5), () => 0, 0.05, { nome: 'quarto em silêncio' });
  for (const e of roteiro.eventos) {
    if (e.escrita) for (let k = 1; k < e.escrita.length; k++) { // um toque por letra escrita ou apagada
      const [t0, a] = e.escrita[k - 1], [t1, b, pausa = 0] = e.escrita[k], nn = Math.abs(b.length - a.length);
      for (let i = 0; i < nn; i++) mesa.por(toque(e.t * 10 + k * 7 + i), t0 + pausa + ((t1 - t0 - pausa) * (i + 0.5)) / nn, { g: -40, pan: 0.1 });
    }
    if (e.de === roteiro.pov && (e.tipo === 'msg' || e.tipo === 'audio')) mesa.por(envio(), e.t, { g: -31, nome: 'enviou' });
    if (e.de && e.de !== roteiro.pov && e.tipo === 'msg') mesa.por(chega(), e.t, { g: e.t > m(24) ? -24 : -30, nome: 'chegou mensagem' });
    for (const r of e.reacoes || []) mesa.por(S.env(S.seno(S.n(0.12), 1500), (s) => Math.min(1, s / 0.003) * Math.exp(-s * 45)), r.t, { g: -34, nome: 'reação' });
  }
}
function audio(saida) {
  const mesa = new S.Mesa(duracao);
  trilha(mesa); sonsInterface(mesa); mesa.sala(0.6, 0.4, 0.25);
  let pico = 0; for (let i = 0; i < mesa.len; i++) pico = Math.max(pico, Math.abs(mesa.L[i]), Math.abs(mesa.R[i]));
  const ganho = S.dB(-3) / pico, buf = Buffer.alloc(44 + mesa.len * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + mesa.len * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(S.SR, 24); buf.writeUInt32LE(S.SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(mesa.len * 4, 40);
  for (let i = 0; i < mesa.len; i++) { buf.writeInt16LE(Math.round(clamp(mesa.L[i] * ganho, -1, 1) * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(clamp(mesa.R[i] * ganho, -1, 1) * 32767), 46 + i * 4); }
  const f = path.join(saida, 'prototipo_som.wav'); fs.writeFileSync(f, buf); return f;
}
module.exports = { FPS, duracao, preparar, desenhar, audio, roteiro };

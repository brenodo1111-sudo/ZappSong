// EPISÓDIO 2 do ZappSong · "Escuta até o fim" (25/11/2026). Modo A, a música enviada: a Bia manda um áudio para o
// melhor amigo, e o áudio É a música. Quem segura o celular é o Rafa, que recebe: a gente escuta junto com ele.
// História: episodios/ep02/IDEIAS.md. Música: gerada pelo dono no Suno (v6 Pro), versão de 2:37, em duas partes
// juntadas por testes/juntar_partes.py. Mapa da música: musicas/ep02/musica.json (63 BPM).
//
// Toda âncora é uma palavra cantada (P.w), uma linha (P.l) ou um instante da música (P.musica).
// Âncora que não existe é erro: se a música mudar, o roteiro quebra em vez de sair fora de sincronia.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { Conversa } = require('../../motor/chat');
const M = require('../../motor/marca');
const S = require('../../motor/som');
const { carregar } = require('../../motor/partitura');
const { fr, clamp, hash } = require('../../motor/util');

const RAIZ = path.join(__dirname, '../..');
const FF = path.join(RAIZ, '.tools/bin/ffmpeg');
const MUSICA = path.join(RAIZ, 'saida/ep02/musica.wav');
if (!fs.existsSync(MUSICA)) { // a música inteira não vai para o git: é refeita das duas partes do dono
  fs.mkdirSync(path.dirname(MUSICA), { recursive: true });
  const r = spawnSync(path.join(RAIZ, '.venv/bin/python'), [path.join(RAIZ, 'testes/juntar_partes.py'), MUSICA,
    path.join(RAIZ, 'musicas/ep02/parte_01_suno.wav'), path.join(RAIZ, 'musicas/ep02/parte_02_suno.wav')], { encoding: 'utf-8' });
  if (r.status !== 0) throw new Error('juntar_partes: ' + r.stdout + r.stderr);
}
const FPS = 30;
// A música começa quando o Rafa aperta o play do áudio (MUS). Antes, a conversa de mais cedo e o pedido dela.
// Sem fade: o próprio arquivo do Suno sobe de −76 para −20 dBFS em 0,2 s, e o play é a causa na tela.
const MUS = 21.4;
const P = carregar(path.join(RAIZ, 'musicas/ep02/musica.json'), MUS);
const w = P.w;
const FIM_MUSICA = P.fim;                         // fim do áudio = fim da música
const dig = (txt, cps = 7) => [...txt].length / cps;
const INICIO = '01:12';
const hh = (t) => { const [h, m] = INICIO.split(':').map(Number), tot = h * 60 + m + Math.floor(t / 60); return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`; };

// ------------------------------------------------------------------ roteiro
const roteiro = {
  pov: 'rafa', inicio: INICIO, statusInicial: 'visto por último hoje às 23:58', digitacao: 'humana', campoLinhas: 4,
  pessoas: { rafa: { nome: 'Rafa' }, bia: { nome: 'Bia 💙', foto: path.join(__dirname, 'bia_perfil.jpg') } },
  historico: [
    { tipo: 'data', txt: 'HOJE' },
    { de: 'rafa', txt: 'sábado vou sair com a Lu', hora: '19:41', lida: true },
    { de: 'rafa', txt: 'azul ou preta?', hora: '19:41', lida: true },
    { de: 'bia', txt: 'azul', hora: '19:43' },
    { de: 'bia', txt: 'sempre a azul', hora: '19:43' },
    { de: 'rafa', txt: 'valeu, vc é a melhor 🙏', hora: '19:44', lida: true },
  ],
  eventos: [],
};
const E = roteiro.eventos;
const msg = (de, t, txt, extra = {}) => E.push({ tipo: 'msg', id: 'm' + E.length, de, t, txt, hora: hh(t), ...extra });
const digita = (ini, fim) => E.push({ tipo: 'digita', de: 'bia', ini, fim });
const rascunho = (escrita) => E.push({ tipo: 'rascunho', t: escrita[escrita.length - 1][0] + 0.01, escrita });
const escreveApaga = (t0, txt, t1, apaga = 0.06) => rascunho([[t0, ''], [t0 + dig(txt), txt], [t1, txt], [t1 + Math.max(0.25, [...txt].length * apaga), '']]);
const manda = (t0, txt, tEnvio, lida) => msg('rafa', tEnvio, txt, { lida, escrita: [[t0, ''], [t0 + dig(txt), txt], [tEnvio - 0.05, txt]] });

// antes da música: ela fica online, hesita e pede
E.push({ tipo: 'status', t: 1.6, txt: 'online' });
digita(2.4, 3.6); digita(4.4, 5.9);
msg('bia', 6.0, 'tá acordado?');
manda(7.8, 'tô', 8.8, 9.0);
digita(9.6, 11.6);
msg('bia', 11.7, 'fiz uma coisa.');
digita(12.6, 15.0);
msg('bia', 15.1, 'escuta até o fim, sem responder no meio. por favor');
// o áudio chega; ele aperta o play (MUS) e a música começa. ❤ dele em "Escutou até o fim?": sim, escutou.
E.push({ tipo: 'audio', id: 'musica', de: 'bia', t: 19.6, toca: MUS, dur: P.dados.duracao, hora: hh(19.6), semente: 11,
  reacoes: [{ emoji: '❤', t: w('Escutou até o fim?', 'Escutou') }] });

// durante a música: ela fica online o tempo todo (esperando); ele quase responde e respeita o pedido
// "teu açaí": ele ri e quase responde
escreveApaga(w('Eu sei de cor teu açaí, teu sobrenome', 'açaí,'), 'kkkkk', w('E a música que te faz chorar à toa', 'E'));
// "Você me liga pra contar das outras": ele começa uma frase que entrega muito e apaga em "quem não sente"
escreveApaga(w('Você me liga pra contar das outras', 'Você') + 0.3, 'eu só ligava pra', w('E eu dou conselho como quem não sente', 'sente', { fim: true }));
// 1º refrão: ela começa a escrever em "Vai de azul" e para em "eu vivo de olhar"
digita(w('Vai de azul', 'Vai'), w('Eu sei, eu vivo de olhar', 'olhar', { fim: true }));
const fimRefrao1 = w('Quem queria te ver chegar', 'chegar', { fim: true });
escreveApaga(fimRefrao1 + 0.5, 'bia, eu', fimRefrao1 + 3.4);                         // no instrumental depois do 1º refrão
digita(fimRefrao1 + 4.8, fimRefrao1 + 7.9);                                            // ela começa a escrever e desiste
// "Se você rir, ri baixinho": ele não está rindo; apaga em "não me deixa na mão"
escreveApaga(w('Se você rir, ri baixinho, eu entendo', 'Se') + 0.4, 'não tô rindo', w('Só escuta até o fim, não me deixa na mão', 'mão', { fim: true }) - 0.3);
escreveApaga(w('O sofá, o filme ruim, a pizza de domingo', 'O'), 'o filme ruim era de propósito',
  w('Que te empresta o ombro e te devolve sorrindo', 'Que'));                          // ele também fazia de propósito
// 2º refrão: em "Quem escolheu fui eu" ela começa a escrever e desiste de novo
digita(w('Quem escolheu fui eu', 'Quem', { vez: 2 }), w('Quem queria te ver chegar', 'chegar', { vez: 2, fim: true }));
// a ponte: ela se arrepende no meio da própria confissão e apaga em "ficar calada"
digita(w('Eu te amo desde a sétima série, Rafa', 'amo'), w('Se amanhã ficar estranho, eu aguento', 'Se') - 0.1);
msg('bia', w('Se amanhã ficar estranho, eu aguento', 'Se'), 'esquece isso', { apagadaEm: w('O que eu não aguento é ficar calada', 'calada') });

// último refrão: em "Bater por mim um pouco mais" ele escreve "eu também"; em "Nem precisa falar" ele apaga
escreveApaga(w('Bater por mim um pouco mais', 'Bater'), 'eu também', P.l('Nem precisa falar'));
// o fim da letra é a vez dele: no instrumental final ele escreve, apaga, e manda "escutei." quando o áudio acaba
const vez = w('Então agora é com você', 'você', { fim: true });
escreveApaga(vez + 0.6, 'bia eu nem sei o que dizer. a gente', vez + 8.8, 0.05);
manda(FIM_MUSICA - 2.4, 'escutei.', FIM_MUSICA + 0.3, FIM_MUSICA + 0.5);
// depois da música, em silêncio
const F = FIM_MUSICA;
digita(F + 1.2, F + 2.6);
manda(F + 3.8, 'tô indo aí.', F + 5.8, F + 6.0);
digita(F + 6.4, F + 7.4);
msg('bia', F + 7.5, 'agora??');
manda(F + 8.8, 'agora.', F + 10.1, F + 10.3);
digita(F + 11.0, F + 13.0);
msg('bia', F + 13.1, 'vem de azul.');
const FIM_HISTORIA = F + 13.1 + 4.5;
const duracao = Math.round((FIM_HISTORIA + 7.2) * 10) / 10;   // 7,2 s de tela final
const conversa = new Conversa(roteiro);

// ------------------------------------------------------------------ imagem
const EN = P.dados['energia_0.1s'];
const energia = (t) => { const s = t - MUS; if (s < 0 || s >= P.dados.duracao) return 0; const i = Math.min(s * 10, EN.length - 1), k = Math.floor(i), q = i - k; return (EN[k] * (1 - q) + (EN[k + 1] ?? EN[k]) * q); };

async function preparar() { await conversa.preparar(); }
function desenhar(g, t) {
  const e = 0.25 + 0.75 * clamp((energia(t) - 0.45) / 0.5);
  M.fundo(g, t, t < MUS || t > FIM_MUSICA ? 0.15 : e);
  g.save(); g.globalAlpha = 0.9; M.logoN(g, 112, 92, 0.34); M.palavra(g, 160, 88, 40); g.restore();
  conversa.desenhar(g, t, { energia: e });
  const a = clamp(Math.min(fr(t, MUS + 0.5, MUS + 1.5), 1 - fr(t, FIM_MUSICA - 1.5, FIM_MUSICA)));
  M.tocando(g, t, { x: 60, y: 912, titulo: 'Escuta até o fim', ini: MUS, dur: FIM_MUSICA - MUS, energia: e, alfa: a, barras: 19, logo: M.logoN });
  const q = fr(t, FIM_HISTORIA, FIM_HISTORIA + 1.2);
  if (q > 0) {
    g.fillStyle = `rgba(7,9,13,${0.9 * q})`; g.fillRect(0, 0, 1920, 1080);
    g.save(); g.globalAlpha = q; M.logoN(g, 960, 470, 1.0); M.palavra(g, 960, 640, 88, { alinha: 'center' }); g.restore();
  }
  if (t < 0.5) { g.fillStyle = `rgba(0,0,0,${1 - fr(t, 0, 0.5)})`; g.fillRect(0, 0, 1920, 1080); }
  if (t > duracao - 1.0) { g.fillStyle = `rgba(0,0,0,${fr(t, duracao - 1.0, duracao)})`; g.fillRect(0, 0, 1920, 1080); }
}

// ------------------------------------------------------------------ som: sons da interface (baixos) + a música
function sonsInterface(mesa) {
  const toque = (seed) => S.env(S.biquad(S.ruido(S.n(0.03), seed), 'bp', 3200, 1.2), (s) => Math.exp(-s * 140));
  const envio = () => { const len = S.n(0.16), x = new Float32Array(len); for (let i = 0; i < len; i++) { const u = i / len; x[i] = Math.sin(2 * Math.PI * (500 + 900 * u) * i / S.SR) * Math.sin(Math.PI * u) * 0.6; } return x; };
  const chega = () => S.soma(S.env(S.seno(S.n(0.22), 880), (s) => Math.min(1, s / 0.004) * Math.exp(-s * 30)), S.env(S.escala(S.seno(S.n(0.22), 1320), 0.6), (s) => s < 0.055 ? 0 : Math.min(1, (s - 0.055) / 0.004) * Math.exp(-(s - 0.055) * 32)));
  const naMusica = (t) => t >= MUS && t <= FIM_MUSICA;
  mesa.porLeito(S.biquad(S.ruidoRosa(S.n(duracao), 5), 'lp', 900), 0, (t) => S.dB(-52) * Math.min(1, t / 0.5) * (t < MUS ? 1 : t > FIM_MUSICA ? fr(t, FIM_MUSICA, FIM_MUSICA + 1.5) : 0), () => 0, 0.05, { nome: 'quarto em silêncio' });
  for (const e of E) {
    if (e.escrita) {
      let ult = -1, i = 0;
      for (const q of conversa.teclas(e)) {
        i++; if (q.tipo === 'apaga' && q.t - ult < 0.07) continue; ult = q.t;
        mesa.por(toque(Math.round(q.t * 100) + i), q.t, { g: (naMusica(q.t) ? -38 : -34) + (hash(i * 3.7 + q.t) - 0.5) * 4, pan: 0.1 });
      }
    }
    if (e.de === roteiro.pov && e.tipo === 'msg') mesa.por(envio(), e.t, { g: naMusica(e.t) ? -28 : -31, nome: 'enviou' });
    if (e.de && e.de !== roteiro.pov && (e.tipo === 'msg' || e.tipo === 'audio')) mesa.por(chega(), e.t, { g: naMusica(e.t) ? -30 : -24, nome: 'chegou mensagem' });
    for (const r of e.reacoes || []) mesa.por(S.env(S.seno(S.n(0.12), 1500), (s) => Math.min(1, s / 0.003) * Math.exp(-s * 45)), r.t, { g: -34, nome: 'reação' });
  }
  mesa.por(toque(777), MUS - 0.02, { g: -32, nome: 'play do áudio' });
}
function gravaWav(f, mesa) {
  const buf = Buffer.alloc(44 + mesa.len * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + mesa.len * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(S.SR, 24); buf.writeUInt32LE(S.SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(mesa.len * 4, 40);
  for (let i = 0; i < mesa.len; i++) { buf.writeInt16LE(Math.round(clamp(mesa.L[i], -1, 1) * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(clamp(mesa.R[i], -1, 1) * 32767), 46 + i * 4); }
  fs.writeFileSync(f, buf);
}
// master como no Cobaia e no ep01: ganho fixo + limitador a 192 kHz, alvo −14 LUFS e teto −2 dBFS
function audio(saida) {
  const mesa = new S.Mesa(duracao);
  sonsInterface(mesa); mesa.sala(0.5, 0.4, 0.2);
  const ui = path.join(saida, 'ep02_interface.wav'); gravaWav(ui, mesa);
  const fim = path.join(saida, 'ep02_som.wav'), ms = Math.round(MUS * 1000);
  const cadeia = (G) => `[0:a]adelay=${ms}|${ms},apad[m];[m][1:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:${duracao},volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const medir = (G) => { const r = spawnSync(FF, ['-hide_banner', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  fs.writeFileSync(path.join(saida, 'ep02_master.txt'), `ganho da música e da interface: ${G.toFixed(2)} dB\n`);
  return fim;
}
module.exports = { FPS, duracao, preparar, desenhar, audio, roteiro, MUS, FIM_MUSICA, FIM_HISTORIA, conversa, energia }; // conversa e energia: usados só pelo corte vertical (motor/vertical.js)

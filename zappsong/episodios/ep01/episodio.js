// EPISÓDIO 1 do ZappSong · "Ainda é esse número?" (24/11/2026). Modo B, o rascunho: a música canta o que o Caio
// pensa; a tela mostra o que ele escreve, apaga e, no fim, manda. História: episodios/ep01/IDEIAS.md.
// Música: gerada pelo dono no Suno (v6 Pro), musicas/ep01/parte_01_suno.wav + parte_02_suno.wav, juntadas por
// testes/juntar_partes.py (tira as 1654 amostras repetidas no corte). Mapa da música: musicas/ep01/musica.json.
//
// Toda âncora é uma palavra cantada (P.w), uma linha (P.l), uma batida (P.b) ou um instante da música (P.musica).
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
const MUSICA = path.join(RAIZ, 'saida/ep01/musica.wav');
if (!fs.existsSync(MUSICA)) { // a música inteira não vai para o git: é refeita das duas partes do dono
  fs.mkdirSync(path.dirname(MUSICA), { recursive: true });
  const r = spawnSync(path.join(RAIZ, '.venv/bin/python'), [path.join(RAIZ, 'testes/juntar_partes.py'), MUSICA,
    path.join(RAIZ, 'musicas/ep01/parte_01_suno.wav'), path.join(RAIZ, 'musicas/ep01/parte_02_suno.wav')], { encoding: 'utf-8' });
  if (r.status !== 0) throw new Error('juntar_partes: ' + r.stdout + r.stderr);
}
const FPS = 30;
// v2: a música nasce no instante em que ele desiste da frase do gancho e começa a apagar (antes, entrava aos 4 s com a
// frase ainda sendo escrita). Ela cresce de −18 dB até o volume normal em 1,2 s (FADE), só no violão da introdução.
const MUS = 6.55, FADE = 1.2;
const P = carregar(path.join(RAIZ, 'musicas/ep01/musica.json'), MUS);
const w = P.w, b = P.b;
const FIM_MUSICA = P.fim;                         // 176,36 s

// ------------------------------------------------------------------ marcos (no tempo do vídeo)
const T = {
  // 1º verso. "Onze e cinquenta e oito" não foi reconhecido palavra a palavra; a linha começa em 15,1 s (transcrição livre)
  verso1: P.musica(15.1),
  envio: w('Mandei só "feliz aniversário"', 'Mandei'),
  lida: w('E o resto ficou aqui em mim', 'resto'),
};
// tempo de escrita: ~7 letras por segundo (gente digitando no celular de madrugada, não máquina)
const dig = (txt, cps = 7) => [...txt].length / cps;

// ------------------------------------------------------------------ roteiro
const roteiro = {
  pov: 'caio', inicio: '23:58', statusInicial: 'visto por último hoje às 23:41', digitacao: 'humana', campoLinhas: 4,
  pessoas: { caio: { nome: 'Caio' }, marina: { nome: 'Marina', foto: path.join(__dirname, 'marina_perfil.jpg') } },
  historico: [
    { tipo: 'data', txt: '25 DE NOVEMBRO DE 2025' },
    { de: 'marina', txt: 'vc vem hoje? 🎂', hora: '19:02' },
    { de: 'caio', txt: 'acho melhor não', hora: '21:47', lida: true },
    { de: 'caio', txt: 'desculpa', hora: '21:47', lida: true },
    { de: 'marina', txt: 'tá.', hora: '21:52' },
  ],
  eventos: [],
};
const E = roteiro.eventos;
const rascunho = (escrita) => E.push({ tipo: 'rascunho', t: escrita[escrita.length - 1][0] + 0.01, escrita });
// escreve txt a partir de t0, segura até t1 e apaga até "fica" (apagar é rápido: segurar o botão)
const escreveApaga = (t0, txt, t1, fica = '', apaga = 0.06) => {
  const nApaga = [...txt].length - [...fica].length;
  rascunho([[t0, ''], [t0 + dig(txt), txt], [t1, txt], [t1 + Math.max(0.25, nApaga * apaga), fica]]);
};

// gancho, antes da música: a conversa de um ano atrás, e ele quase pergunta. Hesita antes de "esse número";
// segura a frase inteira quase 1 s e, quando começa a apagar, a música entra (MUS)
const g1 = 'nem sei se ainda é', g2 = 'nem sei se ainda é esse número';
rascunho([[1.2, ''], [3.45, g1], [4.15, g1], [5.65, g2], [MUS, g2], [MUS + 1.25, '']]);
// introdução (15 s de violão): o motivo da noite
escreveApaga(b(5), 'faz um ano hoje', b(11));
E.push({ tipo: 'relogio', t: P.musica(24.0), hora: '23:59' });
// "Escrevo 'oi', apago o 'oi'"
rascunho([[w('Escrevo "oi", apago o "oi"', 'Escrevo'), ''], [w('Escrevo "oi", apago o "oi"', 'oi'), 'oi'], [w('Escrevo "oi", apago o "oi"', 'apago'), 'oi'], [w('Escrevo "oi", apago o "oi"', 'apago') + 0.25, '']]);
// "Escrevo um texto e apago depois"
// ele apaga quando ela fica online (v1: apagava antes de terminar de escrever)
escreveApaga(w('Escrevo um texto e apago depois', 'Escrevo'), 'eu sei que é tarde', w('Você online do outro lado', 'online'));
// "Você online do outro lado"
E.push({ tipo: 'status', t: w('Você online do outro lado', 'online'), txt: 'online' });
// 1º refrão: o texto longo, que ele segura até o relógio virar meia-noite e apaga em "e eu ainda sou um pouco seu"
escreveApaga(w('Ainda é a tua voz?', 'Ainda'), 'marina, eu sei que faz um ano e que fui eu que fui embora. eu só queria',
  w('E eu ainda sou um pouco seu', 'eu'), '', 0.018);
E.push({ tipo: 'relogio', t: w('E já deu meia-noite', 'meia'), hora: '00:00' });
// 2º verso: ela começa a escrever... e para
E.push({ tipo: 'digita', de: 'marina', ini: w('Numa foto que eu jurei não ver', 'Numa'), fim: w('O cabelo tá maior, o riso igual', 'cabelo') + 0.2 });
// "Escrevo 'lembra da gente?' / Apago antes de mandar"
escreveApaga(w('Escrevo "lembra da gente?"', 'Escrevo'), 'lembra da gente?', w('Apago antes de mandar', 'Apago'));
// "Tem coisa que a gente só escreve / Pra ter coragem de apagar"
escreveApaga(w('Tem coisa que a gente só escreve', 'Tem'), 'eu ainda penso em vc', w('Pra ter coragem de apagar', 'apagar'));
E.push({ tipo: 'relogio', t: P.musica(95.0), hora: '00:01' });
// 2º refrão: "Se eu mandar só 'parabéns'" ele escreve; em "nós?" ela sai; ele apaga
escreveApaga(w('Se eu mandar só "parabéns"', 'só', { vez: 2 }), 'parabéns', w('Ainda é esse número?', 'Ainda', { vez: 4 }));
E.push({ tipo: 'status', t: w('Será que você lê o resto entre nós?', 'nós?', { vez: 2 }), txt: 'visto por último hoje às 00:01' });
E.push({ tipo: 'relogio', t: w('E já deu meia-noite', 'meia', { vez: 2 }), hora: '00:02' });
// ponte e último refrão: o rascunho que vira a mensagem enviada
const ponte = w('Eu podia dizer que errei', 'Eu'), msg1 = 'feliz aniversário, marina. eu', msg2 = 'feliz aniversário, marina.', msg3 = 'feliz aniversário';
const eu = w('E eu só sei te escrever assim', 'eu'), tomara = w('Tomara que seja, sim', 'Tomara'), seja = w('Tomara que seja, sim', 'seja,');
E.push({ tipo: 'relogio', t: P.musica(135.0), hora: '00:03' });
E.push({ tipo: 'data', t: T.envio - 0.01, txt: 'HOJE' });
E.push({ tipo: 'msg', id: 'parabens', de: 'caio', t: T.envio, txt: 'feliz aniversário 🎂', hora: '00:03', lida: T.lida,
  escrita: [[ponte, ''], [ponte + dig(msg1, 6), msg1], [eu, msg1], [eu + 0.25, msg2], [tomara, msg2], [tomara + 0.5, msg3], [seja, msg3], [seja + 0.3, 'feliz aniversário 🎂']] });
E.push({ tipo: 'status', t: w('E o resto ficou aqui em mim', 'E'), txt: 'online' });
// fim da música: ela escreve, para, e volta quando a música está acabando
E.push({ tipo: 'digita', de: 'marina', ini: w('Ficou aqui em mim', 'mim', { vez: 1 }) + 0.6, fim: w('Ainda é esse número?', 'Ainda', { vez: 7 }) - 0.6 });
E.push({ tipo: 'digita', de: 'marina', ini: P.musica(164.5), fim: FIM_MUSICA + 1.6 });
E.push({ tipo: 'relogio', t: FIM_MUSICA, hora: '00:04' });
// depois da música, em silêncio
const f1 = FIM_MUSICA + 1.65;
E.push({ tipo: 'msg', id: 'numero', de: 'marina', t: f1, txt: 'ainda é esse número.', hora: '00:04' });
E.push({ tipo: 'digita', de: 'marina', ini: f1 + 1.4, fim: f1 + 3.9 });
E.push({ tipo: 'msg', id: 'lembrar', de: 'marina', t: f1 + 4.0, txt: 'obrigada por lembrar', hora: '00:04' });
const f2 = f1 + 6.4;
E.push({ tipo: 'msg', id: 'sorriso', de: 'caio', t: f2 + 4.6, txt: '🙂', hora: '00:05', lida: f2 + 5.0,
  escrita: [[f2, ''], [f2 + dig('eu nunca esqueci', 9), 'eu nunca esqueci'], [f2 + 2.7, 'eu nunca esqueci'], [f2 + 3.25, ''], [f2 + 3.9, ''], [f2 + 4.1, '🙂']] });
E.push({ tipo: 'digita', de: 'marina', ini: f2 + 5.7, fim: f2 + 7.3 });
E.push({ tipo: 'msg', id: 'eusei', de: 'marina', t: f2 + 7.4, txt: 'eu sei.', hora: '00:05' });
const FIM_HISTORIA = f2 + 7.4 + 4.0;              // ~4 s com "eu sei." na tela
const duracao = Math.round((FIM_HISTORIA + 7.2) * 10) / 10; // 7,2 s de tela final
const conversa = new Conversa(roteiro);

// ------------------------------------------------------------------ imagem
const EN = P.dados['energia_0.1s'];
const energia = (t) => { const s = t - MUS; if (s < 0 || s >= P.dados.duracao) return 0; const i = Math.min(s * 10, EN.length - 1), k = Math.floor(i), q = i - k; return (EN[k] * (1 - q) + (EN[k + 1] ?? EN[k]) * q); };

async function preparar() { await conversa.preparar(); }
function desenhar(g, t) {
  const e = 0.25 + 0.75 * clamp((energia(t) - 0.45) / 0.5); // a música fica entre 0,5 e 0,95: o fundo respira nessa faixa
  M.fundo(g, t, t < MUS || t > FIM_MUSICA ? 0.15 : e);
  g.save(); g.globalAlpha = 0.9; M.logoN(g, 112, 92, 0.34); M.palavra(g, 160, 88, 40); g.restore();
  conversa.desenhar(g, t, { energia: e });
  const a = clamp(Math.min(fr(t, MUS + 0.5, MUS + 1.5), 1 - fr(t, FIM_MUSICA - 1.5, FIM_MUSICA)));
  M.tocando(g, t, { x: 60, y: 912, titulo: 'Ainda é esse número?', ini: MUS, dur: FIM_MUSICA - MUS, energia: e, alfa: a, barras: 19, logo: M.logoN });
  // tela final (YouTube): a conversa escurece e a marca fica; o lado direito livre para os elementos
  const q = fr(t, FIM_HISTORIA, FIM_HISTORIA + 1.2);
  if (q > 0) {
    g.fillStyle = `rgba(7,9,13,${0.9 * q})`; g.fillRect(0, 0, 1920, 1080);
    g.save(); g.globalAlpha = q; M.logoN(g, 960, 470, 1.0); M.palavra(g, 960, 640, 88, { alinha: 'center' }); g.restore();
  }
  if (t < 0.5) { g.fillStyle = `rgba(0,0,0,${1 - fr(t, 0, 0.5)})`; g.fillRect(0, 0, 1920, 1080); }
  if (t > duracao - 1.0) { g.fillStyle = `rgba(0,0,0,${fr(t, duracao - 1.0, duracao)})`; g.fillRect(0, 0, 1920, 1080); }
}

// ------------------------------------------------------------------ som: sons da interface (baixos) + a música do Suno
function sonsInterface(mesa) {
  const toque = (seed) => S.env(S.biquad(S.ruido(S.n(0.03), seed), 'bp', 3200, 1.2), (s) => Math.exp(-s * 140)); // o envelope recebe segundos
  const envio = () => { const len = S.n(0.16), x = new Float32Array(len); for (let i = 0; i < len; i++) { const u = i / len; x[i] = Math.sin(2 * Math.PI * (500 + 900 * u) * i / S.SR) * Math.sin(Math.PI * u) * 0.6; } return x; };
  const chega = () => S.soma(S.env(S.seno(S.n(0.22), 880), (s) => Math.min(1, s / 0.004) * Math.exp(-s * 30)), S.env(S.escala(S.seno(S.n(0.22), 1320), 0.6), (s) => s < 0.055 ? 0 : Math.min(1, (s - 0.055) / 0.004) * Math.exp(-(s - 0.055) * 32)));
  const durac = duracao;
  // o quarto em silêncio: só existe onde a música não toca (gancho e final)
  mesa.porLeito(S.biquad(S.ruidoRosa(S.n(durac), 5), 'lp', 900), 0, (t) => S.dB(-52) * Math.min(1, t / 0.5) * (t < MUS ? 1 : t > FIM_MUSICA ? fr(t, FIM_MUSICA, FIM_MUSICA + 1.5) : 0), () => 0, 0.05, { nome: 'quarto em silêncio' });
  const naMusica = (t) => t >= MUS && t <= FIM_MUSICA;
  for (const e of E) {
    if (e.escrita) { // um toque por tecla, nos mesmos instantes da imagem (conversa.teclas); apagar segurando = no máximo 1 toque a cada 70 ms
      let ult = -1, i = 0;
      for (const q of conversa.teclas(e)) {
        i++; if (q.tipo === 'apaga' && q.t - ult < 0.07) continue; ult = q.t;
        const var_ = (hash(i * 3.7 + q.t) - 0.5) * 4; // ±2 dB: dedo não bate sempre igual
        mesa.por(toque(Math.round(q.t * 100) + i), q.t, { g: (naMusica(q.t) ? -38 : -34) + var_, pan: 0.1 }); // −34 no silêncio (v1: −40, sumia no volume baixo)
      }
    }
    if (e.de === roteiro.pov && e.tipo === 'msg') mesa.por(envio(), e.t, { g: naMusica(e.t) ? -28 : -31, nome: 'enviou' });
    if (e.de && e.de !== roteiro.pov && e.tipo === 'msg') mesa.por(chega(), e.t, { g: -24, nome: 'chegou mensagem' });
  }
}
function gravaWav(f, mesa) {
  const buf = Buffer.alloc(44 + mesa.len * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + mesa.len * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(S.SR, 24); buf.writeUInt32LE(S.SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(mesa.len * 4, 40);
  for (let i = 0; i < mesa.len; i++) { buf.writeInt16LE(Math.round(clamp(mesa.L[i], -1, 1) * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(clamp(mesa.R[i], -1, 1) * 32767), 46 + i * 4); }
  fs.writeFileSync(f, buf);
}
// master como no Cobaia: ganho fixo + limitador a 192 kHz, alvo −14 LUFS e teto −2 dBFS (o pico real no mp4 fica ≤ −1,5)
function audio(saida) {
  const mesa = new S.Mesa(duracao);
  sonsInterface(mesa); mesa.sala(0.5, 0.4, 0.2);
  const ui = path.join(saida, 'ep01_interface.wav'); gravaWav(ui, mesa);
  const fim = path.join(saida, 'ep01_som.wav'), ms = Math.round(MUS * 1000);
  const cadeia = (G) => `[0:a]volume='if(lt(t,${FADE}),pow(10,(-18+18*t/${FADE})/20),1)':eval=frame,adelay=${ms}|${ms},apad[m];[m][1:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:${duracao},volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const medir = (G) => { const r = spawnSync(FF, ['-hide_banner', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  fs.writeFileSync(path.join(saida, 'ep01_master.txt'), `ganho da música e da interface: ${G.toFixed(2)} dB\n`);
  return fim;
}
module.exports = { FPS, duracao, preparar, desenhar, audio, roteiro, MUS, FIM_MUSICA, FIM_HISTORIA, conversa, energia }; // conversa e energia: usados só pelo corte vertical (motor/vertical.js)

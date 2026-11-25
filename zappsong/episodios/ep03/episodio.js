// EPISÓDIO 3 do ZappSong · "E o Paçoca?" (25/11/2026). Modo C, a trilha: um casal se separando resolve por mensagem a
// parte prática (a caixa, a chave, a internet, o moletom, o cachorro). A música é o coração do Diego, e a Júlia, que
// segura o celular, não ouve. Os rascunhos são o coração dela, e ele não vê. História: episodios/ep03/IDEIAS.md.
// Música: gerada pelo dono no Suno (v6 Pro), 3:17, em duas partes juntadas por testes/juntar_partes.py.
// Mapa da música: musicas/ep03/musica.json (63 BPM, 97% das palavras com tempo).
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
const MUSICA = path.join(RAIZ, 'saida/ep03/musica.wav');
if (!fs.existsSync(MUSICA)) { // a música inteira não vai para o git: é refeita das duas partes do dono
  fs.mkdirSync(path.dirname(MUSICA), { recursive: true });
  const r = spawnSync(path.join(RAIZ, '.venv/bin/python'), [path.join(RAIZ, 'testes/juntar_partes.py'), MUSICA,
    path.join(RAIZ, 'musicas/ep03/parte_01_suno.wav'), path.join(RAIZ, 'musicas/ep03/parte_02_suno.wav')], { encoding: 'utf-8' });
  if (r.status !== 0) throw new Error('juntar_partes: ' + r.stdout + r.stderr);
}
const FPS = 30;
// A música nasce no "peguei." (ele tem a caixa na mão; é a música dele). O arquivo do Suno pula para −15 dBFS em
// 0,15 s: entra com a subida curta de 1,2 s, só no violão da introdução (a exceção registrada no ep01 v2).
const MUS = 16.1, FADE = 1.2;
const P = carregar(path.join(RAIZ, 'musicas/ep03/musica.json'), MUS);
const w = P.w;
const FIM_MUSICA = P.fim;
const INICIO = '14:05';
const hh = (t) => { const [h, m] = INICIO.split(':').map(Number), tot = h * 60 + m + Math.floor(t / 60); return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`; };
const dig = (txt, cps = 7) => [...txt].length / cps;

// ------------------------------------------------------------------ roteiro
const roteiro = {
  pov: 'julia', inicio: INICIO, statusInicial: 'visto por último hoje às 13:52', digitacao: 'humana', campoLinhas: 4,
  pessoas: { julia: { nome: 'Júlia' }, diego: { nome: 'Diego', foto: path.join(__dirname, 'diego_perfil.jpg') } },
  historico: [
    { tipo: 'data', txt: 'ONTEM' },
    { de: 'diego', txt: 'posso passar amanhã pra pegar o resto?', hora: '21:30' },
    { de: 'julia', txt: 'pode. 14h', hora: '21:48', lida: true },
    { de: 'diego', txt: 'ok', hora: '21:48' },
    { tipo: 'data', txt: 'HOJE' },
  ],
  eventos: [],
};
const E = roteiro.eventos;
const msg = (de, t, txt, extra = {}) => E.push({ tipo: 'msg', id: 'm' + E.length, de, t, txt, hora: hh(t), ...extra });
const digita = (ini, fim) => E.push({ tipo: 'digita', de: 'diego', ini, fim });
const diego = (t, txt, ini) => { digita(ini, t - 0.1); msg('diego', t, txt); };
const rascunho = (escrita) => E.push({ tipo: 'rascunho', t: escrita[escrita.length - 1][0] + 0.01, escrita });
const escreveApaga = (t0, txt, t1, cps = 7) => rascunho([[t0, ''], [t0 + dig(txt, cps), txt], [t1, txt], [t1 + Math.max(0.25, [...txt].length * 0.05), '']]);
const manda = (t0, txt, tEnvio, lida, cps = 7) => msg('julia', tEnvio, txt, { lida, escrita: [[t0, ''], [t0 + dig(txt, cps), txt], [tEnvio - 0.05, txt]] });

// antes da música: ele chega; ela quase pede para ele subir e manda o recado do porteiro
E.push({ tipo: 'status', t: 0.8, txt: 'online' });
diego(2.5, 'cheguei. tô na portaria', 1.0);
escreveApaga(5.0, 'sobe, a gente conversa', 9.0);
manda(10.4, 'deixei a caixa com o seu Antônio', 14.0, 14.2, 10);
diego(MUS, 'peguei.', 14.6);                                   // a música nasce aqui

// introdução (14 s de violão): ela quase pergunta; ele começa a escrever e desiste
escreveApaga(MUS + 2.6, 'vc tá bem?', MUS + 7.4);
digita(MUS + 9.0, MUS + 12.4);

// 1º verso: as mensagens práticas caem onde a letra fala delas. Em "boa sorte, rapaz" ele começa a escrever e para
digita(w('Falou "boa sorte, rapaz", e eu só disse "valeu"', 'Falou'), w('Falou "boa sorte, rapaz", e eu só disse "valeu"', '"valeu"', { fim: true }));
diego(w('A chave eu deixo na caixa do correio', 'chave'), 'a chave fica na caixa de correio', w('Só não coube o que era meu e virou seu', 'meu'));
diego(w('A internet eu cancelo no dia dez', 'internet'), 'cancelo a internet dia 10', w('A chave eu deixo na caixa do correio', 'correio', { fim: true }));
manda(w('Você responde tudo com "ok" e ponto', 'Você') + 0.6, 'ok.', w('Você responde tudo com "ok" e ponto', '"ok"'), w('E eu leio esse ponto umas dez vezes', 'leio'));
// 1º refrão: ele pergunta do cachorro; ela escreve a verdade, apaga e responde só do cachorro em "mas é de você"
diego(w('E o Paçoca?', 'Paçoca?'), 'e o paçoca?', w('E eu leio esse ponto umas dez vezes', 'leio') + 0.3);
escreveApaga(w('Quem leva ele pra passear?', 'Quem') + 0.2, 'ele chora na porta. eu também', w('E ele não quer entrar?', 'E'));
manda(w('É dele que eu pergunto, mas é de você', 'É') - 0.4, 'ele fica comigo.', w('É dele que eu pergunto, mas é de você', 'você'), w('Se você disser "fica"', 'Se'));
// 2º verso
diego(w('Tem um moletom meu ainda no seu armário', 'moletom'), 'tem um moletom meu aí', w('Tem um moletom meu ainda no seu armário', 'Tem') - 3.0);
manda(w('Tem um moletom meu ainda no seu armário', 'moletom') + 2.5, 'pode deixar.', w('Você disse "pode deixar", e eu fingi que é normal', 'deixar",', { fim: true }), w('Você disse "pode deixar", e eu fingi que é normal', 'normal'), 9);
escreveApaga(w('Ele dorme no tapete esperando a porta', 'Ele'), 'ele tá deitado na porta agora', w('Igual quem não entendeu o ponto final', 'final'));
// "Escrevo 'e você?' e apago três vezes / Na quarta eu mando": o "digitando…" dele aparece e some três vezes
// ("Escrevo" não foi reconhecido no canto: a âncora é o fim da linha anterior)
const sair = w('O motor ligado e eu não consigo sair', 'sair', { fim: true });
digita(sair + 0.2, sair + 1.2); digita(sair + 1.6, sair + 2.6); digita(sair + 3.0, w('Escrevo "e você?" e apago três vezes', 'vezes', { fim: true }));
diego(w('Na quarta eu mando, antes de desistir', 'mando,'), 'e você?', w('Na quarta eu mando, antes de desistir', 'Na'));
// 2º refrão: ela escreve o que sente e apaga; em "Se você disser 'fica'" ele começa a escrever e para
escreveApaga(w('Quem leva ele pra passear?', 'Quem', { vez: 2 }), 'tô morrendo de saudade', w('E ele não quer entrar?', 'E', { vez: 2 }));
digita(w('Se você disser "fica"', 'Se', { vez: 2 }), w('Eu fico, nem precisa dizer por quê', 'nem', { vez: 2 }));
// ponte: "A gente brigou por coisa tão pequena"
escreveApaga(w('A gente brigou por coisa tão pequena', 'brigou'), 'foi uma briga besta', w('Eu sei que foi orgulho de nós dois', 'orgulho'));
// último refrão: "E você?" — ele escreve e para; ela responde a pergunta da letra e apaga
digita(w('E você?', 'você?'), w('Ainda deixa a luz da sala acesa?', 'luz'));
escreveApaga(w('Ainda dorme do lado da janela', 'Ainda'), 'ainda durmo do meu lado', w('E você?', 'você?', { vez: 2 }));
digita(w('É só isso que eu queria saber', 'É'), w('Se você disser "fica"', 'Se', { vez: 3 }) - 0.3);
// "Se você disser 'fica'": ela escreve "fica" no instante em que ele canta; segura; apaga em "antes de escurecer"
const fica = w('Se você disser "fica"', '"fica"', { vez: 3 });
rascunho([[fica - 0.6, ''], [fica, 'fica'], [w('Eu subo agora, antes de escurecer', 'antes'), 'fica'], [w('Eu subo agora, antes de escurecer', 'antes') + 0.3, '']]);
digita(w('Antes de escurecer', 'Antes'), w('Antes de escurecer', 'escurecer', { fim: true }));

// depois da música, em silêncio: ele vai embora
const F = FIM_MUSICA;
diego(F + 1.5, 'tô indo.', F + 0.2);
diego(F + 4.0, 'cuida dele.', F + 2.4);
escreveApaga(F + 6.0, 'fica', F + 8.0);
manda(F + 9.0, 'cuido.', F + 10.3, F + 10.5);
E.push({ tipo: 'status', t: F + 12.5, txt: `visto por último hoje às ${hh(F + 12.5)}` });
const FIM_HISTORIA = F + 16.0;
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
  M.tocando(g, t, { x: 60, y: 912, titulo: 'E o Paçoca?', ini: MUS, dur: FIM_MUSICA - MUS, energia: e, alfa: a, barras: 19, logo: M.logoN });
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
    if (e.de && e.de !== roteiro.pov && e.tipo === 'msg') mesa.por(chega(), e.t, { g: naMusica(e.t) ? -30 : -24, nome: 'chegou mensagem' });
  }
}
function gravaWav(f, mesa) {
  const buf = Buffer.alloc(44 + mesa.len * 4);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + mesa.len * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(S.SR, 24); buf.writeUInt32LE(S.SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(mesa.len * 4, 40);
  for (let i = 0; i < mesa.len; i++) { buf.writeInt16LE(Math.round(clamp(mesa.L[i], -1, 1) * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(clamp(mesa.R[i], -1, 1) * 32767), 46 + i * 4); }
  fs.writeFileSync(f, buf);
}
// master como nos outros: ganho fixo + limitador a 192 kHz, alvo −14 LUFS e teto −2 dBFS
function audio(saida) {
  const mesa = new S.Mesa(duracao);
  sonsInterface(mesa); mesa.sala(0.5, 0.4, 0.2);
  const ui = path.join(saida, 'ep03_interface.wav'); gravaWav(ui, mesa);
  const fim = path.join(saida, 'ep03_som.wav'), ms = Math.round(MUS * 1000);
  const cadeia = (G) => `[0:a]volume='if(lt(t,${FADE}),pow(10,(-18+18*t/${FADE})/20),1)':eval=frame,adelay=${ms}|${ms},apad[m];[m][1:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:${duracao},volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const medir = (G) => { const r = spawnSync(FF, ['-hide_banner', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  fs.writeFileSync(path.join(saida, 'ep03_master.txt'), `ganho da música e da interface: ${G.toFixed(2)} dB\n`);
  return fim;
}
module.exports = { FPS, duracao, preparar, desenhar, audio, roteiro, MUS, FIM_MUSICA, FIM_HISTORIA, conversa, energia }; // conversa e energia: usados só pelo corte vertical (motor/vertical.js)

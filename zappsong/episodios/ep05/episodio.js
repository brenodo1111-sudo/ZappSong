// EPISÓDIO 5 do ZappSong · especial de Natal · "Já jantou?" (28/11/2026). Modo C, a trilha: a música é tudo o que o
// filho não conta para a mãe, e a tela é o que ele responde. Todo dia ela pergunta "já jantou?", e ele mente "já mãe".
// No último refrão ele manda a verdade; depois da música, ela responde "eu sei." e "abre a porta.": veio com a ceia.
// História: episodios/ep05/IDEIAS.md. Música: gerada pelo dono no Suno (v6 Pro), 3:22, em duas partes.
// Mapa da música: musicas/ep05/musica.json (68,5 BPM, conferido contra 91 e 137; 276 de 278 palavras com tempo).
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
const MUSICA = path.join(RAIZ, 'saida/ep05/musica.wav');
if (!fs.existsSync(MUSICA)) { // a música inteira não vai para o git: é refeita das duas partes do dono
  fs.mkdirSync(path.dirname(MUSICA), { recursive: true });
  const r = spawnSync(path.join(RAIZ, '.venv/bin/python'), [path.join(RAIZ, 'testes/juntar_partes.py'), MUSICA,
    path.join(RAIZ, 'musicas/ep05/parte_01_suno.wav'), path.join(RAIZ, 'musicas/ep05/parte_02_suno.wav')], { encoding: 'utf-8' });
  if (r.status !== 0) throw new Error('juntar_partes: ' + r.stdout + r.stderr);
}
const FPS = 30;
// A música nasce quando chega o "já jantou? ❤️" de hoje, a mesma pergunta de todo dia, na noite de Natal. O arquivo do
// Suno pula para −13 dBFS em 0,2 s: entra com a subida curta de 1,2 s, só no violão da introdução (a exceção do ep01 e
// do ep03).
const MUS = 9.5, FADE = 1.2;
const P = carregar(path.join(RAIZ, 'musicas/ep05/musica.json'), MUS);
const w = P.w;
const FIM_MUSICA = P.fim;
const INICIO = '20:00';

// relógio: "Ela sumiu do online faz uma hora" pula a história uma hora para a frente
const RELOGIO = [{ t: w('Ela sumiu do online faz uma hora', 'sumiu'), hora: '21:19' }];
const hh = (t) => {
  const ac = RELOGIO.filter((r) => r.t <= t).pop();
  const [h, m] = (ac ? ac.hora : INICIO).split(':').map(Number), tot = h * 60 + m + Math.floor((t - (ac ? ac.t : 0)) / 60);
  return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`;
};
const dig = (txt, cps = 7) => [...txt].length / cps;

// ------------------------------------------------------------------ roteiro
const roteiro = {
  pov: 'filho', inicio: INICIO, statusInicial: 'visto por último hoje às 19:41', digitacao: 'humana', campoLinhas: 4,
  pessoas: { filho: { nome: 'Filho' }, mae: { nome: 'Mãe ❤️', foto: path.join(__dirname, 'mae_perfil.jpg') } },
  historico: [
    { tipo: 'data', txt: '21 DE DEZ.' },
    { de: 'mae', txt: 'já jantou? ❤️', hora: '20:00' },
    { de: 'filho', txt: 'já mãe', hora: '20:07', lida: true },
    { tipo: 'data', txt: '22 DE DEZ.' },
    { de: 'mae', txt: 'já jantou? ❤️', hora: '20:01' },
    { de: 'filho', txt: 'já mãe', hora: '20:03', lida: true },
    { tipo: 'data', txt: 'ONTEM' },
    { de: 'mae', txt: 'já jantou? ❤️', hora: '20:00' },
    { de: 'filho', txt: 'já mãe', hora: '20:02', lida: true },
    { de: 'mae', txt: 'e amanhã? vem mesmo não?', hora: '20:02' },
    { de: 'filho', txt: 'não vai dar mãe. muito trabalho', hora: '20:05', lida: true },
    { de: 'mae', txt: 'tudo bem filho. Deus abençoe', hora: '20:05' },
    { tipo: 'data', txt: 'HOJE' },
  ],
  eventos: RELOGIO.map((r) => ({ tipo: 'relogio', ...r })),
};
const E = roteiro.eventos;
const msg = (de, t, txt, extra = {}) => E.push({ tipo: 'msg', id: 'm' + E.length, de, t, txt, hora: hh(t), ...extra });
const digita = (ini, fim) => E.push({ tipo: 'digita', de: 'mae', ini, fim });
const mae = (t, txt, ini) => { digita(ini, t - 0.1); msg('mae', t, txt); };
const rascunho = (escrita) => E.push({ tipo: 'rascunho', t: escrita[escrita.length - 1][0] + 0.01, escrita });
const apagar = (txt) => Math.max(0.25, [...txt].length * 0.05);
const escreveApaga = (t0, txt, t1, cps = 7) => rascunho([[t0, ''], [t0 + dig(txt, cps), txt], [t1, txt], [t1 + apagar(txt), '']]);
const manda = (t0, txt, tEnvio, lida, cps = 7) => msg('filho', tEnvio, txt, { lida, escrita: [[t0, ''], [Math.min(t0 + dig(txt, cps), tEnvio - 0.1), txt], [tEnvio - 0.05, txt]] });
const status = (t, txt) => E.push({ tipo: 'status', t, txt });
const JJ = 'Já jantou?', SE = 'Se eu disser que não', ESTRADA = 'Ela pega a estrada amanhã cedo';

// antes da música (em silêncio): o feliz natal; a música nasce no "já jantou? ❤️" de hoje
status(0.8, 'online');
mae(2.6, 'feliz natal meu filho ❤️🎄', 1.0);
manda(5.3, 'feliz natal mãe', 7.4, 7.6);
mae(MUS, 'já jantou? ❤️', 7.8);

// introdução (10,5 s de violão): ele quase fala a verdade e desiste
escreveApaga(P.musica(2.6), 'ainda não', P.musica(6.4));
// 1º verso: ela espera a resposta (digita e para); as mentiras caem onde a letra fala delas
digita(w('Nem preciso olhar, eu já sei quem é', 'Nem'), w('Nem preciso olhar, eu já sei quem é', 'olhar', { fim: true }));
digita(w('E um coração que ela não sabe tirar', 'coração'), w('E um coração que ela não sabe tirar', 'tirar', { fim: true }));
const resp = 'Eu respondo "já, mãe" antes de pensar';
manda(w(resp, 'Eu'), 'já mãe', w(resp, 'mãe', { fim: true }), w(resp, 'pensar'));
const perg = 'Ela pergunta "o quê?", eu digo "lasanha"';
mae(w(perg, 'Ela'), 'comeu o que?', w('Do lado do fogão que eu nem sei usar', 'fogão'));
{ // "eu digo 'lasanha'": ele escreve "miojo", apaga, e manda "lasanha" na palavra
  const t0 = w(perg, 'quê', { fim: true }) + 0.15, env = w(perg, 'lasanha', { fim: true });
  msg('filho', env, 'lasanha', { lida: w('E o miojo esfria enquanto eu minto', 'miojo'),
    escrita: [[t0, ''], [t0 + 0.75, 'miojo'], [t0 + 1.35, 'miojo'], [t0 + 1.6, ''], [env - 0.15, 'lasanha'], [env - 0.05, 'lasanha']] });
}
mae(w('E o miojo esfria enquanto eu minto', 'minto', { fim: true }), 'chique hein 😄', w('E o miojo esfria enquanto eu minto', 'esfria'));
// 1º refrão: "É 'volta pra casa' com outra palavra": ela manda o jeito dela de dizer volta
digita(w('É o jeito dela de dizer saudade', 'jeito'), w('É o jeito dela de dizer saudade', 'saudade'));
mae(w('É "volta pra casa" com outra palavra', 'casa', { fim: true }), 'fiz o pavê que vc gosta', w(JJ, 'jantou?', { vez: 2 }));
// "Se eu disser que não": ele escreve a verdade, segura e apaga em "guardo a fome"
escreveApaga(w(SE, 'Se'), 'não jantei', w('E guardo a fome e o medo', 'guardo'));

// 2º verso: o trabalho, a passagem, a família
mae(w('Esse ano eu disse que não dava pra ir', 'ano'), 'tá trabalhando muito?', w('E guardo a fome e o medo', 'medo', { fim: true }) + 1.2);
manda(w('Que era muito trabalho, que ficava pra depois', 'Que'), 'bastante', w('Que era muito trabalho, que ficava pra depois', 'trabalho', { fim: true }), w('Que era muito trabalho, que ficava pra depois', 'depois'));
escreveApaga(w('A verdade é que a passagem tá cara', 'verdade'), 'mãe a verdade é que', w('E eu tenho vergonha de chegar sem nada', 'nada'));
mae(w('A tia pergunta da namorada que eu não tenho', 'tia'), 'sua tia perguntou de vc', w('Lá a mesa é grande, aqui cabe um prato', 'aqui'));
mae(w('O pai finge que não liga, mas pergunta de mim', 'pergunta'), 'seu pai tbm', w('O pai finge que não liga, mas pergunta de mim', 'liga'));
mae(w('E a mãe guarda um prato no forno pra mim', 'prato', { fim: true }), 'guardei um prato pra vc', w('E a mãe guarda um prato no forno pra mim', 'a'));
// 2º refrão: ele agradece; ela avisa do sinal (a pista) e some
manda(w(JJ, 'Já', { vez: 3 }), 'obrigado mãe ❤️', w('É o jeito dela de dizer saudade', 'saudade', { vez: 2 }), w('É o jeito dela de dizer saudade', 'saudade', { vez: 2, fim: true }));
mae(w(ESTRADA, 'estrada', { vez: 2, fim: true }), 'o sinal aqui tá ruim filho', w(SE, 'Se', { vez: 2 }));
status(w('E guardo a fome e o medo', 'fome', { vez: 2 }), `visto por último hoje às ${hh(w('E guardo a fome e o medo', 'fome', { vez: 2 }))}`);

// ponte: uma hora sem ela. Agora quem pergunta é ele (as mensagens ficam sem ler)
escreveApaga(w('Logo ela, que responde antes de eu mandar', 'Logo'), 'chegou aí?', w('Logo ela, que responde antes de eu mandar', 'mandar', { fim: true }));
escreveApaga(w('Será que dormiu? Será que tá bem?', 'Será'), 'dormiu?', w('Será que dormiu? Será que tá bem?', 'bem?'));
const VOLTA = w(JJ, 'jantou?', { vez: 7, fim: true }), LIDA = VOLTA + 1.0;   // ela volta no último "Já jantou?" e lê tudo
manda(w('Agora quem pergunta sou eu', 'quem'), 'mãe?', w('Agora quem pergunta sou eu', 'pergunta', { fim: true }), LIDA);
manda(w('Agora quem pergunta sou eu', 'eu', { fim: true }) + 0.1, 'já jantou? ❤️', w(JJ, 'jantou?', { vez: 5, fim: true }), LIDA);
// último refrão: "Então eu digo 'não' / Pela primeira vez"
// a verdade nasce no "Não, mãe" cantado, cresce em "saudade" e é enviada no "não" de "Então eu digo 'não'"
const nao = w('Então eu digo "não"', 'não', { fim: true }), NM = 'Não, mãe, e eu tô morrendo de saudade';
msg('filho', nao, 'não jantei, mãe. tô com saudade', { lida: LIDA, escrita: [[w(NM, 'Não'), ''], [w(NM, 'mãe', { fim: true }) + 1.2, 'não jantei, mãe.'],
  [w(NM, 'saudade'), 'não jantei, mãe.'], [w(NM, 'saudade', { fim: true }) + 1.4, 'não jantei, mãe. tô com saudade'], [nao - 0.05, 'não jantei, mãe. tô com saudade']] });

// fim da música: ela volta, lê tudo e escreve. Depois, em silêncio, a surpresa
status(VOLTA, 'online');
digita(w('Não, mãe', 'Não'), P.musica(194.0));
digita(P.musica(195.6), P.musica(198.0));
const F = FIM_MUSICA;
mae(F + 0.8, 'eu sei.', P.musica(199.6));
mae(F + 3.6, 'abre a porta.', F + 2.0);
mae(F + 6.6, 'trouxe a ceia 🎄', F + 5.0);
manda(F + 8.5, 'MÃE???', F + 9.8, F + 10.1, 6);
mae(F + 13.0, 'e põe uma camisa, menino', F + 10.4);
digita(F + 14.6, F + 20);
const FIM_HISTORIA = F + 17.5;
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
  M.tocando(g, t, { x: 60, y: 912, titulo: 'Já jantou?', ini: MUS, dur: FIM_MUSICA - MUS, energia: e, alfa: a, barras: 19, logo: M.logoN });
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
  const ui = path.join(saida, 'ep05_interface.wav'); gravaWav(ui, mesa);
  const fim = path.join(saida, 'ep05_som.wav'), ms = Math.round(MUS * 1000);
  const cadeia = (G) => `[0:a]volume='if(lt(t,${FADE}),pow(10,(-18+18*t/${FADE})/20),1)':eval=frame,adelay=${ms}|${ms},apad[m];[m][1:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:${duracao},volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const medir = (G) => { const r = spawnSync(FF, ['-hide_banner', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  fs.writeFileSync(path.join(saida, 'ep05_master.txt'), `ganho da música e da interface: ${G.toFixed(2)} dB\n`);
  return fim;
}
module.exports = { FPS, duracao, preparar, desenhar, audio, roteiro, MUS, FIM_MUSICA, FIM_HISTORIA, conversa, energia }; // conversa e energia: usados só pelo corte vertical (motor/vertical.js)

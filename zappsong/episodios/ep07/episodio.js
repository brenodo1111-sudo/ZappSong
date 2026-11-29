// EPISÓDIO 7 do ZappSong · "Aqui é o vô" (29/11/2026). Modo D, o dueto: cada mensagem é cantada pela voz de quem a manda.
// O Vô Bené ganhou o celular no Natal e manda a primeira mensagem para a neta, a Duda, tudo em maiúscula e sem acento.
// No último refrão chega a primeira em letra pequena e com acento ("tô com saudade, neta"); depois da música, ele quer as
// letras grandes de volta. É o primeiro episódio engraçado do canal.
// História: episodios/ep07/IDEIAS.md. Música: gerada pelo dono no Suno (v6 Pro), 2:44, em duas partes.
// Mapa da música: musicas/ep07/musica.json (96,5 BPM, conferido contra 48,25 e 193; 291 de 291 palavras com tempo,
// 27 delas pela 2ª passada do Whisper, que ouve "vô" como "vou").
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
const MUSICA = path.join(RAIZ, 'saida/ep07/musica.wav');
if (!fs.existsSync(MUSICA)) { // a música inteira não vai para o git: é refeita das duas partes do dono
  fs.mkdirSync(path.dirname(MUSICA), { recursive: true });
  const r = spawnSync(path.join(RAIZ, '.venv/bin/python'), [path.join(RAIZ, 'testes/juntar_partes.py'), MUSICA,
    path.join(RAIZ, 'musicas/ep07/parte_01_suno.wav'), path.join(RAIZ, 'musicas/ep07/parte_02_suno.wav')], { encoding: 'utf-8' });
  if (r.status !== 0) throw new Error('juntar_partes: ' + r.stdout + r.stderr);
}
const FPS = 30;
// A música nasce quando ele fica online pela primeira vez (o cavaquinho da introdução). O arquivo do Suno já começa do
// silêncio (−66 dBFS): só 50 ms contra o clique. No fim ele ainda soa a −37 dBFS: sai em 0,4 s.
const MUS = 6.5, ANTICLIQUE = 0.05, SAIDA = 0.4;
const P = carregar(path.join(RAIZ, 'musicas/ep07/musica.json'), MUS);
const w = P.w;
const FIM_MUSICA = P.fim;
const INICIO = '15:12';
const dig = (txt, cps = 7) => [...txt].length / cps;
const hh = (t) => { const [h, m] = INICIO.split(':').map(Number), tot = h * 60 + m + Math.floor(t / 60); return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`; };

// ------------------------------------------------------------------ roteiro
const VOLTA = MUS + 0.3;   // ele fica online pela primeira vez, no primeiro acorde
const roteiro = {
  pov: 'duda', inicio: INICIO, statusInicial: 'visto por último em 25/12', digitacao: 'humana', campoLinhas: 4,
  pessoas: { duda: { nome: 'Duda' }, vo: { nome: 'Vô Bené 👴🏾', foto: path.join(__dirname, 'vo_perfil.jpg') } },
  historico: [
    { tipo: 'data', txt: '25 DE DEZ.' },
    { de: 'duda', txt: 'vô, esse é o seu whatsapp agora 😄', hora: '21:40', lida: VOLTA + 0.6 },
    { de: 'duda', txt: 'me manda um oi quando aprender ❤️', hora: '21:41', lida: VOLTA + 0.6 },
    { tipo: 'data', txt: 'ONTEM' },
    { de: 'duda', txt: 'vô? 👀', hora: '19:03', lida: VOLTA + 0.6 },
    { tipo: 'data', txt: 'HOJE' },
  ],
  eventos: [],
};
const E = roteiro.eventos;
const msg = (de, t, txt, extra = {}) => E.push({ tipo: 'msg', id: 'm' + E.length, de, t, txt, hora: hh(t), ...extra });
const digita = (ini, fim) => E.push({ tipo: 'digita', de: 'vo', ini, fim });
const vo = (t, txt, ini, extra) => { digita(ini, t - 0.1); msg('vo', t, txt, extra); };
const rascunho = (escrita) => E.push({ tipo: 'rascunho', t: escrita[escrita.length - 1][0] + 0.01, escrita });
const apagar = (txt) => Math.max(0.25, [...txt].length * 0.05);
const escreveApaga = (t0, txt, t1, cps = 7) => rascunho([[t0, ''], [t0 + dig(txt, cps), txt], [t1, txt], [t1 + apagar(txt), '']]);
// ela digita rápido (é da geração do celular): 9 letras por segundo
const manda = (t0, txt, tEnvio, lida, extra = {}, cps = 9) => msg('duda', tEnvio, txt, { lida, escrita: [[t0, ''], [Math.min(t0 + dig(txt, cps), tEnvio - 0.1), txt], [tEnvio - 0.05, txt]], ...extra });
const status = (t, txt) => E.push({ tipo: 'status', t, txt });
const lido = (t) => t + 0.3;   // ele fica online a música inteira, então lê tudo logo

// as linhas da letra
const L = {
  aqui: 'Aqui é o vô, tá chegando aí?', sozinho: 'Escrevi sozinho, ninguém me ajudou', chegando: 'Tá chegando, vô, mas tá tudo gritando',
  bronca: 'Cada letra grandona, parece bronca', aparelho: 'Bronca eu não tô dando, é esse aparelho', pequena: 'Que não deixa a letra pequena de jeito nenhum',
  setinha: 'É a setinha do canto, aperta uma vez', oculos: 'E põe os óculos, vô, que eles tão na sua testa',
  semana: 'Levei uma semana pra aprender a te escrever', inteira: 'Uma semana inteira? E por que não me ligou?',
  casa: 'É que a casa ficou grande depois que você foi', cafe: 'O café sobra na garrafa, eu ainda passo pra dois',
  domingo: 'Vô, eu ligo no domingo, prometo que eu ligo', longe: 'Domingo é longe, neta, aqui é o vô',
  carinha: 'Mandei uma carinha pra dizer que tô feliz', amarela: 'A amarela vermelhinha, que parece envergonhada',
  bravo: 'Vô, essa carinha é de bravo, de quem vai brigar', rindo: 'Tô rindo sozinha aqui no meio do trabalho',
  apaga: 'Então apaga, como apaga? Já foi, não volta mais', desmandar: 'Aprendi a mandar tudo, só não sei desmandar',
  deixa: 'Deixa ela aí, vô, que eu vou guardar', guardar: 'Vou guardar pra sempre o seu primeiro "oi"',
  achei: 'Eu achei que o senhor nem queria celular', natal: 'Que a gente só se via no Natal e olhe lá',
  aprendo: 'Eu aprendo o que for preciso pra ficar perto de você', espera: 'Me espera um pouquinho, que eu escrevo devagar',
  saudade: 'Tô com saudade, neta, olha, saiu pequeno', acento: 'Sem gritar e com acento, do jeitinho que você falou',
  tambem: 'Eu também, vô, eu ligo hoje, não domingo', perto: 'Hoje é perto, neta, aqui é o vô', fim: 'Aqui é o vô',
};

// antes da música (em silêncio): o histórico, três mensagens dela com tique cinza. Ele nunca abriu.
// ela começa a cobrar de novo e desiste (sem isso a tela ficava 6 s parada logo na abertura)
escreveApaga(2.2, 'aprendeu, vô? 😄', 4.6, 9);
// a música nasce quando ele fica online e lê tudo (os tiques ficam lilás); na introdução ele digita um tempão e manda "O"
status(VOLTA, 'online');
vo(P.musica(3.9), 'O', VOLTA + 1.2);
// 1º verso: cada linha cantada é a mensagem de quem canta
vo(w(L.aqui, 'Aqui'), 'AQUI E O VO TA CHEGANDO AI', P.musica(4.4));
vo(w(L.sozinho, 'Escrevi'), 'ESCREVI SOZINHO', w(L.aqui, 'aí?', { fim: true }) + 0.3);
manda(w(L.sozinho, 'ajudou') - 0.2, 'tá chegando vô kkkkk', w(L.chegando, 'vô,', { fim: true }), lido(w(L.chegando, 'vô,', { fim: true })));
manda(w(L.chegando, 'mas') + 0.3, 'mas tá tudo gritando, parece bronca 😂', w(L.bronca, 'bronca'), lido(w(L.bronca, 'bronca')));
vo(w(L.aparelho, 'Bronca'), 'NAO E BRONCA E ESSE APARELHO', w(L.bronca, 'letra'));
vo(w(L.pequena, 'Que'), 'ELE NAO DEIXA A LETRA PEQUENA', w(L.aparelho, 'esse'));
manda(w(L.setinha, 'É'), 'aperta a setinha do canto', w(L.oculos, 'E'), lido(w(L.oculos, 'E')));
manda(w(L.oculos, 'põe'), 'óculos na testa, vô 😂', w(L.oculos, 'testa', { fim: true }) - 0.1, lido(w(L.oculos, 'testa', { fim: true })));
// pré-refrão: a semana
vo(w(L.semana, 'Levei'), 'LEVEI UMA SEMANA PRA APRENDER', w(L.oculos, 'tão'));
manda(w(L.semana, 'escrever', { fim: true }) + 0.2, 'uma semana?? pq não me ligou', w(L.inteira, 'ligou?', { fim: true }) - 0.1, lido(w(L.inteira, 'ligou?', { fim: true })));
// 1º refrão: o coração da história
vo(w(L.casa, 'É'), 'A CASA FICOU GRANDE DEPOIS QUE VOCE FOI', w(L.inteira, 'não'));
vo(w(L.cafe, 'O'), 'O CAFE SOBRA EU AINDA PASSO PRA DOIS', w(L.casa, 'que', { n: 2 }));
escreveApaga(w(L.cafe, 'pra') + 0.1, 'desculpa vô', w(L.domingo, 'ligo') + 0.3, 9);
manda(w(L.domingo, 'domingo,') + 0.35, 'vô eu ligo domingo, prometo', w(L.domingo, 'ligo', { n: 2, fim: true }), lido(w(L.domingo, 'ligo', { n: 2, fim: true })));
vo(w(L.longe, 'Domingo', { fim: true }), 'DOMINGO E LONGE', w(L.domingo, 'prometo'));
vo(w(L.longe, 'aqui'), 'AQUI E O VO', w(L.longe, 'neta,'));

// 2º verso: a carinha de bravo
vo(w(L.carinha, 'carinha', { fim: true }), '😡', w(L.carinha, 'Mandei'));
vo(w(L.carinha, 'feliz'), 'TO FELIZ', w(L.carinha, 'dizer'));
manda(w(L.amarela, 'parece'), 'vô essa carinha é de bravo kkkkk', w(L.bravo, 'bravo,', { fim: true }), lido(w(L.bravo, 'bravo,', { fim: true })));
manda(w(L.bravo, 'brigar') - 0.2, 'tô rindo sozinha no trabalho 😂', w(L.rindo, 'trabalho'), lido(w(L.rindo, 'trabalho')));
vo(w(L.apaga, 'como'), 'COMO APAGA', w(L.apaga, 'Então'));
vo(w(L.desmandar, 'Aprendi'), 'SO NAO SEI DESMANDAR', w(L.apaga, 'Já'));
manda(w(L.deixa, 'ela'), 'deixa, vô. vou guardar pra sempre ❤️', w(L.guardar, 'primeiro', { fim: true }), lido(w(L.guardar, 'primeiro', { fim: true })));

// 2º refrão: ele não repete a frase, manda os dois cafés; ela promete de novo; ele insiste
digita(w(L.casa, 'casa', { vez: 2 }), w(L.casa, 'foi', { vez: 2, fim: true }));
vo(w(L.cafe, 'café', { vez: 2 }), '☕☕', w(L.cafe, 'O', { vez: 2 }));
manda(w(L.cafe, 'passo', { vez: 2 }), 'prometo mesmo, vô 🤞', w(L.domingo, 'domingo,', { vez: 2, fim: true }), lido(w(L.domingo, 'domingo,', { vez: 2, fim: true })));
vo(w(L.longe, 'longe,', { vez: 2, fim: true }), 'MUITO LONGE', w(L.domingo, 'prometo', { vez: 2 }));

// ponte: ela confessa o que achava; ele responde e pede para ela esperar
manda(w(L.longe, 'o', { vez: 2 }), 'achei q o senhor nem queria celular', w(L.achei, 'celular', { fim: true }), lido(w(L.achei, 'celular', { fim: true })));
manda(w(L.natal, 'Que') + 0.2, 'a gente só se via no natal 🥲', w(L.natal, 'lá', { fim: true }) - 0.1, lido(w(L.natal, 'lá', { fim: true })));
vo(w(L.aprendo, 'Eu'), 'EU APRENDO O QUE FOR PRECISO', w(L.natal, 'Natal'));
vo(w(L.espera, 'Me'), 'ME ESPERA QUE EU ESCREVO DEVAGAR', w(L.aprendo, 'perto'));
// o instrumental: ele escreve devagar ("digitando…" o tempo todo); ela quase pergunta e espera
const INSTR = w(L.espera, 'devagar', { fim: true }), VIRA = w(L.saudade, 'Tô');
digita(INSTR + 0.8, VIRA - 0.1);
escreveApaga(INSTR + 4.6, 'vô?', INSTR + 6.4);
// último refrão: a primeira mensagem dele em letra pequena e com acento. Ela põe um ❤ em "com acento"
msg('vo', VIRA, 'tô com saudade, neta', { reacoes: [{ emoji: '❤', t: w(L.acento, 'acento,') }] });
manda(w(L.acento, 'jeitinho'), 'eu também vô ❤️ te ligo hoje', w(L.tambem, 'hoje,', { fim: true }), lido(w(L.tambem, 'hoje,', { fim: true })));
vo(w(L.perto, 'Hoje'), 'hoje é perto', w(L.tambem, 'não'));
digita(w(L.fim, 'Aqui') + 0.6, P.musica(160.2));

// depois da música (poucos segundos): a risada
const F = FIM_MUSICA;
vo(F + 1.4, 'COMO VOLTA AS LETRA GRANDE', P.musica(161.4));
manda(F + 4.2, 'kkkkkkkkk VÔ', F + 6.0, F + 6.3);
digita(F + 7.0, F + 30);
const FIM_HISTORIA = F + 9.8;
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
  M.tocando(g, t, { x: 60, y: 912, titulo: 'Aqui é o vô', ini: MUS, dur: FIM_MUSICA - MUS, energia: e, alfa: a, barras: 19, logo: M.logoN });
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
  mesa.porLeito(S.biquad(S.ruidoRosa(S.n(duracao), 5), 'lp', 900), 0, (t) => S.dB(-52) * Math.min(1, t / 0.5) * (t < MUS ? 1 : t > FIM_MUSICA ? fr(t, FIM_MUSICA, FIM_MUSICA + 1.5) : 0), () => 0, 0.05, { nome: 'sala em silêncio' });
  for (const e of E) {
    if (e.escrita) {
      let ult = -1, i = 0;
      for (const q of conversa.teclas(e)) {
        if (q.t > duracao) break;
        i++; if (q.tipo === 'apaga' && q.t - ult < 0.07) continue; ult = q.t;
        mesa.por(toque(Math.round(q.t * 100) + i), q.t, { g: (naMusica(q.t) ? -38 : -34) + (hash(i * 3.7 + q.t) - 0.5) * 4, pan: 0.1 });
      }
    }
    if (e.de === roteiro.pov && e.tipo === 'msg') mesa.por(envio(), e.t, { g: naMusica(e.t) ? -28 : -31, nome: 'enviou' });
    if (e.de && e.de !== roteiro.pov && e.tipo === 'msg') mesa.por(chega(), e.t, { g: naMusica(e.t) ? -30 : -24, nome: 'chegou mensagem' });
    for (const r of e.reacoes || []) mesa.por(S.env(S.seno(S.n(0.12), 1500), (s) => Math.min(1, s / 0.003) * Math.exp(-s * 45)), r.t, { g: -34, nome: 'reação' });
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
  const ui = path.join(saida, 'ep07_interface.wav'); gravaWav(ui, mesa);
  const fim = path.join(saida, 'ep07_som.wav'), ms = Math.round(MUS * 1000), D = P.dados.duracao;
  const cadeia = (G) => `[0:a]volume='if(lt(t,${ANTICLIQUE}),t/${ANTICLIQUE},if(gt(t,${(D - SAIDA).toFixed(3)}),max(0,(${D}-t)/${SAIDA}),1))':eval=frame,adelay=${ms}|${ms},apad[m];[m][1:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:${duracao},volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const medir = (G) => { const r = spawnSync(FF, ['-hide_banner', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  fs.writeFileSync(path.join(saida, 'ep07_master.txt'), `ganho da música e da interface: ${G.toFixed(2)} dB\n`);
  return fim;
}
module.exports = { FPS, duracao, preparar, desenhar, audio, roteiro, MUS, FIM_MUSICA, FIM_HISTORIA, conversa, energia }; // conversa e energia: usados só pelo corte vertical (motor/vertical.js)

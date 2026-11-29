// EPISÓDIO 6 do ZappSong · especial da virada · "Pra mim não era" (29/11/2026). Modo A, a música enviada: o Juninho
// manda para o Pedro, amigo da banda, a música que os dois prometeram terminar na virada de 2016. A música É o áudio.
// Quem segura o celular é o Pedro: a gente escuta junto com ele. Na virada ele responde, mas o Juninho já saiu.
// Depois da música, a reviravolta: o Pedro vendeu a guitarra, e quem comprou foi o Juninho.
// História: episodios/ep06/IDEIAS.md. Música: gerada pelo dono no Suno (v6 Pro), 4:03, em duas partes.
// Mapa da música: musicas/ep06/musica.json (70,25 BPM, conferido contra 84, 105 e 140,5; 363 de 363 palavras com tempo,
// 7 delas pela 2ª passada do Whisper).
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
const MUSICA = path.join(RAIZ, 'saida/ep06/musica.wav');
if (!fs.existsSync(MUSICA)) { // a música inteira não vai para o git: é refeita das duas partes do dono
  fs.mkdirSync(path.dirname(MUSICA), { recursive: true });
  const r = spawnSync(path.join(RAIZ, '.venv/bin/python'), [path.join(RAIZ, 'testes/juntar_partes.py'), MUSICA,
    path.join(RAIZ, 'musicas/ep06/parte_01_suno.wav'), path.join(RAIZ, 'musicas/ep06/parte_02_suno.wav')], { encoding: 'utf-8' });
  if (r.status !== 0) throw new Error('juntar_partes: ' + r.stdout + r.stderr);
}
const FPS = 30;
// A música começa quando o Pedro aperta o play do áudio (MUS), como no ep02. A voz entra em 0,16 s: sem subida longa,
// só 50 ms contra o clique (como no ep04). O arquivo do Suno acaba ainda soando (−22 dBFS): sai em 1,5 s.
const MUS = 20.0, ANTICLIQUE = 0.05, SAIDA = 1.5;
const P = carregar(path.join(RAIZ, 'musicas/ep06/musica.json'), MUS);
const w = P.w;
const FIM_MUSICA = P.fim;                         // fim do áudio = fim da música
const INICIO = '23:55';
const dig = (txt, cps = 7) => [...txt].length / cps;

// relógio: a contagem da virada anda com a letra. 23:58 cai sozinho perto do 2º "responder".
const REFRAO_FINAL = 'E o ano tá virando agora', OUTRO = 'Pra mim nunca foi';
const VIRADA = w(REFRAO_FINAL, 'virando');
const F = FIM_MUSICA;
const RELOGIO = [
  { t: w('Daqui a pouco o ano vira', 'Daqui'), hora: '23:59' },
  { t: VIRADA, hora: '00:00' },
  { t: w('Que o ano que vem chegou', 'chegou'), hora: '00:01' },
  { t: w(OUTRO, 'nunca'), hora: '00:02' },
  { t: F - 3.0, hora: '00:03' },
];
const hh = (t) => {
  const ac = RELOGIO.filter((r) => r.t <= t).pop();
  const [h, m] = (ac ? ac.hora : INICIO).split(':').map(Number), tot = h * 60 + m + Math.floor((t - (ac ? ac.t : 0)) / 60);
  return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`;
};

// ------------------------------------------------------------------ roteiro
const roteiro = {
  pov: 'pedro', inicio: INICIO, statusInicial: 'visto por último hoje às 23:41', digitacao: 'humana', campoLinhas: 4,
  pessoas: { pedro: { nome: 'Pedro' }, ju: { nome: 'Juninho 🎸', foto: path.join(__dirname, 'juninho_perfil.jpg') } },
  historico: [
    { tipo: 'data', txt: '8 DE MAR. DE 2025' },
    { de: 'ju', txt: 'vc vendeu a guitarra?', hora: '21:14' },
    { de: 'pedro', txt: 'vendi. não ia usar mais', hora: '21:30', lida: true },
    { de: 'ju', txt: 'então é isso? vai largar a banda', hora: '21:31' },
    { de: 'pedro', txt: 'é só uma banda, ju', hora: '21:33', lida: true },
    { de: 'ju', txt: 'pra mim não era', hora: '21:33' },
    { tipo: 'data', txt: '31 DE DEZ.' },
  ],
  eventos: RELOGIO.map((r) => ({ tipo: 'relogio', ...r })),
};
const E = roteiro.eventos;
const msg = (de, t, txt, extra = {}) => E.push({ tipo: 'msg', id: 'm' + E.length, de, t, txt, hora: hh(t), ...extra });
const digita = (ini, fim) => E.push({ tipo: 'digita', de: 'ju', ini, fim });
const ju = (t, txt, ini) => { digita(ini, t - 0.1); msg('ju', t, txt); };
const rascunho = (escrita) => E.push({ tipo: 'rascunho', t: escrita[escrita.length - 1][0] + 0.01, escrita });
const apagar = (txt) => Math.max(0.25, [...txt].length * 0.05);
const escreveApaga = (t0, txt, t1, cps = 7) => rascunho([[t0, ''], [t0 + dig(txt, cps), txt], [t1, txt], [t1 + apagar(txt), '']]);
const manda = (t0, txt, tEnvio, lida, cps = 7) => msg('pedro', tEnvio, txt, { lida, escrita: [[t0, ''], [Math.min(t0 + dig(txt, cps), tEnvio - 0.1), txt], [tEnvio - 0.05, txt]] });
const status = (t, txt) => E.push({ tipo: 'status', t, txt });
const VOLTA = F + 1.5, LIDA = F + 2.0;   // o Juninho volta depois da música e lê o que ficou com tique cinza

// antes da música (em silêncio): ele fica online, hesita, lembra a promessa e manda o áudio
// o histórico (a briga de 2025) fica sozinho na tela uns 10 s: é a pista do final e precisa ser lido
status(2.0, 'online');
digita(3.4, 5.4);
ju(11.0, 'lembra da virada de 2016? a gente prometeu terminar a nossa música', 7.2);
ju(16.7, 'terminei.', 15.0);
const AUDIO = 18.3;
// o ❤ do Pedro no áudio cai em "Feliz ano novo, irmão": a música diz o que ele acabou de mandar
E.push({ tipo: 'audio', id: 'musica', de: 'ju', t: AUDIO, toca: MUS, dur: P.dados.duracao, hora: hh(AUDIO), semente: 6,
  reacoes: [{ emoji: '❤', t: w('Feliz ano novo, irmão, onde você estiver', 'irmão') }] });

// 1º verso: as lembranças viram reação no campo do Pedro (escreve e apaga)
const L1 = 'Lembra da garagem do seu pai, do ventilador quebrado', L2 = 'Duas guitarras velhas e um caderno cheio de "um dia"';
escreveApaga(w(L1, 'ventilador'), 'kkkkk o ventilador', w(L2, 'caderno', { fim: true }));
const JUROU = 'E jurou que terminava antes do ano virar';
escreveApaga(w(JUROU, 'jurou'), 'faz tanto tempo', w('Na laje da sua mãe, o céu estourando de cor', 'laje'));
const GRAVA = 'Você disse "ano que vem a gente grava"';
escreveApaga(w(GRAVA, 'disse'), 'lembro', w('E o ano veio, veio outro, e mais outro depois', 'outro'));
const PAROU = 'E a nossa música parou no meio do refrão';
digita(w(PAROU, 'parou'), w(PAROU, 'refrão', { fim: true }));                 // o Juninho espera e quase escreve
// 1º refrão
const BANDA = 'Pra mim não era só uma banda', PALCO = 'Era você do meu lado num palco que não existiu';
escreveApaga(w(BANDA, 'banda', { fim: true }), 'eu sei que não era', w(PALCO, 'existiu', { fim: true }));
const UNICO = 'Era o único lugar onde eu nunca fui sozinho';
digita(w(UNICO, 'único'), w(UNICO, 'sozinho', { fim: true }));
const CANTO = 'Mas toda vez que eu canto o refrão', VOZ = 'Ainda falta a sua voz pra responder';
escreveApaga(w(CANTO, 'Mas'), 'eu ainda sei a letra', w(VOZ, 'responder', { fim: true }));

// 2º verso: o que o Pedro falou, os dois anos e a pista
const FALOU = 'Você falou "é só uma banda", e eu fingi que entendi';
escreveApaga(w(FALOU, 'falou'), 'desculpa por aquilo', w(FALOU, 'entendi', { fim: true }));
const EAI = 'Dois anos sem um "e aí", sem um "parabéns" sequer';
escreveApaga(w(EAI, 'e'), 'e aí', w(EAI, 'sequer', { fim: true }));
const DURO = 'Eu sei que eu também fui duro, eu sei que eu também sumi', ORGULHO = 'Orgulho é um instrumento que eu toco bem demais';
escreveApaga(w(DURO, 'duro'), 'a culpa foi minha', w(ORGULHO, 'demais', { fim: true }) - 0.6);    // o orgulho apaga
const GUARDEI = 'Guardei uma coisa sua que você deixou pra trás', AQUI = 'Tá aqui do meu lado enquanto eu canto pra você';
digita(w(GUARDEI, 'Guardei'), w(GUARDEI, 'trás', { fim: true }));             // a pista: ele começa a contar e para
escreveApaga(w(AQUI, 'Tá'), 'guardou o quê?', w(AQUI, 'você', { fim: true }));

// 2º refrão
digita(w(PALCO, 'Era', { vez: 2 }), w(PALCO, 'existiu', { vez: 2, fim: true }));
escreveApaga(w(UNICO, 'Era', { vez: 2 }), 'nem eu', w(UNICO, 'sozinho', { vez: 2, fim: true }));
const JEITO = 'Do jeito que deu, sem você';
digita(w(JEITO, 'Do', { vez: 2 }), w(JEITO, 'você', { vez: 2, fim: true }));
escreveApaga(w(VOZ, 'Ainda', { vez: 2 }), 'eu respondo', w(VOZ, 'responder', { vez: 2, fim: true }) + 0.8);

// ponte: 23:59. Ele vê o mesmo céu; em "Me responde antes da virada" escreve, e o Juninho sai do online
const LAJE = 'Eu tô na mesma laje, com o celular na mão', RESP = 'Me responde antes da virada';
escreveApaga(w(LAJE, 'Eu'), 'tô vendo o mesmo céu', w(LAJE, 'mão', { fim: true }) + 0.6);
const SAIU = w(RESP, 'virada', { fim: true });
status(SAIU, `visto por último hoje às ${hh(SAIU)}`);
// último refrão: o relógio vira 00:00 em "virando", e ele manda no "agora". O dia muda na conversa (o separador de data
// que o app já tem) e a mensagem fica sem ler
const ENVIO = w(REFRAO_FINAL, 'agora', { fim: true });
E.push({ tipo: 'data', t: ENVIO - 0.02, txt: '1 DE JAN.' });
status(VIRADA, 'visto por último ontem às 23:59');
manda(w(RESP, 'Me') + 0.3, 'feliz ano novo, irmão. desculpa', ENVIO, LIDA);
const CHEGOU = 'Que o ano que vem chegou';
manda(w('Então canta comigo o refrão', 'refrão'), 'ju?', w(CHEGOU, 'chegou', { fim: true }), LIDA);
// a saída: a frase do histórico, agora do lado dele. Ele escreve e o orgulho apaga de novo
escreveApaga(w('Pra mim não era', 'Pra'), 'pra mim também não era', w(OUTRO, 'mim', { fim: true }));

// o fim do áudio e depois, em silêncio: os tiques cinzas, 00:03, ele volta e lê tudo
status(VOLTA, 'online');
ju(F + 5.0, 'achei que vc não ia responder', F + 2.8);
manda(F + 8.0, 'a música ficou linda, ju', F + 11.6, F + 11.9);
escreveApaga(F + 12.4, 'eu vendi a minha guitarra', F + 16.8);
manda(F + 18.4, 'só que eu não tenho mais guitarra', F + 22.9, F + 23.1, 8);
ju(F + 25.1, 'eu sei.', F + 23.6);
ju(F + 28.1, 'quem comprou fui eu.', F + 26.4);
ju(F + 33.1, 'tá aqui. o refrão ainda é seu', F + 30.4);
// o vídeo acaba com o Pedro escrevendo, sem mandar ("ela" é a guitarra)
const ULT = 'afina ela que eu tô chegando', T_ULT = F + 36.5;
const FIM_HISTORIA = T_ULT + dig(ULT) + 1.6;
const duracao = Math.round((FIM_HISTORIA + 7.2) * 10) / 10;   // 7,2 s de tela final
rascunho([[T_ULT, ''], [T_ULT + dig(ULT), ULT], [duracao + 5, ULT]]);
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
  M.tocando(g, t, { x: 60, y: 912, titulo: 'Pra mim não era', ini: MUS, dur: FIM_MUSICA - MUS, energia: e, alfa: a, barras: 19, logo: M.logoN });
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
        if (q.t > duracao) break;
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
// master como nos outros: ganho fixo + limitador a 192 kHz, alvo −14 LUFS e teto −2 dBFS
function audio(saida) {
  const mesa = new S.Mesa(duracao);
  sonsInterface(mesa); mesa.sala(0.5, 0.4, 0.2);
  const ui = path.join(saida, 'ep06_interface.wav'); gravaWav(ui, mesa);
  const fim = path.join(saida, 'ep06_som.wav'), ms = Math.round(MUS * 1000), D = P.dados.duracao;
  const cadeia = (G) => `[0:a]volume='if(lt(t,${ANTICLIQUE}),t/${ANTICLIQUE},if(gt(t,${(D - SAIDA).toFixed(3)}),max(0,(${D}-t)/${SAIDA}),1))':eval=frame,adelay=${ms}|${ms},apad[m];[m][1:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:${duracao},volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const medir = (G) => { const r = spawnSync(FF, ['-hide_banner', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  fs.writeFileSync(path.join(saida, 'ep06_master.txt'), `ganho da música e da interface: ${G.toFixed(2)} dB\n`);
  return fim;
}
module.exports = { FPS, duracao, preparar, desenhar, audio, roteiro, MUS, FIM_MUSICA, FIM_HISTORIA, conversa, energia }; // conversa e energia: usados só pelo corte vertical (motor/vertical.js)

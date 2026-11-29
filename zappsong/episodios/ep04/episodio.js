// EPISÓDIO 4 do ZappSong · "O guarda-chuva tá comigo" (27/11/2026). Modo B, o rascunho: a música é o que a Carol pensa
// depois do primeiro encontro, e a tela mostra o que ela manda. O que a letra diz que ela escreve, ela escreve na palavra
// cantada. No "um, dois, três" os dois mandam "chegou bem?" no mesmo segundo. História: episodios/ep04/IDEIAS.md.
// Música: gerada pelo dono no Suno (v6 Pro), 2:34, em duas partes juntadas por testes/juntar_partes.py.
// Mapa da música: musicas/ep04/musica.json (106 BPM; 339 de 340 palavras com tempo, 7 delas numa 2ª passada do Whisper).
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
const MUSICA = path.join(RAIZ, 'saida/ep04/musica.wav');
if (!fs.existsSync(MUSICA)) { // a música inteira não vai para o git: é refeita das duas partes do dono
  fs.mkdirSync(path.dirname(MUSICA), { recursive: true });
  const r = spawnSync(path.join(RAIZ, '.venv/bin/python'), [path.join(RAIZ, 'testes/juntar_partes.py'), MUSICA,
    path.join(RAIZ, 'musicas/ep04/parte_01_suno.wav'), path.join(RAIZ, 'musicas/ep04/parte_02_suno.wav')], { encoding: 'utf-8' });
  if (r.status !== 0) throw new Error('juntar_partes: ' + r.stdout + r.stderr);
}
const FPS = 30;
// A música nasce quando ela apaga o primeiro "chegou bem?". O arquivo do Suno começa no primeiro tempo, com a voz em
// 0,7 s: a subida de 1,2 s do ep01 e do ep03 comeria a primeira palavra. Aqui só um anti-estalo de 50 ms.
const MUS = 7.9, FADE = 0.05;
const P = carregar(path.join(RAIZ, 'musicas/ep04/musica.json'), MUS);
const w = P.w;
const FIM_MUSICA = P.fim;
const INICIO = '18:52';

// relógio: "foram quarenta segundos" vira o minuto. A hora das mensagens usa a mesma conta do relógio da tela.
const RELOGIO = [{ t: w('Eu esperei, foram quarenta segundos', 'segundos'), hora: '18:54' }];
const hh = (t) => {
  const ac = RELOGIO.filter((r) => r.t <= t).pop();
  const [h, m] = (ac ? ac.hora : INICIO).split(':').map(Number), tot = h * 60 + m + Math.floor((t - (ac ? ac.t : 0)) / 60);
  return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`;
};
const dig = (txt, cps = 7) => [...txt].length / cps;

// ------------------------------------------------------------------ roteiro
const roteiro = {
  pov: 'carol', inicio: INICIO, statusInicial: 'visto por último hoje às 18:47', digitacao: 'humana', campoLinhas: 4,
  pessoas: { carol: { nome: 'Carol' }, gabriel: { nome: 'Gabriel', foto: path.join(__dirname, 'gabriel_perfil.jpg') } },
  historico: [
    { tipo: 'data', txt: 'HOJE' },
    { de: 'gabriel', txt: 'tô na mesa do fundo', hora: '15:40' },
    { de: 'gabriel', txt: 'trouxe guarda-chuva. vai cair um temporal', hora: '15:41' },
    { de: 'carol', txt: 'exagerado', hora: '15:43', lida: true },
    { de: 'carol', txt: 'tô chegando', hora: '15:44', lida: true },
  ],
  eventos: RELOGIO.map((r) => ({ tipo: 'relogio', ...r })),
};
const E = roteiro.eventos;
const msg = (de, t, txt, extra = {}) => E.push({ tipo: 'msg', id: 'm' + E.length, de, t, txt, hora: hh(t), ...extra });
const digita = (ini, fim) => E.push({ tipo: 'digita', de: 'gabriel', ini, fim });
const gabriel = (t, txt, ini) => { digita(ini, t - 0.1); msg('gabriel', t, txt); };
const rascunho = (escrita) => E.push({ tipo: 'rascunho', t: escrita[escrita.length - 1][0] + 0.01, escrita });
const apagar = (txt) => Math.max(0.25, [...txt].length * 0.05);
const escreveApaga = (t0, txt, t1, cps = 7) => rascunho([[t0, ''], [t0 + dig(txt, cps), txt], [t1, txt], [t1 + apagar(txt), '']]);
const manda = (t0, txt, tEnvio, lida, cps = 7) => msg('carol', tEnvio, txt, { lida, escrita: [[t0, ''], [Math.min(t0 + dig(txt, cps), tEnvio - 0.1), txt], [tEnvio - 0.05, txt]] });
const status = (t, txt) => E.push({ tipo: 'status', t, txt });

// linhas da letra usadas mais de uma vez
const L = {
  pc1: 'Escrevo "adorei hoje", acho demais', pc2: 'Troco por "foi legal", parece que tanto faz',
  pc3: 'Boto um "kkk" no fim pra disfarçar', pc4: 'E apago tudo antes de mandar',
  gc: 'O guarda-chuva tá comigo', buscar: 'Pode vir buscar quando quiser', naoVou: 'Não vou dizer que adorei hoje',
  rindo: 'Nem que eu tô rindo à toa, se quer saber', porta: 'Encostado aqui na porta',
  so: 'É só um guarda-chuva, eu sei', desculpa: 'Mas é a desculpa pra você voltar',
};

// antes da música (em silêncio): ele fica online; ela escreve "chegou bem?" e apaga. A música nasce no apagar.
status(1.2, 'online');
escreveApaga(2.6, 'chegou bem?', MUS - apagar('chegou bem?') - 0.05);

// 1º verso: ela ri sozinha; ele some na esquina (fica offline); ela quase agradece o guarda-chuva
escreveApaga(w('"Leva ele, eu moro perto, vou correndo"', 'Leva'), 'tô rindo sozinha aqui', w('Eu fiquei parada no portão feito boba', 'boba', { fim: true }));
status(w('Vendo você virar a esquina se molhando inteiro', 'esquina'), `visto por último hoje às ${hh(w('Vendo você virar a esquina se molhando inteiro', 'esquina'))}`);
escreveApaga(w('Tirei o tênis molhado e sentei no chão', 'sentei'), 'obrigada pelo guarda-chuva', w('E esse minuto aqui, olhando a tela, não passou', 'aqui'));
// pré-refrão: tudo o que a letra diz que ela escreve, na palavra cantada
rascunho([
  [w(L.pc1, 'Escrevo'), ''], [w(L.pc1, 'hoje'), 'adorei hoje'],
  [w(L.pc2, 'Troco'), 'adorei hoje'], [w(L.pc2, 'legal', { fim: true }), 'foi legal'],
  [w(L.pc3, 'kkk'), 'foi legal'], [w(L.pc3, 'kkk', { fim: true }), 'foi legal kkk'],
  [w(L.pc4, 'apago'), 'foi legal kkk'], [w(L.pc4, 'tudo', { fim: true }), ''],
]);
// 1º refrão: ela escreve a frase do título, completa, desfaz e apaga em "a desculpa pra você voltar" (óbvio demais)
rascunho([
  [w(L.gc, 'O'), ''], [w(L.gc, 'comigo', { fim: true }), 'o guarda-chuva tá comigo'],
  [w(L.buscar, 'Pode'), 'o guarda-chuva tá comigo'], [w(L.buscar, 'quiser', { fim: true }), 'o guarda-chuva tá comigo, se quiser buscar'],
  [w(L.rindo, 'Nem'), 'o guarda-chuva tá comigo, se quiser buscar'], [w(L.rindo, 'saber', { fim: true }), 'o guarda-chuva tá comigo'],
  [w(L.desculpa, 'desculpa'), 'o guarda-chuva tá comigo'], [w(L.desculpa, 'voltar', { fim: true }), ''],
]);

// 2º verso: ele volta a ficar online; o "digitando…" dele aparece e some junto com a letra
status(w('Você tá online, eu tô vendo daqui', 'online'), 'online');
digita(w('"Digitando", parou, voltou de novo', 'Digitando'), w('"Digitando", parou, voltou de novo', 'parou'));
digita(w('"Digitando", parou, voltou de novo', 'voltou'), w('"Digitando", parou, voltou de novo', 'novo', { fim: true }));
digita(w('Será que você também escreve e apaga', 'escreve'), w('Será que você também escreve e apaga', 'apaga', { fim: true }));
// "Um, dois, três": ela já escreveu "chegou bem?" e segura; ele começa a escrever no "dois"; no "três" os dois mandam
const tres = w('Um, dois, três', 'três');
manda(w('Mas a regra nunca andou na chuva com você', 'você', { fim: true }), 'chegou bem?', tres, tres + 0.5);
gabriel(tres + 0.12, 'chegou bem?', w('Um, dois, três', 'dois'));

// 2º refrão: os dois riem; ela tenta "adorei hoje" de novo e apaga
gabriel(w(L.gc, 'chuva', { vez: 3 }), 'kkkkkkkk', tres + 0.6);
manda(w(L.buscar, 'Pode', { vez: 2 }), 'kkkkkkk', w(L.buscar, 'quiser', { vez: 2, fim: true }), w(L.buscar, 'quiser', { vez: 2, fim: true }) + 0.4);
escreveApaga(w(L.naoVou, 'Não', { vez: 2 }), 'adorei hoje', w(L.rindo, 'saber', { vez: 2, fim: true }));
// ponte: a graça do "chegou bem?" de quem deixou ela na porta
gabriel(w('A gente mandou junto, no mesmo segundo', 'A'), 'responde vc primeiro 😂', w(L.desculpa, 'desculpa', { vez: 2 }));
const porta = w('Você me deixou na porta e pergunta se eu cheguei', 'porta', { fim: true });
manda(w('A gente mandou junto, no mesmo segundo', 'segundo', { fim: true }), 'vc me deixou NA PORTA', porta + 0.2, porta + 0.8, 12);
gabriel(w('Ninguém queria saber se o outro chegou', 'chegou', { fim: true }), 'cheguei, aliás. ensopado', w('Você me deixou na porta e pergunta se eu cheguei', 'cheguei', { fim: true }));
digita(w('A gente só queria um motivo, eu sei', 'motivo'), w('A gente só queria um motivo, eu sei', 'sei', { fim: true }));

// último refrão: agora ela manda o que apagou no começo, e depois a frase do título
const disse = w('Agora eu disse que adorei hoje', 'hoje', { fim: true });
manda(w('Vem buscar amanhã, se quiser', 'Vem'), 'adorei hoje', disse, disse + 0.6);
digita(w('E o resto é com você, seja o que vier', 'E'), w('E o resto é com você, seja o que vier', 'vier'));
const gc6 = w(L.gc, 'comigo', { vez: 6, fim: true });
manda(w('E o resto é com você, seja o que vier', 'seja'), 'o guarda-chuva tá comigo', gc6 + 0.1, gc6 + 0.7, 9);
gabriel(w('Não precisa trazer outro', 'Não'), 'adorei tb 😊', w('E se amanhã chover de novo', 'chover'));
// "Vem buscar": ele pergunta se busca amanhã; no instrumental do fim ela escreve "SIM", apaga e manda "pode ser"
const vem = w('Vem buscar', 'buscar', { fim: true });
gabriel(vem + 0.1, 'amanhã eu busco?', w(L.gc, 'guarda', { vez: 7 }));
escreveApaga(vem + 2.2, 'SIM', vem + 3.4, 5);
manda(vem + 4.0, 'pode ser', vem + 5.6, vem + 6.0);

// depois da música, em silêncio: o "não leva." é o último refrão ("Não precisa trazer outro / A gente divide")
const F = FIM_MUSICA;
gabriel(F + 3.0, '19h. se chover eu levo outro guarda-chuva', F + 0.6);
manda(F + 7.2, 'não leva.', F + 9.0, F + 9.4);
digita(F + 10.2, F + 16.5);
const FIM_HISTORIA = F + 14.0;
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
  M.tocando(g, t, { x: 60, y: 912, titulo: 'O guarda-chuva tá comigo', ini: MUS, dur: FIM_MUSICA - MUS, energia: e, alfa: a, barras: 19, logo: M.logoN, largura: 450 });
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
  const ui = path.join(saida, 'ep04_interface.wav'); gravaWav(ui, mesa);
  const fim = path.join(saida, 'ep04_som.wav'), ms = Math.round(MUS * 1000);
  const cadeia = (G) => `[0:a]volume='if(lt(t,${FADE}),t/${FADE},1)':eval=frame,adelay=${ms}|${ms},apad[m];[m][1:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:${duracao},volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${Math.pow(10, -2 / 20).toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const medir = (G) => { const r = spawnSync(FF, ['-hide_banner', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G) + ',ebur128', '-f', 'null', '-'], { encoding: 'utf-8' }); return parseFloat(r.stderr.match(/I:\s+(-?[\d.]+) LUFS/g).pop().match(/-?[\d.]+/)[0]); };
  let G = -14 - medir(0);
  for (let k = 0; k < 3; k++) { const d = -14 - medir(G); if (Math.abs(d) < 0.1) break; G += d; }
  const r = spawnSync(FF, ['-y', '-v', 'error', '-i', MUSICA, '-i', ui, '-filter_complex', cadeia(G), '-c:a', 'pcm_s16le', fim]);
  if (r.status !== 0) throw new Error(String(r.stderr));
  fs.writeFileSync(path.join(saida, 'ep04_master.txt'), `ganho da música e da interface: ${G.toFixed(2)} dB\n`);
  return fim;
}
module.exports = { FPS, duracao, preparar, desenhar, audio, roteiro, MUS, FIM_MUSICA, FIM_HISTORIA, conversa, energia }; // conversa e energia: usados só pelo corte vertical (motor/vertical.js)

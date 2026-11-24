// Renderiza um episódio: som + imagem -> mp4.
//   node motor/render.js <episodio> [--versao v1] [--quadros 3.2,10.5] [--escala 0.5] [--so-som]
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const { montarTempo } = require('./tempo');
const som = require('./som');
const D = require('./desenho');

const RAIZ = path.join(__dirname, '..');
const FF = path.join(RAIZ, '.tools/bin/ffmpeg');
GlobalFonts.registerFromPath(path.join(RAIZ, 'assets/fontes/ArchivoBlack-Regular.ttf'), 'Archivo');
const FONTE_LEGENDA = '/usr/share/fonts/google-noto-vf/NotoSans[wght].ttf';
if (fs.existsSync(FONTE_LEGENDA)) GlobalFonts.registerFromPath(FONTE_LEGENDA, 'Legenda');

const args = process.argv.slice(2);
const ep = args[0];
const opt = (k, d) => { const i = args.indexOf('--' + k); return i < 0 ? d : (args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true); };
const versao = opt('versao', 'v1');
const escala = parseFloat(opt('escala', '1'));
const quadros = opt('quadros', null);

const pastaEp = path.join(RAIZ, 'episodios', ep);
const E = require(path.join(pastaEp, 'episodio.js'));
const tempos = JSON.parse(fs.readFileSync(path.join(pastaEp, 'narracao/tempos.json'), 'utf8'));
const T = montarTempo(E.blocos, tempos);
const saidaDir = path.join(RAIZ, 'saida', ep);
fs.mkdirSync(saidaDir, { recursive: true });
const DUR = T.total;

// ---------------------------------------------------------------- legendas (só a narração)
// A fala de personagem já está escrita na cena; a legenda não a repete nem a antecipa.
// Cada legenda entra com a voz e sai 0,4 s depois dela (no mínimo 1,2 s na tela).
const textos = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(pastaEp, 'falas.json'), 'utf8')).map((f) => [f.id, f.texto]));
const LEG = (E.legendas || E.srt) ? Object.entries(T.falas).map(([id, f]) => ({ id, ini: f.ini - 0.05, fim: Math.max(f.fim + 0.4, f.ini + 1.2), txt: textos[id] })) : [];
function legenda(g, t) {
  if (!E.legendas) return; // E.srt sozinho: só o arquivo .srt, nada queimado na imagem
  const l = LEG.find((x) => t >= x.ini && t < x.fim);
  if (!l) return;
  const a = Math.min(1, (t - l.ini) / 0.08, (l.fim - t) / 0.12);
  g.save(); g.globalAlpha = a;
  g.font = '600 46px Legenda, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = g.measureText(l.txt).width, x = 960, y = 1000;
  g.fillStyle = 'rgba(12,10,20,0.72)';
  const r = 14, bx = x - w / 2 - 26, by = y - 36, bw = w + 52, bh = 72;
  g.beginPath(); g.moveTo(bx + r, by); g.arcTo(bx + bw, by, bx + bw, by + bh, r); g.arcTo(bx + bw, by + bh, bx, by + bh, r);
  g.arcTo(bx, by + bh, bx, by, r); g.arcTo(bx, by, bx + bw, by, r); g.fill();
  g.fillStyle = '#fbf8f1'; g.fillText(l.txt, x, y + 2);
  g.restore();
}
function srt() {
  const tc = (s) => { const ms = Math.round(s * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
  return LEG.map((l, i) => `${i + 1}\n${tc(Math.max(0, l.ini))} --> ${tc(l.fim)}\n${l.txt}\n`).join('\n');
}

function lerVoz() {
  const wav = fs.readFileSync(path.join(pastaEp, 'narracao', tempos.arquivo));
  // procura o bloco "data" (PCM 16 bits mono 48 kHz, gerado por motor/voz.py)
  let p = 12;
  while (p < wav.length) {
    const id = wav.toString('ascii', p, p + 4), tam = wav.readUInt32LE(p + 4);
    if (id === 'data') {
      const x = new Float32Array(tam / 2);
      for (let i = 0; i < x.length; i++) x[i] = wav.readInt16LE(p + 8 + i * 2) / 32768;
      return x;
    }
    p += 8 + tam;
  }
  throw new Error('wav sem dados');
}

// Tratamento da voz do narrador (v6.1). Só equalização leve: tira um pouco do "abafado" (250 Hz), dá presença
// na faixa em que a voz é entendida no celular (3 kHz) e um pouco de ar; um de-esser suave segura os "s".
// Não muda o timbre nem o jeito de falar (nada de pitch, reverb ou redutor de ruído: o app do dono já cortou o ruído).
// Os filtros quase não atrasam o som (< 1 ms), então os tempos das palavras continuam valendo.
const VOZ_EQ = 'highpass=f=80:p=2,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3000:t=q:w=0.9:g=2,highshelf=f=8500:g=1,deesser=i=0.15:m=0.5:f=0.5';
function tratarVoz(x) {
  const af = E.vozEQ ?? VOZ_EQ;
  if (!af) return x;
  const tmp = path.join(saidaDir, '_voz.f32');
  fs.writeFileSync(tmp, Buffer.from(x.buffer, x.byteOffset, x.byteLength));
  const out = require('child_process').execFileSync(FF, ['-v', 'error', '-f', 'f32le', '-ar', '48000', '-ac', '1', '-i', tmp, '-af', af, '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  fs.unlinkSync(tmp);
  const y = new Float32Array(out.buffer, out.byteOffset, out.byteLength / 4);
  return y.length >= x.length ? y.slice(0, x.length) : Float32Array.from({ length: x.length }, (_, i) => y[i] || 0);
}

function renderSom() {
  const mesa = new som.Mesa(DUR + 0.3);
  // PARTE=voz ou PARTE=efeitos (com GANHO=<dB do master completo>): grava só uma parte, para medir cada efeito contra a voz
  const PARTE = process.env.PARTE || '';
  if (PARTE !== 'voz') E.som(mesa, T, som);
  // voz: cada fala recortada da gravação e posta no seu bloco
  const vc = E.vozComp || { limiar: -26, razao: 2.5 }; // ep01: -26 dB, 2,5:1 (gravação de celular); ep02 usa mais leve
  const voz = som.comprimir(tratarVoz(lerVoz()), vc.limiar, vc.razao, vc.ataque ?? 8, vc.soltura ?? 120);
  for (const [id, f] of Object.entries(process.env.SEM_VOZ || PARTE === 'efeitos' ? {} : T.falas)) { // SEM_VOZ=1: só para conferir a sincronia dos efeitos (os tempos não mudam)
    const a = Math.round(f.srcIni * som.SR), b = Math.round(f.srcFim * som.SR);
    const trecho = voz.slice(a, b);
    const bordas = Math.round(0.012 * som.SR); // evita estalo nas emendas
    for (let i = 0; i < bordas; i++) { trecho[i] *= i / bordas; trecho[trecho.length - 1 - i] *= i / bordas; }
    mesa.por(trecho, f.ini, { g: E.ganhoVoz ?? 0, pan: 0, envio: E.envioVoz ?? 0.03, nome: `voz ${id}`, origem: 'narrador (fora de quadro)', funcao: 'narração' });
  }
  mesa.sala(0.74, 0.4, 0.45);
  const bruto = path.join(saidaDir, '_mix.f32');
  const inter = Buffer.alloc(mesa.len * 8);
  for (let i = 0; i < mesa.len; i++) { inter.writeFloatLE(mesa.L[i], i * 8); inter.writeFloatLE(mesa.R[i], i * 8 + 4); }
  fs.writeFileSync(bruto, inter);
  // MASTER (v6.1). Antes: limitador a -6 dBFS + loudnorm "linear". Como o pico subiria acima do teto, o loudnorm
  // trocava sozinho para o modo DINÂMICO (um controle automático de volume que "respira" nas pausas da voz).
  // Agora: ganho fixo até -14 LUFS e um limitador com antecipação só nos picos (teto -1,8 dBFS). Sem pumping.
  const ent = ['-f', 'f32le', '-ar', '48000', '-ac', '2', '-i', bruto];
  const medir = (af) => {
    const r = require('child_process').spawnSync(FF, ['-hide_banner', ...ent, '-af', af + ',loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']).stderr.toString();
    return JSON.parse(r.slice(r.lastIndexOf('{'), r.lastIndexOf('}') + 1));
  };
  const teto = Math.pow(10, (E.tetoMaster ?? -2.0) / 20), alvo = E.alvoLUFS ?? -14;
  const pre = E.master ? E.master + ',' : '';
  // o limitador trabalha a 192 kHz: assim ele também segura os picos "entre amostras" que o AAC faz aparecer
  const cadeia = (G) => `${pre}volume=${G.toFixed(2)}dB,aresample=192000,alimiter=limit=${teto.toFixed(4)}:attack=4:release=90:level=false:asc=1,aresample=48000`;
  const j = medir(pre + 'anull');
  let G = alvo - parseFloat(j.input_i);
  if (process.env.GANHO) G = parseFloat(process.env.GANHO);
  else for (let k = 0; k < 3; k++) { const m = medir(cadeia(G)); const d = alvo - parseFloat(m.input_i); if (Math.abs(d) < 0.1) break; G += d; }
  // quanto o limitador trabalhou: fração do tempo (blocos de 10 ms) com pico acima do teto
  let ativos = 0, blocos = 0, maxRed = 0; const fortes = []; const gl = Math.pow(10, G / 20), bl = 480;
  for (let i = 0; i + bl <= mesa.len; i += bl) { let pk = 0; for (let k = i; k < i + bl; k++) pk = Math.max(pk, Math.abs(mesa.L[k]), Math.abs(mesa.R[k])); pk *= gl; blocos++; if (pk > teto) { ativos++; const r = 20 * Math.log10(pk / teto); maxRed = Math.max(maxRed, r); if (r > 3) fortes.push([i / 48000, r]); } }
  // eventos que mais "batem" no limitador (para baixar o ganho deles na mixagem, em vez de esmagar)
  const perto = (tt) => mesa.log.filter((e) => e.nome && !e.nome.startsWith('voz') && Math.abs(e.t - tt) < 0.35).map((e) => e.nome).slice(0, 2).join(' + ');
  const grupos = []; for (const [tt, r] of fortes) { const u = grupos[grupos.length - 1]; if (u && tt - u.t < 0.5) u.r = Math.max(u.r, r); else grupos.push({ t: tt, r }); }
  j.fortes = grupos.sort((a, b) => b.r - a.r).slice(0, 12).map((x) => `${x.t.toFixed(2)} s −${x.r.toFixed(1)} dB ${perto(x.t)}`);
  j.limitador = `ganho ${G.toFixed(1)} dB; limitador ativo em ${(100 * ativos / blocos).toFixed(1)}% do tempo; redução máxima ${maxRed.toFixed(1)} dB`;
  const wav = path.join(saidaDir, `${ep}_${versao}${PARTE ? '_' + PARTE : ''}.wav`);
  execFileSync(FF, ['-y', '-v', 'error', ...ent, '-af', cadeia(G) + ',aresample=48000', '-c:a', 'pcm_s16le', wav]);
  fs.unlinkSync(bruto);
  // planilha de som
  const linhas = ['| instante | som | origem na cena | distância | duração | função |', '|---|---|---|---|---|---|'];
  for (const e of mesa.log.sort((a, b) => a.t - b.t)) {
    const d = e.dist < 0.15 ? 'colado' : e.dist < 0.45 ? 'perto' : e.dist < 0.75 ? 'médio' : 'longe';
    linhas.push(`| ${e.t.toFixed(2)} s | ${e.nome} | ${e.origem} | ${d} | ${e.dur.toFixed(2)} s | ${e.funcao} |`);
  }
  fs.writeFileSync(path.join(saidaDir, `planilha_som_${versao}.md`), linhas.join('\n') + '\n');
  fs.writeFileSync(path.join(saidaDir, `eventos_${versao}.json`), JSON.stringify(mesa.log.filter((e) => e.nome)));
  if (E.contatos) fs.writeFileSync(path.join(saidaDir, `contatos_${versao}.json`), JSON.stringify(E.contatos(T)));
  return { wav, med: j };
}

function quadro(g, t, W, H) {
  D.ferv.passo = Math.floor(t * 12);
  g.save();
  g.scale(W / 1920, H / 1080);
  E.desenhar(g, t, T, D);
  legenda(g, t);
  g.restore();
}

async function renderVideo(wav) {
  const W = Math.round(1920 * escala / 2) * 2, H = Math.round(1080 * escala / 2) * 2, FPS = E.FPS || 24;
  const c = createCanvas(W, H), g = c.getContext('2d');
  const mp4 = path.join(saidaDir, `${ep}_${versao}.mp4`);
  const ff = spawn(FF, ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-',
    '-i', wav, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-tune', 'animation',
    '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  const total = Math.ceil(DUR * FPS);
  for (let f = 0; f < total; f++) {
    quadro(g, f / FPS, W, H);
    const buf = Buffer.from(g.getImageData(0, 0, W, H).data.buffer);
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (f % 48 === 0) process.stdout.write(`\r  quadro ${f}/${total}`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  process.stdout.write('\n');
  return mp4;
}

(async () => {
  console.log(`episódio ${ep} · ${DUR.toFixed(2)} s · versão ${versao}`);
  if (quadros) {
    const W = Math.round(1920 * escala), H = Math.round(1080 * escala);
    const c = createCanvas(W, H), g = c.getContext('2d');
    for (const s of String(quadros).split(',')) {
      const t = parseFloat(s);
      quadro(g, t, W, H);
      const f = path.join(saidaDir, `quadro_${versao}_${t.toFixed(2)}.png`);
      fs.writeFileSync(f, c.toBuffer('image/png'));
      console.log(f);
    }
    return;
  }
  const { wav, med } = renderSom();
  if (med) console.log(`mixagem crua: ${med.input_i} LUFS, pico ${med.input_tp} dBTP, LRA ${med.input_lra} · master: ${med.limitador}`);
  if (med && med.fortes.length) console.log('  picos que o limitador mais segurou:\n   ' + med.fortes.join('\n   '));
  if (LEG.length) fs.writeFileSync(path.join(saidaDir, `${ep}_${versao}.srt`), srt());
  console.log('som:', wav);
  if (opt('so-som', false)) return;
  console.log('vídeo:', await renderVideo(wav));
  if (E.relatorio) { const r = E.relatorio(); fs.writeFileSync(path.join(saidaDir, `relatorio_${versao}.txt`), r + '\n'); console.log(r); }
})();

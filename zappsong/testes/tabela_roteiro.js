// TABELA DO ROTEIRO: o que acontece na tela e em que palavra da música, tirado do próprio episodio.js (24/11/2026).
//   node testes/tabela_roteiro.js <episodio> <musica.json>
// Sai em Markdown. Serve para o dono conferir a sincronia e para revisar sem abrir o código.
const path = require('path');
const [ep, mapa] = process.argv.slice(2);
if (!ep || !mapa) { console.log('uso: node testes/tabela_roteiro.js <episodio> <musica.json>'); process.exit(2); }
const E = require(path.join(__dirname, '..', 'episodios', ep, 'episodio.js'));
const P = require('../motor/partitura').carregar(mapa, E.MUS);
const L = P.dados.letra, r = E.roteiro, nome = (id) => r.pessoas[id].nome, outro = Object.keys(r.pessoas).find((k) => k !== r.pov);
const mm = (t) => { const s = Math.max(0, t); return `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`; };
const primeira = Math.min(...L.filter((l) => l.ini !== null).map((l) => l.ini));
const canta = (t) => {
  if (t < E.MUS) return '(antes da música)';
  if (t > E.FIM_MUSICA) return '(silêncio depois da música)';
  const s = t - E.MUS; let best = null;
  for (const l of L) for (const p of l.palavras) if (p.ini !== undefined && Math.abs(p.ini - s) < 0.35 && (!best || Math.abs(p.ini - s) < best.d)) best = { d: Math.abs(p.ini - s), txt: `"${p.p.replace(/["?,]/g, '')}" em ${l.linha}` };
  if (best) return best.txt;
  const l = L.filter((x) => x.ini !== null && x.ini <= s).pop();
  return l && s - l.fim < 1.5 ? 'durante ' + l.linha : s < primeira ? 'introdução' : 'instrumental';
};
const ev = [];
for (const e of r.eventos) {
  if (e.escrita) {
    const k = e.escrita; let max = '';
    for (const [, x] of k) if ([...x].length > [...max].length) max = x;
    ev.push([k[0][0], `${nome(r.pov)} escreve "${max}"`]);
    for (let i = 1; i < k.length; i++) if ([...k[i][1]].length < [...k[i - 1][1]].length) ev.push([k[i - 1][0] + (k[i][2] || 0), 'apaga' + (k[i][1] ? ` até "${k[i][1]}"` : '')]);
  }
  if (e.tipo === 'msg') ev.push([e.t, `${nome(e.de)} manda "${e.txt}"`]);
  if (e.tipo === 'msg' && typeof e.lida === 'number') ev.push([e.lida, `${nome(outro)} lê (tiques lilás)`]);
  if (e.tipo === 'status') ev.push([e.t, 'status: ' + e.txt]);
  if (e.tipo === 'digita') ev.push([e.ini, `${nome(e.de)} digitando… até ${mm(e.fim)}`]);
  if (e.tipo === 'relogio') ev.push([e.t, 'relógio vira ' + e.hora]);
}
ev.sort((a, b) => a[0] - b[0]);
console.log('| tempo no vídeo | na tela | na música |\n|---|---|---|');
for (const [t, x] of ev) console.log(`| ${mm(t)} | ${x} | ${canta(t)} |`);

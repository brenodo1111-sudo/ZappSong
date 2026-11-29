// CONFERE A LEITURA de um episódio do ZappSong antes do render (24/11/2026).
//   node testes/conferir_leitura.js <episodio>
// Regras (steering do ZappSong): até 14 caracteres por segundo, mais 0,8 s.
//   1. mensagem que chega: tempo até o próximo acontecimento que puxa o olho (outra mensagem, rascunho, fim da história);
//   2. rascunho: do começo da escrita até ele começar a apagar, o texto mais longo precisa caber na leitura;
//   3. dois rascunhos ao mesmo tempo no campo = erro;
//   4. o relógio nunca volta para trás;
//   5. mensagem de quem não segura o celular sem "digitando…" logo antes = aviso (no app real, ele aparece).
// Sai com código 1 se houver erro.
const path = require('path');
const ep = process.argv[2];
if (!ep) { console.log('uso: node testes/conferir_leitura.js <episodio>'); process.exit(2); }
const E = require(path.join(__dirname, '..', 'episodios', ep, 'episodio.js'));
const r = E.roteiro, ev = r.eventos;
const leitura = (txt) => 0.8 + [...txt].length / 14;
const erros = [], avisos = [], ok = [];
const f = (t) => t.toFixed(2);

const msgs = ev.filter((e) => e.tipo === 'msg').sort((a, b) => a.t - b.t);
const escritas = ev.filter((e) => e.escrita).map((e) => ({ e, ini: e.escrita[0][0], fim: e.t }));
const fimHist = E.FIM_HISTORIA ?? E.duracao;

for (const m of msgs) {
  if (m.de === r.pov) continue;
  const prox = Math.min(...msgs.filter((x) => x.t > m.t).map((x) => x.t), ...escritas.filter((x) => x.ini > m.t).map((x) => x.ini), fimHist);
  const precisa = leitura(m.txt), tem = Math.min(prox, m.apagadaEm ?? Infinity) - m.t; // mensagem apagada: conta até sumir
  (tem >= precisa ? ok : erros).push(`mensagem "${m.txt}" (${f(m.t)} s): ${f(tem)} s na tela antes do próximo acontecimento, precisa ${f(precisa)} s`);
  const dg = ev.filter((d) => d.tipo === 'digita' && d.de === m.de && d.fim <= m.t + 0.05 && d.fim >= m.t - 0.4);
  if (!dg.length) avisos.push(`mensagem "${m.txt}" (${f(m.t)} s) chega sem "digitando…" logo antes`);
}
for (const { e, ini } of escritas) {
  const k = e.escrita;
  // ep01 v1: dois rascunhos tinham a escrita terminando DEPOIS da hora de apagar, e a frase inteira nunca ficava na tela
  for (let i = 1; i < k.length; i++) if (k[i][0] < k[i - 1][0]) erros.push(`rascunho "${k[i - 1][1]}": o tempo volta de ${f(k[i - 1][0])} para ${f(k[i][0])} s (a escrita não termina antes de apagar)`);
  for (let i = 1; i < k.length - 1; i++) { // o texto completo precisa ficar parado pelo menos 0,6 s antes de começar a apagar
    const [, a] = k[i], [tb, b, p = 0] = k[i + 1];
    if (b === a && k[i + 2] && [...k[i + 2][1]].length < [...a].length && tb + (k[i + 2][2] || 0) - k[i][0] < 0.6) erros.push(`rascunho "${a}": fica completo só ${f(tb - k[i][0])} s antes de apagar (mínimo 0,6 s)`);
  }
  let maior = '', tMaior = ini;
  for (let i = 1; i < k.length; i++) {
    const [ta, a] = k[i - 1], [tb, b] = k[i];
    if ([...b].length > [...maior].length) { maior = b; tMaior = tb; }
    if ([...b].length < [...a].length) { // começou a apagar em ta (+ pausa)
      const apaga = ta + (k[i][2] || 0), precisa = leitura(a), tem = apaga - k[0][0];
      (tem >= precisa ? ok : erros).push(`rascunho "${a}" (${f(k[0][0])} s): ${f(tem)} s até começar a apagar, precisa ${f(precisa)} s`);
      break;
    }
  }
  if (e.tipo === 'msg') { const tem = e.t - k[0][0], precisa = leitura(e.txt); (tem >= precisa ? ok : erros).push(`mensagem enviada "${e.txt}" (${f(e.t)} s): ${f(tem)} s no campo antes de enviar, precisa ${f(precisa)} s`); }
}
const ord = [...escritas].sort((a, b) => a.ini - b.ini);
for (let i = 1; i < ord.length; i++) if (ord[i].ini < ord[i - 1].fim) erros.push(`dois rascunhos ao mesmo tempo: ${f(ord[i - 1].ini)}–${f(ord[i - 1].fim)} s e ${f(ord[i].ini)}–${f(ord[i].fim)} s`);
const rel = ev.filter((e) => e.tipo === 'relogio').sort((a, b) => a.t - b.t);
const min = (h) => { const [a, b] = h.split(':').map(Number); return (a * 60 + b + 12 * 60) % 1440; }; // meio-dia como zero: a madrugada cresce
for (let i = 1; i < rel.length; i++) if (min(rel[i].hora) < min(rel[i - 1].hora)) erros.push(`relógio volta de ${rel[i - 1].hora} para ${rel[i].hora} em ${f(rel[i].t)} s`);

console.log(`conferir_leitura ${ep}: ${ok.length} ok · ${avisos.length} aviso(s) · ${erros.length} erro(s)`);
for (const x of erros) console.log('  ERRO  ' + x);
for (const x of avisos) console.log('  aviso ' + x);
if (process.argv.includes('--tudo')) for (const x of ok) console.log('  ok    ' + x);
process.exit(erros.length ? 1 : 0);

// COBAIA PROFISSIONAL · EPISÓDIO 1 · "Acordar às 5 da manhã muda sua vida?"
// Monta o episódio a partir dos atos: ato1.js (o piloto aprovado, preservado) e atos.js (atos 2 a 6).
// O tempo é um só (T), montado com os blocos de todos os atos sobre a narração do dono.
const A1 = require('./ato1');
const A2 = require('./atos');
const IK = require('../../motor/ik');

const ATOS = [A1, A2];
const blocos = [...A1.blocos, ...A2.blocos];
let FIM1 = null;
const atoEm = (t, T) => { if (FIM1 === null) FIM1 = A1.fim(T); return t < FIM1 ? A1 : A2; };

function desenhar(g, t, T, D) { atoEm(t, T).desenhar(g, t, T, D); }
function marcas(T) {
  const a = A1.marcas(T), b = A2.marcas(T);
  return { planos: [...a.planos, ...b.planos], contatos: [...a.contatos, ...b.contatos].sort((x, y) => x.t - y.t) };
}
let T_ = null;
module.exports = {
  FPS: 24, blocos, legendas: false, srt: true,
  ganhoVoz: 2, // a gravação chega normalizada a ~ -20 LUFS; a mixagem foi calibrada com a voz-guia a ~ -16
  desenhar: (g, t, T, D) => { T_ = T; desenhar(g, t, T, D); },
  marcas: (T) => { T_ = T; return marcas(T); },
  planoEm: (t) => (atoEm(t, T_) === A1 ? A1.planoEm(t) : A2.planoEm(t)),
  revisao: (m, T) => [...A1.revisao(A1.marcas(T)), ...A2.revisao(A2.marcas(T))].sort((a, b) => a - b),
  som: (mesa, T, S) => { require('./som_comum').som(mesa, T, S, { fim1: A1.fim(T), a2: A2.marcas(T), a1: A1.marcas(T) }); A1.som(mesa, T, S); A2.som(mesa, T, S); },
  contatos: (T) => marcas(T).contatos,
  relatorio: () => {
    const linhas = ['Alcance das mãos (px que faltaram; precisa ser 0):'];
    for (const [k, v] of Object.entries(IK.FALTA.porGesto)) linhas.push(`  ${k}: ${v.toFixed(1)}`);
    linhas.push(`Maior falta em qualquer quadro: ${IK.FALTA.max.toFixed(1)} px`, '', 'Contatos (o som é posto no mesmo instante):');
    for (const c of marcas(T_).contatos) linhas.push(`  ${c.t.toFixed(3)} s  ${c.nome}`);
    return linhas.join('\n');
  },
};

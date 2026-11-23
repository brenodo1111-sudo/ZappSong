// COBAIA PROFISSIONAL · EPISÓDIO 2 · "21 dias para criar um hábito"
// As cenas estão em cenas.js e o som em som.js. O tempo (T) é montado com os blocos sobre a narração do dono.
const C = require('./cenas');
const IK = require('../../motor/ik');

let T_ = null;
module.exports = {
  FPS: 24, blocos: C.blocos, legendas: false, srt: true,
  ganhoVoz: 2, // mesma calibração do ep01 (a gravação chega normalizada a ~ -20 LUFS)
  desenhar: (g, t, T) => { T_ = T; C.desenhar(g, t, T); },
  marcas: (T) => { T_ = T; return C.marcas(T); },
  planoEm: (t) => C.planoEm(t),
  revisao: (m, T) => C.revisao(C.marcas(T)).sort((a, b) => a - b),
  som: (mesa, T, S) => require('./som').som(mesa, T, S, { marcas: C.marcas, planoEm: C.planoEm }),
  contatos: (T) => C.contatos(T),
  relatorio: () => {
    const linhas = ['Alcance das mãos (px que faltaram; precisa ser 0):'];
    for (const [k, v] of Object.entries(IK.FALTA.porGesto)) linhas.push(`  ${k}: ${v.toFixed(1)}`);
    linhas.push(`Maior falta em qualquer quadro: ${IK.FALTA.max.toFixed(1)} px`, '', 'Contatos (o som é posto no mesmo instante):');
    for (const c of C.contatos(T_)) linhas.push(`  ${c.t.toFixed(3)} s  ${c.nome}`);
    return linhas.join('\n');
  },
};

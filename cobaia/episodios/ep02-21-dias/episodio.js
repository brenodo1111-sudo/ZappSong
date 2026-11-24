// COBAIA PROFISSIONAL · EPISÓDIO 2 · "21 dias para criar um hábito"
// As cenas estão em cenas.js e o som em som.js. O tempo (T) é montado com os blocos sobre a narração do dono.
const C = require('./cenas');
const IK = require('../../motor/ik');

let T_ = null;
module.exports = {
  FPS: 24, blocos: C.blocos, legendas: false, srt: true,
  ganhoVoz: 2.5, // a narração (arquivos por fala) chega igualada em ~ -21 LUFS
  // Tratamento da voz (v2, medido em testes/analisar_voz.py e saida/testes/eq_teste.py): a voz é escura
  // (100-400 Hz dominam, 1-2,5 kHz ~10 dB abaixo do normal de narração). Correção pequena, sem mudar o timbre:
  //   passa-altas 75 Hz (só ronco), -2,5 dB em 170 Hz (menos "embolado"), +2,5 dB em 1,3 kHz (corpo da fala na frente),
  //   +1,5 dB em 3,2 kHz (clareza no celular) e de-esser leve (os "s" sobem 2 dB com a EQ; continuam abaixo da fala).
  vozEQ: 'highpass=f=75:p=2,equalizer=f=170:t=q:w=0.8:g=-2.5,equalizer=f=1300:t=q:w=0.8:g=2.5,equalizer=f=3200:t=q:w=1:g=1.5,deesser=i=0.12:m=0.5:f=0.5,acompressor=threshold=-11dB:ratio=4:attack=0.5:release=40:knee=4',  // por último: pega só os picos das consoantes (o limitador do master quase não trabalha)
  // compressão leve: a voz clonada já é estável (LRA 3,9 LU); só segura os picos de cada frase (2:1, ataque 12 ms)
  vozComp: { limiar: -24, razao: 2, ataque: 12, soltura: 160 },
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

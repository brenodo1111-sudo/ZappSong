// PARTITURA do ZappSong: liga cada acontecimento da conversa a um ponto da música real.
// Lê o mapa da música (saída de testes/analisar_musica.py) e devolve instantes no tempo do VÍDEO
// (o instante na música + o deslocamento em que a música começa no vídeo).
//
//   const P = carregar('saida/ep01/musica.json', 4.0);
//   P.w('Escrevo "oi", apago o "oi"', 'apago')       início da palavra cantada (erro se a palavra não foi reconhecida)
//   P.w('Ainda é esse número?', 'número', { vez: 2 }) a 2ª vez que essa linha é cantada
//   P.w(..., ..., { fim: true })                      o fim da palavra
//   P.l('Mandei só "feliz aniversário"')              início da linha;  P.l(..., { fim: true }) o fim
//   P.b(32)                                           a 32ª batida (0 = a primeira)
//   P.musica(12.5)                                    12,5 s de música no tempo do vídeo
//   P.fim                                             fim da música no vídeo
// Regra herdada do Cobaia (T.W): âncora que não existe é ERRO, nunca um palpite silencioso.
const fs = require('fs');

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

function carregar(arquivo, desloc = 0) {
  const d = JSON.parse(fs.readFileSync(arquivo, 'utf-8'));
  if (!d.letra) throw new Error(`${arquivo}: sem letra alinhada (rode analisar_musica.py com --voz e --letra)`);
  const linha = (txt, vez = 1) => {
    const iguais = d.letra.filter((l) => norm(l.linha) === norm(txt));
    if (!iguais.length) throw new Error(`partitura: a linha "${txt}" não está na letra`);
    if (vez > iguais.length) throw new Error(`partitura: a linha "${txt}" só aparece ${iguais.length} vez(es)`);
    return iguais[vez - 1];
  };
  const P = {
    dados: d,
    desloc,
    fim: desloc + d.duracao,
    musica: (s) => desloc + s,
    b: (k) => { if (k < 0 || k >= d.batidas.length) throw new Error(`partitura: batida ${k} fora da música`); return desloc + d.batidas[k]; },
    l: (txt, { vez = 1, fim = false } = {}) => {
      const l = linha(txt, vez), v = fim ? l.fim : l.ini;
      if (v === null || v === undefined) throw new Error(`partitura: a linha "${txt}" não foi reconhecida no canto`);
      return desloc + v;
    },
    w: (txt, palavra, { vez = 1, fim = false, n = 1 } = {}) => {
      const l = linha(txt, vez), ps = l.palavras.filter((p) => norm(p.p) === norm(palavra));
      if (ps.length < n) throw new Error(`partitura: a palavra "${palavra}" (${n}ª) não está na linha "${txt}"`);
      const p = ps[n - 1];
      if (p.ini === undefined) throw new Error(`partitura: a palavra "${palavra}" da linha "${txt}" não foi reconhecida no canto`);
      return desloc + (fim ? p.fim : p.ini);
    },
  };
  return P;
}
module.exports = { carregar, norm };

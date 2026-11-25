// INTERFACE DE CONVERSA do ZappSong (24/11/2026).
// Desenha um aplicativo de mensagens próprio (não é o WhatsApp nem o iMessage: sem logotipo, sem cores nem ícones deles),
// com o comportamento que todo mundo reconhece: balões de quem manda à direita, de quem recebe à esquerda,
// hora dentro do balão, confirmação de leitura, "digitando…", texto sendo escrito e apagado no campo,
// reações, mensagem apagada, separador de data, áudio com onda e rolagem que gruda no fim.
//
// Tudo é função do tempo, como no motor do Cobaia: conversa.desenhar(g, t) desenha o instante t sem estado.
// O roteiro da conversa é um objeto de dados (ver episodios/prototipo/episodio.js):
//   pov: quem segura o celular (os balões dele ficam à direita e o campo de texto é dele)
//   pessoas: { id: { nome, foto } }
//   inicio: '23:41' (hora no relógio no t = 0)
//   historico: mensagens que já estavam na tela   [{ de, txt, hora, lida }]
//   eventos: [{ tipo: 'msg'|'audio'|'apagada'|'data', id, de, t, txt, hora, lida, escrita, dur, toca, reacoes }]
//            [{ tipo: 'digita', de, ini, fim }]   indicador de digitação de quem não é o pov
//            [{ tipo: 'status', t, txt }]         linha de status no cabeçalho ("online", "visto por último às 23:48")
const { loadImage } = require('@napi-rs/canvas');
const { clamp, lerp, fr, suave, saida, volta, hash, rr } = require('./util');

const TEMA = { // modo noite (a maioria das histórias acontece de madrugada; lê melhor e é mais cinematográfico)
  tela: '#0b0e14', cabecalho: '#11151d', linha: 'rgba(255,255,255,0.06)',
  eu: '#6c4dff', euTexto: '#ffffff', euHora: 'rgba(255,255,255,0.72)',
  outro: '#1e232d', outroTexto: '#e9edf3', outroHora: 'rgba(233,237,243,0.55)',
  nome: '#f2f4f8', status: '#9aa3b2', destaque: '#a996ff', lida: '#b9acff', naoLida: 'rgba(255,255,255,0.55)',
  campo: '#1a1f29', campoTexto: '#eef1f6', placeholder: '#6f7889', botao: '#6c4dff', chip: 'rgba(30,35,45,0.92)',
};
const F = { msg: 42, linha: 55, hora: 23, nome: 40, status: 27, campo: 40, chip: 24 };
const FONTE = (peso, tam) => `${peso} ${tam}px Inter, Emoji`;

class Conversa {
  constructor(roteiro, layout = {}) {
    this.r = roteiro;
    this.L = { x0: 520, x1: 1400, topo: 0, base: 1080, ...layout };
    this.L.w = this.L.x1 - this.L.x0;
    this.fotos = {};
  }
  async preparar() {
    for (const [id, p] of Object.entries(this.r.pessoas)) if (p.foto) this.fotos[id] = await loadImage(p.foto);
  }
  // relógio na tela: a hora de início mais o tempo do vídeo. Eventos { tipo: 'relogio', t, hora: '00:00' } acertam o
  // relógio no instante t (a história anda mais rápido que o vídeo); depois dele, o relógio volta a contar normal.
  hora(t) {
    const ac = this.r.eventos.filter((e) => e.tipo === 'relogio' && e.t <= t).sort((a, b) => a.t - b.t).pop();
    const [h, m] = (ac ? ac.hora : this.r.inicio).split(':').map(Number);
    const tot = h * 60 + m + Math.floor((t - (ac ? ac.t : 0)) / 60);
    return `${String(Math.floor(tot / 60) % 24).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`;
  }

  // ------------------------------------------------------------------ medidas
  quebrar(g, txt, max) {
    g.font = FONTE(420, F.msg);
    const linhas = []; let l = '';
    for (const p of txt.split(' ')) { const c = l ? l + ' ' + p : p; if (g.measureText(c).width > max && l) { linhas.push(l); l = p; } else l = c; }
    linhas.push(l);
    return linhas;
  }
  medir(g, m) {
    if (m._med) return m._med;
    const maxTxt = this.L.w * 0.72 - 60;
    let w, h, linhas = [];
    if (m.tipo === 'data') { w = 0; h = 64; }
    else if (m.tipo === 'audio') { w = Math.min(600, this.L.w * 0.72); h = 112; }
    else {
      const txt = m.tipo === 'apagada' ? 'Mensagem apagada' : m.txt;
      linhas = this.quebrar(g, txt, maxTxt);
      g.font = FONTE(420, F.msg);
      const larg = Math.max(...linhas.map((l) => g.measureText(l).width));
      g.font = FONTE(450, F.hora);
      const horaW = g.measureText(m.hora || '00:00').width + (m.de === this.r.pov ? 40 : 0) + 18;
      const ultima = g.measureText ? (g.font = FONTE(420, F.msg), g.measureText(linhas[linhas.length - 1]).width) : 0;
      const cabeNaLinha = ultima + horaW <= maxTxt;
      w = Math.max(larg, cabeNaLinha ? ultima + horaW : larg, horaW) + 56 + (m.tipo === 'apagada' ? 52 : 0); // ícone 🚫 + texto em itálico
      h = linhas.length * F.linha + 30 + (cabeNaLinha ? 0 : 30);
    }
    m._med = { w, h, linhas };
    return m._med;
  }

  // ------------------------------------------------------------------ estado no instante t
  itens(t) {
    const todos = [...(this.r.historico || []).map((m, i) => ({ ...m, tipo: m.tipo || 'msg', t: -100 + i, id: m.id || 'h' + i })),
      ...this.r.eventos.filter((e) => ['msg', 'audio', 'apagada', 'data'].includes(e.tipo))];
    // msg com apagadaEm (ep02): chega com o texto e, nesse instante, vira "Mensagem apagada" no mesmo lugar
    const vis = todos.map((m) => (m.apagadaEm !== undefined && t >= m.apagadaEm ? (m._apagada || (m._apagada = { ...m, tipo: 'apagada', _med: undefined })) : m));
    return vis.filter((m) => m.t <= t).sort((a, b) => a.t - b.t);
  }
  digitando(t) { return this.r.eventos.filter((e) => e.tipo === 'digita').map((e) => clamp(Math.min(fr(t, e.ini, e.ini + 0.18), 1 - fr(t, e.fim, e.fim + 0.15)))).reduce((a, b) => Math.max(a, b), 0); }
  status(t) {
    const st = this.r.eventos.filter((e) => e.tipo === 'status' && e.t <= t);
    let base = st.length ? st[st.length - 1] : { t: -1, txt: this.r.statusInicial || '' };
    if (this.digitando(t) > 0.5) return { txt: 'digitando…', t: 0, destaque: true };
    return base;
  }
  // O texto no campo do pov: interpola entre estados (escrevendo letra a letra ou apagando).
  // Um evento { tipo: 'rascunho', t, escrita } é o que ele escreve e apaga sem mandar: o campo mostra, a lista não.
  // Conta por caractere de verdade (emoji = 1), para nunca desenhar meio emoji.
  // Digitação humana (roteiro.digitacao = 'humana', ep01 v2): as letras saem num ritmo irregular, com pausa maior depois de
  // espaço e pontuação; apagar (segurar o botão) continua regular. teclas(e) dá os mesmos instantes para a imagem e o som.
  teclas(e) {
    if (e._teclas) return e._teclas;
    const k = e.escrita, out = [];
    for (let i = 1; i < k.length; i++) {
      const a = [...k[i - 1][1]], b = [...k[i][1]], t0 = k[i - 1][0] + (k[i][2] || 0), t1 = k[i][0];
      let c0 = 0; while (c0 < a.length && c0 < b.length && a[c0] === b[c0]) c0++;
      const nA = a.length - c0, nB = b.length - c0, tot = nA + nB; if (!tot) continue;
      const tm = t0 + (t1 - t0) * (nA / tot);
      for (let j = 1; j <= nA; j++) out.push({ t: t0 + (tm - t0) * (j / nA), txt: a.slice(0, a.length - j).join(''), tipo: 'apaga' });
      if (nB) {
        const pesos = []; for (let j = 0; j < nB; j++) { const ant = j ? b[c0 + j - 1] : ''; pesos.push((0.6 + 0.9 * hash(j * 7.3 + i * 31 + nB)) * (ant === ' ' ? 1.9 : /[.,!?]/.test(ant) ? 2.6 : 1)); }
        const soma = pesos.reduce((x, y) => x + y, 0); let acc = 0;
        for (let j = 0; j < nB; j++) { acc += pesos[j]; out.push({ t: tm + (t1 - tm) * (acc / soma), txt: b.slice(0, c0 + j + 1).join(''), tipo: 'escreve' }); }
      }
    }
    return (e._teclas = out);
  }
  campo(t) {
    for (const e of this.r.eventos) {
      if (!e.escrita || t < e.escrita[0][0] || t >= e.t) continue;
      if (this.r.digitacao === 'humana') { let txt = e.escrita[0][1]; for (const q of this.teclas(e)) { if (q.t > t) break; txt = q.txt; } return txt; }
      const k = e.escrita; let i = 0;
      while (i < k.length - 1 && t >= k[i + 1][0]) i++;
      const a = [...k[i][1]], t0 = k[i][0], prox = k[i + 1];
      if (!prox) return a.join('');
      const t1 = prox[0], b = [...prox[1]], j = (x) => x.join('');
      const comeca = (x, y) => y.every((c, n) => x[n] === c);
      const q = fr(t, t0 + (prox[2] || 0), t1); // prox[2]: pausa antes de começar a mudar (pensando)
      if (comeca(b, a)) return j(b.slice(0, a.length + Math.round((b.length - a.length) * q)));
      if (comeca(a, b)) return j(a.slice(0, a.length - Math.round((a.length - b.length) * q)));
      const comum = a.findIndex((c, n) => b[n] !== c), c0 = comum < 0 ? Math.min(a.length, b.length) : comum; // apaga até o comum e escreve o resto
      const total = (a.length - c0) + (b.length - c0), n = Math.round(total * q);
      return n <= a.length - c0 ? j(a.slice(0, a.length - n)) : j(b.slice(0, c0 + n - (a.length - c0)));
    }
    return '';
  }

  // ------------------------------------------------------------------ desenho
  desenhar(g, t, { energia = 0 } = {}) {
    const L = this.L;
    g.save();
    rr(g, L.x0, L.topo - 40, L.w, L.base - L.topo + 80, 44); g.clip();
    g.fillStyle = TEMA.tela; g.fillRect(L.x0, L.topo, L.w, L.base - L.topo);
    const yCab = L.topo + 168, yCampo = L.base - 128 - this.extraCampo(g, t);
    this.lista(g, t, yCab, yCampo);
    this.cabecalho(g, t);
    this.barraCampo(g, t, yCampo);
    g.restore();
    // borda sutil da tela (vidro)
    g.save(); rr(g, L.x0, L.topo - 40, L.w, L.base - L.topo + 80, 44); g.strokeStyle = 'rgba(255,255,255,0.07)'; g.lineWidth = 2; g.stroke(); g.restore();
  }
  cabecalho(g, t) {
    const L = this.L, x = L.x0, y = L.topo;
    g.fillStyle = TEMA.cabecalho; g.fillRect(x, y, L.w, 168);
    g.fillStyle = TEMA.linha; g.fillRect(x, y + 167, L.w, 1.5);
    // barra de status do celular: hora e ícones simples (desenhados, sem marca)
    g.fillStyle = '#e9edf3'; g.font = FONTE(600, 26); g.textBaseline = 'middle'; g.textAlign = 'left';
    g.fillText(this.hora(t), x + 44, y + 30);
    const ix = L.x1 - 44;
    g.fillRect(ix - 46, y + 20, 38, 20); g.fillStyle = TEMA.cabecalho; g.fillRect(ix - 44, y + 22, 34 * 0.38, 16); g.fillStyle = '#e9edf3'; g.fillRect(ix - 7, y + 26, 4, 8); // bateria (38%)
    for (let i = 0; i < 4; i++) g.fillRect(ix - 104 + i * 10, y + 38 - (i + 1) * 5, 6, (i + 1) * 5); // sinal
    // seta voltar, foto, nome e status
    const outro = Object.keys(this.r.pessoas).find((k) => k !== this.r.pov), p = this.r.pessoas[outro];
    g.strokeStyle = '#e9edf3'; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(x + 58, y + 82); g.lineTo(x + 42, y + 102); g.lineTo(x + 58, y + 122); g.stroke();
    this.avatar(g, outro, x + 118, y + 102, 38);
    g.fillStyle = TEMA.nome; g.font = FONTE(620, F.nome); g.textBaseline = 'alphabetic'; g.fillText(p.nome, x + 176, y + 98);
    const st = this.status(t), a = st.t >= 0 ? fr(t, st.t, st.t + 0.25) : 1;
    g.globalAlpha = a; g.fillStyle = st.destaque || st.txt === 'online' ? TEMA.destaque : TEMA.status; g.font = FONTE(450, F.status);
    g.fillText(st.txt, x + 176, y + 136); g.globalAlpha = 1;
    // menu (três pontos)
    g.fillStyle = '#c8cdd6'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(L.x1 - 50, y + 84 + i * 16, 3.6, 0, Math.PI * 2); g.fill(); }
  }
  avatar(g, id, cx, cy, r) {
    g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
    const img = this.fotos[id];
    if (img) { const s = Math.max((2 * r) / img.width, (2 * r) / img.height); g.drawImage(img, cx - (img.width * s) / 2, cy - (img.height * s) / 2, img.width * s, img.height * s); }
    else { const gr = g.createLinearGradient(cx - r, cy - r, cx + r, cy + r); gr.addColorStop(0, '#ff5c7a'); gr.addColorStop(1, '#6c4dff'); g.fillStyle = gr; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
      g.fillStyle = '#fff'; g.font = FONTE(700, r); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(this.r.pessoas[id].nome[0], cx, cy + 2); g.textAlign = 'left'; }
    g.restore();
  }
  lista(g, t, yTopo, yBase) {
    const L = this.L, its = this.itens(t), dig = this.digitando(t);
    // alturas com a entrada suave (a lista sobe junto quando chega mensagem nova: rolagem que gruda no fim)
    const alt = its.map((m, i) => {
      const md = this.medir(g, m), ant = its[i - 1];
      const gap = !ant ? 0 : m.tipo === 'data' || ant.tipo === 'data' ? 18 : ant.de === m.de ? 8 : 24;
      const reac = (m.reacoes || []).filter((r) => r.t <= t).length ? 34 * saida(fr(t, m.reacoes[0].t, m.reacoes[0].t + 0.25)) : 0;
      const entra = m.t < 0 ? 1 : saida(fr(t, m.t, m.t + 0.3));
      return (md.h + gap + reac) * entra;
    });
    const hDig = 96 * suave(dig);
    let y = yBase - 26 - hDig;
    const pos = [];
    for (let i = its.length - 1; i >= 0; i--) { y -= alt[i]; pos[i] = y; }
    g.save(); g.beginPath(); g.rect(L.x0, yTopo, L.w, yBase - yTopo); g.clip();
    its.forEach((m, i) => {
      const md = this.medir(g, m), ant = its[i - 1];
      const gap = !ant ? 0 : m.tipo === 'data' || ant.tipo === 'data' ? 18 : ant.de === m.de ? 8 : 24;
      const top = pos[i] + gap * (m.t < 0 ? 1 : saida(fr(t, m.t, m.t + 0.3)));
      if (top > yBase + 20 || top + md.h < yTopo - 200) return;
      const primeiro = !ant || ant.de !== m.de || ant.tipo === 'data';
      this.item(g, t, m, md, top, primeiro);
    });
    if (dig > 0.01) this.indicador(g, t, yBase - 26 - hDig + 8, dig);
    g.restore();
  }
  item(g, t, m, md, top, primeiro) {
    const L = this.L, meu = m.de === this.r.pov;
    if (m.tipo === 'data') {
      g.font = FONTE(600, F.chip); const w = g.measureText(m.txt).width + 44;
      g.fillStyle = TEMA.chip; rr(g, (L.x0 + L.x1) / 2 - w / 2, top + 12, w, 42, 21); g.fill();
      g.fillStyle = '#b8c0cc'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(m.txt, (L.x0 + L.x1) / 2, top + 34); g.textAlign = 'left';
      return;
    }
    const x = meu ? L.x1 - 34 - md.w : L.x0 + 34;
    // entrada: quem recebe chega da esquerda; o que eu mando sobe do campo de texto
    const u = m.t < 0 ? 1 : fr(t, m.t, m.t + 0.26), e = volta(u);
    g.save();
    g.globalAlpha = clamp(u * 2.2);
    const ox = meu ? x + md.w : x, oy = top + md.h;
    g.translate(ox, oy); g.scale(lerp(0.9, 1, e), lerp(0.9, 1, e)); g.translate(-ox, -oy);
    g.translate(meu ? 0 : lerp(-26, 0, saida(u)), meu ? lerp(36, 0, saida(u)) : 0);
    // balão (com a pontinha no primeiro de uma sequência)
    g.fillStyle = meu ? TEMA.eu : TEMA.outro;
    rr(g, x, top, md.w, md.h, 30); g.fill();
    if (primeiro) { g.beginPath(); if (meu) { g.moveTo(x + md.w - 30, top); g.lineTo(x + md.w + 16, top); g.quadraticCurveTo(x + md.w - 2, top + 10, x + md.w, top + 34); } else { g.moveTo(x + 30, top); g.lineTo(x - 16, top); g.quadraticCurveTo(x + 2, top + 10, x, top + 34); } g.closePath(); g.fill(); }
    if (m.tipo === 'audio') this.audio(g, t, m, x, top, md, meu);
    else {
      g.fillStyle = m.tipo === 'apagada' ? (meu ? 'rgba(255,255,255,0.7)' : '#8d96a6') : meu ? TEMA.euTexto : TEMA.outroTexto;
      g.font = m.tipo === 'apagada' ? `italic 400 ${F.msg - 2}px Inter` : FONTE(420, F.msg); g.textBaseline = 'alphabetic';
      md.linhas.forEach((l, k) => g.fillText(l, x + 28 + (m.tipo === 'apagada' ? 44 : 0), top + 52 + k * F.linha));
      if (m.tipo === 'apagada') { g.strokeStyle = '#8d96a6'; g.lineWidth = 3; g.beginPath(); g.arc(x + 46, top + 38, 13, 0, Math.PI * 2); g.moveTo(x + 37, top + 47); g.lineTo(x + 55, top + 29); g.stroke(); }
    }
    // hora e confirmação de leitura (dois tiques próprios: cinza = entregue, lilás = lida)
    g.font = FONTE(450, F.hora); g.fillStyle = meu ? TEMA.euHora : TEMA.outroHora; g.textAlign = 'right';
    const xr = x + md.w - 22 - (meu ? 38 : 0), yh = top + md.h - 18;
    g.fillText(m.hora || '', xr, yh); g.textAlign = 'left';
    if (meu) {
      const lida = m.lida !== undefined && (m.lida === true || t >= m.lida);
      g.strokeStyle = lida ? TEMA.lida : TEMA.naoLida; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round';
      for (const dx of [0, 9]) { g.beginPath(); g.moveTo(xr + 8 + dx, yh - 8); g.lineTo(xr + 14 + dx, yh - 2); g.lineTo(xr + 26 + dx, yh - 16); g.stroke(); }
    }
    g.restore();
    // reações
    (m.reacoes || []).filter((r) => r.t <= t).forEach((r, k) => {
      const s = volta(fr(t, r.t, r.t + 0.3));
      const rx = meu ? x + 30 + k * 64 : x + md.w - 70 - k * 64, ry = top + md.h + 8;
      g.save(); g.translate(rx + 28, ry + 18); g.scale(s, s);
      g.fillStyle = '#262c37'; rr(g, -30, -21, 60, 42, 21); g.fill(); g.strokeStyle = TEMA.tela; g.lineWidth = 4; g.stroke();
      g.font = '28px Emoji'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(r.emoji, 0, 2); g.restore();
    });
  }
  audio(g, t, m, x, top, md, meu) { // mensagem de áudio: o progresso anda com a música de verdade
    const prog = m.toca === undefined ? 0 : clamp((t - m.toca) / m.dur);
    const tocando = m.toca !== undefined && t >= m.toca && t < m.toca + m.dur;
    const cx = x + 62, cy = top + md.h / 2 - 6;
    g.fillStyle = meu ? 'rgba(255,255,255,0.95)' : '#e9edf3'; g.beginPath(); g.arc(cx, cy, 30, 0, Math.PI * 2); g.fill();
    g.fillStyle = meu ? TEMA.eu : TEMA.outro;
    if (tocando) { g.fillRect(cx - 10, cy - 12, 7, 24); g.fillRect(cx + 3, cy - 12, 7, 24); }
    else { g.beginPath(); g.moveTo(cx - 8, cy - 13); g.lineTo(cx + 13, cy); g.lineTo(cx - 8, cy + 13); g.closePath(); g.fill(); }
    const x0 = x + 112, x1 = x + md.w - 34, n = 36, bw = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const h = 10 + 34 * Math.pow(hash(i + (m.semente || 3)), 1.4);
      const ativo = i / n < prog;
      g.fillStyle = ativo ? (meu ? '#ffffff' : TEMA.destaque) : meu ? 'rgba(255,255,255,0.42)' : 'rgba(233,237,243,0.35)';
      rr(g, x0 + i * bw + 1.5, cy - h / 2, bw - 4, h, 3); g.fill();
    }
    const s = Math.round(tocando ? (t - m.toca) : m.dur);
    g.font = FONTE(450, F.hora); g.fillStyle = meu ? TEMA.euHora : TEMA.outroHora;
    g.fillText(`${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`, x0, top + md.h - 18);
  }
  indicador(g, t, y, a) { // três pontinhos de "digitando…"
    const x = this.L.x0 + 34;
    g.save(); g.globalAlpha = a; g.fillStyle = TEMA.outro; rr(g, x, y, 132, 72, 30); g.fill();
    for (let i = 0; i < 3; i++) { const f = 0.5 + 0.5 * Math.sin(t * 7.5 - i * 0.9); g.fillStyle = `rgba(200,207,218,${0.35 + 0.6 * f})`; g.beginPath(); g.arc(x + 38 + i * 28, y + 36 - 5 * f, 8, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }
  // roteiro.campoLinhas > 1: o campo cresce até esse número de linhas (como nos apps), e a conversa sobe junto.
  linhasCampo(g, t) {
    const max = this.r.campoLinhas || 1, txt = this.campo(t);
    if (max <= 1 || !txt) return null;
    g.font = FONTE(420, F.campo); const lim = this.L.w - 28 - 120 - 64, ls = []; let l = '';
    for (const p of txt.split(' ')) { const c = l ? l + ' ' + p : p; if (g.measureText(c).width > lim && l) { ls.push(l); l = p; } else l = c; }
    ls.push(l);
    return ls.length > 1 ? ls.slice(-max) : null;
  }
  extraCampo(g, t) { const ls = this.linhasCampo(g, t); return ls ? (ls.length - 1) * 50 : 0; }
  barraCampo(g, t, y) {
    const L = this.L;
    g.fillStyle = TEMA.cabecalho; g.fillRect(L.x0, y, L.w, L.base - y);
    g.fillStyle = TEMA.linha; g.fillRect(L.x0, y, L.w, 1.5);
    const ls = this.linhasCampo(g, t);
    if (ls) return this.campoMulti(g, t, y, ls);
    const txt = this.campo(t), fx = L.x0 + 28, fw = L.w - 28 - 120;
    g.fillStyle = TEMA.campo; rr(g, fx, y + 22, fw, 80, 40); g.fill();
    g.font = FONTE(420, F.campo); g.textBaseline = 'middle';
    let mostra = txt;
    while (mostra && g.measureText(mostra).width > fw - 60) mostra = mostra.slice(1); // campo de uma linha: o começo some para a esquerda
    if (txt) { g.fillStyle = TEMA.campoTexto; g.fillText(mostra, fx + 32, y + 63); }
    else { g.fillStyle = TEMA.placeholder; g.fillText('Mensagem', fx + 32, y + 63); }
    const digitandoEu = this.r.eventos.some((e) => e.escrita && t >= e.escrita[0][0] && t < e.t);
    if (digitandoEu && Math.floor(t * 2.2) % 2 === 0) { g.fillStyle = TEMA.destaque; g.fillRect(fx + 34 + (txt ? g.measureText(mostra).width : 0), y + 40, 3, 46); } // cursor piscando
    // botão: microfone quando vazio, enviar quando tem texto
    const bx = L.x1 - 70, by = y + 62;
    g.fillStyle = TEMA.botao; g.beginPath(); g.arc(bx, by, 40, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 4; g.lineCap = 'round';
    if (txt) { g.beginPath(); g.moveTo(bx - 14, by - 15); g.lineTo(bx + 17, by); g.lineTo(bx - 14, by + 15); g.lineTo(bx - 8, by); g.closePath(); g.fill(); }
    else { rr(g, bx - 8, by - 20, 16, 28, 8); g.fill(); g.beginPath(); g.arc(bx, by + 2, 15, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); g.beginPath(); g.moveTo(bx, by + 17); g.lineTo(bx, by + 24); g.stroke(); }
  }
  campoMulti(g, t, y, ls) {
    const L = this.L, fx = L.x0 + 28, fw = L.w - 28 - 120, h = 80 + (ls.length - 1) * 50;
    g.fillStyle = TEMA.campo; rr(g, fx, y + 22, fw, h, 40); g.fill();
    g.font = FONTE(420, F.campo); g.textBaseline = 'middle'; g.fillStyle = TEMA.campoTexto;
    ls.forEach((l, i) => g.fillText(l, fx + 32, y + 63 + i * 50));
    const digitandoEu = this.r.eventos.some((e) => e.escrita && t >= e.escrita[0][0] && t < e.t);
    if (digitandoEu && Math.floor(t * 2.2) % 2 === 0) { g.fillStyle = TEMA.destaque; g.fillRect(fx + 34 + g.measureText(ls[ls.length - 1]).width, y + 40 + (ls.length - 1) * 50, 3, 46); }
    const bx = L.x1 - 70, by = y + 62 + (ls.length - 1) * 50; // o botão fica embaixo, alinhado à última linha
    g.fillStyle = TEMA.botao; g.beginPath(); g.arc(bx, by, 40, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(bx - 14, by - 15); g.lineTo(bx + 17, by); g.lineTo(bx - 14, by + 15); g.lineTo(bx - 8, by); g.closePath(); g.fill();
  }
}
module.exports = { Conversa, TEMA, FONTE };

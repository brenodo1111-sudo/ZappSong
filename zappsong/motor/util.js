// Funções pequenas usadas por todo o motor do ZappSong.
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, q) => a + (b - a) * q;
const fr = (t, a, b) => clamp((t - a) / (b - a));                          // 0..1 entre a e b
const suave = (q) => { q = clamp(q); return q * q * (3 - 2 * q); };
const saida = (q) => 1 - Math.pow(1 - clamp(q), 3);                         // desacelera no fim
const volta = (q) => { q = clamp(q); const c = 1.4; return 1 + (c + 1) * Math.pow(q - 1, 3) + c * Math.pow(q - 1, 2); }; // passa um pouco e volta
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function rr(g, x, y, w, h, r) { // retângulo arredondado
  r = Math.min(r, w / 2, h / 2);
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
module.exports = { clamp, lerp, fr, suave, saida, volta, hash, rr };

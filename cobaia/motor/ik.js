// Cinemática inversa de dois segmentos com comprimento FIXO (regra do dono no Quase Disse:
// "se a mão não alcança, mude os lugares; nunca estique o braço").
// Antes estava copiada dentro dos episódios; agora é do motor.
//   ik(ombro, alvo, L1, L2, dobra) -> { S, E, H, falta }
//   dobra: 1 (cotovelo para baixo), 'frente' (para +x), 'fora' (para longe de x = 0), 'dentro'
function ik(S, alvo, L1, L2, dobra = 1) {
  const dx = alvo.x - S.x, dy = alvo.y - S.y;
  let d = Math.hypot(dx, dy) || 1e-6, falta = 0, H = { x: alvo.x, y: alvo.y };
  const max = L1 + L2 - 0.5;
  if (d > max) { falta = d - max; H = { x: S.x + (dx / d) * max, y: S.y + (dy / d) * max }; d = max; }
  d = Math.max(d, Math.abs(L1 - L2) + 1);
  const a = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const base = Math.atan2(H.y - S.y, H.x - S.x);
  const E1 = { x: S.x + Math.cos(base + a) * L1, y: S.y + Math.sin(base + a) * L1 };
  const E2 = { x: S.x + Math.cos(base - a) * L1, y: S.y + Math.sin(base - a) * L1 };
  let E;
  if (dobra === 'frente') E = E1.x >= E2.x ? E1 : E2;
  else if (dobra === 'fora') E = Math.abs(E1.x) >= Math.abs(E2.x) ? E1 : E2;
  else if (dobra === 'dentro') E = Math.abs(E1.x) <= Math.abs(E2.x) ? E1 : E2;
  else E = E1.y >= E2.y ? E1 : E2;
  return { S, E, H, falta };
}

// registro do que faltou para a mão alcançar o alvo (motor/varrer.js e o relatório leem daqui)
const FALTA = { max: 0, porGesto: {} };
function anota(nome, v) {
  FALTA.max = Math.max(FALTA.max, v);
  if (nome) FALTA.porGesto[nome] = Math.max(FALTA.porGesto[nome] || 0, v);
}
function zera() { FALTA.max = 0; FALTA.porGesto = {}; }

module.exports = { ik, FALTA, anota, zera };

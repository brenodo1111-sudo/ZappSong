// Origem: cobaia/motor/camera.js do Cobaia Profissional (24/11/2026). Só troquei o require de desenho.js pelo util.js.
// Câmera do canal: junta a câmera de mundo do Quase Disse (camada com paralaxe)
// com a câmera por quadros-chave e a "câmera viva" do Bovonel (fx.js: evalCam/liveCam).
//   c = { cx, cy, z, rot }  ponto do mundo que fica no centro da tela, zoom e giro
//   k = paralaxe da camada (1 = mundo; <1 fundo distante; >1 primeiro plano)
const { clamp, lerp } = require('./util');

const inOut = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };

function aplicar(g, c, k = 1) {
  const zk = 1 + (c.z - 1) * k;
  g.translate(960 + (c.sx || 0) * k, 540 + (c.sy || 0) * k);
  if (c.rot) g.rotate(c.rot * k);
  g.scale(zk, zk);
  g.translate(-c.cx, -c.cy);
}
function camada(g, c, k, fn) { g.save(); aplicar(g, c, k); fn(); g.restore(); }

// Quadros-chave: [{ t, cx, cy, z, d, dz, dx, dy }]. d = duração do movimento até a chave.
// Depois de chegar, a câmera continua com uma deriva lenta (dz por segundo de zoom, dx/dy em px/s),
// para o plano nunca morrer; o movimento seguinte parte de onde ela está (técnica do Bovonel, vídeo 05).
// No canal, a deriva padrão é pequena (0,4%/s): os planos sustentados do Quase Disse continuam valendo.
function chaves(keys, t) {
  const k0 = keys[0];
  let de = { cx: k0.cx, cy: k0.cy, z: k0.z }, para = de, ini = k0.t ?? 0, dur = 0.0001;
  let der = { dx: k0.dx ?? 0, dy: k0.dy ?? 0, dz: k0.dz ?? 0.004 };
  const em = (tt) => {
    const q = inOut((tt - ini) / dur);
    const p = { cx: lerp(de.cx, para.cx, q), cy: lerp(de.cy, para.cy, q), z: lerp(de.z, para.z, q) };
    const desde = Math.min(20, Math.max(0, tt - (ini + dur)));
    const r = desde < 1 ? (desde * desde) / 2 : desde - 0.5; // a deriva entra suave
    return { cx: p.cx + der.dx * r, cy: p.cy + der.dy * r, z: p.z * (1 + der.dz * r) };
  };
  for (let i = 1; i < keys.length; i++) {
    const kf = keys[i];
    if (kf.t > t) break;
    de = em(kf.t);
    para = { cx: kf.cx ?? para.cx, cy: kf.cy ?? para.cy, z: kf.z ?? para.z };
    ini = kf.t; dur = kf.d ?? 1.2;
    der = { dx: kf.dx ?? 0, dy: kf.dy ?? 0, dz: kf.dz ?? 0.004 };
  }
  return em(t);
}

// Câmera viva: respiração leve (resp: 0 desliga) e tremida nos impactos.
// impactos: [{ t, forca }] ou números. A tremida decai em ~0,5 s (Bovonel: 16·e^(−7u)).
function viva(c, t, impactos = [], { resp = 1, seed = 0 } = {}) {
  let { cx, cy, z } = c, rot = c.rot || 0;
  const s = seed;
  cx += resp * (5 * Math.sin(t * 0.21 + s) + 2.5 * Math.sin(t * 0.53 + s * 2)) / z;
  cy += resp * (3.5 * Math.sin(t * 0.17 + s * 3) + 2 * Math.cos(t * 0.47 + s)) / z;
  rot += resp * 0.0018 * Math.sin(t * 0.13 + s);
  for (const im of impactos) {
    const ti = typeof im === 'number' ? im : im.t, f = typeof im === 'number' ? 1 : im.forca ?? 1;
    const u = t - ti;
    if (u < 0 || u > 0.7) continue;
    const a = Math.exp(-u * 7) * f;
    cx += (16 * a * Math.sin(u * 95)) / z;
    cy += (12 * a * Math.cos(u * 83)) / z;
    rot += 0.005 * a * Math.sin(u * 70);
    z *= 1 + 0.02 * a;
  }
  return { ...c, cx, cy, z, rot };
}

module.exports = { aplicar, camada, chaves, viva, inOut };

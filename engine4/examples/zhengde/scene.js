// Emperador Zhengde (Ming), 1505–1521: cayó al agua desde un bote pescando borracho (1520), enfermó y murió en 1521 (engine4). Own designs; death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const EMP = { skin: '#f0c8a0', hair: '#141414', hairStyle: 'side', mustache: true, coat: '#e8b830', pants: '#e8b830', shoes: '#3a2a1a', seed: 1 };
const KID = { ...EMP, mustache: false, seed: 2 };
const GEN = { ...EMP, coat: '#8a3030', pants: '#3a3a3a', seed: 3 };
const MER = { ...EMP, coat: '#4a6a8a', pants: '#3a3a4a', seed: 4 };
const WET = { ...EMP, coat: '#c8a030', pants: '#c8a030', seed: 5 };
const MIN = (i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#c98e62'][i % 4], hair: '#141414', hairStyle: 'side', hat: 'cap', hatColor: '#1a1a1a', beard: i % 2 === 0,
  coat: ['#a83232', '#2f5a8a', '#3a6a4a', '#7a3a6a'][i % 4], pants: '#2a2a2a', shoes: '#1a1a1a', seed: 10 + i });
const MINS = [0, 1, 2, 3, 4, 5].map(MIN);
const SOL = (i) => ({ skin: ['#e0a97f', '#c98e62', '#f2c9a0'][i % 3], hair: '#141414', hairStyle: 'side', hat: 'cap', hatColor: '#7a2a2a', coat: ['#5a3a2a', '#6a2a2a', '#4a4a3a'][i % 3], pants: '#2a2a2a', shoes: '#1a1a1a', mustache: i % 2 === 0, seed: 30 + i });
const SOLS = [0, 1, 2, 3, 4, 5].map(SOL);
const SRV = (i) => ({ skin: ['#e0a97f', '#f2c9a0', '#c98e62'][i % 3], hair: '#141414', hairStyle: 'side', hat: 'cap', hatColor: '#c8a060', coat: ['#4a7a8a', '#7a6a4a', '#5a5a7a'][i % 3], pants: '#3a3a3a', shoes: '#1a1a1a', seed: 40 + i });
const SRVS = [0, 1, 2].map(SRV);
const DOC = { skin: '#f2c9a0', hair: '#ccc', hairStyle: 'bald', beard: true, coat: '#3a5a4a', pants: '#2a2a2a', shoes: '#1a1a1a', seed: 50 };
const HEAD = (y, h) => y - h * 0.7545;
// ---------- props ----------
function mingHat(x, hy, h, col = '#1a1a1a', rot = 0) { const r = h * 0.17; g.save(); g.translate(x, hy); g.rotate(rot); ell(-r * 1.35, -r * 0.85, r * 0.42, r * 0.28, -0.35); ol(col, 4); ell(r * 1.35, -r * 0.85, r * 0.42, r * 0.28, 0.35); ol(col, 4);
  g.beginPath(); g.arc(0, -r * 0.5, r * 0.9, Math.PI, 0); g.closePath(); ol(col, 5); rr(-r, -r * 0.62, r * 2, r * 0.3, 6); ol(col, 5); line([[-r * 0.9, -r * 0.47], [r * 0.9, -r * 0.47]], 4, '#e8b830'); g.restore(); }
function helmet(x, hy, h) { const r = h * 0.17; g.save(); g.translate(x, hy); g.beginPath(); g.arc(0, -r * 0.35, r * 1.02, Math.PI, 0); g.closePath(); ol('#8a8a92', 5); rr(-r * 1.1, -r * 0.45, r * 2.2, r * 0.25, 6); ol('#6a6a72', 5);
  line([[0, -r * 1.35], [0, -r * 1.9]], 6); const f = Math.sin(K.t * 8) * 6; g.beginPath(); g.moveTo(0, -r * 1.9); g.quadraticCurveTo(r * 0.6 + f, -r * 2.4, r * 1.1, -r * 1.7); g.quadraticCurveTo(r * 0.4, -r * 1.9, 0, -r * 1.9); ol('#c0392b', 4); g.restore(); }
function strawHat(x, hy, h) { const r = h * 0.17; g.save(); g.translate(x, hy); poly([[-r * 1.7, -r * 0.4], [0, -r * 1.5], [r * 1.7, -r * 0.4]]); ol('#d8b060', 5); g.restore(); }
function roof(x, y, w, hh, col = '#e8b830') { g.beginPath(); g.moveTo(x - w / 2 - 70, y - 40); g.quadraticCurveTo(x - w / 2, y + 10, x - w / 2 + 50, y - hh * 0.2); g.lineTo(x - w / 2 + 130, y - hh); g.lineTo(x + w / 2 - 130, y - hh);
  g.lineTo(x + w / 2 - 50, y - hh * 0.2); g.quadraticCurveTo(x + w / 2, y + 10, x + w / 2 + 70, y - 40); g.closePath(); ol(col, 6); line([[x - w / 2 + 130, y - hh], [x + w / 2 - 130, y - hh]], 12); }
function hallBld(x, y, w, h, o = {}) { rr(x - w / 2, y - h, w, h, 2); ol(o.wall || '#b03a2e', 6); for (let i = 0; i <= 6; i++) { rr(x - w / 2 + 10 + i * (w - 40) / 6, y - h, 20, h, 4); ol('#8a2a22', 4); }
  if (o.gate) { rr(x - 110, y - h * 0.7, 220, h * 0.7, 100); ol('#5a2a1a', 6); for (let k = 0; k < 9; k++) { circ(x - 70 + (k % 3) * 70, y - h * 0.55 + Math.floor(k / 3) * 60, 9); ol('#e8b830', 3); } }
  roof(x, y - h + 10, w + 120, h * 0.42, o.roof); }
function throne(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-210, -560, 420, 420, 40); ol('#e8b830', 7); circ(0, -420, 70); ol('#c0392b', 6); circ(0, -420, 34); ol('#e8b830', 4);
  rr(-250, -190, 500, 70, 12); ol('#c8961a', 7); rr(-230, -130, 50, 130, 8); ol('#c8961a', 6); rr(180, -130, 50, 130, 8); ol('#c8961a', 6); g.restore(); }
function lantern(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 2 + x) * 6); g.scale(s, s); line([[0, -120], [0, -60]], 4); ell(0, 0, 50, 62); ol('#d8402a', 5); rr(-30, -66, 60, 12, 4); ol('#e8b830', 3); rr(-30, 54, 60, 12, 4); ol('#e8b830', 3); g.restore(); }
function tiger(x, y, s, t, o = {}) { const col = o.col || '#e8902a', dir = o.dir || 1; g.save(); g.translate(x, y); g.scale(s * dir, s);
  const wk = o.walk ? Math.sin(t * 8) : 0; [[-120, 0], [-80, 1.6], [90, 0.8], [130, 2.4]].forEach(([lx, ph]) => { g.save(); g.translate(lx, -110); g.rotate(o.walk ? Math.sin(t * 8 + ph) * 0.4 : 0); rr(-18, 0, 36, 110, 16); ol(col, 6); g.restore(); });
  g.beginPath(); g.moveTo(-170, -150); g.quadraticCurveTo(-260, -200 + Math.sin(t * 3) * 30, -300, -120 + Math.sin(t * 3 + 1) * 30); g.strokeStyle = OUT; g.lineWidth = 22; g.stroke(); g.strokeStyle = col; g.lineWidth = 12; g.stroke();
  ell(0, -150 - Math.abs(wk) * 4, 190, 75); ol(col, 7); g.save(); ell(0, -150, 190, 75); g.clip();
  if (o.spots) { for (let i = 0; i < 14; i++) { circ(-150 + R(i) * 300, -200 + R(i + 3) * 100, 12); ol('#5a3a1a', 0); } } else { for (let i = 0; i < 6; i++) line([[-130 + i * 50, -230], [-110 + i * 50, -170]], 12, '#2a1a10'); } g.restore();
  g.save(); g.translate(180, -200); g.rotate(o.roar ? -0.2 : Math.sin(t * 1.5) * 0.05); circ(0, 0, 72); ol(col, 7); circ(-45, -55, 20); ol(col, 5); circ(45, -55, 20); ol(col, 5); ell(10, 25, 40, 26); ol('#f6ecd8', 4);
  circ(-22, -12, 9); ol('#1a1a1a', 0); circ(32, -12, 9); ol('#1a1a1a', 0); ell(12, 12, 12, 8); ol('#3a1a1a', 0); if (o.roar) { ell(12, 44, 26, 20 * o.roar); ol('#8a1a2a', 4); } g.restore(); g.restore(); }
function elephant(x, y, s, t, dir = 1) { g.save(); g.translate(x, y); g.scale(s * dir, s); [[-150, 0], [-70, 1], [80, 2], [160, 3]].forEach(([lx, ph]) => { rr(lx - 34, -200, 68, 200, 20); ol('#8a9098', 6); });
  ell(0, -280, 240, 150); ol('#9aa0a8', 7); circ(230, -330, 115); ol('#9aa0a8', 7); ell(170, -320, 80, 115); ol('#8a9098', 6);
  const sw = Math.sin(t * 2) * 30; g.beginPath(); g.moveTo(300, -300); g.quadraticCurveTo(360 + sw, -150, 320 + sw * 1.5, -40); g.strokeStyle = OUT; g.lineWidth = 50; g.lineCap = 'round'; g.stroke(); g.strokeStyle = '#9aa0a8'; g.lineWidth = 36; g.stroke();
  line([[290, -260], [350, -230]], 14, '#f6f0e0'); circ(260, -360, 10); ol('#1a1a1a', 0); g.restore(); }
function horse(x, y, s, t, o = {}) { const run = o.run || 0, col = o.col || '#6a4a2e', dark = '#4a3020'; g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s);
  const bob = run ? Math.abs(Math.sin(t * 9)) * 18 * run : Math.sin(t * 2) * 2; g.translate(0, -bob);
  [[-105, 0], [-75, 1.7], [85, 0.9], [115, 2.6]].forEach(([lx, ph]) => { const a = run ? Math.sin(t * 18 + ph) * 0.55 * run : 0; g.save(); g.translate(lx, -175); g.rotate(a); rr(-13, 0, 26, 175, 12); ol(dark, 6); g.restore(); });
  g.save(); g.translate(-150, -230); g.rotate(-0.6 + Math.sin(t * 6) * 0.15); poly([[0, 0], [-30, 40], [-24, 120], [8, 50]]); ol('#1a120c', 5); g.restore();
  ell(0, -215, 160, 72); ol(col, 7); rr(-70, -290, 120, 40, 12); ol(o.cloth || '#c0392b', 5);
  g.save(); g.translate(115, -245); g.rotate(run ? -0.25 : 0); poly([[-30, 20], [40, 30], [95, -120], [45, -150]]); ol(col, 7); g.save(); g.translate(80, -150); g.rotate(0.55); ell(40, 0, 70, 34); ol(col, 7); g.restore();
  circ(78, -162, 8); ol('#fff', 3); poly([[50, -170], [62, -215], [72, -168]]); ol(col, 5); g.restore(); if (o.rider) o.rider(); g.restore(); }
const RIDE = (t, ex = {}) => pose('sit', t, Object.assign({ armR: -1.2, elbR: 1.0 }, ex));
function rider(d, P, t, ex, hatFn) { person(-10, -150, 330, d, P, { expr: ex, look: 0.5, shadow: false }, t); if (hatFn) hatFn(-10, HEAD(-150, 330), 330); }
function boat(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.moveTo(-330, -90); g.quadraticCurveTo(-300, 40, -180, 50); g.lineTo(180, 50); g.quadraticCurveTo(300, 40, 340, -100); g.lineTo(-330, -90); ol('#8a5a2a', 7);
  line([[-300, -60], [300, -60]], 5, '#6a4020'); g.restore(); }
function water(t, y0 = 1000, o = {}) { g.fillStyle = o.col || '#4a8ab0'; g.fillRect(-9000, y0, 18000, 4000); line([[-9000, y0], [9000, y0]], 6);
  for (let i = 0; i < 40; i++) { const x = ((-3000 + i * 160 + t * 40 * (i % 2 ? 1 : -1)) % 6000) - 1500, y = y0 + 60 + (i % 8) * 90; line([[x, y], [x + 60, y - 10], [x + 120, y]], 5, 'rgba(255,255,255,0.45)'); } }
function splash(x, y, k, s = 1) { if (k <= 0 || k >= 1) return; for (let i = 0; i < 16; i++) { const a = -Math.PI * (0.1 + 0.8 * R(i)), v = (300 + R(i + 2) * 400) * s, px = x + Math.cos(a) * v * k, py = y + Math.sin(a) * v * k + 900 * k * k * s;
    g.globalAlpha = 1 - k; circ(px, py, (14 + R(i + 4) * 18) * s); ol('#d8f0ff', 4); } g.globalAlpha = 1; puff(x, y, 1.4 * s, k, '#e8f6ff'); }
function rod(x, y, s, t, bite = 0) { line([[x, y], [x + 300 * s, y - 260 * s]], 7, '#6a4020'); const ex = x + 300 * s, ey = y - 260 * s; line([[ex, ey], [ex + 40 * s, y + 220 * s + Math.sin(t * 3) * 10 - bite * 40]], 2, '#333'); }
function goblet(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-40, -130], [40, -130], [20, -60], [-20, -60]]); ol('#c8a04a', 5); rr(-6, -60, 12, 50, 4); ol('#c8a04a', 4); ell(0, -8, 36, 10); ol('#c8a04a', 4); g.restore(); }
function jar(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-30, -170); g.quadraticCurveTo(-110, -80, -60, 0); g.lineTo(60, 0); g.quadraticCurveTo(110, -80, 30, -170); g.closePath(); ol('#e8e0cc', 6); rr(-40, -190, 80, 26, 8); ol('#2f5a8a', 5); circ(0, -90, 30); ol('#2f5a8a', 4); g.restore(); }
function bed(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-440, -460, 50, 460, 8); ol('#7a2a1a', 6); rr(390, -320, 50, 320, 8); ol('#7a2a1a', 6); rr(-420, -200, 840, 90, 10); ol('#8a3a22', 6); rr(-400, -250, 800, 60, 20); ol('#efe8d6', 6); g.restore(); }
function blanket(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 20) * 3); g.scale(s, s); g.beginPath(); g.moveTo(-180, -300); g.quadraticCurveTo(80, -360, 380, -300); g.lineTo(380, -220); g.lineTo(-180, -220); g.closePath(); ol('#e8b830', 6); g.restore(); }
function blossoms(t, n = 30) { for (let i = 0; i < n; i++) { const x = ((R(i) * 2400 + t * 60) % 2400) - 1200, y = ((R(i + 3) * 2400 + t * (90 + R(i) * 60)) % 2400) - 600; g.save(); g.translate(x, y); g.rotate(t * 2 + i); ell(0, 0, 14, 9); ol('#f6b8c8', 2); g.restore(); } }
function coin(x, y, s) { circ(x, y, 22 * s); ol('#f2c23a', 4); rr(x - 6 * s, y - 6 * s, 12 * s, 12 * s, 2); ol('#8a6a1a', 0); }
function stall(x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); rr(-220, -200, 440, 200, 8); ol('#8a5a2a', 6); for (let i = 0; i < 6; i++) { circ(-170 + i * 68, -225, 30); ol(['#e8582a', '#f2c23a', '#7ab04a'][i % 3], 4); }
  line([[-230, -200], [-230, -560]], 10, '#5a3a1a'); line([[230, -200], [230, -560]], 10, '#5a3a1a'); poly([[-280, -560], [280, -560], [240, -460], [-240, -460]]); ol(col, 6); g.restore(); }
// ---------- sets ----------
function palace(t, o = {}) { sky(o.top || '#8ab8e0', o.bot || '#f6dcb0'); L(0.1, () => clouds(t, -900, 4, 1)); L(0.3, () => { for (let i = 0; i < 5; i++) { roof(-1400 + i * 700, 640, 600, 160, '#d8a830'); rr(-1650 + i * 700, 640, 500, 300, 2); ol('#a83a2e', 5); } });
  L(0.65, () => { rr(-3000, 560, 6000, 440, 2); ol('#b03a2e', 6); hallBld(0, 760, 900, 520, { gate: true }); }); L(1, () => { g.fillStyle = '#d8c8a8'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6);
    for (let i = -20; i < 20; i++) line([[i * 220, 1000], [i * 330, 2400]], 3, 'rgba(0,0,0,0.12)'); }); if (o.blossom) L(1.2, () => blossoms(t)); }
function hall(t, o = {}) { const dark = o.dark || 0; g.fillStyle = o.wall || '#8a2a22'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.5, () => { for (let i = -4; i <= 4; i++) { rr(i * 360 - 30, -800, 60, 1800, 10); ol('#b03a2e', 5); line([[i * 360 - 30, -200], [i * 360 + 30, -200]], 8, '#e8b830'); } for (let i = -3; i <= 3; i += 2) lantern(i * 360 + 180, 0, 1.2, t); });
  L(0.85, () => { rr(-700, 880, 1400, 120, 6); ol('#c8961a', 6); rr(-560, 790, 1120, 90, 6); ol('#e8b830', 6); if (o.throne !== false) throne(0, 790, 1.0); });
  L(1, () => { g.fillStyle = '#5a3a2a'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); for (let i = -20; i < 20; i++) line([[i * 240, 1000], [i * 360, 2400]], 3, 'rgba(0,0,0,0.2)'); });
  if (dark) screen(() => { g.fillStyle = `rgba(15,10,30,${dark})`; g.fillRect(0, 0, W, H); }); }
function zoo(t) { sky('#9cc8e8', '#f0e8c0'); L(0.1, () => clouds(t, -900, 3, 1)); L(0.35, () => { rr(-3000, 640, 6000, 300, 2); ol('#b03a2e', 6); for (let i = 0; i < 6; i++) roof(-1500 + i * 620, 640, 520, 140, '#d8a830'); for (let i = 0; i < 8; i++) tree(-1800 + i * 500, 960, 0.9, i, t); });
  L(1, () => { g.fillStyle = '#9fb27e'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function plains(t, o = {}) { sky(o.top || '#8ab8e0', o.bot || '#f4e0b0'); L(0.1, () => clouds(t, -900, 4, 1)); L(0.3, () => { g.fillStyle = o.hill || '#8aa878'; g.beginPath(); g.moveTo(-9000, 950); for (let k = -9000; k <= 9000; k += 700) g.quadraticCurveTo(k + 350, 640 + R(k * 0.01) * 200, k + 700, 950); g.lineTo(9000, 3000); g.lineTo(-9000, 3000); g.closePath(); ol(o.hill || '#8aa878', 5); });
  L(1, () => { g.fillStyle = o.gr || '#b8c27a'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 80; i++) { ell(-10000 + i * 260, 1100 + R(i) * 500, 40, 8); ol('#a0ac68', 0); } }); }
function river(t, o = {}) { const dusk = o.dusk ?? 1; sky(dusk ? '#e8906a' : '#8ab8e0', dusk ? '#f6d090' : '#f4e0b0'); L(0.05, () => { circ(300, 300, 120); ol('#ffd890', 0); }); L(0.1, () => clouds(t, -900, 3, 1));
  L(0.3, () => { g.fillStyle = '#7a9a6a'; g.beginPath(); g.moveTo(-6000, 920); for (let k = -6000; k <= 6000; k += 600) g.quadraticCurveTo(k + 300, 620 + R(k * 0.02) * 160, k + 600, 920); g.lineTo(6000, 960); g.lineTo(-6000, 960); g.closePath(); ol('#7a9a6a', 5); });
  L(1, () => { water(t, 960); g.fillStyle = '#b89a6a'; g.beginPath(); g.moveTo(-9000, 960); g.lineTo(-420, 960); g.quadraticCurveTo(-300, 1100, -380, 1300); g.lineTo(-9000, 1300); g.closePath(); ol('#b89a6a', 6); tree(-700, 980, 1.1, 3, t); }); }
function bedroom(t) { g.fillStyle = '#4a2a3a'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9); L(0.6, () => { rr(-300, 0, 600, 420, 10); ol('#2a3a6a', 8); line([[0, 0], [0, 420]], 6); line([[-300, 210], [300, 210]], 6); circ(160, 110, 50); ol('#f4f0d8', 0); lantern(-520, 200, 1.1, t); lantern(520, 200, 1.1, t); });
  L(1, () => { g.fillStyle = '#3a2a22'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #66', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { screen(() => { g.globalAlpha = a; rr(140, y - 60, 800, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, 58, '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
const emp = (x, y, h, P, ex, t, o = {}) => { person(x, y, h, o.d || EMP, P, { expr: ex, look: o.look ?? 0, talk: o.talk }, t, o.flip); (o.hat || mingHat)(x + (o.hx || 0), HEAD(y, h), h); };
// ---------- shots ----------
// P0 hook: emperor before the palace gate, then wobbling in a tiny boat
sh(0, 0, (t, u, lt) => { camPath([0, 680, 0.9], [0, 720, 1.1], u); palace(t); L(1, () => { emp(0, 1000, 640, pose('proud', t), 'smug', t); crowdRow(t, -800, 1250, 2, 480, 1600, { cast: MINS, pose: () => 'plead', expr: () => 'happy', noflip: true }); });
  popText('EMPERADOR DE CHINA', 380, lt, 0, '#fff', 84); tag(); });
sh(0, 0.55, (t, u, lt) => { camPath([0, 760, 1.05], [0, 780, 1.2], u); handheld(t, 5); river(t); const r = Math.sin(t * 5) * 0.12; L(1, () => { g.save(); g.translate(150, 1010); g.rotate(r);
    emp(0, -60, 420, pose('shock', t), 'scared', t); boat(0, 0, 0.8); g.restore(); }); popText('…Y LO VENCIÓ UN BOTE', 420, lt, 0.05, '#ff4a5a', 80); tag(); }, 1);
// P1 1505: palace, bowing court
sh(1, 0, (t, u, lt) => { camPath([0, 500, 0.7], [0, 600, 0.85], u); palace(t); L(1, () => crowdRow(t, -560, 1150, 6, 420, 220, { cast: MINS, pose: () => 'crouch', expr: () => 'neutral', noflip: true }));
  bigText('CHINA, 1505', 380, seg(lt, 0.05, 0.3), '#fff', 110); });
// P1b 13-year-old on a huge throne
sh(1, 0.5, (t, u, lt) => { camPath([0, 640, 0.85], [0, 660, 1.0], u); hall(t); const k = ease(seg(lt, 0, 0.8)); L(1, () => { const hb = lerp(1000, 650, k); emp(lerp(-400, 0, k), hb, 360, pose(k < 1 ? 'climb' : 'sit', t), 'happy', t, { d: KID });
    crowdRow(t, -560, 1250, 2, 470, 1120, { cast: MINS, pose: () => 'clap', expr: () => 'smile', noflip: true }); }); popText('¡13 AÑOS!', 360, lt, 0.3, '#ffd23f', 110); });
// P2 Zhengde bored on the throne, pushes away scrolls
sh(2, 0, (t, u, lt) => { camPath([0, 620, 0.95], [0, 600, 1.05], u); hall(t); L(1, () => { emp(0, 650, 400, pose('sit', t, { armR: -1.6, elbR: 0.2 + Math.sin(t * 6) * 0.3 }), 'smug', t);
    person(-380, 1000, 560, MIN(0), pose('plead', t), { expr: 'worried', look: 1, talk: true }, t); person(380, 1000, 560, MIN(1), pose('carry', t), { expr: 'shock', look: -1 }, t, true); rr(300, 680, 160, 60, 20); ol('#f4ecd0', 5); });
  nameCard('EMPERADOR ZHENGDE', seg(lt, 0.2, 0.5), 1600); });
// P3 menagerie: tigers, leopards, elephants; camera pans with the emperor
sh(3, 0, (t, u, lt) => { const x = lerp(-700, 700, ease(u)); camTo(x, 640, 0.75); zoo(t); L(1, () => { elephant(-900, 1000, 0.9, t); tiger(-60, 1000, 1.0, t, { walk: 1 }); tiger(820, 1000, 0.95, t, { spots: 1, col: '#e8c060', dir: -1 });
    emp(x - 60, 1050, 560, pose('walk', t), 'happy', t); }); popText('TIGRES', 500, lt, 0.4, '#ffd23f', 90); if (lt > 1.2) popText('LEOPARDOS', 620, lt, 1.2, '#ffd23f', 80); if (lt > 2.0) popText('ELEFANTES', 740, lt, 2.0, '#ffd23f', 76); });
// P4 ministers horrified while he pets a tiger
sh(4, 0, (t, u, lt) => { camPath([0, 640, 0.85], [80, 660, 0.95], u); zoo(t); L(1, () => { tiger(250, 1000, 1.0, t, { roar: Math.max(0, Math.sin(t * 2)) }); emp(-60, 1000, 560, pose('point', t, { armR: -1.0, elbR: -0.2 }), 'grin', t);
    crowdRow(t, -560, 1300, 3, 480, 300, { cast: MINS, pose: () => 'shock', expr: () => 'shock', noflip: true }); }); shakeAt(t, st(4) + 0.4, 14); });
// P5 fake market inside the palace
sh(5, 0, (t, u, lt) => { camPath([0, 620, 0.85], [0, 660, 1.0], u); palace(t); L(1, () => { stall(0, 1000, 1.0, '#c0392b'); emp(0, 860, 440, pose('point', t, { armR: -1.4 }), 'grin', t, { d: MER, hat: strawHat, talk: true }); });
  nameCard('UN MERCADO FALSO', seg(lt, 0.3, 0.6), 1580); });
sh(5, 0.5, (t, u, lt) => { camPath([-100, 660, 0.95], [100, 660, 1.0], u); palace(t); const k = seg(lt, 0.2, 1.0); L(1, () => { stall(250, 1000, 0.9, '#c0392b'); emp(250, 870, 400, pose('carry', t), 'happy', t, { d: MER, hat: strawHat });
    person(-280, 1000, 560, MIN(2), pose('carry', t), { expr: 'sad', look: 1 }, t); coin(lerp(-200, 200, k), 700 - Math.sin(k * Math.PI) * 200, 1.2); }); popText('¡A COMPRAR!', 420, lt, 0.2, '#fff', 90); });
// P6 alter ego: General Zhu Shou
sh(6, 0, (t, u, lt) => { camPath([0, 600, 0.8], [0, 660, 1.0], u); plains(t); L(1, () => { crowdRow(t, -700, 1000, 7, 450, 230, { cast: SOLS, pose: () => 'proud', expr: () => 'determined', noflip: true }); emp(0, 1150, 620, pose('point', t, { armR: -2.4 }), 'determined', t, { d: GEN, hat: helmet }); });
  shakeAt(t, st(6) + 0.6, 12); nameCard('"GENERAL ZHU SHOU"', seg(lt, 0.5, 0.8), 1620); });
// P7 emperor (on throne) gives orders to the general (himself), general salutes
sh(7, 0, (t, u, lt) => { camPath([0, 640, 0.82], [0, 660, 0.9], u); hall(t); L(1, () => { emp(-250, 1000, 560, pose('point', t, { armR: -1.6 }), 'angry', t, { talk: lt < dur(7) * 0.5 });
    emp(260, 1000, 560, lt < dur(7) * 0.5 ? pose('stand', t) : pose('stamp', t, { armR: -2.6, elbR: -1.4 }), lt < dur(7) * 0.5 ? 'worried' : 'determined', t, { d: GEN, hat: helmet, flip: true }); });
  popText('ÓRDENES…', 380, lt, 0.1, '#fff', 90); if (lt > dur(7) * 0.5) popText('…A SÍ MISMO', 500, lt, dur(7) * 0.5, '#ffd23f', 90); });
// P8 riding with soldiers, camera follows
sh(8, 0, (t, u, lt) => { const x = lerp(-800, 900, u); camTo(x - 100, 740, 0.85); plains(t); L(1, () => { for (let i = 0; i < 4; i++) { const hx = x + 250 - i * 340, d = i === 0 ? GEN : SOLS[i];
    horse(hx, 1000 + (i % 2) * 40, 0.9, t + i * 0.3, { run: 1, col: ['#f0ead8', '#3a2a1a', '#8a6a4a', '#5a3a22'][i], rider: () => rider(d, RIDE(t, { lean: -0.2 }), t, 'determined', i === 0 ? helmet : null) }); } });
  speedLines(t, 'h', 0.6); popText('MESES FUERA', 420, lt, 0.4, '#fff', 90); }, 1);
// P9 ministers kneel before the empty throne
sh(9, 0, (t, u, lt) => { camPath([0, 640, 0.8], [0, 700, 0.95], u); hall(t); L(1, () => crowdRow(t, -560, 1050, 5, 470, 280, { cast: MINS, pose: () => 'plead', expr: () => 'sad', talk: true, noflip: true }));
  popText('¡VUELVA, MAJESTAD!', 400, lt, 0.2, '#fff', 84); if (lt > dur(9) * 0.6) { screen(() => { txt('…NO', W / 2, 560, 110, '#ff4a5a', 16); }); } });
// P10 1520: procession returning from the south
sh(10, 0, (t, u, lt) => { const x = lerp(-300, 500, u); camTo(x, 680, 0.8); plains(t, { top: '#e0a070', bot: '#f6d8a0' }); L(1, () => { horse(x + 80, 1000, 0.95, t, { rider: () => rider(EMP, RIDE(t), t, 'happy', mingHat) });
    crowdRow(t, x - 700, 1080, 3, 440, 200, { cast: SOLS, pose: () => 'walk', expr: () => 'neutral', noflip: true }); crowdRow(t, x + 400, 1080, 2, 440, 200, { cast: SRVS, pose: () => 'walk', expr: () => 'neutral', noflip: true }); });
  bigText('1520', 380, seg(lt, 0.05, 0.3), '#fff', 120); });
// P11 fishing at the river, drinking
sh(11, 0, (t, u, lt) => { camPath([-450, 700, 0.85], [-400, 720, 1.0], u); river(t); L(1, () => { jar(-780, 1000, 0.8); const P = pose('stand', t, { tilt: Math.sin(t * 2) * 0.15, armL: 1.2, elbL: -1.6 });
    emp(-560, 1000, 560, P, 'grin', t); goblet(-510, 650, 0.6, Math.sin(t * 2) * 0.3); rod(-620, 760, 1.0, t); }); if (lt > dur(11) * 0.5) popText('MUCHO VINO', 420, lt, dur(11) * 0.5, '#ffd23f', 90); });
// P12 alone in a small boat
sh(12, 0, (t, u, lt) => { camPath([-200, 760, 0.9], [-80, 780, 1.0], u); river(t); const k = ease(seg(lt, 0, 1.0)); L(1, () => { crowdRow(t, -640, 1000, 2, 480, 200, { cast: SRVS, pose: () => 'plead', expr: () => 'worried', look: 1, noflip: true });
    g.save(); g.translate(60, 1010); g.rotate(Math.sin(t * 3) * 0.05 * k); boat(0, 0, 0.85); emp(lerp(-480, 0, k), lerp(-10, -50, k), 420, pose(k < 1 ? 'walk' : 'stand', t), 'happy', t); g.restore(); }); popText('SOLO', 420, lt, 0.4, '#fff', 100); });
// P13 the boat rocks, he falls in: splash (climax)
sh(13, 0, (t, u, lt) => { camPath([60, 780, 1.0], [60, 800, 1.15], u); river(t); const tf = dur(13) * 0.5, k = seg(lt, tf - 0.3, tf + 0.25), r = Math.sin(t * 7) * (0.08 + 0.25 * seg(lt, 0, tf));
  L(1, () => { g.save(); g.translate(60, 1010); g.rotate(r); if (k < 1) { g.save(); g.translate(lerp(0, 220, k), lerp(-50, 300, easeIn(k))); g.rotate(k * 1.6); emp(0, 0, 420, pose(k > 0 ? 'fall' : 'shock', t), 'scared', t); g.restore(); } boat(0, 0, 0.85); g.restore();
    splash(330, 980, seg(lt, tf, tf + 1.0), 1.2); if (lt > tf + 0.3) mingHat(330 + Math.sin(t * 2) * 20, 990, 420, '#1a1a1a', Math.sin(t * 2) * 0.3); }); shakeAt(t, st(13) + tf, 40); if (lt > tf) popText('¡SPLASH!', 420, lt, tf, '#fff', 110); }, 1);
// P14 servants pull him out
sh(14, 0, (t, u, lt) => { camPath([-300, 760, 0.9], [-250, 760, 1.0], u); river(t); const k = ease(seg(lt, 0.1, 1.2)); L(1, () => { line([[-420, 760], [lerp(150, -60, k), 990]], 12, '#6a4020');
    crowdRow(t, -760, 1000, 2, 500, 200, { cast: SRVS, pose: () => 'carry', expr: () => 'determined', look: 1, noflip: true }); g.save(); g.translate(lerp(150, -230, k), lerp(1150, 1000, k)); person(0, 0, 460, WET, pose('plead', t), { expr: 'scared' }, t); g.restore(); }); });
sh(14, 0.5, (t, u, lt) => { camPath([-560, 740, 0.95], [-560, 760, 1.05], u); river(t); L(1, () => { emp(-560, 1000, 520, pose('proud', t), 'grin', t, { d: WET });
    for (let i = 0; i < 5; i++) { const ph = (t * 1.5 + i / 5) % 1; g.globalAlpha = 1 - ph; ell(-640 + i * 40, 700 + ph * 300, 8, 14); ol('#8ad0ff', 3); g.globalAlpha = 1; }
    crowdRow(t, -900, 1250, 2, 470, 680, { cast: SRVS, pose: () => 'clap', expr: () => 'smile', noflip: true }); }); popText('"ESTOY BIEN"', 420, lt, 0.2, '#fff', 90); });
// P15 the cold water makes him ill
sh(15, 0, (t, u, lt) => { camPath([0, 760, 0.95], [-40, 770, 1.1], u); bedroom(t); handheld(t, 3); L(1, () => { bed(0, 1000, 1.0); g.save(); g.translate(-160, 745); g.rotate(-Math.PI / 2); person(0, 0, 440, EMP, pose('stand', t), { expr: 'pain', shadow: false }, t); g.restore();
    blanket(0, 1000, 1.0, t); person(380, 1000, 560, DOC, pose('think', t), { expr: 'worried', look: -1 }, t, true); }); tint('60,90,160', 0.18); popText('FIEBRE', 420, lt, 0.3, '#8ad0ff', 110); });
// P16 spring 1521: blossoms over the palace
sh(16, 0, (t, u, lt) => { camPath([0, 500, 0.7], [0, 560, 0.8], u); palace(t, { blossom: true, top: '#a8c8e8', bot: '#f8e0e0' }); L(1, () => tree(-600, 1000, 1.3, 7, t)); nameCard('PRIMAVERA DE 1521', seg(lt, 0.2, 0.5), 1500); });
// P16b empty throne, hat resting on the seat, lanterns dim
sh(16, 0.5, (t, u, lt) => { camPath([0, 600, 0.9], [0, 620, 1.15], u); hall(t, { dark: 0.45 }); L(0.85, () => mingHat(0, 640, 420, '#1a1a1a', 0.1)); smoke(0, 500, t, 1); });
// P17 29 years old, no heir: ministers around the empty throne
sh(17, 0, (t, u, lt) => { camPath([0, 640, 0.8], [0, 660, 0.9], u); hall(t, { dark: 0.3 }); L(1, () => crowdRow(t, -560, 1100, 5, 470, 280, { cast: MINS, pose: () => 'think', expr: () => 'sad', noflip: true }));
  popText('29 AÑOS', 380, lt, 0.1, '#fff', 120); if (lt > dur(17) * 0.5) popText('SIN HIJOS', 520, lt, dur(17) * 0.5, '#ff4a5a', 100); });
// P18 payoff: tigers ok... boat not
sh(18, 0, (t, u, lt) => { camPath([0, 640, 0.85], [0, 660, 0.95], u); zoo(t); L(1, () => { tiger(220, 1000, 1.0, t); emp(-180, 1000, 560, pose('proud', t), 'smug', t); }); popText('VIVÍA ENTRE TIGRES…', 400, lt, 0.1, '#fff', 76); });
sh(18, 0.5, (t, u, lt) => { camPath([0, 780, 1.0], [0, 790, 1.2], u); river(t); L(1, () => boat(0, 1010, 0.9, Math.sin(t * 2) * 0.06)); popText('…Y LO VENCIÓ UN BOTE', 420, lt, 0.05, '#ff4a5a', 76); }, 1);
// P19 question: servants staring at the empty boat at sunset
sh(19, 0, (t, u, lt) => { camPath([-350, 740, 0.85], [-300, 760, 0.95], u); river(t); L(1, () => { boat(200, 1010, 0.8, Math.sin(t * 2) * 0.06); crowdRow(t, -800, 1000, 2, 500, 260, { cast: SRVS, pose: () => 'point', expr: () => 'worried', look: 1, noflip: true }); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 400); g.scale(k, k); txt('¿LE HABRÍAS DICHO', 0, -60, 84, '#fff', 16); txt('QUE NO?', 0, 60, 110, '#ffd23f', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

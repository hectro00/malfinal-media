// Adolfo Federico de Suecia (1710–1771): rey sin poder (el parlamento usaba un sello con su firma), hacía cajitas de rapé; murió el 12 feb 1771 tras un banquete y, según los relatos, 14 semlas (engine4). Own designs; death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree, building, lamp } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, smoke, frost, CROWD } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const KING = { skin: '#f2c9a0', hair: '#ece6da', hairStyle: 'curly', coat: '#2a4a8a', pants: '#efe4cc', shoes: '#1b1b1b', seed: 1 };
const QUEEN = { skin: '#f5d2b3', hair: '#d8d0c4', hairStyle: 'bun', dress: true, coat: '#8a2a4a', pants: '#8a2a4a', shoes: '#1b1b1b', seed: 4 };
const NOBLE = (i) => ({ skin: ['#e0a97f', '#f2c9a0', '#c98e62', '#f5d2b3'][i % 4], hair: ['#ddd', '#5a3b22', '#ece6da', '#2b1d14'][i % 4], hairStyle: ['curly', 'side', 'curly', 'bald'][i % 4], hat: ['bicorne', null, 'bicorne', null][i % 4], hatColor: '#1a1a22',
  coat: ['#3a3a40', '#5a2a2a', '#2f4a3a', '#4a3a5a'][i % 4], pants: '#e8dcc0', shoes: '#111', mustache: i % 3 === 0, seed: 30 + i });
const NOBS = [0, 1, 2, 3, 4, 5].map(NOBLE);
const SERV = (i) => ({ skin: ['#f2c9a0', '#e0a97f'][i % 2], hair: '#5a3b22', hairStyle: 'side', coat: '#e8e0cc', pants: '#2a2a30', shoes: '#111', jacket: false, seed: 50 + i });
const GUARD = (i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62'][i % 3], hair: '#3a2a1a', hairStyle: 'side', hat: 'kepi', hatColor: '#1a2a4a', coat: '#2a4a8a', pants: '#e8dcc0', shoes: '#222', mustache: i % 2 === 0, seed: 60 + i });
const crownAt = (x, y, w) => { g.save(); g.translate(x, y); poly([[-w / 2, 0], [w / 2, 0], [w / 2, -w * 0.55], [w * 0.25, -w * 0.25], [0, -w * 0.6], [-w * 0.25, -w * 0.25], [-w / 2, -w * 0.55]]); ol('#f2c23a', 5); circ(0, -w * 0.14, w * 0.08); ol('#d0302f', 3); g.restore(); };
function king(x, y, h, P, ex, t, o = {}) { person(x, y, h, o.d || KING, P, { expr: ex, look: o.look ?? 0, talk: o.talk, sweat: o.sweat, hold: o.hold }, t, o.flip);
  if (o.crown === false) return; const sc = h / 300, hy = y - (P.jump || 0) * sc, top = -93 - (P.bob || 0) * 0.3 - 90 - 51 * 0.85 - 51 * 0.72;
  g.save(); g.translate(x, hy); g.rotate((o.flip ? -1 : 1) * (P.lean || 0)); crownAt(0, top * sc, 64 * sc); g.restore(); }
// ---------- props ----------
function semla(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  ell(0, 10, 100, 46); ol('#d8964a', 6); g.beginPath(); g.moveTo(-96, -6); for (let i = 0; i <= 8; i++) g.quadraticCurveTo(-96 + i * 24 - 12, -46 - (i % 2) * 14, -96 + i * 24, -24); g.lineTo(96, -6); g.closePath(); ol('#fbf7ee', 5);
  g.beginPath(); g.moveTo(-70, -36); g.quadraticCurveTo(0, -120, 70, -36); g.closePath(); ol('#e0a050', 5); for (let i = 0; i < 9; i++) { circ(-40 + R(i) * 80, -60 + R(i + 3) * 24, 4); ol('#ffffff', 0); } g.restore(); }
function bowl(x, y, s, milk = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-150, -40); g.quadraticCurveTo(-140, 70, 0, 74); g.quadraticCurveTo(140, 70, 150, -40); g.closePath(); ol('#f4f0e6', 6); line([[-150, -40], [150, -40]], 6);
  if (milk) { ell(0, -40, 140, 18); ol('#fffdf6', 4); } for (let i = 0; i < 6; i++) line([[-110 + i * 44, 10], [-100 + i * 44, 30]], 4, '#4a7ac0'); g.restore(); }
function steam(x, y, t, s = 1) { for (let k = 0; k < 3; k++) { const ph = (t * 0.5 + k / 3) % 1; g.globalAlpha = 0.7 * (1 - ph); line([[x + (k - 1) * 40 * s, y - ph * 160 * s], [x + (k - 1) * 40 * s + Math.sin(ph * 8 + k) * 18 * s, y - ph * 160 * s - 60 * s]], 6 * s, '#ffffff'); } g.globalAlpha = 1; }
function plate(x, y, s, empty = true) { ell(x, y, 110 * s, 30 * s); ol('#f4f0e6', 5); ell(x, y - 2 * s, 70 * s, 17 * s); ol('#e8e2d4', 3); if (!empty) semla(x, y - 26 * s, 0.6 * s); }
function plates(x, y, n, s = 1) { for (let i = 0; i < n; i++) plate(x, y - i * 22 * s, s); }
function snuffbox(x, y, s, col = '#c8961a', open = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-60, -36, 120, 50, 14); ol(col, 5); g.save(); g.translate(-60, -36); g.rotate(-open * 1.2); rr(0, -16, 120, 20, 8); ol(col, 5); g.restore(); circ(0, -12, 10); ol('#f4ecd0', 3); g.restore(); }
function flag(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -420]], 8, '#5a4030'); g.beginPath(); const wv = (k) => Math.sin(t * 6 - k * 0.8) * 10;
  g.moveTo(0, -420); for (let k = 0; k <= 6; k++) g.lineTo(k * 36, -420 + wv(k)); for (let k = 6; k >= 0; k--) g.lineTo(k * 36, -290 + wv(k)); g.closePath(); ol('#2a6ab8', 5);
  g.beginPath(); for (let k = 0; k <= 6; k++) g.lineTo(k * 36, -366 + wv(k)); g.lineWidth = 20; g.strokeStyle = '#f2c23a'; g.stroke(); line([[76, -420 + wv(2)], [76, -290 + wv(2)]], 20, '#f2c23a'); g.restore(); }
function lobster(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 90, 34); ol('#d8402a', 5); for (let i = 0; i < 3; i++) line([[-40 + i * 40, -30], [-40 + i * 40, 30]], 3, '#9a2a1a'); for (const sx of [-1, 1]) { line([[sx * 70, -20], [sx * 120, -60]], 8, '#c8381a'); ell(sx * 135, -72, 26, 16, sx * 0.6); ol('#d8402a', 4); } g.restore(); }
function caviar(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-60, -10); g.quadraticCurveTo(0, 60, 60, -10); g.closePath(); ol('#c8ccd2', 5); for (let i = 0; i < 14; i++) { circ(-44 + (i % 7) * 15, -16 - Math.floor(i / 7) * 10, 7); ol('#1a1a22', 2); } g.restore(); }
function kraut(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 80, 22); ol('#f4f0e6', 5); for (let i = 0; i < 10; i++) line([[-55 + i * 12, -6], [-45 + i * 12, -34 - R(i) * 14]], 4, '#d8c860'); g.restore(); }
function herring(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 80, 22); ol('#f4f0e6', 5); for (let k = 0; k < 2; k++) { ell(-10, -14 - k * 14, 60, 12); ol('#a89070', 4); poly([[48, -14 - k * 14], [78, -28 - k * 14], [78, 0 - k * 14]]); ol('#a89070', 4); } g.restore(); }
function champagne(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-26, -200, 52, 200, 14); ol('#2f5a3a', 5); rr(-12, -260, 24, 70, 6); ol('#2f5a3a', 5); rr(-14, -272, 28, 24, 6); ol('#e8c34a', 4); rr(-24, -140, 48, 60, 6); ol('#f4ecd0', 3);
  g.beginPath(); g.moveTo(60, -150); g.lineTo(120, -150); g.lineTo(96, -80); g.lineTo(84, -80); g.closePath(); ol('#f8e8a0', 4); line([[90, -80], [90, -20]], 5); line([[66, -18], [114, -18]], 5); for (let i = 0; i < 4; i++) { const ph = (t * 0.9 + i / 4) % 1; circ(84 + i * 5, -96 - ph * 44, 3); ol('#ffffff', 0); } g.restore(); }
function candelabra(x, y, s, t, out = false) { g.save(); g.translate(x, y); g.scale(s, s); rr(-8, -160, 16, 160, 4); ol('#e8c34a', 4); line([[-70, -150], [70, -150]], 8, '#e8c34a'); for (const cx of [-70, 0, 70]) { rr(cx - 10, -220, 20, 60, 4); ol('#f8f2e0', 4); if (!out) { ell(cx, -236 + Math.sin(t * 9 + cx) * 2, 8, 16); ol('#ffd060', 3); } else smoke(cx, -230, t + cx * 0.01, 0.35); } g.restore(); }
// ---------- sets ----------
function hall(t, o = {}) { g.fillStyle = o.wall || '#3a5a8a'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { for (let i = -3; i <= 3; i++) { rr(i * 520 - 40, -700, 80, 1700, 6); ol('#e8d8a8', 5); } for (const wx of [-780, 780]) { rr(wx - 150, -300, 300, 640, 150); ol(o.night ? '#1a2240' : '#c8dcf0', 8); line([[wx, -300], [wx, 340]], 5); line([[wx - 150, 40], [wx + 150, 40]], 5); }
    rr(-180, -320, 360, 440, 8); ol('#c8961a', 10); rr(-150, -290, 300, 380, 4); ol('#6a4a3a', 4); circ(0, -160, 60); ol('#f2c9a0', 4); rr(-80, -90, 160, 170, 20); ol('#2a4a8a', 4);
    line([[0, -900], [0, -620]], 5, '#c8961a'); ell(0, -600, 120, 30); ol('#e8c34a', 5); for (let i = -2; i <= 2; i++) { ell(i * 50, -626 + Math.sin(t * 8 + i) * 2, 7, 14); ol(o.dark ? '#776' : '#ffd060', 3); } });
  L(1, () => { g.fillStyle = '#7a5a3a'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); for (let i = -30; i < 30; i++) line([[i * 200, 1000], [i * 320, 2400]], 3, 'rgba(0,0,0,0.2)'); rr(-1200, 1060, 2400, 60, 20); ol('#8a2a2a', 0); });
  if (o.dark) screen(() => { g.fillStyle = `rgba(10,8,30,${o.dark})`; g.fillRect(0, 0, W, H); }); }
function table(t, x0 = -700, x1 = 700, o = {}) { rr(x0, 790, x1 - x0, 210, 4); ol('#f8f4ea', 6); for (let i = 0; i < (x1 - x0) / 140; i++) line([[x0 + 40 + i * 140, 830], [x0 + 60 + i * 140, 1000]], 3, 'rgba(0,0,0,0.12)'); rr(x0 - 10, 780, x1 - x0 + 20, 22, 6); ol('#f8f4ea', 5);
  if (o.candles !== false) candelabra(x1 - 160, 790, 0.9, t, o.out); }
function chair(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-90, -440, 180, 300, 40); ol('#8a2a3a', 6); rr(-110, -150, 220, 40, 10); ol('#c8961a', 5); rr(-100, -110, 20, 110, 4); ol('#6a4020', 4); rr(80, -110, 20, 110, 4); ol('#6a4020', 4); g.restore(); }
function city(t, o = {}) { const snow = o.snow || 0; sky(snow ? '#9aa8c0' : '#8ab8e0', snow ? '#e8ecf2' : '#f4e8d0'); L(0.1, () => clouds(t, -900, 4, 1));
  L(0.25, () => { g.fillStyle = '#5a8ab0'; g.fillRect(-9000, 760, 18000, 300); for (let i = 0; i < 20; i++) line([[-2000 + i * 220 + Math.sin(t + i) * 20, 800 + (i % 4) * 50], [-1940 + i * 220 + Math.sin(t + i) * 20, 800 + (i % 4) * 50]], 4, 'rgba(255,255,255,0.5)');
    for (let i = 0; i < 7; i++) building(-1800 + i * 520, 780, 420, 380 + R(i) * 220, { col: ['#e8c890', '#d88a5a', '#e8dcc3', '#c86a4a'][i % 4], roof: '#4a5a6a', lit: o.lit });
    if (snow) for (let i = 0; i < 7; i++) { rr(-1810 + i * 520, 780 - 380 - R(i) * 220 - 76, 440, 20, 10); ol('#fbfbff', 3); } });
  L(0.6, () => { rr(-700, 420, 1400, 560, 4); ol('#e8d8a8', 7); for (let f = 0; f < 3; f++) for (let i = 0; i < 9; i++) { rr(-640 + i * 150, 470 + f * 170, 60, 110, 6); ol(o.lit ? '#ffe6a3' : '#7f9bb0', 4); } rr(-740, 380, 1480, 50, 6); ol('#c8b888', 6); flag(0, 390, 0.9, t);
    if (snow) { rr(-740, 362, 1480, 26, 12); ol('#fbfbff', 3); } });
  L(1, () => { g.fillStyle = snow ? '#e8ecf4' : '#a8a090'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); lamp(-560, 1000, 1.2, o.lit); lamp(620, 1000, 1.2, o.lit); });
  if (snow) screen(() => frost(t)); }
function riksdag(t, o = {}) { g.fillStyle = '#6a4a3a'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.5, () => { for (let i = -4; i <= 4; i++) { rr(i * 420 - 50, -800, 100, 1700, 6); ol('#d8c8a0', 5); } rr(-1800, -120, 3600, 50, 4); ol('#4a3020', 4); rr(-300, -560, 600, 300, 10); ol('#2a6ab8', 6); line([[-300, -410], [300, -410]], 24, '#f2c23a'); line([[-120, -560], [-120, -260]], 24, '#f2c23a'); });
  L(0.8, () => { for (let r = 0; r < 2; r++) { rr(-1800, 560 + r * 160, 3600, 40, 6); ol('#5a3418', 5); crowdRow(t + r, -1500 + r * 160, 600 + r * 160, 9, 380, 360, { cast: NOBS, off: r * 2, pose: (i) => (i + r) % 3 === 0 ? 'point' : 'stand', expr: (i) => (i % 2 ? 'talk' : 'smug'), talk: true, noflip: true }); } });
  L(1, () => { g.fillStyle = '#4a3428'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function deskSet(t, o = {}) { g.fillStyle = o.wall || '#5a6a7a'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { rr(-260, -60, 520, 560, 10); ol('#c8dcf0', 8); line([[0, -60], [0, 500]], 6); line([[-260, 220], [260, 220]], 6); for (let i = 0; i < 5; i++) { rr(-950 + i * 80, 120, 60, 260, 4); ol(['#8a2a22', '#2f5a8a', '#3a6a4a'][i % 3], 4); } });
  L(1, () => { g.fillStyle = '#4a3428'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); rr(-500, 700, 1000, 50, 8); ol('#6a4020', 6); rr(-470, 750, 40, 250, 6); ol('#5a3418', 5); rr(430, 750, 40, 250, 6); ol('#5a3418', 5); }); }
function paper(x, y, s, signed = 0, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-170, -220, 340, 440, 6); ol('#f8f2e0', 5); for (let i = 0; i < 7; i++) line([[-130, -170 + i * 40], [110 - (i % 3) * 40, -170 + i * 40]], 4, 'rgba(60,50,40,0.4)');
  if (signed > 0) { g.globalAlpha = Math.min(1, signed); txt('Adolf Fredrik', 0, 140, 46, '#1a2a6a', 0, 'center', 'italic 700'); g.globalAlpha = 1; } g.restore(); }
function stamp(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-30, -220, 60, 140, 20); ol('#6a4020', 6); circ(0, -230, 44); ol('#6a4020', 6); rr(-110, -90, 220, 70, 8); ol('#3a3a44', 6); rr(-120, -26, 240, 26, 4); ol('#1a2a6a', 5); g.restore(); }
function workshop(t, o = {}) { g.fillStyle = '#8a6a4a'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { for (let i = -6; i <= 6; i++) line([[i * 160, -900], [i * 160, 1000]], 4, 'rgba(60,40,20,0.35)'); for (let r = 0; r < 3; r++) { rr(-1100, -100 + r * 220, 700, 24, 4); ol('#5a3a22', 5); for (let i = 0; i < (o.boxes ?? 5); i++) snuffbox(-1040 + i * 130, -110 + r * 220, 0.8, ['#c8961a', '#8a2a3a', '#2f5a8a', '#3a6a4a', '#d8d0c0'][(i + r) % 5]); }
    rr(380, -200, 420, 380, 10); ol('#c8dcf0', 8); line([[590, -200], [590, 180]], 6); for (let i = 0; i < 6; i++) { line([[300 + i * 60, -400], [320 + i * 60, -260]], 6, '#6a5040'); } });
  L(1, () => { g.fillStyle = '#5a4030'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); for (let i = 0; i < 30; i++) { ell(-1200 + R(i) * 2400, 1020 + R(i + 2) * 120, 20, 6, R(i + 4) * 3); ol('#e8c890', 2); } }); }
function lathe(x, y, s, t, spin = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-300, -40, 600, 40, 6); ol('#5a3a22', 6); rr(-280, 0, 40, 280, 6); ol('#4a3018', 5); rr(240, 0, 40, 280, 6); ol('#4a3018', 5);
  rr(-260, -170, 90, 130, 8); ol('#7a7a84', 5); rr(170, -150, 90, 110, 8); ol('#7a7a84', 5); const a = t * 20 * spin; rr(-170, -150, 340, 90, 40); ol('#e8c890', 5); g.save(); rr(-170, -150, 340, 90, 40); g.clip(); for (let i = 0; i < 8; i++) { const xx = -170 + ((i * 50 + a * 30) % 380); line([[xx, -150], [xx - 20, -60]], 4, '#c8a060'); } g.restore();
  if (spin) for (let i = 0; i < 8; i++) { const ph = (t * 2 + i / 8) % 1; ell(lerp(0, 160 + i * 20, ph), lerp(-110, -260 + i * 10, ph) + ph * ph * 300, 14, 5, ph * 6); ol('#f4d8a0', 2); } g.restore(); }
// ---------- text ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #68', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { screen(() => { g.globalAlpha = a; rr(100, y - 60, 880, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, 54, '#2a3a6a', 0); g.globalAlpha = 1; }); }
function counter(n, x, y, k = 1, col = '#ffd23f') { screen(() => { g.save(); g.translate(x, y); g.scale(k, k); circ(0, 0, 110); ol('#c0392b', 10); txt(String(n), 0, 6, 120, col, 12); g.restore(); }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
const eat = (t, k = 1) => pose('carry', t, { armR: -0.9 - 0.5 * k, elbR: 1.2 + 1.1 * k * (0.75 + 0.25 * Math.sin(t * 9)), armL: 0.6, elbL: -1.0 });
const holdS = (s) => (hR) => semla(hR[0], hR[1] - 10, s);
// seated king behind the banquet table (legs hidden by the tablecloth)
function feast(t, o = {}) { L(1, () => { if (o.pre) o.pre(); chair(o.x ?? 0, 1000, 1.5); king(o.x ?? 0, 1010, 700, o.P || eat(t), o.ex || 'grin', t, { hold: o.hold, sweat: o.sweat }); table(t, -760, 760, { out: o.out }); if (o.items) o.items(); }); }
// ---------- shots ----------
// P0 hook: the king at the banquet, plates stacking up... then the dessert
sh(0, 0, (t, u, lt) => { camPath([0, 620, 1.15], [0, 640, 1.3], u); hall(t); const n = Math.min(9, Math.floor(lt * 4)); feast(t, { hold: holdS(0.55), items: () => { plates(-300, 840, n, 0.8); plates(290, 840, Math.max(0, n - 3), 0.8); } });
  popText('REY DE SUECIA…', 380, lt, 0, '#fff', 96); tag(); });
sh(0, 0.55, (t, u, lt) => { camPath([0, 700, 1.3], [0, 700, 1.6], u); hall(t); L(1, () => { table(t, -760, 760, { candles: false }); semla(0, 760, 2.0, Math.sin(t * 5) * 0.06); });
  shakeAt(t, st(0) + dur(0) * 0.6, 22); popText('…Y LO MATÓ EL POSTRE', 420, lt, 0.05, '#ff4a5a', 80); tag(); }, 1);
// P1 not one portion: fourteen (semlas pop onto the table, counter climbs)
sh(1, 0, (t, u, lt) => { camPath([0, 660, 1.05], [0, 680, 1.15], u); hall(t); const n = Math.min(14, 1 + Math.floor(seg(lt, 0, dur(1) * 0.85) * 13)); L(1, () => { table(t, -760, 760, { candles: false }); for (let i = 0; i < n; i++) { const r = Math.floor(i / 5), c = i % 5, k = back(seg(lt - i * dur(1) * 0.06, 0, 0.2)); semla(-380 + c * 190, 770 - r * 130, 0.85 * k); } });
  counter(n, W / 2, 420, 1 + 0.08 * Math.sin(lt * 20) * (n < 14 ? 1 : 0)); if (n >= 14) popText('¡CATORCE!', 1550, lt, dur(1) * 0.8, '#ffd23f', 110); });
// P2 Stockholm 1751: becomes king (crowd cheers, then crown)
sh(2, 0, (t, u, lt) => { camPath([0, 300, 0.6], [0, 560, 0.8], u); city(t); L(1, () => crowdRow(t, -1100, 1100, 7, 480, 330, { cast: CROWD, pose: () => 'clap', expr: () => 'laugh', noflip: true }));
  bigText('ESTOCOLMO, 1751', 360, seg(lt, 0.05, 0.3), '#fff', 96); });
sh(2, 0.45, (t, u, lt) => { camPath([0, 600, 1.0], [0, 620, 1.15], u); hall(t); const k = ease(seg(lt, 0.1, 0.9)); L(1, () => { king(0, 1000, 580, pose('proud', t), 'grin', t, { crown: false }); crownAt(0, lerp(200, 459, k), 120); person(-380, 1000, 540, NOBLE(0), pose('clap', t), { expr: 'laugh' }, t); person(380, 1000, 540, NOBLE(2), pose('clap', t + 0.3), { expr: 'laugh' }, t, true); });
  nameCard('ADOLFO FEDERICO', seg(lt, 0.4, 0.7), 1600); });
// P3 the parliament really rules
sh(3, 0, (t, u, lt) => { camPath([0, 500, 0.55], [200, 560, 0.7], u); riksdag(t); L(1, () => king(800, 1000, 520, pose('shock', t), 'shock', t, { flip: true }));
  popText('MANDA EL PARLAMENTO', 360, lt, 0.3, '#ffd23f', 78); });
// P4 king refuses to sign... they use a stamp with his signature
sh(4, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 660, 1.0], u); deskSet(t); L(1, () => { paper(-60, 640, 0.55, 0, -0.05); king(-300, 1000, 560, pose('no', t), 'angry', t); person(330, 1000, 560, NOBLE(1), pose('point', t), { expr: 'smug', look: -1 }, t, true); });
  popText('¿NO FIRMA?', 380, lt, 0.1, '#fff', 100); });
sh(4, 0.5, (t, u, lt) => { camPath([0, 640, 1.3], [0, 640, 1.4], u); deskSet(t); const k = seg(lt, 0.15, 0.45); L(1, () => { paper(0, 700, 0.9, k >= 1 ? 1 : 0); stamp(0, lerp(260, 700, easeIn(k)) - (k >= 1 ? 60 * seg(lt, 0.6, 1.0) : 0), 1.3); if (k >= 1) puff(0, 720, 0.6, seg(lt, 0.45, 1.1), '#f4ecd0'); });
  shakeAt(t, st(4) + dur(4) * 0.5 + 0.45, 30); if (k >= 1) popText('¡SELLO!', 380, lt, 0.45, '#ff4a5a', 120); }, 1);
// P5 so he makes snuffboxes
sh(5, 0, (t, u, lt) => { camPath([-200, 640, 0.85], [0, 660, 1.0], u); workshop(t); const op = 0.5 + 0.5 * Math.sin(lt * 3); L(1, () => { king(0, 1000, 580, pose('carry', t), 'happy', t, { hold: (hR, hL) => snuffbox((hR[0] + hL[0]) / 2, hR[1] - 10, 0.55, '#c8961a', op) }); });
  popText('CAJITAS DE RAPÉ', 380, lt, 0.3, '#ffd23f', 90); });
// P6 hours at the lathe
sh(6, 0, (t, u, lt) => { camPath([0, 760, 1.0], [80, 760, 1.15], u); workshop(t, { boxes: 4 }); L(1, () => { lathe(120, 720, 1.0, t); king(-300, 1000, 560, pose('crank', t), 'determined', t); });
  popText('HORAS Y HORAS', 380, lt, 0.1, '#fff', 100); });
// P7 the queen tries a coup... and fails
sh(7, 0, (t, u, lt) => { const x = lerp(-300, 200, u); camTo(x, 640, 0.8); hall(t, { night: 1, dark: 0.35 }); L(1, () => { person(x + 200, 1000, 560, QUEEN, pose('point', t), { expr: 'determined', talk: true }, t); crowdRow(t, x - 650, 1000, 3, 520, 230, { cast: NOBS, off: 3, pose: () => 'walk', expr: () => 'smug', noflip: true }); });
  nameCard('LA REINA', seg(lt, 0.1, 0.35), 1600); popText('¡UN GOLPE!', 380, lt, 0.4, '#ffd23f', 110); });
sh(7, 0.6, (t, u, lt) => { camPath([0, 640, 0.85], [0, 660, 0.95], u); hall(t, { night: 1, dark: 0.3 }); L(1, () => { person(-280, 1000, 560, QUEEN, pose('shock', t), { expr: 'shock' }, t); for (let i = 0; i < 2; i++) person(160 + i * 260, 1000, 560, GUARD(i), pose('point', t + i * 0.4), { expr: 'angry', look: -1 }, t, true); });
  shakeAt(t, st(7) + dur(7) * 0.6 + 0.3, 18); popText('…Y FRACASA', 380, lt, 0.2, '#ff4a5a', 110); });
// P8 and he keeps making boxes
sh(8, 0, (t, u, lt) => { camPath([-500, 500, 0.9], [-300, 620, 1.0], u); workshop(t, { boxes: 5 }); const n = Math.floor(lt * 3); L(1, () => { king(-300, 1000, 580, pose('carry', t), 'smile', t, { hold: (hR, hL) => snuffbox((hR[0] + hL[0]) / 2, hR[1] - 10, 0.55, '#8a2a3a') }); for (let i = 0; i < Math.min(8, n); i++) snuffbox(-20 + (i % 2) * 20, 980 - i * 48, 0.75, ['#c8961a', '#2f5a8a', '#3a6a4a', '#d8d0c0'][i % 4]); });
  popText('…MÁS CAJITAS', 380, lt, 0.3, '#fff', 100); });
// P9 12 Feb 1771, Shrove Tuesday, snowy Stockholm
sh(9, 0, (t, u, lt) => { camPath([0, 400, 0.6], [0, 560, 0.8], u); city(t, { snow: 1, lit: true }); L(1, () => crowdRow(t, -1100, 1100, 6, 480, 380, { pose: () => 'walk', expr: () => 'happy', noflip: true }));
  bigText('12 FEB 1771', 360, seg(lt, 0.05, 0.3), '#fff', 110); nameCard('MARTES DE CARNAVAL', seg(lt, dur(9) * 0.55, dur(9) * 0.75), 1600); });
// P10 the king walks to the table and sits down
sh(10, 0, (t, u, lt) => { hall(t); const k = seg(lt, 0, dur(10) * 0.55), x = lerp(-500, 0, ease(k)); camTo(x * 0.5, 640, 1.05);
  if (k < 1) L(1, () => { chair(0, 1000, 1.5); table(t, -760, 760); king(x - 0, 1000, 660, pose('walk', t), 'happy', t); });
  else feast(t, { P: pose('sit', t), ex: 'grin', hold: null }); popText('Y AQUÍ TODO SALIÓ MAL', 380, lt, 0.05, '#ff4a5a', 72); });
// P11 lobster, caviar, sauerkraut, herring, champagne (camera tracks along the table)
const MENU = [['LANGOSTA', (x) => lobster(x, 770, 0.9)], ['CAVIAR', (x) => caviar(x, 780, 1.1)], ['CHUCRUT', (x) => kraut(x, 780, 1.1)], ['ARENQUE', (x) => herring(x, 780, 1.1)], ['CHAMPAÑA', (x, t) => champagne(x, 800, 0.9, t)]];
sh(11, 0, (t, u, lt) => { const i = Math.min(4, Math.floor(seg(lt, 0, dur(11) * 0.95) * 5)), x = -800 + i * 400, kk = seg(lt - i * dur(11) * 0.19, 0, 0.25); camTo(lerp(x - 80, x, ease(clamp(kk * 3))), 720, 1.7); hall(t);
  L(1, () => { table(t, -1300, 1100, { candles: false }); for (let j = 0; j <= i; j++) { g.save(); const kb = j === i ? back(kk) : 1; g.translate(-800 + j * 400, 780); g.scale(kb * 1.7, kb * 1.7); g.translate(800 - j * 400, -780); MENU[j][1](-800 + j * 400, t); g.restore(); } });
  popText(MENU[i][0], 1450, lt, i * dur(11) * 0.19, '#ffd23f', 96); }, 1);
// P12 anyone would be full. Not him.
sh(12, 0, (t, u, lt) => { camPath([0, 620, 1.1], [0, 640, 1.2], u); hall(t); feast(t, { P: pose('sit', t, { armL: 0.9, armR: -0.9, elbL: -1.6, elbR: 1.6 }), ex: 'smug', items: () => { lobster(-280, 770, 0.6); champagne(250, 800, 0.6, t); } });
  L(1, () => person(330, 1000, 560, SERV(0), pose('shock', t), { expr: 'shock', look: -1 }, t, true)); popText(lt < dur(12) * 0.5 ? '¿LLENO?' : '¡NO!', 380, lt, lt < dur(12) * 0.5 ? 0.1 : dur(12) * 0.5, lt < dur(12) * 0.5 ? '#fff' : '#ff4a5a', 120); });
// P13 the semla: bun + cream + almond
sh(13, 0, (t, u, lt) => { camPath([0, 700, 1.6], [0, 700, 1.8], u); hall(t, { dark: 0.15 }); L(1, () => { table(t, -760, 760, { candles: false }); plate(0, 800, 1.6); semla(0, 750, 1.6 * back(seg(lt, 0, 0.4)), Math.sin(t * 2) * 0.05); });
  nameCard('SEMLA', seg(lt, 0.3, 0.5), 1500); if (lt > dur(13) * 0.55) { popText('CREMA', 420, lt, dur(13) * 0.55, '#fff', 90); popText('+ ALMENDRA', 530, lt, dur(13) * 0.75, '#ffd23f', 80); } });
// P14 served in a bowl of hot milk
sh(14, 0, (t, u, lt) => { camPath([0, 700, 1.5], [0, 720, 1.65], u); hall(t); const k = easeIn(seg(lt, 0.1, 0.6)); L(1, () => { table(t, -760, 760, { candles: false }); bowl(0, 820, 1.5); steam(0, 700, t, 1.4); semla(0, lerp(380, 740, k), 1.1);
    if (k >= 1) for (let i = 0; i < 8; i++) { const ph = seg(lt, 0.6, 1.1); circ(Math.cos(i) * 180 * ph, 750 - Math.sin(i * 2 + 1) * 120 * ph - 200 * ph * (1 - ph), 14 * (1 - ph)); ol('#fffdf6', 3); } });
  popText('CON LECHE CALIENTE', 380, lt, 0.2, '#fff', 84); }, 1);
// P15 one, another, another... fourteen (plates pile, counter climbs, servants shocked)
sh(15, 0, (t, u, lt) => { camPath([0, 640, 1.05], [0, 620, 1.12], u); hall(t); const n = Math.min(14, 1 + Math.floor(seg(lt, 0, dur(15) * 0.8) * 13)); handheld(t, 3);
  feast(t, { hold: holdS(0.5), ex: n > 10 ? 'pain' : 'grin', sweat: n > 10, pre: () => { person(-390, 1000, 640, SERV(1), pose('shock', t), { expr: 'shock' }, t); person(390, 1000, 640, SERV(0), pose('cover', t), { expr: 'scared' }, t, true); }, items: () => { plates(-330, 840, Math.ceil(n / 2), 0.8); plates(-150, 840, Math.floor(n / 2), 0.8); bowl(280, 820, 0.6); } });
  counter(n, W / 2, 380, 1 + (n === 14 ? 0.15 * back(seg(lt, dur(15) * 0.8, dur(15) * 0.9)) : 0), n === 14 ? '#ff4a5a' : '#ffd23f'); });
// P16 that night: candles go out, empty chair (death never shown)
sh(16, 0, (t, u, lt) => { camPath([0, 660, 1.2], [0, 700, 1.4], u); hall(t, { night: 1, dark: 0.45 }); L(1, () => { chair(0, 1000, 1.5); table(t, -760, 760, { out: lt > dur(16) * 0.3 }); plates(-300, 840, 7, 0.8); plates(-130, 840, 7, 0.8); });
  tint('20,10,40', 0.3 * seg(lt, 0, dur(16))); shakeAt(t, st(16) + dur(16) * 0.35, 14); popText('ESA NOCHE…', 380, lt, 0.1, '#fff', 110); });
// P17 died at sixty; crown on the empty table
sh(17, 0, (t, u, lt) => { camPath([0, 740, 1.7], [0, 740, 1.9], u); hall(t, { night: 1, dark: 0.5 }); L(1, () => { table(t, -760, 760, { out: true }); g.save(); g.translate(-60, 780); g.rotate(0.25); crownAt(0, 0, 150); g.restore(); plate(220, 790, 1.0); });
  tint('20,20,60', 0.2); popText('60 AÑOS', 380, lt, 0.1, '#fff', 120); if (lt > dur(17) * 0.35) nameCard('"EL REY QUE COMIÓ HASTA MORIR"', seg(lt, dur(17) * 0.35, dur(17) * 0.5), 1580); });
// P18 they took his power and his signature... but not his dessert
sh(18, 0, (t, u, lt) => { camPath([0, 640, 1.2], [0, 640, 1.3], u); deskSet(t, { wall: '#3a4a5a' }); L(1, () => { paper(-140, 700, 0.8, 1, -0.08); stamp(220, 760, 1.0); }); popText('SIN PODER, SIN FIRMA…', 380, lt, 0.1, '#fff', 74); });
sh(18, 0.5, (t, u, lt) => { camPath([0, 740, 1.4], [0, 740, 1.7], u); hall(t); L(1, () => { table(t, -760, 760, { candles: false }); bowl(0, 820, 1.4); semla(0, 730, 1.3, Math.sin(t * 2) * 0.05); steam(0, 620, t, 1.2); });
  popText('…PERO EL POSTRE, SÍ', 420, lt, 0.05, '#ffd23f', 80); }, 1);
// P19 question
sh(19, 0, (t, u, lt) => { camPath([0, 640, 1.1], [0, 660, 1.2], u); hall(t); L(1, () => { table(t, -760, 760, { candles: false }); for (let i = 0; i < 5; i++) semla(-360 + i * 180, 770, 0.75); person(0, 1000, 660, SERV(1), pose('think', t), { expr: 'worried', look: 0 }, t); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 400); g.scale(k, k); txt('¿TÚ CUÁNTOS', 0, -60, 96, '#fff', 16); txt('TE HABRÍAS COMIDO?', 0, 60, 84, '#ffd23f', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

// Margaret Wise Brown — la patada de cancán (Niza, 1952) (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const MAG = { skin: '#f5d2b3', hair: '#e2b866', hairStyle: 'curly', dress: true, coat: '#3f7f8f', jacket: '#3f7f8f', shirt: '#fff', pants: '#2a2a30', shoes: '#5a2a2a', seed: 3 };
const MAGH = { ...MAG, coat: '#cfe0ea', jacket: '#cfe0ea' }; // hospital gown
const PEB = { skin: '#efc29c', hair: '#3a2a1c', hairStyle: 'side', jacket: '#2f3a52', shirt: '#f4f1e8', tie: '#a83a3a', pants: '#2f3a52', shoes: '#1b1b1b', seed: 7 };
const DOC = { skin: '#d9a679', hair: '#555', hairStyle: 'side', glasses: true, mustache: true, coat: '#f4f4f0', jacket: null, shirt: '#f4f4f0', pants: '#3a3f48', shoes: '#1b1b1b', seed: 11 };
const MOM = { skin: '#c98e62', hair: '#2b1d14', hairStyle: 'bun', dress: true, coat: '#8a5a8a', jacket: '#8a5a8a', shirt: '#fff', pants: '#2a2a30', shoes: '#3a2020', seed: 14 };
const KID = { skin: '#f2c9a0', hair: '#7a4a2a', hairStyle: 'side', jacket: '#e6c84a', shirt: '#e6c84a', pants: '#4a6aa0', shoes: '#333', seed: 15 };
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #71', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function label(s1, lt, y = 330, col = '#fff', size = 84) { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(s1, W / 2, y, size, col, 14); g.globalAlpha = 1; }); }
// generic picture book: dark blue cover, crescent moon, stars (own design)
function book(x, y, s, open = 0, rot = 0, fl = false) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(fl ? -s : s, s);
  if (open > 0.5) { rr(-260, -170, 250, 340, 10); ol('#f6f1e3', 6); rr(10, -170, 250, 340, 10); ol('#f6f1e3', 6); circ(-135, -40, 50); ol('#ffe9a0', 4); for (let i = 0; i < 5; i++) line([[40, -110 + i * 50], [230, -110 + i * 50]], 4, '#9aa'); }
  else { rr(-150, -190, 300, 380, 12); ol('#1f3a6a', 7); circ(30, -60, 70); ol('#ffe38a', 0); circ(62, -82, 62); ol('#1f3a6a', 0); for (let i = 0; i < 6; i++) { circ(-110 + R(i) * 220, -160 + R(i + 4) * 130, 6); ol('#fff', 0); } txt('BUENAS NOCHES,', 0, 80, 30, '#fff', 0); txt('LUNA', 0, 130, 54, '#ffe38a', 0); }
  g.restore(); }
function bed(x, y, s, col = '#5a7ab0', rails = false) { g.save(); g.translate(x, y); g.scale(s, s); rr(-380, -280, 40, 380, 8); ol(rails ? '#c8ccd2' : '#8a5a34', 6); rr(340, -160, 40, 260, 8); ol(rails ? '#c8ccd2' : '#8a5a34', 6); rr(-360, -60, 720, 80, 10); ol('#f6f1e3', 6); g.restore(); }
function blanket(x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); rr(-300, -110, 650, 140, 40); ol(col, 6); g.restore(); }
function bedroomNight(t) { g.fillStyle = '#26305a'; g.fillRect(0, 0, W, H); L(1, () => { g.fillStyle = '#2f3b6e'; g.fillRect(-3000, -2000, 6000, 2700);
  for (let i = 0; i < 30; i++) { circ(-2400 + (i % 10) * 520, -1600 + Math.floor(i / 10) * 520, 26); g.fillStyle = 'rgba(255,255,255,0.05)'; g.fill(); }
  rr(250, -350, 420, 480, 8); ol('#0f1838', 8); g.save(); rr(250, -350, 420, 480, 8); g.clip(); circ(520, -210, 70); ol('#f6eec8', 0); circ(552, -232, 62); ol('#0f1838', 0); for (let i = 0; i < 10; i++) { circ(270 + R(i) * 380, -330 + R(i + 2) * 420, 3 + Math.sin(t * 3 + i) * 1.5); g.fillStyle = '#fff'; g.fill(); } g.restore(); line([[460, -350], [460, 130]], 6); line([[250, -110], [670, -110]], 6);
  g.fillStyle = '#3a2f4a'; g.fillRect(-3000, 700, 6000, 3000); line([[-3000, 700], [3000, 700]], 6); lamp(-700, 700, 0.5, 1);
  }); }
function street(t, u) { sky('#9cc0dc', '#f4dcc0'); L(0.1, () => clouds(t, -900, 5)); L(0.15, () => birds(t, -1300, -600, 5, 0.8, 60));
  L(0.35, () => { for (let i = 0; i < 9; i++) { const h = 700 + R(i) * 900, x = -2000 + i * 460; rr(x, -60 - h, 400, h, 2); ol(['#a07a6a', '#8f9caa', '#b4aca0'][i % 3], 5); for (let r = 0; r < h / 80 - 1; r++) for (let c = 0; c < 4; c++) { rr(x + 30 + c * 92, -60 - h + 30 + r * 80, 44, 40, 2); ol(R(i + r + c) > 0.75 ? '#ffe6a3' : '#6f88a0', 0); } } });
  L(1, () => { ground(300, '#b8b0a0', '#a8a090'); rr(-700, -520, 1400, 820, 6); ol('#c9584a', 7); rr(-740, -600, 1480, 100, 6); ol('#2f4a3a', 7); txt('LIBRERÍA', 0, -550, 64, '#ffe38a', 0);
    rr(-600, -420, 1200, 520, 6); ol('#fbe9c0', 6); for (let i = 0; i < 7; i++) book(-480 + i * 160, -150 + (i % 2) * 40, 0.42, 0, (R(i) - 0.5) * 0.2); rr(-760, 300, 1520, 30, 3); ol('#ddd6c4', 5); }); }
function study(t) { g.fillStyle = '#e9d9b8'; g.fillRect(0, 0, W, H); L(1, () => { g.fillStyle = '#efe0c0'; g.fillRect(-3000, -2000, 6000, 2700); for (let i = 0; i < 26; i++) line([[-3000 + i * 240, -2000], [-3000 + i * 240, 700]], 3, '#e0cfa8');
  rr(-900, -500, 520, 900, 6); ol('#8a5a34', 6); for (let r = 0; r < 4; r++) { rr(-880, -460 + r * 220, 480, 14, 3); ol('#6a4424', 4); for (let j = 0; j < 9; j++) { rr(-870 + j * 52, -460 + r * 220 - 150 + R(j + r) * 30, 44, 150 - R(j + r) * 30, 4); ol(['#c0392b', '#2f6a8a', '#e6c84a', '#4a8a4a', '#8a5a8a'][(j + r) % 5], 4); } }
  g.fillStyle = '#9a7a58'; g.fillRect(-3000, 700, 6000, 3000); line([[-3000, 700], [3000, 700]], 6); rr(-300, 600, 1100, 46, 6); ol('#8a5a34', 6); line([[-240, 646], [-240, 1000]], 22, '#6a4424'); line([[740, 646], [740, 1000]], 22, '#6a4424'); }); }
function typewriter(x, y, s, t, k) { g.save(); g.translate(x, y); g.scale(s, s); rr(-160, -80, 320, 90, 16); ol('#2a2a30', 6); rr(-120, -200, 240, 130, 4); ol('#fff', 5); for (let i = 0; i < 4; i++) line([[-100, -180 + i * 28], [-100 + 200 * clamp(k * 4 - i), -180 + i * 28]], 4, '#555'); for (let i = 0; i < 8; i++) { circ(-120 + i * 34, -20 + Math.sin(t * 30 + i) * 2, 10); ol('#ddd', 3); } g.restore(); }
function party(t) { g.fillStyle = '#3a2a4a'; g.fillRect(0, 0, W, H); L(0.6, () => { g.fillStyle = '#4a3a5e'; g.fillRect(-3000, -2000, 6000, 2700); for (let k = 0; k < 3; k++) { g.strokeStyle = '#2a2030'; g.lineWidth = 4; g.beginPath(); g.moveTo(-2000, -500 + k * 160); for (let i = 0; i <= 20; i++) g.lineTo(-2000 + i * 200, -500 + k * 160 + Math.sin(i) * 40 + 60); g.stroke(); for (let i = 0; i < 20; i++) { circ(-1900 + i * 200, -440 + k * 160 + Math.sin(i + 0.5) * 40, 16); ol(['#ffd23f', '#ff6a8a', '#6ad0ff'][(i + k) % 3], 3); g.globalAlpha = 0.25 + 0.2 * Math.sin(t * 4 + i); circ(-1900 + i * 200, -440 + k * 160 + Math.sin(i + 0.5) * 40, 34); g.fillStyle = '#fff6c8'; g.fill(); g.globalAlpha = 1; } } });
  L(1, () => { g.fillStyle = '#5a3a2a'; g.fillRect(-3000, 700, 6000, 3000); line([[-3000, 700], [3000, 700]], 6); }); }
function sea(t) { sky('#f0a070', '#ffe0b0'); L(0.1, () => clouds(t, -900, 4)); L(0.2, () => { circ(0, -200, 160); ol('#ffd27a', 0); }); L(0.15, () => birds(t, -1200, -600, 4, 0.8, 60));
  L(1, () => { g.fillStyle = '#3f8fb0'; g.fillRect(-3000, 0, 6000, 3000); for (let r = 0; r < 8; r++) { g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = -2000 + i * 100; const y = 40 + r * 90 + Math.sin(i * 0.8 + t * 2 + r) * 12; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }); }
function boat(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 2) * 10); g.rotate(Math.sin(t * 1.6) * 0.03); g.scale(s, s); poly([[-420, -60], [420, -60], [320, 80], [-320, 80]]); ol('#f6f1e3', 7); line([[-420, -20], [420, -20]], 8, '#3a5a8a'); line([[0, -60], [0, -620]], 12, '#6a4424'); poly([[20, -600], [20, -100], [330, -100]]); ol('#fff', 6); poly([[-20, -560], [-20, -110], [-260, -110]]); ol('#f4ecd8', 6); g.restore(); }
function heart(x, y, s, col = '#ff5a7a') { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); ol(col, 5); g.restore(); }
function riviera(t) { sky('#6fb4e8', '#dff0fa'); L(0.1, () => clouds(t, -950, 4)); L(0.3, () => { for (let i = 0; i < 10; i++) { const x = -2200 + i * 440, h = 260 + R(i) * 260; rr(x, -60 - h, 380, h, 4); ol(['#f2d6a8', '#f4c2a0', '#fbe6c8', '#e8b890'][i % 4], 5); poly([[x - 10, -60 - h], [x + 390, -60 - h], [x + 190, -60 - h - 80]]); ol('#c8684a', 5); for (let c = 0; c < 3; c++) { rr(x + 50 + c * 110, -60 - h + 60, 50, 70, 3); ol('#5a8ab0', 4); } } });
  L(0.6, () => { g.fillStyle = '#2f8fc0'; g.fillRect(-3000, -60, 6000, 200); for (let i = 0; i < 12; i++) line([[-2000 + i * 340 + Math.sin(t + i) * 30, 20 + (i % 3) * 30], [-1940 + i * 340 + Math.sin(t + i) * 30, 20 + (i % 3) * 30]], 4, 'rgba(255,255,255,0.7)'); });
  L(1, () => { ground(140, '#e8d8b0', '#dccaa0'); for (let i = 0; i < 4; i++) palm(-1500 + i * 1000, 140, 1, t + i); }); }
function palm(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = OUT; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(40, -300, 10, -620); g.stroke(); g.strokeStyle = '#a07a4a'; g.lineWidth = 34; g.stroke();
  for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.45 + Math.sin(t * 1.5 + i) * 0.05; g.save(); g.translate(10, -620); g.rotate(a); poly([[0, -14], [300, -30], [360, 20], [0, 14]]); ol('#3f9a4a', 5); g.restore(); } g.restore(); }
function plane(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-220, -40, 440, 80, 40); ol('#e8eef4', 6); poly([[-40, 0], [60, 0], [-60, 180], [-120, 180]]); ol('#c8d4e0', 5); poly([[-40, 0], [60, 0], [-60, -160], [-120, -160]]); ol('#c8d4e0', 5); poly([[-200, -30], [-160, -30], [-230, -140], [-260, -140]]); ol('#c0392b', 5); for (let i = 0; i < 5; i++) { circ(-80 + i * 50, -6, 12); ol('#5a8ab0', 3); } g.restore(); }
function hospital(t, o = {}) { g.fillStyle = '#cfe0d2'; g.fillRect(0, 0, W, H); L(1, () => { g.fillStyle = '#d8e8da'; g.fillRect(-3000, -2000, 6000, 2700); line([[-3000, 120], [3000, 120]], 5, '#b8ccbc');
  rr(250, -420, 460, 520, 8); ol(o.dark ? '#3a4a6a' : '#bfe4f6', 8); g.save(); rr(250, -420, 460, 520, 8); g.clip(); if (!o.dark) { circ(600, -300, 70); ol('#ffe38a', 0); palm(380, 140, 0.55, t); } g.restore(); line([[480, -420], [480, 100]], 6); line([[250, -160], [710, -160]], 6);
  const cw = Math.sin(t * 1.3) * 20; poly([[230, -450], [330 + cw, -450], [300 + cw, 140], [220, 140]]); ol('#e8d0e0', 5);
  rr(-900, 260, 90, 440, 4); ol('#c8ccd2', 0); line([[-855, -200], [-855, 700]], 8, '#999'); rr(-890, -200, 70, 110, 20); ol('rgba(220,240,255,0.8)', 5);
  g.fillStyle = '#b8c0b0'; g.fillRect(-3000, 700, 6000, 3000); line([[-3000, 700], [3000, 700]], 6);
  rr(700, 420, 200, 280, 6); ol('#c8b89a', 6); rr(750, 310, 90, 110, 30); ol('rgba(220,240,255,0.8)', 5); for (let i = 0; i < 5; i++) { line([[795, 320], [740 + i * 28, 220]], 5, '#3f8a4a'); circ(740 + i * 28, 210, 24); ol(['#ff6a8a', '#ffd23f', '#fff', '#ff9a5a', '#ff6a8a'][i], 4); }
  }); }
function clot(t, u) { g.fillStyle = '#2a1e2e'; g.fillRect(0, 0, W, H); screen(() => {
  // stylized diagram: a vessel tube and a dark dot travelling (no gore)
  g.strokeStyle = '#f2c0c8'; g.lineWidth = 150; g.lineCap = 'round'; g.beginPath(); g.moveTo(100, 1500); g.bezierCurveTo(300, 900, 900, 1200, 760, 600); g.lineTo(560, 320); g.stroke();
  g.strokeStyle = '#e07a8a'; g.lineWidth = 110; g.stroke();
  const p = (k) => { const a = 1 - k; if (k < 0.8) { const kk = k / 0.8, b = 1 - kk; return [b * b * b * 100 + 3 * b * b * kk * 300 + 3 * b * kk * kk * 900 + kk * kk * kk * 760, b * b * b * 1500 + 3 * b * b * kk * 900 + 3 * b * kk * kk * 1200 + kk * kk * kk * 600]; } const kk = (k - 0.8) / 0.2; return [lerp(760, 560, kk), lerp(600, 320, kk)]; };
  for (let i = 0; i < 14; i++) { const k = ((t * 0.25 + i / 14) % 1) * Math.min(1, 0.4 + u); const [x, y] = p(k); circ(x, y, 12); ol('#ffd6dc', 0); }
  const [cx, cy] = p(Math.min(0.97, u * 1.05)); circ(cx, cy, 42); ol('#5a1a2a', 6); }); }
function chapel(t) { sky('#f08a6a', '#ffd8a8'); L(0.1, () => clouds(t, -950, 4)); L(0.2, () => { circ(0, -40, 200); ol('#ffb86a', 0); }); L(0.6, () => { g.fillStyle = '#3f7fa0'; g.fillRect(-3000, -60, 6000, 200); });
  L(1, () => { ground(140, '#e8d8b0', '#dccaa0'); palm(-900, 140, 1, t); palm(900, 140, 1, t + 1);
    g.strokeStyle = OUT; g.lineWidth = 40; g.beginPath(); g.arc(0, 140, 420, Math.PI, 0); g.stroke(); g.strokeStyle = '#f6f1e3'; g.lineWidth = 28; g.stroke(); for (let i = 0; i < 12; i++) { const a = Math.PI + i / 11 * Math.PI; circ(Math.cos(a) * 420, 140 + Math.sin(a) * 420, 22); ol(['#fff', '#ff9ab0'][i % 2], 4); }
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const x = -600 + c * 140 + (c > 1 ? 640 : 0) - 0, y = 420 + r * 200; rr(x - 40, y - 120, 80, 120, 8); ol('#f6f1e3', 5); line([[x - 30, y], [x - 30, y + 60]], 5); line([[x + 30, y], [x + 30, y + 60]], 5); }
    g.save(); g.globalAlpha = 0.9; for (let i = 0; i < 14; i++) { const ph = (t * 0.3 + R(i)) % 1; circ(-900 + R(i + 2) * 1800 + ph * 300, 600 - ph * 900, 8); ol(['#ff9ab0', '#fff'][i % 2], 0); } g.restore(); }); }
// ---------- shot table ----------
// P0 hook: a kid falls asleep with the book... then the twist
sh(0, 0, (t, u, lt) => { camPath([-80, 300, 0.78], [-40, 280, 0.95], u); bedroomNight(t); L(1, () => { bed(-150, 892, 1.0);
  person(-300, 1000, 560, KID, pose('sit', t, { tilt: u > 0.45 ? 0.3 : 0 }), { expr: u > 0.45 ? 'closed' : 'smile', look: 0.4 }, t); blanket(-150, 905, 0.8, '#5a8ad0');
  person(380, 1000, 700, MOM, pose('carry', t), { expr: 'smile', look: -0.6, hold: (hR, hL) => book((hR[0] + hL[0]) / 2, (hR[1] + hL[1]) / 2 + 30, 0.38, 0, 0, true) }, t, true);
  if (u > 0.45) for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; g.globalAlpha = 1 - ph; txt('Z', -260 + ph * 140, 220 - ph * 220, 50 + ph * 30, '#fff', 8); g.globalAlpha = 1; } });
  popText('EL CUENTO PARA DORMIR', 330, lt, 0.2, '#fff', 74); if (u > 0.62) popText('…Y LA MATÓ UNA PATADA', 1150, lt, dur(0) * 0.62, '#ffd23f', 76); shakeAt(t, st(0) + dur(0) * 0.68, 18); tag(seg(lt, 0, 0.3)); });
// P1 New York 1947: bookshop window, Margaret proudly holds the new book
sh(1, 0, (t, u, lt) => { camPath([-150, 150, 0.8], [0, 200, 0.92], u); street(t, u); L(1, () => { const k = ease(seg(u, 0, 0.45)); person(lerp(-900, -60, k), 300 + 240, 640, MAG, pose(k < 1 ? 'walk' : 'proud', t), { expr: 'happy', look: 0.3, hold: k >= 1 ? (hR) => book(hR[0] + 40, hR[1] - 90, 0.5) : null }, t); });
  label('NUEVA YORK, 1947', lt, 330); if (u > 0.5) popText('"BUENAS NOCHES, LUNA"', 1150, lt, dur(1) * 0.5, '#ffe38a', 74); });
// P2 she never stops writing: typewriter, book stack grows to 100+
sh(2, 0, (t, u, lt) => { camPath([200, 420, 0.75], [260, 400, 0.85], u); study(t); L(1, () => { person(80, 1000, 700, MAG, pose('write', t), { expr: 'determined', look: 0.6 }, t); typewriter(330, 590, 0.9, t, u);
  const n = Math.floor(ease(seg(u, 0.1, 0.9)) * 12); for (let i = 0; i < n; i++) { rr(560 - (i % 2) * 6, 560 - i * 34, 200, 30, 4); ol(['#c0392b', '#2f6a8a', '#e6c84a', '#4a8a4a', '#8a5a8a', '#1f3a6a'][i % 6], 4); } });
  const c = Math.floor(ease(seg(u, 0.1, 0.9)) * 100); popText('+' + c + ' LIBROS', 330, lt, 0.2, '#ffd23f', 100); });
// P3 read in a low voice before turning off the light: lamp switches off
sh(3, 0, (t, u, lt) => { camPath([-150, 360, 0.9], [-150, 360, 1.05], u); bedroomNight(t); L(1, () => { bed(-150, 892, 1.0); person(-300, 1000, 560, KID, pose('sit', t, { tilt: 0.2 }), { expr: 'smile', look: 0.4 }, t); blanket(-150, 905, 0.8, '#5a8ad0');
  person(120, 1000, 680, MOM, pose('sit', t, { armR: -0.8, elbR: -0.9 }), { expr: 'smile', look: -0.5, talk: u < 0.6, hold: (hR) => book(hR[0] - 60, hR[1] - 40, 0.45, 1) }, t, true); });
  if (u > 0.7) screen(() => { g.globalAlpha = 0.55 * seg(u, 0.7, 0.8); g.fillStyle = '#05081a'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); label('EN VOZ BAJA…', lt, 330, '#fff', 84); if (u > 0.7) popText('CLIC', 1550, lt, dur(3) * 0.7, '#ffe38a', 110); });
// P4 1952 party: she meets "Pebble"
sh(4, 0, (t, u, lt) => { camPath([0, 380, 0.62], [0, 420, 0.82], u); party(t); L(1, () => { crowdRow(t, -1300, 1000, 3, 560, 330, { off: 1 }); crowdRow(t, 750, 1000, 2, 560, 380, { off: 5 });
  const k = ease(seg(u, 0, 0.5)); person(-260, 1000, 680, MAG, pose('stand', t, { armR: -0.4 }), { expr: k > 0.8 ? 'smile' : 'neutral', look: 0.6 }, t); person(lerp(700, 260, k), 1000, 720, PEB, pose(k < 1 ? 'walk' : 'stand', t, { armR: k >= 1 ? -1.0 : 0 }), { expr: 'smile', look: -0.6, talk: k >= 1 }, t, true); });
  label('1952', lt, 300, '#ffd23f', 96); if (u > 0.5) popText('"PÉBOL"', 1150, lt, dur(4) * 0.5, '#fff', 100); });
// P5 they fall in love fast — he proposes (kneels with a ring)
sh(5, 0, (t, u, lt) => { camPath([0, 420, 0.82], [0, 440, 1.0], u); party(t); L(1, () => { const k = ease(seg(u, 0.35, 0.6));
  person(-240, 1000, 680, MAG, pose(k > 0.5 ? 'shock' : 'stand', t), { expr: k > 0.5 ? 'happy' : 'smile', look: 0.6 }, t);
  person(240, 1000, 720, PEB, mixPose(pose('stand', t), pose('crouch', t, { armR: -1.5, elbR: 0 }), k), { expr: 'smile', look: -0.6, hold: (hR) => { if (k > 0.5) { circ(hR[0] - 20, hR[1] - 20, 22); g.strokeStyle = '#ffd23f'; g.lineWidth = 8; g.stroke(); circ(hR[0] - 20, hR[1] - 46, 10); ol('#cfeaff', 3); } } }, t, true);
  for (let i = 0; i < 4; i++) { const ph = (t * 0.5 + i / 4) % 1; g.globalAlpha = (1 - ph) * seg(u, 0.1, 0.3); heart(-100 + Math.sin(i * 3) * 160, 300 - ph * 300, 1); g.globalAlpha = 1; } });
  popText('RAPIDÍSIMO', 330, lt, 0.2, '#ff8aa8', 100); if (u > 0.6) popText('¿TE CASAS CONMIGO?', 1150, lt, dur(5) * 0.6, '#fff', 80); });
// P6 plans: wedding in Panama, honeymoon on his boat
sh(6, 0, (t, u, lt) => { camPath([-200, -100, 0.55], [100, -120, 0.62], u); sea(t); L(1, () => { boat(lerp(-300, 200, u), 120, 0.9, t);
  person(lerp(-300, 200, u) - 140, 60 + Math.sin(t * 2) * 10, 260, MAG, pose('stand', t, { armR: -2.6, elbR: -0.3 }), { expr: 'happy', look: 0.4 }, t); person(lerp(-300, 200, u) + 60, 60 + Math.sin(t * 2) * 10, 280, PEB, pose('stand', t), { expr: 'smile', look: -0.4 }, t, true);
  heart(lerp(-300, 200, u) - 40, -340 + Math.sin(t * 3) * 10, 1.4); });
  label('BODA EN PANAMÁ', lt, 330, '#fff', 84); if (u > 0.5) popText('LUNA DE MIEL EN SU BARCO', 1150, lt, dur(6) * 0.5, '#ffe38a', 66); });
// P7 but first: Nice, France, book tour (plane over the Riviera, she walks with books)
sh(7, 0, (t, u, lt) => { camPath([-350, 120, 0.8], [0, 160, 0.9], u); riviera(t); L(0.4, () => plane(lerp(-1600, 1400, u), -700, 0.9)); L(1, () => { const k = ease(seg(u, 0.25, 1));
  person(lerp(-900, 100, k), 140 + 300, 560, MAG, pose(k < 1 ? 'walk' : 'proud', t), { expr: 'happy', look: 0.3, hold: (hR) => { rr(hR[0] - 40, hR[1] - 10, 110, 80, 8); ol('#8a5a34', 5); book(hR[0] + 120, hR[1] - 100, 0.3); } }, t);
  rr(400, -60, 360, 120, 10); ol('#fff', 6); txt('NIZA', 580, 0, 70, '#2f6a8a', 0); line([[580, 60], [580, 440]], 14, '#6a4424'); });
  label('FRANCIA', lt, 330, '#fff', 90); });
// P8 she gets sick: hand on belly, then the emergency operation (doors swing)
sh(8, 0, (t, u, lt) => { camPath([0, 420, 0.95], [0, 430, 1.1], u); hospital(t); L(1, () => { const k = seg(u, 0, 0.5);
  if (u < 0.55) person(-150, 1000, 700, MAG, pose('cover', t, { lean: 0.15 }), { expr: 'pain', sweat: true, look: 0.4 }, t);
  else { const d = ease(seg(u, 0.55, 0.75)); rr(-560, 0, 560 * (1 - d) + 10, 700, 6); ol('#e8eef0', 7); rr(560 * d - 10, 0, 560 * (1 - d) + 10, 700, 6); ol('#e8eef0', 7); rr(-260, -120, 520, 100, 10); ol('#c0392b', 6); txt('CIRUGÍA', 0, -70, 60, '#fff', 0); } });
  if (u > 0.55) popText('¡URGENCIA!', 1150, lt, dur(8) * 0.55, '#ff6a5a', 100); shakeAt(t, st(8) + dur(8) * 0.55, 20); });
// P9 the operation went well: she rests in bed, thumbs up from doctor
sh(9, 0, (t, u, lt) => { camPath([0, 400, 0.78], [-40, 420, 0.88], u); hospital(t); L(1, () => { bed(-120, 874, 1.0, '#cfe0ea', true); person(-280, 1000, 620, MAGH, pose('sit', t, { tilt: 0.1 }), { expr: 'smile', look: 0.5 }, t); blanket(-120, 885, 0.8, '#e8eef4');
  person(470, 1000, 700, DOC, pose('stand', t, { armR: -1.8, elbR: -1.2 }), { expr: 'smile', look: -0.6, talk: u < 0.6 }, t, true); });
  popText('SALIÓ BIEN', 330, lt, 0.2, '#9be36a', 100); if (u > 0.5) popText('UNOS DÍAS DE REPOSO', 1150, lt, dur(9) * 0.5, '#fff', 74); });
// P10 she is happy: writes letters, plans the wedding (paper with a heart + calendar)
sh(10, 0, (t, u, lt) => { camPath([-160, 440, 1.0], [-120, 420, 1.15], u); hospital(t); L(1, () => { bed(-120, 874, 1.0, '#cfe0ea', true); person(-280, 1000, 620, MAGH, pose('write', t), { expr: 'happy', look: 0.5, hold: (hR, hL) => { rr(hL[0] - 40, hL[1] - 60, 110, 80, 4); ol('#fff', 4); heart(hL[0] + 15, hL[1] - 20, 0.4); line([[hR[0], hR[1]], [hR[0] - 12, hR[1] - 34]], 6, '#3a5a8a'); } }, t); blanket(-120, 885, 0.8, '#e8eef4');
  for (let i = 0; i < 3; i++) { const ph = (t * 0.4 + i / 3) % 1; g.globalAlpha = 1 - ph; heart(-120 + i * 60, 180 - ph * 200, 0.8); g.globalAlpha = 1; } });
  popText('PLANES DE BODA', 330, lt, 0.2, '#ff8aa8', 96); });
// P11 one morning the doctor comes in to check on her (door opens, he walks in)
sh(11, 0, (t, u, lt) => { camPath([200, 400, 0.7], [100, 420, 0.8], u); hospital(t); L(1, () => { bed(-220, 870, 1.0, '#cfe0ea', true); person(-380, 1000, 620, MAGH, pose('sit', t), { expr: 'smile', look: 0.6 }, t); blanket(-220, 885, 0.8, '#e8eef4');
  const k = ease(seg(u, 0, 0.6)); person(lerp(1100, 450, k), 1000, 700, DOC, pose(k < 1 ? 'walk' : 'stand', t, { armL: -0.6 }), { expr: 'neutral', look: -0.6, talk: k >= 1, hold: (hR, hL) => { rr(hL[0] - 30, hL[1] - 20, 60, 76, 6); ol('#c8b89a', 5); } }, t, true); });
  label('UNA MAÑANA…', lt, 330, '#fff', 90); });
// P12 to show him how good she feels... (she swings her legs off the bed, grin)
sh(12, 0, (t, u, lt) => { camPath([-60, 420, 0.85], [-120, 440, 1.1], u, easeIn); hospital(t); L(1, () => { bed(-220, 870, 1.0, '#cfe0ea', true);
  person(-60, 1000, 640, MAGH, pose('sit', t, { armR: -2.5, elbR: -0.2 }), { expr: 'grin', look: 0.6, talk: true }, t);
  person(480, 1000, 700, DOC, pose('stand', t), { expr: 'neutral', look: -0.6 }, t, true); });
  popText('"¡ESTOY PERFECTA!"', 330, lt, 0.2, '#ffd23f', 84); });
// P13 THE KICK: leg up like a cancan dancer; doctor shocked; freeze punch
sh(13, 0, (t, u, lt) => { const k = back(seg(u, 0.15, 0.32)); camPath([-60, 440, 1.1], [-40, 420, 1.2], u); hospital(t); L(1, () => { bed(-220, 870, 1.0, '#cfe0ea', true);
  person(-60, 1000, 640, MAGH, pose('sit', t, { legR: lerp(-1.4, -2.9, k), kneeR: lerp(1.4, 0, k), armR: -2.6, elbR: -0.2, armL: 1.2, lean: -0.15 * k }), { expr: k > 0.5 ? 'laugh' : 'grin', look: 0.6 }, t);
  person(480, 1000, 700, DOC, pose(k > 0.5 ? 'shock' : 'stand', t), { expr: k > 0.5 ? 'shock' : 'neutral', look: -0.6 }, t, true);
  if (k > 0.3) speedLines(t, 'v', 0.5); }, 1);
  popText('¡CANCÁN!', 420, lt, dur(13) * 0.25, '#ff8aa8', 140); shakeAt(t, st(13) + dur(13) * 0.28, 34); });
// P14 that movement frees a blood clot (stylized diagram, dark dot starts)
sh(14, 0, (t, u, lt) => { camTo(0, 0, 1); clot(t, u * 0.35); popText('UN COÁGULO', 300, lt, 0.2, '#ff6a5a', 100); });
// P15 it travels and blocks the flow
sh(15, 0, (t, u, lt) => { camTo(0, 0, 1); clot(t, 0.35 + u * 0.65); if (u > 0.85) screen(() => { g.globalAlpha = 0.4 * seg(u, 0.85, 1); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; });
  popText('VIAJA…', 300, lt, 0.2, '#fff', 100); if (u > 0.6) popText('Y TAPA EL PASO', 1650, lt, dur(15) * 0.6, '#ffd23f', 96); shakeAt(t, st(15) + dur(15) * 0.85, 14); });
// P16 she never gets up again: empty room, curtain moves, flowers; 42 years (death not shown)
sh(16, 0, (t, u, lt) => { camPath([0, 300, 0.7], [0, 380, 0.9], u); hospital(t, { dark: true }); L(1, () => { bed(-120, 874, 1.0, '#cfe0ea', true); blanket(-120, 885, 0.8, '#e8eef4'); });
  screen(() => { g.globalAlpha = 0.35; g.fillStyle = '#1a2040'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); popText('42 AÑOS', 330, lt, dur(16) * 0.45, '#fff', 120); });
// P17 the wedding in Panama never happened: empty arch on the beach, petals in the wind
sh(17, 0, (t, u, lt) => { camPath([0, 0, 0.55], [0, 60, 0.7], u); chapel(t); fx({ sepia: 0.25 * u }); label('PANAMÁ', lt, 330, '#fff', 90); if (u > 0.45) popText('NUNCA OCURRIÓ', 1150, lt, dur(17) * 0.45, '#ffd23f', 96); });
// P18 every night someone still reads her story (window glows, moon)
sh(18, 0, (t, u, lt) => { camPath([-80, 300, 0.9], [-120, 340, 0.8], u); bedroomNight(t); L(1, () => { bed(-150, 892, 1.0); person(-300, 1000, 560, KID, pose('sit', t, { tilt: 0.25 }), { expr: 'closed', look: 0.4 }, t); blanket(-150, 905, 0.8, '#e6a84a');
  person(200, 1000, 700, { ...MOM, skin: '#f2c9a0', hair: '#999', hairStyle: 'side', dress: false, coat: '#4a5a7a', jacket: '#4a5a7a', mustache: true }, pose('sit', t, { armR: -0.8, elbR: -0.9 }), { expr: 'smile', look: -0.5, talk: true, hold: (hR) => book(hR[0] - 60, hR[1] - 40, 0.45, 1) }, t, true); });
  popText('CADA NOCHE', 330, lt, 0.2, '#ffe38a', 100); });
// P19 question
sh(19, 0, (t, u, lt) => { camTo(0, 0, 1); g.fillStyle = '#1f3a6a'; g.fillRect(0, 0, W, H); screen(() => { for (let i = 0; i < 30; i++) { circ(R(i) * W, R(i + 3) * H, 3 + Math.sin(t * 3 + i) * 1.5); g.fillStyle = '#fff'; g.fill(); } book(W / 2, 1000 + Math.sin(t * 1.5) * 10, 1.4 + u * 0.2, 0, Math.sin(t) * 0.04); });
  popText('¿CONOCÍAS', 330, lt, 0.3, '#fff', 100); popText('ESTA HISTORIA?', 440, lt, 0.6, '#ffd23f', 100); tag(seg(lt, 0, 0.3)); });

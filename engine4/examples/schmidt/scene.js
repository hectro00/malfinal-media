// Karl P. Schmidt — mordida de búmslang (Chicago, 1957) (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const KARL = { skin: '#efc29c', hair: '#dcdcdc', hairStyle: 'bald', glasses: true, mustache: true, jacket: '#5a6470', shirt: '#f4f1e8', tie: '#2f4a6a', pants: '#3a3f48', shoes: '#1b1b1b', seed: 1 };
const KARLC = { ...KARL, coat: '#f2f2ee', jacket: null, shirt: '#f2f2ee' }; // lab coat
const KEEP = { skin: '#c98e62', hair: '#2b1d14', hairStyle: 'side', hat: 'cap', hatColor: '#3d5a2e', jacket: '#4f6b3a', shirt: '#e8e2c8', pants: '#3d4a2e', shoes: '#2a1d14', seed: 5 };
const COL = { skin: '#f5d2b3', hair: '#7a5a3a', hairStyle: 'bun', dress: true, coat: '#6a7fa0', jacket: '#6a7fa0', shirt: '#fff', pants: '#2a2a30', shoes: '#3a2020', glasses: true, seed: 9 };
const WIFE = { skin: '#f2c9a0', hair: '#b8b0a8', hairStyle: 'curly', dress: true, coat: '#9a4a5a', jacket: '#9a4a5a', shirt: '#fff', pants: '#2a2a30', shoes: '#3a2020', seed: 12 };
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #70', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function label(s1, lt, y = 330, col = '#fff', size = 84) { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(s1, W / 2, y, size, col, 14); g.globalAlpha = 1; }); }
// the snake (own drawing): body as a wavy tube, big round eyes. origin = head. dir: +1 faces right. strike 0..1 extends neck forward
function snake(x, y, s, t, o = {}) {
  const n = 26, len = (o.len || 520), dir = o.dir || 1, sk = o.strike || 0, coil = o.coil || 0;
  const pts = []; for (let i = 0; i <= n; i++) { const u = i / n; const px = -u * len * (1 - sk * 0.15); const wav = Math.sin(u * 9 - t * 5) * 34 * (0.3 + u) * (1 - sk * 0.7);
    const cx = coil ? Math.cos(u * 7) * 90 * u * coil : 0, cy = coil ? Math.sin(u * 7) * 60 * u * coil : 0; pts.push([x + dir * (px * (1 - coil * 0.8) + cx) * s, y + (wav + cy + (o.hang ? u * u * 380 : 0)) * s]); }
  for (const [w, c] of [[50, OUT], [38, '#5fae3a']]) { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.strokeStyle = c; g.lineWidth = w * s * (c === OUT ? 1 : 1); g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); }
  g.strokeStyle = '#8fd060'; g.lineWidth = 10 * s; g.beginPath(); g.moveTo(...pts[1]); for (const p of pts.slice(2, n - 2)) g.lineTo(p[0], p[1] - 8 * s); g.stroke();
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.rotate(-sk * 0.15);
  ell(26, 0, 52, 34); ol('#5fae3a', 6); circ(30, -14, 20); ol('#fff', 5); circ(36 + (o.look || 0) * 4, -14, 12); ol(OUT, 0); circ(32, -19, 4); ol('#fff', 0);
  if (sk > 0.5) { g.beginPath(); g.moveTo(70, 8); g.lineTo(14, 18); g.lineTo(60, 26); g.closePath(); ol('#7a1e2a', 4); } else line([[44, 12], [70, 10]], 4);
  if (o.tongue) { const k = Math.max(0, Math.sin(t * 9)); line([[76, 8], [76 + 34 * k, 10]], 4, '#d83a4a'); }
  g.restore(); }
function lab(t, o = {}) { g.fillStyle = '#b9c7b0'; g.fillRect(0, 0, W, H); L(1, () => {
  g.fillStyle = '#c9d4bd'; g.fillRect(-3000, -2000, 6000, 2700); for (let i = 0; i < 24; i++) line([[-3000 + i * 260, -2000], [-3000 + i * 260, 700]], 3, '#b4c0a8');
  // tall window with Chicago light
  rr(380, -260, 360, 600, 8); ol('#cfe6f2', 8); line([[560, -260], [560, 340]], 6); line([[380, 40], [740, 40]], 6);
  // shelves of jars
  for (let r = 0; r < 3; r++) { rr(-900, -180 + r * 190, 900, 18, 3); ol('#7a5a3e', 5); for (let j = 0; j < 6; j++) { const jx = -860 + j * 145, jy = -180 + r * 190; rr(jx, jy - 120, 90, 120, 14); ol('rgba(220,235,215,0.9)', 5); g.save(); g.translate(jx + 45, jy - 55); g.rotate(R(j + r * 7) * 3); g.strokeStyle = ['#8a7a3a', '#5a7a4a', '#9a6a4a'][(j + r) % 3]; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 22, 0, 5); g.stroke(); g.restore(); rr(jx - 4, jy - 132, 98, 18, 4); ol('#5a4a3a', 4); } }
  g.fillStyle = '#7a6a58'; g.fillRect(-3000, 700, 6000, 3000); line([[-3000, 700], [3000, 700]], 6);
  if (o.desk !== false) { rr(-700, 640, 1400, 46, 6); ol('#8a5a34', 6); line([[-640, 686], [-640, 1000]], 22, '#6a4424'); line([[640, 686], [640, 1000]], 22, '#6a4424'); lamp(520, 640, 0.6, 1); }
}); }
function museumOutside(t, u) { sky('#8fb8dc', '#f0e2c8'); L(0.1, () => clouds(t, -900, 5)); L(0.15, () => birds(t, -1200, -560, 5, 0.8, 70));
  L(0.35, () => { for (let i = 0; i < 8; i++) { const h = 500 + R(i) * 700, x = -1800 + i * 470; rr(x, -60 - h, 380, h, 2); ol(['#9aa6b4', '#b4aca0', '#8f9caa'][i % 3], 5); for (let r = 0; r < h / 70 - 1; r++) for (let c = 0; c < 4; c++) { rr(x + 30 + c * 90, -60 - h + 30 + r * 70, 40, 36, 2); ol(R(i + r + c) > 0.7 ? '#ffe6a3' : '#6f88a0', 0); } } });
  L(0.6, () => { g.fillStyle = '#5a8fb8'; g.fillRect(-3000, -60, 6000, 120); });
  L(1, () => { ground(300, '#c9c2b0', '#b8b0a0');
    // classical museum with columns (generic)
    rr(-900, -360, 1800, 660, 4); ol('#ece6d6', 7); poly([[-980, -360], [980, -360], [0, -620]]); ol('#e4dccb', 7); txt('MUSEO DE HISTORIA NATURAL', 0, -400, 52, '#5a4a3a', 0);
    for (let i = 0; i < 10; i++) { const x = -820 + i * 182; rr(x, -320, 70, 560, 8); ol('#f6f2e6', 6); }
    for (let k = 0; k < 4; k++) { rr(-1000 + k * 30, 240 + k * 22, 2000 - k * 60, 24, 3); ol('#ddd6c4', 5); }
    // 1950s cars passing
    for (let i = 0; i < 2; i++) { const cx = ((t * (260 + i * 120) + i * 1300) % 3600) - 1800; car(i ? -cx : cx, 640 + i * 120, i ? '#c0392b' : '#3a7ab0', i ? -1 : 1); }
  }); }
function car(x, y, col, dir) { g.save(); g.translate(x, y); g.scale(dir, 1); rr(-230, -110, 460, 90, 40); ol(col, 6); rr(-130, -180, 240, 90, 40); ol(col, 6); rr(-110, -165, 90, 60, 14); ol('#cfe6f2', 4); rr(0, -165, 90, 60, 14); ol('#cfe6f2', 4); for (const sx of [-130, 140]) { circ(sx, -20, 44); ol('#222', 6); circ(sx, -20, 18); ol('#bbb', 4); } rr(200, -90, 40, 20, 6); ol('#ffe6a3', 4); g.restore(); }
function notebook(x, y, s, lines, k, o = {}) { g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.05); g.scale(s, s); rr(-300, -380, 600, 760, 14); ol('#f6f1e3', 8); for (let i = 0; i < 8; i++) { circ(-300, -320 + i * 90, 14); ol('#888', 4); }
  for (let i = 0; i < 9; i++) line([[-250, -250 + i * 72], [260, -250 + i * 72]], 2, '#b8c8e0');
  txt(o.head || '25 SEPT 1957', 0, -310, 44, '#2a3a6a', 0);
  lines.forEach((s1, i) => { const kk = clamp(k * lines.length - i); if (kk <= 0) return; g.save(); g.beginPath(); g.rect(-260, -250 + i * 110, 520 * kk, 110); g.clip(); txt(s1, -240, -200 + i * 110, 52, '#2a3a6a', 0, 'left'); g.restore(); });
  g.restore(); }
function clock(x, y, r, hh, mm) { circ(x, y, r); ol('#f6f1e3', 8); for (let h = 0; h < 12; h++) { const a = h / 12 * 6.28; line([[x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], 5); }
  const ah = (hh % 12 + mm / 60) / 12 * 6.28 - Math.PI / 2, am = mm / 60 * 6.28 - Math.PI / 2; line([[x, y], [x + Math.cos(ah) * r * 0.5, y + Math.sin(ah) * r * 0.5]], 10); line([[x, y], [x + Math.cos(am) * r * 0.78, y + Math.sin(am) * r * 0.78]], 6); circ(x, y, 10); ol(OUT, 0); }
function home(t, o = {}) { const night = o.night; g.fillStyle = night ? '#3a3550' : '#f0d9b0'; g.fillRect(0, 0, W, H);
  L(1, () => { g.fillStyle = night ? '#4a4466' : '#f3e0bc'; g.fillRect(-3000, -2000, 6000, 2700); for (let i = 0; i < 40; i++) { g.fillStyle = night ? 'rgba(255,255,255,0.05)' : 'rgba(180,120,80,0.12)'; circ(-3000 + (i % 10) * 600 + (Math.floor(i / 10) % 2) * 300, -1800 + Math.floor(i / 10) * 600, 40); g.fill(); }
    rr(-760, -300, 460, 520, 8); ol(night ? '#1a2244' : '#bfe4f6', 8); g.save(); rr(-760, -300, 460, 520, 8); g.clip(); if (night) { circ(-480, -160, 60); ol('#f4f0d8', 0); for (let i = 0; i < 12; i++) { circ(-740 + R(i) * 420, -280 + R(i + 3) * 300, 3); g.fillStyle = '#fff'; g.fill(); } } else { const sy = lerp(200, -120, ease(seg(o.u || 1, 0, 0.6))); circ(-530, sy, 80); ol('#ffd23f', 6); } g.restore(); line([[-530, -300], [-530, 220]], 6); line([[-760, -40], [-300, -40]], 6);
    g.fillStyle = night ? '#2e2a40' : '#b88a5a'; g.fillRect(-3000, 700, 6000, 3000); line([[-3000, 700], [3000, 700]], 6);
    rr(-500, 620, 1000, 40, 8); ol('#a06a3a', 6); line([[-440, 660], [-440, 1000]], 20, '#7a4a24'); line([[440, 660], [440, 1000]], 20, '#7a4a24'); if (night) { lamp(380, 620, 0.55, 1); }
  }); }
function train(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); for (let c = 0; c < 3; c++) { const cx = -c * 820; rr(cx - 400, -360, 780, 330, 26); ol(c === 0 ? '#c8862a' : '#b07622', 7); rr(cx - 400, -380, 780, 40, 14); ol('#5a3a1a', 6);
  for (let w = 0; w < 5; w++) { rr(cx - 360 + w * 150, -320, 110, 110, 14); ol('#cfe6f2', 5); } for (const wx of [-300, 260]) { circ(cx + wx, -20, 46); ol('#222', 6); g.save(); g.translate(cx + wx, -20); g.rotate(t * 10); line([[-30, 0], [30, 0]], 6, '#999'); g.restore(); } } g.restore(); }
function hospitalSign(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -120, 400, 160, 14); ol('#fff', 7); rr(-26, -100, 52, 120, 4); ol('#d83a3a', 0); rr(-60, -66, 120, 52, 4); ol('#d83a3a', 0); txt('HOSPITAL', 0, 80, 48, '#fff', 10); g.restore(); }
function phone(x, y, s, t, ring = 0) { g.save(); g.translate(x + Math.sin(t * 60) * 4 * ring, y); g.scale(s, s); rr(-90, -60, 180, 90, 20); ol('#222', 6); circ(0, -20, 36); ol('#ddd', 5); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; circ(Math.cos(a) * 24, -20 + Math.sin(a) * 24, 5); ol('#222', 0); } g.restore(); }
// ---------- shot table ----------
// P0 hook: the world expert proudly shows the little snake... then it turns
sh(0, 0, (t, u, lt) => { camPath([0, 380, 1.0], [60, 300, 1.25], u); lab(t); L(1, () => { const hold = (hR) => { snake(hR[0] + 40, hR[1] - 30, 0.45, t, { dir: 1, hang: 1, len: 260, look: -1, tongue: u > 0.5 }); };
  person(-120, 1000, 720, KARLC, pose('stand', t, { armR: -1.35, elbR: -0.25 }), { expr: u > 0.65 ? 'shock' : 'proud', hold, look: 0.6, sweat: u > 0.7 }, t); });
  popText('EXPERTO EN SERPIENTES', 330, lt, 0.2, '#fff', 80); if (u > 0.68) popText('…Y LO MATÓ UNA', 1120, lt, dur(0) * 0.68, '#ffd23f', 84); shakeAt(t, st(0) + dur(0) * 0.68, 16); tag(seg(lt, 0, 0.3)); });
// P1 Chicago 1957: classical museum, cars, Karl walks in
sh(1, 0, (t, u, lt) => { camPath([-300, -80, 0.42], [0, 20, 0.52], u); museumOutside(t, u); L(1, () => { const k = ease(seg(u, 0.2, 1)); person(lerp(-700, -60, k), 300, 420, KARL, pose(k < 1 ? 'walk' : 'stand', t, { armR: -0.2 }), { expr: 'happy', look: 0.4 }, t); rr(lerp(-700, -60, k) - 110, 120, 70, 60, 8); ol('#7a4a2a', 4); });
  label('CHICAGO, 1957', lt, 330); });
// P2 the zoo keeper brings a box: "¿qué especie es?"
sh(2, 0, (t, u, lt) => { camPath([-100, 400, 0.78], [0, 420, 0.9], u); lab(t); L(1, () => { const k = ease(seg(u, 0, 0.45));
  person(lerp(-1100, -330, k), 1000, 640, KEEP, pose(k < 1 ? 'walk' : 'carry', t), { expr: 'talk', talk: k >= 1, look: 0.5, hold: (hR, hL) => { rr(-60, (hR[1] + hL[1]) / 2 - 110, 150, 110, 8); ol('#b07a46', 5); txt('ZOO', 15, (hR[1] + hL[1]) / 2 - 55, 40, '#fff', 6); } }, t);
  person(330, 1000, 680, KARLC, pose('think', t), { expr: 'neutral', look: -0.6 }, t, true); }); popText('¿QUÉ ESPECIE ES?', 340, lt, dur(2) * 0.5, '#ffd23f', 88); });
// P3 the snake on the desk: green, calm, huge eyes; ruler < 1 m
sh(3, 0, (t, u, lt) => { camPath([0, 560, 1.5], [80, 560, 1.75], u); lab(t); L(1, () => { rr(-560, 600, 1120, 40, 4); ol('#f2d56a', 5); for (let i = 0; i <= 20; i++) line([[-540 + i * 54, 600], [-540 + i * 54, i % 5 ? 616 : 630]], 3);
  snake(lerp(200, 330, u), 560, 0.85, t, { len: 600, look: 1, tongue: true }); }); popText('MENOS DE 1 METRO', 420, lt, 0.3, '#fff', 84); if (u > 0.5) popText('OJOS ENORMES', 1120, lt, dur(3) * 0.5, '#9be36a', 84); });
// P4 Karl picks it up to look closely (push in)
sh(4, 0, (t, u, lt) => { camPath([0, 420, 0.95], [140, 260, 1.4], u, easeIn); lab(t); L(1, () => { const a = ease(seg(u, 0, 0.6));
  person(-80, 1000, 720, KARLC, pose('stand', t, { armR: lerp(-0.3, -1.45, a), elbR: lerp(0, -0.55, a), lean: 0.04 * a }), { expr: 'neutral', look: 0.8, hold: (hR) => { if (a > 0.3) snake(hR[0] + 30, hR[1] - 40, 0.45, t, { dir: 1, hang: 1, len: 260, look: -1 }); } }, t);
  if (a <= 0.3) snake(260, 630, 0.7, t, { len: 500, look: -1 }); }); });
// P5 THE BITE on the thumb: strike, freeze-ish punch, shake
sh(5, 0, (t, u, lt) => { const s = seg(u, 0.25, 0.4); camPath([-40, 420, 1.35], [-30, 400, 1.55], u); lab(t); L(1, () => {
  person(-80, 1000, 720, KARLC, pose('stand', t, { armR: -1.45, elbR: -0.55, lean: 0.04 }), { expr: s > 0.5 ? 'pain' : 'neutral', look: 0.8, sweat: s > 0.5,
    hold: (hR) => { snake(hR[0] + 30 - s * 20, hR[1] - 40, 0.45, t, { dir: -1, hang: 1, len: 260, strike: s > 0 ? 1 : 0, look: -1 }); } }, t); }, 1);
  if (s > 0) screen(() => { g.globalAlpha = 0.3 * (1 - seg(u, 0.4, 0.6)); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; });
  popText('¡ÑAC!', 520, lt, dur(5) * 0.3, '#ffd23f', 150); shakeAt(t, st(5) + dur(5) * 0.3, 38); });
// P6 thumb close-up: two tiny dots. "Casi nada"
sh(6, 0, (t, u, lt) => { camTo(0, 0, 1); g.fillStyle = '#c9d4bd'; g.fillRect(0, 0, W, H); screen(() => { g.save(); g.translate(W / 2, 1000 + Math.sin(t * 2) * 6); g.rotate(-0.25);
  rr(-200, -40, 400, 700, 160); ol('#efc29c', 8); rr(-170, -380, 300, 480, 150); ol('#efc29c', 8); rr(-110, -360, 170, 150, 70); ol('#f8e0cc', 5);
  const k = back(seg(lt, 0.3, 0.6)); for (const dx of [-36, 26]) { circ(dx - 20, -120, Math.max(0.01, 9 * k)); ol('#9a3a3a', 0); } g.restore();
  g.strokeStyle = '#ffd23f'; g.lineWidth = 8; g.beginPath(); g.arc(W / 2 - 30, 880, Math.max(0.01, 130 * back(seg(lt, 0.5, 0.8))), 0, 6.28); g.stroke(); });
  popText('DOS PUNTITOS', 330, lt, 0.2, '#fff', 90); if (u > 0.5) popText('CASI NADA', 1120, lt, dur(6) * 0.5, '#9be36a', 100); });
// P7 the guide book: boomslang (Africa), very venomous
sh(7, 0, (t, u, lt) => { camPath([0, 380, 0.9], [-60, 300, 1.05], u); lab(t); L(1, () => { person(-260, 1000, 700, KARLC, pose('think', t), { expr: 'worried', look: 0.7 }, t);
  const k = back(seg(lt, 0.2, 0.6)); g.save(); g.translate(330, 200); g.scale(k, k); rr(-300, -300, 600, 560, 20); ol('#fff', 7); snake(110, -80, 0.6, t, { len: 420, look: -1, tongue: true, dir: 1 }); txt('BÚMSLANG', 0, 90, 64, '#2f6a2a', 0); txt('ÁFRICA', 0, 170, 48, '#5a4a3a', 0); g.restore(); });
  if (u > 0.55) popText('MUY VENENOSA', 1120, lt, dur(7) * 0.55, '#ff6a5a', 100); });
// P8 "but it's just a baby": he shrugs it off
sh(8, 0, (t, u, lt) => { camPath([120, 420, 0.9], [60, 420, 1.0], u); lab(t); L(1, () => { person(-200, 1000, 700, KARLC, pose('no', t), { expr: 'smug', look: 0.5 }, t); snake(380, 615, 0.5, t, { len: 360, look: -1 }); txt('CRÍA', 330, 470, 52, '#fff', 10); });
  popText('"NO TIENE VENENO', 330, lt, 0.3, '#fff', 80); popText('SUFICIENTE"', 430, lt, 0.5, '#fff', 80); });
// P9 the scientist takes out his notebook
sh(9, 0, (t, u, lt) => { camPath([0, 380, 0.95], [-40, 300, 1.2], u); lab(t); L(1, () => { const k = ease(seg(u, 0.1, 0.5)); person(-60, 1000, 720, KARLC, pose('write', t), { expr: 'determined', look: 0.3,
    hold: (hR, hL) => { if (k > 0) { rr(hL[0] - 35, hL[1] - 55, 60, 78, 6); ol('#3a5a8a', 5); line([[hR[0], hR[1]], [hR[0] - 15, hR[1] - 30]], 6, '#d9a83a'); } } }, t); });
  popText('MODO CIENTÍFICO', 360, lt, 0.3, '#ffd23f', 90); });
// P10 notebook entries appear: náuseas, escalofríos, fiebre
sh(10, 0, (t, u, lt) => { camTo(0, 0, 1); g.fillStyle = '#8a6a4a'; g.fillRect(0, 0, W, H); screen(() => { notebook(W / 2, 980, 1.25, ['· NÁUSEAS', '· ESCALOFRÍOS', '· FIEBRE: 38.7 °C'], ease(seg(u, 0.05, 0.9)));
  const px = W / 2 - 220 + ease(seg(u, 0.05, 0.9)) * 520, py = 900 + Math.floor(ease(seg(u, 0.05, 0.9)) * 2.99) * 137; line([[px, py], [px + 60, py - 160]], 18, '#d9a83a'); }); label('CON CALMA', lt, 300, '#fff', 84); });
// P11 home by suburban train, like any day
sh(11, 0, (t, u, lt) => { camPath([200, -150, 0.7], [500, -150, 0.7], u); sky('#f0a070', '#f8dcb0'); L(0.1, () => clouds(t, -900, 4)); L(0.3, () => { for (let i = 0; i < 12; i++) { const x = -2400 + i * 400; rr(x, -60 - 300 - R(i) * 200, 300, 300 + R(i) * 200, 2); ol('#a59080', 5); } });
  L(0.6, () => { for (let i = 0; i < 10; i++) tree(-2400 + i * 520, 40, 1.1, i, t); }); L(1, () => { ground(160, '#a8a070', '#988f60'); line([[-4000, 170], [4000, 170]], 10, '#5a4a3a'); const tx = lerp(-200, 1400, u); train(tx, 150, 1, t);
    const wx = tx - 360 + 3 * 150 + 55; g.save(); rr(wx - 55, -170, 110, 110, 14); g.clip(); person(wx, -20, 170, KARL, pose('stand', t), { expr: 'neutral', look: 0.4, shadow: false }, t); g.restore(); }); label('DE VUELTA A CASA', lt, 330); });
// P12 night: bread with milk, then sleep
sh(12, 0, (t, u, lt) => { camPath([0, 360, 0.9], [60, 380, 1.0], u); home(t, { night: true }); L(1, () => { const sleep = u > 0.6; person(-60, 1000, 700, { ...KARL, jacket: '#6a5a7a' }, pose('sit', t, { armR: -0.5 + (sleep ? 0 : Math.sin(t * 5) * 0.2), elbR: 1.6, tilt: sleep ? 0.35 : 0 }), { expr: sleep ? 'closed' : 'neutral', look: 0.3 }, t);
  ell(220, 610, 110, 30); ol('#fff', 6); ell(220, 600, 90, 18); ol('#f4ecd8', 3); rr(170, 570, 90, 30, 8); ol('#d9a86a', 4); if (sleep) { for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; g.globalAlpha = 1 - ph; txt('Z', 60 + ph * 160, 300 - ph * 260, 60 + ph * 40, '#fff', 8); } g.globalAlpha = 1; } });
  label('PAN CON LECHE', lt, 330); });
// P13 morning: feels better, breakfast cereal eggs coffee
sh(13, 0, (t, u, lt) => { camPath([0, 380, 0.85], [-40, 400, 0.95], u); home(t, { u }); L(1, () => { person(-80, 1000, 700, KARL, pose('sit', t, { armR: -0.6 + Math.sin(t * 6) * 0.15, elbR: 1.7 }), { expr: 'happy', look: 0.4 }, t);
  ell(150, 610, 80, 22); ol('#e8eef4', 5); circ(150, 600, 30); ol('#fff', 0); circ(150, 600, 14); ol('#ffd23f', 0); rr(260, 540, 70, 80, 10); ol('#f6f1e3', 5); for (let i = 0; i < 2; i++) { g.globalAlpha = 0.6; circ(295 + Math.sin(t * 3 + i) * 10, 500 - ((t * 40 + i * 30) % 80), 14); ol('#fff', 0); g.globalAlpha = 1; } ell(-260, 612, 70, 22); ol('#e8eef4', 5); for (let i = 0; i < 6; i++) { circ(-290 + i * 12, 600, 9); ol('#e0b060', 0); } });
  popText('SE SIENTE MEJOR', 330, lt, 0.2, '#9be36a', 90); });
// P14 "go to the hospital" — "no: it would ruin my notes"
sh(14, 0, (t, u, lt) => { camPath([0, 380, 0.82], [0, 380, 0.92], u); lab(t, { desk: false }); L(1, () => { hospitalSign(380, 120, 0.9); person(380, 1000, 650, COL, pose('point', t, { armR: -2.2, elbR: 0.2 }), { expr: 'worried', talk: u < 0.5 }, t, true);
  person(-300, 1000, 700, KARLC, pose(u > 0.45 ? 'no' : 'stand', t), { expr: u > 0.45 ? 'determined' : 'neutral', look: 0.5, talk: u > 0.5, hold: (hR, hL) => { rr(hL[0] - 30, hL[1] - 50, 55, 70, 6); ol('#3a5a8a', 5); } }, t); });
  popText('¡AL HOSPITAL!', 300, lt, 0.1, '#fff', 86); if (u > 0.5) popText('"ARRUINARÍA MIS APUNTES"', 1120, lt, dur(14) * 0.5, '#ffd23f', 70); });
// P15 the venom is slow: clock running, the snake's shadow over the notebook
sh(15, 0, (t, u, lt) => { camTo(0, 0, 1); g.fillStyle = '#2a2a3a'; g.fillRect(0, 0, W, H); screen(() => { clock(W / 2, 760, 300, 8 + u * 5, (u * 300) % 60); g.globalAlpha = 0.85; g.save(); g.translate(0, 0); snake(W / 2 + 120, 1300, 1.0, t, { len: 500, look: -1, tongue: true, dir: -1 }); g.restore(); g.globalAlpha = 1;
  g.globalAlpha = 0.3 * seg(u, 0.4, 1); g.fillStyle = '#5a0f1a'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); popText('LENTO…', 300, lt, 0.2, '#fff', 100); if (u > 0.55) popText('Y NO PERDONA', 1650, lt, dur(15) * 0.55, '#ff6a5a', 96); shakeAt(t, st(15) + dur(15) * 0.55, 14); });
// P16 after lunch: feels bad, calls his wife (split screen)
sh(16, 0, (t, u, lt) => { camTo(0, 0, 1); screen(() => {
  g.save(); g.beginPath(); g.rect(0, 0, W, H / 2); g.clip(); g.translate(0, -H / 4); K.cam = { x: 0, y: 420, z: 0.62, rot: 0 }; lab(t); L(1, () => { phone(300, 600, 1, t); person(-100, 1000, 700, KARLC, pose('stand', t, { armR: -2.6, elbR: -2.4, lean: 0.06 }), { expr: 'pain', sweat: true, talk: true, look: 0.4 }, t); }); g.restore();
  g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); g.translate(0, H / 4); K.cam = { x: 0, y: 420, z: 0.62, rot: 0 }; home(t, { u: 1 }); L(1, () => { phone(-300, 600, 1, t, u < 0.3 ? 1 : 0); person(100, 1000, 680, WIFE, pose(u < 0.4 ? 'stand' : 'shock', t, { armL: 2.6, elbL: 2.4 }), { expr: u < 0.4 ? 'neutral' : 'scared', look: -0.5 }, t, true); }); g.restore(); });
  K.cam = { x: 0, y: 0, z: 1, rot: 0 }; screen(() => { line([[0, H / 2], [W, H / 2]], 14, '#fff'); txt('1:30 PM', W / 2, 260, 90, '#ffd23f', 14); }); });
// P17 3 PM: the clock, the empty chair, the open notebook (death never shown)
sh(17, 0, (t, u, lt) => { camPath([0, 300, 0.85], [0, 420, 1.1], u); lab(t); L(1, () => { clock(-420, -40, 150, 3, 0); rr(-150, 700 - 330, 300, 30, 6); ol('#6a4424', 6); line([[-130, 400], [-130, 1000]], 14, '#6a4424'); line([[130, 400], [130, 1000]], 14, '#6a4424'); rr(-150, 120, 300, 260, 20); ol('#7a5434', 6);
  rr(120, 600, 220, 40, 4); ol('#f6f1e3', 4); g.save(); g.translate(440, 610); line([[-40, 0], [40, 0]], 5); circ(-30, 0, 22); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke(); circ(30, 0, 22); g.stroke(); g.restore(); });
  popText('3:00 PM', 330, lt, 0.3, '#fff', 110); if (u > 0.5) popText('24 HORAS DESPUÉS', 1120, lt, dur(17) * 0.5, '#ffd23f', 84); });
// P18 the notebook becomes famous: museum display case, visitors
sh(18, 0, (t, u, lt) => { camPath([0, 300, 0.7], [0, 260, 0.85], u); g.fillStyle = '#2a2a38'; g.fillRect(0, 0, W, H); L(1, () => { g.fillStyle = '#3a3a4a'; g.fillRect(-3000, -2000, 6000, 2700); g.fillStyle = '#4a4050'; g.fillRect(-3000, 700, 6000, 3000);
  g.save(); g.globalAlpha = 0.25; poly([[-80, -900], [80, -900], [360, 600], [-360, 600]]); g.fillStyle = '#fff6c8'; g.fill(); g.restore();
  rr(-300, 300, 600, 400, 8); ol('#5a4a3a', 7); rr(-280, 120, 560, 200, 8); ol('rgba(200,230,255,0.35)', 6); g.save(); g.translate(0, 230); g.scale(0.22, 0.22); notebook(0, 0, 1, ['· NÁUSEAS', '· ESCALOFRÍOS', '· FIEBRE'], 1, { rot: 0 }); g.restore();
  crowdRow(t, -560, 1000, 2, 600, 1120, { pose: () => 'point', expr: () => 'shock', noflip: true });
  }); popText('EL REGISTRO DE', 300, lt, 0.2, '#fff', 86); popText('SU PROPIA MUERTE', 400, lt, 0.4, '#ffd23f', 86); });
// P19 question: hospital or notes?
sh(19, 0, (t, u, lt) => { camPath([0, 400, 0.9], [-40, 300, 1.4], u, easeIn); lab(t); L(1, () => { person(-120, 1000, 720, KARLC, pose('write', t), { expr: 'determined', look: 0.4, hold: (hR, hL) => { rr(hL[0] - 35, hL[1] - 55, 60, 78, 6); ol('#3a5a8a', 5); line([[hR[0], hR[1]], [hR[0] - 15, hR[1] - 30]], 6, '#d9a83a'); } }, t);
  rr(200, 470, 340, 170, 10); ol('rgba(200,230,255,0.5)', 6); snake(420, 570, 0.4, t, { len: 340, look: -1, tongue: true }); });
  popText('¿HOSPITAL', 340, lt, 0.3, '#fff', 100); popText('O APUNTES?', 450, lt, 0.6, '#ffd23f', 100); tag(seg(lt, 0, 0.3)); });

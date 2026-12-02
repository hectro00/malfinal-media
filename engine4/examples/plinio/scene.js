// Plinio el Viejo (23/24–79 d.C.): murió en la playa de Estabia durante la erupción del Vesubio (Plinio el Joven, Cartas 6.16). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, puff, speedLines, sky, tree, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const PLIN = { skin: '#f2c9a0', hair: '#bbb', hairStyle: 'bald', coat: '#f1ece0', pants: '#e8e0cc', shoes: '#6a4022', seed: 1 };
const SIS = { skin: '#f5d2b3', hair: '#5a3b22', hairStyle: 'bun', dress: true, coat: '#c06a8a', pants: '#a04a6a', shoes: '#4a2a1a', seed: 2 };
const POMP = { skin: '#e0a97f', hair: '#3a2a1a', hairStyle: 'curly', beard: true, coat: '#6a8ac0', pants: '#4a5a7a', shoes: '#3a2a1a', seed: 3 };
const HELM = { skin: '#c98e62', hair: '#2b1d14', hairStyle: 'side', beard: true, mustache: true, coat: '#8a5a2a', pants: '#5a3a22', shoes: '#2a1a12', seed: 4 };
const MSG = { skin: '#e8b98f', hair: '#141414', hairStyle: 'side', coat: '#c9a24a', pants: '#6a4a2a', shoes: '#2a1a12', seed: 5 };
const SERV = [0, 1].map((i) => ({ skin: ['#b97f58', '#e0a97f'][i], hair: ['#141414', '#5a3b22'][i], hairStyle: ['curly', 'side'][i], coat: ['#9a7a5a', '#7a8a6a'][i], pants: '#4a3a2a', shoes: '#2a1a12', seed: 8 + i }));
const SAIL = [0, 1, 2, 3].map((i) => ({ skin: ['#e0a97f', '#c98e62', '#f2c9a0', '#b97f58'][i], hair: ['#2b1d14', '#141414', '#7a5a3a', '#3a2a1a'][i], hairStyle: ['side', 'curly', 'bald', 'side'][i], coat: ['#8a5a2a', '#a06a3a', '#6a6a4a', '#7a4a2a'][i], pants: '#4a3a2a', shoes: '#2a1a12', seed: 11 + i }));
const FOLK = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#c98e62'][i % 4], hair: ['#2b1d14', '#5a3b22', '#7a5a3a', '#999'][i % 4], hairStyle: ['side', 'bald', 'bun', 'curly'][i % 4], dress: i % 3 === 2, coat: ['#c06a4a', '#6a8a5a', '#d8b86a', '#7a6aa0', '#c0a080', '#5a7aa0'][i], pants: '#4a3a2a', shoes: '#2a1a12', seed: 20 + i }));
const purple = (x, y, h) => { line([[x - h * 0.02, y - h * 0.6], [x - h * 0.02, y - h * 0.3]], Math.max(4, h * 0.02), '#7a2a6a'); };
const plin = (x, y, h, P, s = {}, t = 0, flip = false) => person(x, y, h, PLIN, P, s, t, flip);
// lying down: feet at (x,y), head towards -x
function lie(x, y, h, d, s, t) { g.save(); g.translate(x, y); g.rotate(-Math.PI / 2); person(0, 0, h, d, pose('stand', t), Object.assign({ shadow: false }, s), t); g.restore(); }
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #54', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function sun(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); for (let k = 0; k < 12; k++) { g.save(); g.rotate(k * Math.PI / 6 + t * 0.3); rr(-10, -230, 20, 60, 10); ol('#ffcf3a', 4); g.restore(); } circ(0, 0, 150); ol('#ffd84a', 6); g.restore(); }
function parchment(x, y, w, h) { rr(x, y, w, h, 24); ol('#f1e2b8', 8); g.save(); rr(x, y, w, h, 24); g.clip(); for (let i = 0; i < 18; i++) { ell(x + R(i) * w, y + R(i + 5) * h, 60 + R(i + 2) * 80, 30, R(i)); g.fillStyle = 'rgba(160,120,60,0.08)'; g.fill(); } g.restore(); }
function scroll(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-70, -22, 140, 44, 20); ol('#f1e2b8', 5); circ(-70, 0, 24); ol('#c9a86a', 5); circ(70, 0, 24); ol('#c9a86a', 5); g.restore(); }
function tablet(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-50, -66, 100, 132, 8); ol('#8a5a32', 5); rr(-38, -54, 76, 108, 4); ol('#5a3a22', 3); for (let k = 0; k < 4; k++) line([[-28, -36 + k * 22], [24, -36 + k * 22]], 3, '#d8c8a0'); g.restore(); }
function pillow(x, y, s, col = '#f4efe2') { g.save(); g.translate(x, y); g.scale(s, s); rr(-70, -30, 140, 60, 26); ol(col, 5); line([[-80, 10], [-60, 60]], 5, '#8a6a3a'); line([[80, 10], [60, 60]], 5, '#8a6a3a'); g.restore(); }
// pillow tied on the head of a person whose feet are at (x,y), height h
const headPillow = (x, y, h) => pillow(x, y - h * 0.97, h / 300 * 0.85);
// ash falling (screen space); a = density 0..1
function ash(t, a = 1, col = 'rgba(60,55,60,0.75)') { if (a <= 0) return; screen(() => { g.fillStyle = col; for (let i = 0; i < Math.floor(160 * a); i++) { const x = (R(i) * W * 1.3 + Math.sin(t + i) * 30 + t * 40) % (W * 1.2) - 40, y = ((R(i + 3) * H + t * (220 + R(i + 5) * 260)) % (H + 100)) - 50, r = 4 + R(i + 7) * 9; circ(x, y, r); g.fill(); } }); }
function pumice(t, a = 1) { if (a <= 0) return; screen(() => { for (let i = 0; i < Math.floor(26 * a); i++) { const x = R(i + 30) * W, y = ((R(i + 33) * H + t * (700 + R(i + 35) * 500)) % (H + 200)) - 100; ell(x, y, 12 + R(i) * 10, 9 + R(i + 1) * 6, R(i) * 3); ol('#a89a8a', 3); } }); }
// Vesuvius (own drawing). x,y = base centre; k = eruption 0..1 (pine-shaped cloud), dark = darker sky colours
function volcano(x, y, s, t, k = 0, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  if (k > 0) { const hgt = 1500 * ease(clamp(k * 1.4)), cap = ease(seg(k, 0.35, 1));
    g.fillStyle = o.cloud || '#8a7f80'; g.strokeStyle = OUT; g.lineWidth = 6;
    poly([[-110, -560], [110, -560], [70 + 30 * cap, -560 - hgt], [-70 - 30 * cap, -560 - hgt]]); g.fill(); g.stroke();
    for (let i = 0; i < 9; i++) { const yy = -600 - hgt * (i / 9); circ(Math.sin(t * 2 + i) * 30, yy, 90 + i * 6); g.fill(); g.stroke(); }
    if (cap > 0) for (let i = 0; i < 14; i++) { const a = (i / 13) * Math.PI, rx = 900 * cap, cx = Math.cos(a) * rx * (0.8 + R(i) * 0.3) + Math.sin(t * 0.8 + i) * 20, cy = -560 - hgt - Math.sin(a) * 200 * cap + 60; circ(cx, cy, (140 + R(i + 2) * 120) * cap); g.fill(); g.stroke(); }
    for (let i = 0; i < 6; i++) { const ph = (t * 0.7 + i / 6) % 1; circ(Math.sin(i * 3) * 80, -560 - ph * 300, 20 + ph * 50); g.fillStyle = `rgba(255,140,60,${0.7 * (1 - ph)})`; g.fill(); }
  }
  g.beginPath(); g.moveTo(-1100, 0); g.quadraticCurveTo(-500, -200, -180, -540); g.lineTo(-120, -580); g.lineTo(-40, -540); g.lineTo(40, -575); g.lineTo(120, -580); g.lineTo(180, -540); g.quadraticCurveTo(500, -200, 1100, 0); g.closePath(); ol(o.col || '#7a6a5a', 7);
  g.save(); g.clip(); for (let i = 0; i < 6; i++) line([[-200 + i * 80, -520], [-500 + i * 200, 0]], 6, 'rgba(40,30,30,0.25)'); if (k > 0.2) for (let i = 0; i < 3; i++) line([[-60 + i * 60, -560], [-160 + i * 150, -300 + i * 40]], 14, `rgba(255,110,40,${0.6 * k})`); g.restore();
  for (let i = 0; i < 5; i++) { ell(-700 + i * 350, -60 - R(i) * 60, 70, 40); ol('#6a8a4a', 4); }
  g.restore(); }
// Roman galley (own design). x,y = waterline centre; dir 1 = bow right
function galley(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 1.6 + (o.seed || 0)) * 0.04 * (o.rock ?? 1) + (o.tilt || 0)); g.scale(s * (o.dir === -1 ? -1 : 1), s);
  const row = o.row ?? 1; for (let k = 0; k < 8; k++) { const a = Math.sin(t * 5 + k * 0.3) * 0.4 * row; g.save(); g.translate(-280 + k * 80, -20); g.rotate(0.5 + a); line([[0, 0], [0, 170]], 8, '#6a4022'); g.restore(); }
  g.beginPath(); g.moveTo(-420, -140); g.lineTo(380, -140); g.quadraticCurveTo(470, -150, 520, -230); g.lineTo(540, -220); g.quadraticCurveTo(470, 20, 300, 30); g.lineTo(-300, 30); g.quadraticCurveTo(-420, 20, -460, -190); g.lineTo(-440, -200); g.closePath(); ol(o.col || '#a0603a', 7);
  rr(-400, -100, 800, 26, 6); ol('#e8c34a', 4); for (let k = 0; k < 8; k++) { circ(-280 + k * 80, -40, 12); ol('#3a2a22', 3); } poly([[520, 0], [600, 10], [520, 30]]); ol('#888', 4);
  line([[0, -140], [0, -640]], 12, '#5a3418'); line([[-200, -600], [200, -600]], 10, '#5a3418');
  if (o.sail !== false) { const b = Math.sin(t * 2) * 14; g.beginPath(); g.moveTo(-190, -595); g.lineTo(190, -595); g.quadraticCurveTo(230 + b, -400, 170, -240); g.lineTo(-170, -240); g.quadraticCurveTo(-210 + b, -400, -190, -595); g.closePath(); ol(o.sailCol || '#e8d8b0', 6); rr(-170, -460, 340, 40, 4); ol('#c0283a', 0); }
  if (o.ash) { for (let k = 0; k < 10; k++) { ell(-350 + R(k) * 700, -150, 40 + R(k + 2) * 40, 14 * o.ash); ol('#6a6066', 3); } }
  g.restore(); }
function sea(y, t, col = '#3f7fa8', amp = 16) { g.fillStyle = col; g.beginPath(); g.moveTo(-5000, 4000); for (let x = -5000; x <= 5000; x += 80) g.lineTo(x, y + Math.sin(x * 0.006 + t * 2.2) * amp + Math.sin(x * 0.013 - t * 1.7) * amp * 0.5); g.lineTo(5000, 4000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 6; for (let i = 0; i < 30; i++) { const xx = ((R(i) * 8000 + t * 60) % 8000) - 4000, yy = y + 60 + R(i + 4) * 900; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 80 + R(i + 1) * 60, yy); g.stroke(); } }
function column(x, y, h, s = 1) { rr(x - 30 * s, y - h, 60 * s, h, 4); ol('#efe6d4', 5); rr(x - 46 * s, y - h - 24 * s, 92 * s, 26 * s, 4); ol('#e0d4bc', 5); rr(x - 46 * s, y - 20 * s, 92 * s, 20 * s, 4); ol('#e0d4bc', 5); for (let k = -1; k <= 1; k++) line([[x + k * 14 * s, y - h + 10], [x + k * 14 * s, y - 30 * s]], 3, 'rgba(120,100,70,0.35)'); }
function candle(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-16, -120, 32, 120, 6); ol('#f4efe2', 4); ell(0, 0, 44, 12); ol('#c9a24a', 4); if (on > 0) { const fl = Math.sin(t * 13) * 4; g.beginPath(); g.moveTo(-12, -120); g.quadraticCurveTo(-14 + fl, -160, 0, -190); g.quadraticCurveTo(14 + fl, -160, 12, -120); g.closePath(); ol('#ffcf3a', 3); } g.restore(); }
function bed(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-420, -300, 40, 300, 8); ol('#6a4022', 6); rr(380, -230, 40, 230, 8); ol('#6a4022', 6); rr(-400, -170, 800, 80, 14); ol('#8a5a32', 6); rr(-380, -220, 760, 60, 26); ol('#f4efe2', 5); g.restore(); }
function zzz(x, y, t) { for (let k = 0; k < 3; k++) { const ph = (t * 0.6 + k / 3) % 1; g.globalAlpha = 1 - ph; txt('Z', x + ph * 120, y - ph * 220, 50 + ph * 40, '#fff', 8); } g.globalAlpha = 1; }
function cup(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-30, -60], [30, -60], [20, 0], [-20, 0]]); ol('#c9a86a', 4); ell(0, -60, 30, 8); ol('#7fd0ff', 3); g.restore(); }
// ---------- sets ----------
const SEA = 1180;
// Bay of Naples: Vesuvius across the water. k = eruption, dark 0..1
function bay(t, k = 0, dark = 0, o = {}) { const top = dark > 0.5 ? '#3a3036' : k > 0.3 ? '#c99a7a' : '#8fc4e8', bot = dark > 0.5 ? '#5a4a44' : k > 0.3 ? '#f0c890' : '#f6e2bc';
  sky(top, bot); if (!dark && !k) L(0.05, () => sun(-380, -520, 1.0, t)); if (dark < 0.5) L(0.08, () => clouds(t, -700, 4, 0.9)); if (!k) L(0.12, () => birds(t, -1200, -380, 4, 0.8, 70));
  L(0.3, () => volcano(o.vx ?? 300, 770, o.vs ?? 0.9, t, k, { cloud: dark > 0.5 ? '#3a3238' : '#8a7f80' }));
  L(0.6, () => sea(1060, t, dark > 0.5 ? '#2a3a4a' : '#3f7fa8', 8)); }
// stone terrace at Misenum (foreground plane 1)
function terrace(t, o = {}) { L(1, () => { g.fillStyle = '#d8c8a8'; g.fillRect(-4000, 1300, 8000, 2000); line([[-4000, 1300], [4000, 1300]], 6); for (let i = 0; i < 20; i++) line([[-3000 + i * 300, 1300], [-3200 + i * 340, 2600]], 4, 'rgba(120,100,70,0.3)');
  for (const cx of o.cols || [-620, 620]) column(cx, 1300, 760, 1.1); rr(-1400, 1180, 2800, 30, 6); ol('#efe6d4', 5); for (let i = 0; i < 14; i++) { rr(-1380 + i * 200, 1210, 26, 90, 6); ol('#efe6d4', 4); } }); }
function study(t, o = {}) { g.fillStyle = '#e8d4b0'; g.fillRect(0, 0, W, H); L(0.6, () => { for (let i = 0; i < 4; i++) { rr(-900 + i * 480, 300, 360, 640, 10); ol('#8a5a32', 6); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { circ(-850 + i * 480 + c * 80 + 20, 380 + r * 150, 30); ol(['#f1e2b8', '#e8d4a0', '#d8c490'][(r + c) % 3], 4); } } column(-1200, 1300, 900); column(1200, 1300, 900); });
  L(1, () => { g.fillStyle = '#b88a5a'; g.fillRect(-4000, 1300, 8000, 2000); line([[-4000, 1300], [4000, 1300]], 6); }); }
function villa(t, o = {}) { const dark = o.dark || 0; g.fillStyle = dark ? '#4a3e3a' : '#efd9b4'; g.fillRect(0, 0, W, H); L(0.6, () => { for (let i = -2; i <= 2; i++) { rr(-360 + i * 700, 360, 260, 380, 120); ol(dark ? '#2a2228' : '#6a9ac0', 6); } rr(-2400, 240, 4800, 40, 6); ol('#c06a4a', 5); });
  L(1, () => { g.fillStyle = dark ? '#5a4a40' : '#c9a06a'; g.fillRect(-4000, 1300, 8000, 2000); line([[-4000, 1300], [4000, 1300]], 6); for (let i = 0; i < 12; i++) { rr(-2400 + i * 400, 1310, 380, 60, 4); ol(dark ? '#5a4a40' : '#d8b07a', 3); } }); }
function beach(t, o = {}) { const dk = o.dark ?? 1; sky(dk ? '#1e1a1e' : '#8a7a7a', dk ? '#4a3a36' : '#c0a080'); L(0.25, () => volcano(500, 1000, 0.8, t, 1, { cloud: '#2a2428', col: '#3a3032' }));
  L(0.6, () => { sea(1000, t, '#2a3a4a', o.storm ? 60 : 18); if (o.storm) for (let i = 0; i < 8; i++) { const xx = -1800 + i * 500 + Math.sin(t * 2 + i) * 60; poly([[xx - 140, 1040], [xx, 900 + Math.sin(t * 3 + i) * 40], [xx + 140, 1040]]); ol('#3a5a7a', 5); } });
  L(1, () => { g.fillStyle = '#8a7a6a'; g.beginPath(); g.moveTo(-4000, 1240); g.quadraticCurveTo(0, 1200, 4000, 1240); g.lineTo(4000, 4000); g.lineTo(-4000, 4000); g.closePath(); ol('#8a7a6a', 6); for (let i = 0; i < 30; i++) { ell(-2000 + R(i) * 4000, 1300 + R(i + 2) * 600, 30 + R(i + 1) * 30, 10); ol('rgba(60,50,50,0.4)', 0); } }); }
// ---------- shots ----------
// P1 hook: Pliny on the beach writing on his tablet while Vesuvius erupts behind him
sh(0, 0, (t, u, lt) => { camPath([0, 980, 1.0], [80, 1000, 1.18], u); bay(t, 0.5 + 0.5 * u, 0, { vx: 200 }); L(1, () => { g.fillStyle = '#d8c09a'; g.fillRect(-4000, 1300, 8000, 2000); line([[-4000, 1300], [4000, 1300]], 6); });
  L(1, () => { plin(-120, 1500, 580, pose('write', t, { armR: -0.5 + Math.sin(t * 8) * 0.12 }), { expr: lt > 2 ? 'shock' : 'happy', look: 1 }, t); purple(-120, 1500, 580); tablet(-40, 1500 - 300, 0.9, 0.2); });
  pumice(t, seg(lt, 1.5, 3)); popText('ESTUDIÓ LA NATURALEZA', 400, lt, 0, '#ffd23f', 74); if (lt > 1.6) popText('…Y LA NATURALEZA LO MATÓ', 520, lt, 1.6, '#fff', 64); tag(); }, 1);
// P2 Misenum harbour: fleet of galleys, Pliny the admiral on the quay
sh(1, 0, (t, u, lt) => { camPath([-200, 980, 0.95], [100, 1000, 1.05], u); bay(t, 0, 0, { vx: 900, vs: 0.7 }); L(0.8, () => { galley(-900, 1130, 0.6, t, { row: 0, seed: 1 }); galley(200, 1150, 0.6, t, { row: 0, seed: 2 }); });
  L(1, () => { g.fillStyle = '#b8a888'; g.fillRect(-4000, 1350, 8000, 2000); line([[-4000, 1350], [4000, 1350]], 6); for (let i = 0; i < 20; i++) { rr(-3000 + i * 300, 1350, 290, 80, 4); ol('#a89878', 3); }
    plin(lerp(-400, 0, ease(seg(u, 0, 0.6))), 1560, 600, pose(u < 0.6 ? 'walk' : 'proud', t), { expr: 'smug' }, t); purple(lerp(-400, 0, ease(seg(u, 0, 0.6))), 1560, 600); person(420, 1560, 560, SAIL[0], pose('point', t, { armR: 2.6, elbR: 0.6 }), { expr: 'happy' }, t, true); });
  popText('AÑO 79', 400, lt, 0, '#fff', 110); popText('ALMIRANTE', 530, lt, dur(1) * 0.45, '#ffd23f', 96); });
// P3 study: scrolls pile up, counter to 37
sh(2, 0, (t, u, lt) => { camPath([0, 900, 1.0], [0, 920, 1.12], u); study(t); const n = Math.floor(lerp(1, 37, ease(seg(u, 0.05, 0.85))));
  L(1, () => { rr(-80, 1040, 600, 30, 6); ol('#6a4022', 5); rr(-40, 1070, 30, 230, 6); ol('#6a4022', 5); rr(470, 1070, 30, 230, 6); ol('#6a4022', 5);
    for (let i = 0; i < n; i++) scroll(40 + (i % 4) * 120, 1020 - Math.floor(i / 4) * 46, 0.8, (R(i) - 0.5) * 0.1);
    plin(-300, 1300, 620, pose('write', t, { armR: -0.9 + Math.sin(t * 9) * 0.12 }), { expr: 'happy', look: 1 }, t); purple(-300, 1300, 620); });
  popText('EL MÁS CURIOSO', 400, lt, 0, '#fff', 96); screen(() => { if (u > 0.1) { txt(String(n), W / 2, 560, 150, '#ffd23f', 18); txt('LIBROS', W / 2, 670, 70, '#fff', 12); } }); });
// P4 terrace: his sister points at something strange
sh(3, 0, (t, u, lt) => { camPath([-100, 960, 1.05], [60, 970, 1.15], u); bay(t, seg(u, 0.4, 1) * 0.15, 0, { vx: 900, vs: 0.6 }); terrace(t);
  L(1, () => { person(-260, 1500, 560, SIS, pose('point', t, { armR: -1.6 }), { expr: u > 0.3 ? 'shock' : 'neutral', look: 1, talk: true }, t); const turn = u > 0.45; plin(220, 1500, 600, pose(turn ? 'shock' : 'write', t), { expr: turn ? 'shock' : 'neutral', look: turn ? 1 : -1 }, t, !turn); purple(220, 1500, 600); });
  popText('24 DE AGOSTO', 400, lt, 0, '#fff', 100); popText('ALGO RARO…', 530, lt, dur(3) * 0.4, '#ffd23f', 96); });
// P5 the pine-shaped cloud rises over Vesuvius (camera tilts up with it)
sh(4, 0, (t, u, lt) => { camPath([0, 1000, 1.0], [0, 1000, 0.85], u); bay(t, ease(seg(u, 0, 0.8)) * 0.95 + 0.05, 0, { vx: 0, vs: 0.4 }); shakeAt(t, st(4) + 0.3, 18);
  popText('VESUBIO', 400, lt, 0, '#fff', 110); popText('FORMA DE PINO', 530, lt, dur(4) * 0.55, '#ffd23f', 100); });
// P6 everyone flees left; Pliny walks the other way, toward the boats, delighted
sh(5, 0, (t, u, lt) => { const x = lerp(-200, 300, ease(u)); camTo(x, 960, 1.0); bay(t, 1, 0, { vx: 600, vs: 0.6 }); terrace(t, { cols: [-900, 1500] });
  L(1, () => { crowdRow(t, lerp(400, -1600, u), 1560, 5, 520, 320, { cast: FOLK, pose: () => 'run', expr: () => 'scared', noflip: true }); plin(x + 40, 1500, 600, pose('walk', t, { armR: -1.4 }), { expr: 'happy' }, t, true); purple(x + 40, 1500, 600); galley(x + 700, 1260, 0.5, t, { row: 0 }); });
  popText('CUALQUIERA HUIRÍA', 400, lt, 0, '#fff', 90); popText('ÉL: ¡QUIERO VERLA!', 530, lt, dur(5) * 0.45, '#ffd23f', 88); });
// P7 a messenger runs in with a letter: a friend begs for rescue
sh(6, 0, (t, u, lt) => { camPath([0, 960, 1.05], [0, 960, 1.12], u); villa(t); const mx = lerp(-900, -200, ease(seg(u, 0, 0.4)));
  L(1, () => { person(mx, 1300, 560, MSG, pose(u < 0.4 ? 'run' : 'stand', t, u < 0.4 ? {} : { armR: -1.4, elbR: 0 }), { expr: 'scared', sweat: true, look: 1 }, t); if (u > 0.4) scroll(mx + 150, 1300 - 330, 0.7, 0.3);
    plin(260, 1300, 600, pose(u > 0.5 ? 'think' : 'stand', t), { expr: u > 0.5 ? 'worried' : 'neutral', look: -1 }, t, true); purple(260, 1300, 600); });
  screen(() => { const k = back(seg(lt, dur(6) * 0.45, dur(6) * 0.6)); if (k <= 0) return; g.save(); g.translate(W / 2, 1380); g.scale(k, k); parchment(-300, -160, 600, 300); txt('¡AUXILIO!', 0, -50, 90, '#c0283a', 10); txt('al pie del volcán', 0, 60, 50, '#5a3a22', 0); g.restore(); });
  popText('UNA CARTA', 400, lt, 0, '#fff', 100); });
// P8 the war galleys launch, oars rowing, toward the volcano
sh(7, 0, (t, u, lt) => { const x = lerp(-300, 500, u); camTo(x, 900, 0.8); bay(t, 1, 0, { vx: 1400, vs: 0.8 });
  L(1, () => { sea(1200, t, '#3f7fa8', 14); galley(x - 600, 1240, 0.8, t, { seed: 1 }); galley(x + 300, 1280, 0.9, t, { seed: 2 }); galley(x - 1500, 1230, 0.7, t, { seed: 3 }); });
  screen(() => speedLines(t, 'h', 0.25)); popText('CAMBIA DE PLAN', 400, lt, 0, '#fff', 96); popText('BARCOS DE GUERRA', 530, lt, dur(7) * 0.4, '#ffd23f', 92); });
// P9 on deck: hot ash and stones rain down, sailors cover their heads
sh(8, 0, (t, u, lt) => { camPath([0, 1000, 1.2], [0, 1020, 1.32], u); handheld(t, 8); bay(t, 1, 0.3, { vx: 400, vs: 1.2 });
  L(1, () => { g.fillStyle = '#a0603a'; g.fillRect(-4000, 1320, 8000, 2000); line([[-4000, 1320], [4000, 1320]], 6); rr(-4000, 1240, 8000, 30, 6); ol('#e8c34a', 4); for (let k = 0; k < 14; k++) { ell(-1400 + R(k) * 2800, 1360 + R(k + 2) * 300, 40 + R(k + 3) * 40, 14); ol('#6a6066', 3); }
    person(-360, 1560, 560, SAIL[1], pose('cover', t), { expr: 'scared' }, t); person(380, 1560, 560, SAIL[2], pose('cover', t + 0.5), { expr: 'scared' }, t, true); plin(0, 1520, 600, pose('stand', t), { expr: 'determined' }, t); purple(0, 1520, 600); });
  ash(t, 0.4 + 0.6 * u); pumice(t, 1); popText('LLUVIA DE CENIZA', 400, lt, 0, '#ffd23f', 92); });
// P10 the helmsman pleads to turn back; Pliny points forward
sh(9, 0, (t, u, lt) => { camPath([-150, 1000, 1.2], [150, 1000, 1.3], u); handheld(t, 6); bay(t, 1, 0.3, { vx: 400, vs: 1.2 });
  L(1, () => { g.fillStyle = '#a0603a'; g.fillRect(-4000, 1320, 8000, 2000); line([[-4000, 1320], [4000, 1320]], 6); rr(-4000, 1240, 8000, 30, 6); ol('#e8c34a', 4); line([[-560, 1560], [-460, 1100]], 14, '#6a4022');
    person(-340, 1560, 560, HELM, pose('plead', t), { expr: 'scared', talk: u < 0.45 }, t); plin(260, 1540, 610, pose(u > 0.45 ? 'point' : 'stand', t, u > 0.45 ? { armR: -1.7 } : {}), { expr: u > 0.45 ? 'determined' : 'neutral', talk: u > 0.45, look: 1 }, t, true); purple(260, 1540, 610); });
  ash(t, 0.6); popText('¡REGRESEMOS!', 400, lt, 0, '#fff', 96); if (u > 0.45) { screen(() => { const k = back(seg(lt, dur(9) * 0.45, dur(9) * 0.6)); g.save(); g.translate(W / 2, 560); g.scale(k, k); txt('LA FORTUNA AYUDA', 0, -50, 78, '#ffd23f', 14); txt('A LOS VALIENTES', 0, 40, 78, '#ffd23f', 14); g.restore(); }); } });
// P11 arrives at Stabiae: galley at the shore, his friend runs to greet him
sh(10, 0, (t, u, lt) => { camPath([0, 950, 0.9], [150, 980, 1.0], u); sky('#7a6a6a', '#c8a888'); L(0.25, () => volcano(-600, 1000, 0.7, t, 1)); L(0.5, () => { for (let i = 0; i < 3; i++) { rr(400 + i * 360, 700, 320, 260, 4); ol('#efd9b4', 5); poly([[380 + i * 360, 700], [560 + i * 360, 600], [740 + i * 360, 700]]); ol('#c06a4a', 5); } });
  L(0.7, () => sea(1100, t, '#3a5a7a', 12)); L(1, () => { g.fillStyle = '#c0a888'; g.fillRect(200, 1250, 4000, 2000); line([[200, 1250], [4000, 1250]], 6); galley(-500, 1240, 0.75, t, { row: 1 - u, ash: 0.6 });
    plin(lerp(-250, 120, ease(seg(u, 0.1, 0.6))), 1480, 580, pose(u < 0.6 ? 'walk' : 'stand', t), { expr: 'happy' }, t, true); purple(lerp(-250, 120, ease(seg(u, 0.1, 0.6))), 1480, 580); person(lerp(850, 450, ease(seg(u, 0.2, 0.7))), 1480, 560, POMP, pose(u < 0.7 ? 'run' : 'shock', t), { expr: 'shock', sweat: true }, t, true); });
  ash(t, 0.3); popText('ESTABIA', 400, lt, 0, '#fff', 110); popText('CASA DE UN AMIGO', 530, lt, dur(10) * 0.4, '#ffd23f', 86); });
// P12 the unbelievable part: bath, dinner, bed (3 beats in one shot)
sh(11, 0, (t, u, lt) => { const b = u < 0.38 ? 0 : u < 0.7 ? 1 : 2; camTo(0, 960, 1.15); villa(t);
  L(1, () => { if (b === 0) { plin(0, 1330, 600, pose('sit', t, { armL: 1.2, armR: -1.2, elbL: -1.5, elbR: 1.5 }), { expr: 'happy', shadow: false }, t); rr(-340, 1120, 680, 200, 60); ol('#c9a86a', 6); ell(0, 1130, 330, 30); ol('#9ad0e8', 4); for (let k = 0; k < 4; k++) { const ph = (t * 0.5 + k / 4) % 1; g.globalAlpha = 0.6 * (1 - ph); circ(-200 + k * 130, 1080 - ph * 300, 30 + ph * 40); ol('#fff', 0); g.globalAlpha = 1; } }
    if (b === 1) { rr(-240, 1100, 480, 30, 6); ol('#6a4022', 5); rr(-210, 1130, 30, 170, 6); ol('#6a4022', 5); rr(180, 1130, 30, 170, 6); ol('#6a4022', 5); ell(-90, 1090, 100, 24); ol('#e8e0cc', 4); ell(-90, 1070, 64, 28); ol('#c06a3a', 4); for (let k = 0; k < 4; k++) { circ(60 + k * 30, 1072 - (k % 2) * 18, 18); ol('#7a3a8a', 3); } cup(190, 1100, 1);
      plin(-310, 1300, 560, pose('sit', t, { armR: -1.4, elbR: 1.2 + Math.sin(t * 6) * 0.3 }), { expr: 'happy', talk: true, look: 1 }, t); purple(-310, 1300, 560); person(320, 1300, 540, POMP, pose('sit', t), { expr: 'worried', look: -1 }, t, true); }
    if (b === 2) { bed(0, 1300, 0.9); pillow(-280, 1100, 0.9); lie(300, 1110, 560, PLIN, { expr: 'closed' }, t); rr(-120, 1060, 460, 70, 30); ol('#7a6aa0', 5); zzz(-260, 900, t); } });
  popText(['SE BAÑA', 'CENA', 'Y SE DUERME'][b], 400, lt, [0, dur(11) * 0.38, dur(11) * 0.7][b], ['#7fd0ff', '#ffd23f', '#fff'][b], 110); });
// P13 he snores while the courtyard outside fills with ash
sh(12, 0, (t, u, lt) => { camPath([-300, 960, 1.0], [300, 960, 1.0], u); villa(t, { dark: 1 }); const lvl = ease(u);
  L(1, () => { rr(-1000, 600, 900, 700, 8); ol('#3a3036', 6); g.save(); rr(-1000, 600, 900, 700, 8); g.clip(); g.fillStyle = '#6a6066'; g.fillRect(-1000, 1300 - lvl * 460, 900, 700); for (let i = 0; i < 30; i++) { circ(-1000 + R(i) * 900, ((R(i + 2) * 700 + t * 300) % 700) + 600, 6); ol('#5a5056', 0); } g.restore(); line([[-1000, 600], [-1000, 1300]], 10, '#efd9b4'); line([[-100, 600], [-100, 1300]], 10, '#efd9b4');
    bed(450, 1300, 0.9); pillow(170, 1100, 0.8); lie(740, 1110, 520, PLIN, { expr: 'closed' }, t); rr(330, 1060, 440, 70, 30); ol('#7a6aa0', 5); zzz(220, 900, t); candle(950, 1300, 0.9, t);
    person(-500, 1300 - lvl * 460 + 10, 520, SERV[0], pose('shock', t), { expr: 'scared' }, t); });
  popText('RONCA…', 400, lt, 0, '#fff', 110); popText('…Y LA CENIZA SUBE', 530, lt, dur(12) * 0.35, '#ffd23f', 86); });
// P14 woken up: the ground shakes and the day is black
sh(13, 0, (t, u, lt) => { camPath([0, 960, 1.15], [0, 960, 1.25], u); villa(t, { dark: 1 }); shakeAt(t, st(13) + 0.2, 34); shakeAt(t, st(13) + dur(13) * 0.5, 30); handheld(t, 10);
  L(1, () => { bed(0, 1300, 1.0); plin(lerp(0, -150, seg(u, 0, 0.3)), 1300, 600, pose(u < 0.25 ? 'sit' : 'shock', t), { expr: 'shock', sweat: true }, t); purple(lerp(0, -150, seg(u, 0, 0.3)), 1300, 600); person(380, 1300, 560, SERV[1], pose('plead', t), { expr: 'scared', talk: true }, t, true); candle(-650, 1300, 1, t); });
  ash(t, 0.5); popText('LA TIERRA TIEMBLA', 400, lt, 0, '#fff', 90); popText('DE DÍA… PERO NEGRO', 530, lt, dur(13) * 0.45, '#ffd23f', 88); });
// P15 they walk to the beach with pillows tied on their heads (torches)
sh(14, 0, (t, u, lt) => { const x = lerp(-400, 300, u); camTo(x, 960, 1.0); beach(t);
  L(1, () => { const grp = [[POMP, -380], [PLIN, -60], [SERV[0], 240], [SERV[1], 520]]; for (const [d, dx] of grp) { const px = x + dx - 300 + u * 200; person(px, 1500, 540, d, pose('walk', t + dx * 0.01), { expr: 'worried' }, t, true); headPillow(px, 1500, 540); if (d === PLIN) purple(px, 1500, 540); }
    for (const dx of [-480, 640]) { const px = x + dx - 300 + u * 200; line([[px, 1500], [px, 1050]], 12, '#6a4022'); const fl = Math.sin(t * 12) * 6; g.beginPath(); g.moveTo(px - 26, 1050); g.quadraticCurveTo(px + fl, 960, px + 26, 1050); ol('#ffb03a', 4); } });
  ash(t, 0.6); popText('ALMOHADAS', 400, lt, 0, '#fff', 110); popText('CONTRA LAS PIEDRAS', 530, lt, dur(14) * 0.4, '#ffd23f', 84); });
// P16 the sea is too wild to escape
sh(15, 0, (t, u, lt) => { camPath([0, 960, 0.95], [0, 1000, 1.05], u); beach(t, { storm: 1 }); handheld(t, 12);
  L(0.6, () => { galley(200, 1020, 0.55, t, { rock: 6, sail: false, seed: 4 }); });
  L(1, () => { person(-200, 1500, 560, PLIN, pose('shock', t), { expr: 'scared' }, t, true); headPillow(-200, 1500, 560); person(220, 1500, 540, HELM, pose('no', t), { expr: 'sad' }, t); });
  ash(t, 0.5); popText('MAR BRAVO', 400, lt, 0, '#7fd0ff', 110); popText('NO HAY SALIDA', 530, lt, dur(15) * 0.4, '#fff', 96); });
// P17 Pliny lies on a sheet and asks for cold water
sh(16, 0, (t, u, lt) => { camPath([0, 1050, 1.05], [0, 1060, 1.15], u); beach(t);
  L(1, () => { rr(-440, 1380, 660, 50, 10); ol('#f4efe2', 5); lie(160, 1390, 540, PLIN, { expr: 'sad', talk: u < 0.5 }, t);
    const sx = lerp(700, 260, ease(seg(u, 0.3, 0.8))); person(sx, 1500, 540, SERV[0], pose(u < 0.8 ? 'walk' : 'carry', t), { expr: 'worried' }, t, true); cup(sx - 100, 1500 - 280, 1.1); });
  ash(t, 0.4); popText('AGUA FRÍA…', 400, lt, 0, '#7fd0ff', 110); });
// P18 sulfur fumes: he stands up held by two servants… a cloud of fumes covers them (never shown)
sh(17, 0, (t, u, lt) => { camPath([0, 1000, 1.15], [0, 1000, 1.05], u); beach(t); const fum = seg(u, 0.55, 0.95);
  L(1, () => { const up = ease(seg(u, 0.1, 0.45)); person(-260, 1500, 540, SERV[0], pose('carry', t), { expr: 'scared' }, t); person(260, 1500, 540, SERV[1], pose('carry', t), { expr: 'scared' }, t, true); plin(0, lerp(1560, 1500, up), 600, pose(up < 1 ? 'crouch' : 'stand', t), { expr: 'pain' }, t); purple(0, 1500, 600);
    for (let i = 0; i < 10; i++) { const ph = (t * 0.3 + i / 10) % 1; g.globalAlpha = 0.35 + 0.6 * fum; circ(-1200 + ph * 2400, 1300 - R(i) * 500, 140 + R(i + 2) * 120 + fum * 200); ol('#c8c04a', 0); } g.globalAlpha = 1; puff(0, 1400, 2.4, seg(u, 0.6, 0.98), '#b8b05a'); });
  if (u > 0.75) screen(() => { g.fillStyle = `rgba(190,180,80,${seg(u, 0.75, 1) * 0.85})`; g.fillRect(0, 0, W, H); });
  popText('AZUFRE', 400, lt, 0, '#ffe14a', 120); });
// P19 empty beach covered in ash; only his writing tablet and a pillow remain
sh(18, 0, (t, u, lt) => { camPath([0, 1050, 1.0], [0, 1300, 1.3], u); beach(t); fx({ sepia: 0.4 });
  L(1, () => { tablet(-40, 1440, 1.6, 0.4); pillow(260, 1460, 1.1, '#bdb6a8'); for (let i = 0; i < 6; i++) { ell(-500 + i * 200, 1500 + R(i) * 40, 90, 20); ol('#6a6066', 0); } });
  ash(t, 0.3); popText('MÁS CERCA QUE NADIE', 400, lt, 0, '#fff', 84); popText('…Y NO REGRESÓ', 530, lt, dur(18) * 0.45, '#ffd23f', 96); });
// P20 question: the pine cloud over the bay
sh(19, 0, (t, u, lt) => { camPath([0, 1000, 0.9], [0, 1000, 1.0], u); bay(t, 1, 0, { vx: 120, vs: 0.42 }); L(1, () => { g.fillStyle = '#d8c09a'; g.fillRect(-4000, 1650, 8000, 2000); line([[-4000, 1650], [4000, 1650]], 6); plin(-300, 1850, 600, pose('point', t, { armR: -1.9 }), { expr: 'happy', look: 1 }, t); purple(-300, 1850, 600); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 420); g.scale(k, k); txt('¿TE HABRÍAS ACERCADO', 0, -60, 72, '#fff', 16); txt('A VER LA NUBE?', 0, 50, 96, '#ffd23f', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

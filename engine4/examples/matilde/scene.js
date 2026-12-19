// Archiduquesa Matilde de Austria — el cigarro escondido (Viena, 1867) (engine4). Death never shown, no gore.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const MAT = { skin: '#f6d6bd', hair: '#6b3a22', hairStyle: 'bun', dress: true, coat: '#f4eefa', jacket: '#f4eefa', shirt: '#fff', pants: '#2a2a30', shoes: '#c8a0b0', seed: 3 };
const MATD = { ...MAT, coat: '#8fb0d8', jacket: '#8fb0d8' }; // day dress
const ALB = { skin: '#efc29c', hair: '#9a9a9a', hairStyle: 'bald', mustache: true, coat: '#f2efe4', jacket: '#f2efe4', shirt: '#f2efe4', pants: '#b2242a', shoes: '#111', seed: 7 };
const HUM = { skin: '#e8b98f', hair: '#2b1d14', hairStyle: 'side', mustache: true, coat: '#24365e', jacket: '#24365e', shirt: '#fff', pants: '#24365e', shoes: '#111', seed: 9 };
const PRI = { skin: '#f5d2b3', hair: '#e2b866', hairStyle: 'bun', dress: true, coat: '#f0b8c8', jacket: '#f0b8c8', shirt: '#fff', pants: '#2a2a30', shoes: '#5a2a2a', seed: 12 };
const DOC = { skin: '#d9a679', hair: '#555', hairStyle: 'side', glasses: true, beard: true, coat: '#2a2a30', jacket: '#2a2a30', shirt: '#fff', pants: '#2a2a30', shoes: '#111', seed: 11 };
const MOM = { skin: '#f5d2b3', hair: '#5a3b22', hairStyle: 'bun', dress: true, coat: '#6a3a5a', jacket: '#6a3a5a', shirt: '#fff', pants: '#2a2a30', shoes: '#3a2020', seed: 14 };
const FAM = [ALB, { ...PRI, coat: '#7a8ac0', jacket: '#7a8ac0', hair: '#6b3a22', seed: 30 }, { ...CROWD[1], hat: null, seed: 31 }, { ...CROWD[3], hat: null, seed: 32 }, { ...CROWD[0], hat: null, seed: 33 }];
const FL = 1000; // floor line for people
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #78', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function label(s1, lt, y = 330, col = '#fff', size = 84) { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(s1, W / 2, y, size, col, 14); g.globalAlpha = 1; }); }
function tint(c, a) { if (a <= 0) return; screen(() => { g.fillStyle = c; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); }
function cig(x, y, s, rot = 0, lit = 1, t = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-60, -7, 120, 14, 5); ol('#fbfbf6', 4); rr(-60, -7, 30, 14, 4); ol('#e0a050', 4);
  if (lit) { circ(64, 0, 9 + Math.sin(t * 9) * 1.5); ol('#ff6a2a', 3); circ(64, 0, 5); ol('#ffd23f', 0); } g.restore(); }
function smokeCurl(x, y, t, s = 1, a = 1) { g.save(); g.globalAlpha = a; for (let k = 0; k < 6; k++) { const ph = (t * 0.35 + k / 6) % 1; g.globalAlpha = a * 0.7 * (1 - ph); circ(x + Math.sin(ph * 7 + k) * 26 * s, y - ph * 300 * s, (8 + ph * 34) * s); ol('#e8eaf0', 3); } g.restore(); }
function flames(x, y, w, s, t, k) { if (k <= 0) return; g.save(); g.translate(x, y); for (let i = 0; i < 7; i++) { const fx0 = (i / 6 - 0.5) * w, hh = (70 + R(i) * 70 + Math.sin(t * 14 + i * 2) * 22) * s * k;
  g.beginPath(); g.moveTo(fx0 - 26 * s, 0); g.quadraticCurveTo(fx0 - 30 * s, -hh * 0.5, fx0 + Math.sin(t * 11 + i) * 10 * s, -hh); g.quadraticCurveTo(fx0 + 30 * s, -hh * 0.5, fx0 + 26 * s, 0); g.closePath(); ol(i % 2 ? '#ff8a2a' : '#ffb22a', 4);
  g.beginPath(); g.moveTo(fx0 - 12 * s, 0); g.quadraticCurveTo(fx0, -hh * 0.6, fx0 + 12 * s, 0); g.closePath(); ol('#ffe56a', 0); } g.restore(); }
function candle(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-16, -110, 32, 110, 6); ol('#f6f1e3', 5); rr(-40, -6, 80, 14, 6); ol('#c9a04a', 5);
  if (on > 0) { g.globalAlpha = on; g.beginPath(); g.moveTo(-12, -112); g.quadraticCurveTo(0, -170 - Math.sin(t * 9) * 8, 12, -112); g.closePath(); ol('#ffcf4a', 3); g.globalAlpha = 0.25 * on; circ(0, -130, 70); g.fillStyle = '#ffe9a0'; g.fill(); g.globalAlpha = 1; } g.restore(); }
function frameArt(x, y, w, h, fn) { rr(x - 16, y - 16, w + 32, h + 32, 6); ol('#c9a04a', 7); rr(x, y, w, h, 2); ol('#e8dcc0', 5); g.save(); rr(x, y, w, h, 2); g.clip(); fn(); g.restore(); }
function crown(x, y, s, col = '#ffd23f') { g.save(); g.translate(x, y); g.scale(s, s); poly([[-60, 0], [60, 0], [70, -70], [35, -30], [0, -80], [-35, -30], [-70, -70]]); ol(col, 6); circ(0, -80, 10); ol('#e0405a', 4); g.restore(); }
function heart(x, y, s, col = '#ff5a7a') { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -40, -60, 0, -30); g.bezierCurveTo(40, -60, 60, -10, 0, 30); ol(col, 5); g.restore(); }
// ---------- sets ----------
function salon(t, o = {}) { // palace dressing room: striped wallpaper, tall window, mirror, candles
  g.fillStyle = o.dark ? '#2a2440' : '#e8d6c8'; g.fillRect(0, 0, W, H);
  L(1, () => { g.fillStyle = o.dark ? '#3a2f52' : '#f1dfd0'; g.fillRect(-3000, -2000, 6000, 2700); for (let i = 0; i < 26; i++) { g.fillStyle = o.dark ? 'rgba(255,255,255,0.03)' : 'rgba(190,140,150,0.25)'; g.fillRect(-3000 + i * 240, -2000, 70, 2700); }
    rr(-3000, 560, 6000, 30, 2); ol('#c9a04a', 5);
    rr(-900, -650, 420, 900, 10); ol(o.dark ? '#141a36' : '#9fc4e6', 8); g.save(); rr(-900, -650, 420, 900, 10); g.clip(); if (o.dark) { circ(-600, -500, 50); ol('#f6eec8', 0); for (let i = 0; i < 8; i++) { circ(-880 + R(i) * 380, -630 + R(i + 2) * 500, 3); g.fillStyle = '#fff'; g.fill(); } } else { clouds(t, -600, 2, 0.5); } g.restore();
    line([[-690, -650], [-690, 250]], 7); line([[-900, -200], [-480, -200]], 7); const cw = Math.sin(t * 1.1) * 18; poly([[-960, -700], [-840 + cw, -700], [-870 + cw, 300], [-980, 300]]); ol('#8a2a3a', 6); poly([[-420, -700], [-540 + cw, -700], [-510 + cw, 300], [-400, 300]]); ol('#8a2a3a', 6);
    if (o.mirror !== false) { ell(620, -200, 220, 300); ol('#c9a04a', 10); ell(620, -200, 190, 270); ol(o.dark ? '#4a5a7a' : '#cfe4ee', 5); line([[520, -380], [600, -440]], 8, 'rgba(255,255,255,0.7)'); }
    g.fillStyle = o.dark ? '#3a2a2a' : '#8a5a3a'; g.fillRect(-3000, 700, 6000, 3000); line([[-3000, 700], [3000, 700]], 6); for (let i = 0; i < 18; i++) line([[-3000 + i * 360, 700], [-3400 + i * 420, 3000]], 3, 'rgba(0,0,0,0.15)');
    rr(380, 520, 480, 40, 6); ol('#8a5a34', 6); line([[420, 560], [420, 760]], 16, '#6a4424'); line([[820, 560], [820, 760]], 16, '#6a4424'); candle(480, 520, 0.8, t, o.candleOff ? 0 : 1); candle(780, 520, 0.8, t + 1, o.candleOff ? 0 : 1);
  }); }
function vienna(t, u) { sky('#f3b98a', '#fde6c4'); L(0.1, () => clouds(t, -950, 4)); L(0.15, () => birds(t, -1300, -700, 5, 0.8, 70));
  L(0.3, () => { for (let i = 0; i < 10; i++) { const x = -2200 + i * 440, h = 380 + R(i) * 420; rr(x, -80 - h, 400, h, 2); ol(['#e8d2b0', '#d8c0a0', '#f0dcc0'][i % 3], 5); poly([[x - 10, -80 - h], [x + 410, -80 - h], [x + 200, -80 - h - 90]]); ol('#6a8a7a', 5); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rr(x + 50 + c * 115, -80 - h + 50 + r * 110, 50, 70, 3); ol('#ffe6a3', 0); } }
    // cathedral spire (generic gothic)
    poly([[-140, -80], [140, -80], [60, -1000], [0, -1250], [-60, -1000]]); ol('#c8b48a', 6); for (let i = 0; i < 6; i++) line([[-100 + i * 8, -200 - i * 140], [100 - i * 8, -200 - i * 140]], 4, '#a89470'); });
  L(1, () => { ground(140, '#c8bca8', '#b8ac98'); for (let i = 0; i < 5; i++) lamp(-1600 + i * 800, 140, 0.9, 1); }); }
function palaceExt(t, dusk = 0) { sky(dusk ? '#3a3a6a' : '#8cc0e6', dusk ? '#f0a070' : '#e8f4fa'); L(0.1, () => clouds(t, -950, 4)); if (dusk) L(0.15, () => { circ(700, -900, 60); ol('#fff6d8', 0); });
  L(0.5, () => { rr(-1400, -900, 2800, 1040, 4); ol('#f2d27a', 7); for (let r = 0; r < 3; r++) for (let c = 0; c < 11; c++) { rr(-1320 + c * 250, -840 + r * 300, 110, 200, 6); ol(dusk ? (R(c + r * 3) > 0.4 ? '#ffe6a3' : '#4a5a7a') : '#9fc4e6', 5); } poly([[-1460, -900], [1460, -900], [1300, -1050], [-1300, -1050]]); ol('#5a8a7a', 7); poly([[-300, -1050], [300, -1050], [0, -1250]]); ol('#f2d27a', 7); circ(0, -1110, 50); ol('#fff', 5); });
  L(1, () => { ground(140, '#d8ccb0', '#c8bca0'); for (let i = 0; i < 6; i++) tree(-1800 + i * 720, 140, 0.9, i, t); }); }
function study(t) { g.fillStyle = '#3a4a3a'; g.fillRect(0, 0, W, H); L(1, () => { g.fillStyle = '#4a5a48'; g.fillRect(-3000, -2000, 6000, 2700); for (let i = 0; i < 26; i++) line([[-3000 + i * 240, -2000], [-3000 + i * 240, 700]], 3, '#3f4f3e');
  frameArt(-260, -620, 520, 380, () => { g.fillStyle = '#9ab8d0'; g.fillRect(-260, -620, 520, 380); for (let i = 0; i < 6; i++) { line([[-220 + i * 80, -300], [-200 + i * 80, -420]], 6, '#3a3a3a'); circ(-200 + i * 80, -430, 14); ol('#e8d0b0', 3); } g.fillStyle = '#7a9a5a'; g.fillRect(-260, -300, 520, 60); });
  // flags (generic colours, own design)
  for (const sx of [-1, 1]) { line([[sx * 700, 700], [sx * 700, -500]], 14, '#6a4424'); poly([[sx * 700, -500], [sx * 700 + sx * 260, -470 + Math.sin(t * 2) * 10], [sx * 700 + sx * 260, -300 + Math.sin(t * 2) * 10], [sx * 700, -330]]); ol('#f2efe4', 5); g.save(); g.beginPath(); g.rect(Math.min(sx * 700, sx * 960), -440, 260, 60); g.clip(); poly([[sx * 700, -440], [sx * 960, -440], [sx * 960, -380], [sx * 700, -380]]); ol('#b2242a', 0); g.restore(); }
  g.fillStyle = '#5a3a2a'; g.fillRect(-3000, 700, 6000, 3000); line([[-3000, 700], [3000, 700]], 6); rr(-3000, 760, 6000, 400, 0); ol('#8a2a3a', 0); }); }
function hallway(t) { g.fillStyle = '#d8c4a8'; g.fillRect(0, 0, W, H); L(1, () => { g.fillStyle = '#e6d2b4'; g.fillRect(-4000, -2000, 8000, 2700);
  for (let i = 0; i < 8; i++) { const x = -3200 + i * 900; rr(x, -500, 260, 600, 120); ol('#c9a04a', 7); rr(x + 20, -480, 220, 580, 110); ol('#f2e6cc', 4); frameArt(x + 450, -420, 240, 300, () => { g.fillStyle = ['#8aa0c0', '#c0a080', '#90b090'][i % 3]; g.fillRect(x + 450, -420, 240, 300); circ(x + 570, -290, 60); ol('#e8c8a0', 4); }); }
  g.fillStyle = '#8a5a3a'; g.fillRect(-4000, 700, 8000, 3000); line([[-4000, 700], [4000, 700]], 6); rr(-4000, 820, 8000, 220, 0); ol('#8a2a3a', 0); line([[-4000, 840], [4000, 840]], 5, '#c9a04a'); line([[-4000, 1020], [4000, 1020]], 5, '#c9a04a'); }); }
function theater(t, u) { g.fillStyle = '#2a1a22'; g.fillRect(0, 0, W, H); L(0.6, () => { rr(-1300, -900, 2600, 1300, 20); ol('#e8b04a', 10); g.fillStyle = '#3a6a8a'; g.fillRect(-1250, -850, 2500, 1200);
  for (let i = 0; i < 5; i++) { circ(-800 + i * 400, -700 + Math.sin(t + i) * 20, 40); ol('#ffe9a0', 0); }
  const op = ease(seg(u, 0, 0.4)); for (const sx of [-1, 1]) { poly([[sx * 1300, -900], [sx * lerp(0, 1200, op), -900], [sx * lerp(60, 1100, op), 400], [sx * 1300, 400]]); ol('#b2242a', 8); for (let i = 1; i < 5; i++) line([[sx * lerp(lerp(0, 1200, op), 1300, i / 5), -900], [sx * lerp(lerp(60, 1100, op), 1300, i / 5), 400]], 4, '#8a1a22'); }
  rr(-1400, -1000, 2800, 140, 10); ol('#b2242a', 8); });
  L(1, () => { g.fillStyle = '#4a2a2a'; g.fillRect(-3000, 700, 6000, 3000); rr(-1400, 640, 2800, 80, 6); ol('#c9a04a', 7); }); }
function bedroom(t, o = {}) { salon(t, { dark: true, mirror: false, candleOff: o.candleOff }); }
function bedFg(t) { rr(-640, 540, 60, 460, 8); ol('#6a4424', 6); rr(560, 760, 60, 240, 8); ol('#6a4424', 6); rr(-610, 830, 1200, 110, 14); ol('#f6f1e3', 6); rr(-570, 760, 230, 90, 34); ol('#fff', 5);
  circ(-450, 750, 62); ol(MAT.skin, 6); circ(-450, 690, 50); ol(MAT.hair, 6); line([[-478, 755], [-458, 755]], 5); line([[-432, 755], [-412, 755]], 5); rr(-360, 770, 900, 170, 60); ol('#8a7ab0', 6); }
function weddingSet(t) { g.fillStyle = '#f0e2c8'; g.fillRect(0, 0, W, H); L(1, () => { g.fillStyle = '#f6ead2'; g.fillRect(-3000, -2000, 6000, 2700);
  for (let i = 0; i < 5; i++) { const x = -1400 + i * 700; rr(x - 60, -900, 120, 1600, 6); ol('#e8dcc0', 6); } g.strokeStyle = OUT; g.lineWidth = 30; g.beginPath(); g.arc(0, 200, 520, Math.PI, 0); g.stroke(); g.strokeStyle = '#f2d27a'; g.lineWidth = 18; g.stroke();
  g.fillStyle = '#8a2a3a'; g.fillRect(-300, 700, 600, 3000); g.fillStyle = '#c8b89a'; g.fillRect(-3000, 700, 2700, 3000); g.fillRect(300, 700, 2700, 3000); line([[-3000, 700], [3000, 700]], 6);
  for (let i = 0; i < 24; i++) { const ph = (t * 0.25 + R(i)) % 1; circ(-900 + R(i + 2) * 1800, -800 + ph * 1600, 9); ol(['#ff9ab0', '#fff', '#ffd23f'][i % 3], 0); } }); }
function calendar(x, y, s, day, mon) { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -240, 400, 480, 20); ol('#fbf7ea', 7); rr(-200, -240, 400, 120, 20); ol('#b2242a', 7); txt(mon, 0, -180, 64, '#fff', 0); txt(day, 0, 40, 190, '#24365e', 0); g.restore(); }
// her dress hem flame & smoke behind her back. bx = her x, k = fire 0..1
function behindBack(x, y, h, t, lit, flip = false) { const hx = x + (flip ? 1 : -1) * h * 0.16, hy = y - h * 0.42; cig(hx, hy, h / 600, flip ? 0.2 : -0.2, lit, t); if (lit) smokeCurl(hx + (flip ? 50 : -50) * h / 600, hy - 10, t, h / 450); }
// ---------- shot table ----------
// P0 hook: she hides the lit cigarette behind her back, smoke rising, door bursts open
sh(0, 0, (t, u, lt) => { camPath([-40, 600, 1.5], [-40, 580, 1.7], u); salon(t); L(1, () => { behindBack(0, FL, 760, t, 1); person(0, FL, 760, MAT, pose('stand', t, { armR: 0.35, elbR: 0.2, armL: -0.1 }), { expr: u > 0.5 ? 'shock' : 'worried', look: 0.6 }, t);
  smokeCurl(-150, FL - 420, t * 1.3, 1.8); });
  popText('IBA A SER REINA', 330, lt, 0.15, '#fff', 92); if (u > 0.5) popText('…Y LA MATÓ UN CIGARRO', 1650, lt, dur(0) * 0.5, '#ff8a3a', 80); shakeAt(t, 0.05, 16); tag(seg(lt, 0, 0.3)); });
// P1 she puts a finger to her lips: shh, nobody must know
sh(1, 0, (t, u, lt) => { camPath([60, 340, 1.4], [40, 330, 1.6], u); salon(t); L(1, () => { behindBack(0, FL, 760, t, 1); person(0, FL, 760, MAT, pose('stand', t, { armL: 0.5, elbL: -2.7, armR: 0.35 }), { expr: 'smug', look: 0.8 }, t); });
  popText('¡SHHH!', 1700, lt, 0.2, '#ffd23f', 130); popText('PARA NO METERSE', 330, lt, 0.3, '#fff', 84); popText('EN PROBLEMAS', 430, lt, 0.55, '#fff', 84); });
// P2 Vienna 1867: she walks through the city at sunset
sh(2, 0, (t, u, lt) => { camPath([-300, 120, 0.85], [100, 150, 0.95], u); vienna(t, u); L(1, () => { const k = ease(seg(u, 0, 0.7)); person(lerp(-900, 120, k), 140 + 380, 600, MATD, pose(k < 1 ? 'walk' : 'proud', t), { expr: 'happy', look: 0.4 }, t); });
  label('VIENA, 1867', lt, 330); if (u > 0.55) popText('18 AÑOS', 1500, lt, dur(2) * 0.55, '#ffd23f', 110); });
// P3 her father, the strict field marshal, stamps and salutes
sh(3, 0, (t, u, lt) => { camPath([0, 380, 0.9], [0, 400, 1.05], u); study(t); L(1, () => { const k = seg(u, 0.25, 0.4); person(0, FL, 780, ALB, k > 0 && k < 1 ? pose('stamp', t) : pose('proud', t), { expr: 'angry', look: 0 }, t);
  });
  popText('MARISCAL DE CAMPO', 330, lt, 0.2, '#fff', 80); if (u > 0.5) popText('MUY ESTRICTO', 1550, lt, dur(3) * 0.5, '#ff6a5a', 100); shakeAt(t, st(3) + dur(3) * 0.32, 18); });
// P4 mother's portrait; then a long list of rules unrolls
sh(4, 0, (t, u, lt) => { camPath([0, 100, 0.9], [0, 300, 0.85], u); salon(t, { mirror: false }); L(1, () => { frameArt(280, -560, 380, 480, () => { g.fillStyle = '#4a3a5a'; g.fillRect(280, -560, 380, 480); person(470, -80, 380, MOM, pose('stand', 0), { expr: 'smile', shadow: false }, 0); });
  person(-300, FL, 720, MATD, pose('stand', t, { tilt: 0.1 }), { expr: u < 0.45 ? 'sad' : 'worried', look: 0.8 }, t);
  const k = ease(seg(u, 0.45, 0.85)); if (k > 0) { rr(100, 100, 600, 80 + 700 * k, 10); ol('#fbf3dc', 6); txt('REGLAS', 400, 150, 56, '#24365e', 0); for (let i = 0; i < Math.floor(k * 8); i++) line([[150, 230 + i * 80], [650 - R(i) * 160, 230 + i * 80]], 8, '#8a7a6a'); } });
  label('MAMÁ', lt, 330, '#fff', 84); if (u > 0.45) popText('TODO SON REGLAS', 1650, lt, dur(4) * 0.45, '#ffd23f', 90); });
// P5 rule number one: father points at the NO SMOKING sign
sh(5, 0, (t, u, lt) => { camPath([0, 300, 0.85], [60, 320, 1.0], u); study(t); L(1, () => { rr(-120, -260, 520, 320, 12); ol('#fbf7ea', 7); cig(140, -100, 2.0, 0, 0); circ(140, -100, 130); g.strokeStyle = '#d0302a'; g.lineWidth = 22; g.stroke(); line([[50, -10], [230, -190]], 22, '#d0302a');
  person(-420, FL, 780, ALB, pose(u < 0.4 ? 'stand' : 'point', t, u < 0.4 ? {} : { armR: -2.3 }), { expr: 'angry', look: 0.8, talk: u > 0.4 }, t, true); });
  popText('REGLA Nº 1', 330, lt, 0.2, '#fff', 100); if (u > 0.45) popText('AQUÍ NADIE FUMA', 1550, lt, dur(5) * 0.45, '#ff6a5a', 96); });
// P6 curious: theater curtains open, she claps in the box
sh(6, 0, (t, u, lt) => { camPath([0, 300, 0.8], [0, 340, 0.9], u); theater(t, u); L(1, () => { person(-250, FL, 640, MATD, pose(u > 0.3 ? 'clap' : 'stand', t), { expr: 'happy', look: 0.4 }, t); crowdRow(t, 200, FL + 40, 2, 560, 380, { off: 2 });
  for (let i = 0; i < 3; i++) { const k = back(seg(u, 0.35 + i * 0.15, 0.5 + i * 0.15)); if (k > 0) { g.save(); g.translate(-420 + i * 420, -60); g.scale(k, k); rr(-110, -90, 220, 180, 20); ol(['#ffd23f', '#9be36a', '#6ad0ff'][i], 6); txt(['TEATRO', 'ARTE', 'CIENCIA'][i], 0, 0, 42, '#24365e', 0); g.restore(); } } });
  popText('CURIOSA', 330, lt, 0.2, '#ffd23f', 110); });
// P7 the plan: marry the heir of Italy — portraits slide together, crown + heart
sh(7, 0, (t, u, lt) => { camPath([0, 300, 0.8], [0, 320, 0.9], u); palaceExt(t); L(1, () => { const k = ease(seg(u, 0, 0.5)); person(lerp(-900, -230, k), FL, 660, MATD, pose(k < 1 ? 'walk' : 'stand', t), { expr: 'smile', look: 0.6 }, t); person(lerp(900, 230, k), FL, 720, HUM, pose(k < 1 ? 'walk' : 'proud', t), { expr: 'smile', look: -0.6 }, t, true);
  if (u > 0.55) { crown(0, 180 - back(seg(u, 0.55, 0.7)) * 40, 1.3); heart(0, 320, 1.5); } });
  popText('HUMBERTO', 330, lt, 0.2, '#fff', 100); if (u > 0.55) popText('¿REINA DE ITALIA?', 1600, lt, dur(7) * 0.55, '#ffd23f', 90); });
// P8 22 May: calendar slams, palace at dusk, carriage waiting
sh(8, 0, (t, u, lt) => { camPath([0, -200, 0.6], [0, -120, 0.7], u); palaceExt(t, 1); L(1, () => { const cx = lerp(-2200, 300, ease(seg(u, 0.2, 0.7))); rr(cx - 260, -160, 520, 260, 40); ol('#24365e', 7); circ(cx - 150, 120, 70); ol('#c9a04a', 7); circ(cx + 160, 120, 70); ol('#c9a04a', 7); rr(cx - 120, -120, 120, 120, 10); ol('#ffe6a3', 5); });
  screen(() => { calendar(W / 2, 1450, 0.9 * back(seg(lt, 0.05, 0.3)), '22', 'MAYO'); }); if (u > 0.5) popText('NOCHE DE TEATRO', 330, lt, dur(8) * 0.5, '#ffd23f', 90); });
// P9 the gauze dress: she spins in front of the mirror, sparkles; then INFLAMABLE warning
sh(9, 0, (t, u, lt) => { camPath([200, 420, 0.9], [240, 440, 1.05], u); salon(t); L(1, () => { const sp = Math.sin(t * 5) * 0.12 * (1 - seg(u, 0.6, 0.8)); g.save(); g.translate(260, FL); g.rotate(sp * 0.2); person(0, 0, 760, MAT, pose('proud', t), { expr: 'happy', look: 0.6 }, t, sp < 0); g.restore();
  for (let i = 0; i < 8; i++) { const ph = (t * 0.7 + R(i)) % 1; g.globalAlpha = 1 - ph; txt('✦', 60 + R(i + 3) * 420, 900 - ph * 600, 40, '#fff6c8', 0); g.globalAlpha = 1; } });
  popText('GASA', 330, lt, 0.2, '#fff', 120); if (u > 0.6) popText('MUY INFLAMABLE', 1650, lt, dur(9) * 0.6, '#ff6a2a', 96); });
// P10 she strikes a match and lights the cigarette, peeking around
sh(10, 0, (t, u, lt) => { camPath([0, 360, 1.3], [0, 330, 1.5], u); salon(t); L(1, () => { const k = seg(u, 0.25, 0.45); person(0, FL, 760, MAT, pose('write', t), { expr: u > 0.5 ? 'smug' : 'neutral', look: Math.sin(t * 2) * 0.8 }, t);
  const hx = 60, hy = FL - 470; cig(hx, hy, 1.3, -0.1, k >= 1 ? 1 : 0, t); if (u > 0.15 && u < 0.55) { line([[hx + 140, hy + 50], [hx + 100, hy + 6]], 6, '#c8a070'); circ(hx + 96, hy, 14 + Math.sin(t * 20) * 3); ol('#ffcf4a', 3); } if (k >= 1) smokeCurl(hx + 90, hy - 10, t, 1.2); });
  popText('A ESCONDIDAS', 330, lt, 0.2, '#ffd23f', 100); });
// P11 re-hook: slow push on the ember next to the gauze sleeve
sh(11, 0, (t, u, lt) => { camPath([60, 520, 2.2], [60, 530, 2.8], u); salon(t); L(1, () => { person(0, FL, 760, MAT, pose('write', t), { expr: 'smug', look: 0.4 }, t); cig(60, FL - 470, 1.3, -0.1, 1, t); smokeCurl(150, FL - 480, t, 1.2); });
  tint('#200810', 0.25 * u); popText('PERO ESO NO', 330, lt, 0.15, '#fff', 96); popText('FUE LO PEOR', 440, lt, 0.4, '#ff6a5a', 96); });
// P12 footsteps in the corridor: father marches toward her door
sh(12, 0, (t, u, lt) => { const x = lerp(-1600, 600, u); camPath([x - 100, 520, 1.1], [x + 100, 520, 1.15], u); hallway(t); L(1, () => { person(x, FL, 780, ALB, pose('walk', t * 1.1), { expr: 'angry', look: 0.5 }, t);
  rr(900, -250, 360, 950, 10); ol('#8a5a34', 7); circ(1200, 250, 20); ol('#c9a04a', 4); });
  for (let i = 0; i < 4; i++) { const k = seg(lt, i * 0.5, i * 0.5 + 0.3); if (k > 0 && k < 1) screen(() => { g.globalAlpha = 1 - k; txt('TOC', 220 + i * 210, 1500 - k * 60, 70, '#fff', 12); g.globalAlpha = 1; }); }
  popText('¡PASOS!', 330, lt, 0.2, '#ffd23f', 110); if (u > 0.55) popText('ES SU PADRE', 1650, lt, dur(12) * 0.55, '#fff', 90); });
// P13 she whips the cigarette behind her back as the door opens; innocent smile
sh(13, 0, (t, u, lt) => { camPath([0, 430, 0.95], [0, 430, 1.05], u); salon(t); L(1, () => { const k = easeOut(seg(u, 0.1, 0.3)); behindBack(-100, FL, 760, t, 1);
  person(-100, FL, 760, MAT, mixPose(pose('write', t), pose('stand', t, { armR: 0.35, elbR: 0.2 }), k), { expr: k < 1 ? 'shock' : 'smile', look: 0.8 }, t);
  if (k < 1 && k > 0) speedLines(t, 'h', 0.6); const dk = ease(seg(u, 0.4, 0.7)); person(lerp(1100, 560, dk), FL, 780, ALB, pose(dk < 1 ? 'walk' : 'stand', t), { expr: 'neutral', look: -0.6 }, t, true); });
  popText('¡DETRÁS DE LA ESPALDA!', 330, lt, 0.2, '#ffd23f', 76); });
// P14 the ember touches the gauze: tiny glow becomes flame at the back of the dress (stylized, brief)
sh(14, 0, (t, u, lt) => { camPath([-150, 620, 1.7], [-100, 520, 1.15], u, easeIn); salon(t); L(1, () => { const k = seg(u, 0.35, 0.6); behindBack(-100, FL, 760, t, 1);
  person(-100, FL, 760, MAT, pose(k > 0.5 ? 'shock' : 'stand', t, k > 0.5 ? {} : { armR: 0.35, elbR: 0.2 }), { expr: k > 0.3 ? 'scared' : 'smile', look: 0.8 }, t);
  if (u < 0.4) { circ(-230, FL - 310, 20 + Math.sin(t * 12) * 6); ol('#ff6a2a', 0); } flames(-260, FL - 60, 160, 1.0, t, k); person(560, FL, 780, ALB, pose(k > 0.5 ? 'shock' : 'stand', t), { expr: k > 0.5 ? 'shock' : 'neutral', look: -0.6 }, t, true); }, 1);
  if (u > 0.45) popText('¡FUEGO!', 1600, lt, dur(14) * 0.45, '#ff6a2a', 140); shakeAt(t, st(14) + dur(14) * 0.45, 30); tint('#ff8a2a', 0.18 * seg(u, 0.4, 0.6)); });
// P15 the family rushes in; a cloud of smoke and a rug hide everything
sh(15, 0, (t, u, lt) => { camPath([0, 400, 0.75], [0, 420, 0.82], u); salon(t); L(1, () => { const k = ease(seg(u, 0, 0.5)); for (let i = 0; i < 4; i++) person(lerp(1400 + i * 260, 250 + i * 230, k), FL + (i % 2) * 30, 700, FAM[i], pose(k < 1 ? 'run' : 'plead', t + i * 0.3), { expr: 'shock', look: -0.6 }, t, true);
  puff(-200, FL - 300, 2.6, clamp(0.3 + u * 0.7), '#d8d4cc'); puff(-100, FL - 500, 2.0, clamp(0.2 + u * 0.8), '#e8e4dc'); });
  popText('¡AGUA!', 330, lt, 0.2, '#6ad0ff', 120); popText('¡AYUDA!', 1600, lt, 0.6, '#fff', 100); handheld(t, 14); });
// P16 night: she survives, lying in bed; doctor shakes his head by candlelight
sh(16, 0, (t, u, lt) => { camPath([0, 380, 0.85], [0, 400, 0.95], u); bedroom(t); L(1, () => { bedFg(t);
  person(380, FL + 60, 760, DOC, pose(u > 0.5 ? 'no' : 'think', t), { expr: 'sad', look: -0.6 }, t, true); });
  popText('SOBREVIVE…', 330, lt, 0.2, '#fff', 100); if (u > 0.5) popText('QUEMADURAS GRAVES', 1650, lt, dur(16) * 0.5, '#ff6a5a', 82); });
// P17 calendar flips to 6 June; family around the bed; the candle goes out (death never shown)
sh(17, 0, (t, u, lt) => { camPath([0, 380, 0.85], [0, 340, 0.75], u); const off = u > 0.6; bedroom(t, { candleOff: off }); L(1, () => { crowdRow(t, -760, 820, 5, 560, 380, { cast: FAM, expr: () => 'sad' }); bedFg(t);
  if (off) smokeCurl(480, 520 - 80, t, 0.8); });
  if (u < 0.45) screen(() => { const d = u < 0.25 ? '22' : u < 0.35 ? '29' : '6'; calendar(W / 2, 1450, 0.9, d, u < 0.35 ? 'MAYO' : 'JUNIO'); }); tint('#0a0818', 0.45 * seg(u, 0.6, 0.9)); if (u > 0.5) popText('6 DE JUNIO', 330, lt, dur(17) * 0.5, '#fff', 100); });
// P18 a year later the prince marries another princess (confetti, sepia)
sh(18, 0, (t, u, lt) => { camPath([0, 360, 0.8], [0, 380, 0.9], u); weddingSet(t); L(1, () => { const k = ease(seg(u, 0, 0.6)); person(-200, FL, 660, PRI, pose('stand', t), { expr: 'happy', look: 0.6 }, t); person(lerp(700, 200, k), FL, 720, HUM, pose(k < 1 ? 'walk' : 'proud', t), { expr: 'smile', look: -0.6 }, t, true); if (k >= 1) heart(0, 120, 1.4); });
  fx({ sepia: 0.3 }); label('1868', lt, 330, '#ffd23f', 110); if (u > 0.5) popText('OTRA PRINCESA', 1600, lt, dur(18) * 0.5, '#fff', 96); });
// P19 question: the cigarette on the floor, a last curl of smoke
sh(19, 0, (t, u, lt) => { camTo(0, 0, 1); g.fillStyle = '#2a2440'; g.fillRect(0, 0, W, H); screen(() => { g.fillStyle = '#3a2a2a'; g.fillRect(0, 1250, W, 700); line([[0, 1250], [W, 1250]], 6); cig(W / 2, 1300, 3.0 + u * 0.3, 0.15, 1, t); smokeCurl(W / 2 + 200, 1260, t, 2.2, 0.9); });
  popText('¿LE HABRÍAS', 330, lt, 0.3, '#fff', 100); popText('CONFESADO?', 440, lt, 0.6, '#ffd23f', 100); tag(seg(lt, 0, 0.3)); });

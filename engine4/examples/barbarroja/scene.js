// Federico I Barbarroja (1122–1190): se ahogó en el río Salef (10 jun 1190) durante la Tercera Cruzada (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, puff, speedLines, sky, tree, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const PHIL = { skin: '#f5d2b3', hair: '#c98a3a', hairStyle: 'side', coat: '#2a4a9a', pants: '#3a2a3a', shoes: '#2a1a12', seed: 1 };
const DAD = { skin: '#f2c9a0', hair: '#6a4a2a', hairStyle: 'bald', beard: true, mustache: true, coat: '#7a2440', pants: '#3a2a3a', shoes: '#2a1a12', seed: 2 };
const BRO = { skin: '#f5d2b3', hair: '#c98a3a', hairStyle: 'bald', coat: '#5a4a36', pants: '#4a3a26', shoes: '#2a1a12', seed: 3 };
const BISHOP = { skin: '#e8b98f', hair: '#ddd', hairStyle: 'bald', beard: true, coat: '#e8e0cc', pants: '#c9a24a', shoes: '#2a1a12', seed: 4 };
const CRIER = { skin: '#e0a97f', hair: '#3a2a1a', hairStyle: 'side', mustache: true, coat: '#3a6a3a', pants: '#e8c34a', shoes: '#1a1a12', seed: 5, hat: 'plume', hatColor: '#3a6a3a', plume: '#c0283a' };
const PALS = [0, 1].map((i) => ({ skin: ['#e0a97f', '#f2c9a0'][i], hair: ['#2b1d14', '#7a5a3a'][i], hairStyle: 'side', coat: ['#3a6a3a', '#8a5a2a'][i], pants: '#2a2a30', shoes: '#1b1b1b', seed: 7 + i }));
const FOLK = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#c98e62'][i % 4], hair: ['#2b1d14', '#5a3b22', '#7a5a3a', '#999'][i % 4], hairStyle: ['side', 'bald', 'bun', 'curly'][i % 4], dress: i % 3 === 2, mustache: i % 2 === 0 && i % 3 !== 2, coat: ['#7a6a4a', '#6a4a3a', '#4a5a6a', '#8a3a3a', '#5a6a3a', '#6a5a7a'][i], pants: '#3a3028', shoes: '#1b1b1b', seed: 20 + i }));
// ---------- props ----------
function crown(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-60, 0], [-66, -60], [-34, -34], [0, -74], [34, -34], [66, -60], [60, 0]]); ol('#e8c34a', 6); circ(0, -18, 11); ol('#2a5ac0', 4); for (const k of [-1, 1]) { g.save(); g.translate(k * 40, -16); g.scale(0.6, 0.6); fleur(0, 0); g.restore(); } g.restore(); }
function fleur(x, y) { ell(x, y - 14, 8, 16); ol('#f4efe2', 3); ell(x - 12, y - 4, 10, 6, 0.6); ol('#f4efe2', 3); ell(x + 12, y - 4, 10, 6, -0.6); ol('#f4efe2', 3); }
const headCrown = (x, y, h, dy = 0) => crown(x, y - h * 0.9 + dy, h / 300 * 0.5);
// black pig (own design): x,y = feet line centre; dir 1 = facing right
function pig(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.dir === -1 ? -1 : 1), s); const run = o.run ?? 1, a = Math.sin(t * (o.sp ?? 16)) * 0.6 * run, bob = Math.abs(Math.sin(t * (o.sp ?? 16))) * 8 * run;
  g.translate(0, -bob); for (const [lx, ph] of [[-70, 0], [-40, 1], [50, 1], [80, 0]]) { g.save(); g.translate(lx, -70); g.rotate(ph ? a : -a); rr(-11, 0, 22, 72, 8); ol('#2e272b', 5); rr(-12, 60, 24, 14, 5); ol('#1a1416', 3); g.restore(); }
  ell(0, -110, 130, 72); ol(o.col || '#3a3236', 6); ell(-20, -80, 80, 30); ol('rgba(255,255,255,0.06)', 0);
  g.beginPath(); g.moveTo(-128, -120); g.bezierCurveTo(-170, -150, -150, -190 + Math.sin(t * 12) * 8, -130, -160); g.strokeStyle = OUT; g.lineWidth = 7; g.stroke();
  ell(110, -140, 64, 56); ol(o.col || '#3a3236', 6); poly([[78, -184], [96, -232], [118, -186]]); ol('#2e272b', 5); poly([[120, -186], [146, -226], [150, -178]]); ol('#2e272b', 5);
  ell(170, -128, 28, 24); ol('#e89aa8', 5); ell(162, -128, 5, 8); ol('#7a3a48', 0); ell(178, -128, 5, 8); ol('#7a3a48', 0);
  circ(124, -156, 12); ol('#fff', 4); circ(o.look === 0 ? 124 : 129, -155, 6); ol(OUT, 0); if (o.mud) { for (let k = 0; k < 5; k++) { ell(-90 + k * 40, -70 + R(k) * 40, 18, 10); ol('#6a4a2a', 0); } }
  if (o.crown) { crown(118, -196, 0.32, -0.2); }
  g.restore(); }
// horse (own design). x,y = hooves line; trip 0..1 = pitches forward
function horse(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const walk = o.walk ?? 1, a = Math.sin(t * (o.sp ?? 9)) * 0.5 * walk, tr = o.trip || 0;
  g.translate(0, -0); g.rotate(tr * 0.5); g.translate(0, tr * 40);
  for (const [lx, ph] of [[-110, 0], [-80, 1], [90, 1], [120, 0]]) { g.save(); g.translate(lx, -150); g.rotate((ph ? a : -a) + (lx > 0 ? -tr * 1.2 : tr * 0.4)); rr(-12, 0, 24, 150, 10); ol('#3a2a22', 5); g.restore(); }
  ell(0, -190, 160, 70); ol(o.col || '#e8e0d0', 6); g.save(); g.translate(130, -220); g.rotate(-0.8 + Math.sin(t * 9) * 0.06 * walk + tr * 1.0); rr(-30, -150, 60, 170, 28); ol(o.col || '#e8e0d0', 6); g.restore();
  g.save(); g.translate(230 - tr * 60, -330 + tr * 200); ell(0, 0, 70, 32, 0.3 + tr * 0.8); ol(o.col || '#e8e0d0', 6); circ(-10, -12, 6); ol(OUT, 0); g.restore();
  rr(-90, -270, 160, 40, 10); ol('#2a4a9a', 5); for (let k = 0; k < 3; k++) { g.save(); g.translate(-60 + k * 50, -250); g.scale(0.7, 0.7); fleur(0, 0); g.restore(); }
  g.beginPath(); g.moveTo(-160, -200); g.quadraticCurveTo(-210, -150 + Math.sin(t * 5) * 10, -200, -90); g.strokeStyle = '#8a7a6a'; g.lineWidth = 14; g.stroke(); g.restore(); }
// rider on horse helper: returns nothing; uses same anchor numbers as horse(x, y, 1.25)
function rider(x, y, s, t, d, ex = {}, so = {}) { person(x - 20 * s / 1.25, y - 170 * s / 1.25, 520 * s / 1.25, d, pose('sit', t, Object.assign({ armR: -1.0, elbR: 0.6 }, ex)), Object.assign({ look: 1, shadow: false }, so), t); }
function chicken(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const p = Math.sin(t * 6) > 0.6 ? 0.5 : 0; line([[-10, 0], [-10, -40]], 5, '#e8a03a'); line([[10, 0], [10, -40]], 5, '#e8a03a'); ell(0, -70, 50, 36); ol('#f4efe2', 5); g.save(); g.translate(40, -100); g.rotate(p); circ(0, 0, 24); ol('#f4efe2', 5); poly([[20, -4], [40, 4], [20, 10]]); ol('#e8a03a', 3); ell(0, -24, 10, 10); ol('#c0283a', 3); circ(6, -4, 4); ol(OUT, 0); g.restore(); g.restore(); }
function goat(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); for (const lx of [-50, -30, 40, 60]) { rr(lx - 7, -70, 14, 70, 5); ol('#4a3a2a', 4); } ell(0, -100, 80, 40); ol('#d8ccb0', 5); g.save(); g.translate(80, -140); g.rotate(Math.sin(t * 3) * 0.15); ell(0, 0, 30, 24); ol('#d8ccb0', 5); g.beginPath(); g.arc(-6, -24, 18, Math.PI, 1.8 * Math.PI); g.strokeStyle = '#6a5a4a'; g.lineWidth = 8; g.stroke(); circ(10, -4, 4); ol(OUT, 0); line([[20, 20], [24, 40]], 6, '#d8ccb0'); g.restore(); g.restore(); }
function bell(x, y, s, t) { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 4) * 0.5); g.scale(s, s); line([[0, -40], [0, 0]], 8); g.beginPath(); g.moveTo(-60, 120); g.quadraticCurveTo(-50, 0, 0, 0); g.quadraticCurveTo(50, 0, 60, 120); g.closePath(); ol('#c9a24a', 6); circ(Math.sin(t * 4 + 1) * 20, 128, 14); ol('#9a7a2a', 4); g.restore(); }
function throne(x, y, s, col = '#2a4a9a') { g.save(); g.translate(x, y); g.scale(s, s); rr(-110, -560, 220, 360, 30); ol('#c9a24a', 7); rr(-80, -530, 160, 290, 20); ol(col, 5); fleur(0, -400); rr(-140, -210, 280, 44, 10); ol('#c9a24a', 7); for (const lx of [-120, 120]) { rr(lx - 20, -170, 40, 170, 8); ol('#9a7a2a', 6); } g.restore(); }
function banner(x, y, s, t, col = '#2a4a9a') { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -520]], 10, '#5a3418'); g.beginPath(); g.moveTo(0, -510); for (let k = 0; k <= 6; k++) g.lineTo(k * 30, -510 + Math.sin(t * 6 - k) * 10); for (let k = 6; k >= 0; k--) g.lineTo(k * 30, -360 + Math.sin(t * 6 - k) * 10); g.closePath(); ol(col, 5); g.save(); g.translate(90, -430); fleur(0, 0); g.restore(); g.restore(); }
function candle(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-16, -120, 32, 120, 6); ol('#f4efe2', 4); ell(0, 0, 44, 12); ol('#c9a24a', 4); if (on > 0) { const fl = Math.sin(t * 13) * 4; g.beginPath(); g.moveTo(-12, -120); g.quadraticCurveTo(fl, -190, 0, -200); g.quadraticCurveTo(12 + fl, -160, 12, -120); g.closePath(); ol('#ffb43a', 3); g.globalAlpha = 0.15; circ(0, -150, 140); ol('#ffcf6a', 0); g.globalAlpha = 1; } else { for (let k = 0; k < 4; k++) { const ph = (t * 0.6 + k / 4) % 1; g.globalAlpha = 0.5 * (1 - ph); circ(Math.sin(ph * 6) * 12, -130 - ph * 160, 8 + ph * 14); ol('#cfd2d8', 0); } g.globalAlpha = 1; } g.restore(); }
function bed(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-420, -360, 40, 360, 8); ol('#6a4022', 6); rr(380, -260, 40, 260, 8); ol('#6a4022', 6); rr(-400, -200, 800, 90, 14); ol('#8a5a32', 6); rr(-380, -250, 760, 70, 30); ol('#f4efe2', 5); ell(-280, -260, 90, 40); ol('#fffdf6', 5); rr(-200, -250, 580, 60, 20); ol('#2a4a9a', 5); g.restore(); }
// dung / rubbish heap
function heap(x, y, s, t, burst = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-260, 0); g.quadraticCurveTo(-200, -200, -40, -230); g.quadraticCurveTo(120, -250, 200, -120); g.quadraticCurveTo(260, -40, 280, 0); g.closePath(); ol('#6a5a3a', 6);
  for (let k = 0; k < 9; k++) { ell(-180 + R(k) * 380, -40 - R(k + 4) * 150, 20 + R(k + 2) * 16, 10, R(k) * 3); ol(['#8a7a4a', '#5a4a2a', '#9a8a5a'][k % 3], 3); } rr(60, -190, 16, 90, 4); ol('#8a6a3a', 3); g.save(); g.translate(-120, -150); g.rotate(-0.6); rr(-6, -60, 12, 80, 4); ol('#7a5a3a', 3); g.restore();
  if (burst > 0) for (let k = 0; k < 10; k++) { const a = -Math.PI * (0.1 + 0.8 * R(k + 9)), r = burst * (180 + R(k) * 200); ell(Math.cos(a) * r, -100 + Math.sin(a) * r + burst * burst * 160, 16, 10, a); ol('#7a6a3a', 3); }
  for (let k = 0; k < 4; k++) { const ph = (t * 2 + k / 4) % 1; circ(-60 + k * 40 + Math.sin(t * 9 + k) * 30, -240 - ph * 80, 4); ol(OUT, 0); }
  g.restore(); }
// half-timbered medieval house; x,y = bottom-left
function house(x, y, w, h, o = {}) { rr(x, y - h, w, h, 2); ol(o.col || '#efe2c4', 6); const bc = '#5a3a22'; line([[x, y - h * 0.5], [x + w, y - h * 0.5]], 10, bc); line([[x + w * 0.5, y - h], [x + w * 0.5, y]], 10, bc); line([[x, y - h], [x + w * 0.5, y - h * 0.5]], 8, bc); line([[x + w, y - h], [x + w * 0.5, y - h * 0.5]], 8, bc);
  poly([[x - 30, y - h], [x + w / 2, y - h - w * 0.75], [x + w + 30, y - h]]); ol(o.roof || '#8a4a3a', 6); rr(x + w * 0.12, y - h * 0.4, w * 0.22, h * 0.25, 4); ol(o.lit ? '#ffe6a3' : '#5a6a7a', 4); rr(x + w * 0.62, y - h * 0.36, w * 0.24, h * 0.36, w * 0.1); ol('#6a4022', 5); }
// ---------- sets ----------
function parisStreet(t, o = {}) { sky(o.top || '#b8c8d8', o.bot || '#f0dcc0'); L(0.08, () => clouds(t, -650, 5, 0.9));
  L(0.3, () => { for (let i = 0; i < 9; i++) house(-2400 + i * 560, 860, 420 + R(i) * 80, 420 + R(i + 3) * 200, { col: ['#efe2c4', '#e8d4b0', '#f4e8d0'][i % 3], roof: ['#8a4a3a', '#6a5a5a', '#7a4a2a'][i % 3], lit: o.lit }); });
  L(0.6, () => { for (let i = 0; i < 6; i++) house(-2600 + i * 900, 1000, 520, 560 + R(i + 7) * 160, { col: ['#e8d4b0', '#f4e8d0', '#efe2c4'][i % 3], roof: ['#6a5a5a', '#7a4a2a', '#8a4a3a'][i % 3], lit: o.lit }); });
  L(1, () => { g.fillStyle = '#7a6a4a'; g.fillRect(-4000, 1000, 8000, 2000); line([[-4000, 1000], [4000, 1000]], 6); for (let i = 0; i < 40; i++) { ell(-3000 + R(i) * 6000, 1060 + R(i + 3) * 700, 60 + R(i + 1) * 60, 14); ol(i % 3 ? 'rgba(60,40,20,0.35)' : '#8a8070', i % 3 ? 0 : 3); } }); }
function riverside(t) { sky('#e8b07a', '#f6e2bc'); L(0.08, () => clouds(t, -650, 5, 0.9)); L(0.15, () => birds(t, -1200, -400, 4, 0.8, 60));
  L(0.3, () => { for (let i = 0; i < 8; i++) house(-2800 + i * 700, 760, 460, 380 + R(i + 2) * 160, { roof: ['#8a4a3a', '#6a5a5a'][i % 2] }); g.fillStyle = '#4a7a9a'; g.fillRect(-4000, 760, 8000, 300); for (let i = 0; i < 20; i++) line([[-3000 + ((i * 400 + t * 60) % 6000), 800 + (i % 4) * 50], [-2900 + ((i * 400 + t * 60) % 6000), 800 + (i % 4) * 50]], 5, 'rgba(255,255,255,0.5)'); });
  L(1, () => { g.fillStyle = '#9a8a5a'; g.fillRect(-4000, 1050, 8000, 2000); line([[-4000, 1050], [4000, 1050]], 6); for (let i = 0; i < 9; i++) tree(-3000 + i * 760, 1060, 0.8 + R(i) * 0.3, i + 30, t); for (let i = 0; i < 12; i++) { const ph = (t * 0.3 + R(i)) % 1; ell(-1500 + R(i + 1) * 3000 + Math.sin(t * 2 + i) * 60, -300 + ph * 1500, 14, 8, t + i); ol(['#e8a03a', '#c0602a', '#d8b04a'][i % 3], 2); } }); }
function hall(t, o = {}) { g.fillStyle = '#2a1e22'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = o.wall || '#7a6a5a'; g.fillRect(-3000, -2000, 6000, 3000); for (let r = 0; r < 14; r++) for (let c = 0; c < 18; c++) { rr(-2700 + c * 300 + (r % 2) * 150, -1600 + r * 130, 290, 120, 6); ol('rgba(0,0,0,0.07)', 3); }
    for (let i = 0; i < 4; i++) { const bx = -1200 + i * 800; g.beginPath(); g.moveTo(bx - 90, -560); g.lineTo(bx + 90, -560); g.lineTo(bx + 90, -120 + Math.sin(t * 2 + i) * 8); g.lineTo(bx, -60); g.lineTo(bx - 90, -120); g.closePath(); ol('#2a4a9a', 6); g.save(); g.translate(bx, -340); g.scale(2, 2); fleur(0, 0); g.restore(); } });
  L(1, () => { g.fillStyle = o.floor || '#5a4a40'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); poly([[-260, 1000], [260, 1000], [520, 2400], [-520, 2400]]); ol('#2a4a9a', 0); }); }
function cathedral(t) { g.fillStyle = '#1a1628'; g.fillRect(0, 0, W, H);
  L(0.5, () => { g.fillStyle = '#8a8296'; g.fillRect(-3000, -2400, 6000, 3400);
    for (let i = 0; i < 5; i++) { const cx = -1600 + i * 800; g.beginPath(); g.moveTo(cx - 150, 200); g.lineTo(cx - 150, -700); g.quadraticCurveTo(cx, -1000, cx + 150, -700); g.lineTo(cx + 150, 200); g.closePath(); ol('#2a2440', 7);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 2; c++) { rr(cx - 130 + c * 130, -700 + r * 175, 120, 165, 4); ol(['#c0283a', '#2a5ac0', '#e8c34a', '#3a8a5a', '#8a3ac0'][(r + c + i) % 5], 3); }
      g.globalAlpha = 0.12 + 0.05 * Math.sin(t * 2 + i); poly([[cx - 150, -600], [cx + 150, -600], [cx + 450, 1400], [cx - 50, 1400]]); g.fillStyle = '#fff2c0'; g.fill(); g.globalAlpha = 1; }
    for (let i = 0; i < 6; i++) { rr(-2000 + i * 800 - 40, -1200, 80, 2200, 10); ol('#a49cb0', 6); } });
  L(1, () => { g.fillStyle = '#6a6070'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); for (let i = 0; i < 10; i++) line([[-3000 + i * 600, 1000], [-3300 + i * 600, 2400]], 4, 'rgba(0,0,0,0.15)'); poly([[-240, 1000], [240, 1000], [480, 2400], [-480, 2400]]); ol('#8a2a3a', 0); }); }
function countryside(t, o = {}) { sky(o.top || '#8fb8dc', o.bot || '#f6e0bc'); L(0.08, () => clouds(t, -650, 5, 0.9)); L(0.12, () => birds(t, -1200, -350, 5, 0.8, 80));
  L(0.3, () => { g.fillStyle = '#9ab0a0'; g.beginPath(); g.moveTo(-4000, 950); for (let k = -4000; k <= 4000; k += 500) g.quadraticCurveTo(k + 250, 640 + R(k * 0.01) * 200, k + 500, 950); g.lineTo(4000, 3000); g.lineTo(-4000, 3000); g.closePath(); g.fill(); castle(150, 760, 0.9, t); });
  L(1, () => { g.fillStyle = '#9fb27e'; g.fillRect(-4000, 1100, 8000, 2000); line([[-4000, 1100], [4000, 1100]], 6); for (let i = 0; i < 8; i++) tree(-2200 + i * 620 + R(i) * 120, 1110, 0.9 + R(i + 2) * 0.4, i, t); }); }
function castle(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const c = '#e0d6c0'; rr(-300, -360, 600, 360, 4); ol(c, 6); for (let k = 0; k < 7; k++) rr(-300 + k * 90, -390, 50, 34, 2), ol(c, 5);
  for (const tx of [-320, 320]) { rr(tx - 70, -520, 140, 520, 4); ol(c, 6); poly([[tx - 90, -520], [tx, -680], [tx + 90, -520]]); ol('#2a4a9a', 6); line([[tx, -680], [tx, -760]], 5); g.beginPath(); g.moveTo(tx, -760); for (let k = 0; k <= 4; k++) g.lineTo(tx + k * 26, -760 + Math.sin(t * 8 - k) * 6); for (let k = 4; k >= 0; k--) g.lineTo(tx + k * 26, -720 + Math.sin(t * 8 - k) * 6); g.closePath(); ol('#2a4a9a', 4); }
  rr(-60, -170, 120, 170, 56); ol('#5a3418', 6); g.restore(); }
function chamber(t, o = {}) { g.fillStyle = '#120e18'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = '#3a3248'; g.fillRect(-3000, -2000, 6000, 3000); for (let r = 0; r < 14; r++) for (let c = 0; c < 18; c++) { rr(-2700 + c * 300 + (r % 2) * 150, -1600 + r * 130, 290, 120, 6); ol('rgba(0,0,0,0.1)', 3); }
    rr(300, -200, 260, 380, 120); ol('#2a3050', 7); rr(320, -180, 220, 340, 110); ol('#18203a', 0); circ(470, -90, 34); ol('#f4f1e0', 0); line([[430, -180], [430, 160]], 5); });
  L(1, () => { g.fillStyle = '#3a2a22'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); }); }
function cloister(t) { sky('#a8c0d8', '#f4e8d0'); L(0.08, () => clouds(t, -650, 4, 0.8));
  L(0.5, () => { g.fillStyle = '#d8ccb0'; g.fillRect(-3000, -200, 6000, 1300); for (let i = 0; i < 8; i++) { const cx = -2100 + i * 600; g.beginPath(); g.moveTo(cx - 200, 1000); g.lineTo(cx - 200, 300); g.quadraticCurveTo(cx, 60, cx + 200, 300); g.lineTo(cx + 200, 1000); g.closePath(); ol('#7a9a6a', 6); } line([[-3000, -200], [3000, -200]], 6); poly([[-3000, -200], [3000, -200], [3000, -420], [-3000, -420]]); ol('#8a4a3a', 6); bell(0, -560, 0.9, t * 0.5); });
  L(1, () => { g.fillStyle = '#b8a888'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #53', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
const sitP = (t, ex = {}) => pose('sit', t, Object.assign({ armL: 0.5, armR: -0.5, elbL: -0.9, elbR: 0.9 }, ex));
// the fall sequence (shared by hook and P14): k 0..1 progress. x = horse x
function fallScene(t, x, k, o = {}) { const tr = ease(seg(k, 0.15, 0.55)); const fly = seg(k, 0.35, 1);
  horse(x, 1180, 1.25, t, { trip: tr, walk: 1 - tr * 0.7 }); pig(x + lerp(-500, 520, seg(k, 0, 0.5)), 1190, 0.95, t, {});
  if (fly <= 0) { rider(x, 1180, 1.25, t, PHIL, { armR: -1.0 - tr * 1.2 }, { expr: tr > 0.2 ? 'shock' : 'happy' }); headCrown(x - 20, 1010 + tr * 30, 520, 0); }
  else { const fx2 = x + lerp(0, 620, fly), fy = 760 - Math.sin(fly * Math.PI) * 260 + fly * 140; g.save(); g.translate(fx2, fy); g.rotate(lerp(0, 1.4, fly)); person(0, 260, 520, PHIL, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore(); crown(fx2 + 160 + fly * 200, fy - 220 - Math.sin(fly * Math.PI) * 160 + fly * 300, 0.6, t * 8); } }
// ---------- Barbarroja cast (own designs) ----------
const BARB = { skin: '#f2c9a0', hair: '#c8401e', hairStyle: 'side', beard: true, mustache: true, coat: '#8f98a6', pants: '#5a5f6a', shoes: '#2a1a12', seed: 11 };
const OLDB = Object.assign({}, BARB, { hair: '#d06a3a' });
const POPE = { skin: '#e8b98f', hair: '#eee', hairStyle: 'bald', coat: '#f4efe2', pants: '#c9a24a', shoes: '#2a1a12', seed: 12, hat: 'plume', hatColor: '#f4efe2', plume: '#c9a24a' };
const MONK = { skin: '#e0a97f', hair: '#5a3b22', hairStyle: 'bald', coat: '#6a4a32', pants: '#5a3a22', shoes: '#2a1a12', seed: 13 };
const SOLD = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#c98e62'][i % 4], hair: ['#2b1d14', '#5a3b22', '#7a5a3a', '#999'][i % 4], hairStyle: 'side', hat: 'cap', hatColor: '#6a7280', beard: i % 2 === 0, coat: ['#8f98a6', '#9aa2ae', '#848c98'][i % 3], pants: '#4a4f5a', shoes: '#1b1b1b', seed: 30 + i }));
const ENEMY = SOLD.map((d, i) => Object.assign({}, d, { coat: ['#6a2a2a', '#7a3a2a', '#5a2a3a'][i % 3], hatColor: '#3a2a2a', seed: 50 + i }));
// ---------- props ----------
function sun(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); for (let k = 0; k < 12; k++) { g.save(); g.rotate(k * Math.PI / 6 + t * 0.3); rr(-10, -230, 20, 60, 10); ol('#ffcf3a', 4); g.restore(); } circ(0, 0, 150); ol('#ffd84a', 6); g.restore(); }
function cart(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-160, -200, 320, 120, 10); ol('#8a5a32', 6); g.beginPath(); g.moveTo(-160, -200); g.quadraticCurveTo(0, -330, 160, -200); g.closePath(); ol('#e8dcc0', 6); for (const wx of [-100, 100]) { g.save(); g.translate(wx, -60); g.rotate(t * 3); circ(0, 0, 60); ol('#6a4022', 6); line([[-55, 0], [55, 0]], 5); line([[0, -55], [0, 55]], 5); g.restore(); } g.restore(); }
function shield(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-50, -60); g.lineTo(50, -60); g.quadraticCurveTo(50, 40, 0, 80); g.quadraticCurveTo(-50, 40, -50, -60); g.closePath(); ol('#e8c34a', 5); poly([[-8, -50], [8, -50], [8, 60], [-8, 60]]); ol('#c0283a', 0); g.restore(); }
function eagleFlag(x, y, s, t) { banner(x, y, s, t, '#e8c34a'); }
function mountains(y, s = 1, snow = true, col = '#8a96aa', seed = 1) { for (let i = -6; i < 7; i++) { const cx = i * 520 * s + R(i + seed) * 200, h = (520 + R(i * 3 + seed) * 420) * s, w = (420 + R(i + 9) * 160) * s; poly([[cx - w, y], [cx, y - h], [cx + w, y]]); ol(col, 6); if (snow) { poly([[cx - w * 0.28, y - h * 0.72], [cx, y - h], [cx + w * 0.28, y - h * 0.72], [cx + w * 0.1, y - h * 0.66], [cx - w * 0.05, y - h * 0.74]]); ol('#f8fbff', 4); } } }
function dunes(y, col = '#e8c48a') { g.fillStyle = col; g.beginPath(); g.moveTo(-4000, y + 200); for (let k = -4000; k <= 4000; k += 700) g.quadraticCurveTo(k + 350, y - 160 + R(k * 0.003) * 120, k + 700, y + 40); g.lineTo(4000, 3000); g.lineTo(-4000, 3000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); }
function parchment(x, y, w, h) { rr(x, y, w, h, 24); ol('#f1e2b8', 8); g.save(); rr(x, y, w, h, 24); g.clip(); for (let i = 0; i < 18; i++) { ell(x + R(i) * w, y + R(i + 5) * h, 60 + R(i + 2) * 80, 30, R(i)); g.fillStyle = 'rgba(160,120,60,0.08)'; g.fill(); } g.restore(); }
// ---------- river set (Salef) ----------
const WL = 1130; // waterline (world y)
function riverBack(t, o = {}) { sky(o.top || '#7fb6e0', o.bot || '#f6e2bc'); if (o.sun) L(0.05, () => sun(380, -520, 1.1, t)); L(0.08, () => clouds(t, -700, 4, 0.9)); L(0.12, () => birds(t, -1200, -380, 4, 0.8, 70));
  L(0.25, () => { mountains(900, 1.0, false, '#c8a87a', 3); });
  L(0.5, () => { g.fillStyle = '#c9a86a'; g.fillRect(-4000, 980, 8000, 300); line([[-4000, 980], [4000, 980]], 6); for (let i = 0; i < 10; i++) tree(-3400 + i * 700 + R(i) * 200, 990, 0.7 + R(i + 1) * 0.3, i + 70, t); });
  L(1, () => { g.fillStyle = '#3f7fa8'; g.fillRect(-4000, 1060, 8000, 2000); line([[-4000, 1060], [4000, 1060]], 6); }); }
function riverFront(t, o = {}) { const sp = o.sp ?? 260; L(1, () => { g.save(); g.globalAlpha = 0.82; g.fillStyle = '#4a8fbc'; g.beginPath(); g.moveTo(-4000, WL); for (let k = -4000; k <= 4000; k += 80) g.lineTo(k, WL + Math.sin(k * 0.01 + t * 4) * 10); g.lineTo(4000, 3000); g.lineTo(-4000, 3000); g.closePath(); g.fill(); g.globalAlpha = 1; g.strokeStyle = OUT; g.lineWidth = 5; g.stroke();
  for (let i = 0; i < 34; i++) { const x = ((R(i) * 6000 + t * sp * (0.7 + R(i + 2) * 0.6)) % 6000) - 3000, y = WL + 40 + R(i + 4) * 700; line([[x, y], [x + 90 + R(i + 1) * 80, y]], 6, 'rgba(255,255,255,0.6)'); } g.restore(); });
  if (o.bank !== false) L(1.3, () => { g.fillStyle = '#b8955a'; g.beginPath(); g.moveTo(-4000, 1900); g.quadraticCurveTo(0, 1760, 4000, 1900); g.lineTo(4000, 4000); g.lineTo(-4000, 4000); g.closePath(); ol('#b8955a', 6); for (let i = 0; i < 8; i++) { ell(-1600 + i * 420, 1900 + R(i) * 60, 50, 26); ol('#8a7a6a', 4); } }); }
function splash(x, y, s, k) { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 1 - k * 0.8; for (let i = 0; i < 11; i++) { const a = -Math.PI * (0.08 + 0.84 * i / 10), r = easeOut(k) * 260 * s * (0.6 + R(i) * 0.6); ell(x + Math.cos(a) * r, y + Math.sin(a) * r * 1.1 + k * k * 200 * s, (22 + R(i + 1) * 20) * s, (34 + R(i + 2) * 20) * s, a + Math.PI / 2); ol('#dff2ff', 4); } puff(x, y, s * 1.3, k, '#e8f6ff'); g.restore(); }
function bubbles(x, y, t, n = 5) { for (let k = 0; k < n; k++) { const ph = (t * 0.9 + k / n) % 1; g.globalAlpha = 1 - ph; circ(x + Math.sin(ph * 7 + k) * 30, y - ph * 120, 8 + k * 2); ol('#dff2ff', 3); } g.globalAlpha = 1; }
// sets
function alps(t, o = {}) { sky('#8fc0e8', '#eef4fa'); L(0.08, () => clouds(t, -720, 5, 0.9)); L(0.2, () => mountains(900, 1.3, true, '#9aa6ba', 1)); L(0.45, () => mountains(1100, 0.9, true, '#7a8aa0', 7));
  L(1, () => { g.fillStyle = '#e8eef4'; g.fillRect(-4000, 1150, 8000, 2000); line([[-4000, 1150], [4000, 1150]], 6); for (let i = 0; i < 9; i++) tree(-3000 + i * 760, 1160, 0.7, i + 90, t); }); if (o.snow) screen(() => { g.save(); for (let i = 0; i < 50; i++) { const x = ((R(i) * W * 1.4 + t * (60 + R(i + 2) * 120)) % (W * 1.4)) - W * 0.2, y = (R(i + 5) * H + t * (80 + R(i + 3) * 80)) % H; g.globalAlpha = 0.8; circ(x, y, 4 + R(i + 7) * 5); g.fillStyle = '#fff'; g.fill(); } g.restore(); }); }
function desert(t) { sky('#f0b070', '#fbe6b8'); L(0.05, () => sun(300, -500, 1.2, t)); L(0.25, () => dunes(950, '#e8b878')); L(0.5, () => dunes(1080, '#ebc48c'));
  L(1, () => { g.fillStyle = '#f0d098'; g.fillRect(-4000, 1150, 8000, 2000); line([[-4000, 1150], [4000, 1150]], 6); }); screen(() => { g.save(); g.globalAlpha = 0.08 + 0.04 * Math.sin(t * 3); g.fillStyle = '#ffb040'; g.fillRect(0, 0, W, H); g.restore(); }); }
function battlefield(t) { sky('#c8b8a8', '#f0dcc0'); L(0.08, () => clouds(t, -650, 5, 0.9)); L(0.3, () => { g.fillStyle = '#a8b08a'; g.fillRect(-4000, 900, 8000, 400); line([[-4000, 900], [4000, 900]], 6); });
  L(1, () => { g.fillStyle = '#9fa878'; g.fillRect(-4000, 1150, 8000, 2000); line([[-4000, 1150], [4000, 1150]], 6); }); }
const soldierWalk = (t, x0, y, n, h, sp, o = {}) => crowdRow(t, x0, y, n, h, sp, Object.assign({ cast: SOLD, pose: () => 'walk', expr: () => 'neutral', noflip: true, look: 1 }, o));
// ---------- shots ----------
// P0 hook: in the river, the current shoves horse + emperor; splash; only the crown floats away
sh(0, 0, (t, u, lt) => { const k = clamp(lt / 2.6); camPath([0, 1000, 1.22], [160, 1020, 1.32], u); riverBack(t, { sun: true }); const dx = lerp(-200, 260, ease(k));
  L(1, () => { horse(dx, 1330, 1.2, t, { walk: 1.2, sp: 14, trip: seg(k, 0.2, 0.5) * 0.6 }); if (k < 0.45) { rider(dx, 1330, 1.2, t, BARB, { armL: 2.4, armR: -2.4 }, { expr: 'shock', sweat: true }); headCrown(dx - 20, 1330 - 170, 500, 0); } else { crown(dx + 260 + (k - 0.45) * 600, WL - 30 + Math.sin(t * 5) * 10, 0.5, Math.sin(t * 3) * 0.3); bubbles(dx + 120, WL, t); } });
  riverFront(t, { sp: 520 }); L(1, () => splash(dx + 60, WL, 1.4, seg(k, 0.4, 0.85))); shakeAt(t, 1.1, 24);
  popText('GOBERNÓ 38 AÑOS', 400, lt, 0, '#ffd23f', 96); if (lt > 1.3) popText('…Y LO MATÓ UN RÍO', 530, lt, 1.3, '#fff', 86); tag(); }, 1);
// P1 a soldier stands in the river: water only at the hip
sh(1, 0, (t, u, lt) => { camPath([0, 980, 1.25], [0, 990, 1.35], u); riverBack(t); L(1, () => person(0, 1300, 560, SOLD[0], pose('stand', t, { armR: -1.2, elbR: -0.2, armL: 1.2, elbL: 0.2 }), { expr: 'worried', look: 0 }, t)); riverFront(t, { sp: 200 });
  L(1, () => { if (u > 0.35) { const k = back(seg(u, 0.35, 0.5)); g.save(); g.translate(380, 1126); g.scale(k, k); line([[-120, 0], [-20, 0]], 8, '#ffd23f'); poly([[-20, -18], [10, 0], [-20, 18]]); ol('#ffd23f', 4); g.restore(); } });
  popText('NO ERA PROFUNDO', 400, lt, 0.05, '#fff', 96); popText('¡LO PEOR!', 1500, lt, dur(1) * 0.5, '#ff5a4a', 110); });
// P2 Germany 1152: castle; young Federico raised by nobles cheering
sh(2, 0, (t, u, lt) => { camPath([0, 560, 0.7], [0, 640, 0.85], u); countryside(t); L(1, () => { eagleFlag(-700, 1150, 1.0, t); eagleFlag(700, 1150, 1.0, t + 1); person(0, 1150 - Math.abs(Math.sin(t * 4)) * 30, 560, BARB, pose('proud', t), { expr: 'grin' }, t);
    crowdRow(t, -1100, 1300, 3, 520, 300, { cast: FOLK, pose: () => 'clap', expr: () => 'happy', noflip: true }); crowdRow(t, 300, 1300, 3, 520, 300, { cast: FOLK, off: 3, pose: () => 'clap', expr: () => 'happy' }); });
  bigText('ALEMANIA', 380, seg(lt, 0.1, 0.4), '#fff', 120); bigText('1152: ¡REY!', 520, seg(lt, 0.35, 0.6), '#ffd23f', 100); });
// P3 close-up: the red beard glows like fire
sh(3, 0, (t, u, lt) => { camPath([0, 640, 1.2], [0, 560, 1.6], u); hall(t, { wall: '#6a5a4a' }); L(1, () => { const fl = seg(u, 0.3, 0.6); if (fl > 0) for (let k = 0; k < 7; k++) { const ph = (t * 1.5 + k / 7) % 1; g.globalAlpha = fl * (1 - ph); g.beginPath(); const fxx = -70 + k * 22, fy = 560 - ph * 160; g.moveTo(fxx - 16, fy + 40); g.quadraticCurveTo(fxx, fy - 50, fxx + 16, fy + 40); g.closePath(); ol(['#ff9a2a', '#ffcf3a', '#ff5a2a'][k % 3], 3); g.globalAlpha = 1; }
    person(0, 1000, 620, BARB, pose('proud', t), { expr: 'smug', look: 0 }, t); headCrown(0, 1000, 620, 0); });
  popText('«BARBARROJA»', 400, lt, 0.1, '#ff6a3a', 120); popText('BARBA DE FUEGO', 1500, lt, dur(3) * 0.45, '#ffd23f', 90); });
// P4 Rome 1155: the Pope places the imperial crown
sh(4, 0, (t, u, lt) => { camPath([0, 560, 0.7], [0, 620, 0.85], u); cathedral(t); const k = ease(seg(u, 0.15, 0.65));
  L(1, () => { person(-200, 1000, 640, POPE, pose('stand', t, { armR: -2.4, elbR: 0.2, armL: 2.4, elbL: -0.2 }), { expr: 'smile', look: 1 }, t); person(170, 1000, 560, BARB, pose('crouch', t, { bob: -20 }), { expr: k > 0.9 ? 'grin' : 'closed', look: -1 }, t, true);
    crown(lerp(-120, 170, k), lerp(400, 1000 - 560 * 0.9 + 60, k), 560 / 300 * 0.5); crowdRow(t, -1300, 1250, 3, 560, 300, { cast: FOLK, pose: () => 'clap', expr: () => 'happy', noflip: true }); crowdRow(t, 560, 1250, 3, 560, 300, { cast: FOLK, off: 3, pose: () => 'clap', expr: () => 'happy' }); });
  bigText('ROMA, 1155', 380, seg(lt, 0.05, 0.3), '#fff', 100); popText('¡EMPERADOR!', 1500, lt, dur(4) * 0.55, '#ffd23f', 110); });
// P5 the army crosses the snowy Alps (camera follows the emperor)
sh(5, 0, (t, u, lt) => { const x = lerp(-600, 600, u); camTo(x + 100, 920, 1.0); alps(t, { snow: true }); L(1, () => { soldierWalk(t, x - 1500, 1300, 4, 500, 300, { breath: true }); horse(x, 1260, 1.15, t, { sp: 7 }); rider(x, 1260, 1.15, t, BARB, {}, { expr: 'determined', breath: true }); headCrown(x - 18, 1260 - 160, 480, 0); });
  bigText('LOS ALPES', 380, seg(lt, 0.05, 0.3), '#fff', 120); popText('→ ITALIA', 520, lt, dur(5) * 0.4, '#7fe08a', 100); });
// P6a battle: two lines clash, his banner falls (loses) / P6b they win, cheer, ride home
sh(6, 0, (t, u, lt) => { camPath([0, 900, 0.95], [0, 910, 1.05], u); battlefield(t); const k = seg(u, 0.1, 0.5);
  L(1, () => { crowdRow(t, lerp(-1300, -700, k), 1250, 3, 520, 240, { cast: SOLD, pose: () => 'run', expr: () => 'angry', noflip: true }); crowdRow(t, lerp(900, 300, k), 1250, 3, 520, 240, { cast: ENEMY, pose: () => 'run', expr: () => 'angry', noflip: false }); puff(0, 1200, 1.4, seg(u, 0.45, 0.9)); g.save(); g.translate(-900, 1250); g.rotate(-seg(u, 0.5, 0.8) * 1.4); g.translate(900, -1250); eagleFlag(-900, 1250, 0.9, t); g.restore(); });
  shakeAt(t, st(6) + dur(6) * 0.25, 16); popText('PIERDE…', 400, lt, 0.05, '#ff8a6a', 110); }, 1);
sh(6, 0.33, (t, u, lt) => { camPath([0, 900, 0.95], [0, 900, 1.05], u); battlefield(t); L(1, () => { eagleFlag(0, 1150, 1.1, t); crowdRow(t, -1200, 1300, 6, 520, 420, { cast: SOLD, pose: (i) => i % 2 ? 'clap' : 'shock', expr: () => 'happy', noflip: true }); });
  popText('GANA…', 400, lt, 0.05, '#7fe08a', 120); });
sh(6, 0.66, (t, u, lt) => { const x = lerp(-700, 500, u); camTo(x + 120, 860, 0.95); countryside(t); L(1, () => { horse(x, 1180, 1.25, t, { sp: 12 }); rider(x, 1180, 1.25, t, BARB, {}, { expr: 'grin' }); headCrown(x - 20, 1010, 520, 0); puff(x - 300, 1180, 0.8, (lt * 1.5) % 1); });
  screen(() => speedLines(t, 'h', 0.25)); popText('…Y VUELVE A CASA', 400, lt, 0.1, '#fff', 90); }, 1);
// P8 old Barbarossa on the throne: 67 years, idea
sh(7, 0, (t, u, lt) => { camPath([0, 620, 0.95], [0, 640, 1.1], u); hall(t); const idea = seg(u, 0.45, 0.55);
  L(1, () => { throne(0, 1000, 1.15, '#c9a24a'); person(0, 1000 - 230 + 0.155 * 640 + 20, 640, OLDB, sitP(t, idea > 0 ? { armR: -2.6, elbR: 0 } : { armR: -0.5, elbR: 2.5 }), { expr: idea > 0 ? 'determined' : 'neutral', look: 0 }, t); headCrown(0, 1000 - 230 + 0.155 * 640 + 20, 640, 0);
    if (idea > 0) { g.save(); g.translate(200, 300); g.scale(back(idea), back(idea)); circ(0, 0, 60); ol('#ffe66a', 6); rr(-24, 50, 48, 40, 8); ol('#bbb', 5); g.restore(); } });
  popText('67 AÑOS', 400, lt, 0.05, '#fff', 120); popText('ALGO ENORME', 1500, lt, dur(7) * 0.4, '#ffd23f', 100); });
// P9 map: route from Germany to Jerusalem draws itself
sh(8, 0, (t, u, lt) => { camPath([0, 0, 1.0], [0, 0, 1.08], u); g.fillStyle = '#3a2a22'; g.fillRect(0, 0, W, H);
  L(1, () => { parchment(-460, -560, 920, 1180); txt('ALEMANIA', -220, -420, 50, '#5a3418', 0); txt('JERUSALÉN', 220, 470, 50, '#7a2440', 0); txt('TURQUÍA', 120, 80, 40, 'rgba(90,52,24,0.7)', 0);
    const pts = [[-220, -370], [-120, -200], [-40, -60], [60, 60], [140, 200], [200, 300], [220, 420]], k = ease(seg(u, 0.1, 0.9)) * (pts.length - 1);
    g.setLineDash([22, 18]); const sub = [pts[0]]; for (let i = 1; i <= Math.floor(k); i++) sub.push(pts[i]); const fi = Math.floor(k), fr = k - fi; if (fi < pts.length - 1) sub.push([lerp(pts[fi][0], pts[fi + 1][0], fr), lerp(pts[fi][1], pts[fi + 1][1], fr)]); line(sub, 10, '#c0283a'); g.setLineDash([]);
    const hd = sub[sub.length - 1]; circ(hd[0], hd[1], 22); ol('#e8c34a', 5); g.beginPath(); g.moveTo(20, 140); g.quadraticCurveTo(160, 110, 300, 160); g.strokeStyle = '#3f7fa8'; g.lineWidth = 8; g.stroke(); });
  popText('TERCERA CRUZADA', 300, lt, 0.05, '#ffd23f', 90); });
// P10 the army leaves: soldiers, horses, carts (camera pans)
sh(9, 0, (t, u, lt) => { const x = lerp(-400, 400, u); camTo(x, 900, 0.85); countryside(t); L(1, () => { cart(x - 900, 1250, 1.0, t); soldierWalk(t, x - 600, 1300, 4, 480, 260); horse(x + 500, 1250, 1.05, t, { sp: 7 }); rider(x + 500, 1250, 1.05, t, OLDB, {}, { expr: 'determined' }); headCrown(x + 483, 1250 - 143, 437, 0); soldierWalk(t, x - 1400, 1420, 6, 520, 300, { off: 2 }); });
  popText('MILES DE SOLDADOS', 400, lt, 0.05, '#fff', 84); });
// P11a mountains, P11b desert (sun, sweat)
sh(10, 0, (t, u, lt) => { const x = lerp(-500, 300, u); camTo(x, 950, 1.0); alps(t); L(1, () => { soldierWalk(t, x - 900, 1300, 5, 480, 300, { pose: () => 'climb', expr: () => 'worried' }); }); popText('MONTAÑAS…', 400, lt, 0.05, '#fff', 110); });
sh(10, 0.45, (t, u, lt) => { const x = lerp(-300, 300, u); camTo(x, 950, 1.0); desert(t); L(1, () => { horse(x + 300, 1250, 1.05, t, { sp: 4, walk: 0.6 }); rider(x + 300, 1250, 1.05, t, OLDB, {}, { expr: 'worried', sweat: true }); headCrown(x + 283, 1250 - 143, 437, 0); soldierWalk(t * 0.6, x - 900, 1330, 4, 480, 280, { expr: () => 'pain' }); });
  popText('…DESIERTOS', 400, lt, 0.05, '#ffb43a', 110); popText('+1 AÑO', 530, lt, dur(10) * 0.3, '#fff', 100); });
// P12 re-hook: dark storm over the river
sh(11, 0, (t, u, lt) => { camPath([0, 900, 0.85], [0, 1000, 1.3], u, easeIn); riverBack(t, { top: '#2a2a40', bot: '#4a4a5a' }); riverFront(t, { sp: 800 }); screen(() => { g.fillStyle = `rgba(10,5,20,${0.6 - 0.3 * u})`; g.fillRect(0, 0, W, H); });
  popText('Y AQUÍ', 400, lt, 0.05, '#fff', 110); popText('TODO SALIÓ MAL', 530, lt, 0.35, '#ff5a4a', 110); });
// P13 establishing: river Salef, 10 June 1190
sh(12, 0, (t, u, lt) => { camPath([-300, 700, 0.62], [300, 760, 0.72], u); riverBack(t, { sun: true }); riverFront(t, { sp: 300 }); L(0.5, () => { for (let i = 0; i < 3; i++) { poly([[-900 + i * 260, 990], [-780 + i * 260, 840], [-660 + i * 260, 990]]); ol('#f4efe2', 5); } });
  bigText('10 JUNIO 1190', 380, seg(lt, 0.1, 0.35), '#ffd23f', 100); bigText('RÍO SALEF', 520, seg(lt, 0.3, 0.55), '#fff', 110); bigText('(HOY TURQUÍA)', 640, seg(lt, 0.5, 0.75), '#fff', 64); });
// P14 heat: the sun beats down, he sweats on the bank and points at the river
sh(13, 0, (t, u, lt) => { camPath([-150, 1080, 1.1], [-100, 1100, 1.2], u); riverBack(t, { sun: true, top: '#f0a060', bot: '#fbe0b0' }); riverFront(t, { sp: 260, bank: false });
  L(1.3, () => { g.fillStyle = '#c9a86a'; g.fillRect(-4000, 1600, 8000, 2000); line([[-4000, 1600], [4000, 1600]], 6); });
  L(1.3, () => { horse(-200, 1700, 1.2, t, { walk: 0.2, sp: 4 }); rider(-200, 1700, 1.2, t, OLDB, u > 0.45 ? { armR: -1.6, elbR: 0 } : {}, { expr: u > 0.45 ? 'determined' : 'pain', sweat: true, look: 1 }); headCrown(-220, 1700 - 166, 500, 0); });
  screen(() => { g.save(); g.globalAlpha = 0.1 + 0.05 * Math.sin(t * 4); g.fillStyle = '#ff9a3a'; g.fillRect(0, 0, W, H); g.restore(); }); popText('¡QUÉ CALOR!', 400, lt, 0.05, '#ffb43a', 110); popText('A CRUZAR', 1500, lt, dur(13) * 0.5, '#fff', 100); });
// P15 into the water; the current drags horse and rider sideways (camera follows)
sh(14, 0, (t, u, lt) => { const x = lerp(-300, 400, ease(u)); camTo(x, 1020, 1.25); riverBack(t); const tilt = seg(u, 0.5, 1) * 0.25;
  L(1, () => { g.save(); g.translate(x, 1330); g.rotate(tilt); g.translate(-x, -1330); horse(x, 1330, 1.2, t, { sp: 11 }); rider(x, 1330, 1.2, t, OLDB, { armL: 1.4, armR: -1.4 }, { expr: u > 0.5 ? 'scared' : 'determined' }); headCrown(x - 20, 1330 - 170, 500, 0); g.restore(); });
  riverFront(t, { sp: 700 }); screen(() => speedLines(t, 'h', 0.3 * seg(u, 0.4, 1))); popText('LA CORRIENTE', 400, lt, dur(14) * 0.45, '#7fd0ff', 100); }, 1);
// P16 he falls off: big splash hides him (never shown); text "helada + armadura"
sh(15, 0, (t, u, lt) => { camPath([180, 1000, 1.22], [180, 1020, 1.32], u); riverBack(t, { top: '#8fa8c0', bot: '#dfe8ee' }); const f = ease(seg(u, 0.05, 0.4));
  L(1, () => { horse(320, 1330, 1.2, t, { sp: 14, trip: 0.3 }); if (f < 1) { g.save(); g.translate(lerp(180, 0, f), lerp(900, WL + 80, f)); g.rotate(lerp(0, -1.4, f)); person(0, 260, 500, OLDB, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore(); } });
  riverFront(t, { sp: 700 }); L(1, () => { splash(40, WL, 1.6, seg(u, 0.3, 0.8)); if (u > 0.5) bubbles(40, WL, t, 6); });
  shakeAt(t, st(15) + dur(15) * 0.35, 26); popText('HELADA', 400, lt, 0.05, '#bfe8ff', 120); popText('+ ARMADURA', 530, lt, dur(15) * 0.5, '#ffd23f', 100); }, 1);
// P17 a chronicler monk writes; his drawing shows water at the hip
sh(16, 0, (t, u, lt) => { camPath([0, 660, 0.95], [0, 660, 1.08], u); hall(t, { wall: '#5a4a3a' });
  L(1, () => { rr(-80, 760, 520, 30, 6); ol('#6a4022', 5); rr(-40, 790, 30, 210, 6); ol('#6a4022', 5); rr(370, 790, 30, 210, 6); ol('#6a4022', 5); person(-300, 1000, 600, MONK, pose('write', t, { armR: -0.9 + Math.sin(t * 8) * 0.1 }), { expr: 'neutral', look: 1 }, t); });
  screen(() => { const k = back(seg(lt, 0.15, 0.45)); g.save(); g.translate(W / 2, 1420); g.scale(k, k); parchment(-300, -260, 600, 480); person(0, 170, 360, SOLD[1], pose('stand', t), { expr: 'neutral', shadow: false }, t); g.save(); g.globalAlpha = 0.6; g.fillStyle = '#4a8fbc'; g.fillRect(-290, 170 - 112, 580, 200); g.restore(); line([[-290, 58], [290, 58]], 6, '#3f7fa8'); txt('CADERA', 200, 30, 36, '#c0283a', 0); g.restore(); });
  popText('SEGÚN UN CRONISTA', 400, lt, 0.05, '#fff', 76); });
// P18 soldiers run to the bank too late; only the crown floats away; the horse climbs out alone
sh(17, 0, (t, u, lt) => { camPath([0, 1150, 0.95], [120, 1170, 1.0], u); riverBack(t, { top: '#8fa8c0', bot: '#dfe8ee' }); L(1, () => { crown(lerp(-200, 700, u), WL - 20 + Math.sin(t * 5) * 10, 0.55, Math.sin(t * 3) * 0.3); horse(-700, 1330, 1.1, t, { sp: 5, walk: 0.6 }); }); riverFront(t, { sp: 260, bank: false });
  L(1.3, () => { g.fillStyle = '#c9a86a'; g.fillRect(-4000, 1650, 8000, 2000); line([[-4000, 1650], [4000, 1650]], 6); crowdRow(t, lerp(-1500, -900, ease(seg(u, 0, 0.4))), 1760, 4, 560, 380, { cast: SOLD, pose: (i) => u < 0.4 ? 'run' : 'shock', expr: () => 'shock', noflip: true }); });
  popText('LLEGAN TARDE', 400, lt, 0.05, '#fff', 100); });
// P19 the army turns back home, banner lowered, a cart creaks away
sh(18, 0, (t, u, lt) => { const x = lerp(300, -300, u); camTo(x, 950, 0.95); desert(t); fx({ sepia: 0.5 });
  L(1, () => { cart(x + 700, 1250, 1.0, t); soldierWalk(t * 0.7, x - 400, 1320, 5, 480, 300, { expr: () => 'sad', noflip: false }); g.save(); g.translate(x - 600, 1300); g.rotate(-0.9); g.translate(-(x - 600), -1300); eagleFlag(x - 600, 1300, 0.8, t * 0.3); g.restore(); });
  popText('SIN ÉL…', 400, lt, 0.05, '#fff', 110); popText('A CASA', 530, lt, dur(18) * 0.45, '#ffd23f', 110); });
// P20 question: the crown on a rock in the river
sh(19, 0, (t, u, lt) => { camPath([0, 1000, 1.05], [0, 1020, 1.2], u); riverBack(t, { sun: true }); L(1, () => { ell(60, WL + 10, 200, 70); ol('#8a8a8a', 6); crown(60, WL - 50, 0.8, 0.15); }); riverFront(t, { sp: 300 });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 420); g.scale(k, k); txt('¿TE HABRÍAS METIDO', 0, -60, 78, '#fff', 16); txt('CON ARMADURA?', 0, 50, 96, '#ffd23f', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

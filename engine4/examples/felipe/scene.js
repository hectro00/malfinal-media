// Felipe de Francia (1116–1131), rey asociado a los 13 años; murió al caer de su caballo cuando un cerdo se le cruzó en París (oct 1131) (engine4). Death never shown.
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
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #52', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
const sitP = (t, ex = {}) => pose('sit', t, Object.assign({ armL: 0.5, armR: -0.5, elbL: -0.9, elbR: 0.9 }, ex));
// the fall sequence (shared by hook and P14): k 0..1 progress. x = horse x
function fallScene(t, x, k, o = {}) { const tr = ease(seg(k, 0.15, 0.55)); const fly = seg(k, 0.35, 1);
  horse(x, 1180, 1.25, t, { trip: tr, walk: 1 - tr * 0.7 }); pig(x + lerp(-500, 520, seg(k, 0, 0.5)), 1190, 0.95, t, {});
  if (fly <= 0) { rider(x, 1180, 1.25, t, PHIL, { armR: -1.0 - tr * 1.2 }, { expr: tr > 0.2 ? 'shock' : 'happy' }); headCrown(x - 20, 1010 + tr * 30, 520, 0); }
  else { const fx2 = x + lerp(0, 620, fly), fy = 760 - Math.sin(fly * Math.PI) * 260 + fly * 140; g.save(); g.translate(fx2, fy); g.rotate(lerp(0, 1.4, fly)); person(0, 260, 520, PHIL, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore(); crown(fx2 + 160 + fly * 200, fy - 220 - Math.sin(fly * Math.PI) * 160 + fly * 300, 0.6, t * 8); } }
// ---------- shots ----------
// P0 hook: Paris street — the pig shoots between the horse's legs, the horse pitches, the boy-king flies
sh(0, 0, (t, u, lt) => { const k = clamp(lt / 2.4); camPath([300, 760, 0.82], [480, 780, 0.9], u); parisStreet(t); L(1, () => { fallScene(t, 0, k); crowdRow(t, -1100, 1300, 2, 520, 300, { cast: FOLK, pose: () => 'shock', expr: () => 'shock', noflip: true }); });
  shakeAt(t, 1.1, 22); popText('REY A LOS 13', 400, lt, 0, '#ffd23f', 100); if (lt > 1.4) popText('…Y LO MATÓ UN CERDO', 530, lt, 1.4, '#fff', 80); tag(); }, 1);
// P1 calm ride along the river: "no fue en guerra" (crossed sword), "fue paseando"
sh(1, 0, (t, u, lt) => { const x = lerp(-300, 300, u); camTo(x + 60, 760, 0.85); riverside(t); L(1, () => { horse(x - 420, 1180, 1.0, t, { walk: 0.5, sp: 6, col: '#8a6a4a' }); rider(x - 420, 1180, 1.0, t, PALS[0], {}, { expr: 'happy' }); horse(x, 1180, 1.25, t, { walk: 0.5, sp: 6 }); rider(x, 1180, 1.25, t, PHIL, {}, { expr: 'smile' }); headCrown(x - 20, 1010, 520, 0); });
  popText('¿EN UNA GUERRA?', 400, lt, 0.05, '#fff', 90); if (lt > dur(1) * 0.45) { popText('NO: PASEANDO', 530, lt, dur(1) * 0.45, '#7fe08a', 100); } });
// P2a France 1129: castle on the hill; P2b big king Luis VI on his throne, scratching his head, then points: idea
sh(2, 0, (t, u, lt) => { camPath([0, 480, 0.55], [100, 560, 0.68], u); countryside(t); L(1, () => { banner(-700, 1110, 1.0, t); banner(700, 1110, 1.0, t + 1); });
  bigText('FRANCIA', 380, seg(lt, 0.1, 0.4), '#fff', 120); bigText('AÑO 1129', 520, seg(lt, 0.3, 0.6), '#ffd23f', 100); });
sh(2, 0.42, (t, u, lt) => { camPath([0, 600, 0.95], [0, 640, 1.1], u); hall(t); const idea = seg(u, 0.5, 0.6);
  L(1, () => { throne(0, 1000, 1.15); person(0, 1000 - 230 + 0.155 * 640 + 20, 640, DAD, sitP(t, idea > 0 ? { armR: -2.6, elbR: 0 } : { armR: -2.4, elbR: 2.4 }), { expr: idea > 0 ? 'grin' : 'worried', look: 0 }, t); headCrown(0, 1000 - 230 + 0.155 * 640 + 20, 640, 0);
    if (idea > 0) { g.save(); g.translate(180, 300); g.scale(back(idea), back(idea)); circ(0, 0, 60); ol('#ffe66a', 6); rr(-24, 50, 48, 40, 8); ol('#bbb', 5); g.restore(); } });
  popText('LUIS «EL GORDO»', 400, lt, 0.1, '#ffd23f', 100); popText('IDEA RARA', 1500, lt, dur(2) * 0.3, '#fff', 90); });
// P3 the king lowers the crown onto little Felipe's head
sh(3, 0, (t, u, lt) => { camPath([0, 640, 1.0], [40, 640, 1.12], u); hall(t, { wall: '#6a5a7a' }); const k = ease(seg(u, 0.15, 0.75));
  L(1, () => { person(-240, 1000, 660, DAD, pose('stand', t, { armR: lerp(-0.6, -2.0, k), elbR: lerp(0.4, 0.6, k), armL: lerp(0.6, 2.0, k), elbL: lerp(-0.4, -0.6, k) }), { expr: 'smug', look: 1 }, t); headCrown(-240, 1000, 660, 0);
    person(170, 1000, 470, PHIL, pose('stand', t), { expr: k > 0.9 ? 'grin' : 'smile', look: -1 }, t, true); crown(lerp(-40, 170, k), lerp(380, 1000 - 470 * 0.9, k), 470 / 300 * 0.5); });
  popText('FELIPE', 400, lt, 0.1, '#7fb0ff', 120); popText('¡13 AÑOS!', 530, lt, dur(3) * 0.5, '#ffd23f', 110); });
// P4 Reims cathedral: bishop crowns, crowd claps, bells swing
sh(4, 0, (t, u, lt) => { camPath([0, 520, 0.62], [0, 600, 0.8], u); cathedral(t); L(0.5, () => { bell(-700, -980, 1.2, t); bell(700, -980, 1.2, t + 0.7); });
  L(1, () => { person(-160, 1000, 640, BISHOP, pose('stand', t, { armR: -2.5, elbR: 0, armL: 2.5, elbL: 0 }), { expr: 'smile', look: 1 }, t); person(150, 1000, 480, PHIL, pose('proud', t), { expr: 'grin', look: 0 }, t); headCrown(150, 1000, 480, 0);
    crowdRow(t, -1300, 1250, 3, 560, 300, { cast: FOLK, pose: () => 'clap', expr: () => 'happy', noflip: true }); crowdRow(t, 560, 1250, 3, 560, 300, { cast: FOLK, off: 3, pose: () => 'clap', expr: () => 'happy' }); });
  bigText('CATEDRAL DE REIMS', 380, seg(lt, 0.05, 0.3), '#fff', 80); popText('¡DONG! ¡DONG!', 1500, lt, dur(4) * 0.55, '#ffd23f', 90); });
// P5 two thrones: big dad, little son
sh(5, 0, (t, u, lt) => { camPath([0, 620, 0.85], [0, 640, 0.95], u); hall(t);
  L(1, () => { throne(-300, 1000, 1.15, '#7a2440'); person(-300, 1000 - 230 + 0.155 * 640 + 20, 640, DAD, sitP(t), { expr: 'smug', look: 1 }, t); headCrown(-300, 1000 - 230 + 0.155 * 640 + 20, 640, 0);
    throne(300, 1000, 0.85); person(300, 1000 - 170 + 0.155 * 460 + 14, 460, PHIL, sitP(t, { armR: -0.9, elbR: 1.6 }), { expr: 'happy', look: -1 }, t, true); headCrown(300, 1000 - 170 + 0.155 * 460 + 14, 460, 0); });
  popText('2 REYES', 400, lt, 0.05, '#ffd23f', 130); popText('PAPÁ + NIÑO', 530, lt, dur(5) * 0.45, '#fff', 90); });
// P6a Felipe gives orders to two guards; P6b he gallops (camera follows)
sh(6, 0, (t, u, lt) => { camPath([0, 640, 0.95], [-40, 640, 1.05], u); countryside(t); L(1, () => { person(-260, 1100, 480, PHIL, pose('point', t, { armR: -1.7 }), { expr: 'determined', talk: true, look: 1 }, t); headCrown(-260, 1100, 480, 0);
    for (let i = 0; i < 2; i++) person(140 + i * 230, 1100, 600, PALS[i], pose('stand', t + i, { armR: -2.6, elbR: -0.4 }), { expr: 'neutral', look: -1 }, t, true); });
  popText('A MANDAR', 400, lt, 0.05, '#fff', 110); });
sh(6, 0.5, (t, u, lt) => { const x = lerp(-700, 700, u); camTo(x + 120, 800, 0.8); countryside(t); L(1, () => { horse(x, 1180, 1.25, t, { sp: 12 }); rider(x, 1180, 1.25, t, PHIL, {}, { expr: 'grin' }); headCrown(x - 20, 1010, 520, 0); puff(x - 300, 1180, 0.8, (lt * 1.5) % 1); });
  screen(() => speedLines(t, 'h', 0.25)); popText('…Y A MONTAR', 400, lt, 0.05, '#ffd23f', 110); }, 1);
// P7 the kingdom cheers: crowd with banners in front of the castle
sh(7, 0, (t, u, lt) => { camPath([0, 560, 0.7], [0, 620, 0.8], u); countryside(t); L(1, () => { for (let i = 0; i < 4; i++) banner(-1100 + i * 700, 1250, 0.9, t + i); crowdRow(t, -1300, 1350, 6, 520, 460, { cast: FOLK, pose: () => 'shock', expr: () => 'happy', noflip: true }); });
  popText('TODO EL REINO', 400, lt, 0.05, '#fff', 90); popText('«¡EL FUTURO!»', 530, lt, dur(7) * 0.4, '#ffd23f', 100); });
// P8 re-hook: dark street, a rack of swords crossed out; two eyes and a curly tail in the shadows
sh(8, 0, (t, u, lt) => { camPath([0, 800, 0.9], [0, 900, 1.5], u, easeIn); parisStreet(t, { top: '#2a2a40', bot: '#4a3a4a', lit: true }); L(1, () => { pig(0, 1180, 1.6, t, { run: 0, look: 0 }); });
  screen(() => { g.fillStyle = `rgba(10,5,20,${0.75 - 0.4 * u})`; g.fillRect(0, 0, W, H); }); popText('NO TENÍA', 400, lt, 0.05, '#fff', 100); popText('ESPADA', 530, lt, 0.4, '#ff5a4a', 130); });
// P9 Paris, October 1131: autumn street, leaves falling
sh(9, 0, (t, u, lt) => { camPath([-300, 600, 0.65], [300, 640, 0.72], u); parisStreet(t, { top: '#d8a878', bot: '#f6e2bc' }); L(1, () => { for (let i = 0; i < 14; i++) { const ph = (t * 0.25 + R(i)) % 1; ell(-1200 + R(i + 1) * 2400 + Math.sin(t * 2 + i) * 80, -300 + ph * 1600, 16, 9, t * 2 + i); ol(['#e8a03a', '#c0602a', '#d8b04a'][i % 3], 2); } crowdRow(t, -900, 1150, 4, 480, 520, { cast: FOLK, pose: () => 'walk' }); });
  bigText('PARÍS', 380, seg(lt, 0.1, 0.35), '#fff', 130); bigText('OCTUBRE 1131', 520, seg(lt, 0.3, 0.55), '#ffd23f', 90); });
// P10 Felipe and friends ride along the Seine (camera follows)
sh(10, 0, (t, u, lt) => { const x = lerp(-500, 500, u); camTo(x + 20, 760, 0.8); riverside(t); L(1, () => { horse(x - 520, 1180, 1.05, t, { sp: 7, col: '#8a6a4a' }); rider(x - 520, 1180, 1.05, t, PALS[0], {}, { expr: 'laugh', talk: true }); horse(x, 1180, 1.25, t, { sp: 7 }); rider(x, 1180, 1.25, t, PHIL, {}, { expr: 'laugh', talk: true }); headCrown(x - 20, 1010, 520, 0); horse(x + 520, 1180, 1.05, t + 0.4, { sp: 7, col: '#5a4a3a' }); rider(x + 520, 1180, 1.05, t, PALS[1], {}, { expr: 'happy' }); });
  popText('CON SUS AMIGOS', 400, lt, 0.05, '#fff', 90); popText('RÍO SENA', 1500, lt, dur(10) * 0.45, '#7fb0ff', 100); });
// P11a mud: folks slipping; P11b loose animals everywhere
sh(11, 0, (t, u, lt) => { camPath([0, 720, 0.9], [0, 740, 1.0], u); parisStreet(t); L(1, () => { const sl = Math.sin(t * 4); person(-220, 1150, 560, FOLK[1], pose('stand', t, { armL: 1.6 + sl * 0.3, armR: -1.6 + sl * 0.3, lean: sl * 0.2, legL: 0.4 * sl, legR: -0.4 * sl }), { expr: 'scared', look: 1 }, t); person(240, 1150, 540, FOLK[2], pose('walk', t), { expr: 'worried', look: -1 }, t, true);
    for (let k = 0; k < 4; k++) { const ph = (t * 1.2 + k / 4) % 1; circ(-220 + Math.sin(k * 3) * 120, 1150 - ph * 160, 10 * (1 - ph)); ol('#6a4a2a', 0); } });
  popText('LODO', 400, lt, 0.05, '#c09a6a', 140); });
sh(11, 0.45, (t, u, lt) => { camPath([-100, 900, 1.0], [150, 920, 1.1], u); parisStreet(t); L(1, () => { chicken(lerp(-600, 200, u), 1160, 1.0, t); chicken(lerp(-400, 400, u) + 80, 1240, 0.9, t + 0.5); goat(300, 1180, 1.0, t); pig(lerp(500, -100, u), 1300, 0.8, t, { dir: -1, sp: 6, run: 0.5, mud: true }); });
  popText('ANIMALES SUELTOS', 400, lt, 0.05, '#ffd23f', 84); });
// P12 rubbish heap explodes: the black pig bursts out running
sh(12, 0, (t, u, lt) => { const out = seg(u, 0.25, 1); camPath([0, 820, 1.1], [260, 840, 1.0], u); parisStreet(t); L(1, () => { heap(0, 1150, 1.3, t, seg(u, 0.2, 0.6)); if (out > 0) pig(lerp(0, 600, out), 1200, 1.0, t, { mud: true }); else { circ(-30, 980, 10); ol('#fff', 3); circ(30, 980, 10); ol('#fff', 3); } });
  shakeAt(t, st(12) + dur(12) * 0.22, 14); popText('¡UN CERDO', 400, lt, dur(12) * 0.25, '#fff', 110); popText('NEGRO!', 520, lt, dur(12) * 0.4, '#ffb43a', 120); }, 1);
// P13 low angle slow-mo: the pig darts between the horse's legs
sh(13, 0, (t, u, lt) => { camPath([0, 900, 0.95], [0, 920, 1.1], u); parisStreet(t); fx({ film: 0.3 }); const ts = st(13) + lt * 0.35; L(1, () => { horse(0, 1180, 1.25, ts, { sp: 9 }); rider(0, 1180, 1.25, ts, PHIL, {}, { expr: 'shock' }); headCrown(-20, 1010, 520, 0); pig(lerp(-700, 600, u), 1200, 0.95, ts * 1.4, {}); });
  popText('ENTRE LAS PATAS', 400, lt, 0.05, '#fff', 90); popText('DEL CABALLO', 510, lt, 0.3, '#ffb43a', 90); });
// P14a horse trips; P14b Felipe flies (camera follows)
sh(14, 0, (t, u, lt) => { camPath([0, 760, 0.9], [120, 800, 0.95], u); parisStreet(t); L(1, () => { const tr = ease(seg(u, 0.1, 0.9)); horse(0, 1180, 1.25, t, { trip: tr, walk: 1 - tr }); rider(0, 1180 + tr * 30, 1.25, t, PHIL, { armR: -1.0 - tr * 1.4, armL: tr * 2 }, { expr: 'shock' }); headCrown(-20, 1010 + tr * 30, 520, 0); pig(lerp(300, 800, u), 1200, 0.95, t, {}); });
  shakeAt(t, st(14) + dur(14) * 0.35, 18); popText('TROPIEZA', 400, lt, 0.1, '#fff', 110); }, 1);
sh(14, 0.5, (t, u, lt) => { const fly = ease(u); const x = lerp(-100, 520, fly); camTo(x - 40, 800, 0.85); parisStreet(t); L(1, () => { horse(-400, 1180, 1.25, t, { trip: 1, walk: 0.2 }); const fy = 760 - Math.sin(fly * Math.PI) * 220 + fly * 160; g.save(); g.translate(x, fy); g.rotate(lerp(0, 1.3, fly)); person(0, 260, 520, PHIL, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore(); crown(x + 160, fy - 200 - Math.sin(fly * Math.PI) * 140 + fly * 200, 0.6, t * 8); });
  screen(() => speedLines(t, 'h', 0.3)); popText('¡SALE VOLANDO!', 400, lt, 0.05, '#ffb43a', 100); }, 1);
// P15 impact = dust puff hiding everything; the crown rolls on the cobbles and stops; friends rush in shocked
sh(15, 0, (t, u, lt) => { camPath([0, 1000, 1.05], [0, 1020, 1.25], u); parisStreet(t); const r = easeOut(seg(u, 0.2, 0.8));
  L(1, () => { crowdRow(t, -380, 1150, 2, 540, 760, { cast: PALS, pose: () => 'shock', expr: () => 'shock', noflip: true }); puff(-60, 1180, 1.8, seg(lt, 0, 1.0)); crown(lerp(-200, 120, r), 1200, 0.9, r * 7); });
  shakeAt(t, st(15) + 0.05, 26); popText('CONTRA LAS PIEDRAS', 400, lt, 0.05, '#fff', 80); popText('YA NO SE LEVANTA', 520, lt, dur(15) * 0.5, '#ff8a6a', 80); });
// P16 next day: night chamber, father kneels by the bed with head down; the candle goes out (death implied)
sh(16, 0, (t, u, lt) => { camPath([0, 720, 0.95], [60, 740, 1.1], u); chamber(t); const off = lt > dur(16) * 0.6 ? 0 : 1;
  L(1, () => { bed(150, 1000, 0.85); crown(-40, 780, 0.55, 0.15); person(-300, 1000, 620, DAD, pose('cover', t), { expr: 'sad' }, t); headCrown(-300, 1000, 620, 20); candle(420, 1000 - 240, 0.9, t, off); });
  screen(() => { g.fillStyle = `rgba(10,10,30,${off ? 0.2 : 0.5})`; g.fillRect(0, 0, W, H); }); bigText('AL DÍA SIGUIENTE', 400, seg(lt, 0.1, 0.4), '#fff', 86); bigText('15 AÑOS', 520, seg(lt, 0.3, 0.6), '#ffd23f', 110); });
// P17 the brother leaves the monastery: monk in the cloister receives the crown
sh(17, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 640, 1.02], u); cloister(t); const k = ease(seg(u, 0.35, 0.85));
  L(1, () => { person(-240, 1000, 560, BRO, pose(k > 0.5 ? 'shock' : 'write', t), { expr: k > 0.5 ? 'shock' : 'neutral', look: 1 }, t); person(260, 1000, 600, PALS[1], pose('stand', t, { armR: -1.4, elbR: 0 }), { expr: 'worried', talk: true, look: -1 }, t, true); crown(lerp(160, -240, k), lerp(720, 1000 - 560 * 0.9, k), 560 / 300 * 0.5); });
  popText('SU HERMANO LUIS', 400, lt, 0.05, '#7fb0ff', 96); popText('DE MONJE… A HEREDERO', 530, lt, dur(17) * 0.45, '#ffd23f', 76); });
// P18 the town crier reads the decree; a pig behind a fence looks offended
sh(18, 0, (t, u, lt) => { camPath([0, 680, 0.9], [0, 700, 1.0], u); parisStreet(t); L(1, () => { person(-260, 1100, 620, CRIER, pose('stand', t, { armL: 0.9, elbL: -1.4, armR: -0.9, elbR: 1.4 }), { expr: 'determined', talk: true, look: 1, hold: (hR, hL) => { rr(Math.min(hR[0], hL[0]) - 20, hR[1] - 150, Math.abs(hR[0] - hL[0]) + 40, 110, 10); ol('#f1e2b8', 5); for (let k = 0; k < 3; k++) line([[Math.min(hR[0], hL[0]), hR[1] - 120 + k * 28], [Math.max(hR[0], hL[0]), hR[1] - 120 + k * 28]], 3, 'rgba(60,40,20,0.4)'); } }, t);
    pig(300, 1150, 0.9, t, { dir: -1, run: 0, look: 0 }); for (let i = 0; i < 6; i++) { rr(80 + i * 90, 900, 24, 280, 4); ol('#8a6a3a', 4); } rr(60, 960, 560, 24, 4); ol('#8a6a3a', 4); rr(60, 1080, 560, 24, 4); ol('#8a6a3a', 4); });
  screen(() => { const a = seg(lt, 0.3, 0.8); g.globalAlpha = a; g.save(); g.translate(W / 2, 1560); g.rotate(-0.03); rr(-420, -110, 840, 220, 24); ol('#f1e2b8', 7); txt('PROHIBIDO', 0, -36, 64, '#7a2440', 0); txt('CERDOS SUELTOS', 0, 40, 56, '#5a3418', 0); g.restore(); g.globalAlpha = 1; }); popText('SEGÚN LA TRADICIÓN', 400, lt, 0.05, '#fff', 74); });
// P19 question: the black pig in the street sniffs the fallen crown, looks at us
sh(19, 0, (t, u, lt) => { camPath([0, 900, 1.05], [0, 920, 1.2], u); parisStreet(t); L(1, () => { pig(-80, 1250, 1.3, t, { run: 0, look: 0 }); crown(240, 1240, 0.7, 0.3); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 420); g.scale(k, k); txt('¿UN CERDO CAMBIÓ', 0, -60, 84, '#fff', 16); txt('LA HISTORIA?', 0, 50, 96, '#ffd23f', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

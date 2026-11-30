// Enrique I de Inglaterra — murió tras comer lampreas contra el consejo de su médico (Lyons-la-Forêt, 1 dic 1135) (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, tree, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const KING = { skin: '#f2c9a0', hair: '#5a3a22', hairStyle: 'side', beard: true, mustache: true, coat: '#7a2440', pants: '#3a2a3a', shoes: '#2a1a12', seed: 1 };
const DOC = { skin: '#e8b98f', hair: '#999', hairStyle: 'bald', beard: true, glasses: true, coat: '#2f4a6a', pants: '#2a2a3a', shoes: '#1a1a22', seed: 2 };
const MONK = { skin: '#f5d2b3', hair: '#7a5a3a', hairStyle: 'bald', coat: '#6a5236', pants: '#4a3a26', shoes: '#2a1a12', seed: 4 };
const GIRL = { skin: '#f5d2b3', hair: '#c9a24a', hairStyle: 'bun', dress: true, coat: '#3a5a9a', pants: '#2a2a30', shoes: '#1b1b1b', seed: 5 };
const NEPH = { skin: '#e0a97f', hair: '#2b1d14', hairStyle: 'side', mustache: true, coat: '#3a6a3a', pants: '#2a2a22', shoes: '#1a1a12', seed: 6 };
const COURT = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#c98e62'][i % 4], hair: ['#2b1d14', '#5a3b22', '#7a5a3a', '#999'][i % 4], hairStyle: ['side', 'bald', 'bun', 'curly'][i % 4], dress: i % 3 === 2, mustache: i % 2 === 0 && i % 3 !== 2, coat: ['#5a3a6a', '#7a5a2a', '#3a5a6a', '#6a2f3a', '#4a6a3a', '#5a4a3a'][i], pants: '#2a2a30', shoes: '#1b1b1b', seed: 20 + i }));
const ARMY = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3'][i % 4], hair: '#3a2a1a', hairStyle: 'side', beard: i % 2 === 0, coat: ['#6a6a5a', '#5a5a6a', '#6a5a4a'][i % 3], pants: '#3a3a3a', shoes: '#222', seed: 10 + i }));
// ---------- props ----------
function crown(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-60, 0], [-70, -70], [-35, -38], [0, -90], [35, -38], [70, -70], [60, 0]]); ol('#e8c34a', 6); circ(0, -22, 12); ol('#c0283a', 4); circ(-36, -18, 8); ol('#3a7ac0', 3); circ(36, -18, 8); ol('#3a7ac0', 3); g.restore(); }
// crown on a standing person's head (x,y = feet, h = height)
const headCrown = (x, y, h, dy = 0) => crown(x, y - h * 0.9 + dy, h / 300 * 0.55);
function sword(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-12, -40], [12, -40], [8, -300], [0, -330], [-8, -300]]); ol('#dfe6ee', 5); rr(-60, -48, 120, 18, 6); ol('#c9a24a', 5); rr(-9, -30, 18, 70, 5); ol('#5a3418', 5); g.restore(); }
const holdSword = (up = 0) => (hR) => sword(hR[0], hR[1] + 10, 0.75, lerp(-0.4, -Math.PI + 0.3, up) + Math.PI);
// lamprey: long eel, round sucker mouth with little teeth (cartoon, friendly-ugly). x,y = head
function lamprey(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.flip ? -1 : 1), s); g.rotate(o.rot || 0);
  const n = 14, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([u * 520, Math.sin(t * (o.sp ?? 6) - u * 6) * 34 * u * (o.wig ?? 1)]); }
  g.beginPath(); pts.forEach(([px, py], i) => { const w = 42 * (1 - (i / n) * 0.75); i ? g.lineTo(px, py - w) : g.moveTo(px, py - w); }); for (let i = n; i >= 0; i--) { const [px, py] = pts[i], w = 42 * (1 - (i / n) * 0.75); g.lineTo(px, py + w); } g.closePath(); ol(o.col || '#7a6a5a', 6);
  for (let i = 2; i < n; i += 2) { const [px, py] = pts[i]; line([[px, py - 30 * (1 - i / n * 0.7)], [px, py + 30 * (1 - i / n * 0.7)]], 3, 'rgba(0,0,0,0.12)'); }
  for (let k = 0; k < 6; k++) { circ(60 + k * 16, -14, 4); ol('#3a2a22', 0); }
  circ(26, -18, 10); ol('#fff', 4); circ(28, -18, 5); ol(OUT, 0);
  ell(-4, 0, 30, 40); ol('#c96a6a', 6); ell(-4, 0, 18, 26); ol('#6a2a2a', 3); if (o.teeth !== false) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; circ(-4 + Math.cos(a) * 12, Math.sin(a) * 18, 3.5); ol('#fffbe8', 0); }
  g.restore(); }
function platter(x, y, s, t, n = 3, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 260, 60); ol('#cfd6de', 7); ell(0, -6, 220, 44); ol('#e8edf2', 3);
  for (let i = 0; i < n; i++) lamprey(-170 + i * 18, -20 - i * 14, 0.62, t + i * 0.7, { wig: 0.4, sp: 3, teeth: false, col: '#8a6a4a' });
  if (o.steam) for (let k = 0; k < 3; k++) { const ph = (t * 0.5 + k / 3) % 1; g.globalAlpha = 0.6 * (1 - ph); g.beginPath(); g.moveTo(-80 + k * 80, -60 - ph * 200); g.bezierCurveTo(-110 + k * 80, -100 - ph * 200, -50 + k * 80, -140 - ph * 200, -80 + k * 80, -180 - ph * 200); g.strokeStyle = '#fff'; g.lineWidth = 10; g.stroke(); g.globalAlpha = 1; }
  g.restore(); }
function cloche(x, y, s, lift = 0) { g.save(); g.translate(x, y - lift * 260); g.rotate(-lift * 0.5); g.scale(s, s); g.beginPath(); g.arc(0, 0, 230, Math.PI, 0); g.closePath(); ol('#d8dee6', 7); circ(0, -240, 24); ol('#d8dee6', 5); g.restore(); }
function goblet(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-40, -120], [40, -120], [20, -50], [-20, -50]]); ol('#e8c34a', 5); rr(-6, -52, 12, 50, 3); ol('#e8c34a', 4); ell(0, 0, 34, 10); ol('#e8c34a', 4); g.restore(); }
function table(x, y, w, o = {}) { rr(x - w / 2, y - 330, w, 40, 8); ol(o.cloth || '#f1e6cc', 6); poly([[x - w / 2, y - 300], [x + w / 2, y - 300], [x + w / 2, y - 180], [x - w / 2, y - 180]]); ol(o.cloth || '#f1e6cc', 6); for (let k = 0; k < 8; k++) line([[x - w / 2 + k * w / 8 + 30, y - 296], [x - w / 2 + k * w / 8 + 30, y - 184]], 3, 'rgba(0,0,0,0.08)');
  for (const lx of [x - w / 2 + 50, x + w / 2 - 50]) { rr(lx - 16, y - 180, 32, 180, 6); ol('#6a4022', 5); } }
function horse(x, y, s, t, walk = 1) { g.save(); g.translate(x, y); g.scale(s, s); const a = Math.sin(t * 9) * 0.5 * walk;
  for (const [lx, ph] of [[-110, 0], [-80, 1], [90, 1], [120, 0]]) { g.save(); g.translate(lx, -150); g.rotate((ph ? a : -a)); rr(-12, 0, 24, 150, 10); ol('#3a2a22', 5); g.restore(); }
  ell(0, -190, 160, 70); ol('#4a3428', 6); g.save(); g.translate(130, -220); g.rotate(-0.8 + Math.sin(t * 9) * 0.06); rr(-30, -150, 60, 170, 28); ol('#4a3428', 6); g.restore(); g.save(); g.translate(230, -330); ell(0, 0, 70, 32, 0.3); ol('#4a3428', 6); circ(-10, -12, 6); ol('#fff', 0); g.restore();
  rr(-90, -270, 160, 40, 10); ol('#7a2440', 5); g.beginPath(); g.moveTo(-160, -200); g.quadraticCurveTo(-210, -150 + Math.sin(t * 5) * 10, -200, -90); g.strokeStyle = '#1a1210'; g.lineWidth = 14; g.stroke(); g.restore(); }
function dog(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const a = Math.sin(t * 14) * 0.6; for (const [lx, ph] of [[-50, 0], [50, 1]]) { g.save(); g.translate(lx, -60); g.rotate(ph ? a : -a); rr(-8, 0, 16, 60, 6); ol('#c9a27a', 4); g.restore(); }
  ell(0, -75, 75, 32); ol('#c9a27a', 5); ell(80, -110, 34, 26); ol('#c9a27a', 5); ell(70, -130, 12, 22, -0.4); ol('#8a6a4a', 4); circ(92, -116, 4); ol(OUT, 0); line([[-70, -85], [-110, -120 + Math.sin(t * 20) * 10]], 8, '#c9a27a'); g.restore(); }
function banner(x, y, s, t, col = '#c0283a', col2 = '#e8c34a') { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -520]], 10, '#5a3418'); g.beginPath(); g.moveTo(0, -510); for (let k = 0; k <= 6; k++) g.lineTo(k * 30, -510 + Math.sin(t * 6 - k) * 10); for (let k = 6; k >= 0; k--) g.lineTo(k * 30, -360 + Math.sin(t * 6 - k) * 10); g.closePath(); ol(col, 5); circ(90, -435, 26); ol(col2, 4); g.restore(); }
function candle(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-16, -120, 32, 120, 6); ol('#f4efe2', 4); ell(0, 0, 44, 12); ol('#c9a24a', 4); if (on > 0) { g.globalAlpha = on; const fl = Math.sin(t * 13) * 4; g.beginPath(); g.moveTo(-12, -120); g.quadraticCurveTo(fl, -190, 0, -200); g.quadraticCurveTo(12 + fl, -160, 12, -120); g.closePath(); ol('#ffb43a', 3); g.globalAlpha = 0.15 * on; circ(0, -150, 140); ol('#ffcf6a', 0); g.globalAlpha = 1; } else { for (let k = 0; k < 4; k++) { const ph = (t * 0.6 + k / 4) % 1; g.globalAlpha = 0.5 * (1 - ph); circ(Math.sin(ph * 6) * 12, -130 - ph * 160, 8 + ph * 14); ol('#cfd2d8', 0); } g.globalAlpha = 1; } g.restore(); }
function bed(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-420, -360, 40, 360, 8); ol('#6a4022', 6); rr(380, -260, 40, 260, 8); ol('#6a4022', 6); rr(-400, -200, 800, 90, 14); ol('#8a5a32', 6); rr(-380, -250, 760, 70, 30); ol('#f4efe2', 5); ell(-280, -260, 90, 40); ol('#fffdf6', 5); g.restore(); }
function bedCover(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-200, -230); g.quadraticCurveTo(0, -290 + Math.sin(t * 2) * 6, 380, -240); g.lineTo(380, -170); g.lineTo(-200, -170); g.closePath(); ol('#7a2440', 6); g.restore(); }
function ship(x, y, s, t, tilt = 0) { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 1.6) * 0.06 + tilt); g.scale(s, s); g.beginPath(); g.moveTo(-360, -120); g.lineTo(360, -120); g.quadraticCurveTo(300, 40, 0, 50); g.quadraticCurveTo(-300, 40, -360, -120); g.closePath(); ol('#f1ece0', 7); for (let k = 0; k < 6; k++) circ(-250 + k * 100, -60, 14), ol('#3a3040', 3);
  line([[0, -120], [0, -620]], 12, '#5a3418'); g.beginPath(); g.moveTo(10, -600); g.quadraticCurveTo(240 + Math.sin(t * 2) * 20, -420, 10, -220); g.closePath(); ol('#f4f1ea', 6); g.restore(); }
function waves(y, t, col = '#2a4a6a', amp = 30) { g.fillStyle = col; g.beginPath(); g.moveTo(-4000, 3000); for (let x = -4000; x <= 4000; x += 80) g.lineTo(x, y + Math.sin(x * 0.006 + t * 2.2) * amp + Math.sin(x * 0.013 - t * 1.7) * amp * 0.5); g.lineTo(4000, 3000); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 6; g.stroke(); }
function parchment(x, y, w, h, k, t) { g.save(); g.translate(x, y); rr(-w / 2, -h / 2, w, h, 16); ol('#f1e2b8', 6); g.restore(); }
// ---------- sets ----------
function hall(t, o = {}) { g.fillStyle = '#2a1e22'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = o.wall || '#8a7a66'; g.fillRect(-3000, -2000, 6000, 3000); for (let r = 0; r < 14; r++) for (let c = 0; c < 18; c++) { rr(-2700 + c * 300 + (r % 2) * 150, -1600 + r * 130, 290, 120, 6); ol('rgba(0,0,0,0.07)', 3); }
    for (let i = 0; i < 5; i++) { const cx = -1600 + i * 800; g.beginPath(); g.moveTo(cx - 100, 100); g.lineTo(cx - 100, -300); g.quadraticCurveTo(cx, -440, cx + 100, -300); g.lineTo(cx + 100, 100); g.closePath(); ol('#3a4a6a', 7); line([[cx, -380], [cx, 100]], 5); }
    for (let i = 0; i < 4; i++) { const bx = -1200 + i * 800; g.beginPath(); g.moveTo(bx - 90, -560); g.lineTo(bx + 90, -560); g.lineTo(bx + 90, -120 + Math.sin(t * 2 + i) * 8); g.lineTo(bx, -60); g.lineTo(bx - 90, -120); g.closePath(); ol(i % 2 ? '#c0283a' : '#2a3a7a', 6); circ(bx, -340, 40); ol('#e8c34a', 5); }
    for (let i = 0; i < 4; i++) { const tx = -1600 + i * 1060; rr(tx - 14, 140, 28, 120, 4); ol('#5a3418', 4); const fl = Math.sin(t * 13 + i) * 6; g.beginPath(); g.moveTo(tx - 22, 140); g.quadraticCurveTo(tx + fl, 60, tx, 40); g.quadraticCurveTo(tx + 22 + fl, 90, tx + 22, 140); g.closePath(); ol('#ffb43a', 4); } });
  L(1, () => { g.fillStyle = o.floor || '#5a4a40'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); for (let i = 0; i < 14; i++) line([[-3000 + i * 460, 1000], [-3400 + i * 460, 2400]], 4, 'rgba(0,0,0,0.15)'); if (o.carpet) { poly([[-260, 1000], [260, 1000], [520, 2400], [-520, 2400]]); ol('#8a2a3a', 0); } }); }
function throneRoom(t, o = {}) { hall(t, Object.assign({ wall: '#6a5a7a', carpet: true }, o)); }
function chamber(t, o = {}) { g.fillStyle = '#120e18'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = o.night ? '#3a3248' : '#6a5a4a'; g.fillRect(-3000, -2000, 6000, 3000); for (let r = 0; r < 14; r++) for (let c = 0; c < 18; c++) { rr(-2700 + c * 300 + (r % 2) * 150, -1600 + r * 130, 290, 120, 6); ol('rgba(0,0,0,0.1)', 3); }
    rr(300, -200, 260, 380, 120); ol('#2a3050', 7); rr(320, -180, 220, 340, 110); ol(o.night ? '#18203a' : '#9cc0dc', 0); if (o.night) { circ(470, -90, 34); ol('#f4f1e0', 0); } line([[430, -180], [430, 160]], 5); });
  L(1, () => { g.fillStyle = '#3a2a22'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); for (let i = 0; i < 14; i++) line([[-3000 + i * 460, 1000], [-3400 + i * 460, 2400]], 4, 'rgba(0,0,0,0.2)'); }); }
function landscape(t, o = {}) { sky(o.top || '#8fb8dc', o.bot || '#f6e0bc'); L(0.08, () => clouds(t, -650, 5, 0.9));
  L(0.25, () => { g.fillStyle = '#9ab0a0'; g.beginPath(); g.moveTo(-4000, 950); for (let k = -4000; k <= 4000; k += 500) g.quadraticCurveTo(k + 250, 640 + R(k * 0.01) * 200, k + 500, 950); g.lineTo(4000, 3000); g.lineTo(-4000, 3000); g.closePath(); g.fill(); });
  L(0.45, () => { g.fillStyle = '#8aa06b'; g.beginPath(); g.moveTo(-4000, 1000); g.quadraticCurveTo(-600, 600, 200, 640); g.quadraticCurveTo(900, 680, 4000, 1000); g.lineTo(4000, 3000); g.lineTo(-4000, 3000); g.closePath(); ol('#8aa06b', 6); keep(200, 660, 1.0, t); });
  L(1, () => { g.fillStyle = '#9fb27e'; g.fillRect(-4000, 1150, 8000, 2000); line([[-4000, 1150], [4000, 1150]], 6); for (let i = 0; i < 7; i++) tree(-1500 + i * 520 + R(i) * 120, 1160, 0.9 + R(i + 2) * 0.4, i, t); }); }
// square Norman keep
function keep(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const c = '#d8ccb0';
  rr(-200, -480, 400, 480, 4); ol(c, 6); for (let k = 0; k < 5; k++) rr(-200 + k * 88, -510, 50, 34, 2), ol(c, 5); for (const tx of [-200, 200]) { rr(tx - 40, -540, 80, 540, 4); ol(c, 6); }
  for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { rr(-110 + k * 90, -400 + r * 150, 30, 60, 14); ol('#3a3040', 3); }
  rr(-40, -120, 80, 120, 36); ol('#5a3418', 6); line([[0, -480], [0, -620]], 5); g.beginPath(); g.moveTo(0, -620); for (let k = 0; k <= 4; k++) g.lineTo(k * 26, -620 + Math.sin(t * 8 - k) * 6); for (let k = 4; k >= 0; k--) g.lineTo(k * 26, -570 + Math.sin(t * 8 - k) * 6); g.closePath(); ol('#c0283a', 4); g.restore(); }
function forest(t, o = {}) { sky('#e8b07a', '#f6e2bc'); L(0.08, () => clouds(t, -600, 4, 0.8));
  L(0.3, () => { for (let i = 0; i < 14; i++) tree(-3000 + i * 460, 960, 1.0 + R(i) * 0.3, i + 40, t); g.fillStyle = '#7a8a5a'; g.fillRect(-4000, 960, 8000, 2000); });
  L(0.6, () => { for (let i = 0; i < 10; i++) tree(-3000 + i * 700 + R(i + 5) * 200, 1010, 1.3, i + 60, t); g.fillStyle = '#8a9a5a'; g.fillRect(-4000, 1000, 8000, 2000); line([[-4000, 1000], [4000, 1000]], 5); });
  L(1, () => { g.fillStyle = '#b89a6a'; g.fillRect(-4000, 1080, 8000, 2000); line([[-4000, 1080], [4000, 1080]], 6); for (let i = 0; i < 30; i++) { ell(-3000 + R(i) * 6000, 1180 + R(i + 3) * 600, 40, 10); ol('rgba(0,0,0,0.08)', 0); } }); }
function underwater(t) { sky('#2a6a8a', '#0e2a3a'); L(0.2, () => { g.save(); g.globalAlpha = 0.2; for (let i = 0; i < 6; i++) { const x = -1200 + i * 500 + Math.sin(t + i) * 60; poly([[x, -1200], [x + 160, -1200], [x + 360, 2000], [x + 200, 2000]]); g.fillStyle = '#bfe8ff'; g.fill(); } g.restore(); });
  L(0.6, () => { for (let i = 0; i < 9; i++) { const x = -1600 + i * 400; g.beginPath(); g.moveTo(x, 1300); for (let k = 0; k < 6; k++) g.lineTo(x + Math.sin(t * 1.5 + k + i) * 30, 1300 - k * 90); g.strokeStyle = '#2f6a4a'; g.lineWidth = 18; g.lineCap = 'round'; g.stroke(); } g.fillStyle = '#3a4a3a'; g.fillRect(-4000, 1300, 8000, 2000); });
  screen(() => { g.save(); for (let i = 0; i < 18; i++) { const ph = (t * 0.25 + R(i)) % 1; g.globalAlpha = 0.6 * (1 - ph); circ(R(i + 3) * W, H - ph * H * 1.1, 6 + R(i + 1) * 14); g.strokeStyle = '#dff6ff'; g.lineWidth = 3; g.stroke(); } g.restore(); }); }
function battlefield(t, o = {}) { sky(o.top || '#b8a0a0', o.bot || '#f4dcc0'); L(0.08, () => clouds(t, -650, 5, 0.9)); L(0.3, () => keep(-700, 900, 0.6, t));
  L(0.5, () => { g.fillStyle = '#a6b884'; g.fillRect(-4000, 900, 8000, 2000); line([[-4000, 900], [4000, 900]], 5); for (let i = 0; i < 6; i++) tree(-1800 + i * 700, 905, 0.6, i + 3, t); });
  L(1, () => { g.fillStyle = '#b8a274'; g.fillRect(-4000, 1000, 8000, 2000); line([[-4000, 1000], [4000, 1000]], 6); for (let i = 0; i < 30; i++) { ell(-2500 + R(i) * 5000, 1100 + R(i + 3) * 700, 30, 8); ol('rgba(0,0,0,0.08)', 0); } }); }
function nightSea(t) { sky('#0e1430', '#2a3a6a'); L(0.08, () => { circ(-300, -400, 70); ol('#e8e8f0', 0); for (let i = 0; i < 30; i++) { circ(-1500 + R(i) * 3000, -900 + R(i + 1) * 900, 3 + R(i + 2) * 3); ol('#fff', 0); } });
  L(0.4, () => waves(900, t * 0.8, '#1a2e4e', 24)); }
function scriptorium(t) { g.fillStyle = '#1a1410'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = '#5a4a3a'; g.fillRect(-3000, -2000, 6000, 3000); for (let r = 0; r < 14; r++) for (let c = 0; c < 18; c++) { rr(-2700 + c * 300 + (r % 2) * 150, -1600 + r * 130, 290, 120, 6); ol('rgba(0,0,0,0.12)', 3); }
    for (let k = 0; k < 4; k++) { rr(-900, -300 + k * 160, 600, 20, 4); ol('#6a4022', 4); for (let b = 0; b < 8; b++) { rr(-880 + b * 70, -390 + k * 160, 50, 90, 4); ol(['#7a2440', '#2a3a7a', '#3a6a3a', '#8a6a2a'][b % 4], 3); } } });
  L(1, () => { g.fillStyle = '#3a2a22'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #50', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
const sitP = (t, ex = {}) => pose('sit', t, Object.assign({ armL: 0.5, armR: -0.5, elbL: -0.9, elbR: 0.9 }, ex));
function throne(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-110, -560, 220, 360, 30); ol('#c9a24a', 7); rr(-80, -530, 160, 290, 20); ol('#7a2440', 5); rr(-140, -210, 280, 44, 10); ol('#c9a24a', 7); for (const lx of [-120, 120]) { rr(lx - 20, -170, 40, 170, 8); ol('#9a7a2a', 6); } g.restore(); }
// eating king behind table: table at floor y=1000; king feet hidden behind table
function eatingKing(x, t, k, o = {}) { const bite = (Math.sin(t * 9) + 1) / 2 * k; person(x, 1000, 620, KING, pose('stand', t, { armR: lerp(-0.6, -2.5, bite), elbR: lerp(0.4, 2.2, bite), armL: 0.6, elbL: -1.2 }), { expr: o.expr || (bite > 0.6 ? 'grin' : 'happy'), talk: bite > 0.3, look: o.look ?? 0, hold: k > 0 ? (hR) => lamprey(hR[0] - 10, hR[1] - 10, 0.28, t, { wig: 1.4, sp: 10, rot: -1.2, teeth: false, col: '#8a6a4a' }) : null }, t); headCrown(x, 1000, 620, bite * 4); }
// ---------- shots ----------
// P0 hook: banquet — king clutches belly mid-bite, goblet tumbles, lampreys wiggle off the platter
sh(0, 0, (t, u, lt) => { camPath([0, 680, 1.15], [0, 700, 1.3], u); hall(t); const k = clamp(lt / 0.7);
  L(1, () => { crowdRow(t, -1000, 1000, 2, 560, 320, { cast: COURT, pose: () => 'shock', expr: () => 'shock', noflip: true }); crowdRow(t, 640, 1000, 2, 560, 320, { cast: COURT, off: 2, pose: () => 'shock', expr: () => 'shock', noflip: true });
    person(0, 1000, 640, KING, pose('cover', t, { lean: 0.08 * Math.sin(t * 8) }), { expr: 'pain', sweat: true }, t); headCrown(0, 1000, 640, 6);
    table(0, 1200, 1400); platter(-120, 860, 1.0, t, 3); lamprey(lerp(120, 360, k), 820 - Math.sin(k * Math.PI) * 140, 0.45, t, { wig: 1.6, sp: 12, flip: true, col: '#8a6a4a' }); goblet(lerp(340, 470, k), 870 + k * 10, 1.0, k * 1.8); });
  shakeAt(t, 0.05, 22); popText('GUERRAS ✓  TRAICIONES ✓', 400, lt, 0, '#fff', 64); if (lt > 1.2) popText('…Y LO MATÓ SU CENA', 530, lt, 1.2, '#ffb43a', 86); tag(); }, 1);
// P1 doctor wags finger "no" at the king holding a lamprey
sh(1, 0, (t, u, lt) => { camPath([0, 660, 1.05], [40, 640, 1.18], u); hall(t, { wall: '#7a6a5a' }); L(1, () => { eatingKing(-230, t, 0.35, { look: 1 }); person(300, 1000, 600, DOC, pose('no', t), { expr: 'angry', talk: true, look: -1 }, t, true); table(0, 1250, 1500); platter(-160, 910, 0.9, t, 3); });
  popText('SU MÉDICO', 400, lt, 0.05, '#7fb0ff', 100); popText('SE LO ADVIRTIÓ', 520, lt, 0.35, '#fff', 90); });
// P2a England 1100: Norman keep; P2b crown lowered onto Henry's head
sh(2, 0, (t, u, lt) => { camPath([0, 420, 0.5], [120, 520, 0.62], u); landscape(t); L(1, () => crowdRow(t, -1300, 1180, 6, 300, 480, { cast: ARMY, pose: () => 'walk', talk: false }));
  bigText('INGLATERRA', 380, seg(lt, 0.1, 0.4), '#fff', 120); bigText('AÑO 1100', 520, seg(lt, 0.3, 0.6), '#ffd23f', 100); });
sh(2, 0.45, (t, u, lt) => { camPath([0, 600, 1.0], [0, 560, 1.15], u); throneRoom(t); const k = ease(seg(u, 0.1, 0.7));
  L(1, () => { person(0, 1000, 640, KING, pose('stand', t), { expr: 'smug', look: 0 }, t); person(-330, 1000, 600, MONK, pose('stand', t, { armR: -2.6, elbR: -0.2, armL: 2.6, elbL: 0.2 }), { expr: 'smile', look: 1 }, t); crown(lerp(-300, 0, k), lerp(240, 1000 - 640 * 0.9, k), 640 / 300 * 0.55);
    crowdRow(t, 500, 1040, 2, 540, 300, { cast: COURT, pose: () => 'clap', expr: () => 'happy', noflip: true }); });
  popText('ENRIQUE I', 400, lt, 0.1, '#ffd23f', 110); popText('HIJO DEL CONQUISTADOR', 520, lt, 0.35, '#fff', 64); });
// P3 the iron hand: seated king slams fist, court bows
sh(3, 0, (t, u, lt) => { camPath([0, 620, 0.9], [0, 640, 1.02], u); throneRoom(t); const hit = Math.max(0, Math.sin(t * 5));
  L(1, () => { throne(0, 1000, 1.15); person(0, 1000 - 230 + 0.155 * 600 + 20, 600, KING, sitP(t, { armR: lerp(-0.5, -2.2, hit), elbR: lerp(0.9, 0.2, hit) }), { expr: 'angry', look: 0, hold: holdSword(hit) }, t); headCrown(0, 1000 - 230 + 0.155 * 600 + 20, 600, 0);
    crowdRow(t, -1000, 1040, 2, 520, 300, { cast: COURT, pose: () => 'plead', expr: () => 'scared', noflip: true }); crowdRow(t, 560, 1040, 2, 520, 300, { cast: COURT, off: 2, pose: () => 'plead', expr: () => 'scared', noflip: true }); });
  popText('35 AÑOS', 400, lt, 0.1, '#ffd23f', 120); popText('MANO DE HIERRO', 530, lt, 0.4, '#fff', 84); });
// P4 battle: king charges with sword, enemy flees (camera follows)
sh(4, 0, (t, u, lt) => { const x = lerp(-500, 400, u); camTo(x + 120, 640, 0.8); battlefield(t);
  L(1, () => { crowdRow(t, x - 1300, 1000, 3, 520, 300, { cast: ARMY, pose: () => 'run', expr: () => 'angry', talk: false, noflip: true }); person(x, 1000, 600, KING, pose('run', t, { armR: -2.6 }), { expr: 'angry', look: 1, hold: holdSword(1) }, t); headCrown(x, 1000, 600, 0);
    for (let i = 0; i < 2; i++) person(x + 600 + i * 260, 1000, 560, NEPH, pose('run', t + i), { expr: 'scared', look: 1 }, t, false); for (let i = 0; i < 3; i++) banner(-1600 + i * 900, 1000, 1.0, t + i, i % 2 ? '#c0283a' : '#2a3a7a'); }); screen(() => speedLines(t, 'h', 0.2));
  popText('REBELIONES', 380, lt, 0.05, '#fff', 100); popText('BATALLAS', 490, lt, 0.5, '#ffb43a', 100); popText('…Y SUS HERMANOS', 600, lt, 1.2, '#7fb0ff', 80); }, 1);
// P5 re-hook: dark push-in on a silver dish, the lid lifts: lampreys
sh(5, 0, (t, u, lt) => { camPath([0, 780, 1.1], [0, 800, 1.7], u, easeIn); hall(t, { wall: '#4a3e3a' }); const k = ease(seg(u, 0.35, 0.8));
  L(1, () => { table(0, 1200, 1400, { cloth: '#7a2440' }); platter(0, 870, 1.1, t, 3, { steam: k > 0.5 }); cloche(0, 860, 1.1, k); });
  screen(() => { g.fillStyle = `rgba(30,0,10,${0.4 * (1 - k)})`; g.fillRect(0, 0, W, H); }); popText('SU DEBILIDAD…', 400, lt, 0.1, '#fff', 100); if (k > 0.5) popText('LAMPREAS', 540, lt, st(5) + dur(5) * 0.6 - st(5), '#ffb43a', 130); });
// P6 underwater: a lamprey swims at the camera, round mouth with little teeth
sh(6, 0, (t, u, lt) => { camPath([0, 640, 0.9], [-80, 620, 1.2], u); underwater(t); L(1, () => { lamprey(lerp(150, -380, u), 700 + Math.sin(t * 2) * 40, 2.4, t, { wig: 1.2, sp: 7 }); lamprey(lerp(900, 200, u), 1100, 1.1, t + 1, { wig: 1.2, sp: 7, col: '#6a5a4a' }); });
  popText('COMO UNA ANGUILA', 400, lt, 0.1, '#fff', 84); popText('BOCA DE VENTOSA', 520, lt, dur(6) * 0.5, '#ffb43a', 84); });
// P7a nobles feasting happily; P7b the king's belly: green swirls, pain
sh(7, 0, (t, u, lt) => { camPath([-100, 660, 0.85], [100, 660, 0.95], u); hall(t); L(1, () => { for (let i = 0; i < 4; i++) { const x = -700 + i * 460, b = (Math.sin(t * 7 + i * 2) + 1) / 2; person(x, 1000, 580, COURT[i], pose('stand', t, { armR: lerp(-0.6, -2.4, b), elbR: lerp(0.4, 2.2, b) }), { expr: 'grin', talk: b > 0.4, look: 0 }, t); }
    table(0, 1200, 2000); platter(-420, 860, 0.8, t, 3); platter(420, 860, 0.8, t + 1, 3); for (let i = 0; i < 4; i++) goblet(-800 + i * 520, 870, 0.9); });
  popText('PARA LOS NOBLES', 400, lt, 0.05, '#fff', 84); popText('UN MANJAR', 520, lt, 0.3, '#7fe08a', 110); });
sh(7, 0.5, (t, u, lt) => { camPath([0, 660, 1.2], [0, 700, 1.45], u); chamber(t); L(1, () => { person(0, 1000, 640, KING, pose('cover', t, { tilt: Math.sin(t * 6) * 0.08 }), { expr: 'pain', sweat: true }, t); headCrown(0, 1000, 640, 0);
    for (let k = 0; k < 3; k++) { const ph = (t * 0.8 + k / 3) % 1; g.save(); g.globalAlpha = 1 - ph; g.translate(0, 700); g.rotate(t * 3 + k * 2); g.beginPath(); for (let a = 0; a < 12; a += 0.3) g.lineTo(Math.cos(a) * a * 8 * (0.6 + ph), Math.sin(a) * a * 8 * (0.6 + ph)); g.strokeStyle = '#7ac04a'; g.lineWidth = 8; g.stroke(); g.restore(); } });
  popText('PARA EL REY…', 400, lt, 0.05, '#fff', 90); popText('VENENO', 530, lt, 0.4, '#7ac04a', 140); shakeAt(t, st(7) + dur(7) * 0.55, 10); });
// P8 the doctor reads from a scroll, the king rolls his eyes
sh(8, 0, (t, u, lt) => { camPath([0, 600, 1.0], [-60, 600, 1.12], u); chamber(t); L(1, () => { person(-280, 1000, 600, DOC, pose('stand', t, { armL: 0.9, elbL: -1.4, armR: -0.9, elbR: 1.4 }), { expr: 'worried', talk: true, look: 1, hold: (hR, hL) => { rr(Math.min(hR[0], hL[0]) - 20, hR[1] - 140, Math.abs(hR[0] - hL[0]) + 40, 200, 10); ol('#f1e2b8', 5); for (let k = 0; k < 5; k++) line([[Math.min(hR[0], hL[0]), hR[1] - 110 + k * 32], [Math.max(hR[0], hL[0]), hR[1] - 110 + k * 32]], 3, 'rgba(60,40,20,0.4)'); } }, t);
    person(260, 1000, 640, KING, pose('no', t), { expr: 'smug', look: -1 }, t, true); headCrown(260, 1000, 640, 0); });
  popText('«MAJESTAD…»', 400, lt, 0.1, '#7fb0ff', 100); popText('«LE HACEN DAÑO»', 520, lt, dur(8) * 0.45, '#ff8a6a', 96); });
// P9 the hunt: king rides through the forest (camera follows), hound runs ahead
sh(9, 0, (t, u, lt) => { const x = lerp(-700, 700, u); camTo(x + 120, 700, 0.78); forest(t); L(1, () => { horse(x, 1180, 1.25, t); person(x - 20, 1010, 520, KING, pose('sit', t, { armR: -1.0, elbR: 0.6 }), { expr: 'happy', look: 1, shadow: false }, t); headCrown(x - 20, 1010, 520, 0); dog(x + 480, 1180, 1.2, t); dog(x - 420, 1200, 1.0, t + 0.3); });
  screen(() => speedLines(t, 'h', 0.25)); bigText('NORMANDÍA', 380, seg(lt, 0.1, 0.35), '#fff', 110); bigText('1135', 500, seg(lt, 0.3, 0.55), '#ffd23f', 110); popText('¡DE CACERÍA!', 1500, lt, dur(9) * 0.55, '#fff', 90); }, 1);
// P10 back at the hall: king rubs his belly, stomach growls (lines)
sh(10, 0, (t, u, lt) => { const x = lerp(-400, 0, ease(u)); camTo(x + 60, 640, 1.0); hall(t); L(1, () => { person(x, 1000, 640, KING, pose(u < 0.6 ? 'walk' : 'stand', t, { armL: 0.6, elbL: -1.6, armR: -0.6, elbR: 1.6 }), { expr: 'worried', sweat: true, look: 1 }, t); headCrown(x, 1000, 640, 0);
    if (u > 0.4) for (let k = 0; k < 3; k++) line([[x + 100 + k * 30, 640 - k * 20], [x + 160 + k * 40, 620 - k * 30]], 8, '#fff'); });
  popText('GRRRR', 400, lt, dur(10) * 0.35, '#ffb43a', 130); popText('HAMBRE DE REY', 1500, lt, 0.1, '#fff', 90); });
// P11 slow push-in on the steaming platter of lampreys (candles)
sh(11, 0, (t, u, lt) => { camPath([0, 720, 1.0], [0, 820, 1.6], u, easeIn); hall(t, { wall: '#6a5a4a' }); L(1, () => { table(0, 1200, 1500); platter(0, 870, 1.2, t, 5, { steam: true }); candle(-520, 870, 1.0, t); candle(520, 870, 1.0, t); goblet(330, 870, 1.0); });
  popText('UN PLATÓN', 400, lt, dur(11) * 0.35, '#fff', 110); popText('DE LAMPREAS', 520, lt, dur(11) * 0.55, '#ffb43a', 110); });
// P12a doctor: NO / king: YES; P12b king devours, platter empties
sh(12, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 640, 1.05], u); hall(t); L(1, () => { person(-300, 1000, 600, DOC, pose('no', t), { expr: 'angry', talk: true, look: 1 }, t); person(280, 1000, 640, KING, pose('point', t, { armR: -2.4 }), { expr: 'smug', talk: true, look: -1 }, t, true); headCrown(280, 1000, 640, 0); table(0, 1250, 1500); platter(0, 910, 0.9, t, 3); });
  popText('MÉDICO: NO', 400, lt, 0.05, '#7fb0ff', 96); popText('REY: SÍ', 520, lt, dur(12) * 0.25, '#ffd23f', 110); });
sh(12, 0.5, (t, u, lt) => { camPath([0, 700, 1.25], [0, 720, 1.45], u); hall(t); const left = Math.max(0, Math.round(5 * (1 - u * 1.2)));
  L(1, () => { eatingKing(0, t * 1.6, 1); table(0, 1250, 1500); g.save(); g.translate(0, 900); g.scale(1.0, 1.0); ell(0, 0, 260, 60); ol('#cfd6de', 7); ell(0, -6, 220, 44); ol('#e8edf2', 3); for (let i = 0; i < left; i++) lamprey(-170 + i * 18, -20 - i * 14, 0.62, t + i, { wig: 0.5, sp: 3, teeth: false, col: '#8a6a4a' }); g.restore(); handheld(t, 6); });
  popText('¡TODO!', 400, lt, dur(12) * 0.25, '#ffb43a', 150); });
// P13 night: king in bed, sweating, doctor with candle
sh(13, 0, (t, u, lt) => { camPath([0, 700, 1.0], [80, 720, 1.15], u); chamber(t, { night: true }); L(1, () => { bed(0, 1000, 1.0); g.save(); g.translate(230, 735); g.rotate(-Math.PI / 2); person(0, 0, 520, KING, pose('wrap', t), { expr: 'pain', sweat: true, shadow: false }, t); g.restore(); bedCover(0, 1000, 1.0, t);
    person(560, 1000, 580, DOC, pose('stand', t, { armR: -1.0, elbR: 0.8 }), { expr: 'worried', look: -1 }, t, true); candle(440, 1000 - 0.48 * 580, 0.6, t); });
  screen(() => { g.fillStyle = `rgba(10,10,40,0.25)`; g.fillRect(0, 0, W, H); }); popText('FIEBRE', 400, lt, 0.1, '#ff8a6a', 120); popText('DOLORES', 530, lt, dur(13) * 0.45, '#fff', 100); });
// P14 a week later: the candle goes out beside the crown on an empty pillow (death implied)
sh(14, 0, (t, u, lt) => { camPath([0, 760, 1.2], [0, 800, 1.5], u); chamber(t, { night: true }); const off = lt > dur(14) * 0.6 ? 0 : 1;
  L(1, () => { bed(0, 1000, 1.0); crown(-280, 735, 0.8, 0.15); candle(260, 1000 - 280, 0.9, t, off); });
  screen(() => { g.fillStyle = `rgba(10,10,30,${off ? 0.2 : 0.5})`; g.fillRect(0, 0, W, H); }); bigText('1 DE DICIEMBRE', 400, seg(lt, 0.1, 0.4), '#fff', 96); bigText('1135', 520, seg(lt, 0.3, 0.6), '#ffd23f', 110); });
// P15 re-hook: dark, the empty throne, push in
sh(15, 0, (t, u, lt) => { camPath([0, 700, 1.0], [0, 680, 1.6], u, easeIn); throneRoom(t, { wall: '#3a3248' }); L(1, () => { throne(0, 1000, 1.2); crown(0, 770, 0.8); }); screen(() => { g.fillStyle = `rgba(30,0,10,${0.3 + 0.3 * u})`; g.fillRect(0, 0, W, H); });
  popText('PERO ESO NO FUE', 400, lt, 0.05, '#fff', 90); popText('LO PEOR', 520, lt, 0.4, '#ff5a4a', 120); });
// P16 flashback 1120: the white ship tilts in a night sea
sh(16, 0, (t, u, lt) => { camPath([0, 640, 0.8], [0, 700, 0.95], u); fx({ sepia: 0.5 }); nightSea(t); L(0.7, () => ship(lerp(-100, 100, u), 900, 1.2, t, lerp(0, 0.5, ease(u)))); L(1, () => waves(1050, t, '#24406a', 40)); wind && screen(() => wind(t, 8, 0.7));
  bigText('1120', 380, seg(lt, 0.1, 0.35), '#ffd23f', 120); popText('SU ÚNICO HEREDERO', 520, lt, 0.3, '#fff', 76); popText('NAUFRAGIO', 1500, lt, dur(16) * 0.55, '#7fb0ff', 100); });
// P17a daughter vs nephew pull the crown; P17b two armies with banners
sh(17, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 640, 1.05], u); throneRoom(t, { wall: '#5a4a5a' }); const pull = Math.sin(t * 5) * 30;
  L(1, () => { person(-280 + pull, 1000, 600, GIRL, pose('stand', t, { armR: -1.4, elbR: 0, lean: -0.08 }), { expr: 'angry', look: 1 }, t); person(280 + pull, 1000, 620, NEPH, pose('stand', t, { armR: -1.4, elbR: 0, lean: -0.08 }), { expr: 'angry', look: -1 }, t, true); crown(pull, 640, 0.8, Math.sin(t * 5) * 0.1); });
  popText('SU HIJA', 400, lt, 0.05, '#7fb0ff', 96); popText('VS. SU SOBRINO', 520, lt, 0.3, '#7fe08a', 90); });
sh(17, 0.5, (t, u, lt) => { camPath([-200, 640, 0.7], [200, 640, 0.8], u); battlefield(t, { top: '#8a6a7a', bot: '#e8c0a0' }); const c = ease(seg(u, 0, 0.9));
  L(1, () => { for (let r = 0; r < 2; r++) { crowdRow(t, -1700 + c * 300 + r * 120, 1000 + r * 140, 4, 420, 280, { cast: ARMY, off: r, pose: () => 'run', expr: () => 'angry', talk: false, noflip: true }); crowdRow(t, 500 - c * 300 - r * 120, 1000 + r * 140, 4, 420, 280, { cast: ARMY, off: r + 3, pose: () => 'run', expr: () => 'angry', talk: false }); }
    banner(-1200 + c * 300, 1000, 1.1, t, '#3a5a9a'); banner(1100 - c * 300, 1000, 1.1, t + 1, '#3a6a3a'); puff(0, 1000, 2.4, (lt * 0.7) % 1); }); screen(() => speedLines(t, 'h', 0.15));
  popText('¡GUERRA CIVIL!', 400, lt, 0.05, '#ff5a4a', 100); popText('CASI 20 AÑOS', 520, lt, 0.35, '#fff', 90); }, 1);
// P18 a chronicler writes by candlelight; the parchment says it
sh(18, 0, (t, u, lt) => { camPath([0, 640, 0.95], [60, 700, 1.25], u); scriptorium(t); L(1, () => { rr(-60, 640, 520, 40, 8); ol('#6a4022', 6); rr(0, 680, 40, 320, 6); ol('#6a4022', 5); rr(380, 680, 40, 320, 6); ol('#6a4022', 5);
    g.save(); g.translate(200, 600); g.rotate(-0.06); rr(-200, -80, 400, 120, 10); ol('#f1e2b8', 5); g.restore(); candle(-20, 640, 0.6, t);
    person(-280, 1000, 580, MONK, pose('write', t, { armR: -0.9 + Math.sin(t * 9) * 0.08, elbR: 1.0 }), { expr: 'neutral', look: 1 }, t); });
  screen(() => { const a = seg(lt, 0.3, 0.8); g.globalAlpha = a; g.save(); g.translate(W / 2, 1570); g.rotate(-0.03); rr(-430, -120, 860, 240, 24); ol('#f1e2b8', 7); txt('«MURIÓ POR UN ATRACÓN', 0, -40, 48, '#5a3418', 0); txt('DE LAMPREAS»', 0, 30, 60, '#7a2440', 0); g.restore(); g.globalAlpha = 1; }); popText('LA HISTORIA LO RECUERDA', 420, lt, 0.05, '#fff', 66); });
// P19 question: king at the table with lampreys, doctor shaking head, king looks at us
sh(19, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 660, 1.05], u); hall(t); L(1, () => { eatingKing(-200, t, 0.3, { look: 0, expr: 'smug' }); person(330, 1000, 600, DOC, pose('no', t), { expr: 'angry', talk: true, look: -1 }, t, true); table(0, 1250, 1500); platter(-120, 910, 0.9, t, 3); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 420); g.scale(k, k); txt('¿TÚ HABRÍAS', 0, -60, 92, '#fff', 16); txt('DESOBEDECIDO?', 0, 50, 92, '#ffd23f', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

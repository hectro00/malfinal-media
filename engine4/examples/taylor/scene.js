// Zachary Taylor — Washington, 4-9 jul 1850: cerezas + leche helada tras la ceremonia del monumento (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree, building } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs, 1850 USA) ----------
const TAY = { skin: '#efc29a', hair: '#d8d8d8', hairStyle: 'side', hat: 'top', hatColor: '#1e1e24', coat: '#26262e', pants: '#3a3a42', shoes: '#141414', seed: 1 };
const TAYG = Object.assign({}, TAY, { hat: 'bicorne', hatColor: '#2a2a3a', coat: '#2a3a6a', pants: '#d8d0b8' }); // general's uniform
const TAYN = Object.assign({}, TAY, { hat: undefined, coat: '#f2eee2', pants: '#f2eee2' }); // nightshirt
const SOL = (i) => ({ skin: ['#f2c9a0', '#c98e62', '#e0a97f', '#f5d2b3'][i % 4], hair: ['#2b1d14', '#5a3b22', '#141414', '#7a5a3a'][i % 4], hairStyle: 'side', hat: 'kepi', hatColor: '#2a3a6a',
  coat: '#2a3a6a', pants: '#8a8a9a', shoes: '#1a1a1a', mustache: i % 2 === 0, seed: 10 + i });
const ARMY = [0, 1, 2, 3, 4, 5].map(SOL);
const CIT = (i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#8a5a3a'][i % 5], hair: ['#2b1d14', '#5a3b22', '#999', '#7a5a3a', '#141414'][i % 5], hairStyle: ['side', 'curly', 'bald', 'side', 'curly'][i % 5],
  hat: ['top', 'bowler', undefined, 'top', 'bowler'][i % 5], hatColor: '#2a2a30', coat: ['#6a3a3a', '#3a4a6a', '#5a5a3a', '#4a3a5a', '#7a5a3a'][i % 5], pants: '#3a3a40', shoes: '#1b1b1b', mustache: i % 3 === 0, beard: i % 4 === 1, seed: 20 + i });
const CROWDC = [0, 1, 2, 3, 4, 5, 6, 7].map(CIT);
const SERV = { skin: '#8a5a3a', hair: '#141414', hairStyle: 'curly', coat: '#f2eee2', pants: '#2a2a30', shoes: '#1b1b1b', seed: 31 };
const DOC = (i) => ({ skin: ['#f5d2b3', '#e0a97f', '#f2c9a0'][i], hair: ['#999', '#5a3b22', '#ccc'][i], hairStyle: ['bald', 'side', 'curly'][i], beard: i !== 1, glasses: i === 1, coat: '#2a2a30', pants: '#2a2a30', shoes: '#1b1b1b', seed: 40 + i });
const SCI = (i) => ({ skin: ['#f2c9a0', '#c98e62', '#f5d2b3'][i], hair: ['#5a3b22', '#141414', '#999'][i], hairStyle: ['side', 'curly', 'bald'][i], glasses: i !== 1, coat: '#f4f6fa', pants: '#3a4a6a', shoes: '#1b1b1b', seed: 50 + i });
const HEAD = (y, h) => y - h * 0.7545;
// ---------- props ----------
function cherries(x, y, s, n = 7, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < n; i++) { const cx = -60 + (i % 4) * 40 + (i > 3 ? 20 : 0), cy = -30 - (i > 3 ? 34 : 0);
    line([[cx, cy - 20], [cx + 14, cy - 60]], 4, '#3a6a2a'); circ(cx, cy, 22); ol('#c4162a', 4); circ(cx - 7, cy - 7, 6); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill(); } g.restore(); }
function bowl(x, y, s, full = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); if (full > 0) cherries(0, -40, full, Math.round(7 * full + 0.4), t); g.beginPath(); g.moveTo(-110, -60); g.quadraticCurveTo(0, 50, 110, -60); g.closePath(); ol('#f4f1e8', 6); line([[-80, -38], [80, -38]], 4, '#4a6aa8'); g.restore(); }
function milk(x, y, s, lvl = 1) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-40, -150], [40, -150], [32, 0], [-32, 0]]); ol('rgba(220,235,250,0.6)', 6); if (lvl > 0) { poly([[-36 + 2, -150 * lvl + 4], [36 - 2, -150 * lvl + 4], [30, -6], [-30, -6]]); ol('#fbfbf6', 0); }
  for (let i = 0; i < 3; i++) { circ(-18 + i * 18, -110 + i * 25, 7); ol('#e8f4ff', 3); } g.restore(); }
function cucumber(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ell(0, 0, 70, 22); ol('#4a8a3a', 5); for (let i = 0; i < 4; i++) { circ(-40 + i * 26, -4, 3); g.fillStyle = '#9ad07a'; g.fill(); } g.restore(); }
function plateE(x, y, s, full = 1) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 90, 22); ol('#f4f1e8', 5); if (full > 0) { ell(-20, -16, 45 * full, 20 * full); ol('#f0a040', 4); cucumber(25, -16, 0.5 * full); } g.restore(); }
function table(x, y, s, cloth = '#f4f1e8') { g.save(); g.translate(x, y); g.scale(s, s); rr(-480, -300, 960, 40, 8); ol(cloth, 6); poly([[-480, -270], [480, -270], [460, -170], [-460, -170]]); ol(cloth, 5); rr(-440, -170, 30, 170, 6); ol('#6a4024', 5); rr(410, -170, 30, 170, 6); ol('#6a4024', 5); g.restore(); }
function sun(x, y, r, t, hot = 1) { const gr = g.createRadialGradient(x, y, r * 0.3, x, y, r * 3.2); gr.addColorStop(0, `rgba(255,230,120,${0.7 * hot})`); gr.addColorStop(1, 'rgba(255,200,80,0)'); g.fillStyle = gr; g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + t * 0.3; line([[x + Math.cos(a) * r * 1.2, y + Math.sin(a) * r * 1.2], [x + Math.cos(a) * r * (1.55 + 0.1 * Math.sin(t * 5 + i)), y + Math.sin(a) * r * (1.55 + 0.1 * Math.sin(t * 5 + i))]], 10, '#ffb43a'); }
  circ(x, y, r); ol('#ffd23f', 8); }
function heat(t, a = 1) { screen(() => { g.save(); g.globalAlpha = 0.18 * a; for (let i = 0; i < 9; i++) { const y = ((i * 230 + t * 90) % (H + 200)) - 100; g.beginPath(); for (let x = 0; x <= W; x += 40) g.lineTo(x, y + Math.sin(x * 0.02 + t * 4 + i) * 14); g.strokeStyle = '#fff6d0'; g.lineWidth = 6; g.stroke(); } g.restore(); }); }
function thermo(x, y, s, k) { g.save(); g.translate(x, y); g.scale(s, s); rr(-34, -420, 68, 420, 34); ol('#f4f6fa', 7); circ(0, 20, 60); ol('#e03a2a', 7); rr(-16, -400 * k, 32, 400 * k + 10, 16); ol('#e03a2a', 0); for (let i = 1; i < 6; i++) line([[20, -i * 70], [34, -i * 70]], 4); g.restore(); }
function flagUS(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-6, -420, 12, 420, 4); ol('#8a8a8a', 4); const wv = (k) => Math.sin(t * 4 + k) * 10;
  for (let r = 0; r < 7; r++) { g.beginPath(); g.moveTo(6, -420 + r * 24 + wv(0) * 0.2); g.quadraticCurveTo(100, -420 + r * 24 + wv(1), 200, -420 + r * 24 + wv(2)); g.lineTo(200, -396 + r * 24 + wv(2)); g.quadraticCurveTo(100, -396 + r * 24 + wv(1), 6, -396 + r * 24); g.closePath(); ol(r % 2 ? '#f4f6fa' : '#c4162a', 0); }
  rr(6, -420, 86, 96, 2); ol('#2a3a7a', 0); for (let i = 0; i < 6; i++) { circ(22 + (i % 3) * 26, -400 + Math.floor(i / 3) * 40, 6); g.fillStyle = '#fff'; g.fill(); } g.restore(); }
function bunting(x0, x1, y, t) { g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y + 80, x1, y); g.strokeStyle = OUT; g.lineWidth = 4; g.stroke(); for (let i = 0; i < 10; i++) { const u = (i + 0.5) / 10, x = lerp(x0, x1, u), yy = y + 320 * u * (1 - u) * 0.5 + Math.sin(t * 3 + i) * 3; poly([[x - 30, yy], [x + 30, yy], [x, yy + 60]]); ol(['#c4162a', '#f4f6fa', '#2a3a7a'][i % 3], 4); } }
function ballotBox(x, y, s, t, k) { g.save(); g.translate(x, y); g.scale(s, s); rr(-150, -260, 300, 260, 10); ol('#8a5a32', 7); rr(-70, -268, 140, 16, 6); ol('#2a1a10', 0); txt('VOTOS', 0, -130, 54, '#f2e4c0', 0);
  if (k > 0 && k < 1) { rr(-40, -268 - 140 * (1 - k), 80, 110, 4); ol('#fbf7ea', 5); } g.restore(); }
function stoneBlock(x, y, s, low = 0) { g.save(); g.translate(x, y - 260 * (1 - low)); g.scale(s, s); if (low < 1) { line([[-80, -170], [0, -900], [80, -170]], 5, '#5a4a3a'); }
  rr(-200, -170, 400, 170, 6); ol('#ece6d6', 7); txt('1850', 0, -85, 60, '#8a7a5a', 0); g.restore(); }
function obelisk(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-110, 0], [-80, -1300], [0, -1420], [80, -1300], [110, 0]]); ol('rgba(240,236,224,0.35)', 5); g.setLineDash([20, 18]); g.stroke(); g.setLineDash([]); g.restore(); }
function podium(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-110, -330], [110, -330], [90, 0], [-90, 0]]); ol('#6a4024', 7); rr(-130, -350, 260, 30, 6); ol('#8a5a32', 5); bunting(-100, 100, -300, 0); g.restore(); }
function fan(hand, t) { const [x, y] = hand; g.save(); g.translate(x, y); g.rotate(-0.5 + Math.sin(t * 14) * 0.5); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 90, -2.3, -0.8); g.closePath(); ol('#f4ecd2', 5); for (let i = 0; i < 4; i++) { const a = -2.3 + i * 0.5; line([[0, 0], [Math.cos(a) * 88, Math.sin(a) * 88]], 3); } g.restore(); }
function tray(hand, t, lvl = 1) { const [x, y] = hand; g.save(); g.translate(x, y); rr(-110, -14, 220, 16, 6); ol('#c8c8d0', 5); milk(0, -14, 0.8, lvl); g.restore(); }
function bottle(x, y, s, label, col = '#6a8a4a') { g.save(); g.translate(x, y); g.scale(s, s); rr(-40, -170, 80, 170, 14); ol(col, 6); rr(-16, -220, 32, 56, 6); ol(col, 5); rr(-22, -236, 44, 22, 6); ol('#8a5a32', 4); rr(-36, -120, 72, 60, 6); ol('#fbf7ea', 4); txt(label, 0, -90, 22, '#3a2a22', 0); g.restore(); }
function bag(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-110, -120, 220, 120, 16); ol('#4a2a1a', 6); g.beginPath(); g.arc(0, -120, 50, Math.PI, 0); g.strokeStyle = OUT; g.lineWidth = 10; g.stroke(); circ(0, -60, 10); ol('#e8c34a', 3); g.restore(); }
function bedT(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-420, -420, 50, 420, 8); ol('#4a2a1a', 6); rr(370, -280, 50, 280, 8); ol('#4a2a1a', 6); rr(-390, -170, 790, 80, 10); ol('#6a4024', 6); rr(-380, -220, 770, 60, 20); ol('#f4efe2', 6); ell(-300, -228, 72, 32); ol('#fbf7ea', 5); g.restore(); }
function blanket(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-210, -230); g.quadraticCurveTo(80, -320, 390, -240); g.lineTo(390, -170); g.lineTo(-210, -170); g.closePath(); ol('#3a5a8a', 6); for (let i = 0; i < 4; i++) line([[-150 + i * 140, -260 + (i % 2) * 14], [-150 + i * 140, -175]], 4, '#2a4070'); g.restore(); }
function candle(x, y, s, t, lit = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-24, -140, 48, 140, 6); ol('#f4efe2', 5); ell(0, 0, 60, 14); ol('#c8a04a', 5);
  if (lit > 0) { g.globalAlpha = lit; const f = Math.sin(t * 13) * 5; g.beginPath(); g.moveTo(-14, -150); g.quadraticCurveTo(f, -230, 0, -240); g.quadraticCurveTo(f + 16, -190, 14, -150); g.closePath(); ol('#ffb43a', 4); g.globalAlpha = 1; }
  else { for (let k = 0; k < 3; k++) { const ph = (t * 0.4 + k / 3) % 1; g.globalAlpha = 0.5 * (1 - ph); circ(Math.sin(ph * 6) * 20, -160 - ph * 200, 12 + ph * 30); ol('#9a9aa0', 0); g.globalAlpha = 1; } } g.restore(); }
function topHat(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-60, -150, 120, 140, 8); ol('#1e1e24', 6); rr(-100, -20, 200, 24, 10); ol('#1e1e24', 6); rr(-60, -50, 120, 22, 2); ol('#5a2a2a', 0); g.restore(); }
function chair(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-90, -440, 24, 440, 6); ol('#6a4024', 5); rr(-90, -220, 200, 30, 6); ol('#7a5030', 5); rr(86, -190, 24, 190, 6); ol('#6a4024', 5); g.restore(); }
function calendar(x, y, s, day, flip = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -260, 400, 520, 16); ol('#fbf7ea', 8); rr(-200, -260, 400, 110, 16); ol('#c4162a', 8); txt('JULIO 1850', 0, -205, 48, '#fff', 0); txt(String(day), 0, 60, 230, '#2a2a30', 0);
  if (flip > 0) { g.save(); g.translate(0, -150); g.scale(1, 1 - flip); rr(-200, 0, 400, 410, 6); ol('#fbf7ea', 6); txt(String(day - 1), 0, 210, 230, '#2a2a30', 0); g.restore(); } g.restore(); }
function tube(x, y, s, col, t, i) { g.save(); g.translate(x, y); g.scale(s, s); rr(-22, -200, 44, 200, 22); ol('rgba(230,240,250,0.6)', 5); rr(-18, -90 - 10 * Math.sin(t * 3 + i), 36, 86 + 10 * Math.sin(t * 3 + i), 18); ol(col, 0); g.restore(); }
// ---------- sets ----------
function summerSky(t, o = {}) { sky(o.top || '#5aa8e8', o.bot || '#fff0c0'); L(0.03, () => sun(o.sx ?? 300, o.sy ?? -500, 120, t, o.hot ?? 1)); L(0.1, () => clouds(t, -900, 3, 0.9, '#fbfbfb')); }
function grass(col = '#8ab04a', col2 = '#7aa03a') { L(1, () => { g.fillStyle = col; g.fillRect(-8000, 1000, 16000, 3000); line([[-8000, 1000], [8000, 1000]], 6); for (let i = 0; i < 50; i++) { ell(-7000 + i * 290, 1100 + R(i) * 500, 40, 8); ol(col2, 0); } }); }
function whiteHouse(t, o = {}) { summerSky(t, o); L(0.3, () => { for (let i = 0; i < 9; i++) tree(-2600 + i * 650, 1000, 1.1, i, t); });
  L(0.7, () => { rr(-900, 380, 1800, 620, 6); ol('#f4f4ee', 7); rr(-940, 340, 1880, 60, 6); ol('#e6e6de', 6); poly([[-300, 340], [0, 160], [300, 340]]); ol('#f4f4ee', 7);
    for (let i = 0; i < 6; i++) { rr(-260 + i * 100, 400, 40, 600, 10); ol('#fbfbf6', 5); } for (const sx of [-1, 1]) for (let r = 0; r < 2; r++) for (let k = 0; k < 3; k++) { rr(sx * (420 + k * 150) - 40, 460 + r * 230, 80, 130, 6); ol('#7a9ac8', 5); }
    flagUS(0, 160, 0.8, t); }); grass(); }
function camp(t) { summerSky(t, { top: '#e8a060', bot: '#f8dca0', sx: -300 }); L(0.3, () => { g.fillStyle = '#d8a868'; g.beginPath(); g.moveTo(-5000, 950); for (let k = -5000; k <= 5000; k += 600) g.quadraticCurveTo(k + 300, 650 + R(k * 0.01) * 200, k + 600, 950); g.lineTo(5000, 3000); g.lineTo(-5000, 3000); g.closePath(); ol(g.fillStyle, 5); });
  L(0.7, () => { for (let i = 0; i < 5; i++) { const x = -2000 + i * 900; poly([[x - 220, 1000], [x, 700], [x + 220, 1000]]); ol('#ece0c0', 6); poly([[x - 50, 1000], [x, 860], [x + 50, 1000]]); ol('#3a2a22', 4); } flagUS(700, 1000, 1.1, t); });
  L(1, () => { g.fillStyle = '#ecc890'; g.fillRect(-6000, 1000, 12000, 3000); line([[-6000, 1000], [6000, 1000]], 6); }); }
function hall(t, o = {}) { g.fillStyle = '#2a1c18'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = o.wall || '#e8dcc0'; g.fillRect(-3000, -2000, 6000, 3000); for (let i = -4; i <= 4; i++) { line([[i * 420, -2000], [i * 420, 1000]], 4, 'rgba(160,130,90,0.35)'); }
    rr(-600, -500, 260, 360, 10); ol('#6a4024', 7); rr(-585, -485, 230, 330, 6); ol(o.night ? '#1a2440' : '#9cc8f0', 0); line([[-470, -485], [-470, -155]], 5); rr(350, -480, 300, 220, 8); ol('#c8a04a', 8); rr(370, -460, 260, 180, 4); ol('#5a7a5a', 0); });
  L(1, () => { g.fillStyle = '#6a4632'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); g.fillStyle = '#8a2a2a'; ell(0, 1150, 700, 110); g.fill(); }); }
function bedroom(t, o = {}) { hall(t, { wall: o.dark ? '#5a5a72' : '#d8d0e0', night: true }); }
function mall(t, o = {}) { summerSky(t, { hot: 1.2 }); L(0.25, () => { for (let i = 0; i < 6; i++) tree(-2200 + i * 800, 1000, 1, i + 3, t); });
  L(0.6, () => { obelisk(0, 1000, 0.7); bunting(-1400, -200, 420, t); bunting(200, 1400, 420, t); flagUS(-1300, 1000, 1.2, t); flagUS(1150, 1000, 1.2, t); }); grass('#9ab85a', '#8aa84a'); }
function lab(t) { g.fillStyle = '#1a2230'; g.fillRect(0, 0, W, H); L(0.6, () => { g.fillStyle = '#dfe8ee'; g.fillRect(-3000, -2000, 6000, 3000); for (let i = 0; i < 3; i++) { rr(-1100 + i * 800, -500, 500, 300, 8); ol('#c8d4dc', 5); } });
  L(1, () => { g.fillStyle = '#5a6a7a'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); rr(-600, 760, 1200, 40, 8); ol('#8a9aaa', 6); rr(-560, 800, 30, 200, 6); ol('#5a6a7a', 5); rr(530, 800, 30, 200, 6); ol('#5a6a7a', 5); }); }
function cemetery(t) { sky('#7a88a8', '#e8d8c8'); L(0.1, () => clouds(t, -800, 4, 1, '#eef0f4')); L(0.3, () => { for (let i = 0; i < 6; i++) tree(-2200 + i * 820, 1000, 1, i + 7, t); });
  L(0.7, () => { for (let i = 0; i < 6; i++) { const x = -1700 + i * 680; if (Math.abs(x) < 400) continue; rr(x - 60, 840, 120, 160, 50); ol('#b8b8c0', 6); }
    rr(-300, 520, 600, 480, 10); ol('#e8e4da', 7); poly([[-340, 520], [0, 380], [340, 520]]); ol('#dcd8ce', 7); rr(-90, 700, 180, 300, 8); ol('#4a4a52', 6); txt('Z. TAYLOR', 0, 610, 46, '#5a5a62', 0); }); grass('#7a9a5a', '#6a8a4a'); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #64', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { screen(() => { g.globalAlpha = a; rr(170, y - 60, 740, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, 64, '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
// ---------- shots ----------
// P0 hook: the general with medals… pushes in on a bowl of cherries
sh(0, 0, (t, u, lt) => { camPath([-60, 720, 1.1], [60, 780, 1.3], u); hall(t); L(1, () => { table(250, 1000, 0.6); bowl(250, 820, 1.1, 1, t);
    person(-220, 1000, 700, TAYG, pose('proud', t), { expr: 'smug', look: 1 }, t); }); shakeAt(t, 0.05, 20);
  popText('GANÓ TODAS SUS BATALLAS…', 430, lt, 0, '#fff', 64); if (u > 0.45) popText('…Y LO VENCIERON UNAS CEREZAS', 560, lt, dur(0) * 0.45, '#ff4a5a', 60); tag(); }, 1);
// P1 1849: White House, crowd cheers the new president
sh(1, 0, (t, u, lt) => { camPath([0, 520, 0.6], [0, 600, 0.72], u); whiteHouse(t); L(1, () => { person(0, 1000, 560, TAY, pose('proud', t), { expr: 'happy' }, t);
    crowdRow(t, -900, 1250, 6, 480, 360, { cast: CROWDC, pose: () => 'clap', expr: () => 'laugh', noflip: true }); });
  bigText('EE.UU. 1849', 330, seg(lt, 0.05, 0.3), '#fff', 110); nameCard('ZACHARY TAYLOR', seg(lt, dur(1) * 0.4, dur(1) * 0.55), 1600); });
// P2a general in the camp with his troops; P2b nickname
sh(2, 0, (t, u, lt) => { const x = lerp(-500, 100, u); camTo(x + 150, 680, 0.85); camp(t); L(1, () => { person(x + 250, 1000, 640, TAYG, pose('walk', t), { expr: 'determined' }, t);
    for (let i = 0; i < 4; i++) person(x - 50 - i * 190, 1000, 540, ARMY[i], pose('walk', t + i * 0.25), { expr: 'neutral' }, t); }); popText('GENERAL FAMOSO', 400, lt, 0.1, '#fff', 100); });
sh(2, 0.5, (t, u, lt) => { camPath([0, 700, 1.0], [0, 720, 1.1], u); camp(t); L(1, () => { person(0, 1000, 660, TAYG, pose('no', t), { expr: 'smug', look: 1 }, t);
    crowdRow(t, -560, 1000, 2, 520, 1120, { cast: ARMY, off: 2, pose: () => 'clap', expr: () => 'laugh', noflip: true }); });
  popText('"VIEJO DURO', 380, lt, 0.1, '#ffd23f', 96); popText('Y LISTO"', 500, lt, 0.4, '#ffd23f', 96); });
// P3 never voted: ballot box, he walks past shrugging
sh(3, 0, (t, u, lt) => { camPath([0, 720, 1.1], [0, 740, 1.22], u); hall(t, { wall: '#d8e0e8' }); L(1, () => { ballotBox(250, 1000, 1.1, t, seg(lt, 0.3, 1.0));
    person(lerp(-500, -150, easeOut(seg(lt, 0, 0.8))), 1000, 680, TAY, pose(lt > 0.8 ? 'no' : 'walk', t), { expr: 'smug', look: -1 }, t);
    person(560, 1000, 560, CIT(1), pose('shock', t), { expr: 'shock' }, t, true); });
  popText('NUNCA VOTÓ', 400, lt, 0.1, '#fff', 110); if (lt > dur(3) * 0.55) popText('NI POR ÉL', 1600, lt, dur(3) * 0.55, '#ffd23f', 100); });
// P4 4 July 1850: the sun burns, thermometer rises
sh(4, 0, (t, u, lt) => { camPath([200, 300, 0.75], [100, 640, 0.8], u); mall(t); L(1, () => { thermo(-300, 980, 1.1, 0.3 + 0.65 * ease(seg(lt, 0.3, 2.2))); crowdRow(t, -100, 1000, 3, 500, 300, { cast: CROWDC, off: 3, pose: () => 'cover', expr: () => 'worried', noflip: true }); });
  heat(t); bigText('4 DE JULIO, 1850', 380, seg(lt, 0.05, 0.3), '#fff', 96); popText('CALOR', 1600, lt, dur(4) * 0.5, '#ff7a3a', 130); }, 1);
// P5 the first stone of the monument is lowered; crowd applauds
sh(5, 0, (t, u, lt) => { camPath([0, 560, 0.62], [0, 640, 0.76], u); mall(t); L(1, () => { stoneBlock(0, 1000, 0.9, ease(seg(lt, 0.2, dur(5) * 0.7)));
    crowdRow(t, -900, 1250, 6, 470, 360, { cast: CROWDC, pose: () => 'clap', expr: () => 'happy', noflip: true }); });
  shakeAt(t, st(5) + dur(5) * 0.72, 16); popText('PRIMERA PIEDRA', 400, lt, 0.1, '#fff', 100); popText('MONUMENTO A WASHINGTON', 1640, lt, 0.5, '#ffd23f', 62); heat(t, 0.6); });
// P6a speaker talks forever; P6b Taylor sweating under the top hat, fanning
sh(6, 0, (t, u, lt) => { camPath([150, 620, 0.82], [150, 640, 0.92], u); mall(t); L(1, () => { podium(380, 1000, 1.0); person(380, 780, 560, CIT(2), pose('point', t, { armR: -1.8 + Math.sin(t * 3) * 0.4 }), { expr: 'happy', talk: true, look: -1 }, t, true);
    person(-200, 1000, 640, TAY, pose('stand', t), { expr: 'worried', sweat: true }, t); }); heat(t);
  for (let i = 0; i < 3; i++) { const k = back(seg(lt, 0.3 + i * 0.35, 0.55 + i * 0.35)); if (k > 0) screen(() => { g.save(); g.translate(720 - i * 60, 330 + i * 110); g.scale(k, k); txt('BLA BLA', 0, 0, 60, '#fff', 10); g.restore(); }); }
  popText('HORAS AL SOL', 1600, lt, 0.2, '#ff7a3a', 100); });
sh(6, 0.55, (t, u, lt) => { camPath([0, 640, 1.05], [0, 640, 1.18], u); mall(t); L(1, () => { person(0, 1000, 680, TAY, pose('stand', t, { armR: -1.9, elbR: 1.2 }), { expr: 'worried', sweat: true, hold: (hR) => fan(hR, t) }, t); }); heat(t, 1.4); tint('255,150,60', 0.12);
  popText('SOMBRERO DE COPA', 1560, lt, 0.1, '#fff', 84); });
// P7 he walks into the White House hot and thirsty
sh(7, 0, (t, u, lt) => { const x = lerp(-700, 0, easeOut(u)); camTo(x * 0.6, 600, 0.68); whiteHouse(t, { hot: 1.3 }); L(1, () => { person(x, 1000, 560, TAY, pose(u < 0.9 ? 'walk' : 'cover', t), { expr: 'worried', sweat: true }, t); }); heat(t, 0.8);
  popText('MUCHA SED', 420, lt, dur(7) * 0.4, '#7fd0ff', 110); });
// P8 servant brings iced milk on a tray
sh(8, 0, (t, u, lt) => { camPath([0, 740, 1.1], [80, 760, 1.25], u); hall(t); const k = ease(seg(lt, 0, 1.2)); L(1, () => { table(0, 1000, 0.7);
    person(-300, 1000, 620, TAY, pose('sit', t), { expr: k > 0.9 ? 'happy' : 'worried', look: 1, sweat: k < 0.9 }, t);
    person(lerp(800, 280, k), 1000, 600, SERV, pose(k < 1 ? 'walk' : 'stand', t, { armR: -1.6, elbR: 1.2 }), { expr: 'neutral', hold: (hR) => tray(hR, t) }, t, true); });
  popText('LECHE HELADA', 400, lt, dur(8) * 0.45, '#e8f4ff', 110); });
// P9 the table: bowl of cherries, raw fruit, cucumbers pop in one by one
sh(9, 0, (t, u, lt) => { camPath([0, 760, 1.2], [0, 780, 1.35], u); hall(t); L(1, () => { table(0, 1000, 0.9); const a = back(seg(lt, 0.1, 0.4)), b = back(seg(lt, dur(9) * 0.45, dur(9) * 0.45 + 0.3)), c = back(seg(lt, dur(9) * 0.7, dur(9) * 0.7 + 0.3));
    if (a > 0) bowl(-200, 730, 1.2 * a, 1, t); if (b > 0) { g.save(); g.translate(120, 720); g.scale(b, b); circ(0, -40, 40); ol('#f0a040', 5); circ(70, -36, 36); ol('#e86a3a', 5); g.restore(); } if (c > 0) { cucumber(320, 700, 1.1 * c, -0.2); cucumber(300, 670, 1.0 * c, 0.3); } milk(-430, 730, 0.8, 0.8); });
  popText('CEREZAS', 400, lt, 0.1, '#ff4a5a', 110); popText('+ FRUTA CRUDA + PEPINOS', 1580, lt, dur(9) * 0.5, '#9ad07a', 70); });
// P10 he eats it all: hand to mouth, bowl empties
sh(10, 0, (t, u, lt) => { camPath([0, 760, 1.25], [0, 770, 1.4], u); hall(t); L(1, () => { table(0, 1000, 0.75); person(0, 1000, 680, TAY, pose('sit', t, { armR: -1.5 + Math.sin(t * 9) * 0.6, elbR: 1.8 }), { expr: 'happy', talk: true }, t);
    bowl(-250, 775, 0.9, 1 - u * 0.9, t); plateE(250, 775, 1.0, 1 - u); milk(380, 775, 0.6, 1 - u * 0.9); }); speedLines(t, 'v', 0.3);
  popText('SE LO COME TODO', 400, lt, 0.05, '#fff', 96); }, 1);
// P11 that night: cramps in bed, the frame shakes
sh(11, 0, (t, u, lt) => { camPath([0, 760, 1.15], [0, 790, 1.35], u, easeIn); bedroom(t, { dark: true }); handheld(t, 9); L(1, () => { bedT(0, 1000, 0.95);
    person(-180, 1000 - 200 * 0.95, 520, TAYN, pose('sit', t, { armL: 0.5, armR: -0.5, elbL: -2.0, elbR: 2.0, lean: 0.15 * Math.sin(t * 9) }), { expr: 'worried', sweat: true }, t); blanket(0, 1000, 0.95); candle(400, 700, 0.8, t); });
  tint('80,90,140', 0.18); popText('ESA NOCHE…', 400, lt, 0.05, '#fff', 96); popText('¡RETORCIJONES!', 1580, lt, dur(11) * 0.4, '#ff6a5a', 96); shakeAt(t, st(11) + dur(11) * 0.4, 22); }, 1);
// P12 doctors gather round the bed
sh(12, 0, (t, u, lt) => { camPath([0, 720, 0.95], [0, 740, 1.05], u); bedroom(t); L(1, () => { bedT(0, 1000, 0.85); person(-160, 1000 - 200 * 0.85, 440, TAYN, pose('sit', t), { expr: 'worried' }, t); blanket(0, 1000, 0.85);
    for (let i = 0; i < 3; i++) { const x = lerp(-900 + i * 200, -520 + i * 470, easeOut(seg(lt, 0, 1.0))); person(x, 1150, 560, DOC(i), pose(['think', 'point', 'stand'][i], t + i * 0.4), { expr: 'worried', talk: i === 1 }, t, i === 2); } bag(-600, 1150, 0.8); });
  popText('LOS MÉDICOS', 400, lt, 0.1, '#fff', 100); });
// P13 the remedies: bottles pop up with labels
sh(13, 0, (t, u, lt) => { camPath([0, 760, 1.1], [0, 760, 1.25], u); bedroom(t); L(1, () => { table(0, 1000, 0.7); const k1 = back(seg(lt, 0.1, 0.4)), k2 = back(seg(lt, 0.6, 0.9));
    if (k1 > 0) bottle(-150, 790, 1.2 * k1, 'CALOMEL', '#6a8aa8'); if (k2 > 0) bottle(150, 790, 1.2 * k2, 'OPIO', '#8a5a3a'); });
  popText('REMEDIOS DE 1850', 400, lt, 0.1, '#fff', 90); popText('¡DARÍAN MIEDO!', 1580, lt, dur(13) * 0.5, '#ff6a5a', 96); });
// P14 calendar flips to 9 July; candle goes out; top hat on an empty chair (death not shown)
sh(14, 0, (t, u, lt) => { camPath([0, 600, 0.9], [0, 600, 1.0], u); hall(t, { wall: '#c8c0d0', night: true }); const fl = seg(lt, 0.1, 1.6) * 5; const day = Math.min(9, 5 + Math.floor(fl)); L(1, () => { calendar(-200, 560, 1.0, day, fl % 1);
    chair(260, 1000, 1.1); topHat(275, 760, 1.0); candle(-450, 1000, 1.2, t, lt < dur(14) * 0.6 ? 1 : 0); });
  if (lt > dur(14) * 0.6) { tint('20,20,40', 0.3 * seg(lt, dur(14) * 0.6, dur(14) * 0.8)); popText('9 DE JULIO', 1580, lt, dur(14) * 0.6, '#fff', 110); } });
// P15 White House flag lowered to half-mast; "16 meses"
sh(15, 0, (t, u, lt) => { camPath([0, 360, 0.9], [0, 420, 0.9], u); sky('#8a98b8', '#e0d8d0'); L(0.1, () => clouds(t, -800, 4, 1, '#e8eaf0')); const k = ease(seg(lt, 0.1, 1.5));
  L(1, () => { rr(-8, 0, 16, 1000, 4); ol('#8a8a8a', 4); g.save(); g.translate(0, 420 * k); flagUS(0, 420, 1.2, t); g.restore(); rr(-600, 1000, 1200, 600, 6); ol('#f4f4ee', 7); });
  popText('SOLO 16 MESES', 1560, lt, 0.3, '#ffd23f', 100); popText('DE PRESIDENTE', 1680, lt, 0.5, '#fff', 80); });
// P16 1991: the tomb, scientists test for poison
sh(16, 0, (t, u, lt) => { camPath([0, 600, 0.7], [0, 640, 0.82], u); cemetery(t); L(1, () => { for (let i = 0; i < 3; i++) person(-420 + i * 420, 1150, 540, SCI(i), pose(['point', 'think', 'write'][i], t + i * 0.3), { expr: ['determined', 'worried', 'neutral'][i], look: i === 2 ? -1 : 1 }, t, i === 2); });
  bigText('1991', 360, seg(lt, 0.05, 0.3), '#fff', 140); popText('¿VENENO?', 1600, lt, dur(16) * 0.5, '#9ad07a', 120); });
// P17a lab: test tubes, result NADA; P17b icons sun + cherries + milk
sh(17, 0, (t, u, lt) => { camPath([0, 640, 0.85], [0, 660, 0.95], u); lab(t); L(1, () => { for (let i = 0; i < 5; i++) tube(-300 + i * 150, 760, 1.0, ['#8ad0f0', '#f0d08a', '#b0e08a', '#f0a0a0', '#c0b0f0'][i], t, i);
    person(-480, 1000, 600, SCI(0), pose('no', t), { expr: 'smug', look: 1 }, t); person(480, 1000, 600, SCI(1), pose('shock', t), { expr: 'shock', look: -1 }, t, true); });
  popText('NADA', 400, lt, 0.1, '#7fe07f', 140); });
sh(17, 0.42, (t, u, lt) => { camPath([0, 640, 0.9], [0, 650, 1.0], u); hall(t); L(1, () => { const k1 = back(seg(lt, 0.05, 0.3)), k2 = back(seg(lt, 0.5, 0.75)), k3 = back(seg(lt, 1.0, 1.25));
    if (k1 > 0) { g.save(); g.translate(-330, 640); g.scale(k1, k1); sun(0, 0, 90, t); g.restore(); } if (k2 > 0) bowl(0, 720, 1.2 * k2, 1, t); if (k3 > 0) milk(330, 720, 1.1 * k3, 1); });
  popText('CALOR + FRUTA + LECHE', 1560, lt, 0.3, '#ffd23f', 76); });
// P18a four wars: general triumphant; P18b a picnic blanket with cherries
sh(18, 0, (t, u, lt) => { camPath([0, 600, 0.72], [0, 620, 0.82], u); camp(t); L(1, () => { person(0, 1000, 680, TAYG, pose('proud', t), { expr: 'happy' }, t); crowdRow(t, -620, 1300, 4, 520, 410, { cast: ARMY, pose: () => 'clap', expr: () => 'laugh', noflip: true }); });
  popText('SOBREVIVIÓ A 4 GUERRAS', 400, lt, 0.1, '#7fe07f', 76); });
sh(18, 0.5, (t, u, lt) => { camPath([0, 920, 1.45], [0, 940, 1.7], u); summerSky(t); grass(); L(1, () => { ell(0, 1060, 520, 90); ol('#c4162a', 6); for (let i = -2; i <= 2; i++) line([[i * 180, 980], [i * 180 + 60, 1140]], 5, '#f4f6fa');
    bowl(-120, 1050, 1.3, 1, t); milk(200, 1050, 1.0, 1); }); shakeAt(t, st(18) + dur(18) * 0.5 + 0.4, 18);
  popText('…PERO NO A UN DÍA DE CAMPO', 400, lt, 0.3, '#ff4a5a', 66); }, 1);
// P19 question: Taylor holds up a cherry, looks at us
sh(19, 0, (t, u, lt) => { camPath([0, 760, 1.15], [0, 770, 1.25], u); hall(t); L(1, () => { table(250, 1000, 0.6); bowl(250, 820, 1.0, 1, t);
    person(-160, 1000, 700, TAY, pose('point', t, { armR: -2.2 }), { expr: 'worried', look: Math.sin(t * 2) > 0 ? 1 : -1, hold: (hR) => cherries(hR[0] + 40, hR[1], 0.6, 2, t) }, t); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 400); g.scale(k, k); txt('¿TÚ TE HABRÍAS COMIDO', 0, -60, 70, '#fff', 16); txt('ESAS CEREZAS?', 0, 50, 96, '#ff4a5a', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

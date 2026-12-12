// Átila — banquete de bodas con Ildico, 453: hemorragia nasal mientras dormía borracho (Jordanes/Prisco) (engine4). Death never shown, no blood shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs, 5th century) ----------
const ATT = { skin: '#e0a97f', hair: '#1a1410', hairStyle: 'side', beard: true, mustache: true, hat: 'cap', hatColor: '#7a5a3a', coat: '#6a2a2a', pants: '#4a3a2a', shoes: '#2a1a10', seed: 1 };
const ATTN = Object.assign({}, ATT, { hat: undefined, coat: '#e8e0cc', pants: '#e8e0cc' }); // night tunic
const HUN = (i) => ({ skin: ['#e0a97f', '#c98e62', '#f2c9a0', '#b97f58'][i % 4], hair: ['#141414', '#2b1d14', '#5a3b22'][i % 3], hairStyle: 'side', hat: 'cap', hatColor: ['#7a5a3a', '#5a4a3a', '#8a6a4a'][i % 3],
  coat: ['#3a5a3a', '#6a4a2a', '#4a3a5a', '#7a3a2a'][i % 4], pants: '#3a2a1a', shoes: '#2a1a10', mustache: i % 2 === 0, seed: 10 + i });
const HUNS = [0, 1, 2, 3, 4, 5, 6, 7].map(HUN);
const ROM = (i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#c98e62'][i % 4], hair: ['#5a3b22', '#2b1d14', '#7a5a3a'][i % 3], hairStyle: 'side', hat: 'cap', hatColor: '#b8964a',
  coat: ['#a83232', '#9a3a2a', '#b04030'][i % 3], pants: '#4a3a2a', shoes: '#2a1a10', seed: 30 + i });
const ROMS = [0, 1, 2, 3, 4, 5].map(ROM);
const EMP = { skin: '#f2c9a0', hair: '#5a3b22', hairStyle: 'curly', coat: '#6a2a7a', pants: '#e8c34a', shoes: '#3a2a1a', seed: 40 };
const POPE = { skin: '#f5d2b3', hair: '#ccc', hairStyle: 'bald', beard: true, coat: '#f4f1e8', pants: '#f4f1e8', shoes: '#c8a04a', seed: 41 };
const ILD = { skin: '#f5d2b3', hair: '#e0b860', hairStyle: 'bun', coat: '#f4f1e8', pants: '#f4f1e8', shoes: '#c8a04a', seed: 42 };
const GUARD = (i) => ({ skin: ['#c98e62', '#e0a97f', '#f2c9a0'][i % 3], hair: '#141414', hairStyle: 'side', hat: 'cap', hatColor: '#5a5a62', coat: ['#3a4a5a', '#4a3a2a', '#3a5a3a'][i % 3], pants: '#2a2a2a', shoes: '#1a1a1a', mustache: true, seed: 50 + i });
const MUS = (i) => ({ skin: ['#f2c9a0', '#b97f58'][i % 2], hair: ['#7a5a3a', '#141414'][i % 2], hairStyle: ['curly', 'side'][i % 2], coat: ['#2f7a6a', '#c0832a'][i % 2], pants: '#3a2a1a', shoes: '#2a1a10', seed: 60 + i });
const HEAD = (y, h) => y - h * 0.7545;
// ---------- props ----------
function crownP(x, y, h, col = '#e8c34a') { const r = h * 0.17; g.save(); g.translate(x, y - r * 0.75); poly([[-r * 0.8, 0], [-r * 0.9, -r * 0.9], [-r * 0.45, -r * 0.5], [0, -r * 1.1], [r * 0.45, -r * 0.5], [r * 0.9, -r * 0.9], [r * 0.8, 0]]); ol(col, 5); circ(0, -r * 0.35, r * 0.12); ol('#c0392b', 3); g.restore(); }
function crown(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-80, 0], [-90, -90], [-45, -50], [0, -110], [45, -50], [90, -90], [80, 0]]); ol('#e8c34a', 6); circ(0, -30, 14); ol('#c0392b', 4); g.restore(); }
function mitre(x, y, h) { const r = h * 0.17; g.save(); g.translate(x, y - r * 0.6); poly([[-r * 0.75, 0], [-r * 0.6, -r * 1.4], [0, -r * 1.9], [r * 0.6, -r * 1.4], [r * 0.75, 0]]); ol('#f4f1e8', 5); line([[0, -r * 0.1], [0, -r * 1.7]], 5, '#e8c34a'); g.restore(); }
function horse(x, y, s, t, o = {}) {
  const run = o.run || 0, col = o.col || '#6a4a2e', dark = o.dark || '#4a3020', dir = o.dir || 1;
  g.save(); g.translate(x, y); g.scale(s * dir, s);
  const bob = run ? Math.abs(Math.sin(t * 9)) * 18 * run : Math.sin(t * 2) * 2; g.translate(0, -bob);
  [[-105, 0], [-75, 1.7], [85, 0.9], [115, 2.6]].forEach(([lx, ph]) => { const a = run ? Math.sin(t * 18 + ph) * 0.55 * run : Math.sin(t * 1.2 + ph) * 0.03; g.save(); g.translate(lx, -175); g.rotate(a); rr(-13, 0, 26, 95, 12); ol(dark, 6); g.translate(0, 90); g.rotate(run ? Math.max(0, Math.sin(t * 18 + ph + 1)) * 0.8 * run : 0); rr(-11, 0, 22, 90, 10); ol(dark, 6); rr(-14, 80, 28, 18, 6); ol('#2a1d12', 5); g.restore(); });
  g.save(); g.translate(-150, -230); g.rotate(-0.6 + Math.sin(t * 6) * 0.15 * (1 + run * 2)); poly([[0, 0], [-30, 40], [-24, 120], [8, 50]]); ol('#1a120c', 5); g.restore();
  ell(0, -215, 160, 72); ol(col, 7); rr(-70, -290, 120, 40, 12); ol(o.cloth || '#8a2a2a', 5);
  const na = run ? -0.25 + Math.sin(t * 9) * 0.06 : 0; g.save(); g.translate(115, -245); g.rotate(na);
  poly([[-30, 20], [40, 30], [95, -120], [45, -150]]); ol(col, 7); poly([[-25, 0], [45, -150], [25, -160], [-45, 5]]); ol('#1a120c', 5);
  g.save(); g.translate(80, -150); g.rotate(0.55); ell(40, 0, 70, 34); ol(col, 7); circ(95, 6, 6); ol(OUT, 0); g.restore();
  circ(78, -162, 8); ol('#fff', 3); circ(80, -162, 4); ol(OUT, 0); poly([[50, -170], [62, -215], [72, -168]]); ol(col, 5); g.restore();
  if (o.rider) o.rider(); g.restore(); }
function rider(d, P, t, ex = 'determined', o = {}) { person(-10, -150, 330, d, P, { expr: ex, look: 0.5, shadow: false, talk: o.talk }, t); if (o.crown) crownP(-10, HEAD(-150, 330), 330); }
const RIDE = (t, ex = {}) => pose('sit', t, Object.assign({ armR: -1.2, elbR: 1.0 }, ex));
function chest(x, y, s, open = 1, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-150, -150, 300, 150, 10); ol('#7a4a22', 7); line([[-150, -80], [150, -80]], 6, '#c8a04a');
  if (open > 0) { for (let i = 0; i < 9; i++) { circ(-100 + (i % 5) * 50 + (i > 4 ? 25 : 0), -160 - (i > 4 ? 40 : 0) - Math.sin(t * 3 + i) * 3, 26); ol('#f2c23a', 5); } g.save(); g.translate(0, -150); g.rotate(-1.2 * open); rr(-150, -60, 300, 60, 10); ol('#8a5a2a', 7); g.restore(); }
  else { rr(-150, -200, 300, 60, 10); ol('#8a5a2a', 7); } g.restore(); }
function coins(x, y, s, n, t) { for (let i = 0; i < n; i++) { const a = R(i) * 6.28; circ(x + Math.cos(a) * R(i + 1) * 160 * s, y - Math.abs(Math.sin(a)) * R(i + 2) * 70 * s, 22 * s); ol('#f2c23a', 4); } }
function banner(x, y, s, t, col = '#7a2a2a') { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -520]], 10, '#5a3a22'); g.beginPath(); g.moveTo(0, -510); for (let k = 0; k <= 6; k++) g.lineTo(k * 30, -510 + Math.sin(t * 6 - k) * 10 * k / 6); for (let k = 6; k >= 0; k--) g.lineTo(k * 30, -400 + Math.sin(t * 6 - k) * 10 * k / 6); g.closePath(); ol(col, 5); g.restore(); }
function goblet(x, y, s, lvl = 1, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-40, -130], [40, -130], [20, -60], [-20, -60]]); ol('#c8a04a', 5); if (lvl > 0) { poly([[-36, -126 + (1 - lvl) * 50], [36, -126 + (1 - lvl) * 50], [20 + 2, -64], [-20 - 2, -64]]); ol('#7a1a3a', 0); } rr(-6, -60, 12, 50, 3); ol('#c8a04a', 4); ell(0, -8, 36, 10); ol('#c8a04a', 4); g.restore(); }
function jug(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-30, -170); g.quadraticCurveTo(-90, -80, -60, 0); g.lineTo(60, 0); g.quadraticCurveTo(90, -80, 30, -170); g.closePath(); ol('#b8643a', 6); g.beginPath(); g.arc(70, -100, 40, -1.2, 1.2); g.strokeStyle = OUT; g.lineWidth = 10; g.stroke(); g.restore(); }
function roast(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 130, 26); ol('#e8e0cc', 5); ell(0, -40, 90, 50); ol('#a8582a', 6); line([[70, -60], [140, -110]], 14, '#f4efe2'); g.restore(); }
function longTable(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-900, -300, 1800, 40, 8); ol('#7a4a22', 6); rr(-880, -260, 30, 260, 6); ol('#5a3a1a', 5); rr(850, -260, 30, 260, 6); ol('#5a3a1a', 5); g.restore(); }
function bed(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-420, -420, 50, 420, 8); ol('#5a3a22', 6); rr(370, -300, 50, 300, 8); ol('#5a3a22', 6); rr(-400, -200, 800, 90, 10); ol('#6a4a2a', 6);
  rr(-380, -250, 760, 60, 20); ol('#efe8d6', 6); ell(-300, -255, 70, 34); ol('#f4efe2', 5); g.restore(); }
function fur(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-200, -250); g.quadraticCurveTo(80, -330, 380, -260); g.lineTo(380, -190); g.lineTo(-200, -190); g.closePath(); ol('#8a6a4a', 6); for (let i = 0; i < 6; i++) line([[-160 + i * 90, -270 + (i % 2) * 10], [-140 + i * 90, -200]], 4, '#6a4a2a'); g.restore(); }
function candle(x, y, s, t, lit = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-24, -140, 48, 140, 6); ol('#f4efe2', 5); ell(0, 0, 60, 14); ol('#c8a04a', 5);
  if (lit > 0) { g.globalAlpha = lit; const f = Math.sin(t * 13) * 5; g.beginPath(); g.moveTo(-14, -150); g.quadraticCurveTo(f, -230, 0, -240); g.quadraticCurveTo(f + 16, -190, 14, -150); g.closePath(); ol('#ffb43a', 4); g.globalAlpha = 1; }
  else { for (let k = 0; k < 3; k++) { const ph = (t * 0.4 + k / 3) % 1; g.globalAlpha = 0.5 * (1 - ph); circ(Math.sin(ph * 6) * 20, -160 - ph * 200, 12 + ph * 30); ol('#9a9aa0', 0); g.globalAlpha = 1; } } g.restore(); }
function coffin(x, y, s, col, label) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-90, 0], [-120, -330], [-70, -440], [70, -440], [120, -330], [90, 0]]); ol(col, 7); line([[0, -400], [0, -60]], 5, 'rgba(0,0,0,0.25)'); line([[-60, -300], [60, -300]], 5, 'rgba(0,0,0,0.25)'); txt(label, 0, 60, 52, '#fff', 10); g.restore(); }
function shovel(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); line([[0, 0], [0, -260]], 10, '#7a5a3a'); poly([[-40, 0], [40, 0], [30, 80], [-30, 80]]); ol('#8a8a92', 5); g.restore(); }
function door(x, y, s, open = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -560, 400, 560, 10); ol('#2a1a10', 7); g.save(); g.translate(-190, 0); g.scale(Math.max(0.05, 1 - open), 1); rr(0, -550, 380, 550, 6); ol('#8a5a2a', 6); for (let i = 1; i < 4; i++) line([[i * 95, -540], [i * 95, -10]], 4, '#6a4020'); circ(330, -280, 14); ol('#c8a04a', 4); g.restore(); g.restore(); }
function mapEU(t, k) { g.fillStyle = '#7ab0d0'; g.fillRect(-1500, -1500, 3000, 3000); g.fillStyle = '#e8d8a8';
  poly([[-700, -300], [-200, -500], [400, -560], [800, -400], [900, 100], [500, 300], [300, 700], [150, 400], [-100, 300], [-300, 500], [-600, 300], [-800, 0]]); ol('#e8d8a8', 6);
  poly([[-100, 300], [60, 360], [200, 760], [120, 800], [20, 520]]); ol('#e8d8a8', 6);
  txt('GALIA', -480, 0, 52, '#6a4a2a', 0); txt('ITALIA', 160, 520, 44, '#6a4a2a', 0); txt('ROMA', 140, 640, 34, '#a83232', 0); circ(110, 600, 14); ol('#a83232', 4);
  const p0 = [700, -250], p1 = [-420, 60]; const kk = clamp(k); g.setLineDash([30, 20]); line([p0, [lerp(p0[0], p1[0], kk), lerp(p0[1], p1[1], kk) - Math.sin(kk * Math.PI) * 120]], 14, '#c0392b'); g.setLineDash([]);
  txt('HUNOS', 720, -320, 44, '#c0392b', 0); }
// ---------- sets ----------
function steppe(t, o = {}) { sky(o.top || '#8ab8e0', o.bot || '#f4e0b0'); L(0.1, () => clouds(t, -900, 4, 1)); L(0.3, () => { g.fillStyle = '#a8b878'; g.beginPath(); g.moveTo(-6000, 950); for (let k = -6000; k <= 6000; k += 700) g.quadraticCurveTo(k + 350, 700 + R(k * 0.01) * 180, k + 700, 950); g.lineTo(6000, 3000); g.lineTo(-6000, 3000); g.closePath(); ol('#a8b878', 5); });
  L(1, () => { g.fillStyle = '#b8c27a'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); for (let i = 0; i < 60; i++) { ell(-8000 + i * 280, 1100 + R(i) * 500, 40, 8); ol('#a0ac68', 0); } }); if (o.wind) wind(t, 8, 1, 200, 1600); }
function romeWalls(t, o = {}) { sky(o.top || '#e8906a', o.bot || '#f6c890'); L(0.05, () => { circ(400, -200, 140); ol('#ffd890', 0); }); L(0.1, () => clouds(t, -900, 3, 1));
  L(0.4, () => { for (let i = 0; i < 5; i++) { const x = -1200 + i * 520; rr(x, 200, 360, 600, 4); ol('#e8dcc0', 6); poly([[x - 20, 200], [x + 180, 80], [x + 380, 200]]); ol('#c8603a', 6); for (let c = 0; c < 4; c++) { rr(x + 30 + c * 85, 300, 30, 400, 8); ol('#f4ecd8', 4); } } });
  L(0.7, () => { rr(-2400, 600, 4800, 400, 4); ol('#cbb48a', 7); for (let i = 0; i < 30; i++) { rr(-2400 + i * 170, 540, 90, 70, 2); ol('#cbb48a', 6); } rr(-150, 760, 300, 240, 140); ol('#3a2a1a', 6); });
  L(1, () => { g.fillStyle = '#c8a878'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function hall(t, o = {}) { g.fillStyle = '#2a1c18'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = o.wall || '#b8865a'; g.fillRect(-3000, -2000, 6000, 3000); for (let i = -6; i <= 6; i++) { rr(i * 300 - 20, -2000, 40, 3000, 0); ol('rgba(90,50,30,0.35)', 0); }
    for (const x of [-700, 700]) { rr(x - 130, -400, 260, 360, 10); ol('#6a4024', 7); rr(x - 115, -385, 230, 330, 6); ol(o.night ? '#1a2440' : '#9cc8f0', 0); if (o.night) { circ(x + 40, -300, 40); ol('#f4f1d0', 0); } }
    for (const x of [-1300, 1300]) { g.save(); g.translate(x, -200); for (let k = 0; k < 3; k++) { poly([[-90, k * 120], [90, k * 120], [70, k * 120 + 110], [-70, k * 120 + 110]]); ol(['#7a2a2a', '#c8a04a', '#2f5a3a'][k], 5); } g.restore(); } });
  L(1, () => { g.fillStyle = '#5a3a26'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); g.fillStyle = '#7a2a2a'; ell(0, 1150, 700, 110); g.fill(); }); if (o.night) screen(() => { g.fillStyle = 'rgba(30,30,80,0.28)'; g.fillRect(0, 0, W, H); }); }
function city(t, o = {}) { sky('#d88a5a', '#f2c890'); L(0.1, () => clouds(t, -900, 3, 1));
  L(0.4, () => { for (let i = 0; i < 7; i++) { const x = -1600 + i * 480, h = 300 + R(i) * 300; rr(x, 900 - h, 320, h, 4); ol('#e0cca0', 6); poly([[x - 20, 900 - h], [x + 160, 900 - h - 100], [x + 340, 900 - h]]); ol('#b8583a', 6); for (let c = 0; c < 2; c++) { rr(x + 60 + c * 140, 900 - h + 80, 60, 90, 20); ol('#3a2a22', 4); } } for (let i = 0; i < 4; i++) smoke(-1300 + i * 900, 900 - 380, t + i, 2.2); });
  L(1, () => { g.fillStyle = '#c8a878'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function riverField(t) { sky('#9cc0dc', '#f2e2c4'); L(0.1, () => clouds(t, -900, 4)); L(0.3, () => { for (let i = 0; i < 7; i++) tree(-2400 + i * 760, 800, 0.8, i + 2, t); g.fillStyle = '#5a96b8'; g.fillRect(-4000, 800, 8000, 120); for (let i = 0; i < 14; i++) { const x = ((R(i) * 5000 + t * 60) % 5000) - 2500; line([[x, 850], [x + 80, 840]], 5, 'rgba(255,255,255,0.7)'); } });
  L(1, () => { g.fillStyle = '#9ab870'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function nightRiver(t) { sky('#141c3a', '#3a3a6a'); L(0.03, () => { circ(300, -500, 110); ol('#f4f1d0', 0); for (let i = 0; i < 40; i++) { circ(-1500 + R(i) * 3000, -1200 + R(i + 3) * 1200, 3 + R(i + 5) * 3); g.fillStyle = '#fff'; g.fill(); } });
  L(0.3, () => { for (let i = 0; i < 6; i++) tree(-2200 + i * 820, 820, 0.8, i + 9, t); g.fillStyle = '#2a4a6a'; g.fillRect(-4000, 820, 8000, 120); });
  L(1, () => { g.fillStyle = '#3a4a3a'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); ell(0, 1080, 420, 70); ol('#2a2a22', 5); }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #65', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { screen(() => { g.globalAlpha = a; rr(140, y - 60, 800, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, 58, '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
const SLEEP = (x, y, h, t, ex = 'closed') => { g.save(); g.translate(x, y); g.rotate(-Math.PI / 2); person(0, 0, h, ATTN, pose('stand', t, { armL: 0.1, armR: -0.1 }), { expr: ex, shadow: false, breath: true }, t); g.restore(); };
// ---------- shots ----------
// P0 hook: Átila on horseback before Rome's walls; push in
sh(0, 0, (t, u, lt) => { camPath([0, 700, 0.95], [40, 740, 1.15], u); romeWalls(t); L(1, () => { horse(0, 1000, 1.25, t, { rider: () => rider(ATT, RIDE(t, { armR: -2.4, elbR: 0.2 }), t, 'smug', { crown: true }) });
    crowdRow(t, -900, 1250, 2, 470, 1500, { cast: HUNS, pose: () => 'point', expr: () => 'grin', noflip: true }); }); shakeAt(t, 0.05, 20);
  popText('HIZO TEMBLAR A ROMA…', 420, lt, 0, '#fff', 74); if (u > 0.45) popText('…Y LO VENCIÓ SU NARIZ', 560, lt, dur(0) * 0.45, '#ff4a5a', 70); tag(); }, 1);
// P1 434: crowned king of the Huns on the steppe
sh(1, 0, (t, u, lt) => { camPath([0, 600, 0.72], [0, 640, 0.85], u); steppe(t); const k = ease(seg(lt, 0.4, 1.6)); L(1, () => { person(0, 1000, 620, ATT, pose('proud', t), { expr: 'smug' }, t); crownP(0, HEAD(1000, 620) - 300 * (1 - k), 620);
    crowdRow(t, -900, 1300, 6, 470, 360, { cast: HUNS, pose: () => 'clap', expr: () => 'laugh', noflip: true }); });
  bigText('AÑO 434', 330, seg(lt, 0.05, 0.3), '#fff', 110); nameCard('ÁTILA, REY DE LOS HUNOS', seg(lt, dur(1) * 0.45, dur(1) * 0.6), 1620); });
// P2a "azote de Dios": close on Átila, storm clouds; P2b riders gallop (camera follows)
sh(2, 0, (t, u, lt) => { camPath([0, 700, 1.15], [0, 720, 1.3], u); steppe(t, { top: '#5a5a7a', bot: '#c8a888', wind: true }); L(1, () => { person(0, 1000, 680, ATT, pose('point', t, { armR: -2.0 }), { expr: 'angry' }, t); crownP(0, HEAD(1000, 680), 680); });
  popText('"EL AZOTE DE DIOS"', 400, lt, 0.1, '#ffd23f', 84); });
sh(2, 0.45, (t, u, lt) => { const x = lerp(-600, 900, u); camTo(x - 150, 720, 0.78); steppe(t, { wind: true }); L(1, () => { for (let i = 0; i < 4; i++) { const hx = x + 200 - i * 330 + Math.sin(i * 2) * 40; horse(hx, 1000 + (i % 2) * 40, 0.9, t + i * 0.3, { run: 1, col: ['#6a4a2e', '#3a2a1a', '#8a6a4a', '#5a3a22'][i], rider: () => rider(i === 0 ? ATT : HUNS[i], RIDE(t, { lean: -0.2 }), t, 'determined', { crown: i === 0 }) }); puff(hx - 160, 990, 0.7, (t * 2 + i * 0.3) % 1, '#e8dcb8'); } }); speedLines(t, 'h', 0.6);
  popText('ARRASABAN EUROPA', 1600, lt, 0.2, '#fff', 90); }, 1);
// P3 the Eastern emperor pays chests of gold
sh(3, 0, (t, u, lt) => { camPath([0, 720, 0.95], [0, 740, 1.1], u); hall(t, { wall: '#d8c0a0' }); L(1, () => { const k = easeOut(seg(lt, 0, 1.4));
    person(-330, 1000, 600, EMP, pose('plead', t), { expr: 'scared', look: 1 }, t); crownP(-330, HEAD(1000, 600), 600, '#f4d86a');
    chest(lerp(-180, 60, k), 1000, 0.9, seg(lt, 1.2, 1.6), t); coins(80, 1080, 1, Math.floor(6 + lt * 8), t);
    person(330, 1000, 620, ATT, pose('proud', t), { expr: 'grin', look: -1 }, t, true); crownP(330, HEAD(1000, 620), 620); });
  popText('ORO… MUCHO ORO', 400, lt, 0.1, '#ffd23f', 100); popText('PARA QUE NO ATACARA', 1600, lt, dur(3) * 0.45, '#fff', 74); });
// P4a 451: map arrow to Gaul; P4b army marching with banners
sh(4, 0, (t, u, lt) => { camPath([0, 100, 0.85], [-200, 80, 1.0], u); L(1, () => mapEU(t, seg(lt, 0.3, dur(4) * 0.5))); bigText('AÑO 451', 330, seg(lt, 0.05, 0.3), '#fff', 110); popText('INVADE LA GALIA', 1600, lt, 0.6, '#ffd23f', 90); });
sh(4, 0.55, (t, u, lt) => { const x = lerp(-300, 300, u); camTo(x, 690, 0.7); steppe(t); L(1, () => { for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const px = -1300 + i * 380 + r * 190 + x * 1.5; if (i % 3 === 0) banner(px + 60, 1000 + r * 200, 0.9, t); person(px, 1000 + r * 200, 440, HUNS[(i + r * 3) % 8], pose('walk', t + i * 0.2 + r * 0.1), { expr: 'determined' }, t); } });
  popText('UN EJÉRCITO ENORME', 400, lt, 0.1, '#fff', 86); });
// P5 452: Italy, Huns ride past a smoking city
sh(5, 0, (t, u, lt) => { const x = lerp(-400, 500, u); camTo(x - 250, 700, 0.8); city(t); L(1, () => { for (let i = 0; i < 3; i++) horse(x - i * 380, 1000, 0.9, t + i * 0.4, { run: 0.8, col: ['#6a4a2e', '#3a2a1a', '#8a6a4a'][i], rider: () => rider(i === 0 ? ATT : HUNS[i + 2], RIDE(t, { armR: -2.5, elbR: 0.1 }), t, 'grin', { crown: i === 0 }) }); });
  bigText('ITALIA, 452', 330, seg(lt, 0.05, 0.3), '#fff', 100); popText('CIUDAD TRAS CIUDAD', 1600, lt, dur(5) * 0.4, '#ff8a4a', 80); }, 1);
// P6a Rome trembles: soldiers on the wall panic; P6b Pope Leo meets Átila, who turns back
sh(6, 0, (t, u, lt) => { camPath([0, 620, 0.8], [0, 640, 0.9], u); romeWalls(t, { top: '#7a6aa8' }); handheld(t, 10); L(0.7, () => { for (let i = 0; i < 4; i++) person(-600 + i * 400, 560, 300, ROMS[i], pose(i % 2 ? 'shock' : 'cover', t + i * 0.3), { expr: 'scared', look: i % 2 ? 1 : -1 }, t, i % 2 === 1); });
  shakeAt(t, st(6) + 0.1, 26); popText('ROMA TIEMBLA', 400, lt, 0.05, '#fff', 110); });
sh(6, 0.4, (t, u, lt) => { camPath([0, 700, 0.8], [0, 700, 0.88], u); riverField(t); const back_ = seg(lt, dur(6) * 0.4, dur(6) * 0.55); L(1, () => {
    person(-330, 1000, 600, POPE, pose('stand', t, { armR: -1.4, elbR: 0.3 }), { expr: 'determined', look: 1, talk: lt < dur(6) * 0.35 }, t); mitre(-330, HEAD(1000, 600), 600);
    const hx = 330 + 500 * easeIn(back_); horse(hx, 1000, 1.0, t, { dir: back_ > 0.05 ? 1 : -1, run: back_ > 0.05 ? 0.6 : 0, rider: () => rider(ATT, RIDE(t), t, back_ > 0 ? 'worried' : 'angry', { crown: true }) }); });
  popText('EL PAPA LEÓN', 400, lt, 0.1, '#fff', 100); if (back_ > 0) popText('…Y SE RETIRA', 1600, lt, dur(6) * 0.4, '#ffd23f', 96); });
// P7 nobody could beat him: Romans kneel, Átila on top of the hill
sh(7, 0, (t, u, lt) => { camPath([0, 640, 0.78], [0, 660, 0.88], u); steppe(t, { top: '#e8a060', bot: '#f8dca0' }); L(1, () => { person(0, 1000, 640, ATT, pose('proud', t), { expr: 'smug' }, t); crownP(0, HEAD(1000, 640), 640);
    for (let i = 0; i < 4; i++) person(-720 + i * 480 + (i > 1 ? 240 : 0), 1300, 430, ROMS[i], pose('crouch', t + i * 0.3), { expr: 'sad' }, t, i > 1); });
  popText('NADIE LO VENCÍA', 400, lt, 0.1, '#7fe07f', 100); });
// P8 453: he decides to marry again (ring pops)
sh(8, 0, (t, u, lt) => { camPath([0, 720, 1.05], [0, 740, 1.2], u); hall(t); L(1, () => { person(0, 1000, 680, ATT, pose('point', t, { armR: -1.9 }), { expr: 'grin', talk: true }, t); crownP(0, HEAD(1000, 680), 680);
    const k = back(seg(lt, 0.5, 0.8)); if (k > 0) { g.save(); g.translate(300, 380); g.scale(k, k); circ(0, 0, 70); g.strokeStyle = OUT; g.lineWidth = 34; g.stroke(); g.strokeStyle = '#f2c23a'; g.lineWidth = 22; g.stroke(); poly([[-24, -70], [24, -70], [0, -110]]); ol('#9ad8f0', 4); g.restore(); } });
  bigText('AÑO 453', 330, seg(lt, 0.05, 0.3), '#fff', 110); popText('¡OTRA BODA!', 1600, lt, dur(8) * 0.4, '#ffd23f', 110); });
// P9 the bride Ildico walks in
sh(9, 0, (t, u, lt) => { camPath([0, 720, 0.95], [60, 730, 1.05], u); hall(t); const k = easeOut(seg(lt, 0, 1.2)); L(1, () => { person(lerp(800, 250, k), 1000, 580, ILD, pose(k < 1 ? 'walk' : 'stand', t), { expr: 'smile', look: -1 }, t, true);
    person(-280, 1000, 660, ATT, pose('clap', t), { expr: 'happy', look: 1 }, t); crownP(-280, HEAD(1000, 660), 660);
    for (let i = 0; i < 3; i++) { const ph = (t * 0.5 + i / 3) % 1; g.globalAlpha = 1 - ph; g.save(); g.translate(-20 + i * 60, 440 - ph * 200); g.scale(0.6 + ph * 0.4, 0.6 + ph * 0.4); g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -30, -60, 0, -30); g.bezierCurveTo(30, -60, 60, -10, 0, 30); ol('#ff5a7a', 5); g.restore(); g.globalAlpha = 1; } });
  nameCard('ILDICO', seg(lt, 0.4, 0.7), 1600); });
// P10 giant banquet: music, roast, wine
sh(10, 0, (t, u, lt) => { const x = lerp(-350, 350, u); camTo(x * 0.8, 760, 1.0); hall(t); L(1, () => { for (let i = 0; i < 5; i++) person(-800 + i * 400, 1000, 520, i === 2 ? ATT : HUNS[i], pose(i === 2 ? 'proud' : 'clap', t + i * 0.3), { expr: 'laugh', talk: true }, t, i > 2);
    crownP(0, HEAD(1000, 520), 520); longTable(0, 1100, 1.0); roast(-500, 790, 1.0); roast(400, 790, 0.9); for (let i = 0; i < 4; i++) jug(-750 + i * 500, 800, 0.8);
    person(-1200, 1250, 520, MUS(0), pose('crank', t), { expr: 'happy' }, t); person(1200, 1250, 520, MUS(1), pose('clap', t), { expr: 'happy' }, t, true); });
  popText('BANQUETE GIGANTE', 400, lt, 0.1, '#fff', 94); popText('RÍOS DE VINO', 1620, lt, dur(10) * 0.55, '#c84a7a', 100); });
// P11 he drinks and drinks: goblet refills, counter goes up
sh(11, 0, (t, u, lt) => { camPath([0, 720, 1.15], [0, 740, 1.35], u); hall(t, { night: true }); const n = 1 + Math.floor(lt * 2.2), ph = (lt * 2.2) % 1; L(1, () => {
    person(0, 1000, 680, ATT, pose('stand', t, { armR: -1.5 - Math.sin(ph * Math.PI) * 0.9, elbR: 2.0, tilt: Math.sin(t * 2) * 0.08 }), { expr: 'grin', hold: (hR) => goblet(hR[0] + 10, hR[1] + 40, 0.9, 1 - ph, -Math.sin(ph * Math.PI) * 0.8) }, t); crownP(0, HEAD(1000, 680), 680);
    jug(-380, 1000, 1.0); });
  popText('BEBE Y BEBE', 400, lt, 0.05, '#fff', 110); screen(() => { txt('x' + n, W - 200, 1560, 120, '#c84a7a', 14); }); });
// P12 goes to sleep on his back, drunk
sh(12, 0, (t, u, lt) => { camPath([0, 760, 0.95], [-40, 770, 1.1], u); hall(t, { night: true, wall: '#6a5a6a' }); L(1, () => { bed(0, 1000, 1.0); const k = ease(seg(lt, 0, 0.9));
    if (k < 1) { g.save(); g.translate(lerp(500, 160, k), lerp(1000, 745, k)); g.rotate(-Math.PI / 2 * k); person(0, 0, 440, ATTN, pose(k < 0.5 ? 'walk' : 'stand', t, { tilt: 0.2 }), { expr: 'grin', shadow: false }, t); g.restore(); } else SLEEP(160, 745, 440, t);
    fur(0, 1000, 1.0); candle(520, 1000, 1.1, t); });
  if (lt > 1) for (let i = 0; i < 3; i++) { const ph = (t * 0.6 + i / 3) % 1; screen(() => { g.globalAlpha = 1 - ph; txt('Z', 330 + i * 30 + ph * 80, 900 - ph * 260, 60 + ph * 40, '#fff', 10); g.globalAlpha = 1; }); }
  popText('BOCA ARRIBA', 400, lt, 0.1, '#fff', 100); popText('Y MUY BORRACHO', 1600, lt, dur(12) * 0.45, '#c84a7a', 90); });
// P13 the night: candle burns down, moon moves, the Zs stop — only text tells what happens
sh(13, 0, (t, u, lt) => { camPath([-80, 740, 1.2], [-160, 760, 1.45], u, easeIn); hall(t, { night: true, wall: '#4a4a62' }); L(1, () => { bed(0, 1000, 1.0); SLEEP(160, 745, 440, t); fur(0, 1000, 1.0); candle(520, 1000, 1.1 * (1 - 0.4 * u), t, u < 0.7 ? 1 : 0); });
  tint('20,20,60', 0.25 * u); if (u < 0.5) for (let i = 0; i < 2; i++) { const ph = (t * 0.6 + i / 2) % 1; screen(() => { g.globalAlpha = (1 - ph) * (1 - u * 2); txt('Z', 380 + ph * 80, 900 - ph * 260, 60, '#fff', 10); g.globalAlpha = 1; }); }
  popText('LE SANGRA LA NARIZ…', 400, lt, 0.3, '#ff6a6a', 80); popText('…Y NO DESPIERTA', 1600, lt, dur(13) * 0.55, '#fff', 90); });
// P14 morning: the guards break the door down
sh(14, 0, (t, u, lt) => { camPath([0, 720, 0.9], [0, 720, 1.0], u); hall(t, { wall: '#a8805a' }); const k = easeIn(seg(lt, dur(14) * 0.45, dur(14) * 0.6)); L(1, () => { door(0, 1000, 1.2, k); if (k > 0) puff(0, 900, 1.6, seg(lt, dur(14) * 0.45, dur(14) * 0.95));
    for (let i = 0; i < 3; i++) person(lerp(-650 + i * 260, -150 + i * 150, k), 1000 + i * 40, 600, GUARD(i), pose(k > 0 ? 'run' : 'stand', t + i * 0.2, k > 0 ? {} : { armR: -2.2, elbR: 0.2 }), { expr: 'determined', look: 1 }, t); });
  shakeAt(t, st(14) + dur(14) * 0.5, 34); popText('A LA MAÑANA…', 400, lt, 0.05, '#fff', 96); if (k > 0) popText('¡PUM!', 1580, lt, dur(14) * 0.5, '#ffd23f', 140); }, 1);
// P15 the guards freeze; the crown rolls on the floor, candle smoke (death not shown)
sh(15, 0, (t, u, lt) => { camPath([0, 760, 0.95], [0, 820, 1.1], u); hall(t, { wall: '#a8805a' }); L(1, () => { for (let i = 0; i < 3; i++) person(-360 + i * 360, 1000, 600, GUARD(i), pose(i === 1 ? 'cover' : 'shock', t + i * 0.3), { expr: 'scared', look: i === 2 ? -1 : 1 }, t, i === 2);
    const k = easeOut(seg(lt, 0.2, 1.6)); crown(lerp(-500, 120, k), 1060, 0.9, k * 5); candle(560, 1100, 1.0, t, 0); });
  popText('EL REY MÁS TEMIDO…', 400, lt, 0.1, '#fff', 86); popText('…YA NO RESPIRA', 1600, lt, dur(15) * 0.45, '#ff6a6a', 96); });
// P16 three coffins pop in: gold, silver, iron
sh(16, 0, (t, u, lt) => { camPath([0, 700, 0.85], [0, 720, 0.95], u); nightRiver(t); L(1, () => { const cs = [['#f2c23a', 'ORO'], ['#cfd4dc', 'PLATA'], ['#5a5a62', 'HIERRO']];
    cs.forEach(([c, l], i) => { const k = back(seg(lt, 0.2 + i * dur(16) * 0.25, 0.5 + i * dur(16) * 0.25)); if (k > 0) coffin(-420 + i * 420, 1000, 0.95 * k, c, l); }); });
  popText('TRES ATAÚDES', 400, lt, 0.05, '#fff', 110); });
// P17 night burial: workers dig, then only the shovels remain
sh(17, 0, (t, u, lt) => { camPath([0, 720, 0.9], [0, 760, 1.05], u); nightRiver(t); const gone = seg(lt, dur(17) * 0.45, dur(17) * 0.7); L(1, () => {
    g.globalAlpha = 1 - gone; for (let i = 0; i < 3; i++) person(-380 + i * 380, 1000, 540, HUNS[i + 3], pose('stand', t + i * 0.4, { armL: 1.0 + Math.sin(t * 5 + i) * 0.4, armR: -0.3, elbL: -1.0, lean: 0.25 }), { expr: 'neutral', hold: (hR) => shovel(hR[0], hR[1] + 60, 0.8, 0.3) }, t, i === 2); g.globalAlpha = 1;
    if (gone > 0) for (let i = 0; i < 3; i++) shovel(-380 + i * 380, 1040, 0.8, 1.45); });
  tint('10,10,40', 0.2); popText('¿Y LOS QUE CAVARON?', 400, lt, 0.1, '#fff', 84); if (gone > 0) popText('NUNCA MÁS SE LES VIO', 1600, lt, dur(17) * 0.5, '#ffd23f', 76); });
// P18a he beat whole armies; P18b the empty crown on a pillow
sh(18, 0, (t, u, lt) => { camPath([0, 620, 0.72], [0, 640, 0.82], u); steppe(t); L(1, () => { horse(0, 1000, 1.1, t, { rider: () => rider(ATT, RIDE(t, { armR: -2.6, elbR: 0.1 }), t, 'smug', { crown: true }) }); crowdRow(t, -800, 1300, 4, 500, 520, { cast: HUNS, pose: () => 'clap', expr: () => 'laugh', noflip: true }); });
  popText('VENCIÓ A EJÉRCITOS', 400, lt, 0.1, '#7fe07f', 90); });
sh(18, 0.5, (t, u, lt) => { camPath([0, 860, 1.5], [0, 880, 1.8], u); hall(t, { night: true, wall: '#4a4a62' }); L(1, () => { ell(0, 960, 220, 60); ol('#8a2a3a', 6); crown(0, 920, 0.9, 0); candle(300, 1000, 0.8, t, 0); }); shakeAt(t, st(18) + dur(18) * 0.5 + 0.3, 18);
  popText('…Y LO VENCIÓ SU NARIZ', 400, lt, 0.2, '#ff4a5a', 80); }, 1);
// P19 question: Ildico in front, guards whisper behind her
sh(19, 0, (t, u, lt) => { camPath([0, 740, 0.95], [0, 760, 1.02], u); hall(t, { night: true }); L(1, () => { person(0, 1000, 640, ILD, pose('stand', t), { expr: 'worried', look: Math.sin(t * 2) > 0 ? 1 : -1 }, t);
    person(-380, 1000, 560, GUARD(0), pose('think', t), { expr: 'angry', look: 1 }, t); person(380, 1000, 560, GUARD(1), pose('point', t, { armR: -1.4 }), { expr: 'angry', talk: true, look: -1 }, t, true); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 400); g.scale(k, k); txt('¿ACCIDENTE…', 0, -60, 96, '#fff', 16); txt('O CRIMEN?', 0, 60, 110, '#ff4a5a', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

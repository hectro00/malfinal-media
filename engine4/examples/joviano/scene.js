// Joviano — Dadastana, 17 feb 364: cuarto recién encalado + brasero de carbón, puerta cerrada (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs, late Roman army) ----------
const JOV = { skin: '#e8b98f', hair: '#3a2a1a', hairStyle: 'curly', coat: '#7a2a6a', pants: '#5a4a3a', shoes: '#3a2a1a', seed: 1 };
const JOVS = Object.assign({}, JOV, { coat: '#b8a07a' }); // before the purple: plain officer tunic
const SOL = (i) => ({ skin: ['#f2c9a0', '#c98e62', '#e0a97f', '#f5d2b3'][i % 4], hair: ['#2b1d14', '#5a3b22', '#141414', '#7a5a3a'][i % 4], hairStyle: 'side', hat: 'cap', hatColor: '#b8964a',
  coat: ['#a83232', '#9a3a2a', '#b04030'][i % 3], pants: '#4a3a2a', shoes: '#2a1a10', mustache: i % 2 === 0, seed: 10 + i });
const ARMY = [0, 1, 2, 3, 4, 5, 6, 7].map(SOL);
const TAIL = { skin: '#f5d2b3', hair: '#999', hairStyle: 'bald', coat: '#5a6a4a', pants: '#3a3a2a', shoes: '#2a2a1a', glasses: true, seed: 5 };
const SAP = { skin: '#c98e62', hair: '#141414', hairStyle: 'side', beard: true, mustache: true, coat: '#2a4a8a', pants: '#e8c34a', shoes: '#4a2a1a', seed: 6 };
const SERV = (i) => ({ skin: ['#f2c9a0', '#c98e62'][i % 2], hair: ['#2b1d14', '#7a5a3a'][i % 2], hairStyle: ['side', 'curly'][i % 2], coat: ['#7a6a4a', '#5a5a6a'][i % 2], pants: '#3a3a30', shoes: '#1b1b1b', seed: 30 + i });
const SCH = [0, 1, 2].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3'][i], hair: ['#999', '#5a3b22', '#ccc'][i], hairStyle: ['bald', 'side', 'curly'][i], beard: i !== 1, glasses: i === 1, coat: ['#3a4a6a', '#6a3a3a', '#3a5a3a'][i], pants: '#2a2a30', shoes: '#1b1b1b', seed: 40 + i }));
const HEAD = (y, h) => y - h * 0.7545; // head centre (stand pose)
// ---------- props ----------
function laurel(x, y, h, rot = 0) { const r = h * 0.17; g.save(); g.translate(x, y); g.rotate(rot);
  for (const sx of [-1, 1]) for (let k = 0; k < 5; k++) { const a = Math.PI * (1.05 + k * 0.11); const lx = sx * Math.cos(a) * r * -1.02, ly = Math.sin(a) * r * 0.75 - r * 0.25; ell(lx, ly, r * 0.2, r * 0.09, sx * (a + 1.3)); ol('#5a9a3a', 3); }
  g.restore(); }
function crownP(x, y, h) { const r = h * 0.17; g.save(); g.translate(x, y - r * 0.75); poly([[-r * 0.8, 0], [-r * 0.9, -r * 0.9], [-r * 0.45, -r * 0.5], [0, -r * 1.1], [r * 0.45, -r * 0.5], [r * 0.9, -r * 0.9], [r * 0.8, 0]]); ol('#e8c34a', 5); circ(0, -r * 1.35, r * 0.3); ol('#e8c34a', 4); circ(0, -r * 0.35, r * 0.12); ol('#c0392b', 3); g.restore(); }
function shield(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ell(0, 0, 210, 70); ol('#b03a2a', 7); ell(0, 0, 160, 52); ol('#c8504a', 0); circ(0, 0, 30); ol('#e8c34a', 5); g.restore(); }
function standard(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-7, -520, 14, 520, 4); ol('#6a4a2a'); rr(-60, -440, 120, 150, 6); ol('#a83232', 5); txt('SPQR', 0, -365, 34, '#e8c34a', 0);
  g.beginPath(); g.moveTo(0, -560); g.quadraticCurveTo(-60, -600 + Math.sin(t * 3) * 6, -80, -540); g.quadraticCurveTo(-30, -560, 0, -540); g.quadraticCurveTo(30, -560, 80, -540); g.quadraticCurveTo(60, -600 + Math.sin(t * 3) * 6, 0, -560); ol('#e8c34a', 4); g.restore(); }
function tent(x, y, s, col = '#d8c8a0', o = {}) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-260, 0], [0, -330], [260, 0]]); ol(col, 6); g.save(); poly([[-260, 0], [0, -330], [260, 0]]); g.clip(); for (let k = -3; k <= 3; k++) { poly([[k * 80 - 20, 0], [0, -330], [k * 80 + 20, 0]]); ol(o.stripe || 'rgba(160,60,50,0.35)', 0); } g.restore();
  poly([[-60, 0], [0, -150], [60, 0]]); ol('#3a2a22', 5); line([[0, -330], [0, -390]], 6); g.restore(); }
function brazier(x, y, s, t, o = {}) { const glow = o.glow ?? 1; g.save(); g.translate(x, y); g.scale(s, s);
  for (const sx of [-1, 1]) line([[sx * 30, -120], [sx * 80, 0]], 10, '#3a3030'); line([[0, -120], [0, 0]], 10, '#3a3030');
  if (glow > 0) { const gr = g.createRadialGradient(0, -170, 10, 0, -170, 420); gr.addColorStop(0, `rgba(255,140,60,${0.45 * glow})`); gr.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = gr; g.fillRect(-500, -600, 1000, 700); }
  g.beginPath(); g.moveTo(-130, -170); g.quadraticCurveTo(0, -60, 130, -170); g.closePath(); ol('#5a4a40', 7);
  for (let i = 0; i < 7; i++) { circ(-90 + i * 30, -172 - R(i) * 14, 20); ol(glow > 0.2 ? (Math.sin(t * 4 + i) > 0 ? '#ff7a3a' : '#e0502a') : '#4a3a3a', 3); }
  if (o.flame && glow > 0) for (let i = 0; i < 3; i++) { const fl = Math.sin(t * 11 + i * 2) * 10; g.globalAlpha = glow; g.beginPath(); g.moveTo(-60 + i * 50, -180); g.quadraticCurveTo(-60 + i * 50 + fl, -260 - 40 * o.flame, -40 + i * 50, -300 - 60 * o.flame); g.quadraticCurveTo(-20 + i * 50 + fl, -240, -10 + i * 50, -180); g.closePath(); ol('#ffb43a', 3); g.globalAlpha = 1; }
  if (o.fumes) for (let k = 0; k < 6; k++) { const ph = (t * 0.18 + k / 6) % 1; g.globalAlpha = 0.45 * (1 - ph) * o.fumes; circ(Math.sin(ph * 7 + k) * 60, -200 - ph * 600, 30 + ph * 90); ol('#8a8a90', 0); g.globalAlpha = 1; }
  g.restore(); }
function bedR(x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); rr(-400, -300, 40, 300, 8); ol('#6a4a2a', 6); rr(360, -230, 40, 230, 8); ol('#6a4a2a', 6); rr(-380, -170, 760, 80, 10); ol('#7a5a3a', 6); rr(-370, -220, 740, 60, 20); ol('#efe8d6', 6); ell(-290, -225, 70, 32); ol('#f4efe2', 5);
  if (o.blanket) { g.beginPath(); g.moveTo(-200, -225); g.quadraticCurveTo(80, -300, 370, -235); g.lineTo(370, -170); g.lineTo(-200, -170); g.closePath(); ol('#7a2a6a', 6); } g.restore(); }
function sleeper(x, y, h, t, o = {}) { g.save(); g.translate(x, y); g.rotate(-Math.PI / 2); person(0, 0, h, JOV, pose('stand', t, { armL: 0.1, armR: -0.1 }), { expr: 'closed', shadow: false }, t); g.restore();
  const zz = o.zz ?? 1; if (zz > 0) for (let k = 0; k < 3; k++) { const ph = (t * 0.5 + k / 3) % 1; g.globalAlpha = zz * (1 - ph); txt('z', x - h * 0.75 + ph * 80, y - h * 0.2 - ph * 200, 40 + ph * 40, '#fff', 6); g.globalAlpha = 1; } }
function door(x, y, s, open = 0, col = '#6a4024') { g.save(); g.translate(x, y); g.scale(s, s); rr(-140, -460, 280, 460, 10); ol('#2a1a14', 7); g.save(); g.translate(-130, -450); g.scale(1 - open * 0.85, 1); rr(0, 0, 260, 450, 6); ol(col, 6); for (let k = 0; k < 3; k++) line([[20, 70 + k * 140], [240, 70 + k * 140]], 5, '#4a2a14'); circ(220, 240, 12); ol('#e8c34a', 3); g.restore(); g.restore(); }
function plate(x, y, s, full = 1) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 90, 22); ol('#e8e0cc', 5); if (full > 0) { ell(-20, -18, 50 * full, 26 * full); ol('#c86a3a', 4); circ(30, -16, 18 * full); ol('#7aa03a', 3); } g.restore(); }
function cup(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-30, -90], [30, -90], [12, -30], [-12, -30]]); ol('#e8c34a', 5); rr(-5, -30, 10, 26, 2); ol('#e8c34a', 4); ell(0, 0, 32, 8); ol('#e8c34a', 4); g.restore(); }
function scroll(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-90, -60, 180, 120, 6); ol('#f6ecd2', 5); for (let k = 0; k < 4; k++) line([[-60, -30 + k * 20], [60 - (k % 2) * 30, -30 + k * 20]], 4, '#8a7a5a'); for (const sx of [-1, 1]) { rr(sx * 95 - 14, -72, 28, 144, 12); ol('#a8742a', 5); } g.restore(); }
function bucket(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-60, -110], [60, -110], [45, 0], [-45, 0]]); ol('#8a6a4a', 6); ell(0, -110, 60, 14); ol('#f4f6fa', 5); g.restore(); }
function brush(hand, t, wet = 1) { const [x, y] = hand; g.save(); g.translate(x, y); g.rotate(-0.4 + Math.sin(t * 8) * 0.3); rr(-8, -110, 16, 110, 6); ol('#8a5a32', 4); rr(-28, -150, 56, 50, 8); ol('#f4f6fa', 5); g.restore(); }
// ---------- sets ----------
function desert(t, o = {}) { sky(o.top || '#e8a060', o.bot || '#f8dca0');
  L(0.04, () => { circ(300, -380, 120); ol(o.night ? '#f4f1e0' : '#fff2c0', 0); if (o.night) for (let i = 0; i < 30; i++) { circ(-1200 + R(i) * 2400, -1000 + R(i + 4) * 900, 3 + R(i + 1) * 3); g.fillStyle = '#fff'; g.fill(); } });
  L(0.25, () => { g.fillStyle = o.night ? '#6a5070' : '#d8a868'; g.beginPath(); g.moveTo(-5000, 950); for (let k = -5000; k <= 5000; k += 600) g.quadraticCurveTo(k + 300, 650 + R(k * 0.01) * 200, k + 600, 950); g.lineTo(5000, 3000); g.lineTo(-5000, 3000); g.closePath(); ol(g.fillStyle, 5); });
  L(0.55, () => { g.fillStyle = o.night ? '#7a6080' : '#e0b478'; g.beginPath(); g.moveTo(-5000, 1000); for (let k = -5000; k <= 5000; k += 900) g.quadraticCurveTo(k + 450, 760 + R(k * 0.02 + 1) * 160, k + 900, 1000); g.lineTo(5000, 3000); g.lineTo(-5000, 3000); g.closePath(); ol(g.fillStyle, 5); });
  L(1, () => { g.fillStyle = o.night ? '#8a7088' : '#ecc890'; g.fillRect(-6000, 1000, 12000, 3000); line([[-6000, 1000], [6000, 1000]], 6); for (let i = 0; i < 30; i++) { ell(-5000 + i * 360, 1100 + R(i) * 400, 50, 8); ol('rgba(160,110,60,0.3)', 0); } }); }
function camp(t, o = {}) { desert(t, o); L(0.8, () => { for (let i = 0; i < 6; i++) tent(-2200 + i * 820, 1000, 0.9, '#d8c8a0'); standard(-650, 1000, 1, t); standard(700, 1000, 1, t); }); }
function tentIn(t, o = {}) { g.fillStyle = '#3a2418'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = o.col || '#c8a878'; g.fillRect(-3000, -2000, 6000, 3000); for (let k = -6; k <= 6; k++) { poly([[k * 300 - 60, 1000], [0, -1400], [k * 300 + 60, 1000]]); ol(o.stripe || 'rgba(140,50,40,0.25)', 0); } for (let i = 0; i < 2; i++) { rr(-900 + i * 1500, -300, 300, 500, 8); ol('#6a4a2a', 5); } });
  L(1, () => { g.fillStyle = '#7a5a3a'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); g.fillStyle = '#8a2a3a'; ell(0, 1150, 700, 110); g.fill(); }); }
function snowfall(t, n = 70, sp = 1) { g.save(); g.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < n; i++) { const x = ((R(i) * W * 1.3 + t * (60 + R(i + 2) * 90) * sp + Math.sin(t + i) * 30) % (W * 1.3)) - W * 0.15, y = ((R(i + 5) * H + t * (140 + R(i + 3) * 120) * sp) % H); circ(x, y, 4 + R(i + 7) * 6); g.fill(); } g.restore(); }
function mountains(t, o = {}) { sky(o.top || '#6a7a98', o.bot || '#d8e0ec'); L(0.06, () => clouds(t, -800, 5, 1.1, '#e8ecf2'));
  L(0.2, () => { for (let i = 0; i < 9; i++) { const mx = -3600 + i * 900; poly([[mx - 600, 1000], [mx, 200 + R(i) * 200], [mx + 600, 1000]]); ol('#8a96aa', 5); poly([[mx - 170, 470 + R(i) * 120], [mx, 200 + R(i) * 200], [mx + 170, 470 + R(i) * 120]]); ol('#f4f6fa', 4); } });
  L(0.5, () => { for (let i = 0; i < 16; i++) { const tx = -3600 + i * 480 + R(i) * 100; poly([[tx - 90, 990], [tx, 700 + R(i) * 80], [tx + 90, 990]]); ol('#3a5a5a', 5); poly([[tx - 45, 840], [tx, 705 + R(i) * 80], [tx + 45, 840]]); ol('#f4f6fa', 0); } });
  L(1, () => { g.fillStyle = '#eef2f8'; g.fillRect(-8000, 1000, 16000, 3000); line([[-8000, 1000], [8000, 1000]], 6); for (let i = 0; i < 40; i++) { ell(-7000 + i * 360, 1150 + R(i) * 300, 50, 8); ol('#c8d0dc', 0); } }); }
function village(t, o = {}) { mountains(t, { top: o.dusk ? '#3a3a6a' : '#7a88a8', bot: o.dusk ? '#c88a7a' : '#e6ecf4' });
  L(1, () => { for (let i = 0; i < 3; i++) { const hx = -900 + i * 620; rr(hx, 620 + (i % 2) * 40, 440, 380 - (i % 2) * 40, 6); ol('#c8a88a', 6); rr(hx - 20, 600 + (i % 2) * 40, 480, 40, 8); ol('#f4f6fa', 5); rr(hx + 170, 820, 90, 180, 8); ol('#5a3a2a', 5); rr(hx + 40, 720, 90, 80, 6); ol(o.dusk ? '#ffd27a' : '#5a6a8a', 5); }
    rr(520, 820, 18, 180, 4); ol('#6a4a2a', 4); rr(380, 760, 300, 80, 8); ol('#e8dcc0', 5); txt('DADASTANA', 530, 800, 40, '#3a2a22', 0); }); }
function room(t, o = {}) { g.fillStyle = '#141018'; g.fillRect(0, 0, W, H); const wet = o.wet ?? 0;
  L(0.6, () => { g.fillStyle = o.dark ? '#5a5a62' : '#ecebe2'; g.fillRect(-3000, -2000, 6000, 3000);
    if (wet > 0) { g.globalAlpha = 0.5 * wet; for (let i = 0; i < 9; i++) { ell(-1300 + R(i) * 2600, -500 + R(i + 2) * 1300, 120 + R(i + 1) * 160, 160 + R(i + 3) * 120); ol('#c8ccc0', 0); } for (let i = 0; i < 10; i++) { const dx = -1200 + R(i + 9) * 2400, ph = (t * 0.3 + R(i)) % 1; line([[dx, -300 + R(i + 1) * 600], [dx, -300 + R(i + 1) * 600 + 40 + ph * 120]], 6, 'rgba(170,180,170,0.8)'); } g.globalAlpha = 1; }
    rr(-620, -520, 220, 160, 10); ol('#3a2a22', 7); rr(-605, -505, 190, 130, 6); ol(o.dawn ? '#f0b07a' : '#1a2440', 0); line([[-510, -505], [-510, -375]], 5); if (o.shut) { rr(-605, -505, 190, 130, 6); ol('#6a4024', 5); } });
  L(1, () => { g.fillStyle = '#5a4436'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); }); }
function nightOut(t) { sky('#0e1430', '#2a3460'); L(0.05, () => { circ(-300, -520, 70); ol('#f4f1e0', 0); for (let i = 0; i < 40; i++) { circ(-1200 + R(i) * 2400, -1000 + R(i + 4) * 900, 3 + R(i + 1) * 3); g.fillStyle = '#fff'; g.fill(); } });
  L(0.3, () => { for (let i = 0; i < 9; i++) { const mx = -3600 + i * 900; poly([[mx - 600, 1000], [mx, 300 + R(i) * 200], [mx + 600, 1000]]); ol('#2a3050', 5); } });
  L(1, () => { g.fillStyle = '#c8d2e4'; g.fillRect(-4000, 1000, 8000, 2000); line([[-4000, 1000], [4000, 1000]], 6); rr(-420, 420, 840, 580, 8); ol('#8a7a6a', 7); poly([[-470, 420], [0, 200], [470, 420]]); ol('#e8eef6', 6);
    rr(-80, 620, 160, 140, 8); ol('#ff8a4a', 6); line([[0, 620], [0, 760]], 5); line([[-80, 690], [80, 690]], 5); rr(170, 720, 150, 280, 8); ol('#4a2a1a', 6);
    const gl = 0.35 + 0.15 * Math.sin(t * 3); const gr = g.createRadialGradient(0, 690, 10, 0, 690, 260); gr.addColorStop(0, `rgba(255,120,60,${gl})`); gr.addColorStop(1, 'rgba(255,120,60,0)'); g.fillStyle = gr; g.fillRect(-300, 430, 600, 520); }); }
function library(t) { g.fillStyle = '#20181c'; g.fillRect(0, 0, W, H);
  L(0.6, () => { g.fillStyle = '#5a4636'; g.fillRect(-3000, -2000, 6000, 3000); for (let sx = -2; sx <= 2; sx++) { const bx = sx * 650 - 250; rr(bx, -600, 500, 1600, 6); ol('#4a3022', 6); for (let r = 0; r < 6; r++) { line([[bx, -460 + r * 240], [bx + 500, -460 + r * 240]], 8, '#3a2418'); for (let k = 0; k < 6; k++) { circ(bx + 50 + k * 80, -460 + r * 240 - 40, 34); ol(['#f6ecd2', '#e8dcc0'][(k + r) % 2], 4); } } } });
  L(1, () => { g.fillStyle = '#3a2a22'; g.fillRect(-3000, 1000, 6000, 2000); line([[-3000, 1000], [3000, 1000]], 6); }); }
function mapSet(t, k) { g.fillStyle = '#3a2a22'; g.fillRect(0, 0, W, H);
  L(1, () => { rr(-470, 180, 940, 1180, 14); ol('#f2e4c0', 8); g.save(); rr(-470, 180, 940, 1180, 14); g.clip();
    g.beginPath(); g.moveTo(-470, 180); g.lineTo(60, 180); g.quadraticCurveTo(10, 600, 120, 1360); g.lineTo(-470, 1360); g.closePath(); ol('rgba(168,50,50,0.35)', 0); // Roma
    g.beginPath(); g.moveTo(470, 180); g.lineTo(60, 180); g.quadraticCurveTo(10, 600, 120, 1360); g.lineTo(470, 1360); g.closePath(); ol('rgba(42,74,138,0.35)', 0); // Persia
    const kk = clamp(k); if (kk > 0) { g.globalAlpha = kk; g.beginPath(); g.moveTo(60, 180); g.quadraticCurveTo(10, 600, 120, 1360); g.lineTo(-180, 1360); g.quadraticCurveTo(-260, 700, -200, 180); g.closePath(); ol('rgba(42,74,138,0.55)', 0); g.globalAlpha = 1; }
    for (let i = 0; i < 6; i++) { const ax = -400 + R(i) * 800, ay = 260 + R(i + 3) * 1000; line([[ax, ay], [ax + 60, ay + 30], [ax + 30, ay + 80]], 4, 'rgba(90,70,50,0.5)'); }
    g.restore(); txt('ROMA', -300, 320, 60, '#a83232', 8); txt('PERSIA', 300, 320, 60, '#2a4a8a', 8);
    for (let i = 0; i < 5; i++) { const a = back(seg(k, i * 0.12, i * 0.12 + 0.2)); if (a > 0) { g.save(); g.translate(-120 + (i % 2) * 90, 520 + i * 150); g.scale(a, a); circ(0, 0, 30); ol('#2a4a8a', 5); txt(String(i + 1), 0, 2, 34, '#fff', 0); g.restore(); } }
    const a = back(seg(k, 0.7, 0.9)); if (a > 0) { g.save(); g.translate(-60, 1250); g.scale(a, a); rr(-90, -40, 180, 80, 12); ol('#2a4a8a', 5); txt('NÍSIBIS', 0, 0, 34, '#fff', 0); g.restore(); } }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #63', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { screen(() => { g.globalAlpha = a; rr(170, y - 60, 740, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, 64, '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
function smokeFill(a) { if (a <= 0) return; screen(() => { g.fillStyle = `rgba(120,120,128,${a})`; g.fillRect(0, 0, W, H); }); }
// ---------- shots ----------
// P0 hook: emperor with laurel, push to the glowing brazier
sh(0, 0, (t, u, lt) => { camPath([-40, 640, 0.95], [40, 720, 1.18], u); room(t, { dark: true }); L(1, () => { brazier(230, 1000, 1.1, t, { flame: 1, fumes: 1 });
    person(-200, 1000, 680, JOV, pose('proud', t), { expr: 'smug', look: 1 }, t); laurel(-200, HEAD(1000, 680), 680); }); tint('255,120,60', 0.08 + 0.05 * Math.sin(t * 4));
  shakeAt(t, 0.05, 24); popText('EMPERADOR 8 MESES…', 430, lt, 0, '#fff', 80); if (u > 0.45) popText('…Y LO MATÓ UN BRASERO', 570, lt, dur(0) * 0.45, '#ff8a4a', 76); tag(); }, 1);
// P1a Persia 363: dust of battle, soldiers run; P1b the emperor's laurel lies in the sand
sh(1, 0, (t, u, lt) => { camPath([-200, 560, 0.6], [200, 580, 0.68], u); desert(t); L(1, () => { for (let i = 0; i < 5; i++) person(lerp(-900, 400, u) + i * 170, 1000, 420, ARMY[i], pose('run', t + i * 0.3), { expr: 'determined' }, t); puff(-200, 990, 2.0, (lt * 0.6) % 1, '#e8d0a0'); puff(300, 990, 1.6, (lt * 0.6 + 0.5) % 1, '#e8d0a0'); });
  bigText('PERSIA', 380, seg(lt, 0.1, 0.4), '#fff', 130); bigText('AÑO 363', 520, seg(lt, 0.3, 0.6), '#ffd23f', 100); }, 1);
sh(1, 0.55, (t, u, lt) => { camPath([0, 860, 1.3], [0, 880, 1.5], u); desert(t); L(1, () => { laurel(0, 960, 600, 0.3); rr(-130, 940, 120, 60, 20); ol('#b8964a', 5); for (let i = 0; i < 3; i++) person(-450 + i * 450, 1250, 560, ARMY[i + 2], pose('shock', t), { expr: 'shock' }, t, i === 2); });
  popText('JULIANO CAE', 400, lt, 0.1, '#fff', 110); });
// P2 the army trapped: soldiers argue, question marks
sh(2, 0, (t, u, lt) => { camPath([0, 640, 0.8], [0, 640, 0.92], u); camp(t); L(1, () => { crowdRow(t, -560, 1000, 4, 520, 370, { cast: ARMY, pose: (i) => ['no', 'plead', 'point', 'shock'][i], expr: () => 'worried', talk: true, noflip: true });
    for (let i = 0; i < 3; i++) { const k = back(seg(lt, 0.2 + i * 0.2, 0.5 + i * 0.2)); if (k > 0) { g.save(); g.translate(-350 + i * 350, 300 + Math.sin(t * 3 + i) * 15); g.scale(k, k); txt('?', 0, 0, 140, '#ffd23f', 12); g.restore(); } } });
  popText('¿QUIÉN MANDA?', 1580, lt, dur(2) * 0.4, '#fff', 100); });
// P3 they lift Jovian on a shield
sh(3, 0, (t, u, lt) => { camPath([0, 600, 0.78], [0, 520, 0.9], u); camp(t); const k = easeOut(seg(lt, 0.3, 1.0)); L(1, () => { const y = 1000 - 260 * k;
    for (let i = 0; i < 4; i++) person(-330 + i * 220, 1000, 500, ARMY[i + 3], pose('carry', t + i * 0.2, { armL: 2.6 * k + 0.5 * (1 - k), armR: -2.6 * k - 0.5 * (1 - k) }), { expr: 'happy' }, t, i > 1);
    shield(0, y - 30 * k, 1.0); person(0, y - 50 * k, 680, JOVS, pose(k > 0.8 ? 'proud' : 'shock', t), { expr: k > 0.8 ? 'happy' : 'shock' }, t); crowdRow(t, -700, 1400, 4, 520, 470, { cast: ARMY, off: 2, pose: () => 'clap', expr: () => 'laugh', noflip: true }); });
  nameCard('JOVIANO', seg(lt, 0.2, 0.4), 300); popText('ALTO Y SIMPÁTICO', 1600, lt, dur(3) * 0.5, '#ffd23f', 80); shakeAt(t, st(3) + 0.9, 14); });
// P4 tailor: the purple cloak only reaches his knees... too short
sh(4, 0, (t, u, lt) => { camPath([0, 560, 0.82], [0, 520, 0.92], u); tentIn(t); const k = ease(seg(lt, 0.2, 0.8)); L(1, () => {
    person(-150, 1000, 760, JOVS, pose('stand', t, { armL: 0.6, armR: -0.6 }), { expr: 'worried', look: 1 }, t); g.save(); rr(-260, 1000 - 760 * 0.58, 220, 760 * 0.2, 12); ol('#7a2a6a', 6); g.restore();
    person(260, 1000, 440, TAIL, pose(lt > 1 ? 'no' : 'point', t, { armR: -2.2 }), { expr: 'shock', look: -1, sweat: true }, t, true);
    line([[lerp(-260, -350, k), 1000 - 760 * 0.4], [-40, 1000 - 760 * 0.4]], 5, '#e8c34a'); });
  popText('NINGÚN MANTO', 400, lt, 0.1, '#fff', 110); popText('LE QUEDABA', 520, lt, 0.35, '#c06ab0', 110); });
// P5 peace in the tent with Sapor
sh(5, 0, (t, u, lt) => { camPath([0, 600, 0.85], [0, 600, 0.98], u); tentIn(t, { col: '#3a4a7a', stripe: 'rgba(232,195,74,0.25)' }); const k = ease(seg(lt, 0.3, 1.0)); L(1, () => {
    person(-260 + 80 * k, 1000, 680, JOV, pose('point', t, { armR: -1.2 }), { expr: 'worried', look: 1 }, t); laurel(-260 + 80 * k, HEAD(1000, 680), 680);
    person(260 - 80 * k, 1000, 640, SAP, pose('point', t, { armR: -1.2 }), { expr: 'smug', look: -1 }, t, true); crownP(260 - 80 * k, HEAD(1000, 640), 640); scroll(0, 1080, 1.2); });
  popText('PAZ CON PERSIA', 400, lt, 0.15, '#fff', 100); popText('SAPOR II', 1600, lt, 0.5, '#ffd23f', 80); });
// P6a map: provinces flip to Persia; P6b Roman crowd furious
sh(6, 0, (t, u, lt) => { camPath([0, 760, 0.9], [0, 760, 1.0], u); mapSet(t, seg(u, 0.05, 0.95)); popText('5 PROVINCIAS', 1560, lt, 0.2, '#fff', 90); }, 0);
sh(6, 0.62, (t, u, lt) => { camPath([0, 640, 0.85], [0, 660, 0.95], u); camp(t); L(1, () => crowdRow(t, -560, 1000, 4, 540, 370, { cast: ARMY, off: 4, pose: (i) => i % 2 ? 'no' : 'point', expr: () => 'angry', talk: true, noflip: true }));
  popText('ROMA NO LO PERDONA', 420, lt, 0.05, '#ff6a5a', 84); shakeAt(t, st(6) + dur(6) * 0.62 + 0.2, 14); });
// P7 the long march home through snowy mountains (camera follows)
sh(7, 0, (t, u, lt) => { const x = lerp(-1500, 200, u); camTo(x + 200, 600, 0.6); mountains(t); L(1, () => { standard(x + 320, 1000, 0.8, t); person(x + 160, 1000, 620, JOV, pose('walk', t), { expr: 'determined', breath: true }, t); laurel(x + 160, HEAD(1000, 620) + Math.abs(Math.cos(t * Math.PI * 2)) * 7 * 0.6, 620);
    for (let i = 0; i < 6; i++) person(x - 120 - i * 170, 1000, 520, ARMY[i], pose('walk', t + i * 0.25), { expr: 'neutral', breath: true }, t); }); snowfall(t, 50);
  bigText('RUMBO A', 360, seg(lt, 0.1, 0.35), '#fff', 90); bigText('CONSTANTINOPLA', 470, seg(lt, 0.25, 0.5), '#ffd23f', 92); });
// P8 February 364 blizzard: soldiers shivering, cloaks flapping
sh(8, 0, (t, u, lt) => { camPath([0, 700, 1.0], [0, 720, 1.2], u); mountains(t, { top: '#4a5a78' }); handheld(t, 7); L(1, () => { for (let i = 0; i < 3; i++) person(-330 + i * 330 + Math.sin(t * 60 + i) * 4, 1000, 560, i === 1 ? JOV : ARMY[i], pose('cover', t + i * 0.3), { expr: 'worried', breath: true }, t, i === 2);
    laurel(0 + Math.sin(t * 60 + 1) * 4, HEAD(1000, 560) + 4, 560); }); snowfall(t, 130, 2); wind(t, 10, 1.4); tint('90,140,220', 0.15);
  bigText('FEBRERO 364', 400, seg(lt, 0.05, 0.3), '#fff', 110); popText('FRÍO QUE CORTA', 1580, lt, dur(8) * 0.45, '#7fd0ff', 90); }, 1);
// P9 the village of Dadastana at dusk
sh(9, 0, (t, u, lt) => { const x = lerp(-1300, -200, easeOut(u)); camTo(lerp(-500, 0, u), 640, 0.72); village(t, { dusk: true }); L(1, () => { for (let i = 0; i < 4; i++) person(x + 700 - i * 180, 1000, 480, i === 0 ? JOV : ARMY[i], pose(u < 0.85 ? 'walk' : 'stand', t + i * 0.3), { expr: 'neutral', breath: true }, t); }); snowfall(t, 40, 0.6);
  popText('UN PUEBLITO', 420, lt, 0.2, '#fff', 100); });
// P10 workers whitewash the room: walls dripping wet
sh(10, 0, (t, u, lt) => { camPath([0, 600, 0.85], [0, 620, 1.0], u); room(t, { wet: 1 }); L(1, () => { bucket(0, 1000, 1.0);
    person(-280, 1000, 560, SERV(0), pose('stamp', t, { armR: -2.6 + Math.sin(t * 8) * 0.3 }), { expr: 'happy', hold: (hR) => brush(hR, t) }, t); person(300, 1000, 560, SERV(1), pose('stamp', t + 0.4, { armR: -2.4 + Math.sin(t * 8 + 1) * 0.3 }), { expr: 'neutral', hold: (hR) => brush(hR, t + 1) }, t, true); });
  popText('CAL FRESCA', 400, lt, 0.1, '#fff', 110); popText('PAREDES HÚMEDAS', 1580, lt, dur(10) * 0.4, '#9ad0f0', 86); });
// P11 servants carry in the brazier; it flares up
sh(11, 0, (t, u, lt) => { camPath([0, 640, 0.9], [60, 680, 1.05], u); room(t, { wet: 0.6 }); const k = ease(seg(lt, 0, 0.9)); L(1, () => { const bx = lerp(-700, 150, k);
    brazier(bx, 1000 - 40 * (1 - seg(lt, 0.8, 1.0)), 1.1, t, { glow: seg(lt, 0.9, 1.4), flame: seg(lt, 1.0, 1.5) * 1.3 }); person(bx - 260, 1000, 540, SERV(0), pose(k < 1 ? 'walk' : 'stand', t), { expr: 'neutral' }, t); person(bx + 260, 1000, 540, SERV(1), pose(k < 1 ? 'walk' : 'point', t + 0.3), { expr: 'happy', look: -1 }, t, true); });
  popText('BRASERO DE CARBÓN', 400, lt, 0.2, '#ff8a4a', 88); shakeAt(t, st(11) + 1.0, 10); });
// P12a big dinner; P12b he closes the door and lies down
sh(12, 0, (t, u, lt) => { camPath([0, 680, 1.0], [0, 700, 1.15], u); room(t, { wet: 0.4 }); L(1, () => { rr(-420, 700, 840, 40, 8); ol('#7a4a2a', 6); rr(-380, 740, 30, 260, 6); ol('#5a3418', 5); rr(350, 740, 30, 260, 6); ol('#5a3418', 5);
    person(0, 1000, 680, JOV, pose('sit', t, { armR: -1.4 + Math.sin(t * 7) * 0.5, elbR: 1.6 }), { expr: 'happy', talk: true }, t); laurel(0, HEAD(1000, 680), 680);
    plate(-200, 700, 1.2, 1 - u * 0.6); plate(200, 700, 1.0, 1 - u); cup(330, 700, 0.9); brazier(-560, 1000, 0.9, t, { flame: 0.6 }); });
  popText('CENA EN GRANDE', 400, lt, 0.1, '#fff', 100); });
sh(12, 0.55, (t, u, lt) => { camPath([150, 640, 0.85], [100, 700, 0.98], u); room(t, { shut: true }); const k = seg(lt, 0.1, 0.6); L(1, () => { door(420, 1000, 1.0, 1 - k); shakeAt(t, st(12) + dur(12) * 0.55 + 0.6, 16); bedR(-140, 1000, 0.9, { blanket: true }); brazier(150, 1000, 0.8, t, { flame: 0.4 });
    if (lt < 0.9) person(260, 1000, 640, JOV, pose('stand', t), { expr: 'happy', look: 1 }, t, true); else sleeper(-90, 820, 420, t); });
  popText('PUERTA CERRADA', 1580, lt, 0.5, '#fff', 90); });
// P13 re-hook: the room fills with grey fumes; brazier glows
sh(13, 0, (t, u, lt) => { camPath([0, 720, 1.0], [0, 760, 1.5], u, easeIn); room(t, { shut: true, dark: true }); L(1, () => { bedR(-140, 1000, 0.9, { blanket: true }); sleeper(-90, 820, 420, t); brazier(250, 1000, 0.9, t, { flame: 0.3, fumes: 1.6 }); door(470, 1000, 1.0, 0); });
  smokeFill(0.15 + 0.3 * u); tint('255,100,50', 0.06); popText('HUMO DE CARBÓN', 400, lt, 0.1, '#fff', 96); popText('+ CUARTO CERRADO', 520, lt, 0.5, '#ff6a5a', 88); }, 1);
// P14 night outside: the window glows red all night, snow falling
sh(14, 0, (t, u, lt) => { camPath([0, 620, 0.85], [0, 680, 1.15], u); nightOut(t); snowfall(t, 40, 0.5); popText('TODA LA NOCHE', 400, lt, 0.1, '#fff', 100); popText('…EN SILENCIO', 1580, lt, dur(14) * 0.5, '#9ab0d0', 84); });
// P15 morning: guards knock, no answer
sh(15, 0, (t, u, lt) => { camPath([150, 640, 0.9], [200, 660, 1.05], u); room(t, { dawn: true }); const kn = Math.max(0, Math.sin(lt * 9)) * (lt % 1.2 < 0.6 ? 1 : 0);
  L(1, () => { door(380, 1000, 1.0, 0); person(-40, 1000, 560, ARMY[0], pose('point', t, { armR: -1.6 + kn * 0.4 }), { expr: lt > dur(15) * 0.6 ? 'worried' : 'neutral', look: 1 }, t); person(-300, 1000, 540, ARMY[1], pose('stand', t), { expr: 'worried', look: 1 }, t); });
  if (kn > 0.6) popText('TOC TOC', 400, 1, 0, '#fff', 110); if (lt > dur(15) * 0.6) popText('…NADA', 1580, lt, dur(15) * 0.6, '#ff6a5a', 110); });
// P16 door open: guards remove helmets; the laurel on the floor (death implied)
sh(16, 0, (t, u, lt) => { camPath([0, 700, 0.9], [0, 760, 1.05], u); room(t, { dawn: true, wet: 0.3 }); L(1, () => { door(420, 1000, 1.0, 1); brazier(150, 1000, 0.8, t, { glow: 0 }); laurel(-120, 985, 500, 0.4);
    person(-380, 1000, 560, ARMY[0], pose('cover', t), { expr: 'sad' }, t); person(-150, 1000, 540, ARMY[1], pose('shock', t), { expr: 'shock' }, t, true); });
  smokeFill(0.12 * (1 - u)); bigText('17 DE FEBRERO', 380, seg(lt, 0.2, 0.5), '#fff', 100); bigText('32 AÑOS', 510, seg(lt, dur(16) * 0.55, dur(16) * 0.7), '#ff8a6a', 110); });
// P17a survived the Persian war (army cheering); P17b the door slams
sh(17, 0, (t, u, lt) => { camPath([0, 600, 0.75], [0, 620, 0.85], u); desert(t); L(1, () => { person(0, 1000, 680, JOV, pose('proud', t), { expr: 'happy' }, t); laurel(0, HEAD(1000, 680), 680); crowdRow(t, -600, 1300, 4, 520, 400, { cast: ARMY, pose: () => 'clap', expr: () => 'laugh', noflip: true }); });
  popText('SOBREVIVIÓ A LA GUERRA', 400, lt, 0.1, '#7fe07f', 78); });
sh(17, 0.45, (t, u, lt) => { camPath([0, 560, 1.3], [0, 560, 1.5], u); room(t, { dark: true }); const k = easeIn(seg(lt, 0.2, 0.6)); L(1, () => door(0, 1000, 1.4, 1 - k)); shakeAt(t, st(17) + dur(17) * 0.45 + 0.6, 30);
  popText('…PERO NO A UNA PUERTA', 400, lt, 0.7, '#ff6a5a', 80); }, 1);
// P18 historians argue: smoke? dinner? poison?
sh(18, 0, (t, u, lt) => { camPath([0, 640, 0.85], [0, 640, 0.95], u); library(t); L(1, () => { for (let i = 0; i < 3; i++) person(-360 + i * 360, 1000, 540, SCH[i], pose(['point', 'no', 'think'][i], t + i * 0.4), { expr: ['angry', 'smug', 'worried'][i], talk: true, look: i === 0 ? 1 : -1 }, t, i === 2);
    const ic = [(x, y) => { for (let k = 0; k < 3; k++) { circ(x - 30 + k * 30, y - k * 10, 34); ol('#8a8a90', 4); } }, (x, y) => plate(x, y + 20, 0.8), (x, y) => { rr(x - 25, y - 50, 50, 90, 10); ol('#6abf4a', 5); rr(x - 10, y - 75, 20, 25, 4); ol('#8a5a32', 4); txt('☠', x, y, 34, '#fff', 0); }];
    for (let i = 0; i < 3; i++) { const k = back(seg(lt, 0.3 + i * dur(18) * 0.25, 0.6 + i * dur(18) * 0.25)); if (k > 0) { g.save(); g.translate(-360 + i * 360, 250); g.scale(k, k); ell(0, 0, 120, 100); ol('#fff', 6); ic[i](0, 10); g.restore(); } } });
  popText('¿HUMO, CENA O VENENO?', 1600, lt, 0.2, '#ffd23f', 76); });
// P19 question: Jovian warming his hands at the brazier, looking at us
sh(19, 0, (t, u, lt) => { camPath([0, 680, 0.9], [0, 680, 1.0], u); room(t, { dark: true }); L(1, () => { brazier(220, 1000, 1.0, t, { flame: 0.8, fumes: 0.6 }); person(-160, 1000, 680, JOV, pose('plead', t), { expr: 'worried', look: Math.sin(t * 2) > 0 ? 1 : -1 }, t); laurel(-160, HEAD(1000, 680), 680); });
  tint('255,120,60', 0.06); screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 400); g.scale(k, k); txt('¿TÚ HABRÍAS DORMIDO', 0, -60, 76, '#fff', 16); txt('CON EL BRASERO?', 0, 50, 88, '#ff8a4a', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

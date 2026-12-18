// Jerome Napoleon Charles Bonaparte (1878–1945): bisnieto de Jérôme Bonaparte (hermano menor de Napoleón) y Betsy Patterson de Baltimore (boda 1803, anulada por Napoleón).
// Padre: Jerome Napoleon Bonaparte II (West Point, guerra de Crimea). Excluidos de la sucesión. Casado con Blanche (1914), sin hijos. 10 nov 1945: tropezó con la correa de su perro en Central Park y murió. Own designs; death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree, building, lamp } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, smoke, CROWD } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const JER = { skin: '#f2c9a0', hair: '#2b1d14', hairStyle: 'side', hat: 'bicorne', coat: '#2a3a6a', pants: '#e8e0cc', shoes: '#1b1b1b', seed: 1 };
const NAP = { skin: '#f5d2b3', hair: '#2b1d14', hairStyle: 'side', hat: 'bicorne', coat: '#3a4a7a', pants: '#f0ece0', shoes: '#1b1b1b', seed: 7 };
const BET = { skin: '#f5d2b3', hair: '#7a4a22', hairStyle: 'bun', dress: true, coat: '#e8a0b0', pants: '#e8a0b0', shoes: '#5a2a2a', seed: 3 };
const DAD = { skin: '#e8b98f', hair: '#3a2a1a', hairStyle: 'side', hat: 'kepi', coat: '#2a3a6a', pants: '#b0303a', shoes: '#1b1b1b', mustache: true, seed: 4 };
const JNC = { skin: '#f2c9a0', hair: '#5a3b22', hairStyle: 'side', hat: 'bowler', coat: '#5a4636', pants: '#2a2a30', shoes: '#1b1b1b', mustache: true, seed: 5 };
const JNCN = { ...JNC, hat: null };
const OLD = { ...JNC, hair: '#c8c8c8', hatColor: '#3a3a40', coat: '#4a4a52', seed: 5 };
const BLA = { skin: '#f5d2b3', hair: '#c8a060', hairStyle: 'bun', dress: true, coat: '#6a8ab0', pants: '#6a8ab0', shoes: '#2a2a3a', seed: 6 };
const WED = { ...BLA, coat: '#f8f6f0', pants: '#f8f6f0' };
const jn = (d, x, y, h, P, ex, t, o = {}) => person(x, y, h, d, P, { expr: ex, look: o.look ?? 0, talk: o.talk, sweat: o.sweat, hold: o.hold }, t, o.flip);
// ---------- props ----------
function dog(x, y, s, t, o = {}) { // own small terrier; y = ground. returns collar point (world)
  const run = o.run ?? 0, fl = o.flip ? -1 : 1, ph = t * (run ? 16 : 3); g.save(); g.translate(x, y); g.scale(fl * s, s);
  ell(0, 4, 90, 12); g.fillStyle = 'rgba(20,15,30,0.2)'; g.fill();
  for (const [lx, k] of [[-50, 0], [-30, 1.6], [40, 3.1], [58, 4.7]]) { const a = run ? Math.sin(ph + k) * 0.6 : 0; g.save(); g.translate(lx, -60); g.rotate(a); rr(-9, 0, 18, 62, 8); ol(o.col || '#d8a860', 5); g.restore(); }
  const wag = Math.sin(t * 14) * 0.5; g.save(); g.translate(-75, -95); g.rotate(-0.8 + wag); rr(-7, -50, 14, 55, 7); ol(o.col || '#d8a860', 5); g.restore();
  ell(0, -85, 85, 40); ol(o.col || '#d8a860', 6); ell(-10, -95, 40, 18); ol(o.spot || '#a8743a', 0);
  const hy = -140 + (run ? Math.sin(ph * 2) * 4 : Math.sin(t * 2) * 2); circ(78, hy, 42); ol(o.col || '#d8a860', 6);
  ell(62, hy - 30, 14, 30, -0.4); ol(o.spot || '#a8743a', 5); ell(110, hy + 8, 22, 16); ol(o.col || '#d8a860', 5); circ(128, hy + 4, 8); ol(OUT, 0);
  circ(88, hy - 8, 6); ol(OUT, 0); if (o.sad) line([[78, hy - 22], [98, hy - 16]], 4);
  rr(30, -120, 22, 40, 6); ol('#c0392b', 4); g.restore(); return [x + fl * 41 * s, y - 100 * s]; }
function hatProp(x, y, s, rot = 0, col = '#2b2b2b') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ell(0, 0, 66, 11); ol(col, 5); g.beginPath(); g.arc(0, -4, 40, Math.PI, 0); g.closePath(); ol(col, 5); g.restore(); }
function ship(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 1.6) * 8); g.rotate(Math.sin(t * 1.2) * 0.02); g.scale(s, s);
  poly([[-330, -60], [330, -60], [260, 60], [-260, 60]]); ol('#6a4020', 7); rr(-300, -40, 600, 16, 3); ol('#c8961a', 4);
  for (const mx of [-150, 60]) { line([[mx, -60], [mx, -520]], 12, '#4a2a14'); for (let k = 0; k < 2; k++) { const yy = -480 + k * 200, bw = 160 - k * 20; g.beginPath(); g.moveTo(mx - bw, yy); g.quadraticCurveTo(mx + Math.sin(t * 2 + k) * 10, yy + 90, mx + bw, yy); g.lineTo(mx + bw, yy + 150); g.quadraticCurveTo(mx, yy + 190, mx - bw, yy + 150); g.closePath(); ol('#f4ecd8', 6); } }
  poly([[60, -520], [60, -470], [150 + Math.sin(t * 5) * 10, -495]]); ol('#c0392b', 4); g.restore(); }
function sea(t, o = {}) { sky(o.top || '#8ab8e0', o.bot || '#f4e8d0'); L(0.1, () => clouds(t, -900, 4, 1)); L(0.3, () => { if (o.port) for (let i = 0; i < 6; i++) building(-1500 + i * 520, 760, 420, 260 + R(i + 9) * 200, { col: ['#c8a080', '#d8c0a0', '#b88a70'][i % 3], roof: '#5a4a3a' }); });
  L(0.6, () => { g.fillStyle = '#3a7aa8'; g.fillRect(-9000, 760, 18000, 4000); line([[-9000, 760], [9000, 760]], 6); });
  L(1, () => { if (o.ship) ship(o.ship[0], o.ship[1], o.ship[2], t); g.fillStyle = '#2f6a98'; g.fillRect(-9000, 1100, 18000, 4000); for (let i = 0; i < 40; i++) { const wx = -3000 + i * 160 + Math.sin(t * 1.5 + i) * 30, wy = 1000 + (i % 4) * 120; line([[wx, wy], [wx + 40, wy - 16], [wx + 80, wy]], 6, '#bfe0f0'); }
    if (o.dock) { rr(-2000, 1000, 2600, 60, 4); ol('#8a6a4a', 6); for (let i = 0; i < 10; i++) { rr(-1950 + i * 260, 1060, 30, 300, 4); ol('#6a4a2a', 5); } } }); }
function ballroom(t, o = {}) { g.fillStyle = o.wall || '#e8d8b8'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { for (let i = -5; i <= 5; i++) { rr(i * 360 - 60, -300, 120, 1100, 10); ol(o.pil || '#f4ead0', 6); } for (let i = -4; i <= 4; i++) { rr(i * 360 + 60, -100, 240, 560, 120); ol(o.win || '#a8c8e0', 6); }
    for (const cx of [-500, 0, 500]) { line([[cx, -600], [cx, -250]], 5); ell(cx, -230, 110, 40); ol('#e8c860', 5); for (let k = -2; k <= 2; k++) { ell(cx + k * 45, -270 + Math.sin(t * 8 + k) * 2, 8, 14); ol('#ffe8a0', 3); } } });
  L(1, () => { g.fillStyle = o.floor || '#a8704a'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); for (let i = -20; i < 20; i++) line([[i * 200, 1000], [i * 320, 2400]], 3, 'rgba(0,0,0,0.12)'); }); }
function palace(t, o = {}) { ballroom(t, { wall: '#c8b8d8', pil: '#e8dcc0', win: '#8aa0c8', floor: '#7a4a3a' });
  L(1, () => { rr(-360, 640, 720, 50, 8); ol('#6a3a20', 6); rr(-330, 690, 40, 310, 6); ol('#5a3018', 5); rr(290, 690, 40, 310, 6); ol('#5a3018', 5); }); }
function paper(x, y, s, rot, lines2, stamp = 0, tear = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  if (tear > 0) { for (const sx of [-1, 1]) { g.save(); g.translate(sx * 60 * tear, 40 * tear); g.rotate(sx * 0.4 * tear); g.beginPath(); g.moveTo(0, -200); g.lineTo(sx * 150, -200); g.lineTo(sx * 150, 200); g.lineTo(0, 200); for (let k = 0; k < 8; k++) g.lineTo(sx * (k % 2 ? 12 : -4), 200 - k * 50); g.closePath(); ol('#fbf7ea', 5); g.restore(); } g.restore(); return; }
  rr(-150, -200, 300, 400, 8); ol('#fbf7ea', 6); for (let k = 0; k < (lines2 || 6); k++) line([[-110, -140 + k * 45], [100 - (k % 3) * 30, -140 + k * 45]], 5, '#a8a0a0');
  if (stamp > 0) { g.save(); g.rotate(-0.3); g.globalAlpha = Math.min(1, stamp); g.scale(1 + (1 - stamp) * 0.8, 1 + (1 - stamp) * 0.8); rr(-140, -50, 280, 100, 12); ol(null, 0); g.strokeStyle = '#c0392b'; g.lineWidth = 12; g.stroke(); txt('ANULADO', 0, 2, 58, '#c0392b', 0); g.restore(); }
  g.restore(); }
function familyTree(t, k, o = {}) { // own illustrated tree on a parchment map
  g.fillStyle = '#e8d8b0'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.4, () => { g.fillStyle = '#c8b890'; g.beginPath(); g.moveTo(-900, -400); g.bezierCurveTo(-600, -600, -200, -300, -100, 0); g.bezierCurveTo(0, 300, -400, 600, -700, 900); g.lineTo(-1400, 900); g.lineTo(-1400, -400); g.closePath(); ol('#c8b890', 4); txt('AMÉRICA', -800, 200, 60, '#8a7a5a', 0); txt('EUROPA', 700, -200, 60, '#8a7a5a', 0); g.fillStyle = '#c8b890'; g.beginPath(); g.ellipse(800, -100, 360, 300, 0.3, 0, Math.PI * 2); g.fill(); });
  L(1, () => { const nodes = o.nodes || [];
    for (let i = 0; i < nodes.length; i++) { const [x0, y0, x1, y1, lab, col, kk] = nodes[i]; const p = seg(k, kk, kk + 0.25); if (p <= 0) continue; const ex = lerp(x0, x1, p), ey = lerp(y0, y1, p); line([[x0, y0], [ex, ey]], 16, o.dead && i === nodes.length - 1 ? '#6a6a6a' : '#5b4230');
      if (p >= 1) { const off = o.dead && i === nodes.length - 1; circ(x1, y1, 70); ol(off ? '#8a8a8a' : col, 7); txt(lab, x1, y1 + 130, 62, off ? '#6a6a6a' : '#3a2a20', 0); if (!off) for (let q = 0; q < 6; q++) { const a = q + t; circ(x1 + Math.cos(a) * 100, y1 + Math.sin(a) * 100, 10); ol('#6aa84a', 3); } } } }); }
function cradle(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(t * 2.4) * 0.06); g.beginPath(); g.arc(0, -160, 200, 0.1 * Math.PI, 0.9 * Math.PI); g.closePath(); ol('#c8965a', 7); rr(-200, -200, 400, 40, 12); ol('#a8763a', 6);
  circ(-60, -230, 50); ol('#f5d2b3', 6); circ(-75, -235, 6); ol(OUT, 0); circ(-45, -235, 6); ol(OUT, 0); ell(60, -215, 120, 40); ol('#a8c8e8', 6); g.restore(); }
function nursery(t) { g.fillStyle = '#d8e0c8'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9); L(0.6, () => { for (let i = -6; i <= 6; i++) line([[i * 120, -900], [i * 120, 1000]], 10, '#c8d4b8'); rr(-240, -100, 480, 520, 10); ol('#24304a', 8); line([[0, -100], [0, 420]], 6); line([[-240, 160], [240, 160]], 6); circ(130, 0, 40); ol('#f4f0d8', 0); });
  L(1, () => { g.fillStyle = '#9a7a5a'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function cannon(x, y, s, t, fire = -1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-140, -110, 260, 70, 30); ol('#3a3a40', 6); circ(-40, -40, 55); ol('#6a4020', 6); circ(-40, -40, 12); ol('#3a2a14', 4); g.restore(); if (fire >= 0 && fire < 1) puff(x + 140 * s, y - 80 * s, s * 1.4, fire, '#f4e8d0'); }
function battlefield(t, o = {}) { sky(o.top || '#c8b8a0', '#f0e0c0'); L(0.1, () => clouds(t, -900, 3, 1)); L(0.3, () => { g.fillStyle = '#8a9a6a'; g.beginPath(); g.moveTo(-6000, 760); for (let i = 0; i <= 30; i++) g.lineTo(-6000 + i * 400, 620 + R(i + 4) * 140); g.lineTo(6000, 1400); g.lineTo(-6000, 1400); g.closePath(); ol('#8a9a6a', 5); for (let i = 0; i < 5; i++) smoke(-1200 + i * 600, 700, t + i, 1.6); });
  L(1, () => { g.fillStyle = '#a8a870'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 30; i++) { ell(-4000 + i * 300, 1100 + R(i) * 400, 70, 12); ol('#98985e', 0); } }); }
function crown(x, y, s, t, crossed = 0) { g.save(); g.translate(x, y + Math.sin(t * 2) * 10); g.scale(s, s); poly([[-160, 60], [-180, -100], [-90, -10], [0, -140], [90, -10], [180, -100], [160, 60]]); ol('#e8c040', 8); rr(-170, 40, 340, 50, 10); ol('#d8a830', 7); for (const cx of [-90, 0, 90]) { circ(cx, 65, 14); ol(['#c0392b', '#2f5a8a', '#3a8a5a'][(cx / 90 + 1) | 0], 4); }
  if (crossed > 0) { const k = crossed; line([[-200, -160], [lerp(-200, 200, k), lerp(-160, 160, k)]], 30, '#c0392b'); if (k > 0.5) line([[200, -160], [lerp(200, -200, (k - 0.5) * 2), lerp(-160, 160, (k - 0.5) * 2)]], 30, '#c0392b'); } g.restore(); }
function nyStreet(t, o = {}) { sky(o.night ? '#2a3050' : '#a8c8e0', o.night ? '#5a5070' : '#f0e8d8'); L(0.1, () => clouds(t, -900, 3, 1));
  L(0.3, () => { for (let i = 0; i < 8; i++) building(-2000 + i * 520, 860, 440, 900 + R(i + 2) * 700, { col: ['#c8b8a8', '#d8c8b0', '#b8a898'][i % 3], roof: '#5a5a6a', lit: !!o.night, chim: false }); });
  L(1, () => { for (let i = 0; i < 3; i++) building(-1400 + i * 980, 1000, 820, 700, { col: ['#a8644a', '#9a5a44', '#b8745a'][i], roof: '#4a3a3a', door: true, floors: 4, lit: !!o.night }); g.fillStyle = '#8a8a90'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); lamp(-500, 1000, 1.2, o.night ? 1 : 0); lamp(520, 1000, 1.2, o.night ? 1 : 0); }); }
function church(t) { g.fillStyle = '#e8e0d0'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9); L(0.6, () => { for (const wx of [-600, 0, 600]) { g.beginPath(); g.moveTo(wx - 140, 500); g.lineTo(wx - 140, -100); g.arc(wx, -100, 140, Math.PI, 0); g.lineTo(wx + 140, 500); g.closePath(); ol('#a8c0e8', 7); for (let k = 0; k < 3; k++) { circ(wx, -40 + k * 160, 40); ol(['#e8c040', '#c0392b', '#3a8a5a'][k], 4); } } });
  L(1, () => { g.fillStyle = '#b8946a'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); rr(-150, 1000, 300, 3000, 0); ol('#b03a3a', 0); for (let i = 0; i < 6; i++) { const fx2 = -700 + i * 280; if (Math.abs(fx2) < 200) continue; line([[fx2, 1000], [fx2, 880]], 6, '#3a6a3a'); circ(fx2, 860, 30); ol('#f4f4f4', 4); } }); }
function calPage(x, y, s, label, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-110, -120, 220, 240, 10); ol('#fbf7ea', 5); rr(-110, -120, 220, 56, 10); ol('#c0392b', 5); g.font = '900 64px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3a2a40'; g.fillText(label, 0, 30); g.restore(); }
function leaf(x, y, s, a, col) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); ell(0, 0, 20, 10); ol(col, 3); g.restore(); }
function autumnTree(x, y, s, seed, t) { tree(x, y, s, seed, t); for (let i = 0; i < 28; i++) { const a = R(seed * 9 + i) * Math.PI * 2, r = R(seed + i * 3) * 220 * s; circ(x + Math.cos(a) * r, y - 430 * s + Math.sin(a) * r * 0.7, (40 + R(i) * 30) * s); ol(['#e08a30', '#c85a28', '#e8b040', '#b84a28'][i % 4], 4); } }
function park(t, o = {}) { sky(o.top || '#b8c8d8', o.bot || '#f0e0c8'); L(0.08, () => { for (let i = 0; i < 10; i++) { const bx = -1800 + i * 380, bh = 500 + R(i + 1) * 600; rr(bx, 700 - bh, 300, bh, 2); ol('#a8b0c0', 4); for (let r2 = 0; r2 < bh / 70 - 1; r2++) for (let c = 0; c < 4; c++) { rr(bx + 24 + c * 70, 700 - bh + 30 + r2 * 70, 34, 34, 2); ol(o.night ? '#ffe6a3' : '#c8d4e0', 0); } } });
  L(0.1, () => clouds(t, -900, 3, 1));
  L(0.35, () => { g.fillStyle = '#7a9a5a'; g.fillRect(-9000, 700, 18000, 4000); line([[-9000, 700], [9000, 700]], 5); for (let i = 0; i < 9; i++) autumnTree(-2200 + i * 560, 760 + (i % 2) * 30, 0.9, i + 2, t); });
  L(1, () => { g.fillStyle = '#8aaa64'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); g.fillStyle = '#d8c8a0'; g.fillRect(-12000, 1010, 24000, 200); line([[-12000, 1210], [12000, 1210]], 5);
    for (let i = -8; i < 8; i++) { lamp(i * 900 + 300, 1000, 1.2, o.night ? 1 : 0); rr(i * 900 - 120, 880, 240, 24, 6); ol('#6a4020', 5); rr(i * 900 - 110, 904, 16, 96, 4); ol('#3a3a3a', 4); rr(i * 900 + 94, 904, 16, 96, 4); ol('#3a3a3a', 4); }
    for (let i = 0; i < 50; i++) leaf(-4000 + R(i) * 8000, 1030 + R(i + 1) * 170, 1, R(i + 2) * 6, ['#e08a30', '#c85a28', '#e8b040'][i % 3]); });
  screen(() => { for (let i = 0; i < 14; i++) { const fx2 = ((R(i) * W * 1.3 + t * (60 + R(i + 5) * 60)) % (W * 1.3)) - W * 0.15, fy = ((R(i + 3) * H + t * (110 + R(i + 1) * 60)) % H); leaf(fx2, fy, 1.4, t * 2 + i, ['#e08a30', '#c85a28', '#e8b040'][i % 3]); } }); }
// walker with a dog on a leash; leash from right hand to collar (local coords)
function walkDog(d, x, y, h, P, ex, t, dg, o = {}) { const sc = h / 300, flip = !!o.flip; jn(d, x, y, h, P, ex, t, { flip, look: o.look, hold: (hR) => { const lx = (dg[0] - x) / sc * (flip ? -1 : 1), ly = (dg[1] - y) / sc; g.beginPath(); g.moveTo(...hR); g.quadraticCurveTo((hR[0] + lx) / 2, Math.max(hR[1], ly) + (o.sag ?? 40), lx, ly); g.strokeStyle = OUT; g.lineWidth = 9; g.stroke(); g.strokeStyle = '#c0392b'; g.lineWidth = 4; g.stroke(); } }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #74', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(100, y - 60, 880, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, Math.min(50, 1500 / s1.length), '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
// trip: leash wraps the ankles, he tips forward (cut before he lands)
function tripShot(t, u, lt, D, hook = false) { const x = lerp(-260, 60, Math.min(u, 0.55) / 0.55 * 1), k = ease(seg(u, 0.45, 0.95)); camPath([-120, 700, 1.15], [60, 720, 1.3], u); park(t); handheld(t, 4 + 10 * k);
  L(1, () => { const dx = x + lerp(260, -40, k), dg = dog(dx, 1000, 1.0, t, { run: 1, flip: k > 0.3 }); const P = mixPose(pose('walk', t), pose('fall', t), k); P.lean = k * 1.1; walkDog(D, x, 1000, 560, P, k > 0.2 ? 'shock' : 'happy', t, k > 0.3 ? [x + 10, 960] : dg, { sag: k > 0.3 ? 0 : 40 });
    if (k > 0.3) { g.save(); g.strokeStyle = '#c0392b'; g.lineWidth = 7; for (let q = 0; q < 3; q++) { ell(x + 10, 975 - q * 14, 50, 12, 0.2); g.stroke(); } g.restore(); line([[x + 10, 960], dg], 7, '#c0392b'); }
    if (k > 0.6) hatProp(x + 200 * k, 760 + 200 * k, 1.0, k * 6, D.hatColor || '#2b2b2b'); });
  if (k > 0.2) speedLines(t, 'v', k); return k; }
// ---------- shots ----------
// P0 hook: the trip itself (payoff tease) + Napoleon-era crown in a split
sh(0, 0, (t, u, lt) => { const k = tripShot(t, Math.min(1, 0.45 + u * 0.9), lt, OLD); shakeAt(t, st(0) + 0.05, 34); popText('¿UNA CORREA?', 380, lt, 0, '#ffd23f', 110); tag(); }, 1);
sh(0, 0.55, (t, u, lt) => { camPath([0, 620, 0.85], [0, 640, 1.0], u); battlefield(t); L(1, () => { cannon(-420, 1000, 1.2, t, seg(lt, 0, 0.6)); cannon(380, 1000, 1.2, t, seg(lt, 0.3, 0.9)); jn(NAP, 0, 1000, 560, pose('point', t, { armR: -1.6 }), 'determined', t); });
  shakeAt(t, st(0) + dur(0) * 0.55 + 0.1, 24); popText('CONQUISTÓ EUROPA', 380, lt, 0.05, '#fff', 90); tag(); }, 1);
// P1 open loop: park sign at dusk, dog waiting
sh(1, 0, (t, u, lt) => { camPath([0, 720, 1.4], [0, 760, 1.7], u); park(t, { top: '#6a6a90', bot: '#e8b890' }); L(1, () => { dog(-60, 1000, 1.2, t, { sad: true }); hatProp(160, 985, 1.0, 0.2, '#3a3a40'); }); tint('40,20,60', 0.15); popText('¿DÓNDE?', 400, lt, 0.1, '#ffd23f', 130); });
// P2 1803: Jerome arrives by ship
sh(2, 0, (t, u, lt) => { camPath([300, 520, 0.6], [-100, 560, 0.75], u); sea(t, { ship: [lerp(900, 100, ease(u)), 900, 1.0], port: true }); bigText('1803', 380, seg(lt, 0.05, 0.3), '#fff', 130); });
sh(2, 0.45, (t, u, lt) => { camPath([0, 660, 0.9], [60, 650, 1.05], u); sea(t, { dock: true, port: true }); L(1, () => { jn(JER, lerp(-500, -40, ease(seg(u, 0, 0.6))), 1000, 560, pose(u < 0.6 ? 'walk' : 'proud', t), 'happy', t); });
  nameCard('JERÓNIMO, HERMANO DE NAPOLEÓN', seg(lt, 0.2, 0.5), 1580); popText('¡ESTADOS UNIDOS!', 400, lt, 0.1, '#ffd23f', 84); });
// P3 Baltimore: falls in love with Betsy, wedding
sh(3, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 620, 1.15], u); ballroom(t); const k = ease(seg(u, 0, 0.6)); L(1, () => { jn(JER, lerp(-420, -150, k), 1000, 560, pose(k < 1 ? 'walk' : 'proud', t), 'happy', t); jn(BET, 220, 1000, 520, pose('stand', t), k > 0.6 ? 'happy' : 'neutral', t, { flip: true });
    if (k > 0.8) for (let i = 0; i < 4; i++) { const ph = (t * 0.6 + i / 4) % 1; g.globalAlpha = 1 - ph; heart(lerp(-60, 40, R(i)), 420 - ph * 300, 30 + ph * 20); g.globalAlpha = 1; } });
  bigText('BÁLTIMOR', 380, seg(lt, 0.05, 0.3), '#fff', 100); nameCard('BETSY PATTERSON', seg(lt, dur(3) * 0.3, dur(3) * 0.45), 1580); });
sh(3, 0.62, (t, u, lt) => { camPath([0, 600, 1.2], [0, 590, 1.4], u); church(t); L(1, () => { jn(JER, -140, 1000, 560, pose('stand', t, { armL: 0.5, elbL: -0.8 }), 'laugh', t); jn({ ...BET, coat: '#f8f6f0', pants: '#f8f6f0' }, 140, 1000, 520, pose('stand', t, { armR: -0.5, elbR: 0.8 }), 'laugh', t, { flip: true }); for (let i = 0; i < 16; i++) { const ph = (t * 0.5 + R(i)) % 1; circ(-400 + R(i + 1) * 800, -100 + ph * 900, 10); ol(['#ffd23f', '#e8a0b0', '#fff'][i % 3], 3); } });
  popText('¡SE CASAN!', 400, lt, 0.05, '#ffd23f', 120); }, 1);
// P4 Napoleon furious: stamps ANULADO and tears the paper
sh(4, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 620, 1.15], u); palace(t); const k = seg(lt, dur(4) * 0.35, dur(4) * 0.5), tr = seg(lt, dur(4) * 0.7, dur(4) * 0.95);
  L(1, () => { jn(NAP, -200, 1000, 580, k > 0 && k < 1 ? pose('stamp', t) : pose(tr > 0 ? 'shock' : 'no', t), 'angry', t, { talk: true }); paper(180, 560, 0.75, 0.05, 6, k, tr); });
  shakeAt(t, st(4) + dur(4) * 0.45, 30); tint('180,30,30', 0.12 * k); bigText('PARÍS', 380, seg(lt, 0.05, 0.3), '#fff', 100); if (k >= 1) popText('¡ANULADO!', 1520, lt, dur(4) * 0.45, '#ff4a5a', 120); }, 1);
// P5 but there was a son: cradle, then the family branch grows in America
sh(5, 0, (t, u, lt) => { camPath([0, 700, 1.0], [0, 720, 1.2], u); nursery(t); L(1, () => { cradle(80, 1000, 1.3, t); jn(BET, -320, 1000, 540, pose('stand', t, { armR: -0.9, elbR: 0.6 }), 'happy', t); }); popText('UN HIJO', 380, lt, 0.1, '#ffd23f', 120); });
sh(5, 0.5, (t, u, lt) => { camPath([0, 300, 0.5], [-60, 320, 0.56], u); familyTree(t, u * 1.2, { nodes: [[600, -200, 600, -200, 'JERÓNIMO', '#2a3a6a', 0], [600, -200, -700, 200, 'HIJO', '#c8a060', 0.1]] }); popText('…EN AMÉRICA', 380, lt, 0.1, '#fff', 100); });
// P6 75 years later: great-grandson born 1878
sh(6, 0, (t, u, lt) => { camPath([0, 300, 0.5], [-100, 360, 0.56], u); familyTree(t, 0.4 + u * 0.8, { nodes: [[600, -200, 600, -200, 'JERÓNIMO', '#2a3a6a', 0], [600, -200, -700, 0, 'HIJO', '#c8a060', 0], [-700, 0, -500, 400, 'NIETO', '#b0303a', 0.3], [-500, 400, -800, 800, 'BISNIETO', '#5a4636', 0.6]] });
  bigText('1878', 380, seg(lt, 0.05, 0.3), '#fff', 130); if (lt > dur(6) * 0.5) nameCard('JERÓNIMO NAPOLEÓN CARLOS BONAPARTE', seg(lt, dur(6) * 0.5, dur(6) * 0.65), 1580); });
// P7 father: West Point cadet -> Crimea with cannons
sh(7, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 640, 1.05], u); sea(t, { port: true }); L(1, () => { g.fillStyle = '#8aaa64'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); for (let i = 0; i < 5; i++) jn({ ...DAD, pants: '#e8e0cc', seed: 10 + i }, -700 + i * 350 + lerp(-60, 60, u), 1000, 500, pose('walk', t + i * 0.1), i === 2 ? 'determined' : 'neutral', t); });
  popText('WEST POINT', 380, lt, 0.1, '#fff', 110); nameCard('SU PADRE', seg(lt, 0.3, 0.6), 1580); });
sh(7, 0.5, (t, u, lt) => { camPath([-100, 640, 0.85], [100, 640, 0.95], u); battlefield(t); L(1, () => { cannon(-450, 1000, 1.2, t, seg(lt, 0.1, 0.7)); jn(DAD, -40, 1000, 560, pose('point', t, { armR: -1.7 }), 'determined', t); crowdRow(t, 300, 1060, 2, 430, 190, { cast: [DAD], pose: () => 'run', expr: () => 'determined', noflip: true }); });
  shakeAt(t, st(7) + dur(7) * 0.5 + 0.15, 26); popText('CRIMEA', 380, lt, 0.05, '#ffd23f', 130); }, 1);
// P8 heir of the Bonapartes... crown crossed out
sh(8, 0, (t, u, lt) => { camPath([0, 600, 0.95], [0, 600, 1.1], u); palace(t); L(1, () => { crown(0, 560, 1.2, t, seg(lt, dur(8) * 0.15, dur(8) * 0.4)); jn(JNCN, -330, 1000, 520, pose('point', t, { armR: -1.3 }), seg(lt, 0, dur(8) * 0.3) < 1 ? 'happy' : 'sad', t); });
  popText('EXCLUIDOS', 380, lt, dur(8) * 0.15, '#ff4a5a', 110); if (lt > dur(8) * 0.55) nameCard('IBA A SER EL HEREDERO', seg(lt, dur(8) * 0.55, dur(8) * 0.7), 1580); });
// P9 instead of a throne: a quiet life in New York
sh(9, 0, (t, u, lt) => { const x = lerp(-500, 300, ease(u)); camTo(x * 0.6, 640, 0.85); nyStreet(t); L(1, () => { jn(JNC, x, 1000, 540, pose('walk', t), 'happy', t); crowdRow(t, -1300, 1250, 4, 480, 800, { pose: () => 'walk', noflip: true }); });
  bigText('NUEVA YORK', 380, seg(lt, 0.05, 0.3), '#fff', 100); popText('SIN PALACIOS', 520, lt, dur(9) * 0.45, '#ffd23f', 80); });
// P10 1914 wedding with Blanche; no children (empty cradle)
sh(10, 0, (t, u, lt) => { camPath([0, 620, 1.05], [0, 600, 1.25], u); church(t); L(1, () => { jn(JNCN, -140, 1000, 560, pose('stand', t, { armL: 0.5, elbL: -0.8 }), 'laugh', t); jn(WED, 140, 1000, 520, pose('stand', t, { armR: -0.5, elbR: 0.8 }), 'laugh', t, { flip: true }); for (let i = 0; i < 12; i++) { const ph = (t * 0.5 + R(i)) % 1; circ(-400 + R(i + 1) * 800, -100 + ph * 900, 10); ol(['#ffd23f', '#e8a0b0', '#fff'][i % 3], 3); } });
  bigText('1914', 380, seg(lt, 0.05, 0.3), '#fff', 130); nameCard('BLANCHE', seg(lt, 0.4, 0.7), 1580); });
sh(10, 0.6, (t, u, lt) => { camPath([0, 760, 1.3], [0, 770, 1.55], u); nursery(t); L(1, () => { g.save(); g.translate(0, 1000); g.scale(1.3, 1.3); g.beginPath(); g.arc(0, -160, 200, 0.1 * Math.PI, 0.9 * Math.PI); g.closePath(); ol('#c8965a', 7); rr(-200, -200, 400, 40, 12); ol('#a8763a', 6); g.restore(); });
  popText('SIN HIJOS', 400, lt, 0.05, '#fff', 120); });
// P11 survived two world wars: calendar pages fly 1914..1945
sh(11, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 650, 1.05], u); nyStreet(t, { night: lt > dur(11) * 0.5 }); L(1, () => { jn(OLD, 0, 1000, 560, pose('proud', t), 'grin', t);
    const yrs = ['1914', '1918', '1929', '1939', '1945']; for (let i = 0; i < 5; i++) { const ph = seg(lt, i * dur(11) / 6, i * dur(11) / 6 + 0.9); if (ph > 0 && ph < 1) calPage(lerp(-500, 700, ph), lerp(250, -150, ph), 0.9, yrs[i], ph * 3); } });
  popText('2 GUERRAS MUNDIALES', 380, lt, 0.1, '#fff', 76); if (lt > dur(11) * 0.6) popText('¡Y SIGUE AHÍ!', 1500, lt, dur(11) * 0.6, '#ffd23f', 90); });
// P12 re-hook
sh(12, 0, (t, u, lt) => { camPath([0, 700, 1.0], [0, 660, 1.4], u); park(t, { top: '#3a3a60', bot: '#8a6a7a', night: true }); L(1, () => { walkDog(OLD, -120, 1000, 560, pose('shock', t), 'scared', t, dog(200, 1000, 1.0, t, { sad: true })); }); tint('60,10,30', 0.25); shakeAt(t, st(12) + 0.1, 26); popText('TODO SALIÓ MAL', 400, lt, 0.05, '#ff4a5a', 100); }, 1);
// P13 Nov 1945: walks his dog in Central Park
sh(13, 0, (t, u, lt) => { const x = lerp(-600, 200, ease(u)); camTo(x + 120, 660, 0.9); park(t); L(1, () => { const dg = dog(x + 300, 1000, 1.0, t, { run: 1 }); walkDog(OLD, x, 1000, 560, pose('walk', t), 'happy', t, dg); });
  bigText('NOVIEMBRE, 1945', 380, seg(lt, 0.05, 0.3), '#fff', 90); popText('CENTRAL PARK', 520, lt, dur(13) * 0.45, '#ffd23f', 100); tag(); });
// P14 one step... trips on the leash
sh(14, 0, (t, u, lt) => { tripShot(t, u, lt, OLD); popText('UN PASO…', 380, lt, 0.05, '#fff', 100); if (u > 0.6) popText('¡LA CORREA!', 520, lt, dur(14) * 0.6, '#ff4a5a', 110); shakeAt(t, st(14) + dur(14) * 0.8, 30); }, 1);
// P15 the last American Bonaparte hits the ground: cut to dust + hat rolling + dog
sh(15, 0, (t, u, lt) => { camPath([0, 820, 1.3], [0, 840, 1.5], u); park(t); L(1, () => { puff(-120, 1000, 2.0, seg(lt, 0, 0.9)); hatProp(lerp(-60, 260, easeOut(seg(lt, 0, 1.2))), 985, 1.1, lt * 5, '#3a3a40'); dog(-420, 1000, 1.0, t, { sad: true }); });
  shakeAt(t, st(15) + 0.05, 40); nameCard('EL ÚLTIMO BONAPARTE DE AMÉRICA', seg(lt, 0.3, 0.6), 1580); }, 1);
// P16 died from that fall; 67 years old — empty bench, leash and hat
sh(16, 0, (t, u, lt) => { camPath([0, 760, 1.1], [0, 780, 1.3], u); park(t, { top: '#7a7a98', bot: '#d8b8a0' }); L(1, () => { rr(-200, 880, 400, 26, 6); ol('#6a4020', 5); hatProp(-60, 868, 1.0, 0, '#3a3a40'); line([[40, 880], [120, 960], [200, 990], [300, 1000]], 7, '#c0392b'); }); tint('20,20,60', 0.2);
  if (lt > dur(16) * 0.4) popText('67 AÑOS', 420, lt, dur(16) * 0.4, '#ffd23f', 130); });
// P17 the American branch goes out
sh(17, 0, (t, u, lt) => { camPath([0, 300, 0.5], [-200, 450, 0.6], u); familyTree(t, 2, { dead: seg(lt, 0.4, 0.5) > 0, nodes: [[600, -200, 600, -200, 'JERÓNIMO', '#2a3a6a', 0], [600, -200, -700, 0, 'HIJO', '#c8a060', 0], [-700, 0, -500, 400, 'NIETO', '#b0303a', 0], [-500, 400, -800, 800, 'BISNIETO', '#5a4636', 0]] });
  popText('FIN DE LA RAMA', 380, lt, 0.5, '#ff4a5a', 100); });
// P18 payoff: Napoleon conquers… vs walk with the dog
sh(18, 0, (t, u, lt) => { camPath([0, 620, 0.85], [0, 620, 0.95], u); battlefield(t); L(1, () => { cannon(-420, 1000, 1.2, t, seg(lt, 0, 0.6)); jn(NAP, 60, 1000, 580, pose('proud', t), 'smug', t); }); shakeAt(t, st(18) + 0.1, 20); popText('MEDIO CONTINENTE…', 400, lt, 0.1, '#fff', 84); }, 1);
sh(18, 0.5, (t, u, lt) => { const x = lerp(-200, 100, u); camPath([0, 700, 1.0], [0, 700, 1.2], u); park(t); L(1, () => { const dg = dog(x + 300, 1000, 1.0, t, { run: 1 }); walkDog(OLD, x, 1000, 560, pose('walk', t), 'happy', t, dg); }); popText('…Y UN PASEO CON SU PERRO', 420, lt, 0.05, '#ffd23f', 66); });
// P19 question: split Waterloo / Central Park
sh(PH.length - 1, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 640, 1.0], u);
  g.save(); g.beginPath(); g.rect(0, 0, W, H / 2); g.clip(); camTo(0, 1107, 0.75); battlefield(t); L(1, () => { cannon(-300, 1000, 1.4, t, (lt * 0.8) % 1); jn(NAP, 250, 1000, 560, pose('point', t, { armR: -1.6 }), 'determined', t, { flip: true }); }); g.restore();
  g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); camTo(0, 13, 0.75); park(t); L(1, () => { const dg = dog(180 + 40 * u, 1000, 1.1, t, { run: 1 }); walkDog(OLD, -200 + 40 * u, 1000, 560, pose('walk', t), 'happy', t, dg); }); g.restore();
  screen(() => { line([[0, H / 2], [W, H / 2]], 12); const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, H / 2); g.scale(k, k); rr(-120, -70, 240, 140, 30); ol('#c0392b', 8); txt('VS', 0, 4, 90, '#fff', 0); g.restore(); txt('¿WATERLOO', W / 2, 330, 90, '#fff', 16); txt('O CENTRAL PARK?', W / 2, H / 2 + 150, 84, '#ffd23f', 16); }); tag(seg(lt, 0.3, 0.6)); });
function heart(x, y, r) { g.beginPath(); g.moveTo(x, y + r * 0.6); g.bezierCurveTo(x - r * 1.6, y - r * 0.4, x - r * 0.5, y - r * 1.4, x, y - r * 0.5); g.bezierCurveTo(x + r * 0.5, y - r * 1.4, x + r * 1.6, y - r * 0.4, x, y + r * 0.6); ol('#e84a6a', 4); }

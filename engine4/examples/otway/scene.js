// Thomas Otway (1652–1685): dramaturgo inglés; según el relato más famoso, murió atragantado con el primer bocado de pan tras días de hambre (engine4). Own designs; death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree, building, lamp } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, smoke, CROWD } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const OTW = { skin: '#f2c9a0', hair: '#6a4426', hairStyle: 'curly', coat: '#7a2f3a', pants: '#3a2a2a', shoes: '#1b1b1b', seed: 1 };
const POOR = { ...OTW, coat: '#6a5a4a', pants: '#3a3430', seed: 2 };
const SOLD = { ...OTW, coat: '#b0302a', pants: '#2a2a3a', hat: 'cap', hatColor: '#1a1a1a', seed: 3 };
const ACT = { skin: '#f5d2b3', hair: '#2b1d14', hairStyle: 'bun', dress: true, coat: '#3a6a9a', pants: '#3a6a9a', shoes: '#1b1b1b', seed: 4 };
const GENT = { skin: '#e8b98f', hair: '#999', hairStyle: 'curly', hat: 'plume', hatColor: '#2a2a3a', plume: '#e8e0cc', coat: '#2f4a6a', pants: '#2a2a30', shoes: '#1b1b1b', mustache: true, seed: 5 };
const CRED = (i) => ({ skin: ['#e0a97f', '#f2c9a0', '#c98e62'][i % 3], hair: '#2b1d14', hairStyle: 'side', hat: ['top', 'bowler', 'top'][i % 3], coat: ['#3a3a40', '#4a3a2a', '#2f3b2f'][i % 3], pants: '#222', shoes: '#111', mustache: i % 2 === 0, seed: 30 + i });
const CREDS = [0, 1, 2, 3].map(CRED);
const AUD = CROWD;
// ---------- props ----------
function curtains(o = 0) { const k = o; g.fillStyle = '#9a1f2a'; for (const sx of [-1, 1]) { g.beginPath(); const x0 = sx * 1400, x1 = sx * lerp(120, 620, k); g.moveTo(x0, -900); g.lineTo(x1, -900); g.quadraticCurveTo(x1 + sx * 80, 200, x1 + sx * 40, 1000); g.lineTo(x0, 1000); g.closePath(); ol('#9a1f2a', 6);
  for (let i = 1; i < 5; i++) { const xx = lerp(x1, x0, i / 5); line([[xx, -900], [xx, 1000]], 4, 'rgba(60,0,10,0.45)'); } } rr(-1400, -980, 2800, 140, 10); ol('#7a1520', 6); for (let i = 0; i < 14; i++) { circ(-1300 + i * 200, -840, 40); ol('#e8b830', 4); } }
function stage(t, o = {}) { g.fillStyle = '#2a1e2e'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { rr(-900, -400, 1800, 1300, 4); ol('#4a3a5a', 6); for (let i = 0; i < 3; i++) { tree(-500 + i * 500, 900, 0.8, i + 3, t); } });
  L(1, () => { g.fillStyle = '#7a5a3a'; g.fillRect(-9000, 1000, 18000, 160); line([[-9000, 1000], [9000, 1000]], 6); for (let i = -10; i < 10; i++) line([[i * 200, 1000], [i * 200, 1160]], 3, 'rgba(0,0,0,0.25)');
    for (let i = -6; i <= 6; i++) { ell(i * 220, 1010, 30, 14); ol(o.lit === false ? '#5a4a3a' : '#ffe08a', 3); } g.fillStyle = '#1a1420'; g.fillRect(-9000, 1160, 18000, 3000); curtains(o.open ?? 1); });
  if (o.spot) screen(() => { const gr = g.createRadialGradient(W / 2 + (o.spx || 0), H * 0.55, 60, W / 2 + (o.spx || 0), H * 0.55, 520); gr.addColorStop(0, 'rgba(255,240,200,0.0)'); gr.addColorStop(1, `rgba(10,5,20,${o.spot})`); g.fillStyle = gr; g.fillRect(0, 0, W, H); }); }
function audience(t, y, mood, n = 7, h = 420, off = 0) { crowdRow(t, -1000, y, n, h, 330, { cast: AUD, off, pose: () => mood === 'clap' ? 'clap' : mood === 'point' ? 'point' : 'stand', expr: () => mood === 'clap' ? 'laugh' : mood === 'point' ? 'laugh' : 'neutral', look: 0, noflip: true }); }
function study(t, o = {}) { g.fillStyle = o.wall || '#6a5040'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { rr(-260, -60, 520, 560, 10); ol('#24304a', 8); line([[0, -60], [0, 500]], 6); line([[-260, 220], [260, 220]], 6); circ(130, 60, 45); ol('#f4f0d8', 0);
    for (let i = 0; i < 6; i++) { rr(-900 + i * 70, 100 + (i % 2) * 20, 55, 260, 4); ol(['#8a2a22', '#2f5a8a', '#3a6a4a', '#c8961a'][i % 4], 4); } rr(-940, 360, 460, 24, 4); ol('#5a3a22', 4); });
  L(1, () => { g.fillStyle = '#4a3428'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function desk(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); rr(-300, -330, 600, 50, 8); ol('#6a4020', 6); rr(-280, -280, 40, 280, 6); ol('#5a3418', 5); rr(240, -280, 40, 280, 6); ol('#5a3418', 5);
  for (let i = 0; i < (o.pages ?? 3); i++) { rr(-200 + i * 30, -350 - i * 6, 150, 20, 3); ol('#f4ecd0', 3); }
  if (o.candle !== false) { rr(170, -420, 30, 90, 4); ol('#f4ecd0', 4); if (!o.out) { ell(185, -440 + Math.sin(t * 9) * 2, 12, 22); ol('#ffd060', 3); } else smoke(185, -430, t, 0.6); } g.restore(); }
function quill(x, y, s, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(30, -90, 10, -200); g.quadraticCurveTo(-20, -100, 0, 0); ol('#f8f6ee', 4); line([[0, 0], [10, -200]], 3); g.restore(); }
function letter(x, y, s, rot = 0, col = '#f4ecd0') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-70, -48, 140, 96, 6); ol(col, 4); line([[-70, -48], [0, 10], [70, -48]], 4); circ(0, 10, 12); ol('#c0392b', 3); g.restore(); }
function heart(x, y, s, broken = 0) { g.save(); g.translate(x, y); g.scale(s, s); for (const sx of [-1, 1]) { g.save(); g.translate(sx * broken * 40, broken * 30); g.rotate(sx * broken * 0.4); g.beginPath(); g.moveTo(0, 70); g.bezierCurveTo(sx * -10, 40, sx * 120, -20, sx * 60, -70); g.bezierCurveTo(sx * 20, -100, 0, -60, 0, -40); g.lineTo(sx * 15, 0); g.closePath(); ol('#e0405a', 6); g.restore(); } g.restore(); }
function coin(x, y, s, gold = 1) { circ(x, y, 30 * s); ol(gold ? '#f2c23a' : '#c8ccd2', 5); circ(x, y, 18 * s); ol(gold ? '#e0a820' : '#a8acb2', 3); }
function bread(x, y, s, rot = 0, bite = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ell(0, 0, 90, 50); ol('#d89a4a', 6); for (let i = -1; i <= 1; i++) line([[i * 40 - 15, -30], [i * 40 + 15, -5]], 5, '#b0702a'); if (bite) { circ(85, -20, 34); g.fillStyle = '#0000'; g.save(); g.globalCompositeOperation = 'destination-out'; circ(85, -20, 34); g.fill(); g.restore(); } g.restore(); }
function ship(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 1.5) * 8); g.rotate(Math.sin(t * 1.2) * 0.03); g.scale(s, s); g.beginPath(); g.moveTo(-420, -120); g.lineTo(420, -120); g.quadraticCurveTo(380, 40, 300, 60); g.lineTo(-300, 60); g.quadraticCurveTo(-400, 40, -420, -120); g.closePath(); ol('#6a4020', 7);
  line([[-400, -80], [400, -80]], 5, '#e8b830'); for (const mx of [-180, 160]) { line([[mx, -120], [mx, -820]], 12, '#5a3418'); g.beginPath(); g.moveTo(mx - 160, -760); g.quadraticCurveTo(mx + 40 + Math.sin(t * 2) * 20, -600, mx - 160, -380); g.lineTo(mx + 160, -380); g.quadraticCurveTo(mx + 260 + Math.sin(t * 2) * 20, -580, mx + 160, -760); g.closePath(); ol('#f4ecd8', 5); }
  g.beginPath(); g.moveTo(160, -820); g.lineTo(260, -790); g.lineTo(160, -760); g.closePath(); ol('#c0392b', 4); g.restore(); }
function sea(t, y0 = 1000) { g.fillStyle = '#4a7aa0'; g.fillRect(-9000, y0, 18000, 4000); line([[-9000, y0], [9000, y0]], 6); for (let i = 0; i < 40; i++) { const x = ((-3000 + i * 160 + t * 50 * (i % 2 ? 1 : -1)) % 6000) - 1500, y = y0 + 60 + (i % 8) * 90; line([[x, y], [x + 60, y - 12], [x + 120, y]], 5, 'rgba(255,255,255,0.45)'); } }
function windmill(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-90, 0], [90, 0], [55, -360], [-55, -360]]); ol('#c8a878', 6); poly([[-70, -360], [70, -360], [0, -440]]); ol('#7a3a2a', 6); rr(-25, -90, 50, 90, 20); ol('#5a3a22', 5);
  g.translate(0, -380); g.rotate(t * 0.8); for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); rr(-14, 0, 28, 300, 4); ol('#8a6a4a', 5); rr(14, 60, 60, 220, 4); ol('#efe6d0', 4); } circ(0, 0, 18); ol('#3a2a1a', 4); g.restore(); }
function fieldNL(t) { sky('#8ab8e0', '#e8eef0'); L(0.1, () => clouds(t, -900, 5, 1)); L(0.3, () => { g.fillStyle = '#8aa878'; g.fillRect(-9000, 860, 18000, 200); windmill(-600, 900, 0.9, t); windmill(650, 880, 0.7, t + 1); });
  L(1, () => { g.fillStyle = '#9fb27e'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 40; i++) { ell(-6000 + i * 300, 1100 + R(i) * 400, 50, 10); ol('#8aa06b', 0); } }); }
function towerLondon(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-260, -420, 520, 420, 2); ol('#cfc4a8', 6); for (const tx of [-260, 260]) { rr(tx - 60, -540, 120, 540, 2); ol('#c4b898', 6); g.beginPath(); g.arc(tx, -540, 60, Math.PI, 0); g.closePath(); ol('#8a9098', 5); line([[tx, -600], [tx, -660]], 5); }
  for (let i = 0; i < 7; i++) rr(-250 + i * 75, -450, 40, 30, 2), ol('#cfc4a8', 4); for (let i = 0; i < 3; i++) { rr(-140 + i * 110, -320, 40, 70, 18); ol('#4a4a5a', 4); } g.restore(); }
function street(t, o = {}) { const night = o.night || 0; sky(night ? '#2a3050' : '#9cb0c8', night ? '#5a5a7a' : '#e8dcc8'); L(0.1, () => clouds(t, -900, 3, 1));
  L(0.3, () => { if (o.tower !== undefined) { for (let i = 0; i < 6; i++) if (i < 2 || i > 3) building(-1600 + i * 560, 880, 460, 500 + R(i) * 200, { col: '#c8b090', roof: '#5a4a4a', lit: night > 0 }); towerLondon(o.tower, 900, 1.3); } else for (let i = 0; i < 6; i++) building(-1600 + i * 560, 880, 460, 600 + R(i) * 300, { col: ['#d8c8a8', '#c8b090', '#b8a890'][i % 3], roof: '#5a4a4a', lit: night > 0 }); });
  L(0.7, () => { if (o.tower === undefined) for (let i = 0; i < 4; i++) building(-1500 + i * 820, 980, 620, 520 + R(i + 9) * 200, { col: ['#a8987a', '#9a8a70'][i % 2], roof: '#4a3a3a', door: true, lit: night > 0 }); });
  L(1, () => { g.fillStyle = '#8a8478'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = -40; i < 40; i++) for (let j = 0; j < 6; j++) { rr(i * 140 + (j % 2) * 70, 1030 + j * 70, 120, 50, 10); ol('#9a9488', 2); } lamp(-600, 1000, 1.2, night); lamp(700, 1000, 1.2, night); });
  if (night) screen(() => { g.fillStyle = `rgba(15,10,40,${0.25 * night})`; g.fillRect(0, 0, W, H); }); }
function tavern(t, o = {}) { g.fillStyle = '#4a3428'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { for (let i = -4; i <= 4; i++) { rr(i * 380 - 20, -800, 40, 1800, 4); ol('#3a2418', 4); } rr(-1600, -120, 3200, 40, 4); ol('#3a2418', 4); for (let i = 0; i < 8; i++) { ell(-900 + i * 260, -160, 50, 70); ol('#8a5a2a', 5); }
    rr(-260, 60, 520, 420, 10); ol('#1a2440', 8); line([[0, 60], [0, 480]], 6); line([[-260, 270], [260, 270]], 6); towerLondon(0, 470, 0.35); });
  L(1, () => { g.fillStyle = '#3a2a1e'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); for (let i = -20; i < 20; i++) line([[i * 240, 1000], [i * 360, 2400]], 3, 'rgba(0,0,0,0.25)'); rr(-900, 700, 520, 40, 6); ol('#6a4020', 6); rr(-880, 740, 30, 260, 4); ol('#5a3418', 4); rr(-430, 740, 30, 260, 4); ol('#5a3418', 4); });
  if (o.dark) screen(() => { g.fillStyle = `rgba(10,5,20,${o.dark})`; g.fillRect(0, 0, W, H); }); }
function bakery(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-260, -230, 520, 230, 8); ol('#8a5a2a', 6); for (let i = 0; i < 5; i++) bread(-190 + i * 95, -260, 0.45, 0.2 * (i % 2)); line([[-270, -230], [-270, -620]], 10, '#5a3a1a'); line([[270, -230], [270, -620]], 10, '#5a3a1a');
  poly([[-320, -620], [320, -620], [280, -500], [-280, -500]]); ol('#d8b060', 6); for (let i = 0; i < 6; i++) { rr(-300 + i * 100, -620, 50, 120, 0); g.fillStyle = 'rgba(192,57,43,0.6)'; g.fill(); } g.restore(); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #67', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { screen(() => { g.globalAlpha = a; rr(120, y - 60, 840, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, 56, '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
const otw = (x, y, h, P, ex, t, o = {}) => person(x, y, h, o.d || OTW, P, { expr: ex, look: o.look ?? 0, talk: o.talk, sweat: o.sweat, hold: o.hold }, t, o.flip);
// ---------- shots ----------
// P0 hook: applause on stage... then the bread
sh(0, 0, (t, u, lt) => { camPath([0, 560, 0.75], [0, 620, 0.9], u); stage(t); L(1, () => { otw(0, 1000, 560, pose('proud', t), 'grin', t); audience(t, 1500, 'clap', 7, 520); });
  popText('OBRA FAMOSÍSIMA', 380, lt, 0, '#fff', 90); tag(); });
sh(0, 0.55, (t, u, lt) => { camPath([0, 700, 1.1], [0, 700, 1.4], u); tavern(t); L(1, () => { otw(0, 1000, 600, pose('carry', t), 'scared', t, { sweat: true }); bread(0, 640, 1.0, Math.sin(t * 6) * 0.1); });
  shakeAt(t, st(0) + dur(0) * 0.6, 18); popText('…Y LO MATÓ UN PAN', 420, lt, 0.05, '#ff4a5a', 86); tag(); }, 1);
// P1 London 1670: walks to the theatre
sh(1, 0, (t, u, lt) => { const x = lerp(-500, 400, ease(u)); camTo(x, 620, 0.8); street(t); L(1, () => { otw(x, 1000, 560, pose('walk', t), 'happy', t); crowdRow(t, -1200, 1250, 3, 500, 1100, { pose: () => 'walk', noflip: true }); });
  bigText('LONDRES, 1670', 380, seg(lt, 0.05, 0.3), '#fff', 100); nameCard('THOMAS OTWAY', seg(lt, 0.6, 0.9), 1620); });
// P2 first performance: freezes, audience laughs
sh(2, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 660, 1.1], u); stage(t, { spot: 0.6 }); const k = seg(lt, 0, dur(2) * 0.4); L(1, () => { otw(0, 1000, 560, k < 1 ? pose('plead', t) : pose('cover', t), k < 1 ? 'talk' : 'scared', t, { talk: k < 1, sweat: k >= 1 }); });
  if (k >= 1) popText('…', 420, lt, dur(2) * 0.4, '#fff', 140); });
sh(2, 0.6, (t, u, lt) => { camPath([0, 1000, 0.72], [0, 1020, 0.8], u); stage(t); L(1, () => { otw(0, 1000, 500, pose('cover', t), 'scared', t, { sweat: true }); audience(t, 1550, 'point', 7, 520, 2); }); popText('¡SE LE OLVIDÓ!', 420, lt, 0.1, '#ffd23f', 90); });
// P3 quits acting, writes at the desk
sh(3, 0, (t, u, lt) => { camPath([-100, 640, 0.9], [0, 660, 1.05], u); study(t); L(1, () => { desk(80, 1000, 1.0, t); otw(-120, 1000, 560, pose('write', t, { elbR: 1.6 + Math.sin(t * 9) * 0.25 }), 'determined', t, { flip: false });
    quill(110 + Math.sin(t * 9) * 12, 640, 0.6, 0.3); for (let i = 0; i < 3; i++) { const ph = (lt * 0.7 + i / 3) % 1; letter(lerp(150, 500, ph), lerp(650, 300, ph), 0.6, ph * 3, '#f4ecd0'); } }); popText('A ESCRIBIR', 420, lt, 0.3, '#fff', 100); });
// P4 full theatre, applause
sh(4, 0, (t, u, lt) => { camPath([0, 1000, 0.65], [0, 900, 0.8], u); stage(t); L(1, () => { person(-200, 1000, 520, ACT, pose('proud', t), { expr: 'smile' }, t); person(220, 1000, 520, CRED(1), pose('point', t), { expr: 'talk', talk: true }, t, true);
    audience(t, 1450, 'clap', 7, 480); audience(t, 1650, 'clap', 7, 520, 3); }); popText('¡LLENO TOTAL!', 380, lt, 0.2, '#ffd23f', 100); });
// P5 falls in love with the actress
sh(5, 0, (t, u, lt) => { camPath([0, 660, 0.9], [100, 680, 1.05], u); stage(t, { spot: 0.5, spx: 200 }); L(1, () => { person(260, 1000, 560, ACT, pose('proud', t), { expr: 'smug' }, t, true); otw(-320, 1000, 560, pose('plead', t), 'happy', t, { look: 1 });
    heart(-200, 520 - Math.abs(Math.sin(t * 4)) * 20, 0.6 + Math.sin(t * 6) * 0.05); }); nameCard('LA ACTRIZ MÁS FAMOSA', seg(lt, 0.3, 0.6), 1600); });
// P6 letters for years; she tosses them away
sh(6, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 660, 1.0], u); study(t, { wall: '#5a4050' }); L(1, () => { desk(0, 1000, 1.0, t, { pages: 6 }); otw(-260, 1000, 560, pose('write', t, { elbR: 1.6 + Math.sin(t * 9) * 0.25 }), 'happy', t);
    for (let i = 0; i < 6; i++) { const ph = (lt * 0.5 + i / 6) % 1; letter(lerp(-100, 900, ph), lerp(650, 200, ph) + Math.sin(ph * 9) * 40, 0.55, ph * 2); } }); popText('AÑOS DE CARTAS', 380, lt, 0.1, '#fff', 90); });
sh(6, 0.55, (t, u, lt) => { camPath([0, 660, 0.95], [0, 680, 1.05], u); stage(t, { open: 1 }); const k = seg(lt, 0.2, 1.0); L(1, () => { person(0, 1000, 560, ACT, pose('no', t), { expr: 'smug' }, t);
    for (let i = 0; i < 5; i++) letter(lerp(60, 200 + i * 120, k), lerp(700, 1000 - i * 10, easeIn(k)), 0.5, k * (2 + i)); }); popText('NI CASO', 420, lt, 0.2, '#ff4a5a', 110); });
// P7 broken heart -> soldier, ship to Holland
sh(7, 0, (t, u, lt) => { camPath([0, 600, 0.85], [0, 640, 0.95], u); sky('#7a8aa8', '#c8ccd8'); L(0.1, () => clouds(t, -900, 4, 1)); L(1, () => { sea(t, 1000); ship(80, 1010, 0.9, t); otw(-60, 870, 360, pose('stand', t), 'sad', t, { d: SOLD }); heart(-60, 380, 0.55, ease(seg(lt, 0.1, 0.8))); });
  popText('CORAZÓN ROTO', 380, lt, 0.1, '#fff', 90); });
sh(7, 0.5, (t, u, lt) => { const x = lerp(-300, 300, u); camTo(x, 640, 0.8); fieldNL(t); L(1, () => crowdRow(t, x - 600, 1000, 5, 520, 300, { cast: [SOLD, { ...SOLD, seed: 7 }, { ...SOLD, seed: 8, mustache: true }], pose: () => 'walk', expr: () => 'neutral', noflip: true })); nameCard('SOLDADO EN HOLANDA', seg(lt, 0.2, 0.5), 1600); });
// P8 returns broke, writes masterpiece
sh(8, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 680, 1.1], u); study(t); L(1, () => { desk(80, 1000, 1.0, t, { pages: 8 }); otw(-150, 1000, 560, pose('write', t, { elbR: 1.6 + Math.sin(t * 11) * 0.3 }), 'determined', t, { d: POOR }); quill(110 + Math.sin(t * 11) * 14, 640, 0.6, 0.3); });
  if (lt < dur(8) * 0.45) popText('SIN UN CENTAVO', 400, lt, 0.1, '#fff', 90); else nameCard('"VENECIA PRESERVADA"', seg(lt, dur(8) * 0.45, dur(8) * 0.6), 1600); });
// P9 huge hit... money flies away
sh(9, 0, (t, u, lt) => { camPath([0, 900, 0.7], [0, 900, 0.8], u); stage(t); L(1, () => { otw(0, 1000, 520, pose('proud', t), 'grin', t); audience(t, 1450, 'clap', 7, 480, 1); audience(t, 1650, 'clap', 7, 520, 4); }); popText('¡ÉXITO ENORME!', 380, lt, 0.1, '#ffd23f', 100); });
sh(9, 0.55, (t, u, lt) => { camPath([0, 640, 0.95], [0, 660, 1.05], u); street(t); L(1, () => { otw(0, 1000, 560, pose('shock', t), 'shock', t, { d: POOR });
    for (let i = 0; i < 8; i++) { const ph = (lt * 0.8 + i / 8) % 1; coin(lerp(0, 700 * (i % 2 ? 1 : -1), ph), lerp(620, -100, ph) + Math.sin(ph * 8 + i) * 30, 0.9); } }); popText('…SE VA VOLANDO', 400, lt, 0.1, '#ff4a5a', 90); });
// P10 creditors chase him; he hides
sh(10, 0, (t, u, lt) => { const x = lerp(-600, 700, u); camTo(x - 120, 660, 0.75); street(t, { night: 0.5 }); L(1, () => { otw(x + 200, 1000, 520, pose('run', t), 'scared', t, { d: POOR, sweat: true });
    crowdRow(t, x - 700, 1000, 4, 520, 250, { cast: CREDS, pose: () => 'run', expr: () => 'angry', noflip: true }); }); speedLines(t, 'h', 0.5); popText('DEUDAS', 420, lt, 0.2, '#ff4a5a', 110); }, 1);
// P11 1685 tavern by the Tower of London
sh(11, 0, (t, u, lt) => { camPath([0, 300, 0.7], [0, 560, 0.85], u); street(t, { tower: 0, night: 0.3 }); L(1, () => { building(-1300, 1000, 640, 520, { col: '#a8987a', roof: '#4a3a3a', door: true, lit: true }); rr(-1100, 520, 240, 70, 10); ol('#5a3a22', 5); });
  bigText('1685', 380, seg(lt, 0.05, 0.3), '#fff', 120); nameCard('TORRE DE LONDRES', seg(lt, 0.4, 0.7), 1600); });
sh(11, 0.55, (t, u, lt) => { camPath([0, 640, 0.9], [0, 660, 1.05], u); tavern(t, { dark: 0.25 }); L(1, () => { otw(-200, 1000, 560, pose('sit', t, { armL: 0.9, armR: -0.9, elbL: -2.2, elbR: 2.2 }), 'sad', t, { d: POOR }); person(420, 1000, 560, CRED(2), pose('stand', t), { expr: 'neutral', look: -1 }, t, true); });
  popText('ESCONDIDO', 400, lt, 0.2, '#fff', 100); });
// P12 days without food; goes out to beg
sh(12, 0, (t, u, lt) => { camPath([0, 700, 1.0], [0, 680, 1.15], u); tavern(t, { dark: 0.35 }); handheld(t, 3); L(1, () => { otw(0, 1000, 600, pose('cover', t, { armL: 0.6, armR: -0.6, elbL: -1.0, elbR: 1.0, lean: 0.15 }), 'pain', t, { d: POOR, sweat: true }); });
  popText('DÍAS SIN COMER', 400, lt, 0.1, '#fff', 90); });
sh(12, 0.5, (t, u, lt) => { camPath([0, 700, 1.05], [0, 710, 1.15], u); street(t); L(1, () => { otw(-150, 1000, 540, pose('plead', t), 'sad', t, { d: POOR, talk: true }); crowdRow(t, 200, 1000, 2, 540, 380, { cast: CREDS, pose: () => 'walk', expr: () => 'neutral', noflip: true }); });
  popText('UN CHELÍN…', 400, lt, 0.2, '#fff', 100); });
// P13 a gentleman recognizes him and gives a gold coin
sh(13, 0, (t, u, lt) => { camPath([0, 700, 1.05], [0, 700, 1.2], u); street(t); const k = seg(lt, dur(13) * 0.45, dur(13) * 0.8); L(1, () => { otw(-280, 1000, 560, pose('plead', t), k > 0 ? 'shock' : 'sad', t, { d: POOR });
    person(280, 1000, 580, GENT, pose('point', t, { armR: -1.3 }), { expr: 'smile', look: -1 }, t, true); coin(lerp(140, -150, ease(k)), lerp(660, 640, k) - Math.sin(k * Math.PI) * 160, 1.2); if (k >= 1) for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t * 2; line([[-150 + Math.cos(a) * 50, 640 + Math.sin(a) * 50], [-150 + Math.cos(a) * 80, 640 + Math.sin(a) * 80]], 5, '#ffd23f'); } });
  if (k > 0) popText('¡ORO!', 400, lt, dur(13) * 0.5, '#ffd23f', 120); });
// P14 runs to the bakery, bites the bread
sh(14, 0, (t, u, lt) => { const x = lerp(-700, 200, ease(seg(u, 0, 0.6))); camTo(x + 150, 660, 0.85); street(t); L(1, () => { bakery(500, 1000, 1.0, t); otw(x, 1000, 540, u < 0.6 ? pose('run', t) : pose('carry', t), 'happy', t, { d: POOR }); if (u >= 0.6) bread(x + 40, 690, 0.7); }); }, 1);
sh(14, 0.55, (t, u, lt) => { camPath([0, 600, 1.4], [0, 600, 1.6], u); tavern(t); const k = seg(lt, 0.1, 0.6); L(1, () => { otw(0, 1000, 600, pose('carry', t, { armL: 0.9 + k * 0.4, armR: -0.9 - k * 0.4, elbL: -1.2 - k * 1.0, elbR: 1.2 + k * 1.0 }), k < 1 ? 'grin' : 'happy', t, { d: POOR });
    bread(lerp(0, 50, k), lerp(660, 560, k), 0.75, 0, k >= 1); }); popText('¡DE GOLPE!', 400, lt, 0.4, '#fff', 100); }, 1);
// P15 the first bite gets stuck (climax; no struggle shown: freeze, then cut)
sh(15, 0, (t, u, lt) => { camPath([0, 560, 1.6], [0, 560, 2.0], u); tavern(t, { dark: 0.2 }); L(1, () => { otw(0, 1000, 600, pose('shock', t), 'shock', t, { d: POOR, sweat: true }); }); tint('120,20,40', 0.15 * seg(lt, 0, 0.5)); shakeAt(t, st(15) + 0.2, 26);
  popText('SE LE ATORA', 380, lt, 0.2, '#ff4a5a', 100); });
sh(15, 0.55, (t, u, lt) => { camPath([0, 900, 1.2], [0, 920, 1.35], u); tavern(t, { dark: 0.35 }); const k = easeIn(seg(lt, 0, 0.5)); L(1, () => { bread(lerp(-60, 60, k), lerp(600, 960, k), 0.75, k * 3, true); puff(60, 990, 1.0, seg(lt, 0.5, 1.3)); }); shakeAt(t, st(15) + dur(15) * 0.55 + 0.5, 20); });
// P16 33 years old: empty chair, candle out; "the most famous version"
sh(16, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 660, 1.05], u); study(t, { wall: '#3a3040' }); L(1, () => { desk(0, 1000, 1.0, t, { out: true, pages: 5 }); quill(-60, 660, 0.6, 1.2); }); tint('20,20,60', 0.25);
  popText('33 AÑOS', 380, lt, 0.1, '#fff', 120); if (lt > dur(16) * 0.5) nameCard('LA VERSIÓN MÁS FAMOSA', seg(lt, dur(16) * 0.5, dur(16) * 0.7), 1600); });
// P17 his plays kept being performed for a century
sh(17, 0, (t, u, lt) => { camPath([0, 950, 0.7], [0, 880, 0.8], u); stage(t); L(1, () => { person(-200, 1000, 520, ACT, pose('proud', t), { expr: 'smile' }, t); person(220, 1000, 520, GENT, pose('plead', t), { expr: 'talk', talk: true }, t, true); audience(t, 1450, 'clap', 7, 480, 5); audience(t, 1650, 'clap', 7, 520, 6); });
  popText('+100 AÑOS EN ESCENA', 380, lt, 0.2, '#ffd23f', 80); });
// P18 payoff
sh(18, 0, (t, u, lt) => { camPath([0, 680, 1.0], [0, 700, 1.1], u); tavern(t, { dark: 0.3 }); L(1, () => otw(0, 1000, 580, pose('cover', t, { armL: 0.6, armR: -0.6, elbL: -1.0, elbR: 1.0, lean: 0.15 }), 'pain', t, { d: POOR })); popText('SOBREVIVIÓ AL HAMBRE…', 400, lt, 0.1, '#fff', 74); });
sh(18, 0.5, (t, u, lt) => { camPath([0, 760, 1.3], [0, 760, 1.6], u); tavern(t); L(1, () => bread(0, 760, 1.4, Math.sin(t * 2) * 0.1, true)); popText('…Y LO VENCIÓ UN BOCADO', 420, lt, 0.05, '#ff4a5a', 72); }, 1);
// P19 question
sh(19, 0, (t, u, lt) => { camPath([0, 700, 0.9], [0, 720, 1.0], u); street(t, { tower: 0 }); L(1, () => { bakery(380, 1000, 0.9, t); person(-260, 1000, 560, GENT, pose('think', t), { expr: 'worried', look: 1 }, t); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 400); g.scale(k, k); txt('¿TÚ HABRÍAS', 0, -60, 90, '#fff', 16); txt('COMIDO DESPACIO?', 0, 60, 90, '#ffd23f', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

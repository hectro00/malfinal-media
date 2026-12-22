// Crisipo de Solos — Atenas, s. III a. C.: murió de risa por su chiste del burro y los higos (Diógenes Laercio VII 184–185). engine4
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, SKYT, SKYB, clouds, birds, ground, smoke, vign, crowdRow } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const CRIS = { skin: '#e8b98f', hair: '#ebe6dc', hairStyle: 'bald', beard: true, dress: true, coat: '#f1ead8', pants: '#f1ead8', shoes: '#7a5a3a', seed: 1 };
const YCRIS = { skin: '#e8b98f', hair: '#3a2a1a', hairStyle: 'curly', coat: '#e9e0c6', pants: '#e8b98f', shoes: '#7a5a3a', seed: 2 };
const ANC = { skin: '#f0c9a4', hair: '#cfcac4', hairStyle: 'bun', dress: true, coat: '#8a5a7a', pants: '#8a5a7a', shoes: '#4a3a3a', seed: 3 };
const DIOG = { skin: '#e0a97f', hair: '#6a5a4a', hairStyle: 'side', beard: true, dress: true, coat: '#5a6a8a', pants: '#5a6a8a', shoes: '#3a2a1a', seed: 4 };
const GCAST = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ ...CROWD[i], hat: null, coat: ['#e9e0c6', '#c96a4a', '#6a8ab0', '#d9c27a', '#8aa06b', '#b07aa0', '#e9e0c6', '#a0603a'][i], dress: i % 3 === 1, pants: ['#e0a97f', '#c98e62', '#f2c9a0'][i % 3], beard: i % 2 === 0, mustache: false, seed: 30 + i }));
const SUNT = '#f6b26b', SUNB = '#fbe3b0';
// ---------- props ----------
function temple(x, y, s, col = '#f3ead2') { g.save(); g.translate(x, y); g.scale(s, s);
  rr(-330, -40, 660, 40, 2); ol(col); rr(-300, -70, 600, 30, 2); ol(col);
  for (let i = 0; i < 7; i++) { rr(-280 + i * 90, -330, 44, 260, 4); ol(col); line([[-268 + i * 90, -320], [-268 + i * 90, -80]], 3, 'rgba(0,0,0,0.15)'); line([[-248 + i * 90, -320], [-248 + i * 90, -80]], 3, 'rgba(0,0,0,0.15)'); }
  rr(-310, -365, 620, 40, 2); ol(col); poly([[-330, -365], [330, -365], [0, -470]]); ol(col); g.restore(); }
function hills(y, col, seed = 1) { g.fillStyle = col; g.strokeStyle = OUT; g.lineWidth = 5; g.beginPath(); g.moveTo(-2600, y + 900); for (let x = -2600; x <= 2600; x += 200) g.lineTo(x, y - 120 - R(x * 0.01 + seed) * 220 + Math.sin(x * 0.002 + seed) * 80); g.lineTo(2600, y + 900); g.closePath(); g.fill(); g.stroke(); }
function olive(x, y, s, t, seed) { g.save(); g.translate(x, y); g.scale(s, s); rr(-14, -150, 28, 150, 8); ol('#6b4a2e'); for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 5); circ(Math.cos(a) * 70, -170 + Math.sin(a) * 60 + Math.sin(t * 1.5 + i + seed) * 3, 55); ol('#7f9a5a', 5); } g.restore(); }
function athens(t, o = {}) { const sun = o.sunset; sky(sun ? SUNT : '#8fc0e6', sun ? SUNB : '#f6e8cc'); if (sun) L(0.05, () => { circ(300, -500, 140); ol('#ffe39a', 0); });
  L(0.1, () => clouds(t, -950, 5)); L(0.2, () => birds(t, -900, -700, 5, 0.8, 60));
  L(0.3, () => { hills(700, sun ? '#c79a7a' : '#b9b48e', 2); temple(-250, 380, 0.75, sun ? '#f2d6b0' : '#f3ead2'); });
  L(0.6, () => { hills(1000, sun ? '#a88a6a' : '#a3a97a', 5); for (let i = 0; i < 6; i++) olive(-1400 + i * 560, 980, 0.9, t, i); });
  L(1, () => { ground(960, '#e3d2a8', '#d4c194'); }); }
function stoa(t, o = {}) { sky(o.sunset ? SUNT : '#8fc0e6', o.sunset ? SUNB : '#f6e8cc'); L(0.1, () => clouds(t, -950, 4)); L(0.3, () => hills(800, o.sunset ? '#c79a7a' : '#b9b48e', 3));
  L(0.85, () => { g.fillStyle = '#e6dcc4'; g.fillRect(-2400, 20, 4800, 940); line([[-2400, 20], [2400, 20]], 6); for (let i = 0; i < 6; i++) { rr(-2000 + i * 260 + 80, 120, 120, 260, 6); ol('#b5664a', 5); } rr(-2400, -80, 4800, 110, 2); ol('#c9a86a'); for (let i = 0; i < 16; i++) { rr(-2300 + i * 300, 30, 70, 930, 6); ol('#f3ead2'); } rr(-2400, -130, 4800, 60, 2); ol('#f3ead2'); });
  L(1, () => { g.fillStyle = '#d9c9a3'; g.fillRect(-3000, 960, 6000, 2000); line([[-3000, 960], [3000, 960]], 6); for (let i = 0; i < 24; i++) line([[-3000 + i * 260, 960], [-3200 + i * 260, 2400]], 3, 'rgba(0,0,0,0.12)'); }); }
function courtyard(t, o = {}) { sky(o.sunset ? SUNT : '#8fc0e6', o.sunset ? SUNB : '#f6e8cc'); L(0.1, () => clouds(t, -900, 4)); L(0.35, () => { hills(700, '#b9b48e', 7); temple(500, 330, 0.5); });
  L(0.8, () => { rr(-2000, 300, 4000, 660, 4); ol('#eadcc0'); g.fillStyle = 'rgba(0,0,0,0.06)'; for (let i = 0; i < 30; i++) g.fillRect(-2000 + (i % 10) * 400 + (Math.floor(i / 10) % 2) * 200, 330 + Math.floor(i / 10) * 210, 380, 6);
    rr(-1500, -60, 900, 380, 4); ol('#f0e4c8'); poly([[-1560, -60], [-540, -60], [-1050, -230]]); ol('#b5664a'); rr(-1120, 100, 140, 220, 60); ol('#6b4a2e'); olive(900, 960, 1.4, t, 3); });
  L(1, () => { g.fillStyle = '#d9c9a3'; g.fillRect(-3000, 960, 6000, 2000); line([[-3000, 960], [3000, 960]], 6); for (let i = 0; i < 30; i++) { ell(-2800 + i * 190, 1010 + (i % 3) * 90, 50, 12); ol('#cbb98e', 3); } }); }
function study(t, o = {}) { g.fillStyle = '#b5664a'; g.fillRect(0, 0, W, H);
  L(0.8, () => { rr(-2000, -900, 4000, 1860, 0); ol('#c98a5a'); for (let k = 0; k < 4; k++) { rr(-1500, -500 + k * 300, 3000, 24, 4); ol('#6b4a2e'); for (let i = 0; i < 26; i++) { circ(-1450 + i * 115, -540 + k * 300, 36); ol(R(i + k * 30) > 0.5 ? '#f2e6c4' : '#e6d4a6', 5); circ(-1450 + i * 115, -540 + k * 300, 10); ol('#b89a5a', 3); } } });
  L(1, () => { g.fillStyle = '#7a5236'; g.fillRect(-3000, 960, 6000, 2000); line([[-3000, 960], [3000, 960]], 6); }); }
function track(t, o = {}) { sky('#8fc0e6', '#f6e8cc'); L(0.1, () => clouds(t, -900, 5)); L(0.3, () => hills(700, '#b9b48e', 9));
  L(0.6, () => { rr(-3000, 500, 6000, 460, 0); ol('#cbb98e'); for (let r = 0; r < 3; r++) crowdRow(t, -2600 + r * 120, 620 + r * 120, 18, 200, 300, { cast: GCAST, pose: (i) => (i % 3 ? 'clap' : 'point'), expr: () => 'happy', breath: false }); });
  L(1, () => { g.fillStyle = '#d8b27a'; g.fillRect(-4000, 960, 8000, 2000); line([[-4000, 960], [4000, 960]], 6); for (let i = 0; i < 3; i++) line([[-4000, 1080 + i * 140], [4000, 1080 + i * 140]], 6, 'rgba(255,255,255,0.7)'); }); }
function banquet(t) { g.fillStyle = '#2c2238'; g.fillRect(0, 0, W, H);
  L(0.8, () => { rr(-2000, -900, 4000, 1860, 0); ol('#5a3a4a'); for (let i = 0; i < 6; i++) { rr(-1500 + i * 560, -600, 70, 1560, 6); ol('#c9a86a'); } for (let i = 0; i < 5; i++) { const x = -1220 + i * 560; circ(x, -200, 50 + Math.sin(t * 9 + i) * 4); g.globalAlpha = 0.35; g.fillStyle = '#ffcf6a'; g.fill(); g.globalAlpha = 1; } });
  L(1, () => { g.fillStyle = '#3e2a2a'; g.fillRect(-3000, 960, 6000, 2000); line([[-3000, 960], [3000, 960]], 6); }); }
function fig(x, y, r = 22, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.beginPath(); g.moveTo(0, -r * 1.3); g.bezierCurveTo(r * 1.2, -r * 0.4, r * 1.1, r, 0, r); g.bezierCurveTo(-r * 1.1, r, -r * 1.2, -r * 0.4, 0, -r * 1.3); g.closePath(); ol('#7a3a6a', 4); line([[0, -r * 1.3], [r * 0.2, -r * 1.7]], 4, '#4a6a2a'); g.restore(); }
function basket(x, y, s, n = 9) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < n; i++) fig(-70 + (i % 5) * 35 + (Math.floor(i / 5) % 2) * 17, -70 - Math.floor(i / 5) * 26, 22, (R(i) - 0.5) * 0.6);
  g.beginPath(); g.moveTo(-100, -70); g.lineTo(100, -70); g.lineTo(80, 0); g.lineTo(-80, 0); g.closePath(); ol('#b8864a'); for (let k = 0; k < 3; k++) line([[-95 + k * 5, -50 + k * 20], [95 - k * 5, -50 + k * 20]], 3, '#7a5228'); g.restore(); }
function table(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-160, -170, 320, 26, 6); ol('#8a6040'); rr(-140, -146, 22, 146, 4); ol('#6b4a2e'); rr(118, -146, 22, 146, 4); ol('#6b4a2e'); g.restore(); }
function stool(x, y, h, s = 1) { rr(x - 70 * s, y - h, 140 * s, 22, 6); ol('#8a6040'); rr(x - 60 * s, y - h + 20, 18, h - 20, 4); ol('#6b4a2e'); rr(x + 42 * s, y - h + 20, 18, h - 20, 4); ol('#6b4a2e'); }
function amphora(x, y, s, tilt = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(tilt); g.beginPath(); g.moveTo(-20, -200); g.lineTo(20, -200); g.quadraticCurveTo(25, -160, 70, -120); g.quadraticCurveTo(90, -40, 0, 0); g.quadraticCurveTo(-90, -40, -70, -120); g.quadraticCurveTo(-25, -160, -20, -200); g.closePath(); ol('#c0663a'); line([[-62, -100], [62, -100]], 5, '#2a1a1a'); line([[-50, -60], [50, -60]], 5, '#2a1a1a'); for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * 20, -185); g.quadraticCurveTo(sx * 60, -190, sx * 52, -140); g.strokeStyle = OUT; g.lineWidth = 9; g.stroke(); } g.restore(); }
function cup(x, y, s, tilt = 0, wine = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(tilt); g.beginPath(); g.moveTo(-70, -60); g.quadraticCurveTo(0, 20, 70, -60); g.closePath(); ol('#c0663a'); if (wine > 0) { ell(0, -60, 66 * wine, 10); ol('#7a1a3a', 3); } rr(-8, -20, 16, 30, 3); ol('#c0663a', 4); ell(0, 12, 34, 8); ol('#c0663a', 4); g.restore(); }
// donkey: origin = ground under the body centre, faces right. o.eat 0..1 head down, o.walk, o.chew, o.look (eye to camera)
function donkey(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale((o.flip ? -1 : 1) * s, s); g.lineJoin = 'round';
  ell(0, 6, 200, 22); g.fillStyle = 'rgba(20,15,30,0.2)'; g.fill();
  const wk = o.walk ? t * 9 : 0;
  for (const [lx, ph, far] of [[-95, Math.PI, 1], [105, 0, 1], [-125, 0, 0], [80, Math.PI, 0]]) { const a = o.walk ? Math.sin(wk + ph) * 0.38 : 0; g.save(); g.translate(lx, -160); g.rotate(a); rr(-15, 0, 30, 150, 12); ol(far ? '#7d7882' : '#9a96a0'); rr(-17, 138, 34, 20, 6); ol('#3a3438'); g.restore(); }
  g.save(); g.translate(-160, -240); g.rotate(0.5 + Math.sin(t * 3) * 0.25); rr(-6, 0, 12, 110, 6); ol('#7d7882', 5); ell(0, 120, 14, 24); ol('#3a3438', 4); g.restore();
  ell(0, -230, 175, 92); ol('#9a96a0'); ell(10, -175, 120, 36); g.fillStyle = '#c9c4cc'; g.fill(); line([[-60, -318], [120, -300]], 10, '#5a5560');
  const e = clamp(o.eat || 0), bob = o.walk ? Math.sin(wk * 2) * 6 : 0, chew = o.chew ? Math.sin(t * 16) : 0;
  const hx = lerp(250, 285, e), hy = lerp(-430, -90, e) + bob, ang = lerp(0.35, 1.25, e);
  g.lineCap = 'round'; g.strokeStyle = OUT; g.lineWidth = 100; g.beginPath(); g.moveTo(110, -250); g.lineTo(hx - 20, hy); g.stroke(); g.strokeStyle = '#9a96a0'; g.lineWidth = 86; g.stroke();
  g.save(); g.translate(hx, hy); g.rotate(ang);
  for (const [ex, ea] of [[-30, -0.55], [-5, -0.25]]) { g.save(); g.translate(ex, -30); g.rotate(ea + Math.sin(t * 2 + ex) * 0.06 - (o.droop || 0) * 0.9); ell(0, -55, 16, 60); ol('#9a96a0', 5); ell(0, -55, 7, 42); g.fillStyle = '#d7a3a8'; g.fill(); g.restore(); }
  ell(30, 0, 78, 46); ol('#9a96a0'); ell(100, 6 + chew * 4, 40, 36); ol('#e2dce2', 6); circ(118, -6, 6); g.fillStyle = OUT; g.fill();
  line([[80, 30 + chew * 6], [120, 26 + chew * 6]], 5);
  const ey = o.look ? 1 : 0; circ(10, -14, 11); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = OUT; g.lineWidth = 4; g.stroke(); circ(10 + ey * 3, -14 + ey * 3, 6); g.fillStyle = OUT; g.fill();
  if (o.figIn) fig(132, 20, 16, 0.8);
  g.restore(); g.restore(); }
function jaja(x, y, t, k = 1, sc = 1) { for (let i = 0; i < 7; i++) { const ph = (t * 0.9 + i / 7) % 1; g.globalAlpha = Math.min(1, (1 - ph) * 1.5) * k; txt('JA', x + (R(i) - 0.5) * 380 * sc + Math.sin(ph * 6 + i) * 30, y - ph * 380 * sc, (60 + R(i + 3) * 40) * sc, ['#ffd23f', '#fff', '#ff8a5a'][i % 3], 10); } g.globalAlpha = 1; }
function label(s, y = 300, size = 84, col = '#fff', lt = 0, out = 99) { const a = seg(lt, 0.05, 0.3) * (1 - seg(lt, out, out + 0.3)); if (a <= 0) return; g.globalAlpha = a; const k = back(seg(lt, 0.05, 0.35)); g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s, 0, 0, size, col, 16); g.restore(); g.globalAlpha = 1; }
function bubble(x, y, w, h, lines, tx, k = 1, size = 52) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); rr(-w / 2, -h / 2, w, h, 40); ol('#fff', 8); poly([[tx - 30, h / 2 - 4], [tx + 30, h / 2 - 4], [tx - 10, h / 2 + 70]]); ol('#fff', 0); line([[tx - 30, h / 2], [tx - 10, h / 2 + 70], [tx + 30, h / 2]], 8);
  lines.forEach((s, i) => txt(s, 0, -((lines.length - 1) * size * 0.6) + i * size * 1.2, size, OUT, 0)); g.restore(); }
const SEAT = 46.5 / 300; // sitting: draw feet at ground + h*SEAT so the feet touch the floor
// ---------- shots ----------
// P0 hook: old philosopher laughing helplessly next to a donkey munching figs
sh(0, 0, (t, u, lt) => { camPath([180, 580, 1.05], [170, 600, 1.1], u); courtyard(t); handheld(t, 8); shakeAt(t, t - lt + 0.05, 26);
  L(1, () => { table(240, 960, 1); basket(240, 790, 1, Math.max(0, 9 - Math.floor(lt * 5))); donkey(400, 960, 0.8, t, { eat: 1, chew: 1 }); person(-110, 960, 600, CRIS, pose('cover', t, { lean: -0.12 + Math.sin(t * 9) * 0.06, bob: Math.abs(Math.sin(t * 9)) * 10 }), { expr: 'laugh', sweat: true }, t); });
  screen(() => { jaja(W / 2 - 200, 760, t, 1, 0.9); label('MURIÓ DE RISA', 290, 104, '#ffd23f', lt); }); }, 1);
sh(0, 0.55, (t, u, lt) => { camPath([420, 760, 2.0], [440, 790, 2.3], u); courtyard(t); L(1, () => { table(380, 960, 1); basket(380, 790, 1, 2); donkey(560, 960, 0.95, t, { eat: 1, chew: 1, look: 1 }); }); screen(() => label('POR UN BURRO', 290, 100, '#fff', lt)); });
// P1 ...and it was his own joke (he points at himself, laughing)
sh(1, 0, (t, u, lt) => { camPath([0, 560, 1.3], [0, 560, 1.45], u); stoa(t); L(1, () => person(0, 960, 620, CRIS, pose(u < 0.45 ? 'point' : 'cover', t, { armR: u < 0.45 ? -0.3 : undefined, elbR: u < 0.45 ? 2.6 : undefined, bob: u > 0.45 ? Math.abs(Math.sin(t * 9)) * 10 : 0 }), { expr: u < 0.45 ? 'smug' : 'laugh', talk: u < 0.45 }, t));
  screen(() => { bubble(W / 2, 380, 520, 150, ['¡SU PROPIO', 'CHISTE!'], -120, back(seg(lt, 0.2, 0.5)), 56); if (u > 0.45) jaja(W / 2, 900, t, seg(u, 0.45, 0.6), 0.8); }); });
// P2 Athens, 2,200+ years ago: Crisipo, a Stoic, walks in
sh(2, 0, (t, u, lt) => { camPath([0, -200, 0.8], [0, 560, 1.2], u); athens(t); L(1, () => { person(lerp(-700, -40, ease(seg(u, 0.3, 0.9))), 960, 600, CRIS, pose(u < 0.9 ? 'walk' : 'proud', t), { expr: 'smile' }, t); crowdRow(t, 500, 980, 2, 560, 260, { cast: GCAST, off: 2, expr: () => 'talk' }); });
  screen(() => { label('ATENAS', 260, 110, '#fff', lt); label('HACE +2.200 AÑOS', 380, 62, '#ffd23f', lt - 0.3); if (u > 0.65) { g.globalAlpha = seg(u, 0.65, 0.8); rr(W / 2 - 250, 470, 500, 110, 20); ol('rgba(20,20,30,0.8)', 6); txt('CRISIPO · ESTOICO', W / 2, 525, 48, '#fff', 0); g.globalAlpha = 1; } }); });
// P3 young runner on the track (camera follows) ... then the most stubborn thinker
sh(3, 0, (t, u, lt) => { const x = lerp(-900, 900, u * 0.55 / 0.55); camTo(x, 620, 1.15); track(t); L(1, () => { person(x, 1060, 560, YCRIS, pose('run', t), { expr: 'determined' }, t); person(x - 420, 1180, 540, { ...GCAST[3], seed: 9 }, pose('run', t + 0.3), { expr: 'pain', sweat: true }, t + 0.3); }); screen(() => speedLines(t, 'h', 0.35)); }, 1);
sh(3, 0.52, (t, u, lt) => { camPath([0, 600, 1.25], [0, 590, 1.45], u); stoa(t); L(1, () => { stool(0, 960, 87, 1.2); person(0, 960 - 0, 600, CRIS, pose('sit', t, { armL: 0.9, armR: -0.9, elbL: -2.3, elbR: 2.3 }), { expr: 'determined' }, t); person(-330, 960, 540, GCAST[1], pose('plead', t), { expr: 'talk', talk: true, look: 0.8 }, t); person(330, 960, 540, GCAST[2], pose('point', t), { expr: 'angry', talk: true, look: -0.8 }, t, true); });
  screen(() => label('TERCO', 300, 110, '#ffd23f', lt)); });
// P4 more than 700 books (scrolls pile up, counter)
sh(4, 0, (t, u, lt) => { camPath([0, 540, 1.2], [0, 520, 1.35], u); study(t); L(1, () => { const n = Math.floor(ease(seg(u, 0, 0.75)) * 28); for (let i = 0; i < n; i++) { const row = Math.floor(i / 7), col = i % 7; circ(-330 + col * 70 + (row % 2) * 35 + (i === n - 1 ? 0 : 0), 930 - row * 62 - (i === n - 1 ? (1 - seg((t * 8) % 1, 0, 1)) * 0 : 0), 34); ol(R(i) > 0.5 ? '#f2e6c4' : '#e6d4a6', 5); circ(-330 + col * 70 + (row % 2) * 35, 930 - row * 62, 9); ol('#b89a5a', 3); }
    table(240, 960, 1.1); stool(240, 960, 87, 1); person(240, 960, 580, CRIS, pose('write', t, { elbR: 1.6 + Math.sin(t * 10) * 0.2 }), { expr: 'determined', look: 0.5 }, t); });
  screen(() => { const v = Math.round(705 * ease(seg(u, 0, 0.75))); rr(W / 2 - 260, 230, 520, 190, 30); ol('rgba(20,20,30,0.8)', 8); txt(`${v}${u > 0.75 ? '+' : ''}`, W / 2, 300, 110, '#ffd23f', 0); txt('LIBROS', W / 2, 385, 46, '#fff', 0); }); });
// P5 the Stoics taught: master your emotions (class in the stoa)
sh(5, 0, (t, u, lt) => { camPath([0, 520, 1.0], [0, 560, 1.15], u); stoa(t); L(1, () => { person(0, 900, 600, CRIS, pose(u < 0.5 ? 'point' : 'proud', t, { armR: -2.4, elbR: 0.2 }), { expr: 'talk', talk: true }, t); for (let i = 0; i < 3; i++) { stool(-380 + i * 380 + (i === 1 ? 0 : 0), 1280, 70, 0.8); } });
  L(1.15, () => { for (let i = 0; i < 3; i++) person(-420 + i * 420, 1300 + 46.5 / 300 * 420 * 0 - 0, 420, GCAST[i + 4], pose('sit', t + i), { expr: 'neutral', look: 0 }, t + i); });
  screen(() => { rr(80, 230, W - 160, 150, 26); ol('#fbf3dd', 8); txt('DOMINA TUS EMOCIONES', W / 2, 305, 60, '#7a2b3a', 0); }); });
// P6 no anger, no exaggeration, calm (angry student yells, Crisipo closes eyes)
sh(6, 0, (t, u, lt) => { camPath([0, 580, 1.25], [0, 580, 1.4], u); stoa(t); L(1, () => { person(-250, 960, 560, GCAST[2], pose(u < 0.6 ? 'no' : 'stand', t), { expr: u < 0.6 ? 'angry' : 'neutral', talk: u < 0.6, look: 0.8 }, t); person(250, 960, 600, CRIS, pose('stand', t, { armL: 0.5, armR: -0.5, elbL: -1.2, elbR: 1.2 }), { expr: 'closed' }, t, true); if (u < 0.6) { g.globalAlpha = 0.9; for (let k = 0; k < 3; k++) { const ph = (t * 2 + k / 3) % 1; txt('!', -170 + ph * 160, 330 - ph * 60, 70, '#ff6b6b', 8); } g.globalAlpha = 1; } });
  screen(() => { const items = ['😠 ✗', 'EXAGERAR ✗', 'CALMA ✓']; const words = ['ENOJO ✗', 'EXAGERAR ✗', 'CALMA ✓']; for (let i = 0; i < 3; i++) { const k = seg(u, i * 0.3, i * 0.3 + 0.1); if (k > 0) { g.globalAlpha = k; txt(words[i], W / 2, 250 + i * 95, 66, i === 2 ? '#7dffa0' : '#ff8a8a', 12); g.globalAlpha = 1; } } }); });
// P7 but that calm did not last until the end (push in on the fig basket, donkey ears peek over the wall)
sh(7, 0, (t, u, lt) => { camPath([200, 640, 1.1], [380, 700, 1.9], u); courtyard(t); L(1, () => { table(380, 960, 1); basket(380, 790, 1, 9); if (u > 0.35) { const k = easeOut(seg(u, 0.35, 0.7)); g.save(); g.beginPath(); g.rect(-3000, -3000, 6000, 3800); g.clip(); donkey(lerp(1250, 900, k), 960 - 0, 0.95, t, { flip: true }); g.restore(); } }); screen(() => { g.fillStyle = `rgba(20,10,30,${0.25 * seg(u, 0.3, 1)})`; g.fillRect(0, 0, W, H); }); });
// P8 one day, 73 years old, he had some figs stored
sh(8, 0, (t, u, lt) => { camPath([100, 580, 1.1], [140, 590, 1.2], u); courtyard(t); L(1, () => { table(380, 960, 1); const k = easeOut(seg(u, 0.2, 0.6)); basket(lerp(80, 380, k), lerp(760, 790, k), 1, 9); person(lerp(-260, -60, k), 960, 600, CRIS, pose(u < 0.6 ? 'carry' : 'proud', t), { expr: 'happy' }, t); });
  screen(() => label('73 AÑOS', 300, 110, '#ffd23f', lt)); });
// P9 a donkey walks in... and eats them all (camera follows, figs vanish)
sh(9, 0, (t, u, lt) => { const k = ease(seg(u, 0, 0.4)), dx = lerp(-900, 120, k); camTo(lerp(dx + 150, 380, seg(u, 0.35, 0.6)), 620, 1.15); courtyard(t); L(1, () => { table(380, 960, 1); basket(380, 790, 1, Math.max(0, 9 - Math.floor(seg(u, 0.45, 0.95) * 10))); donkey(dx, 960, 0.95, t, { walk: u < 0.4, eat: seg(u, 0.38, 0.48), chew: u > 0.45, figIn: u > 0.45 && Math.sin(t * 16) > 0 }); }); screen(() => { if (u > 0.5) label('ÑAM', 300, 110, '#ffd23f', (u - 0.5) * dur(9)); }); }, 1);
// P10 anyone would be angry; Crisipo isn't (old woman furious, he smiles)
sh(10, 0, (t, u, lt) => { camPath([0, 580, 1.05], [0, 580, 1.1], u); courtyard(t); L(1, () => { donkey(330, 960, 0.7, t, { eat: 0.3, chew: 1, flip: true }); person(-360, 960, 560, ANC, pose(u < 0.55 ? 'no' : 'shock', t), { expr: 'angry', talk: true, look: 0.8 }, t); person(-80, 960, 600, CRIS, pose(u < 0.55 ? 'stand' : 'proud', t), { expr: u < 0.55 ? 'neutral' : 'smile', look: 0.6 }, t); }); screen(() => { if (u > 0.5) label('NI SE INMUTA', 300, 90, '#fff', (u - 0.5) * dur(10)); }); });
// P11 he calls the old woman who helped him and says:
sh(11, 0, (t, u, lt) => { camPath([-40, 590, 1.15], [-20, 590, 1.22], u); courtyard(t); L(1, () => { person(-280, 960, 560, ANC, pose('stand', t), { expr: 'worried', look: 0.8 }, t); person(220, 960, 600, CRIS, pose('point', t, { armR: -1.2 }), { expr: 'grin', talk: true, look: -0.8 }, t, true); }); });
// P12 "now give the donkey pure wine... to wash down the figs"
sh(12, 0, (t, u, lt) => { camPath([100, 580, 1.0], [110, 590, 1.05], u); courtyard(t); L(1, () => { donkey(380, 960, 0.75, t, { eat: 0.15, chew: 1 }); person(-280, 960, 580, CRIS, pose('point', t, { armR: -1.6 }), { expr: 'grin', talk: true }, t); const k = ease(seg(u, 0.35, 0.7)); amphora(lerp(-60, 220, k), 960, 0.9, 0); cup(lerp(-40, 330, k), lerp(980, 920, k), 0.7, 0, 1); });
  screen(() => bubble(W / 2, 360, 900, 230, ['«DALE VINO PURO AL BURRO,', 'PARA BAJAR LOS HIGOS»'], -250, back(seg(lt, 0.1, 0.4)), 50)); });
// P13 and he laughs at his own joke
sh(13, 0, (t, u, lt) => { camPath([0, 380, 1.7], [0, 380, 1.95], u); courtyard(t); L(1, () => person(0, 960, 620, CRIS, pose('cover', t, { bob: Math.abs(Math.sin(t * 9)) * 10, lean: -0.1 }), { expr: 'laugh' }, t)); screen(() => jaja(W / 2, 760, t, 1)); shakeAt(t, t - lt + 0.1, 12); });
// P14 he laughs and laughs and can't stop (harder, camera shakes, woman shocked, donkey stares)
sh(14, 0, (t, u, lt) => { camPath([40, 580, 0.95], [40, 600, 1.0], u); courtyard(t); handheld(t, 14); for (let q = 0; q < 3; q++) shakeAt(t, t - lt + q * dur(14) / 3, 18);
  L(1, () => { donkey(430, 960, 0.7, t, { look: 1, flip: true }); person(-360, 960, 540, ANC, pose('shock', t), { expr: 'shock', look: 0.6 }, t); person(90, 960, 600, CRIS, pose('cover', t, { lean: Math.sin(t * 7) * 0.2, bob: Math.abs(Math.sin(t * 11)) * 16 }), { expr: 'laugh', sweat: true }, t); });
  screen(() => { jaja(W / 2 + 60, 820, t * 1.6, 1, 1.1); }); }, 1);
// P15 per the historian Diogenes Laertius he laughed so much... he died (historian writing; empty stool + fig, sepia)
sh(15, 0, (t, u, lt) => { camPath([0, 560, 1.25], [0, 540, 1.35], u); study(t); L(1, () => { table(220, 960, 1.1); stool(220, 960, 87, 1); person(220, 960, 580, DIOG, pose('write', t, { elbR: 1.6 + Math.sin(t * 10) * 0.2 }), { expr: 'neutral', look: 0.4 }, t); rr(-420, 700, 360, 240, 10); ol('#f2e6c4'); txt('Diógenes', -240, 760, 40, '#5a3a2a', 0); txt('Laercio', -240, 810, 40, '#5a3a2a', 0); txt('VII, 185', -240, 880, 34, '#7a2b3a', 0); }); });
sh(15, 0.6, (t, u, lt) => { fx({ sepia: 0.7 }); camPath([150, 720, 1.3], [150, 750, 1.4], u); courtyard(t); L(1, () => { stool(0, 960, 87, 1.2); fig(40, 860, 24, 0.4); const k = easeOut(seg(lt, 0, 1.0)); fig(lerp(-20, 160, k), 940 - Math.abs(Math.sin(lt * 8)) * 40 * Math.exp(-lt * 3), 22, lt * 4 * (1 - k)); donkey(380, 960, 0.7, t, { droop: 1, flip: true }); }); });
// P16 another version: pure wine at a feast, died five days later
sh(16, 0, (t, u, lt) => { fx({ sepia: 0.35 }); camPath([0, 560, 1.15], [0, 560, 1.25], u); banquet(t); L(1, () => { rr(-460, 820, 920, 30, 6); ol('#8a6040'); rr(-420, 850, 20, 110, 4); ol('#6b4a2e'); rr(400, 850, 20, 110, 4); ol('#6b4a2e'); amphora(-300, 820, 0.8); cup(80, 800, 0.8, u > 0.3 ? -0.3 * Math.sin(seg(u, 0.3, 0.55) * Math.PI) : 0, 1 - seg(u, 0.3, 0.55)); person(260, 960, 600, CRIS, pose(u < 0.55 ? 'carry' : 'think', t), { expr: u < 0.55 ? 'happy' : 'worried', sweat: u > 0.6 }, t, true); });
  screen(() => { label('OTRA VERSIÓN', 270, 80, '#fff', lt); if (u > 0.6) { const d = 1 + Math.floor(seg(u, 0.6, 0.95) * 4.99); rr(W / 2 - 170, 360, 340, 200, 20); ol('#fbf7ea', 8); rr(W / 2 - 170, 360, 340, 60, 20); ol('#7a2b3a', 8); txt('DÍA', W / 2, 390, 40, '#fff', 0); txt(String(d), W / 2, 490, 100, OUT, 0); } }); });
// P17 but the one everyone remembers is the donkey (crowd laughing, pointing at the donkey)
sh(17, 0, (t, u, lt) => { camPath([0, 520, 1.0], [80, 560, 1.15], u); athens(t); L(1, () => { donkey(300, 960, 0.8, t, { eat: 0.2, chew: 1, look: 1 }); }); L(1.12, () => crowdRow(t, -330, 1210, 3, 470, 260, { cast: GCAST, pose: (i) => (i === 1 ? 'clap' : 'point'), expr: () => 'laugh', look: 0.6, noflip: true })); screen(() => label('EL BURRO', 300, 110, '#ffd23f', lt)); });
// P18 the master of calm... beaten by a laughing fit (sunset stoa, empty stool, fig)
sh(18, 0, (t, u, lt) => { camPath([0, 520, 1.05], [0, 640, 1.4], u); stoa(t, { sunset: true }); L(1, () => { stool(0, 960, 87, 1.2); fig(10, 862, 26, 0.3); donkey(lerp(300, 900, u), 960, 0.75, t, { walk: true, flip: false }); });
  screen(() => { if (u > 0.4) { g.globalAlpha = seg(u, 0.4, 0.55); rr(W / 2 - 300, 240, 600, 190, 26); ol('rgba(20,20,30,0.82)', 8); txt('CALMA 0', W / 2, 295, 62, '#9ad0ff', 0); txt('RISA 1', W / 2, 375, 62, '#ffd23f', 0); g.globalAlpha = 1; } }); });
// P19 would you have laughed at the donkey? (donkey stares into camera, push in)
sh(19, 0, (t, u, lt) => { camPath([300, 560, 1.2], [470, 640, 2.4], u, easeIn); courtyard(t); L(1, () => { table(150, 960, 1); basket(150, 790, 1, 0); donkey(320, 960, 0.95, t, { eat: 0.05, chew: 1, look: 1 }); }); screen(() => label('¿Y TÚ TE REÍRÍAS?', 300, 76, '#fff', lt)); });

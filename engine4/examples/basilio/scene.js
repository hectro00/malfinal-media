// Basilio I — emperador bizantino, accidente de caza (ago 886) (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const BAS0 = { skin: '#e3b48c', hair: '#3a2416', hairStyle: 'curly', shirt: '#9a7b55', jacket: null, coat: '#8a6a45', pants: '#5a4630', shoes: '#3a2a1a', beard: true, seed: 1 };
const BAS = { skin: '#e3b48c', hair: '#3a2416', hairStyle: 'curly', coat: '#5b2a6e', pants: '#3a1f48', shoes: '#c9a24a', beard: true, seed: 1 };
const BASO = Object.assign({}, BAS, { hair: '#cfcfcf' }); // old Basilio
const BASH = Object.assign({}, BASO, { coat: '#6b3a7e' }); // hunting
const MIG = { skin: '#f0c39b', hair: '#c9a24a', hairStyle: 'side', coat: '#8a1f3a', pants: '#4a1424', shoes: '#c9a24a', seed: 2 };
const NOB = { skin: '#f2c9a0', hair: '#5a3b22', hairStyle: 'bald', coat: '#2f5a7a', pants: '#2a2f3a', shoes: '#1b1b1b', mustache: true, seed: 3 };
const GRD = { skin: '#c98e62', hair: '#141414', hairStyle: 'side', hat: 'cap', hatColor: '#9aa3ad', coat: '#7a2b2b', pants: '#4a3a2a', shoes: '#3a2a1a', mustache: true, seed: 4 };
const GRDS = [0, 1, 2, 3].map((i) => Object.assign({}, GRD, { skin: ['#c98e62', '#e0a97f', '#b97f58', '#f2c9a0'][i], hair: ['#141414', '#5a3b22', '#2b1d14', '#7a5a3a'][i], mustache: i % 2 === 0, seed: 40 + i }));
const COURT = [0, 1, 2, 3, 4].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#e8b98f'][i], hair: ['#2b1d14', '#999', '#141414', '#7a5a3a', '#5a3b22'][i], hairStyle: ['side', 'bald', 'curly', 'bun', 'side'][i],
  coat: ['#2f5a7a', '#6b5a2a', '#2f6b4a', '#7a3a5a', '#4a4a7a'][i], pants: '#2a2a30', shoes: '#1b1b1b', dress: i === 3, beard: i === 1, seed: 60 + i }));
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #57', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function caption2(a, b, lt, col = '#ffd23f') { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(a, W / 2, 330, 80, '#fff', 14); if (b) txt(b, W / 2, 430, 54, col, 12); g.globalAlpha = 1; }); }
const FLOOR = 700;
function crown(x, y, s, col = '#e8b923') { g.save(); g.translate(x, y); g.scale(s, s); poly([[-50, 0], [50, 0], [56, -50], [30, -25], [14, -62], [0, -30], [-14, -62], [-30, -25], [-56, -50]]); ol(col, 6); circ(0, -14, 9); ol('#c0392b', 4); circ(-30, -10, 6); ol('#2f6db5', 3); circ(30, -10, 6); ol('#2f6db5', 3); g.restore(); }
// crown on top of a standing person's head (feet x,y, height h)
const crownOn = (x, y, h, k = 1) => crown(x, y - h * 0.9, h / 300 * 1.05 * k);
// quadruped (horse or deer) facing right; feet on y; s scale; o.run 0..1, o.antlers, o.col
function beast(x, y, s, t, o = {}) {
  const run = o.run || 0, col = o.col || '#8a5a32', dark = o.dark || '#5e3c20', dir = o.dir || 1;
  g.save(); g.translate(x, y); g.scale(s * dir, s);
  const bob = run ? Math.abs(Math.sin(t * 9)) * 18 * run : Math.sin(t * 2) * 2; g.translate(0, -bob);
  const legs = [[-105, 0], [-75, 1.7], [85, 0.9], [115, 2.6]];
  for (const [lx, ph] of legs) { const a = run ? Math.sin(t * 18 + ph) * 0.55 * run : Math.sin(t * 1.2 + ph) * 0.03; g.save(); g.translate(lx, -175); g.rotate(a); rr(-13, 0, 26, 95, 12); ol(dark, 6); g.translate(0, 90); g.rotate(run ? Math.max(0, Math.sin(t * 18 + ph + 1)) * 0.8 * run : 0); rr(-11, 0, 22, 90, 10); ol(dark, 6); rr(-14, 80, 28, 18, 6); ol('#2a1d12', 5); g.restore(); }
  // tail
  g.save(); g.translate(-150, -230); g.rotate(-0.6 + Math.sin(t * 6) * 0.15 * (1 + run * 2)); if (o.antlers) { ell(-10, 10, 18, 26); ol('#f3ead8', 5); } else { poly([[0, 0], [-30, 40], [-24, 120], [8, 50]]); ol(o.mane || '#2a1d12', 5); } g.restore();
  ell(0, -215, 160, 72); ol(col, 7);
  if (o.antlers) { ell(10, -175, 110, 26); g.fillStyle = '#f3ead8'; g.fill(); }
  // neck + head
  const na = run ? -0.25 + Math.sin(t * 9) * 0.06 : 0; g.save(); g.translate(115, -245); g.rotate(na);
  poly([[-30, 20], [40, 30], [95, -120], [45, -150]]); ol(col, 7);
  if (!o.antlers) { poly([[-25, 0], [45, -150], [25, -160], [-45, 5]]); ol(o.mane || '#2a1d12', 5); }
  g.save(); g.translate(80, -150); g.rotate(0.55); ell(40, 0, 70, 34); ol(col, 7); circ(95, 6, 6); ol(OUT, 0); g.restore();
  circ(78, -162, 8); ol('#fff', 3); circ(80, -162, 4); ol(OUT, 0);
  poly([[50, -170], [62, -215], [72, -168]]); ol(col, 5);
  let tip = [0, 0];
  if (o.antlers) { const A = (sx) => { line([[55 + sx, -185], [40 + sx, -300], [10 + sx * 2, -380]], 12, '#e0c9a0'); line([[45 + sx, -260], [95 + sx, -320]], 10, '#e0c9a0'); line([[38 + sx, -320], [70 + sx, -400]], 9, '#e0c9a0'); line([[20 + sx * 2, -350], [-20 + sx, -410]], 9, '#e0c9a0'); line([[52 + sx, -215], [0 + sx, -250]], 9, '#e0c9a0'); }; A(-18); A(14); }
  if (o.onHead) o.onHead();
  g.restore();
  if (o.rider) o.rider();
  g.restore();
  // world coords of antler base and back
  return { back: [x, y - (285 + bob) * s], antler: [x + dir * 175 * s, y - 470 * s] };
}
function rider(d, P, s, t, ex = 'determined', o = {}) { // seated person drawn in beast space (back around y=-285)
  person(-10, -150, 330, d, P, { expr: ex, look: 0.5, shadow: false, talk: o.talk }, t); if (o.crown) crownOn(-10, -150, 330);
}
function forest(t, o = {}) {
  sky(o.dusk ? '#e8a87c' : '#a9d3e8', o.dusk ? '#f4dcc0' : '#e9f3e0');
  L(0.1, () => clouds(t, -1000, 4));
  L(0.25, () => { g.fillStyle = '#9bbf8a'; for (let i = 0; i < 9; i++) { ell(-2400 + i * 600, -100, 420, 260); g.fill(); } });
  L(0.45, () => { for (let i = 0; i < 12; i++) { const x = -2600 + i * 460; tree(x, 450, 1.1, i + 2, t); circ(x, -90, 190); ol('#5f8f4e', 5); circ(x - 120, 20, 130); ol('#6a9a55', 5); circ(x + 120, 10, 140); ol('#557f45', 5); } });
  L(1, () => { ground(FLOOR, '#8aa66a', '#7a965c'); for (let i = 0; i < 10; i++) { const x = -3000 + i * 700; tree(x, FLOOR, 1.6, i + 9, t); circ(x, FLOOR - 480, 220); ol('#4f7f40', 6); circ(x + 150, FLOOR - 360, 150); ol('#5a8a48', 6); } });
  L(1.4, () => { for (let i = 0; i < 8; i++) { const x = -3000 + i * 820; ell(x, FLOOR + 600, 260, 140); ol('#3f6a34', 6); } });
}
function village(t) { sky('#a9d3e8', '#f6e6c8'); L(0.1, () => clouds(t, -900, 4)); L(0.3, () => { g.fillStyle = '#b7c98f'; ell(-800, 300, 1400, 400); g.fill(); ell(900, 320, 1300, 380); g.fill(); });
  L(0.6, () => { for (let i = 0; i < 6; i++) { const x = -1800 + i * 640; rr(x, 220, 300, 220, 6); ol('#d9c29a', 6); poly([[x - 30, 225], [x + 150, 60], [x + 330, 225]]); ol('#9a6a3a', 6); rr(x + 120, 330, 60, 110, 20); ol('#6a4a2a', 5); smoke(x + 240, 90, t + i, 1.2); } });
  L(1, () => { ground(FLOOR, '#b9a774', '#a8955f'); for (let i = 0; i < 12; i++) { const x = -2400 + i * 400; line([[x, FLOOR + 40], [x + 260, FLOOR + 40]], 5, '#8a7a4a'); } }); }
function city(t) { sky('#9cc0dc', '#f4dcc0'); L(0.1, () => clouds(t, -1000, 5)); L(0.25, () => { for (let i = 0; i < 4; i++) { const x = -1500 + i * 900; rr(x - 160, -350, 320, 400, 4); ol('#e6d3b0', 5); g.beginPath(); g.arc(x, -350, 160, Math.PI, 0); ol('#d4a94a', 5); rr(x - 8, -560, 16, 60, 3); ol('#d4a94a', 4); } });
  L(0.55, () => { rr(-2600, -150, 5200, 700, 4); ol('#c9b08a', 7); for (let i = 0; i < 9; i++) { const x = -2400 + i * 600; rr(x, -380, 200, 930, 4); ol('#bfa47c', 7); for (let k = 0; k < 4; k++) { rr(x + k * 52, -430, 40, 50, 3); ol('#bfa47c', 5); } } for (let y = -100; y < 550; y += 70) line([[-2600, y], [2600, y]], 3, 'rgba(90,60,30,0.3)');
    g.beginPath(); g.arc(0, 550, 230, Math.PI, 0); g.lineTo(230, 550); ol('#3a2a1a', 7); });
  L(1, () => ground(FLOOR, '#c9b48a', '#b8a275')); }
function stable(t) { g.fillStyle = '#6a4a2c'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#8a6440'; g.fillRect(-3000, -2000, 6000, 2700); for (let x = -3000; x < 3000; x += 140) line([[x, -2000], [x, 700]], 5, 'rgba(40,25,10,0.4)'); for (let i = 0; i < 5; i++) { rr(-1600 + i * 700, -700, 300, 220, 6); ol('#f6e3a8', 6); } });
  L(1, () => { ground(FLOOR, '#c9a95a', '#b8963f'); for (let i = 0; i < 8; i++) { ell(-2000 + i * 560, FLOOR - 30, 200, 70); ol('#e3c46a', 5); } rr(-2600, FLOOR - 260, 5200, 30, 4); ol('#5a3a1e', 6); for (let x = -2600; x < 2600; x += 400) { rr(x, FLOOR - 300, 34, 300, 4); ol('#5a3a1e', 6); } }); }
function palace(t, o = {}) { g.fillStyle = '#3a1f48'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#5b2a6e'; g.fillRect(-3000, -2400, 6000, 3100); for (let i = 0; i < 9; i++) { const x = -2400 + i * 600; rr(x, -1500, 110, 2200, 10); ol('#e6d3b0', 6); rr(x - 20, -1540, 150, 50, 6); ol('#d4a94a', 5); }
    for (let i = 0; i < 40; i++) { circ(-2400 + R(i) * 4800, -1300 + R(i + 1) * 500, 8); ol('rgba(232,185,35,0.6)', 0); } g.beginPath(); g.arc(0, -500, 380, Math.PI, 0); ol('#d4a94a', 8); g.beginPath(); g.arc(0, -500, 320, Math.PI, 0); ol('#2f4a7a', 6); });
  L(1, () => { g.fillStyle = '#7a2b2b'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); poly([[-260, FLOOR], [260, FLOOR], [700, FLOOR + 1500], [-700, FLOOR + 1500]]); ol('#a8322e', 5); }); }
function throne(x, s = 1) { g.save(); g.translate(x, FLOOR); g.scale(s, s); rr(-150, -560, 300, 560, 30); ol('#d4a94a', 7); rr(-110, -520, 220, 300, 20); ol('#8a1f3a', 6); rr(-170, -240, 340, 80, 14); ol('#e8b923', 7); rr(-150, -170, 300, 170, 8); ol('#b8902e', 7); circ(0, -580, 40); ol('#e8b923', 6); g.restore(); }
function bedroom(t, cand = 1) { g.fillStyle = '#1e1428'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#2e1f3a'; g.fillRect(-3000, -2400, 6000, 3100); rr(-500, -1100, 300, 480, 150); ol('#3e5a8a', 6); circ(-350, -950, 40); ol('#fff6d8', 0); });
  L(1, () => { g.fillStyle = '#3a2430'; g.fillRect(-5000, FLOOR, 10000, 4000); rr(-520, FLOOR - 330, 1040, 330, 18); ol('#5a3a24', 7); rr(-560, FLOOR - 620, 70, 620, 10); ol('#5a3a24', 7); rr(-500, FLOOR - 300, 1000, 120, 20); ol('#e9e2d6', 6); ell(-380, FLOOR - 320, 120, 60); ol('#fff', 6);
    rr(620, FLOOR - 260, 40, 260, 6); ol('#c9a24a', 6); rr(605, FLOOR - 400, 70, 140, 10); ol('#f2ead8', 6); if (cand > 0) { g.globalAlpha = cand; ell(640, FLOOR - 440, 18 + Math.sin(t * 13) * 3, 38); ol('#ffd23f', 3); g.globalAlpha = 0.18 * cand; circ(640, FLOOR - 440, 260); g.fillStyle = '#ffd23f'; g.fill(); g.globalAlpha = 1; } }); }
function dragged(x, y, s, t, d) { // man pulled on his back behind the deer (head away from deer), with dust
  g.save(); g.globalAlpha = 0.6; for (let i = 0; i < 4; i++) puff(x - 380 - i * 110, y + 30, 0.8 * s, ((t * 1.8 + i * 0.25) % 1), '#c9b48a'); g.restore();
  g.save(); g.translate(x, y); g.rotate(-1.45 + Math.sin(t * 9) * 0.06); person(0, 0, 420 * s, d, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore();
}
function knife(x, y, s, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); rr(-12, -10, 50, 20, 6); ol('#5a3a1e', 5); poly([[38, -10], [130, -4], [150, 0], [38, 12]]); ol('#dfe6ee', 5); g.restore(); }
// ---------- shot table ----------
// P0 hook: the deer charges through the forest dragging the emperor
sh(0, 0, (t, u, lt) => { const x = lerp(-900, 500, u); camTo(x - 420, 420, 0.9); handheld(t, 8); forest(t); L(1, () => { const B = beast(x, FLOOR, 1.2, t, { run: 1, antlers: true, col: '#a8703e', dark: '#7a4e28' }); line([[x - 60, FLOOR - 350], [x - 330, FLOOR - 110]], 6, '#6a3a1e'); dragged(x - 420, FLOOR - 60, 1, t, BASO); crown(x - 260 - lt * 120, FLOOR - 30 - Math.abs(Math.sin(lt * 7)) * 80, 1.1, '#e8b923'); });
  screen(() => speedLines(t, 'h', 0.6, 'rgba(255,255,255,0.35)')); tag(seg(lt, 0, 0.3)); popText('EMPERADOR', 1500, lt, 0.05, '#ffd23f', 110); popText('VS. CIERVO', 1620, lt, 0.35, '#fff', 100); }, 1);
// P1 peasant in his village
sh(1, 0, (t, u, lt) => { camPath([-300, 150, 0.85], [0, 180, 0.95], u); village(t); L(1, () => { person(lerp(-650, 80, ease(seg(u, 0, 0.8))), FLOOR + 140, 540, BAS0, u < 0.8 ? pose('walk', t) : pose('stand', t), { expr: 'smile', look: 0.5 }, t); person(450, FLOOR + 80, 300, Object.assign({}, BAS0, { hairStyle: 'bun', beard: false, dress: true, coat: '#7a5a3a' }), pose('crank', t), { expr: 'neutral' }, t, true); });
  caption2('BIZANCIO · SIGLO IX', 'BASILIO, CAMPESINO', lt); });
// P2 arrives at Constantinople with a bundle
sh(2, 0, (t, u, lt) => { camPath([0, 300, 0.7], [0, 220, 0.85], u); city(t); L(1, () => { const x = lerp(-700, -100, ease(seg(u, 0, 0.9))); person(x, FLOOR + 160, 520, BAS0, pose('walk', t, { armR: -2.6, elbR: -0.2 }), { expr: 'happy', look: 0.6, hold: (hR) => { line([[hR[0], hR[1]], [hR[0] + 60, hR[1] - 120]], 8, '#5a3a1e'); circ(hR[0] + 70, hR[1] - 140, 45); ol('#c9a77a', 5); } }, t); crowdRow(t, 200, FLOOR + 120, 3, 400, 260, { cast: COURT, breath: false }); });
  caption2('CONSTANTINOPLA', 'BUSCANDO TRABAJO', lt); });
// P3 a noble hires him to look after the horses: he brushes a horse
sh(3, 0, (t, u, lt) => { camPath([150, 150, 0.7], [100, 180, 0.78], u); stable(t); L(1, () => { beast(150, FLOOR + 80, 1.1, t, { col: '#5a3a24', dark: '#3e2716', mane: '#1d140c' }); person(-500, FLOOR + 120, 520, NOB, pose('point', t), { expr: 'talk', talk: u < 0.5, look: 0.6 }, t); person(400, FLOOR + 160, 500, BAS0, pose('crank', t), { expr: 'smile', look: -0.6, hold: (hR) => { rr(hR[0] - 30, hR[1] - 15, 60, 30, 8); ol('#8a5a32', 4); } }, t, true); });
  caption2('MOZO DE ESTABLO', '', lt); });
// P4 tames a rearing horse; emperor Miguel claps
sh(4, 0, (t, u, lt) => { camPath([0, 100, 0.62], [100, 120, 0.7], u); stable(t); const rear = Math.max(0, Math.sin(Math.PI * seg(u, 0.05, 0.5))) * 0.5; L(1, () => { g.save(); g.translate(-150, FLOOR + 60); g.rotate(-rear); beast(0, 0, 1.05, t, { run: rear > 0.1 ? 0.6 : 0, col: '#f2ede2', dark: '#cfc6b4', mane: '#8a7a6a' }); g.restore();
  person(330, FLOOR + 120, 520, BAS0, pose(u < 0.5 ? 'no' : 'proud', t, u < 0.5 ? { armR: -2.2 } : {}), { expr: 'determined', look: -0.7 }, t, true); person(-720, FLOOR + 160, 540, MIG, pose(u > 0.5 ? 'clap' : 'shock', t), { expr: u > 0.5 ? 'happy' : 'shock' }, t); crownOn(-720, FLOOR + 160, 540); });
  if (u > 0.5) popText('¡LO QUIERO A MI LADO!', 1560, lt, dur(4) * 0.5, '#ffd23f', 76); });
// P5 two thrones: groom -> co-emperor
sh(5, 0, (t, u, lt) => { camPath([0, 250, 0.78], [0, 280, 0.88], u); palace(t); L(1, () => { throne(-330); throne(330); person(-330, FLOOR - 170, 470, MIG, pose('sit', t), { expr: 'smile', look: 0.6, shadow: false }, t); crownOn(-330, FLOOR - 170, 470);
  const k = ease(seg(u, 0.2, 0.6)); person(330, FLOOR - 170, 470, k < 0.5 ? BAS0 : BAS, pose('sit', t), { expr: 'grin', look: -0.6, shadow: false }, t, true); if (k > 0.5) crownOn(330, FLOOR - 170 - (1 - back(seg(u, 0.5, 0.7))) * 200, 470); if (k > 0 && k < 1) { puff(330, FLOOR - 400, 1.6, k, '#ffe6a3'); } });
  if (u > 0.55) popText('COEMPERADOR', 1560, lt, dur(5) * 0.55, '#ffd23f', 110); });
// P6 867: alone on the throne (Miguel's empty seat)
sh(6, 0, (t, u, lt) => { camPath([0, 120, 0.7], [0, 0, 0.62], u); palace(t); L(1, () => { throne(0, 1.2); person(0, FLOOR - 210, 560, BAS, pose('proud', t), { expr: 'smug', look: 0.2, shadow: false }, t); crownOn(0, FLOOR - 210, 560, 1.1); crowdRow(t, -900, FLOOR + 330, 5, 440, 450, { cast: COURT, pose: () => 'cover', expr: () => 'worried', talk: false, breath: false }); });
  popText('867', 450, lt, 0.2, '#ffd23f', 200); popText('ÉL SOLO', 620, lt, 0.6, '#fff', 90); });
// P7 laws: writes, scrolls stack up
sh(7, 0, (t, u, lt) => { camPath([0, 150, 0.85], [0, 120, 0.95], u); palace(t); L(1, () => { rr(-420, FLOOR - 250, 840, 40, 8); ol('#6a4022', 7); rr(-380, FLOOR - 210, 40, 210, 6); ol('#6a4022', 6); rr(340, FLOOR - 210, 40, 210, 6); ol('#6a4022', 6);
  const n = Math.floor(seg(u, 0.1, 0.9) * 8); for (let i = 0; i < n; i++) { const sx = 120 + (i % 3) * 80, sy = FLOOR - 290 - Math.floor(i / 3) * 70; ell(sx, sy, 45, 30); ol('#f2ead8', 5); }
  person(-170, FLOOR + 60, 560, BAS, pose('write', t), { expr: 'determined', look: 0.5, hold: (hR) => line([[hR[0], hR[1]], [hR[0] + 30, hR[1] - 60]], 5, '#fff') }, t); crownOn(-170, FLOOR + 60, 560); });
  caption2('20 AÑOS', 'LEYES DEL IMPERIO', lt); });
// P8 loves hunting: rides through the forest
sh(8, 0, (t, u, lt) => { const x = lerp(-600, 600, u); camTo(x, 380, 0.95); forest(t); L(1, () => { beast(x, FLOOR + 40, 1.0, t, { run: 0.7, col: '#5a3a24', dark: '#3e2716', mane: '#1d140c', rider: () => rider(BAS, pose('sit', t, { armR: -1.3, elbR: 0.6 }), 1, t, 'happy', { crown: true }) }); });
  caption2('SU PASIÓN:', 'LA CACERÍA', lt); }, 1);
// P9 August 886, an old man now
sh(9, 0, (t, u, lt) => { camPath([0, 380, 1.0], [0, 330, 1.2], u); forest(t); L(1, () => { beast(0, FLOOR + 40, 1.0, t, { col: '#5a3a24', dark: '#3e2716', mane: '#1d140c', rider: () => rider(BASO, pose('sit', t), 1, t, 'neutral', { crown: true }) }); });
  screen(() => { const a = seg(lt, 0.1, 0.4); g.globalAlpha = a; rr(W / 2 - 230, 250, 460, 200, 24); ol('#fff', 8); txt('AGO 886', W / 2, 320, 84, '#c0392b', 0); txt('YA ES MAYOR', W / 2, 400, 44, OUT, 0); g.globalAlpha = 1; }); });
// P10 a huge stag appears
sh(10, 0, (t, u, lt) => { camPath([300, 150, 0.6], [350, 100, 0.68], u); forest(t); L(1, () => { const k = easeOut(seg(u, 0, 0.5)); beast(lerp(1400, 600, k), FLOOR + 60, 1.35, t, { run: 1 - k, antlers: true, dir: -1, col: '#a8703e', dark: '#7a4e28' }); person(-200, FLOOR + 120, 520, BASO, pose(u > 0.45 ? 'shock' : 'stand', t), { expr: u > 0.45 ? 'shock' : 'neutral', look: 0.7 }, t); crownOn(-200, FLOOR + 120, 520); });
  if (u > 0.5) popText('¡ENORME!', 1580, lt, dur(10) * 0.5, '#ffd23f', 110); });
// P11 the antlers catch his belt
sh(11, 0, (t, u, lt) => { camPath([150, 0, 0.8], [180, 50, 1.05], u); forest(t); L(1, () => { const k = ease(seg(u, 0, 0.55)); beast(lerp(700, 480, k), FLOOR + 60, 1.3, t, { antlers: true, dir: -1, col: '#a8703e', dark: '#7a4e28' }); person(lerp(-250, -60, k), FLOOR + 120, 520, BASO, pose('plead', t), { expr: u > 0.55 ? 'scared' : 'neutral', look: 0.7 }, t); crownOn(lerp(-250, -60, k), FLOOR + 120, 520);
  if (u > 0.55) { line([[-60 + 60, FLOOR + 120 - 200], [210, FLOOR - 330]], 7, '#6a3a1e'); circ(0, FLOOR - 80, 16); ol('#e8b923', 5); } }); shakeAt(t, t - lt + dur(11) * 0.55, 22);
  if (u > 0.55) popText('¡ATORADO!', 1580, lt, dur(11) * 0.55, '#ff3b30', 120); });
// P12 the stag bolts dragging him (camera follows)
sh(12, 0, (t, u, lt) => { const x = lerp(-600, 900, u); camTo(x - 400, 420, 0.88); handheld(t, 10); forest(t); L(1, () => { beast(x, FLOOR, 1.2, t, { run: 1, antlers: true, col: '#a8703e', dark: '#7a4e28' }); line([[x - 60, FLOOR - 350], [x - 330, FLOOR - 110]], 6, '#6a3a1e'); dragged(x - 420, FLOOR - 60, 1, t, BASO); });
  screen(() => speedLines(t, 'h', 0.9, 'rgba(255,255,255,0.4)')); }, 1);
// P13 ~25 km: map of the forest with a dotted trail
sh(13, 0, (t, u, lt) => { camPath([0, 0, 0.9], [0, 0, 1.0], u); g.fillStyle = '#e9dcb4'; g.fillRect(0, 0, W, H); L(1, () => { for (let i = 0; i < 40; i++) { const x = -500 + R(i) * 1000, y = -800 + R(i + 1) * 1600; circ(x, y, 40); ol('#7a9a5c', 4); line([[x, y + 40], [x, y + 70]], 6, '#5a3a1e'); }
  const k = seg(u, 0.05, 0.85); g.save(); g.setLineDash([24, 18]); const pts = []; for (let i = 0; i <= 40 * k; i++) { const s0 = i / 40; pts.push([lerp(-400, 380, s0) + Math.sin(s0 * 9) * 140, lerp(700, -650, s0)]); } if (pts.length > 1) line(pts, 12, '#c0392b'); g.restore(); if (pts.length) { const p = pts[pts.length - 1]; g.save(); g.translate(p[0], p[1]); g.scale(0.25, 0.25); beast(0, 0, 1, t, { run: 1, antlers: true, col: '#a8703e', dark: '#7a4e28' }); g.restore(); } });
  screen(() => { rr(W / 2 - 260, 230, 520, 190, 24); ol('#1d1f24', 8); txt(Math.floor(seg(u, 0.05, 0.85) * 25) + ' KM', W / 2, 325, 110, '#ffd23f', 0); }); });
// P14 a guard runs in and cuts the belt; the stag escapes
sh(14, 0, (t, u, lt) => { camPath([0, 200, 0.72], [80, 200, 0.8], u); forest(t); const cut = seg(u, 0.5, 0.56); L(1, () => {
  const sx = u < 0.5 ? 300 : lerp(300, 1600, easeIn(seg(u, 0.52, 1))); beast(sx, FLOOR + 40, 1.1, t, { run: u < 0.5 ? 0.5 : 1, antlers: true, col: '#a8703e', dark: '#7a4e28' });
  if (u < 0.52) line([[sx - 60, FLOOR - 290], [-80, FLOOR + 40]], 6, '#6a3a1e');
  g.save(); g.translate(-150, FLOOR + 60); g.rotate(-1.4); person(0, 0, 440, BASO, pose('fall', t * 0.5), { expr: u < 0.56 ? 'scared' : 'shock', shadow: false }, t); g.restore();
  const gx = lerp(-1200, -330, easeOut(seg(u, 0, 0.45))); person(gx, FLOOR + 140, 520, GRD, u < 0.45 ? pose('run', t) : pose('stamp', t, { armR: lerp(-2.9, -1.2, cut) }), { expr: 'determined', look: 0.6, hold: (hR) => knife(hR[0], hR[1], 1, -0.5) }, t);
  if (cut > 0 && cut < 1) puff(-80, FLOOR + 30, 1, cut, '#fff'); }); shakeAt(t, t - lt + dur(14) * 0.5, 24);
  if (u > 0.55) popText('¡CORTADO!', 1580, lt, dur(14) * 0.55, '#4be37a', 110); });
// P15 Basilio sees the knife: "you want to kill me!"
sh(15, 0, (t, u, lt) => { camPath([0, 150, 0.8], [0, 120, 0.92], u); forest(t); L(1, () => { person(-280, FLOOR + 120, 520, BASO, pose(u < 0.45 ? 'shock' : 'point', t, u < 0.45 ? {} : { armR: -1.6 }), { expr: u < 0.45 ? 'shock' : 'angry', talk: u > 0.45, look: 0.6 }, t); crownOn(-280, FLOOR + 120, 520);
  person(300, FLOOR + 140, 520, GRD, pose(u < 0.45 ? 'proud' : 'plead', t), { expr: u < 0.45 ? 'happy' : 'scared', look: -0.6, sweat: u > 0.5, hold: (hR) => knife(hR[0], hR[1], 1.1, 0.4) }, t, true); });
  screen(() => { if (u > 0.45) { const k = back(seg(u, 0.45, 0.6)); g.save(); g.translate(W / 2, 430); g.scale(k, k); rr(-340, -90, 680, 180, 30); ol('#fff', 7); txt('¡ME QUIERES MATAR!', 0, 0, 56, '#c0392b', 0); g.restore(); } }); });
// P16 he has his rescuer taken away (no execution shown: guards walk him out, door shuts)
sh(16, 0, (t, u, lt) => { camPath([0, 100, 0.7], [-100, 120, 0.78], u); palace(t); L(1, () => { throne(-500); person(-500, FLOOR - 170, 470, BASO, pose('point', t, { armR: -1.5 }), { expr: 'angry', talk: true, look: 0.6, shadow: false }, t); crownOn(-500, FLOOR - 170, 470);
  const k = seg(u, 0.25, 1), x = lerp(250, 1400, k); person(x - 230, FLOOR + 150, 500, GRDS[1], pose('walk', t), { expr: 'determined', look: 0.5 }, t); person(x, FLOOR + 160, 500, GRD, pose(k > 0 ? 'walk' : 'plead', t), { expr: 'scared', look: -0.8, sweat: true }, t); person(x + 230, FLOOR + 150, 500, GRDS[2], pose('walk', t), { expr: 'determined', look: 0.5 }, t); });
  if (u > 0.3) popText('¡LLÉVENSELO!', 1580, lt, dur(16) * 0.3, '#ff3b30', 110); });
// P17 fever in bed, candle goes out -> crown on the pillow
sh(17, 0, (t, u, lt) => { camPath([0, 300, 0.85], [-150, 350, 1.05], u); const out = seg(u, 0.6, 0.7); bedroom(t, 1 - out); L(1, () => { if (u < 0.7) { g.save(); g.translate(20, FLOOR - 330); g.rotate(-1.57); person(0, 0, 400, BASO, pose('stand', t), { expr: 'pain', sweat: true, shadow: false }, t); g.restore(); rr(-300, FLOOR - 360, 780, 110, 30); ol('#cfc6e8', 6); } else { ell(-380, FLOOR - 320, 120, 60); ol('#fff', 6); crown(-380, FLOOR - 360, 1.2); } });
  screen(() => { if (u < 0.6) { g.globalAlpha = seg(lt, 0.2, 0.5); txt('🌡️ FIEBRE', W / 2, 330, 90, '#ff3b30', 14); g.globalAlpha = 1; } if (out > 0) { g.fillStyle = `rgba(5,5,15,${0.45 * out})`; g.fillRect(0, 0, W, H); } }); });
// P18 the winner: the stag in the forest wearing the crown on its antlers
sh(18, 0, (t, u, lt) => { camPath([0, 50, 0.6], [250, -50, 0.85], u); forest(t, { dusk: true }); L(1, () => { beast(0, FLOOR + 60, 1.35, t, { antlers: true, col: '#a8703e', dark: '#7a4e28', onHead: () => crown(60, -400, 0.9) }); });
  if (u > 0.4) popText('GANÓ EL CIERVO', 1560, lt, dur(18) * 0.4, '#ffd23f', 110); });
// P19 question: guard holding the knife, stag watching
sh(19, 0, (t, u, lt) => { camPath([0, 100, 0.7], [-80, 0, 1.2], u, easeIn); forest(t, { dusk: true }); L(1, () => { beast(450, FLOOR + 40, 1.0, t, { antlers: true, dir: -1, col: '#a8703e', dark: '#7a4e28' }); person(-200, FLOOR + 120, 540, GRD, pose('think', t), { expr: 'worried', look: 0.6, hold: (hR) => knife(hR[0], hR[1], 1, -0.6) }, t); });
  popText('¿LO HABRÍAS', 520, lt, 0.3, '#ffd23f', 100); popText('SALVADO?', 640, lt, 0.5, '#ffd23f', 100); });

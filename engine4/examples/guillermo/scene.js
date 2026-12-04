// Guillermo III de Orange — caída del caballo por una topera (feb 1702) (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const WIL = { skin: '#efc8a2', hair: '#3a2416', hairStyle: 'curly', coat: '#c8641e', pants: '#2a2f4a', shoes: '#1b1b1b', mustache: true, seed: 1 };
const WILK = Object.assign({}, WIL, { coat: '#7a1f2e', pants: '#2a1a2a', shoes: '#c9a24a' }); // king robes
const WILR = Object.assign({}, WIL, { coat: '#2f3a5a', hat: 'bicorne', hatColor: '#1d1b22' }); // riding
const WILO = Object.assign({}, WILR, { hair: '#6a5040' }); // older
const JAC = { skin: '#f2d0b0', hair: '#141414', hairStyle: 'curly', coat: '#2f4a8a', pants: '#2a2a40', shoes: '#c9a24a', seed: 2 };
const SOL = { skin: '#e0a97f', hair: '#2b1d14', hairStyle: 'side', hat: 'bicorne', coat: '#c8641e', pants: '#2a2f4a', shoes: '#1b1b1b', mustache: true, seed: 3 };
const SOLS = [0, 1, 2, 3, 4].map((i) => Object.assign({}, SOL, { skin: ['#e0a97f', '#f2c9a0', '#c98e62', '#f5d2b3', '#e8b98f'][i], hair: ['#2b1d14', '#7a5a3a', '#141414', '#5a3b22', '#3a2416'][i], mustache: i % 2 === 0, seed: 30 + i }));
const DOC = { skin: '#f2c9a0', hair: '#cfcfcf', hairStyle: 'curly', coat: '#1d1d24', pants: '#1d1d24', shoes: '#1b1b1b', glasses: true, seed: 5 };
const JAK = [0, 1, 2, 3].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#c98e62'][i], hair: ['#5a3b22', '#141414', '#7a5a3a', '#2b1d14'][i], hairStyle: ['side', 'curly', 'bald', 'side'][i], hat: [null, 'bicorne', null, 'cap'][i], hatColor: '#3a2a1a',
  coat: ['#3a5a3a', '#5a3a5a', '#6a4a2a', '#2f4a6a'][i], pants: '#2a2a30', shoes: '#1b1b1b', beard: i === 2, mustache: i === 1, seed: 50 + i }));
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #58', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function caption2(a, b, lt, col = '#ffd23f') { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(a, W / 2, 330, 80, '#fff', 14); if (b) txt(b, W / 2, 430, 54, col, 12); g.globalAlpha = 1; }); }
const FLOOR = 700;
function crown(x, y, s, col = '#e8b923') { g.save(); g.translate(x, y); g.scale(s, s); poly([[-50, 0], [50, 0], [56, -50], [30, -25], [14, -62], [0, -30], [-14, -62], [-30, -25], [-56, -50]]); ol(col, 6); circ(0, -14, 9); ol('#c0392b', 4); circ(-30, -10, 6); ol('#2f6db5', 3); circ(30, -10, 6); ol('#2f6db5', 3); g.restore(); }
const crownOn = (x, y, h, k = 1) => crown(x, y - h * 0.9, h / 300 * 1.05 * k);
// horse facing right; feet on y
function horse(x, y, s, t, o = {}) {
  const run = o.run || 0, col = o.col || '#b5652e', dark = o.dark || '#8a4a1e', dir = o.dir || 1;
  g.save(); g.translate(x, y); g.scale(s * dir, s); if (o.pitch) { g.translate(150, 0); g.rotate(o.pitch); g.translate(-150, 0); }
  const bob = run ? Math.abs(Math.sin(t * 9)) * 18 * run : Math.sin(t * 2) * 2; g.translate(0, -bob);
  const legs = [[-105, 0], [-75, 1.7], [85, 0.9], [115, 2.6]];
  legs.forEach(([lx, ph], i) => { let a = run ? Math.sin(t * 18 + ph) * 0.55 * run : Math.sin(t * 1.2 + ph) * 0.03; let sink = 0; if (o.sink && i === 3) { a = 0.15; sink = o.sink; } g.save(); g.translate(lx, -175 + sink); g.rotate(a); rr(-13, 0, 26, 95, 12); ol(dark, 6); g.translate(0, 90); g.rotate(run && !(o.sink && i === 3) ? Math.max(0, Math.sin(t * 18 + ph + 1)) * 0.8 * run : 0); rr(-11, 0, 22, 90, 10); ol(dark, 6); rr(-14, 80, 28, 18, 6); ol('#2a1d12', 5); g.restore(); });
  g.save(); g.translate(-150, -230); g.rotate(-0.6 + Math.sin(t * 6) * 0.15 * (1 + run * 2)); poly([[0, 0], [-30, 40], [-24, 120], [8, 50]]); ol(o.mane || '#3a1d0c', 5); g.restore();
  ell(0, -215, 160, 72); ol(col, 7);
  rr(-70, -290, 120, 40, 12); ol('#7a1f2e', 5); // saddle cloth
  const na = run ? -0.25 + Math.sin(t * 9) * 0.06 : 0; g.save(); g.translate(115, -245); g.rotate(na + (o.headUp || 0));
  poly([[-30, 20], [40, 30], [95, -120], [45, -150]]); ol(col, 7);
  poly([[-25, 0], [45, -150], [25, -160], [-45, 5]]); ol(o.mane || '#3a1d0c', 5);
  g.save(); g.translate(80, -150); g.rotate(0.55); ell(40, 0, 70, 34); ol(col, 7); circ(95, 6, 6); ol(OUT, 0); g.restore();
  circ(78, -162, 8); ol('#fff', 3); circ(80, -162, 4); ol(OUT, 0);
  poly([[50, -170], [62, -215], [72, -168]]); ol(col, 5);
  g.restore();
  if (o.rider) o.rider();
  g.restore();
}
function rider(d, P, t, ex = 'happy', o = {}) { person(-10, -150, 330, d, P, { expr: ex, look: 0.5, shadow: false, talk: o.talk }, t); }
// mole: little dark velvet creature, pink nose & hands; x,y = belly bottom
function mole(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s * (o.dir || 1), s);
  const dig = o.dig ? Math.sin(t * 16) * 0.5 : 0;
  ell(0, -45, 75, 50); ol('#2b2630', 6); ell(-10, -60, 40, 20); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fill();
  g.save(); g.translate(50, -30); g.rotate(dig); ell(20, 0, 26, 14); ol('#f0a0b0', 5); g.restore();
  g.save(); g.translate(-45, -25); g.rotate(-dig); ell(-15, 0, 22, 12); ol('#f0a0b0', 5); g.restore();
  ell(78, -55, 24, 14); ol('#2b2630', 5); circ(100, -58, 12); ol('#f07a9a', 4);
  circ(48, -72, 5); ol('#111', 0); if (o.vest) { poly([[-40, -80], [30, -85], [40, -20], [-30, -15]]); ol('#121018', 4); for (let k = 0; k < 3; k++) { circ(30, -70 + k * 18, 4); ol('#e8b923', 2); } }
  if (o.crown) crown(20, -92, 0.5);
  g.restore(); }
function molehill(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-90, 0); g.quadraticCurveTo(0, -110, 90, 0); g.closePath(); ol('#6a4a2a', 6); for (let k = 0; k < 5; k++) { circ(-50 + k * 25, -20 - R(k) * 30, 8); ol('#5a3a1e', 0); } g.restore(); }
function ship(x, y, s, t, col = '#c8641e') { g.save(); g.translate(x, y + Math.sin(t * 1.6 + x * 0.01) * 10); g.rotate(Math.sin(t * 1.3 + x) * 0.03); g.scale(s, s);
  poly([[-170, -60], [170, -60], [130, 30], [-140, 30]]); ol('#7a4a24', 7); rr(-150, -80, 40, 30, 4); ol('#5a3a1e', 5);
  line([[0, -60], [0, -380]], 9, '#4a2a14'); line([[-80, -60], [-80, -300]], 7, '#4a2a14');
  poly([[-110, -350], [100, -350], [115, -150], [-120, -150]]); ol('#f4ecd8', 6); poly([[-150, -280], [-20, -280], [-15, -130], [-150, -130]]); ol('#efe5cc', 6);
  poly([[0, -380], [70, -400], [0, -420]]); ol(col, 4); g.restore(); }
function sea(t, o = {}) { sky(o.storm ? '#6a7a8a' : '#a9d3e8', '#e9f3f4'); L(0.1, () => clouds(t, -1000, 5)); L(0.3, () => { g.fillStyle = '#5a8ab0'; g.fillRect(-4000, 150, 8000, 3000); });
  L(1, () => { g.fillStyle = '#3f74a0'; g.fillRect(-4000, 500, 8000, 3000); for (let i = 0; i < 30; i++) { const x = ((R(i) * 6000 + t * 60) % 6000) - 3000, y = 560 + R(i + 2) * 900; line([[x, y], [x + 60, y - 14], [x + 120, y]], 6, 'rgba(255,255,255,0.6)'); } }); }
function holland(t) { sky('#a9d3e8', '#f2ead0'); L(0.1, () => clouds(t, -900, 4)); L(0.35, () => { g.fillStyle = '#a8c98a'; g.fillRect(-4000, 200, 8000, 2000); for (let i = 0; i < 4; i++) windmill(-1600 + i * 1000, 220, 0.7, t + i); });
  L(1, () => { ground(FLOOR, '#9fbf7e', '#8aa96a'); g.fillStyle = '#5a8ab0'; rr(-3000, FLOOR + 220, 6000, 160, 0); ol('#5a8ab0', 6); for (let i = 0; i < 12; i++) line([[-2600 + i * 450, FLOOR + 300], [-2540 + i * 450, FLOOR + 290]], 5, 'rgba(255,255,255,0.7)'); }); }
function windmill(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-80, 0], [80, 0], [50, -360], [-50, -360]]); ol('#b0503a', 7); poly([[-70, -360], [70, -360], [0, -440]]); ol('#5a3a24', 6); rr(-25, -80, 50, 80, 20); ol('#4a2a14', 5);
  g.save(); g.translate(0, -380); g.rotate(t * 0.8); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); rr(-14, 0, 28, 280, 4); ol('#f2ead8', 5); } circ(0, 0, 18); ol('#3a2a1a', 5); g.restore(); g.restore(); }
function beach(t) { sky('#b8d4e6', '#f2e6d0'); L(0.1, () => clouds(t, -900, 4)); L(0.3, () => { g.fillStyle = '#5a8ab0'; g.fillRect(-4000, 100, 8000, 600); g.fillStyle = '#e6d39e'; ell(1600, 260, 1500, 160); g.fill(); });
  L(0.55, () => { for (let i = 0; i < 5; i++) ship(-1600 + i * 520, 360, 0.5, t); });
  L(1, () => { g.fillStyle = '#e8d6a0'; g.fillRect(-4000, FLOOR - 40, 8000, 3000); line([[-4000, FLOOR - 40], [4000, FLOOR - 40]], 6); g.fillStyle = '#5a8ab0'; rr(-3000, FLOOR - 40, 1800, 60, 30); g.fill(); }); }
function hall(t) { g.fillStyle = '#3a1f28'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#5a2a34'; g.fillRect(-3000, -2400, 6000, 3100); for (let i = 0; i < 7; i++) { const x = -2000 + i * 660; rr(x, -1300, 300, 900, 150); ol('#8ab0d8', 6); line([[x + 150, -1300], [x + 150, -400]], 5); }
    for (let i = 0; i < 5; i++) { const x = -1600 + i * 800; rr(x, -500, 220, 420, 6); ol('#c8641e', 5); txt(['🦁', '🌹', '☘', '🦁', '🌹'][i], x + 110, -300, 120, '#fff', 0); } });
  L(1, () => { g.fillStyle = '#6a3a2a'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); poly([[-260, FLOOR], [260, FLOOR], [700, FLOOR + 1500], [-700, FLOOR + 1500]]); ol('#a8322e', 5); }); }
function battle(t) { sky('#c9b8a0', '#e8d8c0'); L(0.1, () => clouds(t, -900, 4, 1.2)); L(0.3, () => { g.fillStyle = '#a0a87a'; ell(-800, 300, 1600, 380); g.fill(); ell(1000, 340, 1500, 360); g.fill(); for (let i = 0; i < 6; i++) smoke(-1600 + i * 600, 200, t + i, 2.5); });
  L(1, () => { ground(FLOOR, '#9aa070', '#868c5c'); for (let i = 0; i < 6; i++) { const x = -2000 + i * 800; puff(x, FLOOR - 40, 1.6, (t * 0.5 + i * 0.17) % 1, '#e9e2d6'); } }); }
function cannon(x, y, s, t, fire = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.rotate(-0.2); rr(-40, -150, 260, 70, 30); ol('#3a3a42', 7); g.restore(); circ(-30, -50, 55); ol('#6a4a2a', 7); circ(-30, -50, 12); ol('#3a2a1a', 4); if (fire > 0 && fire < 1) puff(240, -170, 1.2, fire, '#fff'); g.restore(); }
function palaceBG() { L(0.35, () => { g.fillStyle = '#b04a3a'; rr(-1500, -250, 3000, 520, 4); ol('#b04a3a', 7); for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) { rr(-1400 + i * 200, -180 + r * 220, 90, 140, 6); ol('#f2ead8', 5); } rr(-1500, -290, 3000, 50, 4); ol('#e6d3b0', 6); for (let i = 0; i < 6; i++) { rr(-1300 + i * 520, -400, 60, 120, 4); ol('#b04a3a', 5); } }); }
function park(t, o = {}) { sky(o.winter ? '#b8c8d8' : '#a9d3e8', o.winter ? '#eceff0' : '#e9f3e0'); L(0.1, () => clouds(t, -1000, 4)); if (o.palace !== false) palaceBG();
  L(0.6, () => { for (let i = 0; i < 12; i++) { const x = -3000 + i * 520; tree(x, 380, 0.9, i + 2, t); circ(x, -40, 150); ol(o.winter ? '#7a8a6a' : '#5f8f4e', 5); } g.fillStyle = '#7aa05a'; g.fillRect(-4000, 380, 8000, 400); });
  L(1, () => { ground(FLOOR, o.winter ? '#8fa07a' : '#8aa66a', '#7a965c'); for (let i = 0; i < 10; i++) molehill(-2600 + i * 640 + R(i) * 200, FLOOR + 150 + R(i + 3) * 200, 0.6); }); }
function underground(t) { sky('#a9d3e8', '#e9f3e0'); L(1, () => { g.fillStyle = '#8aa66a'; g.fillRect(-4000, -300, 8000, 140); line([[-4000, -300], [4000, -300]], 6); for (let i = 0; i < 30; i++) line([[-2000 + i * 140, -300], [-1990 + i * 140, -340]], 5, '#4f7f40');
  g.fillStyle = '#7a5434'; g.fillRect(-4000, -160, 8000, 4000); line([[-4000, -160], [4000, -160]], 5); for (let i = 0; i < 60; i++) { circ(-2000 + R(i) * 4000, -100 + R(i + 1) * 1800, 10 + R(i + 2) * 14); ol('#6a4428', 0); } }); }
function bedroom(t, cand = 1) { g.fillStyle = '#1e1428'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#2e1f3a'; g.fillRect(-3000, -2400, 6000, 3100); rr(-500, -1100, 300, 480, 150); ol('#3e5a8a', 6); circ(-350, -950, 40); ol('#fff6d8', 0); });
  L(1, () => { g.fillStyle = '#3a2430'; g.fillRect(-5000, FLOOR, 10000, 4000); rr(-520, FLOOR - 330, 1040, 330, 18); ol('#5a3a24', 7); rr(-560, FLOOR - 620, 70, 620, 10); ol('#5a3a24', 7); rr(-500, FLOOR - 300, 1000, 120, 20); ol('#e9e2d6', 6); ell(-380, FLOOR - 320, 120, 60); ol('#fff', 6);
    rr(620, FLOOR - 260, 40, 260, 6); ol('#c9a24a', 6); rr(605, FLOOR - 400, 70, 140, 10); ol('#f2ead8', 6); if (cand > 0) { g.globalAlpha = cand; ell(640, FLOOR - 440, 18 + Math.sin(t * 13) * 3, 38); ol('#ffd23f', 3); g.globalAlpha = 0.18 * cand; circ(640, FLOOR - 440, 260); g.fillStyle = '#ffd23f'; g.fill(); g.globalAlpha = 1; } }); }
function inBed(t, ex = 'pain', o = {}) { g.save(); g.translate(20, FLOOR - 330); g.rotate(-1.57); person(0, 0, 400, WILO, pose('stand', t), { expr: ex, sweat: o.sweat, shadow: false }, t); g.restore(); rr(-300, FLOOR - 360, 780, 110, 30); ol('#cfc6e8', 6); }
function tavern(t) { g.fillStyle = '#2a1a10'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#5a3a22'; g.fillRect(-3000, -2400, 6000, 3100); for (let x = -3000; x < 3000; x += 160) line([[x, -2400], [x, 700]], 5, 'rgba(30,15,5,0.4)'); for (let i = 0; i < 4; i++) { const x = -1500 + i * 1000; lamp(x, -300, 0.8, 1); g.globalAlpha = 0.15; circ(x, -560, 300); g.fillStyle = '#ffd23f'; g.fill(); g.globalAlpha = 1; } });
  L(1, () => { g.fillStyle = '#3a2416'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); }); }
function glassIn(hR, up = 0) { g.save(); g.translate(hR[0], hR[1] - 30); rr(-22, -60, 44, 70, 8); ol('rgba(240,220,160,0.9)', 5); rr(-18, -40, 36, 46, 6); ol('#c0392b', 0); g.restore(); }
// ---------- shot table ----------
// P0 hook: galloping king, horse trips on a molehill, king flies; mole pops up
sh(0, 0, (t, u, lt) => { const tr = seg(u, 0.45, 0.6); const x = lerp(-700, 300, Math.min(u, 0.55) / 0.55); camTo(x + 50, 420, 1.05); handheld(t, 6); park(t);
  L(1, () => { molehill(330, FLOOR + 20, 1.3); if (u > 0.5) mole(330, FLOOR - 30 - easeOut(seg(u, 0.6, 0.75)) * 40, 1.5, t, { dir: -1 });
    horse(x, FLOOR, 1.05, t, { run: u < 0.5 ? 1 : 0.3, pitch: tr * 0.35, sink: tr * 50, rider: u < 0.5 ? () => rider(WILR, pose('sit', t), t, 'happy') : null });
    if (u >= 0.5) { const k = seg(u, 0.5, 0.85); g.save(); g.translate(x + lerp(0, 600, k), FLOOR - 450 - Math.sin(Math.PI * k) * 380 + k * 300); g.rotate(k * 4); person(0, 0, 380, WILR, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore(); } });
  shakeAt(t, t - lt + dur(0) * 0.85, 26); if (u < 0.5) screen(() => speedLines(t, 'h', 0.5, 'rgba(255,255,255,0.35)'));
  tag(seg(lt, 0, 0.3)); popText('500 BARCOS', 1500, lt, 0.05, '#ffd23f', 110); popText('VS. 1 TOPO', 1630, lt, dur(0) * 0.55, '#fff', 110); }, 1);
// P1 Holland 1688: prince-soldier by the canal and windmills
sh(1, 0, (t, u, lt) => { camPath([-200, 200, 0.8], [0, 220, 0.92], u); holland(t); L(1, () => { person(lerp(-500, 0, ease(seg(u, 0, 0.6))), FLOOR + 150, 560, WIL, u < 0.6 ? pose('walk', t) : pose('proud', t), { expr: 'determined', look: 0.4 }, t); crowdRow(t, 380, FLOOR + 110, 2, 440, 260, { cast: SOLS, breath: false }); });
  caption2('HOLANDA · 1688', 'GUILLERMO DE ORANGE', lt); });
// P2 the fleet crosses the sea (camera pans along it)
sh(2, 0, (t, u, lt) => { camPath([-900, 250, 0.75], [700, 250, 0.75], u, (x) => x); sea(t); L(0.6, () => { for (let i = 0; i < 14; i++) ship(-2400 + i * 360, 260 + (i % 3) * 30, 0.4, t); }); L(1, () => { for (let i = 0; i < 9; i++) ship(-2200 + i * 560, 760 + (i % 2) * 60, 0.75, t); });
  screen(() => { rr(W / 2 - 300, 230, 600, 190, 24); ol('#1d1f24', 8); txt(Math.floor(easeOut(seg(u, 0, 0.8)) * 463) + ' BARCOS', W / 2, 325, 96, '#ffd23f', 0); }); }, 1);
// P3 landing; King James runs away
sh(3, 0, (t, u, lt) => { camPath([0, 250, 0.72], [150, 250, 0.8], u); beach(t); L(1, () => { const wx = lerp(-900, -250, ease(seg(u, 0, 0.5))); person(wx, FLOOR + 140, 520, WIL, u < 0.5 ? pose('walk', t) : pose('point', t), { expr: 'determined', look: 0.6 }, t); person(wx - 280, FLOOR + 110, 460, SOLS[0], pose('walk', t), { expr: 'determined' }, t);
  const jx = u < 0.35 ? 450 : lerp(450, 1700, easeIn(seg(u, 0.35, 1))); person(jx, FLOOR + 120, 500, JAC, u < 0.35 ? pose('shock', t) : pose('run', t), { expr: 'scared', look: -0.7, sweat: true }, t, u < 0.35); crownOn(jx, FLOOR + 120, 500); });
  caption2('EL REY JACOBO', '¡HUYE SIN PELEAR!', lt); });
// P4 coronation: crown descends
sh(4, 0, (t, u, lt) => { camPath([0, 150, 0.75], [0, 80, 0.9], u); hall(t); L(1, () => { person(0, FLOOR + 80, 600, WILK, pose('proud', t), { expr: 'smug', look: 0 }, t); const k = ease(seg(u, 0.1, 0.55)); crown(0, lerp(-900, FLOOR + 80 - 540, k), 1.25); if (k > 0.95) puff(0, FLOOR - 470, 1.4, seg(u, 0.55, 0.8), '#ffe6a3');
  crowdRow(t, -900, FLOOR + 330, 3, 420, 260, { cast: JAK, pose: () => 'clap', breath: false }); crowdRow(t, 420, FLOOR + 330, 3, 420, 260, { cast: JAK, off: 2, pose: () => 'clap', breath: false }); });
  screen(() => { const a = seg(lt, 0.2, 0.5); g.globalAlpha = a; txt('REY DE', W / 2, 300, 70, '#fff', 12); txt('INGLATERRA · ESCOCIA', W / 2, 390, 62, '#ffd23f', 12); txt('E IRLANDA', W / 2, 470, 62, '#ffd23f', 12); g.globalAlpha = 1; }); });
// P5 wars against France: on horseback pointing, cannons firing
sh(5, 0, (t, u, lt) => { camPath([-150, 300, 0.7], [100, 300, 0.78], u); battle(t); L(1, () => { cannon(350, FLOOR + 40, 1, t, (t * 0.7) % 1); cannon(750, FLOOR + 90, 0.9, t, (t * 0.7 + 0.5) % 1); horse(-300, FLOOR + 60, 1.0, t, { rider: () => rider(WILR, pose('sit', t, { armR: -1.6, elbR: 0 }), t, 'determined', { talk: true }) }); crowdRow(t, -1100, FLOOR + 220, 3, 420, 230, { cast: SOLS, pose: () => 'point', breath: false }); });
  caption2('+10 AÑOS DE GUERRA', 'CONTRA FRANCIA', lt); shakeAt(t, Math.floor(t / 1.43) * 1.43, 10); });
// P6 survives: cannonball whizzes past, a plot (dagger in shadows) fails
sh(6, 0, (t, u, lt) => { camPath([0, 250, 0.85], [0, 200, 0.95], u); battle(t); L(1, () => { const P = u < 0.3 ? pose('stand', t) : (u < 0.55 ? pose('shock', t) : pose('proud', t)); person(0, FLOOR + 120, 580, WILR, P, { expr: u < 0.3 ? 'neutral' : (u < 0.55 ? 'shock' : 'smug'), look: 0.5 }, t);
  const cb = seg(u, 0.12, 0.35); if (cb > 0 && cb < 1) { circ(lerp(900, -1100, cb), FLOOR - 340, 40); ol('#2a2a30', 6); g.save(); g.globalAlpha = 0.5; line([[lerp(900, -1100, cb) + 60, FLOOR - 340], [lerp(900, -1100, cb) + 360, FLOOR - 340]], 14, '#fff'); g.restore(); } if (cb >= 1) puff(-120, FLOOR - 300, 1, seg(u, 0.35, 0.6), '#ddd'); });
  popText('¡SOBREVIVE!', 1560, lt, dur(6) * 0.5, '#4be37a', 110); screen(() => { g.globalAlpha = seg(lt, 0.2, 0.5); txt('💣 BATALLAS  🗡️ COMPLOTS', W / 2, 330, 56, '#fff', 12); g.globalAlpha = 1; }); });
// P7 likes to relax riding
sh(7, 0, (t, u, lt) => { const x = lerp(-500, 500, u); camTo(x, 380, 0.92); park(t, { palace: false }); L(1, () => horse(x, FLOOR + 40, 1.0, t, { run: 0.5, rider: () => rider(WILR, pose('sit', t), t, 'happy') })); caption2('PARA RELAJARSE:', 'MONTAR A CABALLO 🐎', lt); });
// P8 February 1702, Hampton Court
sh(8, 0, (t, u, lt) => { camPath([0, 0, 0.6], [0, 150, 0.75], u); park(t, { winter: true }); L(1, () => horse(lerp(-700, -200, ease(u)), FLOOR + 40, 0.95, t, { run: 0.2, rider: () => rider(WILO, pose('sit', t), t, 'smile') }));
  screen(() => { const a = seg(lt, 0.1, 0.4); g.globalAlpha = a; rr(W / 2 - 280, 240, 560, 210, 24); ol('#fff', 8); txt('FEB 1702', W / 2, 315, 84, '#c0392b', 0); txt('HAMPTON COURT', W / 2, 400, 48, OUT, 0); g.globalAlpha = 1; }); });
// P9 calm ride on his favourite horse
sh(9, 0, (t, u, lt) => { const x = lerp(-300, 250, u); camPath([x, 250, 1.0], [x, 230, 1.15], u); park(t, { winter: true }); L(1, () => horse(x, FLOOR + 40, 1.0, t, { run: 0.15, rider: () => rider(WILO, pose('sit', t), t, 'happy', { talk: false }) })); popText('😌 TRANQUILO', 1560, lt, 0.3, '#fff', 90); });
// P10 underground: a mole digs its tunnel
sh(10, 0, (t, u, lt) => { camPath([-100, 250, 1.0], [200, 230, 1.15], u); underground(t); L(1, () => { const mx = lerp(-600, 300, u); g.fillStyle = '#4a2e18'; rr(-1200, 150, mx + 1250, 150, 75); g.fill(); mole(mx, 290, 2.2, t, { dig: true }); for (let k = 0; k < 3; k++) { circ(mx + 180 + R(k + Math.floor(t * 8)) * 40, 200 + R(k + 3) * 80, 10); ol('#5a3a1e', 0); } });
  caption2('BAJO EL PASTO…', 'UN TOPO 🕳️', lt); });
// P11 the hoof sinks into soft earth (close-up)
sh(11, 0, (t, u, lt) => { camPath([200, 450, 1.2], [260, 520, 1.6], u); park(t, { winter: true, palace: false }); const k = seg(u, 0.35, 0.6); L(1, () => { molehill(360, FLOOR + 10, 1.3); horse(lerp(-150, 0, seg(u, 0, 0.35)), FLOOR, 1.0, t, { run: 0.3, sink: k * 70, rider: () => rider(WILO, pose('sit', t), t, k > 0.5 ? 'shock' : 'smile') }); if (k > 0) puff(330, FLOOR - 10, 1.2, k, '#8a6a4a'); });
  shakeAt(t, t - lt + dur(11) * 0.5, 18); if (k > 0.3) popText('¡SE HUNDE!', 1560, lt, dur(11) * 0.45, '#ff3b30', 110); });
// P12 the horse stumbles and the king flies
sh(12, 0, (t, u, lt) => { camPath([0, 300, 0.75], [250, 350, 0.8], u); park(t, { winter: true, palace: false }); const tr = seg(u, 0, 0.3); L(1, () => { molehill(150, FLOOR + 10, 1.1); horse(-50, FLOOR, 1.0, t, { pitch: Math.sin(Math.PI * tr) * 0.45, sink: 60 * (1 - seg(u, 0.5, 0.8)) });
  const k = seg(u, 0.2, 0.75); g.save(); g.translate(lerp(0, 650, k), FLOOR - 470 - Math.sin(Math.PI * k) * 420 + k * 430); g.rotate(k * 5); person(0, 0, 380, WILO, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore(); if (u > 0.75) puff(650, FLOOR - 20, 1.6, seg(u, 0.75, 1), '#e9e2d6'); });
  shakeAt(t, t - lt + dur(12) * 0.75, 30); popText('¡VUELA!', 1560, lt, dur(12) * 0.3, '#ffd23f', 120); }, 1);
// P13 on the ground holding his shoulder (collarbone)
sh(13, 0, (t, u, lt) => { camPath([0, 300, 0.95], [0, 330, 1.1], u); park(t, { winter: true, palace: false }); L(1, () => { horse(600, FLOOR + 20, 0.9, t, { dir: -1 }); person(-100, FLOOR + 120, 520, Object.assign({}, WILO, { hat: null }), pose('sit', t, { armR: -0.9, elbR: 2.4 }), { expr: 'pain', sweat: true, look: 0.3 }, t); ell(-380, FLOOR + 110, 70, 25); ol('#1d1b22', 4); molehill(-650, FLOOR + 140, 0.9); });
  screen(() => { if (u > 0.3) { const k = back(seg(u, 0.3, 0.45)); g.save(); g.translate(W / 2, 400); g.scale(k, k); rr(-340, -80, 680, 160, 30); ol('#fff', 7); txt('CLAVÍCULA ROTA', 0, 0, 64, '#c0392b', 0); g.restore(); } }); });
// P14 "poca cosa": a doctor bandages him; but he was weak already
sh(14, 0, (t, u, lt) => { camPath([0, 200, 0.85], [0, 220, 0.95], u); bedroom(t); L(1, () => { person(-200, FLOOR + 60, 540, Object.assign({}, WILO, { hat: null }), pose('sit', t), { expr: u < 0.5 ? 'smile' : 'worried', look: 0.5 }, t); line([[-290, FLOOR - 290], [-120, FLOOR - 180]], 16, '#fff'); person(280, FLOOR + 120, 540, DOC, pose('carry', t), { expr: u < 0.5 ? 'smile' : 'worried', look: -0.6, talk: true }, t, true); });
  screen(() => { g.globalAlpha = seg(lt, 0.15, 0.4); txt('"¿POCA COSA?"', W / 2, 330, 84, '#fff', 14); if (u > 0.5) { g.globalAlpha = seg(u, 0.5, 0.65); txt('YA ESTABA DÉBIL', W / 2, 440, 60, '#ff3b30', 12); } g.globalAlpha = 1; }); });
// P15 infection reaches the lungs: in bed, coughing
sh(15, 0, (t, u, lt) => { camPath([-100, 300, 0.85], [-150, 350, 1.05], u); bedroom(t); L(1, () => { inBed(t, 'pain', { sweat: true }); person(500, FLOOR + 120, 520, DOC, pose('think', t), { expr: 'worried', look: -0.6 }, t, true); if (Math.sin(t * 5) > 0.6) puff(-330, FLOOR - 470, 0.6, (t * 2.5) % 1, '#fff'); }); shakeAt(t, Math.floor(t * 0.8) / 0.8, 6);
  screen(() => { g.globalAlpha = seg(lt, 0.2, 0.5); txt('🫁 INFECCIÓN', W / 2, 330, 90, '#ff3b30', 14); g.globalAlpha = 1; }); });
// P16 two weeks later: candle goes out, crown on the pillow
sh(16, 0, (t, u, lt) => { camPath([0, 300, 0.85], [-200, 330, 1.1], u); const out = seg(u, 0.5, 0.6); bedroom(t, 1 - out); L(1, () => { if (u < 0.6) inBed(t, 'closed'); else { ell(-380, FLOOR - 320, 120, 60); ol('#fff', 6); crown(-380, FLOOR - 360, 1.2); } });
  screen(() => { g.globalAlpha = seg(lt, 0.1, 0.4); rr(W / 2 - 260, 250, 520, 150, 24); ol('#fff', 7); txt('2 SEMANAS', W / 2, 325, 80, OUT, 0); g.globalAlpha = 1; if (out > 0) { g.fillStyle = `rgba(5,5,15,${0.45 * out})`; g.fillRect(0, 0, W, H); } }); });
// P17 his enemies toast the mole in a tavern (mole in a black velvet waistcoat)
sh(17, 0, (t, u, lt) => { camPath([0, 480, 1.0], [0, 450, 1.12], u); tavern(t); L(1, () => { rr(-700, FLOOR - 130, 1400, 50, 8); ol('#6a4022', 7); rr(-650, FLOOR - 80, 40, 200, 6); ol('#6a4022', 6); rr(610, FLOOR - 80, 40, 200, 6); ol('#6a4022', 6);
  mole(0, FLOOR - 130, 1.8, t, { vest: true }); const up = Math.max(0, Math.sin(t * 3)) * 0.4;
  [[-480, 0], [-220, 1], [250, 2], [500, 3]].forEach(([x, i]) => person(x, FLOOR + 260, 520, JAK[i], pose('stamp', t + i * 0.3, { armR: -2.6 - up }), { expr: 'laugh', look: x < 0 ? 0.5 : -0.5, hold: (hR) => glassIn(hR) }, t, x > 0)); });
  screen(() => { const k = back(seg(lt, 0.3, 0.6)); if (k > 0) { g.save(); g.translate(W / 2, 400); g.scale(k, k); rr(-470, -120, 940, 240, 30); ol('#fff', 7); txt('"¡POR EL CABALLERITO', 0, -40, 50, '#1d1b22', 0); txt('DEL CHALECO NEGRO!" 🥂', 0, 40, 50, '#1d1b22', 0); g.restore(); } }); });
// P18 the winner: the mole wearing the crown, ruler shows 10 cm
sh(18, 0, (t, u, lt) => { camPath([0, 250, 0.8], [60, 380, 1.15], u); park(t, { palace: true }); L(1, () => { molehill(0, FLOOR + 40, 1.5); mole(0, FLOOR - 70, 2.0, t, { crown: u > 0.35 }); rr(220, FLOOR - 180, 40, 200, 4); ol('#f2d27a', 5); for (let k = 0; k < 6; k++) line([[220, FLOOR - 170 + k * 36], [240, FLOOR - 170 + k * 36]], 4); });
  popText('10 CM', 1430, lt, 0.2, '#fff', 100); if (u > 0.4) popText('GANÓ EL TOPO', 1580, lt, dur(18) * 0.4, '#ffd23f', 110); });
// P19 question: mole raises a tiny glass
sh(19, 0, (t, u, lt) => { camPath([0, 350, 1.0], [0, 420, 1.35], u, easeIn); tavern(t); L(1, () => { rr(-700, FLOOR - 130, 1400, 50, 8); ol('#6a4022', 7); mole(-40, FLOOR - 130, 2.6, t, { vest: true, crown: true }); });
  popText('¿BRINDARÍAS', 480, lt, 0.3, '#ffd23f', 96); popText('POR EL TOPO?', 600, lt, 0.5, '#ffd23f', 96); });

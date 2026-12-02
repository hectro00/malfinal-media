// Robert Williams — Ford Flat Rock casting plant, Michigan, 25 Jan 1979 (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const ROB = { skin: '#8a5a3c', hair: '#141414', hairStyle: 'curly', hat: 'cap', hatColor: '#f1c40f', jacket: '#3a6ea5', shirt: '#dfe6ee', pants: '#2d3a55', shoes: '#3a2a1a', mustache: true, seed: 1 };
const ROBC = Object.assign({}, ROB, { coat: '#6b4a2f', jacket: null });
const BOSS = { skin: '#f0c39b', hair: '#777', hairStyle: 'bald', jacket: '#f2f2f2', shirt: '#9fc0e0', tie: '#7a2b2b', pants: '#4a4a52', shoes: '#1b1b1b', glasses: true, seed: 2 };
const WK = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#c98e62', '#e0a97f', '#6e4a32', '#f5d2b3', '#b97f58'][i], hair: ['#2b1d14', '#141414', '#7a5a3a', '#141414', '#c9a24a', '#5a3b22'][i],
  hairStyle: ['side', 'curly', 'side', 'bald', 'side', 'curly'][i], hat: 'cap', hatColor: ['#f1c40f', '#e67e22', '#f1c40f', '#ecf0f1', '#e67e22', '#f1c40f'][i], jacket: ['#3a6ea5', '#5a6b4a', '#3a6ea5', '#6b5a4a', '#3a6ea5', '#5a6b4a'][i],
  shirt: '#dfe6ee', pants: '#2d3a55', shoes: '#222', mustache: i % 2 === 0, seed: 30 + i }));
const MOM = { skin: '#7a4e34', hair: '#141414', hairStyle: 'bun', dress: true, coat: '#6b2f3a', pants: '#4a1f2a', shoes: '#222', seed: 4 };
const LAW = { skin: '#f2c9a0', hair: '#5a3b22', hairStyle: 'side', jacket: '#2a2f3a', shirt: '#fff', tie: '#1f3d8a', pants: '#2a2f3a', shoes: '#111', seed: 5 };
const JUDGE = { skin: '#e8b98f', hair: '#ddd', hairStyle: 'bald', coat: '#1d1d24', pants: '#1d1d24', shoes: '#111', glasses: true, seed: 6 };
const JURY = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ skin: ['#f2c9a0', '#8a5a3c', '#e0a97f', '#f5d2b3', '#c98e62', '#b97f58', '#e8b98f'][i], hair: ['#2b1d14', '#141414', '#999', '#7a5a3a', '#141414', '#5a3b22', '#c9a24a'][i],
  hairStyle: ['side', 'curly', 'bald', 'bun', 'side', 'bun', 'side'][i], jacket: ['#5a4636', '#2f3b2f', '#45405a', '#6b2f3a', '#3a4250', '#7a5a3a', '#2f3b4f'][i], shirt: '#f2f2f2', pants: '#2a2a30', shoes: '#1b1b1b', seed: 50 + i }));
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #56', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function caption2(a, b, lt, col = '#ffd23f') { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(a, W / 2, 330, 84, '#fff', 14); if (b) txt(b, W / 2, 435, 56, col, 12); g.globalAlpha = 1; }); }
const FLOOR = 700, SHELF = [370, 40, -290, -620, -950];
// robot stacker: rail on the floor, yellow mast, carriage with an eye and a telescopic arm. lift 0..1 (height), ext 0..1 (arm), dir +1 right / -1 left
function robot(x, s, t, o = {}) {
  const lift = o.lift ?? 0.2, ext = o.ext ?? 0, dir = o.dir ?? 1, eye = o.eye ?? '#4be37a';
  g.save(); g.translate(x, FLOOR); g.scale(s, s);
  rr(-170, -70, 340, 70, 14); ol('#e2a91d', 7); for (const wx of [-110, 110]) { circ(wx, -6, 26); ol('#444', 6); g.save(); g.translate(wx, -6); g.rotate(t * 3 * (o.move || 0)); line([[-16, 0], [16, 0]], 5, '#999'); g.restore(); }
  rr(-38, -1700, 76, 1640, 8); ol('#f1c40f', 7); g.save(); rr(-38, -1700, 76, 1640, 8); g.clip(); for (let k = 0; k < 30; k++) line([[-50, -1700 + k * 60], [50, -1660 + k * 60]], 10, 'rgba(40,30,20,0.25)'); g.restore();
  rr(-80, -1760, 160, 70, 10); ol('#e2a91d', 7);
  const yc = -170 - lift * 1350;
  // cables
  line([[-20, -1690], [-20, yc - 80]], 4, '#333'); line([[20, -1690], [20, yc - 80]], 4, '#333');
  // arm
  const L0 = 90 + ext * 330; g.save(); g.scale(dir, 1); rr(60, yc - 22, L0, 44, 8); ol('#9aa3ad', 6); rr(60 + L0 - 20, yc - 46, 26, 92, 6); ol('#6a737d', 6);
  if (o.bin) { rr(60 + L0 - 10, yc - 70, 150, 110, 8); ol(o.binCol || '#3d7fc4', 6); line([[60 + L0 + 10, yc - 40], [60 + L0 + 120, yc - 40]], 5); }
  g.restore();
  rr(-110, yc - 95, 220, 170, 16); ol('#e67e22', 7); rr(-80, yc - 70, 160, 70, 30); ol('#2b2f36', 6);
  const blink = o.flicker ? (Math.sin(t * 37) > 0.2 ? 1 : 0.15) : 1; g.globalAlpha = blink; circ(0, yc - 35, 24); ol(eye, 0); g.globalAlpha = 0.35 * blink; circ(0, yc - 35, 46); ol(eye, 0); g.globalAlpha = 1;
  for (let k = 0; k < 4; k++) { circ(-60 + k * 40, yc + 40, 9); ol(k === Math.floor(t * 4) % 4 ? '#ffd23f' : '#555', 3); }
  g.restore();
  return [x + dir * s * (60 + L0 + 70), FLOOR + s * yc];
}
function rack(x0, x1, t, o = {}) { // tall storage rack seen from the aisle
  const top = o.top ?? -1100, step = 300;
  for (let x = x0; x < x1; x += step) { for (let k = 0; k < SHELF.length; k++) { const y = SHELF[k]; if (y < top) continue; for (let b = 0; b < 2; b++) { if (R(x * 0.01 + k * 3 + b) < (o.empty ? 0.6 : 0.2)) continue; const bx = x + 30 + b * 130; rr(bx, y - 100, 115, 100, 6); ol(['#3d7fc4', '#c0663a', '#7a8a4a', '#3d7fc4'][(k + b + Math.floor(x / 300)) & 3], 5); line([[bx + 20, y - 70], [bx + 95, y - 70]], 4); } } }
  for (const y of SHELF) if (y >= top) { rr(x0 - 20, y, x1 - x0 + 40, 24, 3); ol('#d35400', 5); }
  for (let x = x0; x <= x1; x += step) { rr(x - 14, top - 40, 28, FLOOR - top + 40, 4); ol('#2f6db5', 5); g.save(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3; for (let y = top; y < FLOOR; y += 40) { g.beginPath(); g.arc(x, y, 4, 0, 6.28); g.stroke(); } g.restore(); }
}
function hall(t, o = {}) { // dark plant interior: back wall, high windows with light beams, floor with yellow lines
  g.fillStyle = o.dark ? '#24262e' : '#3b4150'; g.fillRect(0, 0, W, H);
  L(0.2, () => { g.fillStyle = o.dark ? '#2c2f38' : '#4a5163'; g.fillRect(-3000, -2400, 6000, 3200); for (let i = 0; i < 10; i++) { rr(-2200 + i * 460, -1700, 300, 360, 6); ol(o.dark ? '#3a4250' : '#a9c3d6', 6); line([[-2050 + i * 460, -1700], [-2050 + i * 460, -1340]], 6); }
    if (!o.dark) { g.globalAlpha = 0.12; for (let i = 0; i < 6; i++) { const x = -1900 + i * 700; poly([[x, -1600], [x + 300, -1600], [x + 900, 900], [x + 300, 900]]); g.fillStyle = '#fff6d8'; g.fill(); } g.globalAlpha = 1; } });
  L(0.45, () => { for (let i = 0; i < 7; i++) { const x = -2000 + i * 620; rr(x, -300, 380, 700, 10); ol('#565e70', 5); smokeStack(x + 190, -300, t + i); } });
  L(1, () => { g.fillStyle = '#7d8088'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); g.fillStyle = '#f1c40f'; for (let x = -5000; x < 5000; x += 160) { g.fillRect(x, FLOOR + 150, 90, 16); } });
}
function smokeStack(x, y, t) { g.globalAlpha = 0.25; for (let k = 0; k < 3; k++) { const ph = (t * 0.2 + k / 3) % 1; circ(x + ph * 60, y - ph * 300, 30 + ph * 60); g.fillStyle = '#cfd3da'; g.fill(); } g.globalAlpha = 1; }
function rackSet(t, o = {}) { hall(t, o); L(0.6, () => { g.globalAlpha = 0.55; rack(-2400, 2400, t, { top: -950 }); g.globalAlpha = 1; }); L(1, () => { g.fillStyle = '#5c5f66'; g.fillRect(-5000, FLOOR - 6, 10000, 14); rack(-1500, 1500, t, o); }); }
function conveyor(t, y, x0 = -2000, x1 = 2000, sp = 120) { rr(x0, y, x1 - x0, 60, 12); ol('#5a5f6a', 6); for (let x = x0 + 40; x < x1; x += 120) { circ(x, y + 30, 18); ol('#999', 4); }
  for (let i = 0; i < 12; i++) { const x = ((i * 340 + t * sp) % (x1 - x0)) + x0; rr(x, y - 110, 200, 110, 10); ol('#8f969e', 6); for (let k = 0; k < 3; k++) { circ(x + 45 + k * 55, y - 60, 18); ol('#5a5f6a', 4); } }
  for (let x = x0 + 100; x < x1; x += 400) { rr(x, y + 60, 30, FLOOR - y - 60, 4); ol('#4a4f5a', 5); } }
function counter(x, y, s1, col, k = 1) { g.save(); g.translate(x, y); g.scale(k, k); rr(-260, -90, 520, 180, 18); ol('#1d1f24', 8); txt(s1, 0, 6, 100, col, 0, 'center', '900'); g.restore(); }
function clockFace(x, y, r, a1, a2, col = '#fff') { circ(x, y, r); ol(col, 9); for (let k = 0; k < 12; k++) { const a = k / 12 * 6.28; line([[x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], 6); }
  line([[x, y], [x + Math.sin(a1) * r * 0.5, y - Math.cos(a1) * r * 0.5]], 12); line([[x, y], [x + Math.sin(a2) * r * 0.78, y - Math.cos(a2) * r * 0.78]], 8, '#c0392b'); circ(x, y, 12); ol(OUT, 0); }
function hardhat(x, y, s, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.arc(0, 0, 70, Math.PI, 0); g.closePath(); ol('#f1c40f', 7); rr(-95, -6, 190, 22, 10); ol('#f1c40f', 7); line([[0, -70], [0, -10]], 6, '#c9a20a'); g.restore(); }
function sparks(x, y, t, n = 10, a = 1) { for (let i = 0; i < n; i++) { const ph = (t * 2.5 + R(i)) % 1, ang = -Math.PI * (0.1 + 0.8 * R(i + 4)); g.globalAlpha = a * (1 - ph); line([[x + Math.cos(ang) * ph * 200, y + Math.sin(ang) * ph * 200 + ph * ph * 160], [x + Math.cos(ang) * (ph * 200 + 30), y + Math.sin(ang) * (ph * 200 + 30) + ph * ph * 160]], 7, '#ffd23f'); } g.globalAlpha = 1; }
function exteriorSet(t) { sky('#9db3c8', '#e8eef2'); L(0.1, () => clouds(t, -900, 4)); L(0.3, () => { for (let i = 0; i < 8; i++) tree(-1800 + i * 480, 300, 0.7, i + 3, t); });
  L(0.5, () => { rr(-1400, -260, 2800, 560, 6); ol('#b7a48c', 7); for (let i = 0; i < 4; i++) { rr(-1000 + i * 600, -900, 120, 650, 6); ol('#8c7a66', 7); smoke(-940 + i * 600, -900, t + i, 1.6); } for (let i = 0; i < 12; i++) { rr(-1300 + i * 220, -150, 150, 120, 6); ol('#ffe6a3', 5); }
    g.fillStyle = '#eef3f7'; g.fillRect(-1500, -280, 3000, 26); });
  L(1, () => { g.fillStyle = '#f4f7fa'; g.fillRect(-4000, FLOOR, 8000, 3000); line([[-4000, FLOOR], [4000, FLOOR]], 6); g.fillStyle = '#d9e2ea'; for (let i = 0; i < 30; i++) { ell(-2000 + R(i) * 4000, FLOOR + 80 + R(i + 1) * 800, 70, 10); g.fill(); }
    line([[600, FLOOR], [600, 220]], 14, '#555'); rr(380, 40, 440, 190, 14); ol('#1f3d8a', 7); txt('FLAT ROCK', 600, 105, 60, '#fff', 0); txt('PLANTA DE FUNDICIÓN', 600, 175, 32, '#ffd23f', 0); });
  screen(() => frost(t)); }
function court(t) { g.fillStyle = '#5a3d2c'; g.fillRect(0, 0, W, H); L(0.4, () => { rr(-1600, -1400, 3200, 1500, 4); ol('#7a5238', 6); for (let i = 0; i < 8; i++) { rr(-1500 + i * 400, -1300, 40, 1400, 4); ol('#6a4630', 4); } circ(0, -1050, 150); ol('#d9b44a', 8); txt('⚖', 0, -1050, 150, '#5a3d2c', 0); });
  L(1, () => { g.fillStyle = '#8a6040'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); }); }
// ---------- shot table ----------
// P0 hook: robot carriage glares down -> "1979"
sh(0, 0, (t, u, lt) => { camPath([200, -200, 0.75], [120, -250, 0.95], u); rackSet(t, { dark: true }); L(1, () => { robot(0, 1, t, { lift: 0.55 + Math.sin(t * 0.8) * 0.05, eye: '#ff3b30' }); person(380, FLOOR, 460, ROB, pose('stand', t), { expr: 'scared', look: -0.6 }, t, true); });
  screen(() => { g.globalAlpha = 0.25 + 0.15 * Math.sin(t * 6); g.fillStyle = '#ff3b30'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); tag(seg(lt, 0, 0.3)); });
sh(0, 0.55, (t, u, lt) => { camPath([0, -150, 0.8], [0, -200, 0.95], u); rackSet(t, { dark: true }); L(1, () => robot(-300, 1, t, { lift: 0.45, eye: '#ff3b30' })); popText('1979', 820, lt, 0.1, '#ffd23f', 220); tag(); }, 1);
// P1 Michigan, winter: Robert walks to the plant
sh(1, 0, (t, u, lt) => { camPath([-300, 150, 0.85], [0, 200, 0.95], u); exteriorSet(t); L(1, () => { person(lerp(-700, 100, ease(seg(u, 0, 0.85))), FLOOR + 160, 560, ROBC, u < 0.85 ? pose('walk', t) : pose('stand', t), { expr: 'smile', look: 0.5, breath: true }, t); });
  caption2('MÍCHIGAN · 1979', 'RÓBERT, 25 AÑOS', lt); });
// P2 inside: assembly line with car parts
sh(2, 0, (t, u, lt) => { camPath([-200, 200, 0.85], [100, 220, 0.95], u); hall(t); L(1, () => { conveyor(t, 300); person(-250, FLOOR + 80, 520, ROB, pose('carry', t), { expr: 'determined', look: 0.4, hold: (hR) => { rr(hR[0] - 20, hR[1] - 60, 120, 70, 8); ol('#8f969e', 5); } }, t); person(300, FLOOR + 60, 500, WK[1], pose('crank', t), { expr: 'neutral', look: -0.3 }, t, true); });
  caption2('PLANTA DE FORD', 'PIEZAS PARA AUTOS', lt); });
// P3 the new robot rolls in, workers look up
sh(3, 0, (t, u, lt) => { camPath([0, 200, 0.75], [0, -100, 0.62], u); rackSet(t); const x = lerp(-1300, 0, easeOut(seg(u, 0, 0.6))); L(1, () => { robot(x, 1, t, { lift: 0.1 + 0.3 * seg(u, 0.6, 1), move: 1 - seg(u, 0.55, 0.6) }); crowdRow(t, -800, FLOOR + 220, 5, 440, 380, { cast: WK, pose: () => 'shock', breath: false }); });
  if (u > 0.5) popText('1 TONELADA', 520, lt, dur(3) * 0.5, '#ffd23f', 100); });
// P4 it pulls a bin from a high shelf (camera rides up with the carriage)
sh(4, 0, (t, u, lt) => { const lift = 0.15 + 0.7 * ease(seg(u, 0, 0.45)), ext = Math.sin(Math.PI * seg(u, 0.45, 1)); camTo(250, lerp(300, -700, ease(seg(u, 0, 0.5))), 0.8); rackSet(t); L(1, () => robot(-150, 1, t, { lift, ext, bin: u > 0.72 })); });
// P5 never tires: fast montage, piece counter racing
sh(5, 0, (t, u, lt) => { camPath([0, -250, 0.6], [0, -250, 0.66], u); rackSet(t); const x = Math.sin(t * 2.4) * 900; L(1, () => { robot(x, 1, t, { lift: 0.5 + Math.sin(t * 3.1) * 0.35, ext: Math.max(0, Math.sin(t * 4)), bin: Math.sin(t * 4) > 0.3, move: 1 }); });
  screen(() => { speedLines(t, 'h', 0.5, 'rgba(255,255,255,0.35)'); counter(W / 2, 1600, String(100 + Math.floor(lt * 37)).padStart(4, '0'), '#4be37a'); txt('NUNCA SE CANSA', W / 2, 330, 80, '#fff', 14); }); }, 1);
// P6 25 January: sparks, eye flickers
sh(6, 0, (t, u, lt) => { camPath([0, -350, 0.9], [0, -420, 1.15], u); rackSet(t); let tip; L(1, () => { tip = robot(0, 1, t, { lift: 0.55, eye: '#ffb020', flicker: true }); sparks(60, FLOOR - 170 - 0.55 * 1350 - 30, t, 12); puff(-60, FLOOR - 170 - 0.55 * 1350 - 120, 1, (lt * 0.6) % 1, '#9aa0a8'); }); shakeAt(t, t - lt + 0.4, 18);
  screen(() => { const a = seg(lt, 0.1, 0.4); g.globalAlpha = a; rr(W / 2 - 230, 250, 460, 200, 24); ol('#fff', 8); txt('25 ENE', W / 2, 320, 90, '#c0392b', 0); txt('1979', W / 2, 400, 50, OUT, 0); g.globalAlpha = 1; }); });
// P7 slow + count doesn't match
sh(7, 0, (t, u, lt) => { camPath([150, 150, 0.8], [150, 120, 0.9], u); rackSet(t); L(1, () => { robot(-500, 1, t, { lift: 0.3 + 0.03 * Math.sin(t * 0.7), eye: '#ffb020', flicker: true, move: 0.1 }); person(250, FLOOR + 80, 500, BOSS, pose('think', t), { expr: 'worried', look: -0.7 }, t, true); person(620, FLOOR + 100, 520, ROB, pose('stand', t), { expr: 'worried', look: -0.7 }, t, true); });
  screen(() => { const bad = Math.floor(lt * 2) % 2; counter(W / 2, 380, bad ? '84 ≠ 120' : '84 / 120', bad ? '#ff3b30' : '#ffb020'); txt('🐢', 200, 760, 110, '#fff', 0); }); });
// P8 the plant can't wait: line stopped, clock racing, boss taps watch
sh(8, 0, (t, u, lt) => { camPath([0, 200, 0.85], [0, 230, 0.95], u); hall(t); L(1, () => { conveyor(t * 0.02, 300); crowdRow(t, -700, FLOOR + 230, 4, 420, 420, { cast: WK, pose: () => 'stand', breath: false }); person(380, FLOOR + 120, 520, BOSS, pose('no', t), { expr: 'angry', talk: true, look: -0.5 }, t, true); });
  screen(() => { clockFace(W / 2, 520, 170, lt * 1.5, lt * 18); popText('¡RÁPIDO!', 820, lt, 0.4, '#ff3b30', 110); }); });
// P9 boss points up: "you go get the parts"
sh(9, 0, (t, u, lt) => { camPath([0, 0, 0.7], [-50, 150, 0.85], u); rackSet(t); L(1, () => { person(-280, FLOOR + 120, 520, BOSS, pose('point', t, { armR: -2.5, elbR: -0.2 }), { expr: 'talk', talk: true, look: 0.6 }, t); person(240, FLOOR + 130, 540, ROB, pose(u < 0.6 ? 'stand' : 'think', t), { expr: u < 0.6 ? 'worried' : 'determined', look: -0.6 }, t, true); });
  screen(() => { const k = back(seg(lt, 0.3, 0.6)); g.save(); g.translate(W / 2 - 160, 420); g.scale(k, k); rr(-190, -80, 380, 160, 30); ol('#fff', 7); txt('¡SUBE TÚ!', 0, 0, 60, OUT, 0); g.restore(); }); });
// P10 Robert climbs the rack (camera follows him up)
sh(10, 0, (t, u, lt) => { const y = lerp(FLOOR, SHELF[1], ease(seg(u, 0.05, 0.95))); camTo(150, y - 250, 0.8); rackSet(t); L(1, () => { robot(-1200, 1, t, { lift: 0.25, eye: '#4be37a' }); g.save(); g.translate(300, y); person(0, 0, 440, ROB, seg(u, 0.05, 0.95) < 1 ? pose('climb', t) : pose('stand', t), { expr: 'determined', shadow: false, look: -0.3 }, t); g.restore(); });
  screen(() => { g.globalAlpha = seg(lt, 0.3, 0.6); txt('↑ VARIOS METROS', W / 2, 330, 70, '#ffd23f', 12); g.globalAlpha = 1; }); });
// P11 the robot is still ON: eye lights up, Robert tiny on the shelf
sh(11, 0, (t, u, lt) => { camPath([-900, -100, 1.0], [-700, -150, 0.75], u); rackSet(t); L(1, () => { robot(-1200, 1, t, { lift: 0.25, eye: u > 0.25 ? '#4be37a' : '#2a3a2a' }); person(300, SHELF[1], 440, ROB, pose('carry', t), { expr: 'neutral', shadow: false, look: 0.4, hold: (hR) => { rr(hR[0] - 40, hR[1] - 70, 120, 90, 8); ol('#3d7fc4', 5); } }, t); });
  if (u > 0.3) popText('ENCENDIDO', 1550, lt, dur(11) * 0.3, '#4be37a', 100); });
// P12 no alarm, no sensors, can't see a person (three crossed icons; scan beam passes over him)
sh(12, 0, (t, u, lt) => { camPath([-400, -150, 0.7], [-300, -150, 0.72], u); rackSet(t); L(1, () => { robot(-1000, 1, t, { lift: 0.32, eye: '#4be37a' }); const a = Math.sin(t * 1.5) * 0.25; g.save(); g.globalAlpha = 0.18; poly([[-1000, FLOOR - 170 - 0.32 * 1350 - 35], [600, -400 + a * 800], [600, 250 + a * 800]]); g.fillStyle = '#4be37a'; g.fill(); g.restore();
  person(300, SHELF[1], 440, ROB, pose('carry', t), { expr: 'neutral', shadow: false, look: 0.4, hold: (hR) => { rr(hR[0] - 40, hR[1] - 70, 120, 90, 8); ol('#3d7fc4', 5); } }, t); });
  screen(() => { const icons = ['🔔', '📡', '👤']; for (let i = 0; i < 3; i++) { const k = back(seg(u, i * 0.3, i * 0.3 + 0.12)); if (k <= 0) continue; g.save(); g.translate(200 + i * 340, 1500); g.scale(k, k); circ(0, 0, 120); ol('#fff', 8); txt(icons[i], 0, 6, 120, OUT, 0); line([[-85, -85], [85, 85]], 18, '#ff3b30'); g.restore(); } }); });
// P13 climax: the arm returns along its route -> cut to the hard hat
sh(13, 0, (t, u, lt) => { const x = lerp(-1200, 80, easeIn(u)); camTo(lerp(-700, 150, u), -150, 0.72); handheld(t, 10); rackSet(t); L(1, () => { robot(x, 1, t, { lift: 0.32, ext: 0.4, eye: '#4be37a', move: 1 }); person(300, SHELF[1], 440, ROB, pose('carry', t), { expr: 'neutral', shadow: false, look: 0.6, hold: (hR) => { rr(hR[0] - 40, hR[1] - 70, 120, 90, 8); ol('#3d7fc4', 5); } }, t); });
  screen(() => speedLines(t, 'h', 0.8, 'rgba(255,255,255,0.4)')); }, 1);
sh(13, 0.62, (t, u, lt) => { camPath([0, 300, 1.2], [0, 360, 1.35], u); rackSet(t, { dark: true }); const k = seg(lt, 0, 0.7); L(1, () => { const y = lerp(-200, FLOOR - 50, easeIn(k)), bounce = k >= 1 ? Math.abs(Math.sin((lt - 0.7) * 9)) * Math.exp(-(lt - 0.7) * 4) * 120 : 0; hardhat(lerp(-50, 140, seg(lt, 0, 1.6)), y - bounce, 1.3, lt * 4); puff(140, FLOOR, 1.4, seg(lt, 0.7, 1.9), '#b9bcc4'); });
  screen(() => { g.fillStyle = `rgba(255,255,255,${0.9 * (1 - seg(lt, 0, 0.25))})`; g.fillRect(0, 0, W, H); }); shakeAt(t, t - lt + 0.02, 40); }, 1);
// P14 half an hour: clock over the empty aisle, then coworkers rush in and look up
sh(14, 0, (t, u, lt) => { camPath([0, 150, 0.8], [0, 180, 0.9], u); rackSet(t, { dark: true }); L(1, () => { hardhat(140, FLOOR - 50, 1.2, 0.3); const k = seg(u, 0.55, 0.9); if (k > 0) { person(lerp(-1100, -380, k), FLOOR + 200, 500, WK[0], k < 1 ? pose('run', t) : pose('shock', t), { expr: 'shock', look: 0.4 }, t); person(lerp(1200, 420, k), FLOOR + 220, 500, WK[3], k < 1 ? pose('run', t) : pose('cover', t), { expr: 'shock', look: -0.4 }, t, true); } });
  screen(() => { if (u < 0.6) { g.globalAlpha = 1 - seg(u, 0.5, 0.6); clockFace(W / 2, 600, 190, lt * 2, lt * 24, '#fff'); txt('30 MIN', W / 2, 870, 90, '#ffd23f', 14); g.globalAlpha = 1; } }); });
// P15 the family sues the maker
sh(15, 0, (t, u, lt) => { camPath([0, 150, 0.85], [0, 200, 0.95], u); court(t); L(1, () => { person(-300, FLOOR + 100, 500, MOM, pose('stand', t), { expr: 'sad', look: 0.6 }, t); person(220, FLOOR + 110, 540, LAW, pose('point', t, { armR: -1.4 }), { expr: 'determined', talk: true, look: -0.3 }, t, true);
  const k = back(seg(u, 0.2, 0.45)); if (k > 0) { g.save(); g.translate(-20, 0); g.scale(k, k); rr(-220, -300, 440, 520, 10); ol('#f6f1e3', 7); txt('DEMANDA', 0, -230, 56, '#c0392b', 0); for (let i = 0; i < 6; i++) line([[-170, -150 + i * 55], [170 - R(i) * 100, -150 + i * 55]], 9, '#c8c0aa'); txt('🤖', 0, 150, 90, '#fff', 0); g.restore(); } }); });
// P16 1983: jury, gavel, ten million
sh(16, 0, (t, u, lt) => { camPath([0, 100, 0.72], [0, 60, 0.8], u); court(t); const gv = seg(u, 0.55, 0.62); L(1, () => { rr(-520, -80, 1040, 380, 10); ol('#6a4022', 7); person(0, 260, 620, JUDGE, pose('stamp', t, { armR: lerp(-2.9, -1.6, gv) }), { expr: 'determined', shadow: false }, t); rr(-520, -80, 1040, 380, 10); ol('#6a4022', 7); txt('1983', 0, 120, 80, '#ffd23f', 8);
  crowdRow(t, -760, FLOOR + 260, 5, 380, 380, { cast: JURY, pose: () => 'stand', breath: false }); }); shakeAt(t, t - lt + dur(16) * 0.62, 26);
  if (u > 0.62) popText('$10 MILLONES', 1580, lt, dur(16) * 0.62, '#4be37a', 120); });
// P17 world record certificate
sh(17, 0, (t, u, lt) => { camPath([0, 0, 0.9], [0, 0, 1.0], u); g.fillStyle = '#1f2a44'; g.fillRect(0, 0, W, H); L(0.3, () => { for (let i = 0; i < 40; i++) { circ(-1200 + R(i) * 2400, -1600 + R(i + 1) * 3200, 4 + R(i + 2) * 6); ol('rgba(255,210,63,0.5)', 0); } });
  L(1, () => { const k = back(seg(lt, 0, 0.5)); g.save(); g.scale(k, k); g.rotate((1 - k) * 0.4); rr(-430, -560, 860, 1060, 14); ol('#f6efd8', 9); rr(-390, -520, 780, 980, 10); g.strokeStyle = '#c9a24a'; g.lineWidth = 8; g.stroke(); txt('RÉCORD', 0, -420, 100, '#c0392b', 0); txt('MUNDIAL', 0, -320, 80, OUT, 0);
    txt('PRIMER HUMANO', 0, -150, 56, OUT, 0); txt('MUERTO POR', 0, -80, 56, OUT, 0); txt('UN ROBOT', 0, -10, 56, OUT, 0); txt('1979', 0, 90, 60, '#c0392b', 0); circ(0, 300, 110); ol('#e2b13c', 8); txt('★', 0, 304, 120, '#fff', 0); poly([[-80, 380], [-40, 380], [-60, 470]]); ol('#c0392b', 5); poly([[40, 380], [80, 380], [60, 470]]); ol('#c0392b', 5); g.restore(); }); });
// P18 sent to help the robot... the robot never even saw him (robot keeps working by the hard hat)
sh(18, 0, (t, u, lt) => { camPath([0, -100, 0.62], [0, -150, 0.7], u); rackSet(t); L(1, () => { robot(Math.sin(t * 1.6) * 700, 1, t, { lift: 0.4 + Math.sin(t * 2.2) * 0.3, ext: Math.max(0, Math.sin(t * 3)), bin: Math.sin(t * 3) > 0.3, move: 1 }); hardhat(500, FLOOR - 50, 1.4, 0.3); });
  if (u > 0.5) popText('NI LO VIO', 1550, lt, dur(18) * 0.5, '#ff3b30', 120); });
// P19 would you climb? push into the top of the rack
sh(19, 0, (t, u, lt) => { camPath([0, 0, 0.7], [300, -100, 2.6], u, easeIn); rackSet(t); L(1, () => robot(-900, 1, t, { lift: 0.3, eye: '#4be37a' })); popText('¿TÚ SUBIRÍAS?', 600, lt, 0.4, '#ffd23f', 100); });

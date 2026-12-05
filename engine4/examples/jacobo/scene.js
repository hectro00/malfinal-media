// Jacobo II de Escocia — muerto por la explosión de su propio cañón, Roxburgh, 3 ago 1460 (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const JAC = { skin: '#f2cfae', hair: '#a0431e', hairStyle: 'curly', coat: '#2f4a8a', pants: '#2a2a40', shoes: '#c9a24a', seed: 1 };
const KID = Object.assign({}, JAC, { coat: '#7a1f2e', seed: 4 });
const SON = { skin: '#f5d2b3', hair: '#c27a3a', hairStyle: 'side', coat: '#7a1f2e', pants: '#2a1a2a', shoes: '#c9a24a', seed: 9 };
const MAR = { skin: '#f5d2b3', hair: '#e0b25a', hairStyle: 'bun', dress: true, jacket: '#5a2a6a', shirt: '#5a2a6a', pants: '#5a2a6a', shoes: '#2a1a2a', seed: 2 };
const GUN = { skin: '#e0a97f', hair: '#2b1d14', hairStyle: 'side', hat: 'cap', hatColor: '#4a3a2a', coat: '#6a4a2a', pants: '#3a3a30', shoes: '#1b1b1b', beard: true, seed: 3 };
const SOLS = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#e0a97f', '#f2c9a0', '#c98e62', '#f5d2b3', '#e8b98f', '#efc8a2'][i], hair: ['#2b1d14', '#7a5a3a', '#141414', '#a0431e', '#3a2416', '#5a3b22'][i], hairStyle: 'side', hat: 'kepi', hatColor: '#3a4a6a',
  coat: ['#2f4a8a', '#3a5a3a', '#2f4a8a', '#6a4a2a', '#2f4a8a', '#3a5a3a'][i], pants: '#2a2a30', shoes: '#1b1b1b', mustache: i % 2 === 0, beard: i === 3, seed: 30 + i }));
const NOB = [0, 1, 2].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3'][i], hair: ['#5a3b22', '#cfcfcf', '#141414'][i], hairStyle: ['side', 'bald', 'curly'][i], coat: ['#5a3a5a', '#3a5a3a', '#6a2a2a'][i], pants: '#2a2a30', shoes: '#1b1b1b', beard: i === 1, mustache: i === 2, seed: 50 + i }));
const FLOOR = 900;
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #60', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function caption2(a, b, lt, col = '#ffd23f') { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(a, W / 2, 330, 80, '#fff', 14); if (b) txt(b, W / 2, 430, 54, col, 12); g.globalAlpha = 1; }); }
function crown(x, y, s, col = '#e8b923') { g.save(); g.translate(x, y); g.scale(s, s); poly([[-50, 0], [50, 0], [56, -50], [30, -25], [14, -62], [0, -30], [-14, -62], [-30, -25], [-56, -50]]); ol(col, 6); circ(0, -14, 9); ol('#c0392b', 4); circ(-30, -10, 6); ol('#2f6db5', 3); circ(30, -10, 6); ol('#2f6db5', 3); g.restore(); }
const headY = (y, h) => y - h * 0.755;
const crownOn = (x, y, h, k = 1) => crown(x, headY(y, h) - h * 0.15, h / 300 * 1.05 * k);
function mark(x, y, h, flip = false) { const s = h / 300, sx = flip ? -1 : 1, hy = headY(y, h); g.fillStyle = 'rgba(200,40,40,0.55)'; ell(x - sx * 26 * s, hy - 4 * s, 20 * s, 26 * s, 0.3); g.fill(); ell(x - sx * 18 * s, hy - 26 * s, 14 * s, 12 * s, -0.4); g.fill(); }
function king(x, y, h, P, ex, t, flip = false, o = {}) { person(x, y, h, o.d || JAC, P, { expr: ex, look: o.look ?? (flip ? -0.4 : 0.4), talk: o.talk }, t, flip); mark(x, y, h, flip); if (o.crown !== false) crownOn(x, y, h); }
function saltire(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -320]], 8, '#5a3a1e'); const w = Math.sin(t * 4) * 8; poly([[0, -320], [200, -320 + w], [200, -200 + w], [0, -200]]); ol('#1f4fa8', 6); line([[8, -312], [192, -208 + w]], 16, '#fff'); line([[192, -312 + w], [8, -208]], 16, '#fff'); g.restore(); }
function engFlag(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -320]], 8, '#5a3a1e'); const w = Math.sin(t * 4) * 8; poly([[0, -320], [200, -320 + w], [200, -200 + w], [0, -200]]); ol('#f4f0e6', 6); line([[100, -318], [100, -202 + w]], 22, '#c0392b'); line([[4, -260], [196, -260 + w]], 22, '#c0392b'); g.restore(); }
// big bombard on a wooden cradle, muzzle to the right; x,y = ground under cradle
function bombard(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const sk = o.shake ? Math.sin(t * 60) * 6 * o.shake : 0; g.translate(sk, 0);
  rr(-260, -90, 520, 60, 10); ol('#7a4a24', 7); for (const wx of [-200, 200]) { circ(wx, -30, 30); ol('#5a3a1e', 6); }
  if (o.burst) { const k = o.burst; for (let i = 0; i < 9; i++) { const a = -0.3 - R(i) * 2.6, d = easeOut(k) * (500 + R(i + 1) * 500); g.save(); g.translate(Math.cos(a) * d, -200 + Math.sin(a) * d + k * k * 500); g.rotate(k * 9 * (R(i + 2) - 0.5)); rr(-50, -24, 100, 48, 12); ol('#3a3a42', 6); g.restore(); }
    puff(0, -220, 3.2, Math.min(1, k * 1.3), '#cfc6b8'); const fl = 1 - seg(k, 0, 0.3); if (fl > 0) { const gr = g.createRadialGradient(0, -200, 0, 0, -200, 700); gr.addColorStop(0, `rgba(255,240,180,${fl})`); gr.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = gr; g.fillRect(-900, -900, 1800, 1400); } g.restore(); return; }
  g.save(); g.translate(0, -200); g.rotate(-0.12); rr(-320, -75, 640, 150, 40); ol(o.col || '#4a4a52', 8); for (let k = -4; k <= 4; k++) { rr(k * 66 - 12, -80, 24, 160, 8); ol('#2e2e36', 5); }
  ell(320, 0, 34, 80); ol('#1d1b22', 6); if (o.label) txt(o.label, 0, 0, 52, '#ffd23f', 10);
  if (o.crack) { const c = o.crack; g.save(); g.globalAlpha = c; line([[-120, -70], [-80, -20], [-110, 20], [-60, 70]], 7, '#ff8a2a'); line([[60, -75], [90, -10], [50, 40]], 7, '#ff8a2a'); if (c > 0.5) line([[150, -70], [190, 0], [160, 70]], 7, '#ffd23f'); g.restore(); }
  g.restore();
  if (o.fuse) { const sp = (t * 7) % 1; for (let i = 0; i < 6; i++) { const a = R(i + Math.floor(t * 20)) * 6.28; circ(-280 + Math.cos(a) * 30 * sp, -300 + Math.sin(a) * 30 * sp, 8); ol(['#ffd23f', '#ff8a2a'][i % 2], 0); } }
  if (o.fire > 0 && o.fire < 1) { puff(380, -260, 2.0, o.fire, '#f4efe6'); if (o.fire < 0.25) { circ(380, -250, 90 * (1 - o.fire * 4)); ol('#ffd23f', 0); } }
  g.restore(); }
function cannon(x, y, s, t, fire = 0) { g.save(); g.translate(x, y); g.scale(s, s); g.save(); g.rotate(-0.2); rr(-40, -150, 260, 70, 30); ol('#3a3a42', 7); g.restore(); circ(-30, -50, 55); ol('#6a4a2a', 7); circ(-30, -50, 12); ol('#3a2a1a', 4); if (fire > 0 && fire < 1) puff(240, -170, 1.2, fire, '#fff'); g.restore(); }
function balls(x, y, n) { for (let r = 0; r < n; r++) for (let i = 0; i <= n - r - 1; i++) { circ(x + i * 70 + r * 35, y - 32 - r * 60, 34); ol('#9a948a', 5); } }
function castle(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); rr(-520, -380, 1040, 380, 4); ol('#a89a86', 8); for (let i = 0; i < 13; i++) { rr(-520 + i * 82, -420, 50, 50, 2); ol('#a89a86', 6); }
  for (const tx of [-560, 520]) { rr(tx - 20, -560, 160, 560, 4); ol('#9a8c78', 8); for (let i = 0; i < 3; i++) { rr(tx - 20 + i * 58, -600, 40, 44, 2); ol('#9a8c78', 6); } }
  rr(-90, -200, 180, 200, 90); ol('#3a2a1a', 7); for (let i = 0; i < 6; i++) { rr(-420 + i * 160, -300, 34, 70, 16); ol('#2a2430', 5); }
  if (o.flag === 'sco') saltire(560, -560, 0.9, t); else engFlag(560, -560 - (o.lower || 0) * 300, 0.9, t);
  g.restore(); }
function field(t, o = {}) { sky(o.dusk ? '#e8a86a' : '#9cc0dc', o.dusk ? '#f6dcb0' : '#f2e6cc'); L(0.08, () => clouds(t, -1100, 5)); L(0.25, () => { g.fillStyle = '#9ab08a'; ell(-900, 420, 1800, 380); g.fill(); ell(1100, 460, 1600, 340); g.fill(); });
  if (o.castle !== false) L(0.45, () => { g.fillStyle = '#86a072'; ell(o.cx ?? 400, 470, 1100, 260); g.fill(); castle(o.cx ?? 400, 380, 0.75, t, o); g.fillStyle = '#6a9ac0'; g.fillRect(-4000, 560, 8000, 90); for (let i = 0; i < 16; i++) { const xx = ((R(i) * 6000 + t * 50) % 6000) - 3000; line([[xx, 600], [xx + 60, 592]], 5, 'rgba(255,255,255,0.6)'); } });
  L(1, () => { ground(FLOOR, '#9aae6e', '#879c5c'); for (let i = 0; i < 4; i++) smoke(-1800 + i * 1100, FLOOR - 40, t + i, 1.4); }); }
function hall(t) { g.fillStyle = '#2e2a3a'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#5a5468'; g.fillRect(-3000, -2400, 6000, 3300); for (let i = 0; i < 7; i++) { const x = -2000 + i * 660; rr(x, -1300, 260, 820, 130); ol('#8ab0d8', 6); line([[x + 130, -1300], [x + 130, -480]], 5); }
    for (let i = 0; i < 4; i++) { const x = -1400 + i * 900; rr(x, -380, 240, 520, 6); ol('#1f4fa8', 5); line([[x + 10, -370], [x + 230, 130]], 22, '#fff'); line([[x + 230, -370], [x + 10, 130]], 22, '#fff'); } });
  L(1, () => { g.fillStyle = '#6a5a4a'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); poly([[-260, FLOOR], [260, FLOOR], [700, FLOOR + 1500], [-700, FLOOR + 1500]]); ol('#a8322e', 5); }); }
function throne(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -720, 400, 720, 30); ol('#7a1f2e', 8); rr(-150, -660, 300, 400, 20); ol('#a8322e', 6); rr(-240, -300, 480, 80, 12); ol('#c9a24a', 7); rr(-240, -80, 480, 80, 8); ol('#c9a24a', 7); circ(0, -700, 40); ol('#e8b923', 6); g.restore(); }
function yard(t) { sky('#b8cadc', '#f0e2c8'); L(0.1, () => clouds(t, -1000, 4)); L(0.5, () => { g.fillStyle = '#b07a5a'; g.fillRect(-3000, -400, 6000, 1300); for (let r = 0; r < 12; r++) for (let i = 0; i < 30; i++) { rr(-3000 + i * 200 + (r % 2) * 100, -400 + r * 110, 190, 100, 4); ol('#b8846a', 3); } rr(-500, -300, 1000, 420, 30); ol('#3a2a20', 7); const fl = 0.7 + Math.sin(t * 9) * 0.2; g.fillStyle = `rgba(255,140,40,${fl})`; rr(-440, -240, 880, 340, 24); g.fill(); });
  L(1, () => { ground(FLOOR, '#8a7a62', '#7a6a52'); balls(-1300, FLOOR + 60, 3); balls(950, FLOOR + 60, 3); }); }
function dock(t) { sky('#a9d3e8', '#eef3f0'); L(0.1, () => clouds(t, -1000, 5)); L(0.3, () => { g.fillStyle = '#5a8ab0'; g.fillRect(-4000, 150, 8000, 3000); });
  L(0.7, () => { g.save(); g.translate(-500, 560 + Math.sin(t * 1.5) * 8); poly([[-600, -120], [600, -120], [480, 60], [-480, 60]]); ol('#7a4a24', 8); line([[0, -120], [0, -900]], 12, '#4a2a14'); poly([[-260, -860], [240, -860], [270, -360], [-290, -360]]); ol('#f4ecd8', 7); poly([[0, -900], [130, -930], [0, -960]]); ol('#e8b923', 5); g.restore(); });
  L(1, () => { g.fillStyle = '#8a6a4a'; g.fillRect(-4000, FLOOR - 60, 8000, 3000); line([[-4000, FLOOR - 60], [4000, FLOOR - 60]], 7); for (let i = 0; i < 20; i++) line([[-3800 + i * 400, FLOOR - 60], [-3800 + i * 400, FLOOR + 400]], 5); }); }
function camp(t) { field(t, { castle: true, cx: 900 }); L(0.8, () => { for (let i = 0; i < 4; i++) { const x = -1700 + i * 560; poly([[x - 180, FLOOR - 100], [x, FLOOR - 460], [x + 180, FLOOR - 100]]); ol(i % 2 ? '#e9e0cc' : '#d8c8a8', 7); line([[x, FLOOR - 460], [x, FLOOR - 560]], 5); poly([[x, FLOOR - 560], [x + 70, FLOOR - 540], [x, FLOOR - 520]]); ol('#1f4fa8', 4); } }); }
function abbey(t) { g.fillStyle = '#3a3448'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#c8bca8'; g.fillRect(-3000, -2400, 6000, 3300); for (let i = 0; i < 5; i++) { const x = -1800 + i * 900; rr(x, -1500, 300, 1100, 150); ol(['#e05a5a', '#5a8be0', '#f2d45c', '#5ab07a', '#e05a5a'][i], 7); line([[x + 150, -1500], [x + 150, -400]], 6); line([[x, -900], [x + 300, -900]], 6); }
    for (let i = 0; i < 6; i++) { rr(-2400 + i * 900, -1600, 120, 2500, 10); ol('#b0a490', 6); } });
  L(1, () => { g.fillStyle = '#7a6a5a'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); }); }
function flash(k) { if (k <= 0) return; screen(() => { g.fillStyle = `rgba(255,245,220,${k})`; g.fillRect(0, 0, W, H); }); }
// ---------- shots ----------
// P0 hook: he loved cannons... (king cheers, bombard fires; then a crack glows)
sh(0, 0, (t, u, lt) => { camPath([0, 620, 1.25], [0, 640, 1.35], u); handheld(t, 5); field(t, { castle: false }); L(1, () => { bombard(130, FLOOR + 40, 0.6, t, { fire: seg(lt, 0.5, 2.0) }); king(-230, FLOOR + 120, 560, pose(lt > 0.6 ? 'shock' : 'point', t, lt > 0.6 ? {} : { armR: -1.4 }), lt > 0.6 ? 'laugh' : 'grin', t); }); shakeAt(t, t - lt + 0.5, 22); tag(); popText('¡BUM!', 1450, lt, 0.5, '#ffd23f', 130); });
sh(0, 0.55, (t, u, lt) => { camPath([60, 700, 1.4], [120, 720, 2.2], u); field(t, { castle: false }); L(1, () => { bombard(150, FLOOR + 40, 0.9, t, { crack: seg(u, 0.1, 0.8), shake: seg(u, 0.4, 1) }); }); tag(); }, 1);
// P1 Scotland 1437: king at six (tiny boy on huge throne)
sh(1, 0, (t, u, lt) => { camPath([0, 400, 1.0], [0, 330, 1.8], u); hall(t); L(1, () => { throne(0, FLOOR + 10, 1.0); king(0, FLOOR - 290, 330, pose('sit', t), 'worried', t, false, { d: KID, look: 0 }); crowdRow(t, -500, FLOOR + 180, 1, 520, 0, { cast: [NOB[0]], pose: () => 'plead', expr: () => 'smile', look: 0.6, noflip: true }); person(480, FLOOR + 180, 520, NOB[1], pose('plead', t), { expr: 'smile', look: -0.6 }, t, true); });
  caption2('ESCOCIA · 1437', 'REY A LOS 6 AÑOS', lt); });
// P2 red birthmark: "Fiery Face"
sh(2, 0, (t, u, lt) => { camPath([0, 560, 2.0], [0, 520, 2.6], u); sky('#3a1a1a', '#a8322e'); L(0.4, () => { for (let i = 0; i < 12; i++) { const ph = (t * 0.8 + R(i)) % 1; g.globalAlpha = 0.6 * (1 - ph); circ(-500 + R(i + 1) * 1000, 700 - ph * 900, 40 + R(i) * 40); ol(['#ffd23f', '#ff8a2a'][i % 2], 0); } g.globalAlpha = 1; });
  L(1, () => king(0, 900, 520, pose('proud', t), 'smug', t, false, { look: 0 })); popText('CARA DE FUEGO', 1500, lt, 0.4, '#ff8a2a', 100); });
// P3 grown up, obsessed with the new invention: cannons (they pop in)
sh(3, 0, (t, u, lt) => { camPath([0, 540, 0.95], [0, 560, 1.05], u); yard(t); L(1, () => { for (let i = 0; i < 4; i++) { const k = back(seg(u, 0.15 + i * 0.12, 0.3 + i * 0.12)); if (k > 0) { g.save(); g.translate(-560 + i * 380, FLOOR + 160); g.scale(k, k); cannon(0, 0, 1.0, t); g.restore(); } } king(0, FLOOR + 40, 500, pose(u > 0.5 ? 'shock' : 'stand', t), u > 0.5 ? 'laugh' : 'happy', t, false, { look: 0 }); }); popText('¡CAÑONES!', 1500, lt, 0.6, '#ffd23f', 120); });
// P4 bought and collected them like toys (walks the row, pats one; small one fires)
sh(4, 0, (t, u, lt) => { const x = lerp(-600, 450, ease(seg(u, 0, 0.75))); camTo(x * 0.85, 560, 1.15); yard(t); L(1, () => { for (let i = 0; i < 5; i++) cannon(-800 + i * 400, FLOOR + 160, 0.85, t, i === 4 ? seg(u, 0.78, 1) : 0); king(x, FLOOR + 120, 520, u < 0.75 ? pose('walk', t) : pose('clap', t), u < 0.75 ? 'grin' : 'laugh', t); }); shakeAt(t, t - lt + dur(4) * 0.78, 12); });
// P5 the Duke of Burgundy gave him a giant one: Mons Meg (ship + crane lowering it)
sh(5, 0, (t, u, lt) => { camPath([-300, 300, 0.7], [100, 520, 0.95], u); dock(t); L(1, () => { const k = ease(seg(u, 0.1, 0.7)); line([[200, -700], [200, lerp(-200, FLOOR - 300, k) - 160]], 8, '#3a2a1a'); bombard(200, lerp(-160, FLOOR - 60, k), 0.85, t, { label: 'MONS MEG', col: '#5a5a62' }); king(-280, FLOOR + 40, 480, pose(u > 0.65 ? 'shock' : 'point', t, { armR: -2.1 }), u > 0.65 ? 'laugh' : 'grin', t, false, { look: 0.6 }); });
  caption2('REGALO DE BORGOÑA', '1457', lt); });
// P6 fired stone balls half a metre wide; the king was fascinated
sh(6, 0, (t, u, lt) => { const fk = seg(u, 0.2, 0.75); camPath([-250, 600, 1.0], [350, 560, 0.95], u); field(t, { castle: false }); L(1, () => { bombard(-250, FLOOR + 40, 0.85, t, { label: 'MONS MEG', fire: seg(u, 0.18, 0.6) }); if (fk > 0 && fk < 1) { circ(lerp(80, 1500, fk), FLOOR - 300 - Math.sin(fk * Math.PI) * 500, 90); ol('#9a948a', 7); }
    king(-560, FLOOR + 120, 520, pose(u > 0.3 ? 'clap' : 'stand', t), u > 0.3 ? 'laugh' : 'happy', t); }); shakeAt(t, t - lt + dur(6) * 0.2, 18);
  screen(() => { if (u > 0.2) { g.globalAlpha = seg(u, 0.2, 0.35); rr(W / 2 - 200, 1450, 400, 110, 20); ol('rgba(20,15,30,0.8)', 6); txt('½ METRO', W / 2, 1505, 64, '#ffd23f', 0); g.globalAlpha = 1; } }); });
// P7 1460: the English hold Roxburgh castle
sh(7, 0, (t, u, lt) => { camPath([400, 200, 0.75], [400, 250, 1.0], u); field(t, { cx: 400 }); caption2('ROXBURGH · 1460', 'EN MANOS INGLESAS', lt); });
// P8 James surrounds it with his army and his favourite cannons
sh(8, 0, (t, u, lt) => { camPath([-600, 450, 0.8], [200, 450, 0.8], u, (x) => x); field(t, { cx: 700 }); L(1, () => { for (let i = 0; i < 6; i++) person(-1700 + i * 260 + u * 500, FLOOR + 60 + (i % 2) * 40, 400, SOLS[i], pose('walk', t + i * 0.3), { expr: 'determined', look: 0.5 }, t); for (let i = 0; i < 3; i++) cannon(-600 + i * 380 + u * 400, FLOOR + 160, 0.8, t);
    king(lerp(-200, 200, u), FLOOR + 160, 480, pose('point', t, { armR: -1.5 }), 'determined', t); }); });
// P9 reinforcements arrive; the king wants to celebrate
sh(9, 0, (t, u, lt) => { camPath([200, 520, 0.95], [100, 540, 1.05], u); camp(t); L(1, () => { for (let i = 0; i < 4; i++) { const x = lerp(1700, 500, ease(seg(u, 0, 0.7))) + i * 240; person(x, FLOOR + 80, 420, SOLS[(i + 2) % 6], pose('walk', t + i * 0.2), { expr: 'happy', look: -0.5 }, t, true); } saltire(lerp(1500, 400, ease(seg(u, 0, 0.7))), FLOOR + 60, 1.0, t);
    king(-230, FLOOR + 140, 520, pose(u > 0.55 ? 'shock' : 'stand', t), u > 0.55 ? 'laugh' : 'happy', t); }); popText('¡REFUERZOS!', 1500, lt, 0.3, '#ffd23f', 110); });
// P10 orders a salute... and stands right next to it
sh(10, 0, (t, u, lt) => { camPath([0, 600, 1.0], [-150, 640, 1.35], u); field(t, { cx: 900 }); L(1, () => { bombard(180, FLOOR + 40, 0.85, t); person(560, FLOOR + 120, 480, GUN, pose('stand', t), { expr: 'worried', look: -0.6 }, t, true); const kx = lerp(-650, -120, ease(seg(u, 0.35, 0.8))); king(kx, FLOOR + 140, 520, u < 0.35 ? pose('point', t, { armR: -1.5 }) : u < 0.8 ? pose('walk', t) : pose('proud', t), 'grin', t, false, { talk: u < 0.35 });
    if (u > 0.8) { g.save(); g.globalAlpha = 0.9; line([[-260, FLOOR + 190], [20, FLOOR + 190]], 8, '#ffd23f'); txt('¡AQUÍ!', -120, FLOOR + 250, 50, '#ffd23f', 8); g.restore(); } }); });
// P11 they light the fuse; everybody covers their ears
sh(11, 0, (t, u, lt) => { camPath([100, 600, 1.15], [80, 600, 1.3], u); field(t, { cx: 900 }); L(1, () => { bombard(180, FLOOR + 40, 0.85, t, { fuse: u > 0.25 }); person(20, FLOOR + 130, 480, GUN, pose(u < 0.35 ? 'point' : 'cover', t, u < 0.35 ? { armR: -0.9 } : {}), { expr: u < 0.35 ? 'determined' : 'scared', look: 0.5 }, t);
    if (u < 0.35) { circ(-60 + 160 * 0.8, FLOOR - 250, 16); ol('#ffd23f', 0); } king(-250, FLOOR + 150, 500, pose('cover', t), 'grin', t); person(620, FLOOR + 150, 440, SOLS[1], pose('cover', t), { expr: 'scared', look: -0.5 }, t, true); }); });
// P12 but this time the cannon won't hold (cracks glow, shaking)
sh(12, 0, (t, u, lt) => { camPath([150, 680, 1.6], [150, 660, 2.1], u); handheld(t, 8); field(t, { cx: 900 }); L(1, () => bombard(180, FLOOR + 40, 0.85, t, { crack: seg(u, 0.05, 0.7), shake: seg(u, 0.2, 1), fuse: true })); }, 1);
// P13 bursts into pieces; a chunk of iron hits the king (never shown: flash, smoke, crown flies out)
sh(13, 0, (t, u, lt) => { camPath([100, 560, 1.1], [100, 500, 0.95], u); field(t, { cx: 900 }); L(1, () => { bombard(180, FLOOR + 40, 0.85, t, { burst: seg(lt, 0, 1.6) }); const k = seg(lt, 0.25, 1.4); if (k > 0) { g.save(); g.translate(lerp(-100, -700, k), FLOOR - 250 - Math.sin(k * Math.PI) * 450 + k * 300); g.rotate(k * 8); crown(0, 0, 1.0); g.restore(); } });
  flash(1 - seg(lt, 0, 0.35)); shakeAt(t, t - lt, 45, 4); screen(() => speedLines(t, 'v', 0.3 * (1 - u))); }, 1);
// P14 James II dies right there, 29 years old (sepia: crown in the grass, soldiers kneel)
sh(14, 0, (t, u, lt) => { fx({ sepia: 0.65 }); camPath([-500, 760, 1.6], [-450, 700, 1.3], u); field(t, { cx: 900 }); L(1, () => { crown(-430, FLOOR + 160, 1.3); smoke(-200, FLOOR, t, 2.5); crowdRow(t, -1150, FLOOR + 220, 4, 420, 300, { cast: SOLS, pose: () => 'crouch', expr: () => 'closed', look: 0, breath: true }); });
  caption2('1430 – 1460', '29 AÑOS', lt, '#fff'); });
// P15 Queen Mary doesn't give up: keeps the siege and takes the castle (flag swap)
sh(15, 0, (t, u, lt) => { camPath([-300, 450, 0.9], [300, 350, 0.85], u); field(t, { cx: 600, flag: u > 0.62 ? 'sco' : 'eng', lower: seg(u, 0.45, 0.6) }); L(1, () => { person(-500, FLOOR + 140, 520, MAR, pose('point', t, { armR: -1.9 }), { expr: 'determined', talk: u < 0.4, look: 0.6 }, t); crownOn(-500, FLOOR + 140, 520, 0.8);
    for (let i = 0; i < 4; i++) person(-150 + i * 230 + u * 300, FLOOR + 80, 400, SOLS[i], pose('run', t + i * 0.2), { expr: 'determined', look: 0.5 }, t); }); if (u > 0.62) popText('¡TOMADO!', 1500, lt, dur(15) * 0.62, '#ffd23f', 110); });
// P16 days later, his eight-year-old son is crowned
sh(16, 0, (t, u, lt) => { camPath([0, 420, 1.0], [0, 400, 1.35], u); abbey(t); L(1, () => { person(0, FLOOR + 40, 380, SON, pose('stand', t), { expr: 'worried', look: 0 }, t); const k = ease(seg(u, 0.15, 0.6)); crown(0, lerp(-200, headY(FLOOR + 40, 380) - 57, k), 1.33); person(-450, FLOOR + 60, 560, NOB[1], pose('stamp', t, { armR: -2.4 }), { expr: 'neutral', look: 0.5 }, t); person(460, FLOOR + 80, 540, MAR, pose(u > 0.6 ? 'clap' : 'stand', t), { expr: 'smile', look: -0.6 }, t, true); });
  caption2('JACOBO III', 'REY A LOS 8 AÑOS', lt); });
// P17 survived traitor nobles and wars (quick montage: nobles plotting, battle)
sh(17, 0, (t, u, lt) => { camPath([0, 520, 1.0], [0, 520, 1.1], u); hall(t); L(1, () => { king(0, FLOOR + 100, 540, pose('proud', t), 'smug', t, false, { look: 0 }); for (let i = 0; i < 2; i++) person(i ? 500 : -500, FLOOR + 120, 480, NOB[i ? 2 : 0], pose('no', t), { expr: 'angry', talk: true, look: i ? -0.6 : 0.6 }, t, !!i); }); popText('✔ TRAIDORES', 1380, lt, 0.2, '#fff', 80); popText('✔ GUERRAS', 1500, lt, 0.8, '#fff', 80); }, 1);
sh(17, 0.55, (t, u, lt) => { camPath([0, 520, 1.0], [100, 500, 1.15], u); field(t, { castle: false }); L(1, () => { for (let i = 0; i < 3; i++) cannon(-700 + i * 300, FLOOR + 160, 0.8, t, (lt * 0.8 + i * 0.3) % 1); king(400, FLOOR + 160, 520, pose('point', t, { armR: -2.0 }), 'determined', t, true); }); });
// P18 the toy he loved most was his bad ending (dusk, lone bombard, crown in front)
sh(18, 0, (t, u, lt) => { fx({ sepia: 0.3 }); camPath([0, 520, 0.95], [0, 600, 1.3], u); field(t, { dusk: true, castle: false }); L(1, () => { bombard(0, FLOOR + 40, 0.85, t, { crack: 1 }); crown(-360, FLOOR + 140, 0.9); }); popText('MAL FINAL', 1500, lt, 0.8, '#ff8a2a', 120); });
// P19 would you have stood next to that cannon? (push-in on the spot by the fuse)
sh(19, 0, (t, u, lt) => { camPath([0, 600, 0.95], [-120, 720, 1.9], u, easeIn); field(t, { cx: 900 }); L(1, () => { bombard(180, FLOOR + 40, 0.85, t, { fuse: true }); g.save(); g.globalAlpha = 0.8; ell(-180, FLOOR + 150, 140, 30); ol('rgba(255,210,63,0.4)', 6); txt('¿TÚ?', -180, FLOOR + 60, 90, '#ffd23f', 12); g.restore(); }); });

// Jorge II de Gran Bretaña — Dettingen 1743 / Kensington 1760 (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, vign, crowdRow } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const KING = { skin: '#f2cfb0', hair: '#f1ede4', hairStyle: 'curly', coat: '#8b1e2e', shirt: '#f4f0e6', pants: '#f1ead8', shoes: '#1b1b1b', seed: 1 };
const KINGB = Object.assign({}, KING, { hat: 'bicorne' });
const KINGO = Object.assign({}, KING, { coat: '#5b3f72' });
const VALET = { skin: '#e8b98f', hair: '#d9d4c8', hairStyle: 'side', jacket: '#2f3b5a', shirt: '#eee', tie: '#c9a24a', pants: '#2a2a30', shoes: '#1b1b1b', seed: 3 };
const SOLD = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#e8b98f'][i % 4], hair: ['#2b1d14', '#5a3b22', '#7a5a3a'][i % 3], hairStyle: 'side', hat: 'bicorne', coat: '#b02a2a', pants: '#f1ead8', shoes: '#1b1b1b', mustache: i % 2 === 0, seed: 10 + i }));
const COURT = [0, 1, 2, 3, 4].map((i) => ({ skin: ['#f5d2b3', '#e8b98f', '#f2c9a0'][i % 3], hair: ['#f1ede4', '#d9d4c8', '#6b4a2a'][i % 3], hairStyle: ['curly', 'bun', 'side'][i % 3], dress: i % 3 === 1, coat: ['#2f5a4a', '#7a4a6a', '#3a4a7a', '#6a5a2a', '#4a2f2f'][i], pants: '#2a2a30', shoes: '#1b1b1b', seed: 30 + i }));
// ---------- props ----------
function crown(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-60, 0], [60, 0], [70, -70], [35, -30], [0, -85], [-35, -30], [-70, -70]]); ol('#f2c230', 6); rr(-62, -14, 124, 22, 4); ol('#d9a520', 5); for (const cx of [-35, 0, 35]) { circ(cx, -3, 8); ol(cx ? '#2f7fd0' : '#c0392b', 3); } for (const [cx, cy] of [[-70, -70], [0, -85], [70, -70]]) { circ(cx, cy, 9); ol('#fff3c0', 3); } g.restore(); }
const crownOn = (x, y, h) => crown(x, y - h * 0.905, h / 520);
function sword(hR) { line([[hR[0] - 12, hR[1] + 10], [hR[0] + 12, hR[1] - 4]], 9, '#c9a24a'); line([[hR[0], hR[1]], [hR[0] - 18, hR[1] - 150]], 13); line([[hR[0], hR[1]], [hR[0] - 18, hR[1] - 150]], 7, '#e6edf3'); }
function cupAt(p) { rr(p[0] - 22, p[1] - 36, 44, 40, 8); ol('#f4f0e6', 4); ell(p[0], p[1] - 34, 20, 6); ol('#5a3220', 3); }
function horse(x, y, s, t, gal = 0, col = '#8a5a3a') { // side view facing right, feet at y; returns saddle point (world)
  g.save(); g.translate(x, y); g.scale(s, s);
  const ph = t * Math.PI * 2 * (gal ? 2.4 : 0.5), bob = gal ? -Math.abs(Math.sin(ph)) * 22 : Math.sin(ph) * 2;
  const leg = (lx, o) => { const a = gal ? Math.sin(ph + o) * 0.7 : 0.04 * Math.sin(o); const k = [lx + Math.sin(a) * 80, -150 + bob + 80 + Math.cos(a) * 0 ]; const kn = [lx + Math.sin(a) * 75, -150 + bob + Math.cos(a) * 75]; const a2 = a - (gal ? Math.max(0, Math.sin(ph + o + 1.2)) * 1.1 : 0); const ft = [kn[0] + Math.sin(a2) * 75, kn[1] + Math.cos(a2) * 75];
    line([[lx, -150 + bob], kn, ft], 34); line([[lx, -150 + bob], kn, ft], 22, col); rr(ft[0] - 16, ft[1] - 6, 32, 16, 4); ol('#2a2020', 4); };
  leg(-125, 1.6); leg(105, 2.4);
  g.beginPath(); g.moveTo(-185, -225 + bob); g.quadraticCurveTo(-260 - (gal ? 40 : 0), -170 + bob + Math.sin(t * 9) * 10, -235, -90 + bob); g.quadraticCurveTo(-215, -170 + bob, -185, -195 + bob); g.closePath(); ol('#3a2416', 5);
  ell(0, -205 + bob, 195, 78); ol(col, 6);
  poly([[115, -245 + bob], [205, -355 + bob], [258, -330 + bob], [185, -185 + bob]]); ol(col, 6);
  g.save(); g.translate(255, -340 + bob); g.rotate(0.55); ell(20, 0, 72, 34); ol(col, 6); circ(-10, -12, 6); g.fillStyle = OUT; g.fill(); circ(70, 8, 5); g.fill(); g.restore();
  poly([[205, -380 + bob], [218, -420 + bob], [230, -372 + bob]]); ol(col, 5);
  g.beginPath(); g.moveTo(120, -255 + bob); g.quadraticCurveTo(160, -330 + bob + Math.sin(t * 8) * 6, 212, -372 + bob); g.lineTo(196, -340 + bob); g.quadraticCurveTo(150, -290 + bob, 112, -238 + bob); g.closePath(); ol('#3a2416', 5);
  rr(-70, -298 + bob, 130, 34, 10); ol('#9b2335', 5); line([[0, -270 + bob], [0, -170 + bob]], 5, '#c9a24a');
  leg(-95, 0.2); leg(135, 3.6);
  g.restore(); return [x, y + (-290 + bob) * s];
}
function rider(sp, h, d, t, extra = {}, s = {}) { person(sp[0] - 10, sp[1] + h * 93 / 300, h, d, pose('sit', t, extra), Object.assign({ shadow: false }, s), t, true); }
function cannon(x, y, s, t, fire = 0, flip = false) { g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); g.save(); g.translate(0, -110); g.rotate(-0.12 - (fire > 0 && fire < 0.2 ? 0.08 : 0)); rr(-40, -38, 300, 76, 30); ol('#3a3f46', 6); rr(230, -46, 40, 92, 12); ol('#2a2e33', 6); g.restore();
  for (const wx of [-10, 90]) { circ(wx, -60, 62); ol('#6b4a2a', 6); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + t * 0; line([[wx, -60], [wx + Math.cos(a) * 55, -60 + Math.sin(a) * 55]], 5); } circ(wx, -60, 12); ol('#3a2416', 4); }
  if (fire > 0 && fire < 1) { g.save(); g.globalAlpha = 1 - fire; circ(330, -150, 50 + fire * 120); ol('#ffd23f', 5); g.restore(); puff(340, -120, 1.0, fire, '#e7e3dc'); }
  g.restore(); }
function smokeField(t, n = 10, y = 300, a = 0.8) { for (let i = 0; i < n; i++) { const ph = (t * 0.12 + R(i)) % 1; g.globalAlpha = a * Math.sin(ph * Math.PI); circ(-1600 + R(i + 1) * 3200 + ph * 200, y - ph * 300 - R(i + 2) * 200, 100 + R(i + 3) * 120); ol('#e9e5de', 0); } g.globalAlpha = 1; }
function banner(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -420]], 10, '#5b4230'); g.beginPath(); g.moveTo(0, -410); for (let k = 0; k <= 6; k++) g.lineTo(k * 30, -410 + Math.sin(t * 6 - k) * 10); for (let k = 6; k >= 0; k--) g.lineTo(k * 30, -290 + Math.sin(t * 6 - k) * 10); g.closePath(); ol('#b02a2a', 5); crown(90, -330 + Math.sin(t * 6 - 3) * 10, 0.4); g.restore(); }
function stool(x, y, s = 1, o = {}) { // royal close stool: gilded box chair with velvet seat
  g.save(); g.translate(x, y); g.scale(s, s);
  rr(-130, -330, 260, 150, 16); ol('#6b3f24', 6); rr(-100, -310, 200, 110, 10); ol('#9b2335', 5);
  rr(-150, -200, 300, 200, 10); ol('#7a4a2a', 6); for (const yy of [-150, -60]) line([[-130, yy], [130, yy]], 5, '#d9a520');
  rr(-165, -230, 330, 40, 14); ol(o.open ? '#9b2335' : '#b02a3a', 6); crown(0, -250, 0.55);
  for (const sx of [-1, 1]) { rr(sx * 140 - 14, -10, 28, 26, 6); ol('#d9a520', 4); }
  g.restore(); }
function door(x, y, w, h, k = 0, col = '#6b3f24') { // k = how open (0..1)
  rr(x - w / 2 - 22, y - h - 22, w + 44, h + 22, 8); ol('#d9c08a', 6); rr(x - w / 2, y - h, w, h, 4); ol('#1e1a24', 5);
  const ww = w * (1 - k * 0.85); rr(x - w / 2, y - h, ww, h, 4); ol(col, 6); if (ww > 60) { rr(x - w / 2 + ww * 0.15, y - h + 40, ww * 0.7, h * 0.35, 6); ol('rgba(0,0,0,0.12)', 4); rr(x - w / 2 + ww * 0.15, y - h * 0.5, ww * 0.7, h * 0.38, 6); ol('rgba(0,0,0,0.12)', 4); circ(x - w / 2 + ww * 0.85, y - h * 0.52, 12); ol('#d9a520', 4); } }
function clock(x, y, s, hr = 6, m = 0) { g.save(); g.translate(x, y); g.scale(s, s); circ(0, 0, 120); ol('#f4ecd8', 8); circ(0, 0, 132); g.strokeStyle = '#c9a24a'; g.lineWidth = 10; g.stroke(); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; line([[Math.sin(a) * 95, -Math.cos(a) * 95], [Math.sin(a) * 110, -Math.cos(a) * 110]], 6); } const ah = (hr % 12 + m / 60) * Math.PI / 6, am = m * Math.PI / 30; line([[0, 0], [Math.sin(ah) * 60, -Math.cos(ah) * 60]], 12); line([[0, 0], [Math.sin(am) * 90, -Math.cos(am) * 90]], 8); circ(0, 0, 10); ol('#c9a24a', 4); g.restore(); }
function frameArt(x, y, w, h, fn) { rr(x - w / 2 - 18, y - h / 2 - 18, w + 36, h + 36, 6); ol('#c9a24a', 6); rr(x - w / 2, y - h / 2, w, h, 3); ol('#e9e2d0', 4); g.save(); rr(x - w / 2, y - h / 2, w, h, 3); g.clip(); fn(); g.restore(); }
function title(s, lt, y = 300, sz = 92, col = '#fff') { screen(() => { const a = seg(lt, 0.1, 0.4); g.globalAlpha = a; g.save(); g.translate(W / 2, y); const k = 0.7 + 0.3 * back(seg(lt, 0.1, 0.45)); g.scale(k, k); txt(s, 0, 0, sz, col, 14); g.restore(); g.globalAlpha = 1; }); }
function tag(s, u, a, y, col = '#c0392b', fg = '#fff', sz = 60, rot = -0.06) { if (u <= a) return; screen(() => { const k = back(seg(u, a, a + 0.15)); g.save(); g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `900 ${sz}px Poppins`; const w = g.measureText(s).width + 80; rr(-w / 2, -sz * 0.9, w, sz * 1.8, 18); ol(col, 8); txt(s, 0, 0, sz, fg, 0); g.restore(); }); }
// ---------- sets ----------
function palace(t, wall = '#e7d9b8', fy = 640) { g.fillStyle = wall; g.fillRect(-5000, -5000, 10000, 10000);
  L(0.9, () => { for (let k = -8; k <= 8; k++) { rr(k * 420 - 170, -700, 340, 1100, 6); ol('rgba(0,0,0,0.05)', 4); } g.fillStyle = '#b89a6a'; g.fillRect(-5000, fy - 230, 10000, 230); line([[-5000, fy - 230], [5000, fy - 230]], 6); });
  L(1, () => { for (let k = -12; k <= 12; k++) for (let j = 0; j < 5; j++) { rr(k * 180 + (j % 2) * 90, fy + j * 160, 90, 160, 0); g.fillStyle = (k + j) % 2 ? '#efe6d2' : '#3a3030'; g.fill(); } line([[-5000, fy], [5000, fy]], 7); }); }
function curtains(x, w, t) { for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(x + sx * w / 2, -900); g.quadraticCurveTo(x + sx * (w / 2 - 160) + Math.sin(t) * 6, -200, x + sx * (w / 2 - 60), 620); g.lineTo(x + sx * (w / 2 + 120), 620); g.lineTo(x + sx * (w / 2 + 120), -900); g.closePath(); ol('#8b1e2e', 6); } }
function throne(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-170, -620, 340, 460, 60); ol('#c9a24a', 7); rr(-130, -580, 260, 380, 40); ol('#9b2335', 6); crown(0, -640, 0.8); rr(-200, -220, 400, 90, 16); ol('#9b2335', 6); rr(-190, -130, 380, 130, 10); ol('#c9a24a', 6); g.restore(); }
function battlefield(t, sm = 1, sk = ['#a9b9c9', '#e7dcc8']) { sky(sk[0], sk[1]); L(0.08, () => clouds(t, -1200, 5)); L(0.12, () => birds(t % 20, -900, -1000, 4, 1, 60));
  L(0.3, () => { g.fillStyle = '#7c9466'; poly([[-4000, -100], [-2400, -520], [-1200, -260], [0, -560], [1300, -240], [2600, -500], [4000, -200], [4000, 400], [-4000, 400]]); ol('#7c9466', 6); g.fillStyle = '#4a6a8a'; for (let i = 0; i < 40; i++) { rr(-2000 + i * 100, -230 + Math.sin(i) * 8, 26, 50, 8); g.fill(); } smokeField(t, 8, -150, 0.6 * sm); });
  L(0.6, () => { g.fillStyle = '#93a874'; g.fillRect(-5000, 250, 10000, 3000); line([[-5000, 250], [5000, 250]], 6); for (let i = 0; i < 8; i++) tree(-3000 + i * 860, 260, 0.55, i, t); });
  L(1, () => { g.fillStyle = '#a3b57f'; g.fillRect(-5000, 640, 10000, 3000); line([[-5000, 640], [5000, 640]], 7); for (let i = 0; i < 30; i++) { ell(-3000 + R(i) * 6000, 700 + R(i + 1) * 500, 80, 12); g.fillStyle = '#8fa36c'; g.fill(); } }); }
function exterior(t, dawn = 1) { sky(dawn ? '#6f7fb8' : '#9cc0dc', dawn ? '#f7b98a' : '#f4dcc0'); L(0.06, () => { circ(500, 0, 120); ol('#ffd98a', 0); }); L(0.1, () => clouds(t, -1100, 4)); L(0.15, () => birds(t % 20, -900, -800, 3, 1, 50));
  L(0.7, () => { g.fillStyle = '#6f9460'; g.fillRect(-5000, 300, 10000, 3000); for (let i = 0; i < 10; i++) tree(-2800 + i * 620, 330, 0.7, i, t); });
  L(1, () => { rr(-900, -260, 1800, 760, 4); ol('#b5654a', 7); poly([[-940, -260], [940, -260], [880, -360], [-880, -360]]); ol('#6b7a8a', 6); for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { rr(-830 + c * 190, -200 + r * 230, 90, 150, 6); ol(R(r * 9 + c) > 0.75 ? '#ffe6a3' : '#7f9bb0', 5); line([[-785 + c * 190, -200 + r * 230], [-785 + c * 190, -50 + r * 230]], 4); }
    rr(-110, 300, 220, 200, 70); ol('#5a3d2c', 6); g.fillStyle = '#c9b48a'; g.fillRect(-5000, 500, 10000, 3000); line([[-5000, 500], [5000, 500]], 7); poly([[-140, 500], [140, 500], [420, 1400], [-420, 1400]]); ol('#d9c8a0', 5); }); }
function corridor(t, dk = 0, fy = 640) { palace(t, '#e1cfa6', fy); L(0.95, () => { for (const x of [-700, 700]) { frameArt(x, -240, 260, 320, () => { g.fillStyle = '#8fb3c9'; g.fillRect(x - 200, -420, 400, 400); g.fillStyle = '#7c9466'; g.fillRect(x - 200, -200, 400, 200); }); } for (const x of [-420, 420]) { rr(x - 8, -120, 16, 60, 4); ol('#c9a24a', 4); const f = 1 + Math.sin(t * 12 + x) * 0.1; ell(x, -140, 12 * f, 24 * f); ol('#ffd23f', 3); } }); }
function bedroom(t) { palace(t, '#d8cdb5'); L(0.9, () => { rr(-760, -620, 420, 560, 6); ol('#f7b98a', 7); line([[-550, -620], [-550, -60]], 6); line([[-760, -340], [-340, -340]], 6); circ(-520, -300, 70); ol('#ffd98a', 0); curtains(-550, 420, t); clock(420, -360, 1.0, 6, 0); }); }
// ---------- shot table ----------
// P0 hook: king charges with sword raised through the smoke ... then a royal toilet chair slams in
sh(0, 0, (t, u, lt) => { const k = seg(u, 0, 0.6); camTo(lerp(-200, 300, k), 200, 0.95); handheld(t, 7); battlefield(t);
  L(1, () => { cannon(-900, 640, 1.0, t, (lt * 0.8) % 1); const sp = horse(lerp(-500, 500, k), 650, 1.25, t, 1); rider(sp, 470, KINGB, t, { armR: -2.6, elbR: -0.2 }, { expr: 'determined', hold: (hR) => sword(hR) }); });
  screen(() => { speedLines(t, 'h', 0.5); txt('SOBREVIVIÓ ESTO…', W / 2, 300, 82, '#fff', 14); if (u > 0.62) { g.fillStyle = 'rgba(20,15,30,0.6)'; g.fillRect(0, 0, W, H); const kk = back(seg(u, 0.62, 0.78)); g.save(); g.translate(W / 2, H - 520); g.scale(kk, kk); stool(0, 160, 1.3); g.restore(); txt('…PERO NO ESTO', W / 2, H - 260, 82, '#ffb347', 14); } });
  shakeAt(t, t - lt + dur(0) * 0.62, 30); }, 1);
// P1 spotlight on the royal close stool
sh(1, 0, (t, u, lt) => { camPath([0, 300, 1.3], [0, 360, 1.7], u); palace(t, '#d9c7a3'); L(1, () => stool(0, 640, 1.4));
  screen(() => { const gr = g.createRadialGradient(W / 2, H / 2 + 120, 180, W / 2, H / 2 + 120, 720); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,8,20,0.65)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); });
  tag('LITERAL', u, 0.3, 360, '#c0392b', '#fff', 90); });
// P2 King George II in the throne room
sh(2, 0, (t, u, lt) => { camPath([0, 120, 0.85], [0, 220, 1.05], u); palace(t, '#efe0c0'); L(0.95, () => { curtains(0, 900, t); throne(0, 400, 1.2); });
  L(1, () => { rr(-260, 640, 520, 1400, 0); g.fillStyle = '#9b2335'; g.fill(); person(0, 700, 600, KING, pose('proud', t), { expr: 'smug', look: 0 }, t); crownOn(0, 700, 600); });
  title('JORGE II', lt, 290, 110, '#ffd23f'); tag('REY 33 AÑOS · 1727–1760', u, 0.4, 1560, '#2f3b5a', '#fff', 54); });
// P3 born in Germany, German accent — courtiers puzzled
sh(3, 0, (t, u, lt) => { camPath([-120, 260, 1.0], [80, 260, 1.1], u); palace(t, '#efe0c0'); L(0.95, () => curtains(0, 900, t));
  L(1, () => { person(-280, 660, 600, KING, pose('point', t), { expr: 'talk', talk: true, look: 0.6 }, t); crownOn(-280, 660, 600); for (let i = 0; i < 3; i++) person(220 + i * 230, 660 + i * 6, 540, COURT[i], pose(i === 1 ? 'think' : 'stand', t + i), { expr: u > 0.5 ? 'worried' : 'neutral', look: -0.8 }, t, true); });
  screen(() => { const k = back(seg(u, 0.1, 0.3)); g.save(); g.translate(330, 520); g.scale(k, k); ell(0, 0, 260, 120); ol('#fff', 7); poly([[-120, 90], [-170, 170], [-60, 105]]); ol('#fff', 0); txt('¡HELLO!', 0, 0, 80, '#2b2b2b', 0); g.restore(); });
  tag('ACENTO ALEMÁN', u, 0.45, 1520, '#d9a520', '#2b2b2b', 64); });
// P4 1743, Dettingen: wide battlefield, cannons fire in turn
sh(4, 0, (t, u, lt) => { camPath([-600, 60, 0.7], [400, 120, 0.85], u); battlefield(t, 1.3);
  L(1, () => { for (let i = 0; i < 3; i++) cannon(-1100 + i * 700, 640, 0.9, t, ((lt + i * 0.6) * 0.7) % 1); banner(1300, 640, 1.2, t); crowdRow(t, 900, 640, 4, 420, 170, { cast: SOLD, pose: () => 'stand', expr: () => 'determined', noflip: true, look: 0.8 }); });
  title('1743 · DETTINGEN', lt, 300, 96); shakeAt(t, t - lt + 0.3, 14); }, 1);
// P5 almost 60 and still leading: the king rides before his redcoats
sh(5, 0, (t, u, lt) => { camPath([0, 200, 0.95], [60, 160, 1.1], u); battlefield(t);
  L(0.85, () => crowdRow(t, -1300, 560, 10, 430, 280, { cast: SOLD, pose: () => 'stand', expr: () => 'determined', noflip: true, look: -0.6 }));
  L(1, () => { const sp = horse(-40, 700, 1.25, t, 0); rider(sp, 470, KINGB, t, { armR: -1.9, elbR: 0.1 }, { expr: 'determined', talk: u > 0.3, hold: (hR) => sword(hR) }); banner(-620, 700, 1.1, t); });
  tag('59 AÑOS', u, 0.35, 330, '#c0392b', '#fff', 84); });
// P6 the horse panics and bolts — camera chases it
sh(6, 0, (t, u, lt) => { const x = lerp(-300, 1800, easeIn(seg(u, 0.15, 1))); camTo(x * 0.9 + 100, 200, 1.0); handheld(t, 10); battlefield(t);
  L(1, () => { cannon(-700, 640, 1.0, t, seg(lt, 0, 0.8)); const sp = horse(x, 680, 1.25, t, u > 0.12 ? 1 : 0); rider(sp, 470, KINGB, t, { armL: 2.4, armR: -2.4, elbL: 0.3, elbR: -0.3, lean: -0.15 }, { expr: 'shock' }); });
  screen(() => { if (u > 0.15) speedLines(t, 'h', 0.8); if (u > 0.08) { const kk = back(seg(u, 0.08, 0.2)); g.save(); g.translate(W / 2, 330); g.rotate(-0.08); g.scale(kk, kk); txt('¡BOOM!', 0, 0, 150, '#ffd23f', 16); g.restore(); } });
  shakeAt(t, t - lt + 0.05, 34); }, 1);
// P7 he jumps off, draws the sword and walks forward on foot, soldiers behind
sh(7, 0, (t, u, lt) => { const x = lerp(-200, 260, ease(seg(u, 0.3, 1))); camPath([-100, 220, 1.05], [240, 200, 1.0], u); battlefield(t);
  L(1, () => { for (let i = 0; i < 4; i++) person(x - 330 - i * 230, 650 + (i % 2) * 14, 520, SOLD[i], pose('walk', t * 0.9 + i * 0.3), { expr: 'determined' }, t, true);
    person(x, 660, 600, KINGB, u < 0.3 ? pose('stamp', t) : pose('walk', t * 0.9, { armR: -2.7, elbR: -0.1 }), { expr: 'angry', hold: (hR) => sword(hR) }, t, true); });
  tag('¡A PIE!', u, 0.3, 330, '#c0392b', '#fff', 90); }, 1);
// P8 they win; the last British king to lead in battle
sh(8, 0, (t, u, lt) => { camPath([0, 200, 1.0], [0, 260, 1.15], u); battlefield(t, 0.3, ['#9cc0dc', '#f4dcc0']);
  L(0.85, () => crowdRow(t, -1200, 580, 9, 430, 290, { cast: SOLD, pose: () => 'clap', expr: () => 'happy' }));
  L(1, () => { person(0, 680, 600, KINGB, pose('stamp', t), { expr: 'happy', hold: (hR) => sword(hR) }, t); banner(260, 690, 1.2, t); });
  tag('EL ÚLTIMO REY EN BATALLA', u, 0.35, 330, '#2f3b5a', '#ffd23f', 58); });
// P9 17 years later: old king shuffles with a cane, calendar flips
sh(9, 0, (t, u, lt) => { camPath([0, 260, 1.0], [80, 280, 1.1], u); palace(t, '#e1cfa6');
  L(1, () => { const x = lerp(-300, 120, u); person(x, 660, 580, KINGO, pose('walk', t * 0.4, { lean: 0.15 }), { expr: 'sad', hold: (hR) => { line([[hR[0], hR[1]], [hR[0] + 10, hR[1] + 150]], 10, '#5b4230'); } }, t, true); crownOn(x, 660, 580);
    const yr = Math.round(lerp(1743, 1760, ease(seg(u, 0.05, 0.7)))); rr(240, -360, 320, 360, 16); ol('#f3efe2', 7); rr(240, -360, 320, 90, 16); ol('#c0392b', 7); txt(String(yr), 400, -130, 100, '#2b2b2b', 0); });
  tag('76 AÑOS', u, 0.6, 1500, '#5b3f72', '#fff', 80); });
// P10 25 Oct 1760, Kensington Palace at dawn
sh(10, 0, (t, u, lt) => { camPath([0, 100, 0.8], [0, 160, 0.95], u); exterior(t, 1); title('25 · OCT · 1760', lt, 300, 100); tag('PALACIO DE KENSINGTON', u, 0.4, 1560, '#2f3b5a', '#fff', 56); });
// P11 6 a.m.: clock, the king gets up and stretches
sh(11, 0, (t, u, lt) => { camPath([200, 120, 1.05], [100, 220, 1.1], u); bedroom(t);
  L(1, () => { const up = ease(seg(u, 0.1, 0.5)); person(-60, 660, 580, KINGO, mixPose(pose('crouch', t), pose('wings', t), up), { expr: up > 0.8 ? 'happy' : 'closed', breath: true }, t); rr(-500, 460, 900, 200, 18); ol('#f4f4f4', 6); rr(-520, 300, 40, 360, 8); ol('#8a5a34', 6); rr(380, 300, 40, 360, 8); ol('#8a5a34', 6); });
  tag('6:00 AM', u, 0.2, 330, '#d9a520', '#2b2b2b', 84); });
// P12 hot chocolate, as always
sh(12, 0, (t, u, lt) => { camPath([0, 120, 1.5], [0, 90, 1.75], u); palace(t, '#d8cdb5');
  L(1, () => { const sip = seg(u, 0.3, 0.6) * (1 - seg(u, 0.8, 1)); person(0, 660, 580, KINGO, pose('stand', t, { armR: lerp(-0.6, -0.4, sip), elbR: lerp(1.6, 2.6, sip) }), { expr: sip > 0.5 ? 'closed' : 'smile', hold: (hR) => cupAt(hR) }, t); crownOn(0, 660, 580);
    for (let k = 0; k < 3; k++) { const ph = (t * 0.5 + k / 3) % 1; g.globalAlpha = 0.6 * (1 - ph); g.beginPath(); g.moveTo(-120 + k * 20, 260 - ph * 160); g.quadraticCurveTo(-90 + Math.sin(ph * 6) * 20, 200 - ph * 160, -110, 140 - ph * 160); g.strokeStyle = '#fff'; g.lineWidth = 8; g.stroke(); g.globalAlpha = 1; } });
  tag('COMO SIEMPRE', u, 0.25, 1540, '#5a3220', '#fff', 70); });
// P13 he walks alone down the corridor into the private room; door closes
sh(13, 0, (t, u, lt) => { camPath([-300, 220, 0.95], [0, 260, 1.05], u); corridor(t);
  L(1, () => { const k = seg(u, 0.5, 0.75), cl = seg(u, 0.78, 0.95); door(0, 640, 300, 520, k * (1 - cl)); if (u < 0.78) { const x = lerp(-700, 0, ease(seg(u, 0, 0.75))); const sc = 1 - seg(u, 0.62, 0.78) * 0.25; g.save(); if (u > 0.62) { rr(-150, 120, 300, 520, 4); g.clip(); } person(x, 660, 580 * sc, KINGO, pose('walk', t * 0.5), { expr: 'neutral' }, t); g.restore(); } });
  tag('SOLO', u, 0.35, 330, '#2f3b5a', '#fff', 90); });
// P14 the valet waits outside, checking his pocket watch
sh(14, 0, (t, u, lt) => { camPath([120, 260, 1.15], [160, 280, 1.25], u); corridor(t);
  L(1, () => { door(0, 640, 300, 520, 0); person(380, 660, 560, VALET, pose('stand', t, { armR: -0.9, elbR: 1.9 }), { expr: 'neutral', look: -0.8, hold: (hR) => { circ(hR[0] - 6, hR[1] - 14, 22); ol('#d9a520', 4); } }, t, true); });
  tag('ESPERA…', u, 0.3, 330, '#4d5661', '#fff', 80); });
// P15 a loud thud: the door rattles, the valet jumps
sh(15, 0, (t, u, lt) => { const hit = dur(15) * 0.25; camPath([60, 260, 1.15], [60, 260, 1.3], u); const sk = lt > hit ? Math.exp(-(lt - hit) * 5) : 0; corridor(t);
  L(1, () => { g.save(); g.translate(Math.sin(t * 60) * 12 * sk, 0); door(0, 640, 300, 520, 0); g.restore(); person(380, 660, 560, VALET, pose(lt > hit ? 'shock' : 'stand', t), { expr: lt > hit ? 'shock' : 'neutral', look: -0.8 }, t, true); });
  screen(() => { if (lt > hit) { const kk = back(seg(lt, hit, hit + 0.3)); g.save(); g.translate(W / 2 - 60, 520); g.rotate(-0.1); g.scale(kk, kk); txt('¡PUM!', 0, 0, 180, '#ffd23f', 18); g.restore(); } });
  shakeAt(t, t - lt + hit, 34); }, 1);
// P16 the valet bursts in — reaction only: shocked face, the crown rolls across the floor
sh(16, 0, (t, u, lt) => { corridor(t); if (u < 0.4) { camPath([200, 260, 1.1], [0, 260, 1.15], u / 0.4); L(1, () => { door(0, 640, 300, 520, ease(seg(u, 0.1, 0.3))); person(lerp(380, 60, ease(seg(u, 0, 0.35))), 660, 560, VALET, pose('run', t), { expr: 'scared' }, t, true); }); }
  else { const v = seg(u, 0.4, 1); camPath([0, 380, 1.6], [0, 420, 1.9], v); L(1, () => { person(-160, 660, 560, VALET, pose('cover', t), { expr: 'scared', sweat: true, look: 0.6 }, t); g.save(); const cx = lerp(420, 120, easeOut(v)); g.translate(cx, 610); g.rotate(-easeOut(v) * 4.2 + Math.PI * 0.5 * seg(v, 0.75, 1)); crown(0, 30, 0.9); g.restore(); }); }
  tag('EN EL SUELO', u, 0.55, 330, '#c0392b', '#fff', 80); }, 1);
// P17 the aorta: anatomy-book page (no gore), crack appears in the arch
sh(17, 0, (t, u, lt) => { camPath([0, 0, 1.0], [0, 40, 1.12], u); fx({ sepia: 0.35 }); g.fillStyle = '#3a2f28'; g.fillRect(-4000, -4000, 8000, 8000);
  L(1, () => { rr(-470, -760, 940, 1360, 20); ol('#efe3c6', 8); for (let k = 0; k < 7; k++) line([[-400, 380 + k * 30], [400 - (k % 3) * 120, 380 + k * 30]], 5, 'rgba(60,40,20,0.35)');
    g.save(); g.translate(0, -60); g.beginPath(); g.moveTo(-40, -120); g.bezierCurveTo(-60, -420, 260, -440, 230, -120); g.lineTo(230, 160); g.lineTo(170, 160); g.lineTo(170, -110); g.bezierCurveTo(190, -360, -10, -340, 20, -120); g.closePath(); ol('#e06a5a', 8);
    g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-260, -200, -300, 120, 0, 330); g.bezierCurveTo(300, 120, 260, -200, 0, 0); g.closePath(); ol('#d9564a', 8); ell(-70, 80, 50, 70); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill();
    const c = seg(u, 0.35, 0.6); if (c > 0) { const pts = [[60, -340], [85, -310], [70, -290], [100, -265]].slice(0, 1 + Math.floor(c * 3.99)); line(pts, 9, '#2b1d14'); } g.restore(); });
  screen(() => { if (u > 0.1) { const kk = back(seg(u, 0.1, 0.25)); g.save(); g.translate(W / 2, 300); g.scale(kk, kk); txt('AORTA', 0, 0, 110, '#fff', 14); g.restore(); } });
  tag('SE ROMPIÓ', u, 0.6, 1560, '#2b1d14', '#fff', 80); });
// P18 the irony: cannon vs close stool, sepia portrait 1683–1760
sh(18, 0, (t, u, lt) => { camPath([0, 200, 0.9], [0, 220, 1.0], u); fx({ sepia: 0.5 }); palace(t, '#d9c7a3'); L(1, () => { stool(300, 640, 1.0); cannon(-650, 640, 0.9, t, 0); });
  screen(() => { g.fillStyle = 'rgba(10,8,20,0.35)'; g.fillRect(0, 0, W, H); const k = back(seg(u, 0.1, 0.35)); g.save(); g.translate(W / 2, H / 2 - 200); g.scale(k, k); rr(-260, -330, 520, 660, 14); ol('#c9a24a', 10); rr(-220, -290, 440, 520, 8); ol('#e9e2d0', 6); g.save(); rr(-220, -290, 440, 520, 8); g.clip(); person(0, 440, 620, KING, pose('proud', t), { expr: 'neutral', shadow: false }, t); crownOn(0, 440, 620); g.restore(); txt('1683 – 1760', 0, 280, 56, '#3a2416', 0); g.restore(); });
  tag('NI LOS CAÑONES… NI EL BAÑO', u, 0.55, H - 380, '#c0392b', '#fff', 52); });
// P19 the question: battle or bathroom — push in on the battlefield (loops to the hook)
sh(19, 0, (t, u, lt) => { camPath([0, 200, 0.85], [200, 300, 1.2], u, easeIn); battlefield(t); L(1, () => { cannon(-500, 640, 1.0, t, (lt * 0.8) % 1); const sp = horse(300, 650, 1.2, t, 0); rider(sp, 460, KINGB, t, { armR: -2.6 }, { expr: 'smug', hold: (hR) => sword(hR) }); });
  screen(() => { const a = seg(u, 0.05, 0.2) * (1 - seg(u, 0.85, 1)); g.globalAlpha = a; rr(70, 220, 440, 170, 20); ol('#b02a2a', 8); txt('¿BATALLA?', 290, 305, 62, '#fff', 0); rr(W - 510, 220, 440, 170, 20); ol('#2f3b5a', 8); txt('¿BAÑO?', W - 290, 305, 70, '#fff', 0); g.globalAlpha = 1; }); });

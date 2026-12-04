// Humayún — cae por la escalera de su biblioteca (Delhi, ene 1556) (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const HUM = { skin: '#d9a273', hair: '#1e140e', hairStyle: 'side', hat: 'plume', hatColor: '#f4ead2', coat: '#2f7a6a', dress: true, pants: '#e8dcc0', shoes: '#c9a24a', mustache: true, beard: true, seed: 1 };
const HUMO = Object.assign({}, HUM, { coat: '#7a2a4a', hatColor: '#f6e7b0' }); // older emperor robes
const HUMF = Object.assign({}, HUM, { coat: '#6a5a40', hatColor: '#d8cbb0' }); // exile
const SHER = { skin: '#c98e62', hair: '#141414', hairStyle: 'side', hat: 'plume', hatColor: '#c0392b', coat: '#a8642e', pants: '#3a2a20', shoes: '#1b1b1b', beard: true, mustache: true, seed: 2 };
const NIZ = { skin: '#b97f58', hair: '#141414', hairStyle: 'bald', pants: '#d8c8a0', shirt: '#e8dcc0', shoes: '#6a4a2a', mustache: true, seed: 3 };
const NIZK = Object.assign({}, NIZ, { hat: 'plume', hatColor: '#f6e7b0', coat: '#c0392b', dress: true });
const SOL = [0, 1, 2, 3, 4].map((i) => ({ skin: ['#d9a273', '#c98e62', '#b97f58', '#e0a97f', '#c48a5e'][i], hair: '#141414', hairStyle: 'side', hat: 'plume', hatColor: ['#f4ead2', '#e8d8a0', '#f2e6d0', '#d8c8a0', '#efe2c4'][i], coat: ['#2f7a6a', '#3a5a7a', '#2f6a4a', '#5a4a7a', '#2f7a6a'][i], pants: '#e8dcc0', shoes: '#4a3020', beard: i % 2 === 0, mustache: true, seed: 30 + i }));
const ENE = SOL.map((d, i) => Object.assign({}, d, { coat: ['#a8642e', '#8a3a2a', '#a8642e', '#7a4a1e', '#9a5a2a'][i], hatColor: '#c0392b', seed: 40 + i }));
const DOC = { skin: '#c98e62', hair: '#e8e8e8', hairStyle: 'side', hat: 'plume', hatColor: '#ffffff', coat: '#4a4a5a', dress: true, pants: '#ddd', shoes: '#3a2a1a', beard: true, seed: 5 };
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #59', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function caption2(a, b, lt, col = '#ffd23f') { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(a, W / 2, 330, 80, '#fff', 14); if (b) txt(b, W / 2, 430, 54, col, 12); g.globalAlpha = 1; }); }
const FLOOR = 700;
function books(x, y, s = 1, n = 3) { g.save(); g.translate(x, y); g.scale(s, s); const c = ['#c0392b', '#2f6db5', '#e8b923', '#2f7a4a']; for (let k = 0; k < n; k++) { rr(-38 + (k % 2) * 6, -22 - k * 20, 76, 20, 4); ol(c[k % 4], 4); line([[-30 + (k % 2) * 6, -12 - k * 20], [30 + (k % 2) * 6, -12 - k * 20]], 2, '#f4ead2'); } g.restore(); }
const holdBooks = (hR, hL) => { books((hR[0] + hL[0]) / 2, (hR[1] + hL[1]) / 2 + 6, 1.1, 3); };
function oneBook(x, y, a, s = 1, c = '#c0392b') { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); rr(-40, -12, 80, 24, 4); ol(c, 5); line([[-32, 0], [32, 0]], 2, '#f4ead2'); g.restore(); }
function turban(x, y, s = 1, a = 0, col = '#f4ead2') { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); ell(0, 0, 60, 46); ol(col, 6); line([[-50, -10], [40, -30]], 4, '#d8c8a0'); line([[-55, 12], [50, -8]], 4, '#d8c8a0'); circ(10, -40, 10); ol('#c0392b', 4); g.beginPath(); g.moveTo(10, -48); g.bezierCurveTo(30, -110, 60, -120, 70, -90); ol(null, 5); g.restore(); }
function dome(x, y, w, h, col = '#f2ead8') { g.beginPath(); g.moveTo(x - w / 2, y); g.bezierCurveTo(x - w / 2, y - h * 0.9, x - w * 0.1, y - h * 0.95, x, y - h); g.bezierCurveTo(x + w * 0.1, y - h * 0.95, x + w / 2, y - h * 0.9, x + w / 2, y); g.closePath(); ol(col, 6); line([[x, y - h], [x, y - h - 40]], 5); circ(x, y - h - 45, 8); ol('#e8b923', 4); }
function minaret(x, y, s = 1, col = '#e8d6b0') { g.save(); g.translate(x, y); g.scale(s, s); poly([[-40, 0], [40, 0], [28, -520], [-28, -520]]); ol(col, 6); rr(-48, -540, 96, 26, 6); ol('#c9a070', 5); rr(-26, -660, 52, 120, 6); ol(col, 5); dome(0, -660, 70, 70, col); g.restore(); }
function delhi(t, o = {}) { const night = o.night; sky(night ? '#141a3a' : '#9cc6e0', night ? '#3a3060' : '#f4dcb0');
  if (night) L(0.05, () => { for (let i = 0; i < 70; i++) { g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); circ(-1600 + R(i) * 3200, -1500 + R(i + 3) * 1500, 3 + R(i + 5) * 4); g.fillStyle = '#fff'; g.fill(); } g.globalAlpha = 1; });
  else L(0.1, () => clouds(t, -1000, 4));
  L(0.35, () => { const c = night ? '#4a3a5a' : '#e6cfa6'; g.fillStyle = c; rr(-2200, -120, 4400, 600, 0); ol(c, 6); for (let i = 0; i < 6; i++) dome(-1700 + i * 680, -120, 300, 240, night ? '#5a4a6a' : '#f2ead8'); minaret(-1950, -120, 0.8, night ? '#5a4a6a' : '#e8d6b0'); minaret(1950, -120, 0.8, night ? '#5a4a6a' : '#e8d6b0'); });
  L(1, () => ground(FLOOR, night ? '#5a4a3a' : '#d8b98a', night ? '#4a3a2e' : '#c9a674')); }
function durbar(t) { g.fillStyle = '#3a1f1a'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#b8643a'; g.fillRect(-3000, -2400, 6000, 3100); for (let i = 0; i < 7; i++) { const x = -1800 + i * 600; g.beginPath(); g.moveTo(x - 160, 600); g.lineTo(x - 160, -400); g.quadraticCurveTo(x, -700, x + 160, -400); g.lineTo(x + 160, 600); ol('#e8c8a0', 6); g.beginPath(); g.moveTo(x - 110, 600); g.lineTo(x - 110, -360); g.quadraticCurveTo(x, -580, x + 110, -360); g.lineTo(x + 110, 600); ol('#7a3a2a', 5); } });
  L(1, () => { g.fillStyle = '#8a4a2a'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); poly([[-260, FLOOR], [260, FLOOR], [700, FLOOR + 1500], [-700, FLOOR + 1500]]); ol('#2f6a5a', 5); }); }
function throne(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -120, 400, 120, 10); ol('#c9a24a', 7); rr(-170, -520, 340, 400, 30); ol('#c0392b', 7); g.beginPath(); g.moveTo(-210, -500); g.quadraticCurveTo(0, -760, 210, -500); ol('#e8b923', 7); circ(0, -600, 22); ol('#2f6db5', 5); g.restore(); }
function battle(t) { sky('#d9c09a', '#f0dcc0'); L(0.1, () => clouds(t, -900, 4, 1.2)); L(0.3, () => { g.fillStyle = '#c9a878'; ell(-800, 300, 1600, 380); g.fill(); ell(1000, 340, 1500, 360); g.fill(); for (let i = 0; i < 6; i++) smoke(-1600 + i * 600, 200, t + i, 2.5); });
  L(1, () => { ground(FLOOR, '#c8a070', '#b48c5c'); for (let i = 0; i < 6; i++) { const x = -2000 + i * 800; puff(x, FLOOR - 40, 1.6, (t * 0.5 + i * 0.17) % 1, '#f0e6d6'); } }); }
function flag(x, y, s, t, col = '#2f7a6a') { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -420]], 8, '#4a2a14'); g.beginPath(); g.moveTo(0, -420); for (let k = 0; k <= 8; k++) g.lineTo(k * 25, -420 + Math.sin(t * 6 + k * 0.8) * 12 * (k / 8)); for (let k = 8; k >= 0; k--) g.lineTo(k * 25, -300 + Math.sin(t * 6 + k * 0.8) * 12 * (k / 8)); g.closePath(); ol(col, 5); g.restore(); }
function horse(x, y, s, t, o = {}) {
  const run = o.run || 0, col = o.col || '#b5652e', dark = o.dark || '#8a4a1e', dir = o.dir || 1;
  g.save(); g.translate(x, y); g.scale(s * dir, s);
  const bob = run ? Math.abs(Math.sin(t * 9)) * 18 * run : Math.sin(t * 2) * 2; g.translate(0, -bob);
  [[-105, 0], [-75, 1.7], [85, 0.9], [115, 2.6]].forEach(([lx, ph]) => { const a = run ? Math.sin(t * 18 + ph) * 0.55 * run : Math.sin(t * 1.2 + ph) * 0.03; g.save(); g.translate(lx, -175); g.rotate(a); rr(-13, 0, 26, 95, 12); ol(dark, 6); g.translate(0, 90); g.rotate(run ? Math.max(0, Math.sin(t * 18 + ph + 1)) * 0.8 * run : 0); rr(-11, 0, 22, 90, 10); ol(dark, 6); rr(-14, 80, 28, 18, 6); ol('#2a1d12', 5); g.restore(); });
  g.save(); g.translate(-150, -230); g.rotate(-0.6 + Math.sin(t * 6) * 0.15 * (1 + run * 2)); poly([[0, 0], [-30, 40], [-24, 120], [8, 50]]); ol('#3a1d0c', 5); g.restore();
  ell(0, -215, 160, 72); ol(col, 7); rr(-70, -290, 120, 40, 12); ol(o.cloth || '#2f7a6a', 5);
  const na = run ? -0.25 + Math.sin(t * 9) * 0.06 : 0; g.save(); g.translate(115, -245); g.rotate(na);
  poly([[-30, 20], [40, 30], [95, -120], [45, -150]]); ol(col, 7); poly([[-25, 0], [45, -150], [25, -160], [-45, 5]]); ol('#3a1d0c', 5);
  g.save(); g.translate(80, -150); g.rotate(0.55); ell(40, 0, 70, 34); ol(col, 7); circ(95, 6, 6); ol(OUT, 0); g.restore();
  circ(78, -162, 8); ol('#fff', 3); circ(80, -162, 4); ol(OUT, 0); poly([[50, -170], [62, -215], [72, -168]]); ol(col, 5); g.restore();
  if (o.rider) o.rider(); g.restore(); }
function rider(d, P, t, ex = 'happy', o = {}) { person(-10, -150, 330, d, P, { expr: ex, look: 0.5, shadow: false, talk: o.talk }, t); }
// river: water surface at y = WY
const WY = 560;
function river(t, o = {}) { sky(o.storm ? '#8a9aa8' : '#b8d6e6', '#f0e6cc'); L(0.1, () => clouds(t, -1000, 5)); L(0.3, () => { g.fillStyle = '#8aa86a'; ell(-1200, 250, 1400, 200); g.fill(); ell(1300, 260, 1300, 180); g.fill(); for (let i = 0; i < 6; i++) tree(-2000 + i * 800, 260, 0.6, i + 3, t); });
  L(1, () => { g.fillStyle = '#4a86a8'; g.fillRect(-4000, WY - 200, 8000, 4000); for (let i = 0; i < 26; i++) { const x = ((R(i) * 6000 + t * 90) % 6000) - 3000, y = WY - 150 + R(i + 2) * 1100; line([[x, y], [x + 70, y - 16], [x + 140, y]], 6, 'rgba(255,255,255,0.55)'); } }); }
function waterFront(t) { L(1, () => { g.fillStyle = 'rgba(74,134,168,0.92)'; g.beginPath(); g.moveTo(-4000, WY + 3000); g.lineTo(-4000, WY); for (let x = -4000; x <= 4000; x += 80) g.lineTo(x, WY + Math.sin(t * 3 + x * 0.01) * 16); g.lineTo(4000, WY + 3000); g.closePath(); g.fill(); line([[-4000, WY], [4000, WY]], 0); for (let x = -1200; x <= 1200; x += 160) line([[x, WY + Math.sin(t * 3 + x * 0.01) * 16], [x + 80, WY + Math.sin(t * 3 + (x + 80) * 0.01) * 16]], 6, 'rgba(255,255,255,0.8)'); }); }
function skin(x, y, s = 1, t = 0) { g.save(); g.translate(x, y); g.rotate(Math.sin(t * 2) * 0.08); g.scale(s, s); ell(0, 0, 120, 70); ol('#8a5a2e', 7); ell(-30, -20, 50, 18); g.fillStyle = 'rgba(255,255,255,0.2)'; g.fill(); rr(110, -18, 50, 36, 10); ol('#6a4020', 5); line([[-80, -40], [60, -55]], 5, '#5a3a1e'); g.restore(); }
function desert(t) { sky('#f2c27a', '#f8e6c0'); L(0.08, () => { circ(500, -800, 120); ol('#fff1c0', 0); }); L(0.3, () => { g.fillStyle = '#e8b878'; ell(-900, 340, 1400, 300); g.fill(); ell(900, 360, 1500, 280); g.fill(); g.fillStyle = '#b89a7a'; poly([[-2000, 200], [-1300, -300], [-600, 200]]); g.fill(); poly([[400, 200], [1200, -400], [2000, 200]]); g.fill(); });
  L(1, () => ground(FLOOR, '#e6c08a', '#d4ac76')); wind(t, 6, 0.4, 200, 1400); }
function tent(x, y, s = 1, col = '#c0392b') { g.save(); g.translate(x, y); g.scale(s, s); poly([[-300, 0], [300, 0], [200, -280], [0, -420], [-200, -280]]); ol(col, 7); poly([[-70, 0], [70, 0], [0, -230]]); ol('#3a1f1a', 6); line([[0, -420], [0, -520]], 6); poly([[0, -520], [70, -500], [0, -480]]); ol('#e8b923', 4); g.restore(); }
function camp(t) { sky('#9cc0dc', '#f2e2c4'); L(0.1, () => clouds(t, -1000, 4)); L(0.3, () => { g.fillStyle = '#c4a47a'; poly([[-2200, 250], [-1400, -350], [-700, 250]]); g.fill(); poly([[200, 250], [1000, -450], [1900, 250]]); g.fill(); for (let i = 0; i < 6; i++) tent(-1500 + i * 600, 250, 0.45, ['#c0392b', '#2f7a6a', '#e8b923'][i % 3]); });
  L(1, () => { ground(FLOOR, '#d8b98a', '#c9a674'); tent(-520, FLOOR + 40, 1.0, '#2f7a6a'); }); }
// library tower (Sher Mandal): octagonal red sandstone, two storeys + chhatri
function tower(x, y, s = 1, night = 0) { g.save(); g.translate(x, y); g.scale(s, s); const c = night ? '#7a3a3a' : '#c0583a', c2 = night ? '#8a6a6a' : '#f2e6d0';
  poly([[-420, 0], [420, 0], [400, -620], [-400, -620]]); ol(c, 8); for (let i = 0; i < 4; i++) { const xx = -300 + i * 200; g.beginPath(); g.moveTo(xx - 60, -80); g.lineTo(xx - 60, -420); g.quadraticCurveTo(xx, -500, xx + 60, -420); g.lineTo(xx + 60, -80); ol(c2, 5); }
  rr(-430, -650, 860, 40, 6); ol(c2, 6); poly([[-360, -650], [360, -650], [340, -1100], [-340, -1100]]); ol(c, 8); for (let i = 0; i < 3; i++) { const xx = -200 + i * 200; g.beginPath(); g.moveTo(xx - 50, -720); g.lineTo(xx - 50, -980); g.quadraticCurveTo(xx, -1050, xx + 50, -980); g.lineTo(xx + 50, -720); ol(c2, 5); }
  rr(-380, -1130, 760, 40, 6); ol(c2, 6); for (const xx of [-180, 180]) line([[xx, -1130], [xx, -1300]], 14, c2); rr(-230, -1330, 460, 40, 8); ol(c2, 6); dome(0, -1330, 420, 260, c2); g.restore(); }
// interior steep staircase: top step at (X0,Y0), each step goes down-right by (SW,SH)
const SW = 120, SH = 95, X0 = -600, Y0 = -300, NS = 14;
const stepPos = (i) => [X0 + i * SW, Y0 + i * SH];
function stairRoom(t, o = {}) { g.fillStyle = '#2a1a16'; g.fillRect(0, 0, W, H); L(0.6, () => { g.fillStyle = o.night ? '#4a2a2a' : '#8a4a32'; g.fillRect(-3000, -3000, 6000, 6000); for (let i = 0; i < 5; i++) { const x = -1500 + i * 700; rr(x, -900, 200, 340, 100); ol(o.night ? '#1a1a3a' : '#f2d8a0', 6); } for (let y = -2000; y < 2500; y += 140) line([[-3000, y], [3000, y]], 3, 'rgba(30,10,5,0.25)'); });
  L(1, () => { g.beginPath(); g.moveTo(X0 - 900, Y0); for (let i = 0; i <= NS; i++) { const [x, y] = stepPos(i); g.lineTo(x, y); g.lineTo(x + SW, y); g.lineTo(x + SW, y + SH); } g.lineTo(X0 + (NS + 1) * SW + 1500, Y0 + (NS + 1) * SH); g.lineTo(X0 + (NS + 1) * SW + 1500, 4000); g.lineTo(X0 - 900, 4000); g.closePath(); ol('#b8704a', 7);
    for (let i = 0; i <= NS; i++) { const [x, y] = stepPos(i); line([[x, y + 8], [x + SW, y + 8]], 4, '#d89a6a'); }
    line([[X0 - 60, Y0 - 330], [X0 + NS * SW, Y0 + NS * SH - 330]], 10, '#5a3a24'); }); }
const onStep = (i) => { const [x, y] = stepPos(i); return [x + SW / 2, y]; };
function bedroom(t, cand = 1) { g.fillStyle = '#1e1428'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#3a2440'; g.fillRect(-3000, -2400, 6000, 3100); g.beginPath(); g.moveTo(-500, -620); g.lineTo(-500, -1000); g.quadraticCurveTo(-350, -1180, -200, -1000); g.lineTo(-200, -620); ol('#2a3a6a', 6); });
  L(1, () => { g.fillStyle = '#3a2430'; g.fillRect(-5000, FLOOR, 10000, 4000); rr(-520, FLOOR - 300, 1040, 300, 18); ol('#5a3a24', 7); rr(-500, FLOOR - 300, 1000, 120, 20); ol('#e9e2d6', 6); ell(-380, FLOOR - 320, 120, 60); ol('#fff', 6);
    rr(620, FLOOR - 260, 40, 260, 6); ol('#c9a24a', 6); rr(605, FLOOR - 400, 70, 140, 10); ol('#f2ead8', 6); if (cand > 0) { g.globalAlpha = cand; ell(640, FLOOR - 440, 18 + Math.sin(t * 13) * 3, 38); ol('#ffd23f', 3); g.globalAlpha = 0.18 * cand; circ(640, FLOOR - 440, 260); g.fillStyle = '#ffd23f'; g.fill(); g.globalAlpha = 1; } }); }
function inBed(t, ex = 'pain') { g.save(); g.translate(20, FLOOR - 300); g.rotate(-1.57); person(0, 0, 400, Object.assign({}, HUMO, { hat: null }), pose('stand', t), { expr: ex, shadow: false }, t); g.restore(); rr(-300, FLOOR - 330, 780, 110, 30); ol('#cfc6e8', 6); }
function astrolabe(hR) { g.save(); g.translate(hR[0], hR[1] - 20); circ(0, 0, 34); ol('#e8b923', 5); circ(0, 0, 18); ol(null, 3); line([[-30, 0], [30, 0]], 3); line([[0, -30], [0, 30]], 3); g.restore(); }
function venus(x, y, t, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = 0.3; circ(0, 0, 70 + Math.sin(t * 3) * 8); g.fillStyle = '#fff6c0'; g.fill(); g.globalAlpha = 1; poly([[0, -40], [10, -10], [40, 0], [10, 10], [0, 40], [-10, 10], [-40, 0], [-10, -10]]); ol('#fffbe0', 3); g.restore(); }
function callWaves(x, y, t, s = 1) { for (let k = 0; k < 3; k++) { const ph = (t * 0.8 + k / 3) % 1; g.globalAlpha = 1 - ph; g.beginPath(); g.arc(x, y, (40 + ph * 260) * s, -0.9, 0.9); g.strokeStyle = '#fff6c0'; g.lineWidth = 8; g.stroke(); g.beginPath(); g.arc(x, y, (40 + ph * 260) * s, Math.PI - 0.9, Math.PI + 0.9); g.stroke(); } g.globalAlpha = 1; }
const KNEEL = { legL: -1.4, legR: 0.3, kneeL: 1.5, kneeR: 1.9, lean: 0.1, bob: -55, armL: 0.9, armR: -0.9, elbL: -1.2, elbR: 1.2 };
// ---------- shot table ----------
// P0 hook: emperor descending with books, foot catches the robe, books fly (cut before the fall)
sh(0, 0, (t, u, lt) => { const i = Math.min(4, Math.floor(u * 6)); const [px, py] = onStep(2 + i); camTo(px + 120, py - 120, 1.05); handheld(t, 5); stairRoom(t);
  L(1, () => { if (u < 0.62) person(px, py, 540, HUMO, pose('walk', t, { armL: 0.9, armR: -0.9, elbL: -1.2, elbR: 1.2 }), { expr: u < 0.45 ? 'smile' : 'shock', look: 0.6, hold: holdBooks }, t);
    else { const k = seg(u, 0.62, 1); g.save(); g.translate(px + k * 260, py - 180 + k * 160); g.rotate(k * 2.2); person(0, 180, 540, HUMO, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore(); for (let b = 0; b < 3; b++) oneBook(px + 80 + k * (300 + b * 120), py - 330 - Math.sin(Math.PI * k) * (260 + b * 60) + k * 300, k * (5 + b), 1.1, ['#c0392b', '#2f6db5', '#e8b923'][b]); } });
  shakeAt(t, t - lt + dur(0) * 0.64, 24); tag(seg(lt, 0, 0.3)); popText('PERDIÓ UN IMPERIO', 1480, lt, 0.05, '#fff', 84); popText('VS. 1 ESCALERA', 1610, lt, dur(0) * 0.55, '#ffd23f', 100); }, 1);
// P1 India 1530: young emperor in the durbar, courtiers bow
sh(1, 0, (t, u, lt) => { camPath([0, 150, 0.72], [0, 120, 0.85], u); durbar(t); L(1, () => { throne(0, FLOOR - 40, 0.9); person(0, FLOOR + 60, 560, HUM, pose('proud', t), { expr: 'smug', look: 0 }, t);
  crowdRow(t, -1000, FLOOR + 330, 3, 430, 250, { cast: SOL, pose: () => 'plead', breath: false }); crowdRow(t, 420, FLOOR + 330, 3, 430, 250, { cast: SOL, off: 2, pose: () => 'plead', breath: false }); });
  caption2('INDIA · 1530', 'HUMAYÚN, EMPERADOR MOGOL', lt); });
// P2 Sher Shah defeats him twice
sh(2, 0, (t, u, lt) => { camPath([-150, 300, 0.7], [100, 300, 0.78], u); battle(t); L(1, () => { horse(350, FLOOR + 60, 1.0, t, { dir: -1, cloth: '#c0392b', rider: () => rider(SHER, pose('sit', t, { armR: -1.6, elbR: 0 }), t, 'grin', { talk: true }) });
  const fx = lerp(-200, -1300, easeIn(seg(u, 0.25, 1))); crowdRow(t, fx, FLOOR + 220, 3, 420, 260, { cast: SOL, pose: () => 'run', expr: () => 'scared', look: -0.6, noflip: true }); });
  screen(() => { g.globalAlpha = seg(lt, 0.15, 0.4); txt('SHER SHA', W / 2, 330, 90, '#fff', 14); g.globalAlpha = 1; }); if (u > 0.3) popText('❌ DERROTA', 1500, lt, dur(2) * 0.3, '#ff3b30', 96); if (u > 0.6) popText('❌ DERROTA', 1630, lt, dur(2) * 0.6, '#ff3b30', 96); }, 1);
// P3 almost drowns crossing the Ganges
sh(3, 0, (t, u, lt) => { camPath([0, 300, 0.85], [0, 380, 1.05], u); river(t); L(1, () => { const bob = Math.sin(t * 5) * 30; person(0, WY + 330 + bob, 560, HUMF, pose('shock', t), { expr: 'scared', sweat: true, shadow: false }, t); }); waterFront(t); L(1, () => { for (let k = 0; k < 3; k++) puff(-420 + k * 380, WY + 20, 0.8, (t * 1.3 + k * 0.3) % 1, '#e8f4ff'); });
  caption2('RÍO GANGES', '¡CASI SE AHOGA!', lt, '#ff3b30'); });
// P4 a water-carrier swims in with his inflated leather bag
sh(4, 0, (t, u, lt) => { camPath([100, 380, 0.85], [0, 380, 0.95], u); river(t); const nx = lerp(900, 230, ease(seg(u, 0, 0.55))); L(1, () => { person(-150, WY + 300 + Math.sin(t * 4) * 20, 520, HUMF, u < 0.55 ? pose('shock', t) : pose('carry', t), { expr: u < 0.55 ? 'scared' : 'smile', shadow: false, look: 0.6 }, t); person(nx + 90, WY + 300 + Math.sin(t * 4 + 1) * 20, 500, NIZ, pose('point', t), { expr: 'determined', look: -0.6, shadow: false }, t, true); });
  waterFront(t); L(1, () => skin(nx - 60, WY + 10, 1.1, t)); caption2('UN AGUADOR', 'Y SU BOLSA DE CUERO 💧', lt); });
// P5 the water-carrier is king for half a day
sh(5, 0, (t, u, lt) => { camPath([0, 150, 0.75], [0, 100, 0.88], u); durbar(t); L(1, () => { throne(0, FLOOR - 40, 0.9); person(0, FLOOR + 60, 540, NIZK, pose('proud', t), { expr: 'laugh', look: 0 }, t); skin(-260, FLOOR - 60, 0.6, t); person(-620, FLOOR + 160, 520, HUMF, pose('clap', t), { expr: 'laugh', look: 0.6 }, t); });
  screen(() => { const k = back(seg(lt, 0.3, 0.6)); if (k > 0) { g.save(); g.translate(W / 2, 380); g.scale(k, k); rr(-380, -110, 760, 220, 30); ol('#fff', 7); txt('REY POR', 0, -40, 66, OUT, 0); txt('MEDIO DÍA ☀️', 0, 40, 66, '#c0392b', 0); g.restore(); }
  const a = Math.PI * seg(u, 0, 1); rr(W / 2 - 360, 1470, 720, 20, 10); ol('#fff', 4); circ(W / 2 - 360 + 720 * seg(u, 0, 1), 1480 - Math.sin(a) * 60, 30); ol('#ffd23f', 5); }); });
// P6 loses the throne, flees to Persia across the desert
sh(6, 0, (t, u, lt) => { const x = lerp(-600, 600, u); camTo(x, 380, 0.85); desert(t); L(1, () => horse(x, FLOOR + 40, 1.0, t, { run: 0.8, rider: () => rider(HUMF, pose('sit', t), t, 'sad') })); screen(() => speedLines(t, 'h', 0.3, 'rgba(255,255,255,0.35)'));
  caption2('PIERDE EL TRONO', 'Y HUYE A PERSIA 🏜️', lt); }, 1);
// P7 fifteen years of exile: camp, soldiers join, counter 1540 -> 1555
sh(7, 0, (t, u, lt) => { camPath([-100, 250, 0.75], [100, 260, 0.85], u); camp(t); L(1, () => { person(-150, FLOOR + 150, 540, HUMF, pose('think', t), { expr: 'determined', look: 0.6 }, t); const n = 1 + Math.floor(seg(u, 0, 0.9) * 4); for (let i = 0; i < n; i++) { const k = seg(u, i * 0.2, i * 0.2 + 0.3); person(lerp(1500, 250 + i * 160, ease(k)), FLOOR + 180 + (i % 2) * 30, 460, SOL[i], k < 1 ? pose('walk', t + i) : pose('stand', t + i), { expr: 'determined', look: -0.6 }, t, true); } });
  screen(() => { rr(W / 2 - 300, 230, 600, 190, 24); ol('#1d1f24', 8); txt(String(1540 + Math.floor(easeOut(seg(u, 0, 0.85)) * 15)), W / 2, 325, 110, '#ffd23f', 0); }); popText('15 AÑOS DE EXILIO', 1560, lt, 0.4, '#fff', 84); });
// P8 1555: returns with his army and retakes Delhi
sh(8, 0, (t, u, lt) => { camPath([-400, 250, 0.7], [100, 260, 0.78], u); delhi(t); L(1, () => { const x = lerp(-1200, 0, ease(seg(u, 0, 0.7))); horse(x, FLOOR + 80, 1.0, t, { run: 0.4, rider: () => rider(HUM, pose('sit', t, { armR: -2.6, elbR: 0 }), t, 'grin') }); crowdRow(t, x - 1200, FLOOR + 260, 4, 440, 280, { cast: SOL, pose: () => 'walk', expr: () => 'determined', look: 0.6, noflip: true }); flag(x - 300, FLOOR + 100, 1.0, t); });
  screen(() => { g.globalAlpha = seg(lt, 0.1, 0.4); rr(W / 2 - 280, 240, 560, 210, 24); ol('#fff', 8); txt('1555', W / 2, 315, 90, '#2f7a6a', 0); txt('¡RECUPERA DELHI!', W / 2, 400, 48, OUT, 0); g.globalAlpha = 1; }); });
// P9 emperor again: loves books and stars
sh(9, 0, (t, u, lt) => { camPath([0, 150, 0.8], [0, 160, 0.95], u); durbar(t); L(1, () => { throne(0, FLOOR - 40, 0.9); person(0, FLOOR + 60, 560, HUMO, pose('carry', t), { expr: 'happy', look: 0, hold: holdBooks }, t); books(-450, FLOOR + 40, 2.0, 5); books(460, FLOOR + 40, 2.0, 4);
  for (let i = 0; i < 6; i++) { const ph = (t * 0.4 + i / 6) % 1; g.globalAlpha = Math.sin(Math.PI * ph); txt('✦', -500 + R(i) * 1000, -500 - ph * 300, 60, '#ffd23f', 0); } g.globalAlpha = 1; });
  popText('📚 LIBROS', 1480, lt, 0.4, '#fff', 90); popText('✨ ESTRELLAS', 1610, lt, dur(9) * 0.5, '#ffd23f', 90); });
// P10 his library: a stone tower with a very steep stair (camera cranes up the tower)
sh(10, 0, (t, u, lt) => { camPath([0, 200, 0.62], [0, -250, 0.7], u); delhi(t); L(1, () => { tower(0, FLOOR + 20, 1.0); person(-560, FLOOR + 140, 380, HUMO, pose('walk', t, { armL: 0.9, armR: -0.9, elbL: -1.2, elbR: 1.2 }), { expr: 'happy', look: 0.6, hold: holdBooks }, t); });
  caption2('SU BIBLIOTECA:', 'UNA TORRE DE PIEDRA 📚', lt); if (u > 0.5) popText('ESCALERA EMPINADA ⚠️', 1580, lt, dur(10) * 0.5, '#ff3b30', 80); });
// P11 January 1556: on the roof at dusk, watching the sky
sh(11, 0, (t, u, lt) => { camPath([0, -500, 0.95], [0, -560, 1.15], u); delhi(t, { night: true }); screen(() => venus(800, 620, t, 1.6)); L(1, () => { tower(0, FLOOR + 20, 1.0, 1); person(-40, FLOOR + 20 - 1330, 380, HUMO, pose('point', t, { armR: -2.3, elbR: 0 }), { expr: 'happy', look: 0.7, hold: (hR, hL) => astrolabe(hL) }, t); });
  screen(() => { g.globalAlpha = seg(lt, 0.1, 0.4); rr(W / 2 - 280, 240, 560, 210, 24); ol('#fff', 8); txt('ENE 1556', W / 2, 315, 84, '#c0392b', 0); txt('MIRA EL CIELO', W / 2, 400, 48, OUT, 0); g.globalAlpha = 1; }); });
// P12 coming down the stair with books, the call to prayer sounds from a minaret (seen through the window)
sh(12, 0, (t, u, lt) => { const i = Math.min(3, Math.floor(u * 4)); const [px, py] = onStep(1 + i); camPath([-250, -250, 0.95], [-100, -200, 1.05], u); stairRoom(t, { night: true }); L(0.6, () => { minaret(-420, -500, 0.5, '#6a5a7a'); if (u > 0.35) callWaves(-420, -810, t, 1.2); });
  L(1, () => person(px, py, 540, HUMO, pose(u < 0.4 ? 'walk' : 'stand', t, { armL: 0.9, armR: -0.9, elbL: -1.2, elbR: 1.2 }), { expr: u < 0.4 ? 'smile' : 'neutral', look: u < 0.4 ? 0.6 : -0.8, hold: holdBooks }, t));
  if (u > 0.35) popText('🕌 LLAMADO A LA ORACIÓN', 1560, lt, dur(12) * 0.35, '#fff', 66); });
// P13 he wants to kneel right there on the step
sh(13, 0, (t, u, lt) => { const [px, py] = onStep(4); camPath([px - 100, py - 200, 1.0], [px, py - 170, 1.15], u); stairRoom(t, { night: true }); const k = ease(seg(u, 0.1, 0.7));
  L(1, () => person(px, py, 540, HUMO, mixPose(pose('stand', t, { armL: 0.9, armR: -0.9, elbL: -1.2, elbR: 1.2 }), KNEEL, k), { expr: 'neutral', look: 0.2, hold: holdBooks }, t));
  caption2('QUIERE ARRODILLARSE…', 'EN EL ESCALÓN', lt); });
// P14 close-up: his foot catches in the long robe
sh(14, 0, (t, u, lt) => { const [px, py] = onStep(4); camPath([px + 20, py - 160, 1.4], [px + 40, py - 130, 1.7], u); stairRoom(t, { night: true }); const k = seg(u, 0.3, 0.6);
  L(1, () => { g.save(); g.translate(px, py); g.rotate(k * 0.35); g.translate(-px, -py); person(px, py, 540, HUMO, mixPose(KNEEL, { legL: -0.6, legR: 0.6, kneeL: 0.6, kneeR: 1.0, lean: 0.5, bob: -30, armL: 2.0, armR: -2.0, elbL: 0.2, elbR: -0.2 }, k), { expr: k > 0.3 ? 'shock' : 'neutral', look: 0.6, hold: k < 0.5 ? holdBooks : null }, t); g.restore(); if (k > 0.2) { circ(px + 30, py - 30, 40 + Math.sin(t * 20) * 4); g.strokeStyle = '#ff3b30'; g.lineWidth = 8; g.stroke(); } });
  shakeAt(t, t - lt + dur(14) * 0.45, 14); if (k > 0.2) popText('¡SE ATORA!', 1560, lt, dur(14) * 0.4, '#ff3b30', 120); });
// P15 the emperor tumbles down — we only see books, turban and dust flying down the steps
sh(15, 0, (t, u, lt) => { camPath([-100, 100, 0.75], [250, 300, 0.8], u); stairRoom(t, { night: true }); const k = seg(u, 0, 0.85);
  L(1, () => { const [ax, ay] = onStep(4), [bx, by] = onStep(10); for (let b = 0; b < 4; b++) { const kb = clamp(k * 1.1 - b * 0.06); oneBook(lerp(ax, bx, kb) + b * 40, lerp(ay, by, kb) - 60 - Math.abs(Math.sin(kb * 14 + b)) * 120, kb * (12 + b * 3), 1.3, ['#c0392b', '#2f6db5', '#e8b923', '#2f7a4a'][b]); }
    for (let s = 0; s < 4; s++) { const ks = seg(k, s * 0.22, s * 0.22 + 0.4); if (ks > 0 && ks < 1) { const [sx, sy] = onStep(5 + s * 2); puff(sx, sy - 20, 1.6, ks, '#e8d6b0'); } }
    turban(lerp(ax, bx + 150, k), lerp(ay, by, k) - 50 - Math.abs(Math.sin(k * 10)) * 90, 1.2, k * 14, '#f6e7b0'); });
  for (let s = 0; s < 4; s++) shakeAt(t, t - lt + dur(15) * (0.1 + s * 0.2), 22); screen(() => speedLines(t, 'v', 0.4, 'rgba(255,255,255,0.3)')); popText('¡RUEDA!', 1560, lt, 0.2, '#ffd23f', 130); }, 1);
// P16 three days later: candle goes out, turban on the pillow
sh(16, 0, (t, u, lt) => { camPath([0, 300, 0.85], [-200, 330, 1.1], u); const out = seg(u, 0.5, 0.6); bedroom(t, 1 - out); L(1, () => { if (u < 0.6) { inBed(t, 'closed'); person(560, FLOOR + 120, 500, DOC, pose('think', t), { expr: 'worried', look: -0.6 }, t, true); } else turban(-380, FLOOR - 340, 1.2, 0, '#f6e7b0'); });
  screen(() => { g.globalAlpha = seg(lt, 0.1, 0.4); rr(W / 2 - 260, 250, 520, 150, 24); ol('#fff', 7); txt('3 DÍAS', W / 2, 325, 80, OUT, 0); g.globalAlpha = 1; if (out > 0) { g.fillStyle = `rgba(5,5,15,${0.45 * out})`; g.fillRect(0, 0, W, H); } }); });
// P17 recap: survived armies, rivers and exile (three panels tick in)
sh(17, 0, (t, u, lt) => { camTo(0, 300, 0.8); battle(t); screen(() => { g.fillStyle = 'rgba(20,15,30,0.55)'; g.fillRect(0, 0, W, H); ['⚔️ EJÉRCITOS', '🌊 RÍOS', '🏜️ 15 AÑOS DE EXILIO'].forEach((s, i) => { const k = back(seg(u, i * 0.25, i * 0.25 + 0.15)); if (k <= 0) return; g.save(); g.translate(W / 2, 640 + i * 260); g.scale(k, k); rr(-430, -90, 860, 180, 30); ol('#fff', 7); txt(s, -30, 0, 58, OUT, 0); txt('✔', 360, 0, 80, '#2fa84f', 0); g.restore(); }); txt('SOBREVIVIÓ A…', W / 2, 360, 84, '#ffd23f', 14); }); });
// P18 and the winner: his own library stair (turban at the bottom, books scattered)
sh(18, 0, (t, u, lt) => { camPath([350, 400, 0.75], [450, 450, 0.88], u); stairRoom(t); L(1, () => { const [bx, by] = onStep(10); turban(bx + 160, by - 40, 1.2, 0.3, '#f6e7b0'); oneBook(bx - 40, by - 20, 0.2, 1.2); oneBook(bx + 300, by + 70, -0.4, 1.2, '#2f6db5'); oneBook(bx - 250, by - 110, 0.9, 1.2, '#e8b923'); });
  popText('GANÓ LA ESCALERA', 1520, lt, 0.3, '#ffd23f', 96); popText('DE SU BIBLIOTECA', 1640, lt, dur(18) * 0.4, '#fff', 80); });
// P19 question: looking down the steep stair from the top step, arms full of books (POV)
sh(19, 0, (t, u, lt) => { camPath([-300, -250, 0.95], [-150, -50, 1.1], u, easeIn); stairRoom(t); L(1, () => { const [px, py] = onStep(1); person(px, py, 540, HUMO, pose('stand', t, { armL: 0.9, armR: -0.9, elbL: -1.2, elbR: 1.2 }), { expr: 'worried', look: 0.6, hold: holdBooks }, t); });
  popText('¿LA BAJARÍAS', 1440, lt, 0.3, '#ffd23f', 96); popText('CON LOS BRAZOS LLENOS?', 1570, lt, 0.5, '#ffd23f', 76); });

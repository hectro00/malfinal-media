// Harold Holt — Cheviot Beach, 17 Dec 1967 (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const HOLT = { skin: '#f0c39b', hair: '#a8a8a8', hairStyle: 'side', jacket: '#2f3a55', shirt: '#f4f4f4', tie: '#7a2b2b', pants: '#2f3a55', shoes: '#1b1b1b', seed: 1 };
const HOLTB = { skin: '#f0c39b', hair: '#a8a8a8', hairStyle: 'side', shirt: '#f2f2ee', jacket: '#7fb3d5', pants: '#d9c79c', shoes: '#6a4a2a', seed: 1 };
const MARJ = { skin: '#f5d2b3', hair: '#7a5a3a', hairStyle: 'bun', dress: true, coat: '#e07a5f', pants: '#c0604a', shoes: '#5a2a1a', seed: 2 };
const ALAN = { skin: '#e8b98f', hair: '#3a2a1a', hairStyle: 'side', jacket: '#f2b632', shirt: '#fff', pants: '#3a3f47', shoes: '#222', seed: 3 };
const GIRL = { skin: '#e0a97f', hair: '#2b1d14', hairStyle: 'bun', dress: true, coat: '#6ab0a0', pants: '#4a8a7a', shoes: '#333', seed: 4 };
const VIP1 = { skin: '#f2c9a0', hair: '#777', hairStyle: 'side', jacket: '#222', shirt: '#fff', tie: '#222', pants: '#222', shoes: '#111', seed: 5 };
const VIP2 = { skin: '#f5d2b3', hair: '#5a3b22', hairStyle: 'side', jacket: '#1f2a44', shirt: '#fff', tie: '#333', pants: '#1f2a44', shoes: '#111', seed: 6 };
const MOURN = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3'][i % 4], hair: ['#2b1d14', '#5a3b22', '#999', '#141414'][i % 4], hairStyle: ['side', 'bun', 'bald', 'curly'][i % 4],
  hat: i % 3 === 0 ? 'bowler' : null, coat: ['#26262e', '#2e2a36', '#1e2430', '#33303a'][i % 4], pants: '#1d1d22', shoes: '#111', seed: 60 + i }));
const VOL = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#b97f58', '#e8b98f'][i], hair: ['#2b1d14', '#c9a24a', '#141414', '#7a5a3a', '#141414', '#5a3b22'][i],
  hairStyle: ['side', 'curly', 'bald', 'side', 'curly', 'bun'][i], hat: i % 2 ? 'cap' : null, hatColor: '#e67e22', jacket: ['#e74c3c', '#f39c12', '#e74c3c', '#f39c12', '#e74c3c', '#f39c12'][i], shirt: '#fff', pants: '#2d3a55', shoes: '#222', seed: 80 + i }));
const KIDS = [0, 1, 2, 3].map((i) => ({ skin: ['#f2c9a0', '#c98e62', '#f5d2b3', '#8a5a3c'][i], hair: ['#c9a24a', '#141414', '#7a5a3a', '#141414'][i], hairStyle: ['side', 'curly', 'bun', 'side'][i], shirt: ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6'][i], jacket: ['#e74c3c', '#3498db', '#f1c40f', '#9b59b6'][i], pants: '#2d5aa0', shoes: '#eee', seed: 90 + i }));
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #55', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function sea(y, t, col = '#2f7fb0', amp = 16, sp = 2.2) { g.fillStyle = col; g.beginPath(); g.moveTo(-5000, 5000); for (let x = -5000; x <= 5000; x += 60) g.lineTo(x, y + Math.sin(x * 0.006 + t * sp) * amp + Math.sin(x * 0.013 - t * sp * 0.8) * amp * 0.5); g.lineTo(5000, 5000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 6; for (let i = 0; i < 34; i++) { const xx = ((R(i) * 8000 + t * 60) % 8000) - 4000, yy = y + 60 + R(i + 4) * 1200; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 80 + R(i + 1) * 60, yy); g.stroke(); } }
// breaking waves rolling toward the shore (toward +y); between yTop and yBot
function breakers(t, yTop, yBot, n = 4, big = 1) { for (let k = 0; k < n; k++) { const ph = (t * 0.22 + k / n) % 1, y = lerp(yTop, yBot, ph), hh = (40 + 70 * Math.sin(ph * Math.PI)) * big;
  g.fillStyle = '#4a9cc8'; g.beginPath(); g.moveTo(-5000, y + 40); for (let x = -5000; x <= 5000; x += 80) g.lineTo(x, y - hh * (0.6 + 0.4 * Math.sin(x * 0.004 + k))); g.lineTo(5000, y + 40); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 4; g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.9)'; for (let x = -3000; x <= 3000; x += 70) { circ(x + Math.sin(k + x) * 20, y - hh * (0.6 + 0.4 * Math.sin(x * 0.004 + k)) + 6, 16 + R(x + k) * 18 * big); g.fill(); } } }
function swimmer(x, y, s, t, o = {}) { // head + stroking arms at water level y
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const side of [-1, 1]) { const a = t * 4.2 + (side > 0 ? Math.PI : 0), hx = side * 60 + Math.cos(a) * 70 * side, hy = 10 - Math.sin(a) * 90; if (hy < 15 && !o.still) { line([[side * 34, 18], [hx, hy]], 22, OUT); line([[side * 34, 18], [hx, hy]], 13, HOLTB.skin); } }
  if (o.still) { line([[-34, 20], [-90, -40 - Math.sin(t * 6) * 20]], 22, OUT); line([[-34, 20], [-90, -40 - Math.sin(t * 6) * 20]], 13, HOLTB.skin); }
  circ(0, -30, 56); ol(HOLTB.skin, 7); g.save(); circ(0, -30, 56); g.clip(); ell(-6, -82, 66, 34); ol(HOLTB.hair, 0); g.restore(); circ(0, -30, 56); ol(null, 7);
  circ(-18, -30, 7); ol(OUT, 0); circ(18, -30, 7); ol(OUT, 0); if (o.scared) { ell(0, -4, 12, 16); ol('#5a1e1e', 4); } else line([[-14, -6], [14, -6]], 5);
  g.restore(); g.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + t; circ(x + Math.cos(a) * 80 * s, y + 10 * s + Math.sin(a) * 14 * s, (10 + 6 * Math.sin(t * 8 + i)) * s); g.fill(); } }
function boil(t, x, y, r, a = 1) { for (let i = 0; i < 26; i++) { const ph = (t * 1.6 + R(i)) % 1, ang = R(i + 3) * 6.28, rr2 = r * Math.sqrt(R(i + 5)); g.globalAlpha = a * (1 - ph); circ(x + Math.cos(ang) * rr2, y + Math.sin(ang) * rr2 * 0.35, 10 + ph * 34); ol('#f4fbff', 3); } g.globalAlpha = 1;
  g.strokeStyle = `rgba(255,255,255,${0.7 * a})`; g.lineWidth = 8; for (let k = 0; k < 3; k++) { g.beginPath(); g.ellipse(x, y, r * (0.4 + k * 0.3), r * 0.12 * (1 + k), 0, t * 3 + k, t * 3 + k + 4); g.stroke(); } }
function cliffs(y, col = '#b89a6e') { g.fillStyle = col; g.beginPath(); g.moveTo(-4000, y + 200); for (let x = -4000; x <= -600; x += 160) g.lineTo(x, y - 160 - R(x) * 220); g.lineTo(-400, y + 60); g.lineTo(-4000, y + 200); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke();
  g.fillStyle = '#6f8f4a'; g.beginPath(); g.moveTo(-4000, y - 300); for (let x = -4000; x <= -600; x += 160) g.lineTo(x, y - 170 - R(x) * 220); g.lineTo(-4000, y - 170); g.fill(); }
function beachSet(t, o = {}) { const big = o.big ?? 1.2; sky('#6fb6e6', '#f6e6c4'); L(0.05, () => { circ(380, -620, 110); ol('#ffe38a', 0); }); L(0.1, () => clouds(t, -900, 4)); L(0.15, () => birds(t, -1400, -500, 4, 0.8, 60));
  L(0.3, () => { sea(-60, t, '#2f7fb0', 10); cliffs(-60); }); L(0.6, () => { sea(160, t, '#3a8cc0', 20); breakers(t, 200, 520, 4, big); });
  L(1, () => { g.fillStyle = '#ecd39c'; g.beginPath(); g.moveTo(-4000, 640); for (let x = -4000; x <= 4000; x += 100) g.lineTo(x, 610 + Math.sin(x * 0.01) * 14); g.lineTo(4000, 4000); g.lineTo(-4000, 4000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.8)'; for (let x = -3000; x <= 3000; x += 60) { circ(x, 620 + Math.sin(x * 0.01) * 14 + Math.sin(t * 2 + x) * 6, 12); g.fill(); }
    g.fillStyle = '#d8bd84'; for (let i = 0; i < 30; i++) { ell(-2400 + R(i) * 4800, 760 + R(i + 1) * 900, 40 + R(i + 2) * 60, 8); g.fill(); } }); }
function openSea(t, o = {}) { sky(o.dark ? '#5a6f80' : '#6fb6e6', o.dark ? '#c9b49a' : '#e8f0f2'); L(0.1, () => clouds(t, -900, 5)); L(0.3, () => cliffs(-260, '#a8916a')); L(0.5, () => sea(-200, t, '#2a72a0', 14));
  L(1, () => { sea(200, t, '#3a8cc0', 34, 2.6); breakers(t, 260, 1200, 3, 1.4); }); }
function parliament(t) { sky('#8fc4e8', '#f4ecd8'); L(0.1, () => clouds(t, -900, 4)); L(0.4, () => { for (let i = 0; i < 9; i++) tree(-1600 + i * 400, 520, 0.9, i + 2, t); });
  L(1, () => { ground(560, '#9fc27e', '#8db06b'); rr(-760, 120, 1520, 400, 6); ol('#f3efe4', 7); rr(-260, -20, 520, 160, 6); ol('#ebe5d6', 7);
    for (let i = 0; i < 12; i++) { rr(-700 + i * 122, 200, 50, 300, 4); ol('#e0d8c4', 4); } for (let i = 0; i < 5; i++) { rr(-200 + i * 90, 30, 40, 100, 4); ol('#9ab0c8', 4); }
    for (let k = 0; k < 3; k++) { rr(-420 - k * 40, 500 + k * 22, 840 + k * 80, 24, 2); ol('#d8d0bc', 4); }
    line([[0, -20], [0, -360]], 8, '#666'); const w = Math.sin(t * 3) * 10; poly([[0, -360], [180, -350 + w], [180, -250 + w], [0, -260]]); ol('#1f3d8a', 5); txt('★', 120, -300 + w, 40, '#fff', 0); }); }
function underwater(t) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#5fc0e0'); gr.addColorStop(1, '#0e4a72'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  L(0.3, () => { g.globalAlpha = 0.18; for (let i = 0; i < 6; i++) { const x = -900 + i * 360 + Math.sin(t * 0.6 + i) * 60; poly([[x, -1200], [x + 120, -1200], [x + 380, 1400], [x + 180, 1400]]); g.fillStyle = '#fff'; g.fill(); } g.globalAlpha = 1; });
  L(0.6, () => { for (let i = 0; i < 14; i++) { const x = -1400 + i * 210; g.strokeStyle = '#2f8a5a'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, 1300); for (let k = 1; k < 6; k++) g.lineTo(x + Math.sin(t * 1.5 + k + i) * 30, 1300 - k * 90); g.stroke(); }
    for (let i = 0; i < 9; i++) { ell(-1400 + i * 340, 1340, 220, 70); ol('#c8b080', 5); } });
  L(0.8, () => { for (let i = 0; i < 7; i++) fish(((R(i) * 3000 - t * (90 + R(i + 1) * 80)) % 3000 + 3000) % 3000 - 1500, -600 + R(i + 2) * 1600, 0.8 + R(i + 3) * 0.6, t, ['#f39c12', '#f1c40f', '#e74c3c', '#9b59b6'][i % 4]); });
  screen(() => { for (let i = 0; i < 30; i++) { const ph = (t * 0.3 + R(i)) % 1; g.globalAlpha = 0.6; circ(R(i + 9) * W + Math.sin(t * 3 + i) * 10, H - ph * H, 6 + R(i) * 8); ol(null, 3); g.strokeStyle = '#e8fbff'; g.stroke(); } g.globalAlpha = 1; }); }
function fish(x, y, s, t, col) { g.save(); g.translate(x, y); g.scale(-s, s); ell(0, 0, 60, 30); ol(col, 5); const w = Math.sin(t * 10 + x) * 12; poly([[50, 0], [95, -28 + w], [95, 28 + w]]); ol(col, 5); circ(-30, -6, 6); ol(OUT, 0); g.restore(); }
function diver(x, y, s, t) { g.save(); g.translate(x, y); g.rotate(-1.35); person(0, 0, 420 * s, HOLTB, pose('walk', t * 0.7, { armR: -2.8, armL: 0.3, elbR: 0 }), { expr: 'determined', shadow: false, look: 0 }, t); g.restore();
  // mask + snorkel + spear
  g.save(); g.translate(x, y); g.rotate(-1.35); g.scale(s * 1.4, s * 1.4); g.restore(); }
function heli(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 150, 80); ol('#e8eef2', 7); ell(60, -10, 60, 44); ol('#9fd3ef', 5); rr(-320, -14, 200, 28, 10); ol('#e8eef2', 6); rr(-340, -60, 30, 90, 8); ol('#d33', 5);
  line([[-60, 80], [-80, 120]], 6); line([[60, 80], [80, 120]], 6); line([[-140, 120], [140, 120]], 8); line([[0, -80], [0, -110]], 10); const k = Math.sin(t * 40); line([[-260 * k, -112], [260 * k, -112]], 12); g.restore(); }
function boat(x, y, s, t, col = '#d33', seed = 0) { g.save(); g.translate(x, y + Math.sin(t * 2 + seed) * 10); g.rotate(Math.sin(t * 1.6 + seed) * 0.05); g.scale(s, s); poly([[-220, -40], [220, -40], [170, 50], [-180, 50]]); ol(col, 7); rr(-60, -130, 140, 90, 10); ol('#f4f4f4', 6); rr(-40, -110, 40, 36, 4); ol('#9fd3ef', 4); line([[40, -130], [40, -220]], 6); g.restore(); }
function church(t) { sky('#b8c8d8', '#eef0f2'); L(0.1, () => clouds(t, -900, 4, 1)); L(1, () => { ground(620, '#8f9a8a', '#7f8a7a');
  rr(-480, -300, 960, 920, 8); ol('#cfc2a8', 7); poly([[-480, -300], [0, -620], [480, -300]]); ol('#bfb298', 7); rr(-90, -1000, 180, 420, 6); ol('#cfc2a8', 7); poly([[-110, -1000], [0, -1260], [110, -1000]]); ol('#8a7a64', 7); line([[0, -1260], [0, -1340]], 8); line([[-30, -1310], [30, -1310]], 8);
  g.beginPath(); g.moveTo(-130, 620); g.lineTo(-130, 280); g.arc(0, 280, 130, Math.PI, 0); g.lineTo(130, 620); g.closePath(); ol('#5a3a26', 7); circ(0, 0, 120); ol('#7aa0c8', 7); for (let k = 0; k < 6; k++) line([[0, 0], [Math.cos(k * 1.05) * 120, Math.sin(k * 1.05) * 120]], 4); }); }
function newspaper(t, k) { screen(() => { g.save(); g.translate(W / 2, H / 2 - 40); g.rotate((1 - k) * 6 - 0.05); g.scale(0.2 + k * 0.8, 0.2 + k * 0.8); rr(-440, -600, 880, 1200, 6); ol('#f3efe2', 8); txt('THE DAILY', 0, -510, 64, OUT, 0); line([[-390, -450], [390, -450]], 6);
  txt('¿DÓNDE ESTÁ', 0, -360, 92, '#c0392b', 0); txt('EL PREMIER?', 0, -250, 92, '#c0392b', 0); rr(-380, -170, 760, 480, 6); ol('#bfd8e8', 5);
  g.save(); rr(-380, -170, 760, 480, 6); g.clip(); g.fillStyle = '#3a8cc0'; g.fillRect(-380, 40, 760, 300); g.fillStyle = '#4a4f5a'; ell(60, 120, 260, 60); g.fill(); rr(0, 20, 90, 60, 10); g.fill(); line([[50, 20], [50, -60], [90, -60]], 12, '#4a4f5a'); g.restore();
  txt('?', 300, -100, 120, '#c0392b', 8); for (let k2 = 0; k2 < 5; k2++) line([[-380, 380 + k2 * 36], [380, 380 + k2 * 36]], 8, '#bdb6a3'); g.restore(); }); }
function poolSet(t, o = {}) { sky('#7fc8ef', '#eef7fb'); L(0.1, () => clouds(t, -900, 4)); L(0.5, () => { rr(-1400, -420, 2800, 520, 6); ol('#e8e2d2', 7); for (let i = 0; i < 12; i++) { rr(-1300 + i * 220, -300, 140, 120, 6); ol('#9fd3ef', 5); }
    rr(-560, -620, 1120, 190, 14); ol('#1f4f8a', 7); txt('HAROLD HOLT', 0, -560, 84, '#fff', 0); txt('SWIMMING CENTRE', 0, -480, 52, '#ffd23f', 0); });
  L(1, () => { g.fillStyle = '#f4f1ea'; g.fillRect(-4000, 100, 8000, 4000); line([[-4000, 100], [4000, 100]], 6); rr(-1500, 260, 3000, 1100, 10); ol('#4ab8e0', 8);
    g.save(); rr(-1500, 260, 3000, 1100, 10); g.clip(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 6; for (let i = 0; i < 30; i++) { const y = 300 + R(i) * 1000, x = ((R(i + 1) * 3000 + t * 40) % 3000) - 1500; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 50, y - 10, x + 100, y); g.stroke(); }
    for (let k = 1; k < 4; k++) { const y = 260 + k * 275; for (let x = -1500; x < 1500; x += 50) { circ(x, y, 14); ol(k % 2 ? '#e74c3c' : '#f4f4f4', 3); } } g.restore(); }); }
function stamp(x, y, s1, k, rot = -0.2) { if (k <= 0) return; const sc = lerp(2.4, 1, easeOut(k)); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 2); rr(-330, -70, 660, 140, 12); g.strokeStyle = '#c0392b'; g.lineWidth = 12; g.stroke(); txt(s1, 0, 0, 64, '#c0392b', 0); g.restore(); g.globalAlpha = 1; }
// ---------- shot table ----------
// P0 hook: PM at the podium (flashes) -> the empty sea
sh(0, 0, (t, u, lt) => { camPath([0, 220, 1.2], [0, 160, 1.4], u); parliament(t); L(1, () => { rr(-140, 400, 280, 200, 10); ol('#6a4022', 7); for (let k = 0; k < 3; k++) line([[-60 + k * 60, 400], [-80 + k * 80, 330]], 6); person(0, 600, 560, HOLT, pose('proud', t), { expr: 'smile', talk: true }, t); rr(-140, 400, 280, 200, 10); ol('#6a4022', 7); txt('★', 0, 500, 60, '#ffd23f', 6);
  crowdRow(t, -500, 900, 4, 380, 330, { cast: VOL.map((v) => Object.assign({}, v, { hat: null })), look: 0, noflip: true, pose: () => 'clap' }); });
  screen(() => { for (let i = 0; i < 3; i++) { const ph = (lt * 2.2 + i * 0.33) % 1; if (ph < 0.1) { g.globalAlpha = 1 - ph * 10; circ(R(i + Math.floor(lt * 2.2)) * W, 900 + R(i * 5 + Math.floor(lt * 2.2)) * 700, 200); ol('#fff', 0); g.globalAlpha = 1; } } }); tag(seg(lt, 0, 0.3)); });
sh(0, 0.55, (t, u, lt) => { camPath([0, 260, 1.1], [0, 300, 1.35], u); openSea(t); L(1, () => { const k = clamp(1 - lt * 2.5); if (k > 0) swimmer(0, 230, 1, t, { scared: true }); boil(t, 0, 240, 160, 1 - seg(lt, 0.4, 1.4)); }); popText('¿?', 700, lt, 0.5, '#ffd23f', 160); tag(); }, 1);
// P1 Canberra 1967: Parliament, Holt walks in and waves
sh(1, 0, (t, u, lt) => { camPath([-200, 240, 0.95], [0, 260, 1.1], u); parliament(t); L(1, () => { person(lerp(-500, 60, ease(seg(u, 0, 0.7))), 640, 520, HOLT, u < 0.7 ? pose('walk', t) : pose('point', t, { armR: -2.6, elbR: -0.2 }), { expr: 'smile', look: 0.5 }, t); });
  screen(() => { g.globalAlpha = seg(lt, 0.2, 0.5); txt('AUSTRALIA · 1967', W / 2, 330, 88, '#fff', 14); txt('PRIMER MINISTRO', W / 2, 440, 60, '#ffd23f', 12); g.globalAlpha = 1; }); });
// P2 loves the sea: underwater with mask and spear
sh(2, 0, (t, u, lt) => { const x = lerp(-700, -350, u), y = 150 + Math.sin(t * 1.4) * 30; camTo(x + 350, 0, 1.0, Math.sin(t * 0.7) * 0.03); underwater(t); L(1, () => { g.save(); g.translate(x, y); g.rotate(1.35); person(0, 0, 640, HOLTB, pose('walk', t * 0.8, { armR: -2.9, armL: -2.6, elbR: 0, elbL: 0 }), { expr: 'determined', shadow: false }, t); g.restore();
  const hx = x + 0.97 * 640 * 0.83, hy = y - 0.22 * 640 * 0.83; g.save(); g.translate(hx, hy); g.rotate(1.35); rr(-60, -40, 120, 56, 22); ol('rgba(170,225,245,0.85)', 7); line([[-60, -10], [-120, -150]], 14, '#ffd23f'); g.restore();
  line([[hx + 120, hy + 30], [hx + 420, hy + 10]], 10, '#555'); poly([[hx + 420, hy - 8], [hx + 480, hy + 8], [hx + 420, hy + 26]]); ol('#999', 4); }); });
// P3 17 Dec, summer Sunday: arrives at the beach with friends
sh(3, 0, (t, u, lt) => { camPath([-200, 300, 0.95], [0, 340, 1.0], u); beachSet(t, { big: 0.8 }); L(1, () => { const k = ease(seg(u, 0, 0.8)), w = k < 1 ? 'walk' : 'stand';
  person(lerp(-600, 300, k), 1020, 520, HOLTB, pose(w, t), { expr: 'happy', look: 0.6 }, t); person(lerp(-850, 60, k), 1030, 470, MARJ, pose(w, t + 0.3), { expr: 'smile', look: 0.6 }, t); person(lerp(-1100, -180, k), 1040, 500, ALAN, pose(w, t + 0.6), { expr: 'talk', talk: true, look: 0.6 }, t); person(lerp(-1350, -400, k), 1050, 440, GIRL, pose(w, t + 0.9), { expr: 'smile', look: 0.6 }, t); });
  screen(() => { const a = seg(lt, 0.2, 0.5); g.globalAlpha = a; rr(W / 2 - 300, 240, 600, 200, 24); ol('#fff', 8); txt('17 DIC', W / 2, 310, 90, '#c0392b', 0); txt('1967 · DOMINGO', W / 2, 395, 46, OUT, 0); g.globalAlpha = 1; }); });
// P4 Cheviot: warning sign, rip current arrows
sh(4, 0, (t, u, lt) => { camPath([0, 200, 1.0], [100, 120, 1.1], u); beachSet(t); L(1, () => { g.translate(200, 0); line([[-240, 1000], [-240, 560]], 14, '#6a4022'); rr(-470, 330, 460, 260, 16); ol('#ffd23f', 8); txt('⚠', -240, 400, 90, OUT, 0); txt('CORRIENTES', -240, 500, 46, OUT, 0); txt('CHEVIOT BEACH', -240, 640, 40, '#fff', 8);
  const k = seg(u, 0.2, 0.9); g.setLineDash([30, 20]); g.lineDashOffset = t * 80; for (let i = 0; i < 3; i++) { g.strokeStyle = '#e74c3c'; g.lineWidth = 16; g.beginPath(); const x0 = -50 + i * 170; g.moveTo(x0, 560); g.quadraticCurveTo(x0 + 80, 380, x0 - 20 + 120 * k, 560 - 520 * k); g.stroke(); } g.setLineDash([]); }); });
// P5 huge waves; friends stay on the sand
sh(5, 0, (t, u, lt) => { camPath([0, 120, 1.05], [0, 200, 0.95], u); beachSet(t, { big: 2.0 }); shakeAt(t, t - lt + 0.3, 12); L(1, () => { person(-380, 1040, 480, MARJ, pose('cover', t), { expr: 'scared', look: 0.7 }, t); person(-100, 1050, 500, ALAN, pose('no', t), { expr: 'worried', look: 0.7 }, t); person(200, 1060, 440, GIRL, pose('shock', t), { expr: 'scared', look: 0 }, t, true); });
  screen(() => { const ph = (lt * 0.8) % 1; g.globalAlpha = 0.5 * Math.sin(ph * Math.PI); g.fillStyle = '#fff'; g.fillRect(0, 0, W, 900 * ph); g.globalAlpha = 1; }); });
// P6 "I know this beach like the palm of my hand"
sh(6, 0, (t, u, lt) => { camPath([-60, 380, 1.2], [-40, 380, 1.35], u); beachSet(t); L(1, () => { person(-200, 1040, 600, HOLTB, u < 0.5 ? pose('proud', t) : pose('point', t, { armR: -1.0, elbR: -1.6 }), { expr: 'smug', talk: true, look: -0.5 }, t, true); person(260, 1050, 520, MARJ, pose('plead', t), { expr: 'worried', look: 0.8 }, t); });
  screen(() => { if (u > 0.45) { const k = back(seg(u, 0.45, 0.6)); g.save(); g.translate(W / 2 - 220, 640); g.scale(k, k); rr(-150, -100, 300, 200, 30); ol('#fff', 7); txt('✋', 0, 0, 120, '#f0c39b', 0); g.restore(); } }); });
// P7 swims out; shore shrinks (follow cam)
sh(7, 0, (t, u, lt) => { const y = lerp(560, 120, u); camTo(0, y + 60, lerp(1.3, 0.9, u)); handheld(t, 8); beachSet(t); L(0.6, () => swimmer(0, y, 0.55, t)); L(1, () => { person(-280, 1050, 460, MARJ, pose('stand', t), { expr: 'worried', look: 0.6 }, t); person(280, 1060, 480, ALAN, pose('stand', t), { expr: 'worried', look: -0.6 }, t, true); }); });
// P8 water starts to boil around him
sh(8, 0, (t, u, lt) => { camPath([0, 300, 1.2], [0, 280, 1.6], u); handheld(t, 12); openSea(t); L(1, () => { boil(t, 0, 260, 380, seg(u, 0.1, 0.5)); swimmer(Math.sin(t * 2) * 30 * u, 240, 1, t, { scared: u > 0.4, still: u > 0.6 }); }); });
// P9 climax: friends watching -> sea is empty
sh(9, 0, (t, u, lt) => { camPath([0, 340, 1.1], [0, 360, 1.2], u); beachSet(t, { big: 1.6 }); L(0.6, () => swimmer(120, 250, 0.4, t, { still: true })); L(1, () => { person(-330, 1060, 520, ALAN, pose('point', t, { armR: -2.1 }), { expr: 'worried', look: 0.5 }, t); person(80, 1060, 470, MARJ, pose('stand', t), { expr: 'worried', look: 0.6 }, t); }); });
sh(9, 0.5, (t, u, lt) => { camPath([0, 340, 1.2], [0, 340, 1.05], u); beachSet(t, { big: 1.6 }); L(1, () => { person(-330, 1060, 520, ALAN, pose('shock', t), { expr: 'shock', look: 0.5 }, t); person(80, 1060, 470, MARJ, pose('cover', t), { expr: 'shock', look: 0.6 }, t); });
  screen(() => { g.fillStyle = `rgba(10,20,40,${0.25 * seg(lt, 0, 1)})`; g.fillRect(0, 0, W, H); }); shakeAt(t, t - lt + 0.05, 20); }, 1);
// P10 massive search: helicopters + boats
sh(10, 0, (t, u, lt) => { camPath([-200, 200, 0.9], [200, 160, 1.0], u); openSea(t, { dark: false }); L(0.7, () => { heli(-300 + lt * 120, -300, 0.9, t); heli(500 - lt * 80, -600, 0.6, t); boat(-200, 280, 1, t, '#d33', 1); boat(500, 420, 0.8, t, '#f39c12', 2); boat(-700, 520, 0.9, t, '#2f6db5', 3); });
  screen(() => { g.globalAlpha = seg(lt, 0.2, 0.5); txt('BÚSQUEDA', W / 2, 330, 100, '#ffd23f', 14); g.globalAlpha = 1; }); });
// P11 divers, planes, volunteers line on the beach
sh(11, 0, (t, u, lt) => { camPath([0, 400, 0.85], [0, 420, 0.95], u); beachSet(t); L(0.4, () => { g.save(); g.translate(-1200 + lt * 500, -500); g.scale(0.8, 0.8); ell(0, 0, 200, 40); ol('#e8eef2', 6); poly([[-40, 0], [40, 0], [10, -150], [-10, -150]]); ol('#cfd6de', 5); poly([[-40, 0], [40, 0], [10, 150], [-10, 150]]); ol('#cfd6de', 5); g.restore(); heli(600, -300, 0.5, t); });
  L(0.6, () => { for (let i = 0; i < 3; i++) { const ph = (lt * 0.7 + i * 0.33) % 1; g.globalAlpha = 1 - ph; circ(-300 + i * 300, 300, 30 + ph * 90); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); g.globalAlpha = 1; } });
  L(1, () => { for (let i = 0; i < 6; i++) person(-900 + i * 360 + lt * 40, 1100 + (i % 2) * 40, 440, VOL[i], pose('walk', t + i * 0.3), { expr: 'determined', look: 0.3 }, t); }); });
// P12 days pass; body never found (calendar flips over empty beach at dusk)
sh(12, 0, (t, u, lt) => { camPath([0, 300, 1.0], [0, 260, 1.15], u); fx({ sepia: 0.4 }); beachSet(t, { big: 0.8 }); screen(() => { g.fillStyle = 'rgba(60,30,60,0.35)'; g.fillRect(0, 0, W, H); const d = 17 + Math.min(7, Math.floor(lt * 2.4)), fl = (lt * 2.4) % 1;
  g.save(); g.translate(W / 2, 640); rr(-200, -220, 400, 440, 24); ol('#fff', 8); rr(-200, -220, 400, 110, 24); ol('#c0392b', 8); txt('DIC', 0, -165, 56, '#fff', 0); txt(String(d), 0, 50, 180, OUT, 0); if (d < 24) { g.globalAlpha = 1 - fl; g.save(); g.rotate(-fl * 0.8); g.translate(fl * 300, -fl * 200); rr(-190, -100, 380, 300, 12); ol('#f4f4f4', 6); g.restore(); g.globalAlpha = 1; } g.restore();
  if (u > 0.55) { const k = back(seg(u, 0.55, 0.7)); g.save(); g.translate(W / 2, 1180); g.scale(k, k); txt('SIN RASTRO', 0, 0, 96, '#fff', 14); g.restore(); } }); });
// P13 the funeral: US president + Prince arrive among mourners
sh(13, 0, (t, u, lt) => { camPath([0, 300, 0.9], [0, 360, 1.0], u); church(t); L(1, () => { crowdRow(t, -900, 820, 7, 360, 280, { cast: MOURN, expr: () => 'sad', talk: false, look: 0 }); const k = ease(seg(u, 0, 0.55));
  const x1 = lerp(900, -180, k), x2 = lerp(1200, 200, k); person(x1, 1120, 540, VIP1, k < 1 ? pose('walk', t) : pose('stand', t), { expr: 'sad', look: -0.4 }, t, true); person(x2, 1130, 520, VIP2, k < 1 ? pose('walk', t + 0.4) : pose('stand', t), { expr: 'sad', look: -0.4 }, t, true);
  if (u > 0.5) { g.globalAlpha = seg(u, 0.5, 0.65); rr(x1 - 190, 470, 380, 66, 14); ol('rgba(20,15,30,0.85)', 4); txt('PRESIDENTE EE. UU.', x1, 503, 32, '#fff', 0); rr(x2 - 170, 560, 340, 66, 14); ol('rgba(20,15,30,0.85)', 4); txt('PRÍNCIPE CARLOS', x2, 593, 32, '#ffd23f', 0); g.globalAlpha = 1; } }); });
// P14 rumours: newspaper with a submarine
sh(14, 0, (t, u, lt) => { camTo(0, 0, 1); g.fillStyle = '#1d1b22'; g.fillRect(0, 0, W, H); newspaper(t, back(seg(lt, 0, 0.5))); screen(() => { const ph = (lt * 1.5) % 1; for (let i = 0; i < 3; i++) { g.globalAlpha = 0.8; txt('?', 120 + i * 420 + Math.sin(t * 3 + i) * 20, 1650 - ((ph + i * 0.3) % 1) * 200, 90, '#ffd23f', 10); } g.globalAlpha = 1; }); });
// P15 decades later: inquest confirms drowning (stamp)
sh(15, 0, (t, u, lt) => { camPath([0, 0, 1.0], [0, 0, 1.1], u); g.fillStyle = '#6a5040'; g.fillRect(0, 0, W, H); L(1, () => { rr(-420, -620, 840, 1100, 10); ol('#f6f1e3', 8); txt('INVESTIGACIÓN', 0, -520, 60, OUT, 0); txt('2005', 0, -430, 56, '#c0392b', 0); for (let k = 0; k < 9; k++) line([[-340, -320 + k * 60], [340 - R(k) * 160, -320 + k * 60]], 10, '#c8c0aa');
  stamp(0, 320, 'SE AHOGÓ', seg(u, 0.35, 0.5)); }); shakeAt(t, t - lt + dur(15) * 0.42, 22); });
// P16 "the most absurd part came later" (spinning reveal)
sh(16, 0, (t, u, lt) => { camPath([0, 300, 1.4], [0, 300, 1.1], u); fx({ sepia: 0.3 }); beachSet(t, { big: 0.6 }); screen(() => { g.fillStyle = 'rgba(20,15,30,0.55)'; g.fillRect(0, 0, W, H); const k = back(seg(lt, 0, 0.5)); g.save(); g.translate(W / 2, 880); g.rotate((1 - k) * 2); g.scale(k, k); txt('LO MÁS', 0, -70, 110, '#fff', 16); txt('ABSURDO…', 0, 60, 110, '#ffd23f', 16); g.restore(); }); });
// P17 in Melbourne a public pool carries his name
sh(17, 0, (t, u, lt) => { camPath([0, -150, 0.8], [0, 0, 0.95], u); poolSet(t); L(1, () => { for (let i = 0; i < 3; i++) swimmer(-700 + i * 600 + Math.sin(t * 0.5 + i) * 60, 500 + i * 250, 0.6, t + i); });
  screen(() => { g.globalAlpha = seg(lt, 0.2, 0.5); txt('MELBOURNE', W / 2, 330, 90, '#fff', 14); g.globalAlpha = 1; }); });
// P18 the PM who vanished swimming... has his own pool (split screen)
sh(18, 0, (t, u, lt) => { camTo(0, 300, 0.6); screen(() => { g.save(); g.beginPath(); g.rect(0, 0, W, H / 2); g.clip(); g.translate(0, -H / 4); K.cam = { x: 0, y: 300, z: 1.1, rot: 0 }; openSea(t); L(1, () => boil(t, 0, 260, 200, 0.8)); g.restore();
  g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); g.translate(0, H / 4); K.cam = { x: 0, y: 250, z: 0.75, rot: 0 }; poolSet(t); L(1, () => { const k = seg(u, 0.4, 0.9); person(-200, 250 + (k > 0.5 ? (k - 0.5) * 400 : 0), 320, KIDS[0], k < 0.5 ? pose('leap', t) : pose('fall', t), { expr: 'laugh', shadow: k < 0.2 }, t); if (k > 0.5) boil(t, -150, 460, 120, 1 - k); swimmer(300, 600, 0.5, t); }); g.restore();
  line([[0, H / 2], [W, H / 2]], 12, '#fff'); const k = ease(seg(u, 0, 0.3)); g.globalAlpha = k; txt('MAR', 160, 260, 70, '#fff', 12); if (u > 0.35) txt('ALBERCA', 220, H / 2 + 120, 70, '#ffd23f', 12); g.globalAlpha = 1; }); });
// P19 would you go in with those waves? (push into a breaker)
sh(19, 0, (t, u, lt) => { camPath([0, 300, 1.0], [0, 260, 3.5], u, easeIn); beachSet(t, { big: 2.2 }); popText('¿TÚ TE METERÍAS?', 600, lt, 0.4, '#ffd23f', 90); });

// Jim Fixx — autor de "The Complete Book of Running" (1977); murió corriendo, Hardwick, Vermont, 20 jul 1984 (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind, filmCam } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds, ground, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const JIM = { skin: '#f0c8a4', hair: '#6a4a2e', hairStyle: 'side', shirt: '#f4f1e8', pants: '#d23a32', shoes: '#f2f2f2', seed: 1 };
const JIMOLD = { skin: '#f0c8a4', hair: '#6a4a2e', hairStyle: 'side', jacket: '#7a6a5a', shirt: '#e8e0c8', tie: '#4a5a3a', pants: '#4a4036', shoes: '#3a2a22', seed: 1 };
const JIMTV = { skin: '#f0c8a4', hair: '#6a4a2e', hairStyle: 'side', jacket: '#2f4a6a', shirt: '#f6f6f6', tie: '#d23a32', pants: '#2a2a30', shoes: '#222', seed: 1 };
const HOST = { skin: '#c98e62', hair: '#141414', hairStyle: 'side', jacket: '#6b2f3a', shirt: '#f6f6f6', tie: '#222', pants: '#2a2a30', shoes: '#111', mustache: true, seed: 6 };
const DOC = { skin: '#8a5a3c', hair: '#3a3a3a', hairStyle: 'bald', jacket: '#f4f4f4', shirt: '#cfe6f2', pants: '#2a4a7a', shoes: '#111', glasses: true, seed: 4 };
const OFFICE = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#8a5a3c', '#b97f58'][i % 6], hair: ['#2b1d14', '#c9a24a', '#141414', '#7a5a3a', '#5a3b22'][i % 5],
  hairStyle: ['side', 'curly', 'bun', 'side', 'bald'][i % 5], shirt: ['#f6f6f6', '#cfe0f2', '#f2e6c8'][i % 3], tie: ['#c0392b', '#2f6db5', '#27ae60', '#8e44ad'][i % 4], jacket: i % 3 === 0 ? null : undefined, pants: ['#2d3a55', '#4a4036', '#2a2a30'][i % 3], shoes: '#f0f0f0', seed: 60 + i }));
const FLOOR = 960, HP = 560, KS = HP / 300, SITY = FLOOR + 44 * KS;
const DY = 110, ZM = 1.12; const CP = (a, b, u, e) => camPath([a[0], a[1] + DY, a[2] * ZM], [b[0], b[1] + DY, b[2] * ZM], u, e);
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #45', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function card(s1, s2, a, y = 330) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(110, y - 80, 860, 160, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y - 22, 58, '#24365e', 0); if (s2) txt(s2, W / 2, y + 42, 38, '#d23a32', 0, 'center', '700'); g.globalAlpha = 1; }); }
function tint(c, a) { if (a <= 0) return; screen(() => { g.fillStyle = c; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); }
function heart(x, y, s, beat = 0, col = '#e23b3b', lw = 7) { g.save(); g.translate(x, y); const k = s * (1 + 0.12 * beat); g.scale(k, k); g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(-110, -30, -60, -110, 0, -60); g.bezierCurveTo(60, -110, 110, -30, 0, 40); g.closePath(); ol(col, lw); g.globalAlpha = 0.35; ell(-30, -55, 18, 10, -0.5); ol('#fff', 0); g.globalAlpha = 1; g.restore(); }
const beatOf = (t, bpm = 80) => Math.pow(Math.max(0, Math.sin(t * bpm / 60 * Math.PI)), 8);
function ecg(t, y, col = '#4cff8a', fast = 1, flat = 0) { screen(() => { g.save(); g.strokeStyle = col; g.lineWidth = 8; g.lineJoin = 'round'; g.shadowColor = col; g.shadowBlur = 16; g.beginPath();
  for (let x = 0; x <= W; x += 6) { const ph = (x / W * 3 - t * fast) % 1, p = ph < 0 ? ph + 1 : ph; let v = 0; if (x < W * (1 - flat)) { if (p > 0.40 && p < 0.44) v = -120; else if (p >= 0.44 && p < 0.48) v = 70; else if (p > 0.6 && p < 0.7) v = -25 * Math.sin((p - 0.6) * 31.4); } x === 0 ? g.moveTo(x, y + v) : g.lineTo(x, y + v); } g.stroke(); g.restore(); }); }
function shoe(x, y, s = 1, a = 0, col = '#f2f2f2') { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); poly([[-70, 0], [-70, -40], [-20, -50], [10, -30], [70, -20], [80, 0]]); ol(col, 6); rr(-74, -4, 158, 16, 6); ol('#d23a32', 5); for (let i = 0; i < 3; i++) line([[-30 + i * 16, -44 + i * 4], [-18 + i * 16, -32 + i * 4]], 4, '#2f6db5'); g.restore(); }
function cap(x, y, s = 1, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.beginPath(); g.arc(0, 0, 50, Math.PI, 0); g.closePath(); ol('#d23a32', 6); ell(55, 0, 45, 10); ol('#d23a32', 5); g.restore(); }
function book(x, y, s, a = 0, lt = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); rr(-150, -210, 300, 420, 10); ol('#d23a32', 7); rr(-150, -210, 300, 140, 10); ol('#f4f1e8', 6);
  txt('EL LIBRO', 0, -170, 34, '#24365e', 0); txt('COMPLETO', 0, -130, 34, '#24365e', 0); txt('DEL CORRER', 0, -92, 30, '#d23a32', 0);
  const ph = lt * 6; for (const [sx, o] of [[-30, 0], [30, Math.PI]]) { const a1 = Math.sin(ph + o) * 0.5; g.save(); g.translate(sx, -40); g.rotate(a1); rr(-16, 0, 32, 70, 8); ol('#b2242a', 5); rr(-14, 60, 28, 90, 8); ol('#f0c8a4', 5); rr(-22, 140, 52, 26, 8); ol('#fff', 5); g.restore(); }
  g.restore(); }
function vermont(t, o = {}) { // country road: hills + pines, road on main plane
  const dusk = o.dusk || 0; sky(dusk ? '#e98a5a' : '#8fc6ea', dusk ? '#f6d29a' : '#eef6e8');
  L(0.06, () => { clouds(t, -1100, 5, 1.2); circ(600, -800, 110); ol(dusk ? '#ffcf6a' : '#fff3b0', 0); });
  L(0.25, () => { for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(-2400 + i * 1400, 520, 1100, 520, 0, Math.PI, 0); ol(['#7fae6a', '#6a9e5e', '#86b874', '#73a463'][i], 5); } });
  L(0.5, () => { for (let i = 0; i < 16; i++) { const x = -2600 + i * 340 + R(i) * 120; tree(x, 640, 0.9 + R(i + 2) * 0.4, i, t); } });
  L(1, () => { g.fillStyle = '#8fbf6e'; g.fillRect(-5000, 700, 10000, 3000); line([[-5000, 700], [5000, 700]], 6);
    g.fillStyle = '#5a5a62'; g.fillRect(-5000, FLOOR - 80, 10000, 300); line([[-5000, FLOOR - 80], [5000, FLOOR - 80]], 7); line([[-5000, FLOOR + 220], [5000, FLOOR + 220]], 7);
    for (let i = -30; i < 30; i++) rr(i * 300 - (o.scroll || 0) % 300, FLOOR + 60, 140, 18, 4), ol('#f2e6a0', 0);
    if (o.sign !== undefined) { rr(o.sign - 8, FLOOR - 380, 16, 300, 4); ol('#6a4a32', 5); rr(o.sign - 190, FLOOR - 480, 380, 130, 12); ol('#2f7a4a', 7); txt('HARDWICK', o.sign, FLOOR - 435, 54, '#fff', 0); txt('VERMONT', o.sign, FLOOR - 385, 34, '#fff', 0, 'center', '700'); } });
}
function room(t, o = {}) { // 70s living room
  g.fillStyle = '#d8b878'; g.fillRect(0, 0, W, H);
  L(0.5, () => { for (let i = -10; i < 10; i++) rr(i * 200, -1400, 100, 2200, 0), ol('#cfae6c', 0); rr(-1400, 300, 2800, 40, 0); ol('#8a5a3a', 5);
    rr(380, -380, 420, 500, 12); ol('#9ad0e8', 8); line([[590, -380], [590, 120]], 8); line([[380, -130], [800, -130]], 8); });
  L(1, () => { g.fillStyle = '#a8603a'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    if (o.photo) { const k = o.photo; g.save(); g.translate(-320, 120); g.scale(k, k); rr(-150, -190, 300, 380, 10); ol('#6a4a2e', 8); rr(-120, -160, 240, 320, 6); ol('#e8dcc0', 5);
      g.save(); g.beginPath(); g.rect(-120, -160, 240, 320); g.clip(); person(0, 330, 380, { skin: '#d9c2a0', hair: '#5a4a3a', hairStyle: 'side', jacket: '#6a5a4a', shirt: '#eee', tie: '#444', pants: '#444', mustache: true, seed: 9 }, pose('stand', 0), { expr: 'smile', shadow: false, breath: false }, 0); g.restore(); g.restore(); } });
}
function armchair(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-170, -420, 340, 300, 50); ol('#5f7a3a', 7); rr(-200, -200, 400, 200, 30); ol('#6f8a44', 7); rr(-230, -260, 80, 260, 30); ol('#5f7a3a', 7); rr(150, -260, 80, 260, 30); ol('#5f7a3a', 7); g.restore(); }
function scale(x, y, s, kg) { g.save(); g.translate(x, y); g.scale(s, s); rr(-160, -60, 320, 60, 16); ol('#e8e8ee', 7); circ(0, -150, 110); ol('#fff', 7); for (let i = 0; i <= 8; i++) { const a = -Math.PI * 0.9 + i * Math.PI * 0.8 / 8 * 1; line([[Math.cos(a) * 90, -150 + Math.sin(a) * 90], [Math.cos(a) * 100, -150 + Math.sin(a) * 100]], 4); }
  const a = -Math.PI * 0.9 + clamp((kg - 40) / 80) * Math.PI * 0.8; line([[0, -150], [Math.cos(a) * 85, -150 + Math.sin(a) * 85]], 8, '#e23b3b'); circ(0, -150, 12); ol(OUT, 0); rr(-70, -110, 140, 50, 8); ol('#24365e', 4); txt(Math.round(kg) + ' KG', 0, -84, 34, '#4cff8a', 0); g.restore(); }
function ashtray(x, y, t, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, 0, 90, 26); ol('#c8d8e0', 6); for (let i = 0; i < 5; i++) { rr(-60 + i * 26, -20, 8, 30, 3); ol('#f4f1e8', 3); } g.restore(); smoke(x + 30 * s, y - 20 * s, t, s * 0.9); }
function pack(x, y, s, cross = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-90, -130, 180, 260, 12); ol('#f4f1e8', 7); rr(-90, -130, 180, 90, 12); ol('#d23a32', 6); for (let i = 0; i < 4; i++) { rr(-70 + i * 40, -170, 26, 60, 4); ol('#fff', 4); rr(-70 + i * 40, -170, 26, 18, 4); ol('#e89a3a', 3); }
  if (cross > 0) { const k = back(cross); g.scale(k, k); line([[-150, -150], [150, 150]], 44, OUT); line([[150, -150], [-150, 150]], 44, OUT); line([[-150, -150], [150, 150]], 28, '#e23b3b'); line([[150, -150], [-150, 150]], 28, '#e23b3b'); } g.restore(); }
function city(t, o = {}) { sky('#9cc6e4', '#f4e6c8'); L(0.1, () => clouds(t, -1100, 4, 1.1)); L(0.4, () => { for (let i = 0; i < 12; i++) building(-2600 + i * 440, 760, 400, 900 + R(i) * 700, { col: ['#c9b8a0', '#a8b8c8', '#d8c8a8', '#b8a898'][i % 4], chim: false }); });
  L(1, () => { g.fillStyle = '#9a9aa2'; g.fillRect(-5000, 760, 10000, 3000); line([[-5000, 760], [5000, 760]], 6); for (let i = -20; i < 20; i++) line([[i * 220, 760], [i * 220 - 60, 2000]], 3, 'rgba(40,40,60,0.25)'); lamp(-900, FLOOR + 40, 1.3, 0); lamp(900, FLOOR + 40, 1.3, 0); }); }
function bookstore(t, lt, o = {}) { g.fillStyle = '#5a3a2a'; g.fillRect(0, 0, W, H);
  L(0.5, () => { for (let r = 0; r < 6; r++) { rr(-1600, -900 + r * 260, 3200, 24, 0); ol('#8a5a3a', 5); for (let i = 0; i < 40; i++) { const h = 150 + R(i + r * 40) * 60; rr(-1580 + i * 80, -900 + r * 260 - h, 60, h, 4); ol(['#c0392b', '#2f6db5', '#27ae60', '#f39c12', '#8e44ad', '#ecf0f1'][Math.floor(R(i * 3 + r) * 6)], 4); } } });
  L(1, () => { g.fillStyle = '#7a5038'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    rr(-500, FLOOR - 300, 1000, 300, 12); ol('#a8703e', 7); const n = Math.min(14, Math.floor(lt * 7)); for (let i = 0; i < n; i++) { g.save(); g.translate(-300 + (i % 2) * 40, FLOOR - 300 - i * 34); rr(-130, -34, 260, 34, 4); ol('#d23a32', 5); g.restore(); }
    for (let i = 0; i < n; i++) { g.save(); g.translate(250 - (i % 2) * 30, FLOOR - 300 - i * 34); rr(-130, -34, 260, 34, 4); ol('#d23a32', 5); g.restore(); } }); }
function studio(t) { g.fillStyle = '#1e2a46'; g.fillRect(0, 0, W, H); L(0.4, () => { for (let i = 0; i < 9; i++) { g.globalAlpha = 0.25; poly([[-1600 + i * 400, -1200], [-1500 + i * 400, -1200], [-1300 + i * 400, 900], [-1700 + i * 400, 900]]); ol('#ffe9a0', 0); g.globalAlpha = 1; }
    rr(-900, -650, 1800, 260, 30); ol('#d23a32', 8); txt('EN VIVO · 1979', 0, -520, 90, '#fff', 0); });
  L(1, () => { g.fillStyle = '#3a3a5a'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7); rr(-180, FLOOR - 230, 360, 60, 10); ol('#8a5a3a', 6); rr(-150, FLOOR - 170, 30, 190, 4); ol('#6a4a32', 5); rr(120, FLOOR - 170, 30, 190, 4); ol('#6a4a32', 5);
    for (const x of [-420, 420]) { rr(x - 80, FLOOR - 200, 160, 40, 14); ol('#6b2f3a', 6); line([[x, FLOOR - 160], [x, FLOOR]], 10, '#555'); } }); }
function lab(t, o = {}) { g.fillStyle = '#cfe0e6'; g.fillRect(0, 0, W, H); L(0.5, () => { for (let i = -8; i < 8; i++) for (let j = 0; j < 8; j++) { rr(i * 220 - 100, -1000 + j * 220, 210, 210, 4); ol('#dfeef2', 3); } });
  L(1, () => { g.fillStyle = '#9fb4bc'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    g.save(); g.translate(60, 330); rr(-560, -260, 600, 640, 16); ol('#20262c', 8); rr(-520, -220, 520, 560, 6); ol(o.on === false ? '#30383e' : '#bfe6ff', 5);
    if (o.on !== false) { g.globalAlpha = 0.9; heart(-260, 120, 2.6, 0, '#e8f4ff', 6); g.globalAlpha = 1; const k = o.plaque || 0;
      for (const [a, b, c] of [[[-330, -10], [-300, 60], [-310, 190]], [[-200, -20], [-210, 80], [-170, 200]], [[-260, 60], [-250, 140], [-260, 230]]]) { line([a, b, c], 22, '#6a8aa0'); line([a, b, c], 14, '#ffffff');
        if (k > 0) { g.globalAlpha = k; circ(b[0], b[1], 18); ol('#ffd23f', 5); if (o.red) { circ(b[0], b[1], 30 + 8 * Math.sin(t * 8)); ol(null, 8); g.strokeStyle = '#e23b3b'; g.lineWidth = 8; g.stroke(); } g.globalAlpha = 1; } } } g.restore(); }); }
// poses
const RUN = (t, sp = 1) => pose('run', t * sp);
const CHEST = (t) => pose('stand', t, { armL: 0.6, armR: -0.6, elbL: -2.2, elbR: 2.2, lean: 0.18, kneeL: 0.35, kneeR: 0.35, tilt: 0.1 });
// ---------- shots ----------
// P0a hook: runner on the country road, heart pounding over the chest, ECG races -> heart flashes
sh(0, 0, (t, u, lt) => { const x = lt * 700; camTo(x + 60, 680, 1.25); vermont(t); L(1, () => { person(x, FLOOR + 40, HP, JIM, RUN(t), { expr: lt > 0.9 ? 'pain' : 'determined', sweat: true }, t); heart(x - 6, FLOOR - 330, 0.55, beatOf(t, 160 + lt * 80)); });
  ecg(t, 1500, lt > 1.2 ? '#ff4040' : '#4cff8a', 1.6 + lt); shakeAt(t, 0.15, 30); popText('CORRÍA PARA VIVIR…', 470, lt, 0.05, '#fff', 92); tag(); }, 1);
// P0b the shoe tumbles onto the road, dust puff — cut away, no body
sh(0, 0.55, (t, u, lt) => { camPath([300, 900, 1.6], [320, 920, 1.8], u); vermont(t, { scroll: 0 }); L(1, () => { const k = easeOut(seg(lt, 0, 0.7)); shoe(lerp(-200, 330, k), lerp(600, FLOOR + 120, k) - Math.sin(k * Math.PI) * 220, 1.3, k * 6); puff(330, FLOOR + 140, 0.7, seg(lt, 0.6, 1.4), '#e8e8e0'); });
  shakeAt(t, t - lt + 0.65, 26); popText('…Y MURIÓ CORRIENDO', 470, lt, 0.15, '#ff6b6b', 92); tag(); }, 1);
// P1 what they found after: doctor flips on the light box, "?"
sh(1, 0, (t, u, lt) => { CP([-60, 600, 1.0], [-80, 600, 1.1], u); lab(t, { on: lt > 0.5 }); L(1, () => person(190, FLOOR, HP, DOC, pose(lt < 0.5 ? 'point' : 'think', t), { expr: lt > 0.5 ? 'worried' : 'neutral', look: -0.7 }, t, true));
  popText('LO QUE ENCONTRARON…', 1480, lt, 0.6, '#ffd23f', 76); });
// P2 USA 1977: Jim types his book, pages fly off
sh(2, 0, (t, u, lt) => { CP([0, 560, 1.05], [60, 600, 1.25], u); room(t); L(1, () => { rr(-260, FLOOR - 260, 520, 40, 8); ol('#8a5a3a', 6); rr(-230, FLOOR - 220, 30, 220, 4); ol('#6a4a32', 5); rr(200, FLOOR - 220, 30, 220, 4); ol('#6a4a32', 5);
    person(-40, SITY - 20, HP, JIMOLD, pose('write', t, { elbL: -1.9 + Math.sin(t * 22) * 0.15, elbR: 1.6 + Math.cos(t * 22) * 0.15 }), { expr: 'determined', look: 0.5 }, t); rr(40, FLOOR - 340, 180, 80, 10); ol('#3a4a5a', 6); rr(70, FLOOR - 400, 120, 70, 4); ol('#fff', 4);
    for (let i = 0; i < 6; i++) { const ph = (lt * 0.8 + i / 6) % 1; g.save(); g.translate(130 + ph * 600 + i * 20, FLOOR - 420 - ph * 500 + Math.sin(ph * 9 + i) * 40); g.rotate(ph * 5 + i); rr(-40, -50, 80, 100, 4); ol('#fff', 4); g.restore(); } });
  card('EE.UU. · 1977', 'JIM FIXX ESCRIBE UN LIBRO', seg(lt, 0.2, 0.5), 330); });
// P3 bestseller: stacks grow in the bookstore, counter rolls to 1,000,000
sh(3, 0, (t, u, lt) => { CP([0, 520, 0.95], [0, 560, 1.1], u); bookstore(t, lt); L(1.05, () => crowdRow(t, -800, 1600, 7, 500, 260, { cast: OFFICE, pose: (i) => i % 2 ? 'carry' : 'point', expr: () => 'happy', talk: true }));
  screen(() => { const n = Math.round(1000000 * easeOut(seg(lt, 0.1, dur(3) * 0.8))); rr(160, 260, 760, 150, 24); ol('#fbf7ea', 6); txt(n.toLocaleString('en-US') + ' COPIAS', W / 2, 335, 62, '#d23a32', 0); }); });
// P4 the famous cover: legs in red shorts running, push in
sh(4, 0, (t, u, lt) => { tint('#f2d28a', 1); speedLines(t, 'h', 0.25, 'rgba(255,255,255,0.5)'); screen(() => book(W / 2, 1050, lerp(2.0, 2.6, ease(u)), Math.sin(t) * 0.04, lt)); popText('LA PORTADA', 330, lt, 0.1, '#d23a32', 96); });
// P5 office workers jog through the city in ties
sh(5, 0, (t, u, lt) => { camPath([-300, 700, 0.95], [300, 700, 1.0], u); city(t); L(1, () => { for (let i = 0; i < 6; i++) { const d = OFFICE[i], x = -1300 + ((lt * 380 + i * 430) % 2600); person(x, FLOOR + 40 + (i % 2) * 60, 480, d, RUN(t + i * 0.2), { expr: i % 2 ? 'happy' : 'determined', sweat: i % 3 === 0 }, t); } });
  card('LA FIEBRE DEL TROTE', 'MILLONES SALEN A CORRER', seg(lt, 0.2, 0.5), 330); }, 1);
// P6 not always an athlete: old Jim slumped in the armchair, TV glow
sh(6, 0, (t, u, lt) => { CP([-60, 560, 1.15], [-40, 560, 1.3], u); room(t); L(1, () => { armchair(-60, FLOOR + 30, 1.15); person(-60, SITY - 40, HP, JIMOLD, pose('sit', t, { lean: -0.12, armL: 0.9, elbL: -0.3 }), { expr: 'neutral', look: 0.6, shadow: false }, t);
    rr(380, FLOOR - 340, 300, 260, 16); ol('#6a4a32', 7); rr(410, FLOOR - 310, 240, 190, 10); ol(Math.sin(t * 9) > 0 ? '#9ad0e8' : '#b8e0f0', 5); rr(400, FLOOR - 80, 30, 80, 4); ol('#4a3020', 4); rr(630, FLOOR - 80, 30, 80, 4); ol('#4a3020', 4); });
  popText('ANTES', 420, lt, 0.2, '#ffd23f', 110); fx({ sepia: 0.25 }); });
// P7a 100+ kg: scale needle slams to the right
sh(7, 0, (t, u, lt) => { CP([300, 680, 1.4], [300, 700, 1.6], u); room(t); L(1, () => { person(260, FLOOR, HP, JIMOLD, pose('stand', t, { armL: 0.5, armR: -0.5 }), { expr: 'worried', look: 0.3 }, t); scale(470, FLOOR + 10, 1.05, lerp(60, 104, back(seg(lt, 0.2, 0.9)))); });
  shakeAt(t, t - lt + 0.6, 16); popText('+100 KG', 420, lt, 0.6, '#ff6b6b', 120); fx({ sepia: 0.25 }); });
// P7b two packs a day: ashtray full, smoke rising, packs pop
sh(7, 0.5, (t, u, lt) => { camPath([200, 700, 1.6], [180, 680, 1.8], u); room(t); L(1, () => { rr(-40, FLOOR - 200, 520, 40, 8); ol('#8a5a3a', 6); ashtray(140, FLOOR - 215, t, 1.3); for (let i = 0; i < 2; i++) { if (lt > 0.2 + i * 0.35) pack(330 + i * 160, FLOOR - 340, 0.6 * back(seg(lt, 0.2 + i * 0.35, 0.5 + i * 0.35))); } });
  popText('2 CAJETILLAS AL DÍA', 420, lt, 0.1, '#fff', 80); fx({ sepia: 0.25 }); });
// P8 his father: framed photo on the wall, a small heart cracks
sh(8, 0, (t, u, lt) => { CP([-320, 300, 1.7], [-320, 260, 2.0], u); room(t, { photo: 1 }); fx({ sepia: 0.7 }); L(1, () => { const k = seg(lt, 0.6, 1.0); heart(-120, 300, 0.5 * (1 - 0.3 * k), beatOf(t, 70) * (1 - k), k > 0.5 ? '#7a6a6a' : '#e23b3b'); if (k > 0.3) line([[-120, 230], [-135, 270], [-110, 290], [-125, 330]], 6, OUT); });
  card('SU PAPÁ', 'INFARTO A LOS 43', seg(lt, 0.4, 0.7), 1500); });
// P9 so he started running: Jim bursts out the door onto the park path, camera follows
sh(9, 0, (t, u, lt) => { const x = lerp(-600, 700, easeIn(seg(u, 0, 1))); camTo(x * 0.85 + 80, 680, 1.2); vermont(t, { scroll: x }); L(1, () => person(x, FLOOR + 40, HP, JIM, u < 0.15 ? pose('stand', t) : RUN(t), { expr: 'determined', sweat: u > 0.5 }, t)); popText('¡A CORRER!', 420, lt, 0.2, '#ffd23f', 110); }, 1);
// P10 -30 kg, no more cigarettes: scale needle falls, pack crossed out
sh(10, 0, (t, u, lt) => { CP([0, 560, 1.0], [40, 560, 1.1], u); vermont(t); L(1, () => { person(-300, FLOOR + 40, HP, JIM, RUN(t), { expr: 'happy', sweat: true }, t); scale(160, FLOOR + 30, 0.9, lerp(104, 75, ease(seg(lt, 0.1, 1.4)))); pack(420, FLOOR - 200, 0.6, seg(lt, dur(10) * 0.55, dur(10) * 0.75)); });
  popText('–30 KG', 420, lt, 0.4, '#4cff8a', 120); }, 1);
// P11 running guru on TV: studio, host + Jim, camera rolling
sh(11, 0, (t, u, lt) => { CP([0, 560, 1.0], [0, 540, 1.12], u); studio(t); L(1, () => { person(-420, SITY - 30, HP, HOST, pose('sit', t), { expr: 'happy', talk: true, look: 0.7, shadow: false }, t); person(420, SITY - 30, HP, JIMTV, pose('sit', t, { armR: -1.4, elbR: -0.6 }), { expr: 'grin', talk: true, look: -0.7, shadow: false }, t, true); });
  L(1.3, () => filmCam(0, 1700, 1.6, t, false)); card('EL GURÚ DEL TROTE', 'TELE, CONFERENCIAS, REVISTAS', seg(lt, 0.2, 0.5), 300); });
// P12 strong legs, but inside nothing changed: x-ray heart, yellow plaque grows in the arteries
sh(12, 0, (t, u, lt) => { CP([-200, 560, 1.2], [-200, 640, 1.6], u); lab(t, { plaque: seg(u, 0.4, 0.9) }); popText('ALGO POR DENTRO…', 1500, lt, dur(12) * 0.45, '#ffd23f', 84); });
// P13 20 July 1984, Hardwick: tilt down from the sky onto the road sign
sh(13, 0, (t, u, lt) => { camPath([0, -400, 0.85], [0, 680, 1.05], u); vermont(t, { sign: 0 }); L(0.15, () => birds(t, -700, -600, 5, 1.2)); card('20 DE JULIO DE 1984', 'HARDWICK, VERMONT', seg(lt, 0.4, 0.7), 300); });
// P14 his usual run along the quiet road, camera tracks him
sh(14, 0, (t, u, lt) => { const x = lt * 600; camTo(x + 120, 700, 1.05); vermont(t, { scroll: 0 }); L(1, () => person(x, FLOOR + 40, HP, JIM, RUN(t), { expr: 'happy', sweat: true }, t)); L(0.2, () => birds(t, -400, -300, 4, 1)); ecg(t, 1560, '#4cff8a', 1.2); }, 1);
// P15 here everything went wrong: he stops, hand to chest; red tint, snap zoom
sh(15, 0, (t, u, lt) => { CP([0, 520, 1.3], [0, 420, 1.8], u, easeOut); vermont(t); L(1, () => person(0, FLOOR + 40, HP, JIM, mixPose(RUN(t), CHEST(t), seg(lt, 0, 0.4)), { expr: 'pain', sweat: true }, t)); tint('#a01020', 0.22 * u); shakeAt(t, t - lt + 0.1, 22); ecg(t, 1560, '#ff4040', 2.5, seg(lt, 0.3, 1.2)); popText('AQUÍ TODO SALIÓ MAL', 470, lt, 0.1, '#ff6b6b', 76); });
// P16 cut away: empty road, his red cap lands, birds take off; flat line
sh(16, 0, (t, u, lt) => { camPath([300, 880, 1.5], [300, 840, 1.25], u); vermont(t); L(1, () => { const k = easeOut(seg(lt, 0, 0.9)); cap(lerp(80, 320, k), lerp(500, FLOOR + 100, k) - Math.sin(k * Math.PI) * 160, 1.2, (1 - k) * 2.5); puff(320, FLOOR + 110, 0.5, seg(lt, 0.8, 1.6), '#e8e8e0'); });
  L(0.6, () => { for (let i = 0; i < 5; i++) bird(-200 + i * 120 + lt * 260, 300 - lt * 220 - i * 30, 1, t + i); }); ecg(t, 1560, '#ff4040', 1, 1); card('TENÍA 52 AÑOS', '', seg(lt, dur(16) * 0.5, dur(16) * 0.7), 330); fx({ sepia: 0.3 }); });
// P17 the autopsy: doctor points at the x-ray, blocked arteries flash red
sh(17, 0, (t, u, lt) => { CP([-60, 600, 1.0], [-100, 600, 1.15], u); lab(t, { plaque: 1, red: 1 }); L(1, () => person(190, FLOOR, HP, DOC, pose('point', t), { expr: 'sad', look: -0.7 }, t)); popText('ARTERIAS TAPADAS', 1500, lt, 0.4, '#ff6b6b', 86); });
// P18 running gave him years, not a new inheritance: dusk road, sneakers by the roadside + father's photo fading in
sh(18, 0, (t, u, lt) => { camPath([200, 760, 1.2], [220, 820, 1.45], u); vermont(t, { dusk: 1 }); L(1, () => { shoe(160, FLOOR - 90, 1.1, 0); shoe(320, FLOOR - 85, 1.1, 0.1); });
  screen(() => { const a = seg(lt, 0.4, 1.4); if (a <= 0) return; g.globalAlpha = a * 0.85; rr(640, 300, 330, 400, 12); ol('#6a4a2e', 8); g.save(); g.beginPath(); g.rect(660, 320, 290, 360); g.clip(); rr(660, 320, 290, 360, 0); ol('#e8dcc0', 0); person(805, 760, 430, { skin: '#d9c2a0', hair: '#5a4a3a', hairStyle: 'side', jacket: '#6a5a4a', shirt: '#eee', tie: '#444', pants: '#444', mustache: true, seed: 9 }, pose('stand', 0), { expr: 'smile', shadow: false, breath: false }, 0); g.restore(); g.globalAlpha = 1; });
  card('HERENCIA', 'SU PAPÁ · INFARTO A LOS 43', seg(lt, dur(18) * 0.5, dur(18) * 0.65), 1500); });
// P19 question: sneaker + beating heart + stethoscope over the road
sh(19, 0, (t, u, lt) => { camPath([0, 600, 1.05], [0, 640, 1.2], u, easeIn); vermont(t, { dusk: 1 }); screen(() => { heart(W / 2, 1150, 2.6, beatOf(t, 75)); g.save(); g.strokeStyle = OUT; g.lineWidth = 16; g.beginPath(); g.moveTo(W / 2 - 220, 800); g.bezierCurveTo(W / 2 - 300, 1300, W / 2 + 300, 1400, W / 2 + 160, 1150); g.stroke(); g.strokeStyle = '#7a8a9a'; g.lineWidth = 9; g.stroke(); g.restore(); circ(W / 2 + 160, 1150, 40); ol('#c8d0d8', 7);
    const k = back(seg(lt, 0.3, 0.6)); g.save(); g.translate(W / 2, 420); g.scale(k, k); txt('¿TE HACES UN CHEQUEO?', 0, 0, 72, '#ffd23f', 14); g.restore(); }); ecg(t, 1650, '#4cff8a', 1.2); tag(); });

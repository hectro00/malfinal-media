// Basil Brown — Croydon, 1974: health-food enthusiast, ~45 L carrot juice in 10 days + vitamin A pills -> hypervitaminosis A (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds, CROWD } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const SKIN0 = '#f0c8a4', SKINY = '#f2d26a', SKINO = '#f59a3a';
const BAS = (skin = SKIN0) => ({ skin, hair: '#8a7a6a', hairStyle: 'side', shirt: '#f4f1e8', tie: '#5a7a3a', jacket: '#8a6a4a', pants: '#5a4a3a', shoes: '#3a2a22', glasses: true, seed: 3 });
const BASH = (skin = SKIN0) => ({ skin, hair: '#8a7a6a', hairStyle: 'side', shirt: '#e8eef4', pants: '#4a5a7a', shoes: '#5a3a2a', glasses: true, seed: 3 }); // at home
const DOC = { skin: '#c98e62', hair: '#3a3a3a', hairStyle: 'bald', jacket: '#f4f4f4', shirt: '#cfe6f2', tie: '#2a2a30', pants: '#2a2a30', shoes: '#111', mustache: true, glasses: true, seed: 4 };
const FLOOR = 960, HP = 560;
const DY = 110, ZM = 1.12; const CP = (a, b, u, e) => camPath([a[0], a[1] + DY, a[2] * ZM], [b[0], b[1] + DY, b[2] * ZM], u, e);
const skinAt = (k) => k < 0.5 ? mixC(SKIN0, SKINY, k * 2) : mixC(SKINY, SKINO, (k - 0.5) * 2);
function mixC(a, b, k) { const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); }
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #51', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function card(s1, s2, a, y = 330) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(110, y - 80, 860, 160, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y - 22, 58, '#24365e', 0); if (s2) txt(s2, W / 2, y + 42, 38, '#d2602a', 0, 'center', '700'); g.globalAlpha = 1; }); }
function tint(c, a) { if (a <= 0) return; screen(() => { g.fillStyle = c; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); }
function carrot(x, y, s = 1, a = 0, t = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  for (let i = -1; i <= 1; i++) { g.save(); g.translate(0, -70); g.rotate(i * 0.4 + Math.sin(t * 3 + i) * 0.06); rr(-10, -70, 20, 70, 10); ol('#4aa84a', 5); g.restore(); }
  poly([[-34, -70], [34, -70], [4, 110], [-4, 110]]); ol('#f28a2a', 6); for (let i = 0; i < 4; i++) line([[-24 + i * 4, -40 + i * 36], [-6 + i * 4, -36 + i * 36]], 4); g.restore(); }
function glass(x, y, s = 1, fill = 1, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.save(); poly([[-50, -150], [50, -150], [40, 0], [-40, 0]]); g.clip();
  g.fillStyle = '#f5932e'; const fy = -150 * clamp(fill); g.fillRect(-60, fy, 120, -fy + 2); g.restore(); poly([[-50, -150], [50, -150], [40, 0], [-40, 0]]); ol(null, 6); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke();
  g.globalAlpha = 0.5; rr(-36, -136, 10, 100, 5); ol('#fff', 0); g.globalAlpha = 1; g.restore(); }
function juicer(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); const j = on ? Math.sin(t * 60) * 3 : 0; g.translate(j, 0);
  rr(-110, -260, 220, 260, 30); ol('#e8e4dc', 7); rr(-70, -360, 140, 110, 12); ol('#cfd8de', 6); rr(-40, -420, 80, 70, 8); ol('#b8c4cc', 6); rr(110, -120, 70, 30, 6); ol('#cfd8de', 5); circ(0, -130, 30); ol(on ? '#4cff8a' : '#888', 5); g.restore(); }
function stream(x0, y0, x1, y1, t, on = 1) { if (!on) return; g.save(); g.strokeStyle = '#f5932e'; g.lineWidth = 18 + Math.sin(t * 30) * 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 20, (y0 + y1) / 2, x1, y1); g.stroke(); g.restore(); }
function bottle(x, y, s = 1, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); rr(-60, -170, 120, 170, 16); ol('#c8762a', 7); rr(-46, -200, 92, 36, 8); ol('#fff', 6); rr(-50, -130, 100, 70, 6); ol('#fbf7ea', 4); txt('VIT. A', 0, -94, 30, '#d23a32', 0); g.restore(); }
function pill(x, y, s = 1, a = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); rr(-22, -10, 44, 20, 10); ol('#f2c94a', 4); g.restore(); }
function kitchen(t, o = {}) { const n = o.night || 0; g.fillStyle = n ? '#4a5470' : '#e9d9a8'; g.fillRect(0, 0, W, H);
  L(0.5, () => { for (let i = -12; i < 12; i++) for (let j = 0; j < 6; j++) { rr(i * 150, 50 + j * 150 - 600, 140, 140, 6); ol(n ? '#56607c' : ((i + j) % 2 ? '#f2e6c0' : '#d8e8c8'), 3); }
    rr(-1500, -760, 3000, 220, 0); ol(n ? '#3a4260' : '#c86a3a', 6); for (let i = -6; i < 6; i++) { rr(i * 260 + 20, -740, 220, 180, 10); ol(n ? '#4a5272' : '#e0874a', 5); }
    rr(340, -420, 360, 360, 14); ol(n ? '#22304a' : '#9ad0e8', 8); line([[520, -420], [520, -60]], 8); if (!n) { g.save(); g.beginPath(); g.rect(340, -420, 360, 360); g.clip(); clouds(t, -380, 3, 0.4); g.restore(); } });
  L(1, () => { g.fillStyle = n ? '#3a3a4a' : '#b8784a'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    rr(-1400, FLOOR - 330, 2800, 50, 8); ol(n ? '#5a5a6a' : '#f4efe4', 6); rr(-1400, FLOOR - 280, 2800, 260, 0); ol(n ? '#4a4a5a' : '#7a9a5a', 6); for (let i = -7; i < 7; i++) line([[i * 200, FLOOR - 280], [i * 200, FLOOR - 20]], 5); }); }
const TOP = FLOOR - 330; // counter top y
function street(t) { sky('#a8c4dc', '#efe6d4'); L(0.1, () => clouds(t, -1000, 5, 1.1));
  L(0.4, () => { for (let i = 0; i < 12; i++) building(-2600 + i * 440, 760, 400, 700 + R(i) * 500, { col: ['#b85a40', '#a8a090', '#c87a5a', '#9a8a7a'][i % 4], chim: true }); });
  L(1, () => { g.fillStyle = '#8a8a92'; g.fillRect(-5000, 760, 10000, 3000); line([[-5000, 760], [5000, 760]], 6); for (let i = -20; i < 20; i++) line([[i * 220, 760], [i * 220 - 60, 2000]], 3, 'rgba(40,40,60,0.25)');
    rr(-1200, 260, 700, 120, 10); ol('#2f6a3a', 7); txt('VERDURAS', -850, 334, 60, '#fff', 0); rr(-1180, 520, 660, 140, 8); ol('#8a5a3a', 6); for (let i = 0; i < 9; i++) carrot(-1130 + i * 70, 560, 0.5, 1.4, t + i); lamp(700, FLOOR + 40, 1.3, 0);
    // red double-decker bus passing in the background lane
    const bx = ((t * 260) % 4000) - 2200; g.save(); g.translate(bx, 740); rr(-330, -400, 660, 400, 30); ol('#d23a32', 7); for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { rr(-300 + i * 125, -370 + r * 190, 100, 110, 10); ol('#cfe6f2', 5); } g.restore(); }); }
function bathroom(t, o = {}) { g.fillStyle = '#cfe6e6'; g.fillRect(0, 0, W, H); L(0.5, () => { for (let i = -8; i < 8; i++) for (let j = 0; j < 9; j++) { rr(i * 180, -900 + j * 180, 172, 172, 4); ol('#dff0ef', 3); } });
  L(1, () => { g.fillStyle = '#8ab0b4'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7); rr(-300, FLOOR - 380, 600, 80, 20); ol('#fafafa', 7); rr(-60, FLOOR - 300, 120, 280, 10); ol('#f0f0f0', 6); }); }
function mirror(x, y, w, h, fn) { rr(x - w / 2 - 20, y - h / 2 - 20, w + 40, h + 40, 30); ol('#c8a050', 8); g.save(); rr(x - w / 2, y - h / 2, w, h, 20); g.clip(); g.fillStyle = '#bfe0ec'; g.fillRect(x - w / 2, y - h / 2, w, h); fn(); g.globalAlpha = 0.25; poly([[x - w / 2, y - h / 2 + 60], [x - w / 2 + 120, y - h / 2], [x - w / 2 + 200, y - h / 2], [x - w / 2, y - h / 2 + 200]]); ol('#fff', 0); g.globalAlpha = 1; g.restore(); }
function bedroom(t, o = {}) { const lightOn = o.light ?? 1; g.fillStyle = '#2a3050'; g.fillRect(0, 0, W, H);
  L(0.5, () => { g.fillStyle = '#3a4268'; g.fillRect(-2000, -1400, 4000, 2400); rr(300, -500, 380, 420, 12); ol('#141a34', 8); circ(560, -380, 50); ol('#f4f0d0', 0); for (let i = 0; i < 9; i++) { circ(330 + R(i) * 330, -470 + R(i + 3) * 360, 3); ol('#fff', 0); } });
  L(1, () => { g.fillStyle = '#4a3a3a'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    rr(-700, FLOOR - 420, 60, 420, 10); ol('#6a4a32', 6); rr(-700, FLOOR - 260, 900, 140, 20); ol('#e8e0d0', 6); rr(-560, FLOOR - 300, 200, 70, 30); ol('#fff', 5);
    rr(320, FLOOR - 260, 200, 260, 8); ol('#6a4a32', 6); glass(380, FLOOR - 260, 0.5, 0.3); rr(450, FLOOR - 380, 60, 120, 8); ol('#d8c8a0', 5); poly([[420, FLOOR - 380], [540, FLOOR - 380], [510, FLOOR - 460], [450, FLOOR - 460]]); ol(lightOn ? '#ffe9a0' : '#7a7a8a', 5);
    if (lightOn) { g.globalAlpha = 0.18 * lightOn; circ(480, FLOOR - 380, 420); ol('#ffe9a0', 0); g.globalAlpha = 1; } });
  if (lightOn < 1) tint('#05060f', (1 - lightOn) * 0.6); }
function lab(t, o = {}) { g.fillStyle = '#d4e2e6'; g.fillRect(0, 0, W, H); L(0.5, () => { for (let i = -8; i < 8; i++) for (let j = 0; j < 8; j++) { rr(i * 220 - 100, -1000 + j * 220, 210, 210, 4); ol('#e2eef2', 3); } });
  L(1, () => { g.fillStyle = '#9fb4bc'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    g.save(); g.translate(-200, 300); rr(-380, -300, 620, 620, 16); ol('#20262c', 8); rr(-350, -270, 560, 560, 6); ol('#bfe6ff', 5); liver(-70, 20, 1.3, o.fill || 0, t, o.red); g.restore(); }); }
function liver(x, y, s, k, t, red) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-180, -20); g.bezierCurveTo(-160, -120, 80, -140, 170, -80); g.bezierCurveTo(200, -40, 120, 40, 40, 70); g.bezierCurveTo(-60, 100, -190, 80, -180, -20); g.closePath();
  ol(red ? mixC('#b0504a', '#e23b3b', (Math.sin(t * 8) + 1) / 2) : '#b0504a', 7); const n = Math.floor(k * 40); for (let i = 0; i < n; i++) { circ(-150 + R(i) * 300, -90 + R(i + 7) * 150, 12); ol('#ffd23f', 3); } g.restore(); }
function garden(t) { sky('#9cc6e4', '#f4ecd0'); L(0.08, () => { clouds(t, -1000, 5, 1.2); circ(-500, -820, 110); ol('#fff3b0', 0); });
  L(0.4, () => { for (let i = 0; i < 14; i++) tree(-2600 + i * 380 + R(i) * 100, 640, 0.9 + R(i + 2) * 0.4, i, t); });
  L(1, () => { g.fillStyle = '#7a5a3a'; g.fillRect(-5000, 700, 10000, 3000); line([[-5000, 700], [5000, 700]], 6); for (let r = 0; r < 4; r++) for (let i = -12; i < 12; i++) { const x = i * 140 + r * 40, y = 760 + r * 120; for (let k = -1; k <= 1; k++) { g.save(); g.translate(x, y); g.rotate(k * 0.4 + Math.sin(t * 2 + i) * 0.08); rr(-8, -60, 16, 60, 8); ol('#4aa84a', 4); g.restore(); } } }); }
function cal(x, y, s, n) { g.save(); g.translate(x, y); g.scale(s, s); rr(-140, -170, 280, 340, 20); ol('#fff', 7); rr(-140, -170, 280, 90, 20); ol('#d23a32', 7); txt('DÍA', 0, -120, 44, '#fff', 0); txt(String(n), 0, 50, 150, '#24365e', 0); g.restore(); }
// poses
const DRINK = (t, k = 1) => pose('stand', t, { armR: lerp(-0.3, -2.3, k), elbR: lerp(0.3, -1.8, k), tilt: -0.18 * k });
const BELLY = (t) => pose('stand', t, { armL: 0.5, armR: -0.5, elbL: -2.0, elbR: 2.0, lean: 0.22, kneeL: 0.3, kneeR: 0.3, tilt: 0.12 });
const handR = (x, y, k) => [x + lerp(70, 40, k), y - lerp(250, 470, k)]; // approx right hand for DRINK at HP
// ---------- shots ----------
// P0a hook: orange Basil gulps a giant glass of carrot juice, juicer roaring
sh(0, 0, (t, u, lt) => { CP([0, 480, 1.35], [0, 440, 1.6], u); kitchen(t); L(1, () => { juicer(420, TOP, 1.1, t); stream(620, TOP - 120, 700, TOP - 10, t); glass(700, TOP, 0.7, 0.6 + 0.3 * Math.sin(t * 3));
    const k = ease(seg(lt, 0.1, 0.6)); person(-80, FLOOR, HP, BASH(SKINO), DRINK(t, k), { expr: 'happy' }, t); const [hx, hy] = handR(-80, FLOOR, k); glass(hx + 10, hy + 70, 0.55, 1 - 0.6 * seg(lt, 0.6, 1.6), -2.2 * k + 0.0); });
  shakeAt(t, 0.12, 22); popText('COMÍA SANO…', 470, lt, 0.05, '#fff', 100); tag(); }, 1);
// P0b the glass drops and juice splashes over the floor — '…Y LO MATÓ'
sh(0, 0.55, (t, u, lt) => { camPath([100, 820, 1.6], [100, 860, 1.9], u); kitchen(t); L(1, () => { const k = easeIn(seg(lt, 0, 0.5)); glass(100, lerp(500, FLOOR + 20, k), 0.9, 0.8, k * 2.8);
    if (lt > 0.5) { g.globalAlpha = 0.9; ell(120, FLOOR + 40, 80 + 260 * easeOut(seg(lt, 0.5, 1.2)), 30 + 50 * easeOut(seg(lt, 0.5, 1.2))); ol('#f5932e', 5); g.globalAlpha = 1; } puff(100, FLOOR + 20, 0.6, seg(lt, 0.5, 1.2), '#ffcf8a'); });
  shakeAt(t, t - lt + 0.5, 26); popText('…Y LO MATÓ', 470, lt, 0.15, '#ff6b6b', 100); tag(); }, 1);
// P1 what happened to his skin: bathroom mirror, his reflection turns orange
sh(1, 0, (t, u, lt) => { CP([0, 300, 1.1], [0, 300, 1.4], u); bathroom(t); L(1, () => { mirror(0, 140, 560, 640, () => person(0, 900, 760, BASH(skinAt(seg(lt, 0.2, dur(1) * 0.9))), pose('stand', t, { armL: 0.6, elbL: -2.4 }), { expr: lt > 1 ? 'shock' : 'worried', shadow: false }, t)); });
  popText('¿Y SU PIEL?', 1480, lt, 0.4, '#ffd23f', 96); });
// P2 England 1974, Croydon: Basil walks down the high street with a bag of carrots, bus passes
sh(2, 0, (t, u, lt) => { const x = lerp(-500, 300, u); camTo(x * 0.7, 640, 1.0); street(t); L(1, () => { person(x, FLOOR + 40, HP, BAS(), pose('walk', t), { expr: 'smile', look: 0.6 }, t); g.save(); g.translate(x + 95, FLOOR - 150); rr(-50, -40, 100, 120, 12); ol('#d8c08a', 6); for (let i = 0; i < 3; i++) carrot(-25 + i * 25, -50, 0.4, -0.2 + i * 0.2, t); g.restore(); });
  card('INGLATERRA · 1974', 'CROYDON', seg(lt, 0.2, 0.5), 330); });
// P3 48 years old, obsessed: he stands proud among stacks of health food jars, '48 AÑOS'
sh(3, 0, (t, u, lt) => { CP([0, 560, 1.0], [0, 560, 1.15], u); kitchen(t); L(1, () => { for (let i = 0; i < 6; i++) { rr(-640 + i * 110 + (i > 2 ? 760 : 0), TOP - 160, 90, 160, 14); ol(['#8ac06a', '#e8b84a', '#c8a07a', '#6aa8d0', '#f28a2a', '#9ad06a'][i], 6); }
    person(0, FLOOR, HP, BAS(), pose('proud', t), { expr: 'smug' }, t); });
  card('48 AÑOS', 'OBSESIONADO CON LO SANO', seg(lt, 0.2, 0.5), 330); });
// P4 no fat, no sugar: cake and fries get crossed out, he pushes them away; veggies + vitamins pop in
sh(4, 0, (t, u, lt) => { CP([0, 560, 1.05], [20, 580, 1.2], u); kitchen(t); L(1, () => { person(-200, FLOOR, HP, BAS(), pose('no', t), { expr: 'angry', look: 0.7 }, t);
    const k1 = seg(lt, 0.4, 0.7), push = easeIn(seg(lt, 0.9, 1.6)); g.save(); g.translate(260 + push * 900, TOP - 10); rr(-90, -120, 180, 120, 20); ol('#f6c8d8', 6); rr(-90, -150, 180, 40, 16); ol('#fff', 6); circ(0, -170, 18); ol('#d23a32', 4); if (k1 > 0) { g.scale(back(k1), back(k1)); line([[-110, -170], [110, 20]], 26, '#e23b3b'); line([[110, -170], [-110, 20]], 26, '#e23b3b'); } g.restore();
    if (lt > 1.6) { const k = back(seg(lt, 1.6, 1.9)); for (let i = 0; i < 3; i++) carrot(220 + i * 90, TOP - 110, 0.7 * k, 0, t); bottle(520, TOP, 0.7 * k); } });
  popText('NADA DE GRASA NI AZÚCAR', 330, lt, 0.1, '#fff', 64); });
// P5 carrot is his favourite: in his garden, he pulls a huge carrot from the soil
sh(5, 0, (t, u, lt) => { CP([0, 520, 1.0], [0, 500, 1.15], u); garden(t); L(1, () => { const k = easeOut(seg(lt, 0.3, 1.2)); person(-120, 800, HP, BAS(), pose('carry', t, { armR: lerp(-0.9, -2.0, k), armL: lerp(0.9, 2.0, k), lean: -0.1 * k }), { expr: k > 0.5 ? 'grin' : 'determined' }, t);
    carrot(60, lerp(820, 460, k), 2.0, 0.3 - 0.3 * k, t); if (k > 0.2 && k < 0.9) puff(60, 790, 0.5, seg(lt, 0.4, 1.0), '#a07a50'); });
  popText('¡ALARGA LA VIDA!', 330, lt, dur(5) * 0.5, '#f28a2a', 92); });
// P6 buys a juicer: carrots fly into the machine, juice spurts into a jug that fills
sh(6, 0, (t, u, lt) => { CP([180, 560, 0.92], [200, 540, 1.0], u); kitchen(t); L(1, () => { juicer(300, TOP, 1.3, t); for (let i = 0; i < 4; i++) { const ph = (lt * 0.9 + i / 4) % 1; carrot(lerp(-100, 300, ph), TOP - 520 - Math.sin(ph * Math.PI) * 200, 0.7 * (1 - ph * 0.6), ph * 6 + i, t); }
    stream(540, TOP - 160, 600, TOP - 10, t); g.save(); g.translate(620, TOP); rr(-80, -220, 160, 220, 16); g.save(); g.clip(); g.fillStyle = '#f5932e'; const f = 220 * clamp(lt / dur(6)); g.fillRect(-80, -f, 160, f); g.restore(); rr(-80, -220, 160, 220, 16); ol(null, 7); g.strokeStyle = OUT; g.lineWidth = 7; g.stroke(); g.restore();
    person(-50, FLOOR, HP, BASH(), pose('crank', t), { expr: 'happy', look: 0.7 }, t); });
  handheld(t, 4); popText('MUCHO JUGO', 330, lt, dur(6) * 0.55, '#f28a2a', 100); }, 1);
// P7 breakfast, lunch, dinner: three glasses gulped one after another
sh(7, 0, (t, u, lt) => { CP([60, 480, 1.25], [60, 470, 1.35], u); kitchen(t, { night: u > 0.7 ? 1 : 0 }); L(1, () => { const i = Math.min(2, Math.floor(u * 3)), k = ease(seg((u * 3) % 1, 0.1, 0.5)); person(-60, FLOOR, HP, BASH(skinAt(0.1)), DRINK(t, k), { expr: 'happy' }, t); const [hx, hy] = handR(-60, FLOOR, k); glass(hx + 10, hy + 70, 0.55, 1 - k * 0.7, -2.2 * k);
    for (let j = 0; j < i; j++) glass(280 + j * 110, TOP, 0.6, 0.05); });
  screen(() => { const lab3 = ['DESAYUNO', 'COMIDA', 'CENA']; const i = Math.min(2, Math.floor(u * 3)); for (let j = 0; j <= i; j++) { const k = back(seg(u * 3 - j, 0, 0.25)); g.save(); g.translate(200 + j * 340, 320); g.scale(k, k); rr(-150, -50, 300, 100, 18); ol('#fbf7ea', 6); txt(lab3[j], 0, 0, 44, '#d2602a', 0); g.restore(); } }); });
// P8 but that wasn't the worst: snap zoom on a dark shelf, the pill bottle glows
sh(8, 0, (t, u, lt) => { CP([300, 380, 1.4], [400, 400, 2.4], u, easeOut); kitchen(t); L(1, () => { bottle(420, TOP, 1.0 + 0.05 * Math.sin(t * 10)); }); tint('#a01020', 0.25 * u); shakeAt(t, t - lt + 0.1, 20); popText('PERO ESO NO FUE LO PEOR', 1500, lt, 0.1, '#ff6b6b', 64); });
// P9 handfuls of vitamin A pills: bottle tips, pills pour into his palm, he swallows them
sh(9, 0, (t, u, lt) => { CP([60, 520, 1.1], [80, 480, 1.3], u); kitchen(t); L(1, () => { const k = ease(seg(lt, 0.1, 0.6)); bottle(320, TOP - 330 + 40 * k, 1.0, -2.0 * k);
    for (let i = 0; i < 14; i++) { const ph = (lt * 1.3 + i / 14) % 1; if (lt > 0.5) pill(200 + R(i) * 40 - ph * 60, TOP - 360 + ph * 180, 1, i + ph * 4); }
    const kk = ease(seg(u, 0.6, 0.9)); person(-60, FLOOR, HP, BASH(skinAt(0.2)), mixPose(pose('stand', t, { armR: -1.3, elbR: -0.5 }), DRINK(t, 1), kk), { expr: kk > 0.5 ? 'closed' : 'determined', look: 0.7 }, t); });
  popText('PASTILLAS DE VITAMINA A', 330, lt, 0.3, '#ffd23f', 64); });
// P10 10 days, 45 litres: calendar flips 1->10 while jugs stack up and the litre counter climbs
sh(10, 0, (t, u, lt) => { CP([0, 520, 1.0], [0, 520, 1.05], u); kitchen(t); L(1, () => { const n = Math.min(10, 1 + Math.floor(u * 10)); cal(-360, 120, 1.0, n); const jugs = Math.floor(u * 15); for (let i = 0; i < jugs; i++) { const c = i % 5, r = Math.floor(i / 5); g.save(); g.translate(60 + c * 130, TOP - r * 160); rr(-50, -150, 100, 150, 14); ol('#f5932e', 6); g.restore(); } });
  screen(() => { rr(170, 1360, 740, 160, 24); ol('#fbf7ea', 6); txt(Math.round(45 * clamp(u * 1.05)) + ' LITROS', W / 2, 1440, 90, '#d2602a', 0); }); });
// P11 his skin starts to change colour: close on his worried face in the mirror, tint creeping in
sh(11, 0, (t, u, lt) => { CP([0, 200, 1.3], [0, 180, 1.6], u); bathroom(t); L(1, () => mirror(0, 140, 560, 640, () => person(0, 900, 760, BASH(skinAt(0.1 + 0.3 * u)), pose('think', t), { expr: 'worried' }, t))); popText('SU PIEL CAMBIA', 1480, lt, 0.4, '#ffd23f', 90); });
// P12 yellow… then bright orange: he holds a carrot next to his face — same colour
sh(12, 0, (t, u, lt) => { CP([0, 420, 1.3], [0, 400, 1.55], u); kitchen(t); L(1, () => { const k = seg(u, 0.1, 0.8); person(-60, FLOOR, HP, BASH(skinAt(0.4 + 0.6 * k)), pose('stand', t, { armR: -1.0, elbR: -1.9 }), { expr: 'shock' }, t); carrot(150, FLOOR - 470, 1.3, 0.2, t); });
  screen(() => { const k = seg(u, 0.1, 0.8); txt(k < 0.5 ? 'AMARILLA…' : '¡NARANJA!', W / 2, 330, 110, k < 0.5 ? '#ffd23f' : '#f28a2a', 16); }); });
// P13 he thinks it's working: thumbs-up pose in the mirror, smiling, sparkles
sh(13, 0, (t, u, lt) => { CP([0, 300, 1.1], [0, 280, 1.25], u); bathroom(t); L(1, () => mirror(0, 140, 560, 640, () => { person(0, 900, 760, BASH(SKINO), pose('proud', t), { expr: 'grin' }, t); for (let i = 0; i < 6; i++) { const ph = (lt * 0.8 + i / 6) % 1; g.globalAlpha = 1 - ph; txt('✦', -220 + R(i) * 440, 400 - ph * 300 - R(i + 3) * 200, 50, '#fff', 0); g.globalAlpha = 1; } }));
  popText('«¡ESTÁ FUNCIONANDO!»', 1480, lt, 0.3, '#4cff8a', 80); });
// P14 here everything went wrong: he grabs his belly, red tint, snap zoom
sh(14, 0, (t, u, lt) => { CP([0, 520, 1.2], [0, 420, 1.7], u, easeOut); kitchen(t); L(1, () => person(0, FLOOR, HP, BASH(SKINO), mixPose(pose('stand', t), BELLY(t), seg(lt, 0, 0.4)), { expr: 'pain', sweat: true }, t)); tint('#a01020', 0.22 * u); shakeAt(t, t - lt + 0.1, 22); popText('AQUÍ TODO SALIÓ MAL', 470, lt, 0.1, '#ff6b6b', 76); });
// P15 vitamin A piles up in the liver: x-ray screen, yellow dots fill it, it throbs red
sh(15, 0, (t, u, lt) => { CP([-200, 360, 1.0], [-220, 340, 1.3], u); lab(t, { fill: seg(u, 0.05, 0.6), red: u > 0.6 }); popText('HÍGADO', 1480, lt, dur(15) * 0.55, '#ff6b6b', 110); });
// P16a he weakens and shuffles to bed
sh(16, 0, (t, u, lt) => { const x = lerp(400, -200, ease(u)); CP([x * 0.5, 560, 1.05], [x * 0.5, 560, 1.15], u); bedroom(t); L(1, () => person(x, FLOOR, HP, BASH(SKINO), mixPose(pose('walk', t * 0.5), BELLY(t), 0.4), { expr: 'pain', look: -0.6 }, t, true)); });
// P16b ...and doesn't get up: the bedside lamp clicks off, only the half-empty glass remains
sh(16, 0.55, (t, u, lt) => { camPath([420, 780, 1.6], [420, 760, 1.9], u); bedroom(t, { light: 1 - seg(lt, 0.5, 0.7) }); fx({ sepia: 0.2 }); });
// P17 the coroner: doctor taps the board "EXCESO DE VITAMINA A"
sh(17, 0, (t, u, lt) => { CP([0, 420, 1.0], [0, 440, 1.1], u); lab(t, { fill: 1, red: 1 }); L(1, () => person(330, FLOOR, HP, DOC, pose('point', t, { armR: -1.4 + 0.1 * Math.sin(t * 6) }), { expr: 'sad', look: -0.7 }, t, true)); card('FORENSE', 'EXCESO DE VITAMINA A', seg(lt, 0.3, 0.6), 1500); });
// P18 what should save him killed him: dusk kitchen, juicer off, a lone carrot rolls to the edge
sh(18, 0, (t, u, lt) => { CP([200, 560, 1.2], [250, 600, 1.5], u); kitchen(t, { night: 1 }); L(1, () => { juicer(420, TOP, 1.1, t, 0); const k = easeOut(seg(lt, 0.2, 2.0)); carrot(lerp(-200, 200, k), TOP - 34, 0.6, Math.PI / 2 + k * 6, t); glass(620, TOP, 0.7, 0.4); }); fx({ sepia: 0.3 }); });
// P19 question: big glass of juice fills, counter of glasses
sh(19, 0, (t, u, lt) => { camPath([0, 600, 1.05], [0, 620, 1.15], u, easeIn); kitchen(t); screen(() => { glass(W / 2, 1450, 4.2, 0.5 + 0.45 * seg(lt, 0.2, 2)); carrot(W / 2 + 300, 1300, 1.6, 0.3, t);
    const k = back(seg(lt, 0.3, 0.6)); g.save(); g.translate(W / 2, 420); g.scale(k, k); txt('¿CUÁNTOS VASOS', 0, -50, 78, '#ffd23f', 14); txt('AL DÍA?', 0, 50, 78, '#ffd23f', 14); g.restore(); }); tag(); });

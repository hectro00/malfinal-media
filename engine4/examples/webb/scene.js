// Matthew Webb — Canal de la Mancha 1875 / rápidos del Niágara 1883 (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, SKYT, SKYB, clouds, birds, ground, vign, crowdRow } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const WEBB = { skin: '#f0c39b', hair: '#3a2416', hairStyle: 'side', mustache: true, shirt: '#24385e', jacket: null, pants: '#24385e', shoes: '#f0c39b', seed: 1 };
const CAPT = { skin: '#f0c39b', hair: '#3a2416', hairStyle: 'side', mustache: true, hat: 'cap', hatColor: '#1f2a44', jacket: '#1f2a44', shirt: '#f4f4f4', pants: '#1f2a44', shoes: '#111', seed: 1 };
const PAL1 = { skin: '#e8b98f', hair: '#5a3b22', hairStyle: 'side', hat: 'bowler', jacket: '#5a4636', shirt: '#eee', pants: '#2a2a30', shoes: '#1b1b1b', mustache: true, seed: 2 };
const PAL2 = { skin: '#f5d2b3', hair: '#7a5a3a', hairStyle: 'curly', hat: 'top', jacket: '#3a4250', shirt: '#eee', pants: '#2a2a30', shoes: '#1b1b1b', seed: 3 };
const ROWER = { skin: '#c98e62', hair: '#141414', hairStyle: 'side', hat: 'cap', hatColor: '#7a2f2f', jacket: '#6b5a3a', shirt: '#ddd', pants: '#33404d', shoes: '#222', seed: 4 };
const SEA = '#2f7fa6', SEA2 = '#245f80', RIV = '#3f8fb8';
// ---------- water ----------
function waves(t, y0, col = SEA, amp = 18, sp = 1, w0 = -3000, w1 = 3000) {
  g.beginPath(); g.moveTo(w0, y0 + 3000); for (let x = w0; x <= w1; x += 40) g.lineTo(x, y0 + Math.sin(x * 0.012 + t * 2.4 * sp) * amp + Math.sin(x * 0.031 - t * 3.1 * sp) * amp * 0.4); g.lineTo(w1, y0 + 3000); g.closePath(); ol(col, 6);
  g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 6; g.lineCap = 'round';
  for (let i = 0; i < 34; i++) { const yy = y0 + 50 + R(i) * 1100, x = ((R(i + 3) * 5000 + t * 160 * sp * (0.5 + R(i + 5))) % 5000) - 2500, l = 70 + R(i + 7) * 130; g.beginPath(); g.moveTo(x, yy); g.quadraticCurveTo(x + l / 2, yy - 10, x + l, yy); g.stroke(); }
}
function foam(t, x, y, w, k = 1) { for (let i = 0; i < 12; i++) { const ph = (t * 0.8 + R(i)) % 1; g.globalAlpha = 0.85 * k * (1 - ph * 0.6); circ(x + (R(i + 1) - 0.5) * w + Math.sin(t * 3 + i) * 12, y + (R(i + 2) - 0.5) * 30 - ph * 20, 18 + R(i + 3) * 26); ol('#f4fbff', 3); } g.globalAlpha = 1; }
// swimmer: head + arms above the waterline wy (breaststroke cycle)
function swimmer(x, wy, h, t, o = {}) {
  const ph = t * (o.rate || 1.6) * Math.PI * 2, a = Math.sin(ph), sink = o.sink || 0;
  const P = pose('stand', t, { armL: 1.3 + a * 0.6, armR: -1.3 - a * 0.6, elbL: -0.6 - a * 0.4, elbR: 0.6 + a * 0.4, lean: o.lean || 0.15, bob: 0 });
  person(x, wy + h * (0.44 + sink) + Math.sin(ph) * 6, h, o.d || WEBB, P, { expr: o.expr || 'determined', look: o.look ?? 0.6, shadow: false }, t, !!o.flip);
  g.beginPath(); g.moveTo(x - h * 0.9, wy + h * (o.depth || 3)); for (let xx = x - h * 0.9; xx <= x + h * 0.9; xx += 20) g.lineTo(xx, wy + Math.sin(xx * 0.03 + t * 4) * 8); g.lineTo(x + h * 0.9, wy + h * (o.depth || 3)); g.lineTo(x - h * 0.9, wy + h * (o.depth || 3)); g.closePath(); g.fillStyle = o.col || SEA; g.fill();
  foam(t, x, wy + 4, h * 0.9, 0.6);
}
function boat(x, y, s = 1, rot = 0, col = '#8a5a34') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.beginPath(); g.moveTo(-260, -40); g.lineTo(260, -40); g.quadraticCurveTo(230, 60, 150, 70); g.lineTo(-170, 70); g.quadraticCurveTo(-240, 40, -260, -40); g.closePath(); ol(col, 7); line([[-250, -20], [250, -20]], 5, 'rgba(0,0,0,0.25)'); g.restore(); }
function cliffs(y, col = '#f3f0e6') { g.beginPath(); g.moveTo(-3000, y); g.lineTo(-3000, y - 520); for (let x = -3000; x <= 3000; x += 260) g.lineTo(x, y - 480 - R(x * 0.01) * 120); g.lineTo(3000, y); g.closePath(); ol(col, 6); g.fillStyle = '#7da35e'; g.beginPath(); g.moveTo(-3000, y - 520); for (let x = -3000; x <= 3000; x += 260) g.lineTo(x, y - 480 - R(x * 0.01) * 120); g.lineTo(3000, y - 640); g.lineTo(-3000, y - 640); g.closePath(); g.fill(); }
function ship(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 1.5) * 8); g.rotate(Math.sin(t * 1.2) * 0.02); g.scale(s, s); g.beginPath(); g.moveTo(-500, -120); g.lineTo(520, -120); g.lineTo(420, 60); g.lineTo(-440, 60); g.closePath(); ol('#2b2b33', 7); rr(-300, -230, 380, 110, 8); ol('#e9e2d0', 6); rr(-40, -420, 70, 200, 6); ol('#c0392b', 6); rr(-40, -420, 70, 40, 4); ol('#222', 5); for (let k = 0; k < 4; k++) { circ(-260 + k * 90, -175, 18); ol('#9cc0dc', 4); } g.restore(); }
function title(s, lt, y = 300, sz = 92, col = '#fff') { screen(() => { const a = seg(lt, 0.1, 0.4); g.globalAlpha = a; g.save(); g.translate(W / 2, y); g.scale(0.7 + 0.3 * back(seg(lt, 0.1, 0.45)), 0.7 + 0.3 * back(seg(lt, 0.1, 0.45))); txt(s, 0, 0, sz, col, 14); g.restore(); g.globalAlpha = 1; }); }
function rapids(t, y0, k = 1) { // white-water river below the falls
  g.fillStyle = RIV; g.fillRect(-3000, y0, 6000, 3000);
  for (let i = 0; i < 70; i++) { const x = ((R(i) * 5000 + t * 900 * k * (0.6 + R(i + 1))) % 5000) - 2500, y = y0 + 40 + R(i + 2) * 1400, s = 30 + R(i + 4) * 50; g.globalAlpha = 0.85; ell(x, y + Math.sin(t * 6 + i) * 10, s * 1.8, s * 0.6); ol('#eaf6fb', 4); }
  g.globalAlpha = 1;
  for (let i = 0; i < 9; i++) { const x = -2200 + i * 520 + Math.sin(t * 2 + i) * 40, y = y0 + Math.sin(t * 3 + i) * 30; g.beginPath(); g.moveTo(x - 220, y + 30); g.quadraticCurveTo(x, y - 130 - R(i) * 60, x + 220, y + 30); ol('#d6eef7', 6); }
}
function gorge(t) { sky('#8fb9d9', '#eaf2f7'); L(0.1, () => clouds(t, -1100, 4));
  L(0.3, () => { g.fillStyle = '#6a5a4a'; poly([[-3000, -900], [-700, -900], [-500, 400], [-3000, 400]]); ol('#6a5a4a', 6); poly([[3000, -900], [700, -900], [500, 400], [3000, 400]]); ol('#6a5a4a', 6); g.fillStyle = '#5f8a4f'; g.fillRect(-3000, -1000, 2300, 100); g.fillRect(700, -1000, 2300, 100); for (let i = 0; i < 6; i++) { tree(-2400 + i * 300, -900, 0.6, i, t); tree(900 + i * 300, -900, 0.6, i + 9, t); } });
  L(0.5, () => { line([[-800, -760], [800, -760]], 14, '#4a4a55'); for (let k = -7; k <= 7; k++) line([[k * 110, -760], [k * 110 + 20, -700]], 5, '#4a4a55'); g.strokeStyle = '#4a4a55'; g.lineWidth = 6; g.beginPath(); g.moveTo(-800, -860); g.quadraticCurveTo(0, -700, 800, -860); g.stroke(); });
}
function whirl(x, y, s, t, k = 1) { g.save(); g.translate(x, y); g.scale(s, s * 0.45); for (let r = 6; r > 0; r--) { g.beginPath(); for (let a = 0; a < 6.3; a += 0.2) { const rr2 = r * 90 + Math.sin(a * 3 + t * 2) * 10; g.lineTo(Math.cos(a + t * k * (1 + 1 / r)) * rr2, Math.sin(a + t * k * (1 + 1 / r)) * rr2); } g.closePath(); ol(r % 2 ? '#3a86ad' : '#4b9cc4', 5); }
  g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 10; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(0, 0, 120 + i * 90, t * 2.4 + i, t * 2.4 + i + 1.4); g.stroke(); } circ(0, 0, 60); ol('#1d4f6b', 5); g.restore(); }
function matchbox(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-300, -200, 600, 400, 18); ol('#e8c34a', 8); rr(-270, -170, 540, 340, 12); ol('#c0392b', 6); circ(-130, 0, 120); ol('#f3efe2', 6); g.save(); circ(-130, 0, 118); g.clip(); person(-130, 260, 330, CAPT, pose('proud', t), { expr: 'smug', shadow: false }, t); g.restore(); txt('CAPTAIN', 90, -60, 54, '#f3efe2', 8); txt('WEBB', 90, 20, 90, '#ffd23f', 10); txt('MATCHES', 90, 100, 40, '#f3efe2', 6); g.restore(); }
function beach(t, y) { sky('#ffd7a8', '#fff1d8'); L(0.08, () => { circ(-300, y - 700, 140); ol('#ffcf6b', 0); }); L(0.15, () => clouds(t, -1100, 4)); L(0.6, () => waves(t, y - 200, SEA, 14, 0.6)); L(1, () => { g.beginPath(); g.moveTo(-3000, y); for (let x = -3000; x <= 3000; x += 100) g.lineTo(x, y - 30 + Math.sin(x * 0.004) * 30); g.lineTo(3000, y + 3000); g.lineTo(-3000, y + 3000); g.closePath(); ol('#ead7a6', 6); }); }
function tankSet(t, o = {}) { // Victorian aquarium hall with a glass tank
  g.fillStyle = '#3a2f45'; g.fillRect(-4000, -4000, 8000, 8000);
  L(0.4, () => { for (let k = -4; k <= 4; k++) { rr(k * 520 - 40, -1400, 80, 2200, 10); ol('#c9b48a', 6); g.beginPath(); g.arc(k * 520 + 260, -1400, 260, Math.PI, 0); g.strokeStyle = '#c9b48a'; g.lineWidth = 30; g.stroke(); } for (let i = 0; i < 5; i++) lamp(-1000 + i * 500, 800, 1.1, 1); });
  L(1, () => { g.fillStyle = '#7a5a40'; g.fillRect(-3000, 700, 6000, 2000); line([[-3000, 700], [3000, 700]], 7);
    rr(-520, 100, 1040, 600, 10); ol('rgba(140,210,235,0.75)', 10); g.fillStyle = 'rgba(60,140,180,0.55)'; g.fillRect(-515, 200, 1030, 495);
    const fy = 200 + Math.sin(t * 1.2) * 8; g.save(); g.translate(0, fy); g.rotate(-Math.PI / 2); person(0, 210, 420, WEBB, pose('stand', t, { armL: 0.6, armR: -0.6 }), { expr: o.expr || 'closed', shadow: false }, t); g.restore();
    g.fillStyle = 'rgba(60,140,180,0.35)'; g.fillRect(-515, 212, 1030, 483); line([[-515, 200 + Math.sin(t * 2) * 4], [515, 200 - Math.sin(t * 2) * 4]], 5, '#eaf6fb'); });
}
function mapSet(t, k) { L(1, () => mapW(t, k)); }
function mapW(t, k) { g.fillStyle = '#6fa8c9'; g.fillRect(-3000, -3000, 6000, 6000); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 5; for (let i = 0; i < 18; i++) { const y = -1200 + i * 150; g.beginPath(); g.moveTo(-1500, y); for (let x = -1500; x <= 1500; x += 100) g.lineTo(x, y + Math.sin(x * 0.01 + t + i) * 10); g.stroke(); }
  g.beginPath(); g.moveTo(-1500, -1500); g.lineTo(600, -1500); g.lineTo(500, -900); g.lineTo(300, -620); g.lineTo(-100, -540); g.lineTo(-600, -600); g.lineTo(-1500, -560); g.closePath(); ol('#a9c98a', 7);
  g.beginPath(); g.moveTo(-1500, 1500); g.lineTo(-1500, 200); g.lineTo(-400, 260); g.lineTo(200, 120); g.lineTo(700, 60); g.lineTo(1500, 0); g.lineTo(1500, 1500); g.closePath(); ol('#d9c78f', 7);
  txt('INGLATERRA', -500, -900, 80, '#fff', 10); txt('FRANCIA', 200, 520, 80, '#fff', 10); circ(300, -620, 18); ol('#c0392b', 5); txt('Dóver', 420, -680, 50, '#fff', 8); circ(560, 80, 18); ol('#c0392b', 5); txt('Calé', 680, 20, 50, '#fff', 8);
  g.setLineDash([30, 22]); g.strokeStyle = '#ffd23f'; g.lineWidth = 14; g.beginPath(); g.moveTo(300, -620); for (let i = 1; i <= 30 * k; i++) { const v = i / 30; g.lineTo(lerp(300, 560, v) + Math.sin(v * 9) * 90, lerp(-620, 80, v)); } g.stroke(); g.setLineDash([]);
  if (k > 0) { const v = k, x = lerp(300, 560, v) + Math.sin(v * 9) * 90, y = lerp(-620, 80, v); circ(x, y, 26); ol('#f0c39b', 6); }
}
// ---------- shot table ----------
// P0 hook: Webb in the white-water rapids, a wave lifts him (payoff tease in motion)
sh(0, 0, (t, u, lt) => { camTo(60, 180 + Math.sin(t * 2) * 20, 1.15, Math.sin(t * 1.7) * 0.04); handheld(t, 10); gorge(t); L(0.8, () => rapids(t, 300, 1.3)); L(1, () => { swimmer(60 + Math.sin(t * 1.3) * 60, 480 + Math.sin(t * 3) * 70, 720, t, { col: RIV, expr: 'scared', rate: 2.4 }); foam(t, 0, 560, 900, 1); }); shakeAt(t, 0.15, 26); }, 1);
// P1 England 1875: captain on the dock in front of his steamship
sh(1, 0, (t, u, lt) => { camPath([0, 300, 1.0], [120, 320, 1.2], u); sky(SKYT, SKYB); L(0.1, () => clouds(t, -1000, 5)); L(0.25, () => cliffs(160)); L(0.5, () => { waves(t, 160, SEA, 10, 0.5); ship(-200, 160, 1.0, t); birds(t, -600, -500, 4, 1, 90); });
  L(1, () => { g.fillStyle = '#8a6a4a'; g.fillRect(-3000, 640, 6000, 600); line([[-3000, 640], [3000, 640]], 6); for (let k = -8; k <= 8; k++) line([[k * 220, 640], [k * 220, 900]], 5, 'rgba(0,0,0,0.2)'); person(260, 660, 620, CAPT, pose('proud', t), { expr: 'smug', look: -0.5 }, t, true); });
  title('INGLATERRA · 1875', lt); });
// P2 the map: dotted path tries to cross; NADIE
sh(2, 0, (t, u, lt) => { camPath([0, -300, 0.62], [250, -250, 0.8], u); mapSet(t, seg(u, 0.1, 0.75)); screen(() => { if (u > 0.65) { const k = back(seg(u, 0.65, 0.8)); g.save(); g.translate(W / 2, H - 520); g.rotate(-0.08); g.scale(k, k); rr(-330, -80, 660, 160, 16); ol('#c0392b', 8); txt('NADIE LO HA LOGRADO', 0, 0, 56, '#fff', 0); g.restore(); } }); });
// P3 first attempt: a big wave pushes him back to the boat
sh(3, 0, (t, u, lt) => { const k = seg(u, 0.35, 0.8), sx = lerp(300, -150, easeOut(k)); camTo(lerp(250, 0, k), 200, 1.0, Math.sin(t) * 0.04); handheld(t, 8); sky('#7f98ad', '#c9d6df'); L(0.1, () => clouds(t * 2, -1100, 6, 1.2)); L(0.5, () => { waves(t, 120, SEA2, 30, 1.6); });
  L(1, () => { boat(-420, 330 + Math.sin(t * 2) * 16, 1, Math.sin(t * 1.8) * 0.06); person(-470, 300 + Math.sin(t * 2) * 16, 380, ROWER, pose('point', t, { armR: -1.0 }), { expr: 'worried', look: 0.8 }, t); swimmer(sx, 330, 460, t, { col: SEA2, expr: k > 0.2 ? 'pain' : 'determined', flip: true });
    const wx = lerp(900, 100, easeIn(seg(u, 0.2, 0.55))); g.beginPath(); g.moveTo(wx - 500, 400); g.quadraticCurveTo(wx - 100, 400, wx, 40); g.quadraticCurveTo(wx + 120, -40, wx + 200, 60); g.quadraticCurveTo(wx + 140, 260, wx + 600, 400); g.closePath(); ol('#3a8fb8', 7); foam(t, wx + 40, 40, 260, 1); });
  screen(() => { if (u > 0.7) { g.globalAlpha = seg(u, 0.7, 0.8); txt('INTENTO 1  ✗', W / 2, 330, 96, '#ff6b5a', 14); g.globalAlpha = 1; } }); shakeAt(t, t - lt + dur(3) * 0.45, 22); }, 1);
// P4 Dover pier: he dives in
sh(4, 0, (t, u, lt) => { const k = seg(u, 0.4, 0.8); camPath([0, 180, 1.0], [180, 320, 1.15], u); sky(SKYT, SKYB); L(0.1, () => clouds(t, -1000, 5)); L(0.25, () => cliffs(100)); L(0.6, () => waves(t, 420, SEA, 12, 0.6));
  L(1, () => { rr(-1600, 300, 1700, 60, 6); ol('#9b8566', 6); for (let k2 = 0; k2 < 8; k2++) rr(-1500 + k2 * 200, 360, 30, 400, 4), ol('#6e5a44', 5); crowdRow(t, -1300, 300, 4, 380, 220, { pose: () => 'clap', expr: () => 'happy', look: 0.6 });
    if (k <= 0) person(0, 300, 420, WEBB, pose('crouch', t, { armL: 2.6, armR: -2.6 }), { expr: 'determined', look: 0.6 }, t);
    else if (k < 1) { const x = lerp(0, 300, k), y = 300 - Math.sin(k * Math.PI) * 220 + k * 160; g.save(); g.translate(x, y - 160); g.rotate(lerp(0, 2.4, k)); person(0, 160, 420, WEBB, pose('leap'), { expr: 'determined' }, t); g.restore(); }
    else { puff(320, 440, 1.2, seg(u, 0.8, 1), '#eaf6fb'); swimmer(360 + (u - 0.8) * 300, 440, 300, t); } });
  title('DÓVER · 24 AGOSTO', lt, 300, 80); });
// P5 porpoise grease: rubs it from a jar, shiny glints
sh(5, 0, (t, u, lt) => { camPath([0, 240, 1.25], [0, 200, 1.5], u); sky(SKYT, SKYB); L(0.25, () => cliffs(100)); L(0.6, () => waves(t, 420, SEA, 12, 0.6));
  L(1, () => { rr(-1600, 600, 3200, 60, 6); ol('#9b8566', 6); const rub = Math.sin(t * 9); person(0, 620, 640, WEBB, pose('stand', t, { armR: -0.9 + rub * 0.25, elbR: 2.0, armL: 0.5, elbL: -1.4 }), { expr: 'smug', look: 0.5, hold: (hR, hL) => { g.save(); g.translate(hL[0] + 10, hL[1] - 30); rr(-22, -34, 44, 56, 8); ol('#d8d2c0', 5); rr(-25, -42, 50, 12, 4); ol('#6e5a44', 5); g.restore(); } }, t);
    for (let i = 0; i < 6; i++) { const ph = (t * 1.3 + R(i)) % 1; g.globalAlpha = Math.sin(ph * Math.PI); txt('✦', (R(i + 2) - 0.5) * 260, 220 + R(i + 4) * 280, 50, '#fffbe0', 4); } g.globalAlpha = 1; });
  screen(() => { if (u > 0.25) { const k = back(seg(u, 0.25, 0.4)); g.save(); g.translate(W / 2, 360); g.scale(k, k); rr(-360, -70, 720, 140, 16); ol('#f3efe2', 8); txt('GRASA DE MARSOPA', 0, 0, 58, '#5a3b22', 0); g.restore(); } }); });
// P6 breaststroke hour after hour (follow cam + clock)
sh(6, 0, (t, u, lt) => { const x = lt * 140; camTo(x, 260, 1.1, Math.sin(t * 1.1) * 0.03); sky(SKYT, '#f2d6b0'); L(0.1, () => clouds(t, -1000, 5)); L(0.6, () => waves(t, 300, SEA, 16, 0.8)); L(1, () => { boat(x - 600, 360 + Math.sin(t * 2) * 12, 0.9, Math.sin(t * 1.5) * 0.05); person(x - 640, 330 + Math.sin(t * 2) * 12, 340, ROWER, pose('crank', t), { expr: 'neutral', look: 0.8 }, t); swimmer(x, 360, 560, t); });
  screen(() => { const hrs = Math.floor(1 + 11 * u); g.save(); g.translate(W - 190, 330); circ(0, 0, 110); ol('#f3efe2', 8); line([[0, 0], [Math.sin(u * 22) * 80, -Math.cos(u * 22) * 80]], 8); line([[0, 0], [Math.sin(u * 2) * 55, -Math.cos(u * 2) * 55]], 10); g.restore(); txt(`${hrs} h`, W - 190, 500, 70, '#ffd23f', 10); }); });
// P7 night: jellyfish sting, then brandy from the boat, keeps going
sh(7, 0, (t, u, lt) => { const sting = dur(7) * 0.28; camPath([0, 300, 1.2], [80, 300, 1.3], u); sky('#141a35', '#2f3b66'); L(0.06, () => { circ(400, -700, 110); ol('#f4ecc8', 0); for (let i = 0; i < 30; i++) { circ(-1400 + R(i) * 2800, -1200 + R(i + 1) * 900, 4); ol('#fff', 0); } }); L(0.6, () => waves(t, 300, '#1f4a66', 16, 0.8));
  L(1, () => { const hurt = lt > sting && lt < sting + 1.2; const cup = u > 0.55; boat(-420, 360 + Math.sin(t * 2) * 12, 0.9, Math.sin(t * 1.5) * 0.05); person(-440, 330 + Math.sin(t * 2) * 12, 360, ROWER, cup ? pose('point', t, { armR: -1.4 }) : pose('stand', t), { expr: 'worried', look: 0.8, hold: cup ? (hR) => { rr(hR[0] - 18, hR[1] - 50, 36, 46, 6); ol('#c9822f', 4); } : null }, t);
    swimmer(80, 360, 520, t, { col: '#1f4a66', expr: hurt ? 'pain' : (cup ? 'determined' : 'neutral'), flip: true });
    const jy = lerp(700, 460, easeOut(seg(lt, 0, sting))); g.globalAlpha = 0.85; g.beginPath(); g.arc(220, jy, 70, Math.PI, 0); ol('rgba(230,160,230,0.85)', 5); for (let k = 0; k < 5; k++) line([[160 + k * 30, jy], [160 + k * 30 + Math.sin(t * 4 + k) * 12, jy + 110]], 5, 'rgba(230,160,230,0.9)'); g.globalAlpha = 1;
    if (hurt) { txt('¡AY!', 260, 0, 110, '#ffd23f', 12); for (let k = 0; k < 6; k++) line([[140, 250], [140 + Math.cos(k) * 120, 250 + Math.sin(k) * 120]], 6, '#ffd23f'); } });
  shakeAt(t, t - lt + sting, 24); }, 1);
// P8 dawn: he reaches the sand at Calais, people run in, ≈22 h
sh(8, 0, (t, u, lt) => { const k = seg(u, 0, 0.45); camPath([-100, 220, 1.0], [100, 260, 1.15], u); beach(t, 600);
  L(1, () => { if (k < 1) swimmer(lerp(-500, -100, k), 400, 380, t, { depth: 0.45, flip: true, look: 0.8, rate: 1.2 }); else person(-80, 640, 440, WEBB, pose('crouch', t, { lean: 0.35 }), { expr: 'closed', sweat: true }, t, true);
    crowdRow(t, 200, 640, 3, 420, 230, { pose: () => (u > 0.5 ? 'clap' : 'run'), expr: () => 'happy', look: -0.8, noflip: true }); });
  screen(() => { if (u > 0.5) { const kk = back(seg(u, 0.5, 0.65)); g.save(); g.translate(W / 2, 330); g.scale(kk, kk); txt('¡EL PRIMERO!', 0, 0, 110, '#ffd23f', 14); txt('≈ 22 horas', 0, 120, 70, '#fff', 10); g.restore(); } }); });
// P9 hero: his face on a matchbox, crowd flags
sh(9, 0, (t, u, lt) => { camTo(0, 0, lerp(0.8, 1.0, ease(u)), Math.sin(t) * 0.03); g.fillStyle = '#5a3f2e'; g.fillRect(-4000, -4000, 8000, 8000); L(1, () => { matchbox(0, -60, lerp(1.1, 1.3, u), t); for (let i = 0; i < 8; i++) { const ph = (t * 0.5 + R(i)) % 1; g.globalAlpha = 1 - ph; txt('★', -600 + R(i + 1) * 1200, 600 - ph * 900, 60, '#ffe14d', 6); } g.globalAlpha = 1; crowdRow(t, -800, 1100, 6, 420, 320, { pose: () => 'clap', expr: () => 'happy' }); }); });
// P10 fame doesn't pay the bills: empty pockets, bills fly away
sh(10, 0, (t, u, lt) => { camPath([0, 260, 1.3], [0, 230, 1.5], u); g.fillStyle = '#6b5a4a'; g.fillRect(-4000, -4000, 8000, 8000); L(0.5, () => { rr(-700, -500, 600, 500, 10); ol('#e9e2d0', 8); line([[-400, -500], [-400, 0]], 6); line([[-700, -250], [-100, -250]], 6); }); L(1, () => { g.fillStyle = '#8a6a4a'; g.fillRect(-3000, 640, 6000, 800); line([[-3000, 640], [3000, 640]], 6);
  person(0, 660, 620, CAPT, pose('stand', t, { armL: 0.5, armR: -0.5, elbL: -0.3, elbR: 0.3 }), { expr: 'sad', look: 0.2 }, t); for (const sx of [-1, 1]) { rr(sx * 60 - 30, 340, 60, 50, 8); ol('#e9e2d0', 5); }
  for (let i = 0; i < 4; i++) { const ph = (lt * 0.6 + i * 0.25) % 1; g.save(); g.translate(400 + ph * 700, 200 - ph * 500 + Math.sin(ph * 12 + i) * 40); g.rotate(ph * 6); rr(-70, -36, 140, 72, 6); ol('#e9e2d0', 5); txt('FACTURA', 0, 0, 26, '#c0392b', 0); g.restore(); } }); });
// P11 floating in a glass tank for days, the public watches; counter 60 h
sh(11, 0, (t, u, lt) => { camPath([0, 300, 0.85], [0, 340, 1.0], u); tankSet(t); L(1.1, () => crowdRow(t, -900, 1150, 6, 520, 360, { pose: (i) => (i % 2 ? 'point' : 'stand'), expr: () => 'smile', look: 0 })); screen(() => { rr(W - 330, 200, 270, 130, 18); ol('rgba(20,20,30,0.75)', 6); txt(`${Math.round(60 * ease(u))} h`, W - 195, 265, 80, '#ffd23f', 0); }); });
// P12 1883: Niagara Falls
sh(12, 0, (t, u, lt) => { camPath([0, -300, 0.6], [0, -150, 0.75], u); sky('#8fb9d9', '#eaf2f7'); L(0.08, () => clouds(t, -1300, 5)); L(0.3, () => { g.fillStyle = '#5f8a4f'; g.fillRect(-3000, -700, 6000, 200); });
  L(0.6, () => { g.fillStyle = RIV; g.fillRect(-3000, -540, 6000, 60); poly([[-1400, -500], [1400, -500], [1400, 600], [-1400, 600]]); ol('#e8f6fc', 6); g.save(); poly([[-1400, -500], [1400, -500], [1400, 600], [-1400, 600]]); g.clip(); g.strokeStyle = 'rgba(80,160,200,0.55)'; g.lineWidth = 14; for (let i = 0; i < 55; i++) { const x = -1400 + i * 52, off = (t * 900 + R(i) * 1100) % 1100; line([[x, -500 + off - 300], [x + 4, -500 + off]], 14, 'rgba(80,160,200,0.55)'); } g.restore(); });
  L(0.8, () => { g.fillStyle = RIV; g.fillRect(-3000, 600, 6000, 3000); for (let i = 0; i < 14; i++) { const ph = (t * 0.15 + R(i)) % 1; g.globalAlpha = 0.5 * Math.sin(ph * Math.PI); circ((R(i + 1) - 0.5) * 2600, 620 - ph * 300, 90 + R(i + 2) * 120); ol('#f4fbff', 0); } g.globalAlpha = 1; });
  title('NIÁGARA · 1883', lt); });
// P13 below the falls the river runs into the whirlpool (pan down + spiral)
sh(13, 0, (t, u, lt) => { camPath([0, 0, 0.7], [0, 700, 0.8], u); gorge(t); L(0.8, () => { rapids(t, 300, 1.5); whirl(0, 1300, 1.6, t, 1.6); }); screen(() => { if (u > 0.55) { g.globalAlpha = seg(u, 0.55, 0.7); txt('REMOLINO', W / 2, H - 420, 100, '#fff', 14); g.globalAlpha = 1; } }); });
// P14 friends beg him; he turns away
sh(14, 0, (t, u, lt) => { camPath([0, 220, 1.15], [60, 240, 1.3], u); gorge(t); L(0.8, () => rapids(t, 300, 1.2)); L(1, () => { g.fillStyle = '#7a6a55'; g.fillRect(-3000, 600, 6000, 900); line([[-3000, 600], [3000, 600]], 6);
  person(-330, 620, 520, PAL1, pose('plead', t), { expr: 'worried', look: 0.8, talk: true }, t); person(-80, 620, 500, PAL2, pose('plead', t + 0.3), { expr: 'scared', look: 0.8 }, t); person(330, 620, 560, WEBB, pose('no', t), { expr: u > 0.5 ? 'determined' : 'smug', look: u > 0.5 ? 0.9 : -0.7 }, t, u > 0.5); }); });
// P15 the rowboat drops him off: he jumps in (splash)
sh(15, 0, (t, u, lt) => { const j = dur(15) * 0.55, d = lt - j; camPath([-100, 260, 1.05], [100, 300, 1.15], u); gorge(t); L(0.8, () => rapids(t, 380, 1.0));
  L(1, () => { boat(-200, 470 + Math.sin(t * 2) * 12, 0.95, Math.sin(t * 1.7) * 0.05); person(-330, 440 + Math.sin(t * 2) * 12, 360, ROWER, pose('crank', t), { expr: 'worried', look: 0.8 }, t);
    if (d < 0) person(-40, 440 + Math.sin(t * 2) * 12, 400, WEBB, pose(d > -0.5 ? 'crouch' : 'stand', t, d > -0.5 ? { armL: 2.6, armR: -2.6 } : {}), { expr: 'determined', look: 0.8 }, t);
    else if (d < 0.6) { const k = d / 0.6; g.save(); g.translate(lerp(-40, 320, k), 280 - Math.sin(k * Math.PI) * 200 + k * 220); g.rotate(k * 2.4); person(0, 160, 400, WEBB, pose('leap'), { expr: 'determined' }, t); g.restore(); }
    else { puff(330, 520, 1.4, clamp((d - 0.6) * 2), '#eaf6fb'); } });
  shakeAt(t, t - lt + j + 0.6, 20); }, 1);
// P16 the first waves toss him up like a cork
sh(16, 0, (t, u, lt) => { const y = 380 - Math.abs(Math.sin(lt * 2.6)) * 260; camTo(0, y * 0.6 + 120, 1.1, Math.sin(t * 2) * 0.06); handheld(t, 12); gorge(t); L(0.8, () => rapids(t, 420, 1.6)); L(1, () => { swimmer(Math.sin(lt * 1.6) * 120, y + 140, 560, t, { col: RIV, expr: 'scared', rate: 2.4 }); foam(t, 0, y + 160, 600, 1); });
  screen(() => { if (u > 0.3) { g.globalAlpha = seg(u, 0.3, 0.45); txt('¡COMO UN CORCHO!', W / 2, 330, 84, '#fff', 14); g.globalAlpha = 1; } }); }, 1);
// P17 ...and the river swallows him: a huge wave covers the swimmer, only foam left
sh(17, 0, (t, u, lt) => { const k = seg(u, 0.1, 0.5); camTo(0, 300, 1.1); handheld(t, 14); gorge(t); L(0.8, () => rapids(t, 420, 1.8));
  L(1, () => { if (k < 0.6) swimmer(0, 520, 560, t, { col: RIV, expr: 'shock', rate: 3, sink: k * 0.5 }); const wx = lerp(-1400, 200, easeIn(k)); g.beginPath(); g.moveTo(wx - 900, 1200); g.lineTo(wx - 900, 700); g.quadraticCurveTo(wx - 200, 600, wx + 200, 200); g.quadraticCurveTo(wx + 420, 60, wx + 560, 300); g.quadraticCurveTo(wx + 500, 700, wx + 1100, 1200); g.closePath(); ol('#3a86ad', 7); foam(t, wx + 260, 200, 400, 1); if (k >= 1) foam(t, 0, 520, 700, 1); }); shakeAt(t, t - lt + dur(17) * 0.4, 34); }, 1);
// P18 the man who beat the sea was 35: dusk, empty calm river, his cap floating; portrait
sh(18, 0, (t, u, lt) => { camPath([0, 300, 1.0], [0, 260, 1.2], u); fx({ sepia: 0.6 }); gorge(t); L(0.8, () => { waves(t, 420, RIV, 8, 0.3); whirl(300, 800, 0.8, t, 0.4); }); screen(() => { g.fillStyle = 'rgba(10,8,20,0.35)'; g.fillRect(0, 0, W, H);
  const k = back(seg(u, 0.1, 0.35)); g.save(); g.translate(W / 2, H / 2 - 80); g.scale(k, k); rr(-260, -330, 520, 660, 14); ol('#c9a24a', 10); rr(-220, -290, 440, 520, 8); ol('#e9e2d0', 6); g.save(); rr(-220, -290, 440, 520, 8); g.clip(); person(0, 420, 620, CAPT, pose('stand', t), { expr: 'neutral', shadow: false }, t); g.restore(); txt('1848 – 1883', 0, 280, 56, '#3a2416', 0); g.restore(); if (u > 0.45) { g.globalAlpha = seg(u, 0.45, 0.6); txt('35 AÑOS', W / 2, H - 380, 110, '#ffd23f', 14); g.globalAlpha = 1; } }); });
// P19 question: split choice — jump (rapids) or keep the record (trophy) — then push in on the rapids (loop to hook)
sh(19, 0, (t, u, lt) => { camPath([60, 200, 1.0], [60, 300, 1.6], u, easeIn); gorge(t); L(0.8, () => rapids(t, 300, 1.3)); L(1, () => swimmer(60, 480, 720, t, { col: RIV, expr: 'determined', rate: 2 }));
  screen(() => { const a = seg(u, 0.05, 0.25) * (1 - seg(u, 0.85, 1)); g.globalAlpha = a; rr(80, 220, 420, 150, 20); ol('#c0392b', 8); txt('¿SALTAR?', 290, 295, 70, '#fff', 0); rr(W - 500, 220, 420, 150, 20); ol('#2e8b57', 8); txt('¿RÉCORD?', W - 290, 295, 70, '#fff', 0); g.globalAlpha = 1; }); });

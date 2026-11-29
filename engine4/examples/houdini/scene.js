// Houdini — Montreal 22 oct 1926 golpes en el abdomen (camerino), apendicitis, función en Detroit, murió 31 oct 1926 (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, puff, speedLines, sky, wind, lamp, building } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds, ground, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const HOU = { skin: '#f0c8a4', hair: '#2b1d14', hairStyle: 'curly', shirt: '#f6f2ea', coat: '#22222c', pants: '#22222c', shoes: '#111', tie: '#b2242a', seed: 3 };
const HOUT = { skin: '#f0c8a4', hair: '#2b1d14', hairStyle: 'curly', shirt: '#f6f2ea', pants: '#2a3a5a', shoes: '#111', seed: 3 }; // shirt-sleeves, for the tank
const STU = (i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62'][i % 3], hair: ['#5a3b22', '#7a5a3a', '#141414'][i % 3], hairStyle: 'side', shirt: '#f4ecd8', coat: ['#6b2f3a', '#2f4a6a', '#3a5a3a'][i % 3], pants: '#3a3a40', shoes: '#222', tie: ['#ffd23f', '#e8e0cc', '#b2242a'][i % 3], glasses: i === 0, seed: 40 + i });
const MGR = { skin: '#e8b98f', hair: '#999', hairStyle: 'bald', hat: 'bowler', hatColor: '#3a3028', coat: '#5a4636', pants: '#3a3028', shoes: '#222', mustache: true, seed: 60 };
const DOC = { skin: '#e0a97f', hair: '#5a3b22', hairStyle: 'side', coat: '#f4f6f8', pants: '#d8dce0', shoes: '#222', glasses: true, mustache: true, seed: 61 };
const FLOOR = 960, HP = 560;
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #47', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function card(s1, s2, a, y = 330) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(110, y - 80, 860, 160, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y - 22, 56, '#24365e', 0); if (s2) txt(s2, W / 2, y + 42, 38, '#b2242a', 0, 'center', '700'); g.globalAlpha = 1; }); }
function tint(c, a) { if (a <= 0) return; screen(() => { g.fillStyle = c; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); }
function star(x, y, s, k, col = '#ffd23f', word = 'POW') { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * back(k), s * back(k)); g.rotate(-0.15); const pts = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, r = i % 2 ? 70 : 130; pts.push([Math.cos(a) * r * 1.3, Math.sin(a) * r]); } poly(pts); ol(col, 8); txt(word, 0, 0, 64, '#b2242a', 0); g.restore(); }
function sweat(x, y, t, s = 1) { for (let k = 0; k < 4; k++) { const ph = (t * 1.4 + k / 4) % 1; g.globalAlpha = 1 - ph; g.beginPath(); const xx = x + (k - 1.5) * 40 * s, yy = y + ph * 120 * s; g.moveTo(xx, yy - 18 * s); g.quadraticCurveTo(xx + 12 * s, yy, xx, yy + 8 * s); g.quadraticCurveTo(xx - 12 * s, yy, xx, yy - 18 * s); ol('#9ad0e8', 3); } g.globalAlpha = 1; }
function fist(x, y, s, flip = false) { g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); rr(-200, -36, 170, 72, 30); ol('#6b2f3a', 6); rr(-40, -48, 100, 96, 34); ol('#f2c9a0', 7); for (let i = 0; i < 3; i++) line([[20, -26 + i * 26], [50, -26 + i * 26]], 4); g.restore(); }
function chains(x, y, s, a = 1) { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); for (let i = 0; i < 9; i++) { ell(-120 + i * 30, Math.sin(i) * 10, 18, 12, i % 2 ? 0 : 1.2); ol(null, 0); g.strokeStyle = '#9aa0a8'; g.lineWidth = 9; g.stroke(); } g.restore(); }
// sets
function stage(t, o = {}) { // theatre stage: red curtains, footlights, crowd silhouettes in front
  g.fillStyle = '#2a1a2a'; g.fillRect(0, 0, W, H);
  L(0.4, () => { rr(-2000, -1400, 4000, 2400, 0); ol('#3a1f2f', 0); for (let i = 0; i < 6; i++) { const a = 0.08 + 0.04 * Math.sin(t * 1.5 + i); g.globalAlpha = a; poly([[-700 + i * 280, -1300], [-760 + i * 280 - 200, FLOOR], [-640 + i * 280 + 200, FLOOR]]); ol('#fff3c0', 0); } g.globalAlpha = 1;
    rr(-1400, -1300, 2800, 200, 0); ol('#8a1a24', 6); for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(-1300 + i * 200, -1100, 100, 0, Math.PI); ol('#a82230', 5); }
    txt(o.sign || 'JUDINI', 0, -1200, 110, '#ffd23f', 10); });
  L(1, () => { const c = o.curtain ?? 0; for (const sd of [-1, 1]) { const w = 520 + c * 780; rr(sd < 0 ? -1700 : 1700 - w, -1300, w, 2400, 0); ol('#b2242a', 7); for (let i = 1; i < 6; i++) { const x = sd < 0 ? -1700 + w * i / 6 : 1700 - w * i / 6; line([[x, -1300], [x + Math.sin(t * 2 + i) * 10, FLOOR]], 5, 'rgba(60,10,20,0.6)'); } }
    g.fillStyle = '#7a4a2a'; g.fillRect(-4000, FLOOR - 20, 8000, 260); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7); for (let i = 0; i < 12; i++) { circ(-1100 + i * 200, FLOOR + 30, 18); ol('#fff3a0', 4); } });
  L(1.25, () => { if (o.crowd !== false) crowdRow(t, -1300, FLOOR + 700, 12, 520, 230, { pose: (i) => o.clap ? 'clap' : (i % 3 ? 'stand' : 'point'), expr: () => o.clap ? 'happy' : 'shock' }); });
}
function tank(x, y, s, t, o = {}) { // water torture cell (own simple design)
  g.save(); g.translate(x, y); g.scale(s, s); rr(-170, -620, 340, 620, 10); ol('rgba(120,190,230,0.55)', 9);
  for (let i = 0; i < 6; i++) { const ph = (t * 0.7 + i / 6) % 1; circ(-100 + R(i) * 200, -40 - ph * 520, 8 + R(i + 1) * 8); ol('rgba(255,255,255,0.6)', 3); }
  rr(-200, -660, 400, 50, 8); ol('#6a5a4a', 7); rr(-200, -10, 400, 40, 8); ol('#6a5a4a', 7); if (o.lid !== 0) { rr(-190, -700, 380, 40, 8); ol('#c9a24a', 6); } g.restore(); }
function dressing(t, o = {}) { // Montreal dressing room: mirror with bulbs, couch, posters, door
  g.fillStyle = '#e8d4b0'; g.fillRect(0, 0, W, H);
  L(0.6, () => { rr(-1600, -1300, 3200, 2400, 0); ol('#d8b890', 0); for (let i = -6; i < 7; i++) line([[i * 220, -1300], [i * 220, FLOOR]], 4, 'rgba(120,80,50,0.25)');
    rr(-1100, -420, 460, 360, 12); ol('#f4ecd8', 7); txt('JUDINI', -870, -320, 64, '#b2242a', 0); txt('¡ESCAPA!', -870, -200, 44, '#24365e', 0);
    rr(500, -560, 420, 560, 16); ol('#9ad0e8', 8); for (let i = 0; i < 7; i++) { circ(500 + i * 70, -580, 20); ol('#fff3a0', 4); circ(500 + i * 70, 20, 20); ol('#fff3a0', 4); }
    const d = o.door || 0; rr(-500, -380, 360, FLOOR + 360, 6); ol('#3a2a22', 7); g.save(); g.translate(-500, 0); g.scale(1 - d * 0.85, 1); rr(0, -380, 360, FLOOR + 360, 6); ol('#8a5a3a', 7); circ(320, 300, 18); ol('#c9a24a', 4); g.restore(); });
  L(1, () => { g.fillStyle = '#8a5a3a'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    if (o.couch !== false) { rr(60, FLOOR - 300, 720, 180, 30); ol('#2f4a6a', 7); rr(40, FLOOR - 140, 760, 130, 26); ol('#3a5a7a', 7); rr(700, FLOOR - 360, 110, 340, 30); ol('#2f4a6a', 7); } });
}
// Houdini reclining on the couch (lying pose drawn rotated), ankle bandaged
function reclining(x, y, P, s, t) { g.save(); g.translate(x, y); g.rotate(1.35); person(0, 0, HP * 0.92, HOU, P, Object.assign({ shadow: false }, s), t); g.restore();
  g.save(); g.translate(x, y); g.rotate(1.35); ell(-14, -10, 30, 22); ol('#fff', 5); g.restore(); }
function train(t, lt, o = {}) { sky('#141a3a', '#3a3a6a'); L(0.05, () => { for (let i = 0; i < 50; i++) { circ(-1500 + R(i) * 3000, -1400 + R(i + 1) * 1200, 3 + R(i + 2) * 3); ol('#fff', 0); } circ(-500, -900, 90); ol('#f4f0d8', 0); });
  L(0.3, () => { for (let i = 0; i < 10; i++) { const x = ((i * 520 - lt * 300) % 5200) - 2600; g.beginPath(); g.ellipse(x, 700, 600, 260, 0, Math.PI, 0); ol('#2a3050', 5); } });
  L(0.7, () => { for (let i = 0; i < 14; i++) { const x = ((i * 360 - lt * 1400) % 5040 + 5040) % 5040 - 2520; tree(x, 760, 1.0, i, t); } });
  L(1, () => { g.fillStyle = '#3a3a4a'; g.fillRect(-4000, 900, 8000, 3000); line([[-4000, 900], [4000, 900]], 6); for (let i = -20; i < 20; i++) { const x = i * 160 - ((lt * 1800) % 160); rr(x, 910, 100, 20, 4); ol('#6a5a4a', 3); }
    for (let c = 0; c < 2; c++) { const x0 = -900 + c * 1100; rr(x0, 300, 1000, 560, 30); ol(c ? '#2f4a3a' : '#6b2f3a', 8); for (let w = 0; w < 4; w++) { rr(x0 + 60 + w * 230, 400, 180, 200, 20); ol('#ffd890', 6); } for (let wh = 0; wh < 3; wh++) { g.save(); g.translate(x0 + 160 + wh * 340, 880); g.rotate(lt * 12); circ(0, 0, 60); ol('#2a2a30', 7); line([[-60, 0], [60, 0]], 6, '#8a8a90'); g.restore(); } }
    smoke(1400, 260, t * 3, 2.4); });
}
function hospital(t, lt) { sky('#1a1a40', '#3a3060'); L(0.1, () => { for (let i = 0; i < 40; i++) { circ(-1500 + R(i) * 3000, -1400 + R(i + 1) * 1200, 3 + R(i + 2) * 3); ol('#fff', 0); } });
  L(1, () => { ground(FLOOR, '#4a4a5a', '#3a3a4a'); building(-700, FLOOR, 1400, 1300, { col: '#d8d0c0', lit: true }); rr(-150, FLOOR - 1250, 300, 120, 10); ol('#fff', 7); rr(-25, FLOOR - 1230, 50, 80, 4); ol('#e23b3b', 0); rr(-40, FLOOR - 1215, 80, 50, 4); ol('#e23b3b', 0);
    rr(-160, FLOOR - 360, 320, 360, 8); ol('#ffd890', 7); lamp(-800, FLOOR, 1.6, 1); lamp(800, FLOOR, 1.6, 1); });
}
function halloween(t, lt) { sky('#1a1440', '#5a3060'); L(0.06, () => { circ(380, -900, 140); ol('#f8e8b0', 0); for (let i = 0; i < 4; i++) { const x = -600 + i * 300 + lt * 120, y = -800 + Math.sin(t * 3 + i) * 40; g.save(); g.translate(x, y); g.scale(1.4, 1.4); g.beginPath(); g.moveTo(-40, 0); g.quadraticCurveTo(-20, -24, 0, 0); g.quadraticCurveTo(20, -24, 40, 0); g.quadraticCurveTo(0, 10, -40, 0); ol('#14101e', 0); g.restore(); } });
  L(0.5, () => { for (let i = 0; i < 6; i++) building(-1500 + i * 520, FLOOR - 80, 460, 700 + R(i) * 500, { col: ['#3a3050', '#2f2a46', '#453a5a'][i % 3], lit: true }); });
  L(1, () => { ground(FLOOR, '#2a2436', '#221c2e'); for (let i = 0; i < 5; i++) { const x = -700 + i * 350, y = FLOOR + 40; ell(x, y - 70, 90, 72); ol('#f08a2a', 7); line([[x, y - 140], [x + 10, y - 170]], 10, '#3a5a2a'); const fl = 0.7 + 0.3 * Math.sin(t * 9 + i); g.globalAlpha = fl; poly([[x - 50, y - 95], [x - 20, y - 95], [x - 35, y - 120]]); ol('#ffe066', 0); poly([[x + 20, y - 95], [x + 50, y - 95], [x + 35, y - 120]]); ol('#ffe066', 0); rr(x - 45, y - 60, 90, 22, 8); ol('#ffe066', 0); g.globalAlpha = 1; } });
}
const LIEP = (t) => pose('stand', t, { armL: 0.6, armR: -0.4, elbL: -1.8, elbR: 1.4 });
// ---------- shots ----------
// P0a hook: escapist bursts out of the water tank, crowd cheers
sh(0, 0, (t, u, lt) => { camPath([0, 300, 0.85], [0, 340, 0.95], u); stage(t, { clap: true }); L(1, () => { tank(0, FLOOR - 20, 1.3, t, { lid: 0 }); const k = ease(seg(lt, 0.1, 0.7)); person(0, FLOOR - 20 - 700 * k + 40, HP * 0.95, HOUT, pose('leap', t), { expr: 'happy' }, t); puff(0, FLOOR - 860, 1.4, seg(lt, 0.15, 1.2), '#cfe8f6'); chains(-260, FLOOR - 820 - 300 * k, 1.4, 1 - seg(lt, 0.8, 1.3)); });
  shakeAt(t, 0.15, 26); popText('ESCAPÓ DE TODO…', 1520, lt, 0.05, '#fff', 90); tag(); }, 1);
// P0b ...a fist into his stomach (POW), shocked face
sh(0, 0.55, (t, u, lt) => { camPath([0, 560, 1.15], [0, 600, 1.3], u, easeOut); dressing(t); L(1, () => { person(160, FLOOR + 20, HP, HOU, pose('shock', t, { lean: 0.15 }), { expr: 'shock', look: -0.4 }, t); const k = easeIn(seg(lt, 0.05, 0.25)); fist(lerp(-900, -90, k), FLOOR - 250, 1.6); star(40, FLOOR - 260, 1.1, seg(lt, 0.25, 0.4)); });
  shakeAt(t, t - lt + 0.25, 40); popText('…Y LO MATÓ UN PUÑETAZO', 1520, lt, 0.3, '#ff6b6b', 76); tag(); }, 1);
// P1 the punch came from a fan: student with pennant and autograph book
sh(1, 0, (t, u, lt) => { camPath([-60, 560, 1.1], [-60, 520, 1.25], u); dressing(t, { couch: false }); L(1, () => { person(-80, FLOOR + 20, HP, STU(0), pose('stand', t, { armR: -2.6 + Math.sin(t * 8) * 0.3, elbR: -0.2, armL: 0.9, elbL: -1.4 }), { expr: 'happy', talk: true }, t);
    g.save(); g.translate(-160 + Math.sin(t * 8) * 30, FLOOR - 640); poly([[0, 0], [190, 40], [0, 80]]); ol('#ffd23f', 6); line([[0, -10], [0, 160]], 8); g.restore(); rr(70, FLOOR - 330, 110, 140, 8); ol('#7a2b2b', 5); });
  popText('UN FAN', 1500, lt, 0.2, '#ffd23f', 130); });
// P2 1926: theatre facade with marquee and a line of people
sh(2, 0, (t, u, lt) => { camPath([-300, 300, 0.7], [100, 380, 0.85], u); sky('#8fc6ea', '#f6e6c8'); L(0.1, () => clouds(t, -1100, 5, 1.2)); L(0.5, () => { for (let i = 0; i < 7; i++) building(-1900 + i * 560, FLOOR - 60, 500, 900 + R(i) * 400, { col: ['#c8a880', '#b8a0a0', '#a8b0b8'][i % 3] }); });
  L(1, () => { ground(FLOOR, '#a8a098', '#989088'); rr(-560, FLOOR - 1000, 1120, 1000, 6); ol('#d8c4a0', 7); rr(-620, FLOOR - 760, 1240, 200, 10); ol('#2a1a2a', 7); for (let i = 0; i < 18; i++) { circ(-590 + i * 69, FLOOR - 770, 12); ol((Math.floor(t * 6) + i) % 2 ? '#fff3a0' : '#c9a24a', 3); circ(-590 + i * 69, FLOOR - 550, 12); ol((Math.floor(t * 6) + i) % 2 ? '#c9a24a' : '#fff3a0', 3); }
    txt('JUDINI', 0, FLOOR - 660, 120, '#ffd23f', 10); rr(-200, FLOOR - 460, 400, 460, 10); ol('#6b2f3a', 7); crowdRow(t, -1100, FLOOR + 40, 9, 420, 250, { pose: (i) => i % 3 ? 'stand' : 'point', expr: () => 'happy' }); });
  card('1926', 'EL ESCAPISTA MÁS FAMOSO', seg(lt, 0.2, 0.5), 330); });
// P3 handcuffed upside down in the water tank... and gets out
sh(3, 0, (t, u, lt) => { camPath([0, 380, 1.0], [0, 420, 1.1], u); stage(t, { crowd: true }); const out = seg(lt, dur(3) * 0.7, dur(3) * 0.9); L(1, () => { tank(0, FLOOR - 20, 1.2, t);
    if (out <= 0) { g.save(); g.translate(Math.sin(t * 5) * 14, FLOOR - 760); g.rotate(Math.PI); person(0, 0, HP * 0.95 * 0.95, HOUT, pose('wrap', t, { armL: 0.05 + Math.sin(t * 9) * 0.1, armR: -0.05 - Math.sin(t * 9) * 0.1 }), { expr: 'determined', shadow: false }, t); g.restore(); chains(-130, FLOOR - 500, 1.0); }
    else { person(380, FLOOR - 20, HP, HOUT, pose('proud', t), { expr: 'happy' }, t); puff(0, FLOOR - 760, 1.2, out, '#cfe8f6'); } });
  popText(out > 0 ? '¡Y SALE!' : 'DE CABEZA', 300, lt, out > 0 ? dur(3) * 0.72 : 0.2, out > 0 ? '#ffd23f' : '#fff', 100); }, 1);
// P4 boasts his abs: pats belly, flexes
sh(4, 0, (t, u, lt) => { camPath([0, 560, 1.15], [0, 540, 1.3], u); stage(t, { crowd: false }); L(1, () => { const pat = Math.sin(t * 9) > 0; person(0, FLOOR, HP, HOUT, pose('proud', t, pat ? { elbR: 2.0, armR: -0.4 } : {}), { expr: 'smug', talk: true }, t); if (pat) star(150, FLOOR - 300, 0.4, 1, '#fff', ''); });
  popText('¡AGUANTO CUALQUIER GOLPE!', 330, lt, 0.2, '#ffd23f', 66); });
// P5 October, Montreal, broken ankle, resting in dressing room reading letters
sh(5, 0, (t, u, lt) => { camPath([330, 560, 1.0], [360, 560, 1.08], u); dressing(t); L(1, () => { reclining(110, FLOOR - 290, LIEP(t), { expr: 'neutral' }, t); rr(420, FLOOR - 560, 120, 80, 4); ol('#fffaf0', 5); g.save(); g.translate(720, FLOOR - 260); g.rotate(0.2); line([[0, 0], [0, 260]], 12, '#8a6a3a'); g.restore(); });
  card('MONTREAL · OCTUBRE', 'CON UN TOBILLO ROTO', seg(lt, 0.2, 0.5), 330); });
// P6 students come in: door opens, three walk in
sh(6, 0, (t, u, lt) => { camPath([60, 540, 0.9], [120, 540, 0.95], u); dressing(t, { door: ease(seg(lt, 0, 0.5)) }); L(1, () => { reclining(110, FLOOR - 290, LIEP(t), { expr: 'happy', look: -0.6 }, t); for (let i = 0; i < 3; i++) { const k = ease(seg(lt, 0.3 + i * 0.25, 1.4 + i * 0.25)); person(lerp(-340, -60 - i * 190, k), FLOOR + 20, HP * 0.95, STU(i), pose(k < 1 ? 'walk' : 'stand', t + i * 0.3), { expr: 'happy', talk: i === 1 }, t); } });
  popText('ESTUDIANTES', 330, lt, 0.4, '#ffd23f', 100); });
// P7 one asks if it's true about the punches: speech bubble
sh(7, 0, (t, u, lt) => { camPath([250, 540, 1.0], [270, 540, 1.05], u); dressing(t, { door: 1 }); L(1, () => { reclining(110, FLOOR - 290, LIEP(t), { expr: 'neutral', look: -0.6 }, t); person(-60, FLOOR + 20, HP, STU(0), pose('point', t), { expr: 'smug', talk: true }, t); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(330, 420); g.scale(k, k); rr(-260, -90, 520, 180, 40); ol('#fff', 7); poly([[-60, 80], [0, 80], [-80, 170]]); ol('#fff', 0); txt('¿ES CIERTO?', 0, 0, 70, '#24365e', 0); g.restore(); }); });
// P8 he says yes, but no time to brace: student already winding up
sh(8, 0, (t, u, lt) => { camPath([250, 560, 1.0], [270, 580, 1.08], u); dressing(t, { door: 1 }); L(1, () => { reclining(110, FLOOR - 290, pose('stand', t, { armR: -1.4, elbR: 0.2, armL: 0.6, elbL: -1.8 }), { expr: 'smile', talk: lt < 0.8, look: -0.6 }, t); const wind = seg(lt, 0.8, 1.4); person(-190, FLOOR + 20, HP, STU(0), pose('stand', t, { armR: lerp(-0.14, 1.9, wind), elbR: lerp(0, -1.8, wind), lean: -0.1 * wind }), { expr: wind > 0.3 ? 'determined' : 'smug' }, t); });
  popText('"SÍ…"', 330, lt, 0.1, '#fff', 100); popText('¡ESPERA!', 1500, lt, 1.2, '#ff6b6b', 110); }, 1);
// P9 several punches to the stomach: POW POW POW
sh(9, 0, (t, u, lt) => { camPath([260, 600, 1.0], [280, 620, 1.1], u, easeOut); dressing(t, { door: 1 }); const hit = (lt * 2.0) % 1, n = Math.floor(lt * 2.0); L(1, () => { reclining(110, FLOOR - 290, pose('shock', t), { expr: 'pain', look: -0.6 }, t); person(40, FLOOR + 20, HP, STU(0), pose('stand', t, { armR: hit < 0.45 ? -1.6 : 1.2, elbR: hit < 0.45 ? 0 : -1.6, lean: hit < 0.45 ? 0.15 : -0.05 }), { expr: 'determined' }, t);
    if (hit < 0.45) fist(lerp(180, 300, seg(hit, 0, 0.1)), FLOOR - 350, 0.8); if (hit < 0.45) star(220 + (n % 3) * 40, FLOOR - 420 + (n % 2) * 40, 0.8, seg(hit, 0, 0.12), ['#ffd23f', '#ff9a3a', '#fff'][n % 3], ['POW', 'PUM', 'PAF'][n % 3]); });
  for (let i = 0; i < 6; i++) shakeAt(t, t - lt + i / 2.0, 24); }, 1);
// P10 but that wasn't the worst: red tint, Houdini holding belly alone
sh(10, 0, (t, u, lt) => { camPath([0, 560, 1.2], [0, 500, 1.4], u, easeOut); dressing(t, { couch: false }); L(1, () => person(0, FLOOR + 20, HP, HOU, pose('cover', t, { armL: 0.6, armR: -0.6, elbL: -1.6, elbR: 1.6, lean: 0.2 }), { expr: 'pain' }, t)); tint('#a01020', 0.2); shakeAt(t, t - lt + 0.05, 14);
  popText('PERO ESO NO FUE LO PEOR', 330, lt, 0.05, '#ff6b6b', 70); });
// P11 pain won't go away; manager suggests cancelling, he says no
sh(11, 0, (t, u, lt) => { camPath([0, 540, 0.95], [0, 540, 1.05], u); dressing(t, { couch: false }); L(1, () => { person(300, FLOOR + 20, HP, HOU, pose(lt > dur(11) * 0.5 ? 'no' : 'cover', t, { lean: 0.12 }), { expr: lt > dur(11) * 0.5 ? 'determined' : 'pain', sweat: true }, t, true); person(-320, FLOOR + 20, HP * 0.95, MGR, pose('plead', t), { expr: 'worried', talk: true }, t);
    rr(-120, FLOOR - 820, 260, 120, 10); ol('#fff', 6); txt('¿CANCELAR?', 10, FLOOR - 760, 40, '#b2242a', 0); });
  popText('¡NO!', 1500, lt, dur(11) * 0.55, '#ffd23f', 150); });
// P12 train to Detroit at night with high fever (thermometer)
sh(12, 0, (t, u, lt) => { camPath([-300, 560, 0.75], [-200, 580, 0.85], u); train(t, lt); L(1, () => { g.save(); g.beginPath(); g.rect(-840 + 230, 400, 180, 200); g.clip(); person(-840 + 230 + 90, 760, 380, HOU, pose('cover', t), { expr: 'pain', sweat: true, shadow: false }, t); g.restore(); });
  card('RUMBO A DETRÓIT', 'CON FIEBRE ALTÍSIMA', seg(lt, 0.2, 0.5), 330); handheld(t, 5); });
// P13 here everything went wrong: snap zoom on a thermometer going red
sh(13, 0, (t, u, lt) => { tint('#2f2a3a', 1); screen(() => { const k = ease(seg(lt, 0.1, 1.0)); g.save(); g.translate(W / 2, 1000); g.rotate(0.2); rr(-50, -560, 100, 900, 50); ol('#f4f6f8', 8); rr(-26, 300 - 820 * k, 52, 820 * k + 20, 26); ol('#e23b3b', 0); circ(0, 380, 100); ol('#e23b3b', 8); g.restore(); txt(String(Math.round(37 + 3 * k)) + '°', 800, 640, 140, '#ffd23f', 12); });
  tint('#a01020', 0.15 + 0.1 * Math.sin(t * 8)); shakeAt(t, t - lt + 0.1, 20); popText('AQUÍ TODO SALIÓ MAL', 1650, lt, 0.1, '#ff6b6b', 76); });
// P14 full show, sweating, barely standing; crowd applauds
sh(14, 0, (t, u, lt) => { camPath([-200, 420, 0.9], [100, 440, 1.0], u); stage(t, { clap: true, sign: 'DETRÓIT' }); L(1, () => { const x = Math.sin(t * 0.8) * 200; person(x, FLOOR - 20, HP, HOU, pose('proud', t, { lean: Math.sin(t * 2.3) * 0.08, armL: 1.8, armR: -1.8 }), { expr: 'pain', sweat: true }, t); sweat(x, FLOOR - 560, t, 1.2); tank(-560, FLOOR - 20, 0.9, t); });
  popText('SUDANDO…', 330, lt, 0.2, '#9ad0e8', 100); });
// P15 the curtain comes down... he collapses behind it (only handcuffs roll out under it)
sh(15, 0, (t, u, lt) => { camPath([0, 520, 1.0], [0, 560, 1.1], u); const c = ease(seg(lt, 0, 0.9)); stage(t, { crowd: false }); const k = seg(lt, 1.0, 1.5);
  L(1, () => { person(0, FLOOR - 20, HP, HOU, pose('stand', t, { lean: 0.1 + 0.1 * Math.sin(t * 3) }), { expr: 'pain', sweat: true }, t);
    const y = lerp(-1300, FLOOR - 20, c); rr(-1800, -1500, 3600, y + 1500, 0); ol('#b2242a', 7); for (let i = 0; i < 18; i++) line([[-1700 + i * 200, -1500], [-1700 + i * 200, y]], 5, 'rgba(60,10,20,0.6)');
    if (k > 0) { g.save(); g.translate(lerp(0, 260, easeOut(k)), FLOOR - 50); g.rotate(k * 6); circ(-30, 0, 30); g.strokeStyle = '#9aa0a8'; g.lineWidth = 12; g.stroke(); circ(30, 0, 30); g.stroke(); g.restore(); puff(0, FLOOR - 40, 1.2, seg(lt, 0.95, 2.0), '#d8ccb4'); } });
  shakeAt(t, t - lt + 0.95, 36, 4); popText('SE DESPLOMÓ', 1500, lt, 1.0, '#ff6b6b', 100); }, 1);
// P16 ruptured appendix, too late: hospital at night, doctor shakes head
sh(16, 0, (t, u, lt) => { camPath([0, 300, 0.7], [0, 520, 0.95], u); hospital(t, lt); L(1, () => person(240, FLOOR + 30, HP * 0.95, DOC, pose('no', t), { expr: 'sad' }, t, true)); tint('#1a1a40', 0.15);
  card('APÉNDICE REVENTADO', 'YA ERA MUY TARDE', seg(lt, 0.3, 0.6), 330); });
// P17 died 31 October: Halloween night, calendar
sh(17, 0, (t, u, lt) => { camPath([0, 400, 0.8], [0, 460, 0.9], u); halloween(t, lt); screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 520); g.scale(k, k); rr(-220, -240, 440, 480, 24); ol('#f4ecd0', 8); rr(-220, -240, 440, 120, 24); ol('#f08a2a', 8); txt('OCTUBRE', 0, -180, 50, '#fff', 0); txt('31', 0, 40, 220, '#24365e', 0); g.restore(); });
  popText('NOCHE DE BRUJAS', 1000, lt, dur(17) * 0.5, '#f08a2a', 96); });
// P18 the man who escaped everything: empty tank, open chains under a spotlight
sh(18, 0, (t, u, lt) => { camPath([0, 600, 1.0], [0, 620, 1.3], u); stage(t, { crowd: false }); L(1, () => { g.globalAlpha = 0.35; poly([[-80, -1300], [-450, FLOOR], [450, FLOOR]]); ol('#fff3c0', 0); g.globalAlpha = 1; tank(0, FLOOR - 20, 1.1, t, { lid: 0 }); chains(-240, FLOOR - 40, 1.2); });
  fx({ sepia: 0.35 }); card('ESCAPABA DE TODO…', '…MENOS DE UN FAN', seg(lt, dur(18) * 0.25, dur(18) * 0.45), 330); });
// P19 question: empty stage with spotlight
sh(19, 0, (t, u, lt) => { camPath([0, 500, 0.9], [0, 520, 1.05], u, easeIn); stage(t, { crowd: true, curtain: 0.2 }); L(1, () => { g.globalAlpha = 0.3; poly([[-80, -1300], [-450, FLOOR], [450, FLOOR]]); ol('#fff3c0', 0); g.globalAlpha = 1; person(0, FLOOR - 20, HP, HOU, pose('cover', t, { lean: 0.15 }), { expr: 'pain', sweat: true }, t); });
  screen(() => { const k = back(seg(lt, 0.3, 0.6)); g.save(); g.translate(W / 2, 330); g.scale(k, k); rr(-480, -110, 960, 220, 30); ol('rgba(20,15,30,0.85)', 6); txt('¿DARÍAS LA FUNCIÓN?', 0, 0, 74, '#ffd23f', 0); g.restore(); }); tag(); });

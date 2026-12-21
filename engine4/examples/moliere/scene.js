// Molière (Jean-Baptiste Poquelin, 1622–1673). 17 Feb 1673, Palais-Royal theatre, Paris: 4th performance of Le Malade imaginaire,
// he played Argan, the hypochondriac. Ill with lung disease (TB), a coughing fit seized him on stage; the audience thought it was acting;
// he finished, was carried home in his chair and died that night, aged 51; the priest did not arrive in time; buried at night.
// Sources: blog.oup.com/2013/02/tragic-death-of-an-actor-moliere ; Britannica "Molière". Own designs; death never shown (candle, empty chair).
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, sky, wind, building, speedLines } from './engine.js';
import { PH, st, en, dur, sh, fx, clouds, birds, CROWD, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const MOL = { skin: '#efc39c', hair: '#2b1d14', hairStyle: 'curly', mustache: true, coat: '#7a2a3a', pants: '#3a2a30', shoes: '#1b1b1b', seed: 3 };
const ARG = { ...MOL, coat: '#c9b88a', pants: '#e8e0cc', hat: 'night' }; // Argan costume: nightgown + nightcap
const KING = { skin: '#f2c9a0', hair: '#5a3b22', hairStyle: 'curly', hat: 'crown', coat: '#2a3a8a', pants: '#2a3a8a', shoes: '#111', seed: 9 };
const DOC = { skin: '#e0a97f', hair: '#999', hairStyle: 'bald', hat: 'doc', coat: '#1d1d24', pants: '#1d1d24', shoes: '#111', glasses: true, seed: 5 };
const WIFE = { skin: '#f5d2b3', hair: '#7a5a3a', hairStyle: 'bun', coat: '#5a3a6a', dress: true, pants: '#5a3a6a', shoes: '#111', seed: 11 };
const PRIEST = { skin: '#f2c9a0', hair: '#ccc', hairStyle: 'bald', coat: '#151518', pants: '#151518', shoes: '#111', seed: 13 };
const CARR = [{ ...CROWD[2], hat: 'cap' }, { ...CROWD[6], hat: 'cap' }];
const jn = (d, x, y, h, P, ex, t, o = {}) => person(x, y, h, d, P, { expr: ex, look: o.look ?? 0, talk: o.talk, breath: o.breath, sweat: o.sweat, hold: o.hold }, t, o.flip);
// ---------- props ----------
function nightcap(x, y, h, flip = false) { const f = flip ? -1 : 1; g.save(); g.translate(x, y - h * 0.83); g.beginPath(); g.moveTo(-h * 0.17, h * 0.02); g.quadraticCurveTo(-h * 0.12, -h * 0.16, f * h * 0.05, -h * 0.17);
  g.quadraticCurveTo(f * h * 0.22, -h * 0.14, f * h * 0.26, -h * 0.02); g.quadraticCurveTo(h * 0.05, -h * 0.07, h * 0.17, h * 0.02); g.closePath(); ol('#f4ecd8', 5); circ(f * h * 0.26, 0, h * 0.03); ol('#d33', 4); g.restore(); }
function crown(x, y, h) { g.save(); g.translate(x, y - h * 0.86); poly([[-h * 0.12, 0], [-h * 0.14, -h * 0.1], [-h * 0.06, -h * 0.05], [0, -h * 0.13], [h * 0.06, -h * 0.05], [h * 0.14, -h * 0.1], [h * 0.12, 0]]); ol('#f0c040', 5); g.restore(); }
function docHat(x, y, h) { g.save(); g.translate(x, y - h * 0.85); rr(-h * 0.08, -h * 0.22, h * 0.16, h * 0.2, 4); ol('#1d1d24', 5); ell(0, -h * 0.02, h * 0.16, h * 0.03); ol('#1d1d24', 5); g.restore(); }
function armchair(x, y, s, col = '#9a3a2a') { g.save(); g.translate(x, y); g.scale(s, s);
  rr(-150, -420, 300, 300, 40); ol(col, 7); rr(-170, -170, 340, 70, 20); ol(col, 7); rr(-190, -260, 60, 150, 20); ol('#7a2a1a', 6); rr(130, -260, 60, 150, 20); ol('#7a2a1a', 6);
  for (const lx of [-150, 130]) { rr(lx, -100, 20, 100, 6); ol('#5a3a22', 5); } g.restore(); }
function candle(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s);
  if (on > 0) { g.globalAlpha = (0.22 + 0.05 * Math.sin(t * 9)) * on; circ(0, -120, 300); ol('#ffcf6a', 0); g.globalAlpha = 1; }
  ell(0, 0, 60, 14); ol('#c9a24a', 5); rr(-18, -110, 36, 110, 6); ol('#f4ecd8', 5);
  if (on > 0) { g.globalAlpha = on; ell(Math.sin(t * 11) * 3, -135, 12, 26); ol('#ffd04a', 3); ell(0, -128, 5, 12); ol('#fff6c0', 0); g.globalAlpha = 1; }
  else { for (let k = 0; k < 3; k++) { const ph = (t * 0.4 + k / 3) % 1; g.globalAlpha = 0.5 * (1 - ph); circ(Math.sin(ph * 6) * 14, -120 - ph * 160, 8 + ph * 20); ol('#ddd', 2); } g.globalAlpha = 1; }
  g.restore(); }
function bottle(x, y, s, col) { g.save(); g.translate(x, y); g.scale(s, s); rr(-22, -70, 44, 70, 10); ol(col, 5); rr(-9, -95, 18, 26, 3); ol('#8a6a4c', 4); g.restore(); }
function quill(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.6 + Math.sin(t * 10) * 0.08); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-30, -90, 10, -170); g.quadraticCurveTo(30, -80, 0, 0); ol('#f4f4f4', 4); g.restore(); }
function coughs(x, y, t, k = 1) { for (let i = 0; i < 3; i++) { const ph = (t * 1.6 + i / 3) % 1; g.save(); g.globalAlpha = k * (1 - ph); txt('¡COF!', x + (i - 1) * 90 + ph * 60, y - ph * 160, 46 + ph * 20, '#fff', 8); g.restore(); } }
function card(lines, k, col = '#f4ecd8', y = 360) { screen(() => { g.save(); g.translate(W / 2, y); const sc = lerp(0.6, 1, back(k)); g.scale(sc, sc); g.globalAlpha = clamp(k * 3); rr(-420, -70 * lines.length - 20, 840, 140 * lines.length + 40, 24); ol(col, 8);
  lines.forEach((l, i) => txt(l, 0, -70 * lines.length + 70 + i * 140, 74, i === 0 ? '#2a2a30' : '#8a2a2a', 0)); g.restore(); }); }
function check(x, y, s, ok, k) { screen(() => { g.save(); g.translate(x, y); g.scale(s, s); rr(-60, -60, 120, 120, 14); ol('#ffffff', 8); g.globalAlpha = clamp(k * 2);
  if (ok) line([[-35, 0], [-8, 30], [40, -35]], 18, '#2e9e4e'); else { line([[-38, -38], [38, 38]], 18, '#d33'); line([[38, -38], [-38, 38]], 18, '#d33'); } g.restore(); }); }
// ---------- sets ----------
// theatre stage: stage floor y=1000, curtains, footlights; audience heads in foreground (p=1.25) optional
function stage(t, o = {}) {
  g.fillStyle = '#1a1016'; g.fillRect(0, 0, W, H);
  L(0.85, () => { g.fillStyle = o.dark ? '#2a2030' : '#4a3a5a'; g.fillRect(-1800, -1200, 3600, 2200);
    // painted backdrop: garden arch
    g.fillStyle = o.dark ? '#33403a' : '#6a8a6a'; g.fillRect(-900, 100, 1800, 900); for (let i = 0; i < 6; i++) { circ(-750 + i * 300, 300 + (i % 2) * 60, 170); ol(o.dark ? '#2a3a30' : '#5a7a5a', 5); }
    rr(-260, 200, 520, 800, 260); ol(o.dark ? '#3a3a44' : '#d8cfb8', 7);
    g.fillStyle = '#5a3a22'; g.fillRect(-1800, 1000, 3600, 1400); line([[-1800, 1000], [1800, 1000]], 7); for (let x = -1800; x < 1800; x += 120) line([[x, 1000], [x * 1.3, 1400]], 3, 'rgba(30,20,10,0.4)'); });
  // curtains (side + top valance); o.close 0..1 closes them
  const cl = o.close || 0;
  L(1.05, () => { for (const sx of [-1, 1]) { const ix = sx * lerp(560, 0, ease(cl)); g.save(); g.beginPath(); g.moveTo(sx * 1400, -600); g.lineTo(ix, -600); g.quadraticCurveTo(ix + sx * 60, 400, ix + sx * (120 - 100 * cl), 1100); g.lineTo(sx * 1400, 1100); g.closePath(); ol('#9a1f2a', 8);
      g.clip(); for (let k = 0; k < 9; k++) line([[ix + sx * (40 + k * 90), -600], [ix + sx * (60 + k * 95), 1100]], 6, 'rgba(60,0,10,0.45)'); g.restore(); }
    g.beginPath(); g.moveTo(-1400, -650); g.lineTo(1400, -650); g.lineTo(1400, -120); for (let k = 0; k <= 10; k++) g.quadraticCurveTo(1400 - (k + 0.5) * 280, 20, 1400 - (k + 1) * 280, -120); g.closePath(); ol('#b02a36', 8);
    txt(o.title || 'PALAIS-ROYAL', 0, -300, 70, '#f3d58a', 8); });
  L(1.1, () => { rr(-1400, 1060, 2800, 60, 6); ol('#3a2418', 6); for (let k = 0; k < 9; k++) { const fx = -1000 + k * 250; g.globalAlpha = 0.3 + 0.05 * Math.sin(t * 8 + k); circ(fx, 1040, 90); ol('#ffcf6a', 0); g.globalAlpha = 1; candle(fx, 1070, 0.35, t + k, 1); } });
  if (o.spot) L(1, () => { g.save(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 0.25 * o.spot; poly([[o.sx - 60, -600], [o.sx + 60, -600], [o.sx + 360, 1000], [o.sx - 360, 1000]]); ol('#fff6c8', 0); g.restore(); });
}
function audience(t, o = {}) { // foreground heads/backs, p=1.3
  L(1.3, () => { for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const d = CROWD[(i + r * 3) % CROWD.length], x = -1300 + i * 320 + r * 150, y = 1560 + r * 170;
    const hop = o.laugh ? Math.abs(Math.sin(t * 7 + i * 1.3)) * 14 : 0; g.save(); g.translate(x, y - hop);
    rr(-120, -40, 240, 300, 60); ol(d.coat, 7); circ(0, -110, 80); ol(d.hair, 7);
    if (o.clap && (i + r) % 2 === 0) { const a = Math.abs(Math.sin(t * 10 + i)); circ(-60 + a * 30, -190, 26); ol(d.skin, 5); circ(60 - a * 30, -190, 26); ol(d.skin, 5); }
    if (o.laugh && (i + r) % 3 === 0) txt('JA', 40, -240 - hop * 2, 44, '#fff', 7);
    g.restore(); } });
}
function study(t, o = {}) { // writing room, floor y=1000
  g.fillStyle = '#2a1e16'; g.fillRect(0, 0, W, H);
  L(0.9, () => { g.fillStyle = o.dark ? '#3a3040' : '#7a6a8a'; g.fillRect(-2000, -1200, 4000, 2200); for (let x = -2000; x < 2000; x += 160) { g.fillStyle = o.dark ? '#352b3a' : '#6e5e7e'; g.fillRect(x, -1200, 60, 2200); }
    rr(-760, 120, 360, 460, 8); ol(o.dark ? '#1a2040' : '#9cc0dc', 8); line([[-580, 120], [-580, 580]], 6); line([[-760, 350], [-400, 350]], 6);
    if (o.dark) for (let i = 0; i < 12; i++) { circ(-740 + R(i) * 320, 140 + R(i + 1) * 420, 3); ol('#fff', 0); }
    for (let i = 0; i < 5; i++) { rr(300 + i * 70, 300 - (i % 2) * 20, 55, 200 + (i % 2) * 20, 4); ol(['#8a2a2a', '#2a5a3a', '#3a3a7a', '#8a6a2a', '#5a2a5a'][i], 5); } rr(280, 500, 420, 24, 4); ol('#5a3a22', 5);
    g.fillStyle = '#5a3a22'; g.fillRect(-2000, 1000, 4000, 1400); line([[-2000, 1000], [2000, 1000]], 7); });
  L(1, () => { rr(-60, 720, 620, 36, 6); ol('#6a4a2e', 6); rr(-20, 756, 30, 244, 4); ol('#5a3a22', 5); rr(500, 756, 30, 244, 4); ol('#5a3a22', 5); candle(450, 722, 0.8, t, o.candle ?? 1);
    for (let k = 0; k < 3; k++) { g.save(); g.translate(120 + k * 90, 712); g.rotate((k - 1) * 0.15); rr(-50, -14, 100, 14, 2); ol('#f4ecd8', 3); g.restore(); } });
}
function palace(t, o = {}) { // Versailles-like hall, floor y=1000
  g.fillStyle = '#2a1e16'; g.fillRect(0, 0, W, H);
  L(0.85, () => { g.fillStyle = '#e8d8b0'; g.fillRect(-2400, -1200, 4800, 2200);
    for (let i = -4; i <= 4; i++) { const x = i * 420; rr(x - 130, 0, 260, 760, 130); ol('#bfe0f0', 7); line([[x, 0], [x, 760]], 4, '#8ab0c8'); rr(x + 170, -200, 50, 1200, 6); ol('#d9b25a', 5); }
    for (let i = -3; i <= 3; i++) { circ(i * 420 + 210, -340, 60); ol('#fff2b0', 5); }
    g.fillStyle = '#b9a07a'; g.fillRect(-2400, 1000, 4800, 1400); line([[-2400, 1000], [2400, 1000]], 7); for (let x = -2400; x < 2400; x += 180) for (let y = 1000; y < 2400; y += 180) { rr(x + ((y / 180) % 2) * 90, y, 90, 90, 0); g.fillStyle = '#a8906a'; g.fill(); } });
  if (o.throne !== false) L(1, () => { rr(o.tx - 150, 520, 300, 480, 40); ol('#c9a24a', 8); rr(o.tx - 120, 560, 240, 360, 30); ol('#8a1f2a', 6); rr(o.tx - 180, 860, 360, 60, 14); ol('#c9a24a', 7); });
}
function street(t, o = {}) { // Paris street; o.night
  if (o.night) sky('#101830', '#2a2a48'); else sky('#a8bccc', '#eadcc6');
  if (o.night) L(0.03, () => { for (let i = 0; i < 40; i++) { g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); circ(-1500 + R(i) * 3000, -900 + R(i + 1) * 800, 3 + R(i + 2) * 3); ol('#fff', 0); } g.globalAlpha = 1; circ(450, -650, 70); ol('#f4ecd8', 5); });
  else { L(0.06, () => clouds(t, -900, 4, 1)); L(0.1, () => birds(t, -1200, -500, 4, 0.9)); }
  L(0.4, () => { for (let i = 0; i < 9; i++) building(-2600 + i * 600, 860, 560, 700 + R(i) * 300, { col: o.night ? ['#4a4a60', '#55506a', '#4a4558'][i % 3] : ['#d8b89a', '#e9dcc3', '#c9a88a', '#e4cfa8'][i % 4], roof: '#3a4a5a', lit: o.night }); });
  L(1, () => { g.fillStyle = o.night ? '#4a4850' : '#9a9488'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 40; i++) { rr(-6000 + i * 300, 1040 + (i % 2) * 60, 200, 30, 8); ol(o.night ? '#3e3c44' : '#8a8478', 3); } });
  if (o.night) L(1, () => { for (const lx of [-900, 300, 1500]) { g.save(); g.translate(lx, 1000); rr(-8, -420, 16, 420, 4); ol('#2a2a2a', 5); rr(-36, -500, 72, 80, 10); ol('#ffd27a', 5); g.globalAlpha = 0.18; circ(0, -460, 220); ol('#ffcf6a', 0); g.restore(); } });
}
function bedroom(t, o = {}) { // floor y=1000, bed at x=-120
  g.fillStyle = '#140e12'; g.fillRect(0, 0, W, H);
  L(0.9, () => { g.fillStyle = '#4a3a4a'; g.fillRect(-2000, -1200, 4000, 2200); for (let x = -2000; x < 2000; x += 140) for (let y = -1200; y < 1000; y += 140) { circ(x + ((y / 140) % 2) * 70, y, 12); g.fillStyle = '#433443'; g.fill(); }
    rr(-760, 100, 340, 420, 8); ol('#141a33', 8); line([[-590, 100], [-590, 520]], 6); for (let i = 0; i < 10; i++) { circ(-740 + R(i) * 300, 120 + R(i + 1) * 380, 3); ol('#fff', 0); }
    g.fillStyle = '#3a2a22'; g.fillRect(-2000, 1000, 4000, 1400); line([[-2000, 1000], [2000, 1000]], 7); });
  L(1, () => { const bx = -120; rr(bx - 360, 560, 40, 440, 8); ol('#5a3a22', 6); rr(bx + 340, 700, 40, 300, 8); ol('#5a3a22', 6); rr(bx - 340, 780, 700, 120, 14); ol('#e8e0cc', 6);
    rr(bx - 320, 720, 180, 80, 30); ol('#f4f0e6', 5); if (o.sleeper) { circ(bx - 210, 720, 60); ol(MOL.skin, 6); nightcap(bx - 210, 720 + 0.83 * 360 - 60, 360); } rr(bx - 150, 740, 500, 90, 30); ol('#8a2a3a', 6);
    rr(360, 820, 160, 180, 6); ol('#5a3a22', 6); candle(440, 820, 0.7, t, o.candle ?? 1); });
}
function cemetery(t, o = {}) { sky('#0e1428', '#26284a');
  L(0.03, () => { for (let i = 0; i < 40; i++) { g.globalAlpha = 0.4 + 0.5 * Math.sin(t * 2 + i); circ(-1500 + R(i) * 3000, -900 + R(i + 1) * 900, 3 + R(i + 2) * 3); ol('#fff', 0); } g.globalAlpha = 1; circ(-400, -600, 80); ol('#e8e4d0', 5); });
  L(0.35, () => { g.fillStyle = '#1c2430'; g.beginPath(); g.moveTo(-4000, 2000); for (let x = -4000; x <= 4000; x += 200) g.lineTo(x, 700 + Math.sin(x * 0.002) * 60); g.lineTo(4000, 2000); g.closePath(); g.fill(); rr(-200, 300, 400, 420, 200); ol('#2a3040', 6); line([[0, 300], [0, 200]], 10, '#2a3040'); line([[-50, 240], [50, 240]], 10, '#2a3040'); });
  L(1, () => { g.fillStyle = '#25302a'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6);
    for (let i = 0; i < 6; i++) { const x = -1100 + i * 440; if (Math.abs(x - 60) < 200) continue; rr(x - 70, 820, 140, 180, 60); ol('#6a6a74', 6); line([[x, 860], [x, 950]], 6, '#4a4a54'); line([[x - 30, 890], [x + 30, 890]], 6, '#4a4a54'); }
    rr(-120, 990, 360, 40, 10); ol('#3a2a1e', 5); });
}
// ---------- shots ----------
const H0 = 520;
const cough = (t) => pose('cover', t, { lean: 0.28 + Math.sin(t * 14) * 0.08, armR: -0.9, elbR: 2.4, tilt: Math.sin(t * 13) * 0.15 });
// P0 hook: on stage, Molière as the "sick man" in a real coughing fit, audience laughing
sh(0, 0, (t, u, lt) => { camPath([0, 740, 1.15], [0, 760, 1.35], u); stage(t, { title: 'EL ENFERMO IMAGINARIO' }); L(1, () => { armchair(0, 1000, 1.1); jn(ARG, 0, 1000 - 40, H0, cough(t), 'pain', t, { sweat: true }); coughs(0, 520, t); });
  audience(t, { laugh: 1 }); shakeAt(t, 0.05, 26); card(['FINGÍA…', 'Y ERA REAL'], seg(lt, 0.1, 0.4), '#f4ecd8', 330); });
// P1 Paris 1673, most famous comedy author
sh(1, 0, (t, u, lt) => { const x = lerp(-600, 400, u); camTo(x + 40, 720, 1.0); street(t, {}); L(1, () => { for (let i = 0; i < 4; i++) jn(CROWD[i + 3], -1800 + i * 900 + t * 60, 1000, 470, pose('walk', t + i), 'neutral', t); jn(MOL, x, 1000, 520, pose('walk', t, { armL: 0.9, elbL: -1.6 }), 'smile', t); g.save(); g.translate(x + 40, 690); rr(-50, -30, 100, 60, 6); ol('#f4ecd8', 4); g.restore(); });
  card(['PARÍS · 1673', 'MOLIÈRE'], seg(lt, 0.1, 0.4), '#f4ecd8', 300); });
// P2 writes, directs and acts
sh(2, 0, (t, u, lt) => { camPath([200, 660, 1.1], [240, 680, 1.3], u); study(t); L(1, () => { jn(MOL, 120, 1000, 500, pose('write', t, { kneeL: 1.4, kneeR: 1.4, legL: -1.4, legR: -1.4, bob: -55, elbR: 1.6 + Math.sin(t * 9) * 0.2 }), 'happy', t); quill(250, 712, 0.5, t); }); card(['ESCRIBE'], seg(lt, 0.05, 0.3), '#f4ecd8', 300); });
sh(2, 0.5, (t, u, lt) => { camPath([0, 700, 0.95], [0, 700, 1.05], u); stage(t, {}); L(1, () => { jn(MOL, -300, 1000, 520, pose('point', t, { armR: -1.5 + Math.sin(t * 4) * 0.2 }), 'talk', t, { talk: true }); jn(CROWD[4], 200, 1000, 500, pose('proud', t), 'smile', t, { flip: true }); jn(CROWD[3], 450, 1000, 480, pose('wings', t), 'happy', t, { flip: true }); });
  card(['DIRIGE', 'Y ACTÚA'], seg(lt, 0.05, 0.3), '#f4ecd8', 300); });
// P3 even Louis XIV laughs at his jokes about doctors
sh(3, 0, (t, u, lt) => { camPath([-150, 660, 0.85], [150, 680, 1.0], u); palace(t, { tx: 520 }); L(1, () => { jn(KING, 520, 1000, 520, pose('sit', t, { lean: -0.1 + Math.sin(t * 9) * 0.05 }), 'laugh', t);
    jn(DOC, -350, 1000, 520, pose('no', t), 'angry', t); jn(MOL, -50, 1000, 520, pose('shock', t, { armR: -2.2 }), 'grin', t, { flip: true }); });
  card(['LUIS XIV', '¡JA, JA!'], seg(lt, 0.15, 0.45), '#f4ecd8', 300); });
// P4 his new comedy: The Imaginary Invalid (poster slams in)
sh(4, 0, (t, u, lt) => { camPath([0, 700, 1.0], [0, 700, 1.15], u); street(t, {}); L(1, () => { const k = easeOut(seg(lt, 0, 0.35)); g.save(); g.translate(0, lerp(-300, 640, k)); g.rotate(lerp(-0.3, 0.03, k)); rr(-330, -380, 660, 760, 10); ol('#f1e4c4', 8);
    txt('EL ENFERMO', 0, -250, 76, '#8a1f2a', 0); txt('IMAGINARIO', 0, -150, 76, '#8a1f2a', 0); txt('de Molière', 0, -60, 46, '#3a2a30', 0, 'center', '700'); jn(ARG, 0, 350, 340, pose('plead', t), 'pain', t); g.restore();
    jn(CROWD[1], -420, 1000, 480, pose('point', t, { armR: -1.9 }), 'happy', t); }); shakeAt(t, t - lt + 0.35, 20); }, 1);
// P5 a man who thinks he has every illness... with nothing wrong
sh(5, 0, (t, u, lt) => { camPath([-60, 700, 1.0], [-60, 720, 1.2], u); bedroom(t, {}); L(1, () => { for (let k = 0; k < 4; k++) bottle(-380 + k * 70, 780, 0.9, ['#5a8a6a', '#8a5a9a', '#c9a24a', '#5a7aaa'][k]);
    jn(ARG, 20, 1000, 520, pose('plead', t), 'pain', t, { sweat: true }); jn(DOC, 380, 1000, 520, pose('point', t, { armR: -1.3 }), 'smug', t, { flip: true }); });
  card(['SANO'], seg(lt, 0.8, 1.1), '#f4ecd8', 300); check(W / 2 + 280, 300, 1, true, seg(lt, 1.0, 1.3)); });
// P6 the fake sick man is played by Molière himself (puts on the nightcap)
sh(6, 0, (t, u, lt) => { camPath([0, 600, 1.3], [0, 600, 1.55], u); study(t, { candle: 1 }); L(1, () => { const k = ease(seg(lt, 0.2, 1.0)); jn(k > 0.5 ? ARG : MOL, 0, 1000, 520, pose('cover', t, { armL: 2.6, armR: -2.6, elbL: 0.6, elbR: -0.6, lean: 0 }), 'grin', t); if (k <= 0.5) nightcap(0, 1000 + lerp(-200, 0, k * 2), 520); }); });
// P7 audience dies laughing
sh(7, 0, (t, u, lt) => { camPath([0, 820, 0.9], [0, 860, 1.05], u); stage(t, {}); L(1, () => { jn(ARG, 0, 1000, 500, pose('plead', t), 'pain', t, { sweat: true }); coughs(0, 500, t, 0.8); }); audience(t, { laugh: 1, clap: 1 }); });
// P8 but Molière WAS sick, very sick (backstage, sweating, real cough)
sh(8, 0, (t, u, lt) => { fx({ sepia: 0.25 }); camPath([0, 640, 1.2], [0, 620, 1.5], u, easeIn); study(t, { dark: 1 }); L(1, () => { jn(MOL, 50, 1000, 520, cough(t), 'pain', t, { sweat: true }); coughs(60, 520, t); }); shakeAt(t, t - lt + 0.4, 14);
  card(['SÍ ESTABA', 'ENFERMO'], seg(lt, 0.4, 0.8), '#f4ecd8', 300); });
// P9 lungs very bad for years (pages of calendar fly, he coughs at desk by candle)
sh(9, 0, (t, u, lt) => { fx({ sepia: 0.3 }); camPath([200, 660, 1.1], [220, 680, 1.25], u); study(t, { dark: 1 }); L(1, () => { jn(MOL, 120, 1000, 500, mixPose(pose('write', t, { kneeL: 1.4, kneeR: 1.4, legL: -1.4, legR: -1.4, bob: -55 }), cough(t), 0.5 + 0.5 * Math.sin(t * 3)), 'worried', t); });
  screen(() => { for (let k = 0; k < 4; k++) { const ph = clamp(lt * 0.6 - k * 0.2); if (ph <= 0) continue; g.save(); g.translate(lerp(W - 200, 180 + k * 220, easeOut(ph)), lerp(300, 260 + (k % 2) * 120, easeOut(ph))); g.rotate((k - 1.5) * 0.25); rr(-80, -90, 160, 180, 8); ol('#f4ecd8', 5); txt(String(1668 + k), 0, 10, 44, '#8a2a2a', 0); g.restore(); } }); });
// P10 17 February, 4th performance, full house
sh(10, 0, (t, u, lt) => { camPath([0, 760, 0.8], [0, 800, 0.95], u); stage(t, { close: lerp(0.6, 0, ease(seg(lt, 0.2, 1.4))) }); audience(t, {}); card(['17 FEB 1673', '4ª FUNCIÓN'], seg(lt, 0.1, 0.4), '#f4ecd8', 300); });
// P11 mid-scene a coughing fit he can't stop
sh(11, 0, (t, u, lt) => { camPath([0, 720, 1.1], [0, 700, 1.6], u, easeIn); stage(t, { spot: 1, sx: 0 }); L(1, () => { armchair(0, 1000, 1.1); jn(ARG, 0, 1000 - 40, H0, cough(t), 'pain', t, { sweat: true }); coughs(0, 500, t, 1); });
  handheld(t, 10); shakeAt(t, t - lt + 0.3, 24); shakeAt(t, t - lt + 1.4, 20); }, 1);
// P12 and the audience... applauds. They think it's part of the comedy
sh(12, 0, (t, u, lt) => { camPath([0, 1300, 1.0], [0, 1300, 1.1], u); stage(t, {}); L(1, () => { jn(ARG, 0, 1000, 480, cough(t), 'pain', t); }); audience(t, { clap: 1, laugh: 1 }); card(['¡BRAVO!'], seg(lt, 0.2, 0.5), '#f4ecd8', 300); });
// P13 he hides it, improvises, and finishes the play (bows; curtain closes)
sh(13, 0, (t, u, lt) => { camPath([0, 720, 1.0], [0, 720, 0.9], u); const c = ease(seg(lt, 1.6, 2.8)); stage(t, { close: c }); L(1, () => { if (c < 0.95) { const bow = clamp(Math.sin(lt * 2.2)); jn(ARG, 0, 1000, 500, pose('stand', t, { lean: 0.5 * bow, armL: 0.9, armR: -1.6 * bow }), 'grin', t, { sweat: true }); } }); audience(t, { clap: 1 }); });
// P14 carried home in the same chair from the stage
sh(14, 0, (t, u, lt) => { const x = lerp(-500, 500, u); camTo(x, 720, 0.95); street(t, { night: 1 }); L(1, () => { jn(CARR[0], x - 230, 1000, 480, pose('walk', t, { armL: 1.3, armR: -1.3, elbL: -0.3, elbR: 0.3 }), 'worried', t);
    armchair(x, 900 + Math.sin(t * 6) * 8, 0.9); jn(ARG, x, 860 + Math.sin(t * 6) * 8, 430, pose('sit', t, { lean: 0.15 }), 'closed', t);
    jn(CARR[1], x + 230, 1000, 480, pose('walk', t + 0.5, { armL: 1.3, armR: -1.3, elbL: -0.3, elbR: 0.3 }), 'worried', t, { flip: true }); }); });
// P15 that same night he died, aged 51 (candle goes out)
sh(15, 0, (t, u, lt) => { camPath([200, 760, 1.2], [380, 760, 1.5], u); const off = lt > 1.2; bedroom(t, { sleeper: !off, candle: off ? 0 : 1 }); L(1, () => jn(WIFE, 150, 1000, 480, pose(off ? 'cover' : 'stand', t), off ? 'sad' : 'worried', t, { flip: true }));
  if (off) { fx({ sepia: 0.6 }); card(['1622 – 1673'], seg(lt, 1.4, 1.8), '#f4ecd8', 300); } });
// P16 the priest he asked for didn't arrive in time
sh(16, 0, (t, u, lt) => { const x = lerp(-900, 200, ease(u)); camTo(x + 100, 720, 1.0); street(t, { night: 1 }); L(1, () => { g.save(); g.translate(500, 1000); rr(-130, -380, 260, 380, 8); ol('#5a3a22', 7); circ(80, -190, 12); ol('#d9b25a', 4); g.restore();
    jn(PRIEST, x, 1000, 500, pose('run', t), 'worried', t, { sweat: true }); }); check(W / 2 + 300, 330, 1, false, seg(lt, 1.2, 1.5)); card(['TARDE'], seg(lt, 1.0, 1.3), '#f4ecd8', 330); }, 1);
// P17 as an actor, only allowed to be buried at night, almost in secret
sh(17, 0, (t, u, lt) => { camPath([-100, 700, 0.9], [60, 720, 1.05], u); cemetery(t); L(1, () => { for (let i = 0; i < 4; i++) { const d = i === 0 ? WIFE : CROWD[i + 1]; jn(d, -420 + i * 190, 1000, 440, pose('stand', t + i), 'sad', t); }
    jn(CROWD[5], 480, 1000, 470, pose('carry', t), 'sad', t, { flip: true }); g.save(); g.translate(400, 740); line([[0, -40], [0, 0]], 5); rr(-30, 0, 60, 70, 8); ol('#ffd27a', 5); g.globalAlpha = 0.2; circ(0, 40, 200); ol('#ffcf6a', 0); g.restore(); });
  card(['DE NOCHE'], seg(lt, 0.2, 0.5), '#f4ecd8', 300); });
// P18 the man who mocked fake invalids... died playing one (empty stage, the armchair in a spotlight)
sh(18, 0, (t, u, lt) => { fx({ sepia: 0.5 }); camPath([0, 740, 0.9], [0, 800, 1.25], u); stage(t, { dark: 1, spot: 1, sx: 0, title: 'EL ENFERMO IMAGINARIO' }); L(1, () => { armchair(0, 1000, 1.1); g.save(); g.translate(60, 690); g.rotate(0.3); nightcap(0, 0.83 * 300, 300); g.restore(); }); });
// P19 would you have kept acting until the end?
sh(19, 0, (t, u, lt) => { camPath([0, 760, 1.05], [0, 780, 1.15], u); stage(t, { spot: 1, sx: 0 }); L(1, () => { armchair(0, 1000, 1.1); jn(ARG, 0, 1000 - 40, H0, pose('sit', t, { armR: -1.5, elbR: -0.2 }), 'grin', t); }); audience(t, {});
  card(['¿SEGUIRÍAS', 'ACTUANDO?'], seg(lt, 0.1, 0.4), '#f4ecd8', 320); });

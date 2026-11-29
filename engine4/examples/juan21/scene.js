// Juan XXI (Pedro Hispano) — Viterbo, techo de su habitación nueva se desplomó 14 may 1277, murió 20 may 1277 (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds, ground, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const POPE = { skin: '#f0c8a4', hair: '#bdb6aa', hairStyle: 'bald', coat: '#f4f1ea', pants: '#e8e2d6', shoes: '#b2242a', beard: true, seed: 1 };
const PEDRO = { skin: '#f0c8a4', hair: '#5a4632', hairStyle: 'bald', coat: '#3a2f5a', pants: '#2a2a30', shoes: '#3a2a22', beard: true, seed: 1 };
const CARD = (i) => ({ skin: ['#e0a97f', '#f2c9a0', '#c98e62', '#f5d2b3'][i % 4], hair: ['#2b1d14', '#999', '#5a3b22', '#141414'][i % 4], hairStyle: ['side', 'bald', 'side', 'bald'][i % 4], coat: '#b2242a', pants: '#8a1a20', shoes: '#222', mustache: i % 2 === 0, seed: 30 + i });
const MASON = (i) => ({ skin: ['#c98e62', '#e0a97f', '#b97f58'][i % 3], hair: ['#2b1d14', '#5a3b22', '#141414'][i % 3], hairStyle: 'side', hat: 'cap', hatColor: ['#8a6a3a', '#5a6a3a', '#6a4a3a'][i % 3], shirt: ['#d8c8a0', '#c8a878', '#a8b890'][i % 3], pants: '#5a4a3a', shoes: '#3a2a22', seed: 50 + i });
const POOR = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#b97f58'][i % 5], hair: ['#2b1d14', '#5a3b22', '#141414', '#7a5a3a', '#999'][i % 5], hairStyle: ['side', 'bun', 'curly', 'side', 'bald'][i % 5],
  coat: ['#8a7a5a', '#6a5a4a', '#7a6a4a', '#5a5a4a'][i % 4], pants: '#4a4036', shoes: '#3a2a22', seed: 70 + i }));
const FLOOR = 960, HP = 560;
// skullcap drawn on top of person() using the same transform chain as the rig
function zucchetto(x, y, h, P, col = '#f8f6f0') { g.save(); g.translate(x, y - (P.jump || 0) * h / 300); g.scale(h / 300, h / 300); g.rotate(P.lean || 0);
  const hipY = -93 - (P.bob || 0) * 0.3, headY = hipY - 90 - 51 * 0.85; g.translate(0, headY); g.rotate(P.tilt || 0); g.beginPath(); g.arc(0, -10, 50, Math.PI * 1.18, Math.PI * 1.82); g.quadraticCurveTo(0, -30, -50 * 0.83, -10 - 50 * 0.56); g.closePath(); ol(col, 6); g.restore(); }
function pope(x, y, h, P, s, t, flip) { person(x, y, h, POPE, P, s, t, flip); zucchetto(x, y, h, P); }
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #46', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function card(s1, s2, a, y = 330) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(110, y - 80, 860, 160, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y - 22, 56, '#24365e', 0); if (s2) txt(s2, W / 2, y + 42, 38, '#b2242a', 0, 'center', '700'); g.globalAlpha = 1; }); }
function tint(c, a) { if (a <= 0) return; screen(() => { g.fillStyle = c; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); }
function dustFall(t, x0, x1, y0, n, k) { if (k <= 0) return; g.save(); for (let i = 0; i < n; i++) { const x = lerp(x0, x1, R(i)), ph = (t * (0.8 + R(i + 3)) + R(i + 7)) % 1; g.globalAlpha = 0.8 * k * (1 - ph); circ(x + Math.sin(ph * 5 + i) * 10, y0 + ph * 900, 5 + R(i + 2) * 8); ol('#e8dcc4', 0); } g.restore(); }
function candle(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-16, -110, 32, 110, 6); ol('#f4ecd0', 5); rr(-40, -6, 80, 14, 6); ol('#c9a24a', 5);
  if (on > 0) { g.globalAlpha = on; g.beginPath(); g.moveTo(0, -170 + Math.sin(t * 9) * 5); g.quadraticCurveTo(22, -130, 0, -112); g.quadraticCurveTo(-22, -130, 0, -170 + Math.sin(t * 9) * 5); ol('#ffcf4a', 4); g.globalAlpha = 0.18 * on; circ(0, -140, 120); ol('#ffe9a0', 0); g.globalAlpha = 1; }
  else smoke(0, -115, t, 0.6); g.restore(); }
function tome(x, y, s, a = 0, col = '#7a2b2b', open = 0) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  if (open) { poly([[-150, -90], [0, -70], [0, 90], [-150, 70]]); ol('#f6efd8', 6); poly([[150, -90], [0, -70], [0, 90], [150, 70]]); ol('#f6efd8', 6); for (let i = 0; i < 5; i++) { line([[-130, -50 + i * 26], [-20, -38 + i * 26]], 3, 'rgba(60,40,30,0.5)'); line([[20, -38 + i * 26], [130, -50 + i * 26]], 3, 'rgba(60,40,30,0.5)'); } }
  else { rr(-90, -120, 180, 240, 10); ol(col, 6); rr(-70, -90, 140, 50, 6); ol('#e8d8a8', 4); line([[-90, -120], [-90, 120]], 10, OUT); } g.restore(); }
// sets
function viterbo(t, o = {}) { // medieval Italian hill town, stone towers
  sky(o.night ? '#28305a' : '#8fc6ea', o.night ? '#5a5a8a' : '#f6e6c8');
  L(0.06, () => { if (!o.night) clouds(t, -1100, 5, 1.2); else for (let i = 0; i < 40; i++) { circ(-1500 + R(i) * 3000, -1300 + R(i + 1) * 900, 3 + R(i + 2) * 3); ol('#fff', 0); } circ(560, -820, 100); ol(o.night ? '#f4f0d8' : '#fff3b0', 0); });
  L(0.25, () => { for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(-2400 + i * 1400, 560, 1100, 460, 0, Math.PI, 0); ol(['#9aae6a', '#8a9e5e', '#a6b874', '#93a463'][i], 5); } });
  L(0.5, () => { for (let i = 0; i < 14; i++) { const x = -2400 + i * 360, h = 260 + R(i) * 300; rr(x, 640 - h, 300, h, 2); ol(['#d8b890', '#c8a880', '#e0c8a0'][i % 3], 5); poly([[x - 14, 640 - h], [x + 314, 640 - h], [x + 150, 640 - h - 90]]); ol('#b8643a', 5);
      for (let k = 0; k < 2; k++) { rr(x + 50 + k * 140, 640 - h + 60, 50, 70, 24); ol(o.night ? '#ffd890' : '#5a4a3a', 4); } if (i % 3 === 1) { rr(x + 100, 640 - h - 520, 110, 520, 2); ol('#cfb088', 5); for (let k = 0; k < 4; k++) { rr(x + 92 + k * 32, 640 - h - 550, 22, 34, 2); ol('#cfb088', 4); } } } });
  L(1, () => { g.fillStyle = '#c8b090'; g.fillRect(-5000, 700, 10000, 3000); line([[-5000, 700], [5000, 700]], 6); for (let i = -30; i < 30; i++) for (let j = 0; j < 6; j++) { rr(i * 160 + (j % 2) * 80, 720 + j * 80, 150, 70, 10); ol('#b8a080', 3); } });
}
function palace(t, o = {}) { // papal palace facade: old stone base + (optional) new upper room
  viterbo(t, o); L(1, () => { rr(-560, FLOOR - 900, 1120, 900, 4); ol('#d8c4a0', 7); for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(-470 + i * 188, FLOOR - 160, 70, Math.PI, 0); g.lineTo(-400 + i * 188, FLOOR); g.lineTo(-540 + i * 188, FLOOR); g.closePath(); ol('#6a5a4a', 5); }
    for (let i = 0; i < 5; i++) { rr(-430 + i * 200, FLOOR - 640, 70, 130, 34); ol('#5a4a3a', 5); } for (let k = 0; k < 11; k++) { rr(-560 + k * 104, FLOOR - 950, 60, 50, 2); ol('#d8c4a0', 5); }
    const nb = o.build ?? 1; if (nb > 0) { const hh = 420 * nb; rr(-380, FLOOR - 900 - hh, 760, hh, 2); ol('#f0e0c0', 7); if (nb > 0.6) { poly([[-420, FLOOR - 900 - hh], [420, FLOOR - 900 - hh], [0, FLOOR - 900 - hh - 160]]); ol('#c8643a', 7); rr(-80, FLOOR - 900 - hh + 120, 160, 180, 70); ol(o.night ? '#ffd890' : '#7fa0b8', 5); } } });
}
function study(t, o = {}) { // the new room: wooden beam ceiling, shelves, desk, bed
  const crack = o.crack || 0, fall = o.fall || 0; g.fillStyle = '#e8d4b0'; g.fillRect(0, 0, W, H);
  L(0.6, () => { rr(-1400, -1200, 2800, 2400, 0); ol('#e8d4b0', 0); for (let r = 0; r < 4; r++) { rr(-1300, -20 + r * 210, 900, 22, 0); ol('#7a5038', 5); for (let i = 0; i < 16; i++) { const h = 120 + R(i + r * 16) * 50; rr(-1290 + i * 55, -20 + r * 210 - h, 44, h, 3); ol(['#7a2b2b', '#2f4a6a', '#3a5a3a', '#8a6a2a', '#5a3a5a'][Math.floor(R(i * 3 + r) * 5)], 4); } }
    rr(420, -150, 300, 420, 140); ol(o.night ? '#28305a' : '#9ad0e8', 8); line([[570, -150], [570, 270]], 7); });
  L(1, () => { g.fillStyle = '#8a5a3a'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7); if (o.bed) { rr(-60, FLOOR - 230, 640, 120, 16); ol('#f4ecd8', 7); rr(-100, FLOOR - 340, 60, 340, 8); ol('#6a4a32', 6); rr(580, FLOOR - 250, 50, 250, 8); ol('#6a4a32', 6); rr(-40, FLOOR - 260, 170, 60, 26); ol('#fff', 6); } });
  // ceiling beams on main plane (they crack/fall)
  L(1, () => { g.save(); const y0 = -330; rr(-2000, y0 - 600, 4000, 600, 0); ol('#c8b490', 0);
    for (let i = 0; i < 9; i++) { const x = -1200 + i * 300, d = fall * (500 + R(i) * 900) * (0.6 + R(i + 4)), a = fall * (R(i + 2) - 0.5) * 1.6; g.save(); g.translate(x, y0 + 30 + d); g.rotate(a + (crack > 0 ? Math.sin(t * 40 + i) * 0.01 * crack : 0)); rr(-130, -36, 260, 72, 8); ol('#6a4a32', 6); g.restore(); }
    rr(-2000, y0 - 10 + fall * 300, 4000, 40, 0); ol('#5a3a28', 7); if (crack > 0) { g.save(); g.globalAlpha = Math.min(1, crack * 2); line([[-200, y0 + 30], [-120, y0 + 120], [-180, y0 + 200], [-60, y0 + 300]], 8); line([[260, y0 + 30], [200, y0 + 160], [300, y0 + 260]], 7); g.restore(); } g.restore(); });
}
function apothecary(t, lt) { g.fillStyle = '#5a4a3a'; g.fillRect(0, 0, W, H);
  L(0.5, () => { for (let r = 0; r < 5; r++) { rr(-1500, -900 + r * 240, 3000, 22, 0); ol('#8a5a3a', 5); for (let i = 0; i < 26; i++) { const x = -1480 + i * 115; rr(x, -900 + r * 240 - 110, 70, 110, 16); ol(['#7fb3c9', '#c9a24a', '#a8c88a', '#d88a6a'][(i + r) % 4], 4); rr(x + 18, -900 + r * 240 - 140, 34, 32, 4); ol('#6a4a32', 3); } } });
  L(1, () => { g.fillStyle = '#7a5038'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7); rr(-560, FLOOR - 300, 640, 300, 12); ol('#a8703e', 7);
    // mortar & pestle grinding
    g.save(); g.translate(-300, FLOOR - 300); ell(0, -40, 80, 50); ol('#c8c0b0', 6); g.rotate(Math.sin(t * 8) * 0.5); rr(-10, -170, 20, 120, 8); ol('#a89a88', 5); g.restore(); });
}
function scriptorium(t, lt) { g.fillStyle = '#4a3a5a'; g.fillRect(0, 0, W, H); // map of Europe with books flying out
  screen(() => { rr(100, 420, 880, 1000, 26); ol('#e8d8a8', 8); g.save(); g.beginPath(); g.rect(110, 430, 860, 980); g.clip();
    g.fillStyle = '#9ad0e8'; g.fillRect(110, 430, 860, 980); const land = [[180, 1300], [260, 1000], [300, 820], [420, 700], [520, 560], [700, 520], [900, 600], [960, 900], [900, 1250], [760, 1380], [600, 1260], [560, 1360], [430, 1260], [330, 1380]]; poly(land); ol('#c8d89a', 6);
    poly([[560, 1100], [600, 1180], [650, 1300], [620, 1340], [580, 1250]]); ol('#c8d89a', 5); g.restore();
    const cities = [[540, 1180, 'VITERBO'], [330, 1150, ''], [470, 900, ''], [620, 760, ''], [800, 820, ''], [420, 760, ''], [300, 960, ''], [760, 1050, '']];
    for (let i = 0; i < cities.length; i++) { const [x, y, nm] = cities[i], k = back(seg(lt, 0.2 + i * 0.28, 0.5 + i * 0.28)); if (k <= 0) continue; g.save(); g.translate(x, y); g.scale(k, k); tome(0, 0, 0.32, 0, i ? '#7a2b2b' : '#b2242a'); g.restore(); if (nm) txt(nm, x, y + 70, 30, '#24365e', 6); if (i) line([[540, 1180], [lerp(540, x, k), lerp(1180, y, k)]], 4, 'rgba(178,36,42,0.6)'); } }); }
function popeList(t, lt, o = {}) { g.fillStyle = '#2f2a3a'; g.fillRect(0, 0, W, H);
  screen(() => { rr(140, 380, 800, 1100, 20); ol('#f4ecd0', 8); txt('PAPAS JUAN', W / 2, 470, 60, '#24365e', 0);
    const rows = ['JUAN XVIII', 'JUAN XIX', 'JUAN XX', 'JUAN XXI']; for (let i = 0; i < 4; i++) { const y = 640 + i * 200, k = seg(lt, 0.15 + i * 0.25, 0.4 + i * 0.25); if (k <= 0) continue; g.globalAlpha = k;
      if (i === 2) { txt(rows[i], W / 2, y, 72, o.gone ? '#b8b0a0' : '#24365e', 0); if (lt > 1.2) { const a = seg(lt, 1.2, 1.5); line([[260, y], [lerp(260, 820, a), y]], 14, '#e23b3b'); if (a >= 1) txt('¿?', 880, y - 10, 80, '#e23b3b', 10); } }
      else txt(rows[i], W / 2, y, 72, i === 3 ? '#b2242a' : '#24365e', 0); g.globalAlpha = 1; } }); }
// poses
const READ = (t) => pose('sit', t, { armL: 0.8, armR: -0.8, elbL: -1.6, elbR: 1.6, tilt: 0.1 + Math.sin(t * 0.7) * 0.03 });
const LIE = { lean: -1.5708 };
// ---------- shots ----------
// P0a hook: the pope reading, the ceiling cracks above him — beams start to fall
sh(0, 0, (t, u, lt) => { CPz([60, 420, 1.0], [60, 380, 1.12], u); study(t, { crack: seg(lt, 0, 0.6), fall: easeIn(seg(lt, 0.9, 1.8)) * 0.5 }); L(1, () => { rr(-60, FLOOR - 260, 520, 40, 8); ol('#8a5a3a', 6); tome(200, FLOOR - 285, 0.6, 0, '#7a2b2b', 1); pope(-160, FLOOR + 30, HP, pose('shock', t, { lean: 0.05 }), { expr: 'shock', look: 0.3 }, t); });
  dustFall(t, -200, 500, -280, 26, seg(lt, 0.2, 0.6)); shakeAt(t, 0.15, 30); shakeAt(t, t - lt + 1.0, 30); popText('ERA MÉDICO Y PAPA…', 1500, lt, 0.05, '#fff', 84); tag(); }, 1);
// P0b cut away: dust cloud fills the window of the new room from outside
sh(0, 0.6, (t, u, lt) => { camPath([0, -220, 0.65], [0, -260, 0.7], u); palace(t); L(1, () => { puff(0, FLOOR - 1200, 2.6, seg(lt, 0.1, 1.6), '#e8dcc4'); puff(-200, FLOOR - 1100, 1.8, seg(lt, 0.3, 1.9), '#d8ccb4'); }); L(0.3, () => { for (let i = 0; i < 6; i++) bird(-200 + i * 90 + lt * 300, -300 - lt * 200 - i * 25, 1.1, t + i); });
  shakeAt(t, t - lt + 0.1, 34); popText('…LO MATÓ SU TECHO', 1500, lt, 0.15, '#ff6b6b', 92); tag(); }, 1);
// P1 the weirdest part: his name — a nameplate spins in with "?"
sh(1, 0, (t, u, lt) => { tint('#2f2a3a', 1); screen(() => { const k = back(seg(lt, 0.1, 0.5)); g.save(); g.translate(W / 2, 960); g.rotate((1 - k) * 2); g.scale(k, k); rr(-380, -130, 760, 260, 24); ol('#f4ecd0', 8); txt('JUAN ¿?', 0, 0, 120, '#b2242a', 0); g.restore(); zucchettoScreen(W / 2, 640, 1.6 * k); }); popText('¿CÓMO SE LLAMABA?', 1450, lt, 0.4, '#ffd23f', 80); });
function zucchettoScreen(x, y, s) { if (s <= 0) return; g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.arc(0, 30, 90, Math.PI, 0); g.quadraticCurveTo(0, 10, -90, 30); g.closePath(); ol('#f8f6f0', 8); g.restore(); }
// P2 Italy 1277: pan over Viterbo, the pope blesses from the palace steps
sh(2, 0, (t, u, lt) => { camPath([-400, 300, 0.75], [0, 520, 0.95], u); palace(t, { build: 0 }); L(0.15, () => birds(t, -800, -500, 5, 1.2)); L(1, () => { pope(0, FLOOR + 40, 500, pose('stand', t, { armR: -2.2 + Math.sin(t * 3) * 0.2, elbR: -0.3 }), { expr: 'smile' }, t); crowdRow(t, -700, FLOOR + 300, 6, 420, 260, { cast: POOR, pose: (i) => i % 2 ? 'clap' : 'stand', expr: () => 'happy' }); });
  card('ITALIA · 1277', 'EL PAPA JUAN XXI, EN VITERBO', seg(lt, 0.2, 0.5), 330); });
// P3 before: Pedro Hispano the doctor grinds remedies, hands a flask to a patient
sh(3, 0, (t, u, lt) => { CPz([-100, 560, 1.0], [-60, 560, 1.12], u); apothecary(t, lt); L(1, () => { person(-460, FLOOR, HP, PEDRO, pose('crank', t), { expr: 'determined', look: 0.6 }, t); const k = seg(lt, 0.6, 1.4);
    person(380, FLOOR, HP, POOR[2], pose('stand', t, { armL: 0.9 * k, elbL: -0.6 * k }), { expr: k > 0.8 ? 'happy' : 'worried', look: -0.6 }, t, true); rr(lerp(-200, 210, ease(k)) - 22, FLOOR - 380, 44, 60, 14); ol('#7fb3c9', 5); });
  card('PEDRO HISPANO', 'MÉDICO FAMOSO', seg(lt, 0.2, 0.5), 330); fx({ sepia: 0.2 }); });
// P4 his remedy book for the poor spreads across Europe
sh(4, 0, (t, u, lt) => { scriptorium(t, lt); popText('"TESORO DE LOS POBRES"', 300, lt, 0.1, '#ffd23f', 70); });
// P5 the detail: list of popes, JUAN XX crossed out
sh(5, 0, (t, u, lt) => { popeList(t, lt + 0.6); popText('NO EXISTIÓ', 1640, lt, 0.9, '#ff6b6b', 100); });
// P6 counting error: a scribe counts on fingers, jumps from XIX to XXI
sh(6, 0, (t, u, lt) => { CPz([0, 560, 1.05], [0, 520, 1.2], u); study(t); L(1, () => { rr(-300, FLOOR - 260, 600, 40, 8); ol('#8a5a3a', 6); tome(0, FLOOR - 285, 0.6, 0, '#7a2b2b', 1); person(-330, FLOOR, HP, CARD(1), pose('think', t), { expr: lt > 1.2 ? 'shock' : 'neutral', look: 0.5 }, t); person(330, FLOOR, HP, CARD(2), pose('point', t), { expr: 'smug', talk: true, look: -0.5 }, t, true); });
  screen(() => { const k = seg(lt, 0.2, 1.2); txt('XIX', 300, 420, 110, '#24365e', 12); g.save(); g.globalAlpha = 1 - k; txt('XX', W / 2, 420, 110, '#24365e', 12); g.restore(); const k2 = back(seg(lt, 0.8, 1.1)); g.save(); g.translate(780, 420); g.scale(k2, k2); txt('XXI', 0, 0, 120, '#b2242a', 12); g.restore(); line([[390, 520], [690, 520]], 8, '#ffd23f'); });
  popText('¡SE LO SALTARON!', 1550, lt, 1.0, '#ffd23f', 84); });
// P7 what he loved: the pope buried in books, pages turning
sh(7, 0, (t, u, lt) => { CPz([-100, 520, 1.1], [-100, 480, 1.3], u); study(t); L(1, () => { for (let i = 0; i < 7; i++) tome(240 + (i % 2) * 20, FLOOR - 40 - i * 60, 0.5, 1.5708 + (R(i) - 0.5) * 0.2, ['#7a2b2b', '#2f4a6a', '#3a5a3a', '#8a6a2a'][i % 4]); pope(-200, FLOOR + 30, HP, READ(t), { expr: 'happy', look: 0.4, shadow: false }, t);
    g.save(); g.translate(-50, FLOOR - 330); tome(0, 0, 0.55, 0, '#7a2b2b', 1); const ph = (lt * 1.2) % 1; g.scale(Math.cos(ph * Math.PI), 1); poly([[0, -70], [140, -90], [140, 70], [0, 90]]); ol('#fffaf0', 5); g.restore(); });
  popText('AMABA ESTUDIAR', 420, lt, 0.2, '#ffd23f', 96); });
// P8 orders a new room: masons stack stones, the new floor rises on top of the palace
sh(8, 0, (t, u, lt) => { camPath([0, 100, 0.62], [0, -120, 0.68], u); palace(t, { build: ease(seg(u, 0.1, 0.95)) }); L(1, () => { pope(-420, FLOOR + 40, 480, pose('point', t, { armR: -2.0 }), { expr: 'happy', talk: true }, t);
    for (let i = 0; i < 3; i++) { const x = -250 + i * 250, y = FLOOR - 900; person(x, y, 380, MASON(i), pose(i === 1 ? 'carry' : 'stamp', t + i * 0.3), { expr: 'determined' }, t, i === 2); } });
  card('UN CUARTO NUEVO', 'SOLO PARA ÉL', seg(lt, 0.3, 0.6), 1600); });
// P9 hours among books: candle burns down, window turns from day to night (time-lapse)
sh(9, 0, (t, u, lt) => { CPz([60, 520, 1.1], [60, 500, 1.2], u); study(t, { night: u > 0.5 }); L(1, () => { rr(-260, FLOOR - 260, 620, 40, 8); ol('#8a5a3a', 6); tome(80, FLOOR - 285, 0.6, 0, '#7a2b2b', 1); candle(300, FLOOR - 262, lerp(1.1, 0.6, u), t);
    pope(-160, FLOOR + 30, HP, READ(t), { expr: 'neutral', look: 0.5, shadow: false }, t); }); tint('#1a1a40', 0.25 * u); screen(() => { g.save(); g.translate(880, 1500); circ(0, 0, 90); ol('#fbf7ea', 7); g.rotate(lt * 5); line([[0, 0], [0, -70]], 8); g.rotate(-lt * 4.6); line([[0, 0], [45, 0]], 8); g.restore(); }); });
// P10 but that wasn't the worst: red flash on the new room from outside
sh(10, 0, (t, u, lt) => { camPath([0, -200, 0.7], [0, -400, 0.95], u, easeOut); palace(t); tint('#a01020', 0.18); shakeAt(t, t - lt + 0.05, 14); popText('PERO ESO NO FUE LO PEOR', 330, lt, 0.05, '#ff6b6b', 70); });
// P11 rushed work on top of the old palace: masons hurry, a wall wobbles, mortar drips
sh(11, 0, (t, u, lt) => { camPath([-100, -300, 0.85], [100, -260, 0.95], u); palace(t); L(1, () => { for (let i = 0; i < 4; i++) { const x = -1000 + ((lt * 500 + i * 520) % 2000); person(x, FLOOR - 900, 380, MASON(i), pose('run', t + i * 0.3), { expr: 'determined', sweat: true }, t); }
    g.save(); g.translate(0, FLOOR - 900); g.rotate(Math.sin(t * 6) * 0.02); rr(-380, -420, 760, 420, 2); ol(null, 0); g.restore(); for (let i = 0; i < 4; i++) { const ph = (t * 0.8 + i / 4) % 1; circ(-300 + i * 200, FLOOR - 900 + ph * 300, 10); ol('#c8c0b0', 4); } });
  popText('¡RÁPIDO, RÁPIDO!', 330, lt, 0.2, '#ffd23f', 90); }, 1);
// P12 14 May 1277: night, the pope lies down in his new room
sh(12, 0, (t, u, lt) => { CPz([60, 440, 1.0], [80, 440, 1.08], u); study(t, { bed: 1, night: 1 }); L(1, () => { pope(lerp(-420, -200, seg(lt, 0, 0.6)), FLOOR + 30, HP, pose('walk', t), { expr: 'smile', look: 0.5 }, t); candle(470, FLOOR - 20, 1.0, t); }); tint('#1a1a40', 0.2);
  card('14 DE MAYO DE 1277', 'VITERBO, NOCHE', seg(lt, 0.3, 0.6), 330); });
// P13 a crack: the pope looks up, dust trickles
sh(13, 0, (t, u, lt) => { CPz([60, 380, 1.05], [60, 260, 1.25], u); study(t, { bed: 1, night: 1, crack: seg(lt, 0.2, 1.2) }); L(1, () => { pope(-200, FLOOR + 30, HP, pose('stand', t, { tilt: -0.3 }), { expr: 'scared', look: 0.3 }, t); }); dustFall(t, -300, 400, -280, 30, seg(lt, 0.3, 0.8)); tint('#1a1a40', 0.2); shakeAt(t, t - lt + 0.25, 14);
  popText('CRAC…', 1500, lt, 0.2, '#fff', 110); });
// P14 here everything went wrong: snap zoom on the beam, red tint
sh(14, 0, (t, u, lt) => { CPz([0, -100, 1.4], [0, -250, 2.0], u, easeOut); study(t, { night: 1, crack: 1 + lt }); tint('#a01020', 0.22 * u); dustFall(t, -500, 500, -300, 40, 1); shakeAt(t, t - lt + 0.1, 24); popText('AQUÍ TODO SALIÓ MAL', 1500, lt, 0.1, '#ff6b6b', 76); });
// P15 collapse: beams drop, cut to a white dust cloud (no body shown)
sh(15, 0, (t, u, lt) => { CPz([60, 400, 0.95], [60, 450, 1.0], u); study(t, { bed: 1, night: 1, fall: easeIn(seg(lt, 0, 0.7)) }); L(1, () => { puff(200, FLOOR - 300, 4, seg(lt, 0.5, 2.2), '#e8dcc4'); puff(-300, FLOOR - 200, 3, seg(lt, 0.6, 2.4), '#d8ccb4'); });
  tint('#e8dcc4', seg(lt, 0.6, 1.0) * 0.85 - seg(lt, 1.6, 2.4) * 0.5); shakeAt(t, t - lt + 0.55, 48, 3); popText('¡SE DESPLOMÓ!', 960, lt, 0.7, '#b2242a', 100); }, 1);
// P16 pulled out alive: cardinals carry him on a stretcher out of the rubble
sh(16, 0, (t, u, lt) => { const x = lerp(-500, 200, ease(u)); camTo(x * 0.7, 560, 0.95); palace(t, { night: 1, build: 0.5 }); L(1, () => { for (let i = 0; i < 8; i++) { rr(-500 + R(i) * 700, FLOOR - 70 - R(i + 1) * 40, 120 + R(i + 2) * 80, 60, 10); ol('#b8a080', 5); }
    rr(x - 230, FLOOR - 300, 460, 40, 10); ol('#8a5a3a', 6); person(x - 330, FLOOR + 20, 480, CARD(0), pose('carry', t, { legL: Math.sin(t * 6) * 0.3, legR: -Math.sin(t * 6) * 0.3 }), { expr: 'worried' }, t); person(x + 330, FLOOR + 20, 480, CARD(3), pose('carry', t, { legL: Math.sin(t * 6) * 0.3, legR: -Math.sin(t * 6) * 0.3 }), { expr: 'worried' }, t, true);
    g.save(); g.translate(x + 170, FLOOR - 330); g.rotate(-1.5708); person(0, 0, 360, POPE, pose('stand', 0, { armL: 0.1, armR: -0.1 }), { expr: 'pain', shadow: false }, t); zucchetto(0, 0, 360, pose('stand', 0)); g.restore(); rr(x - 120, FLOOR - 390, 300, 80, 30); ol('#d8c8a8', 6); });
  tint('#1a1a40', 0.2); card('TODAVÍA VIVO', 'ENTRE LOS ESCOMBROS', seg(lt, 0.3, 0.6), 330); });
// P17 six days later: calendar pages fly 14 -> 20 MAYO, candle goes out
sh(17, 0, (t, u, lt) => { tint('#2f2a3a', 1); screen(() => { const d = Math.min(20, 14 + Math.floor(seg(lt, 0.1, dur(17) * 0.7) * 6.99)); rr(300, 560, 480, 560, 24); ol('#f4ecd0', 8); rr(300, 560, 480, 130, 24); ol('#b2242a', 8); txt('MAYO 1277', W / 2, 625, 54, '#fff', 0); txt(String(d), W / 2, 900, 230, '#24365e', 0);
    const ph = (lt * 4) % 1; if (d < 20) { g.save(); g.globalAlpha = 1 - ph; g.translate(W / 2 + ph * 400, 900 - ph * 300); g.rotate(ph * 2); rr(-200, -200, 400, 400, 20); ol('#f4ecd0', 6); g.restore(); } candle(W / 2, 1600, 1.6, t, lt < dur(17) * 0.75 ? 1 : 0); });
  popText('6 DÍAS DESPUÉS', 380, lt, 0.1, '#ffd23f', 90); });
// P18 pope only 8 months: empty ruined room at dawn, his skullcap on the rubble, wind
sh(18, 0, (t, u, lt) => { camPath([0, 700, 1.3], [0, 760, 1.6], u); sky('#e98a5a', '#f6d29a'); L(0.3, () => clouds(t, -900, 4, 1)); L(1, () => { g.fillStyle = '#c8b090'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    for (let i = 0; i < 12; i++) { g.save(); g.translate(-700 + R(i) * 1400, FLOOR - 20 - R(i + 1) * 120); g.rotate((R(i + 2) - 0.5) * 1.2); rr(-90, -30, 180 + R(i + 3) * 120, 60, 8); ol(i % 3 ? '#b8a080' : '#6a4a32', 6); g.restore(); }
    tome(-200, FLOOR - 150, 0.6, 0.4, '#7a2b2b', 1); g.save(); g.translate(150, FLOOR - 200); g.scale(1.3, 1.3); g.beginPath(); g.arc(0, 0, 60, Math.PI, 0); g.quadraticCurveTo(0, -18, -60, 0); g.closePath(); ol('#f8f6f0', 6); g.restore(); });
  wind(t, 8, 0.6, 200, 1200); card('PAPA SOLO 8 MESES', 'LO MATÓ SU LUGAR FAVORITO', seg(lt, dur(18) * 0.35, dur(18) * 0.5), 330); fx({ sepia: 0.3 }); });
// P19 question: brand-new room, a crack crawls across the ceiling over an empty bed
sh(19, 0, (t, u, lt) => { CPz([200, 380, 1.0], [200, 300, 1.12], u, easeIn); study(t, { bed: 1, crack: 0.5 + 0.5 * Math.sin(t * 2) }); dustFall(t, 0, 600, -280, 18, 0.6);
  screen(() => { const k = back(seg(lt, 0.3, 0.6)); g.save(); g.translate(W / 2, 1500); g.scale(k, k); rr(-470, -110, 940, 220, 30); ol('rgba(20,15,30,0.85)', 6); txt('¿DORMIRÍAS AHÍ?', 0, 0, 84, '#ffd23f', 0); g.restore(); }); tag(); });
function CPz(a, b, u, e) { camPath(a, b, u, e); }

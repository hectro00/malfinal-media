// Pierre Curie — París, 19 abr 1906, rue Dauphine: resbaló bajo un carro de carga tirado por caballos (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, puff, speedLines, sky, wind, lamp, building } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, ground, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const PIE = { skin: '#f0c8a4', hair: '#4a3a2e', hairStyle: 'side', beard: true, hat: 'bowler', hatColor: '#26262e', coat: '#2f3442', pants: '#24242c', shoes: '#111', seed: 5 };
const PIEL = Object.assign({}, PIE, { hat: null, coat: null, jacket: '#3a3f52', shirt: '#f4f0e6', tie: '#222' }); // lab, no hat
const MAR = { skin: '#f2d2b6', hair: '#6a4a32', hairStyle: 'bun', dress: true, coat: '#2a2a34', pants: '#2a2a34', shoes: '#1a1a1a', seed: 6 };
const PROF = (i) => ({ skin: ['#e8b98f', '#f2c9a0', '#e0a97f'][i % 3], hair: ['#999', '#5a3b22', '#2b1d14'][i % 3], hairStyle: ['bald', 'side', 'side'][i % 3], hat: ['top', 'bowler', 'top'][i % 3], hatColor: '#222', coat: ['#45405a', '#5a4636', '#2f3b2f'][i % 3], pants: '#2a2a30', shoes: '#1b1b1b', mustache: i !== 1, glasses: i === 1, seed: 30 + i });
const COCH = { skin: '#c98e62', hair: '#5a3b22', hairStyle: 'side', hat: 'cap', hatColor: '#3a3028', coat: '#6a4a2a', pants: '#3a3028', shoes: '#222', mustache: true, seed: 70 };
const FLOOR = 960, HP = 560;
const RAIN_T = '#4a5468', RAIN_B = '#8a96a8';
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #48', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function card(s1, s2, a, y = 330) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(110, y - 80, 860, 160, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y - 22, 56, '#24365e', 0); if (s2) txt(s2, W / 2, y + 42, 38, '#b2242a', 0, 'center', '700'); g.globalAlpha = 1; }); }
function tint(c, a) { if (a <= 0) return; screen(() => { g.fillStyle = c; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); }
function rain(t, amt = 1) { screen(() => { g.save(); g.strokeStyle = 'rgba(210,222,240,0.55)'; g.lineCap = 'round'; for (let i = 0; i < 90 * amt; i++) { const x = ((R(i) * W * 1.3 + t * 300) % (W * 1.3)) - W * 0.15, y = ((R(i + 3) * H + t * (1900 + R(i + 1) * 700)) % (H + 200)) - 100; g.lineWidth = 3 + R(i + 5) * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 26, y + 70); g.stroke(); } g.restore(); }); }
function splashes(t, y, n = 14) { for (let i = 0; i < n; i++) { const ph = (t * 2 + R(i)) % 1, x = -1400 + R(i + 2) * 2800; g.globalAlpha = 1 - ph; ell(x, y + 30 + R(i + 4) * 300, 20 + ph * 60, 6 + ph * 10); g.strokeStyle = 'rgba(220,230,245,0.8)'; g.lineWidth = 3; g.stroke(); } g.globalAlpha = 1; }
function umbrella(x, y, s, rot = 0, col = '#1e1e26') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); line([[0, 0], [0, 260]], 8, '#3a2a22'); g.beginPath(); g.arc(14, 260, 14, Math.PI, 0, true); g.strokeStyle = '#3a2a22'; g.lineWidth = 8; g.stroke(); g.beginPath(); g.moveTo(-190, 40); g.quadraticCurveTo(0, -150, 190, 40); for (let k = 3; k >= -3; k--) g.quadraticCurveTo(k * 63 + 31, 10, k * 63 - 32 + (k === -3 ? -31 : 0), 40); ol(col, 7); g.restore(); }
function vial(x, y, s, t, glow = 1) { g.save(); g.translate(x, y); g.scale(s, s); if (glow > 0) { const gr = g.createRadialGradient(0, 0, 4, 0, 0, 160); gr.addColorStop(0, `rgba(140,255,200,${0.65 * glow})`); gr.addColorStop(1, 'rgba(140,255,200,0)'); g.fillStyle = gr; g.fillRect(-170, -170, 340, 340); } rr(-22, -50, 44, 90, 14); ol('#d8f4ea', 5); rr(-16, -10, 32, 46, 10); ol(`rgba(120,255,190,${0.6 + 0.4 * Math.sin(t * 5) * 0.5})`, 0); rr(-14, -66, 28, 20, 4); ol('#8a5a3a', 4); g.restore(); }
function medal(x, y, s, t, label = 'NÓBEL') { g.save(); g.translate(x, y); g.scale(s, s); poly([[-50, -200], [-10, -60], [10, -60], [50, -200]]); ol('#2a4a9a', 6); circ(0, 0, 90); ol('#ffd23f', 8); circ(0, 0, 66); ol('#e8b82a', 5); txt(label, 0, 4, 30, '#7a5a1a', 0); const sh = (t * 0.7) % 1; g.globalAlpha = 0.6; poly([[-80 + sh * 160, -80], [-50 + sh * 160, -80], [-90 + sh * 160, 80], [-120 + sh * 160, 80]]); ol('#fff', 0); g.globalAlpha = 1; g.restore(); }
function atom(x, y, s, t, col = '#7affc8') { g.save(); g.translate(x, y); g.scale(s, s); for (let k = 0; k < 3; k++) { g.save(); g.rotate(k * Math.PI / 3); ell(0, 0, 140, 46); g.strokeStyle = col; g.lineWidth = 7; g.stroke(); const a = t * 3 + k * 2; circ(Math.cos(a) * 140, Math.sin(a) * 46, 14); ol('#fff', 4); g.restore(); } circ(0, 0, 30); ol('#ff6b6b', 6); g.restore(); }
function horse(x, y, s, t, v = 1, col = '#6b4a30') { g.save(); g.translate(x, y); g.scale(s, s); const ph = t * 9 * v;
  for (const [lx, o2] of [[-90, 0], [-60, 1.6], [70, 3.1], [100, 4.6]]) { const a = Math.sin(ph + o2) * 0.45 * Math.min(1, v); g.save(); g.translate(lx, -150); g.rotate(a); rr(-11, 0, 22, 150, 9); ol(col, 5); rr(-14, 136, 28, 18, 5); ol('#2a2018', 4); g.restore(); }
  ell(0, -190, 150, 66); ol(col, 7); line([[-145, -200], [-200, -120 + Math.sin(ph) * 14]], 16, '#2a1a12');
  g.save(); g.translate(120, -230); g.rotate(-0.7 + Math.sin(ph) * 0.06); rr(-26, -130, 60, 150, 24); ol(col, 6); g.save(); g.translate(30, -136); g.rotate(0.9); ell(0, 0, 70, 34); ol(col, 6); circ(-10, -12, 6); ol(OUT, 0); g.restore(); poly([[-24, -120], [-14, -160], [-2, -124]]); ol(col, 5); line([[-26, -120], [-30, 0]], 12, '#2a1a12'); g.restore();
  rr(-60, -250, 120, 30, 8); ol('#3a2a1a', 4); g.restore(); }
function wagon(x, y, s, t, v = 1, o = {}) { // heavy cargo wagon pulled right by two horses; origin = wagon rear ground
  g.save(); g.translate(x, y); g.scale(s, s);
  if (o.horses !== false) { horse(640, 0, 1, t, v, '#5a3a26'); horse(560, 30, 1.02, t + 0.3, v, '#7a5434'); line([[300, -230], [560, -250]], 8, '#3a2a1a'); }
  rr(-40, -520, 380, 300, 14); ol('#8a6a44', 7); for (let k = 0; k < 4; k++) { rr(-20 + k * 90, -500, 80, 120, 6); ol('#c8a878', 4); rr(-20 + k * 90, -370, 80, 130, 6); ol('#b89868', 4); }
  rr(-60, -240, 420, 40, 8); ol('#5a3a22', 6);
  if (o.driver !== false) person(250, -520, 300, COCH, o.pull ? pose('stand', t, { armL: 1.9, armR: -1.9, elbL: -1.2, elbR: 1.2, lean: -0.25 }) : pose('sit', t), { expr: o.pull ? 'shock' : 'neutral', shadow: false }, t);
  for (const wx of [20, 290]) { g.save(); g.translate(wx, -110); circ(0, 0, 110); ol('#6a4a2a', 8); g.rotate(t * 7 * v); for (let k = 0; k < 8; k++) { g.rotate(Math.PI / 4); line([[0, 0], [0, 102]], 6); } circ(0, 0, 18); ol('#3a2a1a', 5); g.restore(); }
  g.restore(); }
function cab(x, y, s, t, v = 1) { // light passenger cab (fiacre)
  g.save(); g.translate(x, y); g.scale(s, s); horse(330, 0, 0.9, t, v, '#3a2a22');
  for (const wx of [-60, 170]) { g.save(); g.translate(wx, -80); circ(0, 0, 80); ol('#2a2a30', 7); g.rotate(t * 8 * v); for (let k = 0; k < 6; k++) { g.rotate(Math.PI / 3); line([[0, 0], [0, 74]], 5); } g.restore(); }
  rr(-120, -380, 330, 240, 26); ol('#2b3a2a', 7); rr(-80, -340, 120, 110, 10); ol('#cfe3f2', 5); line([[200, -200], [300, -210]], 8, '#3a2a1a'); g.restore(); }
// ---------- sets ----------
function lab(t, o = {}) { // shed laboratory: wooden walls, glass roof, bench with flasks, stove
  const dark = o.dark || 0; g.fillStyle = '#c8b090'; g.fillRect(0, 0, W, H);
  L(0.6, () => { rr(-1800, -1400, 3600, 2500, 0); ol('#a88a62', 0); for (let i = -9; i < 10; i++) line([[i * 180, -1400], [i * 180, FLOOR]], 5, 'rgba(80,50,30,0.35)');
    for (let i = 0; i < 4; i++) { rr(-900 + i * 460, -900, 400, 300, 6); ol('#cfe0ea', 6); line([[-700 + i * 460, -900], [-700 + i * 460, -600]], 4); }
    rr(700, -300, 200, 700, 10); ol('#3a3a40', 7); line([[800, -300], [800, -1400]], 30, '#3a3a40'); smoke(800, -1300, t, 1.2);
    for (let i = 0; i < 6; i++) { rr(-1000 + i * 140, -320, 100, 140, 10); ol(['#e8f4f0', '#f4ecd8', '#e0ecf8'][i % 3], 5); } line([[-1050, -180], [-150, -180]], 10, '#6a4a2a'); });
  L(1, () => { g.fillStyle = '#8a6a48'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    rr(-760, FLOOR - 360, 760, 50, 8); ol('#7a5434', 7); rr(-730, FLOOR - 310, 30, 300, 6); ol('#5a3a22', 5); rr(-60, FLOOR - 310, 30, 300, 6); ol('#5a3a22', 5);
    for (let i = 0; i < 4; i++) { const x = -660 + i * 170; g.beginPath(); g.moveTo(x - 40, FLOOR - 362); g.lineTo(x - 14, FLOOR - 450); g.lineTo(x - 14, FLOOR - 500); g.lineTo(x + 14, FLOOR - 500); g.lineTo(x + 14, FLOOR - 450); g.lineTo(x + 40, FLOOR - 362); g.closePath(); ol(['#bfe8f0', '#f4e0a0', '#d8f4d0', '#f0c8d8'][i], 5); }
    if (o.steam !== false) smoke(-490, FLOOR - 520, t, 0.6); });
  if (dark) tint('#0a1020', 0.78 * dark);
}
function nobelHall(t, lt) { g.fillStyle = '#3a2a3a'; g.fillRect(0, 0, W, H);
  L(0.4, () => { for (let i = 0; i < 7; i++) { rr(-1500 + i * 460, -1300, 120, 2300, 0); ol('#d8c8a8', 6); } rr(-1700, -1400, 3400, 260, 0); ol('#8a2a3a', 6); txt('PREMIO NÓBEL · 1903', 0, -1270, 90, '#ffd23f', 10);
    for (let i = 0; i < 9; i++) { g.save(); g.translate(-1200 + i * 300, -1050); line([[0, -120], [0, 0]], 4, '#c9a24a'); circ(0, 20, 30); ol('#fff3c0', 5); g.restore(); } });
  L(1, () => { g.fillStyle = '#6a2a34'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7); rr(-700, FLOOR - 60, 1400, 60, 6); ol('#a83a44', 6); });
  L(1.25, () => crowdRow(t, -1300, FLOOR + 720, 12, 520, 230, { pose: () => 'clap', expr: () => 'happy' }));
}
function paris(t, o = {}) { // rainy rue Dauphine: grey-blue facades, shop awnings, cobbles, puddles
  sky(RAIN_T, RAIN_B); L(0.1, () => { for (let i = 0; i < 6; i++) cloud(((i * 520 + t * 60) % 3100) - 1550, -1000 + R(i) * 200, 1.4); });
  L(0.35, () => { for (let i = 0; i < 9; i++) building(-2300 + i * 520, FLOOR - 200, 480, 1100 + R(i + 9) * 300, { col: ['#a8b0b8', '#b8b0a0', '#98a4b0'][i % 3], roof: '#4a5260', lit: true }); });
  L(0.7, () => { for (let i = 0; i < 6; i++) { const x = -1900 + i * 760; building(x, FLOOR - 40, 700, 1300, { col: ['#c8c0b0', '#b0b8c0', '#c0b0a0'][i % 3], roof: '#3a4250', lit: o.lit ?? true });
      rr(x + 40, FLOOR - 380, 620, 70, 8); ol(['#b2242a', '#2f5a4a', '#c9a24a'][i % 3], 6); for (let k = 0; k < 6; k++) line([[x + 40 + k * 124, FLOOR - 310], [x + 40 + k * 124 + 62, FLOOR - 290]], 5); }
    if (o.sign) { rr(-260, FLOOR - 1180, 520, 110, 10); ol('#24365e', 7); txt('RUE DAUPHINE', 0, FLOOR - 1125, 52, '#fff', 0); } for (let i = 0; i < 5; i++) lamp(-1600 + i * 800, FLOOR + 10, 2.2, 1); });
  L(1, () => { g.fillStyle = '#6a7080'; g.fillRect(-5000, FLOOR, 10000, 3000); line([[-5000, FLOOR], [5000, FLOOR]], 6); for (let r = 0; r < 8; r++) for (let i = -30; i < 30; i++) { ell(i * 110 + (r % 2) * 55, FLOOR + 30 + r * 70, 46, 16); g.strokeStyle = 'rgba(40,45,60,0.35)'; g.lineWidth = 3; g.stroke(); }
    for (let i = 0; i < 6; i++) { ell(-1200 + i * 480 + R(i) * 120, FLOOR + 120 + R(i + 2) * 260, 120, 22); g.fillStyle = 'rgba(190,205,225,0.5)'; g.fill(); } splashes(t, FLOOR); });
}
function cafe(t, o = {}) { paris(t, { lit: true }); L(1, () => { rr(-520, FLOOR - 820, 1040, 820, 6); ol('#5a2a2a', 7); txt('RESTAURANT', 0, FLOOR - 740, 70, '#ffd23f', 8); rr(-180, FLOOR - 600, 360, 600, 10); ol('#ffd890', 7); rr(-460, FLOOR - 560, 220, 300, 10); ol('#ffd890', 6); rr(240, FLOOR - 560, 220, 300, 10); ol('#ffd890', 6); }); }
function study(t, lt) { // later: Marie in the lab, sepia
  lab(t, { steam: true });
}
function memorial(t, lt) { sky('#2a3044', '#5a6278'); L(0.3, () => { for (let i = 0; i < 6; i++) building(-1600 + i * 560, FLOOR - 60, 520, 900 + R(i) * 300, { col: '#5a6070', roof: '#2a3040', lit: true }); });
  L(1, () => { g.fillStyle = '#4a5060'; g.fillRect(-5000, FLOOR, 10000, 3000); line([[-5000, FLOOR], [5000, FLOOR]], 6); splashes(t, FLOOR, 10); lamp(380, FLOOR + 10, 2.4, 1); }); }
// ---------- shots ----------
// P0a hook: a cargo wagon thunders through the rain toward camera; an umbrella spins away
sh(0, 0, (t, u, lt) => { const wx = lerp(-1500, 300, easeOut(seg(lt, 0, 1.6))); camTo(wx + 420, 560, 0.95); paris(t); L(1, () => { wagon(wx, FLOOR + 80, 1.15, t, 1.6, { pull: true }); const k = seg(lt, 0.15, 1.6); umbrella(wx + lerp(600, 900, k), lerp(FLOOR - 200, FLOOR - 700, Math.sin(k * Math.PI)), 1.2, k * 9); });
  rain(t); shakeAt(t, 0.12, 28); speedLines(t, 'h', 0.6); popText('DESCUBRIÓ EL RADIO…', 1520, lt, 0.05, '#7affc8', 86); tag(); }, 1);
// P0b ...glowing vial, then wheel slams into frame
sh(0, 0.5, (t, u, lt) => { camPath([0, 540, 1.1], [0, 560, 1.25], u, easeOut); lab(t, { dark: 1 }); screen(() => vial(W / 2, 900, 3.2, t, 1)); L(1, () => { const k = easeIn(seg(lt, 0.15, 0.4)); g.save(); g.translate(lerp(-1200, -40, k), 760); circ(0, 0, 300); ol('#6a4a2a', 12); g.rotate(t * 9); for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); line([[0, 0], [0, 280]], 12); } g.restore(); });
  shakeAt(t, t - lt + 0.4, 40); popText('…Y LO ATROPELLÓ UN CARRO', 1520, lt, 0.4, '#ff6b6b', 74); tag(); }, 1);
// P1 not the radiation: radiation symbol crossed out
sh(1, 0, (t, u, lt) => { camPath([0, 560, 1.0], [0, 540, 1.1], u); lab(t, { dark: 0.6 }); screen(() => { atom(W / 2, 900, 2.2, t); const k = ease(seg(lt, 0.4, 0.8)); if (k > 0) { g.save(); g.translate(W / 2, 900); g.rotate(-0.7); rr(-420 * k, -30, 840 * k, 60, 30); ol('#e23b3b', 6); g.restore(); } });
  popText('NO FUE LA RADIACIÓN', 330, lt, 0.1, '#fff', 78); }, 0);
// P2 Paris 1906, famous scientist at his lab bench, students admire
sh(2, 0, (t, u, lt) => { camPath([-300, 620, 1.0], [-200, 620, 1.1], u); lab(t); L(1, () => { person(-380, FLOOR, HP, PIEL, pose('write', t), { expr: 'smile', look: -0.3 }, t); for (let i = 0; i < 2; i++) person(200 + i * 260, FLOOR + 10, HP * 0.95, PROF(i), pose(i ? 'point' : 'stand', t + i), { expr: 'happy', talk: i === 0 }, t, true); });
  card('PARÍS · 1906', 'PIERRE CURIE', seg(lt, 0.2, 0.5), 330); });
// P3 with wife Marie: two elements pop out of the flask — Po and Ra
sh(3, 0, (t, u, lt) => { camPath([-330, 600, 1.05], [-330, 580, 1.15], u); lab(t); L(1, () => { person(-560, FLOOR, HP, PIEL, pose('point', t), { expr: 'happy' }, t); person(-80, FLOOR, HP * 0.94, MAR, pose('write', t), { expr: 'smile', look: -0.5 }, t, true);
    for (let k = 0; k < 2; k++) { const a = back(seg(lt, dur(3) * (0.45 + k * 0.2), dur(3) * (0.6 + k * 0.2))); if (a <= 0) continue; g.save(); g.translate(-500 + k * 300, FLOOR - 900 - a * 60); g.scale(a, a); rr(-110, -110, 220, 220, 20); ol(k ? '#7affc8' : '#ffd890', 7); txt(k ? 'Ra' : 'Po', 0, -10, 100, '#24365e', 0); txt(k ? 'RADIO' : 'POLONIO', 0, 70, 30, '#24365e', 0, 'center', '700'); g.restore(); } });
  popText('MARIE', 1500, lt, 0.3, '#ffd23f', 110); });
// P4 Nobel: both bow, medal pops, applause
sh(4, 0, (t, u, lt) => { camPath([0, 520, 0.85], [0, 540, 0.95], u); nobelHall(t, lt); L(1, () => { person(-170, FLOOR - 60, HP, PIEL, pose('proud', t), { expr: 'happy' }, t); person(170, FLOOR - 60, HP * 0.94, MAR, pose('proud', t), { expr: 'happy' }, t, true); medal(0, FLOOR - 840, 1.4 * back(seg(lt, 0.4, 0.8)), t, 'NÓBEL'); });
  popText('PREMIO NÓBEL', 330, lt, 0.2, '#ffd23f', 100); });
// P5 radium vial glowing in his pocket in the dark
sh(5, 0, (t, u, lt) => { camPath([0, 600, 1.0], [40, 640, 1.35], u, easeOut); lab(t, { dark: ease(seg(lt, 0, 0.8)) }); L(1, () => { person(0, FLOOR, HP, PIEL, pose('stand', t, { armR: -0.3, elbR: 1.2 }), { expr: 'smile' }, t); vial(70, FLOOR - 400, 0.9, t, ease(seg(lt, 0.3, 1.2))); });
  popText('¡BRILLA!', 330, lt, 0.9, '#7affc8', 120); });
// P6 burned hands, tired but keeps working: bandaged hands, yawns, keeps writing
sh(6, 0, (t, u, lt) => { camPath([-420, 600, 1.0], [-420, 640, 1.15], u); lab(t); L(1, () => { const tired = lt < dur(6) * 0.55; person(-420, FLOOR, HP, PIEL, pose(tired ? 'cover' : 'write', t, { lean: tired ? 0.18 : 0.08 }), { expr: tired ? 'closed' : 'determined', sweat: tired }, t);
    for (const sx of [-1, 1]) { ell(-420 + sx * 70, FLOOR - 330, 26, 20); ol('#fff', 5); } });
  popText(lt < dur(6) * 0.55 ? 'MANOS QUEMADAS' : 'SIGUE TRABAJANDO', 330, lt, lt < dur(6) * 0.55 ? 0.1 : dur(6) * 0.56, '#ffd23f', 78); });
// P7 April 19, heavy rain over Paris rooftops
sh(7, 0, (t, u, lt) => { camPath([0, 100, 0.6], [0, 360, 0.72], u); paris(t, { sign: false }); rain(t, 1.4); screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 560); g.scale(k, k); rr(-220, -240, 440, 480, 24); ol('#f4ecd0', 8); rr(-220, -240, 440, 120, 24); ol('#24365e', 8); txt('ABRIL', 0, -180, 50, '#fff', 0); txt('19', 0, 40, 220, '#24365e', 0); g.restore(); }); handheld(t, 4); });
// P8 leaves restaurant with professors, thinking (thought bubble with atom), opens umbrella
sh(8, 0, (t, u, lt) => { camPath([-150, 520, 0.85], [100, 520, 0.9], u); cafe(t); L(1, () => { for (let i = 0; i < 2; i++) person(-500 + i * 220, FLOOR + 20, HP * 0.95, PROF(i), pose('stand', t + i), { expr: 'talk', talk: true }, t);
    const x = lerp(0, 320, ease(seg(lt, 0.4, dur(8)))); person(x, FLOOR + 30, HP, PIE, pose(lt > 0.4 ? 'walk' : 'think', t), { expr: 'neutral', hold: (hR) => umbrella(hR[0], hR[1] - 260, 0.9) }, t); });
  rain(t); screen(() => { const k = back(seg(lt, 0.6, 0.9)); if (k <= 0) return; g.save(); g.translate(760, 520); g.scale(k, k); circ(0, 0, 150); ol('#fff', 7); circ(-110, 170, 24); ol('#fff', 5); circ(-150, 220, 14); ol('#fff', 4); g.restore(); atom(760, 520, 0.8 * k, t, '#2a9a6a'); }); });
// P9 but that wasn't the worst: red tint, push in on a horse-drawn traffic jam
sh(9, 0, (t, u, lt) => { camPath([0, 560, 0.9], [0, 520, 1.1], u, easeOut); paris(t); L(1, () => { cab(lerp(-900, -200, u), FLOOR + 120, 1.1, t, 1); }); rain(t); tint('#a01020', 0.2); shakeAt(t, t - lt + 0.05, 14);
  popText('PERO ESO NO FUE LO PEOR', 330, lt, 0.05, '#ff6b6b', 70); });
// P10 rue Dauphine full of carriages crossing both ways
sh(10, 0, (t, u, lt) => { camPath([-200, 460, 0.7], [200, 480, 0.75], u); paris(t, { sign: true }); L(1, () => { cab(((lt * 500) % 3600) - 1900, FLOOR + 160, 1.0, t, 1); g.save(); g.scale(-1, 1); cab(((lt * 420 + 1500) % 3600) - 1900, FLOOR + 380, 1.05, t, 1); g.restore(); crowdRow(t, -1400, FLOOR - 10, 8, 380, 360, { pose: () => 'walk', expr: () => 'neutral' }); });
  rain(t); popText('LLENA DE CABALLOS', 1500, lt, 0.4, '#ffd23f', 90); });
// P11 he steps off the curb without looking, eyes on his notes
sh(11, 0, (t, u, lt) => { camPath([0, 560, 1.0], [160, 580, 1.05], u); paris(t); L(1, () => { const x = lerp(-200, 260, ease(seg(lt, 0, dur(11)))); person(x, FLOOR + 60, HP, PIE, pose('walk', t, { tilt: 0.25 }), { expr: 'neutral', look: 0.6, hold: (hR) => umbrella(hR[0], hR[1] - 260, 0.9) }, t); });
  rain(t); popText('SIN MIRAR', 330, lt, 0.4, '#fff', 110); });
// P12 here everything went wrong: snap zoom to a horse rearing out of the rain
sh(12, 0, (t, u, lt) => { camPath([120, 620, 0.85], [180, 640, 0.95], u, easeOut); paris(t); L(1, () => { wagon(-300, FLOOR + 160, 1.0, t, 1.5, { pull: false }); }); rain(t, 1.2);
  tint('#a01020', 0.15 + 0.1 * Math.sin(t * 8)); shakeAt(t, t - lt + 0.1, 24); popText('AQUÍ TODO SALIÓ MAL', 330, lt, 0.1, '#ff6b6b', 76); }, 1);
// P13 a heavy cargo wagon emerges from behind a cab
sh(13, 0, (t, u, lt) => { { const k0 = easeOut(seg(lt, 0, dur(13))); camTo(lerp(-2200, -700, k0) + 420, 860, 0.85); } paris(t); L(1, () => { const k = easeOut(seg(lt, 0, dur(13))); wagon(lerp(-2200, -700, k), FLOOR + 420, 1.0, t, 1.2); cab(lerp(-400, 900, k), FLOOR + 160, 1.0, t, 1.2); });
  rain(t); popText('CARRO DE CARGA', 1500, lt, 0.3, '#ffd23f', 100); }, 1);
// P14 he slips on wet cobbles — umbrella and hat fly up (fall happens off-screen bottom)
sh(14, 0, (t, u, lt) => { camPath([0, 560, 1.05], [0, 600, 1.1], u); paris(t); const sl = seg(lt, dur(14) * 0.3, dur(14) * 0.6); L(1, () => {
    if (sl < 0.6) person(lerp(0, 80, sl), FLOOR + 80, HP, PIE, mixPose(pose('walk', t), pose('leap', t, { lean: -0.6, legR: -1.0, legL: 0.6 }), sl / 0.6), { expr: sl > 0.1 ? 'shock' : 'neutral' }, t);
    const k = seg(lt, dur(14) * 0.45, dur(14)); if (k > 0) { umbrella(lerp(140, 520, k), FLOOR - 400 - 400 * Math.sin(k * Math.PI), 1.0, k * 8); g.save(); g.translate(lerp(60, -260, k), FLOOR - 560 - 300 * Math.sin(k * Math.PI)); g.rotate(-k * 6); ell(0, 0, 70, 22); ol('#26262e', 6); rr(-44, -60, 88, 60, 20); ol('#26262e', 6); g.restore(); puff(80, FLOOR + 60, 1.2, k, '#d8dce4'); }
    const hz = seg(lt, dur(14) * 0.5, dur(14)); if (hz > 0) { g.save(); g.globalAlpha = hz; horse(lerp(-1300, -700, hz), FLOOR + 80, 1.3, t, 1); g.restore(); } });
  rain(t); shakeAt(t, t - lt + dur(14) * 0.5, 30); popText('¡SE RESBALA!', 330, lt, dur(14) * 0.35, '#ff6b6b', 110); }, 1);
// P15 the driver yanks the reins — wagon can't stop; cut on the wheel
sh(15, 0, (t, u, lt) => { const k15 = easeOut(seg(lt, 0, dur(15))); camTo(lerp(-900, -400, k15) + 480, 560, 0.95); paris(t); L(1, () => { const k = k15; wagon(lerp(-900, -400, k), FLOOR + 250, 1.2, t, lerp(1.4, 0.4, k), { pull: true }); });
  rain(t); shakeAt(t, t - lt + 0.2, 18); popText('¡NO ALCANZA A FRENAR!', 1500, lt, dur(15) * 0.45, '#ff6b6b', 76); }, 1);
// P16 died instantly: crowd gathers, umbrella lies open on the wet cobbles, flash cut
sh(16, 0, (t, u, lt) => { camPath([0, 600, 0.9], [0, 560, 1.0], u); paris(t, { lit: true }); L(1, () => { umbrella(80, FLOOR + 160, 1.1, 1.75); crowdRow(t, -900, FLOOR + 60, 6, 520, 340, { pose: (i) => i % 2 ? 'cover' : 'shock', expr: () => 'shock', look: 0 }); puff(0, FLOOR + 200, 1.4, seg(lt, 0, 0.8), '#d8dce4'); });
  rain(t, 0.8); tint('#1a2030', 0.25); fx({ sepia: 0.3 }); card('46 AÑOS', 'MURIÓ AL INSTANTE', seg(lt, 0.3, 0.6), 330); });
// P17 Marie keeps working, later a second Nobel (1911)
sh(17, 0, (t, u, lt) => { camPath([-300, 600, 1.1], [-300, 600, 1.2], u); study(t, lt); L(1, () => { person(-420, FLOOR, HP * 0.94, MAR, pose(lt < dur(17) * 0.5 ? 'write' : 'proud', t), { expr: lt < dur(17) * 0.5 ? 'determined' : 'smile' }, t); const m = back(seg(lt, dur(17) * 0.5, dur(17) * 0.7)); if (m > 0) medal(-60, FLOOR - 760, 1.2 * m, t, '1911'); });
  fx({ sepia: 0.2 }); popText('SEGUNDO NÓBEL', 330, lt, dur(17) * 0.5, '#ffd23f', 96); });
// P18 the man who tamed radiation: glowing vial on wet cobbles next to the umbrella
sh(18, 0, (t, u, lt) => { camPath([0, 760, 1.2], [0, 800, 1.45], u); memorial(t, lt); L(1, () => { umbrella(-160, FLOOR + 120, 1.1, 1.8); vial(220, FLOOR + 80, 1.1, t, 0.8); }); rain(t, 0.8);
  card('DOMÓ LA RADIACIÓN…', '…NO UN DÍA DE LLUVIA', seg(lt, dur(18) * 0.25, dur(18) * 0.45), 330); });
// P19 question: Pierre in the rain about to cross (loops to frame 0)
sh(19, 0, (t, u, lt) => { camPath([0, 540, 0.9], [0, 540, 1.05], u, easeIn); paris(t); L(1, () => person(0, FLOOR + 60, HP, PIE, pose('think', t), { expr: 'neutral', look: 0.5, hold: (hR) => umbrella(hR[0], hR[1] - 260, 0.9) }, t)); rain(t);
  screen(() => { const k = back(seg(lt, 0.3, 0.6)); g.save(); g.translate(W / 2, 330); g.scale(k, k); rr(-480, -110, 960, 220, 30); ol('rgba(20,15,30,0.85)', 6); txt('¿CRUZAS DISTRAÍDO?', 0, 0, 74, '#ffd23f', 0); g.restore(); }); tag(); });

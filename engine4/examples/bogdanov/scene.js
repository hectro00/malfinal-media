// Alexander Bogdanov (1873–1928): médico, filósofo y autor de "Estrella Roja" (1908, marcianos que comparten sangre). Fundó en Moscú (1926) el instituto de transfusión;
// se hizo 11 transfusiones; en la 12.ª intercambió sangre con un estudiante con malaria y tuberculosis; el estudiante se recuperó, él murió (7 abr 1928). Own designs; death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree, building, lamp } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, smoke, frost, CROWD } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const BOG = { skin: '#f2c9a0', hair: '#5a3b22', hairStyle: 'side', mustache: true, glasses: true, jacket: '#3a4250', shirt: '#f2f2f2', tie: '#7a2b2b', pants: '#2a2a30', shoes: '#1b1b1b', seed: 1 };
const BOGL = { ...BOG, jacket: null, coat: '#f4f4ee', tie: null, seed: 1 };          // lab coat
const OLD = { ...BOG, hair: '#b8b8b8', hairStyle: 'bald', seed: 1 };
const OLDL = { ...BOGL, hair: '#b8b8b8', hairStyle: 'bald', seed: 1 };
const STU = { skin: '#f5d2b3', hair: '#7a5a3a', hairStyle: 'curly', hat: 'cap', hatColor: '#3a3f55', coat: '#5a6a3a', pants: '#3a3430', shoes: '#1b1b1b', seed: 2 };
const NUR = { skin: '#e8b98f', hair: '#2b1d14', hairStyle: 'bun', dress: true, coat: '#f4f4ee', pants: '#f4f4ee', shoes: '#1b1b1b', seed: 3 };
const MAR = (i) => ({ skin: ['#9ad48a', '#8ac8a0', '#a8d878'][i % 3], hair: '#4a8a5a', hairStyle: 'bald', coat: ['#c0392b', '#a83228', '#d0503a'][i % 3], pants: '#5a2a2a', shoes: '#3a1a1a', seed: 40 + i });
const MARS = [0, 1, 2, 3, 4].map(MAR);
// ---------- props ----------
function antennae(x, y, h, t, k = 0) { for (const sx of [-1, 1]) { const bx = x + sx * h * 0.05, by = y - h * 0.97, tx = x + sx * h * 0.12 + Math.sin(t * 4 + k + sx) * 6, ty = y - h * 1.12; line([[bx, by], [tx, ty]], 5); circ(tx, ty, h * 0.018); ol('#ffd23f', 4); } }
const mart = (i, x, y, h, P, ex, t, flip = false, o = {}) => { person(x, y, h, MARS[i % 5], P, { expr: ex, talk: o.talk, look: o.look ?? 0, hold: o.hold }, t, flip); antennae(x, y - (P.jump || 0) * h / 300 - (P.bob || 0) * 0.3 * h / 300, h, t, i); };
function bottle(x, y, s, lvl = 0.8, col = '#b0303a') { g.save(); g.translate(x, y); g.scale(s, s); rr(-34, -120, 68, 120, 14); ol('#e8f2f6', 5); g.save(); rr(-34, -120, 68, 120, 14); g.clip(); g.fillStyle = col; g.fillRect(-40, -120 * lvl, 80, 130); g.restore(); rr(-34, -120, 68, 120, 14); ol(null, 5); rr(-14, -150, 28, 34, 4); ol('#cfd8de', 4); rr(-8, 0, 16, 18, 3); ol('#8a8a8a', 3); g.restore(); }
// IV stand: pole + bottle hanging; returns the tube start (world)
function stand(x, y, s, lvl = 0.8) { line([[x, y], [x, y - 620 * s]], 10 * s, '#7a8088'); line([[x - 70 * s, y], [x + 70 * s, y]], 10 * s, '#7a8088'); line([[x - 60 * s, y - 620 * s], [x + 60 * s, y - 620 * s]], 8 * s, '#7a8088'); bottle(x, y - 430 * s, s, lvl); return [x, y - 412 * s]; }
function tube(a, b, sag = 80, t = 0, flow = 1) { g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag, ...b); g.strokeStyle = OUT; g.lineWidth = 14; g.stroke(); g.strokeStyle = '#b0303a'; g.lineWidth = 7; g.stroke();
  if (flow) { for (let k = 0; k < 4; k++) { const u = ((t * 0.6 * flow + k / 4) % 1); const mx = (a[0] + b[0]) / 2, my = Math.max(a[1], b[1]) + sag; const px = (1 - u) ** 2 * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], py = (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * my + u * u * b[1]; circ(px, py, 5); g.fillStyle = '#ffd0d0'; g.fill(); } } }
function chair(x, y, s, flip = false) { g.save(); g.translate(x, y); g.scale(flip ? -s : s, s); rr(-120, -180, 170, 22, 6); ol('#6a4020', 5); rr(-120, -160, 18, 160, 4); ol('#5a3418', 4); rr(30, -160, 18, 160, 4); ol('#5a3418', 4); rr(-130, -420, 22, 260, 6); ol('#6a4020', 5); g.restore(); }
// sits a character on a chair; arm (armL) reaches toward the stand; tube is drawn to the hand
function sitter(d, x, y, h, flip, t, ex, tgt, o = {}) {
  chair(x, y, h / 560, flip); const P = pose('sit', t, { armL: 1.25, elbL: 0.05, armR: -0.3, elbR: 0.6, ...(o.P || {}) });
  person(x, y, h, d, P, { expr: ex, sweat: o.sweat, look: o.look ?? 0, hold: tgt ? (hR, hL) => { const sc = h / 300, lx = (tgt[0] - x) / sc * (flip ? -1 : 1), ly = (tgt[1] - y) / sc; g.save(); g.scale(1 / sc, 1 / sc); g.restore(); tubeLocal(hL, [lx, ly], t, sc, o.flow ?? 1); } : null }, t, flip);
}
function tubeLocal(a, b, t, sc, flow) { const save = g.lineWidth; g.save(); g.beginPath(); g.moveTo(...a); g.quadraticCurveTo((a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 60 / sc * 0.6, ...b); g.strokeStyle = OUT; g.lineWidth = 14 / sc; g.stroke(); g.strokeStyle = '#b0303a'; g.lineWidth = 7 / sc; g.stroke(); g.restore(); circ(a[0], a[1], 9); ol('#f4f4ee', 4); g.lineWidth = save; }
function lab(t, o = {}) { g.fillStyle = o.wall || '#cfe0da'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { for (let i = -6; i <= 6; i++) for (let j = 0; j < 8; j++) { rr(i * 160 - 75, -300 + j * 150, 150, 140, 4); ol(o.wall2 || '#dcebe6', 2); }
    rr(-260, -200, 520, 520, 10); ol(o.night ? '#24304a' : '#a8cce0', 8); line([[0, -200], [0, 320]], 6); line([[-260, 60], [260, 60]], 6); if (!o.night) { circ(140, -60, 50); ol('#f4f0d8', 0); }
    rr(-1100, -120, 520, 760, 8); ol('#8a9a9a', 6); for (let r2 = 0; r2 < 3; r2++) { rr(-1090, 120 + r2 * 200, 500, 14, 2); ol('#6a7a7a', 3); for (let k = 0; k < 5; k++) { g.save(); bottle(-1040 + k * 100, 115 + r2 * 200, 0.55, 0.5 + R(k + r2) * 0.4, ['#b0303a', '#3a6aa0', '#3a8a5a'][(k + r2) % 3]); g.restore(); } }
    rr(600, -40, 120, 20, 4); ol('#7a8088', 4); rr(640, -20, 40, 120, 4); ol('#7a8088', 4); });
  L(1, () => { g.fillStyle = '#b8c8c0'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); for (let i = -20; i < 20; i++) line([[i * 200, 1000], [i * 300, 2400]], 3, 'rgba(0,0,0,0.12)'); });
  if (o.dark) screen(() => { g.fillStyle = `rgba(10,15,30,${o.dark})`; g.fillRect(0, 0, W, H); }); }
function mars(t, o = {}) { sky('#d8784a', '#f4c890'); L(0.05, () => { circ(-380, -520, 70); ol('#f0e0c8', 5); circ(420, -360, 40); ol('#e0c8b0', 4); g.save(); g.translate(0, -700); g.rotate(t * 0.1); star(0, 0, 90, '#ffd23f'); g.restore(); });
  L(0.3, () => { g.fillStyle = '#b8583a'; g.beginPath(); g.moveTo(-6000, 700); for (let i = 0; i <= 30; i++) g.lineTo(-6000 + i * 400, 420 + R(i) * 160); g.lineTo(6000, 1400); g.lineTo(-6000, 1400); g.closePath(); ol('#b8583a', 5);
    for (let i = 0; i < 4; i++) { const x = -1300 + i * 800; g.beginPath(); g.arc(x, 640, 280, Math.PI, 0); g.closePath(); ol('rgba(190,227,242,0.75)', 6); rr(x - 60, 500, 120, 140, 50); ol('#f0e6d0', 5); line([[x, 360], [x, 280]], 5); star(x, 268, 22, '#c0392b'); } });
  L(1, () => { g.fillStyle = '#c86a40'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 40; i++) { ell(-6000 + i * 300, 1100 + R(i) * 400, 60, 12); ol('#b05a34', 0); } }); }
function star(x, y, r, col) { g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr2 = k % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath(); ol(col, 5); }
function onion(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-90, -380, 180, 380, 2); ol('#e8dcc8', 6); g.beginPath(); g.moveTo(-90, -380); g.bezierCurveTo(-130, -470, -20, -520, 0, -600); g.bezierCurveTo(20, -520, 130, -470, 90, -380); g.closePath(); ol('#3a8a5a', 6); line([[0, -600], [0, -660]], 5); line([[-20, -640], [20, -640]], 5); rr(-30, -300, 60, 120, 30); ol('#5a6a8a', 4); g.restore(); }
function russia(t, o = {}) { sky(o.night ? '#2a3050' : '#a8b8cc', '#e8eef2'); L(0.1, () => clouds(t, -900, 3, 1));
  L(0.3, () => { for (let i = 0; i < 6; i++) if (i !== 3) building(-1600 + i * 560, 880, 460, 520 + R(i + 2) * 250, { col: ['#d8b8a0', '#c8c0a8', '#e0c8a8'][i % 3], roof: '#4a6a5a', lit: !!o.night }); onion(110, 900, 1.0); onion(-60, 900, 0.6); });
  L(1, () => { g.fillStyle = '#eef2f6'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 40; i++) { ell(-6000 + i * 300, 1100 + R(i) * 400, 80, 12); ol('#dfe6ee', 0); } lamp(-650, 1000, 1.2, o.night ? 1 : 0); lamp(700, 1000, 1.2, o.night ? 1 : 0); });
  screen(() => frost(t)); }
function study(t, o = {}) { g.fillStyle = o.wall || '#5a4a40'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { rr(-260, -60, 520, 560, 10); ol('#24304a', 8); line([[0, -60], [0, 500]], 6); line([[-260, 220], [260, 220]], 6); for (let i = 0; i < 20; i++) { circ(-250 + R(i) * 500, -50 + ((R(i + 3) * 560 + t * 60) % 550), 4); g.fillStyle = '#fff'; g.fill(); }
    for (let i = 0; i < 8; i++) { rr(-1000 + i * 70, 100 + (i % 2) * 20, 55, 260, 4); ol(['#8a2a22', '#2f5a8a', '#3a6a4a', '#c8961a'][i % 4], 4); } rr(-1040, 360, 600, 24, 4); ol('#5a3a22', 4); });
  L(1, () => { g.fillStyle = '#4a3428'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function desk(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-300, -330, 600, 50, 8); ol('#6a4020', 6); rr(-280, -280, 40, 280, 6); ol('#5a3418', 5); rr(240, -280, 40, 280, 6); ol('#5a3418', 5); for (let i = 0; i < 4; i++) { rr(-200 + i * 30, -350 - i * 6, 150, 20, 3); ol('#f4ecd0', 3); } rr(170, -420, 30, 90, 4); ol('#f4ecd0', 4); ell(185, -440 + Math.sin(t * 9) * 2, 12, 22); ol('#ffd060', 3); g.restore(); }
function book(x, y, s, rot = 0, open = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-130, -180, 260, 360, 12); ol('#b0242a', 7); star(0, -40, 70, '#ffd23f'); g.font = '900 34px Poppins'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText('ESTRELLA', 0, 90); g.fillText('ROJA', 0, 130); g.restore(); }
function institute(t, o = {}) { const today = o.today; sky(today ? '#8ab8e0' : '#a8b8cc', today ? '#f0f4f4' : '#e8eef2'); L(0.1, () => clouds(t, -900, 4, 1));
  L(0.3, () => { for (let i = 0; i < 6; i++) building(-1700 + i * 600, 860, 480, 480 + R(i + 5) * 200, { col: today ? '#c8ccd2' : '#c8c0a8', roof: '#5a6a7a' }); });
  L(1, () => { building(-520, 1000, 1040, 760, { col: today ? '#e8e0d0' : '#d8c4a0', roof: '#7a3a2a', door: true, floors: 3, chim: false }); rr(-420, 270, 840, 90, 12); ol('#fbf7ea', 6); txt(today ? 'INSTITUTO DE HEMATOLOGÍA' : 'INSTITUTO DE TRANSFUSIÓN', 0, 315, today ? 40 : 44, '#3a2a40', 0); star(0, 205, 45, '#c0392b');
    g.fillStyle = today ? '#a0a4a8' : '#eef2f6'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); if (today) { tree(-800, 1000, 1.3, 3, t); tree(820, 1000, 1.1, 5, t); } else { lamp(-760, 1000, 1.2); lamp(760, 1000, 1.2); } });
  if (!today) screen(() => frost(t)); }
function mirror(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); ell(0, -330, 150, 220); ol('#8a6a3a', 10); ell(0, -330, 128, 198); ol('#cfe3ea', 4); line([[-60, -440], [-20, -480]], 6, 'rgba(255,255,255,0.8)'); g.restore(); }
function calPage(x, y, s, label, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-90, -110, 180, 220, 10); ol('#fbf7ea', 5); rr(-90, -110, 180, 50, 10); ol('#c0392b', 5); g.font = '900 64px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#3a2a40'; g.fillText(label, 0, 25); g.restore(); }
function chart(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-140, -400, 280, 400, 8); ol('#fbf7ea', 6); const rows = ['E', 'F P', 'T O Z', 'L P E D']; rows.forEach((r2, i) => { g.font = `900 ${90 - i * 18}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#222'; g.fillText(r2, 0, -330 + i * 85); }); g.restore(); }
function glassesProp(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); for (const sx of [-1, 1]) { circ(sx * 34, 0, 26); ol('rgba(200,230,240,0.6)', 5); } line([[-8, -4], [8, -4]], 5); g.restore(); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #73', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { screen(() => { g.globalAlpha = a; rr(120, y - 60, 840, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, 56, '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
const bog = (x, y, h, P, ex, t, o = {}) => person(x, y, h, o.d || BOG, P, { expr: ex, look: o.look ?? 0, talk: o.talk, sweat: o.sweat, hold: o.hold }, t, o.flip);
// ---------- shots ----------
// P0 hook: Martians sharing blood through a tube -> Bogdanov does it himself
sh(0, 0, (t, u, lt) => { camPath([0, 640, 0.85], [0, 650, 1.0], u); mars(t); L(1, () => { const s = stand(0, 1000, 0.9, 0.7 - 0.2 * u); sitter(MARS[0], -330, 1000, 520, false, t, 'happy', s); sitter(MARS[1], 330, 1000, 520, true, t, 'happy', s); antennae(-330, 1000, 520, t, 0); antennae(330, 1000, 520, t, 1); });
  popText('SANGRE MARCIANA', 380, lt, 0, '#fff', 90); tag(); });
sh(0, 0.5, (t, u, lt) => { camPath([0, 700, 1.15], [20, 690, 1.45], u); lab(t); L(1, () => { const s = stand(260, 1000, 1.0, 0.85 - 0.3 * u); sitter(BOGL, -120, 1000, 600, false, t, u < 0.4 ? 'happy' : 'shock', s, { sweat: u > 0.4 }); });
  shakeAt(t, st(0) + dur(0) * 0.5 + 0.1, 20); popText('…Y LA PROBÓ ÉL', 420, lt, 0.05, '#ff4a5a', 92); tag(); }, 1);
// P1 open loop: lab lights flicker, he looks at camera
sh(1, 0, (t, u, lt) => { camPath([0, 600, 1.4], [0, 590, 1.7], u); lab(t, { dark: 0.2 + 0.25 * (Math.sin(t * 23) > 0.6 ? 1 : 0) }); L(1, () => { bog(0, 1000, 600, pose('shock', t), 'scared', t, { d: BOGL, sweat: true }); }); popText('NADIE LO ESPERABA', 400, lt, 0.15, '#ffd23f', 84); });
// P2 Russia 1908: walks through the snow
sh(2, 0, (t, u, lt) => { const x = lerp(-450, 350, ease(u)); camTo(x, 620, 0.8); russia(t); L(1, () => { bog(x, 1000, 560, pose('walk', t), 'neutral', t, { d: { ...BOG, coat: '#3a3a40', hat: 'bowler' } }); crowdRow(t, -1300, 1250, 3, 500, 1200, { pose: () => 'walk', noflip: true }); });
  bigText('RUSIA, 1908', 380, seg(lt, 0.05, 0.3), '#fff', 100); nameCard('ALEXANDR BOGDÁNOV', seg(lt, dur(2) * 0.35, dur(2) * 0.5), 1600);
  if (lt > dur(2) * 0.6) popText('MÉDICO · FILÓSOFO · ESCRITOR', 500, lt, dur(2) * 0.6, '#ffd23f', 52); });
// P3 writes "Estrella Roja"
sh(3, 0, (t, u, lt) => { camPath([-60, 640, 0.9], [0, 660, 1.05], u); study(t); L(1, () => { desk(80, 1000, 1.0, t); bog(-160, 1000, 560, pose('write', t, { elbR: 1.6 + Math.sin(t * 9) * 0.25 }), 'determined', t); });
  const k = back(seg(lt, dur(3) * 0.15, dur(3) * 0.3)); if (k > 0) L(1, () => book(300, 560, 0.9 * k, 0.1)); popText('UNA NOVELA', 400, lt, 0.1, '#fff', 100); });
// P3b Mars: perfect society
sh(3, 0.5, (t, u, lt) => { camPath([-150, 640, 0.95], [150, 640, 1.05], u); mars(t); L(1, () => { for (let i = 0; i < 3; i++) mart(i, -380 + i * 380, 1000 + (i % 2) * 40, 540, pose(i % 2 ? 'walk' : 'proud', t + i), 'happy', t, i % 2 === 0); });
  bigText('MARTE', 380, seg(lt, 0.05, 0.3), '#ffd23f', 130); nameCard('UNA SOCIEDAD PERFECTA', seg(lt, 0.6, 0.9), 1600); });
// P5 Martians share blood to stay young: an old one gets young
sh(4, 0, (t, u, lt) => { camPath([0, 650, 0.95], [0, 660, 1.1], u); mars(t); const k = seg(lt, dur(4) * 0.2, dur(4) * 0.8); L(1, () => { const s = stand(0, 1000, 0.9, 0.8 - 0.4 * k); sitter({ ...MARS[2], hair: '#ddd', hairStyle: k > 0.5 ? 'bald' : 'side' }, 330, 1000, 520, true, t, k > 0.5 ? 'laugh' : 'worried', s); sitter(MARS[3], -330, 1000, 520, false, t, 'happy', s); antennae(330, 1000, 520, t, 2); antennae(-330, 1000, 520, t, 3); });
  popText(k < 0.5 ? 'VIEJO…' : '¡JOVEN!', 400, lt, k < 0.5 ? 0.1 : dur(4) * 0.5, k < 0.5 ? '#fff' : '#ffd23f', 110); });
// P6 everyone laughs: fiction! ... he doesn't
sh(5, 0, (t, u, lt) => { camPath([0, 900, 0.72], [0, 900, 0.8], u); russia(t); L(1, () => { crowdRow(t, -1000, 1000, 7, 500, 330, { pose: () => 'point', expr: () => 'laugh', noflip: true }); book(0, 600, 0.7, Math.sin(t * 3) * 0.1); }); popText('¡CIENCIA FICCIÓN!', 380, lt, 0.1, '#fff', 90); });
sh(5, 0.6, (t, u, lt) => { camPath([0, 560, 1.5], [0, 560, 1.8], u); study(t); L(1, () => bog(0, 1000, 600, pose('think', t), 'determined', t)); popText('ÉL NO', 400, lt, 0.05, '#ff4a5a', 140); }, 1);
// P7 years pass; older, looks in the mirror
sh(6, 0, (t, u, lt) => { camPath([0, 640, 0.9], [60, 660, 1.05], u); study(t, { wall: '#4a4050' }); L(1, () => { mirror(300, 1000, 1.1); const k = seg(lt, 0, dur(6) * 0.5); bog(-200, 1000, 560, pose('think', t), k < 1 ? 'neutral' : 'worried', t, { d: k < 1 ? BOG : OLD, flip: false, look: 1 });
    for (let i = 0; i < 4; i++) { const ph = seg(lt, i * 0.45, i * 0.45 + 0.9); if (ph > 0 && ph < 1) calPage(lerp(-100, 700, ph), lerp(300, -100, ph), 0.8, String(1910 + i * 5), ph * 3); } });
  if (lt > dur(6) * 0.5) popText('+50 AÑOS', 400, lt, dur(6) * 0.5, '#ffd23f', 110); });
// P8 Moscow 1926: walks into the institute
sh(7, 0, (t, u, lt) => { const x = lerp(-700, 0, ease(u)); camPath([-250, 640, 0.8], [0, 660, 0.88], u); institute(t); L(1, () => bog(x, 1000, 540, pose(u < 0.95 ? 'walk' : 'proud', t), 'happy', t, { d: { ...OLD, coat: '#3a3a40', hat: 'bowler' } }));
  bigText('MOSCÚ, 1926', 380, seg(lt, 0.05, 0.3), '#fff', 100); });
// P9 the first volunteer: himself
sh(8, 0, (t, u, lt) => { camPath([0, 660, 0.95], [0, 640, 1.1], u); lab(t); L(1, () => { person(320, 1000, 540, NUR, pose('point', t, { armR: -1.0 }), { expr: 'talk', talk: true, look: -1 }, t, true); const k = seg(lt, dur(8) * 0.45, dur(8) * 0.6);
    bog(-200, 1000, 580, k < 1 ? pose('stand', t) : pose('proud', t), k < 1 ? 'neutral' : 'grin', t, { d: OLDL }); });
  popText('¿VOLUNTARIO?', 380, lt, 0.1, '#fff', 90); if (lt > dur(8) * 0.5) popText('¡YO!', 560, lt, dur(8) * 0.5, '#ffd23f', 140); });
// P10 transfusion after transfusion: counter pops 1,2,3
sh(9, 0, (t, u, lt) => { camPath([0, 680, 1.0], [40, 680, 1.15], u); lab(t); const n = 1 + Math.min(2, Math.floor(lt / (dur(9) / 3))); L(1, () => { const s = stand(270, 1000, 1.0, 0.9 - ((lt * 0.9) % (dur(9) / 3)) / (dur(9) / 3) * 0.6); sitter(OLDL, -120, 1000, 580, false, t, 'happy', s); });
  popText(String(n), 400, lt % (dur(9) / 3), 0, '#ffd23f', 180); });
// P11 eleven! tally on the blackboard, he swears it works
sh(10, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 650, 1.05], u); lab(t); L(1, () => { rr(-560, 300, 640, 360, 12); ol('#2f4a3a', 10); const k = Math.min(11, Math.floor(seg(lt, 0, dur(10) * 0.5) * 11 + 0.01));
    for (let i = 0; i < k; i++) { const gx = -500 + Math.floor(i / 5) * 190, xi = i % 5; if (xi < 4) line([[gx + xi * 34, 360], [gx + xi * 34, 470]], 8, '#f4f4ee'); else line([[gx - 12, 450], [gx + 120, 380]], 8, '#f4f4ee'); }
    bog(300, 1000, 580, pose(lt > dur(10) * 0.5 ? 'proud' : 'point', t, lt > dur(10) * 0.5 ? {} : { armR: -1.4 }), lt > dur(10) * 0.5 ? 'grin' : 'talk', t, { d: OLDL, flip: true, talk: lt < dur(10) * 0.5 }); });
  popText('ONCE', 400, lt, dur(10) * 0.45, '#ffd23f', 130); if (lt > dur(10) * 0.6) nameCard('"¡FUNCIONA!"', seg(lt, dur(10) * 0.6, dur(10) * 0.75), 1600); });
// P12 sees better (eye chart) and hair stops falling
sh(11, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 660, 1.0], u); lab(t); const k = seg(lt, 0, dur(11) * 0.5); L(1, () => { chart(380, 900, 1.1); bog(-220, 1000, 580, pose('point', t, { armR: -1.5 }), k < 1 ? 'shock' : 'grin', t, { d: { ...OLDL, glasses: k < 0.5 }, flip: false, look: 1 }); if (k > 0.5) glassesProp(-360, 640, 1.2); });
  popText('¡VEO MEJOR!', 380, lt, dur(11) * 0.2, '#fff', 100); });
sh(11, 0.55, (t, u, lt) => { camPath([0, 480, 1.6], [0, 470, 1.9], u); lab(t); const k = ease(seg(lt, 0.1, 0.9)); L(1, () => { bog(0, 1000, 600, pose('proud', t), 'laugh', t, { d: { ...OLDL, glasses: false, hair: k > 0.5 ? '#7a6a5a' : '#b8b8b8', hairStyle: k > 0.5 ? 'side' : 'bald' } }); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.35; line([[Math.cos(a) * 150, 470 + Math.sin(a) * 150], [Math.cos(a) * 200, 470 + Math.sin(a) * 200]], 6, '#ffd23f'); } });
  popText('¡Y EL PELO!', 300, lt, 0.2, '#ffd23f', 100); }, 1);
// P13 re-hook: everything goes wrong
sh(12, 0, (t, u, lt) => { camPath([0, 640, 1.0], [0, 600, 1.4], u); lab(t, { night: true, dark: 0.45 + 0.2 * (Math.sin(t * 31) > 0.5 ? 1 : 0) }); L(1, () => { const s = stand(260, 1000, 1.0, 0.6); bottle(260, 1000 - 430, 1.0, 0.6, '#5a1020'); bog(-150, 1000, 580, pose('shock', t), 'scared', t, { d: OLDL, sweat: true }); });
  tint('120,20,40', 0.15); shakeAt(t, st(12) + 0.15, 26); popText('TODO SALIÓ MAL', 400, lt, 0.05, '#ff4a5a', 100); }, 1);
// P14 nobody checked donors' blood: bottles with "?" labels, magnifier passes by
sh(13, 0, (t, u, lt) => { camPath([-200, 620, 1.25], [200, 620, 1.25], u); g.fillStyle = '#cfe0da'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(1, () => { rr(-1400, 760, 2800, 30, 6); ol('#7a8a8a', 6); for (let i = 0; i < 8; i++) { const x = -1050 + i * 300; bottle(x, 760, 1.4, 0.7, '#b0303a'); rr(x - 40, 640, 80, 70, 8); ol('#fbf7ea', 4); txt('?', x, 677, 56, '#c0392b', 0); }
    const mx = lerp(-600, 600, ease(u)); circ(mx, 660, 120); ol('rgba(200,230,240,0.35)', 10); line([[mx + 85, 745], [mx + 190, 860]], 22, '#5a3a22'); });
  popText('SIN REVISAR', 380, lt, 0.2, '#ff4a5a', 110); });
// P15 the twelfth: blood exchange with a sick student
sh(14, 0, (t, u, lt) => { camPath([0, 700, 0.85], [0, 690, 0.98], u); lab(t, { dark: 0.15 }); L(1, () => { const s = stand(0, 1000, 1.0, 0.7); sitter(OLDL, -360, 1000, 560, false, t, 'happy', s); sitter(STU, 360, 1000, 560, true, t, 'pain', s, { sweat: true }); });
  popText('LA NÚMERO 12', 380, lt, 0.05, '#ffd23f', 100); if (lt > dur(14) * 0.45) nameCard('MALARIA + TUBERCULOSIS', seg(lt, dur(14) * 0.45, dur(14) * 0.6), 1600); });
// P16 the student fully recovers: walks out into the sun
sh(15, 0, (t, u, lt) => { const x = lerp(-150, 500, ease(u)); camPath([0, 660, 0.85], [250, 660, 0.92], u); institute(t, { today: false }); L(1, () => { person(x, 1000, 540, { ...STU }, u > 0.55 ? pose('leap', t) : pose('walk', t), { expr: 'laugh' }, t); });
  popText('¡SE CURA!', 380, lt, 0.3, '#ffd23f', 120); });
// P17 two weeks later: empty chair, glasses on the seat (death not shown)
sh(16, 0, (t, u, lt) => { camPath([0, 680, 1.0], [0, 700, 1.2], u); lab(t, { night: true, dark: 0.3 }); L(1, () => { const s = stand(260, 1000, 1.0, 0.05); chair(-120, 1000, 1.05); glassesProp(-150, 790, 1.0); }); tint('20,20,60', 0.25);
  bigText('2 SEMANAS DESPUÉS', 380, seg(lt, 0.05, 0.3), '#fff', 80); if (lt > dur(16) * 0.5) popText('54 AÑOS', 540, lt, dur(16) * 0.5, '#ffd23f', 120); });
// P18 the institute still exists today
sh(17, 0, (t, u, lt) => { camPath([0, 600, 0.62], [0, 620, 0.7], u); institute(t, { today: true }); L(1, () => crowdRow(t, -1100, 1080, 6, 420, 420, { pose: () => 'walk', expr: () => 'happy', noflip: true })); popText('HOY SIGUE ABIERTO', 380, lt, 0.2, '#ffd23f', 90); });
// P19 payoff: Martians happy... vs his empty chair
sh(18, 0, (t, u, lt) => { camPath([0, 650, 0.9], [0, 650, 1.0], u); mars(t); L(1, () => { mart(0, -260, 1000, 520, pose('clap', t), 'laugh', t); mart(1, 260, 1000, 520, pose('clap', t + 0.3), 'laugh', t, true); }); popText('COMO SUS MARCIANOS…', 400, lt, 0.1, '#fff', 80); });
sh(18, 0.5, (t, u, lt) => { camPath([0, 760, 1.3], [0, 770, 1.6], u); lab(t, { night: true, dark: 0.35 }); L(1, () => { stand(200, 1000, 1.0, 0.05); chair(-120, 1000, 1.05); glassesProp(-150, 790, 1.0); }); popText('…LO VENCIÓ SU EXPERIMENTO', 420, lt, 0.05, '#ff4a5a', 66); }, 1);
// P20 question
sh(PH.length - 1, 0, (t, u, lt) => { camPath([0, 700, 0.9], [0, 720, 1.0], u); lab(t); L(1, () => { stand(220, 1000, 1.0, 0.8); person(-240, 1000, 560, STU, pose('think', t), { expr: 'worried', look: 1 }, t); });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 400); g.scale(k, k); txt('¿TE PONDRÍAS', 0, -60, 90, '#fff', 16); txt('LA SANGRE DE OTRO?', 0, 60, 84, '#ffd23f', 16); g.restore(); }); tag(seg(lt, 0.3, 0.6)); });

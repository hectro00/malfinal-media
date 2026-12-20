// Bridget Driscoll (c.1851–1896): 17 Aug 1896, Crystal Palace grounds (Dolphin Terrace), London, with her daughter May and friend.
// Demonstration car of the Anglo-French Motor Carriage Company, driver Arthur James Edsall; claimed 4 mph; witness: "a reckless pace, like a fire engine";
// passenger Alice Standing alleged the engine had been modified; inquest ~6 h, verdict accidental death; coroner Percy Morrison hoped "such a thing would never happen again".
// Own designs; the impact is never shown (cut to dust + hat).
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree, building, lamp } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds, CROWD } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const BRI = { skin: '#f5d2b3', hair: '#6a3e1e', hairStyle: 'bun', hat: 'plume', hatColor: '#4a3a5a', dress: true, coat: '#3e5a7a', pants: '#3e5a7a', shoes: '#2a2a3a', seed: 3 };
const MAY = { skin: '#f5d2b3', hair: '#9a6a3a', hairStyle: 'bun', dress: true, coat: '#c86a7a', pants: '#c86a7a', shoes: '#4a2a2a', seed: 8 };
const EDS = { skin: '#f2c9a0', hair: '#3a2a1a', hairStyle: 'side', hat: 'cap', hatColor: '#3a3a44', coat: '#5a4636', pants: '#2a2a30', shoes: '#1b1b1b', mustache: true, seed: 5 };
const COR = { skin: '#e8b98f', hair: '#b8b8b8', hairStyle: 'bald', coat: '#24242c', pants: '#24242c', shoes: '#1b1b1b', mustache: true, seed: 11 };
const PAS = { skin: '#f5d2b3', hair: '#2b1d14', hairStyle: 'bun', hat: 'plume', hatColor: '#e8d8b0', dress: true, coat: '#8a6aa0', pants: '#8a6aa0', shoes: '#2a2a3a', seed: 6 };
const WIT = { skin: '#c98e62', hair: '#141414', hairStyle: 'side', hat: 'bowler', coat: '#2f3b2f', pants: '#2a2a30', shoes: '#1b1b1b', mustache: true, seed: 9 };
const jn = (d, x, y, h, P, ex, t, o = {}) => person(x, y, h, d, P, { expr: ex, look: o.look ?? 0, talk: o.talk, sweat: o.sweat, hold: o.hold }, t, o.flip);
// ---------- props ----------
function wheel(x, y, r, a, col = '#3a2a20') { circ(x, y, r); ol('#2b2b2b', 7); circ(x, y, r * 0.8); ol('#d8b878', 5); for (let k = 0; k < 8; k++) { const q = a + k * Math.PI / 4; line([[x, y], [x + Math.cos(q) * r * 0.8, y + Math.sin(q) * r * 0.8]], 5, col); } circ(x, y, r * 0.18); ol('#8a6a3a', 5); }
// 1896 horseless carriage (own design). y = ground. faces right unless flip.
function car(x, y, s, t, o = {}) { const fl = o.flip ? -1 : 1, v = o.v ?? 0, bob = v ? Math.sin(t * 22) * 3 : 0; g.save(); g.translate(x, y); g.scale(fl * s, s);
  ell(0, 4, 270, 18); g.fillStyle = 'rgba(20,15,30,0.22)'; g.fill();
  if (v) for (let k = 0; k < 4; k++) { const ph = (t * 1.5 + k / 4) % 1; g.globalAlpha = 0.6 * (1 - ph); circ(-260 - ph * 160, -120 - ph * 60, 14 + ph * 26); ol('#d8d8d8', 3); g.globalAlpha = 1; }
  g.translate(0, bob);
  rr(-230, -360, 26, 150, 6); ol('#3a2a20', 5); rr(-230, -330, 170, 110, 14); ol('#5a3a28', 6); // seat back
  if (o.driver) jn(o.driver, -150, -120, 360, pose('stand', t, { armR: -1.2, elbR: -0.6, armL: 0.9, elbL: -0.9 }), o.dex || 'neutral', t);
  if (o.pass) jn(o.pass, -40, -120, 340, pose('stand', t, { armL: 0.4 }), o.pex || 'happy', t);
  rr(-240, -235, 440, 120, 16); ol(o.col || '#7a1f2a', 7); rr(-220, -215, 400, 18, 6); ol('#c8961a', 0);
  poly([[200, -235], [250, -200], [250, -130], [200, -115]]); ol(o.col || '#7a1f2a', 6);
  line([[90, -235], [150, -330]], 9, '#2b2b2b'); circ(150, -335, 14); ol('#c8961a', 4);
  circ(232, -210, 22); ol('#e8c040', 5); if (o.lampOn) { g.globalAlpha = 0.35; circ(232, -210, 60); ol('#fff6c0', 0); g.globalAlpha = 1; }
  const a = (o.spin ?? t * v * 0.05) * 1; wheel(-150, -90, 92, a); wheel(170, -62, 62, a * 1.5); g.restore(); }
function ladyHat(x, y, s, rot, col = '#4a3a5a') { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); ell(0, 0, 70, 14); ol(col, 5); g.beginPath(); g.arc(0, -4, 38, Math.PI, 0); g.closePath(); ol(col, 5); circ(26, -26, 14); ol('#e8a0b0', 4); poly([[-10, -40], [-60, -90], [-20, -30]]); ol('#f2e6d0', 4); g.restore(); }
function glassHall(y0 = 760, s = 1) { // Crystal Palace style glass hall (own drawing)
  g.save(); g.fillStyle = '#cfe4ef'; g.fillRect(-2600, y0 - 420 * s, 5200, 420 * s); g.strokeStyle = OUT; g.lineWidth = 6; g.strokeRect(-2600, y0 - 420 * s, 5200, 420 * s);
  g.beginPath(); g.arc(0, y0 - 420 * s, 520 * s, Math.PI, 0); g.closePath(); g.fillStyle = '#d8ecf4'; g.fill(); g.stroke();
  for (const cx of [-1500, 1500]) { g.beginPath(); g.arc(cx, y0 - 420 * s, 300 * s, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); }
  g.strokeStyle = 'rgba(60,90,120,0.5)'; g.lineWidth = 3; for (let x = -2600; x <= 2600; x += 70) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y0 - 420 * s); g.stroke(); }
  for (let yy = y0 - 380 * s; yy < y0; yy += 80 * s) { g.beginPath(); g.moveTo(-2600, yy); g.lineTo(2600, yy); g.stroke(); }
  for (const rr2 of [140, 280, 400]) { g.beginPath(); g.arc(0, y0 - 420 * s, rr2 * s, Math.PI, 0); g.stroke(); } for (let x = -500; x <= 500; x += 70) { const hh = Math.sqrt(Math.max(0, 520 * 520 - x * x)); g.beginPath(); g.moveTo(x * s, y0 - 420 * s); g.lineTo(x * s, y0 - 420 * s - hh * s); g.stroke(); }
  g.restore(); rr(-30, y0 - 980 * s, 60, 70 * s, 4); ol('#c0392b', 4); }
function grounds(t, o = {}) { sky(o.top || '#9cc0dc', o.bot || '#f4e2c8'); L(0.08, () => clouds(t, -900, 4, 1)); L(0.12, () => birds(t, -900, -500, 4, 1));
  L(0.3, () => glassHall(760, 1));
  L(0.55, () => { g.fillStyle = '#7aa25a'; g.fillRect(-9000, 760, 18000, 4000); line([[-9000, 760], [9000, 760]], 5); for (let i = 0; i < 9; i++) tree(-2400 + i * 600, 820, 0.7, i + 3, t); });
  L(0.8, () => { g.fillStyle = '#e8dcc0'; g.fillRect(-9000, 860, 18000, 40); line([[-9000, 860], [9000, 860]], 5); for (let i = -30; i < 30; i++) { rr(i * 110 - 8, 790, 16, 70, 4); ol('#efe6d0', 4); } rr(-9000, 776, 18000, 20, 4); ol('#efe6d0', 5); });
  L(1, () => { g.fillStyle = '#d8c8a0'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 40; i++) { ell(-5000 + i * 260, 1120 + R(i) * 500, 50, 8); ol('#c8b890', 0); } }); }
function court(t, o = {}) { g.fillStyle = '#b88a5a'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9);
  L(0.6, () => { for (let i = -6; i <= 6; i++) { rr(i * 300 - 130, 200, 260, 600, 6); ol('#a07444', 5); } for (const wx of [-600, 0, 600]) { rr(wx - 110, -500, 220, 520, 100); ol('#c8dcec', 7); line([[wx, -500], [wx, 20]], 5); } circ(0, -700, 90); ol('#f4ead0', 6); const a = o.clock ?? t * 0.2; line([[0, -700], [Math.sin(a) * 70, -700 - Math.cos(a) * 70]], 7); line([[0, -700], [Math.sin(a / 12) * 45, -700 - Math.cos(a / 12) * 45]], 9); });
  L(1, () => { g.fillStyle = '#6a4a30'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function desk(x, y, w, h = 300) { rr(x - w / 2, y - h, w, h, 8); ol('#7a4a2a', 7); rr(x - w / 2 - 20, y - h - 20, w + 40, 30, 6); ol('#5a3018', 6); }
function gavel(x, y, s, a) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); rr(-6, -10, 12, 120, 5); ol('#7a4a2a', 4); rr(-40, -40, 80, 34, 8); ol('#5a3018', 5); g.restore(); }
function gauge(x, y, s, val, lab = 'KM/H') { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.arc(0, 0, 200, Math.PI, 0); g.closePath(); ol('#fbf7ea', 8);
  for (let k = 0; k <= 10; k++) { const q = Math.PI + k * Math.PI / 10; line([[Math.cos(q) * 170, Math.sin(q) * 170], [Math.cos(q) * 195, Math.sin(q) * 195]], k % 5 ? 4 : 8); }
  txt('0', -150, -30, 40, '#3a2a40', 0); txt('50', 150, -30, 40, '#3a2a40', 0); const q = Math.PI + clamp(val) * Math.PI; line([[0, 0], [Math.cos(q) * 160, Math.sin(q) * 160]], 12, '#c0392b'); circ(0, 0, 22); ol('#3a2a40', 5); txt(lab, 0, -80, 38, '#3a2a40', 0); g.restore(); }
function newspaper(x, y, s, rot, h1, h2) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-330, -420, 660, 840, 8); ol('#f4ecd8', 7); txt('THE DAILY NEWS · 1896', 0, -360, 34, '#3a2a20', 0); line([[-300, -330], [300, -330]], 5);
  txt(h1, 0, -250, 50, '#1b1b1b', 0); txt(h2, 0, -170, 50, '#1b1b1b', 0); rr(-290, -110, 270, 220, 6); ol('#c8c0b0', 5); g.save(); g.translate(-155, 60); g.scale(0.32, 0.32); car(0, 0, 1, 0, {}); g.restore();
  for (let k = 0; k < 9; k++) line([[20, -90 + k * 36], [290 - (k % 3) * 40, -90 + k * 36]], 6, '#a8a0a0'); for (let k = 0; k < 6; k++) line([[-290, 150 + k * 36], [290 - (k % 2) * 60, 150 + k * 36]], 6, '#a8a0a0'); g.restore(); }
function modernCar(x, y, s, col, lights) { g.save(); g.translate(x, y); g.scale(s, s); rr(-150, -90, 300, 60, 20); ol(col, 5); poly([[-90, -90], [-50, -140], [60, -140], [100, -90]]); ol(col, 5); circ(-90, -28, 28); ol('#222', 5); circ(90, -28, 28); ol('#222', 5); if (lights) { circ(145, -65, 12); ol('#fff6c0', 3); g.globalAlpha = 0.25; poly([[150, -65], [420, -120], [420, -10]]); ol('#fff6c0', 0); g.globalAlpha = 1; } g.restore(); }
function highway(t) { sky('#1e2240', '#5a4a6a'); L(0.1, () => { for (let i = 0; i < 12; i++) building(-2400 + i * 420, 760, 360, 500 + R(i) * 700, { col: '#3a3a5a', roof: '#2a2a40', lit: true, chim: false, lw: 4 }); });
  L(1, () => { g.fillStyle = '#3a3a44'; g.fillRect(-12000, 760, 24000, 4000); line([[-12000, 760], [12000, 760]], 6); for (let ln = 0; ln < 3; ln++) for (let i = -40; i < 40; i++) rr(i * 300 + (t * 400 * (ln % 2 ? -1 : 1)) % 300, 900 + ln * 240, 140, 14, 4), ol('#f4e8a0', 0);
    const cols = ['#c0392b', '#2f5a8a', '#e8c040', '#3a8a5a', '#d8d8d8', '#8a4aa0'];
    for (let ln = 0; ln < 4; ln++) for (let i = 0; i < 8; i++) { const dir = ln % 2 ? -1 : 1, x = ((i * 700 + R(i + ln) * 300 + t * (500 + ln * 80)) % 5600) - 2800; modernCar(dir * x, 860 + ln * 240, 1.1 + ln * 0.15, cols[(i + ln) % 6], 1); } }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #79', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(100, y - 60, 880, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, Math.min(50, 1500 / s1.length), '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
// approach shot: car rolls toward Bridget (cut before contact)
function approach(t, u, lt, hook = false) { const k = ease(u), cx = lerp(700, 260, k); camPath([60, 720, 0.9], [20, 740, 1.05], u); grounds(t); handheld(t, 4 + 8 * k);
  L(1, () => { car(cx, 1000, 1.05, t, { flip: true, v: 6, driver: EDS, dex: k > 0.5 ? 'shock' : 'neutral' }); jn(BRI, -230, 1000, 560, mixPose(pose('stand', t), pose('shock', t), clamp(k * 2)), 'scared', t); jn(MAY, -400, 1000, 470, pose('shock', t), 'scared', t); });
  speedLines(t, 'h', 0.4 + k * 0.6); }
// ---------- shots ----------
// P0 hook: the car closes in on her + walking-pace gag
sh(0, 0, (t, u, lt) => { approach(t, Math.min(1, 0.4 + u * 0.8), lt, true); shakeAt(t, 0.05, 34); popText('¿ATROPELLADA?', 380, lt, 0, '#ffd23f', 110); tag(); }, 1);
sh(0, 0.5, (t, u, lt) => { const x = lerp(-500, 300, u); camTo(x + 100, 700, 0.9); grounds(t); L(1, () => { car(x + 200, 1000, 1.0, t, { v: 3, driver: EDS }); jn(WIT, x - 320, 1000, 540, pose('walk', t), 'smug', t); }); popText('A PASO DE CAMINATA', 400, lt, 0.05, '#fff', 84); tag(); });
// P1 open loop: coroner bangs the gavel
sh(1, 0, (t, u, lt) => { camPath([0, 640, 1.0], [0, 620, 1.25], u); court(t); const hit = Math.abs(Math.sin(lt * 5)); L(1, () => { jn(COR, 0, 760, 560, pose('stamp', t, { armR: -2.0 - hit * 0.8 }), 'determined', t, { talk: true }); desk(0, 1000, 700); gavel(260, 700, 1.2, -0.6 + hit * 0.8); });
  shakeAt(t, st(1) + 0.4, 20); popText('LA PROMESA DEL FORENSE', 380, lt, 0.1, '#fff', 70); if (u > 0.55) popText('NADIE LA CUMPLIÓ', 1520, lt, dur(1) * 0.55, '#ff4a5a', 90); });
// P2 London 1896: glass hall establishing
sh(2, 0, (t, u, lt) => { camPath([-300, 300, 0.5], [200, 400, 0.62], u); grounds(t); bigText('LONDRES', 380, seg(lt, 0.05, 0.3), '#fff', 120); popText('17 · AGOSTO · 1896', 520, lt, 0.5, '#ffd23f', 80); });
// P3 Bridget + daughter strolling (camera follows)
sh(3, 0, (t, u, lt) => { const x = lerp(-600, 200, u); camTo(x + 60, 700, 0.95); grounds(t); L(1, () => { jn(MAY, x - 220, 1000, 470, pose('walk', t + 0.3), 'happy', t); jn(BRI, x, 1000, 560, pose('walk', t), 'happy', t); });
  nameCard('BRIDGET DRISCOLL, 44 AÑOS', seg(lt, 0.3, 0.6), 1580); popText('PALACIO DE CRISTAL', 380, lt, 0.1, '#fff', 80); });
// P4 demonstration rides: car crosses with passengers
sh(4, 0, (t, u, lt) => { const x = lerp(-900, 700, u); camTo(x * 0.7, 680, 0.85); grounds(t); L(1, () => { crowdRow(t, -1100, 1000, 3, 500, 280, { pose: () => 'point', expr: () => 'shock', noflip: true }); car(x, 1000, 1.0, t, { v: 4, driver: EDS, pass: PAS }); });
  popText('PASEOS DE PRUEBA', 380, lt, 0.1, '#ffd23f', 90); }, 1);
// P5 nobody had seen one: crowd amazed, "no horses"
sh(5, 0, (t, u, lt) => { camPath([0, 700, 1.1], [0, 700, 0.9], u); grounds(t); L(1, () => { crowdRow(t, -700, 1000, 6, 520, 280, { pose: (i) => i % 2 ? 'shock' : 'point', expr: () => 'shock' }); }); popText('¿SIN CABALLOS?', 400, lt, 0.1, '#fff', 110); });
// P6 driver at the tiller
sh(6, 0, (t, u, lt) => { camPath([-80, 640, 1.3], [-60, 640, 1.5], u); grounds(t); L(1, () => { car(0, 1000, 1.2, t, { v: 2, driver: EDS, dex: 'smug' }); }); nameCard('ARTHUR EDSALL, AL VOLANTE', seg(lt, 0.2, 0.5), 1580); });
// P7 they cross the terrace; the car comes closer (both in frame)
sh(7, 0, (t, u, lt) => { const bx = lerp(-600, -300, u), cx = lerp(900, 350, u); camTo((bx + cx) / 2, 720, 0.78); grounds(t); L(1, () => { jn(MAY, bx - 200, 1000, 470, pose('walk', t + 0.3), 'happy', t); jn(BRI, bx, 1000, 560, pose('walk', t), 'happy', t); car(cx, 1000, 1.0, t, { flip: true, v: 4, driver: EDS }); });
  popText('LA TERRAZA', 380, lt, 0.1, '#fff', 90); });
// P8 re-hook
sh(8, 0, (t, u, lt) => { camPath([0, 720, 1.3], [0, 720, 1.7], u); grounds(t, { top: '#5a5a7a', bot: '#c89a8a' }); L(1, () => car(0, 1000, 1.2, t, { flip: true, v: 6, driver: EDS, lampOn: 1 })); tint('60,10,30', 0.25); shakeAt(t, st(8) + 0.1, 26); popText('PERO ESO NO FUE LO PEOR', 400, lt, 0.05, '#ff4a5a', 72); }, 1);
// P9 she can't get out of the way (cut before contact)
sh(9, 0, (t, u, lt) => { approach(t, u, lt); popText('NO ALCANZA A APARTARSE', 380, lt, 0.1, '#fff', 70); }, 1);
// P10 cut away: dust + hat rolling + daughter screams
sh(10, 0, (t, u, lt) => { camPath([0, 820, 1.2], [0, 840, 1.4], u); grounds(t); L(1, () => { puff(-40, 1000, 2.2, seg(lt, 0, 1.0)); ladyHat(lerp(-60, 300, easeOut(seg(lt, 0, 1.4))), 985, 1.2, lt * 5); jn(MAY, -330, 1000, 470, pose('cover', t), 'scared', t); });
  shakeAt(t, st(10) + 0.05, 40); if (u > 0.5) tint('20,20,60', 0.3 * seg(u, 0.5, 0.8)); }, 1);
sh(10, 0.6, (t, u, lt) => { camPath([0, 700, 1.0], [0, 700, 0.9], u); grounds(t, { top: '#7a7a98', bot: '#d8b8a0' }); L(1, () => { crowdRow(t, -800, 1000, 7, 520, 260, { pose: () => 'cover', expr: () => 'sad', noflip: true }); ladyHat(120, 985, 1.2, 0); }); tint('20,20,60', 0.25); });
// P11 first pedestrian killed: newspaper spins in
sh(11, 0, (t, u, lt) => { const k = easeOut(seg(lt, 0, 0.6)); screen(() => { g.fillStyle = '#3a2a3a'; g.fillRect(0, 0, W, H); newspaper(W / 2, H / 2 - 40, lerp(0.2, 1.4, k) * (1 + u * 0.06), (1 - k) * 8, 'PRIMERA PEATONA', 'MUERTA POR UN AUTO'); });
  shakeAt(t, st(11) + 0.6, 22); if (lt > 0.8) popText('GRAN BRETAÑA', 1560, lt, 0.8, '#ffd23f', 90); });
// P12 re-hook: courtroom wide, jury
sh(12, 0, (t, u, lt) => { camPath([0, 560, 0.75], [0, 600, 0.95], u); court(t); L(1, () => { desk(0, 900, 700); jn(COR, 0, 700, 460, pose('stand', t), 'determined', t); crowdRow(t, -900, 1080, 3, 480, 230, { pose: () => 'think', expr: () => 'worried', noflip: true }); crowdRow(t, 450, 1080, 3, 480, 230, { pose: () => 'think', expr: () => 'worried', off: 3 }); });
  shakeAt(t, st(12) + 0.1, 24); tint('60,10,30', 0.15); popText('TODO SE PONE RARO', 400, lt, 0.05, '#ff4a5a', 90); }, 1);
// P13 driver swears: speedometer barely moves
sh(13, 0, (t, u, lt) => { camPath([-100, 640, 1.0], [-100, 640, 1.15], u); court(t); L(1, () => { desk(-260, 1000, 420, 360); jn(EDS, -260, 680, 520, pose('proud', t), 'smug', t, { talk: true }); gauge(200, 520, 0.85, seg(lt, 0.2, 0.9) * 0.12); });
  popText('“SOLO 6 KM/H”', 380, lt, 0.1, '#fff', 100); });
// P14 witness: "like a fire engine" — the car blasts by with speed lines
sh(14, 0, (t, u, lt) => { camPath([0, 640, 1.1], [0, 640, 1.2], u); court(t); L(1, () => jn(WIT, -260, 1000, 560, pose('point', t, { armR: -1.6 }), 'shock', t, { talk: true })); gauge(230, 560, 0.85, 0.12 + 0.75 * ease(seg(lt, 0.3, 1.0)));
  if (u > 0.5) { tint('200,40,20', 0.12); popText('¡COMO BOMBEROS!', 1500, lt, dur(14) * 0.5, '#ff4a5a', 100); } popText('UN TESTIGO', 380, lt, 0.05, '#fff', 90); });
sh(14, 0.55, (t, u, lt) => { const x = lerp(-1200, 1200, u); camTo(0, 700, 0.85); grounds(t); L(1, () => car(x, 1000, 1.1, t, { v: 12, driver: EDS, dex: 'grin' })); speedLines(t, 'h', 1); shakeAt(t, st(14) + dur(14) * 0.6, 18); popText('¡COMO BOMBEROS!', 400, lt, 0.05, '#ff4a5a', 100); }, 1);
// P15 passenger: the engine was modified (sparks under the car)
sh(15, 0, (t, u, lt) => { camPath([0, 700, 0.95], [20, 720, 1.1], u); grounds(t); L(1, () => { car(260, 1000, 1.1, t, {}); jn(PAS, -230, 1000, 540, pose('point', t, { armR: -1.0 }), 'angry', t, { talk: true });
    for (let k = 0; k < 6; k++) { const ph = (t * 2 + k / 6) % 1; line([[60, 900], [60 + Math.cos(k) * 120 * ph, 900 - 80 * ph - Math.sin(k) * 60 * ph]], 5, '#ffd23f'); } });
  nameCard('UNA PASAJERA DEL CARRO', seg(lt, 0.2, 0.5), 1580); popText('¿MOTOR MODIFICADO?', 380, lt, dur(15) * 0.35, '#ffd23f', 84); });
// P16 six hours of hearing -> "accidental death" stamp
sh(16, 0, (t, u, lt) => { camPath([0, 300, 0.7], [0, 360, 0.85], u); court(t, { clock: u * Math.PI * 2 * 6 }); L(1, () => { crowdRow(t, -800, 1000, 6, 500, 300, { pose: () => 'think', expr: () => 'worried' }); });
  popText('6 HORAS', 380, lt, 0.05, '#fff', 120); if (u > 0.6) { const k = back(seg(u, 0.6, 0.75)); screen(() => { g.save(); g.translate(W / 2, 1450); g.rotate(-0.12); g.scale(k, k); rr(-400, -80, 800, 160, 16); ol('rgba(0,0,0,0)', 0); g.strokeStyle = '#c0392b'; g.lineWidth = 14; g.stroke(); txt('MUERTE ACCIDENTAL', 0, 4, 70, '#c0392b', 8); g.restore(); }); shakeAt(t, st(16) + dur(16) * 0.62, 26); } });
// P17 coroner: may it never happen again
sh(17, 0, (t, u, lt) => { camPath([0, 560, 1.2], [0, 540, 1.45], u); court(t); L(1, () => { jn(COR, 0, 760, 560, pose('plead', t), 'worried', t, { talk: true }); desk(0, 1000, 700); });
  popText('“QUE NO VUELVA A PASAR”', 380, lt, 0.2, '#ffd23f', 72); });
// P18 today: highway at night, +1 million a year
sh(18, 0, (t, u, lt) => { camPath([0, 700, 0.8], [0, 760, 0.95], u); highway(t); popText('HOY', 380, lt, 0.05, '#fff', 120); if (u > 0.35) popText('+1 MILLÓN AL AÑO', 540, lt, dur(18) * 0.35, '#ff4a5a', 96); }, 1);
// P19 question: split 1896 car vs speedometer
sh(PH.length - 1, 0, (t, u, lt) => { camPath([0, 640, 0.9], [0, 640, 1.0], u);
  g.save(); g.beginPath(); g.rect(0, 0, W, H / 2); g.clip(); camTo(0, 1107, 0.75); grounds(t); L(1, () => car(lerp(-150, 150, u), 1000, 1.2, t, { v: 4, driver: EDS, dex: 'smug' })); g.restore();
  g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); g.fillStyle = '#2a2a3a'; g.fillRect(0, H / 2, W, H / 2); g.restore();
  screen(() => { gauge(W / 2, H * 0.83, 1.5, 0.12 + Math.abs(Math.sin(lt * 1.5)) * 0.7); line([[0, H / 2], [W, H / 2]], 12); txt('¿6 KM/H…', W / 2, 330, 96, '#fff', 16); txt('O BOMBEROS?', W / 2, H / 2 + 150, 96, '#ffd23f', 16); }); tag(seg(lt, 0.3, 0.6)); });

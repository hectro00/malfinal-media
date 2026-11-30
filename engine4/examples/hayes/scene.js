// Frank Hayes — Belmont Park, 4 jun 1923: won on Sweet Kiss (20-1) after his heart stopped mid-race (engine4). Death never shown.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, puff, speedLines, sky, wind, lamp, building } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds, ground, smoke, vign } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const FRK = { skin: '#f2c9a0', hair: '#6a4a2a', hairStyle: 'side', shirt: '#e8dcc0', pants: '#5a4a3a', shoes: '#3a2a1a', seed: 7 };          // stable hand
const JOC = { skin: '#f2c9a0', hair: '#6a4a2a', hairStyle: 'side', hat: 'cap', hatColor: '#2a8a5a', shirt: '#2a8a5a', tie: '#ffd23f', pants: '#f4f0e8', shoes: '#2a1a10', seed: 7 }; // silks green/gold (own)
const OWN = { skin: '#f5d2b3', hair: '#3a2a22', hairStyle: 'bun', hat: 'plume', hatColor: '#6b2f3a', plume: '#f4ecd8', dress: '#6b2f3a', shoes: '#222', seed: 30 };
const RIV = (i) => ({ skin: ['#e0a97f', '#c98e62', '#f2c9a0'][i % 3], hair: '#222', hairStyle: 'side', hat: 'cap', hatColor: ['#b2242a', '#24365e', '#e8a020'][i % 3], shirt: ['#b2242a', '#24365e', '#e8a020'][i % 3], pants: '#f4f0e8', shoes: '#222', seed: 50 + i });
const FLOOR = 960, HP = 560, MARE = '#8a5a34', OTH = ['#4a3020', '#c89a5a', '#2a2420'];
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #49', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function card(s1, s2, a, y = 330) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(110, y - 80, 860, 160, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y - 22, 56, '#24365e', 0); if (s2) txt(s2, W / 2, y + 42, 38, '#b2242a', 0, 'center', '700'); g.globalAlpha = 1; }); }
function tint(c, a) { if (a <= 0) return; screen(() => { g.fillStyle = c; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); }
function heart(x, y, s, k) { g.save(); g.translate(x, y); g.scale(s * k, s * k); g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(-90, -20, -50, -90, 0, -45); g.bezierCurveTo(50, -90, 90, -20, 0, 40); ol('#e23b3b', 7); g.restore(); }
// own horse design: side view facing right, ground at y; o: {rate, gal, tuck, lift, col, num, flip, still}
function leg(x, y, a1, a2, col, s) { const k1 = [x + Math.sin(a1) * 150, y + Math.cos(a1) * 150], k2 = [k1[0] + Math.sin(a1 + a2) * 150, k1[1] + Math.cos(a1 + a2) * 150];
  line([[x, y], k1, k2], 34, OUT); line([[x, y], k1, k2], 22, col); rr(k2[0] - 18, k2[1] - 8, 40, 22, 6); ol('#2a2420', 4); }
function horse(x, y, s, t, o = {}) { const col = o.col || MARE, dark = shade(col), ph = o.still ? 0 : t * (o.rate || 2.4) * Math.PI * 2, gal = o.still ? 0 : 1;
  const bob = gal * Math.sin(ph * 2) * 10, lift = o.lift || 0;
  g.save(); g.translate(x, y - lift); g.scale(o.flip ? -s : s, s); g.lineJoin = 'round'; g.lineCap = 'round';
  if (!lift) { ell(0, 6, 260, 22); g.fillStyle = 'rgba(20,15,30,0.2)'; g.fill(); }
  g.translate(0, bob);
  const LG = (i, far) => { const front = i === 0, off = front ? 0 : Math.PI * 0.8, sw = far ? 0.5 : 0;
    let a1 = gal * Math.sin(ph + off + sw) * 0.65, a2 = gal * (front ? -1 : 1) * Math.max(0, Math.sin(ph + off + sw + 1.2)) * 1.1;
    if (o.tuck) { a1 = front ? -1.1 : 0.9; a2 = front ? 2.2 : -1.6; }
    leg(front ? 150 : -150, -300, -a1, -a2, far ? dark : col, s); };
  LG(0, 1); LG(1, 1);
  // tail
  const tw = Math.sin(t * 6) * 0.3; g.beginPath(); g.moveTo(-230, -380); g.quadraticCurveTo(-330, -330 + tw * 60, -320 - gal * 60, -180 + tw * 40); g.lineWidth = 30; g.strokeStyle = OUT; g.stroke(); g.lineWidth = 20; g.strokeStyle = '#2a1a12'; g.stroke();
  ell(0, -340, 250, 105); ol(col, 7);
  poly([[120, -400], [210, -280], [350, -520], [280, -610]]); ol(col, 7);
  line([[150, -410], [285, -600]], 16, '#2a1a12');
  g.save(); g.translate(345, -560); g.rotate(0.55); ell(50, 0, 95, 46); ol(col, 7); circ(120, 10, 7); ol('#2a1a12', 0); g.restore();
  poly([[300, -620], [318, -680], [335, -615]]); ol(col, 5); circ(345, -585, 9); ol('#fff', 3); circ(348, -585, 4); ol('#111', 0);
  if (o.num !== undefined) { rr(-100, -440, 190, 120, 12); ol('#f4f0e8', 6); txt(String(o.num), -5, -380, 64, '#24365e', 0); }
  LG(0, 0); LG(1, 0);
  g.restore(); return { sx: x - 20 * s, sy: y - lift + bob * s - 430 * s }; }
function shade(c) { const n = parseInt(c.slice(1), 16), f = 0.72; return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(v * f).toString(16).padStart(2, '0')).join(''); }
// jockey on a horse (seat point from horse())
function rider(seat, s, t, d, o = {}) { const h = HP * 0.82 * s, P = o.dead ? pose('wrap', t, { lean: 0.75 + Math.sin(t * 15) * 0.12, legL: -1.2, legR: -1.2, kneeL: 1.6, kneeR: 1.6, armL: 0.25 + Math.sin(t * 15) * 0.2, armR: -0.2 })
  : pose('sit', t, { lean: 0.5, legL: -1.2, legR: -1.2, kneeL: 1.9, kneeR: 1.9, armL: 1.3 + Math.sin(t * 15) * 0.15, armR: -1.1, elbL: -1.2, elbR: 1.2 });
  person(seat.sx, seat.sy + 0.31 * h, h, d, P, Object.assign({ shadow: false, expr: o.dead ? 'closed' : 'determined' }, o.s || {}), t, false); }
function hurdle(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-20, -230, 40, 230, 6); ol('#f4f0e8', 5); rr(260, -230, 40, 230, 6); ol('#f4f0e8', 5); for (let i = 0; i < 3; i++) { rr(-30, -220 + i * 60, 340, 30, 8); ol(i % 2 ? '#e23b3b' : '#f4f0e8', 5); } g.restore(); }
// sets
function track(t, lt, o = {}) { // Belmont-style track (own design): sky, grandstand with crowd, rail, dirt
  const sc = o.scroll || 0; sky('#8fc6ea', '#f4e6c8'); L(0.08, () => clouds(t, -1100, 5, 1.2));
  L(0.35, () => { const gx = -((sc * 0.35) % 3000); for (let k = -1; k < 2; k++) { const x0 = gx + k * 3000; rr(x0 - 1400, -500, 2800, 900, 6); ol('#e8dcc0', 7); poly([[x0 - 1460, -500], [x0 + 1460, -500], [x0 + 1300, -720], [x0 - 1300, -720]]); ol('#3a5a4a', 7);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 26; i++) { const xx = x0 - 1300 + i * 100 + (r % 2) * 50, yy = -380 + r * 110, jump = o.cheer ? Math.max(0, Math.sin(t * 9 + i * 1.7 + r)) * 22 : Math.sin(t * 2 + i) * 3; circ(xx, yy - jump, 26); ol(['#f2c9a0', '#e0a97f', '#c98e62'][(i + r) % 3], 4); rr(xx - 30, yy + 20 - jump, 60, 70, 14); ol(['#3a4250', '#6b2f3a', '#2f3b2f', '#c9a24a'][(i * 3 + r) % 4], 4); if ((i + r) % 4 === 0) { rr(xx - 34, yy - 44 - jump, 68, 16, 4); ol('#5a4636', 3); } } }
    if (o.sign) { rr(-500, -900, 1000, 170, 14); ol('#24365e', 7); txt(o.sign, 0, -815, 80, '#ffd23f', 0); } });
  L(0.7, () => { g.fillStyle = '#6aa04a'; g.fillRect(-4000, 430, 8000, 200); const rx = -((sc * 0.7) % 200); line([[-4000, 470], [4000, 470]], 14, '#f4f0e8'); for (let i = -22; i < 22; i++) { rr(rx + i * 200 - 6, 470, 12, 90, 3); ol('#f4f0e8', 3); } });
  L(1, () => { g.fillStyle = '#c8a070'; g.fillRect(-4000, 600, 8000, 3000); line([[-4000, 600], [4000, 600]], 6); for (let i = 0; i < 30; i++) { const xx = ((R(i) * 6000 - sc) % 6000 + 6000) % 6000 - 3000; ell(xx, 700 + R(i + 1) * 500, 50, 8); g.fillStyle = '#b08858'; g.fill(); }
    if (o.post !== undefined) { const px = o.post - sc; rr(px - 14, -40, 28, 640, 4); ol('#f4f0e8', 5); circ(px, -60, 50); ol('#e23b3b', 6); txt('META', px, -60, 26, '#fff', 0); } });
}
function stable(t, o = {}) { // NY stable: wooden walls, stalls, hay
  g.fillStyle = '#c89a5a'; g.fillRect(0, 0, W, H);
  L(0.6, () => { rr(-1800, -1300, 3600, 2400, 0); ol('#a8763a', 0); for (let i = -9; i < 10; i++) line([[i * 180, -1300], [i * 180, FLOOR]], 5, 'rgba(80,50,20,0.35)');
    for (let i = 0; i < 3; i++) { const x = -1200 + i * 900; rr(x, -300, 700, FLOOR + 300, 6); ol('#7a5028', 7); rr(x, 280, 700, 40, 4); ol('#5a3818', 5); if (o.name && i === 1) { rr(x + 150, -260, 400, 110, 10); ol('#f4ecd8', 6); txt(o.name, x + 350, -205, 54, '#6b2f3a', 0); } }
    for (let i = 0; i < 5; i++) { circ(-1400 + i * 700, -900, 50); ol('#ffe9a0', 5); } });
  L(1, () => { g.fillStyle = '#8a6a3a'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7); for (let i = 0; i < 40; i++) line([[-1500 + R(i) * 3000, FLOOR + R(i + 1) * 300], [-1460 + R(i) * 3000, FLOOR - 20 + R(i + 1) * 300]], 5, '#e8c870');
    if (o.hay !== false) { ell(-900, FLOOR - 60, 220, 110); ol('#e8c870', 7); for (let i = 0; i < 8; i++) line([[-1050 + i * 40, FLOOR - 120], [-1030 + i * 40, FLOOR - 40]], 4, '#b8983a'); } });
}
function kitchen(t, o = {}) { g.fillStyle = '#e8d8b8'; g.fillRect(0, 0, W, H);
  L(0.6, () => { rr(-1600, -1300, 3200, 2400, 0); ol('#dcc8a0', 0); rr(-300, -700, 600, 460, 10); ol('#9ad0e8', 8); line([[0, -700], [0, -240]], 6); line([[-300, -470], [300, -470]], 6); rr(-1100, -600, 380, 470, 12); ol('#f4ecd8', 7); });
  L(1, () => { g.fillStyle = '#9a7a52'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7); rr(-700, FLOOR - 420, 1400, 50, 10); ol('#7a5028', 7); rr(-640, FLOOR - 370, 40, 370, 6); ol('#6a4018', 5); rr(600, FLOOR - 370, 40, 370, 6); ol('#6a4018', 5); });
}
function cemetery(t) { sky('#7a8aa8', '#c8c0b8'); L(0.1, () => clouds(t, -1000, 4, 1.1)); L(0.5, () => { for (let i = 0; i < 6; i++) tree(-1500 + i * 600, FLOOR - 100, 1.3, i, t); });
  L(1, () => { ground(FLOOR, '#7a9a5e', '#6a8a50'); for (let i = 0; i < 4; i++) { const x = -1200 + i * 800; if (i === 2) continue; rr(x - 90, FLOOR - 260, 180, 260, 60); ol('#a8a8a8', 6); } rr(-200, FLOOR - 520, 400, 520, 140); ol('#c8c8c8', 8); txt('FRANK', 0, FLOOR - 380, 64, '#4a4a4a', 0); txt('1923', 0, FLOOR - 290, 54, '#4a4a4a', 0);
    rr(-230, FLOOR - 30, 460, 70, 10); ol('#2a8a5a', 6); for (let i = 0; i < 4; i++) rr(-200 + i * 110, FLOOR - 30, 50, 70, 0), ol('#ffd23f', 0); });
}
function ecg(x0, y0, w, k, flatAt, col = '#3aff7a') { g.save(); g.beginPath(); for (let i = 0; i <= 200; i++) { const u = i / 200; if (u > k) break; const xx = x0 + u * w, beat = u < flatAt ? ((u * 6) % 1) : -1; let yy = y0; if (beat > 0.4 && beat < 0.48) yy -= 160 * Math.sin((beat - 0.4) / 0.08 * Math.PI); if (beat >= 0.48 && beat < 0.54) yy += 60 * Math.sin((beat - 0.48) / 0.06 * Math.PI); i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.lineWidth = 10; g.strokeStyle = col; g.stroke(); g.restore(); }
// ---------- shots ----------
// P0a hook: mare thunders across the finish, rider slumped (eyes closed), crowd cheers
sh(0, 0, (t, u, lt) => { const sc = lt * 1400; camPath([0, 250, 0.9], [0, 270, 1.0], u); track(t, lt, { scroll: sc, cheer: true, post: 700 }); L(1, () => { const s = horse(-60, 900, 1.0, t, { num: 7 }); rider(s, 1, t, JOC, { dead: true }); });
  speedLines(t, 'h', 0.6); shakeAt(t, 0.1, 18); popText('GANÓ SU PRIMERA CARRERA…', 1500, lt, 0.05, '#fff', 68); tag(); }, 1);
// P0b ...and he was already dead: close on the closed eyes, red tint
sh(0, 0.55, (t, u, lt) => { camPath([-80, 400, 1.6], [-80, 420, 1.85], u, easeOut); track(t, lt, { scroll: lt * 1400 + 800, cheer: true }); L(1, () => { const s = horse(-60, 900, 1.0, t, { num: 7 }); rider(s, 1, t, JOC, { dead: true }); });
  tint('#a01020', 0.12); popText('…Y YA ESTABA MUERTO', 1500, lt, 0.1, '#ff6b6b', 86); tag(); }, 1);
// P1 nobody in the stands noticed: crowd cheering and waving hats
sh(1, 0, (t, u, lt) => { camPath([0, -200, 1.15], [120, -180, 1.3], u); track(t, lt, { cheer: true, sign: 'BELMONT PARK' });
  popText('NADIE SE DIO CUENTA', 1550, lt, 0.2, '#ffd23f', 90); });
// P2 1923: stable hand brushing a horse in NY
sh(2, 0, (t, u, lt) => { camPath([-100, 520, 0.8], [60, 540, 0.9], u); stable(t); L(1, () => { horse(120, FLOOR, 1.0, t, { still: true, col: OTH[0] }); const br = Math.sin(t * 6); person(-420, FLOOR + 20, HP, FRK, pose('stand', t, { armR: -1.4 + br * 0.4, elbR: -0.6, armL: 0.3 }), { expr: 'smile', look: 0.6 }, t); rr(-260 + br * 40, FLOOR - 470, 70, 40, 10); ol('#7a5028', 5); });
  card('1923 · NUEVA YORK', 'CUIDA CABALLOS EN UN ESTABLO', seg(lt, 0.2, 0.5), 330); });
// P3 22 years old and a dream: thought bubble with a jockey racing
sh(3, 0, (t, u, lt) => { camPath([0, 560, 1.1], [0, 520, 1.25], u); stable(t); L(1, () => { person(-150, FLOOR + 20, HP, FRK, pose('think', t), { expr: 'smile', look: 0.5 }, t); line([[-160, FLOOR - 560], [-120, FLOOR - 560]], 0); });
  screen(() => { const k = back(seg(lt, 0.3, 0.7)); if (k <= 0) return; g.save(); g.translate(660, 560); g.scale(k, k); for (const [x, y, r] of [[-250, 330, 22], [-200, 260, 34]]) { circ(x, y, r); ol('#fff', 6); } ell(0, 0, 330, 220); ol('#fff', 7); g.scale(0.42, 0.42); g.translate(-60, 380); const s = horse(0, 0, 1, t, { num: 1 }); rider(s, 1, t, JOC); g.restore(); });
  popText('22 AÑOS', 1500, lt, 0.1, '#fff', 110); });
// P4 owner offers the chance with her mare (stall sign)
sh(4, 0, (t, u, lt) => { camPath([-40, 520, 0.72], [0, 520, 0.76], u); stable(t, { name: 'SWEET KISS', hay: false }); L(1, () => { horse(-80, FLOOR, 1.0, t, { still: true }); person(-590, FLOOR + 20, HP * 0.97, OWN, pose('point', t), { expr: 'smile', talk: true, look: 0.6 }, t); const k = seg(lt, dur(4) * 0.5, dur(4) * 0.7); person(540, FLOOR + 20, HP, FRK, pose(k > 0 ? 'leap' : 'stand', t), { expr: k > 0 ? 'happy' : 'shock', look: -0.6 }, t, true); });
  popText('¡SU OPORTUNIDAD!', 1500, lt, dur(4) * 0.5, '#ffd23f', 96); });
// P5 problem: too heavy — scale needle swings into the red
sh(5, 0, (t, u, lt) => { camPath([0, 520, 1.0], [0, 540, 1.1], u); stable(t, { hay: false }); const k = ease(seg(lt, 0.4, 1.4)) + Math.sin(lt * 14) * 0.03 * seg(lt, 1.2, 1.6);
  L(1, () => { rr(-260, FLOOR - 80, 520, 80, 10); ol('#6a6a70', 7); rr(-40, FLOOR - 820, 80, 740, 8); ol('#8a8a90', 6); circ(0, FLOOR - 900, 170); ol('#f4f0e8', 8); g.save(); g.translate(0, FLOOR - 900); g.beginPath(); g.arc(0, 0, 140, -0.3, 0.6); g.lineWidth = 24; g.strokeStyle = '#e23b3b'; g.stroke(); g.rotate(-2.0 + 2.6 * k); line([[0, 0], [0, -130]], 10, '#111'); g.restore();
    person(0, FLOOR - 80, HP, JOC, pose('stand', t, { lean: 0.04 }), { expr: k > 0.7 ? 'worried' : 'neutral' }, t); person(320, FLOOR + 20, HP * 0.97, OWN, pose('no', t), { expr: 'worried' }, t, true); });
  popText('DEMASIADO PESO', 330, lt, 1.2, '#ff6b6b', 96); }, 1);
// P6 stops eating: pushes the plate away, calendar pages fly
sh(6, 0, (t, u, lt) => { camPath([0, 560, 1.05], [0, 580, 1.15], u); kitchen(t); const k = ease(seg(lt, 0.2, 0.8));
  L(1, () => { person(-220, FLOOR + 20, HP, FRK, pose('no', t, { armR: -1.4, elbR: -0.2 }), { expr: 'sad' }, t); g.save(); g.translate(lerp(60, 420, k), FLOOR - 450); ell(0, 0, 150, 40); ol('#fff', 6); ell(-30, -20, 50, 24); ol('#c8703a', 4); circ(50, -18, 24); ol('#6aa04a', 4); g.restore(); });
  screen(() => { const n = Math.floor(lt * 3); rr(720, 480, 240, 260, 16); ol('#f4ecd0', 7); rr(720, 480, 240, 70, 16); ol('#e23b3b', 7); txt('DÍA ' + (1 + n), 840, 650, 64, '#24365e', 0); const fl = (lt * 3) % 1; g.save(); g.translate(840 + fl * 200, 600 - fl * 300); g.rotate(fl * 2); g.globalAlpha = 1 - fl; rr(-120, -90, 240, 180, 10); ol('#f4ecd0', 5); g.restore(); g.globalAlpha = 1; });
  popText('CASI SIN COMER', 1500, lt, 0.4, '#fff', 100); });
// P7 4 June: Belmont Park, steeplechase — wide shot, hurdles
sh(7, 0, (t, u, lt) => { camPath([-500, 0, 0.55], [300, 80, 0.62], u); track(t, lt, { sign: 'BELMONT PARK' }); L(1, () => { for (let i = 0; i < 3; i++) hurdle(-1200 + i * 1100, 620, 1.2); }); birds(t, -900, -900, 5, 1.2);
  card('4 DE JUNIO DE 1923', 'CARRERA DE SALTOS', seg(lt, 0.2, 0.5), 1450); });
// P8 nobody bets on them: board 20 A 1, bettors shrug
sh(8, 0, (t, u, lt) => { camPath([0, 300, 0.85], [0, 320, 0.95], u); track(t, lt); L(1, () => { rr(-560, -260, 1120, 640, 16); ol('#24365e', 8); txt('APUESTAS', 0, -180, 70, '#fff', 0); const rows = [['NÚM. 3', '2 A 1'], ['NÚM. 5', '4 A 1'], ['SWEET KISS', '20 A 1']]; rows.forEach((r, i) => { const hi = i === 2 && Math.sin(t * 8) > 0; txt(r[0], -240, -40 + i * 130, 60, hi ? '#ffd23f' : '#fff', 0); txt(r[1], 300, -40 + i * 130, 60, hi ? '#ffd23f' : '#fff', 0); });
    crowdRow(t, -900, 1180, 6, 520, 360, { pose: () => 'no', expr: () => 'smug' }); });
  popText('20 A 1', 1560, lt, 0.4, '#ffd23f', 140); });
// P9 the bell rings and the mare bursts off
sh(9, 0, (t, u, lt) => { const go = seg(lt, 0.5, 2.5), sc = easeIn(go) * 1400 * go; camPath([0, 300, 0.75], [300, 280, 0.8], u); track(t, lt, { scroll: sc });
  L(1, () => { for (let i = 0; i < 3; i++) { const s = horse(-700 + i * 160 + go * 260 * (2 - i) / 2, 760 + i * 70, 0.7, t * (go > 0 ? 1 : 0.0001), { col: OTH[i], num: [3, 5, 9][i], still: go <= 0 }); rider(s, 0.7, t, RIV(i)); }
    const s = horse(-200 + easeIn(go) * 700, 1000, 0.85, t * (go > 0 ? 1 : 0.0001), { num: 7, still: go <= 0 }); rider(s, 0.85, t, JOC); });
  screen(() => { const k = back(seg(lt, 0.0, 0.3)); if (k > 0 && lt < 1.2) { g.save(); g.translate(170, 520); g.scale(k, k); g.rotate(Math.sin(t * 40) * 0.2); g.beginPath(); g.moveTo(-70, 60); g.quadraticCurveTo(-70, -90, 0, -90); g.quadraticCurveTo(70, -90, 70, 60); g.closePath(); ol('#ffd23f', 7); circ(0, 80, 20); ol('#c9a24a', 5); g.restore(); txt('¡RIIING!', 380, 380, 70, '#ffd23f', 12); } });
  if (go > 0) speedLines(t, 'h', go); shakeAt(t, t - lt + 0.5, 20); }, 1);
// P10a jumps a hurdle (follow cam, tucked legs)
sh(10, 0, (t, u, lt) => { const sc = lt * 1300; camPath([0, 380, 0.9], [0, 340, 0.95], u); track(t, lt, { scroll: sc }); const hx = 900 - sc * 0.9, jp = clamp((60 - hx + 300) / 600), lift = Math.sin(jp * Math.PI) * 260;
  L(1, () => { hurdle(hx, 1000, 1.1); const s = horse(0, 1000, 0.9, t, { num: 7, lift, tuck: jp > 0 && jp < 1 }); rider(s, 0.9, t, JOC); }); speedLines(t, 'h', 0.5); popText('¡SALTA!', 330, lt, 0.4, '#fff', 110); }, 1);
// P10b ...and overtakes everyone
sh(10, 0.5, (t, u, lt) => { const sc = lt * 1300; camPath([100, 380, 0.75], [250, 380, 0.8], u); track(t, lt, { scroll: sc, cheer: true });
  L(1, () => { for (let i = 0; i < 3; i++) { const s = horse(-300 + i * 120 - lt * 260, 820 + i * 60, 0.72, t + i * 0.2, { col: OTH[i], num: [3, 5, 9][i] }); rider(s, 0.72, t, RIV(i)); } const s = horse(-500 + ease(seg(lt, 0, 1.8)) * 1000, 1020, 0.85, t, { num: 7 }); rider(s, 0.85, t, JOC); });
  speedLines(t, 'h', 0.7); popText('¡REBASA A TODOS!', 1550, lt, 0.4, '#ffd23f', 90); }, 1);
// P11 but that wasn't the worst: close on Frank straining, heart pounding
sh(11, 0, (t, u, lt) => { camPath([-60, 380, 1.7], [-60, 400, 1.95], u, easeOut); track(t, lt, { scroll: lt * 1300 }); L(1, () => { const s = horse(0, 1000, 1.0, t, { num: 7 }); rider(s, 1, t, JOC, { s: { expr: 'pain', sweat: true } }); });
  screen(() => heart(820, 640, 1.6, 1 + 0.25 * Math.max(0, Math.sin(t * 22)))); tint('#a01020', 0.2); shakeAt(t, t - lt + 0.05, 14); popText('PERO ESO NO FUE LO PEOR', 330, lt, 0.05, '#ff6b6b', 70); }, 1);
// P12 mid-race his heart stops: ECG goes flat (screen graphic over the race)
sh(12, 0, (t, u, lt) => { camPath([-60, 380, 1.4], [-60, 380, 1.45], u); track(t, lt, { scroll: lt * 1300 }); L(1, () => { const s = horse(0, 1000, 1.0, t, { num: 7 }); rider(s, 1, t, JOC, { dead: lt > dur(12) * 0.6, s: { expr: lt > dur(12) * 0.6 ? 'closed' : 'pain' } }); });
  screen(() => { rr(90, 230, 900, 330, 24); ol('rgba(10,20,20,0.85)', 6); ecg(130, 420, 820, seg(lt, 0, dur(12) * 0.9), 0.62); heart(900, 300, 0.6, lt > dur(12) * 0.6 ? 0.8 : 1 + 0.2 * Math.max(0, Math.sin(t * 20))); });
  fx({ sepia: lt > dur(12) * 0.6 ? 0.3 : 0 }); }, 1);
// P13 here everything went wrong: flat line, beeeep, everything grey
sh(13, 0, (t, u, lt) => { tint('#12161a', 1); screen(() => { ecg(60, 960, 960, 1, 0.0001, '#3aff7a'); const k = back(seg(lt, 0.1, 0.4)); g.save(); g.translate(W / 2, 700); g.scale(k, k); heart(0, 0, 2.4, 1); g.restore(); txt('0', W / 2, 1220, 160, '#3aff7a', 0); });
  tint('#a01020', 0.12 + 0.08 * Math.sin(t * 8)); shakeAt(t, t - lt + 0.1, 20); popText('AQUÍ TODO SALIÓ MAL', 1650, lt, 0.1, '#ff6b6b', 76); });
// P14 his body stays in the saddle, bouncing over a hurdle (eyes closed, limp)
sh(14, 0, (t, u, lt) => { const sc = lt * 1250; camPath([0, 380, 0.95], [0, 360, 1.0], u); track(t, lt, { scroll: sc }); const hx = 1300 - sc * 0.9, jp = clamp((60 - hx + 300) / 600), lift = Math.sin(jp * Math.PI) * 240;
  L(1, () => { hurdle(hx, 1000, 1.1); const s = horse(0, 1000, 0.9, t, { num: 7, lift, tuck: jp > 0 && jp < 1 }); rider(s, 0.9, t, JOC, { dead: true }); }); speedLines(t, 'h', 0.4); fx({ sepia: 0.2 });
  popText('REBOTANDO EN LA SILLA', 330, lt, 0.3, '#fff', 76); }, 1);
// P15 crosses the finish line first; crowd erupts
sh(15, 0, (t, u, lt) => { const sc = lt * 1300; camPath([0, 300, 0.8], [0, 300, 0.85], u); track(t, lt, { scroll: sc, cheer: true, post: 1500 });
  L(1, () => { for (let i = 0; i < 2; i++) { const s = horse(-900 + i * 200, 820 + i * 60, 0.72, t + i * 0.3, { col: OTH[i], num: [3, 5][i] }); rider(s, 0.72, t, RIV(i)); } const s = horse(0, 1020, 0.9, t, { num: 7 }); rider(s, 0.9, t, JOC, { dead: true }); });
  const won = 1500 - sc < 300; if (won) { shakeAt(t, t, 10); screen(() => { const k = back(seg(lt, (1200 / 1300), (1200 / 1300) + 0.3)); g.save(); g.translate(W / 2, 400); g.scale(k, k); circ(0, 0, 170); ol('#ffd23f', 10); txt('1°', 0, 10, 160, '#24365e', 0); g.restore(); }); }
  popText('¡PRIMER LUGAR!', 1550, lt, 1.0, '#ffd23f', 96); }, 1);
// P16a owner runs to congratulate him
sh(16, 0, (t, u, lt) => { camPath([-200, 520, 0.85], [0, 520, 0.92], u); track(t, lt, { cheer: true }); L(1, () => { const s = horse(250, 1000, 0.9, t, { num: 7, still: true }); rider(s, 0.9, t, JOC, { dead: true }); const k = ease(seg(lt, 0, 1.4)); person(lerp(-1100, -250, k), 1020, HP * 0.97, OWN, pose(k < 1 ? 'leap' : 'plead', t), { expr: 'happy', talk: true }, t); });
  popText('¡FELICIDADES!', 330, lt, 0.4, '#ffd23f', 100); });
// P16b ...and he slides off: only the cap falls into frame, dust puff (death implied, not shown)
sh(16, 0.6, (t, u, lt) => { camPath([0, 640, 0.95], [0, 660, 1.05], u, easeOut); track(t, lt); const k = easeIn(seg(lt, 0.1, 0.7));
  L(1, () => { horse(320, 1000, 0.9, t, { num: 7, still: true }); g.save(); g.translate(lerp(150, -40, k), lerp(-200, 1000, k)); g.rotate(k * 4); g.beginPath(); g.arc(0, 0, 70, Math.PI, 0); ol('#2a8a5a', 7); rr(-10, -6, 140, 22, 8); ol('#2a8a5a', 6); g.restore(); puff(-40, 1010, 1.4, seg(lt, 0.65, 1.8), '#d8c098'); person(-360, 1020, HP * 0.97, OWN, pose('shock', t), { expr: 'shock' }, t); });
  shakeAt(t, t - lt + 0.7, 30, 5); tint('#1a1a2a', 0.1); popText('SE CAYÓ', 1550, lt, 0.75, '#ff6b6b', 110); }, 1);
// P17a buried in his racing colours: grave with green/gold silks
sh(17, 0, (t, u, lt) => { camPath([0, 400, 0.85], [0, 460, 0.95], u); cemetery(t); wind(t, 8, 0.6); card('LO ENTERRARON', 'CON SUS COLORES DE CARRERA', seg(lt, 0.2, 0.5), 330); });
// P17b and the mare: "the kiss of death", alone in her stall
sh(17, 0.5, (t, u, lt) => { camPath([-150, 520, 0.9], [-150, 480, 1.0], u); stable(t, { name: 'SWEET KISS', hay: false }); L(1, () => horse(-300, FLOOR, 1.0, t, { still: true })); fx({ sepia: 0.25 });
  screen(() => { const k = back(seg(lt, 0.2, 0.5)); g.save(); g.translate(W / 2, 1500); g.scale(k, k); txt('“EL BESO', 0, -60, 100, '#ff6b6b', 14); txt('DE LA MUERTE”', 0, 60, 100, '#ff6b6b', 14); g.restore(); }); });
// P18 first victory and the last: trophy + cap under a spotlight
sh(18, 0, (t, u, lt) => { camPath([0, 600, 1.0], [0, 620, 1.25], u); stable(t, { hay: false }); tint('#1a1420', 0.55); L(1, () => { g.globalAlpha = 0.35; poly([[-80, -1300], [-450, FLOOR], [450, FLOOR]]); ol('#fff3c0', 0); g.globalAlpha = 1;
    rr(-220, FLOOR - 200, 440, 180, 10); ol('#5a3818', 7); g.save(); g.translate(0, FLOOR - 200); poly([[-130, -380], [130, -380], [80, -160], [-80, -160]]); ol('#ffd23f', 8); rr(-30, -160, 60, 100, 4); ol('#e8b820', 6); rr(-110, -60, 220, 60, 8); ol('#c9a24a', 6); g.restore();
    g.save(); g.translate(260, FLOOR - 220); g.beginPath(); g.arc(0, 0, 70, Math.PI, 0); ol('#2a8a5a', 7); rr(-10, -6, 140, 22, 8); ol('#2a8a5a', 6); g.restore(); });
  card('SU PRIMERA VICTORIA…', '…Y LA ÚLTIMA', seg(lt, 0.2, 0.5), 330); });
// P19 question: the 20-1 board flashing, loops to the hook
sh(19, 0, (t, u, lt) => { camPath([0, 250, 0.9], [0, 270, 1.0], u); track(t, lt, { scroll: lt * 1400, cheer: true }); L(1, () => { const s = horse(-60, 900, 1.0, t, { num: 7 }); rider(s, 1, t, JOC, { dead: true }); });
  screen(() => { const k = back(seg(lt, 0.3, 0.6)); g.save(); g.translate(W / 2, 360); g.scale(k, k); rr(-480, -130, 960, 260, 30); ol('rgba(20,15,30,0.85)', 6); txt('¿HABRÍAS APOSTADO', 0, -40, 66, '#ffd23f', 0); txt('20 A 1?', 0, 60, 80, '#fff', 0); g.restore(); }); tag(); }, 1);

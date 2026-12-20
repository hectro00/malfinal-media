// John Sedgwick (1813–1864), Union Maj. Gen., VI Corps. 9 May 1864, Spotsylvania Court House, Virginia: while positioning artillery,
// chided men dodging Confederate sharpshooter fire (~1,000 yd): "Why are you dodging like this? They couldn't hit an elephant at this distance."
// Moments later struck below the left eye; fell toward staff officer Martin T. McMahon. Nicknamed "Uncle John". Grant: "Is he really dead?"
// Sources: battlefields.org/learn/articles/death-john-sedgwick ; en.wikipedia.org/wiki/John_Sedgwick. Own designs; death never shown (kepi falls, cut-away).
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree } from './engine.js';
import { PH, st, en, dur, sh, fx, clouds, birds, CROWD, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const SED = { skin: '#efc39c', hair: '#7a6a5a', hairStyle: 'side', hat: 'kepi', coat: '#2c3a66', pants: '#3a4a7a', shoes: '#1b1b1b', mustache: true, seed: 4 };
const MCM = { skin: '#f2c9a0', hair: '#3a2a1a', hairStyle: 'side', hat: 'kepi', coat: '#34457a', pants: '#3a4a7a', shoes: '#1b1b1b', seed: 9 };
const GRANT = { skin: '#e0a97f', hair: '#5a3b22', hairStyle: 'side', coat: '#25304f', pants: '#2a2a30', shoes: '#1b1b1b', mustache: true, seed: 13 };
const SOL = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#b97f58', '#e8b98f'][i], hair: ['#2b1d14', '#5a3b22', '#141414', '#7a5a3a', '#141414', '#999'][i], hairStyle: 'side', hat: 'kepi', coat: ['#33447a', '#2f3f70', '#3a4a80', '#2c3a68', '#36477c', '#303f72'][i], pants: '#4a5a8a', shoes: '#1b1b1b', mustache: i % 3 === 1, seed: 30 + i }));
const jn = (d, x, y, h, P, ex, t, o = {}) => person(x, y, h, d, P, { expr: ex, look: o.look ?? 0, talk: o.talk, sweat: o.sweat }, t, o.flip);
const CROUCH = (t, i = 0) => pose('crouch', t + i * 0.2, { armL: 1.6, armR: -1.6, elbL: -2.2, elbR: 2.2 });
// ---------- props ----------
function cannon(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(o.flip ? -s : s, s);
  g.save(); g.translate(-20, -150); g.rotate(-0.18 + (o.recoil || 0) * 0.1); rr(-60, -38, 330, 76, 30); ol('#3a3a40', 6); rr(250, -46, 40, 92, 10); ol('#2a2a30', 6); g.restore();
  poly([[-180, -60], [60, -150], [80, -110], [-170, -20]]); ol('#7a5232', 6);
  const rot = (o.roll || 0); g.save(); g.translate(0, -100); g.rotate(rot); circ(0, 0, 100); ol('#8a6038', 7); circ(0, 0, 70); ol(null, 5); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line([[0, 0], [Math.cos(a) * 95, Math.sin(a) * 95]], 7); } circ(0, 0, 18); ol('#3a3a40', 5); g.restore(); g.restore(); }
function earthwork(x0, x1, y) { g.beginPath(); g.moveTo(x0, y); for (let x = x0; x <= x1; x += 120) g.lineTo(x, y - 150 - Math.sin(x * 0.01) * 20); g.lineTo(x1, y); g.closePath(); ol('#8a6a44', 6);
  for (let x = x0 + 40; x < x1; x += 120) { rr(x, y - 190 - Math.sin(x * 0.01) * 20, 110, 46, 20); ol('#9a7a4e', 5); } }
function flag(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); line([[0, 0], [0, -520]], 10, '#3a2a1a'); const top = o.half ? -330 : -510; g.save(); g.translate(0, top);
  g.beginPath(); g.moveTo(0, 0); for (let i = 0; i <= 10; i++) g.lineTo(i * 26, Math.sin(t * 4 + i * 0.7) * 10); for (let i = 10; i >= 0; i--) g.lineTo(i * 26, 150 + Math.sin(t * 4 + i * 0.7) * 10); g.closePath(); ol('#f4f0e6', 5);
  for (let k = 0; k < 4; k++) { g.beginPath(); for (let i = 0; i <= 10; i++) g.lineTo(i * 26, 20 + k * 36 + Math.sin(t * 4 + i * 0.7) * 10); g.strokeStyle = '#c0392b'; g.lineWidth = 14; g.stroke(); }
  rr(0, -4, 110, 80, 2); ol('#2a3a6a', 3); g.restore(); g.restore(); }
function field(t, o = {}) { sky(o.top || '#a9bcd0', o.bot || '#e8dcc4'); L(0.06, () => clouds(t, -900, 5, 1.1)); L(0.1, () => birds(t, -1200, -600, 3, 0.9));
  L(0.3, () => { g.fillStyle = '#7f9a6a'; g.beginPath(); g.moveTo(-6000, 760); for (let x = -6000; x <= 6000; x += 400) g.lineTo(x, 640 + Math.sin(x * 0.002) * 60); g.lineTo(6000, 760); g.lineTo(6000, 3000); g.lineTo(-6000, 3000); g.closePath(); ol('#7f9a6a', 5);
    for (let i = 0; i < 14; i++) tree(-3600 + i * 560, 700 + R(i) * 40, 0.55, i + 2, t); for (let i = 0; i < 3; i++) smoke(-1400 + i * 1300, 640, t + i, 1.5); });
  L(0.6, () => { g.fillStyle = '#93ad74'; g.fillRect(-9000, 820, 18000, 4000); line([[-9000, 820], [9000, 820]], 5); });
  L(1, () => { g.fillStyle = '#a8b57e'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 50; i++) { ell(-6000 + i * 250, 1100 + R(i) * 520, 50, 9); ol('#93a26c', 0); } }); }
function treeline(t, glint = 0, flash = 0) { sky('#9fb4c8', '#e4d8c0'); L(0.08, () => clouds(t, -800, 4, 1));
  L(0.5, () => { g.fillStyle = '#7f9a6a'; g.fillRect(-9000, 700, 18000, 4000); line([[-9000, 700], [9000, 700]], 5); for (let i = 0; i < 16; i++) tree(-2400 + i * 300, 760 + R(i) * 30, 0.9 + R(i + 4) * 0.3, i + 7, t);
    for (let i = 0; i < 22; i++) { ell(-2000 + i * 190, 560 + R(i + 40) * 80, 150 + R(i) * 60, 110 + R(i + 1) * 40); ol(['#5d7a4a', '#6a8a52', '#557044'][i % 3], 5); }
    // hidden rifle in the foliage: barrel + glint
    line([[60, 460], [200, 440]], 10, '#2a2a2a'); if (glint > 0) { g.globalAlpha = glint; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4 + t; line([[200 + Math.cos(a) * 8, 440 + Math.sin(a) * 8], [200 + Math.cos(a) * 60, 440 + Math.sin(a) * 60]], 6, '#fff6c0'); } circ(200, 440, 16); ol('#ffffff', 0); g.globalAlpha = 1; }
    if (flash > 0) puff(210, 440, 1.1, flash, '#eeeeee'); });
  L(1, () => { g.fillStyle = '#a8b57e'; g.fillRect(-12000, 1100, 24000, 3000); line([[-12000, 1100], [12000, 1100]], 6); for (let i = 0; i < 12; i++) { ell(-3000 + i * 520, 1120, 120, 50); ol('#8fa268', 5); } }); }
function elephant(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const sw = Math.sin(t * 3) * 0.12;
  for (const lx of [-120, -50, 60, 130]) { rr(lx - 30, -140, 60, 150, 16); ol('#a4a8b8', 6); }
  ell(0, -220, 210, 140); ol('#b4b8c8', 7); ell(-40, -300, 120, 40, -0.1); ol(null, 0);
  g.save(); g.translate(190, -280); ell(0, 0, 110, 100); ol('#b4b8c8', 7); ell(-50, 10, 70, 90, 0.2); ol('#c4b0c0', 6); circ(30, -20, 12); ol(OUT, 0);
  g.save(); g.translate(80, 40); g.rotate(sw); g.beginPath(); g.moveTo(-20, 0); g.quadraticCurveTo(10, 120, 70, 160); g.lineTo(90, 140); g.quadraticCurveTo(40, 100, 30, 0); g.closePath(); ol('#b4b8c8', 6); g.restore(); g.restore();
  g.beginPath(); g.moveTo(-205, -230); g.quadraticCurveTo(-260, -180 + Math.sin(t * 5) * 20, -250, -130); g.strokeStyle = OUT; g.lineWidth = 8; g.stroke(); g.restore(); }
function target(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); for (const [r, c] of [[300, '#f4f0e6'], [230, '#c0392b'], [160, '#f4f0e6'], [90, '#c0392b']]) { circ(0, 0, r); ol(c, 7); } g.restore(); }
function bubble(x, y, w, h, a = 1) { g.globalAlpha = a; ell(x, y, w, h); ol('#ffffff', 8); circ(x - w * 0.55, y + h * 1.05, 34); ol('#ffffff', 6); circ(x - w * 0.75, y + h * 1.35, 20); ol('#ffffff', 5); g.globalAlpha = 1; }
function bullet(t0, t, y0, y1, dir = 1) { const u = (t - t0) / 0.35; if (u < 0 || u > 1.2) return; const x = lerp(dir > 0 ? -200 : W + 200, dir > 0 ? W + 200 : -200, u), y = lerp(y0, y1, u);
  screen(() => { line([[x - dir * 360, y], [x, y]], 10, 'rgba(255,255,255,0.75)'); line([[x - dir * 160, y], [x, y]], 6, '#ffe7a0'); circ(x, y, 9); ol('#3a3a3a', 3); }); }
function kepiDrop(x, y, s, k, rot) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); poly([[-80, 0], [-64, -110], [64, -110], [80, 0]]); ol('#2a3a6a', 6); rr(-82, -30, 164, 26, 4); ol('#c22', 4); ell(40, 6, 70, 16); ol('#111', 4); g.restore(); }
function tent(t) { g.fillStyle = '#3a3026'; g.fillRect(0, 0, W, H); L(0.6, () => { poly([[-1400, 1000], [0, -400], [1400, 1000]]); ol('#d8cba8', 8); line([[0, -400], [0, 1000]], 8, '#b8a888'); line([[-700, 300], [0, -400], [700, 300]], 5, '#b8a888'); });
  L(1, () => { g.fillStyle = '#6a5a3a'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function lantern(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); rr(-40, -120, 80, 120, 10); ol('#c9a24a', 5); g.globalAlpha = 0.6 + Math.sin(t * 9) * 0.1; ell(0, -60, 26, 40); ol('#ffcf6a', 0); g.globalAlpha = 0.15; circ(0, -60, 220); ol('#ffcf6a', 0); g.globalAlpha = 1; g.restore(); }
function desk(x, y, w) { rr(x - w / 2, y - 40, w, 40, 6); ol('#7a5232', 6); rr(x - w / 2 + 30, y, 30, 260, 4); ol('#5a3a22', 5); rr(x + w / 2 - 60, y, 30, 260, 4); ol('#5a3a22', 5); }
function book(x, y, s, rot, lines, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-470, -330, 940, 660, 18); ol('#6a2a2a', 8); rr(-440, -305, 430, 610, 6); ol('#f4ecd8', 5); rr(10, -305, 430, 610, 6); ol('#f4ecd8', 5);
  txt(o.title || 'ÚLTIMAS PALABRAS', -225, -250, 34, '#3a2a20', 0); for (let k = 0; k < 9; k++) line([[-400, -180 + k * 50], [-60 - (k % 3) * 50, -180 + k * 50]], 6, '#b0a8a0');
  lines.forEach((l, i) => txt(l, 225, -200 + i * 70, 38, i === 0 ? '#c0392b' : '#2a2a30', 0)); if (o.stamp) { g.save(); g.translate(225, 200); g.rotate(-0.15); g.globalAlpha = o.stamp; rr(-180, -50, 360, 100, 14); g.strokeStyle = '#c0392b'; g.lineWidth = 10; g.stroke(); txt(o.stamp_t || 'REAL', 0, 4, 52, '#c0392b', 0); g.globalAlpha = 1; g.restore(); } g.restore(); }
// ---------- composites ----------
function lineup(t, o = {}) { // general standing among his gunners at the earthwork
  field(t, o.sky || {}); L(1, () => { earthwork(-1600, 1600, 1080); cannon(-520, 1030, 0.9, t); cannon(560, 1030, 0.9, t, { flip: true });
    const duck = o.duck ?? 0; for (let i = 0; i < 4; i++) { const sx = [-430, -225, 225, 430][i]; const P = duck > 0 ? mixPose(pose('stand', t + i), CROUCH(t, i), duck) : pose(o.sp ? o.sp(i) : 'stand', t + i * 0.3); jn(SOL[i], sx, 990, 450, P, o.se ? o.se(i) : (duck > 0.5 ? 'scared' : 'neutral'), t, { flip: sx > 0 }); }
    jn(SED, o.gx ?? 0, 1010, 560, o.gp ? o.gp(t) : pose('stand', t), o.ge || 'smug', t, { talk: o.talk, flip: o.gflip }); }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #81', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(100, y - 60, 880, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, Math.min(50, 1500 / s1.length), '#2a3a6a', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
function elephantGag(t, lt, a = 1) { screen(() => { g.save(); bubble(W / 2 + 60, 560, 420, 300, a); g.translate(W / 2 + 60, 620); g.scale(0.62 * a, 0.62 * a); target(40, -160, 0.95); elephant(0, 60, 1.0, t); g.restore(); }); }
// ---------- shots ----------
// P0 hook: laughing general + elephant bubble, then the kepi drops
sh(0, 0, (t, u, lt) => { camPath([0, 720, 1.25], [0, 700, 1.05], u); lineup(t, { gp: (t) => pose('point', t, { armR: -1.7 }), ge: 'laugh', talk: true, sp: () => 'crouch', se: () => 'scared' }); elephantGag(t, lt, back(seg(lt, 0.1, 0.5)));
  popText('“NI A UN ELEFANTE”', 1560, lt, 0.2, '#ffd23f', 84); tag(); }, 1);
sh(0, 0.6, (t, u, lt) => { camPath([0, 900, 1.5], [0, 940, 1.7], u); field(t); const k = easeIn(seg(lt, 0, 0.6)); L(1, () => kepiDrop(0, lerp(300, 990, k), 1.6, k, k * 2.6)); if (k >= 1) L(1, () => puff(0, 1000, 1.4, seg(lt, 0.6, 1.4)));
  shakeAt(t, st(0) + dur(0) * 0.6 + 0.6, 22); popText('SUS ÚLTIMAS PALABRAS', 380, lt, 0.5, '#ff4a5a', 76); tag(); }, 1);
// P1 not an invented joke: history book stamped REAL
sh(1, 0, (t, u, lt) => { camPath([0, 700, 0.95], [0, 700, 1.1], u); tent(t); L(1, () => { desk(0, 1000, 1000); lantern(380, 960, 1, t); }); screen(() => book(W / 2, 900, lerp(0.4, 1.0, easeOut(seg(lt, 0, 0.5))), (1 - easeOut(seg(lt, 0, 0.5))) * 2, ['9 · MAYO · 1864', 'SPOTSYLVANIA', 'VIRGINIA'], { title: 'HISTORIA', stamp: seg(lt, 0.7, 0.9), stamp_t: 'REAL' }));
  popText('NO ES UN CHISTE', 380, lt, 0.1, '#fff', 96); });
// P2 Virginia 1864: wide battlefield with smoke
sh(2, 0, (t, u, lt) => { camPath([-300, 420, 0.5], [200, 520, 0.62], u); field(t); L(1, () => { earthwork(-2200, 2200, 1080); for (let i = 0; i < 5; i++) cannon(-1600 + i * 800, 1030, 0.9, t, { flip: i % 2 }); flag(1900, 1000, 1.2, t); });
  bigText('VIRGINIA', 380, seg(lt, 0.05, 0.3), '#fff', 120); popText('9 · MAYO · 1864', 520, lt, 0.6, '#ffd23f', 88); });
// P3 the general walks his lines (follow cam)
sh(3, 0, (t, u, lt) => { const x = lerp(-700, 300, u); camTo(x + 60, 720, 0.95); field(t); L(1, () => { earthwork(-3000, 3000, 1080); for (let i = 0; i < 6; i++) jn(SOL[i], -1500 + i * 420, 1000, 490, pose(i % 2 ? 'stand' : 'proud', t + i), 'neutral', t, { flip: i % 2 === 1 }); jn(SED, x, 1010, 560, pose('walk', t), 'determined', t); });
  nameCard('GRAL. JOHN SEDGWICK · GUERRA CIVIL', seg(lt, 0.3, 0.6), 1580); popText('MILES DE SOLDADOS', 380, lt, 0.2, '#fff', 90); });
// P4 "Uncle John": soldiers cheer
sh(4, 0, (t, u, lt) => { camPath([0, 700, 0.9], [0, 700, 1.05], u); field(t); L(1, () => { for (let i = 0; i < 5; i++) jn(SOL[i], -440 + i * 220, 990 + (i % 2) * 20, 460, pose(i === 2 ? 'stand' : 'clap', t + i * 0.2), 'happy', t, { flip: i > 2 }); jn(SED, 0, 1040, 560, pose('proud', t), 'smile', t); });
  popText('“EL TÍO JOHN”', 380, lt, 0.1, '#ffd23f', 110); });
// P5 positioning the guns: cannon rolls in, general points
sh(5, 0, (t, u, lt) => { camPath([0, 700, 0.95], [0, 700, 1.0], u); field(t); const cx = lerp(-650, -120, easeOut(seg(lt, 0, dur(5) * 0.8)));
  L(1, () => { earthwork(-2000, 2000, 1080); cannon(cx, 1030, 1.0, t, { roll: cx / 100 }); jn(SOL[1], cx - 250, 1000, 450, pose('carry', t, { lean: 0.25 }), 'determined', t); jn(SOL[2], cx - 420, 1000, 450, pose('carry', t, { lean: 0.25 }), 'pain', t, { sweat: true }); jn(SED, 330, 1010, 520, pose('point', t, { armR: -1.3 }), 'determined', t, { flip: true, talk: true }); });
  popText('SPOTSYLVANIA', 380, lt, 0.05, '#fff', 100); nameCard('PRIMERA LÍNEA', seg(lt, 0.4, 0.7), 1580); });
// P6 sharpshooters hidden almost 1 km away
sh(6, 0, (t, u, lt) => { camPath([0, 500, 0.7], [180, 450, 2.4], u); treeline(t, seg(lt, dur(6) * 0.4, dur(6) * 0.6)); popText('FRANCOTIRADORES', 380, lt, 0.05, '#ff4a5a', 92); if (u > 0.5) popText('A CASI 1 KM', 1560, lt, dur(6) * 0.5, '#ffd23f', 100); });
// P7 a bullet whizzes, the men duck
sh(7, 0, (t, u, lt) => { camPath([0, 720, 0.95], [0, 740, 1.05], u); const d = easeOut(seg(lt, 0.35, 0.65)); lineup(t, { duck: d, gx: 0, ge: 'neutral' }); bullet(st(7) + 0.2, t, 560, 600); shakeAt(t, st(7) + 0.35, 14);
  popText('¡ZUUM!', 380, lt, 0.25, '#ffd23f', 120); }, 1);
// P8 the general finds it exaggerated
sh(8, 0, (t, u, lt) => { camPath([0, 650, 1.3], [0, 640, 1.55], u); lineup(t, { duck: 1, gp: (t) => pose('proud', t), ge: 'smug' }); popText('“EXAGERADOS”', 380, lt, 0.1, '#fff', 100); });
// P9 laughing: "why are you dodging?"
sh(9, 0, (t, u, lt) => { camPath([150, 700, 1.0], [80, 700, 1.15], u); lineup(t, { duck: 1, gp: (t) => pose('point', t, { armR: -1.0, elbR: 0.3 }), ge: 'laugh', talk: true, gx: 120, gflip: true }); popText('“¿POR QUÉ SE AGACHAN?”', 380, lt, 0.05, '#fff', 74); });
// P10 elephant gag
sh(10, 0, (t, u, lt) => { camPath([0, 760, 1.0], [0, 740, 0.9], u); lineup(t, { duck: 1, gp: (t) => pose('shock', t), ge: 'laugh', talk: true }); elephantGag(t, lt, back(seg(lt, 0.05, 0.4)));
  popText('NI A UN ELEFANTE', 1560, lt, 0.3, '#ffd23f', 96); }, 1);
// P11 the soldiers stand up, embarrassed
sh(11, 0, (t, u, lt) => { camPath([0, 720, 0.95], [0, 720, 1.0], u); lineup(t, { duck: 1 - ease(seg(lt, dur(11) * 0.35, dur(11) * 0.75)), se: () => 'worried', ge: 'smile', gp: (t) => pose('proud', t) }); popText('…UN POCO AVERGONZADOS', 380, lt, dur(11) * 0.4, '#fff', 70); });
// P12 re-hook
sh(12, 0, (t, u, lt) => { camPath([0, 600, 1.4], [0, 600, 1.9], u); lineup(t, { sky: { top: '#4a4a6a', bot: '#a08a8a' }, ge: 'neutral' }); tint('60,10,30', 0.3); shakeAt(t, st(12) + 0.1, 26); popText('PERO ESO NO FUE LO PEOR', 400, lt, 0.05, '#ff4a5a', 72); }, 1);
// P13 another whistle: glint + flash in the treeline, streak
sh(13, 0, (t, u, lt) => { camPath([180, 445, 2.4], [190, 445, 2.9], u); treeline(t, seg(lt, 0, 0.3), seg(lt, dur(13) * 0.55, dur(13) * 0.55 + 0.8)); popText('OTRO SILBIDO…', 380, lt, 0.1, '#fff', 100); }, 1);
// P14 cut-away: McMahon reacts, the kepi falls to the grass (body never shown)
sh(14, 0, (t, u, lt) => { camPath([0, 720, 1.0], [0, 720, 1.1], u); field(t, { top: '#7a8494', bot: '#c8bca8' }); L(1, () => { earthwork(-2000, 2000, 1080); jn(MCM, 120, 1000, 500, mixPose(pose('stand', t), pose('crouch', t, { armL: 1.4, armR: -1.4 }), ease(seg(lt, 0.2, 0.7))), 'shock', t, { flip: true }); jn(SOL[3], -320, 1000, 460, pose('shock', t), 'shock', t); jn(SOL[4], 400, 1000, 460, pose('shock', t), 'scared', t, { flip: true }); });
  nameCard('MARTIN McMAHON · SU OFICIAL', seg(lt, 0.3, 0.6), 1580); shakeAt(t, st(14) + 0.1, 30); }, 1);
sh(14, 0.55, (t, u, lt) => { camPath([0, 960, 1.6], [0, 980, 1.9], u); field(t, { top: '#6a7484', bot: '#b8ac98' }); const k = easeIn(seg(lt, 0, 0.5)); L(1, () => { kepiDrop(-40, lerp(500, 1000, k), 1.5, k, k * 2.2); if (k >= 1) puff(-40, 1010, 1.3, seg(lt, 0.5, 1.3)); }); tint('10,10,30', 0.25 * seg(lt, 0.5, 1.2)); });
// P15 one bullet, ~1 km: dust settles on the hat, slow push
sh(15, 0, (t, u, lt) => { camPath([0, 960, 1.4], [0, 980, 1.8], u); field(t, { top: '#5a6070', bot: '#9a9aa4' }); L(1, () => kepiDrop(-40, 1000, 1.5, 1, 2.2)); tint('10,10,30', 0.3); popText('UNA SOLA BALA', 380, lt, 0.05, '#fff', 100); if (u > 0.45) popText('NUNCA DESPERTÓ', 1560, lt, dur(15) * 0.45, '#cfd8ff', 90); });
// P16 flag at half-mast, soldiers bow
sh(16, 0, (t, u, lt) => { camPath([0, 640, 0.8], [0, 660, 0.9], u); field(t, { top: '#5a6474', bot: '#a8aeb8' }); L(1, () => { flag(0, 1000, 1.3, t, { half: true }); for (let i = 0; i < 6; i++) jn(SOL[i], -1000 + i * 400 + (i > 2 ? 400 : 0), 1060, 480, pose('stand', t + i, { tilt: 0.15 }), 'sad', t, { flip: i > 2 }); });
  popText('DE LOS DE MÁS ALTO RANGO', 380, lt, 0.1, '#fff', 74); });
// P17 Grant in his tent: "Is he really dead?"
sh(17, 0, (t, u, lt) => { camPath([0, 700, 0.95], [60, 700, 1.15], u); tent(t); handheld(t, 3); L(1, () => { desk(-150, 1000, 800); lantern(-400, 960, 1, t); jn(GRANT, -150, 1000, 560, pose(u < 0.5 ? 'think' : 'shock', t), u < 0.5 ? 'neutral' : 'shock', t); jn(MCM, 420, 1000, 540, pose('stand', t, { tilt: 0.12 }), 'sad', t, { flip: true, talk: u < 0.45 }); });
  nameCard('GENERAL GRANT', seg(lt, 0.2, 0.5), 1580); if (u > 0.4) popText('“¿DE VERDAD ESTÁ MUERTO?”', 380, lt, dur(17) * 0.4, '#ffd23f', 66); });
// P18 the irony goes to the history books
sh(18, 0, (t, u, lt) => { camPath([0, 700, 1.0], [0, 700, 1.15], u); tent(t); L(1, () => { desk(0, 1000, 1000); lantern(380, 960, 1, t); }); screen(() => book(W / 2, 900, 0.95 + u * 0.08, -0.04, ['“NI A UN', 'ELEFANTE…”', '— SEDGWICK, 1864'], { title: 'FRASES IRÓNICAS' }));
  popText('LAS MÁS IRÓNICAS', 380, lt, 0.1, '#ffd23f', 96); });
// P19 question: duck or trust the general (split)
sh(PH.length - 1, 0, (t, u, lt) => { g.save(); g.beginPath(); g.rect(0, 0, W, H / 2); g.clip(); camTo(0, 1060, 0.85); field(t); L(1, () => { for (let i = 0; i < 3; i++) jn(SOL[i], -450 + i * 450, 1000, 480, CROUCH(t, i), 'scared', t, { flip: i > 1 }); }); g.restore();
  g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); K.cam.y -= 0; g.restore();
  screen(() => { g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); g.fillStyle = '#c8d2dc'; g.fillRect(0, H / 2, W, H / 2); g.translate(W / 2 - 30, H * 0.97); person(0, 0, 720, SED, pose('proud', t), { expr: 'smug' }, t); g.restore();
    line([[0, H / 2], [W, H / 2]], 12); txt('¿TE AGACHAS…', W / 2, 330, 96, '#fff', 16); txt('O LE CREES?', W / 2, H / 2 + 130, 96, '#ffd23f', 16); }); tag(seg(lt, 0.3, 0.6)); });

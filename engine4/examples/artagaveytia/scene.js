// Ramón Artagaveytia — vapor América (1871) y Titanic (1912) (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const RAM = { skin: '#eab98e', hair: '#2b1d14', hairStyle: 'side', hat: 'bowler', hatColor: '#2a2420', jacket: '#3d4a5e', shirt: '#f4f1e8', tie: '#7a2b2b', pants: '#2e3440', shoes: '#1b1b1b', mustache: true, seed: 1 };
const RAMV = { skin: '#eab98e', hair: '#c9c9c9', hairStyle: 'side', hat: 'top', hatColor: '#1e1e24', jacket: '#26262e', shirt: '#fff', tie: '#5a5a66', pants: '#26262e', shoes: '#111', mustache: true, beard: true, coat: '#2f2f38', seed: 1 };
const PRIMO = { skin: '#f2c9a0', hair: '#7a5a3a', hairStyle: 'side', hat: 'bowler', jacket: '#4a3c30', shirt: '#fff', tie: '#222', pants: '#2a2a30', shoes: '#111', mustache: true, seed: 7 };
const PAX = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#b97f58', '#e8b98f'][i], hair: ['#2b1d14', '#5a3b22', '#141414', '#7a5a3a', '#999', '#3a2a1a'][i],
  hairStyle: ['side', 'bun', 'bald', 'curly', 'side', 'bun'][i], hat: [null, null, 'cap', 'bowler', null, null][i], dress: i % 2 === 1, coat: ['#5a4636', '#8a3a4a', '#2f3b2f', '#45405a', '#3a4250', '#6a5a2a'][i], jacket: ['#5a4636', '#8a3a4a', '#2f3b2f', '#45405a', '#3a4250', '#6a5a2a'][i], shirt: '#eee', pants: '#2a2a30', shoes: '#1b1b1b', seed: 30 + i }));
const CREW = [0, 1, 2].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62'][i], hair: '#2b1d14', hairStyle: 'side', hat: 'cap', hatColor: '#1f2a44', jacket: '#1f2a44', shirt: '#fff', pants: '#1f2a44', shoes: '#111', beard: i === 1, seed: 50 + i }));
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #69', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function label(s1, lt, y = 330, col = '#fff', size = 84) { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(s1, W / 2, y, size, col, 14); g.globalAlpha = 1; }); }
function stars(t, n = 60) { screen(() => { for (let i = 0; i < n; i++) { g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); circ(R(i) * W, R(i + 7) * H * 0.45, 2 + R(i + 3) * 3); g.fillStyle = '#fff'; g.fill(); } g.globalAlpha = 1; }); }
function sea(y, t, col = '#2f7fb0', amp = 16, sp = 2.2, foam = 'rgba(255,255,255,0.45)') { g.fillStyle = col; g.beginPath(); g.moveTo(-5000, 6000); for (let x = -5000; x <= 5000; x += 60) g.lineTo(x, y + Math.sin(x * 0.006 + t * sp) * amp + Math.sin(x * 0.013 - t * sp * 0.8) * amp * 0.5); g.lineTo(5000, 6000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke();
  g.strokeStyle = foam; g.lineWidth = 6; for (let i = 0; i < 34; i++) { const xx = ((R(i) * 8000 + t * 60) % 8000) - 4000, yy = y + 60 + R(i + 4) * 1400; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 80 + R(i + 1) * 60, yy); g.stroke(); } }
function flames(x, y, s, t, n = 7) { g.save(); g.translate(x, y); g.scale(s, s); for (let i = 0; i < n; i++) { const fx2 = (i - (n - 1) / 2) * 46, h = 150 + 70 * Math.sin(t * 9 + i * 1.7) + R(i) * 60;
  g.beginPath(); g.moveTo(fx2 - 40, 0); g.quadraticCurveTo(fx2 - 46, -h * 0.5, fx2 + Math.sin(t * 7 + i) * 18, -h); g.quadraticCurveTo(fx2 + 46, -h * 0.5, fx2 + 40, 0); g.closePath(); ol('#ff8a1e', 5);
  g.beginPath(); g.moveTo(fx2 - 20, 0); g.quadraticCurveTo(fx2 - 22, -h * 0.3, fx2 + Math.sin(t * 7 + i) * 10, -h * 0.6); g.quadraticCurveTo(fx2 + 22, -h * 0.3, fx2 + 20, 0); g.closePath(); ol('#ffe066', 0); } g.restore(); }
function bigSmoke(x, y, t, s = 1, col = '#5a5560') { for (let k = 0; k < 7; k++) { const ph = ((t * 0.3 + k / 7) % 1 + 1) % 1; g.globalAlpha = 0.85 * (1 - ph); circ(x + Math.sin(ph * 5 + k) * 40 * s + ph * 160 * s, y - ph * 520 * s, (30 + ph * 90) * s); ol(col, 4); } g.globalAlpha = 1; }
// paddle steamer (1870s), side view; origin = waterline centre
function steamer(x, y, s, t, o = {}) { g.save(); g.translate(x, y + Math.sin(t * 2) * 6 * s); g.rotate((o.tilt || 0) + Math.sin(t * 1.5) * 0.015); g.scale(s, s);
  for (const sx of [-1, 1]) { const px = sx * 250; g.save(); g.translate(px, -120); g.rotate(t * (o.race ? 6 : 2)); for (let k = 0; k < 8; k++) { g.rotate(Math.PI / 4); line([[0, 0], [0, 120]], 8, '#6a4022'); } g.restore(); }
  poly([[-560, -150], [560, -150], [500, 10], [-480, 10]]); ol(o.hull || '#2f2f38', 7); rr(-560, -170, 1120, 24, 4); ol('#d8c8a0', 5);
  rr(-380, -300, 760, 130, 8); ol('#f1e6cc', 6); for (let i = 0; i < 9; i++) { rr(-350 + i * 80, -270, 40, 50, 12); ol(o.fire ? '#ffb347' : '#ffe6a3', 4); }
  for (const sx of [-1, 1]) { rr(sx * 250 - 140, -250, 280, 150, 120); ol('#c0392b', 6); }
  for (const cx of [-90, 110]) { rr(cx - 34, -560, 68, 260, 6); ol('#2a2a30', 6); rr(cx - 40, -560, 80, 30, 4); ol('#c0392b', 5); if (!o.nosmoke) bigSmoke(cx, -600, t + cx, 0.9, o.fire ? '#3a3540' : '#8a8590'); }
  line([[-480, -300], [-480, -560]], 7, '#5b4230'); line([[470, -300], [470, -520]], 7, '#5b4230');
  if (o.name) txt(o.name, 0, -80, 64, '#f1e6cc', 0);
  if (o.fire) { flames(-200, -300, 1.4, t); flames(150, -300, 1.7, t + 1); flames(0, -150, 1.0, t + 2, 9); }
  g.restore(); }
// four-funnel liner of 1912 (generic, own drawing); origin = waterline centre
function liner(x, y, s, t, o = {}) { g.save(); g.translate(x, y + Math.sin(t * 1.2) * 3 * s); g.rotate(o.tilt || 0); g.scale(s, s);
  poly([[-1300, -360], [1240, -360], [1320, -400], [1180, 20], [-1240, 20], [-1320, -340]]); ol('#1d1d24', 8); poly([[-1240, 20], [1180, 20], [1200, -40], [-1260, -40]]); ol('#8a2a24', 0);
  rr(-1300, -380, 2600, 26, 4); ol('#f4f1ea', 5); for (let i = 0; i < 40; i++) { circ(-1180 + i * 60, -300, 10); ol(o.night ? '#ffe28a' : '#cfd8de', 3); }
  rr(-1000, -560, 1900, 180, 6); ol('#f4f1ea', 7); for (let i = 0; i < 30; i++) { rr(-960 + i * 62, -520, 34, 40, 6); ol(o.night ? '#ffd56a' : '#9fc0d8', 3); }
  rr(-800, -640, 1500, 80, 6); ol('#f4f1ea', 6); for (let i = 0; i < 8; i++) { ell(-760 + i * 190, -600, 50, 22); ol('#f4f1ea', 4); }
  for (let k = 0; k < 4; k++) { const fx2 = -560 + k * 380; poly([[fx2 - 70, -640], [fx2 + 70, -640], [fx2 + 90, -1060], [fx2 - 50, -1060]]); ol('#d98a2a', 7); rr(fx2 - 52, -1100, 144, 60, 4); ol('#1d1d24', 6); if (k < 3 && !o.nosmoke) smoke(fx2 + 20, -1120, t + k, 2.2); }
  line([[-1200, -380], [-1240, -1300]], 10, '#5b4230'); line([[1100, -380], [1140, -1250]], 10, '#5b4230'); line([[-1240, -1300], [1140, -1250]], 3, '#5b4230');
  g.restore(); }
function iceberg(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-420, 30], [-300, -260], [-160, -330], [-60, -620], [80, -420], [200, -500], [380, -200], [460, 30]]); ol('#e8f6ff', 8);
  poly([[-60, -620], [80, -420], [40, -100], [-120, -200]]); ol('#bfe2f4', 0); poly([[200, -500], [380, -200], [260, -120]]); ol('#bfe2f4', 0);
  poly([[-480, 30], [520, 30], [380, 320], [-300, 300]]); g.fillStyle = 'rgba(190,226,244,0.35)'; g.fill(); g.restore(); }
function swimmer(x, y, s, t, d, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  for (const side of [-1, 1]) { const a = t * 4.2 + (side > 0 ? Math.PI : 0), hx = side * 60 + Math.cos(a) * 70 * side, hy = 10 - Math.sin(a) * 90; if (hy < 15) { line([[side * 34, 18], [hx, hy]], 22, OUT); line([[side * 34, 18], [hx, hy]], 13, d.skin); } }
  circ(0, -30, 56); ol(d.skin, 7); g.save(); circ(0, -30, 56); g.clip(); ell(-6, -82, 66, 34); ol(d.hair, 0); g.restore(); circ(0, -30, 56); ol(null, 7);
  circ(-18, -30, 7); ol(OUT, 0); circ(18, -30, 7); ol(OUT, 0); line([[-22, -2], [22, -2]], 9, d.hair); ell(0, 14, 10, 13); ol('#5a1e1e', 4);
  g.restore(); g.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + t; circ(x + Math.cos(a) * 80 * s, y + 10 * s + Math.sin(a) * 14 * s, (10 + 6 * Math.sin(t * 8 + i)) * s); g.fill(); } }
function nightSea(t, o = {}) { sky(o.top || '#0e1530', o.bot || '#2a2f55'); stars(t); L(0.05, () => { circ(-300, -700, 70); ol('#f4f0d8', 0); }); L(0.3, () => sea(-80, t, '#162a4a', 10, 1.5, 'rgba(180,200,255,0.25)')); }
function harbor(t, o = {}) { sky(o.night ? '#1a2244' : '#8fc4e8', o.night ? '#4a4070' : '#f6e6c4'); if (o.night) stars(t); else { L(0.1, () => clouds(t, -900, 4)); L(0.15, () => birds(t, -1200, -500, 4, 0.8, 60)); }
  L(0.35, () => { for (let i = 0; i < 9; i++) building(-1900 + i * 420, -60, 380, 260 + R(i) * 200, { col: ['#e9dcc3', '#d8c4a8', '#e7d3b8', '#cbb79c'][i % 4], roof: '#8a5a44', lit: !!o.night, chim: true }); });
  L(0.6, () => sea(-40, t, o.night ? '#1e3358' : '#3a8cc0', 8, 1.4)); }
function dock(y, col = '#8a6a4a') { rr(-3000, y, 6000, 60, 4); ol(col, 6); for (let i = 0; i < 40; i++) line([[-3000 + i * 160, y + 60], [-3000 + i * 160, y + 260]], 18, '#5b4230'); g.fillStyle = '#6a5038'; g.fillRect(-3000, y + 60, 6000, 2000); line([[-3000, y + 60], [3000, y + 60]], 6); }
function crate(x, y, s, col = '#b07a46') { rr(x - 60 * s, y - 120 * s, 120 * s, 120 * s, 4); ol(col, 5); line([[x - 60 * s, y - 120 * s], [x + 60 * s, y]], 4); }
function deckSet(t, o = {}) { if (o.night) { sky('#0e1530', '#2a2f55'); stars(t); } else { sky('#7fc0e6', '#eef4f6'); L(0.1, () => clouds(t, -900, 4)); }
  L(0.3, () => sea(200, t, o.night ? '#162a4a' : '#3a8cc0', 10, 1.2)); if (o.berg) L(0.4, () => iceberg(o.bergX ?? 700, 230, 0.8, t));
  L(1, () => { g.fillStyle = '#c8a878'; g.fillRect(-4000, 640, 8000, 4000); line([[-4000, 640], [4000, 640]], 6); for (let i = 0; i < 40; i++) line([[-4000 + i * 200, 640], [-4000 + i * 200 + 300, 2000]], 3, '#a88a5e');
    line([[-4000, 420], [4000, 420]], 12, '#f4f1ea'); line([[-4000, 520], [4000, 520]], 8, '#f4f1ea'); for (let i = 0; i < 50; i++) line([[-4000 + i * 160, 420], [-4000 + i * 160, 640]], 8, '#f4f1ea');
    if (o.buoy) { circ(-420, 330, 80); ol('#e8582c', 8); circ(-420, 330, 40); ol(o.night ? '#0e1530' : '#7fc0e6', 6); } }); }
function newsCounter(t, lt) { screen(() => { const a = Math.round(lerp(164, 65, ease(seg(lt, 0.6, 1.8)))); g.fillStyle = 'rgba(10,12,30,0.55)'; g.fillRect(0, 0, W, H);
  txt('PASAJEROS', W / 2, 560, 80, '#fff', 12); txt(String(a), W / 2, 820, 300, a > 65 ? '#fff' : '#ffd23f', 20); if (lt > 1.9) { const k = back(seg(lt, 1.9, 2.2)); g.save(); g.translate(W / 2, 1100); g.scale(k, k); txt('SOBREVIVIERON', 0, 0, 80, '#ffd23f', 12); g.restore(); } }); }
function stampTxt(x, y, s1, k, rot = -0.2, col = '#c0392b') { if (k <= 0) return; const sc = lerp(2.4, 1, easeOut(k)); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = clamp(k * 2); rr(-380, -70, 760, 140, 12); g.strokeStyle = col; g.lineWidth = 12; g.stroke(); txt(s1, 0, 0, 72, col, 0); g.restore(); g.globalAlpha = 1; }
function cabin(t) { g.fillStyle = '#6a4a32'; g.fillRect(0, 0, W, H); L(1, () => { g.fillStyle = '#7a5a3e'; g.fillRect(-3000, -3000, 6000, 3600); for (let i = 0; i < 30; i++) line([[-3000 + i * 200, -3000], [-3000 + i * 200, 600]], 4, '#6a4a32');
  circ(300, -300, 170); ol('#c9a24a', 14); g.save(); circ(300, -300, 160); g.clip(); g.fillStyle = '#7fb8e0'; g.fillRect(100, -500, 400, 400); sea(-300, t, '#2f7fb0', 12, 1.6); g.restore(); circ(300, -300, 160); ol(null, 8);
  g.fillStyle = '#4a3020'; g.fillRect(-3000, 600, 6000, 3000); line([[-3000, 600], [3000, 600]], 6); lamp(-520, 400, 0.9, 1); }); }
function letter(k, t) { screen(() => { g.save(); g.translate(W / 2, 600); g.rotate(-0.06); g.scale(k, k); rr(-330, -220, 660, 440, 8); ol('#f6f1e3', 6); txt('Querido Adolfo:', -280, -150, 44, '#2a3a6a', 0, 'left');
  for (let i = 0; i < 5; i++) { const w = 520 * clamp(t * 1.2 - i * 0.5); if (w > 0) { g.beginPath(); g.moveTo(-280, -80 + i * 60); for (let x = 0; x < w; x += 20) g.lineTo(-280 + x, -80 + i * 60 + Math.sin(x * 0.3 + i) * 6); g.strokeStyle = '#2a3a6a'; g.lineWidth = 4; g.stroke(); } } g.restore(); }); }
function mapShot(t, u) { g.fillStyle = '#e8dcbc'; g.fillRect(0, 0, W, H); screen(() => { g.fillStyle = '#9cc8e0'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#d8c89a'; g.strokeStyle = OUT; g.lineWidth = 6; g.beginPath(); g.moveTo(640, 300); g.lineTo(1080, 260); g.lineTo(1080, 980); g.lineTo(820, 1000); g.lineTo(700, 820); g.lineTo(760, 640); g.lineTo(640, 560); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(0, 360); g.lineTo(280, 420); g.lineTo(300, 760); g.lineTo(180, 980); g.lineTo(0, 1040); g.closePath(); g.fill(); g.stroke();
  const pts = [[880, 520], [720, 640], [460, 760], [250, 720]], k = ease(seg(u, 0.1, 0.85)), n = k * 3, i = Math.min(2, Math.floor(n)), f = n - i;
  g.setLineDash([22, 18]); g.strokeStyle = '#c0392b'; g.lineWidth = 10; g.beginPath(); g.moveTo(...pts[0]); for (let j = 1; j <= i; j++) g.lineTo(...pts[j]); const px = lerp(pts[i][0], pts[i + 1][0], f), py = lerp(pts[i][1], pts[i + 1][1], f); g.lineTo(px, py); g.stroke(); g.setLineDash([]);
  circ(880, 520, 18); ol('#c0392b', 5); txt('BERLÍN', 900, 470, 44, OUT, 0); circ(720, 640, 16); ol('#c0392b', 5); txt('CHERBURGO', 740, 700, 40, OUT, 0); circ(250, 720, 18); ol('#c0392b', 5); txt('NUEVA YORK', 230, 660, 44, OUT, 0);
  g.save(); g.translate(px, py); g.scale(0.09, 0.09); liner(0, 0, 1, t, { nosmoke: true }); g.restore(); txt('OCÉANO ATLÁNTICO', 470, 1180, 54, '#2a5a7a', 0); }); }
// ---------- shot table ----------
// P0 hook: top = burning paddle steamer, bottom = liner heading into an iceberg
sh(0, 0, (t, u, lt) => { camTo(0, 0, 1); screen(() => {
  g.save(); g.beginPath(); g.rect(0, 0, W, H / 2); g.clip(); g.translate(0, -H / 4); K.cam = { x: 0, y: -100, z: 0.62 + u * 0.08, rot: 0 }; nightSea(t, { top: '#2a0f1a', bot: '#7a2a1a' }); L(1, () => { sea(260, t, '#1e2a4a', 12); steamer(0, 300, 1, t, { fire: true }); }); g.restore();
  g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); g.translate(0, H / 4); K.cam = { x: 0, y: -260, z: 0.34, rot: 0 }; nightSea(t); L(1, () => { iceberg(1200, 300, 1.4, t); liner(-600 + u * 700, 300, 1, t, { night: true }); sea(330, t, '#162a4a', 10); }); g.restore(); });
  K.cam = { x: 0, y: 0, z: 1, rot: 0 }; screen(() => { line([[0, H / 2], [W, H / 2]], 14, '#fff'); const k1 = back(seg(lt, 0, 0.2)), k2 = back(seg(lt, 0.9, 1.1));
    g.save(); g.translate(W / 2, 760); g.scale(k1, k1); txt('1871', 0, 0, 120, '#ffd23f', 16); g.restore(); if (k2 > 0) { g.save(); g.translate(W / 2, 1720); g.scale(k2, k2); txt('1912', 0, 0, 120, '#9fd3ef', 16); g.restore(); } });
  shakeAt(t, 0.02, 26); shakeAt(t, 1.0, 18); tag(); });
// P1 the same man smiling on a liner deck, iceberg far behind
sh(1, 0, (t, u, lt) => { camPath([0, 300, 0.75], [60, 380, 1.05], u); deckSet(t, { night: true, berg: true, bergX: 800 - u * 300 }); L(1, () => person(-60, 1000, 640, RAMV, pose('proud', t), { expr: 'smile', look: 0.4 }, t)); popText('¿BROMA CRUEL?', 420, lt, 0.5, '#ffd23f', 90); tag(seg(lt, 0, 0.3)); });
// P2 Montevideo port: young Ramón with his ledger among crates
sh(2, 0, (t, u, lt) => { camPath([-200, 250, 0.8], [100, 280, 0.95], u); harbor(t); L(0.6, () => steamer(900, 40, 0.35, t, { nosmoke: false }));
  L(1, () => { dock(560); crate(-560, 560, 1); crate(-440, 560, 0.8, '#a06a3a'); crate(520, 560, 1.1); const x = lerp(-300, 220, ease(u)); person(x, 1020, 600, RAM, u < 0.85 ? pose('walk', t, { armL: 0.9, elbL: -1.5 }) : pose('proud', t), { expr: 'smile', look: 0.3 }, t, false);
    if (u < 0.85) { rr(x - 40, 690, 70, 90, 6); ol('#6a2a24', 5); } crowdRow(t, -900, 760, 3, 380, 300, { cast: PAX, expr: () => 'neutral', look: 0 }); }); label('MONTEVIDEO', lt); });
// P3 Christmas Eve 1871: he boards the steamer AMÉRICA at night
sh(3, 0, (t, u, lt) => { camPath([-200, 200, 0.75], [-260, 260, 0.9], u); harbor(t, { night: true }); L(1, () => { steamer(200, 420, 1, t, { name: 'AMÉRICA' }); dock(560);
  line([[-520, 560], [-260, 300]], 18, '#8a6a4a'); const k = ease(seg(u, 0.1, 0.9)); person(lerp(-700, -300, k), lerp(560, 330, k), 380, RAM, pose('walk', t), { expr: 'smile', look: 0.5 }, t);
  for (let i = 0; i < 6; i++) { circ(-900 + i * 360, -200 + Math.sin(i) * 40, 10); ol(['#e74c3c', '#2ecc71', '#f1c40f'][i % 3], 3); } }); label('24 DIC 1871', lt, 330, '#ffd23f'); });
// P4 the race: two steamers side by side, boilers at max
sh(4, 0, (t, u, lt) => { camPath([0, 0, 0.42], [300, 0, 0.42], u); handheld(t, 8); nightSea(t); L(0.6, () => steamer(-300 + lt * 260, 200, 0.7, t, { race: true, hull: '#4a3a2a' }));
  L(1, () => { steamer(-200 + lt * 330, 520, 1, t, { race: true, name: 'AMÉRICA' }); sea(560, t, '#162a4a', 14, 3); }); screen(() => { speedLines(t, 'h', 0.6);
    g.save(); g.translate(860, 1520); circ(0, 0, 150); ol('#f4f1ea', 10); g.beginPath(); g.arc(0, 0, 130, Math.PI * 1.65, Math.PI * 2); g.strokeStyle = '#c0392b'; g.lineWidth = 26; g.stroke(); g.rotate(lerp(-2.2, 1.3 + Math.sin(t * 30) * 0.06, ease(seg(u, 0, 0.6)))); line([[0, 0], [0, -120]], 10, OUT); g.restore(); circ(860, 1520, 16); ol(OUT, 0); txt('PRESIÓN', 860, 1720, 50, '#fff', 10); }); label('CARRERA', lt, 330, '#ffd23f'); });
// P5 fire on board: flames, passengers panicking
sh(5, 0, (t, u, lt) => { camPath([0, -60, 0.52], [0, -120, 0.68], u); handheld(t, 10); nightSea(t, { top: '#2a0f1a', bot: '#8a3a1a' }); L(1, () => { steamer(0, 420, 1, t, { fire: seg(u, 0.05, 0.2) > 0 });
  for (let i = 0; i < 4; i++) person(-330 + i * 210, 250, 170, PAX[i], pose('shock', t + i * 0.3), { expr: 'scared' }, t, i % 2 === 1); sea(470, t, '#1e2a4a', 14); });
  screen(() => { g.globalAlpha = 0.25 + 0.1 * Math.sin(t * 20); g.fillStyle = '#ff7a1e'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); shakeAt(t, st(5) + 0.15, 30); popText('¡FUEGO!', 380, lt, 0.2, '#ff8a1e', 130); });
// P6 Ramón jumps into the dark water and swims
sh(6, 0, (t, u, lt) => { const k = seg(u, 0.05, 0.45); camPath([-60, 0, 0.95], [200, 300, 1.25], u); nightSea(t, { top: '#2a0f1a', bot: '#6a2a1a' }); L(0.5, () => steamer(-450, 60, 0.6, t, { fire: true }));
  L(1, () => { sea(420, t, '#162a4a', 14); if (u < 0.45) { const x = lerp(-200, 120, k), y = lerp(0, 440, easeIn(k)) - Math.sin(k * Math.PI) * 160; person(x, y, 560, RAM, pose('leap', t), { expr: 'scared' }, t); }
    else { puff(120, 430, 1.2, seg(u, 0.45, 0.75), '#dfe8f4'); swimmer(lerp(120, 380, seg(u, 0.5, 1)), 440, 1.4, t, RAM); } }); if (u > 0.44 && u < 0.5) shakeAt(t, t, 20); });
// P7 counter 164 -> 65
sh(7, 0, (t, u, lt) => { camPath([0, 100, 0.6], [0, 140, 0.7], u); nightSea(t); L(1, () => { sea(300, t, '#162a4a', 12); for (let i = 0; i < 5; i++) { circ(-700 + i * 350 + Math.sin(t + i) * 20, 420 + (i % 2) * 120, 50); ol('#e8582c', 7); circ(-700 + i * 350 + Math.sin(t + i) * 20, 420 + (i % 2) * 120, 24); ol('#162a4a', 5); } }); newsCounter(t, lt); });
// P8 dawn, he made it to shore, wrapped in a blanket, smoke on the horizon
sh(8, 0, (t, u, lt) => { camPath([0, 200, 0.75], [-60, 160, 1.0], u); sky('#e8a07a', '#f8e2c0'); L(0.1, () => { circ(0, -350, 140); ol('#ffd890', 0); }); L(0.3, () => { sea(-100, t, '#5a7a9a', 8, 1); bigSmoke(380, -120, t, 1.4, '#6a6470'); });
  L(1, () => { g.fillStyle = '#d8c090'; g.beginPath(); g.moveTo(-4000, 560); for (let x = -4000; x <= 4000; x += 100) g.lineTo(x, 540 + Math.sin(x * 0.01) * 14); g.lineTo(4000, 4000); g.lineTo(-4000, 4000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke();
    person(-80, 1080, 620, { ...RAM, hat: null }, pose('wrap', t, { tilt: 0.05 }), { expr: 'scared', wrap: true, look: 0.6 }, t); person(300, 1060, 560, PAX[1], pose('cover', t), { expr: 'sad' }, t, true); }); });
// P9 41 years pass: years counter, hair goes grey
sh(9, 0, (t, u, lt) => { camTo(0, 0, 1); g.fillStyle = '#2a2a3a'; g.fillRect(0, 0, W, H); const k = ease(seg(u, 0.05, 0.85)); L(1, () => { const d = k < 0.5 ? RAM : RAMV; person(0, 780, 1000, { ...d, hat: null }, pose('stand', t), { expr: 'neutral' }, t); });
  screen(() => { txt(String(Math.round(lerp(1871, 1912, k))), W / 2, 420, 180, '#ffd23f', 18); g.save(); g.translate(W / 2, 1500); circ(0, 0, 160); ol('#f4f1ea', 10); g.rotate(t * 12); line([[0, 0], [0, -120]], 10); g.rotate(-t * 11); line([[0, 0], [0, -80]], 12); g.restore(); txt('+41 AÑOS', W / 2, 1760, 80, '#fff', 12); }); });
// P10 Berlin 1912: he hugs/greets his cousin in a city street
sh(10, 0, (t, u, lt) => { camPath([0, 280, 0.8], [0, 300, 0.95], u); sky('#a8c4dc', '#ece6da'); L(0.1, () => clouds(t, -900, 4)); L(0.4, () => { for (let i = 0; i < 6; i++) building(-1600 + i * 560, 520, 520, 700 + R(i + 9) * 300, { col: ['#d8d0c0', '#c8bca8', '#e0d6c4'][i % 3], roof: '#4a5a6a', door: i % 2 === 0 }); });
  L(1, () => { ground(560, '#b8b0a0', '#a8a090'); lamp(-620, 560, 1.2); lamp(620, 560, 1.2); const k = ease(seg(u, 0, 0.5)); person(lerp(-600, -180, k), 1080, 600, RAMV, k < 1 ? pose('walk', t) : pose('plead', t), { expr: 'happy', look: 0.4 }, t);
    person(200, 1080, 600, PRIMO, k < 1 ? pose('stand', t) : pose('plead', t), { expr: 'happy', look: -0.4 }, t, true); }); label('BERLÍN, 1912', lt); });
// P11 map: Berlin -> Cherbourg -> New York
sh(11, 0, (t, u, lt) => { camTo(0, 0, 1); mapShot(t, u); });
// P12 "y aquí todo salió mal": ominous push into the liner bow at dusk, red flash
sh(12, 0, (t, u, lt) => { camPath([0, -200, 0.32], [700, -300, 0.62], u, easeIn); sky('#3a1a2a', '#a04a3a'); L(0.3, () => sea(200, t, '#2a2a4a', 10)); L(1, () => { liner(0, 360, 1, t); sea(380, t, '#2a2a4a', 12); });
  screen(() => { g.globalAlpha = 0.35 * seg(u, 0.5, 1); g.fillStyle = '#c0392b'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); shakeAt(t, en(12) - 0.4, 22); });
// P13 Cherbourg: he walks up the gangway, first class; INSUMERGIBLE stamp
sh(13, 0, (t, u, lt) => { camPath([-300, -60, 0.4], [-100, 20, 0.5], u); harbor(t); L(1, () => { liner(300, 420, 1, t); dock(520); line([[-900, 520], [-540, 40]], 26, '#8a6a4a'); const k = ease(seg(u, 0, 0.6));
  person(lerp(-1050, -620, k), lerp(520, 110, k), 460, RAMV, pose('walk', t, { armR: -0.3, elbR: 0 }), { expr: 'smile', look: 0.3 }, t); rr(lerp(-1050, -620, k) + 30, lerp(520, 110, k) - 170, 80, 60, 8); ol('#7a4a2a', 5); });
  screen(() => { stampTxt(W / 2, 600, 'INSUMERGIBLE', seg(u, 0.5, 0.62)); }); shakeAt(t, st(13) + dur(13) * 0.52, 16); label('CHERBURGO', lt); });
// P14 cabin: he writes a letter to his brother
sh(14, 0, (t, u, lt) => { camPath([0, 100, 0.9], [-80, 120, 1.05], u); cabin(t); L(1, () => { rr(-460, 620, 760, 40, 6); ol('#5a3a22', 6); line([[-400, 660], [-400, 900]], 16, '#5a3a22'); line([[240, 660], [240, 900]], 16, '#5a3a22');
  person(-120, 980, 620, { ...RAMV, hat: null }, pose('sit', t, { armR: -0.6 + Math.sin(t * 8) * 0.08, elbR: 1.5 }), { expr: 'smile', look: 0.3 }, t); rr(0, 600, 160, 24, 2); ol('#f6f1e3', 3); }); letter(back(seg(lt, 0.3, 0.7)), lt); });
// P15 14 April: the liner hits the iceberg
sh(15, 0, (t, u, lt) => { const k = seg(u, 0, 0.6); camPath([-200, -300, 0.3], [900, -250, 0.36], u); nightSea(t); L(1, () => { iceberg(1650, 360, 1.5, t); liner(lerp(-800, 300, easeOut(k)), 360, 1, t, { night: true }); sea(400, t, '#162a4a', 12);
  if (u > 0.6) { for (let i = 0; i < 8; i++) { const ph = seg(u, 0.6, 1); circ(1500 + R(i) * 300 - ph * 200, 200 - Math.sin(ph * 3) * 300 * R(i + 2) + ph * 500, 30 + R(i) * 30); ol('#e8f6ff', 5); } } });
  shakeAt(t, st(15) + dur(15) * 0.6, 40); popText('¡ICEBERG!', 420, lt, dur(15) * 0.6, '#9fd3ef', 120); });
// P16 the frozen Atlantic: lifeboats in the dark, frost (death never shown)
sh(16, 0, (t, u, lt) => { camPath([0, 300, 0.95], [0, 320, 1.1], u); nightSea(t, { top: '#05080f', bot: '#1a2440' }); L(1, () => { sea(300, t, '#0e1c34', 10, 1.2, 'rgba(200,230,255,0.3)');
  for (let i = 0; i < 2; i++) { const x = -260 + i * 560 + lt * 20; poly([[x - 220, 330], [x + 220, 330], [x + 170, 410], [x - 170, 410]]); ol('#e8e2d2', 6); for (let j = 0; j < 4; j++) { circ(x - 140 + j * 90, 290, 30); ol('#2a2a3a', 5); } }
  for (let i = 0; i < 6; i++) { ell(-900 + i * 360 + Math.sin(t + i) * 20, 600 + (i % 3) * 160, 60, 20); ol('#e8f6ff', 5); } }); screen(() => frost(t)); label('−2 °C', lt, 330, '#9fd3ef', 110); });
// P17 recovery ship; close-up of pocket watch, gold coins and tag Nº 22 (no body shown)
sh(17, 0, (t, u, lt) => { if (u < 0.4) { camPath([0, 0, 0.4], [100, 0, 0.45], u); sky('#8a9aa8', '#d8dde0'); L(0.1, () => clouds(t, -900, 4, 1)); L(1, () => { sea(300, t, '#4a6a84', 14); steamer(0, 300, 1, t, { hull: '#1f2a44', name: 'RESCATE' });
    for (let i = 0; i < 3; i++) person(-300 + i * 200, 10, 150, CREW[i], pose('crank', t + i * 0.3), { expr: 'sad' }, t); }); }
  else { camTo(0, 0, 1); g.fillStyle = '#5a4a3a'; g.fillRect(0, 0, W, H); const k = back(seg(u, 0.42, 0.6)); screen(() => { g.save(); g.translate(W / 2, 900); g.scale(k, k);
    rr(-420, -420, 840, 840, 20); ol('#e8e0cc', 8); circ(-80, -60, 180); ol('#d9a83a', 10); circ(-80, -60, 140); ol('#f6f1e3', 6); for (let h = 0; h < 12; h++) { const a = h / 12 * 6.28; line([[-80 + Math.cos(a) * 120, -60 + Math.sin(a) * 120], [-80 + Math.cos(a) * 132, -60 + Math.sin(a) * 132]], 5); }
    line([[-80, -60], [-80, -170]], 8); line([[-80, -60], [0, -60]], 8); line([[-80, -240], [-80, -300], [60, -380]], 8, '#d9a83a');
    for (let i = 0; i < 5; i++) { circ(180 + (i % 2) * 70, 120 + i * 50, 50); ol('#f1c40f', 6); } rr(-360, 200, 260, 140, 10); ol('#f6f1e3', 6); txt('Nº 22', -230, 270, 70, '#c0392b', 0); g.restore(); }); } });
// P18 the loop: split screen again, fire (1871) vs ice (1912)
sh(18, 0, (t, u, lt) => { camTo(0, 0, 1); screen(() => {
  g.save(); g.beginPath(); g.rect(0, 0, W, H / 2); g.clip(); g.translate(0, -H / 4); K.cam = { x: 0, y: -100, z: 0.62, rot: 0 }; nightSea(t, { top: '#2a0f1a', bot: '#7a2a1a' }); L(1, () => { sea(260, t, '#1e2a4a', 12); steamer(0, 300, 1, t, { fire: true }); }); g.restore();
  g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); g.translate(0, H / 4); K.cam = { x: 400, y: -260, z: 0.34, rot: 0 }; nightSea(t); L(1, () => { iceberg(1200, 300, 1.4, t); liner(100 + u * 200, 300, 1, t, { night: true, tilt: -0.04 * u }); sea(330, t, '#162a4a', 10); }); g.restore(); });
  K.cam = { x: 0, y: 0, z: 1, rot: 0 }; screen(() => { line([[0, H / 2], [W, H / 2]], 14, '#fff'); txt('FUEGO', W / 2, 760, 110, '#ff8a1e', 14); if (u > 0.3) txt('HIELO', W / 2, 1720, 110, '#9fd3ef', 14); }); });
// P19 question: Ramón at the rail looking at the sea, push-in
sh(19, 0, (t, u, lt) => { camPath([0, 300, 0.85], [0, 120, 1.6], u, easeIn); deckSet(t, { buoy: true }); L(1, () => person(80, 1000, 640, RAMV, pose('think', t), { expr: 'neutral', look: -0.5 }, t)); popText('¿TE SUBIRÍAS?', 420, lt, 0.4, '#ffd23f', 100); tag(seg(lt, 0, 0.3)); });

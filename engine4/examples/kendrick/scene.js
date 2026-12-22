// John Kendrick — Honolulu, Dec 1794: killed by a salute (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, crowdRow, smoke, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const KEN = { skin: '#efc39c', hair: '#d9d4ca', hairStyle: 'side', hat: 'bicorne', coat: '#1f3366', jacket: '#1f3366', shirt: '#f4efe4', tie: '#f4efe4', pants: '#e6dcc2', shoes: '#1b1b1b', seed: 1 };
const KEN0 = { ...KEN, hat: null };
const BRIT = { skin: '#f2c9a6', hair: '#6a4a2a', hairStyle: 'side', hat: 'bicorne', coat: '#2a2a3a', jacket: '#2a2a3a', shirt: '#fff', pants: '#d8d0ba', shoes: '#111', mustache: false, seed: 7 };
const CREW = [0, 1, 2, 3, 4].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#b97f58'][i], hair: ['#2b1d14', '#5a3b22', '#141414', '#7a5a3a', '#3a2a1a'][i], hairStyle: ['side', 'curly', 'bald', 'side', 'curly'][i],
  hat: ['cap', null, 'cap', null, 'cap'][i], hatColor: ['#8a2a2a', '#333', '#2a3a5a', '#333', '#5a4a2a'][i], jacket: ['#e9e2cc', '#6a4a3a', '#d8cfb4', '#3a4a5a', '#e9e2cc'][i], shirt: '#f2eee2',
  pants: ['#3a3a44', '#5a5040', '#2a2a30', '#6a6050', '#3a3a44'][i], shoes: '#1b1b1b', beard: i === 1, mustache: i === 3, seed: 40 + i }));
const GUN = { ...CREW[2], hat: 'cap', hatColor: '#7a1f1f', jacket: '#d8cfb4', seed: 60 };
const TOWN = [0, 1, 2, 3, 4, 5].map((i) => ({ skin: ['#f2c9a0', '#e0a97f', '#f5d2b3', '#e8b98f', '#c98e62', '#f2c9a0'][i], hair: ['#2b1d14', '#5a3b22', '#7a5a3a', '#999', '#141414', '#3a2a1a'][i],
  hairStyle: ['side', 'bun', 'side', 'bald', 'curly', 'bun'][i], hat: ['top', null, 'bowler', 'top', null, null][i], dress: i === 1 || i === 5, coat: ['#3a4250', '#8a3a4a', '#5a4636', '#2f3b2f', '#45405a', '#2f5a6a'][i],
  jacket: ['#3a4250', '#8a3a4a', '#5a4636', '#2f3b2f', '#45405a', '#2f5a6a'][i], shirt: '#f4efe4', pants: '#2a2a30', shoes: '#1b1b1b', seed: 70 + i }));
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #85', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function label(s1, lt, y = 330, col = '#fff', size = 84) { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(s1, W / 2, y, size, col, 14); g.globalAlpha = 1; }); }
function stars(t, n = 60) { screen(() => { for (let i = 0; i < n; i++) { g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); circ(R(i) * W, R(i + 7) * H * 0.45, 2 + R(i + 3) * 3); g.fillStyle = '#fff'; g.fill(); } g.globalAlpha = 1; }); }
function sea(y, t, col = '#2f7fb0', amp = 16, sp = 2.2, foam = 'rgba(255,255,255,0.45)') { g.fillStyle = col; g.beginPath(); g.moveTo(-5000, 6000); for (let x = -5000; x <= 5000; x += 60) g.lineTo(x, y + Math.sin(x * 0.006 + t * sp) * amp + Math.sin(x * 0.013 - t * sp * 0.8) * amp * 0.5); g.lineTo(5000, 6000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke();
  g.strokeStyle = foam; g.lineWidth = 6; for (let i = 0; i < 34; i++) { const xx = ((R(i) * 8000 + t * 60) % 8000) - 4000, yy = y + 60 + R(i + 4) * 1400; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx + 80 + R(i + 1) * 60, yy); g.stroke(); } }
function flagUS(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const wv = (xx) => Math.sin(xx * 0.03 - t * 6) * 8 * (xx / 200);
  for (let k = 0; k < 7; k++) { g.beginPath(); for (let xx = 0; xx <= 200; xx += 20) g.lineTo(xx, k * 18 + wv(xx)); for (let xx = 200; xx >= 0; xx -= 20) g.lineTo(xx, k * 18 + 18 + wv(xx)); g.closePath(); g.fillStyle = k % 2 ? '#f6f2ea' : '#c0392b'; g.fill(); }
  g.fillStyle = '#23408e'; g.fillRect(0, 0, 80, 54); g.strokeStyle = OUT; g.lineWidth = 4; g.strokeRect(0, 0, 200, 126); g.restore(); }
function flagUK(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const wv = (xx) => Math.sin(xx * 0.03 - t * 6) * 8 * (xx / 200);
  g.beginPath(); for (let xx = 0; xx <= 200; xx += 20) g.lineTo(xx, wv(xx)); for (let xx = 200; xx >= 0; xx -= 20) g.lineTo(xx, 120 + wv(xx)); g.closePath(); ol('#b8282e', 4);
  g.fillStyle = '#1f3a7a'; g.fillRect(0, 0, 84, 56); line([[0, 0], [84, 56]], 8, '#fff'); line([[84, 0], [0, 56]], 8, '#fff'); g.fillStyle = '#fff'; g.fillRect(32, 0, 20, 56); g.fillRect(0, 18, 84, 20); g.fillStyle = '#c0392b'; g.fillRect(36, 0, 12, 56); g.fillRect(0, 22, 84, 12); g.restore(); }
// tall ship, side view; origin = waterline centre; bow to the right (flip -> left)
function ship(x, y, s, t, o = {}) {
  const ph = o.ph || 0; g.save(); g.translate(x, y + Math.sin(t * 1.6 + ph) * 8 * s * (o.bob ?? 1)); g.rotate((o.roll || 0) + Math.sin(t * 1.2 + ph) * 0.02 * (o.bob ?? 1)); g.scale(o.flip ? -s : s, s);
  const hull = o.hull || '#5a3a24';
  // masts + sails behind hull top
  const masts = o.masts || [-330, 120, 480];
  masts.forEach((mx, i) => { const top = i === 1 ? -1150 : -1000; line([[mx, -180], [mx, top]], 18, '#5b4230');
    for (let r = 0; r < 3; r++) { const y0 = -260 - r * 260, wdt = 360 - r * 70; line([[mx - wdt / 2, y0 - 220], [mx + wdt / 2, y0 - 220]], 9, '#5b4230');
      if (o.furled) { line([[mx - wdt / 2 + 10, y0 - 210], [mx + wdt / 2 - 10, y0 - 210]], 20, '#e9e0c8'); }
      else { const bl = 40 + Math.sin(t * 2 + i + r) * 8; g.beginPath(); g.moveTo(mx - wdt / 2, y0 - 215); g.lineTo(mx + wdt / 2, y0 - 215); g.quadraticCurveTo(mx + wdt / 2 + bl, y0 - 100, mx + wdt / 2 - 6, y0 - 10); g.lineTo(mx - wdt / 2 + 6, y0 - 10); g.quadraticCurveTo(mx - wdt / 2 + bl, y0 - 100, mx - wdt / 2, y0 - 215); g.closePath(); ol(o.sail || '#f3ecd8', 6); } } });
  // rigging
  g.strokeStyle = 'rgba(30,25,20,0.7)'; g.lineWidth = 3; for (const mx of masts) { g.beginPath(); g.moveTo(mx, -1000); g.lineTo(mx - 260, -200); g.moveTo(mx, -1000); g.lineTo(mx + 260, -200); g.stroke(); }
  line([[660, -240], [1000, -420]], 14, '#5b4230'); if (!o.furled) { poly([[masts[2], -900], [990, -410], [masts[2] + 40, -330]]); ol(o.sail || '#f3ecd8', 6); }
  // hull
  g.beginPath(); g.moveTo(-720, -300); g.lineTo(-500, -300); g.lineTo(-480, -200); g.lineTo(620, -200); g.quadraticCurveTo(700, -205, 740, -280); g.lineTo(700, -70); g.quadraticCurveTo(580, 70, 0, 75); g.quadraticCurveTo(-560, 65, -700, -40); g.closePath(); ol(hull, 8);
  rr(-700, -160, 1380, 38, 6); ol(o.stripe || '#d9b25a', 5);
  for (let k = 0; k < 3; k++) { rr(-680 + k * 60, -280, 36, 40, 4); ol('#ffd77a', 4); }
  const guns = o.guns ?? 5; for (let i = 0; i < guns; i++) { const gx = -380 + i * 200; rr(gx - 30, -112, 60, 34, 4); ol('#1b1b1b', 4); if (!o.noguns) line([[gx + 20, -96], [gx + 80, -96]], 14, '#2b2b2b'); }
  if (o.hole) { g.save(); g.translate(o.hole, -110); poly([[-50, -30], [-10, -60], [40, -40], [55, 10], [10, 45], [-45, 30]]); ol('#141014', 6); g.restore(); }
  // flag on stern staff
  line([[-700, -300], [-760, -620]], 10, '#5b4230');
  g.save(); g.translate(-760, -620); if (o.flip) g.scale(-1, 1); if (o.flagUK) flagUK(o.flip ? 0 : -200, 0, 1, t); else if (o.flagUS !== false) flagUS(o.flip ? 0 : -200, o.halfmast ? 150 : 0, 1, t); g.restore();
  g.restore();
}
// world position of gun i of a ship (for muzzle puffs)
function gunPos(x, y, s, i, flip) { const gx = -380 + i * 200 + 90; return [x + (flip ? -gx : gx) * s, y - 96 * s]; }
function cannonBig(x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(o.flip ? -s : s, s);
  // carriage
  poly([[-260, 0], [-240, -150], [120, -150], [160, 0]]); ol('#7a5236', 8); circ(-170, 10, 70); ol('#5b3e2a', 8); circ(-170, 10, 18); ol('#3a2a1a', 4); circ(90, 10, 70); ol('#5b3e2a', 8); circ(90, 10, 18); ol('#3a2a1a', 4);
  g.save(); g.translate(-(o.recoil || 0) * 120, -190); g.rotate(-0.05); rr(-320, -60, 760, 120, 60); ol('#2b2b30', 8); rr(380, -72, 70, 144, 20); ol('#2b2b30', 8); circ(-330, 0, 44); ol('#2b2b30', 8);
  for (const bx of [-120, 140]) rr(bx, -66, 30, 132, 8); ol('#3a3a42', 5);
  if (o.xray) { g.save(); g.globalAlpha = o.xray; rr(-260, -42, 640, 84, 40); ol('#1a2a3a', 4); g.fillStyle = '#e8d4a0'; g.fillRect(-250, -30, 180, 60); circ(260, 0, 38); ol('#0b0b0d', 6); circ(248, -12, 10); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fill(); g.restore(); }
  g.restore(); g.restore(); }
function palm(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-18, 0); g.quadraticCurveTo(-10, -260, 60, -520); g.lineTo(86, -512); g.quadraticCurveTo(20, -260, 18, 0); g.closePath(); ol('#8a6a44', 6);
  for (let i = 0; i < 6; i++) { const a = -2.9 + i * 0.55 + Math.sin(t * 1.5 + i) * 0.06; g.save(); g.translate(72, -518); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(120, -50, 240, 30); g.quadraticCurveTo(120, 10, 0, 0); ol('#3f8a4a', 5); g.restore(); } g.restore(); }
function hills(y, col, seed, amp = 260, s = 1) { g.fillStyle = col; g.beginPath(); g.moveTo(-4000, y + 2000); for (let x = -4000; x <= 4000; x += 100) g.lineTo(x, y - Math.abs(Math.sin(x * 0.0012 * s + seed)) * amp - R(Math.floor(x / 100) + seed) * 20); g.lineTo(4000, y + 2000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 5; g.stroke(); }
function pine(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-10, -60, 20, 60, 2); ol('#5b3e2a', 4); for (let k = 0; k < 3; k++) { poly([[-90 + k * 18, -40 - k * 90], [90 - k * 18, -40 - k * 90], [0, -200 - k * 90]]); ol('#2f5a3a', 5); } g.restore(); }
// ----- sets -----
function honolulu(t, o = {}) { const dusk = o.dusk;
  sky(dusk ? '#f0a070' : '#8fd0ee', dusk ? '#ffe0b0' : '#f6efd6');
  L(0.05, () => { circ(-300, -700, 90); ol(dusk ? '#ffd27a' : '#fff6d8', 0); }); L(0.1, () => clouds(t, -900, 4)); L(0.15, () => birds(t, -1200, -560, 4, 0.8, 60));
  L(0.25, () => { hills(-80, '#5a9a6a', 1.3, 520, 1.2); hills(-20, '#4a8a5a', 3.1, 300, 2.0); });
  L(0.35, () => { g.fillStyle = '#efdcaa'; g.fillRect(-4000, -30, 8000, 70); for (let i = 0; i < 10; i++) palm(-2600 + i * 560 + R(i) * 200, -10, 0.55 + R(i + 2) * 0.2, t); });
  L(0.45, () => sea(40, t, dusk ? '#3a7aa0' : '#2f9ac0', 8, 1.3)); }
function bostonDock(t) { sky('#9cc6e6', '#f4e6cc'); L(0.1, () => clouds(t, -900, 5)); L(0.15, () => birds(t, -1200, -520, 5, 0.8, 70));
  L(0.3, () => { for (let i = 0; i < 9; i++) building(-1900 + i * 430, -40, 400, 260 + R(i + 3) * 220, { col: ['#b8584a', '#c9a27a', '#a8483a', '#d8c4a8'][i % 4], roof: '#4a3a3a', chim: true }); });
  L(0.5, () => sea(0, t, '#3a7fae', 8, 1.2)); }
function dock(y, col = '#8a6a4a') { rr(-3000, y, 6000, 60, 4); ol(col, 6); for (let i = 0; i < 40; i++) line([[-3000 + i * 160, y + 60], [-3000 + i * 160, y + 260]], 18, '#5b4230'); g.fillStyle = '#6a5038'; g.fillRect(-3000, y + 60, 6000, 2000); line([[-3000, y + 60], [3000, y + 60]], 6); }
function crate(x, y, s, col = '#b07a46') { rr(x - 60 * s, y - 120 * s, 120 * s, 120 * s, 4); ol(col, 5); line([[x - 60 * s, y - 120 * s], [x + 60 * s, y]], 4); }
function openSea(t) { sky('#7fc0e6', '#eef4f6'); L(0.1, () => clouds(t, -900, 5)); L(0.15, () => birds(t, -1400, -500, 4, 0.8, 90)); L(0.4, () => sea(120, t, '#2f80b8', 18, 2)); }
function storm(t, lt) { const fl = Math.max(0, Math.sin(lt * 3.1) ** 40, lt % 2.3 < 0.08 ? 1 : 0); sky(fl > 0.5 ? '#8a90b0' : '#1c2234', '#3a4258');
  L(0.1, () => { for (let i = 0; i < 6; i++) cloud(((R(i) * 3000 + t * 120) % 3000) - 1500, -900 + R(i + 2) * 300, 1.6, '#4a5068'); });
  if (fl > 0.5) L(0.15, () => line([[200, -1200], [120, -900], [220, -800], [80, -450]], 14, '#fff6a0'));
  L(0.4, () => sea(160, t, '#1e3a58', 70, 3, 'rgba(220,230,255,0.5)')); }
function rain(t, n = 70) { screen(() => { g.strokeStyle = 'rgba(200,215,255,0.55)'; g.lineWidth = 3; for (let i = 0; i < n; i++) { const x = (R(i) * W * 1.3 + t * 300) % (W * 1.3) - 100, y = (R(i + 5) * H + t * 1800 * (0.7 + R(i + 2) * 0.5)) % H; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 30, y + 70); g.stroke(); } }); }
// ship deck (floor y = 640), sea behind rail
function deck(t, o = {}) { if (o.storm) { sky('#1c2234', '#3a4258'); } else if (o.dusk) { sky('#f0a070', '#ffe0b0'); } else { sky('#8fd0ee', '#f4f1e6'); L(0.1, () => clouds(t, -900, 4)); }
  if (o.harbor) L(0.25, () => { hills(250, '#5a9a6a', 1.3, 420, 1.2); g.fillStyle = '#efdcaa'; g.fillRect(-4000, 240, 8000, 40); for (let i = 0; i < 8; i++) palm(-2200 + i * 600, 260, 0.45, t); });
  if (o.coast) L(0.25, () => o.coast(t));
  L(0.35, () => sea(280, t, o.storm ? '#1e3a58' : '#2f8ab8', o.storm ? 50 : 10, o.storm ? 3 : 1.3));
  L(1, () => { g.save(); if (o.storm) g.rotate(Math.sin(t * 1.4) * 0.05); g.fillStyle = '#b08a5a'; g.fillRect(-4000, 640, 8000, 4000); line([[-4000, 640], [4000, 640]], 6); for (let i = 0; i < 40; i++) line([[-4000 + i * 200, 640], [-4000 + i * 200 + 300, 2200]], 3, '#8f6c44');
    rr(-4000, 380, 8000, 30, 6); ol('#6b4a30', 6); for (let i = 0; i < 50; i++) line([[-4000 + i * 160, 410], [-4000 + i * 160, 640]], 10, '#6b4a30');
    if (o.mast !== false) { line([[o.mastX ?? -620, 640], [o.mastX ?? -620, -1600]], 40, '#5b4230'); } g.restore(); }); }
function cabin(t, o = {}) { g.fillStyle = '#6a4a32'; g.fillRect(0, 0, W, H);
  L(1, () => { g.fillStyle = '#7a5a3e'; g.fillRect(-3000, -3000, 6000, 3600); for (let i = 0; i < 30; i++) line([[-3000 + i * 200, -3000], [-3000 + i * 200, 600]], 4, '#6a4a32');
    line([[-3000, -700], [3000, -700]], 30, '#5a3e28');
    circ(330, -260, 150); ol('#c9a24a', 14); g.save(); circ(330, -260, 140); g.clip(); sky(o.dusk ? '#f0a070' : '#8fd0ee', '#f6efd6', -400, -120); hills(-230, '#5a9a6a', 1.3, 60, 4); sea(-220, t, '#2f9ac0', 6, 1.3);
      if (o.jackal) ship(lerp(420, 380, 0), -210, 0.09, t, { flip: true, furled: true, flagUK: true }); if (o.puff) puff(300, -230, 0.6, o.puff, '#f4f1ea'); g.restore(); circ(330, -260, 140); ol(null, 8);
    // map on wall
    g.save(); g.translate(-420, -360); g.rotate(-0.04); rr(-190, -140, 380, 280, 6); ol('#ecdcb4', 6); g.strokeStyle = '#8a6a44'; g.lineWidth = 4; g.beginPath(); g.moveTo(-150, 60); g.quadraticCurveTo(-60, -90, 40, 20); g.quadraticCurveTo(100, 80, 150, -60); g.stroke(); txt('✕', 150, -60, 40, '#c0392b', 0); g.restore();
    g.fillStyle = '#4a3020'; g.fillRect(-3000, 600, 6000, 3000); line([[-3000, 600], [3000, 600]], 6); }); }
function table(x, y, t, o = {}) { rr(x - 360, y - 330, 720, 40, 6); ol('#6b4a32'); rr(x - 330, y - 290, 40, 290, 4); ol('#5b3e2a'); rr(x + 290, y - 290, 40, 290, 4); ol('#5b3e2a');
  g.save(); g.translate(x - 120, y - 340); g.rotate(0.05); rr(-110, -14, 220, 20, 3); ol('#f4efe2', 4); g.restore();
  if (o.candle !== false) { rr(x + 170, y - 420, 30, 90, 4); ol('#f4efe2', 4); if (!o.out) { const fl = 1 + Math.sin(t * 13) * 0.1; ell(x + 185, y - 445, 12 * fl, 26 * fl); ol('#ffd24a', 3); } else { smoke(x + 185, y - 430, t, 0.5); } }
  rr(x + 40, y - 380, 50, 50, 8); ol('#7a4a2a', 4); }
// stylised Pacific map (screen coords)
const NA = [[560, 300], [760, 250], [980, 290], [1060, 420], [1000, 560], [930, 640], [880, 760], [800, 820], [700, 860], [640, 820], [600, 700], [560, 580], [520, 460]];
const SA = [[700, 860], [780, 900], [840, 960], [920, 1020], [1010, 1090], [1040, 1200], [980, 1400], [900, 1580], [840, 1720], [800, 1760], [790, 1650], [770, 1450], [740, 1250], [720, 1080], [690, 940]];
const ASIA = [[0, 240], [160, 250], [200, 420], [150, 560], [60, 640], [0, 660]];
const ROUTE1 = [[990, 560], [1060, 640], [1070, 1000], [1070, 1400], [980, 1700], [860, 1830], [740, 1800], [700, 1500], [640, 1150], [560, 880], [500, 600], [520, 470]];
const ROUTE2 = [[520, 470], [420, 520], [330, 500], [260, 470]];
const ROUTE3 = [[520, 470], [470, 700], [390, 890]];
function pathAt(P, k) { const segs = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); segs.push(d); tot += d; } let rem = k * tot; const out = [P[0]];
  for (let i = 1; i < P.length; i++) { if (rem >= segs[i - 1]) { out.push(P[i]); rem -= segs[i - 1]; } else { const f = rem / segs[i - 1]; out.push([lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]); break; } } return out; }
function mapShot(t, o = {}) { screen(() => { g.fillStyle = '#a9cfe0'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 2; for (let x = 0; x < W; x += 90) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 90) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  for (const P of [NA, SA, ASIA]) { poly(P); ol('#e3d3a2', 6); }
  g.save(); g.translate(255, 480); g.rotate(0.6); ell(0, 0, 26, 90); ol('#e3d3a2', 5); g.restore(); for (const [x, y, r] of [[380, 890, 10], [400, 905, 8], [420, 920, 14], [360, 880, 7]]) { circ(x, y, r); ol('#e3d3a2', 4); }
  const drawR = (P, k, col) => { if (k <= 0) return; const Q = pathAt(P, k); g.setLineDash([22, 16]); g.lineDashOffset = -t * 40; line(Q, 9, col); g.setLineDash([]); const e = Q[Q.length - 1]; g.save(); g.translate(e[0], e[1]); circ(0, 0, 26); ol('#fff', 5); txt('⛵', 0, 2, 34, OUT, 0); g.restore(); };
  drawR(ROUTE1, o.r1 || 0, '#c0392b'); drawR(ROUTE2, o.r2 || 0, '#c0392b'); drawR(ROUTE3, o.r3 || 0, '#c0392b');
  for (const [s1, x, y, a] of o.labels || []) { g.globalAlpha = a; txt(s1, x, y, 44, '#1d1b22', 0); g.globalAlpha = 1; } }); }
function nwCoast(t) { sky('#9cc6e0', '#eef2ea'); L(0.1, () => clouds(t, -900, 4)); L(0.2, () => { hills(-60, '#7a9ab0', 2, 640, 1.5); g.fillStyle = '#f4f6f8'; for (let i = 0; i < 4; i++) { poly([[-1500 + i * 900, -560], [-1420 + i * 900, -680], [-1340 + i * 900, -560]]); g.fill(); } });
  L(0.35, () => { hills(40, '#3f6a4a', 0.5, 120, 3); for (let i = 0; i < 14; i++) pine(-2400 + i * 360 + R(i) * 120, 60, 0.9 + R(i + 1) * 0.4); });
  L(0.5, () => sea(380, t, '#3a7aa0', 8, 1.2)); L(0.7, () => { g.fillStyle = '#d9c9a0'; g.beginPath(); g.moveTo(-3000, 640); g.quadraticCurveTo(0, 360, 3000, 600); g.lineTo(3000, 3000); g.lineTo(-3000, 3000); g.closePath(); g.fill(); g.strokeStyle = OUT; g.lineWidth = 6; g.stroke(); }); }
function fort(x, y, s, t, k = 1) { g.save(); g.translate(x, y); g.scale(s, s); const n = Math.round(14 * k);
  for (let i = 0; i < n; i++) { const lx = -420 + i * 60; poly([[lx, 0], [lx + 54, 0], [lx + 54, -300], [lx + 27, -340], [lx, -300]]); ol('#8a6a44', 5); }
  if (k > 0.95) { rr(-110, -200, 220, 200, 4); ol('#4a3020', 6); rr(-230, -470, 460, 90, 10); ol('#ecdcb4', 6); txt('FUERTE WASHINGTON', 0, -425, 36, '#5b3e2a', 0); line([[380, 0], [380, -620]], 10, '#5b4230'); flagUS(380, -620, 0.9, t); }
  g.restore(); }
function japanCoast(t) { sky('#f2c9b0', '#f6eadc'); L(0.08, () => { circ(-260, -620, 120); ol('#f6dcd0', 0); }); L(0.12, () => clouds(t, -900, 3));
  L(0.2, () => { poly([[-900, 0], [-200, -760], [-80, -790], [40, -760], [800, 0]]); ol('#7a8aa8', 6); poly([[-260, -700], [-200, -760], [-80, -790], [40, -760], [110, -690], [40, -650], [-40, -700], [-120, -650]]); ol('#f6f4f0', 5); });
  L(0.3, () => { hills(40, '#5a7a68', 1.7, 300, 2.2); g.fillStyle = 'rgba(255,245,235,0.45)'; g.fillRect(-4000, -80, 8000, 140); });
  L(0.4, () => { hills(120, '#4a6a54', 2.6, 180, 3); for (let i = 0; i < 10; i++) pine(-2000 + i * 420 + R(i + 7) * 150, 120, 0.6); });
  L(0.5, () => sea(220, t, '#3a7fa8', 9, 1.3)); }
// ---------- shots ----------
// P0 — payoff in motion: the "friendly" salute; one ball flies straight at the other ship
sh(0, 0, (t, u, lt) => { const k = seg(lt, 0.4, 1.7); camTo(lerp(1150, -250, ease(k)), -230, 0.6); honolulu(t);
  L(0.8, () => ship(1500, 160, 0.9, t, { flip: true, furled: true, flagUK: true, ph: 1 }));
  L(0.75, () => ship(-500, 120, 0.8, t, { furled: true, hull: '#4a3426', stripe: '#e8d6a0', hole: lt > 1.7 ? 220 : 0 }));
  L(0.9, () => { for (let i = 0; i < 5; i++) { const [px, py] = gunPos(1500, 160, 0.9, i, true); puff(px, py, 1.4, clamp((lt - 0.05 - i * 0.12) / 1.4), '#f4f1ea'); }
    if (k > 0 && k < 1) { const [px, py] = gunPos(1500, 160, 0.9, 2, true); const bx = lerp(px - 60, -320, k), by = lerp(py, 30, k) - Math.sin(k * Math.PI) * 120; circ(bx, by, 26); ol('#111', 4); line([[bx + 30, by], [bx + 170, by - 6]], 8, 'rgba(255,255,255,0.75)'); }
    if (lt > 1.7) puff(-320, 40, 1.6, (lt - 1.7) / 1.1, '#cbb89a'); });
  if (k > 0 && k < 1) speedLines(t, 'h', 0.3);
  shakeAt(t, 0.05, 24); shakeAt(t, 1.72, 34); popText('¿UN SALUDO…', 400, lt, 0.15, '#fff', 92); popText('MORTAL?', 510, lt, 0.45, '#ffd23f', 110); tag();
}, 1);
// P1 — crew cheering on deck... the captain isn't there: down to the cabin
sh(1, 0, (t, u, lt) => { camPath([0, 330, 0.9], [60, 340, 1.0], u); deck(t, { harbor: true, mastX: -760 });
  L(1, () => { for (let i = 0; i < 4; i++) person(-420 + i * 280, 1000, 520, CREW[i], pose(i % 2 ? 'proud' : 'point', t + i * 0.3, { armR: -2.6 + Math.sin(t * 8 + i) * 0.3 }), { expr: 'laugh', talk: true, breath: true, look: 0.4 }, t, i % 2 === 1); });
  screen(() => { g.globalAlpha = seg(lt, 0.4, 0.7); txt('¿Y EL CAPITÁN?', W / 2, 420, 84, '#fff', 14); g.globalAlpha = 1; }); tag(1 - seg(lt, 0.8, 1.1)); });
sh(1, 0.6, (t, u, lt) => { camPath([0, 120, 1.0], [-40, 160, 1.15], u); cabin(t);
  L(1, () => { person(-40, 600, 600, KEN0, pose('write', t, { armL: 0.8 + Math.sin(t * 9) * 0.1 }), { expr: 'neutral', look: 0.5, breath: true }, t); table(60, 600, t); }); popText('↓ AQUÍ ABAJO', 380, lt, 0.1, '#ffd23f', 76); });
// P2 — Boston 1787: Kendrick strides along the dock to his ship
sh(2, 0, (t, u, lt) => { camPath([-300, 280, 0.62], [100, 300, 0.75], u); bostonDock(t); L(0.65, () => ship(450, 40, 0.55, t, { furled: true }));
  L(1, () => { dock(560); crate(-700, 560, 1); crate(-580, 560, 0.8, '#a06a3a'); crate(780, 560, 1.1); const x = lerp(-600, 300, ease(u)); person(x, 1020, 620, KEN, u < 0.9 ? pose('walk', t) : pose('proud', t), { expr: 'determined', look: 0.4 }, t);
    crowdRow(t, -1100, 800, 4, 420, 520, { cast: TOWN, expr: () => 'neutral', look: 0 }); }); label('BOSTON · 1787', lt, 330, '#fff', 88); });
sh(2, 0.62, (t, u, lt) => { camPath([0, 120, 0.42], [250, 80, 0.46], u); bostonDock(t); L(0.7, () => ship(-200 + lt * 160, 120, 0.8, t, {}));
  L(1, () => { dock(700); crowdRow(t, -1300, 1240, 6, 520, 440, { cast: TOWN, pose: () => 'point', expr: () => 'happy', look: 0.5 }); }); });
// P3 — two ships: Columbia + Lady Washington
sh(3, 0, (t, u, lt) => { camPath([-200, -200, 0.34], [150, -220, 0.36], u); openSea(t);
  L(0.7, () => ship(-500 + lt * 120, 100, 0.75, t, { ph: 0.5, hull: '#4a3426' })); L(0.85, () => ship(500 + lt * 140, 260, 1.0, t, {}));
  screen(() => { const a = seg(lt, 0.3, 0.6), b = seg(lt, 1.3, 1.6); g.globalAlpha = a; rr(80, 540, 420, 90, 18); ol('rgba(20,15,30,0.8)', 5); txt('COLUMBIA', 290, 585, 54, '#fff', 0); g.globalAlpha = b; rr(470, 760, 560, 90, 18); ol('rgba(20,15,30,0.8)', 5); txt('LADY WASHINGTON', 750, 805, 50, '#ffd23f', 0); g.globalAlpha = 1; });
  speedLines(t, 'h', 0.15); });
// P4 — first US expedition to the Northwest: map route around Cape Horn
sh(4, 0, (t, u, lt) => { camTo(0, 0, 1); mapShot(t, { r1: ease(seg(u, 0.05, 0.95)), labels: [['BOSTON', 900, 520, seg(u, 0, 0.1)], ['NOROESTE', 430, 390, seg(u, 0.85, 1)]] });
  screen(() => { g.globalAlpha = seg(lt, 0.2, 0.5); rr(140, 140, 800, 110, 20); ol('rgba(20,15,30,0.85)', 6); txt('1ª EXPEDICIÓN DE EE. UU.', W / 2, 195, 54, '#ffd23f', 0); g.globalAlpha = 1; }); });
// P5 — Cape Horn storm, then he stands soaked but alive
sh(5, 0, (t, u, lt) => { camPath([0, -150, 0.42], [80, -100, 0.48], u); handheld(t, 14); storm(t, lt); L(0.8, () => ship(0, 160, 0.9, t, { roll: Math.sin(t * 2.2) * 0.14, bob: 3 })); rain(t); label('CABO DE HORNOS', lt, 330, '#9fd3ef', 80); }, 1);
sh(5, 0.6, (t, u, lt) => { camPath([0, 300, 1.0], [0, 260, 1.12], u); handheld(t, 6); deck(t, { storm: true });
  L(1, () => { person(60, 1010, 700, KEN, pose('proud', t), { expr: 'determined', look: 0.3, breath: true, sweat: true }, t); }); rain(t, 50); popText('SOBREVIVE ✓', 1500, lt, 0.4, '#7dff9b', 96); });
// P6 — furs + Fort Washington goes up
sh(6, 0, (t, u, lt) => { camPath([-250, 300, 0.62], [-150, 320, 0.7], u); nwCoast(t);
  L(1, () => { person(lerp(-700, -350, ease(seg(u, 0, 0.6))), 1020, 560, KEN, pose(u < 0.6 ? 'walk' : 'carry', t), { expr: 'smile', look: 0.6 }, t); for (let k = 0; k < 3; k++) { ell(lerp(-700, -350, ease(seg(u, 0, 0.6))) + 10, 640 - k * 34, 110, 24); ol(['#7a5232', '#6a4228', '#8a6038'][k], 5); }
    person(260, 1020, 540, CREW[1], pose('carry', t + 1), { expr: 'happy', look: -0.6 }, t, true); for (let k = 0; k < 2; k++) { ell(250, 660 - k * 34, 100, 22); ol(['#6a4228', '#8a6038'][k], 5); } }); label('PIELES', lt, 330, '#fff', 90); });
sh(6, 0.5, (t, u, lt) => { camPath([0, -60, 0.5], [60, -80, 0.56], u); nwCoast(t);
  L(1, () => { fort(80, 700, 1.15, t, ease(seg(u, 0, 0.7))); for (let i = 0; i < 2; i++) { const x = -560 + i * 1250; person(x, 760, 380, CREW[i + 2], pose('stamp', t * 1.6 + i, { armR: -1.6 + Math.sin(t * 10 + i) * 0.8 }), { expr: 'determined', breath: true }, t, i === 1); }
    if (u > 0.7) for (let i = 0; i < 3; i++) txt('✦', -300 + i * 300, -200 + Math.sin(t * 4 + i) * 20, 60, '#ffe14d', 6); }); });
// P7 — 1791: across the Pacific to Japan (map), then arrival
sh(7, 0, (t, u, lt) => { camTo(0, 0, 1); mapShot(t, { r1: 1, r2: ease(seg(u, 0.1, 0.9)), labels: [['JAPÓN', 230, 360, seg(u, 0.6, 0.8)]] });
  screen(() => { g.globalAlpha = seg(lt, 0.2, 0.5); rr(290, 140, 500, 110, 20); ol('rgba(20,15,30,0.85)', 6); txt('1791', W / 2, 195, 70, '#ffd23f', 0); g.globalAlpha = 1; }); });
sh(7, 0.6, (t, u, lt) => { camPath([200, -200, 0.4], [0, -200, 0.44], u); japanCoast(t); L(0.8, () => ship(lerp(1300, 500, ease(u)), 330, 0.75, t, { flip: true })); label('COSTAS DE JAPÓN', lt, 330, '#fff', 80); });
// P8 — first American ship there: Kendrick at the bow with a spyglass
sh(8, 0, (t, u, lt) => { camPath([0, 300, 0.92], [-60, 300, 1.05], u); deck(t, { coast: (tt) => { g.save(); g.translate(600, 200); g.scale(0.6, 0.6); poly([[-900, 0], [-200, -760], [-80, -790], [40, -760], [800, 0]]); ol('#7a8aa8', 6); g.restore(); hills(270, '#5a7a68', 1.7, 120, 2.2); }, mastX: -820 });
  L(1, () => { person(-120, 1000, 680, KEN, pose('point', t, { armR: -1.6 }), { expr: 'smile', look: 0.6, breath: true }, t); g.save(); g.translate(60, 470); g.rotate(-0.12); rr(0, -16, 170, 32, 10); ol('#c9a24a', 5); g.restore(); flagUS(-560, -60, 1.2, t); });
  popText('¡PRIMEROS!', 1520, lt, 0.5, '#ffd23f', 110); });
// P9 — re-hook: the danger was never the ocean → slow push on a cannon
sh(9, 0, (t, u, lt) => { camPath([0, 0, 0.42], [80, -40, 0.46], u); openSea(t); L(0.8, () => ship(0, 160, 0.95, t, {}));
  screen(() => { g.globalAlpha = seg(lt, 0.3, 0.6); txt('NO FUE EL OCÉANO…', W / 2, 400, 80, '#fff', 14); g.globalAlpha = 1; }); });
sh(9, 0.55, (t, u, lt) => { camPath([0, 140, 0.9], [120, 60, 1.3], u); g.fillStyle = '#1a1620'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9); L(1, () => { g.fillStyle = '#6a4a32'; g.fillRect(-3000, 300, 6000, 3000); line([[-3000, 300], [3000, 300]], 6); cannonBig(0, 300, 1.3, {}); });
  screen(() => { const gr = g.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, H * 0.6); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.7)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }); });
// P10 — December 1794, Honolulu harbour
sh(10, 0, (t, u, lt) => { camPath([-600, -300, 0.34], [-200, -240, 0.4], u); honolulu(t); L(0.75, () => ship(-500, 120, 0.8, t, { furled: true, hull: '#4a3426', stripe: '#e8d6a0' })); L(0.8, () => ship(1500, 160, 0.9, t, { flip: true, furled: true, flagUK: true, ph: 1 }));
  label('HONOLULU · 1794', lt, 330, '#fff', 84); });
// P11 — the war between chiefs is over; Kendrick backed the winner
sh(11, 0, (t, u, lt) => { camTo(0, 0, 1); screen(() => { g.fillStyle = '#a9cfe0'; g.fillRect(0, 0, W, H); g.save(); g.translate(W / 2, H / 2 - 60); g.scale(1.5, 1.5); poly([[-260, -60], [-120, -200], [80, -180], [250, -40], [180, 140], [-40, 180], [-220, 100]]); ol('#cfe0a2', 7); poly([[-560, -420], [-470, -460], [-400, -400], [-470, -340]]); ol('#cfe0a2', 6); g.restore();
    const k = ease(seg(lt, 0.3, 2.0)); txt('⚑', W / 2 - 160, H / 2 - 120, 140, '#2a6acb', 8); g.save(); g.globalAlpha = 1 - k; txt('⚑', W / 2 + 180, H / 2 + 40, 140, '#c0392b', 8); g.restore();
    if (k > 0.9) txt('✓', W / 2 - 40, H / 2 - 260, 160, '#7dff9b', 14); g.save(); g.translate(W / 2 - 300, H / 2 + 330); txt('⛵', 0, 0, 120, OUT, 0); g.restore(); txt('JEFES DE LAS ISLAS', W / 2, 330, 70, '#1d1b22', 0); }); });
sh(11, 0.55, (t, u, lt) => { camPath([0, 300, 0.95], [40, 300, 1.08], u); deck(t, { harbor: true, mastX: -800 });
  L(1, () => { person(0, 1010, 700, KEN, pose('proud', t), { expr: 'smug', look: 0.2, breath: true }, t); person(-460, 1010, 520, CREW[0], pose('point', t, { armR: -2.6 }), { expr: 'laugh', talk: true, look: 0.6 }, t); person(460, 1010, 520, CREW[3], pose('point', t + 0.3, { armR: -2.6 }), { expr: 'happy', look: -0.6 }, t, true); });
  popText('GANADOR', 1520, lt, 0.4, '#ffd23f', 110); });
// P12 — party: the ships celebrate with blank cannon fire
sh(12, 0, (t, u, lt) => { camPath([0, 300, 0.95], [0, 320, 1.0], u); deck(t, { dusk: true, harbor: true, mastX: -820 });
  L(1, () => { for (let i = 0; i < 4; i++) person(-450 + i * 300, 1010, 500, CREW[(i + 1) % 5], pose(i % 2 ? 'wings' : 'proud', t * 1.3 + i, i % 2 ? { armL: 2.6, armR: -2.6 } : {}), { expr: 'laugh', talk: true, breath: true }, t, i > 1); });
  screen(() => { for (let i = 0; i < 6; i++) { const ph = ((lt * 0.8 + i / 6) % 1); g.globalAlpha = 1 - ph; txt('✦', 120 + R(i) * 840, 260 + R(i + 3) * 300 - ph * 60, 40 + ph * 50, ['#ffe14d', '#ff8aa0', '#9fd3ef'][i % 3], 4); } g.globalAlpha = 1; }); });
sh(12, 0.5, (t, u, lt) => { camPath([-500, -200, 0.4], [-420, -180, 0.43], u); honolulu(t, { dusk: true }); L(0.75, () => ship(-500, 120, 0.8, t, { furled: true, hull: '#4a3426', stripe: '#e8d6a0' }));
  L(0.85, () => { for (let i = 0; i < 4; i++) { const [px, py] = gunPos(-500, 120, 0.8, i, false); puff(px, py, 1.2, clamp((lt - 0.1 - i * 0.25) / 1.2), '#f4f1ea'); } }); for (let i = 0; i < 4; i++) shakeAt(t, t - lt + 0.1 + i * 0.25, 10); popText('¡BUM! ¡BUM!', 420, lt, 0.15, '#fff', 100); });
// P13 — the British ship Jackal answers with its salute
sh(13, 0, (t, u, lt) => { camPath([1300, -300, 0.4], [1500, -280, 0.44], u); honolulu(t, { dusk: true }); L(0.8, () => ship(1500, 160, 0.9, t, { flip: true, furled: true, flagUK: true, ph: 1 })); label('BARCO BRITÁNICO', lt, 330, '#fff', 78); });
sh(13, 0.45, (t, u, lt) => { camPath([0, 300, 0.95], [-60, 300, 1.05], u); deck(t, { dusk: true, mastX: 820 });
  L(1, () => { person(-250, 1010, 680, BRIT, pose('proud', t, { armR: -2.5, elbR: 1.6 }), { expr: 'smile', look: 0.6, breath: true }, t); cannonBig(240, 1010, 0.55, { flip: true }); person(420, 1010, 520, GUN, pose('point', t, { armR: -1.0 }), { expr: 'neutral', look: -0.6 }, t, true);
    const fl = 1 + Math.sin(t * 20) * 0.15; circ(330, 650, 14 * fl); ol('#ffb02e', 3); });
  screen(() => { g.globalAlpha = seg(lt, 0.2, 0.5); rr(250, 300, 580, 100, 20); ol('rgba(20,15,30,0.85)', 6); txt('EL «JACKAL»', W / 2, 350, 60, '#fff', 0); g.globalAlpha = 1; }); });
// P14 — X-ray: one cannon still had a real ball inside
sh(14, 0, (t, u, lt) => { camPath([0, 0, 0.8], [180, -40, 1.35], u); g.fillStyle = '#1a1620'; g.fillRect(-W * 4, -H * 4, W * 9, H * 9); L(1, () => { g.fillStyle = '#6a4a32'; g.fillRect(-3000, 300, 6000, 3000); line([[-3000, 300], [3000, 300]], 6); cannonBig(0, 300, 1.3, { xray: seg(lt, 0.5, 0.9) }); });
  screen(() => { if (lt > 0.9) { const hb = Math.max(0, Math.sin(t * 8)) ** 6; g.fillStyle = `rgba(200,0,0,${0.18 * hb})`; g.fillRect(0, 0, W, H); } }); popText('¡CARGADO!', 1500, lt, 1.0, '#ff5a5a', 120); });
// P15 — the ball crosses the harbour and punches through the Lady Washington's side
sh(15, 0, (t, u, lt) => { const k = seg(u, 0.05, 0.75); const bx = lerp(1250, -260, k), by = lerp(60, 40, k) - Math.sin(k * Math.PI) * 120; const hit = u > 0.75;
  camTo(hit ? -300 : lerp(1100, -200, ease(k)), -60, hit ? 0.72 : 0.62); shakeAt(t, t - lt + dur(15) * 0.75 + 0.03, 44);
  honolulu(t, { dusk: true }); L(0.75, () => ship(-500, 120, 0.8, t, { furled: true, hull: '#4a3426', stripe: '#e8d6a0', hole: hit ? 220 : 0 })); L(0.8, () => ship(1500, 160, 0.9, t, { flip: true, furled: true, flagUK: true, ph: 1 }));
  L(0.85, () => { puff(1280, 70, 1.4, lt / 1.2, '#f4f1ea'); if (!hit) { circ(bx, by, 24); ol('#111', 4); line([[bx + 30, by], [bx + 170, by - 8]], 7, 'rgba(255,255,255,0.7)'); } else puff(-320, 30, 1.3, (u - 0.75) / 0.25 * 0.9, '#cbb89a'); });
  if (!hit) speedLines(t, 'h', 0.4); }, 1);
// P16 — Kendrick at his table in the cabin; the porthole flashes → cut
sh(16, 0, (t, u, lt) => { camPath([0, 100, 1.05], [-30, 140, 1.25], u); const fl = u > 0.82; cabin(t, { dusk: true, jackal: true, puff: fl ? seg(u, 0.82, 1) : 0 });
  L(1, () => { person(-40, 600, 600, KEN0, pose('write', t, { armL: 0.8 + Math.sin(t * 9) * 0.1 }), { expr: 'neutral', look: 0.5, breath: true }, t); table(60, 600, t); });
  if (fl) { shakeAt(t, t - lt + dur(16) * 0.82 + 0.02, 40); screen(() => { g.fillStyle = `rgba(255,255,255,${0.8 * (1 - seg(u, 0.82, 0.95))})`; g.fillRect(0, 0, W, H); }); } });
// P17 — last thing he heard: empty chair, candle out, his hat on the floor; flag at half-mast
sh(17, 0, (t, u, lt) => { camPath([0, 140, 1.15], [0, 160, 1.3], u); fx({ sepia: 0.5 }); cabin(t, { dusk: true });
  L(1, () => { rr(-140, 300, 200, 300, 8); ol('#5b3e2a'); table(60, 600, t, { out: true }); g.save(); g.translate(-260, 590); g.rotate(-0.15); g.beginPath(); g.moveTo(-110, 0); g.quadraticCurveTo(0, -120, 110, 0); g.quadraticCurveTo(0, -30, -110, 0); g.closePath(); ol('#1d1d24', 6); circ(15, -45, 12); ol('#c0392b', 3); g.restore(); }); });
sh(17, 0.55, (t, u, lt) => { camPath([-500, -160, 0.42], [-500, -120, 0.46], u); fx({ sepia: 0.4 }); honolulu(t, { dusk: true }); L(0.75, () => ship(-500, 120, 0.8, t, { furled: true, hull: '#4a3426', stripe: '#e8d6a0', hole: 220, halfmast: true, bob: 0.5 }));
  L(0.85, () => { smoke(-320, 20, t, 1.4); }); });
// P18 — survived Cape Horn and a war... beaten by a courtesy (checklist + stamp)
sh(18, 0, (t, u, lt) => { camTo(0, 0, 1); screen(() => { g.fillStyle = '#e8dcbc'; g.fillRect(0, 0, W, H); g.save(); g.translate(W / 2, 900); g.rotate(-0.02); rr(-420, -560, 840, 1120, 14); ol('#f4ecd4', 8);
    const items = [['CABO DE HORNOS', 0.05], ['TORMENTAS', 0.2], ['UNA GUERRA', 0.35]]; items.forEach(([s1, a], i) => { const k = seg(u, a, a + 0.08); g.globalAlpha = clamp(k * 3); txt(s1, -320, -360 + i * 170, 56, '#2a2a3a', 0, 'left'); txt('✓', 330, -360 + i * 170, 80, '#2a9a4a', 0); g.globalAlpha = 1; });
    const k2 = seg(u, 0.6, 0.68); if (k2 > 0) { const sc = lerp(2.4, 1, easeOut(k2)); g.save(); g.translate(0, 250); g.rotate(-0.15); g.scale(sc, sc); rr(-360, -90, 720, 180, 16); g.strokeStyle = '#c0392b'; g.lineWidth = 14; g.stroke(); txt('UNA CORTESÍA ✗', 0, 4, 70, '#c0392b', 0); g.restore(); }
    g.restore(); }); if (u > 0.6) shakeAt(t, t - lt + dur(18) * 0.6 + 0.05, 26); });
// P19 — would you have returned the salute? gunner with the lit match looks at us
sh(19, 0, (t, u, lt) => { camPath([200, 260, 1.0], [260, 220, 1.18], u); deck(t, { dusk: true, mastX: 820 });
  L(1, () => { cannonBig(-140, 1010, 0.6, {}); person(320, 1010, 640, GUN, pose('think', t), { expr: 'worried', look: -0.2, breath: true }, t, true); const fl = 1 + Math.sin(t * 20) * 0.15; circ(180, 640, 16 * fl); ol('#ffb02e', 3); });
  popText('¿TÚ HABRÍAS', 360, lt, 0.2, '#fff', 90); popText('DEVUELTO EL SALUDO?', 470, lt, 0.5, '#ffd23f', 76); tag(seg(lt, 0.8, 1.1)); });

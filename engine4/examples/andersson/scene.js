// Dan Andersson (1888–1920), Swedish poet/songwriter from Dalarna (charcoal-burner forests). 16 Sep 1920, room 11, Hotel Hellman, Stockholm:
// staff had used hydrogen cyanide against bedbugs and had not aired the room as prescribed; found dead at 3 p.m., aged 32.
// Sources: en.wikipedia.org/wiki/Dan_Andersson ; svt.se (100 years since). Own designs; death never shown (closed door, empty chair, notebook).
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, sky, wind, building, speedLines } from './engine.js';
import { PH, st, en, dur, sh, fx, clouds, birds, CROWD, smoke, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const DAN = { skin: '#efc39c', hair: '#3a2a1e', hairStyle: 'side', coat: '#4a4a3a', pants: '#3a3a30', shoes: '#1b1b1b', seed: 3 };
const DANW = { ...DAN, hat: 'cap', hatColor: '#4a3f33' };
const CLERK = { skin: '#f2c9a0', hair: '#999', hairStyle: 'bald', mustache: true, jacket: '#5a2a2a', shirt: '#f3efe6', tie: '#222', pants: '#2a2a30', shoes: '#111', seed: 7 };
const STAFF = { skin: '#e0a97f', hair: '#2b1d14', hairStyle: 'side', hat: 'cap', hatColor: '#3a3f55', jacket: '#55606e', shirt: '#e8e2d4', pants: '#2a2a30', shoes: '#111', seed: 8 };
const MAID = { skin: '#f5d2b3', hair: '#7a5a3a', hairStyle: 'bun', coat: '#2f2f3a', pants: '#2f2f3a', shoes: '#111', seed: 11 };
const jn = (d, x, y, h, P, ex, t, o = {}) => person(x, y, h, d, P, { expr: ex, look: o.look ?? 0, talk: o.talk, breath: true, sweat: o.sweat }, t, o.flip);
// ---------- props ----------
function pine(x, y, s, c = '#3f6a4a', snow = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-14, -60, 28, 60, 4); ol('#5b4230', 5);
  for (let k = 0; k < 3; k++) { const yy = -60 - k * 110, w = 150 - k * 35; poly([[-w, yy], [0, yy - 190], [w, yy]]); ol(c, 6); if (snow) { poly([[-w * 0.5, yy - 95], [0, yy - 190], [w * 0.5, yy - 95], [w * 0.2, yy - 85], [0, yy - 100], [-w * 0.25, yy - 82]]); ol('#f4f6fa', 4); } }
  g.restore(); }
function hills(col, y, amp = 80, seed = 1) { g.fillStyle = col; g.beginPath(); g.moveTo(-6000, 3000); for (let x = -6000; x <= 6000; x += 200) g.lineTo(x, y + Math.sin(x * 0.0015 + seed) * amp + Math.sin(x * 0.004 + seed * 3) * amp * 0.4); g.lineTo(6000, 3000); g.closePath(); ol(col, 5); }
function kiln(x, y, s, t, glow = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  if (glow) { g.globalAlpha = 0.25 + 0.08 * Math.sin(t * 7); circ(0, -80, 340); ol('#ff9a3a', 0); g.globalAlpha = 1; }
  g.beginPath(); g.moveTo(-260, 0); g.quadraticCurveTo(-230, -230, 0, -240); g.quadraticCurveTo(230, -230, 260, 0); g.closePath(); ol('#4a3a30', 7);
  for (let k = 0; k < 9; k++) { ell(-190 + k * 48, -40 - Math.sin(k / 8 * Math.PI) * 140, 26, 12, 0.3); ol('#5a4a3a', 3); }
  if (glow) { for (let k = 0; k < 4; k++) { g.globalAlpha = 0.6 + 0.4 * Math.sin(t * 9 + k); ell(-120 + k * 80, -20, 18, 8); ol('#ffb347', 0); } g.globalAlpha = 1; }
  g.restore(); smoke(x, y - 240 * s, t, s * 1.4); }
function cabin(x, y, s, lit = 0, snow = 0) { g.save(); g.translate(x, y); g.scale(s, s);
  rr(-200, -220, 400, 220, 4); ol('#7a5236', 7); for (let k = 0; k < 6; k++) line([[-200, -30 - k * 36], [200, -30 - k * 36]], 4, '#5a3a22');
  poly([[-250, -210], [0, -380], [250, -210]]); ol(snow ? '#f4f6fa' : '#5a3a2a', 7); rr(-150, -150, 90, 80, 4); ol(lit ? '#ffd27a' : '#6b8aa0', 6); rr(40, -140, 80, 140, 4); ol('#5a3a22', 6);
  rr(120, -400, 40, 110, 3); ol('#6a4a3a', 5); g.restore(); }
function lantern(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s);
  if (on) { g.globalAlpha = 0.18 + 0.04 * Math.sin(t * 8); circ(0, -60, 260); ol('#ffcf6a', 0); g.globalAlpha = 1; }
  line([[-30, -130], [0, -165], [30, -130]], 5); rr(-40, -130, 80, 120, 10); ol('#3a3a3a', 5); rr(-28, -116, 56, 92, 6); ol(on ? '#ffd27a' : '#6a6a5a', 4);
  if (on) { ell(0, -66, 10 + Math.sin(t * 13) * 2, 20); ol('#fff3c0', 0); } rr(-46, -14, 92, 16, 4); ol('#3a3a3a', 5); g.restore(); }
function accordion(x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const sq = Math.sin(t * 5) * 18;
  rr(-120 - sq, -70, 70, 140, 8); ol('#8a2a2a', 5); rr(50 + sq, -70, 70, 140, 8); ol('#8a2a2a', 5);
  for (let k = 0; k < 6; k++) { const xx = lerp(-50 - sq, 50 + sq, k / 5); line([[xx, -60], [xx, 60]], 4, '#e8e0cc'); } g.restore(); }
function note(x, y, s, t, k) { const ph = (t * 0.5 + k * 0.23) % 1; g.save(); g.globalAlpha = Math.sin(ph * Math.PI); g.translate(x + Math.sin(ph * 6 + k) * 40, y - ph * 300); g.scale(s, s);
  circ(0, 0, 18); ol(OUT, 0); line([[16, 0], [16, -70], [50, -55]], 7); g.restore(); }
function bug(x, y, s, t, k = 0) { g.save(); g.translate(x + Math.sin(t * 3 + k) * 30 * s, y + Math.cos(t * 2.3 + k * 2) * 14 * s); g.scale(s, s); g.rotate(Math.sin(t * 3 + k) * 0.4);
  for (let i = 0; i < 3; i++) { const w = Math.sin(t * 24 + i + k) * 6; line([[-14 + i * 14, 0], [-24 + i * 16, -24 + w]], 4); line([[-14 + i * 14, 0], [-24 + i * 16, 24 - w]], 4); }
  ell(0, 0, 32, 20); ol('#8a3a22', 4); circ(28, 0, 11); ol('#6a2a1a', 4); circ(31, -4, 4); ol('#fff', 0); circ(32, -4, 2); ol(OUT, 0); g.restore(); }
function gas(t, x0, y0, w, h, a = 1) { g.save(); for (let i = 0; i < 18; i++) { const ph = (t * 0.12 + R(i)) % 1; g.globalAlpha = a * 0.35 * Math.sin(ph * Math.PI);
  circ(x0 + R(i + 3) * w + Math.sin(t + i) * 40, y0 + h - ph * h, 60 + R(i + 5) * 90); ol('#9fd48a', 0); } g.restore(); }
function mask(x, y, h, flip = false) { const f = flip ? -1 : 1; g.save(); g.translate(x + f * h * 0.04, y - h * 0.72); ell(0, 0, h * 0.1, h * 0.07); ol('#3a3a3a', 5); circ(f * h * 0.05, h * 0.04, h * 0.04); ol('#6a6a6a', 4); g.restore(); }
function canister(x, y, s, t, spray = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-40, -150, 80, 150, 14); ol('#5a7a4a', 6); rr(-26, -110, 52, 60, 4); ol('#f4f0e6', 4);
  txt('☠', 0, -80, 44, '#2a2a2a', 0); line([[40, -130], [120, -180], [200, -170]], 8, '#2a2a2a'); g.restore(); if (spray) gas(t, x + 120 * s, y - 380 * s, 400 * s, 300 * s, spray); }
function bed(x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  rr(-360, -330, 50, 330, 6); ol('#6a4a32', 6); rr(310, -230, 50, 230, 6); ol('#6a4a32', 6); rr(-330, -190, 660, 100, 10); ol('#7a5a3a', 6);
  rr(-320, -240, 640, 60, 20); ol('#f4f0e6', 6); rr(-300, -290, 150, 60, 24); ol('#ffffff', 5);
  if (o.blanket !== false) { rr(-150, -255, 470, 90, 16); ol('#7a8aa8', 6); for (let k = 0; k < 4; k++) line([[-120 + k * 110, -250], [-120 + k * 110, -170]], 4, '#6a7a98'); }
  g.restore(); }
function windowBox(x, y, w, h, o = {}) { const op = o.open || 0; rr(x, y, w, h, 6); ol(o.night ? '#2a3a5a' : '#a9c9e0', 9);
  if (!o.night) { g.save(); rr(x, y, w, h, 6); g.clip(); g.fillStyle = '#d9cdb0'; for (let i = 0; i < 4; i++) { rr(x + i * w * 0.3 - 20, y + h * 0.5 - R(i) * 80, w * 0.26, h, 2); ol('#cfc0a0', 3); } g.restore(); }
  // two panes swing open
  for (const sd of [0, 1]) { const px = x + sd * w / 2, ww = w / 2 * (1 - op * 0.75); rr(sd ? x + w - ww : x, y, ww, h, 4); g.globalAlpha = 0.85; ol('rgba(220,235,245,0.35)', 7); g.globalAlpha = 1; line([[sd ? x + w - ww / 2 : x + ww / 2, y], [sd ? x + w - ww / 2 : x + ww / 2, y + h]], 5); }
  rr(x - 30, y + h, w + 60, 26, 4); ol('#8a6a4c', 6);
  // curtains
  for (const sd of [-1, 1]) { const cx = sd < 0 ? x - 40 : x + w + 40, sw = Math.sin(K.t * 3) * 30 * op; g.beginPath(); g.moveTo(cx - 40, y - 40); g.lineTo(cx + 40, y - 40); g.quadraticCurveTo(cx + 30 + sw, y + h * 0.5, cx + 50 + sw * 2, y + h + 40); g.lineTo(cx - 50 + sw * 2, y + h + 40); g.quadraticCurveTo(cx - 30 + sw, y + h * 0.5, cx - 40, y - 40); ol('#8a3a4a', 6); }
  line([[x - 100, y - 40], [x + w + 100, y - 40]], 10, '#5a3a22'); }
function door(x, y, s, open = 0, num = '11') { g.save(); g.translate(x, y); g.scale(s, s); rr(-170, -560, 340, 560, 6); ol('#3a2418', 8);
  if (open > 0) { g.fillStyle = '#fff6d8'; g.globalAlpha = 0.9; g.fillRect(-160, -550, 320, 550); g.globalAlpha = 1; }
  g.save(); g.translate(-150, 0); g.scale(1 - open * 0.8, 1); rr(0, -540, 300, 540, 6); ol('#8a5a3a', 7); rr(40, -500, 220, 200, 8); ol('#7a4a2e', 5); rr(40, -260, 220, 200, 8); ol('#7a4a2e', 5);
  circ(260, -270, 14); ol('#d9b25a', 4); rr(110, -540 + 30, 80, 50, 6); ol('#d9b25a', 4); txt(num, 150, -485, 40, '#3a2418', 0); g.restore(); g.restore(); }
function clock(x, y, s, hrs) { g.save(); g.translate(x, y); g.scale(s, s); circ(0, 0, 150); ol('#f4ecd8', 10); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; line([[Math.cos(a) * 120, Math.sin(a) * 120], [Math.cos(a) * 138, Math.sin(a) * 138]], 6); }
  const ah = (hrs % 12) / 12 * Math.PI * 2 - Math.PI / 2, am = (hrs % 1) * Math.PI * 2 - Math.PI / 2; line([[0, 0], [Math.cos(ah) * 70, Math.sin(ah) * 70]], 14); line([[0, 0], [Math.cos(am) * 115, Math.sin(am) * 115]], 8, '#8a2a2a'); circ(0, 0, 12); ol(OUT, 0); g.restore(); }
function notebook(x, y, s, rot, lines, o = {}) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-300, -200, 600, 400, 14); ol('#5a3a22', 8); rr(-280, -185, 275, 370, 6); ol('#f4ecd8', 4); rr(5, -185, 275, 370, 6); ol('#f4ecd8', 4);
  const k = o.k ?? 1; lines.forEach((l, i) => { if (i < lines.length * k) txt(l, 142, -120 + i * 60, 30, '#2a2a30', 0, 'center', '700'); }); for (let i = 0; i < 6; i++) line([[-250, -130 + i * 50], [-40 - (i % 3) * 40, -130 + i * 50]], 5, '#b0a8a0'); g.restore(); }
function card(lines, k, col = '#f4ecd8', y = 360) { screen(() => { g.save(); g.translate(W / 2, y); const sc = lerp(0.6, 1, back(k)); g.scale(sc, sc); g.globalAlpha = clamp(k * 3); rr(-420, -70 * lines.length - 20, 840, 140 * lines.length + 40, 24); ol(col, 8);
  lines.forEach((l, i) => txt(l, 0, -70 * lines.length + 70 + i * 140 - 20 + 20, 74, i === 0 ? '#2a2a30' : '#8a2a2a', 0)); g.restore(); }); }
function check(x, y, s, ok, k) { screen(() => { g.save(); g.translate(x, y); g.scale(s, s); rr(-60, -60, 120, 120, 14); ol('#ffffff', 8); g.globalAlpha = clamp(k * 2);
  if (ok) line([[-35, 0], [-8, 30], [40, -35]], 18, '#2e9e4e'); else { line([[-38, -38], [38, 38]], 18, '#d33'); line([[38, -38], [-38, 38]], 18, '#d33'); } g.restore(); }); }
// ---------- sets ----------
function forest(t, o = {}) { // world: ground at y=1000
  if (o.night) sky('#141a33', '#3a3a5a'); else sky(o.snow ? '#b8c6d6' : '#9cc0dc', o.snow ? '#eef0f4' : '#f4dcc0');
  if (o.night) L(0.03, () => { for (let i = 0; i < 40; i++) { g.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); circ(-1500 + R(i) * 3000, -900 + R(i + 1) * 900, 3 + R(i + 2) * 3); ol('#fff', 0); } g.globalAlpha = 1; circ(500, -600, 70); ol('#f4ecd8', 5); });
  else L(0.06, () => clouds(t, -900, 5, 1));
  L(0.25, () => hills(o.night ? '#24304a' : (o.snow ? '#cfd8e2' : '#7f9a8a'), 620, 90, 2));
  L(0.45, () => { for (let i = 0; i < 26; i++) pine(-3600 + i * 290 + R(i) * 80, 760 + R(i + 3) * 30, 0.8 + R(i + 1) * 0.5, o.night ? '#1e3a34' : '#3f6a4a', o.snow); });
  L(1, () => { g.fillStyle = o.snow ? '#f1f4f8' : (o.night ? '#2a3328' : '#8aa06b'); g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); });
  if (o.kiln) L(1, () => kiln(o.kiln, 1000, 1.1, t, o.night ? 1 : 0));
  if (o.cabin) L(1, () => cabin(o.cabin, 1000, 1.2, o.night, o.snow));
}
function interior(t, o = {}) { // log cabin interior, floor y=1000
  g.fillStyle = '#2a1e16'; g.fillRect(0, 0, W, H);
  L(0.9, () => { g.fillStyle = '#7a5236'; g.fillRect(-2000, -1200, 4000, 2200); for (let k = 0; k < 24; k++) { rr(-2000, -1200 + k * 92, 4000, 80, 40); ol('#8a6040', 5); }
    windowBox(-700, 150, 360, 380, { night: 1 }); g.save(); rr(-700, 150, 360, 380, 6); g.clip(); for (let i = 0; i < 20; i++) { circ(-700 + ((R(i) * 360 + t * 40) % 360), 150 + ((R(i + 2) * 380 + t * 70) % 380), 5); ol('#fff', 0); } g.restore();
    g.fillStyle = '#5a3a22'; g.fillRect(-2000, 1000, 4000, 1400); line([[-2000, 1000], [2000, 1000]], 7); });
  L(1, () => { rr(40, 850, 160, 28, 6); ol('#6a4a2e', 5); rr(55, 878, 20, 122, 3); ol('#5a3a22', 4); rr(165, 878, 20, 122, 3); ol('#5a3a22', 4); rr(-60, 720, 620, 36, 6); ol('#6a4a2e', 6); rr(-20, 756, 30, 244, 4); ol('#5a3a22', 5); rr(500, 756, 30, 244, 4); ol('#5a3a22', 5); lantern(430, 722, 0.9, t, 1); });
}
function street(t, o = {}) { sky('#a8bccc', '#eadcc6'); L(0.06, () => clouds(t, -900, 4, 1)); L(0.1, () => birds(t, -1200, -500, 4, 0.9));
  L(0.4, () => { for (let i = 0; i < 9; i++) building(-2600 + i * 600, 860, 560, 700 + R(i) * 300, { col: ['#d8b89a', '#e9dcc3', '#c9a88a', '#e4cfa8'][i % 4], roof: '#4a5a6a' }); });
  L(1, () => { g.fillStyle = '#9a9488'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 40; i++) { rr(-6000 + i * 300, 1040 + (i % 2) * 60, 200, 30, 8); ol('#8a8478', 3); }
    if (o.sign) { rr(o.sign - 260, 380, 520, 120, 12); ol('#2a3a5a', 7); txt('TIDNING', o.sign, 442, 64, '#f3d58a', 0); } });
}
function suitcase(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-70, 0, 140, 100, 10); ol('#7a4a2a', 6); line([[-30, 0], [-30, -20], [30, -20], [30, 0]], 6); g.restore(); }
function lobby(t, o = {}) { g.fillStyle = '#2a1e16'; g.fillRect(0, 0, W, H);
  L(0.9, () => { g.fillStyle = '#7a8a6a'; g.fillRect(-2000, -1200, 4000, 2200); for (let x = -2000; x < 2000; x += 120) { g.fillStyle = '#6e7e60'; g.fillRect(x, -1200, 50, 2200); }
    rr(-420, -40, 840, 150, 14); ol('#3a2418', 8); txt('HOTEL HELLMAN', 0, 35, 76, '#f3d58a', 0);
    rr(240, 240, 360, 300, 8); ol('#5a3a22', 7); for (let i = 0; i < 12; i++) { const kx = 280 + (i % 4) * 85, ky = 280 + Math.floor(i / 4) * 85; circ(kx + 20, ky + 20, 10); ol('#d9b25a', 4); if (!(o.taken && i === 10)) line([[kx + 20, ky + 30], [kx + 20, ky + 62]], 6, '#d9b25a'); }
    g.fillStyle = '#5a3a22'; g.fillRect(-2000, 1000, 4000, 1400); line([[-2000, 1000], [2000, 1000]], 7); });
  L(1, () => { if (o.clerk !== false) jn(CLERK, 260, 1000, 520, pose(o.cp || 'stand', t, o.cpx || {}), o.ce || 'smile', t, { talk: true, flip: true });
    rr(-520, 760, 1060, 240, 10); ol('#6a3a22', 8); rr(-540, 740, 1100, 40, 8); ol('#4a2818', 7); txt('RECEPCIÓN', 0, 880, 48, '#f3d58a', 0); });
}
function room(t, o = {}) { // hotel room 11, floor y=1000, bed centred at x=0
  g.fillStyle = '#2a1e16'; g.fillRect(0, 0, W, H);
  L(0.9, () => { g.fillStyle = o.dark ? '#5a5a6a' : '#c9b48a'; g.fillRect(-2000, -1200, 4000, 2200); g.fillStyle = o.dark ? '#525262' : '#bfa97e'; for (let x = -2000; x < 2000; x += 140) for (let y = -1200; y < 1000; y += 140) { circ(x + ((y / 140) % 2) * 70, y, 14); g.fill(); }
    windowBox(-760, 80, 380, 440, { open: o.open || 0, night: o.night }); if (o.picture !== false) { rr(220, 140, 300, 220, 6); ol('#8a6a4c', 8); rr(240, 160, 260, 180, 4); ol('#9cc0dc', 4); pine(370, 330, 0.35); }
    g.fillStyle = '#6a4a32'; g.fillRect(-2000, 1000, 4000, 1400); line([[-2000, 1000], [2000, 1000]], 7); for (let x = -2000; x < 2000; x += 160) line([[x, 1000], [x - 200, 2400]], 3, 'rgba(40,25,15,0.4)'); });
  L(1, () => { bed(0, 1000, 1.25, { blanket: o.blanket }); if (o.chair) { rr(520, 760, 160, 30, 6); ol('#6a4a32', 6); rr(530, 790, 20, 210, 4); ol('#5a3a22', 5); rr(650, 790, 20, 210, 4); ol('#5a3a22', 5); rr(650, 520, 24, 250, 4); ol('#6a4a32', 6); }
    if (o.bugs) for (let i = 0; i < o.bugs; i++) bug(-300 + (i % 5) * 140 + R(i) * 40, 690 + Math.floor(i / 5) * 60, 0.9, t, i); });
  if (o.gas) L(1, () => gas(t, -800, -100, 1600, 1100, o.gas));
}
function corridor(t, o = {}) { g.fillStyle = '#2a1e16'; g.fillRect(0, 0, W, H);
  L(0.9, () => { g.fillStyle = '#8a3a3a'; g.fillRect(-3000, -1200, 6000, 2200); g.fillStyle = '#7a3232'; for (let x = -3000; x < 3000; x += 100) g.fillRect(x, -1200, 40, 2200); rr(-3000, 700, 6000, 300, 0); ol('#6a4a32', 5);
    for (const lx of [-560, 560]) { rr(lx - 20, 180, 40, 90, 8); ol('#d9b25a', 5); g.globalAlpha = 0.25; circ(lx, 200, 160); ol('#ffe6a3', 0); g.globalAlpha = 1; }
    if (o.clock) clock(-420, 520, 0.8, o.clock);
    g.fillStyle = '#5a2a2a'; g.fillRect(-3000, 1000, 6000, 1400); line([[-3000, 1000], [3000, 1000]], 7); for (let x = -3000; x < 3000; x += 200) { rr(x, 1100, 120, 30, 10); ol('#6a3434', 3); } });
  L(1, () => door(o.dx ?? 0, 1000, 1.3, o.open || 0));
}
// ---------- shots ----------
// P0 hook: snowy forest survivor -> hotel bedroom with cyanide haze
sh(0, 0, (t, u, lt) => { camPath([0, 640, 0.9], [-80, 680, 1.05], u); forest(t, { snow: 1, kiln: 520 }); L(1, () => jn(DANW, lerp(-380, -120, u), 1000, 520, pose('walk', t), 'determined', t)); screen(() => frost(t)); });
sh(0, 0.5, (t, u, lt) => { camPath([0, 700, 1.0], [0, 680, 1.15], u); room(t, { gas: easeOut(seg(lt, 0, 0.8)), bugs: 4 }); L(1, () => { jn(STAFF, 360, 1000, 520, pose('point', t, { armR: -1.2 }), 'neutral', t, { flip: true }); mask(360, 1000, 520, true); canister(250, 1000, 1.0, t, 0); }); card(['LIMPIEZA', 'MORTAL'], seg(lt, 0.2, 0.6), '#f4ecd8', 300); });
// P1 Sweden 1920, poet & songwriter
sh(1, 0, (t, u, lt) => { camPath([150, 620, 1.05], [200, 640, 1.2], u); interior(t); L(1, () => { jn(DAN, 120, 1000, 500, pose('write', t, { kneeL: 1.4, kneeR: 1.4, legL: -1.4, legR: -1.4, bob: -55 }), 'smile', t); notebook(260, 712, 0.25, 0, ['~ ~ ~'], {}); });
  card(['SUECIA · 1920', 'POETA'], seg(lt, 0.1, 0.4), '#f4ecd8', 300); for (let k = 0; k < 3; k++) screen(() => note(820, 900, 1, t, k)); });
// P2 grew up in Dalarna forests, kilns and cabins (pan)
sh(2, 0, (t, u, lt) => { camPath([-500, 640, 0.8], [400, 660, 0.9], u); forest(t, { kiln: 700, cabin: -450 }); L(1, () => { jn(DANW, lerp(-250, 450, u), 1000, 480, pose('walk', t), 'smile', t); }); L(0.1, () => birds(t, -1400, -400, 5, 1)); });
// P3 tended the kiln at night with a sooty lantern
sh(3, 0, (t, u, lt) => { camPath([60, 700, 1.0], [60, 720, 1.2], u); forest(t, { night: 1, kiln: 380 }); L(1, () => { jn(DANW, -200, 1000, 500, pose('sit', t), 'neutral', t); lantern(0, 1000, 1.1, t, 1); rr(-330, 925, 260, 75, 20); ol('#6a4a32', 5); }); });
// P4 from those nights came his famous poems
sh(4, 0, (t, u, lt) => { camPath([200, 680, 1.2], [260, 700, 1.45], u); interior(t); L(1, () => { jn(DAN, 120, 1000, 500, pose('write', t, { kneeL: 1.4, kneeR: 1.4, legL: -1.4, legR: -1.4, bob: -55, elbR: 1.6 + Math.sin(t * 9) * 0.2 }), 'happy', t); });
  screen(() => { for (let k = 0; k < 4; k++) { const ph = clamp(lt * 0.5 - k * 0.15); if (ph <= 0) continue; g.save(); g.translate(lerp(W * 0.6, 160 + k * 260, easeOut(ph)), lerp(1100, 300 + (k % 2) * 160, easeOut(ph))); g.rotate((k - 1.5) * 0.2); rr(-100, -130, 200, 260, 8); ol('#f4ecd8', 5); for (let i = 0; i < 5; i++) line([[-70, -80 + i * 40], [60 - (i % 2) * 30, -80 + i * 40]], 5, '#7a7068'); g.restore(); } }); });
// P5 his verses are still sung today
sh(5, 0, (t, u, lt) => { camPath([0, 760, 1.0], [0, 780, 1.12], u); forest(t, { cabin: 700 }); L(1, () => { for (let i = 0; i < 6; i++) jn(CROWD[i], -700 + i * 240 + (i > 2 ? 140 : 0), 1000, 470, pose(i % 2 ? 'clap' : 'stand', t + i), i % 2 ? 'laugh' : 'talk', t, { talk: true, flip: i > 2 });
    jn({ ...CROWD[7], hat: 'cap' }, 70, 1000, 500, pose('carry', t), 'happy', t); accordion(70, 760, 0.9, t); });
  for (let k = 0; k < 5; k++) screen(() => note(200 + k * 170, 700, 1, t, k)); });
// P6 September: travels to Stockholm to find newspaper work
sh(6, 0, (t, u, lt) => { const x = lerp(-900, 500, u); camTo(x + 60, 740, 1.0); street(t, { sign: 700 }); L(1, () => { for (let i = 0; i < 4; i++) jn(CROWD[i + 3], -1800 + i * 900 + t * 60, 1000, 470, pose('walk', t + i), 'neutral', t); jn(DANW, x, 1000, 500, pose('walk', t, { armR: -0.1 }), 'determined', t); suitcase(x - 60, 760, 0.9); });
  card(['ESTOCOLMO'], seg(lt, 0.1, 0.4), '#f4ecd8', 260); });
// P7 Hotel Hellman, room eleven
sh(7, 0, (t, u, lt) => { camPath([0, 560, 0.85], [-60, 640, 1.0], u); lobby(t, {}); L(1, () => jn(DANW, -300, 1000, 500, pose('stand', t), 'smile', t, { talk: true })); });
sh(7, 0.55, (t, u, lt) => { camPath([80, 620, 1.2], [100, 640, 1.35], u); lobby(t, { taken: 1, cp: 'point', cpx: { armR: -1.6 }, ce: 'smile' }); L(1, () => { const kx = lerp(240, 90, easeOut(seg(lt, 0, 0.5))); g.save(); g.translate(kx, 700); circ(0, 0, 22); ol('#d9b25a', 6); line([[0, 22], [0, 90]], 10, '#d9b25a'); rr(-40, 90, 80, 60, 8); ol('#f4ecd8', 5); txt('11', 0, 121, 38, '#8a2a2a', 0); g.restore(); jn(DANW, -110, 1000, 500, pose('point', t, { armR: -1.2 }), 'happy', t); }); });
// P8 problem: bedbugs
sh(8, 0, (t, u, lt) => { camPath([0, 760, 1.0], [0, 760, 1.7], u, easeIn); room(t, { bugs: Math.min(10, Math.floor(lt * 5) + 2) }); });
// P9 staff used a strong poison: cyanide gas
sh(9, 0, (t, u, lt) => { camPath([150, 700, 0.95], [100, 700, 1.1], u); room(t, { gas: easeOut(seg(lt, 0.2, 1.2)), bugs: 3 }); L(1, () => { jn(STAFF, 450, 1000, 520, pose('carry', t), 'neutral', t, { flip: true }); mask(450, 1000, 520, true); canister(330, 1000, 0.9, t, 0); });
  card(['GAS DE', 'CIANURO'], seg(lt, 0.35, 0.7), '#e8f4d8', 300); });
// P10 the room had to be aired out thoroughly
sh(10, 0, (t, u, lt) => { camPath([-560, 520, 1.15], [-560, 520, 1.25], u); room(t, { open: ease(seg(lt, 0.3, 1.2)), gas: 1 - seg(lt, 0.6, 2.2) }); card(['VENTILAR'], seg(lt, 0, 0.3), '#f4ecd8', 300); check(W / 2 + 330, 300, 1, true, seg(lt, 1.0, 1.3)); });
// P11 nobody did it properly
sh(11, 0, (t, u, lt) => { camPath([-100, 620, 0.9], [-100, 640, 1.0], u); room(t, { open: 0, gas: 0.5 }); L(1, () => jn(STAFF, lerp(-200, 900, ease(seg(lt, 0.2, 2.2))), 1000, 520, pose('walk', t), 'neutral', t, { flip: false })); card(['VENTILAR'], 1, '#f4ecd8', 300); check(W / 2 + 330, 300, 1, false, seg(lt, 0.3, 0.6)); });
// P12 Dan enters, closes the door... lies down
sh(12, 0, (t, u, lt) => { camPath([0, 620, 0.85], [0, 640, 0.95], u); const k = seg(lt, 0, 1.0); corridor(t, { open: k < 1 ? 0.8 : lerp(0.8, 0, seg(lt, 1.0, 1.4)) }); if (k < 1) L(1, () => jn(DANW, lerp(-500, -10, ease(k)), 1000, 520, pose('walk', t), 'smile', t)); });
sh(12, 0.55, (t, u, lt) => { camPath([0, 720, 1.1], [0, 720, 1.25], u); room(t, { dark: 1, gas: 0.25, chair: 1 }); L(1, () => { g.save(); g.translate(330, 655); g.rotate(-Math.PI / 2); person(0, 0, 600, DAN, pose('stand', t), { expr: 'closed', shadow: false }, t); g.restore(); rr(-180, 620, 560, 90, 18); ol('#7a8aa8', 6); }); screen(() => { g.fillStyle = 'rgba(10,10,30,0.35)'; g.fillRect(0, 0, W, H); }); });
// P13 the next day, he doesn't come out
sh(13, 0, (t, u, lt) => { camPath([-200, 600, 0.85], [0, 620, 0.95], u); corridor(t, { clock: 9 + u * 2 }); L(1, () => jn(MAID, lerp(-900, 900, u), 1000, 480, pose('walk', t), 'neutral', t, { look: 0.6 })); });
// P14 hours pass; at 3 p.m. they open the door
sh(14, 0, (t, u, lt) => { camPath([-420, 520, 1.3], [-420, 520, 1.5], u); corridor(t, { clock: 11 + easeIn(u) * 4 }); screen(() => speedLines(t, 'r', 0.3)); });
sh(14, 0.45, (t, u, lt) => { camPath([0, 640, 0.9], [0, 660, 1.1], u); corridor(t, { open: ease(seg(lt, 0.1, 0.7)) }); L(1, () => { jn(CLERK, -360, 1000, 520, pose(lt < 0.6 ? 'point' : 'shock', t), lt < 0.6 ? 'neutral' : 'shock', t); jn(MAID, 380, 1000, 480, pose(lt < 0.6 ? 'stand' : 'cover', t), lt < 0.6 ? 'neutral' : 'scared', t, { flip: true }); }); shakeAt(t, t - lt + 0.7, 18); });
// P15 Dan never woke up. He was thirty-two. (empty chair, notebook, lantern)
sh(15, 0, (t, u, lt) => { fx({ sepia: 0.6 }); camPath([560, 660, 1.2], [600, 640, 1.45], u); room(t, { chair: 1, open: 0, blanket: true }); L(1, () => { lantern(540, 762, 0.7, t, 0); g.save(); g.translate(620, 755); rr(-60, -10, 120, 14, 4); ol('#5a3a22', 4); g.restore(); });
  card(['1888 – 1920'], seg(lt, 0.3, 0.7), '#f4ecd8', 300); });
// P16 survived cold, hunger and loneliness of the forest
sh(16, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 660, 1.15], u); forest(t, { snow: 1, kiln: -600 }); L(1, () => jn(DANW, lerp(400, -100, u), 1000, 520, pose('walk', t, { lean: 0.15 }), 'determined', t, { flip: true })); screen(() => { frost(t); wind(t, 10, 1); }); });
// P17 ...and a hotel bed in the capital beat him
sh(17, 0, (t, u, lt) => { camPath([0, 780, 0.9], [0, 760, 1.5], u, easeIn); room(t, { dark: 1, gas: 0.6, bugs: 2, blanket: true }); shakeAt(t, t - lt + 0.2, 10); });
// P18 fumigated to kill bedbugs... and killed a poet (a bug strolls out under the door; notebook left behind)
sh(18, 0, (t, u, lt) => { camPath([0, 900, 1.3], [80, 900, 1.5], u); corridor(t, {}); L(1, () => { bug(lerp(-60, 500, u), 975, 1.4, t, 3); }); });
sh(18, 0.55, (t, u, lt) => { fx({ sepia: 0.5 }); camPath([0, 0, 1], [0, 0, 1], u); g.fillStyle = '#3a2a1e'; g.fillRect(0, 0, W, H); screen(() => notebook(W / 2, H / 2, lerp(1.4, 1.55, u), -0.05, ['Dan', 'Andersson', '1920'], { k: 1 })); });
// P19 do you check the room before sleeping?
sh(19, 0, (t, u, lt) => { camPath([0, 720, 1.0], [0, 740, 1.15], u); room(t, { dark: 1, bugs: 3, blanket: true }); screen(() => { g.save(); const bx = W / 2 + Math.sin(t * 1.4) * 260, by = 1060 + Math.cos(t * 1.1) * 90; g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(30,30,50,0.55)'; g.fillRect(0, 0, W, H); g.restore(); g.save(); g.globalAlpha = 0.35; circ(bx, by, 260); ol('#fff6c8', 0); g.restore(); });
  card(['¿REVISAS', 'EL CUARTO?'], seg(lt, 0.1, 0.4), '#f4ecd8', 320); });

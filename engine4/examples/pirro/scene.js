// Pirro de Epiro — "victoria pírrica"; muerto en Argos (272 a.C.) tras recibir una teja lanzada desde un techo por la madre de un joven argivo (Plutarco, Vida de Pirro 21 y 34) (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, clouds, birds, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const PYR = { skin: '#e8b98f', hair: '#5a3b22', hairStyle: 'curly', beard: true, coat: '#b8282f', pants: '#e8dcc0', shoes: '#7a5a3a', seed: 1 };
const ROM = (i) => ({ skin: ['#f2c9a0', '#e0a97f', '#c98e62'][i % 3], hair: '#2b1d14', hairStyle: 'side', coat: '#9a2f2f', pants: '#c9b48a', shoes: '#4a3020', seed: 10 + i });
const EPI = (i) => ({ skin: ['#e0a97f', '#f2c9a0', '#c98e62', '#f5d2b3'][i % 4], hair: '#3a2a1a', hairStyle: 'curly', coat: '#c9a24a', pants: '#7a5a3a', shoes: '#4a3020', mustache: i % 2 === 0, seed: 20 + i });
const ARG = (i) => ({ skin: ['#f5d2b3', '#e0a97f', '#c98e62', '#f2c9a0'][i % 4], hair: ['#141414', '#5a3b22', '#2b1d14', '#7a5a3a'][i % 4], hairStyle: 'side', coat: '#2f4a7a', pants: '#c9b48a', shoes: '#4a3020', seed: 30 + i });
const BOY = { skin: '#f5d2b3', hair: '#2b1d14', hairStyle: 'curly', coat: '#2f5a9a', pants: '#e8dcc0', shoes: '#4a3020', seed: 40 };
const MOM = { skin: '#e8b98f', hair: '#b8b8b8', hairStyle: 'bun', dress: true, coat: '#7a4a8a', shoes: '#4a3020', seed: 41 };
const WOM = [{ skin: '#c98e62', hair: '#2b1d14', hairStyle: 'bun', dress: true, coat: '#4a7a5a', shoes: '#4a3020', seed: 42 }, { skin: '#f2c9a0', hair: '#7a5a3a', hairStyle: 'bun', dress: true, coat: '#c97a3a', shoes: '#4a3020', seed: 43 }];
const FLOOR = 900;
const BRONZE = '#c9973a';
// ---------- head-wear: draws fn at the head centre (units of a 300-tall rig) ----------
function at(x, y, h, P, flip, fn) { const sc = h / 300, hy = y - (P.jump || 0) * sc; const top = -93 - (P.bob || 0) * 0.3 - 90 - 51 * 0.85;
  g.save(); g.translate(x, hy); g.rotate((flip ? -1 : 1) * (P.lean || 0)); g.translate(0, top * sc); g.scale(sc * (flip ? -1 : 1), sc); fn(); g.restore(); }
function helmet(col = BRONZE, crest = '#b8282f') { g.beginPath(); g.moveTo(-60, 6); g.arc(0, 0, 60, Math.PI * 1.02, -0.02); g.lineTo(60, 6); g.lineTo(44, 10); g.lineTo(40, -14); g.lineTo(-40, -14); g.lineTo(-44, 10); g.closePath(); ol(col, 7);
  if (crest) { g.beginPath(); g.moveTo(-70, -40); g.quadraticCurveTo(0, -150, 75, -30); g.quadraticCurveTo(0, -95, -70, -40); ol(crest, 6); } }
function diadem() { rr(-56, -34, 112, 16, 6); ol('#f2c23a', 4); circ(0, -26, 9); ol('#d0302f', 3); }
const PERS = (x, y, h, d, P, s, t, flip = false, hat = 'helm', hc) => { person(x, y, h, d, P, s, t, flip); if (hat === 'helm') at(x, y, h, P, flip, () => helmet(BRONZE, hc ?? '#b8282f')); else if (hat === 'rom') at(x, y, h, P, flip, () => helmet('#b8bcc4', '#d0302f')); else if (hat === 'arg') at(x, y, h, P, flip, () => helmet('#a8afb8', '#2f4a7a')); else if (hat === 'crown') at(x, y, h, P, flip, diadem); };
const spear = (x, y, h, a = -0.15) => { g.save(); g.translate(x, y); g.rotate(a); line([[0, 0], [0, -h]], 10 * h / 520, '#6b4a26'); poly([[-12, -h], [12, -h], [0, -h - 50]]); ol('#cfd6dc', 4); g.restore(); };
const shield = (x, y, r, col = BRONZE) => { circ(x, y, r); ol(col, 7); circ(x, y, r * 0.35); ol('#9a7428', 5); };
// ---------- animals (copied rigs) ----------
function elephant(x, y, s, t, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); if (o.flip) g.scale(-1, 1); g.rotate(o.tilt || 0);
  const ph = t * 5 * (o.walk ?? 1), skin = '#a7a2a0', dk = '#85808a';
  for (const [lx, k] of [[-190, 0], [160, 2]]) { g.save(); g.translate(lx, -250); g.rotate(Math.sin(ph + k + 1.5) * 0.18 * ((o.walk ?? 1) ? 1 : 0)); rr(-48, -20, 96, 275, 30); ol(dk, 7); g.restore(); }
  line([[-330, -470], [-390 + Math.sin(t * 4) * 15, -300]], 8); circ(-392 + Math.sin(t * 4) * 15, -290, 12); ol('#5a5560', 4);
  ell(0, -450, 340, 220); ol(skin, 8);
  g.beginPath(); g.moveTo(-250, -600); g.quadraticCurveTo(0, -690, 230, -600); g.lineTo(250, -340); g.quadraticCurveTo(0, -300, -270, -340); g.closePath(); ol('#b8282f', 7); for (let k = 0; k < 9; k++) { circ(-240 + k * 60, -345 + Math.sin(k) * 6, 14); ol('#f2c23a', 4); }
  if (o.tower) { const ty = -(o.towerLift || 0), tx = -40; g.save(); g.translate(0, ty); g.rotate(o.towerRot || 0); rr(tx - 150, -920, 300, 300, 8); ol('#a8743f', 7); for (let k = 0; k < 5; k++) line([[tx - 150 + k * 75, -915], [tx - 150 + k * 75, -625]], 3, '#6b4a26'); for (let k = 0; k < 5; k++) { rr(tx - 158 + k * 66, -960, 50, 46, 4); ol('#a8743f', 6); } g.restore(); }
  g.save(); g.translate(280, -540); g.rotate(Math.sin(ph * 0.5) * 0.04 + (o.rear || 0) * -0.4);
  ell(-40, 20, 120, 150); ol(dk, 7); circ(60, 0, 150); ol(skin, 8);
  const tw = Math.sin(t * 2.2) * 0.25 + (o.rear || 0) * -1.2; g.beginPath(); g.moveTo(140, 40); g.bezierCurveTo(230, 120 + tw * 80, 210 + tw * 120, 300, 260 + tw * 220, 380 - Math.abs(tw) * 160); g.lineTo(215 + tw * 220, 390 - Math.abs(tw) * 160); g.bezierCurveTo(160 + tw * 100, 300, 170, 150, 80, 100); g.closePath(); ol(skin, 7);
  g.beginPath(); g.moveTo(120, 90); g.quadraticCurveTo(210, 150, 260, 90); g.lineTo(250, 110); g.quadraticCurveTo(200, 165, 115, 115); g.closePath(); ol('#f4efe2', 5);
  circ(95, -30, 13); ol(OUT, 0); circ(91, -34, 4); ol('#fff', 0);
  g.restore();
  for (const [lx, k] of [[-150, 0.5], [200, 2.5]]) { g.save(); g.translate(lx, -250); g.rotate(Math.sin(ph + k) * 0.18 * ((o.walk ?? 1) ? 1 : 0)); rr(-52, -30, 104, 285, 30); ol(skin, 7); for (let j = -1; j <= 1; j++) { ell(j * 28, 248, 14, 9); ol('#f4efe2', 3); } g.restore(); }
  g.restore();
}
function horse(x, y, s, t, o = {}) { const v = o.v ?? 1, ph = t * 9 * v, col = o.col || '#f2ece0', dk = o.dk || '#c9c0b0';
  g.save(); g.translate(x, y); g.scale(s, s); if (o.flip) g.scale(-1, 1); const bob = Math.abs(Math.sin(ph)) * 14 * v; g.translate(0, -bob); g.rotate(o.tilt || 0);
  const leg = (lx, k, c) => { const a = Math.sin(ph + k) * 0.55 * v + (o.rear ? -0.6 : 0) * (lx > 0 ? 1 : 0); g.save(); g.translate(lx, -150); g.rotate(a); rr(-13, -10, 26, 90, 10); ol(c, 6); g.translate(0, 78); g.rotate(Math.max(0, Math.sin(ph + k + 1)) * 0.9 * v); rr(-11, -6, 22, 84, 9); ol(c, 6); rr(-14, 70, 28, 16, 4); ol('#222', 5); g.restore(); };
  leg(-95, 0.0, dk); leg(85, 2.2, dk);
  line([[-140, -205], [-205 + Math.sin(t * 6) * 18, -110]], 22, OUT); line([[-140, -205], [-205 + Math.sin(t * 6) * 18, -110]], 14, '#8a7a6a');
  ell(0, -190, 150, 66); ol(col, 7);
  g.save(); g.translate(115, -215); g.rotate(0.5 + Math.sin(ph) * 0.06 * v - (o.rear ? 0.5 : 0)); for (let k = 0; k < 5; k++) { ell(-30 - Math.sin(t * 7 + k) * 5, -140 + k * 30, 16, 22); ol('#8a7a6a', 4); } rr(-32, -165, 66, 190, 28); ol(col, 7);
  poly([[-14, -150], [-4, -200], [10, -155]]); ol(col, 5); ell(45, -140, 78, 36, 0.55); ol(col, 7); circ(14, -150, 6); ol(OUT, 0); circ(98, -105, 5); ol(OUT, 0); g.restore();
  if (o.saddle !== false) { rr(-55, -262, 100, 30, 10); ol(o.cloth || '#b8282f', 5); rr(-40, -240, 70, 70, 6); ol('#f2c23a', 4); }
  leg(-70, 3.1, col); leg(110, 1.2, col);
  g.restore(); return [x - 5 * s * (o.flip ? -1 : 1), y - (262 + bob) * s];
}
const rideP = (t, ex = {}) => pose('stand', t, Object.assign({ legL: -0.7, legR: -0.5, kneeL: 1.1, kneeR: 1.0, armL: 0.9, armR: -0.9, elbL: -1.0, elbR: 1.0, lean: -0.05 }, ex));
function rider(sad, h, t, s = {}, P, flip = false, hat = 'helm') { const hp = 93 * h / 300; PERS(sad[0], sad[1] + hp, h, PYR, P || rideP(t), { expr: 'determined', look: 1, ...s }, t, flip, hat); }
// ---------- props ----------
function tile(x, y, s, a = 0, broken = false) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  if (!broken) { g.beginPath(); g.moveTo(-60, 30); g.quadraticCurveTo(0, -40, 60, 30); g.lineTo(46, 34); g.quadraticCurveTo(0, -20, -46, 34); g.closePath(); ol('#c0623a', 5); line([[-30, 0], [-26, 20]], 3, 'rgba(60,20,10,0.5)'); }
  else { poly([[-70, 20], [-10, -14], [-4, 24]]); ol('#c0623a', 5); poly([[10, -10], [74, 18], [8, 26]]); ol('#b05530', 5); }
  g.restore(); }
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #62', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function caption2(a, b, lt, col = '#ffd23f') { screen(() => { g.globalAlpha = seg(lt, 0.15, 0.45); txt(a, W / 2, 330, 80, '#fff', 14); if (b) txt(b, W / 2, 430, 54, col, 12); g.globalAlpha = 1; }); }
function flash(k, col = '255,245,220') { if (k <= 0) return; screen(() => { g.fillStyle = `rgba(${col},${k})`; g.fillRect(0, 0, W, H); }); }
function column(x, y, h, s = 1) { rr(x - 34 * s, y - h, 68 * s, h, 4); ol('#f4ecd8', 6); for (let k = -1; k <= 1; k++) line([[x + k * 16 * s, y - h + 30], [x + k * 16 * s, y - 20]], 3, 'rgba(120,100,80,0.4)'); rr(x - 52 * s, y - h - 26 * s, 104 * s, 28 * s, 4); ol('#efe4cc', 5); rr(x - 50 * s, y - 24 * s, 100 * s, 24 * s, 4); ol('#efe4cc', 5); }
function torch(x, y, t) { line([[x, y], [x, y - 120]], 10, '#6b4a26'); const f = Math.sin(t * 14) * 8; g.beginPath(); g.moveTo(x - 24, y - 120); g.quadraticCurveTo(x - 30 + f, y - 190, x + f * 0.5, y - 230); g.quadraticCurveTo(x + 30 - f, y - 190, x + 24, y - 120); g.closePath(); ol('#ff9a2a', 4); circ(x, y - 150, 14); ol('#ffe27a', 0);
  const gr = g.createRadialGradient(x, y - 160, 0, x, y - 160, 380); gr.addColorStop(0, 'rgba(255,190,90,0.35)'); gr.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = gr; g.fillRect(x - 380, y - 540, 760, 760); }
// ---------- sets ----------
const NIGHT = (t) => { sky('#121a3a', '#33305a'); L(0.05, () => { for (let i = 0; i < 40; i++) { circ(-1400 + R(i) * 2800, -1000 + R(i + 3) * 1000, 3 + R(i + 1) * 4); g.fillStyle = `rgba(255,255,230,${0.5 + 0.5 * Math.sin(t * 2 + i)})`; g.fill(); } circ(-450, -760, 80); ol('#f4f0d8', 5); }); };
function palace(t) { g.fillStyle = '#5a3a2a'; g.fillRect(0, 0, W, H); L(0.5, () => { g.fillStyle = '#d8c4a0'; g.fillRect(-3000, -2400, 6000, 3300); for (let i = 0; i < 4; i++) { rr(-1500 + i * 900, -500, 140, 700, 8); ol('#8a2b2b', 6); const s2 = Math.sin(t * 1.5 + i) * 10; poly([[-1500 + i * 900, -500], [-1360 + i * 900, -500], [-1360 + i * 900 + s2, 250], [-1430 + i * 900, 170], [-1500 + i * 900 + s2, 250]]); ol('#b8282f', 5); } });
  L(1, () => { g.fillStyle = '#b89a70'; g.fillRect(-5000, FLOOR, 10000, 4000); line([[-5000, FLOOR], [5000, FLOOR]], 6); for (let i = 0; i < 30; i++) line([[-3000 + i * 200, FLOOR], [-3000 + i * 260, FLOOR + 900]], 4, 'rgba(60,40,20,0.25)'); for (let i = 0; i < 6; i++) column(-1500 + i * 600, FLOOR, 1250, 1.3); }); }
function sea(t) { sky('#8ec5e8', '#f2e6cc'); L(0.1, () => clouds(t, -1000, 5)); L(0.2, () => { g.fillStyle = '#9ab07a'; g.beginPath(); g.moveTo(900, 330); g.quadraticCurveTo(1500, 120, 2600, 330); g.fill(); });
  L(0.3, () => { g.fillStyle = '#3f72a8'; g.fillRect(-5000, 300, 10000, 4000); for (let i = 0; i < 30; i++) { const xx = ((R(i) * 6000 + t * 80) % 6000) - 3000, yy = 360 + R(i + 2) * 1200; line([[xx, yy], [xx + 60, yy - 10 + Math.sin(t * 3 + i) * 6], [xx + 120, yy]], 5, 'rgba(255,255,255,0.6)'); } }); }
function ship(x, y, s, t) { g.save(); g.translate(x, y + Math.sin(t * 1.6) * 10); g.rotate(Math.sin(t * 1.2) * 0.03); g.scale(s, s);
  elephant(-60, -100, 0.55, t, { walk: 0 }); poly([[-620, -100], [620, -100], [500, 100], [-500, 100]]); ol('#6b4220', 8); for (let k = 0; k < 7; k++) { line([[-420 + k * 140, 60], [-470 + k * 140 + Math.sin(t * 4 + k) * 30, 200]], 8, '#4a2a14'); }
  line([[300, -100], [300, -900]], 12, '#4a2a14'); poly([[120, -860], [470, -860], [500, -380], [100, -380]]); ol('#f4ecd8', 7); circ(300, -620, 70); ol('#b8282f', 0); g.restore(); }
function plain(t, o = {}) { sky(o.top || '#8ec5e8', o.bot || '#f6dfb0'); L(0.05, () => { circ(420, -700, 110); ol(o.sun || '#fff3c4', 0); }); L(0.1, () => clouds(t, -900, 4));
  L(0.25, () => { g.fillStyle = '#9ab07a'; g.beginPath(); g.moveTo(-3000, 700); for (let i = 0; i <= 12; i++) g.lineTo(-3000 + i * 500, 420 + Math.sin(i * 1.7) * 110); g.lineTo(3000, 2000); g.lineTo(-3000, 2000); g.closePath(); ol('#9ab07a', 5); });
  L(0.5, () => { for (let i = 0; i < 8; i++) tree(-2400 + i * 640, 760, 1.6 + R(i) * 0.6, i + 3, t); });
  L(1, () => { g.fillStyle = '#c9b27a'; g.fillRect(-6000, FLOOR, 12000, 4000); line([[-6000, FLOOR], [6000, FLOOR]], 6); for (let i = 0; i < 50; i++) { ell(-4000 + R(i) * 8000, FLOOR + 40 + R(i + 1) * 500, 40, 8); g.fillStyle = '#b39a64'; g.fill(); } }); }
function tent(t) { sky('#e8906a', '#f6c890'); L(0.05, () => { circ(-300, -100, 140); ol('#ffd98a', 0); }); L(0.25, () => { g.fillStyle = '#7a8a5a'; g.fillRect(-3000, 500, 6000, 2000); for (let i = 0; i < 5; i++) { poly([[-2000 + i * 900, 600], [-1700 + i * 900, 300], [-1400 + i * 900, 600]]); ol('#d8c8a0', 5); } });
  L(1, () => { g.fillStyle = '#a89060'; g.fillRect(-6000, FLOOR, 12000, 4000); line([[-6000, FLOOR], [6000, FLOOR]], 6); poly([[-900, FLOOR], [0, -500], [900, FLOOR]]); ol('#e8dcc0', 8); poly([[-260, FLOOR], [0, 100], [260, FLOOR]]); ol('#5a4030', 6); line([[0, -500], [0, -700]], 8); poly([[0, -700], [140, -660 + Math.sin(t * 5) * 10], [0, -620]]); ol('#b8282f', 5); }); }
function walls(t, night) { if (night) NIGHT(t); else { sky('#7a6aa8', '#f2a86a'); L(0.05, () => { circ(0, 300, 160); ol('#ffcf7a', 0); }); }
  L(0.3, () => { g.fillStyle = night ? '#2a2a4a' : '#8a7a8a'; g.beginPath(); g.moveTo(-3000, 500); for (let i = 0; i <= 10; i++) g.lineTo(-3000 + i * 600, 260 + Math.sin(i * 2.1) * 140); g.lineTo(3000, 2000); g.lineTo(-3000, 2000); g.closePath(); g.fill(); poly([[200, 300], [520, 60], [840, 300]]); ol(night ? '#3a3a5a' : '#9a8a9a', 5); rr(470, 80, 100, 60, 6); ol(night ? '#5a5a7a' : '#efe4cc', 4); });
  L(1, () => { const wc = night ? '#6a6480' : '#cdb48a'; g.fillStyle = night ? '#3a3a4a' : '#a89060'; g.fillRect(-6000, FLOOR, 12000, 4000); line([[-6000, FLOOR], [6000, FLOOR]], 6);
    rr(-3000, -420, 2640, FLOOR + 420, 2); ol(wc, 7); rr(360, -420, 2640, FLOOR + 420, 2); ol(wc, 7); for (let i = 0; i < 26; i++) { rr(-3000 + i * 240, -500, 140, 90, 4); ol(wc, 6); }
    for (let r = 0; r < 8; r++) for (let i = 0; i < 24; i++) line([[-3000 + i * 250 + (r % 2) * 125, -380 + r * 160], [-3000 + i * 250 + (r % 2) * 125, -260 + r * 160]], 3, 'rgba(40,30,40,0.3)');
    rr(-360, 80, 720, FLOOR - 80, 2); ol(night ? '#141428' : '#3a2a20', 6); g.beginPath(); g.moveTo(-360, 80); g.lineTo(-360, -60); g.lineTo(360, -60); g.lineTo(360, 80); ol(wc, 7); rr(-400, -140, 800, 90, 4); ol(night ? '#7a7490' : '#d8c4a0', 7); }); }
function street(t, o = {}) { if (o.night) NIGHT(t); else { sky(o.top || '#f2b48a', o.bot || '#fbe6c4'); L(0.05, () => { circ(-500, -500, 120); ol('#ffe9a8', 0); }); L(0.1, () => clouds(t, -1000, 3)); }
  L(0.4, () => { for (let i = 0; i < 9; i++) { const x = -2400 + i * 560, h = 500 + R(i + 4) * 300; rr(x, 640 - h, 500, h, 2); ol(['#efe4cc', '#e8d4b0', '#f4ecd8'][i % 3], 6); poly([[x - 30, 640 - h], [x + 530, 640 - h], [x + 250, 640 - h - 140]]); ol('#c0623a', 6); for (let k = 0; k < 2; k++) { rr(x + 80 + k * 240, 640 - h + 120, 90, 120, 6); ol(o.night ? (R(i * 3 + k) > 0.5 && (o.lights ?? 0) > R(i + k) ? '#ffd98a' : '#2a2a40') : '#5a4030', 5); } } });
  L(1, () => { g.fillStyle = '#b8a888'; g.fillRect(-6000, FLOOR - 40, 12000, 4000); line([[-6000, FLOOR - 40], [6000, FLOOR - 40]], 6); for (let i = 0; i < 60; i++) { rr(-5000 + R(i) * 10000, FLOOR + R(i + 1) * 600, 70, 30, 8); ol('#a89878', 3); } }); }
// rooftop: flat roof edge + tiled slope; roof line at RY (world), street below off-frame
const RY = 700;
function roof(t, o = {}) { sky(o.top || '#f2b48a', o.bot || '#fbe6c4'); L(0.05, () => { circ(500, -650, 120); ol('#ffe9a8', 0); }); L(0.1, () => clouds(t, -1000, 3));
  L(0.35, () => { for (let i = 0; i < 7; i++) { const x = -2200 + i * 700; rr(x, 300 - R(i) * 200, 520, 1200, 2); ol(['#efe4cc', '#e8d4b0'][i % 2], 6); poly([[x - 30, 300 - R(i) * 200], [x + 550, 300 - R(i) * 200], [x + 260, 160 - R(i) * 200]]); ol('#c0623a', 6); } });
  L(1, () => { rr(-3000, RY, 6000, 2000, 2); ol('#efe4cc', 7); poly([[-3000, RY], [3000, RY], [3000, RY - 60], [-3000, RY - 60]]); ol('#c0623a', 6); for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(-3000 + i * 150 + 75, RY - 60, 75, Math.PI, 0); ol('#c0623a', 5); } rr(-3000, RY + 120, 6000, 30, 2); ol('#d8c4a0', 5); }); }
function dict(t) { g.fillStyle = '#3a2a20'; g.fillRect(0, 0, W, H); L(1, () => { rr(-520, -150, 1040, 1240, 30); ol('#f4ecd8', 10); for (const y of [-150, 1090]) { rr(-560, y - 50, 1120, 100, 50); ol('#d8c4a0', 8); } }); }
// ---------- shots ----------
// P0 hook: the king of the most expensive victory… and a roof tile
sh(0, 0, (t, u, lt) => { camP0(u); street(t); L(1, () => { const sd = horse(80, FLOOR + 60, 1.7, t, { v: 0.4 }); rider(sd, 470, t, { expr: 'smug', look: 0.6 }); for (let i = 0; i < 3; i++) PERS(-560 + i * 140, FLOOR + 80, 430, EPI(i), pose('proud', t + i), { expr: 'happy' }, t, false, 'helm', '#2a2a2a'); }); tag(); popText('LA VICTORIA', 420, lt, 0.2, '#fff', 100); popText('MÁS CARA', 540, lt, 0.5, '#ffd23f', 120); });
function camP0(u) { camPath([0, 480, 0.85], [60, 420, 1.0], u); }
sh(0, 0.6, (t, u, lt) => { camPath([0, 300, 1.05], [0, 380, 1.25], u); roof(t); L(1, () => { const k = ease(seg(lt, 0.2, 0.7)); PERS(80, RY - 60, 520, MOM, pose('stand', t, { armL: 2.6 - k * 0.2, armR: -2.6 + k * 0.2, elbL: 0.4, elbR: -0.4 }), { expr: 'angry' }, t, false, null); tile(80, RY - 60 - 520 * 1.08 - 10, 2.4, 0); }); popText('VS. UNA TEJA', 1560, lt, 0.2, '#ff8a2a', 110); });
// P1 Pyrrhus, king of Epirus, most feared general
sh(1, 0, (t, u, lt) => { camPath([0, 520, 0.9], [0, 470, 1.15], u); palace(t); L(1, () => { PERS(0, FLOOR + 120, 600, PYR, pose('proud', t), { expr: 'smug', look: 0 }, t, false, 'crown'); for (const sx of [-1, 1]) { PERS(sx * 330, FLOOR + 140, 460, EPI(sx + 1), pose('stand', t), { expr: 'determined', look: -sx * 0.5 }, t, sx > 0); spear(sx * 330 - sx * 100, FLOOR + 120, 520); } }); caption2('PIRRO', 'REY DE EPIRO', lt); });
// P2 crosses the sea to Italy with war elephants
sh(2, 0, (t, u, lt) => { camPath([-300, 360, 0.7], [300, 360, 0.72], u, (x) => x); sea(t); L(1, () => ship(lerp(-600, 600, u), 700, 1.0, t)); caption2('→ ITALIA', 'CON ELEFANTES', lt); });
// P3 Roman horses had never seen one: they panic and flee
sh(3, 0, (t, u, lt) => { camPath([-60, 560, 0.72], [120, 580, 0.78], u); plain(t); L(1, () => { const ex = lerp(-440, -260, u); elephant(ex, FLOOR + 60, 0.9, t, { tower: true, rear: Math.max(0, Math.sin(t * 3)) * 0.5 });
  for (let i = 0; i < 2; i++) { const hx = lerp(260 + i * 330, 1100 + i * 330, easeIn(seg(u, 0.25, 1))); const sd = horse(hx, FLOOR + 80 + i * 40, 1.25, t + i, { v: u > 0.25 ? 1.4 : 0.3, rear: u > 0.15 && u < 0.35, flip: u < 0.25, cloth: '#9a2f2f' }); const hp = 93 * 360 / 300; PERS(sd[0], sd[1] + hp, 360, ROM(i), rideP(t, { armL: 2.4, armR: -2.4 }), { expr: 'scared', look: -1 }, t, u < 0.25, 'rom'); } });
  popText('¡ELEFANTES!', 1580, lt, 0.2, '#ffd23f', 110); }, 1);
// P4 wins twice… but loses his best men (counter)
sh(4, 0, (t, u, lt) => { camPath([0, 520, 0.85], [0, 500, 1.0], u); plain(t, { top: '#c8a8a0', bot: '#f2d6b0' }); L(1, () => { for (let i = 0; i < 4; i++) { const P = pose(i % 2 ? 'sit' : 'cover', t + i, i % 2 ? {} : { armL: 0.2, elbL: 0 }); PERS(-380 + i * 220, FLOOR + 80 + (i % 2) * 40, 400, EPI(i), P, { expr: i % 2 ? 'sad' : 'worried', look: 0.3 }, t, i > 1); } PERS(400, FLOOR + 140, 540, PYR, pose('think', t), { expr: 'worried', look: -0.5 }, t, true); });
  screen(() => { const a = seg(lt, 0.1, 0.3), b = seg(lt, dur(4) * 0.45, dur(4) * 0.45 + 0.2); g.globalAlpha = a; txt('GANA ✔', W / 2 - 200, 330, 80, '#7ad37a', 14); if (lt > 0.8) txt('GANA ✔', W / 2 + 200, 330, 80, '#7ad37a', 14); g.globalAlpha = b; txt('−MILES DE HOMBRES', W / 2, 450, 70, '#ff5a4a', 12); g.globalAlpha = 1; }); });
// P5 "one more victory like this… and we are lost" (tent at dusk)
sh(5, 0, (t, u, lt) => { camPath([0, 400, 0.9], [0, 380, 1.3], u); tent(t); L(1, () => { PERS(-60, FLOOR + 140, 600, PYR, u < 0.5 ? pose('no', t) : pose('think', t, { armL: 1.2, elbL: -2.6 }), { expr: u < 0.5 ? 'worried' : 'sad', talk: true, look: 0.4 }, t, false, null); PERS(330, FLOOR + 160, 470, EPI(2), pose('stand', t), { expr: 'worried', look: -0.6 }, t, true); });
  popText('"OTRA VICTORIA ASÍ…', 420, lt, 0.3, '#fff', 74); popText('…Y ESTAMOS PERDIDOS"', 1580, lt, dur(5) * 0.55, '#ffd23f', 74); });
// P6 dictionary: "victoria pírrica"
sh(6, 0, (t, u, lt) => { camPath([0, 470, 0.9], [0, 470, 1.05], u); dict(t); L(1, () => { txt('VICTORIA', 0, 80, 120, '#1d1d24', 0); txt('PÍRRICA', 0, 220, 130, '#b8282f', 0); line([[-380, 320], [380, 320]], 6); txt('Ganar, pero perdiendo', 0, 430, 60, '#3a3030', 0, 'center', '700'); txt('demasiado.', 0, 510, 60, '#3a3030', 0, 'center', '700');
  const k = back(seg(u, 0.35, 0.6)); if (k > 0) { g.save(); g.translate(250, 780); g.rotate(-0.2); g.scale(k, k); circ(0, 0, 150); ol('rgba(184,40,47,0.15)', 8); txt('PIRRO', 0, 0, 64, '#b8282f', 0); g.restore(); } }); });
// P7 272 BC, attacks the Greek city of Argos (army marches at dusk towards the walls)
sh(7, 0, (t, u, lt) => { camPath([-1300, 560, 0.85], [-800, 560, 0.9], u); walls(t, false); L(1, () => { for (let i = 0; i < 5; i++) PERS(lerp(-2400, -1700, u) + i * 200, FLOOR + 80 + (i % 2) * 30, 360, EPI(i), pose('walk', t + i * 0.3), { expr: 'determined', look: 1 }, t, false); spear(lerp(-2400, -1700, u) + 4 * 200 + 60, FLOOR + 60, 420); elephant(lerp(-1500, -800, u), FLOOR + 60, 0.75, t, { tower: true }); }); caption2('272 a.C.', 'ARGOS, GRECIA', lt); });
// P8 enters at night in secret… elephants don't fit through the gate
sh(8, 0, (t, u, lt) => { camPath([-700, 420, 0.78], [-480, 380, 0.8], u); walls(t, true); L(1, () => { torch(-700, FLOOR - 60, t); const ex = lerp(-1300, -620, ease(seg(u, 0, 0.6))) - Math.max(0, Math.sin(seg(u, 0.6, 1) * Math.PI)) * 40; elephant(ex, FLOOR + 60, 0.95, t, { tower: true, walk: u < 0.6 ? 1 : 0 });
  for (let i = 0; i < 2; i++) PERS(-1150 - i * 180, FLOOR + 100, 380, EPI(i + 1), pose(u > 0.62 ? 'shock' : 'walk', t + i), { expr: u > 0.62 ? 'shock' : 'determined', look: 1 }, t, false); }); shakeAt(t, st(8) + dur(8) * 0.6, 26, 5); popText('¡NO CABEN!', 1580, lt, dur(8) * 0.62, '#ffd23f', 110); });
// P9 they take the towers off the elephants' backs: the noise wakes everyone (windows light up)
sh(9, 0, (t, u, lt) => { camPath([-200, 300, 0.7], [-100, 280, 0.76], u); street(t, { night: true, lights: seg(u, 0.35, 0.9) }); L(1, () => { torch(560, FLOOR - 60, t); const k = seg(u, 0.05, 0.4), d2 = seg(u, 0.4, 0.55); elephant(-120, FLOOR + 60, 0.9, t, { walk: 0, tower: d2 < 1, towerLift: k * 160 - d2 * 0, towerRot: d2 * 0.6 });
  for (let i = 0; i < 2; i++) PERS(-560 + i * 860, FLOOR + 100, 380, EPI(i), pose('stand', t, { armL: 2.6, armR: -2.6, elbL: 0.4, elbR: -0.4 }), { expr: 'pain', look: i ? -1 : 1 }, t, i > 0); if (d2 >= 1) { puff(-140, FLOOR + 40, 2.4, seg(u, 0.55, 0.95), '#8a8aa0'); } });
  if (u > 0.55) shakeAt(t, st(9) + dur(9) * 0.55, 40, 5); popText('¡CRASH!', 1580, lt, dur(9) * 0.55, '#ff8a2a', 130); }, 1);
// P10 dawn, streets fill with soldiers and shouting
sh(10, 0, (t, u, lt) => { const x = lerp(-500, 500, u); camTo(x, 480, 0.72); street(t, { top: '#c8a0c0', bot: '#fbd6b0' }); L(1, () => { for (let i = 0; i < 4; i++) PERS(x - 1000 + i * 240 + lerp(0, 700, u), FLOOR + 80 + (i % 2) * 30, 380, EPI(i), pose('run', t + i * 0.2), { expr: 'angry', look: 1 }, t, false); for (let i = 0; i < 4; i++) PERS(x + 1000 - i * 240 - lerp(0, 700, u), FLOOR + 90 + (i % 2) * 30, 380, ARG(i), pose('run', t + i * 0.3), { expr: 'angry', look: -1 }, t, true, 'arg');
  puff(x, FLOOR - 400, 1.2, (lt * 0.6) % 1, '#e8d8c0'); }); screen(() => speedLines(t, 'h', 0.25)); popText('¡CAOS!', 1580, lt, 0.4, '#ffd23f', 110); }, 1);
// P11 Pyrrhus on horseback fights a young man from Argos
sh(11, 0, (t, u, lt) => { camPath([40, 470, 0.95], [0, 450, 1.05], u); street(t); L(1, () => { const sw = Math.sin(t * 5); const sd = horse(-260, FLOOR + 40, 1.6, t, { v: 0.35, rear: sw > 0.6 }); rider(sd, 440, t, { expr: 'angry', look: 1 }, rideP(t, { armR: -2.2 - sw * 0.5, elbR: -0.3 }));
  PERS(400, FLOOR + 80, 500, BOY, pose('stand', t, { armL: 1.2 + sw * 0.3, elbL: -0.6, lean: -0.08 }), { expr: 'scared', look: -1 }, t, true, 'arg'); shield(300, FLOOR - 220, 100, '#a8afb8'); }); caption2('VS.', 'UN JOVEN DE ARGOS', lt); });
// P12 from a rooftop, the young man's mother watches
sh(12, 0, (t, u, lt) => { camPath([0, 360, 1.15], [0, 320, 1.35], u); roof(t); L(1, () => { PERS(-60, RY - 60, 520, MOM, pose('cover', t, { armL: 0.2, elbL: 0 }), { expr: 'worried', look: 0.6 }, t, false, null); for (let i = 0; i < 2; i++) PERS(-380 + i * 700, RY - 60, 460, WOM[i], pose('point', t + i, { armR: -2.0 }), { expr: 'shock', look: i ? -0.6 : 0.6 }, t, i > 0, null); }); popText('SU MAMÁ', 1580, lt, 0.4, '#ffd23f', 110); });
// P13 sees her son in danger… grabs what's at hand: a roof tile
sh(13, 0, (t, u, lt) => { camPath([0, 380, 1.1], [100, 520, 1.5], u); roof(t); L(1, () => { const k = ease(seg(u, 0.45, 0.8)); const P = mixPose(pose('cover', t, { armL: 0.2, elbL: 0 }), pose('crouch', t, { armR: -1.8, elbR: 0.2 }), k); PERS(-80, RY - 60, 540, MOM, P, { expr: k > 0.5 ? 'determined' : 'scared', look: 0.8 }, t, false, null);
  const tx = lerp(260, 200, k), ty = lerp(RY - 70, RY - 270, ease(seg(u, 0.75, 1))); tile(tx, ty, 2.4, 0); }); popText('UNA TEJA', 1580, lt, dur(13) * 0.7, '#ff8a2a', 120); });
// P14 lifts it with both hands… and throws
sh(14, 0, (t, u, lt) => { camPath([0, 300, 1.15], [250, 260, 0.95], u); roof(t); L(1, () => { const k = ease(seg(u, 0, 0.5)), th = seg(u, 0.55, 0.7); const up = pose('stand', t, { armL: 2.9, armR: -2.9, elbL: 0.5, elbR: -0.5, lean: 0.12 }), thr = pose('stand', t, { armL: 1.6, armR: -1.6, elbL: 0, elbR: 0, lean: -0.2 });
  const P = mixPose(mixPose(pose('stand', t), up, k), thr, th); PERS(-80, RY - 60, 540, MOM, P, { expr: 'angry', look: 0.6 }, t, false, null);
  if (u < 0.6) tile(-80, RY - 60 - 540 * (0.95 + k * 0.15), 2.4, 0); else { const f = seg(u, 0.6, 1); tile(lerp(-40, 1200, f), lerp(RY - 700, RY + 300, f) - Math.sin(f * Math.PI) * 300, 2.4, f * 12); } });
  if (u > 0.6) screen(() => speedLines(t, 'h', 0.6)); popText('¡ZAS!', 1580, lt, dur(14) * 0.6, '#fff', 130); }, 1);
// P15 the tile hits Pyrrhus at the nape; he falls off the horse, stunned (impact implied: flash, helmet flies)
sh(15, 0, (t, u, lt) => { camPath([0, 440, 0.95], [40, 520, 1.1], u); street(t); L(1, () => { const f = seg(u, 0, 0.22), k = ease(seg(u, 0.25, 0.7)); horse(-120 + k * 200, FLOOR + 40, 1.6, t, { v: 0.2 + k, rear: f >= 1 && k < 0.5, saddle: true }); const sad = [-125 + k * 200, FLOOR + 40 - 262 * 1.6];
  const P = mixPose(rideP(t), pose('fall', t), k); const hx = lerp(sad[0], -300, k), hy = lerp(sad[1] + 93 * 440 / 300, FLOOR + 120, easeIn(k)); PERS(hx, hy, 440, PYR, P, { expr: k > 0.2 ? 'closed' : 'determined', look: 1 }, t, false, k > 0.2 ? null : 'helm');
  if (f < 1) tile(lerp(600, sad[0] - 20, f), lerp(-300, sad[1] - 200, f), 2.2, f * 10); if (k > 0.2) { const hk = seg(u, 0.25, 0.9); g.save(); g.translate(lerp(sad[0], 400, hk), lerp(sad[1] - 150, FLOOR + 60, hk) - Math.sin(hk * Math.PI) * 300); g.rotate(hk * 8); g.scale(1.4, 1.4); helmet(); g.restore(); }
  if (f >= 1) { tile(sad[0] + 60 + seg(u, 0.22, 0.6) * 300, lerp(sad[1] - 160, FLOOR + 50, seg(u, 0.22, 0.6)), 1.3, 0, seg(u, 0.22, 0.6) >= 1); } });
  flash(0.85 - seg(lt, dur(15) * 0.22, dur(15) * 0.22 + 0.3) * 0.85 * (u > 0.22 ? 1 : 0) - (u <= 0.22 ? 1 : 0)); if (u > 0.22) shakeAt(t, st(15) + dur(15) * 0.22, 45, 5); popText('¡TOC!', 420, lt, dur(15) * 0.22, '#fff', 150); popText('ATURDIDO', 1580, lt, dur(15) * 0.6, '#ffd23f', 100); }, 1);
// P16 on the ground, his enemies reach him (death not shown: shadows close in over the dropped helmet; dust)
sh(16, 0, (t, u, lt) => { camPath([200, 620, 1.3], [200, 560, 1.0], u); street(t, { top: '#c87a6a', bot: '#f2b48a' }); L(1, () => { g.save(); g.translate(200, FLOOR + 60); g.rotate(0.4); g.scale(1.6, 1.6); helmet(); g.restore(); tile(420, FLOOR + 70, 1.4, 0, true); puff(200, FLOOR + 60, 2.2, seg(lt, 0.2, 1.4), '#e0d0b8');
  for (let i = 0; i < 4; i++) { g.globalAlpha = 0.35 * seg(u, 0.2, 0.7); ell(lerp(i < 2 ? -900 : 1300, i < 2 ? -50 + i * 80 : 350 + i * 60, ease(seg(u, 0.1, 0.8))), FLOOR + 70, 150, 26); g.fillStyle = '#1d1b22'; g.fill(); g.globalAlpha = 1; } for (let i = 0; i < 2; i++) PERS(lerp(-1000, -60, ease(seg(u, 0.1, 0.7))) - i * 160, FLOOR + 90, 480, ARG(i + 1), pose('walk', t + i), { expr: 'angry', look: 1 }, t, false, 'arg'); }); });
// P17 beat Rome and its elephants… but not a mom (scoreboard)
sh(17, 0, (t, u, lt) => { camPath([0, 380, 1.05], [0, 360, 1.15], u); roof(t); L(1, () => { PERS(0, RY - 60, 560, MOM, pose('proud', t), { expr: 'smug', look: 0 }, t, false, null); tile(330, RY - 80, 1.4, 0); });
  screen(() => { const a = seg(lt, 0.1, 0.3), b = seg(lt, 0.8, 1.0), c = seg(lt, dur(17) * 0.6, dur(17) * 0.6 + 0.2); g.globalAlpha = a; txt('ROMA ✔', W / 2, 320, 76, '#7ad37a', 12); g.globalAlpha = b; txt('ELEFANTES ✔', W / 2, 420, 76, '#7ad37a', 12); g.globalAlpha = c; txt('MAMÁ ✘', W / 2, 1600, 110, '#ff5a4a', 16); g.globalAlpha = 1; }); });
// P18 the king of the costliest victory lost to a clay tile (sepia, sunset, broken tile + helmet)
sh(18, 0, (t, u, lt) => { fx({ sepia: 0.55 }); camPath([0, 700, 1.2], [60, 760, 1.9], u, easeIn); street(t, { top: '#b8604a', bot: '#f2a86a' }); L(1, () => { g.save(); g.translate(-60, FLOOR + 50); g.rotate(0.4); g.scale(1.3, 1.3); helmet(); g.restore(); tile(120, FLOOR + 70, 1.4, 0, true); }); popText('UNA TEJA DE BARRO', 1600, lt, 0.6, '#ffd23f', 86); });
// P19 question: mom on the roof, another tile ready
sh(19, 0, (t, u, lt) => { camPath([0, 360, 1.0], [0, 300, 1.25], u); roof(t, { top: '#e8906a', bot: '#f6c890' }); L(1, () => { const P = pose('stand', t, { armL: 2.5, armR: -2.5, elbL: 0.6, elbR: -0.6 }); PERS(0, RY - 60, 540, MOM, P, { expr: 'smug', look: 0 }, t, false, null); tile(0, RY - 60 - 540 * 1.08 - 10, 2.4, Math.sin(t * 2) * 0.1); });
  popText('¿TÚ QUÉ', 1540, lt, 0.3, '#fff', 100); popText('HABRÍAS LANZADO?', 1660, lt, 0.55, '#ffd23f', 92); });

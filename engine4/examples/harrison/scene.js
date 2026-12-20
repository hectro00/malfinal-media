// William Henry Harrison (1773–1841): inaugurated 4 Mar 1841, Washington, cold wet day; rode on horseback, no overcoat/hat; 8,445-word address (~1 h 45 min).
// Fell ill ~26 Mar; treated with cupping/leeches, opium, castor oil, etc.; died 4 Apr 1841 after 31 days, first US president to die in office.
// 2014 (McHugh & Mackowiak, Clin Infect Dis): likely enteric (typhoid) fever from Washington water near a field of night soil upstream of the White House supply.
// Own designs; the death is never shown (candle out + black crepe).
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, puff, speedLines, sky, wind, tree, building, lamp } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds, CROWD, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const HAR = { skin: '#f0c8a4', hair: '#e2e2e2', hairStyle: 'side', coat: '#24242c', pants: '#24242c', shoes: '#1b1b1b', seed: 4 };
const DOC = { skin: '#e8b98f', hair: '#6a6a6a', hairStyle: 'bald', coat: '#3a3040', pants: '#2a2a30', shoes: '#1b1b1b', mustache: true, seed: 12 };
const DOC2 = { skin: '#c98e62', hair: '#2b1d14', hairStyle: 'side', coat: '#4a3a2a', pants: '#2a2a30', shoes: '#1b1b1b', seed: 14 };
const MOD = { skin: '#e0a97f', hair: '#3a2a1a', hairStyle: 'bun', dress: false, coat: '#f4f4f4', pants: '#3a4a6a', shoes: '#1b1b1b', seed: 16 };
const MOD2 = { skin: '#f2c9a0', hair: '#7a5a3a', hairStyle: 'side', coat: '#f4f4f4', pants: '#2a2a30', shoes: '#1b1b1b', seed: 18 };
const jn = (d, x, y, h, P, ex, t, o = {}) => person(x, y, h, d, P, { expr: ex, look: o.look ?? 0, talk: o.talk, sweat: o.sweat, breath: o.breath }, t, o.flip);
const shiver = (t, i = 0) => Math.sin(t * 40 + i * 3) * 4;
// ---------- props ----------
function horse(x, y, s, t, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); const walk = o.walk ?? 1, a = Math.sin(t * (o.sp ?? 9)) * 0.5 * walk;
  for (const [lx, ph] of [[-110, 0], [-80, 1], [90, 1], [120, 0]]) { g.save(); g.translate(lx, -150); g.rotate(ph ? a : -a); rr(-12, 0, 24, 150, 10); ol('#3a2a22', 5); g.restore(); }
  ell(0, -190, 160, 70); ol(o.col || '#f2f0ea', 6); g.save(); g.translate(130, -220); g.rotate(-0.8 + Math.sin(t * 9) * 0.06 * walk); rr(-30, -150, 60, 170, 28); ol(o.col || '#f2f0ea', 6); g.restore();
  g.save(); g.translate(230, -330); ell(0, 0, 70, 32, 0.3); ol(o.col || '#f2f0ea', 6); circ(-10, -12, 6); ol(OUT, 0); g.restore();
  rr(-90, -270, 160, 40, 10); ol('#7a1f2a', 5);
  g.beginPath(); g.moveTo(-160, -200); g.quadraticCurveTo(-210, -150 + Math.sin(t * 5) * 10, -200, -90); g.strokeStyle = '#b8b0a0'; g.lineWidth = 14; g.stroke(); g.restore(); }
function rider(x, y, s, t, d, ex = {}, so = {}) { person(x - 20 * s / 1.25, y - 170 * s / 1.25, 520 * s / 1.25, d, pose('sit', t, Object.assign({ armR: -1.0, elbR: 0.6 }, ex)), Object.assign({ look: 1, shadow: false }, so), t); }
function capitol(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-700, -300, 1400, 300, 4); ol('#efe9dc', 6); for (let i = -6; i <= 6; i++) { rr(i * 100 - 14, -280, 28, 260, 4); ol('#fbf7ee', 3); }
  poly([[-260, -300], [260, -300], [0, -420]]); ol('#f4efe2', 6); rr(-220, -560, 440, 160, 6); ol('#efe9dc', 6); g.beginPath(); g.arc(0, -560, 200, Math.PI, 0); g.closePath(); ol('#f4efe2', 6); rr(-20, -820, 40, 70, 4); ol('#efe9dc', 5); g.restore(); }
function whiteHouse(x, y, s, o = {}) { g.save(); g.translate(x, y); g.scale(s, s); rr(-620, -360, 1240, 360, 4); ol('#f7f5ef', 6); rr(-640, -390, 1280, 40, 4); ol('#e8e4da', 6);
  for (let i = 0; i < 10; i++) { const wx = -580 + i * 120; if (Math.abs(wx + 30) < 220) continue; rr(wx, -320, 60, 100, 4); ol('#8aa0b4', 4); rr(wx, -170, 60, 110, 4); ol('#8aa0b4', 4); }
  poly([[-230, -390], [230, -390], [0, -500]]); ol('#fbfaf6', 6); for (let i = 0; i < 6; i++) { rr(-200 + i * 80 - 14, -390, 28, 390, 4); ol('#ffffff', 4); }
  rr(-50, -160, 100, 160, 40); ol('#5a3d2c', 5);
  if (o.crepe) { for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-240 + i * 96, -385); g.quadraticCurveTo(-192 + i * 96, -330, -144 + i * 96, -385); g.strokeStyle = '#141414'; g.lineWidth = 18; g.stroke(); } }
  line([[0, -500], [0, -700]], 7); poly([[0, -700], [o.half ? 0 : 0, -700], [140, -680], [0, -640]]); ol('#c0392b', 4); g.restore(); }
function capitolSet(t, o = {}) { sky(o.top || '#7a8494', o.bot || '#c8ccd0'); L(0.08, () => clouds(t, -900, 6, 1.2)); L(0.12, () => birds(t, -900, -500, 3, 1));
  L(0.3, () => { capitol(0, 760, 1.0); for (let i = 0; i < 8; i++) tree(-2200 + i * 620 + (i > 3 ? 900 : 0), 790, 0.6, i + 4, t); });
  L(0.6, () => { g.fillStyle = '#8a9a7a'; g.fillRect(-9000, 780, 18000, 4000); line([[-9000, 780], [9000, 780]], 5); });
  L(1, () => { g.fillStyle = '#a8a090'; g.fillRect(-12000, 1000, 24000, 3000); line([[-12000, 1000], [12000, 1000]], 6); for (let i = 0; i < 40; i++) { ell(-5000 + i * 260, 1120 + R(i) * 500, 60, 10); ol('#98907e', 0); } }); }
function podium(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-600, -200, 1200, 200, 6); ol('#8a6a4a', 6); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-600 + i * 200, -200); g.quadraticCurveTo(-500 + i * 200, -120, -400 + i * 200, -200); ol(i % 2 ? '#c0392b' : '#2a4a9a', 4); } g.restore(); }
function scroll(x, y, s, len, t = 0) { g.save(); g.translate(x, y); g.scale(s, s); rr(-130, 0, 260, len, 4); ol('#f4ecd0', 5); for (let k = 0; k < Math.floor(len / 30) - 1; k++) line([[-100, 30 + k * 30], [100 - R(k) * 60, 30 + k * 30]], 5, '#a89a80');
  rr(-150, -20, 300, 40, 18); ol('#d8c8a0', 5); rr(-150, len - 20, 300, 40, 18); ol('#d8c8a0', 5); g.restore(); }
function speech(t, u, lt, o = {}) { camPath(o.a || [0, 560, 1.0], o.b || [0, 560, 1.2], u); capitolSet(t); handheld(t, 3);
  L(1, () => { crowdRow(t, -1300, 1180, 8, 520, 330, { pose: o.cp || (() => 'stand'), expr: o.ce || (() => 'worried') }); podium(0, 900, 1.0); jn(HAR, 0, 700, 560, pose('stand', t, { armR: -1.2, elbR: -0.4, armL: 0.5 }), o.ex || 'determined', t, { talk: true }); scroll(120, 360, 0.7, o.len ?? 300, t); });
  screen(() => wind(t, 10, 0.8)); screen(() => frost(t)); }
function sickroom(t, o = {}) { g.fillStyle = '#2a2230'; g.fillRect(0, 0, W, H); L(0.6, () => { g.fillStyle = '#6a5a6a'; g.fillRect(-3000, -2000, 6000, 3000); for (let i = 0; i < 14; i++) line([[-2000 + i * 300, -2000], [-2000 + i * 300, 1000]], 5, 'rgba(255,255,255,0.10)'); rr(-650, 150, 300, 420, 10); ol('#3a4a6a', 7); line([[-500, 150], [-500, 570]], 5); line([[-650, 360], [-350, 360]], 5); });
  L(1, () => { g.fillStyle = '#5a3a28'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function bed(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); rr(-420, -420, 50, 420, 8); ol('#5a3a22', 6); rr(370, -300, 50, 300, 8); ol('#5a3a22', 6); rr(-400, -200, 800, 90, 10); ol('#6a4a2a', 6); rr(-380, -250, 760, 60, 20); ol('#efe8d6', 6); ell(-300, -255, 70, 34); ol('#f4efe2', 5); g.restore(); }
function blanket(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(-230, -250); g.quadraticCurveTo(0, -330, 380, -260); g.lineTo(380, -190); g.lineTo(-230, -190); g.closePath(); ol('#7a6a9a', 6); g.restore(); }
function patient(t, ex = 'pain', bx = 0) { bed(bx, 1000, 1.0); g.save(); g.translate(bx + 160, 745 + Math.sin(t * 4) * 4); g.rotate(-Math.PI / 2); person(0, 0, 440, HAR, pose('stand', t, { armL: 0.1, armR: -0.1 }), { expr: ex, shadow: false, sweat: ex !== 'closed', breath: true }, t); g.restore(); blanket(bx, 1000, 1.0); }
function candle(x, y, s, t, on = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-16, -120, 32, 120, 6); ol('#f4efe2', 4); ell(0, 0, 44, 12); ol('#c9a24a', 4); if (on > 0) { const fl = Math.sin(t * 13) * 4; g.beginPath(); g.moveTo(-12, -120); g.quadraticCurveTo(fl, -190, 0, -200); g.quadraticCurveTo(12 + fl, -160, 12, -120); g.closePath(); ol('#ffb43a', 3); g.globalAlpha = 0.15; circ(0, -150, 140); ol('#ffcf6a', 0); g.globalAlpha = 1; } else { for (let k = 0; k < 4; k++) { const ph = (t * 0.6 + k / 4) % 1; g.globalAlpha = 0.5 * (1 - ph); circ(Math.sin(ph * 6) * 12, -130 - ph * 160, 8 + ph * 14); ol('#cfd2d8', 0); } g.globalAlpha = 1; } g.restore(); }
function jar(x, y, s, t, lab) { g.save(); g.translate(x, y); g.scale(s, s); rr(-70, -180, 140, 180, 20); ol('rgba(200,230,240,0.7)', 6); rr(-80, -200, 160, 30, 8); ol('#8a6a4a', 5); if (lab === 'S') for (let k = 0; k < 4; k++) { g.beginPath(); const yy = -140 + k * 30; g.moveTo(-40, yy); for (let j = 0; j <= 8; j++) g.lineTo(-40 + j * 10, yy + Math.sin(t * 4 + j + k) * 8); g.strokeStyle = '#2a1a2a'; g.lineWidth = 10; g.stroke(); }
  else { rr(-60, -110, 120, 100, 10); ol('#8a3a2a', 0); rr(-50, -100, 100, 50, 6); ol('#f4ecd0', 3); txt(lab, 0, -75, 30, '#3a2a20', 0); } g.restore(); }
function germ(x, y, s, t, i = 0) { g.save(); g.translate(x + Math.sin(t * 3 + i) * 10, y + Math.cos(t * 2.4 + i) * 10); g.scale(s, s); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + t; line([[Math.cos(a) * 40, Math.sin(a) * 40], [Math.cos(a) * 62, Math.sin(a) * 62]], 7, '#3a6a2a'); }
  circ(0, 0, 44); ol('#7ac04a', 6); circ(-14, -8, 9); ol('#fff', 3); circ(14, -8, 9); ol('#fff', 3); circ(-14, -6, 4); ol(OUT, 0); circ(14, -6, 4); ol(OUT, 0); line([[-14, 18], [14, 14]], 5); g.restore(); }
function glass(x, y, s, t, germs = 0) { g.save(); g.translate(x, y); g.scale(s, s); poly([[-110, -320], [110, -320], [85, 0], [-85, 0]]); ol('rgba(210,235,245,0.55)', 7); g.save(); poly([[-104, -230], [104, -230], [85, 0], [-85, 0]]); g.fillStyle = germs ? 'rgba(150,140,80,0.6)' : 'rgba(120,180,220,0.55)'; g.fill(); g.clip(); line([[-120, -230 + Math.sin(t * 3) * 6], [120, -230 - Math.sin(t * 3) * 6]], 6, '#ffffff'); g.restore();
  for (let k = 0; k < germs; k++) germ(-50 + (k % 3) * 50, -170 + Math.floor(k / 3) * 70, 0.45, t, k); g.restore(); }
function file(x, y, s, rot, open = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-300, -380, 600, 760, 10); ol('#d8b878', 7); rr(-260, -340, 520, 680, 6); ol('#f4ecd8', 5); txt('CASO: 1841', 0, -270, 54, '#3a2a20', 0); txt('W. H. HARRISON', 0, -200, 40, '#3a2a20', 0);
  for (let k = 0; k < 8; k++) line([[-210, -120 + k * 50], [210 - (k % 3) * 60, -120 + k * 50]], 6, '#a8a0a0'); if (open) { g.globalAlpha = open; g.save(); g.translate(0, 260); g.rotate(-0.12); rr(-230, -60, 460, 120, 14); g.strokeStyle = '#c0392b'; g.lineWidth = 12; g.stroke(); txt('¿CAUSA REAL?', 0, 4, 52, '#c0392b', 0); g.restore(); g.globalAlpha = 1; } g.restore(); }
function lab(t) { sky('#dfe8ee', '#c8d4dc'); L(0.6, () => { g.fillStyle = '#e8eef2'; g.fillRect(-3000, -2000, 6000, 3000); for (let i = 0; i < 4; i++) { rr(-900 + i * 500, 100, 300, 200, 10); ol('#cfe0ea', 5); } line([[-3000, 640], [3000, 640]], 5, 'rgba(0,0,0,0.15)'); });
  L(1, () => { g.fillStyle = '#b8c4cc'; g.fillRect(-9000, 1000, 18000, 3000); line([[-9000, 1000], [9000, 1000]], 6); }); }
function table(x, y, w) { rr(x - w / 2, y - 40, w, 40, 6); ol('#e0e4e8', 6); rr(x - w / 2 + 30, y, 30, 300, 4); ol('#9aa4ac', 5); rr(x + w / 2 - 60, y, 30, 300, 4); ol('#9aa4ac', 5); }
function newspaper(x, y, s, rot, h1, h2) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); rr(-330, -420, 660, 840, 8); ol('#f4ecd8', 7); txt('THE CAPITOL NEWS · 1841', 0, -360, 34, '#3a2a20', 0); line([[-300, -330], [300, -330]], 5);
  txt(h1, 0, -250, 48, '#1b1b1b', 0); txt(h2, 0, -170, 48, '#1b1b1b', 0); rr(-290, -110, 270, 220, 6); ol('#c8c0b0', 5); g.save(); g.translate(-155, 90); g.scale(0.2, 0.2); whiteHouse(0, 0, 1, { crepe: true }); g.restore();
  for (let k = 0; k < 9; k++) line([[20, -90 + k * 36], [290 - (k % 3) * 40, -90 + k * 36]], 6, '#a8a0a0'); for (let k = 0; k < 6; k++) line([[-290, 150 + k * 36], [290 - (k % 2) * 60, 150 + k * 36]], 6, '#a8a0a0'); g.restore(); }
function flies(x, y, t, n = 8, r = 120) { for (let k = 0; k < n; k++) { const a = t * (3 + R(k) * 2) + k; circ(x + Math.cos(a) * r * (0.5 + R(k + 1)), y - 80 + Math.sin(a * 1.3) * r * 0.5, 6); ol(OUT, 0); } }
function mapSet(t, k) { sky('#a8b4bc', '#d8dcd0'); L(0.2, () => clouds(t, -800, 4, 1));
  L(1, () => { g.fillStyle = '#9aae7e'; g.fillRect(-9000, 760, 18000, 4000); line([[-9000, 760], [9000, 760]], 5);
    // night-soil field upstream (left)
    ell(-700, 1050, 420, 120); ol('#6a5030', 6); for (let i = 0; i < 6; i++) { ell(-850 + i * 60 + R(i) * 40, 1030 + R(i + 2) * 60, 50, 16); ol('#4a3a20', 0); } flies(-700, 1000, t, 10, 220);
    for (let i = 0; i < 3; i++) { const ph = (t * 0.4 + i / 3) % 1; g.globalAlpha = 0.5 * (1 - ph); g.beginPath(); g.moveTo(-800 + i * 100, 980 - ph * 200); g.quadraticCurveTo(-760 + i * 100, 940 - ph * 200, -800 + i * 100, 900 - ph * 200); g.strokeStyle = '#7a8a3a'; g.lineWidth = 8; g.stroke(); g.globalAlpha = 1; }
    // water channel toward the White House
    g.beginPath(); g.moveTo(-300, 1080); g.quadraticCurveTo(100, 1180, 420, 1000); g.strokeStyle = '#6a8aa8'; g.lineWidth = 60; g.stroke(); g.strokeStyle = OUT; g.lineWidth = 4; g.stroke();
    for (let i = 0; i < 5; i++) { const p = ((t * 0.3 + i / 5) % 1) * k; const xx = lerp(-300, 420, p), yy = 1080 + Math.sin(p * Math.PI) * 70 - p * 80; germ(xx, yy, 0.35, t, i); }
    whiteHouse(650, 1000, 0.55); }); }
// ---------- text helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #80', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function bigText(s1, y, a, col = '#fff', size = 90) { if (a <= 0) return; screen(() => { g.globalAlpha = a; txt(s1, W / 2, y, size, col, 16); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function nameCard(s1, a, y = 1480) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(100, y - 60, 880, 120, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y, Math.min(50, 1500 / s1.length), '#3a2a40', 0); g.globalAlpha = 1; }); }
function tint(c, a) { screen(() => { g.fillStyle = `rgba(${c},${a})`; g.fillRect(0, 0, W, H); }); }
function calendar(x, y, s, n, lab = 'DÍAS') { screen(() => { g.save(); g.translate(x, y); g.scale(s, s); rr(-200, -220, 400, 440, 24); ol('#fbf7ea', 8); rr(-200, -220, 400, 110, 24); ol('#c0392b', 8); txt('EN EL CARGO', 0, -165, 40, '#fff', 0); txt(String(n), 0, 30, 190, '#1b1b1b', 0); txt(lab, 0, 160, 54, '#3a2a40', 0); g.restore(); }); }
// ---------- shots ----------
// P0 hook: endless scroll unrolling + 31-day calendar
sh(0, 0, (t, u, lt) => { speech(t, u, lt, { a: [0, 520, 1.25], b: [0, 600, 1.0], len: 300 + lt * 260 }); popText('EL DISCURSO MÁS LARGO', 380, lt, 0, '#ffd23f', 80); tag(); }, 1);
sh(0, 0.55, (t, u, lt) => { speech(t, u, lt, { a: [0, 560, 0.9], b: [0, 600, 0.85], len: 900 }); tint('20,20,40', 0.35); calendar(W / 2, 1300, back(seg(lt, 0, 0.3)), Math.round(lerp(1, 31, seg(lt, 0.1, 1.2)))); shakeAt(t, st(0) + dur(0) * 0.6, 22); tag(); });
// P1 open loop: the case file reopened two centuries later
sh(1, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 640, 1.1], u); lab(t); L(1, () => { table(0, 1000, 900); jn(MOD, -330, 1000, 540, pose('think', t), 'worried', t); }); screen(() => file(W / 2 + 60, 960, lerp(0.5, 1.0, easeOut(seg(lt, 0, 0.5))), (1 - easeOut(seg(lt, 0, 0.5))) * 3, seg(lt, 0.8, 1.2)));
  popText('CASI 2 SIGLOS DESPUÉS', 380, lt, 0.1, '#fff', 74); });
// P2 Washington 1841, grey sky
sh(2, 0, (t, u, lt) => { camPath([-200, 320, 0.5], [150, 420, 0.62], u); capitolSet(t); screen(() => wind(t, 8, 0.7)); bigText('WÁSHINGTON', 380, seg(lt, 0.05, 0.3), '#fff', 110); popText('4 · MARZO · 1841', 520, lt, 0.5, '#ffd23f', 84); });
// P3 Harrison walks to the oath, camera follows
sh(3, 0, (t, u, lt) => { const x = lerp(-600, 200, u); camTo(x + 40, 700, 0.95); capitolSet(t); L(1, () => { crowdRow(t, x - 1300, 1050, 3, 500, 300, { pose: () => 'clap', expr: () => 'happy', noflip: true }); jn(HAR, x, 1000, 560, pose('walk', t), 'smug', t); });
  nameCard('WILLIAM H. HARRISON, 68 AÑOS', seg(lt, 0.3, 0.6), 1580); popText('VA A JURAR', 380, lt, 0.1, '#fff', 100); });
// P4 cold, wind, grey: crowd shivering
sh(4, 0, (t, u, lt) => { camPath([0, 640, 1.05], [0, 660, 0.9], u); capitolSet(t, { top: '#5a6474', bot: '#a8aeb8' }); L(1, () => { for (let i = 0; i < 6; i++) jn(CROWD[i], -800 + i * 320 + shiver(t, i), 1000 + R(i) * 20, 520, pose('cover', t + i * 0.3), 'worried', t, { flip: i % 2 === 1 }); });
  screen(() => wind(t, 16, 1)); screen(() => frost(t)); popText('FRÍO · VIENTO · GRIS', 380, lt, 0.1, '#cfe4ff', 80); });
// P5 arrives on horseback, no coat, no hat (camera follows)
sh(5, 0, (t, u, lt) => { const x = lerp(-700, 300, u); camTo(x + 80, 800, 0.9); capitolSet(t); L(1, () => { crowdRow(t, -1400, 960, 9, 400, 340, { pose: () => 'shock', expr: () => 'shock', noflip: true }); horse(x, 1200, 1.2, t, { sp: 8 }); rider(x, 1200, 1.2, t, HAR, {}, { expr: 'smug' }); });
  screen(() => wind(t, 10, 0.9)); popText('A CABALLO', 380, lt, 0.05, '#fff', 100); if (lt > dur(5) * 0.4) popText('SIN ABRIGO · SIN SOMBRERO', 520, lt, dur(5) * 0.4, '#ff4a5a', 70); }, 1);
// P6 the tough old general: proud flex, medals
sh(6, 0, (t, u, lt) => { camPath([0, 620, 1.25], [0, 640, 1.5], u); capitolSet(t); L(1, () => { jn(HAR, 0, 1000, 600, pose('proud', t), 'determined', t); for (let k = 0; k < 3; k++) { circ(-40 + k * 40, 640, 16); ol('#e8c040', 4); } }); screen(() => wind(t, 8, 0.8));
  popText('“SIGO SIENDO FUERTE”', 380, lt, 0.1, '#ffd23f', 86); nameCard('VIEJO GENERAL', seg(lt, 0.3, 0.6), 1580); });
// P7 begins to read: scroll unrolls
sh(7, 0, (t, u, lt) => { speech(t, u, lt, { a: [80, 520, 1.4], b: [60, 540, 1.2], len: 200 + ease(u) * 500, ce: () => 'neutral' }); popText('EL DISCURSO', 380, lt, 0.05, '#fff', 110); });
// P8 8,445 words, almost two hours: counter + clock
sh(8, 0, (t, u, lt) => { speech(t, u, lt, { a: [0, 600, 0.95], b: [0, 600, 0.85], len: 900 }); const n = Math.round(lerp(0, 8445, ease(seg(lt, 0, dur(8) * 0.45)))); popText(n.toLocaleString('en-US').replace(',', '.') + ' PALABRAS', 380, lt, 0, '#ffd23f', 92); });
sh(8, 0.5, (t, u, lt) => { camPath([0, 640, 1.0], [0, 640, 1.1], u); capitolSet(t, { top: '#5a6474', bot: '#a8aeb8' }); screen(() => { g.save(); g.translate(W / 2, 1000); circ(0, 0, 300); ol('#fbf7ea', 12); for (let k = 0; k < 12; k++) { const q = k * Math.PI / 6; line([[Math.cos(q) * 250, Math.sin(q) * 250], [Math.cos(q) * 285, Math.sin(q) * 285]], 10); } const a = lt * 9; line([[0, 0], [Math.sin(a) * 230, -Math.cos(a) * 230]], 12); line([[0, 0], [Math.sin(a / 12) * 150, -Math.cos(a / 12) * 150]], 18); circ(0, 0, 24); ol('#c0392b', 5); g.restore(); wind(t, 12, 1); frost(t); });
  popText('CASI 2 HORAS', 380, lt, 0.05, '#cfe4ff', 110); }, 1);
// P9 crowd shivers and claps; he keeps talking
sh(9, 0, (t, u, lt) => { camPath([200, 700, 0.9], [-100, 700, 1.0], u); capitolSet(t, { top: '#5a6474', bot: '#a8aeb8' }); L(1, () => { podium(400, 900, 1.0); jn(HAR, 400, 700, 560, pose('stand', t, { armR: -1.2, elbR: -0.4 }), 'determined', t, { talk: true });
  for (let i = 0; i < 5; i++) jn(CROWD[i + 2], -900 + i * 260 + shiver(t, i), 1150, 500, pose(i % 2 ? 'clap' : 'cover', t + i * 0.2), i % 2 ? 'worried' : 'pain', t); }); screen(() => frost(t)); popText('Y SIGUE HABLANDO…', 380, lt, 0.1, '#fff', 86); });
// P10 re-hook
sh(10, 0, (t, u, lt) => { camPath([0, 600, 1.3], [0, 600, 1.7], u); capitolSet(t, { top: '#3a3a5a', bot: '#8a7a8a' }); L(1, () => jn(HAR, 0, 1000, 600, pose('stand', t), 'pain', t, { sweat: true })); tint('60,10,30', 0.28); shakeAt(t, st(10) + 0.1, 26); popText('PERO ESO NO FUE LO PEOR', 400, lt, 0.05, '#ff4a5a', 72); }, 1);
// P11 three weeks later: White House, then sick in bed
sh(11, 0, (t, u, lt) => { camPath([0, 600, 0.75], [0, 620, 0.85], u); sky('#8a9ab0', '#d8dce0'); L(0.1, () => clouds(t, -700, 4, 1)); L(1, () => { g.fillStyle = '#9aae7e'; g.fillRect(-9000, 1000, 18000, 4000); line([[-9000, 1000], [9000, 1000]], 5); whiteHouse(0, 1000, 1.0); for (const tx of [-900, 900]) tree(tx, 1020, 0.8, tx > 0 ? 3 : 7, t); });
  popText('3 SEMANAS DESPUÉS', 380, lt, 0.1, '#fff', 90); nameCard('LA CASA BLANCA', seg(lt, 0.2, 0.5), 1580); });
sh(11, 0.5, (t, u, lt) => { camPath([60, 720, 1.0], [120, 720, 1.25], u); sickroom(t); handheld(t, 5); L(1, () => { patient(t, 'pain'); candle(520, 900, 1.0, t); }); popText('CAE ENFERMO', 380, lt, 0.05, '#ff4a5a', 100); });
// P12 doctors: bleeding cups/leeches, opium, absurd remedies
sh(12, 0, (t, u, lt) => { camPath([0, 700, 0.85], [40, 700, 0.95], u); sickroom(t); L(1, () => { patient(t, 'pain', -120); jn(DOC, 420, 1000, 560, pose('point', t, { armR: -1.0 }), 'determined', t, { talk: true, flip: true }); jn(DOC2, -650, 1000, 540, pose('carry', t), 'neutral', t); jar(-470, 760, 0.8, t, 'S'); jar(600, 1000, 0.8, t, 'OPIO'); });
  popText('SANGRÍAS · OPIO', 380, lt, 0.1, '#ffd23f', 90); if (u > 0.5) popText('…Y REMEDIOS ABSURDOS', 520, lt, dur(12) * 0.5, '#fff', 70); });
// P13 nothing works: doctor shakes his head
sh(13, 0, (t, u, lt) => { camPath([-120, 700, 0.92], [-120, 700, 1.0], u); sickroom(t); L(1, () => { patient(t, 'pain', -200); jn(DOC, 280, 1000, 560, pose('no', t), 'sad', t, { flip: true }); }); tint('20,20,60', 0.2); popText('NADA FUNCIONA', 380, lt, 0.05, '#ff4a5a', 100); });
// P14 4 April, 31 days: candle goes out (cut-away) + crepe on the White House
sh(14, 0, (t, u, lt) => { camPath([0, 760, 1.6], [0, 760, 1.9], u); sickroom(t); const off = lt > dur(14) * 0.35; L(1, () => { candle(0, 1000, 1.6, t, off ? 0 : 1); }); if (off) tint('10,10,30', 0.35 * seg(lt, dur(14) * 0.35, dur(14) * 0.5)); popText('4 DE ABRIL', 380, lt, 0.05, '#fff', 100); });
sh(14, 0.5, (t, u, lt) => { camPath([0, 600, 0.75], [0, 620, 0.85], u); sky('#5a6070', '#9a9aa4'); L(1, () => { g.fillStyle = '#7a8a6a'; g.fillRect(-9000, 1000, 18000, 4000); line([[-9000, 1000], [9000, 1000]], 5); whiteHouse(0, 1000, 1.0, { crepe: true }); crowdRow(t, -900, 1250, 6, 480, 330, { pose: () => 'cover', expr: () => 'sad', noflip: true }); });
  calendar(W / 2, 1450, 0.8 * back(seg(lt, 0, 0.3)), 31); });
// P15 first president to die in office: newspaper spins in
sh(15, 0, (t, u, lt) => { const k = easeOut(seg(lt, 0, 0.6)); screen(() => { g.fillStyle = '#2a2a3a'; g.fillRect(0, 0, W, H); newspaper(W / 2, H / 2 - 40, lerp(0.2, 1.4, k) * (1 + u * 0.06), (1 - k) * 8, 'MUERE EL PRESIDENTE', 'A UN MES DE JURAR'); });
  shakeAt(t, st(15) + 0.6, 22); if (lt > 0.8) popText('EL PRIMERO EN EL CARGO', 1560, lt, 0.8, '#ffd23f', 74); });
// P16 everybody blamed the speech and the cold
sh(16, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 660, 1.05], u); capitolSet(t, { top: '#5a6474', bot: '#a8aeb8' }); L(1, () => { crowdRow(t, -900, 1000, 6, 520, 340, { pose: () => 'point', expr: () => 'angry', noflip: true }); scroll(0, 300, 0.9, 500, t); }); screen(() => frost(t));
  popText('“FUE EL DISCURSO”', 380, lt, 0.1, '#fff', 90); if (u > 0.5) popText('“FUE EL FRÍO”', 1560, lt, dur(16) * 0.5, '#cfe4ff', 90); });
// P17 2014: doctors re-examine the case
sh(17, 0, (t, u, lt) => { camPath([0, 640, 0.95], [0, 640, 1.15], u); lab(t); L(1, () => { table(0, 1000, 900); jn(MOD, -330, 1000, 540, pose('point', t, { armR: -1.3 }), 'determined', t, { talk: true }); jn(MOD2, 360, 1000, 560, pose('think', t), 'worried', t, { flip: true }); });
  screen(() => file(W / 2, 1100, 0.7, -0.05, 1)); popText('2014', 380, lt, 0.05, '#ffd23f', 130); }, 0);
// P18 sewage field near the water supply: germs flow to the White House
sh(18, 0, (t, u, lt) => { camPath([-500, 820, 1.1], [-350, 820, 1.0], u); mapSet(t, 1); popText('AGUAS NEGRAS', 380, lt, 0.05, '#c8a060', 100); });
sh(18, 0.45, (t, u, lt) => { camPath([-50, 820, 0.8], [250, 820, 0.95], u); mapSet(t, 1); popText('…Y EL AGUA PASABA CERCA', 380, lt, 0.05, '#fff', 70); });
sh(18, 0.75, (t, u, lt) => { camPath([0, 700, 1.0], [0, 700, 1.2], u); lab(t); L(1, () => { table(0, 1000, 900); }); screen(() => glass(W / 2, 1250, 1.6, t, 6)); popText('FIEBRE TIFOIDEA', 380, lt, 0.05, '#7ac04a', 96); });
// P19 question: speech vs water (split screen)
sh(PH.length - 1, 0, (t, u, lt) => { g.save(); g.beginPath(); g.rect(0, 0, W, H / 2); g.clip(); camTo(0, 1100, 0.8); capitolSet(t); L(1, () => { podium(0, 900, 1.0); jn(HAR, 0, 700, 560, pose('stand', t, { armR: -1.2, elbR: -0.4 }), 'determined', t, { talk: true }); scroll(120, 360, 0.7, 500, t); }); g.restore();
  g.save(); g.beginPath(); g.rect(0, H / 2, W, H / 2); g.clip(); g.fillStyle = '#dfe8ee'; g.fillRect(0, H / 2, W, H / 2); g.restore();
  screen(() => { glass(W / 2, H * 0.93, 1.3, t, 4); line([[0, H / 2], [W, H / 2]], 12); txt('¿EL DISCURSO…', W / 2, 330, 96, '#fff', 16); txt('O EL AGUA?', W / 2, H / 2 + 130, 96, '#7ac04a', 16); }); tag(seg(lt, 0.3, 0.6)); });

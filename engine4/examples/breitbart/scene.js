// Zishe Breitbart — "Rey de Hierro", Radom 1925: clavo oxidado en la rodilla, infección, 8 semanas, 10 operaciones, Berlín (engine4). Death never shown, no blood.
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, puff, speedLines, sky, wind, lamp, building } from './engine.js';
import { PH, st, en, dur, sh, fx, crowdRow, clouds, birds, ground, smoke } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast (own designs) ----------
const ZI = { skin: '#efc39a', hair: '#1e1612', hairStyle: 'curly', coat: '#b2242a', pants: '#1f1f28', shoes: '#111', mustache: true, seed: 5 };
const ZIC = { skin: '#efc39a', hair: '#1e1612', hairStyle: 'curly', coat: '#5a4636', jacket: true, shirt: '#f4ecd8', pants: '#2a2a30', shoes: '#111', mustache: true, seed: 5 };
const KID = { skin: '#efc39a', hair: '#1e1612', hairStyle: 'curly', shirt: '#c9b48a', pants: '#4a3a2a', shoes: '#222', seed: 6 };
const DAD = { skin: '#e0a97f', hair: '#3a2a20', hairStyle: 'side', shirt: '#8a6a4a', pants: '#3a2a20', shoes: '#222', beard: true, seed: 7 };
const DOC = (i) => ({ skin: ['#e0a97f', '#f2c9a0', '#c98e62'][i % 3], hair: ['#999', '#5a3b22', '#2b1d14'][i % 3], hairStyle: ['bald', 'side', 'side'][i % 3], coat: '#f4f6f8', pants: '#d8dce0', shoes: '#222', glasses: i !== 1, mustache: i === 0, seed: 70 + i });
const FLOOR = 960, HP = 560;
// ---------- helpers ----------
function tag(a = 1) { screen(() => { g.globalAlpha = a; rr(40, 150, 470, 70, 16); ol('rgba(20,15,30,0.8)', 5); txt('MUERTES ABSURDAS #77', 275, 186, 34, '#ffd23f', 0); g.globalAlpha = 1; }); }
function popText(s1, y, lt, t0 = 0, col = '#fff', size = 90) { const k = back(seg(lt, t0, t0 + 0.25)); if (k <= 0) return; screen(() => { g.save(); g.translate(W / 2, y); g.scale(k, k); txt(s1, 0, 0, size, col, 16); g.restore(); }); }
function card(s1, s2, a, y = 330) { if (a <= 0) return; screen(() => { g.globalAlpha = a; rr(110, y - 80, 860, 160, 24); ol('#fbf7ea', 6); txt(s1, W / 2, y - 22, 56, '#24365e', 0); if (s2) txt(s2, W / 2, y + 42, 38, '#b2242a', 0, 'center', '700'); g.globalAlpha = 1; }); }
function tint(c, a) { if (a <= 0) return; screen(() => { g.fillStyle = c; g.globalAlpha = a; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }); }
function star(x, y, s, k, col = '#ffd23f', word = 'POW') { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(s * back(k), s * back(k)); g.rotate(-0.15); const pts = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, r = i % 2 ? 70 : 130; pts.push([Math.cos(a) * r * 1.3, Math.sin(a) * r]); } poly(pts); ol(col, 8); txt(word, 0, 0, 64, '#b2242a', 0); g.restore(); }
function sparks(x, y, t, n = 10, s = 1) { for (let i = 0; i < n; i++) { const ph = (t * 1.8 + R(i)) % 1, a = -Math.PI * (0.15 + 0.7 * R(i + 3)); g.globalAlpha = 1 - ph; circ(x + Math.cos(a) * ph * 260 * s, y + Math.sin(a) * ph * 220 * s + ph * ph * 160 * s, 6 * s); ol('#ffcf4a', 0); } g.globalAlpha = 1; }
// iron bar that curls (k 0..1) around a centre
function bar(x, y, s, k, rot = 0) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const pts = []; for (let i = 0; i <= 24; i++) { const v = i / 24 - 0.5, a = v * k * Math.PI * 2.2; const r = 320 / Math.max(0.3, k * Math.PI * 2.2); pts.push(k < 0.02 ? [v * 320, 0] : [Math.sin(a) * r, (1 - Math.cos(a)) * r * (v < 0 ? 1 : 1)]); } line(pts, 30); line(pts, 20, '#8a8f98'); g.restore(); }
function horseshoe(x, y, s, k) { g.save(); g.translate(x, y); g.scale(s, s); for (const sd of [-1, 1]) { g.save(); g.translate(sd * k * 60, 0); g.rotate(sd * k * 0.6); g.beginPath(); g.arc(0, 0, 60, sd < 0 ? Math.PI * 0.5 : Math.PI * 1.5, sd < 0 ? Math.PI * 1.5 : Math.PI * 2.5, sd > 0); g.strokeStyle = OUT; g.lineWidth = 30; g.stroke(); g.strokeStyle = '#9aa0a8'; g.lineWidth = 20; g.stroke(); g.restore(); } g.restore(); }
function chains(x, y, s, gap = 0, a = 1) { g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(s, s); for (let i = 0; i < 10; i++) { const off = i < 5 ? -gap : gap; ell(-150 + i * 32 + off, Math.sin(i) * 8 + (i < 5 ? gap * 0.4 : -gap * 0.4), 18, 12, i % 2 ? 0 : 1.2); g.strokeStyle = OUT; g.lineWidth = 13; g.stroke(); g.strokeStyle = '#a8aeb6'; g.lineWidth = 8; g.stroke(); } g.restore(); }
// stack of oak boards with a nail. depth 0..1 = how far the nail went in; rust tints it
function boards(x, y, s, depth, o = {}) { g.save(); g.translate(x, y); g.scale(s, s);
  rr(-260, 0, 60, 120, 6); ol('#5a3d2c', 6); rr(200, 0, 60, 120, 6); ol('#5a3d2c', 6);
  for (let i = 0; i < 5; i++) { rr(-300, -i * 46 - 46, 600, 44, 6); ol(['#b98a56', '#a97a48', '#c0915c', '#a87848', '#b88a54'][i], 6); for (let k = 0; k < 3; k++) line([[-270 + k * 190, -i * 46 - 26], [-170 + k * 190, -i * 46 - 22]], 3, 'rgba(90,60,30,0.5)'); }
  const top = -5 * 46, len = 330, yH = top - len + depth * 280; // head y
  if (o.nail !== false) { g.save(); g.beginPath(); g.rect(-400, -2000, 800, 2000 + top + 4 + depth * 400); g.clip(); rr(-12, yH, 24, len, 4); ol(o.rust ? '#9a5a36' : '#8a8f98', 5); poly([[-12, yH + len], [12, yH + len], [0, yH + len + 40]]); ol(o.rust ? '#9a5a36' : '#8a8f98', 5); if (o.rust) for (let k = 0; k < 6; k++) { circ(R(k) * 16 - 8, yH + 40 + k * 45, 6); ol('#c06a2a', 0); } g.restore(); ell(0, yH, 46, 14); ol('#6a6f78', 5); }
  g.restore(); return y + (top - len + depth * 280) * s; }
function hand(x, y, s, flat = true) { g.save(); g.translate(x, y); g.scale(s, s); rr(-60, -280, 120, 230, 30); ol('#b2242a', 7); rr(-70, -70, 140, 90, 34); ol('#efc39a', 7); for (let i = 0; i < 3; i++) line([[-40 + i * 40, -20], [-40 + i * 40, 10]], 4); g.restore(); }
function elephant(x, y, s, t, flip = false) { g.save(); g.translate(x, y); g.scale(flip ? -s : s, s);
  for (const lx of [-90, -40, 40, 90]) { rr(lx - 22, -110, 44, 110, 14); ol('#9aa3b0', 6); }
  ell(0, -170, 150, 100); ol('#a9b2bf', 7); ell(150, -220, 80, 76); ol('#a9b2bf', 7); ell(110, -225, 55, 70, 0.2); ol('#c9a9b8', 6);
  g.beginPath(); g.moveTo(215, -210); g.quadraticCurveTo(260 + Math.sin(t * 4) * 20, -120, 230 + Math.sin(t * 4) * 30, -60); g.strokeStyle = OUT; g.lineWidth = 34; g.stroke(); g.strokeStyle = '#a9b2bf'; g.lineWidth = 24; g.stroke();
  circ(170, -240, 9); ol(OUT, 0); line([[-148, -180], [-180, -130 + Math.sin(t * 6) * 10]], 8); g.restore(); }
function car(x, y, s, t, ppl = true) { g.save(); g.translate(x, y); g.scale(s, s);
  if (ppl) for (let i = 0; i < 5; i++) { const hx = -200 + i * 95, hy = -250 + Math.sin(t * 3 + i) * 5; rr(hx - 30, hy, 60, 70, 20); ol(['#3a4250', '#6b2f3a', '#2f4a6a', '#5a4636', '#45405a'][i], 5); circ(hx, hy - 20, 32); ol(['#f2c9a0', '#e0a97f', '#c98e62', '#f5d2b3', '#e8b98f'][i], 5); if (i % 2) { ell(hx, hy - 44, 42, 9); ol('#2b2b2b', 4); g.beginPath(); g.arc(hx, hy - 48, 26, Math.PI, 0); ol('#2b2b2b', 4); } }
  rr(-300, -200, 600, 130, 26); ol('#2f5a4a', 7); rr(180, -260, 110, 70, 10); ol('#2f5a4a', 7); for (const wx of [-200, 200]) { circ(wx, -60, 62); ol('#222', 7); circ(wx, -60, 22); ol('#c9a24a', 5); } g.restore(); }
// ---------- sets ----------
function ringSet(t, o = {}) { // circus big-top interior: stripes, spotlights, ring, crowd in front
  g.fillStyle = '#2a1430'; g.fillRect(0, 0, W, H);
  L(0.35, () => { for (let i = -8; i < 9; i++) { poly([[i * 220, -1500], [i * 220 + 110, -1500], [i * 300 + 150, FLOOR - 200], [i * 300, FLOOR - 200]]); ol(i % 2 ? '#7a1a2a' : '#e8dcc8', 0); }
    for (let i = 0; i < 3; i++) { g.globalAlpha = 0.1 + 0.05 * Math.sin(t * 1.4 + i); poly([[-500 + i * 500, -1500], [-900 + i * 500, FLOOR], [-100 + i * 500, FLOOR]]); ol('#fff3c0', 0); } g.globalAlpha = 1;
    for (let i = 0; i < 14; i++) { const x = -1400 + i * 210; line([[x, -1200], [x + 105, -1120 + Math.sin(t * 2 + i) * 6], [x + 210, -1200]], 4, '#3a2030'); poly([[x + 90, -1140], [x + 120, -1140], [x + 105, -1100]]); ol(['#ffd23f', '#2f6ab2', '#e23b3b'][i % 3], 3); }
    if (o.sign) txt(o.sign, 0, -900, 100, '#ffd23f', 10); });
  L(1, () => { g.fillStyle = '#c9a878'; g.fillRect(-4000, FLOOR - 120, 8000, 3000); ell(0, FLOOR + 40, 1100, 260); ol('#d8b888', 8); ell(0, FLOOR + 40, 1100, 260); g.strokeStyle = '#b2242a'; g.lineWidth = 34; g.stroke(); g.strokeStyle = OUT; g.lineWidth = 6; ell(0, FLOOR + 40, 1120, 278); g.stroke(); });
  L(1.25, () => { if (o.crowd !== false) crowdRow(t, -1300, FLOOR + 760, 12, 520, 230, { pose: (i) => o.clap ? 'clap' : (o.shock ? 'shock' : (i % 3 ? 'stand' : 'point')), expr: () => o.clap ? 'happy' : (o.shock ? 'shock' : 'neutral') }); });
}
function bigTop(t, lt, o = {}) { // exterior of the circus tent
  if (o.night) { sky('#141a3a', '#3a3060'); L(0.05, () => { for (let i = 0; i < 50; i++) { circ(-1500 + R(i) * 3000, -1400 + R(i + 1) * 1000, 3 + R(i + 2) * 3); ol('#fff', 0); } circ(500, -1000, 90); ol('#f4f0d8', 0); }); }
  else { sky('#8fc6ea', '#f6e6c8'); L(0.1, () => clouds(t, -1100, 5, 1.2)); L(0.15, () => birds(t, -900, -800, 4, 1)); }
  L(0.5, () => { for (let i = 0; i < 9; i++) tree(-1800 + i * 450, FLOOR - 120, 1.3, i, t); });
  L(1, () => { ground(FLOOR, o.night ? '#3a4a3a' : '#9fb27e', o.night ? '#324232' : '#8aa06b');
    for (let i = -5; i < 5; i++) { poly([[i * 140, -700], [(i + 1) * 140, -700], [(i + 1) * 260, FLOOR], [i * 260, FLOOR]]); ol(i % 2 ? '#b2242a' : '#f4ecd8', 6); }
    poly([[-700, -700], [700, -700], [0, -1150]]); ol('#b2242a', 7); for (let i = -5; i <= 5; i++) { poly([[i * 140 - 70, -700], [i * 140 + 70, -700], [i * 140, -630]]); ol(i % 2 ? '#ffd23f' : '#b2242a', 5); }
    line([[0, -1150], [0, -1350]], 8); g.beginPath(); g.moveTo(0, -1350); for (let k = 0; k <= 5; k++) g.lineTo(k * 30, -1340 + Math.sin(t * 8 - k) * 10); for (let k = 5; k >= 0; k--) g.lineTo(k * 30, -1290 + Math.sin(t * 8 - k) * 10); g.closePath(); ol('#ffd23f', 4);
    rr(-160, FLOOR - 420, 320, 420, 140); ol('#2a1430', 7); if (o.night) { g.globalAlpha = 0.6 + 0.2 * Math.sin(t * 6); rr(-140, FLOOR - 400, 280, 400, 130); ol('#ffd890', 0); g.globalAlpha = 1; for (let i = 0; i < 16; i++) { circ(-700 + i * 93, -690 + Math.sin(i) * 8, 14); ol((Math.floor(t * 5) + i) % 2 ? '#fff3a0' : '#c9a24a', 3); } }
    if (o.poster !== false) { rr(-900, FLOOR - 640, 380, 520, 10); ol('#f4ecd0', 7); txt('EL REY', -710, FLOOR - 560, 62, '#b2242a', 0); txt('DE HIERRO', -710, FLOOR - 490, 52, '#b2242a', 0); person(-710, FLOOR - 160, 280, ZI, pose('proud', 0), { expr: 'smug', shadow: false }, 0); }
    if (o.crowd) crowdRow(t, -1300, FLOOR + 60, 11, 430, 250, { pose: (i) => i % 3 ? 'walk' : 'point', expr: () => 'happy' }); });
}
function forge(t, lt) { // blacksmith shop: fire, anvil, tools
  g.fillStyle = '#2a1c18'; g.fillRect(0, 0, W, H);
  L(0.6, () => { rr(-1600, -1400, 3200, 2500, 0); ol('#3a2a22', 0); for (let i = -6; i < 7; i++) line([[i * 240, -1400], [i * 240, FLOOR]], 6, 'rgba(0,0,0,0.25)');
    for (let i = 0; i < 6; i++) { line([[-1000 + i * 120, -500], [-1000 + i * 120, -200]], 10, '#6a5a4a'); } rr(-1050, -520, 760, 30, 6); ol('#5a3d2c', 5);
    rr(500, -100, 600, 900, 20); ol('#5a4a42', 8); const fl = 0.8 + 0.2 * Math.sin(t * 11); g.globalAlpha = fl; ell(800, 640, 220, 120); ol('#ff8a2a', 0); ell(800, 600, 140, 110); ol('#ffcf4a', 0); g.globalAlpha = 1; smoke(800, 300, t, 1.4);
    g.globalAlpha = 0.18 + 0.05 * Math.sin(t * 9); circ(800, 600, 700); ol('#ff9a3a', 0); g.globalAlpha = 1; });
  L(1, () => { g.fillStyle = '#4a3a30'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    rr(-140, FLOOR - 230, 280, 230, 10); ol('#3a3a42', 7); poly([[-260, FLOOR - 320], [260, FLOOR - 320], [200, FLOOR - 230], [-200, FLOOR - 230]]); ol('#4a4a54', 7); poly([[-260, FLOOR - 320], [-400, FLOOR - 300], [-260, FLOOR - 280]]); ol('#4a4a54', 6); });
}
function hospital(t, lt) { sky('#9cb0c8', '#e4e0d8'); L(0.1, () => clouds(t, -1100, 4, 1.1));
  L(0.5, () => { for (let i = 0; i < 6; i++) building(-1600 + i * 560, FLOOR - 60, 500, 900 + R(i) * 300, { col: ['#c8c0b0', '#b8b0a8', '#a8b0b8'][i % 3] }); });
  L(1, () => { ground(FLOOR, '#a8a098', '#989088'); building(-700, FLOOR, 1400, 1250, { col: '#e8e0d0', roof: '#5a6a7a', door: true }); rr(-260, FLOOR - 1330, 520, 110, 10); ol('#fff', 7); txt('BERLÍN', 0, FLOOR - 1275, 70, '#24365e', 0); rr(-25, FLOOR - 1160, 50, 100, 4); ol('#e23b3b', 0); rr(-50, FLOOR - 1135, 100, 50, 4); ol('#e23b3b', 0); lamp(-850, FLOOR, 1.6); lamp(850, FLOOR, 1.6); });
}
function ward(t, o = {}) { // hospital corridor / ward interior: tiles, window, bed
  g.fillStyle = '#dfe8e6'; g.fillRect(0, 0, W, H);
  L(0.6, () => { rr(-1600, -1300, 3200, 2400, 0); ol('#e4ece8', 0); for (let i = -8; i < 8; i++) for (let j = 0; j < 4; j++) { rr(i * 200, 300 + j * 160, 196, 156, 4); ol('#cfe0dc', 2); }
    rr(-500, -600, 500, 640, 10); ol('#9ac6e0', 8); line([[-250, -600], [-250, 40]], 6); line([[-500, -280], [0, -280]], 6); for (let i = 0; i < 3; i++) cloud(-400 + ((t * 30 + i * 200) % 520), -450 + i * 120, 0.4);
    rr(300, -560, 340, 440, 8); ol('#f4ecd8', 6); txt(o.cal || 'SEMANA', 470, -500, 40, '#24365e', 0); txt(String(o.week ?? 1), 470, -310, 200, '#b2242a', 0); });
  L(1, () => { g.fillStyle = '#c8d4d0'; g.fillRect(-4000, FLOOR - 20, 8000, 3000); line([[-4000, FLOOR - 20], [4000, FLOOR - 20]], 7);
    if (o.bed !== false) { rr(-700, FLOOR - 300, 900, 90, 20); ol('#f4f6f8', 7); rr(-720, FLOOR - 220, 940, 40, 10); ol('#8a96a0', 6); for (const lx of [-690, 180]) { rr(lx, FLOOR - 200, 24, 200, 6); ol('#8a96a0', 5); } rr(-760, FLOOR - 520, 40, 520, 10); ol('#8a96a0', 6);
      ell(-560, FLOOR - 340, 110, 50); ol('#fff', 6); rr(-480, FLOOR - 370, 640, 90, 40); ol('#b8c8e0', 6); circ(-560, FLOOR - 380, 70); ol(ZI.skin, 6); for (let k = 0; k < 5; k++) { circ(-610 + k * 26, FLOOR - 440, 24); ol(ZI.hair, 5); }
      line([[-590, FLOOR - 385], [-570, FLOOR - 385]], 5); line([[-545, FLOOR - 385], [-525, FLOOR - 385]], 5); } });
}
// lying strongman (feet to the right) with a plank on his chest
function lying(x, y, s, t) { g.save(); g.translate(x, y); g.rotate(-Math.PI / 2); person(0, 0, HP * s, ZI, pose('stand', t, { armL: 0.1, armR: -0.1 }), { expr: 'determined', shadow: false, sweat: true }, t); g.restore(); }
// ---------- shots ----------
// P0a hook: strongman curls an iron bar in the ring
sh(0, 0, (t, u, lt) => { camPath([0, 520, 1.05], [0, 540, 1.2], u); ringSet(t, { clap: true }); L(1, () => { person(0, FLOOR + 20, HP, ZI, pose('proud', t, { armL: 1.5, armR: -1.5, elbL: -1.0, elbR: 1.0 }), { expr: 'determined', sweat: lt > 0.6 }, t); bar(0, FLOOR - 470, 1.2, ease(seg(lt, 0.1, 1.3)), 0); });
  shakeAt(t, 0.1, 22); popText('DOBLABA HIERRO…', 1520, lt, 0.05, '#fff', 96); tag(); }, 1);
// P0b ...a rusty nail, close up, POW
sh(0, 0.5, (t, u, lt) => { tint('#2a1c18', 1); camPath([0, 300, 1.0], [0, 260, 1.15], u, easeOut); L(1, () => { boards(0, 900, 1.6, 0.3, { rust: true }); }); screen(() => star(780, 520, 0.9, seg(lt, 0.15, 0.3), '#ff9a3a', '¡CLAVO!'));
  shakeAt(t, t - lt + 0.15, 34); popText('…Y LO VENCIÓ UN CLAVO', 1560, lt, 0.2, '#ff6b6b', 80); tag(); }, 1);
// P1 he drove it himself: palm slams down on the nail head
sh(1, 0, (t, u, lt) => { camPath([0, 260, 1.0], [0, 240, 1.1], u); ringSet(t, { crowd: false }); L(1, () => { const hit = (lt * 1.6) % 1, dn = hit < 0.25; const yh = boards(0, 900, 1.4, 0.2 + 0.1 * Math.floor(lt * 1.6) / 3); hand(0, yh - (dn ? 0 : 220) - 20, 1.3); if (dn) star(240, yh - 60, 0.6, seg(hit, 0, 0.1), '#ffd23f', 'PUM'); });
  for (let i = 0; i < 4; i++) shakeAt(t, t - lt + i / 1.6, 18); popText('ÉL MISMO', 1500, lt, 0.4, '#ffd23f', 130); }, 1);
// P2a son of blacksmiths: father hammering, boy watching, sparks
sh(2, 0, (t, u, lt) => { camPath([-100, 560, 1.0], [0, 560, 1.08], u); forge(t, lt); L(1, () => { const ph = (t * 1.4) % 1; person(-380, FLOOR + 20, HP, DAD, pose('stand', t, { armR: ph < 0.5 ? -2.6 : -1.0, elbR: ph < 0.5 ? -0.3 : -0.4, armL: 0.8, elbL: -0.8, lean: 0.1 }), { expr: 'determined' }, t); if (ph > 0.5 && ph < 0.75) sparks(-120, FLOOR - 330, t, 12, 1.0); person(380, FLOOR + 20, HP * 0.62, KID, pose('stand', t), { expr: 'happy', look: -0.8 }, t, true); });
  card('POLONIA · AÑOS 20', 'HIJO DE HERREROS', seg(lt, 0.2, 0.5), 330); });
// P2b ...now the star of the circus: big top with poster
sh(2, 0.5, (t, u, lt) => { camPath([-500, 300, 0.7], [-200, 380, 0.85], u); bigTop(t, lt, { crowd: true }); popText('ESTRELLA DEL CIRCO', 330, lt, 0.2, '#ffd23f', 84); });
// P3 the Iron King: proud pose in the ring, crowd claps
sh(3, 0, (t, u, lt) => { camPath([0, 500, 0.9], [0, 520, 1.05], u); ringSet(t, { clap: true, sign: 'EL REY DE HIERRO' }); L(1, () => person(0, FLOOR + 20, HP, ZI, pose('proud', t), { expr: 'smug' }, t));
  card('EL HOMBRE MÁS FUERTE', 'DEL MUNDO', seg(lt, 0.3, 0.6), 1500); tag(); });
// P4 bends bars around his arm
sh(4, 0, (t, u, lt) => { camPath([0, 560, 1.15], [0, 540, 1.3], u); ringSet(t, { crowd: true }); L(1, () => { person(0, FLOOR + 20, HP, ZI, pose('stand', t, { armL: 1.4, armR: -0.6, elbL: -1.6, elbR: 1.8 }), { expr: 'determined', sweat: true }, t); bar(110, FLOOR - 380, 0.8, ease(seg(lt, 0.2, dur(4) * 0.8)), -0.3); });
  popText('COMO LISTONES', 330, lt, 0.4, '#ffd23f', 100); }, 1);
// P5 bites chains, splits horseshoes
sh(5, 0, (t, u, lt) => { camPath([0, 440, 1.2], [0, 460, 1.3], u); ringSet(t, { crowd: false }); const half = dur(5) * 0.5; L(1, () => { if (lt < half) { person(0, FLOOR + 20, HP, ZI, pose('stand', t, { armL: 1.2, armR: -1.2, elbL: -1.2, elbR: 1.2, tilt: 0.1 * Math.sin(t * 12) }), { expr: 'grin' }, t); chains(0, FLOOR - 480, 1.2, ease(seg(lt, half * 0.5, half * 0.8)) * 90); if (lt > half * 0.55) star(0, FLOOR - 620, 0.5, seg(lt, half * 0.55, half * 0.65), '#fff', 'CLANK'); }
    else { person(0, FLOOR + 20, HP, ZI, pose('carry', t), { expr: 'determined' }, t); horseshoe(0, FLOOR - 330, 1.2, ease(seg(lt, half + 0.2, half + 0.9))); } });
  popText(lt < half ? 'CON LOS DIENTES' : 'HERRADURAS', 1500, lt, lt < half ? 0.2 : half + 0.1, '#ffd23f', 100); }, 1);
// P6 lying on his back, holds a car full of people on a plank
sh(6, 0, (t, u, lt) => { camPath([0, 520, 0.85], [0, 520, 0.95], u); ringSet(t, { clap: true }); L(1, () => { lying(300, FLOOR - 70, 1, t); const k = ease(seg(lt, 0.1, 1.0)); rr(-520, FLOOR - 190 + Math.sin(t * 7) * 4, 1040, 40, 8); ol('#8a5a3a', 6); car(lerp(-1400, 0, k), FLOOR - 190 + Math.sin(t * 7) * 4, 0.85, t); });
  popText('UN CARRO CON GENTE', 330, lt, 0.3, '#fff', 84); });
// P7 lifts a baby elephant and climbs a ladder with it
sh(7, 0, (t, u, lt) => { const k = ease(seg(lt, 0.6, dur(7) * 0.9)); camPath([0, 560, 0.85], [0, 300, 0.85], u); ringSet(t, { shock: true }); L(1, () => { rr(-140, -500, 24, FLOOR - (-500), 6); ol('#8a5a3a', 6); rr(116, -500, 24, FLOOR + 500, 6); ol('#8a5a3a', 6); for (let i = 0; i < 12; i++) { rr(-130, FLOOR - 40 - i * 120, 260, 20, 6); ol('#a06a3a', 5); }
    const y = FLOOR + 20 - k * 700; person(0, y, HP, ZI, pose(k > 0 && k < 1 ? 'climb' : 'carry', t, { armL: 2.6, armR: -2.6, elbL: 0.3, elbR: -0.3 }), { expr: 'determined', sweat: true, shadow: k < 0.05 }, t); elephant(-30, y - HP * 0.86, 0.75, t); });
  popText('¡UN ELEFANTE!', 1560, lt, 0.2, '#ffd23f', 110); }, 1);
// P8 favourite act: no animals, a nail under a spotlight
sh(8, 0, (t, u, lt) => { camPath([0, 560, 0.9], [0, 420, 1.15], u); ringSet(t, { crowd: false }); L(1, () => { g.globalAlpha = 0.35; poly([[-80, -1300], [-500, FLOOR + 40], [500, FLOOR + 40]]); ol('#fff3c0', 0); g.globalAlpha = 1; boards(0, FLOOR - 120, 1.1, 0); });
  popText('UN CLAVO', 1560, lt, dur(8) * 0.5, '#ffd23f', 140); });
// P9 the trick: 5 oak boards, giant nail, hammer crossed out
sh(9, 0, (t, u, lt) => { camPath([0, 500, 1.0], [0, 480, 1.08], u); ringSet(t, { crowd: false }); L(1, () => { boards(-80, FLOOR - 120, 1.1, 0); const k = back(seg(lt, dur(9) * 0.55, dur(9) * 0.7)); if (k > 0) { g.save(); g.translate(330, FLOOR - 640); g.scale(k, k); g.rotate(-0.5); rr(-20, -40, 40, 260, 8); ol('#8a5a3a', 6); rr(-90, -90, 180, 70, 10); ol('#6a6f78', 6); g.restore(); line([[180, FLOOR - 820], [480, FLOOR - 440]], 26, '#e23b3b'); line([[480, FLOOR - 820], [180, FLOOR - 440]], 26, '#e23b3b'); } });
  card('5 TABLAS DE ROBLE', 'SIN MARTILLO', seg(lt, 0.2, 0.5), 330); });
// P10 hand as a hammer, crowd goes wild
sh(10, 0, (t, u, lt) => { camPath([0, 520, 0.85], [0, 540, 0.95], u); ringSet(t, { clap: true }); L(1, () => { const hit = (lt * 1.8) % 1; person(-180, FLOOR + 20, HP, ZI, pose('stand', t, { armR: hit < 0.3 ? -1.2 : -2.8, elbR: hit < 0.3 ? -0.2 : -0.4, lean: hit < 0.3 ? 0.2 : 0 }), { expr: 'determined' }, t, true); boards(220, FLOOR - 40, 0.7, 0.15 + 0.12 * Math.min(4, Math.floor(lt * 1.8)) / 4); if (hit < 0.3) star(220, FLOOR - 560, 0.5, seg(hit, 0, 0.1), '#ffd23f', 'PUM'); });
  for (let i = 0; i < 4; i++) shakeAt(t, t - lt + i / 1.8, 14); popText('¡BRAVO!', 330, lt, 0.5, '#ffd23f', 130); }, 1);
// P11 1925, Radom: big top at night, full
sh(11, 0, (t, u, lt) => { camPath([0, 260, 0.68], [0, 360, 0.8], u); bigTop(t, lt, { night: true, crowd: true, poster: true }); card('1925 · RADOM, POLONIA', 'LA CARPA ESTÁ LLENA', seg(lt, 0.2, 0.5), 330); });
// P12 blow after blow, nail goes down (close up, counter)
sh(12, 0, (t, u, lt) => { tint('#2a1430', 1); camPath([0, 300, 1.0], [0, 330, 1.1], u); const n = Math.floor(lt * 2.2), hit = (lt * 2.2) % 1; L(1, () => { const yh = boards(0, 900, 1.5, Math.min(0.85, 0.1 + n * 0.12)); hand(0, yh - (hit < 0.25 ? 0 : 240) - 20, 1.4); if (hit < 0.25) star(260, yh - 80, 0.6, seg(hit, 0, 0.1), ['#ffd23f', '#ff9a3a', '#fff'][n % 3], ['PUM', 'PAM', 'TOC'][n % 3]); });
  for (let i = 0; i < 6; i++) shakeAt(t, t - lt + i / 2.2, 22); screen(() => txt(String(Math.min(5, n + 1)) + '/5', 880, 1560, 90, '#fff', 12)); }, 1);
// P13 here everything went wrong: red tint, rust close-up
sh(13, 0, (t, u, lt) => { tint('#2a1430', 1); camPath([0, 400, 1.6], [0, 380, 2.0], u, easeOut); L(1, () => boards(0, 900, 1.5, 0.85, { rust: true })); tint('#a01020', 0.18 + 0.08 * Math.sin(t * 8)); shakeAt(t, t - lt + 0.05, 20);
  popText('AQUÍ TODO SALIÓ MAL', 1560, lt, 0.05, '#ff6b6b', 80); });
// P14 nail pierces his knee: he jumps up holding the knee (no blood), crowd gasps
sh(14, 0, (t, u, lt) => { camPath([0, 560, 1.1], [0, 600, 1.2], u, easeOut); ringSet(t, { shock: true }); const k = seg(lt, 0.4, 0.6); L(1, () => { boards(260, FLOOR - 40, 0.6, 0.9, { rust: true }); person(-120, FLOOR + 20, HP, ZI, k <= 0 ? pose('stand', t, { armR: -1.2, elbR: -0.2, lean: 0.2, kneeR: 0.6, legR: -0.4 }) : pose('crouch', t, { armL: 0.5, armR: -0.5, elbL: -0.6, elbR: 0.6 }), { expr: k > 0 ? 'pain' : 'determined', sweat: k > 0 }, t); if (k > 0) star(-60, FLOOR - 260, 0.7, k, '#ff6b6b', '¡AY!'); });
  shakeAt(t, t - lt + 0.45, 40, 5); popText('EN LA RODILLA', 1560, lt, 0.5, '#ff6b6b', 100); }, 1);
// P15 at first, just another wound: bandaged knee, smiling, waving
sh(15, 0, (t, u, lt) => { camPath([0, 560, 1.0], [0, 560, 1.1], u); ringSet(t, { clap: true }); L(1, () => { person(0, FLOOR + 20, HP, ZIC, pose('stand', t, { armR: -2.6 + Math.sin(t * 6) * 0.3, elbR: -0.2 }), { expr: 'happy' }, t); rr(-60, FLOOR - 200, 70, 50, 10); ol('#fff', 5); });
  card('"NO ES NADA"', 'PARECÍA UNA HERIDA MÁS', seg(lt, 0.3, 0.6), 330); });
// P16 infection: Berlin hospital, 8 weeks, 10 operations counter
sh(16, 0, (t, u, lt) => { const half = dur(16) * 0.4; if (lt < half) { camPath([0, 200, 0.65], [0, 320, 0.78], seg(lt, 0, half)); hospital(t, lt); card('LA HERIDA SE INFECTÓ', null, seg(lt, 0.1, 0.4), 330); }
  else { const w = Math.min(8, 1 + Math.floor((lt - half) / (dur(16) - half) * 8)); camPath([-100, 560, 0.9], [-200, 560, 1.0], seg(lt, half, dur(16))); ward(t, { week: w }); L(1, () => person(240, FLOOR + 20, HP * 0.95, DOC(0), pose('stand', t, { armR: -0.6, elbR: -1.6 }), { expr: 'worried' }, t, true));
    const ops = Math.min(10, Math.floor((lt - half) / (dur(16) - half) * 11)); screen(() => { rr(120, 1440, 840, 150, 24); ol('rgba(20,15,30,0.85)', 6); txt(ops + ' OPERACIONES', W / 2, 1515, 80, '#ffd23f', 0); }); } });
// P17 not even the best doctors: three doctors shake heads
sh(17, 0, (t, u, lt) => { camPath([0, 560, 0.85], [0, 540, 0.95], u); ward(t, { bed: false, cal: 'SEMANA', week: 8 }); L(1, () => { for (let i = 0; i < 3; i++) person(-420 + i * 420, FLOOR + 20, HP * 0.95, DOC(i), pose('no', t + i * 0.4), { expr: 'sad' }, t, i === 2); });
  tint('#1a1a40', 0.12); popText('NADA QUE HACER', 1560, lt, 0.4, '#fff', 96); });
// P18 the man who bent iron... empty ring, bent bar and the nail under a spotlight (sepia)
sh(18, 0, (t, u, lt) => { camPath([0, 700, 1.0], [0, 760, 1.25], u); ringSet(t, { crowd: false }); L(1, () => { g.globalAlpha = 0.35; poly([[-80, -1300], [-500, FLOOR + 40], [500, FLOOR + 40]]); ol('#fff3c0', 0); g.globalAlpha = 1; bar(-150, FLOOR - 120, 1.3, 0.45, 0); g.save(); g.translate(30, FLOOR + 40); g.rotate(1.45); g.scale(1.6, 1.6); rr(-10, -150, 20, 150, 4); ol('#9a5a36', 5); ell(0, -150, 34, 10); ol('#6a6f78', 5); g.restore(); });
  fx({ sepia: 0.35 }); card('DOBLABA HIERRO…', '…Y NO PUDO CONTRA UN CLAVO', seg(lt, dur(18) * 0.2, dur(18) * 0.4), 330); });
// P19 question
sh(19, 0, (t, u, lt) => { camPath([0, 500, 0.9], [0, 520, 1.05], u, easeIn); ringSet(t, { crowd: true }); L(1, () => { g.globalAlpha = 0.3; poly([[-80, -1300], [-450, FLOOR], [450, FLOOR]]); ol('#fff3c0', 0); g.globalAlpha = 1; person(-120, FLOOR + 20, HP, ZI, pose('think', t), { expr: 'worried' }, t); boards(260, FLOOR - 40, 0.6, 0.2); });
  screen(() => { const k = back(seg(lt, 0.3, 0.6)); g.save(); g.translate(W / 2, 330); g.scale(k, k); rr(-490, -110, 980, 220, 30); ol('rgba(20,15,30,0.85)', 6); txt('¿SIN MARTILLO?', 0, 0, 90, '#ffd23f', 0); g.restore(); }); tag(); });

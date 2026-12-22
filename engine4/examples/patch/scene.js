// Sam Patch — saltador de cascadas, Niágara 1829 / Genesee Falls, viernes 13 (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, clouds, birds, ground, vign, crowdRow, frost } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const SAM = { skin: '#f0c39b', hair: '#8a4a22', hairStyle: 'curly', shirt: '#f3efe2', pants: '#2d3a55', shoes: '#1b1b1b', seed: 1 };
const SAMC = { ...SAM, jacket: '#3f6a5a', tie: '#c0392b' };
const BOY = { skin: '#f0c39b', hair: '#8a4a22', hairStyle: 'curly', shirt: '#d9c9a8', pants: '#6b5a3a', shoes: '#3a2a1a', seed: 1 };
const KID2 = { skin: '#e0a97f', hair: '#2b1d14', hairStyle: 'side', shirt: '#c0392b', pants: '#5a4636', shoes: '#222', seed: 3 };
const KID3 = { skin: '#f5d2b3', hair: '#d9b25a', hairStyle: 'bun', dress: true, coat: '#6a7fb0', pants: '#6a7fb0', shoes: '#222', seed: 4 };
const BOSS = { skin: '#e8b98f', hair: '#999', hairStyle: 'bald', mustache: true, hat: 'top', coat: '#3a3030', shirt: '#eee', pants: '#2a2a30', shoes: '#111', seed: 6 };
const WORK = { skin: '#c98e62', hair: '#141414', hairStyle: 'side', hat: 'cap', hatColor: '#5a4636', shirt: '#6b5a3a', pants: '#33404d', shoes: '#222', seed: 5 };
const RIV = '#3f8fb8', MIST = '#f4fbff', WOOD = '#9a6b3f';
const COLD = CROWD.map((d, i) => ({ ...d, coat: ['#3a4250', '#5a4636', '#2f3b2f', '#6b2f3a', '#45405a'][i % 5], hat: ['top', 'bowler', 'cap', 'bowler', null][i % 5] }));
// ---------- props ----------
function title(s, lt, y = 300, sz = 92, col = '#fff') { screen(() => { const a = seg(lt, 0.1, 0.4); g.globalAlpha = a; g.save(); g.translate(W / 2, y); const k = 0.7 + 0.3 * back(seg(lt, 0.1, 0.45)); g.scale(k, k); txt(s, 0, 0, sz, col, 14); g.restore(); g.globalAlpha = 1; }); }
function tag(s, u, a, y, col = '#c0392b', fg = '#fff', sz = 60, rot = -0.06) { if (u <= a) return; screen(() => { const k = back(seg(u, a, a + 0.15)); g.save(); g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `900 ${sz}px Poppins`; const w = g.measureText(s).width + 80; rr(-w / 2, -sz * 0.9, w, sz * 1.8, 18); ol(col, 8); txt(s, 0, 0, sz, fg, 0); g.restore(); }); }
function bear(x, y, s = 1, t = 0, rot = 0, swim = 0) { // original cartoon bear cub on all fours, ~200 long at s=1, feet at y
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); const w = Math.sin(t * 9) * (swim ? 18 : 8);
  for (const [lx, ph] of [[-55, 0], [-25, 1], [40, 0.5], [65, 1.5]]) { rr(lx - 14, -50 + Math.sin(t * 9 + ph) * (swim ? 6 : 2), 28, 50, 10); ol('#6b4226', 6); }
  ell(0, -75, 95, 52); ol('#7d4f2c', 7); ell(-10, -70, 50, 26); g.fillStyle = 'rgba(255,255,255,0.12)'; g.fill();
  circ(95, -105 + w * 0.2, 42); ol('#7d4f2c', 7); circ(80, -142, 14); ol('#7d4f2c', 5); circ(115, -140, 14); ol('#7d4f2c', 5);
  ell(128, -96, 18, 13); ol('#d9b48a', 5); circ(140, -100, 6); g.fillStyle = OUT; g.fill(); circ(102, -115, 5); g.fill(); g.restore(); }
function coin(x, y, r = 22, rot = 0) { g.save(); g.translate(x, y); g.scale(Math.cos(rot), 1); circ(0, 0, r); ol('#f2c14e', 5); txt('$', 0, 2, r * 1.1, '#9a6b1f', 0); g.restore(); }
function ladderTower(x, ty, by, s = 1) { // tall wooden ladder with small platform on top (world: base by, top ty)
  for (const dx of [-40, 40]) line([[x + dx * s, by], [x + dx * s * 0.6, ty]], 10 * s, WOOD); for (let y = by; y > ty; y -= 70 * s) line([[x - 38 * s, y], [x + 38 * s, y]], 7 * s, WOOD);
  for (const dx of [-1, 1]) line([[x, ty + 40], [x + dx * 420 * s, by + 40]], 4, 'rgba(60,40,20,0.6)'); rr(x - 70 * s, ty - 14 * s, 140 * s, 24 * s, 4); ol('#7a5a34', 6); }
function platformRock(x, y, h) { rr(x - 90, y, 180, 16, 4); ol('#7a5a34', 6); for (const dx of [-70, 70]) line([[x + dx, y + 16], [x + dx, y + h]], 12, WOOD); line([[x - 70, y + h * 0.5], [x + 70, y + 16]], 7, WOOD); line([[x + 70, y + h * 0.5], [x - 70, y + 16]], 7, WOOD); }
function water(t, y, w = 5000, col = RIV) { g.fillStyle = col; g.fillRect(-w, y, 2 * w, 3000); line([[-w, y], [w, y]], 6); g.strokeStyle = 'rgba(255,255,255,0.5)'; for (let i = 0; i < 18; i++) { const x = ((R(i) * 3000 + t * 60) % 3000) - 1500, yy = y + 40 + R(i + 1) * 300; line([[x, yy], [x + 70, yy]], 5, 'rgba(255,255,255,0.5)'); } }
function splash(x, y, k, s = 1) { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 1 - k; for (let i = 0; i < 10; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 9), r = easeOut(k) * 220 * s; circ(x + Math.cos(a) * r, y + Math.sin(a) * r * 1.4, (24 + 20 * R(i)) * s); ol('#e8f6fc', 4); } g.restore(); }
// ---------- sets ----------
// side view of a high fall: river surface ty from the left to edge ex, curtain to by
function brink(t, ex = 0, ty = 0, by = 1400, sp = 1, o = {}) {
  sky(o.top || '#8fb9d9', o.bot || '#eaf2f7'); L(0.1, () => clouds(t, -1300, 5)); L(0.15, () => birds(t % 20, -900, -900, 4, 1, 60));
  L(0.35, () => { g.fillStyle = o.far || '#5f8a4f'; g.fillRect(-4000, -320, 8000, 140); for (let i = 0; i < 9; i++) tree(-2600 + i * 620, -300, 0.7, i, t); });
  L(1, () => {
    g.fillStyle = '#6a5a4a'; poly([[ex, ty + 20], [ex + 40, by + 400], [-4000, by + 400], [-4000, ty + 20]]); ol('#6a5a4a', 6);
    g.fillStyle = RIV; g.fillRect(-4000, ty, ex + 4000, 140); line([[-4000, ty], [ex, ty]], 6);
    for (let i = 0; i < 26; i++) { const x = ex - ((R(i) * 3000 + t * 520 * sp) % 3000), y = ty + 20 + R(i + 1) * 100; line([[x, y], [Math.min(ex, x + 90), y]], 7, 'rgba(255,255,255,0.6)'); }
    g.beginPath(); g.moveTo(ex - 10, ty); g.quadraticCurveTo(ex + 160, ty + 30, ex + 230, ty + 260); g.lineTo(ex + 330, by); g.lineTo(ex + 40, by); g.lineTo(ex - 10, ty + 140); g.closePath(); ol('#cfeaf6', 6);
    g.save(); g.clip(); for (let i = 0; i < 18; i++) { const x = ex + i * 18, off = (t * 1300 + R(i) * 900) % 900; line([[x + off * 0.25, ty + off - 200], [x + off * 0.3, ty + off]], 10, 'rgba(80,160,200,0.5)'); } g.restore();
    g.fillStyle = RIV; g.fillRect(ex - 200, by, 6000, 3000); line([[ex - 200, by], [ex + 6000, by]], 6);
    for (let i = 0; i < 16; i++) { const ph = (t * 0.3 + R(i)) % 1; g.globalAlpha = 0.75 * Math.sin(ph * Math.PI); circ(ex + 160 + (R(i + 1) - 0.3) * 900, by - ph * 420, 80 + R(i + 2) * 110); ol(MIST, 0); } g.globalAlpha = 1;
  });
}
function frontFalls(t, o = {}) { // front view of a wide curtain, top y=-540, pool y=600
  sky(o.top || '#8fb9d9', o.bot || '#eaf2f7'); L(0.08, () => clouds(t, -1300, 5)); L(0.3, () => { g.fillStyle = o.far || '#5f8a4f'; g.fillRect(-3000, -700, 6000, 200); for (let i = 0; i < 8; i++) tree(-2000 + i * 560, -620, 0.6, i, t); });
  L(0.6, () => { g.fillStyle = RIV; g.fillRect(-3000, -540, 6000, 60); g.beginPath(); g.moveTo(-1400, -500); g.quadraticCurveTo(0, -620, 1400, -500); g.lineTo(1400, 600); g.lineTo(-1400, 600); g.closePath(); ol('#e8f6fc', 6); g.save(); g.clip(); for (let i = 0; i < 55; i++) { const x = -1400 + i * 52, off = (t * 900 + R(i) * 1100) % 1100; line([[x, -560 + off - 300], [x + 4, -560 + off]], 14, 'rgba(80,160,200,0.55)'); } g.restore();
    g.fillStyle = '#6a5a4a'; for (const sx of [-1, 1]) { poly([[sx * 1400, -560], [sx * 3000, -560], [sx * 3000, 700], [sx * 1400, 700]]); ol('#6a5a4a', 6); } });
  L(0.8, () => { g.fillStyle = RIV; g.fillRect(-3000, 600, 6000, 3000); line([[-3000, 600], [3000, 600]], 6); for (let i = 0; i < 14; i++) { const ph = (t * 0.15 + R(i)) % 1; g.globalAlpha = 0.55 * Math.sin(ph * Math.PI); circ((R(i + 1) - 0.5) * 2600, 620 - ph * 300, 90 + R(i + 2) * 120); ol(MIST, 0); } g.globalAlpha = 1; });
}
function mill(t) { g.fillStyle = '#8a6a50'; g.fillRect(-5000, -5000, 10000, 10000);
  L(0.5, () => { for (let i = -3; i <= 3; i++) { rr(i * 420 - 110, -700, 220, 320, 8); ol('#cfe3f0', 6); line([[i * 420, -700], [i * 420, -380]], 5); } line([[-3000, -260], [3000, -260]], 10, '#4a3a2a'); for (let i = -4; i <= 4; i++) { g.save(); g.translate(i * 360, -260); g.rotate(t * 3 * (i % 2 ? 1 : -1)); circ(0, 0, 70); ol('#b0a090', 6); for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 4); line([[-60, 0], [60, 0]], 6); } g.restore(); } });
  L(1, () => { g.fillStyle = '#6e5a44'; g.fillRect(-3000, 640, 6000, 2000); line([[-3000, 640], [3000, 640]], 7); for (let i = -3; i <= 3; i++) { const x = i * 600; rr(x - 200, 380, 400, 260, 8); ol('#5a4636', 6); for (let k = 0; k < 6; k++) { const yy = 400 + ((k * 40 + t * 200) % 220); line([[x - 180, yy], [x + 180, yy]], 3, 'rgba(255,255,255,0.7)'); } for (let k = 0; k < 4; k++) { rr(x - 150 + k * 90, 330, 30, 60, 8); ol('#f3efe2', 4); } } });
  L(1.15, () => { for (let i = 0; i < 20; i++) { const ph = (t * 0.1 + R(i)) % 1; g.globalAlpha = 0.6; circ(-1400 + R(i + 2) * 2800 + Math.sin(t + i) * 40, 700 - ph * 1600, 5); ol('#fff', 0); } g.globalAlpha = 1; }); }
function dam(t) { sky('#9cc6e6', '#f7e7c8'); L(0.1, () => clouds(t, -1100, 4)); L(0.35, () => { g.fillStyle = '#7fae6a'; poly([[-3000, 0], [-1600, -380], [-400, -120], [900, -460], [3000, -160], [3000, 300], [-3000, 300]]); ol('#7fae6a', 6); building(900, 120, 600, 520, { col: '#b85c3c', roof: '#5a4a4a', chim: true }); });
  L(1, () => { g.fillStyle = RIV; g.fillRect(-4000, 120, 8000, 200); rr(-3000, 120, 6000, 40, 4); ol('#a09a8e', 6); g.fillStyle = '#cfeaf6'; g.fillRect(-3000, 160, 6000, 480); g.save(); g.beginPath(); g.rect(-3000, 160, 6000, 480); g.clip(); for (let i = 0; i < 80; i++) { const x = -3000 + i * 75, off = (t * 700 + R(i) * 600) % 600; line([[x, 160 + off - 200], [x, 160 + off]], 10, 'rgba(80,160,200,0.5)'); } g.restore(); water(t, 640); }); }
function road(t) { sky('#f2c48a', '#fbe8c8'); L(0.1, () => { circ(380, -700, 120); ol('#ffd27a', 0); }); L(0.15, () => clouds(t, -1100, 4)); L(0.4, () => { g.fillStyle = '#c9a46a'; poly([[-3000, 300], [-1500, -200], [0, 100], [1400, -280], [3000, 200], [3000, 600], [-3000, 600]]); ol('#c9a46a', 6); for (let i = 0; i < 7; i++) tree(-2400 + i * 800, 300, 0.8, i + 3, t); });
  L(1, () => { g.fillStyle = '#b38b5a'; g.fillRect(-4000, 640, 8000, 2000); line([[-4000, 640], [4000, 640]], 6); line([[600, 640], [600, 280]], 14, WOOD); poly([[440, 300], [880, 300], [920, 360], [880, 420], [440, 420]]); ol('#e8dcc0', 6); txt('ROCHESTER →', 670, 360, 44, '#4a3a2a', 0); }); }
function cemetery(t) { sky('#6f7f95', '#c9ced6'); L(0.1, () => clouds(t * 0.3, -1100, 4, 1.2)); L(0.4, () => { g.fillStyle = '#5f6f5a'; g.fillRect(-4000, 300, 8000, 400); for (let i = 0; i < 7; i++) tree(-2400 + i * 800, 320, 0.8, i + 7, t); for (let i = 0; i < 6; i++) { rr(-1500 + i * 560, 200, 90, 130, 40); ol('#9aa0a6', 5); } });
  L(1, () => { g.fillStyle = '#7f8f6a'; g.fillRect(-4000, 640, 8000, 2000); line([[-4000, 640], [4000, 640]], 6); }); }
// ---------- shot table ----------
// P0 hook: Sam leaps from the ladder beside the huge falls; then a SMALLER fall appears
sh(0, 0, (t, u, lt) => { const j = seg(u, 0.12, 0.55), y = lerp(-900, 1380, easeIn(j)); camTo(lerp(700, 760, u), lerp(-500, 900, ease(seg(u, 0, 0.6))), 0.7); handheld(t, 8); brink(t, 0, 0, 1500, 1.6);
  L(1, () => { ladderTower(760, -900, 1500); if (j <= 0) person(760, -910, 320, SAM, pose('wings', t), { expr: 'grin', look: 0.3 }, t); else if (j < 1) person(760, y, 320, SAM, pose('wrap', t), { expr: 'determined', shadow: false }, t); splash(760, 1500, seg(u, 0.55, 0.85), 1.4); });
  screen(() => { if (j > 0 && j < 1) speedLines(t, 'v', 0.7); txt('SALTÓ JUNTO AL NIÁGARA', W / 2, 280, 70, '#fff', 14); if (u > 0.68) { const kk = back(seg(u, 0.68, 0.82)); g.save(); g.translate(W / 2, H - 380); g.scale(kk, kk); txt('…Y LO VENCIÓ', 0, 0, 80, '#ffb347', 14); txt('UNA MÁS CHICA', 0, 100, 80, '#ffb347', 14); g.restore(); } });
  shakeAt(t, t - lt + dur(0) * 0.55, 30); }, 1);
// P1 the cotton mill: boy Sam carrying bobbins past the looms, boss watching
sh(1, 0, (t, u, lt) => { const x = lerp(-700, 300, u); camTo(x * 0.7, 330, 1.0); mill(t);
  L(1, () => { person(x, 660, 400, BOY, pose('walk', t, { armL: 0.9, armR: -0.9, elbL: -1.2, elbR: 1.2 }), { expr: 'neutral', look: 0.6 }, t); rr(x - 70, 470, 140, 60, 10); ol('#f3efe2', 5); person(x * 0.7 + 360, 660, 520, BOSS, pose('point', t), { expr: 'angry', look: -0.8 }, t, true); });
  title('RHODE ISLAND · FÁBRICA', lt, 300, 72); });
// P2 the dam: kids watch boy Sam jump into the river
sh(2, 0, (t, u, lt) => { const j = seg(u, 0.25, 0.7); camTo(lerp(-150, -100, u), j <= 0 ? 260 : lerp(260, 520, ease(j)), 0.95); dam(t);
  L(1, () => { if (j <= 0) person(-100, 120, 380, BOY, pose('wings', t), { expr: 'grin', look: 0 }, t); else if (j < 1) person(-100 + j * 80, lerp(120, 760, easeIn(j)), 380, BOY, pose('leap'), { expr: 'happy', shadow: false }, t); splash(-20, 660, seg(u, 0.7, 0.98));
    person(-560, 120, 320, KID2, pose(j > 0.9 ? 'clap' : 'point', t), { expr: 'happy', look: 0.6 }, t); person(400, 120, 320, KID3, pose(j > 0.9 ? 'clap' : 'shock', t), { expr: j > 0.9 ? 'happy' : 'shock', look: -0.6 }, t, true); });
  tag('¡POR DIVERSIÓN!', u, 0.75, 330, '#3f8fb8'); }, 1);
// P3 Paterson 1827: tiny Sam leaps off the ledge of a wide fall, crowd from below
sh(3, 0, (t, u, lt) => { const j = seg(u, 0.3, 0.75); camPath([0, -200, 0.55], [0, 200, 0.7], u); frontFalls(t, { far: '#6f8a4f' });
  L(0.8, () => { if (j <= 0) person(200, -540, 220, SAM, pose('wings', t), { expr: 'grin' }, t); else if (j < 1) person(200, lerp(-540, 640, easeIn(j)), 220, SAM, pose('wrap', t), { expr: 'determined', shadow: false }, t); splash(200, 610, seg(u, 0.75, 1)); });
  L(1, () => crowdRow(t, -1300, 1300, 9, 460, 330, { pose: () => (j >= 1 ? 'clap' : 'point'), expr: () => (j >= 1 ? 'happy' : 'shock'), look: 0 }));
  title('1827 · PATERSON · 21 m', lt, 280, 70); }, 1);
// P4 he surfaces smiling; coins rain into his hat
sh(4, 0, (t, u, lt) => { const pop = seg(u, 0.05, 0.3); camPath([0, 300, 1.0], [0, 330, 1.15], u); frontFalls(t);
  L(1, () => { g.fillStyle = '#7a6a55'; g.fillRect(-3000, 660, 6000, 900); line([[-3000, 660], [3000, 660]], 6); person(-100, lerp(900, 680, back(pop)), 520, SAM, pose(u > 0.45 ? 'carry' : 'wings', t), { expr: 'grin', sweat: true, shadow: false }, t);
    if (u > 0.45) { ell(-100, 410, 90, 30); ol('#3a3030', 6); for (let i = 0; i < 9; i++) { const ph = ((lt * 0.9 + R(i)) % 1); coin(-100 + (R(i + 2) - 0.5) * 500 * (1 - ph), lerp(-300, 400, ph), 24, t * 6 + i); } }
    crowdRow(t, 300, 680, 3, 460, 280, { pose: () => 'clap', expr: () => 'happy', look: -0.7, noflip: true }); });
  tag('LA GENTE PAGA', u, 0.5, 330, '#c9a24a', '#2b1d14'); });
// P5 the motto: Sam proud on a rock, quote card
sh(5, 0, (t, u, lt) => { camPath([0, 380, 1.1], [0, 360, 1.3], u); brink(t, 1600, 620, 2400, 0.5, { top: '#f2c48a', bot: '#fbe8c8' });
  L(1, () => { g.fillStyle = '#7a6a55'; poly([[-500, 660], [-300, 540], [300, 540], [500, 660]]); ol('#8a7a65', 6); person(0, 550, 520, SAMC, pose('proud', t), { expr: 'smug', talk: true }, t); });
  screen(() => { const k = back(seg(u, 0.15, 0.35)); g.save(); g.translate(W / 2, 330); g.scale(k, k); rr(-470, -150, 940, 300, 30); ol('#f3efe2', 8); txt('«ALGUNAS COSAS SE PUEDEN', 0, -55, 48, '#2b1d14', 0); txt('HACER TAN BIEN', 0, 5, 48, '#2b1d14', 0); txt('COMO OTRAS»', 0, 65, 48, '#c0392b', 0); g.restore(); }); });
// P6 1829: poster on a tavern wall: NIAGARA
sh(6, 0, (t, u, lt) => { camPath([0, 340, 1.0], [80, 300, 1.25], u); road(t);
  L(1, () => { rr(-700, 0, 900, 640, 8); ol('#c9a06a', 6); const k = back(seg(u, 0.1, 0.35)); g.save(); g.translate(-250, 260); g.scale(k, k); g.rotate(-0.04); rr(-260, -230, 520, 400, 10); ol('#f4ecd8', 6); txt('NIÁGARA', 0, -150, 66, '#c0392b', 0); txt('¡SALTO!', 0, -70, 54, '#2b1d14', 0); g.save(); g.translate(0, 70); g.scale(0.5, 0.5); rr(-240, -150, 480, 260, 10); ol('#cfeaf6', 6); g.restore(); txt('1829', 0, 150, 40, '#2b1d14', 0); g.restore();
    person(380, 660, 540, SAMC, pose('think', t), { expr: 'grin', look: -0.9 }, t, true); }); title('1829', lt, 280, 96); });
// P7 the giant ladder over the river (tilt up)
sh(7, 0, (t, u, lt) => { camPath([300, 1300, 0.75], [300, -400, 0.6], u, ease); brink(t, -300, 0, 1500, 1.2);
  L(1, () => { ladderTower(300, -1000, 1500); for (let i = 0; i < 3; i++) person(80 + i * 200, 1500, 240, [WORK, BOSS, WORK][i], pose('point', t + i), { expr: 'shock', look: 0.5 }, t); person(300, -1010, 200, SAM, pose('wings', t), { expr: 'grin' }, t); });
  tag('ESCALERA GIGANTE', u, 0.4, 330, '#7a5a34'); });
// P8 jump from 24 m, splash, alive
sh(8, 0, (t, u, lt) => { const j = seg(u, 0.1, 0.5); camTo(300, j <= 0 ? -500 : lerp(-500, 1300, ease(seg(u, 0.1, 0.6))), 0.7); handheld(t, 8); brink(t, -300, 0, 1500, 1.4);
  L(1, () => { ladderTower(300, -600, 1500); if (j <= 0) person(300, -610, 260, SAM, pose('wings', t), { expr: 'grin' }, t); else if (j < 1) person(300, lerp(-610, 1520, easeIn(j)), 260, SAM, pose('wrap', t), { expr: 'determined', shadow: false }, t); splash(300, 1500, seg(u, 0.5, 0.75), 1.2);
    if (u > 0.7) person(420, lerp(1800, 1560, back(seg(u, 0.7, 0.85))), 300, SAM, pose('wings', t), { expr: 'grin', shadow: false }, t); });
  screen(() => { if (j > 0 && j < 1) speedLines(t, 'v', 0.7); const m = Math.round(24 * ease(j)); txt(`${m} m`, W - 190, 380, 96, '#ffd23f', 12); if (u > 0.75) txt('¡VIVO!', W / 2, 300, 120, '#ffd23f', 16); }); shakeAt(t, t - lt + dur(8) * 0.5, 26); }, 1);
// P9 10,000 people, 37 m
sh(9, 0, (t, u, lt) => { const j = seg(u, 0.4, 0.8); camTo(lerp(-200, 0, u), lerp(600, 300, ease(u)), 0.62); brink(t, -300, 0, 1500, 1.4);
  L(1, () => { ladderTower(300, -1100, 1500); if (j <= 0) person(300, -1110, 200, SAM, pose('wings', t), {}, t); else if (j < 1) person(300, lerp(-1110, 1520, easeIn(j)), 200, SAM, pose('wrap', t), { shadow: false }, t); splash(300, 1500, seg(u, 0.8, 1)); });
  L(1.2, () => { for (let r = 0; r < 2; r++) crowdRow(t + r, -1800 + r * 150, 1900 + r * 260, 13, 420, 300, { off: r * 3, pose: () => (j >= 1 ? 'clap' : 'point'), expr: () => (j >= 1 ? 'happy' : 'shock'), look: 0.4 }); });
  title('10 000 PERSONAS', lt, 280, 84); screen(() => { if (j > 0) txt(`${Math.round(37 * ease(j))} m`, W - 190, 420, 90, '#ffd23f', 12); }); }, 1);
// P10 off to Rochester for money (walks with bundle, coin thought)
sh(10, 0, (t, u, lt) => { const x = lerp(-900, 200, u); camTo(x + 200, 330, 1.0); road(t);
  L(1, () => { person(x, 660, 520, SAMC, pose('walk', t), { expr: 'smile', look: 0.6 }, t); line([[x + 60, 340], [x + 160, 260]], 8, WOOD); circ(x + 170, 260, 40); ol('#c9a06a', 5);
    const k = back(seg(u, 0.25, 0.45)); g.save(); g.translate(x - 40, 120); g.scale(k, k); ell(0, 0, 120, 80); ol('#fff', 6); coin(-30, 0, 30, t * 4); coin(35, -5, 30, t * 4 + 1); g.restore(); }); });
// P11 6 November: Sam tosses his bear cub from the ledge
sh(11, 0, (t, u, lt) => { const k = seg(u, 0.4, 0.95); camTo(lerp(-150, 100, u), lerp(-80, 300, ease(k)), 0.85); brink(t, 200, 0, 1400, 1.1, { top: '#b9c2cc', bot: '#eef0f2', far: '#8a7a55' });
  L(1, () => { g.fillStyle = '#6a5a4a'; rr(-400, 0, 640, 40, 6); ol('#6a5a4a', 6); person(-120, 10, 420, SAMC, pose(k > 0 ? 'point' : 'carry', t, k > 0 ? { armR: -1.2 } : {}), { expr: 'grin', look: 0.8 }, t);
    if (k <= 0) bear(-60, -130, 0.75, t, -0.1); else bear(lerp(0, 380, k), lerp(-150, 1450, easeIn(k)) + Math.sin(k * 3) * -100, 0.75, t, k * 3); });
  title('6 DE NOVIEMBRE', lt, 280, 86); }, 1);
// P12 the cub swims to shore… and Sam jumps after
sh(12, 0, (t, u, lt) => { const j = seg(u, 0.5, 0.85); camTo(lerp(400, 300, u), lerp(1300, 1100, u), 0.8); brink(t, 200, 0, 1400, 1.0, { top: '#b9c2cc', bot: '#eef0f2', far: '#8a7a55' });
  L(1, () => { g.fillStyle = '#7a6a55'; poly([[900, 1380], [1500, 1300], [3000, 1300], [3000, 1800], [900, 1800]]); ol('#7a6a55', 6); const bx = lerp(420, 1050, ease(seg(u, 0, 0.5))); bear(bx, u < 0.5 ? 1450 : 1340, 0.8, t, 0, u < 0.5); if (u >= 0.5) { g.save(); g.translate(bx + 80, 1180); txt('¡SALVO!', 0, 0, 46, '#2b6b3a', 8); g.restore(); }
    if (j > 0 && j < 1) person(280, lerp(200, 1420, easeIn(j)), 320, SAMC, pose('wrap', t), { expr: 'grin', shadow: false }, t); splash(280, 1400, seg(u, 0.85, 1)); }); }, 1);
// P13 collecting money: hat almost empty, Sam pleads, points up
sh(13, 0, (t, u, lt) => { camPath([0, 380, 1.15], [0, 330, 1.3], u); brink(t, 1600, 620, 2400, 0.5, { top: '#b9c2cc', bot: '#eef0f2', far: '#8a7a55' });
  L(1, () => { g.fillStyle = '#7a6a55'; g.fillRect(-3000, 660, 6000, 900); line([[-3000, 660], [3000, 660]], 6); person(-160, 680, 540, SAMC, pose(u < 0.55 ? 'plead' : 'point', t, u < 0.55 ? {} : { armR: -2.8 }), { expr: u < 0.55 ? 'worried' : 'grin', look: 0.5, talk: u >= 0.55 }, t);
    ell(220, 650, 100, 30); ol('#3a3030', 6); coin(200, 630, 18, 0.2); txt('3 ¢', 220, 560, 50, '#2b1d14', 6); });
  tag(u < 0.55 ? 'POCO DINERO' : '¡MÁS ALTO!', u, 0.15, 320, u < 0.55 ? '#7a5a34' : '#c0392b'); });
// P14 Friday 13: calendar slams, then the 8 m wooden platform on top of the falls
sh(14, 0, (t, u, lt) => { fx({ sepia: 0.15 }); camPath([150, -200, 0.75], [200, -450, 0.9], u); brink(t, 0, 0, 1400, 1.1, { top: '#8a95a5', bot: '#d9dde2', far: '#6a6a55' });
  L(1, () => { platformRock(120, -360, 380); const hit = Math.sin(t * 7); person(-200, 20, 320, WORK, pose('stamp', t, { armR: -2.2 + Math.max(0, hit) * 1.4 }), { expr: 'determined', look: 0.8 }, t); person(120, -370, 260, SAMC, pose('proud', t), { expr: 'smug' }, t); });
  screen(() => { const k = back(seg(u, 0.05, 0.25)); g.save(); g.translate(W / 2, 360); g.scale(k, k); g.rotate(-0.05); rr(-220, -190, 440, 380, 16); ol('#f3efe2', 8); rr(-220, -190, 440, 100, 16); ol('#2b2b2b', 8); txt('VIERNES', 0, -140, 52, '#fff', 0); txt('13', 0, 40, 180, '#c0392b', 0); g.restore(); if (u > 0.55) txt('+8 m', W - 170, 900, 80, '#ffd23f', 12); }); shakeAt(t, t - lt + 0.3, 14); });
// P15 8,000 people waiting in the cold
sh(15, 0, (t, u, lt) => { fx({ sepia: 0.15 }); camPath([0, 400, 0.8], [0, 450, 0.95], u); sky('#7a8696', '#cfd4da'); L(0.15, () => clouds(t * 0.4, -1100, 5)); L(0.4, () => { frontFalls(t, { top: '#7a8696', bot: '#cfd4da', far: '#6a6a55' }); });
  L(1, () => { for (let r = 0; r < 2; r++) crowdRow(t + r, -1500 + r * 160, 1000 + r * 260, 10, 440, 330, { cast: COLD, off: r * 2, pose: () => 'cover', expr: () => 'worried', look: 0 }); for (let i = 0; i < 10; i++) { const ph = (t * 0.6 + R(i)) % 1; g.globalAlpha = 0.5 * (1 - ph); circ(-1400 + i * 300 + ph * 30, 700 - ph * 80, 14 + ph * 20); ol('#fff', 0); } g.globalAlpha = 1; });
  screen(() => frost(t)); title('8 000 PERSONAS · FRÍO', lt, 280, 72); });
// P16 he jumps… but not straight (tilting), cut before entry
sh(16, 0, (t, u, lt) => { fx({ sepia: 0.15 }); const j = seg(u, 0.25, 0.95); camTo(140, j <= 0 ? -650 : lerp(-650, 500, ease(j)), 0.85); handheld(t, 10); brink(t, 0, 0, 1400, 1.1, { top: '#8a95a5', bot: '#d9dde2', far: '#6a6a55' });
  L(1, () => { platformRock(120, -360, 380); if (j <= 0) person(120, -370, 300, SAMC, pose('wings', t), { expr: 'neutral' }, t); else { g.save(); g.translate(120 + j * 120, lerp(-460, 1000, easeIn(j))); g.rotate(lerp(0, 1.3, j)); person(0, 90, 300, SAMC, pose('shock'), { expr: 'shock', shadow: false }, t); g.restore(); } });
  screen(() => { if (j > 0) speedLines(t, 'v', 0.8); if (u > 0.55) { g.globalAlpha = seg(u, 0.55, 0.7); txt('NO CAE DERECHO', W / 2, 300, 84, '#ff6b5a', 14); g.globalAlpha = 1; } }); }, 1);
// P17 a thud, the crowd waits, the water closes, nobody surfaces
sh(17, 0, (t, u, lt) => { fx({ sepia: 0.3 }); camPath([300, 1100, 0.8], [300, 1150, 0.95], u); brink(t, 0, 0, 1400, 0.8, { top: '#8a95a5', bot: '#d9dde2', far: '#6a6a55' });
  L(1, () => { splash(320, 1400, seg(u, 0, 0.25), 1.5); for (let i = 0; i < 3; i++) { const ph = (lt * 0.5 + i / 3) % 1; g.globalAlpha = (1 - ph) * 0.7; ell(320, 1430, 60 + ph * 420, 12 + ph * 50); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = '#7a6a55'; poly([[900, 1380], [1500, 1300], [3000, 1300], [3000, 1900], [900, 1900]]); ol('#7a6a55', 6); crowdRow(t, 1000, 1420, 4, 400, 230, { cast: COLD, pose: () => 'cover', expr: () => 'worried', look: -0.8, noflip: true, talk: false }); });
  screen(() => { if (u < 0.2) txt('¡PLAF!', W / 2, 360, 120, '#fff', 14); if (u > 0.55) { g.globalAlpha = seg(u, 0.55, 0.7); txt('…Y NO SALE', W / 2, 330, 96, '#fff', 14); g.globalAlpha = 1; } }); shakeAt(t, t - lt + 0.05, 20); });
// P18 the grave board: "Here lies Sam Patch — such is fame"
sh(18, 0, (t, u, lt) => { fx({ sepia: 0.2 }); camPath([0, 300, 0.95], [0, 340, 1.2], u); cemetery(t);
  L(1, () => { line([[-260, 660], [-260, 100]], 22, '#6b5a44'); line([[260, 660], [260, 100]], 22, '#6b5a44'); rr(-340, 60, 680, 380, 12); ol('#c9b08a', 8); txt('AQUÍ YACE', 0, 140, 58, '#3a2a1a', 0); txt('SAM PATCH', 0, 230, 72, '#3a2a1a', 0); txt('ASÍ ES LA FAMA', 0, 350, 54, '#8a2a2a', 0); for (let i = 0; i < 6; i++) { const ph = (t * 0.12 + R(i)) % 1; bird(-1200 + ph * 2400, -500 + R(i + 1) * 200, 0.6, t + i); } }); });
// P19 question card over the night falls
sh(19, 0, (t, u, lt) => { camPath([0, -100, 0.55], [0, 0, 0.62], u); frontFalls(t, { top: '#2b3550', bot: '#7a6a8a', far: '#3a4a3a' });
  L(0.9, () => { platformRock(300, -900, 360); person(300, -910, 160, SAMC, pose('wings', t), {}, t); });
  screen(() => { g.fillStyle = 'rgba(10,8,20,0.35)'; g.fillRect(0, 0, W, H); const k = back(seg(u, 0.05, 0.3)); g.save(); g.translate(W / 2, H / 2 + 200); g.scale(k, k); txt('¿TÚ HABRÍAS', 0, -80, 100, '#fff', 14); txt('SALTADO?', 0, 50, 120, '#ffd23f', 16); g.restore(); }); });

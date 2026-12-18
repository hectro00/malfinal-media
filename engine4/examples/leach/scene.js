// Bobby Leach — cataratas del Niágara 1911 / cáscara de naranja 1926 (engine4)
import { K, W, H, OUT, clamp, lerp, ease, easeIn, easeOut, back, R, seg, ol, rr, circ, ell, line, poly, txt, L, screen, camTo, camPath, shakeAt, handheld,
  person, pose, mixPose, cloud, bird, tree, lamp, building, puff, speedLines, sky, wind } from './engine.js';
import { PH, st, en, dur, sh, fx, CROWD, SKYT, SKYB, clouds, birds, ground, vign, crowdRow } from './lib.js';
export { FRAMES, frame, post, blurN } from './lib.js';
const g = K.g;
// ---------- cast ----------
const BOB = { skin: '#f0c39b', hair: '#3a2416', hairStyle: 'side', mustache: true, shirt: '#e8e2d2', jacket: '#7a2f2f', pants: '#2d3a55', shoes: '#1b1b1b', tie: '#c9a24a', seed: 1 };
const STUNT = { skin: '#f0c39b', hair: '#3a2416', hairStyle: 'side', mustache: true, shirt: '#c0392b', pants: '#f3efe2', shoes: '#1b1b1b', seed: 1 };
const OLDB = { skin: '#f0c39b', hair: '#b9b4ab', hairStyle: 'side', mustache: true, hat: 'bowler', hatColor: '#3a3030', coat: '#4a5a6a', shirt: '#eee', pants: '#2a2a30', shoes: '#1b1b1b', seed: 1 };
const LADY = { skin: '#f5d2b3', hair: '#6b6b6b', hairStyle: 'bun', dress: true, coat: '#3a3f55', pants: '#3a3f55', shoes: '#222', seed: 5 };
const SMITH = { skin: '#c98e62', hair: '#141414', hairStyle: 'bald', beard: true, shirt: '#6b5a3a', pants: '#33404d', shoes: '#222', seed: 4 };
const HELP = { skin: '#e8b98f', hair: '#5a3b22', hairStyle: 'side', hat: 'cap', hatColor: '#2f3b2f', jacket: '#5a4636', shirt: '#eee', pants: '#2a2a30', shoes: '#1b1b1b', mustache: true, seed: 2 };
const DOC = { skin: '#f5d2b3', hair: '#7a5a3a', hairStyle: 'side', glasses: true, coat: '#f4f4f4', shirt: '#cfe3f0', pants: '#2a2a30', shoes: '#1b1b1b', seed: 6 };
const RIV = '#3f8fb8', MIST = '#f4fbff';
// ---------- props ----------
function barrel(x, y, s = 1, rot = 0, o = {}) { // centred steel barrel, 260 tall at s=1
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.beginPath(); g.moveTo(-90, -130); g.quadraticCurveTo(-125, 0, -90, 130); g.lineTo(90, 130); g.quadraticCurveTo(125, 0, 90, -130); g.closePath(); ol('#8e9aa6', 7);
  g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,0.28)'; g.fillRect(-60, -140, 30, 280); g.restore();
  for (const yy of [-95, 0, 95]) { g.beginPath(); g.moveTo(-108, yy - 12); g.quadraticCurveTo(0, yy - 4, 108, yy - 12); g.lineTo(108, yy + 12); g.quadraticCurveTo(0, yy + 20, -108, yy + 12); g.closePath(); ol('#4d5661', 5); for (let k = -3; k <= 3; k++) { circ(k * 28, yy + 4, 4); g.fillStyle = '#c9d2da'; g.fill(); } }
  if (o.lid !== false) { ell(0, -130, 90, 18); ol('#6f7b86', 6); }
  if (o.label) { rr(-70, -45, 140, 70, 8); ol('#f3efe2', 4); txt(o.label, 0, -10, 30, '#7a2f2f', 0); }
  g.restore();
}
function peel(x, y, s = 1, rot = 0) { // orange peel lying on the ground
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  for (const [a, dx] of [[-0.5, -38], [0.1, 0], [0.6, 40]]) { g.save(); g.translate(dx, 0); g.rotate(a); g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(0, -70, 34, 0); g.quadraticCurveTo(0, -22, -34, 0); g.closePath(); ol('#f08a1c', 5); g.beginPath(); g.moveTo(-22, -6); g.quadraticCurveTo(0, -40, 22, -6); g.strokeStyle = '#fff3d6'; g.lineWidth = 6; g.stroke(); g.restore(); }
  g.restore();
}
function orange(x, y, r) { circ(x, y, r); ol('#f39a2b', 6); ell(x + r * 0.1, y - r * 0.95, r * 0.25, r * 0.12, 0.4); ol('#4f8a3a', 4); g.fillStyle = 'rgba(255,255,255,0.35)'; ell(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.15, -0.6); g.fill(); }
function title(s, lt, y = 300, sz = 92, col = '#fff') { screen(() => { const a = seg(lt, 0.1, 0.4); g.globalAlpha = a; g.save(); g.translate(W / 2, y); const k = 0.7 + 0.3 * back(seg(lt, 0.1, 0.45)); g.scale(k, k); txt(s, 0, 0, sz, col, 14); g.restore(); g.globalAlpha = 1; }); }
function tag(s, u, a, y, col = '#c0392b', fg = '#fff', sz = 60, rot = -0.06) { if (u <= a) return; screen(() => { const k = back(seg(u, a, a + 0.15)); g.save(); g.translate(W / 2, y); g.rotate(rot); g.scale(k, k); g.font = `900 ${sz}px Poppins`; const w = g.measureText(s).width + 80; rr(-w / 2, -sz * 0.9, w, sz * 1.8, 18); ol(col, 8); txt(s, 0, 0, sz, fg, 0); g.restore(); }); }
// ---------- sets ----------
// side view of the Horseshoe brink: river surface y=ty from the left up to edge ex, curtain falls to by
function brink(t, ex = 0, ty = 0, by = 1400, sp = 1) {
  sky('#8fb9d9', '#eaf2f7'); L(0.1, () => clouds(t, -1300, 5)); L(0.15, () => birds(t % 20, -900, -900, 4, 1, 60));
  L(0.35, () => { g.fillStyle = '#5f8a4f'; g.fillRect(-4000, -320, 8000, 140); for (let i = 0; i < 9; i++) tree(-2600 + i * 620, -300, 0.7, i, t); });
  L(1, () => {
    // cliff below
    g.fillStyle = '#6a5a4a'; poly([[ex, ty + 20], [ex + 40, by + 400], [-4000, by + 400], [-4000, ty + 20]]); ol('#6a5a4a', 6);
    // river surface + flow
    g.fillStyle = RIV; g.fillRect(-4000, ty, ex + 4000, 140); line([[-4000, ty], [ex, ty]], 6);
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 7; for (let i = 0; i < 26; i++) { const x = ex - ((R(i) * 3000 + t * 520 * sp) % 3000), y = ty + 20 + R(i + 1) * 100; line([[x, y], [Math.min(ex, x + 90), y]], 7, 'rgba(255,255,255,0.6)'); }
    // curtain
    g.beginPath(); g.moveTo(ex - 10, ty); g.quadraticCurveTo(ex + 160, ty + 30, ex + 230, ty + 260); g.lineTo(ex + 330, by); g.lineTo(ex + 40, by); g.lineTo(ex - 10, ty + 140); g.closePath(); ol('#cfeaf6', 6);
    g.save(); g.clip(); for (let i = 0; i < 18; i++) { const x = ex + i * 18, off = (t * 1300 + R(i) * 900) % 900; line([[x + off * 0.25, ty + off - 200], [x + off * 0.3, ty + off]], 10, 'rgba(80,160,200,0.5)'); } g.restore();
    // plunge pool + mist
    g.fillStyle = RIV; g.fillRect(ex - 200, by, 4000, 3000); line([[ex - 200, by], [ex + 4000, by]], 6);
    for (let i = 0; i < 16; i++) { const ph = (t * 0.3 + R(i)) % 1; g.globalAlpha = 0.75 * Math.sin(ph * Math.PI); circ(ex + 160 + (R(i + 1) - 0.3) * 900, by - ph * 420, 80 + R(i + 2) * 110); ol(MIST, 0); } g.globalAlpha = 1;
  });
}
function frontFalls(t, u = 0) { // front view (like the postcards)
  sky('#8fb9d9', '#eaf2f7'); L(0.08, () => clouds(t, -1300, 5)); L(0.3, () => { g.fillStyle = '#5f8a4f'; g.fillRect(-3000, -700, 6000, 200); for (let i = 0; i < 8; i++) tree(-2000 + i * 560, -620, 0.6, i, t); });
  L(0.6, () => { g.fillStyle = RIV; g.fillRect(-3000, -540, 6000, 60); g.beginPath(); g.moveTo(-1400, -500); g.quadraticCurveTo(0, -620, 1400, -500); g.lineTo(1400, 600); g.lineTo(-1400, 600); g.closePath(); ol('#e8f6fc', 6); g.save(); g.clip(); for (let i = 0; i < 55; i++) { const x = -1400 + i * 52, off = (t * 900 + R(i) * 1100) % 1100; line([[x, -560 + off - 300], [x + 4, -560 + off]], 14, 'rgba(80,160,200,0.55)'); } g.restore(); });
  L(0.8, () => { g.fillStyle = RIV; g.fillRect(-3000, 600, 6000, 3000); for (let i = 0; i < 14; i++) { const ph = (t * 0.15 + R(i)) % 1; g.globalAlpha = 0.55 * Math.sin(ph * Math.PI); circ((R(i + 1) - 0.5) * 2600, 620 - ph * 300, 90 + R(i + 2) * 120); ol(MIST, 0); } g.globalAlpha = 1; });
}
function room(col = '#e9e2d0', floor = '#a07a55', fy = 640) { g.fillStyle = col; g.fillRect(-4000, -4000, 8000, 8000); L(1, () => { g.fillStyle = floor; g.fillRect(-3000, fy, 6000, 2000); line([[-3000, fy], [3000, fy]], 7); for (let k = -10; k <= 10; k++) line([[k * 200, fy], [k * 260, fy + 900]], 4, 'rgba(0,0,0,0.12)'); }); }
function bed(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); rr(-320, -150, 640, 110, 14); ol('#f4f4f4', 6); rr(-340, -60, 680, 40, 8); ol('#9aa6b2', 6); for (const sx of [-1, 1]) { rr(sx * 330 - 10, -260, 20, 260, 6); ol('#9aa6b2', 5); } rr(-320, -210, 150, 70, 30); ol('#ffffff', 5); g.restore(); }
function calendar(x, y, s, label, k) { g.save(); g.translate(x, y); g.scale(s, s); rr(-150, -170, 300, 340, 16); ol('#f3efe2', 7); rr(-150, -170, 300, 80, 16); ol('#c0392b', 7); txt(label, 0, 30, 110, '#2b2b2b', 0); g.restore(); }
function street(t, nz = true) { sky('#9cc6e6', '#f7e7c8'); L(0.08, () => { circ(-380, -900, 110); ol('#ffd96b', 0); }); L(0.12, () => clouds(t, -1100, 4));
  L(0.4, () => { g.fillStyle = '#7fae6a'; poly([[-3000, 0], [-1800, -520], [-700, -200], [300, -600], [1500, -180], [3000, -420], [3000, 200], [-3000, 200]]); ol('#7fae6a', 6); });
  L(0.85, () => { for (let i = -6; i < 6; i++) building(i * 430, 420, 400, 520 + R(i + 30) * 260, { col: ['#e9dcc3', '#d7c9b0', '#efe3cf', '#cdbfa6'][(i + 8) % 4], roof: '#7a5a4a', door: true, chim: false }); });
  L(1, () => { g.fillStyle = '#b8b2a6'; g.fillRect(-4000, 420, 8000, 260); line([[-4000, 420], [4000, 420]], 6); for (let k = -20; k <= 20; k++) line([[k * 200, 420], [k * 200 - 30, 680]], 4, 'rgba(0,0,0,0.15)'); g.fillStyle = '#5f5a55'; g.fillRect(-4000, 680, 8000, 2000); line([[-4000, 680], [4000, 680]], 6); for (let i = -8; i < 8; i++) lamp(i * 600 + 150, 430, 1.0, 0); });
}
// ---------- shot table ----------
// P0 hook: the barrel tumbles down the falls, then an orange peel slaps into frame
sh(0, 0, (t, u, lt) => { const k = seg(u, 0, 0.62), by = lerp(150, 1350, easeIn(k)); camTo(220, lerp(200, 900, ease(k)), 0.9, Math.sin(t * 2) * 0.03); handheld(t, 8); brink(t, -60, 0, 1500, 1.6);
  L(1, () => { if (k < 1) barrel(200 + k * 260, by, 0.9, t * 5); else puff(420, 1480, 1.6, seg(u, 0.62, 0.95), MIST); });
  screen(() => { if (k < 1) speedLines(t, 'v', 0.7); txt('SOBREVIVIÓ ESTO…', W / 2, 300, 82, '#fff', 14); if (u > 0.7) { const kk = back(seg(u, 0.7, 0.85)); g.save(); g.translate(W / 2, H - 560); g.scale(kk, kk); peel(0, 60, 2.6, -0.2); g.restore(); txt('…PERO NO ESTO', W / 2, H - 340, 82, '#ffb347', 14); } });
  shakeAt(t, t - lt + dur(0) * 0.62, 34); }, 1);
// P1 the peel waits on the sidewalk (spotlight, a shoe approaches)
sh(1, 0, (t, u, lt) => { camPath([0, 560, 1.6], [0, 600, 2.0], u); street(t); L(1, () => { peel(0, 640, 2.0, 0.1); const fx2 = lerp(-520, -250, ease(u)); ell(fx2, 630, 110, 44); ol('#1b1b1b', 7); rr(fx2 - 70, 430, 110, 200, 30); ol('#2a2a30', 7); });
  screen(() => { const gr = g.createRadialGradient(W / 2, H / 2 + 80, 160, W / 2, H / 2 + 80, 700); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(10,8,20,0.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); if (u > 0.35) { g.globalAlpha = seg(u, 0.35, 0.5); txt('¿UNA BROMA?', W / 2, 360, 96, '#fff', 14); g.globalAlpha = 1; } }); });
// P2 circus: Bobby high-dives from a platform into a tiny tub
sh(2, 0, (t, u, lt) => { const j = seg(u, 0.45, 0.85); camTo(lerp(-420, 300, ease(j)), j <= 0 ? lerp(-1250, -1150, u / 0.45) : lerp(-1150, 380, easeIn(j)), 0.85); g.fillStyle = '#5a2a3a'; g.fillRect(-5000, -5000, 10000, 10000);
  L(0.4, () => { for (let k = -6; k <= 6; k++) { g.beginPath(); g.moveTo(0, -1700); g.lineTo(k * 520, 700); g.lineTo(k * 520 + 260, 700); g.closePath(); ol(k % 2 ? '#e8e2d2' : '#c0392b', 5); } for (let i = 0; i < 6; i++) { const a = t * 0.8 + i; g.globalAlpha = 0.25; poly([[-200 + i * 80, -1600], [Math.sin(a) * 900, 700], [Math.sin(a) * 900 + 300, 700]]); g.fillStyle = '#fff6c8'; g.fill(); g.globalAlpha = 1; } });
  L(0.8, () => crowdRow(t, -1300, 1400, 9, 420, 330, { pose: () => (j > 0.9 ? 'clap' : 'stand'), expr: () => (j > 0.9 ? 'happy' : 'shock'), look: 0 }));
  L(1, () => { rr(-560, -1100, 30, 1800, 4); ol('#c9a24a', 5); rr(-640, -1120, 240, 34, 6); ol('#8a5a34', 6); rr(180, 540, 300, 160, 14); ol('#8a5a34', 7); rr(195, 555, 270, 40, 10); ol(RIV, 5);
    if (j <= 0) person(-520, -1120, 420, STUNT, pose(u > 0.3 ? 'wings' : 'proud', t), { expr: 'smug', look: 0.6 }, t);
    else if (j < 1) { const x = lerp(-520, 330, j), y = lerp(-1300, 520, easeIn(j)); g.save(); g.translate(x, y); g.rotate(lerp(0, Math.PI, j)); person(0, 160, 420, STUNT, pose('leap'), { expr: 'determined', shadow: false }, t); g.restore(); }
    else { puff(330, 560, 1.3, seg(u, 0.85, 1), MIST); } });
  title('CIRCO · ARRIESGARSE', lt, 300, 76); shakeAt(t, t - lt + dur(2) * 0.85, 24); }, 1);
// P3 the dream: Bobby at the railing, thought bubble with the falls
sh(3, 0, (t, u, lt) => { camPath([150, 200, 0.95], [250, 120, 1.1], u); frontFalls(t); L(1, () => { g.fillStyle = '#7a6a55'; g.fillRect(-3000, 640, 6000, 900); line([[-3000, 640], [3000, 640]], 6); for (let k = -8; k <= 8; k++) rr(k * 160 - 6, 500, 12, 140, 4), ol('#3a3030', 4); line([[-1300, 510], [1300, 510]], 9, '#3a3030');
  person(420, 660, 560, BOB, pose('think', t), { expr: 'smile', look: -0.8 }, t, true);
  const k = back(seg(u, 0.2, 0.45)); g.save(); g.translate(160, -260); g.scale(k, k); for (const [cx, cy, r] of [[150, 330, 22], [90, 260, 34]]) { circ(cx, cy, r); ol('#fff', 5); } ell(-60, 0, 340, 220); ol('#fff', 6); g.save(); ell(-60, 0, 320, 200); g.clip(); barrel(-60, lerp(-160, 260, (lt * 0.6) % 1), 0.7, lt * 4); g.restore(); g.restore(); }); });
// P4 only one person before him — a woman (1901)
sh(4, 0, (t, u, lt) => { camPath([0, 100, 0.9], [0, 60, 1.0], u); frontFalls(t); screen(() => { g.fillStyle = 'rgba(10,8,20,0.45)'; g.fillRect(0, 0, W, H);
  const k = back(seg(u, 0.05, 0.3)); g.save(); g.translate(W / 2, H / 2 - 120); g.scale(k, k); g.rotate(-0.03); rr(-300, -380, 600, 760, 14); ol('#c9a24a', 10); rr(-260, -340, 520, 600, 8); ol('#e9e2d0', 6); g.save(); rr(-260, -340, 520, 600, 8); g.clip(); barrel(150, 120, 0.9, 0.15, { lid: true }); person(-80, 360, 600, LADY, pose('proud', t), { expr: 'smug', shadow: false }, t); g.restore(); txt('1901', 0, 320, 70, '#3a2416', 0); g.restore();
  if (u > 0.55) { const kk = back(seg(u, 0.55, 0.7)); g.save(); g.translate(W / 2, H - 380); g.scale(kk, kk); txt('UNA MUJER', 0, 0, 110, '#ffd23f', 14); g.restore(); } }); });
// P5 workshop: smith hammers the steel barrel, sparks fly; Bobby proud
sh(5, 0, (t, u, lt) => { camPath([0, 280, 1.0], [80, 300, 1.2], u); room('#5a4a3e', '#6e5a44'); L(0.5, () => { for (let i = 0; i < 5; i++) { rr(-1100 + i * 480, -500, 40, 300, 4); ol('#3a2f28', 5); } rr(-700, -250, 500, 340, 10); ol('#3a2f28', 6); g.fillStyle = `rgba(255,140,40,${0.6 + 0.3 * Math.sin(t * 9)})`; rr(-640, -170, 380, 220, 10); g.fill(); });
  L(1, () => { barrel(40, 500, 1.1, 0); const hit = Math.sin(t * 7); person(-300, 660, 560, SMITH, pose('stamp', t, { armR: -2.2 + Math.max(0, hit) * 1.6 }), { expr: 'determined', look: 0.8 }, t);
    if (hit > 0.85) for (let i = 0; i < 9; i++) { const a = -Math.PI * (0.1 + 0.8 * R(i + Math.floor(t * 7))), r = 60 + R(i + 3) * 120; line([[-60, 420], [-60 + Math.cos(a) * r, 420 + Math.sin(a) * r]], 6, '#ffcf4d'); }
    person(430, 660, 580, BOB, pose('proud', t), { expr: 'grin', look: -0.8 }, t, true); });
  tag('BARRIL DE ACERO', u, 0.25, 330, '#4d5661'); shakeAt(t, t - lt + 0.45, 8); });
// P6 25 July 1911: he climbs in, helper hammers the lid shut
sh(6, 0, (t, u, lt) => { const k = seg(u, 0.1, 0.55), lid = seg(u, 0.6, 0.75); camPath([-160, 300, 1.0], [-100, 260, 1.2], u); brink(t, 3200, 620, 2400, 0.4);
  L(1, () => { g.fillStyle = '#7a6a55'; g.fillRect(-3000, 600, 3400, 400); line([[-3000, 600], [400, 600]], 6);
    if (lid < 0.5) { g.save(); g.beginPath(); g.rect(-600, -2000, 1200, 2560); g.clip(); person(0, lerp(560, 860, easeIn(k)), 520, STUNT, pose(k < 1 ? 'climb' : 'stand', t), { expr: 'determined', look: 0.3, shadow: false }, t); g.restore(); } barrel(0, 520, 1.15, 0, { lid: false });
    const ly = lerp(-200, 370, ease(lid)); ell(lerp(-420, 0, ease(lid)), ly, 104, 22); ol('#6f7b86', 6);
    person(-400, 620, 500, HELP, pose(lid > 0.99 ? 'stamp' : 'carry', t, lid > 0.99 ? { armR: -2.2 + Math.max(0, Math.sin(t * 8)) * 1.4 } : {}), { expr: 'worried', look: 0.8 }, t); });
  title('25 JULIO 1911', lt); });
// P7 the current drags the barrel to the brink (follow cam)
sh(7, 0, (t, u, lt) => { const bx = lerp(-1500, -150, easeIn(u)); camTo(bx + 220, 120, 0.85, Math.sin(t) * 0.02); handheld(t, 6); brink(t, 0, 0, 1500, 1.4);
  L(1, () => { barrel(bx, 30 + Math.sin(t * 5) * 14, 0.75, Math.PI / 2 + Math.sin(t * 3) * 0.2); line([[-60, -220], [-60, -20]], 6, '#c0392b'); });
  screen(() => { if (u > 0.4) { g.globalAlpha = seg(u, 0.4, 0.55); txt('EL BORDE →', W / 2, 360, 92, '#fff', 14); g.globalAlpha = 1; } }); }, 1);
// P8 the 50 m drop: camera tilts down with the barrel, it disappears in the foam
sh(8, 0, (t, u, lt) => { const k = seg(u, 0.05, 0.6), by = lerp(0, 1450, easeIn(k)); camTo(260, lerp(150, 1150, ease(seg(u, 0, 0.7))), 0.8); handheld(t, 10); brink(t, 0, 0, 1500, 1.6);
  L(1, () => { if (k < 1) barrel(100 + k * 300, by, 0.75, lerp(1.6, 7, k)); puff(420, 1480, 1.8, seg(u, 0.58, 0.98), MIST); });
  screen(() => { if (k < 1) speedLines(t, 'v', 0.9); const m = Math.round(50 * ease(k)); txt(`${m} m`, W - 190, 380, 96, '#ffd23f', 12); }); shakeAt(t, t - lt + dur(8) * 0.6, 40); }, 1);
// P9 pulled out alive — first man
sh(9, 0, (t, u, lt) => { const pop = seg(u, 0.15, 0.4); camPath([0, 300, 1.05], [0, 260, 1.2], u); sky('#8fb9d9', '#eaf2f7'); L(0.3, () => { frontFalls(t); });
  L(1, () => { g.fillStyle = '#7a6a55'; g.fillRect(-3000, 640, 6000, 900); line([[-3000, 640], [3000, 640]], 6); person(0, lerp(900, 560, back(pop)), 540, STUNT, pose(pop > 0.9 ? 'wings' : 'stand', t), { expr: pop > 0.9 ? 'grin' : 'closed', sweat: true, shadow: false }, t); barrel(0, 560, 1.2, 0.08, { lid: false }); ell(-260, 650, 104, 22); ol('#6f7b86', 6);
    crowdRow(t, -1200, 660, 3, 480, 260, { pose: () => 'clap', expr: () => 'happy', look: 0.7, noflip: true }); crowdRow(t, 420, 660, 3, 480, 260, { pose: () => 'clap', expr: () => 'happy', look: -0.7, noflip: true }); });
  screen(() => { if (u > 0.35) { const kk = back(seg(u, 0.35, 0.5)); g.save(); g.translate(W / 2, 330); g.scale(kk, kk); txt('¡VIVO!', 0, 0, 130, '#ffd23f', 16); txt('1.er HOMBRE EN LOGRARLO', 0, 130, 58, '#fff', 10); g.restore(); } }); });
// P10 the injuries: stretcher, bandaged knees + jaw, labels pop
sh(10, 0, (t, u, lt) => { const x = lerp(-500, 100, ease(seg(u, 0, 0.5))); camTo(x * 0.6, 330, 1.05); room('#d9e4ea', '#9aa6b2'); L(0.5, () => { rr(-1200, -500, 500, 500, 10); ol('#f4f4f4', 6); line([[-950, -500], [-950, 0]], 5); });
  L(1, () => { const bob = Math.sin(t * 8) * 6; person(x - 330, 660, 480, HELP, pose('carry', t, { legL: Math.sin(t * 8) * 0.3, legR: -Math.sin(t * 8) * 0.3 }), { expr: 'worried', look: 0.8 }, t); person(x + 330, 660, 480, DOC, pose('carry', t, { legL: -Math.sin(t * 8) * 0.3, legR: Math.sin(t * 8) * 0.3 }), { expr: 'worried', look: -0.8 }, t, true);
    rr(x - 380, 420 + bob, 760, 30, 8); ol('#c9b48a', 6); g.save(); g.translate(x + 250, 410 + bob); g.rotate(-Math.PI / 2); person(0, 0, 480, STUNT, pose('stand', t), { expr: 'pain', shadow: false }, t); g.restore();
    rr(x + 110, 340 + bob, 60, 90, 10); ol('#fff', 5); g.save(); g.translate(x - 170, 405 + bob); ell(0, 0, 26, 40); ol('#fff', 5); g.restore(); });
  screen(() => { if (u > 0.3) { const kk = back(seg(u, 0.3, 0.42)); g.save(); g.translate(300, 380); g.scale(kk, kk); rr(-240, -60, 480, 120, 16); ol('#c0392b', 7); txt('2 RODILLAS ✗', 0, 0, 52, '#fff', 0); g.restore(); } if (u > 0.55) { const kk = back(seg(u, 0.55, 0.67)); g.save(); g.translate(W - 300, 560); g.scale(kk, kk); rr(-240, -60, 480, 120, 16); ol('#c0392b', 7); txt('MANDÍBULA ✗', 0, 0, 52, '#fff', 0); g.restore(); } }); });
// P11 hospital: months fly by, then he proudly points at his barrel
sh(11, 0, (t, u, lt) => { camPath([0, 280, 1.0], [120, 300, 1.15], u); room('#dfe9e4', '#a9b6ad'); L(0.5, () => { rr(-900, -650, 420, 420, 10); ol('#9cc6e6', 7); line([[-690, -650], [-690, -230]], 6); line([[-900, -440], [-480, -440]], 6); });
  L(1, () => { bed(-120, 640, 1.2); g.save(); g.translate(200, 480); g.rotate(-Math.PI / 2 + 0.12); person(0, 0, 430, STUNT, pose(u > 0.55 ? 'point' : 'stand', t, u > 0.55 ? { armR: -2.2 } : {}), { expr: u > 0.55 ? 'smug' : 'sad', shadow: false }, t); g.restore();
    rr(-480, 470, 680, 80, 20); ol('#f4f4f4', 5); barrel(460, 520, 0.95, 0, { label: 'NIÁGARA' }); calendar(360, -240, 0.9, `${Math.min(6, 1 + Math.floor(u * 9))}`, u); txt('MESES', 360, -60, 46, '#2b2b2b', 8); }); });
// P12 touring: stage with the barrel, crowds, posters, globe route
sh(12, 0, (t, u, lt) => { camPath([0, 120, 0.8], [0, 180, 0.95], u); g.fillStyle = '#2f2638'; g.fillRect(-5000, -5000, 10000, 10000);
  L(0.4, () => { for (let i = 0; i < 4; i++) { g.save(); g.translate(-1050 + i * 700, -500); g.rotate((R(i) - 0.5) * 0.12); rr(-220, -300, 440, 560, 10); ol(['#f3d9a6', '#e8c3a8', '#f3efe2', '#d9e4ea'][i], 7); txt(['LONDRES', 'NUEVA YORK', 'SÍDNEY', 'TORONTO'][i], 0, -220, 50, '#7a2f2f', 0); barrel(0, 20, 0.8, 0.2); txt('¡VIVO!', 0, 200, 60, '#c0392b', 0); g.restore(); } });
  L(1, () => { rr(-1200, 420, 2400, 120, 8); ol('#8a5a34', 7); barrel(160, 290, 0.95, 0, { label: '1911' }); person(-180, 420, 560, BOB, pose(Math.sin(t * 1.5) > 0 ? 'point' : 'proud', t, { armR: -1.8 }), { expr: 'grin', talk: true, look: 0.7 }, t); });
  L(1.25, () => crowdRow(t, -1300, 1250, 8, 520, 380, { pose: () => 'clap', expr: () => 'happy', look: 0 }));
  title('GIRA POR EL MUNDO', lt, 290, 80); });
// P13 1926: steamer arrives in New Zealand (green hills, harbor)
sh(13, 0, (t, u, lt) => { const sx = lerp(-900, 120, ease(u)); camPath([0, 100, 0.8], [100, 140, 0.95], u); sky('#9cc6e6', '#f7e7c8'); L(0.12, () => clouds(t, -1100, 5));
  L(0.35, () => { g.fillStyle = '#6f9e5a'; poly([[-3000, 200], [-1900, -500], [-900, -150], [100, -650], [1200, -200], [3000, -560], [3000, 300], [-3000, 300]]); ol('#6f9e5a', 6); for (let i = 0; i < 7; i++) building(-1000 + i * 260, 230, 220, 160 + R(i) * 120, { col: '#efe3cf', roof: '#b0473a', floors: 2, chim: false, lw: 4 }); });
  L(0.7, () => { g.fillStyle = '#2f7fa6'; g.fillRect(-3000, 230, 6000, 3000); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 6; for (let i = 0; i < 24; i++) { const yy = 300 + R(i) * 900, x = ((R(i + 3) * 5000 + t * 90) % 5000) - 2500; line([[x, yy], [x + 110, yy]], 6, 'rgba(255,255,255,0.5)'); }
    g.save(); g.translate(sx, 470 + Math.sin(t * 1.5) * 8); g.beginPath(); g.moveTo(-500, -120); g.lineTo(520, -120); g.lineTo(420, 60); g.lineTo(-440, 60); g.closePath(); ol('#2b2b33', 7); rr(-300, -230, 380, 110, 8); ol('#e9e2d0', 6); rr(-40, -420, 70, 200, 6); ol('#c0392b', 6); for (let k = 0; k < 4; k++) { circ(-260 + k * 90, -175, 18); ol('#9cc0dc', 4); } g.restore(); });
  L(0.72, () => { for (let k = 0; k < 5; k++) { const ph = (t * 0.25 + k / 5) % 1; g.globalAlpha = 0.6 * (1 - ph); circ(sx + 10 + ph * 120, 50 - ph * 260, 20 + ph * 50); ol('#eef0f2', 3); } g.globalAlpha = 1; });
  title('NUEVA ZELANDA · 1926', lt, 300, 78); });
// P14 strolling calmly down the street (follow cam), no barrel, no falls
sh(14, 0, (t, u, lt) => { const x = lt * 170; camTo(x, 330, 1.0); street(t); L(1, () => { person(x, 660, 600, OLDB, pose('walk', t * 0.9), { expr: 'smile', look: 0.6 }, t); person(x + 700, 660, 520, CROWD[2], pose('walk', t + 0.4), { expr: 'neutral', look: -0.6 }, t, true); peel(x + 1100, 668, 0.9, 0.1); });
  screen(() => { if (u > 0.3) { g.globalAlpha = seg(u, 0.3, 0.45); txt('SIN BARRIL ✓', W / 2, 330, 78, '#fff', 12); txt('SIN CATARATAS ✓', W / 2, 430, 78, '#fff', 12); g.globalAlpha = 1; } }); });
// P15 re-hook: smash zoom on the peel, his foot about to land
sh(15, 0, (t, u, lt) => { camPath([0, 560, 1.2], [0, 610, 2.4], u, easeIn); street(t); L(1, () => { peel(0, 650, 1.2, 0.1); const fy = lerp(380, 600, ease(seg(u, 0.4, 1))); g.save(); g.translate(-30, fy); ell(0, 0, 100, 40); ol('#1b1b1b', 7); rr(-56, -260, 100, 250, 30); ol('#2a2a30', 7); g.restore(); });
  screen(() => { g.fillStyle = `rgba(180,20,20,${0.18 * Math.abs(Math.sin(t * 6))})`; g.fillRect(0, 0, W, H); if (u > 0.15) { const kk = back(seg(u, 0.15, 0.3)); g.save(); g.translate(W / 2, 330); g.scale(kk, kk); txt('NO FUE LO PEOR', 0, 0, 92, '#fff', 14); g.restore(); } }); });
// P16 orange peel on the ground, steps on it and slips: legs fly up (comic), ZAS
sh(16, 0, (t, u, lt) => { const s0 = seg(u, 0.35, 0.65), x = lerp(-300, 60, ease(seg(u, 0, 0.4))); camTo(30, 380, 1.15); street(t); handheld(t, s0 > 0 ? 8 : 2);
  L(1, () => { if (u < 0.35) { peel(120, 668, 0.95, 0.1); person(x, 660, 600, OLDB, pose('walk', t * 0.9), { expr: 'smile', look: 0.6 }, t); }
    else { peel(lerp(120, 420, easeOut(s0)), 668, 0.95, s0 * 6); g.save(); g.translate(60, 640); g.rotate(-lerp(0, 1.45, easeOut(s0))); person(0, 0, 600, OLDB, pose('fall', t), { expr: 'shock', shadow: false }, t); g.restore(); if (s0 > 0.95) puff(0, 660, 0.9, seg(u, 0.65, 0.95)); } });
  screen(() => { if (u > 0.45) { const kk = back(seg(u, 0.45, 0.58)); g.save(); g.translate(W / 2, 340); g.rotate(-0.1); g.scale(kk, kk); txt('¡ZAS!', 0, 0, 160, '#ffd23f', 16); g.restore(); } }); shakeAt(t, t - lt + dur(16) * 0.6, 30); }, 1);
// P17 broken leg -> infection -> amputation (shown only as X-ray card + doctor shaking head, no gore)
sh(17, 0, (t, u, lt) => { camPath([40, 280, 1.0], [60, 260, 1.1], u); room('#dfe9e4', '#a9b6ad');
  L(1, () => { bed(-260, 640, 1.1); g.save(); g.translate(60, 480); g.rotate(-Math.PI / 2 + 0.12); person(0, 0, 400, OLDB, pose('stand', t), { expr: 'worried', shadow: false }, t); g.restore(); rr(-560, 460, 620, 80, 20); ol('#f4f4f4', 5);
    person(360, 660, 560, DOC, pose(u > 0.6 ? 'no' : 'think', t), { expr: 'sad', look: -0.8 }, t, true);
    rr(-60, -560, 560, 460, 14); ol('#1e2a36', 8); g.strokeStyle = '#dfeaf2'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(80, -500); g.lineTo(200, -330); g.stroke(); g.beginPath(); g.moveTo(215, -305); g.lineTo(360, -160); g.stroke(); line([[195, -340], [210, -320], [190, -310], [220, -300]], 7, '#ff5a4a'); });
  screen(() => { const lab = [['PIERNA ROTA', 0.08], ['INFECCIÓN', 0.38], ['AMPUTACIÓN', 0.66]]; lab.forEach(([s, a], i) => { if (u > a) { const kk = back(seg(u, a, a + 0.1)); g.save(); g.translate(W / 2, 1400 + i * 140); g.scale(kk, kk); rr(-300, -55, 600, 110, 16); ol(i === 2 ? '#c0392b' : '#4d5661', 7); txt(s, 0, 0, 56, '#fff', 0); g.restore(); } }); }); });
// P18 two months later: empty bed, his bowler + little barrel, portrait 1858–1926
sh(18, 0, (t, u, lt) => { camPath([0, 300, 1.0], [0, 260, 1.15], u); fx({ sepia: 0.6 }); room('#dfe9e4', '#a9b6ad'); L(1, () => { bed(-120, 640, 1.2); ell(-120, 420, 110, 20); ol('#3a3030', 5); g.beginPath(); g.arc(-120, 412, 64, Math.PI, 0); g.closePath(); ol('#3a3030', 5); barrel(420, 560, 0.6, 0); });
  screen(() => { g.fillStyle = 'rgba(10,8,20,0.35)'; g.fillRect(0, 0, W, H); const k = back(seg(u, 0.1, 0.35)); g.save(); g.translate(W / 2, H / 2 - 160); g.scale(k, k); rr(-260, -330, 520, 660, 14); ol('#c9a24a', 10); rr(-220, -290, 440, 520, 8); ol('#e9e2d0', 6); g.save(); rr(-220, -290, 440, 520, 8); g.clip(); person(0, 420, 620, OLDB, pose('stand', t), { expr: 'neutral', shadow: false }, t); g.restore(); txt('1858 – 1926', 0, 280, 56, '#3a2416', 0); g.restore();
    if (u > 0.45) { g.globalAlpha = seg(u, 0.45, 0.6); txt('2 MESES DESPUÉS', W / 2, H - 400, 90, '#ffd23f', 14); g.globalAlpha = 1; } }); });
// P19 question split: falls vs fruit, then push in on the falls (loops to the hook)
sh(19, 0, (t, u, lt) => { camPath([200, 300, 0.85], [260, 700, 1.3], u, easeIn); brink(t, -60, 0, 1500, 1.4); L(1, () => barrel(-400 + lt * 120, 30 + Math.sin(t * 5) * 12, 0.7, Math.PI / 2));
  screen(() => { const a = seg(u, 0.05, 0.2) * (1 - seg(u, 0.85, 1)); g.globalAlpha = a; rr(70, 220, 440, 170, 20); ol('#2f7fa6', 8); txt('¿CATARATAS?', 290, 305, 58, '#fff', 0); rr(W - 510, 220, 440, 170, 20); ol('#f08a1c', 8); txt('¿FRUTA?', W - 290, 305, 66, '#fff', 0); orange(W - 290, 520, 80); g.globalAlpha = 1; }); });

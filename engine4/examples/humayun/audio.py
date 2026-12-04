"""Synthesized music bed + SFX stems for the Humayun stair short, plus the level-locked mix.
Usage: python3 audio.py web/timing.json voice.wav out_dir
"""
import json, sys, numpy as np, soundfile as sf
SR = 48000
tim = json.load(open(sys.argv[1])); voice, vsr = sf.read(sys.argv[2]); out = sys.argv[3]
if voice.ndim > 1: voice = voice.mean(1)
if vsr != SR:
    import scipy.signal as ss; voice = ss.resample_poly(voice, SR, vsr)
N = int(tim['duration'] * SR); voice = np.pad(voice, (0, max(0, N - len(voice))))[:N]
P = tim['phrases']; st = lambda i: P[i]['start']; en = lambda i: P[i]['end']; dur = lambda i: en(i) - st(i)
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=0.2):
    e = np.ones(n); na = max(1, min(n, int(a * SR))); nr = max(1, min(n, int(r * SR)))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr) ** 2; return e
def lp(x, k=8):  # cheap low-pass
    return np.convolve(x, np.ones(k) / k, 'same')
def place(buf, x, t, g=1.0):
    i = int(t * SR); j = min(len(buf), i + len(x));
    if i < len(buf) and j > i: buf[i:j] += x[:j - i] * g
noise = lambda d: rng.standard_normal(int(d * SR))
# ---------- instruments ----------
def pluck(f, d=0.35, g=0.5):
    t = t_(d); x = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t) + 0.15 * np.sin(6 * np.pi * f * t)) * np.exp(-t * 9); return x * g
def kick(g=0.9):
    t = t_(0.25); f = 110 * np.exp(-t * 18) + 45; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14) * g
def tick(g=0.18):
    x = noise(0.03); x = x - lp(x, 6); return x * env(len(x), 0.001, 0.03) * g
def pad(f, d, g=0.12):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in (1, 2, 3)) ; return lp(x, 4) * env(len(t), 0.4, 0.6) * g
def drone(f, d, g=0.2):
    t = t_(d); x = np.sin(2 * np.pi * f * t) + 0.6 * np.sin(2 * np.pi * f * 1.5 * t) + 0.3 * np.sin(2 * np.pi * f * 0.5 * t); return x * env(len(t), 1.0, 1.2) * g * (0.8 + 0.2 * np.sin(2 * np.pi * 0.25 * t))
# ---------- music ----------
music = np.zeros(N)
bpm = 100; beat = 60 / bpm
MODE = [196.0, 220.0, 174.6, 164.8]  # G A F E (baroque march-ish)
def section(t0, t1, root_set, tense=True, kick_on=True):
    t = t0; k = 0
    while t < t1 - 0.05:
        bar = (k // 4) % 4; f = root_set[bar]
        if kick_on and k % 2 == 0: place(music, kick(0.5), t)
        place(music, pluck(f / 2 if k % 4 == 0 else f, 0.3, 0.4), t)
        if k % 2 == 1: place(music, pluck(f * 1.5, 0.2, 0.18), t + beat / 2)
        place(music, tick(0.12), t + beat / 2)
        if k % 4 == 0: place(music, pad(f, min(beat * 4, t1 - t), 0.1), t)
        if tense and k % 8 == 6: place(music, pluck(f * 2, 0.2, 0.25), t + beat / 2)
        t += beat; k += 1
MODE = [146.8, 155.6, 196.0, 174.6]  # D Eb G F (hijaz flavour)
section(0.0, st(11) - 0.05, MODE, tense=False)
place(music, drone(73.4, en(14) + 0.3 - st(11), 0.3), st(11))
section(st(15), en(15), MODE, tense=True)
place(music, drone(65.4, en(16) + 0.3 - st(16), 0.28), st(16))
section(st(17), en(19) + 0.6, [146.8, 196.0, 174.6, 146.8], tense=False)
# ---------- sfx ----------
sfx = np.zeros(N)
def whoosh(d=0.6, g=0.5):
    x = noise(d); x = lp(x, 30) * np.sin(np.linspace(0, np.pi, len(x))) ** 2; return x * g
def rumble(d=1.5, g=0.6):
    x = lp(noise(d), 120); x /= np.abs(x).max() + 1e-9; return x * env(len(x), 0.02, d * 0.6) * g
def crash(d=0.8, g=0.6):
    x = noise(d) * np.exp(-t_(d) * 6); return (x - lp(x, 3)) * g
def clank(g=0.6):
    t = t_(0.9); x = sum(np.sin(2 * np.pi * f * t) for f in (420, 1130, 1870)) * np.exp(-t * 5); return x * g / 3
def creak(d=0.9, g=0.35):
    t = t_(d); f = 180 + 60 * np.sin(2 * np.pi * 1.3 * t); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.5; return lp(x, 12) * env(len(t), 0.1, 0.3) * g
def step(g=0.35):
    x = lp(noise(0.06), 10) * env(int(0.06 * SR), 0.002, 0.05); return x * g
def splash(d=1.2, g=0.6):
    x = noise(d); x = lp(x, 6) * np.exp(-t_(d) * 2.5); return x * g
def boom(g=0.9):
    r = rumble(1.2, 0.7); k = np.zeros(len(r)); kk = kick(1.0); k[:len(kk)] = kk
    return (k * 1.2 + r) * g
def coin(g=0.4):
    t = t_(0.35); x = (np.sin(2 * np.pi * 2637 * t) + np.sin(2 * np.pi * 3520 * t)) * np.exp(-t * 14); return x * g
def knock(g=0.7):
    t = t_(0.18); x = np.sin(2 * np.pi * 180 * t) * np.exp(-t * 30) + lp(noise(0.18), 4) * np.exp(-t * 40) * 0.5; return x * g
def sting(g=0.7):
    t = t_(1.6); x = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.4 * t)) * np.exp(-t * 2); return x * g
fps = 30
def roar(d, g=0.4):
    x = lp(noise(d), 18) + 0.4 * lp(noise(d), 4); x /= np.abs(x).max() + 1e-9; return x * env(len(x), 0.3, 0.5) * g
def crowd(d, g=0.4):
    x = np.zeros(int(d * SR))
    for k in range(int(d * 22)):
        c = lp(noise(0.03), 3) * env(int(0.03 * SR), 0.001, 0.02); place(x, c, rng.uniform(0, d - 0.05), rng.uniform(0.3, 1.0))
    x += lp(noise(d), 40) * 0.15; return x * env(len(x), 0.3, 0.6) * g
def siren(d, g=0.25):
    t = t_(d); f = 700 + 250 * np.sign(np.sin(2 * np.pi * 1.6 * t)); x = np.sin(2 * np.pi * np.cumsum(f) / SR); return lp(x, 4) * env(len(t), 0.2, 0.4) * g
def metal(g=0.8):
    a = clank(g); b = crash(0.5, g * 0.7); a[:len(b)] += b; return a
def surf(d, g=0.4):
    x = lp(noise(d), 10); t = t_(d); x *= 0.5 + 0.5 * np.sin(2 * np.pi * 0.22 * t) ** 2; return x * env(len(x), 0.4, 0.6) * g
def chop(d, g=0.3):
    t = t_(d); x = lp(noise(d), 30) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 14 * t))); return x * env(len(t), 0.3, 0.5) * g
def bell(g=0.4):
    t = t_(2.5); x = sum(np.sin(2 * np.pi * f * t) / (i + 1) for i, f in enumerate((220, 440 * 1.2, 660 * 1.5))) * np.exp(-t * 1.5); return x * g
mid = lambda i, f=0.5: st(i) + (en(i) - st(i)) * f
def hum(d, g=0.25):
    t = t_(d); x = np.sin(2 * np.pi * 60 * t) + 0.5 * np.sin(2 * np.pi * 120 * t) + 0.2 * np.sin(2 * np.pi * 180 * t); return x * env(len(t), 0.3, 0.4) * g
def whir(d=0.8, f0=300, f1=900, g=0.3):
    t = t_(d); f = np.linspace(f0, f1, len(t)); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sign(np.sin(2 * np.pi * np.cumsum(f * 0.5) / SR)); return lp(x, 6) * env(len(t), 0.05, 0.15) * g
def beep(f=880, d=0.15, g=0.3):
    t = t_(d); return np.sin(2 * np.pi * f * t) * env(len(t), 0.005, 0.03) * g
def buzz(g=0.35):
    t = t_(0.35); return lp(np.sign(np.sin(2 * np.pi * 110 * t)), 3) * env(len(t), 0.005, 0.05) * g
def gallop(d, g=0.3, rate=0.32):
    x = np.zeros(int(d * SR))
    for k in range(int(d / rate)):
        for j, o in enumerate((0, 0.07, 0.14)): place(x, knock(g * (1 - j * 0.2)), k * rate + o)
    return x
def neigh(g=0.3):
    t = t_(0.9); f = 600 + 300 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 2) - 200 * t; x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * lp(noise(0.9), 3); return lp(x, 4) * env(len(t), 0.03, 0.4) * g
def leaves(d, g=0.25):
    x = noise(d); x = x - lp(x, 3); return x * env(len(x), 0.1, 0.3) * g * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 3 * t_(d))))
place(sfx, sting(0.6), 0.05); [place(sfx, step(0.3), 0.2 + k * 0.45) for k in range(4)]; place(sfx, whoosh(0.6, 0.4), mid(0, 0.62)); place(sfx, crash(0.5, 0.45), mid(0, 0.7))
place(sfx, crowd(dur(1), 0.15), st(1)); place(sfx, bell(0.3), st(1) + 0.2)
place(sfx, gallop(dur(2), 0.25, 0.3), st(2)); place(sfx, boom(0.45), mid(2, 0.3)); place(sfx, boom(0.45), mid(2, 0.6)); place(sfx, crowd(dur(2), 0.2), st(2))
place(sfx, splash(1.2, 0.5), st(3) + 0.1); place(sfx, surf(dur(3), 0.35), st(3)); place(sfx, sting(0.4), mid(3, 0.4))
place(sfx, surf(dur(4), 0.25), st(4)); place(sfx, splash(0.8, 0.35), mid(4, 0.5))
place(sfx, coin(0.3), mid(5, 0.3)); place(sfx, crowd(dur(5), 0.25), st(5)); place(sfx, bell(0.3), mid(5, 0.35))
place(sfx, gallop(dur(6), 0.3, 0.25), st(6)); place(sfx, leaves(dur(6), 0.12), st(6))
[place(sfx, step(0.25), st(7) + 0.3 + k * 0.35) for k in range(10)]; [place(sfx, coin(0.15), mid(7, 0.05) + k * (dur(7) * 0.85 / 15)) for k in range(15)]
place(sfx, gallop(dur(8), 0.25, 0.35), st(8)); place(sfx, crowd(dur(8), 0.3), st(8)); place(sfx, sting(0.4), mid(8, 0.1))
place(sfx, bell(0.3), mid(9, 0.3)); place(sfx, coin(0.25), mid(9, 0.55))
[place(sfx, step(0.3), st(10) + 0.2 + k * 0.5) for k in range(6)]; place(sfx, whoosh(0.7, 0.25), st(10) + 0.3); place(sfx, sting(0.35), mid(10, 0.5))
place(sfx, hum(dur(11), 0.08), st(11)); place(sfx, bell(0.25), mid(11, 0.4))
[place(sfx, step(0.3), st(12) + 0.1 + k * 0.4) for k in range(4)]; place(sfx, hum(dur(12), 0.12), mid(12, 0.35))
place(sfx, creak(0.9, 0.3), mid(13, 0.3))
place(sfx, creak(0.6, 0.35), mid(14, 0.3)); place(sfx, sting(0.6), mid(14, 0.45))
[place(sfx, knock(0.6), mid(15, 0.1 + k * 0.2)) for k in range(4)]; place(sfx, whoosh(0.8, 0.4), st(15)); place(sfx, crash(0.6, 0.35), mid(15, 0.85))
place(sfx, hum(dur(16), 0.08), st(16)); place(sfx, whoosh(0.4, 0.2), mid(16, 0.52)); place(sfx, bell(0.35), mid(16, 0.62))
[place(sfx, coin(0.3), mid(17, 0.05 + k * 0.25)) for k in range(3)]
place(sfx, sting(0.45), mid(18, 0.3)); place(sfx, coin(0.3), mid(18, 0.45))
place(sfx, whoosh(0.8, 0.3), mid(19, 0.5))
# ---------- level lock: music and SFX at 50 % of voice gated RMS ----------
def grms(x):
    b = int(0.4 * SR); r = np.array([np.sqrt(np.mean(x[i:i + b] ** 2)) for i in range(0, len(x) - b, b)]); r = r[r > r.max() * 0.1] if r.max() > 0 else r
    return np.sqrt(np.mean(r ** 2)) if len(r) else 1e-9
import scipy.signal as _ss
_b, _a = _ss.butter(2, 120, 'high', fs=SR); music = _ss.lfilter(_b, _a, music)
vr = grms(voice); music *= 0.25 * vr / grms(music); sfx *= 0.26 * vr / grms(sfx)
# ducking: bed drops under the voice (20 ms attack, 250 ms release)
_e = np.abs(voice); _env = np.zeros_like(_e); _ka, _kr = np.exp(-1 / (0.02 * SR)), np.exp(-1 / (0.25 * SR)); _v = 0.0
for _i in range(0, len(_e), 48):
    _x = _e[_i:_i + 48].max(); _k = _ka ** 48 if _x > _v else _kr ** 48; _v = _x + (_v - _x) * _k; _env[_i:_i + 48] = _v
_env = np.clip(_env / (np.percentile(_env[_env > 1e-4], 70) + 1e-9), 0, 1)
music *= (1 - 0.55 * _env); sfx *= (1 - 0.35 * _env)
cap = 0.7 * np.abs(voice).max(); pk = np.abs(sfx).max()
if pk > cap: sfx *= cap / pk
print('voice gRMS %.4f  music %+.1f dB  sfx %+.1f dB (vs voice)' % (vr, 20 * np.log10(grms(music) / vr), 20 * np.log10(grms(sfx) / vr)))
mix = voice + music + sfx
mix /= max(1.0, np.abs(mix).max() / 0.95)
sf.write(f'{out}/music.wav', music.astype(np.float32), SR); sf.write(f'{out}/sfx.wav', sfx.astype(np.float32), SR); sf.write(f'{out}/mix.wav', mix.astype(np.float32), SR)

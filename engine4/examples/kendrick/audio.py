"""Bobby Leach: synthesized music bed + SFX stems, plus the level-locked mix.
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
bpm = 96; beat = 60 / bpm
HEROIC = [196.0, 246.9, 220.0, 293.7]
DARK = [146.8, 174.6, 130.8, 110.0]
def section(t0, t1, root_set, tense=True):
    t = t0; k = 0
    while t < t1 - 0.05:
        bar = (k // 4) % 4; f = root_set[bar]
        if k % 2 == 0: place(music, kick(0.55), t)
        place(music, pluck(f / 2 if k % 4 == 0 else f, 0.3, 0.42), t)
        place(music, tick(), t + beat / 2)
        if k % 4 == 0: place(music, pad(f, min(beat * 4, t1 - t), 0.1), t)
        if tense and k % 8 == 6: place(music, pluck(f * 2, 0.2, 0.25), t + beat / 2)
        t += beat; k += 1
section(0.0, st(9) - 0.05, HEROIC, tense=False)
section(st(9), st(12) - 0.05, DARK, tense=True)
section(st(12), st(14) - 0.05, HEROIC, tense=False)
section(st(14), st(18) - 0.05, DARK, tense=True)
section(st(18), en(19) + 0.6, [196.0, 220.0, 174.6, 146.8], tense=False)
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
f = lambda i, k: st(i) + dur(i) * k
for q in range(5): place(sfx, boom(0.55), 0.05 + q * 0.12)
place(sfx, whoosh(0.9, 0.6), 0.5); place(sfx, crash(0.8, 0.7), 1.72); place(sfx, sting(0.6), 1.75)
place(sfx, crowd(dur(1) * 0.6, 0.45), st(1)); place(sfx, whoosh(0.6, 0.4), f(1, 0.58)); place(sfx, creak(0.9, 0.3), f(1, 0.65))
place(sfx, roar(dur(2) + 0.3, 0.25), st(2)); [place(sfx, step(0.3), st(2) + q * 0.5) for q in range(int(dur(2) * 0.6 / 0.5))]; place(sfx, crowd(1.2, 0.35), f(2, 0.65))
place(sfx, roar(dur(3) + 0.3, 0.4), st(3)); place(sfx, whoosh(0.7, 0.4), f(3, 0.2)); place(sfx, creak(0.9, 0.3), f(3, 0.6))
place(sfx, whoosh(0.6, 0.4), st(4)); [place(sfx, tick(0.25), st(4) + q * 0.3) for q in range(int(dur(4) / 0.3))]
place(sfx, roar(dur(5) + 0.3, 0.7), st(5)); place(sfx, rumble(1.5, 0.7), f(5, 0.1)); place(sfx, rumble(1.2, 0.6), f(5, 0.45)); place(sfx, sting(0.5), f(5, 0.8))
place(sfx, whoosh(0.6, 0.4), st(6)); [place(sfx, knock(0.45), f(6, 0.5) + q * 0.35) for q in range(6)]; place(sfx, coin(0.3), f(6, 0.9))
place(sfx, whoosh(0.6, 0.4), st(7)); [place(sfx, tick(0.25), st(7) + q * 0.3) for q in range(int(dur(7) * 0.6 / 0.3))]; place(sfx, roar(dur(7) * 0.4 + 0.3, 0.3), f(7, 0.6))
place(sfx, sting(0.5), f(8, 0.5)); place(sfx, roar(dur(8), 0.25), st(8))
place(sfx, roar(dur(9), 0.3), st(9)); place(sfx, rumble(1.2, 0.5), f(9, 0.55)); place(sfx, metal(0.4), f(9, 0.6))
place(sfx, whoosh(0.7, 0.4), st(10)); place(sfx, roar(dur(10) + 0.3, 0.3), st(10))
place(sfx, sting(0.4), f(11, 0.3)); place(sfx, crowd(dur(11) * 0.45, 0.45), f(11, 0.55))
place(sfx, crowd(dur(12), 0.5), st(12)); [place(sfx, boom(0.45), f(12, 0.5) + 0.1 + q * 0.25) for q in range(4)]
place(sfx, whoosh(0.6, 0.4), st(13)); place(sfx, roar(dur(13), 0.25), st(13)); place(sfx, clank(0.3), f(13, 0.6))
place(sfx, sting(0.7), f(14, 0.3)); place(sfx, metal(0.5), f(14, 0.45))
place(sfx, boom(0.8), st(15)); place(sfx, whoosh(1.0, 0.6), st(15) + 0.1); place(sfx, crash(0.9, 0.8), f(15, 0.75)); place(sfx, sting(0.6), f(15, 0.78))
place(sfx, creak(0.9, 0.25), st(16)); place(sfx, boom(0.9), f(16, 0.82)); place(sfx, crash(0.8, 0.6), f(16, 0.83))
place(sfx, sting(0.4), f(17, 0.3)); place(sfx, roar(dur(17) * 0.5, 0.25), f(17, 0.55))
[place(sfx, coin(0.3), f(18, a + 0.05)) for a in (0.05, 0.2, 0.35)]; place(sfx, knock(0.8), f(18, 0.6)); place(sfx, sting(0.5), f(18, 0.62))
place(sfx, roar(dur(19) + 0.5, 0.25), st(19)); place(sfx, sting(0.4), f(19, 0.4))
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

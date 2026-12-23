"""Real-instrument score (FluidSynth + FluidR3_GM, MIT) + SFX + ducked mix for the collage news format."""
import json,subprocess,numpy as np,soundfile as sf,mido,scipy.signal as ss
SR=48000; T=json.load(open('web/timing.json')); P=T['phrases']; W=json.load(open('words.json'))
st=lambda i:P[i]['start']; en=lambda i:P[i]['end']
wt=lambda p,k:next(w['s'] for w in W if w['p']==p and k in w['w'].lower())
NL=len(P)-1; END=en(NL)+1.5; N=int(END*SR); rng=np.random.default_rng(5)
EV=[]; n=lambda t,c,k,v,d:EV.append((t,c,k,v,d))
PROG={0:12,1:32,2:45,3:13,4:48,5:10,6:44,7:56,8:11,11:115,13:89}
B=60/116; TURN=st(10)-.12; QUIET=st(8)-.15; HOME=wt(11,'volvió')-.2; SOLA=wt(11,'sola')-.04; VOTE=st(14)-.1
CH={'C':(48,[55,60,64]),'F':(41,[57,60,65]),'G':(43,[55,59,62]),'Am':(45,[57,60,64]),'Dm':(50,[57,62,65]),'E':(40,[56,59,64])}
def groove(t0,t1,prog,full=1.,kit=True):
    t=t0;b=0
    while t<t1-.04:
        r,ch=CH[prog[(b//4)%len(prog)]]; q=b%4
        n(t,1,r-12 if q%2==0 else r-5,int(96*full),B*.8)
        if q==3 : n(t+B/2,1,r-10,int(70*full),B*.4)
        for h,off in ((0,B/2),(1,B/2+B*.25) if q%2 else (0,B/2)):
            for k in ch: n(t+off,0,k+12,int((66 if h==0 else 48)*full),.12)
        if q in(0,2): n(t,0,ch[(b//2)%3]+24,int(78*full),.15)
        if kit:
            if q in(0,2): n(t,9,36,int(88*full),.1)
            if q in(1,3): n(t,9,39 if full>.9 else 37,int(74*full),.1)
            for e in range(2): n(t+e*B/2,9,42,int((58 if e else 40)*full),.05)
            if q==3 and (b//4)%2: n(t+B*.75,9,38,46,.05)
        t+=B;b+=1
def riff(t0,seq,ch=2,v=80):
    t=t0
    for k,d in seq:
        if k: n(t,ch,k,v,d*B*.85)
        t+=d*B
def bridal(t0,b,ch=3,v=96,octv=0,parts=2):
    seq=[(60,1),(65,.75),(65,.25),(65,2),(60,1),(67,.75),(64,.25),(65,2)]; t=t0
    for k,d in seq[:4*parts]:
        n(t,ch,k+octv,v,d*b*.92); n(t,ch,k+octv-12,v-20,d*b*.92); t+=d*b
    for j in range(parts):
        for c in ([53,57,60] if j==0 else [52,55,60]): n(t0+b*(1+4*j),ch,c,v-34,b*2.6)
    return t

# --- playful marimba groove: hook .. quiet
MEL=[(72,.5),(76,.5),(79,.5),(76,.5),(77,1),(74,1),(72,.5),(74,.5),(76,.5),(72,.5),(71,2)]
groove(0,st(6)-.1,['C','F','G','C'],.85); 
t=0
while t<st(6)-1: riff(t,MEL,0,84); t+=8*B
n(wt(0,'regresó')-.1,9,49,100,1); n(wt(0,'regresó')-.1,9,36,118,.2)
for k in (60,64,67,72): n(st(1)-.05,3,k,90,.6)
for k in (48,55,60,64): n(wt(2,'broma'),8,k,100,.4)
n(wt(2,'broma'),9,36,124,.2); n(wt(2,'broma'),9,49,100,1)
# vanish + search: minor, drums lighter
for k in (57,60,63): n(wt(6,'desapareció')-.1,4,k,70,1.6)
groove(st(7)-.1,QUIET-.1,['Am','Dm','E','Am'],.75)
riff(st(7),[(69,.5),(72,.5),(76,1),(74,.5),(72,.5),(71,1)],7,70)
# quiet: one music box note per word, low drone
n(QUIET+.05,8,57,60,.8); n(QUIET+.05,4,33,50,st(10)-QUIET)
for i,k in enumerate(('día','dos','tres')): n(wt(9,k)-.02,8,[69,72,76][i],70,.6); n(wt(9,k)-.02,7,33+i*2,80,.5)
# turn: rising strings + timpani roll
for i in range(10): n(TURN+i*.1,7,40+i,60+i*4,.12)
for k in (55,60,64): n(TURN,4,k,64,HOME-TURN)
# home: triumphant brass + groove back
groove(HOME,st(13)-.1,['C','G','Am','F'],1.0)
for k in (60,64,67,72): n(SOLA,11,k,110,1.2); n(SOLA,3,k-12,100,1.2)
n(SOLA,9,49,120,1); n(SOLA,9,36,124,.2)
riff(st(12),[(79,.5),(0,.5),(79,.5),(0,.5),(79,.5),(81,.5),(79,1)],0,90)
groove(st(13)-.05,VOTE-.1,['F','C'],.7,False); t=st(13)
while t<VOTE-1: riff(t,MEL[:6],0,76); t+=4*B
groove(VOTE,END-.6,['F','G','C'],.85); riff(VOTE+.2,MEL,0,80)
for k in (48,55,60,64,72): n(END-.6,3,k,86,.6)
n(END-.6,9,49,90,1)
mf=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=500000)); 
E=[(0,0,mido.Message('program_change',channel=c,program=p)) for c,p in PROG.items()]
for t,c,k,v,d in EV:
    E.append((t,2,mido.Message('note_on',channel=c,note=int(k),velocity=int(min(127,max(1,v)))))); E.append((t+max(.03,d),1,mido.Message('note_off',channel=c,note=int(k))))
E.sort(key=lambda e:(round(e[0]*960),e[1])); last=0
for t,_,m in E: tk=int(round(max(0,t)*960)); m.time=max(0,tk-last); last=max(last,tk); tr.append(m)
mf.save('audio/m.mid'); subprocess.run(['fluidsynth','-ni','-F','audio/m_raw.wav','-r',str(SR),'-g','0.7','/usr/share/sounds/sf2/FluidR3_GM.sf2','audio/m.mid'],check=True,capture_output=True)
mus,_=sf.read('audio/m_raw.wav'); mus=np.pad(mus,((0,max(0,N-len(mus))),(0,0)))[:N]
# --- SFX (stereo)
fx=np.zeros((N,2)); tt=lambda d:np.arange(int(d*SR))/SR; noi=lambda d:rng.standard_normal(int(d*SR))
def bp(x,a,b): return ss.sosfilt(ss.butter(2,[a,b],'band',fs=SR,output='sos'),x)
def put(x,t,g=1,pan=0):
    i=max(0,int(t*SR)); j=min(N,i+len(x)); 
    if j>i: fx[i:j,0]+=x[:j-i]*g*(1-max(0,pan)); fx[i:j,1]+=x[:j-i]*g*(1+min(0,pan))
def swish(d=.28,a=900,b=6000): x=bp(noi(d),a,b); u=np.linspace(0,1,len(x)); return x*np.sin(np.pi*u**.6)**2*1.2
def paper(d=.3): x=bp(noi(d),1800,9000); e=np.abs(bp(noi(d),8,40)); return x*(e/e.max())**.8*np.exp(-tt(d)*5)*2.2
def thud(f=70,d=.35): t=tt(d); return np.sin(2*np.pi*np.cumsum(f*(1+1.6*np.exp(-t*40)))/SR)*np.exp(-t*13)*1.3+bp(noi(d),300,3000)*np.exp(-t*60)*.9
def pop_(f=520): t=tt(.09); return np.sin(2*np.pi*np.cumsum(f*(1+t*9))/SR)*np.exp(-t*45)
def off_(): t=tt(.35); return (np.sin(2*np.pi*np.cumsum(5200*np.exp(-t*11)+60)/SR)*np.exp(-t*9)*.5+bp(noi(.35),2000,9000)*np.exp(-t*22)*.5)
def zap(): t=tt(.4); return np.sign(np.sin(2*np.pi*100*t))*bp(noi(.4),1000,8000)*np.exp(-t*9)*1.4
def hum(d): t=tt(d); return (np.sin(2*np.pi*60*t)+.5*np.sin(2*np.pi*120*t)+.2*np.sin(2*np.pi*180*t))*np.minimum(1,np.minimum(t/.4,(d-t)/.3))
put(thud(),0.02,.9); put(paper(),0,.6)
for t0,gg in [(wt(0,'regresó')-.1,1.),(st(1)-.05,.8),(wt(2,'broma')+.08,1.2),(wt(5,'atraparon'),.8),(wt(5,'persona')-.12,1.),(wt(6,'desapareció'),.8),(SOLA+.08,1.2),(wt(12,'drones'),.6),(wt(12,'rescatistas'),.6),(wt(12,'mapa'),.6)]: put(thud(),t0,gg)
for i in (2,3,4,5,6,7,9,11,12,13,14): put(swish(.34),st(i)-.16,.8,rng.uniform(-.5,.5)); put(paper(.35),st(i)-.05,.55,rng.uniform(-.5,.5))
for i,k in enumerate(('día','dos','tres')): put(pop_(500+i*120),wt(9,k)-.08,.8)
for k in ('redes','creyeron'): put(pop_(620),wt(5,k)-.1,.7)
def buzz(d): t=tt(d); return (np.sin(2*np.pi*190*t)+.4*np.sin(2*np.pi*380*t)+.25*bp(noi(d),2000,6000))*np.minimum(1,np.minimum(t/.3,(d-t)/.3))*.6
dr=wt(7,'drones')-.4; put(buzz(st(8)-dr),dr,.35)
t=wt(11,'volvió')-.2
while t<SOLA: put(pop_(260),t,.35,.3); t+=.17
put(hum(st(10)-QUIET),QUIET,.08)
# --- mix
v,sr=sf.read('voice/voice.wav'); v=v.mean(1) if v.ndim>1 else v; v=np.pad(v,(0,max(0,N-len(v))))[:N]
def g(x): x=x.mean(1) if x.ndim>1 else x; b=int(.4*SR); r=np.array([np.sqrt(np.mean(x[i:i+b]**2)) for i in range(0,len(x)-b,b)]); r=r[r>r.max()*.1]; return np.sqrt(np.mean(r**2))
vr=g(v); env=ss.sosfiltfilt(ss.butter(1,4,fs=SR,output='sos'),np.abs(v)); env=np.clip(env/np.percentile(env,75),0,1)[:,None]
mus*=.52*vr/g(mus)*(1-.52*env); fx*=.42*vr/g(fx)*(1-.25*env)
mix=v[:,None]+mus+fx; mix/=max(1,np.abs(mix).max()/.95); sf.write('audio/mix.wav',mix.astype('f4'),SR); print('ok',END)

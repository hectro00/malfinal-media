"""Real-instrument score (FluidSynth + FluidR3_GM, MIT) + SFX + ducked mix for the collage news format."""
import json,subprocess,numpy as np,soundfile as sf,mido,scipy.signal as ss
SR=48000; T=json.load(open('web/timing.json')); P=T['phrases']; W=json.load(open('words.json'))
st=lambda i:P[i]['start']; en=lambda i:P[i]['end']
wt=lambda p,k:next(w['s'] for w in W if w['p']==p and k in w['w'].lower())
END=en(14)+1.5; N=int(END*SR); rng=np.random.default_rng(5)
EV=[]; n=lambda t,c,k,v,d:EV.append((t,c,k,v,d))
PROG={0:45,1:32,2:71,3:61,4:48,5:10,6:44,7:47,8:56,10:24,11:14,12:9,13:89}
B=60/120; VOTE=st(14)-.1
CH={'Am':(45,[57,60,64]),'Dm':(50,[57,62,65]),'E':(40,[56,59,64]),'F':(41,[57,60,65]),'C':(48,[55,60,64]),'G':(43,[55,59,62])}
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

# hook: spacey playful
groove(0,st(1)-.1,['Am','F','C','G'],.9); riff(0,[(76,.5),(79,.5),(81,.5),(79,.5),(84,1),(81,1)],2,84)
ai=wt(0,'aire')
for k in (45,52,57,64): n(ai+.1,3,k,100,1.0)
n(ai+.1,9,49,108,1); n(ai+.1,9,36,122,.2)
for i in range(8): n(wt(0,'navidad')+i*.12,12,84+(i%2)*3,78,.2)
te=wt(1,'técnico')
for k in (40,47): n(te,8,k,110,.4)
groove(st(2)-.1,st(5)-.1,['Am','F','C','G'],.8); riff(st(3),[(69,.5),(72,.5),(74,.5),(72,.5),(76,1),(74,1)],5,76)
groove(st(5)-.1,st(7)-.1,['C','F','G','C'],.85); riff(st(5),[(72,.5),(74,.5),(76,1),(72,.5),(74,.5),(76,1)],12,70)
ga=wt(6,'ganó')
for k in (36,43,48): n(ga,8,k,118,.5)
n(ga,9,49,116,1)
TURN=st(7)-.15
n(TURN+.02,7,33,96,2)
for q in (45,52,57): n(TURN+.2,4,q,56,st(8)-TURN-.2)
groove(st(8)-.05,st(11)-.1,['C','Am','F','G'],.92); riff(st(8)+.3,[(79,.5),(76,.5),(72,.5),(76,.5),(79,1),(84,1)],2,82)
nu=wt(9,'nueva')
for k in (60,64,67,72): n(nu,11,k+12,90,1.2)
groove(st(11)-.1,st(13)-.1,['F','G','C','Am'],.8)
groove(st(13)-.1,VOTE-.1,['F','G','C','Am'],.7)
groove(VOTE,END-.6,['C','G','Am','F'],.85); riff(VOTE+.2,[(76,.5),(74,.5),(72,.5),(71,.5),(72,1),(67,1)],2,80)
n(END-.5,9,49,96,1); n(END-.5,9,36,110,.2)
for k in (60,64,67): n(END-.5,3,k,96,1)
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
hits=[(ai+.1,1.1),(te,.9),(wt(2,'broma')+.08,1.2),(wt(3,'veintiuno')-.15,.6),(wt(3,'apagó')-.2,1.0),(wt(4,'apagar')-.2,.7),(wt(5,'nochebuena')-.2,.8),(wt(5,'astronautas')-.25,.6),(wt(6,'atorado')-.25,.8),(ga,1.3),(wt(8,'domingo')-.2,.7),(wt(8,'otras')-.2,.6),(wt(9,'vieja')-.25,.8),(nu-.25,1.0),(wt(10,'tiempo')-.2,.9),(wt(11,'falta')-.2,.7),(wt(12,'tercera')-.2,.8),(wt(13,'estable')-.25,.7),(wt(13,'solo')-.2,.9),(wt(14,'saldrías')-.3,.7),(wt(14,'técnico')-.35,.8)]
for t0,gg in hits: put(thud(),t0,gg); put(paper(),t0,.5)
for i in range(2,15): put(swish(.34),st(i)-.16,.8,rng.uniform(-.5,.5)); put(paper(.35),st(i)-.05,.55,rng.uniform(-.5,.5))
put(off_(),wt(3,'apagó')-.15,.9)
for i in range(3): put(off_(),wt(4,'apagar')+i*.35,.6,(-.4+i*.4))
put(zap(),ga-.1,.7)
put(hum(st(8)-TURN),TURN+.1,.05)
# --- mix
v,sr=sf.read('voice/voice.wav'); v=v.mean(1) if v.ndim>1 else v; v=np.pad(v,(0,max(0,N-len(v))))[:N]
def g(x): x=x.mean(1) if x.ndim>1 else x; b=int(.4*SR); r=np.array([np.sqrt(np.mean(x[i:i+b]**2)) for i in range(0,len(x)-b,b)]); r=r[r>r.max()*.1]; return np.sqrt(np.mean(r**2))
vr=g(v); env=ss.sosfiltfilt(ss.butter(1,4,fs=SR,output='sos'),np.abs(v)); env=np.clip(env/np.percentile(env,75),0,1)[:,None]
mus*=.52*vr/g(mus)*(1-.52*env); fx*=.42*vr/g(fx)*(1-.25*env)
mix=v[:,None]+mus+fx; mix/=max(1,np.abs(mix).max()/.95); sf.write('audio/mix.wav',mix.astype('f4'),SR); print('ok',END)

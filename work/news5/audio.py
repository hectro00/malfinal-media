"""Real-instrument score (FluidSynth + FluidR3_GM, MIT) + SFX + ducked mix for the collage news format."""
import json,subprocess,numpy as np,soundfile as sf,mido,scipy.signal as ss
SR=48000; T=json.load(open('web/timing.json')); P=T['phrases']; W=json.load(open('words.json'))
st=lambda i:P[i]['start']; en=lambda i:P[i]['end']
wt=lambda p,k:next(w['s'] for w in W if w['p']==p and k in w['w'].lower())
NL=len(P)-1; END=en(NL)+1.5; N=int(END*SR); rng=np.random.default_rng(5)
EV=[]; n=lambda t,c,k,v,d:EV.append((t,c,k,v,d))
PROG={0:12,1:32,2:45,3:13,4:48,5:10,6:44,7:56,8:11,11:115,13:89}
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

# --- dreamy night groove (celesta + strings), quiet turn, playful ending
B=60/112; TURN=st(8)-.12; QUIET=st(9)-.1; BACK=st(10)-.1; VOTE=st(14)-.1
PROG={0:8,1:48,2:46,3:33,4:11,5:10,6:44,7:88,8:13,11:9}
MEL=[(76,.5),(79,.5),(81,1),(79,.5),(76,.5),(74,1),(72,.5),(74,.5),(76,.75),(72,.25),(69,2)]
groove(0,TURN-.1,['Am','F','C','G'],.8); t=0
while t<TURN-1: riff(t,MEL,0,80); t+=8*B
for k in (72,76,79,84): n(wt(0,'navidad')-.2,8,k,96,.9)
n(wt(0,'navidad')-.2,9,49,96,1)
for k in (48,55,60,64): n(wt(2,'broma'),8,k,100,.4)
n(wt(2,'broma'),9,36,124,.2); n(wt(2,'broma'),9,49,100,1)
for k in (84,88,91): n(wt(3,'superluna')-.15,8,k,90,.6)
n(wt(4,'dieciocho')-.25,9,49,100,1); n(wt(4,'dieciocho')-.25,9,36,118,.2)
for k in (72,79,84): n(wt(6,'setecientos')-.5,11,k,96,1.0)
for k in (72,76,79,84,88): n(wt(7,'treinta')-.2+(k-72)*.01,8,k,90,.7)
# turn + quiet: low drone, sparse music box
for i in range(8): n(TURN+i*.1,7,52-i,60+i*4,.12)
n(TURN,4,33,64,BACK-TURN); n(TURN,4,40,50,BACK-TURN)
for i,k in enumerate((64,62,60)): n(QUIET+.2+i*.7,8,k,60,.7)
for k in (60,64,67,72): n(BACK,11,k,100,1.0)
groove(BACK+.2,VOTE-.1,['C','G','Am','F'],.95)
t=BACK+.4
while t<VOTE-1: riff(t,MEL,0,80); t+=8*B
for k in (55,52,48): n(wt(12,'puntito')-.3+(55-k)*.05,6,k,90,.3)
groove(VOTE,END-.6,['F','G','C'],.75); riff(VOTE+.2,MEL,0,76)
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
def jingle(d=.5): t=tt(d); x=sum(np.sin(2*np.pi*f*t) for f in (5200,6100,7300))*np.exp(-t*7); return bp(noi(d),5000,11000)*np.exp(-t*9)*.6+x*.25
def creak(): t=tt(.45); return np.sin(2*np.pi*np.cumsum(180+120*np.sin(t*25))/SR)*np.exp(-t*4)*.6*bp(noi(.45),200,2000)
def moo(): t=tt(1.1); f=150*(1+.25*np.sin(np.pi*np.clip(t/1.0,0,1)))*(1-.2*t); x=sum(np.sin(2*np.pi*np.cumsum(f*h)/SR)/h for h in (1,2,3,4)); return x*np.minimum(1,np.minimum(t/.12,(1.1-t)/.3))*.5*(1+.2*bp(noi(1.1),80,400))
def rumble(d=.8): t=tt(d); return bp(noi(d),30,200)*np.exp(-t*3)*3
put(thud(),0.02,.9); put(paper(),0,.6)
for t0,gg in [(wt(0,'navidad')-.2,1.),(wt(2,'broma')+.08,1.2),(wt(4,'dieciocho')-.25,1.),(wt(6,'setecientos')-.5,.9),(wt(10,'astrónomos')-.25,.7),(wt(11,'cerebro')-.25,.9)]: put(thud(),t0,gg)
for i in (1,2,3,4,5,6,7,9,10,11,12,13,14): put(swish(.34),st(i)-.16,.8,rng.uniform(-.5,.5)); put(paper(.35),st(i)-.05,.55,rng.uniform(-.5,.5))
put(jingle(),wt(1,'regalo')-.25,.8); put(jingle(),wt(5,'ponche')-.3,.6); put(jingle(.8),wt(7,'treinta')-.2,.6)
put(pop_(900),wt(12,'puntito')-.3,.9); put(pop_(620),wt(14,'foquito')-.3,.8); put(off_(),st(8),.5)
put(swish(.6,400,3000),wt(0,'acercó')-.1,.8); put(swish(.6,400,3000),wt(13,'enero')-.3,.6)
# --- mix
v,sr=sf.read('voice/voice.wav'); v=v.mean(1) if v.ndim>1 else v; v=np.pad(v,(0,max(0,N-len(v))))[:N]
def g(x): x=x.mean(1) if x.ndim>1 else x; b=int(.4*SR); r=np.array([np.sqrt(np.mean(x[i:i+b]**2)) for i in range(0,len(x)-b,b)]); r=r[r>r.max()*.1]; return np.sqrt(np.mean(r**2))
vr=g(v); env=ss.sosfiltfilt(ss.butter(1,4,fs=SR,output='sos'),np.abs(v)); env=np.clip(env/np.percentile(env,75),0,1)[:,None]
mus*=.52*vr/g(mus)*(1-.52*env); fx*=.42*vr/g(fx)*(1-.25*env)
mix=v[:,None]+mus+fx; mix/=max(1,np.abs(mix).max()/.95); sf.write('audio/mix.wav',mix.astype('f4'),SR); print('ok',END)

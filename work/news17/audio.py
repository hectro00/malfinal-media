"""Real-instrument score (FluidSynth + FluidR3_GM, MIT) + SFX + ducked mix for the collage news format."""
import json,subprocess,numpy as np,soundfile as sf,mido,scipy.signal as ss
SR=48000; T=json.load(open('web/timing.json')); P=T['phrases']; W=json.load(open('words.json'))
st=lambda i:P[i]['start']; en=lambda i:P[i]['end']
wt=lambda p,k:next(w['s'] for w in W if w['p']==p and k in w['w'].lower())
END=en(len(P)-1)+1.5; N=int(END*SR); rng=np.random.default_rng(5)
EV=[]; n=lambda t,c,k,v,d:EV.append((t,c,k,v,d))
PROG={0:45,1:32,2:71,3:19,4:48,5:10,6:44,7:47,8:56,10:24,11:14,12:126,13:89}
B=60/112; HOOK=wt(0,'pipí')-.08; TURN=st(9)-.15; VOTE=st(14)-.1; PB=st(7)-.05
CH={'Am':(45,[57,60,64]),'Dm':(50,[57,62,65]),'E':(40,[56,59,64]),'F':(41,[57,60,65]),'C':(48,[55,60,64]),'G':(43,[55,59,62])}
def groove(t0,t1,prog,full=1.,kit=True):
    t=t0;b=0
    while t<t1-.04:
        r,ch=CH[prog[(b//4)%len(prog)]]; q=b%4
        n(t,1,r-12 if q%2==0 else r-5,int(96*full),B*.8)
        if q==3 : n(t+B/2,1,r-10,int(70*full),B*.4)
        for k in ch: n(t+B/2,0,k+12,int(62*full),.12)
        if q in(0,2): n(t,0,ch[(b//2)%3]+24,int(74*full),.15)
        if kit:
            if q in(0,2): n(t,9,36,int(88*full),.1)
            if q in(1,3): n(t,9,39 if full>.9 else 37,int(74*full),.1)
            for e in range(2): n(t+e*B/2,9,42,int((58 if e else 40)*full),.05)
        t+=B;b+=1
def riff(t0,seq,ch=2,v=80):
    t=t0
    for k,d in seq:
        if k: n(t,ch,k,v,d*B*.85)
        t+=d*B
groove(0,HOOK-.1,['Am'],.85); riff(0,[(69,.5),(72,.5),(76,.5),(74,.5),(72,1),(69,1)],2,78)
for k in (57,64,69,76): n(HOOK,3,k,104,1.0)
n(HOOK,9,49,112,1); n(HOOK,9,36,120,.2)
for k in (60,64,67,72,76): n(st(1)-.05,3,k,112,.8)
n(st(1)-.05,9,49,110,1)
groove(st(2)+.3,PB-.1,['C','G','Am','F'],.8); riff(st(3),[(72,.5),(74,.5),(76,.5),(79,.5),(81,1),(0,1),(79,.5),(76,.5),(74,.5),(72,.5),(74,1)],5,68)
for q in(60,64,67,72): n(PB,8,q,110,.5)
n(PB,9,49,112,1); n(PB,9,36,120,.2)
groove(st(8)-.05,TURN-.15,['C','G','F','G'],.9); riff(st(8),[(72,.5),(74,.5),(76,1),(79,.5),(76,.5),(72,1)],5,78)
n(TURN+.02,7,33,120,2.2)
for q in (33,40,45): n(TURN+.2,4,q,58,st(10)-TURN-.25)
groove(st(10)-.05,st(13)-.1,['Am','E','Dm','E'],.6,True)
groove(st(13)-.05,VOTE-.1,['Am','Dm'],.5,False)
groove(VOTE,END-.6,['F','G'],.8)
n(END-.35,9,37,90,.1)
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

def whist(t0,d): t=tt(d); return np.sin(2*np.pi*np.cumsum(2400-1900*t/d)/SR)*np.minimum(1,t/.05)*np.exp(-t*.8)*.35
def trickle(d): x=bp(noi(d),2500,7000); e=np.abs(bp(noi(d),20,60)); return x*(e/e.max())*np.minimum(1,np.minimum(tt(d)/.05,(d-tt(d))/.1))*1.2
def clank(): t=tt(.4); return (np.sin(2*np.pi*1800*t)+.6*np.sin(2*np.pi*2710*t))*np.exp(-t*14)*.6+bp(noi(.4),2000,8000)*np.exp(-t*50)
put(thud(),0.02,.9); put(paper(),0,.6)
for t0,gg in [(HOOK,1.1),(st(1)-.05,1.),(wt(2,'broma')+.08,1.2),(wt(3,'cayó')+.05,1.1),(wt(4,'herramientas'),.8),(wt(5,'congelado')-.1,.9),(PB,1.1),(wt(10,'otro')-.1,.9),(wt(11,'tres')-.1,.8),(wt(14,'correr')-.35,.8)]: put(thud(),t0,gg); put(paper(),t0,.5)
for i in (2,3,4,5,6,8,10,11,13): put(swish(.34),st(i)-.16,.8,rng.uniform(-.5,.5)); put(paper(.35),st(i)-.05,.55,rng.uniform(-.5,.5))
put(clank(),wt(3,'cayó')+.15,.7); put(clank(),wt(5,'abrió'),.6)
me=wt(8,'derritió')-.1; put(trickle(max(.5,me+.4-st(8))),st(8)+.1,.35)
put(whist(wt(8,'corriendo')-.2,1.0),wt(8,'corriendo')-.2,.5)
# --- mix
v,sr=sf.read('voice/voice.wav'); v=v.mean(1) if v.ndim>1 else v; v=np.pad(v,(0,max(0,N-len(v))))[:N]
def g(x): x=x.mean(1) if x.ndim>1 else x; b=int(.4*SR); r=np.array([np.sqrt(np.mean(x[i:i+b]**2)) for i in range(0,len(x)-b,b)]); r=r[r>r.max()*.1]; return np.sqrt(np.mean(r**2))
vr=g(v); env=ss.sosfiltfilt(ss.butter(1,4,fs=SR,output='sos'),np.abs(v)); env=np.clip(env/np.percentile(env,75),0,1)[:,None]
mus*=.52*vr/g(mus)*(1-.52*env); fx*=.42*vr/g(fx)*(1-.25*env)
mix=v[:,None]+mus+fx; mix/=max(1,np.abs(mix).max()/.95); sf.write('audio/mix.wav',mix.astype('f4'),SR); print('ok',END)

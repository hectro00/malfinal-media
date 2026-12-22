"""Real-instrument score (FluidSynth + FluidR3_GM, MIT) + SFX + ducked mix for the collage news format."""
import json,subprocess,numpy as np,soundfile as sf,mido,scipy.signal as ss
SR=48000; T=json.load(open('web/timing.json')); P=T['phrases']; W=json.load(open('words.json'))
st=lambda i:P[i]['start']; en=lambda i:P[i]['end']
wt=lambda p,k:next(w['s'] for w in W if w['p']==p and k in w['w'].lower())
END=en(17)+1.5; N=int(END*SR); rng=np.random.default_rng(5)
EV=[]; n=lambda t,c,k,v,d:EV.append((t,c,k,v,d))
PROG={0:45,1:32,2:71,3:19,4:48,5:10,6:44,7:47,8:56,10:24,11:14,12:126,13:89}
B=60/118; HOOK=wt(0,'irse')-.12; TURN=st(12)-.2; DOC=st(16)-.08; VOTE=st(17)-.1; WED=st(10)-.08; SONG=wt(7,'canciones')-.32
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
# --- 0 hook
groove(0,HOOK-.1,['Am'],.95); riff(0,[(69,.5),(72,.5),(71,.5),(69,.5),(68,1)],2,84)
for k in (53,57,60,65,69,72): n(HOOK,3,k,104,1.5)
n(HOOK,9,49,112,1); n(HOOK,9,36,120,.2); n(HOOK,11,77,100,2)
for i,k in enumerate((65,69,72,77)): n(HOOK+.35+i*.11,11,k,80,1.2)
for k in (60,65,69,77): n(wt(1,'suya')-.05,3,k,112,.8); 
n(wt(1,'suya')-.05,9,49,110,1); n(wt(1,'suya')-.05,9,36,120,.2)
G0=st(2)-.12+.45
groove(G0,st(5)-.1,['Am','Dm','E','Am'],.85); riff(G0+B*4,[(76,.5),(75,.5),(76,.5),(72,.5),(69,1),(0,1),(74,.5),(73,.5),(74,.5),(69,.5),(65,1)],2,66)
for k in (45,57,60,63,66): n(st(5)-.12,8,k,62,.2); n(st(5)-.12,4,k,60,.3)
for k in (44,56,59,62,65): n(en(5)-.02,8,k,100,.5)
n(en(5)-.02,9,49,84,.4)
g6=st(6); m6=wt(6,'mensajes')+.05
k=0; t=g6
while t<m6: n(t,0,57+k%24,60+k,.08); n(t,9,42,50+k,.04); t+=max(.045,.13-.002*k); k+=1
for q in(57,64,69,76): n(m6,8,q,104,.35)
n(m6,9,49,112,1); n(m6,9,36,120,.2)
groove(st(7)-.08,SONG-.05,['F','C'],.75,False); riff(st(7),[(77,.5),(76,.5),(74,.5),(72,.5),(74,1),(72,.5),(69,.5),(72,2)],5,92)
# mariachi stab
for i in range(6):
    tt=SONG+i*.17
    for q in ((55,60,64) if i%3==0 else (67,72,76)): n(tt,10,q,100,.12)
for i,(a,b,d) in enumerate([(76,72,.17),(77,74,.17),(79,76,.34),(76,72,.17),(79,76,.6)]): tt=SONG+[0,.17,.34,.68,.85][i]; n(tt,8,a,100,d*.9); n(tt,8,b,92,d*.9)
groove(st(8)-.08,WED-.08,['F','Dm','C','F'],.7); riff(st(8),[(69,1),(72,1),(77,1.5),(76,.5),(74,1),(72,2)],2,70)
riff(st(9)+.3,[(84,.5),(81,.5),(84,.5),(86,.5),(84,1),(0,.5),(81,.5),(79,.5),(81,1.5)],5,88)
# wedding: bridal chorus on organ + bells
b=(st(11)-.12-WED)/8; bridal(WED,b,3,108); bridal(WED,b,4,84,12)
for i in range(8): n(WED+i*b,9,36,86,.1); n(WED+(i+.5)*b,9,42,54,.05)
for i in range(4): n(WED+i*2*b,11,[77,84,79,77][i],84,2)
n(wt(10,'hicieron')-.1,12,60,70,2.6)
groove(st(11)-.05,TURN-.35,['Am','E'],.8); riff(st(11),[(69,.5),(0,.5),(68,.5),(0,.5),(69,1)],2,76)
# --- turn: everything stops, low strings
n(TURN+.02,7,33,120,3)
for q in (33,40,45): n(TURN+.35,4,q,58,DOC-TURN-.5); n(TURN+.35,13,q+12,52,DOC-TURN-.5)
t=TURN+.6
while t<DOC-.4: n(t,7,33,74,.5); n(t+.24,7,33,50,.5); t+=1.05
for q in (57,58): n(st(13),6,q,50,3.); 
for q in (57,58,64): n(st(14)-.1,6,q,66,2.4)
for q in (45,51,57,63): n(wt(14,'sin'),8,q,88,.5)
n(wt(14,'sin'),7,33,118,2)
off=wt(15,'apagaron')+.05
for q in (57,58,64,70): n(st(15)-.05,6,q,80,off-st(15))
n(off,9,36,124,.2)
for i in range(9): n(off+.03+i*.055,5,93-i*4,74,.15)
groove(DOC+.15,VOTE-.12,['Am','Dm'],.55,False)
groove(VOTE,wt(17,'ibas')-.12,['E'],.85)
f=wt(17,'ibas')-.12; bb=(END-.75-f)/4; bridal(f,bb,3,96,0,1)
for q in (65,69,72,77): n(f+bb*2.1,11,q,86,2)
n(f,9,49,90,1); n(END-.35,9,37,90,.1)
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
for t0,gg in [(HOOK,1.1),(wt(1,'suya')-.08,1.),(wt(2,'broma')+.08,1.2),(wt(3,'chip')-.1,.7),(st(5)-.04,1.),(wt(5,'error')-.03,1.1),(m6,1.),(SONG,.6),(wt(9,'hija')-.05,.7),(wt(11,'dejó')-.05,.7),(wt(14,'sin')+.08,1.2),(wt(15,'apagaron'),1.1),(wt(16,'solo')-.08,.8),(wt(17,'apagado')-.15,.7),(wt(17,'ibas')-.05,.8)]: put(thud(),t0,gg); put(paper(),t0,.5)
for i in (2,3,4,6,7,8,9,10,11,14,15,16,17): put(swish(.34),st(i)-.16,.8,rng.uniform(-.5,.5)); put(paper(.35),st(i)-.05,.55,rng.uniform(-.5,.5))
for i in range(30): put(pop_(420+18*i),wt(3,'decenas')-.15+i*.024,.28,rng.uniform(-.7,.7))
for i in range(5): put(pop_(620 if i%2 else 480),st(4)+.25+i*.22,.7,-.4 if i%2 else .4)
t=g6
while t<m6: put(pop_(rng.uniform(450,900)),t,.32,rng.uniform(-.8,.8)); t+=.055
for i in range(14): put(bp(noi(.04),1500,7000)*np.exp(-tt(.04)*90)*2,st(7)+.25+i*.115+rng.uniform(-.02,.02),.9,rng.uniform(-.2,.2))
put(hum(DOC-TURN-.3),TURN+.1,.10)
for i in range(9): put(off_(),wt(15,'apagaron')+.08+i*.055,.55,(i%3-1)*.6)
put(zap(),wt(15,'apagaron')+.02,.7)
# --- mix
v,sr=sf.read('voice/voice.wav'); v=v.mean(1) if v.ndim>1 else v; v=np.pad(v,(0,max(0,N-len(v))))[:N]
def g(x): x=x.mean(1) if x.ndim>1 else x; b=int(.4*SR); r=np.array([np.sqrt(np.mean(x[i:i+b]**2)) for i in range(0,len(x)-b,b)]); r=r[r>r.max()*.1]; return np.sqrt(np.mean(r**2))
vr=g(v); env=ss.sosfiltfilt(ss.butter(1,4,fs=SR,output='sos'),np.abs(v)); env=np.clip(env/np.percentile(env,75),0,1)[:,None]
mus*=.52*vr/g(mus)*(1-.52*env); fx*=.42*vr/g(fx)*(1-.25*env)
mix=v[:,None]+mus+fx; mix/=max(1,np.abs(mix).max()/.95); sf.write('audio/mix.wav',mix.astype('f4'),SR); print('ok',END)

import sys,json,subprocess,numpy as np,soundfile as sf,mido,scipy.signal as ss
K=sys.argv[1]; SR=48000; T=json.load(open('web/timing.json')); P=T['phrases']; W=json.load(open('words.json'))
st=lambda i:P[i]['start']; en=lambda i:P[i]['end']; wt=lambda p,k:next(w['s'] for w in W if w['p']==p and k in w['w'].lower())
END=en(10)+1.6; N=int(END*SR); rng=np.random.default_rng(5); EV=[]; n=lambda t,c,k,v,d:EV.append((t,c,k,v,d))
BODA=wt(0,'para'); TURN=st(8)-.12; OFF=wt(9,'apagó')-.05; Q=st(10)-.15; WED=st(6)-.12; SONG=wt(4,'canciones')-.4
CH={'C':(36,[60,64,67]),'Am':(33,[57,60,64]),'F':(29,[57,60,65]),'G':(31,[59,62,67]),'Dm':(38,[57,62,65]),'Em':(28,[59,64,67])}
PROG={'toy':{0:12,1:32,2:105 if False else 24,3:73,4:48,5:10,7:47,8:56},'chat':{0:4,1:33,2:4,3:11,4:89,5:10,7:47,8:4},'cine':{0:0,1:43,2:48,3:0,4:48,5:46,7:47,8:60}}[K]
def groove(t0,t1,pr,bpm,v=1.):
    B=60/bpm;t=t0;b=0
    while t<t1-.05:
        r,ch=CH[pr[(b//4)%len(pr)]];q=b%4
        if K=='toy':
            n(t,1,r+(12 if q%2==0 else 19),int(88*v),B*.7)
            for i,o in enumerate((0,.5)): n(t+o*B,0,ch[(b*2+i)%3]+12,int((80-14*i)*v),.2)
            for c in ch: n(t+B/2,2,c,int(46*v),.15)
            if q in(0,2): n(t,9,36,int(74*v),.1)
            if q in(1,3): n(t,9,39,int(48*v),.1)
            n(t+B/2,9,70,int(50*v),.05)
        elif K=='chat':
            if q==0:
                for c in ch+[ch[0]+11 if pr[(b//4)%len(pr)] in('C','F') else ch[0]+10]: n(t,0,c,int(58*v),B*3.6)
                n(t,1,r+12,int(86*v),B*1.4)
            if q==2: n(t+B*.5,1,r+12,int(74*v),B)
            if q in(0,): n(t,9,36,int(80*v),.1); n(t+B*2.5,9,36,int(66*v),.1)
            if q in(1,3): n(t,9,37,int(70*v),.1)
            for o in(0,.5): n(t+o*B,9,42,int((34 if o else 46)*v),.04)
        else:
            for i,o in enumerate((0,.5)): n(t+o*B,0,([r+24]+ch)[(b*2+i)%4]+(12 if (b*2+i)%8>4 else 0),int((62-8*i)*v),B*1.4)
            if q==0:
                for c in ch: n(t,4,c,int(44*v),B*3.9)
                n(t,1,r+12,int(64*v),B*3.9)
        t+=B;b+=1
def bridal(t0,b,c,v,o=0):
    t=t0
    for k,d in [(60,1),(65,.75),(65,.25),(65,2),(60,1),(67,.75),(64,.25),(65,2)]: n(t,c,k+o,v,d*b*.95); t+=d*b
def dark(t0,t1):
    for q in(33,40,45,46): n(t0,4,q,60,t1-t0-.2)
    t=t0
    while t<t1-.3: n(t,7,33,84,.5); n(t+.24,7,33,56,.5); t+=1.0
bpm={'toy':112,'chat':86,'cine':76}[K]
groove(0,BODA-.05,['C','F'],bpm,.8)
org=6; PROG[org]=19 if K!='cine' else 48
for q in(53,57,60,65,69,72): n(BODA,org,q,92,1.7)
n(BODA,9,49,90,1); PROG[11]=14; [n(BODA+i*.13,11,k,74,1.2) for i,k in enumerate((77,81,84))]
groove(st(1)-.1,SONG-.03,['C','Am','F','G'],bpm,.72); groove(SONG,st(5)-.15,['F','G'],bpm*1.0,1.0)
groove(st(5)-.1,WED-.05,['F','C','Dm','C'],bpm,.72)
b=(st(7)-.12-WED)/8; bridal(WED,b,org,92); bridal(WED,b,11,58,12)
for i in range(8): n(WED+i*b,1,29+12*(1 if i%2 else 1),74,b*.8); n(WED+i*b,9,36 if i%2==0 else 39,54,.1)
groove(st(7)-.05,TURN-.1,['Am','Dm'],bpm,.7); dark(TURN,OFF)
n(OFF,9,36,110,.2)
if K=='cine': [n(OFF+.05,8,q,60,2.6) for q in(41,48,53)]
groove(Q+.05,END-.9,['F','G'],bpm,.6); [n(END-.85,0,c,60,.8) for c in(60,64,67,72)]
mf=mido.MidiFile(ticks_per_beat=480);tr=mido.MidiTrack();mf.tracks.append(tr);tr.append(mido.MetaMessage('set_tempo',tempo=500000))
E=[(0,0,mido.Message('program_change',channel=c,program=p)) for c,p in PROG.items()]
for t,c,k,v,d in EV: E+=[(t,2,mido.Message('note_on',channel=c,note=int(k),velocity=int(max(1,min(127,v))))),(t+max(.03,d),1,mido.Message('note_off',channel=c,note=int(k)))]
E.sort(key=lambda e:(round(e[0]*960),e[1]));last=0
for t,_,m in E: tk=int(round(max(0,t)*960));m.time=max(0,tk-last);last=max(last,tk);tr.append(m)
mf.save(f'audio/{K}.mid');subprocess.run(['fluidsynth','-ni','-F',f'audio/{K}_m.wav','-r',str(SR),'-g','0.7','/usr/share/sounds/sf2/FluidR3_GM.sf2',f'audio/{K}.mid'],check=True,capture_output=True)
mus,_=sf.read(f'audio/{K}_m.wav');mus=np.pad(mus,((0,max(0,N-len(mus))),(0,0)))[:N]
fx=np.zeros((N,2));tt=lambda d:np.arange(int(d*SR))/SR;noi=lambda d:rng.standard_normal(int(d*SR));bp=lambda x,a,b:ss.sosfilt(ss.butter(2,[a,b],'band',fs=SR,output='sos'),x)
def put(x,t,g=1,p=0):
    i=max(0,int(t*SR));j=min(N,i+len(x))
    if j>i: fx[i:j,0]+=x[:j-i]*g*(1-max(0,p));fx[i:j,1]+=x[:j-i]*g*(1+min(0,p))
swish=lambda d=.35,a=500,b=5000:bp(noi(d),a,b)*np.sin(np.pi*np.linspace(0,1,int(d*SR))**.6)**2
def boom(f=55,d=.9): t=tt(d);return np.sin(2*np.pi*np.cumsum(f*(1+1.5*np.exp(-t*30)))/SR)*np.exp(-t*5)*1.3
def ping(a=880,b=1320): t=tt(.32);return (np.sin(2*np.pi*a*t)*(t<.09)+np.sin(2*np.pi*b*t)*(t>=.09))*np.exp(-t*11)*.8
def popp(f=520): t=tt(.1);return np.sin(2*np.pi*np.cumsum(f*(1+t*8))/SR)*np.exp(-t*40)
def down(): t=tt(.6);return np.sin(2*np.pi*np.cumsum(900*np.exp(-t*5)+50)/SR)*np.exp(-t*5)
def alarm(d): t=tt(d);return np.sin(2*np.pi*(620+140*(np.sin(2*np.pi*2.2*t)>0))*t)*.35*np.minimum(1,(d-t)/.3)
cuts=[BODA]+[st(i)-.12 for i in range(1,11)]+[SONG,wt(6,'hasta')-.5]
if K=='chat':
    for x in [.95,st(1)-.1,wt(1,'empresa')-.15,st(2)-.1,wt(2,'mejorar')-.25,wt(3,'chat')-.35,wt(3,'ponerse')-.2,en(3)-.35,st(4)+.1,wt(4,'empezaron')+.1,SONG+.15,st(5)+.05,wt(5,'crearon')-.1,wt(5,'hija')-.15,st(6)+.3,wt(6,'invitaron')-.15,wt(6,'empleado')+.25,st(7)-.1,wt(7,'dejó')-.1,st(9),Q+.05]: put(ping(),x,.5);put(popp(),x,.35)
    put(ping(1046,1568),BODA+.05,.8)
else:
    for i,x in enumerate(cuts): put(swish(),x-.12,.8 if K=='toy' else .5,(-.3,.3)[i%2])
if K=='toy':
    for x in [st(3)+.35,st(3)+.85,st(3)+1.35,wt(5,'crearon'),wt(5,'hija')-.05,st(7)+.3,wt(10,'habrías'),wt(10,'habrías')+.15]: put(popp(),x,.9)
if K=='cine':
    for x in cuts: put(boom(48,1.2),x,.45)
put(alarm(1.6),TURN+.1,.5 if K!='cine' else .2);put(boom(),wt(8,'sin')-.06,.9)
for i in range(6 if K=='toy' else 4): put(down(),OFF+.1+i*(.13 if K=='toy' else .24),.5,(i%3-1)*.5)
put(boom(45,1.3),OFF,1.)
v,sr=sf.read('voice/voice.wav');v=v.mean(1) if v.ndim>1 else v;v=np.pad(v,(0,max(0,N-len(v))))[:N]
def g(x): x=x.mean(1) if x.ndim>1 else x;b=int(.4*SR);r=np.array([np.sqrt(np.mean(x[i:i+b]**2)) for i in range(0,len(x)-b,b)]);r=r[r>r.max()*.1];return np.sqrt(np.mean(r**2))
vr=g(v);env=ss.sosfiltfilt(ss.butter(1,4,fs=SR,output='sos'),np.abs(v));env=np.clip(env/np.percentile(env,75),0,1)[:,None]
mus*=.40*vr/g(mus)*(1-.5*env);fx*=.30*vr/g(fx)*(1-.35*env);mix=v[:,None]+mus+fx;mix/=max(1,np.abs(mix).max()/.95);sf.write(f'audio/{K}.wav',mix.astype('f4'),SR);print(K,END)

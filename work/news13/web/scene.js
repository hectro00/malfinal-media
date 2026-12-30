// "Se lanzó desde la Torre de Pisa" — ANSA, Il Tempo, QuiNews Pisa · 29 dic 2026
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,NECK} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const LAST=P.length-1;const END=en(LAST)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SKY='#5CC8F0',GRASS='#2FA84F',NAVY='#1B2340';
Object.assign(NECK,{jumper:.5,tourist1:.5,tourist2:.5,cop:.5});
// ---------- captions (whole phrase chunks, current word highlighted) ----------
const KEY=/torre|pisa|paracaídas|chueca|broma|martes|italia|treinta|boleto|turista|red|saltó|chiquito|pie|cientos|rasguño|video|grabado|corriendo|nada|suerte|policía|equipo|denunciaron|multa|diez|mil|euros|explicó|valiente|irresponsable/i;
const CH=[];P.forEach((_,i)=>{if([1,LAST].includes(i))return;let c=null;byP[i].forEach(q=>{const d=q.w;if(!c||(c.s+' '+d).length>17||/[.,…:?]$/.test(c.s)){c={s:d,a:q.s,p:i};CH.push(c)}else c.s+=' '+d})});
CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={2:1560,5:1560,8:1560,11:1600,12:1560};
function caps(t){const c=CH.find(c=>t>=c.a-.03&&t<c.b-.03);if(!c)return;const s=c.s.replace(/[.,…:]+$/,'').toUpperCase(),i=CH.indexOf(c),z=lerp(1.16,1,out(seg(t,c.a-.03,c.a+.1)));
  const cw=byP[c.p].filter(q=>q.s>=c.a-.01&&q.s<c.b-.01);const cur=cw.filter(q=>q.s<=t+.02).pop();const hw=cur?cur.w.replace(/[.,…:¿?]+/g,'').toUpperCase():'';
  const sz=Math.min(96,fit(s,860));const y=CY[c.p]??1500;const rot=(R(i)-.5)*.045;
  strip(s,W/2,y,sz,'#fff',C.ink,i*3+1,{rot,s:z,j:7});
  if(hw){const words=s.split(' ');let x=-tw(s,sz)/2;const sp=tw(' ',sz);at(W/2,y,rot,z,()=>{for(const q of words){const ww=tw(q,sz);if(q.replace(/[¿?]+/g,'')===hw){g.fillStyle=KEY.test(q)?C.yel:'#FFD9E4';g.fillRect(x-6,-sz*.5,ww+12,sz*1.0);T(q,x+ww/2,sz*.36,sz,C.ink)}x+=ww+sp}})}}
setEnd(END,caps);
// ---------- helpers ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
// person whose head is an object (channel signature): x = feet centre, y = floor
function guy(b,x,y,h,head,t,o={}){const i=IM[b];if(!i)return;const ww=i.width*h/i.height,nx=((NECK[b]??.5)-.5)*ww*(o.flip?-1:1);
  at(x,y,(o.rot||0)+jit((o.seed||0)+1,t,.006),o.s??1,()=>{spr(b,0,0,h,{flip:o.flip,sh:o.sh});const bob=Math.sin(t*5+(o.seed||0))*h*.006;
    if(head==='chute')spr('chute',nx,-h*.94+bob,h*(o.hs||.42),{rot:(o.hr||0)+jit((o.seed||0)+5,t,.03),sh:8});
    else spr(head,nx,-h*.95+bob,h*(o.hs||.36),{rot:(o.hr||0)+jit((o.seed||0)+5,t,.03),sh:8})})}
// tourist with phone head (everyone films)
const tour=(k,x,y,h,t,o={})=>guy(k%2?'tourist2':'tourist1',x,y,h,'phone',t,{seed:k,hs:.3,...o});
function cloud(x,y,s,col='#fff'){at(x,y,0,s,()=>{for(const [d,c] of [[10,'rgba(0,0,0,.22)'],[0,col]]){g.fillStyle=c;g.beginPath();[[-120,20,80],[-40,-30,105],[70,-10,95],[150,35,65],[0,45,90]].forEach(([a,b,r])=>{g.moveTo(a+d+r,b+d);g.arc(a+d,b+d,r,0,7)});g.fill()}})}
function grass(y,t){g.save();g.fillStyle='#fff';g.beginPath();g.moveTo(-200,H+300);for(let x=-200;x<=W+200;x+=36)g.lineTo(x,y-14-(x/36%2?26:0));g.lineTo(W+200,H+300);g.fill();g.fillStyle=GRASS;g.beginPath();g.moveTo(-200,H+300);for(let x=-200;x<=W+200;x+=36)g.lineTo(x,y-(x/36%2?26:0)+Math.sin(t*3+x)*2);g.lineTo(W+200,H+300);g.fill();g.restore()}
function net(x,y,w,h,k=1){g.save();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=7;for(let i=0;i<=w/60;i++){g.beginPath();g.moveTo(x+i*60,y);g.lineTo(x+i*60,y+h*k);g.stroke()}for(let j=0;j<=h*k/60;j++){g.beginPath();g.moveTo(x,y+j*60);g.lineTo(x+w,y+j*60);g.stroke()}g.restore()}
function speed(t,n=26,col='rgba(255,255,255,.8)'){g.save();g.strokeStyle=col;g.lineCap='round';for(let i=0;i<n;i++){const y=R(i)*H,L0=200+R(i+3)*400,x=W+300-((Q(t,12)*2600+R(i+5)*2400)%(W+900));g.lineWidth=6+R(i+2)*8;g.beginPath();g.moveTo(x,y);g.lineTo(x+L0,y);g.stroke()}g.restore()}
function rec(x,y,t,s=1){at(x,y,0,s,()=>{piece(0,0,210,86,C.ink,77,{j:3});if(Math.floor(t*3)%2){g.fillStyle=C.red;g.beginPath();g.arc(-55,0,20,0,7);g.fill()}T('REC',25,17,50,'#fff',{f:'Mono',w:800})})}
function qmark(x,y,s,rot,col){at(x,y,rot,s,()=>T('?',0,60,220,col,{f:'Marker'}))}
function road(x,y,s,k,t){at(x,y,-.05,s,()=>{g.fillStyle=C.ink;g.fillRect(-12,0,24,420);piece(0,0,560,200,'#fff',61,{j:4,sh:14});g.strokeStyle=C.red;g.lineWidth=22;g.strokeRect(-250,-80,500,160);T('PISA',0,45,130,C.ink);if(k>0){mark([[-240,70],[240,-70]],k,24,C.red)}})}
function doc(x,y,t,t0){at(x,y,.03,1,()=>{piece(0,0,760,860,'#fff',91,{j:5,sh:20});T('DENUNCIA',-320,-300,96,C.ink,{al:'left'});g.fillStyle=C.ink;g.fillRect(-320,-270,640,6);for(let i=0;i<9;i++){const k=ease(seg(t,t0+i*.08,t0+.3+i*.08));g.fillStyle='rgba(20,20,20,.6)';g.fillRect(-320,-220+i*52,[600,560,620,430,600,520,610,300,0][i]*k,13)}})}
function euroCount(t,t0,t1){const k=ease(seg(t,t0,t1)),n=Math.round(10000*k/100)*100;return n.toLocaleString('en-US')}
// ---------- S0: man jumps from the Tower of Pisa ----------
shot(0,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.1]));const pa=w(0,'paracaídas')-.08;
  L(.25,()=>bg(SKY,{rays:'rgba(255,255,255,.18)',ra:Q(t,12)*.1,ry:700,dots:.15}));L(.35,()=>{cloud(200,420,1.1);cloud(880,700,.8)});
  L(.5,()=>{big('SE LANZÓ',240,900,C.ink,t+1,0,{size:230});big('DESDE LA TORRE DE PISA',420,960,C.red,t,w(0,'torre')-.1)});
  L(.8,()=>spr('tower',650,2000,1500,{rot:.06}));
  L(1.05,()=>{const k=seg(t,st(0)+.4,END);const y=lerp(600,1100,ease(seg(t,st(0)+.3,pa)));guy('jumper',360+Math.sin(t*2)*10,y+330,330,t<pa?'helmet':'chute',t,{seed:2,rot:t<pa?-.4+Math.sin(t*8)*.08:jit(3,t,.02),hs:t<pa?.32:.6,s:1})});
  L(1.1,()=>{if(t>pa){shake(t,pa,26);const k=pop(t,pa,.25);if(k>0)strip('¡EN PARACAÍDAS!',540,1180,120,C.yel,C.ink,4,{rot:-.04,s:k,j:10})}})});
// S1 "Sí, la torre chueca"
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,960,1.1]));shake(t,w(1,'chueca')-.04,22);
  L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.85)',ra:.1+Q(t,12)*.15,ry:1100,n:14,dots:.18}));
  L(.9,()=>spr('tower',540,1900,1600,{rot:.07+Math.sin(t*6)*.02}));
  L(1.05,()=>{mark([[180,1700],[180,300]],seg(t,st(1),st(1)+.3),10,C.ink);const k=pop(t,w(1,'chueca')-.08);if(k>0){strip('LA CHUECA',540,1450,230,C.ink,C.yel,5,{rot:-.06,s:k,j:12})}})});
// S2 newspaper + NO ES BROMA + calendar
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.12,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));
  L(1,()=>at(540+(1-k)*300,860+(1-k)*1500,-.03+(1-k)*.8,1,()=>{piece(0,0,930,1180,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-490,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-466,840,5);T('MARTES 29 DE DICIEMBRE DE 2026',-416,-428,25,C.ink,{f:'Playf',w:700,al:'left'});T('ITALIA',416,-428,25,C.ink,{f:'Playf',w:700,al:'right'});
    const ln=['Salta en paracaídas','desde la Torre','de Pisa y aterriza','sin un rasguño'];ln.forEach((s,i)=>{const y=-305+i*108,ww=tw(s,88,{f:'Playf'}),h=seg(t,st(2)+.6+i*.2,st(2)+.85+i*.2);g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*ease(h),100);T(s,-416,y,88,C.ink,{f:'Playf',al:'left'})});
    g.save();g.beginPath();g.rect(-420,150,840,400);g.clip();g.fillStyle='#BDBAB0';g.fillRect(-420,150,840,400);spr('tower',-150,620,560,{rot:.07,sh:6});guy('jumper',150,520,260,'chute',t,{seed:4,hs:.55,sh:6});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(-420,150,840,400)}));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1190,150,C.red,ts,t,-.13);const c=pop(t,w(2,'martes')-.1);if(c>0)calendar(860,330,c*.9,'MARTES','29',{rot:.08})})},'up');
// S3 32 years old, bought a ticket like any tourist
shot(st(3)-.1,(t,u,lt)=>{setCam(cam(u,[540,1000,1.08],[540,960,1.0]));L(.25,()=>bg(C.blue,{dots:.45,rays:'rgba(255,255,255,.07)',ra:.2}));
  const tu=w(3,'turista')-.15;
  L(.6,()=>{if(t>tu)for(let i=0;i<4;i++)tour(i,[110,330,750,970][i],1900,620,t,{s:pop(t,tu+i*.05,.25)})});
  L(.9,()=>guy('jumper',540,1940,900,'helmet',t,{seed:1,hs:.3}));
  L(1.05,()=>{const a=pop(t,w(3,'treinta')-.1);if(a>0)strip('32 AÑOS',300,420,140,C.paper,C.ink,8,{rot:-.05,s:a});const b=pop(t,w(3,'boleto')-.1);if(b>0)spr('ticket',760,760,330,{ay:.5,rot:.18+jit(5,t,.02),s:b});const c=pop(t,w(3,'antes')-.1);if(c>0)strip('UN DÍA ANTES',740,980,80,C.yel,C.ink,9,{rot:.04,s:c})})},'side');
// S4 climbed, jumped the safety net, and jumped
shot(st(4)-.08,(t,u,lt)=>{const r=w(4,'red')-.1,sa=w(4,'saltó')-.1;setCam(cam(u,[540,1100,1.0],[540,900,1.12]));shake(t,sa,28);
  L(.25,()=>bg(C.pink,{dots:.3,rays:'rgba(255,255,255,.2)',ra:Q(t,12)*.08,ry:1300}));
  L(.6,()=>{spr('tower',540,2900,2600,{rot:.0,sh:0});});
  L(.8,()=>{const k=ease(seg(t,r-.2,r+.4));net(160,700,760,420,1);});
  L(1,()=>{const up=ease(seg(t,st(4),r)),ov=ease(seg(t,r,sa)),j=t>sa?seg(t,sa,sa+.6):0;
    guy('jumper',lerp(540,560,ov),lerp(1800,1180,up)-ov*120+j*j*1400,620,'helmet',t,{seed:3,hs:.3,rot:j*.9+Math.sin(t*9)*.03*(1-j)})});
  L(1.1,()=>{const k=pop(t,r-.1);if(k>0&&t<sa)strip('RED DE PROTECCIÓN',540,560,90,'#fff',C.ink,12,{rot:-.03,s:k});if(t>sa)big('¡Y SALTÓ!',420,900,C.yel,t,sa,{size:220,rot:-.05})})},'up');
// S5 small parachute opens mid-way
shot(st(5)-.08,(t,u,lt)=>{const ab=w(5,'abrió')-.1;setCam(cam(u,[540,960,1.0],[540,1000,1.12]));L(.25,()=>bg(SKY,{dots:.15}));
  L(.4,()=>{for(let i=0;i<5;i++){const y=((R(i)*2200-lt*900*(t<ab?1.6:.4))%2200+2200)%2200-200;cloud(R(i+3)*1080,y,.7+R(i+5)*.5)}});
  L(.6,()=>spr('tower',120,2300+lt*(t<ab?260:60),1700,{rot:.07}));
  L(1,()=>{const o=pop(t,ab,.35);if(t>ab){g.strokeStyle=C.ink;g.lineWidth=4;for(const d of [-1,1]){g.beginPath();g.moveTo(600+d*150,640);g.lineTo(600,1030);g.stroke()}spr('chute',600,700,460*Math.max(o,.01),{ay:.7,rot:Math.sin(t*3)*.05})}
    guy('jumper',600,1500+Math.sin(t*3)*14,520,'helmet',t,{seed:5,hs:.3,rot:t<ab?-.6+Math.sin(t*10)*.1:Math.sin(t*3)*.05})});
  L(1.1,()=>{const k=pop(t,w(5,'chiquito')-.08);if(k>0)strip('CHIQUITO',780,1250,120,C.yel,C.ink,14,{rot:.07,s:k,j:10})})});
// S6 lands on his feet in front of hundreds of tourists
shot(st(6)-.08,(t,u,lt)=>{const pi=w(6,'pie')-.15,ci=w(6,'cientos')-.12;setCam(cam(u,[540,1100,1.18],[540,960,1.0],out));shake(t,pi+.12,26);
  L(.25,()=>bg(SKY,{dots:.2}));L(.35,()=>spr('tower',820,1300,1100,{rot:.07,sh:0}));L(.45,()=>grass(1250,t));
  L(.7,()=>{const n=Math.round(lerp(0,28,seg(t,ci,ci+.7)));for(let i=0;i<n;i++){const c=i%7,r=Math.floor(i/7);tour(i,90+c*150+(r%2)*60,1330+r*55,260+r*30,t,{s:pop(t,ci+i*.02,.2),sh:5})}});
  L(1,()=>{const d=ease(seg(t,st(6),pi+.1));guy('jumper',540,lerp(1000,1840,d),700,t<pi+.1?'chute':'helmet',t,{seed:6,hs:t<pi+.1?.55:.3});if(t>pi+.1)spr('chute',820,1880,300,{rot:1.2})});
  L(1.1,()=>{const k=pop(t,pi+.05);if(k>0)strip('DE PIE',260,1080,130,C.red,'#fff',15,{rot:-.06,s:k})})},'side');
// S7 not a scratch + all on video
shot(st(7)-.08,(t,u,lt)=>{const v=w(7,'grabado')-.25;setCam(cam(u,[540,960,1.0],[540,960,1.1]));
  if(t<v){L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.8)',ra:Q(t,12)*.12,n:14,dots:.15}));L(.9,()=>guy('jumper',540,1880,1000,'helmet',t,{seed:7,hs:.3,rot:Math.sin(t*5)*.03}));const ts=w(7,'rasguño')-.15;L(1.05,()=>stamp('NI UN RASGUÑO',540,560,120,C.red,ts,t,-.1));shake(t,ts+.1,24)}
  else{L(.25,()=>bg(C.ink,{dots:0}));L(.8,()=>{for(let i=0;i<9;i++){const c=i%3,r=Math.floor(i/3);at(200+c*340,380+r*480,(R(i)-.5)*.2,pop(t,v+i*.04,.2),()=>{g.fillStyle='#fff';g.beginPath();g.roundRect(-128,-218,256,436,34);g.fill();g.fillStyle='#111';g.beginPath();g.roundRect(-115,-205,230,410,28);g.fill();g.save();g.beginPath();g.roundRect(-100,-180,200,360,14);g.clip();g.fillStyle=SKY;g.fillRect(-100,-180,200,360);spr('tower',-20,180,320,{rot:.07,sh:0});g.restore()});if(Math.floor(t*3+i)%2){g.fillStyle=C.red;g.beginPath();g.arc(140+c*340,250+r*480,14,0,7);g.fill()}}});L(1.05,()=>rec(540,1250,t,1.4))}},'cut');
// S8 ran off... like nothing happened
shot(st(8)-.08,(t,u,lt)=>{const co=w(8,'corriendo')-.12,na=w(8,'nada')-.25;setCam(cam(u,[540,960,1.0],[540,960,1.08]));
  L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.12)',ra:Q(t,12)*.1,ry:1000,dots:.3}));L(.5,()=>{if(t>co)speed(t)});
  L(.8,()=>{if(t>co)spr('van',900+Math.sin(t*20)*3,1520,420,{flip:true})});
  L(1,()=>{const k=seg(t,co,na+.5);guy('jumper',lerp(320,560,k),1700+Math.abs(Math.sin(t*14))*-30,640,'helmet',t,{seed:8,hs:.3,rot:t>co?.12+Math.sin(t*14)*.06:0,flip:false});if(t>co)spr('chute',lerp(140,380,k),1300,260,{rot:-.4})});
  L(1.1,()=>{const a=pop(t,st(8));if(a>0&&t<co)big('¿Y LUEGO?',420,800,'#fff',t,st(8),{size:220});const b=pop(t,na);if(b>0)strip('COMO SI NADA',540,500,130,C.yel,C.ink,16,{rot:-.04,s:b,j:10})})},'side');
// S9 dark turn: his luck ran out
shot(st(9)-.2,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.4],x=>x));L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3)});
  L(.6,()=>{const b=Math.floor(t*4)%2;const gr=g.createRadialGradient(540,900,60,540,900,900);gr.addColorStop(0,b?'rgba(240,58,34,.35)':'rgba(31,63,214,.45)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>spr('siren',540,1050,330,{ay:.5,rot:jit(1,t,.004)}));L(1.05,()=>{const k=pop(t,w(9,'suerte')-.12);if(k>0)T('SE ACABÓ LA SUERTE',540,760,fit('SE ACABÓ LA SUERTE',680),'#fff')})},'cut');
// S10 police caught him as he was leaving Pisa
shot(st(10)-.08,(t,u,lt)=>{const pi=w(10,'pisa')-.2;setCam(cam(u,[540,960,1.0],[540,980,1.1]));L(.25,()=>bg(NAVY,{dots:.4,rays:'rgba(255,255,255,.06)',ra:Q(t,12)*.05,ry:1300}));
  L(.6,()=>road(820,420,.85,seg(t,pi,pi+.35),t));
  L(.8,()=>{const k=out(seg(t,st(10),st(10)+.8));spr('van',lerp(1300,700,k),1480,430,{flip:true,rot:jit(2,t,.004)})});
  L(1,()=>{const k=pop(t,w(10,'policía')-.15,.3);guy('cop',260,1900,860,'siren',t,{seed:9,hs:.24,s:Math.max(k,.001)})});
  L(1.1,()=>{const k=pop(t,w(10,'alcanzó')-.1);if(k>0)stamp('¡ALTO!',700,1050,130,C.red,w(10,'alcanzó')-.1,t,-.08)})},'side');
// S11 equipment seized + reported (per local press)
shot(st(11)-.08,(t,u,lt)=>{const q=w(11,'quitaron')-.1,de=w(11,'denunciaron')-.15;setCam(cam(u,[540,960,1.0],[540,920,1.1]));L(.25,()=>bg(C.gray,{dots:.45}));
  L(.5,()=>{const k=pop(t,st(11));if(k>0)at(540,250,-.03,k,()=>{piece(0,0,820,130,C.ink,5,{j:6});T('SEGÚN LA PRENSA LOCAL',0,30,64,'#fff')})});
  L(.8,()=>{if(t<de){spr('chute',540,900,520,{ay:.5,rot:-.1});stamp('DECOMISADO',540,1150,120,C.red,q+.2,t,-.12)}else doc(540,900,t,de)});
  L(1.05,()=>{if(t>de)stamp('DENUNCIADO',560,1200,120,C.red,de+.3,t,-.1)});
  L(1.1,()=>T('Fuentes: ANSA · Il Tempo · QuiNews Pisa',540,1680,40,C.ink,{f:'Mono',w:700}))},'up');
// S12 fine up to 10,000 euros
shot(st(12)-.08,(t,u,lt)=>{const d=w(12,'diez')-.1,e=w(12,'euros')+.1;setCam(cam(u,[540,960,1.0],[540,960,1.12]));L(.25,()=>bg(C.yel,{rays:'rgba(255,255,255,.4)',ra:Q(t,12)*.1,n:14,ry:1200,dots:.2}));
  L(.8,()=>spr('coins',540,1950,700,{s:1.3}));
  L(1,()=>{const s=euroCount(t,Math.min(d,st(12)+.3),e)+' €';const z=1+.08*(t>e?1-out(seg(t,e,e+.3)):0);piece(540,820,930,520,'#fff',12,{rot:-.03,j:14,s:z,fn:()=>{T('MULTA DE HASTA',0,-120,76,C.red);T(s,0,120,Math.min(260,fit(s,840)),C.ink)}});if(t>e)shake(t,e,22)})},'up');
// S13 he didn't explain why
shot(st(13)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.15]));L(.25,()=>bg('#2A2932',{dots:.5}));
  L(.6,()=>{for(let i=0;i<5;i++)qmark(160+i*190,420+Math.sin(t*3+i)*30,.6+R(i)*.5,(R(i+2)-.5)*.6,i%2?C.yel:C.pink)});
  L(1,()=>guy('jumper',540,1900,950,'helmet',t,{seed:11,hs:.3,rot:Math.sin(t*2)*.03}));
  L(1.1,()=>{const k=pop(t,w(13,'por')-.1);if(k>0)strip('¿POR QUÉ?',540,1100,170,C.red,'#fff',18,{rot:-.05,s:k,j:10})})},'cut');
// S14 vote: brave or reckless
shot(st(LAST)-.1,(t,u,lt)=>{const o=w(LAST,'irrespons')-.2;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.blue,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+960);g.clip();bg(C.red,{rays:'rgba(0,0,0,.14)',ry:520,ra:Q(t,12)*.1,dots:0});g.restore()});
  L(1,()=>{guy('jumper',260,940,500,'chute',t,{seed:12,hs:.55,rot:Math.sin(t*4)*.04});spr('tower',820,950,640,{rot:.07})});
  L(1,()=>{const k=out(seg(Q(t,15),o,o+.25));guy('cop',300,1900,700,'siren',t,{seed:13,hs:.24,s:Math.max(k,.001)});spr('coins',800,1880,380,{s:Math.max(k,.001)})});
  L(1.05,()=>{const a=pop(t,w(LAST,'valiente')-.15,.2),b=pop(t,o,.2);if(a>0)strip('¿VALIENTE?',660,170,120,C.ink,'#fff',2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O IRRESPONSABLE?',540,1080,110,C.yel,C.ink,7,{rot:.02,s:b,j:9})})},'cut');

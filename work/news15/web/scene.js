// "Dentista de Puebla acepta cartas Pokémon" — LevelUP, cleveland.com/Yahoo (NY Post), UPI · 26-29 dic 2026
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,NECK} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const LAST=P.length-1;const END=en(LAST)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const TEAL='#16A79A',MINT='#BDEFE4';
Object.assign(NECK,{dentist:.5,patient:.5});
// ---------- captions (whole phrase chunks, current word highlighted) ----------
const KEY=/dentista|méxico|efectivo|cartas|pokémon|broma|puebla|noticia|alcanza|coleccionables|aplicación|valen|ochenta|ciento|mil|pesos|ochocientos|resinas|muela|perfectas|salud|gasta|mejor|pacientes|parte|creen|ojo|dentista|valiosa|dolor/i;
const CH=[];P.forEach((_,i)=>{if([1,LAST].includes(i))return;let c=null;byP[i].forEach(q=>{const d=q.w;if(!c||(c.s+' '+d).length>17||/[.,…:?]$/.test(c.s)){c={s:d,a:q.s,p:i};CH.push(c)}else c.s+=' '+d})});
CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={};
function caps(t){const c=CH.find(c=>t>=c.a-.03&&t<c.b-.03);if(!c)return;const s=c.s.replace(/[.,…:]+$/,'').toUpperCase(),i=CH.indexOf(c),z=lerp(1.16,1,out(seg(t,c.a-.03,c.a+.1)));
  const cw=byP[c.p].filter(q=>q.s>=c.a-.01&&q.s<c.b-.01);const cur=cw.filter(q=>q.s<=t+.02).pop();const hw=cur?cur.w.replace(/[.,…:¿?]+/g,'').toUpperCase():'';
  const sz=Math.min(96,fit(s,860));const y=CY[c.p]??1500;const rot=(R(i)-.5)*.045;
  strip(s,W/2,y,sz,'#fff',C.ink,i*3+1,{rot,s:z,j:7});
  if(hw){const words=s.split(' ');let x=-tw(s,sz)/2;const sp=tw(' ',sz);at(W/2,y,rot,z,()=>{for(const q of words){const ww=tw(q,sz);if(q.replace(/[¿?]+/g,'')===hw){g.fillStyle=KEY.test(q)?C.yel:'#FFD9E4';g.fillRect(x-6,-sz*.5,ww+12,sz*1.0);T(q,x+ww/2,sz*.36,sz,C.ink)}x+=ww+sp}})}}
setEnd(END,caps);
// ---------- helpers ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
const CC=[C.red,C.blue,C.green,C.pink,'#FF9F1C',TEAL];
// invented trading card (no real characters): blob creature + star, w=260 base
function card(x,y,s,rot,id,o={}){at(x,y,rot,s,()=>{if(o.back){piece(0,0,260,364,C.blue,id+5,{j:3,sh:10,fn:()=>{g.fillStyle=C.red;g.beginPath();g.ellipse(0,0,80,110,0,0,7);g.fill();g.fillStyle=C.yel;g.beginPath();g.ellipse(0,0,46,64,0,0,7);g.fill()}});return}
  piece(0,0,260,364,C.yel,id+5,{j:3,sh:o.sh??10,fn:()=>{g.fillStyle='#fff';g.fillRect(-112,-160,224,40);g.fillStyle=C.ink;g.fillRect(-100,-146,90,12);T('★'.repeat(1+id%3),80,-128,26,C.red,{f:'Mono'});
    const c=CC[id%CC.length];g.fillStyle=MINT;g.fillRect(-112,-112,224,170);g.fillStyle=c;g.beginPath();g.ellipse(0,-14,64+(id%2)*10,58,0,0,7);g.fill();
    g.beginPath();g.moveTo(-50,-50);g.lineTo(-62,-100);g.lineTo(-24,-66);g.moveTo(50,-50);g.lineTo(62,-100);g.lineTo(24,-66);g.fill();
    g.fillStyle='#fff';for(const d of[-1,1]){g.beginPath();g.arc(d*22,-22,14,0,7);g.fill()}g.fillStyle=C.ink;for(const d of[-1,1]){g.beginPath();g.arc(d*22+3,-20,7,0,7);g.fill()}g.fillRect(-12,12,24,5);
    g.fillStyle='#fff';g.fillRect(-112,70,224,96);g.fillStyle='rgba(20,20,20,.55)';for(let i=0;i<3;i++)g.fillRect(-98,88+i*24,[190,150,170][i],9);
    if(o.price){piece(60,150,150,64,C.red,id+9,{j:3,sh:6,fn:()=>T(o.price,0,20,50,'#fff')})}}})})}
// tooth head with a face
function toothHead(x,y,h,k,t,o={}){at(x,y,o.rot||0,h/600,()=>{
  const sh=()=>{g.beginPath();g.moveTo(-200,-170);g.bezierCurveTo(-200,-280,-60,-280,0,-220);g.bezierCurveTo(60,-280,200,-280,200,-170);g.bezierCurveTo(215,-40,170,40,150,120);g.bezierCurveTo(130,230,110,290,70,290);g.bezierCurveTo(30,290,30,160,0,160);g.bezierCurveTo(-30,160,-30,290,-70,290);g.bezierCurveTo(-110,290,-130,230,-150,120);g.bezierCurveTo(-170,40,-215,-40,-200,-170);g.closePath()};
  g.save();g.translate(12,14);sh();g.fillStyle='rgba(0,0,0,.35)';g.fill();g.restore();sh();g.lineWidth=26;g.strokeStyle='#fff';g.lineJoin='round';g.stroke();g.fillStyle='#F7F5EE';g.fill();g.lineWidth=7;g.strokeStyle=C.ink;g.stroke();
  g.fillStyle='rgba(0,0,0,.08)';g.beginPath();g.ellipse(110,-60,50,120,.2,0,7);g.fill();
  const bl=((t*.4+(o.seed||0)*.3)%1)<.05;g.fillStyle=C.ink;g.strokeStyle=C.ink;g.lineCap='round';
  if(k==='pain'){g.lineWidth=16;for(const d of[-1,1]){g.beginPath();g.moveTo(d*75-25,-110);g.lineTo(d*75+25,-80);g.lineTo(d*75-25,-50);g.stroke()}g.beginPath();g.ellipse(0,30,40,30,0,0,7);g.fill();g.fillStyle=C.pink;for(const d of[-1,1]){g.beginPath();g.ellipse(d*130,-10,32,18,0,0,7);g.fill()}return}
  for(const d of[-1,1]){g.beginPath();g.ellipse(d*75,-80,22,bl?4:32,0,0,7);g.fill()}
  g.lineWidth=14;g.beginPath();if(k==='happy')g.arc(0,-20,60,.35,2.79);else if(k==='shock'){g.ellipse(0,30,28,36,0,0,7);g.fill()}else{g.moveTo(-40,20);g.lineTo(40,20)}g.stroke();
  if(k==='happy'){g.fillStyle=C.pink;for(const d of[-1,1]){g.beginPath();g.ellipse(d*130,-10,30,16,0,0,7);g.fill()}}})}
// person whose head is an object (channel signature): x = feet centre, y = floor
function guy(b,x,y,h,head,t,o={}){const i=IM[b];if(!i)return;const ww=i.width*h/i.height,nx=((NECK[b]??.5)-.5)*ww*(o.flip?-1:1);
  at(x,y,(o.rot||0)+jit((o.seed||0)+1,t,.006),o.s??1,()=>{spr(b,0,0,h,{flip:o.flip,sh:o.sh});const bob=Math.sin(t*5+(o.seed||0))*h*.006;
    if(head==='card')card(nx,-h*1.1+bob,h*.0013,(o.hr||0)+jit((o.seed||0)+5,t,.03),o.seed||0);
    else if(head==='tooth')toothHead(nx,-h*1.12+bob,h*.36,o.face||'happy',t,{rot:(o.hr||0)+jit((o.seed||0)+5,t,.03),seed:o.seed});
    else spr(head,nx,-h*.95+bob,h*(o.hs||.36),{rot:(o.hr||0)+jit((o.seed||0)+5,t,.03),sh:8})})}
const doc=(x,y)=>guy('dentist',x,y,880,'tooth',0);
function phone(x,y,s,t,t0,rot=0){at(x,y,rot,s,()=>{piece(0,0,470,860,C.ink,71,{j:3,sh:18});g.fillStyle='#fff';g.beginPath();g.roundRect(-205,-390,410,780,22);g.fill();g.fillStyle=C.red;g.fillRect(-205,-390,410,90);T('VALOR HOY',0,-330,52,'#fff');
  card(0,-90,1.05,0,3,{sh:0});const k=ease(seg(t,t0,t0+.9));const n=Math.round(1000*k/10)*10;T('$'+n.toLocaleString('en-US'),0,250,110,C.ink);T('PESOS',0,320,40,'#666',{f:'Mono',w:700})})}
function scale(x,y,tilt,t){at(x,y,0,1,()=>{g.fillStyle=C.ink;g.fillRect(-14,-40,28,620);piece(0,600,360,60,C.ink,3,{j:3});at(0,-40,tilt,1,()=>{g.fillRect(-300,-10,600,22);for(const d of[-1,1]){g.strokeStyle=C.ink;g.lineWidth=5;g.beginPath();g.moveTo(d*290,0);g.lineTo(d*290-110,280);g.moveTo(d*290,0);g.lineTo(d*290+110,280);g.stroke();at(d*290,290,-tilt,1,()=>{g.fillStyle=C.paper;g.beginPath();g.ellipse(0,0,125,26,0,0,7);g.fill();g.stroke()})}})})}
const pan=(x,y,tilt,d)=>[x+d*290*Math.cos(tilt),y-40+d*290*Math.sin(tilt)+290];
function receipt(x,y,t,t0){at(x,y,.03,1,()=>{piece(0,0,640,900,'#fff',51,{j:5,sh:20});T('CONSULTORIO',0,-340,70,C.ink);T('RECIBO',0,-270,46,'#555',{f:'Mono',w:700});g.fillStyle=C.ink;g.fillRect(-260,-240,520,5);
  [['Extracción',''],['Efectivo','✓'],['Cartas','✓']].forEach(([a,b],i)=>{const k=seg(t,t0+i*.25,t0+.2+i*.25);if(k<=0)return;T(a,-250,-150+i*110,64,C.ink,{f:'Mono',w:700,al:'left'});if(b)T(b,230,-150+i*110,70,i==2?C.red:C.ink,{al:'right'})});
  const k=seg(t,t0+.9,t0+1.1);if(k>0){g.fillStyle=C.yel;g.fillRect(-262,150,524*ease(k),100);T('PAGO PARCIAL',0,225,80,C.ink)}})}
function bolt(x,y,s,rot,col=C.yel){at(x,y,rot,s,()=>{g.fillStyle=col;g.strokeStyle=C.ink;g.lineWidth=6;g.beginPath();g.moveTo(-20,-90);g.lineTo(40,-90);g.lineTo(10,-10);g.lineTo(50,-10);g.lineTo(-30,100);g.lineTo(-5,15);g.lineTo(-45,15);g.closePath();g.fill();g.stroke()})}
function qmark(x,y,s,rot,col){at(x,y,rot,s,()=>T('?',0,60,220,col,{f:'Marker'}))}
// ---------- S0: dentist stops charging cash ----------
shot(0,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,920,1.1]));const ef=w(0,'efectivo')-.05;
  L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.12,ry:1000}));
  L(.5,()=>{big('ESTE DENTISTA',220,900,C.paper,t+1,0,{size:230});big('YA NO COBRA EN EFECTIVO',420,980,C.ink,t+1,0)});
  L(.8,()=>{const k=seg(t,ef,ef+.6);spr('coins',220,lerp(1500,2500,inn(k)),300,{rot:k*2});spr('wallet',860,lerp(1450,2400,inn(seg(t,ef+.1,ef+.7))),260,{rot:-k*1.5})});
  L(1,()=>guy('dentist',540,1960,1000,'tooth',t,{seed:1,face:'happy'}));
  L(1.1,()=>{if(t>ef){const k=seg(t,ef,ef+.3);mark([[300,520],[780,320]],k,26,C.yel)}})});
shot(w(0,'cartas')-.25,(t,u,lt)=>{setCam(cam(u,[540,900,1.22],[540,960,1.0],out));const c=w(0,'cartas')-.15;shake(t,c+.1,30);
  L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.12)',ra:-Q(t,12)*.16,ry:1000}));
  L(.45,()=>big('¡COBRA EN CARTAS!',330,1000,C.yel,t,c));
  L(1,()=>{for(let i=0;i<7;i++){const a=(i-3)*.22,k=pop(t,c+i*.04,.25);if(k>0)card(540+Math.sin(a)*520,1250-Math.cos(a)*420+400,1.15*k,a,i)}});
  L(1.1,()=>guy('dentist',540,2050,900,'tooth',t,{seed:2,face:'happy'}))});
// S1 "De Pokémon."
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,900,1.0],[540,900,1.12]));shake(t,st(1)-.05,22);
  L(.2,()=>bg(C.yel,{rays:'rgba(240,58,34,.9)',ra:.1+Q(t,12)*.2,ry:900,n:14,dots:.18}));
  L(1,()=>{for(let i=0;i<8;i++){const a=i/8*6.283+Q(t,12)*.8;card(540+Math.cos(a)*360,900+Math.sin(a)*420,.95,a*.3,i,{back:i%2})}});
  L(1.1,()=>{const k=pop(t,st(1)-.02);if(k>0)strip('DE POKÉMON',540,1480,Math.min(220,fit('DE POKÉMON',800)),C.ink,C.yel,5,{rot:-.05,s:k,j:12})})});
// S2 newspaper + NO ES BROMA
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.12,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));
  L(1,()=>at(540+(1-k)*300,860+(1-k)*1500,-.03+(1-k)*.8,1,()=>{piece(0,0,930,1180,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-490,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-466,840,5);T('26 AL 29 DE DICIEMBRE DE 2026',-416,-428,25,C.ink,{f:'Playf',w:700,al:'left'});T('PUEBLA, MÉXICO',416,-428,25,C.ink,{f:'Playf',w:700,al:'right'});
    const ln=['Dentista acepta','cartas coleccio-','nables como pago','de tratamientos'];ln.forEach((s,i)=>{const y=-305+i*108,ww=tw(s,88,{f:'Playf'}),h=seg(t,st(2)+.6+i*.2,st(2)+.85+i*.2);g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*ease(h),100);T(s,-416,y,88,C.ink,{f:'Playf',al:'left'})});
    g.save();g.beginPath();g.rect(-420,150,840,400);g.clip();g.fillStyle='#BDBAB0';g.fillRect(-420,150,840,400);spr('dchair',-130,520,330,{sh:6});card(250,330,.75,.1,2,{sh:5});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(-420,150,840,400)}));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1190,150,C.red,ts,t,-.13);const c=pop(t,w(2,'puebla')-.1);if(c>0)strip('PUEBLA',800,150,110,C.yel,C.ink,7,{rot:.08,s:c})})},'up');
// S3 no money -> bring your cards
shot(st(3)-.1,(t,u,lt)=>{setCam(cam(u,[540,1000,1.08],[540,960,1.0]));L(.25,()=>bg(TEAL,{dots:.45,rays:'rgba(255,255,255,.07)',ra:.2}));const cl=w(3,'llevas')-.1;
  L(.8,()=>{const k=seg(t,st(3),cl);spr('wallet',760,1150,330,{ay:.5,rot:jit(2,t,.05)});if(t<cl+.3){for(let i=0;i<3;i++){const p=(lt*1.2+i/3)%1;at(760+Math.sin(p*9+i)*60,1070-p*400,0,1,()=>{g.fillStyle='rgba(255,255,255,'+(1-p)+')';g.beginPath();g.ellipse(-14,0,16,9,.5,0,7);g.ellipse(14,0,16,9,-.5,0,7);g.fill()})}}});
  L(.9,()=>{if(t>cl){for(let i=0;i<5;i++){const k=pop(t,cl+i*.08,.22);if(k>0)card(640+i*60,760+i*40,.8*k,.1+i*.12-.2,i+2)}}});
  L(1,()=>guy('patient',300,1960,840,'card',t,{seed:4}));
  L(1.1,()=>{const a=pop(t,w(3,'alcanza')-.1);if(a>0&&t<cl+.2)strip('¿NO TE ALCANZA?',540,300,120,C.paper,C.ink,8,{rot:-.04,s:a})})},'side');
// S4 checks in an app how much they're worth
shot(st(4)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.12]));L(.25,()=>bg(C.pink,{dots:.3,rays:'rgba(255,255,255,.2)',ra:Q(t,12)*.08,ry:1300}));
  L(.9,()=>phone(540,900,1.15,t,w(4,'aplicación')-.1,-.03));
  L(1.05,()=>{const p=seg(t,st(4),en(4));spr('magnifier',lerp(820,700,p)+Math.sin(t*4)*30,lerp(1100,860,p),520,{ay:.5,rot:-.4});})});
// S5 80%
shot(st(5)-.08,(t,u,lt)=>{setCam(cam(u,[540,900,1.0],[540,860,1.18]));const o=w(5,'ochenta')-.06;shake(t,o+.05,30);L(.2,()=>bg(C.yel,{rays:'rgba(31,63,214,.9)',ra:Q(t,12)*.3,n:20,ry:900}));
  L(.8,()=>card(540,1400,1.6,-.06+jit(3,t,.02),5));
  L(1.1,()=>{const k=pop(t,o,.22);if(k>0)piece(540,700,800,480,C.red,12,{rot:-.04,j:14,s:k,fn:()=>{T('80%',0,150,420,'#fff')}});const b=pop(t,w(5,'ciento')+.1,.2);if(b>0)strip('DE SU VALOR',540,1000,110,C.ink,'#fff',6,{rot:.03,s:b})})});
// S6 1000 -> 800
shot(st(6)-.08,(t,u,lt,d)=>{setCam(cam(u,[540,960,1.0],[540,960,1.1]));L(.25,()=>bg(C.ink,{dots:0}));const a=w(6,'abona')-.1;
  L(.8,()=>{card(300,760+Math.sin(Q(t,12)*5)*14,1.3,-.08+jit(7,t,.03),1,{price:'$1,000'});const k=ease(seg(t,a,a+.4));mark([[480,760],[480+170*k,760]],k,26,C.yel);if(k>.9){g.fillStyle=C.yel;g.beginPath();g.moveTo(690,760);g.lineTo(640,720);g.lineTo(640,800);g.fill()}});
  L(1.05,()=>{const k=pop(t,w(6,'ochocientos')-.1,.25);if(k>0)piece(800,760,420,300,C.green,14,{rot:.05,j:10,s:k,fn:()=>{T('$800',0,60,170,C.ink);T('A TU CUENTA',0,125,44,C.ink,{f:'Mono',w:800})}})});
  L(1.1,()=>{if(t>a+.2)spr('coins',540,1350,330,{ay:.5,s:pop(t,a+.3,.25)})})},'up');
// S7 fillings... and even pulling a molar
shot(st(7)-.08,(t,u,lt)=>{const m=w(7,'muela')-.1;setCam(cam(u,[540,1000,1.0],[540,960,1.05]));shake(t,m+.1,32);L(.25,()=>bg(C.blue,{dots:.45}));
  L(.6,()=>spr('dchair',540,1500,700));
  L(.9,()=>{const k=pop(t,w(7,'resinas')-.1);if(k>0&&t<m)strip('RESINAS',540,420,150,C.paper,C.ink,8,{rot:-.05,s:k})});
  L(1,()=>{if(t>m-.3){const k=ease(seg(t,m-.3,m+.05)),f=seg(t,m+.05,m+.9);spr('forceps',lerp(1300,700,k),lerp(500,780,k)-f*500,420,{ay:.5,rot:-.6-f*.6});if(t>m+.05){spr('tooth',700-40+f*120,780-f*560+f*f*200,220,{ay:.5,rot:f*6,sh:8});for(let i=0;i<6;i++)mark([[620,800],[620+Math.cos(i)*200*f,800+Math.sin(i)*200*f]],1,9,C.yel)}
    const b=pop(t,m,.2);if(b>0)strip('¡Y MUELAS!',540,1660,140,C.yel,C.ink,9,{rot:.04,s:b,j:10})}})},'side');
// S8 but almost perfect
shot(st(8)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.05],[540,900,1.15]));L(.25,()=>bg(C.green,{dots:.3}));const p=w(8,'perfectas')-.05;
  L(.8,()=>{card(540,860,1.9,jit(2,t,.015),6);spr('magnifier',540+Math.sin(t*3)*120,900+Math.cos(t*2)*60,760,{ay:.5,rot:-.5})});
  L(1.05,()=>{shake(t,p+.1,22);stamp('CASI PERFECTAS',540,1250,120,C.red,p,t,-.1)})});
// S9 why: people spend more on cards than on their health (scale)
shot(st(9)-.08,(t,u,lt)=>{const ga=w(9,'gasta')-.1,sa=w(9,'salud')-.1;const tilt=-.28*ease(seg(t,ga,sa+.3));setCam(cam(u,[540,960,1.0],[540,960,1.04]));L(.25,()=>bg(C.paper,{dots:.4,rays:'rgba(240,58,34,.15)',ra:Q(t,12)*.05,ry:900}));
  L(.5,()=>big('¿POR QUÉ?',260,700,C.red,t,st(9)-.05,{size:200}));
  L(1,()=>{scale(540,800,tilt,t);const[lx,ly]=pan(540,800,tilt,-1),[rx,ry]=pan(540,800,tilt,1);
    for(let i=0;i<6;i++){const k=pop(t,ga+i*.06,.2);if(k>0)card(lx+(i%3-1)*60,ly-70-Math.floor(i/3)*60,.45*k,(R(i)-.5)*.5,i)}
    if(t>sa-.2)toothHead(rx,ry-70,130,'shock',t,{seed:3});
    const a=pop(t,ga+.1);if(a>0)strip('CARTAS',lx,ly+90,70,C.ink,'#fff',4,{s:a});const b=pop(t,sa);if(b>0)strip('SALUD',rx,ry+90,70,C.red,'#fff',5,{s:b})})},'up');
// S10 quiet beat: "but the best is coming"
shot(st(10)-.15,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.4],x=>x));L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>{g.save();const gr=g.createRadialGradient(540,900,100,540,900,900);gr.addColorStop(0,'rgba(255,225,0,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3);g.restore();toothHead(540,900,560,'flat',t,{seed:2})})});
// S11 patients already paid part with cards
shot(st(11)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.12]));L(.25,()=>bg(C.red,{dots:.5}));const pa=w(11,'pagaron')-.1;
  L(.7,()=>{const O=['office1','patient','office3'];for(let i=0;i<3;i++)guy(O[i],[180,540,900][i],1950,700,'card',t,{seed:i+6,s:pop(t,w(11,'pacientes')-.15+i*.07,.25)})});
  L(1,()=>{if(t>pa-.2)receipt(540,620,t,pa)})});
// S12 not everyone believes it
shot(st(12)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,960,1.1]));L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.09)',ra:Q(t,12)*.05,ry:1100,dots:.4}));const nu=w(12,'prefiere')-.1;
  L(.8,()=>{guy('office2',300,1900,900,'piggy',t,{seed:3,hs:.3,rot:-.03});guy('office3',780,1900,900,'piggy',t,{seed:4,hs:.3,flip:true})});
  L(1,()=>{for(let i=0;i<4;i++){const k=pop(t,w(12,'creen')-.1+i*.08,.2);if(k>0)qmark([180,420,680,900][i],[380,300,330,400][i]+Math.sin(t*4+i)*12,k*.9,(R(i)-.5)*.5,[C.yel,'#fff',C.pink,C.yel][i])}});
  L(1.1,()=>{const k=pop(t,nu,.22);if(k>0)strip('NO, GRACIAS',540,700,150,C.paper,C.ink,11,{rot:-.05,s:k,j:10})})},'side');
// S13 caveat: only the dentist says so + sources
shot(st(13)-.08,(t,u,lt)=>{setCam(cam(u,[540,900,1.0],[540,900,1.08]));L(.3,()=>bg('#2A2932',{dots:.5}));const so=w(13,'solo')-.1;
  L(.9,()=>guy('dentist',250,1960,680,'tooth',t,{seed:8,face:'flat'}));
  L(1,()=>{at(650,640,.03,pop(t,st(13)-.05,.3),()=>{piece(0,0,700,560,'#fff',61,{j:5,sh:18});T('OJO',0,-150,120,C.red);T('Por ahora, todo',0,-30,64,C.ink,{f:'Playf',w:700});T('lo cuenta él',0,50,64,C.ink,{f:'Playf',w:700});const k=ease(seg(t,so,so+.4));g.fillStyle=C.yel;g.globalCompositeOperation='multiply';g.fillRect(-200,-10,400*k,80);g.globalCompositeOperation='source-over'})});
  L(1.1,()=>T('Fuentes: LevelUP · cleveland.com/NY Post · UPI',540,975,34,'#E8E6DE',{f:'Mono',w:700}))},'up');
// S14 vote
shot(st(14)-.1,(t,u,lt)=>{const o=w(14,'aguantas')-.15;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.ink,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg(C.yel,{rays:'rgba(240,58,34,.5)',ry:520,ra:Q(t,12)*.1,dots:0});g.restore()});
  L(1,()=>{card(540,560,1.5+Math.sin(t*4)*.03,-.06,1);for(let i=0;i<5;i++){const a=t*2+i*1.25;at(540+Math.cos(a)*330,560+Math.sin(a)*330,a,1,()=>T('✦',0,20,60,C.red))}});
  if(t>o-.1)L(1,()=>{const k=out(seg(Q(t,15),o-.1,o+.15));g.save();g.beginPath();const y=lerp(2000,960,k);g.moveTo(-100,y+30);for(let i=0;i<=20;i++)g.lineTo(i*60-60,y+(R(i)-.5)*40);g.lineTo(1200,2200);g.lineTo(-100,2200);g.closePath();g.fillStyle='#fff';g.save();g.translate(0,-16);g.fill();g.restore();g.clip();bg(C.red,{rays:'rgba(0,0,0,.12)',ry:1500,ra:-Q(t,12)*.1,dots:.3});toothHead(540,1460,420,'pain',t,{rot:jit(2,t,.05,12)});for(let i=0;i<3;i++)bolt([300,780,700][i],[1300,1250,1650][i],1,(R(i)-.5),C.yel);g.restore()});
  L(1.05,()=>{const a=pop(t,w(14,'darías')-.2,.2),b=pop(t,o,.2);if(a>0)strip('¿LA DARÍAS?',540,200,150,'#fff',C.ink,2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O AGUANTAS EL DOLOR?',540,1050,110,C.yel,C.ink,7,{rot:.02,s:b,j:9})})},'cut');

// "Salvó a un puma atrapado... haciendo pipí" — Cowboy State Daily (28 dic) · KIFI Local News 8 (30 dic) · Fox News (1 ene 2027)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,NECK,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const LAST=P.length-1;const END=en(LAST)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const NIGHT='#0B1238',SNOW='#EEF3F8',PINE='#1E6B4A',PEE='#FFD21F';
Object.assign(NECK,{hunter:.5,buddy:.5});
// ---------- captions ----------
const KEY=/puma|pipí|atrapado|broma|idaho|unidos|trampas|linces|coyotes|joven|soltarlo|herramientas|congelado|amigo|plan|hielo|corriendo|heridas|peor|cámaras|otro|según|tres|kilómetros|carro|cinco|minutos|noche|guardas|fauna|correr/i;
const CH=[];P.forEach((_,i)=>{if([1,7,9,12,LAST].includes(i))return;let c=null;byP[i].forEach(q=>{const d=q.w;if(!c||(c.s+' '+d).length>17||/[.,…:?]$/.test(c.s)){c={s:d,a:q.s,p:i};CH.push(c)}else c.s+=' '+d})});
CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={8:820};
function caps(t){const c=CH.find(c=>t>=c.a-.03&&t<c.b-.03);if(!c)return;const s=c.s.replace(/[.,…:]+$/,'').toUpperCase(),i=CH.indexOf(c),z=lerp(1.16,1,out(seg(t,c.a-.03,c.a+.1)));
  const cw=byP[c.p].filter(q=>q.s>=c.a-.01&&q.s<c.b-.01);const cur=cw.filter(q=>q.s<=t+.02).pop();const hw=cur?cur.w.replace(/[.,…:¿?]+/g,'').toUpperCase():'';
  const sz=Math.min(96,fit(s,860));const y=CY[c.p]??1500;const rot=(R(i)-.5)*.045;
  strip(s,W/2,y,sz,'#fff',C.ink,i*3+1,{rot,s:z,j:7});
  if(hw){const words=s.split(' ');let x=-tw(s,sz)/2;const sp=tw(' ',sz);at(W/2,y,rot,z,()=>{for(const q of words){const ww=tw(q,sz);if(q.replace(/[¿?]+/g,'')===hw){g.fillStyle=KEY.test(q)?C.yel:'#FFD9E4';g.fillRect(x-6,-sz*.5,ww+12,sz*1.0);T(q,x+ww/2,sz*.36,sz,C.ink)}x+=ww+sp}})}}
setEnd(END,caps);
// ---------- helpers ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
// person whose head is an object (channel signature): x = feet centre, y = floor
function guy(b,x,y,h,t,o={}){const i=IM[b];if(!i)return;const ww=i.width*h/i.height,nx=((NECK[b]??.5)-.5)*ww*(o.flip?-1:1);
  at(x,y,(o.rot||0)+jit((o.seed||0)+1,t,.006),o.s??1,()=>{const bob=(o.walk?Math.abs(Math.sin(Q(t,12)*7)):Math.sin(t*5+(o.seed||0)))*h*.01;spr(b,0,-bob,h,{flip:o.flip,sh:o.sh});
    spr(o.head||'lantern',nx,-h*.95-bob,h*(o.hs||.27),{rot:(o.hr||0)+jit((o.seed||0)+5,t,.03),sh:8,flip:o.hflip})})}
// paper-cut foothold trap (vector; the generated photo was wrong). x,y centre; h = width scale (300 = base)
function trapV(x,y,h,o={}){const k=h/300;at(x,y,o.rot||0,k*(o.s??1),()=>{
  for(const[d,c]of[[10,'rgba(0,0,0,.32)'],[0,'#fff']]){g.fillStyle=c;g.beginPath();g.ellipse(d,d+10,200,74,0,0,7);g.fill();g.fillRect(-236+d,-14+d,472,48)}
  g.strokeStyle='#5E5F66';g.lineWidth=16;g.beginPath();g.ellipse(0,10,170,58,0,0,7);g.stroke();g.strokeStyle='#8D8E96';g.lineWidth=7;g.beginPath();g.ellipse(0,4,170,58,0,0,7);g.stroke();
  g.fillStyle='#4A4B52';g.beginPath();g.ellipse(0,10,52,22,0,0,7);g.fill();
  for(const d of[-1,1]){const fr=o.ice&&d>0;g.fillStyle=fr?'#BFE6FF':'#5E5F66';g.beginPath();g.roundRect(d>0?170:-236,-12,66,44,10);g.fill();if(fr){g.fillStyle='rgba(255,255,255,.85)';g.fillRect(180,-6,46,12)}}
  g.strokeStyle='#8D8E96';g.lineWidth=8;g.beginPath();g.moveTo(0,60);for(let i=1;i<6;i++)g.lineTo(i%2?14:-14,60+i*22);g.stroke()})}
const puma=(x,y,h,t,o={})=>spr('puma',x,y,h,{flip:o.flip,rot:(o.rot||0)+jit(o.seed||3,t,.01),s:o.s,sh:o.sh});
function snow(t,n=40,a=.8){g.fillStyle='rgba(255,255,255,'+a+')';for(let i=0;i<n;i++){const y=((R(i)*2100+Q(t,12)*(120+R(i+9)*120))%2100)-90,x=R(i+3)*W+Math.sin(Q(t,12)*2+i)*20;g.beginPath();g.arc(x,y,4+R(i+5)*8,0,7);g.fill()}}
function ground(y,col=SNOW){g.fillStyle=col;g.beginPath();g.moveTo(-W,y);for(let i=0;i<=24;i++)g.lineTo(i*50-60,y+(R(i+2)-.5)*26);g.lineTo(W*2,y);g.lineTo(W*2,H*2);g.lineTo(-W,H*2);g.closePath();g.fill()}
function moon(x,y,r){g.fillStyle='#FFF4C2';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='rgba(0,0,0,.08)';g.beginPath();g.arc(x-r*.3,y-r*.2,r*.2,0,7);g.arc(x+r*.25,y+r*.3,r*.13,0,7);g.fill()}
// stylised pee stream: dotted yellow arc from a to b, u 0..1 revealed
function stream(x0,y0,x1,y1,u,t){const n=16;for(let i=0;i<n*u;i++){const f=i/n,x=lerp(x0,x1,f),y=lerp(y0,y1,f)-Math.sin(f*Math.PI)*120+(Q(t,12)*60%1)*0;g.fillStyle=PEE;g.beginPath();g.ellipse(x,y,24,17,.4,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke()}}
function steam(x,y,t,n=5){for(let i=0;i<n;i++){const p=(Q(t,12)*.9+i/n)%1;g.fillStyle='rgba(255,255,255,'+(.7*(1-p))+')';g.beginPath();g.arc(x+Math.sin(p*6+i)*30+(i-n/2)*30,y-p*260,26+p*40,0,7);g.fill()}}
function prints(x0,y0,x1,y1,n,k,col='rgba(60,70,90,.55)'){for(let i=0;i<n*k;i++){const f=i/n,x=lerp(x0,x1,f),y=lerp(y0,y1,f)+(i%2?14:-14);g.fillStyle=col;g.beginPath();g.ellipse(x,y,14,10,0,0,7);g.fill();for(let j=0;j<4;j++){g.beginPath();g.arc(x-12+j*8,y-14,4,0,7);g.fill()}}}
function eyes(x,y,s,t,seed=0){const bl=((t*.5+seed*.37)%1)<.06;if(bl)return;g.fillStyle='#E9FF5A';for(const d of[-1,1]){g.beginPath();g.ellipse(x+d*24*s,y,11*s,7*s,0,0,7);g.fill()}}
function clock(x,y,r,k,t){at(x,y,0,1,()=>{piece(0,0,r*2.3,r*2.3,C.paper,31,{j:6,sh:12});g.fillStyle='#fff';g.beginPath();g.arc(0,0,r,0,7);g.fill();g.lineWidth=14;g.strokeStyle=C.ink;g.stroke();g.fillStyle=C.red;g.beginPath();g.moveTo(0,0);g.arc(0,0,r*.86,-Math.PI/2,-Math.PI/2+k*Math.PI*2/12);g.closePath();g.fill();g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.lineTo(0,-r*.7);g.stroke();const a=-Math.PI/2+k*Math.PI*2/12;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.8);g.stroke()})}
// night-vision trail-cam frame
function nv(t,fn){g.save();g.fillStyle='#0C1A0C';g.fillRect(-W,-H,W*3,H*3);fn();g.globalCompositeOperation='multiply';g.fillStyle='#7BFF8A';g.fillRect(-W,-H,W*3,H*3);g.globalCompositeOperation='source-over';
  g.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<H;y+=8)g.fillRect(0,y,W,3);for(let i=0;i<260;i++){g.fillStyle='rgba(255,255,255,'+(R(i+Math.floor(t*12)*7)*.25)+')';g.fillRect(R(i*3+Math.floor(t*12))*W,R(i*5+Math.floor(t*12)*3)*H,3,3)}g.restore()}
// ---------- S0: a man saved a trapped puma... peeing ----------
shot(0,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,1000,1.1]));const pi=w(0,'pipí')-.08;
  L(.2,()=>{bg(C.blue,{rays:'rgba(255,255,255,.10)',ra:Q(t,12)*.1,ry:1100,dots:.3});snow(t,30,.6)});L(.35,()=>ground(1500));
  L(.55,()=>{big('SALVÓ A UN PUMA',230,920,C.yel,t+1,0,{size:220});big('ATRAPADO…',420,700,'#fff',t+1,0,{size:190})});
  L(.9,()=>{trapV(780,1640,300,{ay:.5,sh:8});puma(800,1560,480,t,{flip:false,seed:2})});
  L(1,()=>guy('hunter',230,1960,880,t,{seed:1,rot:.03}));
  L(1.1,()=>{const k=pop(t,pi,.25);if(k>0){at(540,1740,-.05,k,()=>strip('…HACIENDO PIPÍ',0,0,112,PEE,C.ink,3,{j:10}))};shake(t,pi,20)})});
// S1 "Sí. Pipí."
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,920,1.0],[540,900,1.14]));shake(t,st(1)-.05,22);
  L(.2,()=>bg(PEE,{rays:'rgba(240,58,34,.85)',ra:.1+Q(t,12)*.2,ry:900,n:16,dots:.18}));
  L(.8,()=>{for(let i=0;i<9;i++){const p=(lt*.9+R(i))%1;at(120+R(i+3)*840,300+p*1200,0,1+R(i),()=>{g.fillStyle='#fff';g.beginPath();g.moveTo(0,-40);g.bezierCurveTo(28,0,28,30,0,30);g.bezierCurveTo(-28,30,-28,0,0,-40);g.fill();g.fillStyle=PEE;g.beginPath();g.moveTo(0,-28);g.bezierCurveTo(18,0,18,20,0,20);g.bezierCurveTo(-18,20,-18,0,0,-28);g.fill()})}});
  L(1,()=>spr('pumasit',540,1700,1000,{rot:jit(2,t,.02)}));
  L(1.1,()=>{const a=pop(t,st(1)-.05);if(a>0)strip('SÍ.',540,330,200,C.ink,'#fff',5,{rot:-.05,s:a,j:12});const b=pop(t,w(1,'pipí')-.08);if(b>0)strip('PIPÍ.',540,1500,260,C.ink,PEE,7,{rot:.04,s:b,j:12})})});
// S2 newspaper + NO ES BROMA
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.12,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));
  L(1,()=>at(540+(1-k)*300,860+(1-k)*1500,-.03+(1-k)*.8,1,()=>{piece(0,0,930,1180,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-490,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-466,840,5);T('28 DIC 2026 – 1 ENE 2027',-416,-428,25,C.ink,{f:'Playf',w:700,al:'left'});T('IDAHO, EE.UU.',416,-428,25,C.ink,{f:'Playf',w:700,al:'right'});
    const ln=['Libera a un puma','de una trampa','congelada… con','su propia orina'];ln.forEach((s,i)=>{const y=-305+i*108,ww=tw(s,88,{f:'Playf'}),h=seg(t,st(2)+.6+i*.2,st(2)+.85+i*.2);g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*ease(h),100);T(s,-416,y,88,C.ink,{f:'Playf',al:'left'})});
    g.save();g.beginPath();g.rect(-420,150,840,400);g.clip();g.fillStyle='#BDBAB0';g.fillRect(-420,150,840,400);spr('pine',-290,540,380,{sh:5});puma(120,530,250,t,{sh:5});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(-420,150,840,400)}));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1190,150,C.red,ts,t,-.13);const c=pop(t,w(2,'idaho')-.1);if(c>0)strip('IDAHO, ESTADOS UNIDOS',540,150,90,C.yel,C.ink,7,{rot:.05,s:c})})},'up');
// S3 checking traps for lynx and coyotes... a young puma fell in
shot(st(3)-.1,(t,u,lt)=>{const ca=w(3,'cayó')-.1;setCam(cam(u,[540,1000,1.06],[600,1100,1.12]));shake(t,ca+.15,26);
  L(.2,()=>{bg('#9CC7E8',{dots:.3});snow(t,25,.7)});L(.35,()=>{spr('pine',150,1500,900,{sh:0});spr('pine',960,1450,760,{sh:0});ground(1450)});
  L(.8,()=>{guy('hunter',250,1900,820,t,{seed:3,walk:1});trapV(700,1620,300,{ay:.5,sh:8})});
  L(1,()=>{const a=pop(t,w(3,'linces')-.1),b=pop(t,w(3,'coyotes')-.1);if(a>0)strip('¿LINCE?',360,380,110,'#fff',C.ink,4,{rot:-.05,s:a});if(b>0)strip('¿COYOTE?',740,520,110,'#fff',C.ink,5,{rot:.04,s:b});
    if(t>ca){const k=out(seg(Q(t,15),ca,ca+.3));puma(720,lerp(900,1560,k),540,t,{seed:4});if(k>=1)strip('¡PUMA!',720,1050,150,C.red,'#fff',6,{rot:-.06,s:pop(t,ca+.3,.2),j:10})}})},'side');
// S4 had to free it, no tools
shot(st(4)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,920,1.1]));const he=w(4,'herramientas')-.1;shake(t,he+.1,22);L(.25,()=>bg(C.red,{dots:.45,rays:'rgba(0,0,0,.08)',ra:Q(t,12)*.1}));
  L(.8,()=>{spr('toolbox',720,900,420,{ay:.5,rot:.08+jit(2,t,.02),s:pop(t,w(4,'pero')-.1)});if(t>he){const k=seg(t,he,he+.35);mark([[480,640],[960,1160]],k,34,C.ink);mark([[960,640],[480,1160]],seg(t,he+.15,he+.5),34,C.ink)}});
  L(1,()=>guy('hunter',280,1960,900,t,{seed:5,rot:-.02}));
  L(1.1,()=>{const a=pop(t,st(4));if(a>0&&t<he)strip('TENÍA QUE SOLTARLO',540,300,110,C.yel,C.ink,8,{rot:-.04,s:a});const b=pop(t,he,.25);if(b>0)strip('SIN HERRAMIENTAS',540,300,120,'#fff',C.ink,9,{rot:.04,s:b})})},'up');
// S5 one side opened, the other frozen
shot(st(5)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,980,1.1]));const ab=w(5,'abrió')-.1,co=w(5,'congelado')-.1;
  L(.2,()=>bg('#7FD3FF',{rays:'rgba(255,255,255,.35)',ra:Q(t,12)*.1,ry:900,dots:.25}));
  L(.7,()=>guy('hunter',880,2060,760,t,{seed:12,flip:true}));L(.8,()=>{trapV(540,1200,640,{rot:jit(3,t,.01),ice:t>co});if(t>co){spr('ice',700,1250,340,{ay:.5,rot:.1,s:pop(t,co,.25)})}});
  L(1,()=>{const a=pop(t,ab,.22);if(a>0)at(330,760,-.06,a,()=>{piece(0,0,360,200,C.green,12,{j:8,fn:()=>T('ABRIÓ ✓',0,40,96,C.ink)})});const b=pop(t,co,.22);if(b>0){at(690,920,.05,b,()=>{piece(0,0,440,200,C.blue,13,{j:8,fn:()=>T('CONGELADO',0,40,96,'#fff')})});shake(t,co,20)}})});
// S6 his friend asked: do you need to pee?
shot(st(6)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,960,1.08]));L(.25,()=>bg(C.pink,{dots:.35,rays:'rgba(255,255,255,.2)',ra:Q(t,12)*.06,ry:900}));const pr=w(6,'tienes')-.15;
  L(.9,()=>{guy('hunter',280,1960,860,t,{seed:6});guy('buddy',800,1960,880,t,{seed:7,head:'trailcam',hs:.24,flip:true})});
  L(1,()=>{const k=pop(t,pr,.3);if(k>0)at(600,560,.03,k,()=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(-380+10,-190+12,760,380,40);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-380,-190,760,380,40);g.fill();g.beginPath();g.moveTo(180,170);g.lineTo(260,300);g.lineTo(80,180);g.fill();T('¿Tienes ganas',0,-30,96,C.ink,{f:'Marker'});T('de hacer pipí?',0,80,96,C.red,{f:'Marker'})})})},'side');
// S7 Plan B activated
shot(st(7)-.1,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,940,1.15]));shake(t,st(7)-.05,30);L(.2,()=>bg(C.ink,{rays:'rgba(255,210,31,.35)',ra:Q(t,12)*.3,ry:960,n:20,dots:0}));
  L(1,()=>{const a=pop(t,st(7)-.05,.22);if(a>0)at(540,860,-.05,a,()=>{piece(0,0,760,520,PEE,17,{j:12,sh:18,fn:()=>{T('PLAN',0,-20,220,C.ink);T('B',0,200,250,C.red)}})});const b=pop(t,w(7,'activado')-.1,.2);if(b>0)stamp('ACTIVADO',540,1380,150,C.red,w(7,'activado')-.1,t,-.08)})});
// S8 the warmth melted the ice... puma ran off unhurt
shot(st(8)-.08,(t,u,lt)=>{const me=w(8,'derritió')-.1,ru=w(8,'corriendo')-.2;setCam(cam(u,[540,1000,1.0],[540,980,1.06]));shake(t,ru,22);
  L(.2,()=>{bg(C.green,{rays:'rgba(255,255,255,.3)',ra:Q(t,12)*.1,ry:900,dots:.3})});L(.35,()=>ground(1560,'#fff'));
  L(.8,()=>{trapV(620,1640,320,{ay:.5,sh:8});const ik=1-seg(t,me,me+.9);if(ik>0)spr('ice',700,1660,240*ik+.001,{ay:1});if(t>me&&t<ru+.4)steam(680,1500,t);
    if(t<ru)puma(620,1590,480,t,{seed:6,rot:-.02});else{const k=inn(seg(Q(t,12),ru,ru+.8));puma(lerp(620,1700,k),1590-Math.abs(Math.sin(k*12))*60,480,t,{seed:6,flip:true})}});
  L(1,()=>{guy('hunter',170,1960,780,t,{seed:8,flip:true});const s=seg(t,st(8)+.1,me+.3);if(t<me+.6){stream(300,1420,600,1610,s,t);at(300,1400,-.08,1,()=>strip('CENSURADO',0,0,60,C.ink,'#fff',22,{j:4}))}});
  L(1.1,()=>{const k=pop(t,w(8,'heridas')-.15,.22);if(k>0)strip('SIN HERIDAS ✓',540,340,130,C.ink,C.green,11,{rot:-.04,s:k,j:10})})},'up');
// S9 quiet, dark turn: "but the worst is missing"
shot(st(9)-.15,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,880,1.35],x=>x));L(.3,()=>{g.fillStyle='#05060C';g.fillRect(-W,-H,W*3,H*3);snow(t,20,.25)});
  L(.6,()=>{spr('pine',200,1700,1200,{sh:0});spr('pine',880,1650,1000,{sh:0,flip:true});g.fillStyle='rgba(5,6,12,.78)';g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>{eyes(540,1050,2.2,t,1);const k=pop(t,w(9,'peor')-.1,.3);if(k>0)strip('LO PEOR…',540,1400,130,C.red,'#fff',4,{rot:-.03,s:k})})},'cut');
// S10 trail cams recorded another puma next to the trapped one
shot(st(10)-.08,(t,u,lt)=>{const ot=w(10,'otro')-.1;setCam(cam(u,[540,960,1.0],[540,1000,1.12]));
  L(1,()=>nv(t,()=>{ground(1500,'#3A4A3A');spr('pine',150,1500,800,{sh:0});trapV(360,1560,240,{ay:.5,sh:0});puma(360,1500,380,t,{seed:7,sh:0});if(t>ot)puma(720,1500,380,t,{seed:8,sh:0,flip:true,s:Math.max(.001,pop(t,ot,.3))})}));
  L(1.05,()=>{g.fillStyle=C.red;if(Math.floor(t*2)%2){g.beginPath();g.arc(150,282,20,0,7);g.fill()}T('REC',190,300,56,'#fff',{f:'Mono',w:800,al:'left'});T('CÁMARA 2 · NOCHE',900,300,40,'#E9FFE9',{f:'Mono',w:700,al:'right'});
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=6;for(const[x,y,a,b]of[[60,60,1,1],[1020,60,-1,1],[60,1860,1,-1],[1020,1860,-1,-1]]){g.beginPath();g.moveTo(x,y+b*80);g.lineTo(x,y);g.lineTo(x+a*80,y);g.stroke()}
    if(t>ot){mark(ring(720,1340,240,210),seg(t,ot+.1,ot+.6),12,C.red);const k=pop(t,ot+.2,.25);if(k>0)strip('¡OTRO PUMA!',620,560,130,C.yel,C.ink,6,{rot:-.05,s:k,j:10})}})},'cut');
// S11 according to him, it followed them 3 km to the truck
shot(st(11)-.08,(t,u,lt)=>{const se=w(11,'según')-.1,km=w(11,'tres')-.1,ca=w(11,'carro')-.1;setCam(cam(u,[540,960,1.0],[620,960,1.08]));
  L(.2,()=>{bg(NIGHT,{dots:.25});moon(850,330,90);snow(t,25,.5)});L(.4,()=>ground(1500,'#C9D4E6'));
  L(.8,()=>{const k=seg(t,st(11),en(11)+.3);spr('truck',900,1560,330,{sh:10,s:pop(t,ca,.25)||.001});prints(40,1620,lerp(120,650,k),1620,12,k);
    guy('hunter',lerp(360,720,k),1560,520,t,{seed:9,walk:1,hflip:true});guy('buddy',lerp(230,600,k),1590,540,t,{seed:10,walk:1,head:'trailcam',hs:.24});puma(lerp(-300,220,k),1640,300,t,{seed:9})});
  L(1.1,()=>{const a=pop(t,se,.22);if(a>0)strip('SEGÚN ÉL',460,380,110,'#fff',C.ink,4,{rot:-.05,s:a});const b=pop(t,km,.25);if(b>0)at(620,560,.04,b,()=>piece(0,0,560,230,C.yel,14,{j:10,sh:12,fn:()=>{T('3 KM',0,35,160,C.ink);T('(2 MILLAS)',0,95,44,C.ink,{f:'Mono',w:800})}}))})},'side');
// S12 five minutes behind. At night.
shot(st(12)-.08,(t,u,lt)=>{const no=w(12,'noche')-.1;setCam(cam(u,[540,960,1.0],[540,1000,1.16],x=>x));
  L(.2,()=>{bg('#12172E',{dots:.2});snow(t,20,.35)});
  L(.6,()=>{clock(540,620,200,ease(seg(t,st(12),w(12,'detrás')+.2)),t);const k=pop(t,w(12,'minutos')-.15);if(k>0)strip('5 MIN DETRÁS',540,960,120,C.red,'#fff',5,{rot:-.04,s:k})});
  L(1,()=>{if(t>no){g.fillStyle='rgba(0,0,0,'+.7*seg(t,no,no+.3)+')';g.fillRect(-W,-H,W*3,H*3);eyes(300,1250,1.6,t,2);eyes(780,1350,1.3,t,5);eyes(560,1120,1,t,8)}const d=pop(t,no,.25);if(d>0)strip('DE NOCHE',540,1300,140,'#fff',C.ink,7,{rot:.03,s:d})})},'cut');
// S13 he says it himself: not how you release a puma; call wildlife officers + sources
shot(st(13)-.08,(t,u,lt)=>{setCam(cam(u,[540,900,1.0],[540,900,1.08]));L(.3,()=>bg('#2A2932',{dots:.5}));const as=w(13,'así')-.1,gu=w(13,'guardas')-.15;
  L(.9,()=>{spr('hat',800,1760,300,{ay:1,rot:.1+jit(2,t,.02),s:pop(t,gu,.3)||.001})});
  L(1,()=>{at(540,640,.02,pop(t,st(13)-.05,.3),()=>{piece(0,0,860,640,'#fff',61,{j:5,sh:18});T('OJO',0,-200,120,C.red);T('“Así no se suelta',0,-80,70,C.ink,{f:'Playf',w:700});T('un puma”, dice él.',0,10,70,C.ink,{f:'Playf',w:700});T('Lo correcto: llamar a',0,120,56,C.ink,{f:'Playf',w:700});T('los guardas de fauna.',0,195,56,C.ink,{f:'Playf',w:700});
    g.globalCompositeOperation='multiply';g.fillStyle=C.yel;g.fillRect(-300,-140,600*ease(seg(t,as,as+.5)),170);g.fillRect(-330,80,660*ease(seg(t,gu-.3,gu+.4)),140);g.globalCompositeOperation='source-over'})});
  L(1.1,()=>{T('Fuentes: Cowboy State Daily · KIFI · Fox News',540,1030,34,'#E8E6DE',{f:'Mono',w:700})})},'side');
// S14 vote: the pee... or run?
shot(st(14)-.1,(t,u,lt)=>{const o=w(14,'correr')-.35;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.ink,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg(PEE,{rays:'rgba(240,58,34,.5)',ry:520,ra:Q(t,12)*.1,dots:0});g.restore()});
  L(1,()=>{trapV(540,700,520,{ay:.5,rot:jit(3,t,.02)});spr('ice',560,760,220,{ay:.5,rot:.1});steam(540,640,t,4)});
  if(t>o-.1)L(1,()=>{const k=out(seg(Q(t,15),o-.1,o+.15));g.save();g.beginPath();const y=lerp(2000,960,k);g.moveTo(-100,y+30);for(let i=0;i<=20;i++)g.lineTo(i*60-60,y+(R(i)-.5)*40);g.lineTo(1200,2200);g.lineTo(-100,2200);g.closePath();g.fillStyle='#fff';g.save();g.translate(0,-16);g.fill();g.restore();g.clip();bg(C.blue,{rays:'rgba(255,255,255,.12)',ry:1500,ra:-Q(t,12)*.1,dots:.3});
    const r=seg(t,o,END);guy('hunter',lerp(700,1300,r),1920,620,t,{seed:11,walk:1,flip:true});puma(lerp(-100,500,r),1880,380,t,{seed:12,flip:true});g.restore()});
  L(1.05,()=>{const a=pop(t,w(14,'pipí')-.3,.2),b=pop(t,o,.2);if(a>0)strip('¿LA PIPÍ?',540,200,150,'#fff',C.ink,2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O CORRER?',540,1050,150,C.yel,C.ink,7,{rot:.02,s:b,j:9})})},'cut');

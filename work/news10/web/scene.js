// "Se descompuso el aire de la estación espacial en Navidad" — EEI, bomba del circuito B (NASA, Interesting Engineering, Starlust; 21–27 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: NASA · Interesting Engineering · Starlust (21–27 dic 2026)';
// ---------- captions ----------
const DISP={};
const CH=[];P.forEach((_,i)=>{let c=null;byP[i].forEach(q=>{const d=DISP[q.w]??q.w;if(!c){c={ws:[],p:i};CH.push(c)}c.ws.push({d,s:q.s});if(/[.?…:!]$/.test(d)&&!/^…/.test(d))c=null})});
CH.forEach(c=>c.a=c.ws[0].s);CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={};
function caps(t){const c=CH.find(c=>t>=c.a-.05&&t<c.b-.03);if(!c)return;const sz=68;const lines=[[]];let lw=0;
  c.ws.forEach(x=>{const s=x.d.toUpperCase(),ww=tw(s+' ',sz);if(lw+ww>840&&lines[lines.length-1].length){lines.push([]);lw=0}lines[lines.length-1].push({...x,s,ww});lw+=ww});
  const cur=c.ws.filter(x=>x.s<=t+.03).length-1;let k=0;const y0=(CY[c.p]??1700)-(lines.length-1)*44;const zi=lerp(1.08,1,out(seg(t,c.a-.05,c.a+.08)));
  lines.forEach((ln,li)=>{const tot=ln.reduce((a,x)=>a+x.ww,0)-tw(' ',sz);const y=y0+li*88;at(W/2,y,(R(li+c.p)-.5)*.02,zi,()=>{piece(0,-sz*.33,tot+40,sz*1.18,'#fff',c.p*5+li,{j:5,sh:8});let x=-tot/2;
    ln.forEach(q=>{const on=k===cur;const ww=tw(q.s,sz);if(on){g.fillStyle=C.yel;g.fillRect(x-6,-sz*.86,ww+12,sz*1.06)}T(q.s,x,0,sz,on?C.ink:'#2b2b2f',{al:'left'});x+=q.ww;k++})})})}
setEnd(END,caps);
// ---------- helpers ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
const DARK='#0E1030',SPACE='#0B0D24';
function glow(x,y,r,a=.5,col='255,246,200'){const gr=g.createRadialGradient(x,y,r*.3,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function starsBg(t,n=60,col='#fff'){for(let i=0;i<n;i++){const x=R(i)*W,y=R(i+5)*H,tw_=.5+.5*Math.sin(Q(t,12)*3+i);g.fillStyle=col;g.globalAlpha=.4+.6*tw_;g.beginPath();g.arc(x,y,2+R(i+9)*4,0,7);g.fill()}g.globalAlpha=1}
function earth(t,y=2150,r=900){at(540,y,Q(t,12)*.02,1,()=>spr('router',0,r,r*2,{ay:.5,sh:0}));glow(540,y-r+40,300,.0)}
function lights(x0,x1,y,sag,t,n=12){g.strokeStyle='#1d2a1d';g.lineWidth=5;g.beginPath();for(let i=0;i<=40;i++){const f=i/40;g.lineTo(lerp(x0,x1,f),y+Math.sin(f*Math.PI)*sag)}g.stroke();
  const cols=[C.red,C.yel,'#3DDC84','#4DA3FF',C.pink];for(let i=0;i<n;i++){const f=(i+.5)/n,x=lerp(x0,x1,f),yy=y+Math.sin(f*Math.PI)*sag+16;const on=(Math.floor(Q(t,12)*4)+i)%3!==0;
    if(on)glow(x,yy+10,46,.6,'255,240,180');g.fillStyle=cols[i%5];g.beginPath();g.ellipse(x,yy+12,13,20,0,0,7);g.fill();g.fillStyle='#222';g.fillRect(x-8,yy-8,16,10)}}
// astronaut floating (helmet visor = no face), optional santa hat
function astro(n,x,y,h,t,o={}){const fy=Math.sin(t*1.6+(o.seed||0))*18;at(x,y+fy,Math.sin(t*1.1+(o.seed||0))*.06+(o.rot||0),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh??16});if(o.hat)at(o.flip?-h*.03:h*.03,-h*.93,-.25,1,()=>spr('santahat',0,0,h*.16,{sh:4}))})}
function tether(x0,y0,x1,y1,t){g.strokeStyle='#E8E5DA';g.lineWidth=6;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+120+Math.sin(t*2)*30,x1,y1);g.stroke()}
function puff(x,y,t,t0,n=8,col='255,255,255'){if(t<t0)return;const k=t-t0;for(let i=0;i<n;i++){const a=R(i+3)*6.283,d=k*(160+R(i)*200);glow(x+Math.cos(a)*d,y+Math.sin(a)*d*.6,60+k*90,Math.max(0,.6-k*.5),col)}}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('EN EL ESPACIO',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Falla el «aire»','de la estación','espacial'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,86,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,86,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle=SPACE;g.fillRect(10,30,406,420);spr('station',213,330,250,{sh:0});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,22,'#555',{f:'Mono',w:700})}
function hoseV(x,y,h,t){at(x,y-h/2,Math.sin(t*2)*.05,h/640,()=>{const pts=[];for(let i=0;i<=80;i++){const f=i/80,a=f*6.283*1.6;pts.push([Math.cos(a)*(220-f*60)+Math.sin(Q(t,12)*2+f*4)*12,Math.sin(a)*(150-f*40)+f*120-60])}
  const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]))};g.lineCap='round';g.lineJoin='round';
  g.save();g.translate(10,12);path();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=64;g.stroke();g.restore();path();g.strokeStyle='#fff';g.lineWidth=74;g.stroke();path();g.strokeStyle='#1b1b1f';g.lineWidth=58;g.stroke();path();g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=10;g.stroke();
  [[pts[0],pts[1]],[pts[80],pts[79]]].forEach(([p,q])=>{const a=Math.atan2(p[1]-q[1],p[0]-q[0]);at(p[0],p[1],a,1,()=>{g.fillStyle='#fff';g.fillRect(-8,-42,86,84);g.fillStyle='#B9BCC4';g.fillRect(0,-34,70,68);g.fillStyle='#8A8E98';for(let k=0;k<4;k++)g.fillRect(10+k*15,-34,6,68)})})})}
function clock(x,y,r,k,col=C.red){at(x,y,0,1,()=>{g.fillStyle='#fff';g.strokeStyle=C.ink;g.lineWidth=12;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.arc(0,0,r-18,-Math.PI/2,-Math.PI/2+6.283*k);g.closePath();g.fill();
  g.strokeStyle=C.ink;g.lineWidth=14;g.lineCap='round';const a=-Math.PI/2+6.283*k*6;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*r*.7,Math.sin(a)*r*.7);g.stroke();g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(-Math.PI/2+6.283*k)*r*.45,Math.sin(-Math.PI/2+6.283*k)*r*.45);g.stroke()})}
function qhead(x,y,s,t){at(x,y,Math.sin(t*3)*.12,s,()=>{g.fillStyle=C.yel;g.strokeStyle=C.ink;g.lineWidth=8;g.beginPath();g.arc(0,0,95,0,7);g.fill();g.stroke();T('?',0,62,180,C.ink)})}
function bubble(x,y,ww,h,s,col,fg,k,left=true){if(k<=0)return;at(x,y,0,k,()=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(-ww/2+7,-h/2+8,ww,h,26);g.fill();g.fillStyle=col;g.beginPath();g.roundRect(-ww/2,-h/2,ww,h,26);g.fill();const d=left?-1:1;g.beginPath();g.moveTo(d*(ww/2-60),h/2-4);g.lineTo(d*(ww/2-20),h/2+40);g.lineTo(d*(ww/2-110),h/2-4);g.fill();T(s,0,h*.17,h*.5,fg)})}
function check(x,y,s,k){if(k<=0)return;at(x,y,0,s*k,()=>{g.fillStyle='#3DDC84';g.strokeStyle=C.ink;g.lineWidth=10;g.beginPath();g.arc(0,0,110,0,7);g.fill();g.stroke();g.strokeStyle='#fff';g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(-50,0);g.lineTo(-12,40);g.lineTo(55,-42);g.stroke()})}
function cross(x,y,r,k){mark([[x-r,y-r],[x+r,y+r]],seg(k,0,.5),30,C.red);mark([[x+r,y-r],[x-r,y+r]],seg(k,.4,.9),30,C.red)}

// S0 hook: the space station's AC broke... at Christmas
shot(0,(t,u,lt)=>{const ai=w(0,'aire')-.15,na=w(0,'navidad')-.2;setCam(cam(u,[540,960,1.0],[540,1000,1.08]));shake(t,ai+.2,24);
  L(.2,()=>{bg(SPACE,{dots:.15});starsBg(t)});L(.3,()=>earth(t,2300,800));
  L(.6,()=>{big('SE DESCOMPUSO',260,960,C.yel,t,0.05,{size:170});big('EL AIRE',430,960,'#fff',t,ai,{size:190})});
  L(.9,()=>{astro('astro1',300,1450,620,t,{seed:1,rot:-.1});at(720,1080,jit(1,t,.04,12),1,()=>spr('station',0,0,420));const k=pop(t,ai,.3);if(k>0)at(760,1300,.05+jit(2,t,.05,12),k,()=>spr('ac',0,0,300));puff(760,1200,t,ai+.1,8,'200,220,255')});
  L(1,()=>{const k=pop(t,ai+.3,.3);if(k>0)at(960,1400,.1,k,()=>spr('thermo',0,0,460))});
  L(1.15,()=>{const k=pop(t,na);if(k>0){lights(-40,1120,620,70,t,13);strip('¡EN PLENA NAVIDAD!',540,1530,92,C.red,'#fff',3,{rot:-.04,s:k,j:9})}})});
CY[0]=1760;
// S1 and there's no repairman
shot(st(1)-.1,(t,u,lt)=>{const te=w(1,'técnico')-.25;setCam(cam(u,[540,900,1.12],[540,900,1.0],out));shake(t,te+.3,16);
  L(.25,()=>bg(C.yel,{rays:'rgba(0,0,0,.07)',ra:.1+Q(t,12)*.15,ry:900,n:14,dots:.2}));
  L(1,()=>{const k=out(seg(Q(t,12),st(1)-.1,st(1)+.4));at(lerp(1500,540,k),1450,jit(3,t,.02,12),1,()=>{spr('tech',0,0,1050,{sh:16});qhead(0,-1050+80,1,t)});cross(540,950,330,seg(t,te+.15,te+.6))});
  L(1.1,()=>{const k=pop(t,te);if(k>0)strip('NO HAY TÉCNICO',540,300,140,C.ink,'#fff',5,{rot:-.04,s:k,j:10})})});
// S2 newspaper + stamp + where
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,860,1.1,.02]));L(.3,()=>bg(C.red,{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>{at(540+(1-k)*300,860+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.5))});
  const ts=w(2,'broma')-.02,es=w(2,'estación')-.15;shake(t,ts+.1,30);L(1.05,()=>{if(t<es-.05)stamp('NO ES BROMA',540,1130,150,C.red,ts,t,-.13);const a=pop(t,es);if(a>0){strip('ESTACIÓN ESPACIAL',540,1080,104,C.yel,C.ink,9,{rot:-.03,s:a,j:9});strip('INTERNACIONAL',540,1230,90,'#fff',C.ink,10,{rot:.03,s:a})}})},'up');
// S3 Dec 21: a cooling pump shut down
shot(st(3)-.1,(t,u,lt)=>{const ve=w(3,'veintiuno')-.15,ap=w(3,'apagó')-.2,bo=w(3,'bomba')-.2;setCam(cam(u,[540,960,1.0],[560,900,1.12]));shake(t,ap+.15,26);
  L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.10)',ra:Q(t,12)*.06,ry:1000,dots:.4}));
  L(.8,()=>{const a=pop(t,ve);if(a>0)calendar(260,520,a,'DIC','21',{rot:-.06,id:31})});
  L(.9,()=>{const on=t<ap;at(620,1420,on?jit(4,t,.02,12):-.02,1,()=>spr('pump',0,0,620));if(!on){g.fillStyle='rgba(10,10,30,.35)';g.fillRect(-W,-H,W*3,H*3)}if(on)glow(620,1150,300,.35,'120,200,255')});
  L(1.1,()=>{stamp('APAGADA',640,1150,130,C.red,ap,t,-.1);const b=pop(t,bo);if(b>0)strip('BOMBA DE ENFRIAMIENTO',540,860,74,C.yel,C.ink,12,{rot:.03,s:b})})},'side');
CY[3]=1780;CY[2]=1790;
// S4 they had to turn off non-urgent equipment
shot(st(4)-.08,(t,u,lt)=>{const ap=w(4,'apagar')-.2,ur=w(4,'urgentes')-.25;setCam(cam(u,[540,960,1.0],[540,960,1.06]));
  L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.2)',ra:Q(t,12)*.05,ry:900,dots:.3}));
  const items=[['servers',270,1350,700],['crt',760,1000,380],['typew',770,1500,360]];
  L(.9,()=>{items.forEach(([n,x,y,h],i)=>{const off=t>ap+i*.35;at(x,y,jit(i+5,t,.02,12),1,()=>{spr(n,0,0,h,{sh:14})});if(off){g.save();g.globalAlpha=.55;g.fillStyle='#0b0b14';const i_=IM[n];if(i_){const ww=i_.width*h/i_.height;g.fillRect(x-ww/2,y-h,ww,h)}g.restore();T('OFF',x,y-h*.45,90,C.red,{out:10,oc:'#fff'})}})});
  L(1.1,()=>{const a=pop(t,ap);if(a>0)strip('A APAGAR',540,250,150,C.ink,C.yel,13,{rot:-.04,s:a,j:10});const b=pop(t,ur);if(b>0)strip('LO QUE NO ES URGENTE',540,420,90,'#fff',C.ink,14,{rot:.03,s:b,j:10})})},'cut');
// S5 Christmas Eve: two astronauts go out to fix it
shot(st(5)-.08,(t,u,lt)=>{const no=w(5,'nochebuena')-.2,as=w(5,'astronautas')-.25;setCam(cam(u,[540,1000,1.0],[540,960,1.08]));
  L(.2,()=>{bg(DARK,{dots:.2});starsBg(t,70)});L(.3,()=>earth(t,2350,800));
  L(.6,()=>{at(540,640,-.04,1,()=>spr('station',0,0,520));lights(150,930,520,40,t,9)});
  L(.9,()=>{const k=out(seg(Q(t,12),as-.1,as+.9));tether(540,620,lerp(540,290,k),lerp(700,1080,k),t);tether(540,620,lerp(540,790,k),lerp(700,1150,k),t);
    if(k>0){astro('astro1',lerp(540,290,k),lerp(900,1500,k),lerp(200,600,k),t,{seed:2,hat:true});astro('astro2',lerp(540,790,k),lerp(900,1560,k),lerp(200,600,k),t,{seed:3,flip:true,hat:true})}});
  L(1.1,()=>{const a=pop(t,no);if(a>0)strip('NOCHEBUENA',540,230,150,C.red,'#fff',15,{rot:-.04,s:a,j:12});const b=pop(t,as);if(b>0)strip('2 ASTRONAUTAS AFUERA',540,830,80,C.yel,C.ink,16,{rot:.03,s:b})})},'up');
CY[5]=1800;
// S6 six hours outside... and a stuck latch beat them
shot(st(6)-.08,(t,u,lt)=>{const se=w(6,'seis')-.15,at_=w(6,'atorado')-.25,ga=w(6,'ganó')-.2;setCam(cam(u,[540,960,1.0],[560,960,1.14],x=>x));shake(t,ga+.1,26);
  L(.25,()=>bg(C.green,{rays:'rgba(0,0,0,.08)',ra:Q(t,12)*.2,ry:900,n:14,dots:.15}));
  L(.8,()=>{if(t<at_){clock(540,820,280,seg(t,se,at_));const a=pop(t,se);if(a>0)strip('6 HORAS AFUERA',540,1260,120,C.ink,'#fff',17,{rot:-.03,s:a,j:10})}});
  L(.9,()=>{if(t>=at_-.1){const k=pop(t,at_-.1,.3);at(540,900,jit(6,t,.05,12),k,()=>spr('clamp',0,0,620));at(800+Math.sin(Q(t,12)*14)*20,1200,-.6+Math.sin(Q(t,12)*14)*.15,k,()=>spr('wrench',0,0,240));ring&&0}});
  L(1.1,()=>{const a=pop(t,at_);if(a>0)strip('UN SEGURO ATORADO',540,300,110,C.red,'#fff',18,{rot:-.04,s:a,j:10});const b=pop(t,ga);if(b>0)stamp('LES GANÓ',540,1400,150,C.ink,ga,t,-.1)})},'cut');
// S8 quiet: but they didn't give up
shot(st(7)-.15,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.25],x=>x));L(.3,()=>{g.fillStyle='#05060E';g.fillRect(-W,-H,W*3,H*3);starsBg(t,40,'#9aa')});
  L(1,()=>{glow(540,1000,700,.18,'255,225,0');astro('astro1',400,1300,520,t,{seed:5});astro('astro2',700,1320,520,t,{seed:6,flip:true});big('PERO NO SE',420,860,'#fff',t,st(7)-.05,{size:150});big('RINDIERON',600,860,C.yel,t,w(7,'rindieron')-.2,{size:170})})});
// S9 Sunday they went out again. Another six hours
shot(st(8)-.08,(t,u,lt)=>{const do_=w(8,'domingo')-.2,ot=w(8,'otras')-.2;setCam(cam(u,[540,1000,1.0],[540,960,1.08]));
  L(.2,()=>{bg(C.blue,{rays:'rgba(255,255,255,.10)',ra:Q(t,12)*.08,ry:900,dots:.3})});
  L(.6,()=>{const a=pop(t,do_);if(a>0)calendar(270,560,a,'DOM','27',{rot:-.06,id:32});if(t>ot){clock(790,560,190,seg(t,ot,en(8)),C.yel)}});
  L(.9,()=>{const k=out(seg(Q(t,12),st(8),st(8)+1));astro('astro1',lerp(-200,330,k),1500,700,t,{seed:7});astro('astro2',lerp(1300,780,k),1540,700,t,{seed:8,flip:true})});
  L(1.1,()=>{const a=pop(t,st(8));if(a>0)strip('¡OTRA VEZ AFUERA!',540,250,110,C.yel,C.ink,21,{rot:-.04,s:a,j:10});const b=pop(t,ot);if(b>0)strip('OTRAS 6 HORAS',540,840,100,'#fff',C.ink,22,{rot:.03,s:b,j:10})})},'up');
// S10 out with the old pump, in with the new
shot(st(9)-.08,(t,u,lt)=>{const vi=w(9,'vieja')-.25,nu=w(9,'nueva')-.25;setCam(cam(u,[540,960,1.0],[540,960,1.06]));shake(t,nu+.15,20);
  L(.25,()=>{g.fillStyle=C.red;g.fillRect(-W,-H,W+540,H*3);g.fillStyle='#3DDC84';g.fillRect(540,-H,W*2,H*3)});
  L(.9,()=>{const ko=out(seg(Q(t,12),vi,vi+.8));at(lerp(280,120,ko),lerp(1300,1150,ko),-.4*ko,1,()=>spr('pump',0,0,460));const kn=out(seg(Q(t,12),nu-.2,nu+.4));at(lerp(1400,780,kn),1300,0,1,()=>spr('pump',0,0,360));
    if(t>nu+.2)for(let i=0;i<2;i++)at(700+i*200,1000,Q(t,12)*6+i,1,()=>spr('bolt',0,0,140,{sh:4}))});
  L(1.1,()=>{const a=pop(t,vi);if(a>0)strip('FUERA LA VIEJA',300,420,84,C.ink,'#fff',23,{rot:-.05,s:a});const b=pop(t,nu);if(b>0){strip('ENTRA LA NUEVA',780,620,84,C.yel,C.ink,24,{rot:.05,s:b});check(800,820,1,b)}})},'cut');
// S11 but they ran out of time before connecting the hoses
shot(st(10)-.08,(t,u,lt)=>{const ti=w(10,'tiempo')-.2,ma=w(10,'mangueras')-.25;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,ti+.15,18);
  L(.25,()=>bg(DARK,{dots:.4}));
  L(.8,()=>{if(t<ma){clock(540,820,300,Math.min(1,seg(t,st(10)-.1,ti+.2)),C.red)}else{at(540,1300,jit(9,t,.03,12),pop(t,ma-.05,.3),()=>hoseV(0,0,640,t));at(540,800,0,1,()=>spr('pump',0,0,360))}});
  L(1.1,()=>{const a=pop(t,ti);if(a>0)strip('¡SE ACABÓ EL TIEMPO!',540,300,110,C.yel,C.ink,25,{rot:-.04,s:a,j:10});const b=pop(t,ma);if(b>0)strip('FALTAN LAS MANGUERAS',540,450,84,C.red,'#fff',26,{rot:.03,s:b})})},'side');
CY[10]=1800;
// S12 joke: there's always one hose missing
shot(st(11)-.08,(t,u,lt)=>{const si=w(11,'siempre')-.2,fa=w(11,'falta')-.2;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.22)',ra:Q(t,12)*.06,ry:900,dots:.2}));
  L(.9,()=>{at(540,1300,Math.sin(Q(t,12)*3)*.06,1,()=>hoseV(0,0,700,t));at(250,1500,-.2,1,()=>spr('wrench',0,0,180));at(860,1550,.1,1,()=>spr('bolt',0,0,160))});
  L(1.1,()=>{const a=pop(t,st(11));if(a>0)strip('LO DE SIEMPRE',540,250,140,C.ink,C.yel,27,{rot:-.04,s:a,j:10});bubble(540,560,760,170,'¿Y ESTA DÓNDE VA?','#fff',C.ink,pop(t,fa,.25),true)})},'cut');
// S13 a third spacewalk, not before Tuesday
shot(st(12)-.08,(t,u,lt)=>{const te=w(12,'tercera')-.2,ma=w(12,'martes')-.25;setCam(cam(u,[540,1000,1.0],[540,960,1.08]));
  L(.2,()=>{bg(SPACE,{dots:.15});starsBg(t,60)});L(.3,()=>earth(t,2350,800));
  L(.7,()=>{const a=pop(t,ma);if(a>0)calendar(800,1180,a,'MARTES','?',{rot:.06,id:33})});
  L(.9,()=>{astro('astro2',330,1500,640,t,{seed:9})});
  L(1.1,()=>{big('3ª SALIDA',330,960,C.yel,t,te,{size:220});const b=pop(t,ma);if(b>0)strip('NO ANTES DEL MARTES',540,600,96,'#fff',C.ink,28,{rot:-.03,s:b})})},'up');
// S14 NASA says the station is stable — only NASA says it
shot(st(13)-.08,(t,u,lt)=>{const es=w(13,'estable')-.25,so=w(13,'solo')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.06]));
  L(.25,()=>bg(C.paper,{dots:.4}));
  L(.8,()=>{at(540,1400,jit(10,t,.02,12),1,()=>spr('station',0,0,520));at(180,1450,-.08,1,()=>spr('thermo',0,0,420))});
  L(1,()=>{check(820,1000,1,pop(t,es,.3))});
  L(1.1,()=>{const a=pop(t,st(13));if(a>0)strip('LA NASA DICE:',540,260,110,C.ink,'#fff',29,{rot:-.03,s:a});const b=pop(t,es);if(b>0)strip('«ESTABLE»',540,440,150,'#3DDC84',C.ink,30,{rot:.03,s:b,j:10});
    const c=pop(t,so);if(c>0)stamp('SOLO LO DICE LA NASA',540,700,82,C.red,so,t,-.08);T(SRC,540,1910,24,C.ink,{f:'Mono',w:700})})},'side');
CY[13]=1720;
// S15 vote: go out in space at Christmas, or wait for the repairman?
shot(st(14)-.1,(t,u,lt)=>{const sa=w(14,'saldrías')-.3,te=w(14,'técnico')-.35;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.3,()=>{g.fillStyle=C.blue;g.fillRect(-W,-H,W*3,H+950);g.fillStyle=C.red;g.fillRect(-W,950,W*3,H*2)});
  L(.9,()=>{const a=pop(t,st(14)-.05,.3);if(a>0)astro('astro1',300,900,600,t,{seed:10,s:a,hat:true});const b=pop(t,te-.1,.3);if(b>0)at(820,1600,.02,b,()=>{spr('tech',0,0,480);qhead(0,-480+40,.5,t)})});
  L(1.1,()=>{const a=pop(t,sa);if(a>0)strip('¿SALES AL ESPACIO?',640,200,96,C.yel,C.ink,31,{rot:-.03,s:a,j:9});const b=pop(t,te,.2);if(b>0)strip('¿O ESPERAS AL TÉCNICO?',540,1020,92,'#fff',C.ink,32,{rot:.03,s:b,j:9});T(SRC,540,1910,24,'#fff',{f:'Mono',w:700})})},'cut');
CY[14]=1720;

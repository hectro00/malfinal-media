// "Una carta tardó 59 años en llegar" — Toronto (UPI 28 dic 2026; Newser/Toronto Star 28 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: UPI · Newser / Toronto Star (28 dic 2026)';
// ---------- captions ----------
const DISP={};
const CH=[];P.forEach((_,i)=>{let c=null;byP[i].forEach(q=>{const d=DISP[q.w]??q.w;if(!c){c={ws:[],p:i};CH.push(c)}c.ws.push({d,s:q.s});if(/[.?…:!]$/.test(d)&&!/^…/.test(d))c=null})});
CH.forEach(c=>c.a=c.ws[0].s);CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={0:1760};
function caps(t){const c=CH.find(c=>t>=c.a-.05&&t<c.b-.03);if(!c)return;const sz=68;const lines=[[]];let lw=0;
  c.ws.forEach(x=>{const s=x.d.toUpperCase(),ww=tw(s+' ',sz);if(lw+ww>840&&lines[lines.length-1].length){lines.push([]);lw=0}lines[lines.length-1].push({...x,s,ww});lw+=ww});
  const cur=c.ws.filter(x=>x.s<=t+.03).length-1;let k=0;const y0=(CY[c.p]??1700)-(lines.length-1)*44;const zi=lerp(1.08,1,out(seg(t,c.a-.05,c.a+.08)));
  lines.forEach((ln,li)=>{const tot=ln.reduce((a,x)=>a+x.ww,0)-tw(' ',sz);const y=y0+li*88;at(W/2,y,(R(li+c.p)-.5)*.02,zi,()=>{piece(0,-sz*.33,tot+40,sz*1.18,'#fff',c.p*5+li,{j:5,sh:8});let x=-tot/2;
    ln.forEach(q=>{const on=k===cur;const ww=tw(q.s,sz);if(on){g.fillStyle=C.yel;g.fillRect(x-6,-sz*.86,ww+12,sz*1.06)}T(q.s,x,0,sz,on?C.ink:'#2b2b2f',{al:'left'});x+=q.ww;k++})})})}
setEnd(END,caps);
// ---------- helpers ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
const DARK='#15131A';
function glow(x,y,r,a=.5,col='255,246,200'){const gr=g.createRadialGradient(x,y,r*.3,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function full(n,dark=.4){const i=IM[n];if(!i)return;const s=Math.max((W+400)/i.width,(H+400)/i.height);g.drawImage(i,W/2-i.width*s/2,H/2-i.height*s/2,i.width*s,i.height*s);g.fillStyle=`rgba(8,8,16,${dark})`;g.fillRect(-W,-H,W*3,H*3)}
// rainbow postage stamp (vector, generic — no real design)
function pstamp(x,y,s,rot=0){at(x,y,rot,s,()=>{g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-92,-112,196,236);g.fillStyle='#fff';g.fillRect(-100,-120,200,240);
  const cols=[C.red,'#FF8A1F',C.yel,'#3DDC84',C.blue,'#8B3DD6'];cols.forEach((c,i)=>{g.fillStyle=c;g.fillRect(-82,-100+i*28,164,28)});
  g.fillStyle='#fff';g.beginPath();g.arc(0,-14,50,0,7);g.fill();T('1967',0,2,44,C.ink);T('CORREO',0,100,26,C.ink,{f:'Mono',w:700});
  g.fillStyle=C.paper;for(let i=0;i<=8;i++){[[-100+i*25,-120],[-100+i*25,120]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,7,0,7);g.fill()})}for(let i=0;i<=8;i++){[[-100,-120+i*30],[100,-120+i*30]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,7,0,7);g.fill()})}})}
// postmark circle + wavy lines
function postmark(x,y,s,col='rgba(20,20,40,.8)'){at(x,y,-.2,s,()=>{g.strokeStyle=col;g.lineWidth=6;g.beginPath();g.arc(0,0,70,0,7);g.stroke();T('1967',0,16,46,col);for(let j=0;j<4;j++){g.beginPath();for(let i=0;i<=30;i++){g.lineTo(80+i*8,-36+j*24+Math.sin(i*.8)*8)}g.stroke()}})}
// envelope with stamp + address scribbles (centre x,y; height h)
function env(x,y,h,t,o={}){at(x,y,o.rot||0,o.s??1,()=>{const ww=h*1.5;if(o.sh!==0){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(-ww/2+12,-h/2+14,ww,h)}g.fillStyle='#fff';g.fillRect(-ww/2-8,-h/2-8,ww+16,h+16);g.fillStyle='#E6D7B0';g.fillRect(-ww/2,-h/2,ww,h);g.fillStyle='rgba(150,120,60,.18)';for(let k=0;k<6;k++)g.fillRect(-ww/2+R(k)*ww*.8,-h/2+R(k+3)*h*.8,ww*.2,h*.12);g.strokeStyle='rgba(120,95,50,.45)';g.lineWidth=Math.max(2,h/120);g.beginPath();g.moveTo(-ww/2,-h/2);g.lineTo(0,h*.08);g.lineTo(ww/2,-h/2);g.stroke();
  postmark(ww*.08,-h*.2,h/700*.5);pstamp(ww*.34,-h*.2,h/700*.62,.05);g.strokeStyle='rgba(30,30,60,.75)';g.lineWidth=Math.max(2,h/90);g.lineCap='round';
  for(let j=0;j<3;j++){g.beginPath();for(let k=0;k<=24;k++){g.lineTo(-ww*.38+k*ww*(j===2?.012:.016),h*.12+j*h*.11+Math.sin(k*1.9+j)*h*.018)}g.stroke()}})}
// person cut-out with an object for a head
function guy(n,head,x,y,h,t,o={}){const yy=y+(o.walk?Math.abs(Math.sin(Q(t,12)*9))*-14:0);at(x,yy,jit((o.seed||0)+1,t,.008)+(o.rot||0),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});const d=h*(o.hd||.17);
  at(0,-h+d*.42+Math.sin(t*5+(o.seed||0))*4,Math.sin(Q(t,12)*2+(o.seed||0))*.06+(o.hr||0),1,()=>{if(head==='env')env(0,-d*.4,d*.95,t,{sh:4});else spr(head,0,0,d*1.1,{sh:4})})})}
function bubble(x,y,ww,h,s,col,fg,k,left=true,sz=.42){if(k<=0)return;at(x,y,0,k,()=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(-ww/2+7,-h/2+8,ww,h,26);g.fill();g.fillStyle=col;g.beginPath();g.roundRect(-ww/2,-h/2,ww,h,26);g.fill();const d=left?-1:1;g.beginPath();g.moveTo(d*(ww/2-60),h/2-4);g.lineTo(d*(ww/2-20),h/2+40);g.lineTo(d*(ww/2-110),h/2-4);g.fill();T(s,0,h*.15,h*sz,fg)})}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('28 DE DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('CANADÁ',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Carta de 1967','llega a Toronto','59 años tarde'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,86,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,86,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle='#1B1A22';g.fillRect(10,30,406,420);env(213,240,200,t,{sh:0});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,24,'#555',{f:'Mono',w:700})}
function clockSpin(x,y,h,t,sp=8){at(x,y,jit(9,t,.05,12),1,()=>{at(0,0,Math.sin(Q(t,12)*sp)*.12,1,()=>spr('clock',0,0,h,{ay:.5}))})}
function cogs(x,y,r,t,dir=1,col=C.ink){at(x,y,Q(t,12)*dir*1.5,1,()=>{g.fillStyle=col;g.beginPath();for(let i=0;i<24;i++){const a=i/24*6.283,rr=i%2?r:r*1.18;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.fillStyle=C.blue;g.beginPath();g.arc(0,0,r*.35,0,7);g.fill()})}
function signature(x,y,s,u,col='#1a2a6a'){const pts=[];for(let i=0;i<=60;i++){const f=i/60;pts.push([x+(f-.5)*380*s,y+Math.sin(f*22)*34*s*(1-f*.5)+Math.cos(f*7)*16*s])}mark(pts,u,9*s,col)}

// S0 hook: a letter took 59 years to arrive
shot(0,(t,u,lt)=>{const ca=w(0,'carta')-.15,ci=w(0,'cincuenta')-.15,ll=w(0,'llegar')-.2;setCam(cam(u,[540,1000,1.0],[540,1040,1.06]));shake(t,ll+.2,26);
  L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.10)',ra:Q(t,12)*.12,ry:1000}));
  L(.5,()=>{const k=seg(Q(t,12),ci,ll+.2),yr=Math.round(lerp(1967,2026,ease(k)));at(540,560,-.03,pop(t,0),()=>{piece(0,0,640,260,C.paper,3,{j:6,sh:12});T(String(yr),0,80,230,yr===2026?C.red:C.ink)})});
  L(.9,()=>{const k=out(seg(Q(t,12),0,ca+.5));env(lerp(-500,540,k),1150,520,t,{rot:lerp(-.6,-.05,k)+jit(2,t,.02,12)})});
  L(1.1,()=>{big('59 AÑOS',260,900,C.yel,t,ci,{size:220,out:12,oc:C.ink});const k=pop(t,ll);if(k>0)strip('¡EN LLEGAR!',540,1470,110,C.red,'#fff',3,{rot:-.04,s:k,j:9})})});
// S1 and it's not a Día de los Inocentes prank
shot(st(1)-.1,(t,u,lt)=>{const ino=w(1,'inocentada')-.25;setCam(cam(u,[540,900,1.12],[540,900,1.0],out));shake(t,ino+.2,22);
  L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.35)',ra:.1+Q(t,12)*.15,ry:900,n:14,dots:.2}));
  L(.9,()=>env(540,1000,560,t,{rot:.06+jit(3,t,.03,12)}));
  L(1.1,()=>{const a=pop(t,st(1)-.05);if(a>0)strip('28 DE DICIEMBRE',540,330,90,C.ink,'#fff',5,{rot:-.03,s:a});stamp('NO ES INOCENTADA',540,1430,100,C.red,ino,t,-.1)})});
// S2 newspaper + where
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,860,1.1,.02]));L(.3,()=>bg(DARK,{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>{at(540+(1-k)*300,860+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.4))});
  const to=w(2,'toronto')-.15,di=w(2,'diciembre')-.2;shake(t,to+.1,20);L(1.05,()=>{const a=pop(t,to);if(a>0)strip('TORONTO, CANADÁ',540,1110,110,C.yel,C.ink,9,{rot:-.03,s:a,j:9});const b=pop(t,di);if(b>0)strip('DICIEMBRE 2026',540,1260,76,'#fff',C.ink,10,{rot:.03,s:b})})},'up');
// S3 the mail carrier drops a very old envelope at a shop
shot(st(3)-.1,(t,u,lt)=>{const ti=w(3,'tienda')-.2,so=w(3,'sobre')-.2,vi=w(3,'viej')-.2;setCam(cam(u,[540,960,1.0],[560,900,1.12]));
  L(.3,()=>full('store',.28));
  L(.9,()=>{const k=out(seg(Q(t,12),st(3)-.1,ti+.3));guy('mailman','env',lerp(-300,330,k),1660,1050,t,{seed:3,walk:k<1})});
  L(1,()=>{const k=seg(Q(t,12),so-.1,so+.45);if(k>0)env(lerp(450,760,out(k)),lerp(1150,1250,k)-Math.sin(k*Math.PI)*240,340,t,{rot:lerp(-.8,.08,out(k))})});
  L(1.1,()=>{const a=pop(t,ti);if(a>0)strip('A UNA TIENDA',540,300,110,'#fff',C.ink,11,{rot:.03,s:a});const b=pop(t,vi);if(b>0)strip('¡VIEJÍSIMO!',540,470,150,C.red,'#fff',12,{rot:-.04,s:b,j:12})})},'side');
// S4 a 1967 stamp
shot(st(4)-.08,(t,u,lt)=>{const si=w(4,'siete')-.2;setCam(cam(u,[540,960,1.0],[540,900,1.12],x=>x));shake(t,si+.2,20);
  L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.25)',ra:Q(t,12)*.1,ry:900,n:18,dots:.2}));
  L(.8,()=>env(540,1500,420,t,{rot:-.05}));
  L(1,()=>{const k=pop(t,st(4)-.05,.35);if(k>0)pstamp(540,880,k*2.4,-.05+jit(4,t,.02,12))});
  L(1.1,()=>{const a=pop(t,st(4));if(a>0)strip('LA ESTAMPILLA',540,260,110,C.ink,'#fff',13,{rot:-.03,s:a})})},'cut');
// S5 addressed to the owner of a furniture store that already closed
shot(st(5)-.08,(t,u,lt)=>{const du=w(5,'dueño')-.2,mu=w(5,'mueble')-.2,ce=w(5,'cerró')-.2;setCam(cam(u,[540,1000,1.0],[540,1000,1.08]));shake(t,ce+.1,24);
  L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.06,ry:1000,dots:.3}));
  L(.9,()=>{const k=pop(t,mu-.1,.35);if(k>0)at(540,1500,jit(5,t,.02,12),k,()=>spr('armchair',0,0,820,{sh:18}))});
  L(1.1,()=>{const a=pop(t,du);if(a>0)strip('PARA EL DUEÑO',540,280,110,'#fff',C.ink,14,{rot:-.04,s:a});const b=pop(t,mu);if(b>0)strip('DE UNA MUEBLERÍA',540,440,100,C.yel,C.ink,15,{rot:.03,s:b});stamp('YA CERRÓ',540,1150,150,C.ink,ce,t,-.18)})},'side');
// S6 the shop owner searched for the family and found it
shot(st(6)-.08,(t,u,lt)=>{const bu=w(6,'buscó')-.2,en_=w(6,'encontró')-.25;setCam(cam(u,[540,960,1.0],[540,960,1.1]));shake(t,en_+.15,18);
  L(.25,()=>bg(C.green,{rays:'rgba(0,0,0,.08)',ra:Q(t,12)*.08,ry:900,dots:.25}));
  L(.6,()=>{for(let i=0;i<7;i++){const x=170+R(i)*740,y=700+R(i+5)*800;piece(x,y,200,150,i%2?C.paper:'#fff',40+i,{rot:(R(i+9)-.5)*.5,j:5,sh:8,fn:()=>{g.fillStyle='rgba(20,20,20,.5)';for(let r=0;r<4;r++)g.fillRect(-80,-40+r*24,r===3?90:160,7)}})}});
  L(.9,()=>{const a=Q(t,12)*2.2;const x=t<en_?540+Math.cos(a)*260:740,y=t<en_?1150+Math.sin(a*1.3)*280:1100;at(x,y,-.3,1,()=>spr('magnifier',0,0,560,{ay:.3}))});
  L(1.1,()=>{const a=pop(t,bu);if(a>0)strip('BUSCÓ A LA FAMILIA',540,280,100,C.ink,'#fff',16,{rot:-.03,s:a});const b=pop(t,en_);if(b>0)strip('¡Y LA ENCONTRÓ!',540,450,130,C.yel,C.ink,17,{rot:.03,s:b,j:10})})},'cut');
// S7 what was inside?
shot(st(7)-.1,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,1000,1.15],x=>x));L(.25,()=>bg(DARK,{dots:.5}));
  L(.8,()=>{glow(540,1050,620,.35,'255,225,0');env(540,1050,560,t,{rot:jit(7,t,.04,12)})});
  L(1.1,()=>{big('¿QUÉ HABÍA',330,860,'#fff',t,st(7),{size:200});big('ADENTRO?',540,860,C.yel,t,w(7,'adentro')-.2,{size:200})})});
// S8 just a little piece of cardboard with a signature
shot(st(8)-.08,(t,u,lt)=>{const na=w(8,'nada')-.15,ca=w(8,'cartoncito')-.25,fi=w(8,'firma')-.3;setCam(cam(u,[540,960,1.0],[540,1000,1.08]));shake(t,na+.1,18);
  L(.25,()=>bg(C.yel,{rays:'rgba(31,63,214,.18)',ra:Q(t,12)*.12,ry:1000,n:16,dots:.2}));
  L(.8,()=>{const k=out(seg(Q(t,12),ca-.1,ca+.4)),y=lerp(1600,1050,k);at(540,y,lerp(.4,-.04,k),1,()=>spr('cardboard',0,0,520,{ay:.5,sh:16}));if(k>=1)signature(540,1050,1,seg(t,fi,fi+.7))});
  L(1.1,()=>{big('NADA MÁS…',300,820,C.ink,t,na,{size:170});const b=pop(t,fi);if(b>0)strip('UNA FIRMA',540,1450,140,C.ink,'#fff',18,{rot:-.03,s:b,j:10})})},'up');
// S9 maybe a nephew, now 74
shot(st(9)-.08,(t,u,lt)=>{const so=w(9,'sobrino')-.2,se=w(9,'setenta')-.2;setCam(cam(u,[540,1000,1.0],[540,960,1.06]));
  L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.10)',ra:Q(t,12)*.06,ry:1000,dots:.4}));
  L(.9,()=>{const k=out(seg(Q(t,12),st(9)-.08,so+.3));guy('oldman','clock',lerp(1300,560,k),1720,1000,t,{seed:5,walk:k<1,hd:.2})});
  L(1.1,()=>{const z=pop(t,st(9));if(z>0)strip('LA FAMILIA CREE…',540,230,80,'#fff',C.ink,19,{rot:-.03,s:z});const a=pop(t,so);if(a>0)strip('UN SOBRINO',540,380,120,C.yel,C.ink,20,{rot:.03,s:a,j:10});const b=pop(t,se);if(b>0)strip('HOY: 74 AÑOS',540,540,110,C.red,'#fff',21,{rot:-.03,s:b,j:10})})},'side');
// S10 his answer
shot(st(10)-.08,(t,u,lt)=>{const re=w(10,'recordar')-.2,se=w(10,'sesenta')-.25;setCam(cam(u,[540,1000,1.0],[540,1000,1.06]));
  L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.22)',ra:Q(t,12)*.06,ry:900,dots:.2}));
  L(.8,()=>clockSpin(800,480,300,t,t>re?30:6));
  L(.9,()=>guy('oldman','clock',330,1720,980,t,{seed:6,hd:.2,hr:Math.sin(Q(t,12)*3)*.1}));
  L(1.1,()=>{bubble(720,880,500,200,'¿RECORDAR?','#fff',C.ink,pop(t,re,.25),true,.36);bubble(730,1160,500,200,'¿60 AÑOS?',C.yel,C.ink,pop(t,se,.25),true,.38)})},'cut');
// S11 quiet beat
shot(st(11)-.15,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.25],x=>x));L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>{glow(540,1100,700,.2,'255,225,0');env(540,1150,400,t,{rot:-.05,sh:0});big('Y AQUÍ VIENE',420,820,'#fff',t,st(11)-.05,{size:140});big('LO RARO',620,820,C.yel,t,w(11,'raro')-.2,{size:170})})});
CY[11]=1700;
// S12 Canada Post doesn't know what happened
shot(st(12)-.08,(t,u,lt)=>{const sa=w(12,'sabe')-.2;setCam(cam(u,[540,1000,1.0],[540,1000,1.05]));shake(t,sa+.1,14);
  L(.25,()=>bg(C.red,{rays:'rgba(255,255,255,.12)',ra:Q(t,12)*.1,ry:1000,dots:.3}));
  L(.9,()=>guy('mailman','env',540,1720,1050,t,{seed:7,hr:Math.sin(Q(t,12)*4)*.15}));
  L(1.1,()=>{const a=pop(t,st(12));if(a>0)strip('EL CORREO DE CANADÁ:',540,250,90,'#fff',C.ink,22,{rot:-.03,s:a});const b=pop(t,sa);if(b>0)strip('«NO SABEMOS»',540,420,150,C.yel,C.ink,23,{rot:.03,s:b,j:12});big('?',760,300,'#fff',t,sa+.1,{x:-330,size:260,out:10});big('?',760,300,'#fff',t,sa+.25,{x:330,size:260,out:10})})},'up');
// S13 stuck mail when repairing old machines
shot(st(13)-.08,(t,u,lt)=>{const ma=w(13,'máquinas')-.25,at_=w(13,'atorado')-.25;setCam(cam(u,[540,960,1.0],[540,1000,1.1]));shake(t,at_+.1,22);
  L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.10)',ra:Q(t,12)*.1,ry:1000,dots:.3}));
  L(.6,()=>{cogs(200,760,110,t,1,C.yel);cogs(890,820,90,t,-1,'#fff')});
  L(.9,()=>{const k=pop(t,st(13),.35);if(k>0)at(540,1500,jit(13,t,.03,12),k,()=>spr('machine',0,0,700,{sh:18}))});
  L(1,()=>{if(t>at_-.3)env(560,1080+Math.sin(Q(t,12)*20)*8,250,t,{rot:.25+jit(14,t,.05,12)})});
  L(1.1,()=>{const a=pop(t,ma);if(a>0)strip('AL ARREGLAR MÁQUINAS VIEJAS',540,250,72,C.ink,'#fff',24,{rot:-.03,s:a});const b=pop(t,at_);if(b>0)strip('¡CORREO ATORADO!',540,420,120,C.yel,C.ink,25,{rot:.03,s:b,j:10});T('EL CORREO LO DA COMO POSIBLE CAUSA',540,1900,26,'#fff',{f:'Mono',w:700})})},'cut');
// S14 59 years stuck — not even rush hour
shot(st(14)-.08,(t,u,lt)=>{const pe=w(14,'perif')-.2;setCam(cam(u,[540,960,1.0],[540,960,1.1],x=>x));shake(t,pe+.1,18);
  L(.3,()=>full('traffic',.3));
  L(.9,()=>{const k=t<pe?1:1-seg(t,pe,pe+.3);if(k>0)at(540,1150,-.04,k,()=>{env(0,0,480,t,{rot:jit(15,t,.03,12)});calendar(-260,-380,.75,'AÑOS','59',{rot:-.08,id:31})})});
  L(1.1,()=>{const a=pop(t,st(14));if(a>0&&t<pe)strip('59 AÑOS ATORADO',540,330,130,C.red,'#fff',26,{rot:-.03,s:a,j:10});const b=pop(t,pe);if(b>0){strip('NI EL PERIFÉRICO',540,800,130,C.yel,C.ink,27,{rot:.03,s:b,j:12});strip('EN HORA PICO',540,980,100,'#fff',C.ink,28,{rot:-.02,s:b})}})},'side');
// S15 vote
shot(st(15)-.1,(t,u,lt)=>{const ca=w(15,'carta')-.3,pa=w(15,'paquete')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.04]));
  L(.3,()=>{g.fillStyle=C.red;g.fillRect(-W,-H,W*3,H+900);g.fillStyle=C.blue;g.fillRect(-W,900,W*3,H*2)});
  L(.9,()=>{const a=pop(t,st(15),.3);if(a>0)at(540,600,-.04,a,()=>env(0,0,360,t));const b=pop(t,st(15)+.15,.3);if(b>0)at(540,1430,.03,b,()=>spr('box',0,0,420,{ay:.5}))});
  L(1.1,()=>{const z=pop(t,st(15));if(z>0)strip('¿QUÉ TARDA MÁS?',540,170,110,C.ink,'#fff',30,{rot:-.03,s:z,j:9});const a=pop(t,ca);if(a>0)strip('¿ESTA CARTA?',540,840,96,C.yel,C.ink,31,{rot:.03,s:a});const b=pop(t,pa,.2);if(b>0)strip('¿O TU PAQUETE?',540,1180,96,'#fff',C.ink,32,{rot:-.03,s:b});T(SRC,540,1900,26,'#fff',{f:'Mono',w:700})})},'cut');
CY[15]=1720;

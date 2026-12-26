// "La casa pu pu pi pi" — Mineápolis, luces navideñas (MPR News 24 dic 2026, UPI 24 dic 2026, NY Post 24 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: MPR News · UPI (24 dic 2026)';
// ---------- captions ----------
const DISP={'Mineápolis,':'Minneapolis,','pu':'poo','pu,':'poo,','pi':'pee','pi.':'pee.'};
const CH=[];P.forEach((_,i)=>{let c=null;byP[i].forEach(q=>{const d=DISP[q.w]??q.w;if(!c){c={ws:[],p:i};CH.push(c)}c.ws.push({d,s:q.s});if(/[.?…:]$/.test(d)&&!/^…/.test(d))c=null})});
CH.forEach(c=>c.a=c.ws[0].s);CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={};
function caps(t){const c=CH.find(c=>t>=c.a-.05&&t<c.b-.03);if(!c)return;const sz=68;const lines=[[]];let lw=0;
  c.ws.forEach(x=>{const s=x.d.toUpperCase(),ww=tw(s+' ',sz);if(lw+ww>840&&lines[lines.length-1].length){lines.push([]);lw=0}lines[lines.length-1].push({...x,s,ww});lw+=ww});
  const cur=c.ws.filter(x=>x.s<=t+.03).length-1;let k=0;const y0=(CY[c.p]??1560)-(lines.length-1)*44;const zi=lerp(1.08,1,out(seg(t,c.a-.05,c.a+.08)));
  lines.forEach((ln,li)=>{const tot=ln.reduce((a,x)=>a+x.ww,0)-tw(' ',sz);const y=y0+li*88;at(W/2,y,(R(li+c.p)-.5)*.02,zi,()=>{piece(0,-sz*.33,tot+40,sz*1.18,'#fff',c.p*5+li,{j:5,sh:8});let x=-tot/2;
    ln.forEach(q=>{const on=k===cur;const ww=tw(q.s,sz);if(on){g.fillStyle=C.yel;g.fillRect(x-6,-sz*.86,ww+12,sz*1.06)}T(q.s,x,0,sz,on?C.ink:'#2b2b2f',{al:'left'});x+=q.ww;k++})})})}
setEnd(END,caps);
// ---------- set pieces ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
const DARK='#15131A';const BUL=['#FF3B30','#FFE100','#3DDC84','#4DA3FF','#FF8FB3'];
function glow(x,y,r,a=.5,col='255,246,200'){const gr=g.createRadialGradient(x,y,r*.3,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
// light-bulb sign: glowing marquee text on a dark board + a string of bulbs above
function sign(s,x,y,size,t,k=1,o={}){if(k<=0)return;const ww=tw(s,size)+size*.6;at(x,y,o.rot||0,k,()=>{piece(0,-size*.3,ww,size*1.35,'#1B1A22',o.id||70,{j:6,sh:12});
  g.save();g.shadowColor=o.col||'#FFE680';g.shadowBlur=size*.45;T(s,0,size*.06,size,o.col||'#FFF3B0');g.restore();
  g.strokeStyle='#222';g.lineWidth=4;g.beginPath();for(let i=0;i<=24;i++){const xx=-ww/2+i*ww/24;g.lineTo(xx,-size*1.02+Math.sin(i*.9)*8)}g.stroke();
  for(let i=0;i<=12;i++){const xx=-ww/2+i*ww/12,on=(Math.floor(t*6)+i)%3!==0;g.fillStyle=BUL[i%5];g.globalAlpha=on?1:.35;g.beginPath();g.ellipse(xx,-size*.94+Math.sin(i*1.8)*8,10,15,0,0,7);g.fill();g.globalAlpha=1}})}
function house(x,y,h,t,o={}){at(x,y,jit((o.seed||0)+1,t,.006),o.s??1,()=>spr('house',0,0,h,{sh:o.sh??14}))}
// mom/people with object heads (channel signature): toilet-roll head for the mom, phone heads for visitors
function op(n,head,x,y,h,t,o={}){const yy=y+(o.walk?Math.abs(Math.sin(Q(t,12)*9))*-14:0);at(x,yy,jit((o.seed||0)+1,t,.008)+(o.rot||0),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});const d=h*(o.hd||.25);at(0,-h+d*.42,o.look||0,1,()=>spr(head,0,0,d,{flip:o.flip,sh:4}))})}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('NAVIDAD',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['La casa navideña','que dice','"poo poo pee pee"'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,78,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,78,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle='#1B1A22';g.fillRect(10,30,406,420);house(213,430,330,t);g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,22,'#555',{f:'Mono',w:700})}
function bulb(x,y,s,t){at(x,y,jit(9,t,.05),s,()=>{glow(0,-20,200,.55);g.fillStyle='#FFF7C2';g.beginPath();g.arc(0,-40,80,0,7);g.fill();g.strokeStyle=C.ink;g.lineWidth=7;g.stroke();g.fillStyle='#999';g.fillRect(-40,40,80,50);g.strokeStyle='#666';g.lineWidth=6;for(let i=0;i<3;i++){g.beginPath();g.moveTo(-40,52+i*14);g.lineTo(40,52+i*14);g.stroke()}g.strokeStyle='#C98A00';g.lineWidth=6;g.beginPath();g.moveTo(-20,30);g.lineTo(-10,-30);g.lineTo(10,-30);g.lineTo(20,30);g.stroke()})}
function sticker(x,y,s,rot=0,id=1){at(x,y,rot,s,()=>{g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(8,10,150,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,150,0,7);g.fill();g.fillStyle=BUL[id%5];g.beginPath();g.arc(0,0,132,0,7);g.fill();T('POO POO',0,-8,62,C.ink);T('PEE PEE',0,60,62,C.ink)})}
function night(t,n=40){g.fillStyle='#0E0D16';g.fillRect(-W,-H,W*3,H*3);for(let i=0;i<n;i++){g.fillStyle=`rgba(255,255,255,${.3+R(i)*.6})`;g.fillRect(R(i)*W,R(i+9)*900,4,4)}}
function snow(t,n=30){for(let i=0;i<n;i++){const x=(R(i)*W+Math.sin(t+i)*30),y=((R(i+4)*H+Q(t,12)*120*(1+R(i)))%H);at(x,y,t+i,.6+R(i+2)*.8,()=>{g.strokeStyle='#fff';g.lineWidth=5;for(let j=0;j<3;j++){g.rotate(1.047);g.beginPath();g.moveTo(-18,0);g.lineTo(18,0);g.stroke()}})}}
// ---------- S0 hook: mom lights up her house with 4 words ----------
shot(0,(t,u,lt)=>{const pa=w(0,'palabras')-.25,pu=w(0,'pu')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,pu,14);
  L(.25,()=>{bg(C.red,{rays:'rgba(0,0,0,.12)',ra:Q(t,12)*.12,ry:1000});snow(t,20)});
  L(.5,()=>{if(t<pa)big('UNA MAMÁ Y SU CASA',290,960,C.paper,t,.02,{size:130});else big('4 PALABRAS',290,960,C.yel,t,pa,{size:190})});
  L(.8,()=>{house(540,1330,760,t,{seed:1})});
  L(1,()=>{op('mom','tproll',900,1420,560,t,{seed:2,hd:.22})});
  L(1.1,()=>{sign('POO POO PEE PEE',540,1060,104,t,pop(t,pu,.35),{id:71,rot:-.03});if(t>pu)confetti(t-pu,30)})});
// S1 "Sí, en inglés." little translation card
shot(st(1)-.1,(t,u,lt)=>{const ing=w(1,'inglés')-.25;setCam(cam(u,[540,960,1.0],[540,930,1.1]));L(.2,()=>bg(C.blue,{rays:'rgba(255,255,255,.12)',ra:Q(t,12)*.2,ry:1250,n:14}));
  L(.8,()=>{at(540,980,-.03,1,()=>{piece(0,0,820,560,C.paper,30,{j:7,sh:16});T('DICCIONARIO',0,-190,50,C.red,{f:'Mono',w:700});[['POO POO','= POPÓ'],['PEE PEE','= PIPÍ']].forEach(([a,b],i)=>{const k=pop(t,st(1)+.15+i*.3);if(k>0)at(0,-40+i*170,0,k,()=>{T(a,-60,40,120,C.ink,{al:'right'});T(b,-20,40,120,C.blue,{al:'left'})})})})});
  L(1.1,()=>{const k=pop(t,ing);if(k>0)strip('SÍ, EN INGLÉS',540,330,170,C.yel,C.ink,5,{rot:-.05,s:k,j:12})})});
// S2 newspaper + stamp + Minneapolis
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.1,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>at(540+(1-k)*300,880+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.6)));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1160,150,C.red,ts,t,-.13);{const k=pop(t,w(2,'mineápolis')-.25);if(k>0)strip('MINNEAPOLIS, EE.UU.',540,170,104,C.yel,C.ink,3,{rot:-.03,s:k})}})},'up');
// S3 she's a nurse and an artist
shot(st(3)-.1,(t,u,lt)=>{const en_=w(3,'enfermera')-.2,ar=w(3,'artista')-.25;setCam(cam(u,[540,980,1.0],[540,950,1.08]));L(.25,()=>bg(C.green,{dots:.3}));
  L(.8,()=>{op('nurse','tproll',400,1500,900,t,{seed:3,hd:.22})});
  L(1,()=>{const k=pop(t,ar,.35);if(k>0)at(810,1180,.15,k,()=>spr('palette',0,0,330,{}))});
  L(1.1,()=>{const a=pop(t,en_);if(a>0)strip('ENFERMERA',540,290,160,C.blue,'#fff',4,{rot:-.05,s:a,j:12});const b=pop(t,ar);if(b>0)strip('Y ARTISTA',700,520,140,C.pink,C.ink,6,{rot:.04,s:b,j:10})})},'side');
// S4 the idea came on a walk: walking + light bulb
shot(st(4)-.1,(t,u,lt)=>{const id=w(4,'idea')-.25,ca=w(4,'caminata')-.3;setCam(cam(u,[540,960,1.0],[560,940,1.08]));L(.25,()=>{bg(C.yel,{dots:.2});g.fillStyle='#E9D000';g.fillRect(-W,1500,W*3,600)});
  L(.8,()=>{const k=seg(t,st(4)-.1,en(4)+.2);op('mom','tproll',lerp(250,700,k),1560,820,t,{seed:4,hd:.22,walk:true})});
  L(1,()=>{const k=pop(t,id,.35);if(k>0){const k2=seg(t,st(4)-.1,en(4)+.2);bulb(lerp(250,700,k2),330,k*1,t)}});
  L(1.1,()=>{const a=pop(t,id);if(a>0)strip('¡LA IDEA!',540,190,150,C.red,'#fff',7,{rot:-.05,s:a,j:12});const b=pop(t,ca);if(b>0)strip('EN UNA CAMINATA',620,1760,80,C.ink,'#fff',8,{rot:.03,s:b})})},'cut');
// S5 first year: "farts"
shot(st(5)-.1,(t,u,lt)=>{const an=w(5,'año')-.25,pe=w(5,'pedos')-.3;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>night(t));
  L(.8,()=>{house(540,1380,760,t,{seed:5})});
  L(1,()=>{sign('FARTS',540,1110,150,t,pop(t,pe,.35),{id:72,col:'#9CFF9C'});if(t>pe)for(let i=0;i<6;i++){const tt=(t-pe)*1.2+R(i);at(300+R(i)*480,1000-tt*200,0,.6+tt*.6,()=>{g.globalAlpha=clamp(1-tt/1.6)*.5;g.fillStyle='#B6E36B';g.beginPath();g.arc(0,0,60,0,7);g.fill();g.globalAlpha=1})}});
  L(1.1,()=>{const a=pop(t,an);if(a>0)strip('AÑO 1',540,260,170,C.yel,C.ink,9,{rot:-.04,s:a,j:12});const b=pop(t,pe);if(b>0)strip('= "PEDOS"',540,480,120,'#fff',C.red,10,{rot:.04,s:b,j:10})})},'up');
// S6 then: "I'm with stupid"
shot(st(6)-.1,(t,u,lt)=>{const to=w(6,'tonto')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.08]));L(.25,()=>{night(t);g.fillStyle='#2A1240';g.globalAlpha=.6;g.fillRect(-W,-H,W*3,H*3);g.globalAlpha=1});
  L(.8,()=>{house(540,1380,760,t,{seed:6})});
  L(1,()=>{const k=pop(t,st(6)+.1,.35);sign("I'M WITH STUPID",500,1100,100,t,k,{id:73,col:'#FFB3E0'});if(k>0){const k2=pop(t,to);if(k2>0)at(940,1090,0,k2,()=>{g.fillStyle='#FFE680';g.shadowColor='#FFE680';g.shadowBlur=30;g.beginPath();g.moveTo(-40,-40);g.lineTo(40,0);g.lineTo(-40,40);g.closePath();g.fill();g.shadowBlur=0})}});
  L(1.1,()=>{const a=pop(t,st(6));if(a>0)strip('LUEGO...',540,260,140,C.pink,C.ink,11,{rot:-.04,s:a,j:12});const b=pop(t,to);if(b>0)strip('"ESTOY CON EL TONTO"',540,480,96,'#fff',C.ink,12,{rot:.03,s:b,j:10})})},'cut');
// S7 then: "diarrhea" — toilet rolls rain
shot(st(7)-.1,(t,u,lt)=>{const di=w(7,'diarrea')-.3;setCam(cam(u,[540,960,1.0],[540,930,1.1]));shake(t,di+.05,16);L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.12)',ra:Q(t,12)*.15,ry:1000}));
  L(.6,()=>{if(t>di)for(let i=0;i<9;i++){const tt=t-di-R(i)*.5;if(tt>0)at(100+R(i*5)*880,-150+tt*1300*(1+R(i)*.4),tt*3*(R(i)-.5),1,()=>spr('tproll',0,0,170,{sh:6}))}});
  L(.8,()=>{spr('toilet',540,1450,520,{rot:jit(3,t,.02)})});
  L(1,()=>{sign('DIARRHEA',540,750,130,t,pop(t,di,.35),{id:74,col:'#FFD08A'})});
  L(1.1,()=>{const a=pop(t,st(7));if(a>0)strip('DESPUÉS...',540,260,140,C.yel,C.ink,13,{rot:-.04,s:a,j:12});const b=pop(t,di);if(b>0)strip('"DIARREA"',780,1100,110,C.red,'#fff',14,{rot:.05,s:b,j:10})})},'side');
// S8 until the winning phrase
shot(st(8)-.1,(t,u,lt)=>{const ga=w(8,'ganadora')-.3;setCam(cam(u,[540,960,1.0],[540,940,1.12]));L(.25,()=>{bg(C.red,{rays:'rgba(255,225,0,.35)',ra:Q(t,12)*.2,ry:1100,n:18})});
  L(.7,()=>{spr('ladder',190,1500,700,{rot:-.05});at(870,1450,.1,1,()=>spr('lights',0,0,260,{}))});
  L(.9,()=>{house(540,1420,700,t,{seed:8})});
  L(1,()=>{const k=pop(t,ga,.35);sign('POO POO PEE PEE',540,1150,104,t,k,{id:75});if(k>0)confetti(t-ga,60)});
  L(1.1,()=>{stamp('¡GANADORA!',540,450,160,C.ink,ga,t,-.1)})},'cut');
// S9 crowds of visitors taking the photo: phone-head people
shot(st(9)-.1,(t,u,lt)=>{const vi=w(9,'visitantes')-.3,fo=w(9,'foto')-.25;setCam(cam(u,[540,960,1.0],[540,980,1.08]));L(.25,()=>night(t));
  L(.6,()=>{house(540,1150,640,t,{seed:9});sign('POO POO PEE PEE',540,920,84,t,1,{id:76})});
  L(.9,()=>{[['visitor1',200,0],['visitor2',540,.4],['visitor1',880,.2]].forEach(([n,x,dl],i)=>{const k=pop(t,vi-.3+dl);if(k>0)op(n,'phone',x,1950,860*k,t,{seed:10+i,hd:.24,flip:i===2})})});
  L(1.1,()=>{if(t>fo){const f=(Math.floor((t-fo)*5))%3;if(f===0){g.fillStyle='rgba(255,255,255,.55)';g.fillRect(-W,-H,W*3,H*3)}}const a=pop(t,vi);if(a>0)strip('MONTONES DE VISITANTES',540,260,96,C.yel,C.ink,15,{rot:-.04,s:a,j:12})})},'up');
// S10 the turn (quiet, dark): "and the best part is coming"
shot(st(10)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,1000,1.16],x=>x));tint(.45);L(.3,()=>{night(t,60);glow(540,1000,560,.16,'255,220,140')});
  L(1,()=>{house(540,1420,700,t,{seed:16});sign('POO POO PEE PEE',540,1150,104,t,1,{id:77})});
  L(1.1,()=>{const k=pop(t,w(10,'mejor')-.25);if(k>0)strip('FALTA LO MEJOR',540,320,150,C.paper,C.ink,3,{rot:-.04,s:k,j:12})})},'cut');
// S11 envelope with stamp in mailbox -> free sticker
shot(st(11)-.1,(t,u,lt)=>{const so=w(11,'sobre')-.25,bu=w(11,'buzón')-.3,ca=w(11,'calcomanía')-.35;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.3)',ra:Q(t,12)*.15,ry:1000}));
  L(.8,()=>{spr('mailbox',330,1700,820,{rot:jit(4,t,.015)});const k=out(seg(Q(t,12),so,bu+.2));if(t>so-.1&&k<1)at(lerp(1000,360,k),lerp(700,1060,k),lerp(.4,0,k),lerp(1,.55,k),()=>spr('envelope',0,0,300,{}))});
  L(1,()=>{const k=pop(t,ca,.35);if(k>0){sticker(770,1020,k*1.1,.12,2);confetti(t-ca,30)}});
  L(1.1,()=>{const a=pop(t,so);if(a>0)strip('SOBRE + ESTAMPILLA',540,250,110,C.ink,'#fff',16,{rot:-.04,s:a,j:12});const b=pop(t,ca);if(b>0)strip('CALCOMANÍA GRATIS',700,1290,88,C.yel,C.ink,17,{rot:.05,s:b,j:10})})},'side');
// S12 per her: first 200 ran out
shot(st(12)-.1,(t,u,lt)=>{const se=w(12,'según')-.2,ac=w(12,'acabaron')-.3,do_=w(12,'doscientas')-.4;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.yel,{dots:.25}));
  L(.7,()=>{const n=Math.floor(clamp(seg(t,st(12),do_+.2))*14);for(let i=0;i<n;i++)sticker(200+R(i*3)*680,820+R(i*7)*560,.62,(R(i)-.5)*.8,i)});
  L(1,()=>{const a=pop(t,se);if(a>0)at(540,230,.02,a,()=>T('según ella',0,20,84,C.ink,{f:'Marker'}));const b=pop(t,do_,.35);if(b>0)strip('200',540,470,190,C.red,'#fff',18,{rot:-.04,s:b,j:12});stamp('AGOTADAS',540,1120,150,C.blue,ac+.5,t,-.12)});shake(t,ac+.55,16)},'cut');
// S13 "just a mom being weird, as usual"
shot(st(13)-.1,(t,u,lt)=>{const ra=w(13,'rara')-.25;setCam(cam(u,[540,960,1.0],[540,900,1.12]));L(.25,()=>bg(C.green,{rays:'rgba(0,0,0,.08)',ra:Q(t,12)*.1,ry:1000}));
  L(.8,()=>{op('mom','tproll',330,1950,1000,t,{seed:13,hd:.22,look:Math.sin(Q(t,12)*6)*.08})});
  L(1,()=>{const k=pop(t,st(13)+.1);if(k>0)at(680,780,.05,k*.9,()=>{piece(0,0,560,420,'#fff',30,{j:7,sh:14});g.fillStyle='#fff';g.beginPath();g.moveTo(-200,190);g.lineTo(-300,300);g.lineTo(-110,200);g.fill();T('"Una mamá',0,-80,60,C.ink,{f:'Marker'});T('siendo rara,',0,10,60,C.ink,{f:'Marker'});T('como siempre"',0,100,60,C.ink,{f:'Marker'})})});
  L(1.1,()=>{const k=pop(t,ra);if(k>0)strip('100% MAMÁ',540,250,150,C.ink,C.yel,21,{rot:-.04,s:k,j:12})})},'up');
// S14 lights stay until year end
shot(st(14)-.1,(t,u,lt)=>{const fi=w(14,'fin')-.25;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>{night(t);snow(t,26)});
  L(.7,()=>{house(540,1450,700,t,{seed:14});sign('POO POO PEE PEE',540,1180,100,t,1,{id:78})});
  L(1,()=>{const p=pop(t,fi);if(p>0)calendar(760,640,p*.8,'DIC','31',{rot:.08})});
  L(1.1,()=>{const a=pop(t,fi);if(a>0)strip('HASTA FIN DE AÑO',540,260,110,C.yel,C.ink,22,{rot:-.04,s:a,j:12})})},'cut');
// S15 question: would you put it on your house... or complain to the neighbors?
shot(st(15)-.1,(t,u,lt)=>{const ca=w(15,'casa')-.3,qu=w(15,'quejarías')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.3,()=>{g.fillStyle=C.yel;g.fillRect(-W,-H,W*1.5+540,H*3);g.fillStyle=C.pink;g.fillRect(540,-H,W*2,H*3)});
  L(.8,()=>{const a=pop(t,st(15),.35);if(a>0)at(270,1100,-.03,a,()=>{house(0,0,420,t,{seed:20});sign('POO POO PEE PEE',0,-150,40,t,1,{id:79})});const b=pop(t,qu,.35);if(b>0)op('neighbor','tproll',810,1240,620*b,t,{seed:21,hd:.22})});
  L(1.05,()=>{const a=pop(t,st(15));if(a>0)strip('¿TÚ QUÉ HARÍAS?',540,200,120,C.ink,'#fff',2,{rot:-.03,s:a,j:9});const b=pop(t,ca,.2),c=pop(t,qu,.2);if(b>0)strip('LA PONGO',270,420,96,C.red,'#fff',7,{rot:-.04,s:b});if(c>0)strip('ME QUEJO',810,420,96,C.blue,'#fff',8,{rot:.04,s:c})});
  T(SRC,540,1260,26,C.ink,{f:'Mono',w:700})},'cut');
CY[15]=1420;CY[9]=1560;

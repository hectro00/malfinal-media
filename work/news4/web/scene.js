// "El becerro que descubrió una cueva" — Condado de Dickson, Tennessee (WSMV 22 dic 2026; UPI 23 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: WSMV · UPI';
// ---------- captions ----------
const DISP={'Tenesí.':'Tennessee.'};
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
const DIRT='#7A4E2A',DIRT2='#5B3819',GRASS='#5DBB3F';
// hole in the ground: dirt rim + black inside; k = open 0..1
function hole(x,y,rx,ry,k,id=0){if(k<=0)return;const a=rx*k,b=ry*k;const P=(sx,sy,j)=>{g.beginPath();for(let i=0;i<=24;i++){const an=i/24*6.283,r=1+(R(i*3.3+id+j)-.5)*.18;g.lineTo(x+Math.cos(an)*a*sx*r,y+Math.sin(an)*b*sy*r)}g.closePath()};
  P(1.18,1.3,1);g.fillStyle=DIRT;g.fill();P(1,1,2);g.fillStyle='#0B0807';g.fill();g.save();P(1,1,2);g.clip();g.fillStyle=DIRT2;g.fillRect(x-a*1.2,y-b*1.1,a*2.4,b*.55);g.restore()}
function stal(x,y,h,id=0){const w=h*.28;g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.moveTo(x-w/2+8,y);g.lineTo(x+w/2+8,y);g.lineTo(x+8+(R(id)-.5)*w*.2,y+h+8);g.closePath();g.fill();
  g.fillStyle='#D9CDB4';g.beginPath();g.moveTo(x-w/2,y);for(let i=1;i<6;i++){const f=i/6;g.lineTo(x-w/2*(1-f)+(R(id+i)-.5)*w*.12,y+h*f)}g.lineTo(x+(R(id)-.5)*w*.2,y+h);g.lineTo(x+w/2,y);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.moveTo(x-w*.25,y);g.lineTo(x-w*.05,y);g.lineTo(x-w*.02,y+h*.7);g.closePath();g.fill();g.fillStyle='rgba(90,70,40,.35)';g.beginPath();g.moveTo(x+w*.15,y);g.lineTo(x+w/2,y);g.lineTo(x+(R(id)-.5)*w*.2,y+h);g.closePath();g.fill()}
// underground cross-section with cavern
function ground(top,t,o={}){g.fillStyle=GRASS;g.fillRect(-W,top-40,W*3,50);g.fillStyle=DIRT;g.fillRect(-W,top,W*3,H*3);for(let i=0;i<40;i++){g.fillStyle=i%2?DIRT2:'#8E6238';g.beginPath();g.ellipse(R(i)*W,top+60+R(i+5)*(H-top),14+R(i+2)*30,8+R(i+3)*14,R(i+8)*3,0,7);g.fill()}}
function cavern(cx,cy,rx,ry,t,k=1){if(k<=0)return;g.save();g.beginPath();for(let i=0;i<=30;i++){const an=i/30*6.283,r=1+(R(i*1.7)-.5)*.25;g.lineTo(cx+Math.cos(an)*rx*r*k,cy+Math.sin(an)*ry*r*k)}g.closePath();g.fillStyle='#120D0A';g.fill();g.clip();
  const gr=g.createRadialGradient(cx,cy+ry*.3,20,cx,cy,rx);gr.addColorStop(0,'rgba(80,120,160,.35)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(cx-rx,cy-ry,rx*2,ry*2);
  for(let i=0;i<7;i++)stal(cx-rx*.85+i*rx*.28,cy-ry*1.05,ry*(.35+R(i+2)*.35),i);spr('rock',cx-rx*.45,cy+ry*.95,ry*.5,{sh:0});spr('rock',cx+rx*.5,cy+ry*1.0,ry*.42,{sh:0,flip:true});g.restore()}
// head replacements
function helmet(x,y,s){at(x,y,0,s,()=>{g.fillStyle='#B5121B';g.beginPath();g.ellipse(0,-70,92,78,0,Math.PI,0);g.fill();g.fillRect(-140,-72,280,26);g.fillStyle='#FFE100';g.fillRect(-20,-150,40,70);g.fillStyle='#fff';g.beginPath();g.arc(0,-112,16,0,7);g.fill();
  g.fillStyle='#FFF6B0';g.beginPath();g.arc(70,-58,14,0,7);g.fill()})}
function cowbell(x,y,s,sw=0){at(x,y,sw,s,()=>{g.strokeStyle='#4a3520';g.lineWidth=14;g.beginPath();g.arc(0,-210,30,Math.PI,0);g.stroke();g.fillStyle='#C9A13B';g.beginPath();g.moveTo(-48,-200);g.lineTo(48,-200);g.lineTo(78,-20);g.lineTo(-78,-20);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-40,-180,16,140);g.fillStyle='#3a2a10';g.beginPath();g.arc(0,-8,18,0,7);g.fill()})}
function fireman(n,x,y,h,t,o={}){at(x,y,jit((o.seed||0)+1,t,.008),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});helmet(0,-h+h*.03,h/1000)})}
function farmer(x,y,h,t,o={}){at(x,y,jit((o.seed||0)+2,t,.008),o.s??1,()=>{spr('farmer',0,0,h,{flip:o.flip});cowbell(0,-h+h*.03,h/1000,o.sw||Math.sin(t*6)*.08)})}
function beam(x,y,ang,len,wid,a=.4){g.save();g.translate(x,y);g.rotate(ang);const gr=g.createLinearGradient(0,0,len,0);gr.addColorStop(0,`rgba(255,240,170,${a})`);gr.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=gr;g.beginPath();g.moveTo(0,-14);g.lineTo(len,-wid);g.lineTo(len,wid);g.lineTo(0,14);g.closePath();g.fill();g.restore()}
function rope(x0,y0,x1,y1){g.strokeStyle='#E8742A';g.lineWidth=12;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo((x0+x1)/2+10,(y0+y1)/2,x1,y1);g.stroke();g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=3;g.setLineDash([10,12]);g.stroke();g.setLineDash([])}
function sparks(x,y,r,t,n=10){for(let i=0;i<n;i++){const a=i/n*6.283+t*.6,k=.5+.5*Math.sin(t*6+i*2);at(x+Math.cos(a)*r*(1+.1*R(i)),y+Math.sin(a)*r*.8,a,.4+.6*k,()=>{g.fillStyle=i%2?C.yel:'#fff';g.beginPath();for(let j=0;j<8;j++){const rr=j%2?8:30;g.lineTo(Math.cos(j*.785)*rr,Math.sin(j*.785)*rr)}g.fill()})}}
function qmark(x,y,s,col,rot=0){at(x,y,rot,s,()=>T('?',0,60,220,col,{out:10,oc:C.ink}))}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('RESCATE',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Rescatan a un becerro','y hallan una','caverna'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,82,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,82,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle='#BDBAB0';g.fillRect(10,30,406,420);hole(213,380,150,40,1,3);spr('calf',213,330,230,{sh:6});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,26,'#555',{f:'Mono',w:700})}
function barn(x,y,h){at(x,y,0,h/600,()=>{piece(0,-230,460,460,'#B8282A',51,{j:6,sh:14});g.fillStyle='#8E1E20';g.beginPath();g.moveTo(-260,-450);g.lineTo(0,-640);g.lineTo(260,-450);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(-110,-230,220,230);g.fillStyle='#B8282A';g.fillRect(-96,-216,192,216);g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.moveTo(-96,-216);g.lineTo(96,0);g.moveTo(96,-216);g.lineTo(-96,0);g.stroke();g.fillStyle='#fff';g.fillRect(-50,-420,100,90);g.fillStyle='#2a2a2a';g.fillRect(-38,-408,76,66)})}
// ---------- S0 hook: a calf falls in a hole… and finds a cave ----------
shot(0,(t,u,lt)=>{const cv=w(0,'cueva')-.15,fa=w(0,'cayó')-.05;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,cv,20);
  L(.25,()=>bg(t<cv?C.blue:C.red,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.12,ry:1000}));
  L(.5,()=>{if(t<cv)big('UN BECERRO…',300,860,C.paper,t,.02,{size:210});else big('¡DESCUBRIÓ UNA CUEVA!',300,960,C.yel,t,cv,{size:150})});
  L(.8,()=>{if(t>=cv){for(let i=0;i<6;i++){const k=pop(t,cv+i*.06);if(k>0)at(0,0,0,1,()=>stal(90+i*180,440,(260+R(i)*160)*k,i))}}});
  L(1,()=>{hole(540,1640,340,90,pop(t,.2,.4),1);const f=seg(Q(t,12),fa,fa+.45);if(f<1){g.save();if(f>0){g.beginPath();g.rect(-W,-H,W*3,H+1648);g.clip()}spr('calf',540,1620+inn(f)*700,560,{rot:f*.6+jit(1,t,.015)});g.restore()}
    if(t>=cv)sparks(540,1600,380,t)});
  L(1.1,()=>{const k=pop(t,fa+.05);if(k>0&&t<cv)strip('¡PLAF!',800,1200,120,C.yel,C.ink,4,{rot:.1,s:k})})});
// S1 "Una cueva escondida."
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,940,1.0],[540,900,1.14]));L(.2,()=>bg(C.yel,{rays:'rgba(31,63,214,.85)',ra:.1+Q(t,12)*.2,ry:900,n:14,dots:.18}));
  L(.8,()=>{cavern(540,1150,430,420,t,pop(t,st(1)-.05,.4))});
  L(1,()=>{spr('rock',170,1760,360,{});spr('rock',900,1780,400,{flip:true})});
  L(1.1,()=>{const k=pop(t,w(1,'escondida')-.08);if(k>0)strip('ESCONDIDA',540,420,170,C.ink,C.yel,5,{rot:-.05,s:k,j:12})})});
// S2 newspaper + stamp + place
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.1,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>at(540+(1-k)*300,880+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.6)));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1160,150,C.red,ts,t,-.13);const p=pop(t,w(2,'tenes')-.08);if(p>0)strip('TENNESSEE, EE. UU.',540,170,104,C.yel,C.ink,9,{rot:.04,s:p,j:10})})},'up');
// S3 farm: a hole opens and the calf falls in
shot(st(3)-.1,(t,u,lt)=>{const ab=w(3,'abrió')-.1,ca=w(3,'cayó')-.05;setCam(cam(u,[540,1000,1.1],[540,960,1.0]));shake(t,ab+.1,14);
  L(.25,()=>{bg('#3FA9FF',{dots:.35});g.fillStyle=GRASS;g.fillRect(-W,1300,W*3,H)});
  L(.5,()=>barn(300,1340,620));
  L(.8,()=>{hole(620,1640,300,80,seg(Q(t,12),ab,ab+.6),2);const wk=out(seg(Q(t,12),st(3),ca));const f=seg(Q(t,12),ca,ca+.4);if(f<1){g.save();if(f>0){g.beginPath();g.rect(-W,-H,W*3,H+1650);g.clip()}spr('calf',lerp(1000,640,wk),1600+inn(f)*600,420,{flip:true,rot:jit(4,t,.012)+f*.5});g.restore()}});
  L(1.1,()=>{if(t>ab){const k=pop(t,ab+.1);if(k>0)strip('SE ABRIÓ UN HOYO',540,520,110,C.yel,C.ink,4,{rot:-.04,s:k})}if(t>ca){mark(ring(620,1640,330,120),seg(t,ca+.1,ca+.5),12,C.red)}})},'side');
// S4 the owner tries alone… spoiler: no
shot(st(4)-.08,(t,u,lt)=>{const sp=w(4,'spoiler')-.1,np=w(4,'pudo')-.15;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>{bg(C.green,{dots:.3});g.fillStyle=DIRT;g.fillRect(-W,1500,W*3,H)});
  L(.6,()=>hole(540,1640,340,90,1,2));
  L(.9,()=>{const k=t<sp?Math.sin(Q(t,12)*9)*.08:0;at(540,1640,0,1,()=>farmer(0,0,900,t,{seed:1,sw:k}));});
  L(1.1,()=>{const a=pop(t,sp);if(a>0)strip('SPOILER:',540,330,120,C.ink,'#fff',3,{rot:-.05,s:a});const b=pop(t,np);if(b>0){strip('NO PUDO',540,500,170,C.red,'#fff',6,{rot:.04,s:b,j:12})}})},'cut');
// S5 firefighters arrive; the calf can't be seen
shot(st(5)-.1,(t,u,lt)=>{const ni=w(5,'veía')-.3;setCam(cam(u,[540,960,1.0],[540,1000,1.12]));L(.25,()=>{bg(C.pink,{dots:.35});g.fillStyle=DIRT;g.fillRect(-W,1450,W*3,H)});
  L(.6,()=>hole(540,1560,300,80,1,5));
  L(.9,()=>{const k=out(seg(Q(t,12),st(5),st(5)+.8));fireman('fireman',lerp(-200,200,k),1900,780,t,{seed:1});fireman('fireman2',lerp(1300,880,k),1900,760,t,{seed:2,flip:true})});
  L(1.1,()=>{if(t>ni){mark(ring(540,1560,330,110),seg(t,ni,ni+.4),12,C.red);qmark(540,1380,pop(t,ni+.1),C.yel,-.1);const k=pop(t,ni+.2);if(k>0)strip('¿Y EL BECERRO?',540,420,130,C.ink,C.yel,8,{rot:-.03,s:k})}})},'up');
// S6 they go down with ropes (cross-section)
shot(st(6)-.1,(t,u,lt)=>{const cu=w(6,'cuerdas')-.2;setCam(cam(u,[540,980,1.0],[540,1020,1.04]));L(.25,()=>{bg('#8FD3FF',{dots:.2});ground(700,t)});
  L(.5,()=>{g.fillStyle='#0B0807';g.beginPath();g.moveTo(420,700);g.lineTo(660,700);g.lineTo(700,1900);g.lineTo(380,1900);g.closePath();g.fill()});
  L(.8,()=>{const d=out(seg(Q(t,12),st(6),en(6)));rope(540,700,540,760+d*560);at(540,760+d*560,0,1,()=>fireman('fireman2',0,560,520,t,{seed:3}));spr('rope',850,700,200,{ay:.9,sh:6});fireman('fireman',250,700,470,t,{seed:4})});
  L(1.1,()=>{const k=pop(t,cu);if(k>0)strip('CON CUERDAS',540,250,140,C.yel,C.ink,9,{rot:.04,s:k})})},'side');
// S7 the turn: it got ugly
shot(st(7)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,960,1.2],x=>x));tint(.4);L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3);const gr=g.createRadialGradient(540,1000,60,540,1000,700);gr.addColorStop(0,'rgba(240,58,34,.40)');gr.addColorStop(1,'rgba(240,58,34,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>{spr('flashlight',540,1100,260,{ay:.5,rot:-.3+jit(7,t,.03)});beam(640,1060,-.3,900,180,.35)});L(1.1,()=>{const k=pop(t,w(7,'feo')-.15);if(k>0)strip('SE PUSO FEO',540,460,170,C.red,'#fff',3,{rot:-.04,s:k,j:12})})},'cut');
// S8 quiet: they thought it was dead
shot(st(8)-.1,(t,u,lt)=>{const mu=w(8,'muerto')-.2;setCam(cam(u,[540,1000,1.0],[540,1060,1.1],x=>x));tint(.7);L(.25,()=>{bg('#0D0B0A',{dots:.15})});
  L(.7,()=>{beam(1000,300,2.1,1500,330,.35+.05*Math.sin(t*9))});
  L(1,()=>{spr('calf2',540,1500,420,{sh:0})});
  L(1.1,()=>{const k=pop(t,mu);if(k>0){strip('¿MUERTO?',540,600,170,C.paper,C.ink,3,{rot:.03,s:k})}})},'cut');
// S9 but it moved!
shot(st(9)-.1,(t,u,lt)=>{const re=w(9,'reaccionó')-.2,mo=w(9,'movieron')-.15;setCam(cam(u,[540,960,1.0],[540,920,1.12]));shake(t,re,20);L(.25,()=>bg(t<re?'#2A2420':C.yel,{rays:t<re?0:'rgba(240,58,34,.3)',ra:Q(t,12)*.1,ry:1100}));
  L(1,()=>{if(t<re)spr('calf2',540,1500,420,{sh:0,rot:t>mo?Math.sin(Q(t,12)*30)*.03:0});else{spr('calf',540,1560,620,{s:pop(t,re,.35),rot:jit(5,t,.02)});sparks(540,1260,430,t,12)}});
  L(1.1,()=>{const k=pop(t,re);if(k>0)strip('¡REACCIONÓ!',540,420,190,C.ink,'#fff',8,{rot:-.04,s:k,j:12})})},'up');
// S10 a little room looking over a big cavern
shot(st(10)-.1,(t,u,lt)=>{const gr_=w(10,'grandota')-.25,cu=w(10,'cuartito')-.2;setCam(cam(u,[300,900,1.25],[540,1000,.95]));L(.25,()=>{bg('#8FD3FF',{dots:.15});ground(260,t)});
  L(.6,()=>{g.fillStyle='#120D0A';g.beginPath();g.ellipse(250,800,200,130,0,0,7);g.fill();cavern(640,1320,470,420,t,pop(t,gr_-.2,.5)||.0001)});
  L(.9,()=>{spr('calf',250,900,230,{flip:true,sh:4})});
  L(1.1,()=>{const a=pop(t,cu);if(a>0)strip('CUARTITO',250,560,90,'#fff',C.ink,10,{rot:-.05,s:a});const b=pop(t,gr_);if(b>0)strip('CAVERNA GRANDOTA',600,1820,100,C.yel,C.ink,11,{rot:.03,s:b})})},'side');
// S11 joke: basement with a view
shot(st(11)-.1,(t,u,lt)=>{const vi=w(11,'vista')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.3)',ra:Q(t,12)*.1,ry:1000}));
  L(.7,()=>{piece(540,820,760,640,'#E8D7A8',30,{j:6,sh:18,fn:()=>{g.save();g.beginPath();g.rect(-340,-280,680,560);g.clip();g.fillStyle=DIRT;g.fillRect(-340,-280,680,560);cavern(0,20,330,260,t,1);g.restore();g.strokeStyle='#6b4a1e';g.lineWidth=26;g.strokeRect(-350,-290,700,580)}})});
  L(1,()=>{spr('calf',540,1700,520,{rot:jit(6,t,.012)})});
  L(1.1,()=>{const k=pop(t,w(11,'sótano')-.2);if(k>0)strip('SÓTANO',540,260,140,C.ink,'#fff',12,{rot:-.04,s:k});const v=pop(t,vi);if(v>0)strip('CON VISTA',540,410,150,C.yel,C.red,13,{rot:.04,s:v,j:12})})},'up');
// S12 according to one agency, an unknown cave
shot(st(12)-.1,(t,u,lt)=>{const de=w(12,'desconocida')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.blue,{dots:.35}));
  L(.8,()=>{at(540,980,-.04,1,()=>{piece(0,0,820,860,'#E8E5DA',41,{j:6,sh:18});g.save();g.beginPath();g.rect(-360,-380,720,560);g.clip();g.fillStyle=DIRT;g.fillRect(-360,-380,720,560);cavern(0,-100,320,250,t,1);g.restore();
    for(let r=0;r<5;r++){g.fillStyle='rgba(20,20,20,.45)';g.fillRect(-360,230+r*36,r===4?400:720,10)}})});
  L(1,()=>{if(t>de){qmark(260,760,pop(t,de),C.yel,-.15);qmark(820,700,pop(t,de+.12),C.yel,.12)}});
  L(1.1,()=>{const a=pop(t,st(12));if(a>0){at(540,330,.03,a,()=>T('según una agencia',0,20,74,'#fff',{f:'Marker'}))}const k=pop(t,de);if(k>0)strip('CUEVA DESCONOCIDA',540,470,120,C.yel,C.ink,14,{rot:-.03,s:k})})},'cut');
// S13 lifted out, back with mom
shot(st(13)-.1,(t,u,lt)=>{const su=w(13,'subieron')-.2,ma=w(13,'mamá')-.25;setCam(cam(u,[540,1000,1.0],[540,940,1.08]));L(.25,()=>{bg('#8FD3FF',{dots:.2});g.fillStyle=GRASS;g.fillRect(-W,1350,W*3,H)});
  L(.6,()=>hole(330,1560,220,60,1,7));
  L(.9,()=>{const lift=out(seg(Q(t,12),su,su+.8));spr('cow',880,1520,520,{flip:true,s:pop(t,st(13)+.1)});
    if(lift<1){rope(330,-200,330,1440-lift*450);g.save();g.beginPath();g.rect(-W,-H,W*3,H+1560);g.clip();spr('calf',330,1720-lift*450,360,{});g.restore()}else{const k=out(seg(Q(t,12),su+.8,ma));spr('calf',lerp(330,470,k),1520,360,{})}});
  L(1.1,()=>{if(t>ma){heart(640,1000,pop(t,ma,.4)*3.4*(1+.05*Math.sin(t*8)),C.red);const k=pop(t,ma+.1);if(k>0)strip('CON SU MAMÁ',540,420,150,C.ink,C.yel,15,{rot:-.04,s:k,j:10})}})},'side');
// S14 the calf is fine; the cave is still down there
shot(st(14)-.08,(t,u,lt)=>{const ab=w(14,'abajo')-.3;setCam(cam(u,[540,700,1.05],[540,1150,1.0]));L(.25,()=>{bg('#8FD3FF',{dots:.15});ground(760,t)});
  L(.6,()=>{cavern(540,1420,450,360,t,1)});
  L(.9,()=>{spr('cow',700,760,380,{flip:true});spr('calf',380,760,270,{})});
  L(1.1,()=>{const a=pop(t,w(14,'bien')-.15);if(a>0)strip('ESTÁ BIEN',540,300,130,C.green,C.ink,16,{rot:-.04,s:a});if(t>ab){const k=pop(t,ab+.1);if(k>0)strip('SIGUE AHÍ ABAJO ↓',540,960,100,C.yel,C.ink,17,{rot:.03,s:k})}});
  T(SRC,540,1885,30,'#fff',{f:'Mono',w:700})},'cut');
// S15 question: would you go down… or put a lid on it?
shot(st(15)-.1,(t,u,lt)=>{const ta=w(15,'tapa')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.yel,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg('#120D0A',{dots:0});cavern(540,560,420,300,t,1);g.restore()});
  L(.9,()=>{spr('flashlight',300,520,200,{ay:.5,rot:.4});beam(380,560,.6,500,120,.3)});
  L(1,()=>{const k=pop(t,ta,.35);if(k>0){at(540,1500,0,k,()=>{g.fillStyle='#4a4a4f';g.beginPath();g.ellipse(0,0,330,90,0,0,7);g.fill();g.fillStyle='#6b6b70';g.beginPath();g.ellipse(0,-14,300,72,0,0,7);g.fill();g.strokeStyle='#3a3a3f';g.lineWidth=8;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(i*100,-60);g.lineTo(i*100,40);g.stroke()}})}});
  L(1.05,()=>{const a=pop(t,w(15,'bajarías')-.25,.2),b=pop(t,ta,.2);if(a>0)strip('¿BAJARÍAS?',600,220,150,C.ink,'#fff',2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O LE PONÍAS TAPA?',540,1060,120,C.red,'#fff',7,{rot:.02,s:b,j:9})});
  T(SRC,540,1180,28,C.ink,{f:'Mono',w:700})},'cut');
CY[15]=1340;CY[2]=1580;CY[14]=1720;CY[6]=1560;CY[10]=1560;CY[11]=1440;CY[12]=1600;CY[13]=1220;CY[1]=1560;

// "El Baño Mágico" — Lee's Summit, Misuri (KCTV5 20-21 dic 2026; Kansas City Star)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: KCTV5 · The Kansas City Star';
// ---------- captions ----------
const DISP={'Siti,':'City,'};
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
const BC=[C.red,C.yel,C.green,'#3FA9FF',C.pink];
// string of christmas bulbs along a polyline; on: 0..1 how many lit (from start)
function bulbs(pts,t,on=1,sz=1,id=0,o={}){const segs=[];let Ltot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);segs.push(d);Ltot+=d}
  g.strokeStyle='#1d3a1d';g.lineWidth=5*sz;g.beginPath();g.moveTo(...pts[0]);for(const p of pts.slice(1))g.lineTo(...p);g.stroke();
  const step=o.step||46*sz,n=Math.floor(Ltot/step);for(let b=0;b<=n;b++){let d=b*step,i=0;while(i<segs.length-1&&d>segs[i]){d-=segs[i];i++}const u=clamp(d/segs[i]);const x=lerp(pts[i][0],pts[i+1][0],u),y=lerp(pts[i][1],pts[i+1][1],u);
    const lit=b/n<=on&&!(o.chase&&((b+Math.floor(t*8))%4===0));const col=BC[(b+id)%5];
    if(lit){g.save();g.globalAlpha=.35;g.fillStyle=col;g.beginPath();g.arc(x,y+8*sz,26*sz,0,7);g.fill();g.restore()}
    g.fillStyle='#2a2a2a';g.fillRect(x-6*sz,y-4*sz,12*sz,10*sz);g.fillStyle=lit?col:'#6b6b6b';g.beginPath();g.ellipse(x,y+14*sz,9*sz,14*sz,0,0,7);g.fill();
    if(lit){g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(x-3*sz,y+10*sz,3*sz,5*sz,0,0,7);g.fill()}}}
// lights around the porta-potty silhouette
function potty(x,y,h,t,o={}){const n='potty';spr(n,x,y,h,{rot:o.rot||0,s:o.s??1,sh:o.sh});const i=IM[n];if(!i||!o.lit)return;const ww=i.width*h/i.height*(o.s??1),hh=h*(o.s??1);
  at(x,y,o.rot||0,1,()=>{const l=-ww*.47,r=ww*.47,tp=-hh*.97;const pts=[[l,-hh*.08],[l,tp+hh*.06],[0,tp-hh*.03],[r,tp+hh*.06],[r,-hh*.08]];bulbs(pts,t,o.on??1,hh/900,o.id||0,{chase:o.chase})})}
// head replacements
function cone(x,y,s){at(x,y,0,s,()=>{g.fillStyle='#222';g.fillRect(-70,-14,140,24);g.fillStyle='#FF7A1A';g.beginPath();g.moveTo(-58,-8);g.lineTo(-14,-150);g.lineTo(14,-150);g.lineTo(58,-8);g.closePath();g.fill();g.fillStyle='#fff';
  g.beginPath();g.moveTo(-40,-60);g.lineTo(-27,-100);g.lineTo(27,-100);g.lineTo(40,-60);g.closePath();g.fill()})}
function bulbHead(x,y,s,col,litk=1){at(x,y,0,s,()=>{g.fillStyle='#555';g.fillRect(-34,-40,68,44);g.fillStyle='#888';for(let i=0;i<3;i++)g.fillRect(-34,-36+i*13,68,5);
  if(litk>0){g.save();g.globalAlpha=.3*litk;g.fillStyle=col;g.beginPath();g.arc(0,-130,150,0,7);g.fill();g.restore()}g.fillStyle=litk>0?col:'#777';g.beginPath();g.moveTo(-34,-40);g.bezierCurveTo(-110,-120,-60,-230,0,-230);g.bezierCurveTo(60,-230,110,-120,34,-40);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(-30,-160,12,30,-.3,0,7);g.fill()})}
function worker(n,x,y,h,t,o={}){at(x,y,jit((o.seed||0)+1,t,.008),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});cone(0,-h+h*.02+Math.sin(t*5+(o.seed||0))*h*.005,h/900)})}
function neighbor(x,y,h,t,o={}){at(x,y,jit((o.seed||0)+2,t,.008),o.s??1,()=>{spr('neighbor',0,0,h,{flip:o.flip});bulbHead(0,-h+h*.02,h/900,o.col||C.yel,o.lit??1)})}
function visitor(x,y,h,t,o={}){at(x,y,jit((o.seed||0)+3,t,.008),o.s??1,()=>{spr('visitor',0,0,h,{flip:o.flip});spr('jar',0,-h+h*.04,h*.27,{rot:Math.sin(t*4)*.04,sh:6})})}
function note(x,y,s,col,rot=0){at(x,y,rot,s,()=>{g.fillStyle='rgba(0,0,0,.3)';const d=(dx)=>{g.beginPath();g.ellipse(-20+dx,40+dx,30,22,-.4,0,7);g.ellipse(60+dx,20+dx,30,22,-.4,0,7);g.fill();g.fillRect(4+dx,-90+dx,10,130);g.fillRect(84+dx,-110+dx,10,130);g.beginPath();g.moveTo(4+dx,-90+dx);g.lineTo(94+dx,-110+dx);g.lineTo(94+dx,-80+dx);g.lineTo(4+dx,-60+dx);g.fill()};d(6);g.fillStyle=col;d(0)})}
function sparks(x,y,r,t,n=10){for(let i=0;i<n;i++){const a=i/n*6.283+t*.6,k=.5+.5*Math.sin(t*6+i*2);at(x+Math.cos(a)*r*(1+.1*R(i)),y+Math.sin(a)*r*.8,a,.4+.6*k,()=>{g.fillStyle=i%2?C.yel:'#fff';g.beginPath();for(let j=0;j<8;j++){const rr=j%2?8:30;g.lineTo(Math.cos(j*.785)*rr,Math.sin(j*.785)*rr)}g.fill()})}}
function stars(n,t){for(let i=0;i<n;i++){const s=2+R(i)*5*(.6+.4*Math.sin(t*3+i));g.fillStyle=C.paper;g.fillRect(R(i+3)*W,R(i+9)*900,s,s)}}
function snow(t,n=50){g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i++){const y=(R(i+1)*2200+t*(80+R(i)*90))%2200-150,x=R(i+5)*W+Math.sin(t+i)*30;g.beginPath();g.arc(x,y,3+R(i+2)*6,0,7);g.fill()}}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('NAVIDAD',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Baño portátil olvidado','ya es atracción','navideña'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,82,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,82,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle='#BDBAB0';g.fillRect(10,30,406,420);potty(213,440,360,t,{lit:1,sh:6});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,26,'#555',{f:'Mono',w:700})}
function box(x,y,s,k,rot,id){if(k<=0)return;at(x,y,rot,s*k,()=>{piece(0,-200,420,400,'#C8955A',40+id,{j:6,sh:16});g.fillStyle='#A9763F';g.fillRect(-210,-400,420,60);g.fillStyle='rgba(240,230,200,.85)';g.fillRect(-40,-400,80,140);g.fillStyle=C.ink;T('COMIDA',0,-150,70,C.ink);T('↑ ↑',0,-60,50,'#5a3a1a')})}
function xmark(x,y,s,k){if(k<=0)return;mark([[x-110*s,y-110*s],[x+110*s,y+110*s]],seg(k,0,.5),26*s,C.red);mark([[x+110*s,y-110*s],[x-110*s,y+110*s]],seg(k,.5,1),26*s,C.red)}
// ---------- S0 hook ----------
shot(0,(t,u,lt)=>{const nv=w(0,'navidad')-.15;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,nv,20);
  L(.25,()=>bg(t<nv?C.blue:C.red,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.12,ry:1000}));if(t>nv)L(.3,()=>snow(t,40));
  L(.5,()=>{if(t<nv)big('UN BAÑO OLVIDADO',300,860,C.paper,t,.02,{size:200});else big('¡ATRACCIÓN NAVIDEÑA!',300,900,C.yel,t,nv,{size:170})});
  L(.8,()=>{if(t>nv){spr('tree',190,1480,640,{s:pop(t,nv+.1)});spr('tree',900,1460,560,{s:pop(t,nv+.2),flip:true})}});
  L(1,()=>{const k=pop(t,.15,.4);potty(540,1520,900,t,{s:k,lit:t>nv,on:seg(t,nv,nv+.6),chase:1,rot:jit(2,t,.01)})});
  L(1.1,()=>{if(t>nv)sparks(540,1000,430,t)})});
// S1 "Sí. Un baño."
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,940,1.0],[540,900,1.14]));L(.2,()=>bg(C.yel,{rays:'rgba(31,63,214,.85)',ra:.1+Q(t,12)*.2,ry:900,n:14,dots:.18}));
  L(1,()=>potty(540,1500,860,t,{rot:jit(3,t,.015)}));L(1.1,()=>{const k=pop(t,w(1,'baño')-.08);if(k>0)strip('SÍ. UN BAÑO.',540,420,170,C.ink,C.yel,5,{rot:-.05,s:k,j:12})})});
// S2 newspaper + stamp + place
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.1,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>at(540+(1-k)*300,880+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.6)));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1160,150,C.red,ts,t,-.13);const p=pop(t,w(2,'kansas')-.08);if(p>0)strip('KANSAS CITY, EE. UU.',540,170,104,C.yel,C.ink,9,{rot:.04,s:p,j:10})})},'up');
// S3 workers finish and leave; the toilet stays
shot(st(3)-.1,(t,u,lt)=>{const e=w(3,'terminaron'),q=w(3,'quedó')-.1;setCam(cam(u,[540,1000,1.1],[540,960,1.0]));L(.25,()=>bg(C.blue,{dots:.45}));
  L(.5,()=>spr('house',760,1100,560,{s:.95}));
  L(.8,()=>{const k=out(seg(Q(t,12),e,q));spr('roller',lerp(380,1500,k),1500,380,{rot:jit(4,t,.01)});worker('worker2',lerp(700,1400,k),1700,620,t,{seed:2});worker('worker',lerp(470,1250,k*1.05),1760,640,t,{seed:1})});
  L(.9,()=>potty(230,1640,600,t,{}));
  L(1.1,()=>{if(t>q){mark(ring(230,1340,210,330),seg(t,q,q+.4),12,C.red);const k=pop(t,q+.15);if(k>0)strip('SE QUEDÓ',300,820,110,C.yel,C.ink,4,{rot:-.05,s:k})}})},'side');
// S4 2017: neighbors hanging lights (bulb-heads on a ladder)
shot(st(4)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>{bg('#0E1230',{dots:.25});stars(40,t)});
  L(.6,()=>{spr('house',600,1300,760);const k=seg(t,w(4,'colgaban')-.2,en(4));bulbs([[180,640],[380,700],[600,650],[820,700],[1000,640]],t,0,1.1,2);});
  L(.8,()=>{spr('ladder',860,1700,700);neighbor(870,1220,520,t,{seed:1,col:C.green,lit:0});neighbor(300,1820,720,t,{seed:3,flip:true,col:C.pink,lit:0})});
  L(1.1,()=>{const k=pop(t,st(4)+.02,.3);if(k>0)calendar(250,520,k,'AÑO','2017',{rot:-.06})})});
// S5 lights don't work... but enough for the toilet (dark, quiet moment)
shot(st(5)-.1,(t,u,lt)=>{const no=w(5,'prendieron')-.1,al=w(5,'alcanzaron')-.1,bn=w(5,'baño')-.15;setCam(cam(u,[540,960,1.0],[540,960,1.08],x=>x));tint(t<al?.8:.3);
  L(.25,()=>{bg('#121216',{dots:.2});stars(20,t)});
  L(.7,()=>{if(t<al)bulbs([[80,520],[300,600],[540,560],[780,600],[1000,520]],t,0,1.3,1);if(t<al)xmark(540,560,1.4,seg(t,no,no+.35))});
  L(.85,()=>{if(t<al){neighbor(300,1900,760,t,{seed:5,col:C.yel,lit:0});spr('ladder',800,1880,700)}});
  L(1,()=>{if(t>=al)potty(540,1560,880,t,{lit:1,on:seg(t,bn,bn+.7),s:pop(t,al)})});
  L(1.1,()=>{if(t<al){const k=pop(t,no);if(k>0)strip('NO PRENDIERON',540,950,120,C.paper,C.ink,3,{rot:.03,s:k})}else{const k=pop(t,bn+.2);if(k>0)strip('…PERO PARA EL BAÑO, SÍ',540,380,96,C.yel,C.ink,6,{rot:-.03,s:k})}})},'cut');
// S6 "Así nació el Baño Mágico"
shot(st(6)-.1,(t,u,lt)=>{const m=w(6,'mágico')-.15;setCam(cam(u,[540,960,1.0],[540,900,1.12]));shake(t,m,18);L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.3)',ra:Q(t,12)*.1,ry:1000}));
  if(t>m)L(.4,()=>confetti(t-m,60,{burst:1,y:1000}));
  L(1,()=>{potty(540,1540,920,t,{lit:1,chase:1,rot:jit(6,t,.012)});sparks(540,1050,460,t,12)});
  L(1.1,()=>{const k=pop(t,m);if(k>0){strip('EL BAÑO',540,250,150,C.ink,'#fff',8,{rot:-.04,s:k,j:10});strip('MÁGICO',540,420,190,C.yel,C.red,9,{rot:.04,s:pop(t,m+.12),j:12})}})},'up');
// S7 thousands of lights, music, angel wings
shot(st(7)-.08,(t,u,lt)=>{const a=w(7,'luces')-.2,b=w(7,'música')-.2,c=w(7,'ángel')-.25;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>bg(C.blue,{dots:.35}));
  L(.5,()=>{if(t>c)spr('wings',540,1180,560,{ay:.5,s:pop(t,c)})});
  L(.7,()=>{for(let r=0;r<4;r++)bulbs([[-40,230+r*90],[300,290+r*90],[700,240+r*90],[1120,300+r*90]],t,seg(t,a,a+.6+r*.1),.8,r,{chase:1})});
  L(1,()=>potty(540,1620,760,t,{lit:1,chase:1}));
  L(1.05,()=>{if(t>b)for(let i=0;i<5;i++){const k=seg(t,b+i*.12,b+1.6+i*.12);if(k>0&&k<1)note(lerp(i%2?820:260,i%2?980:90,k),lerp(1200,650,k),.8,[C.yel,'#fff',C.pink][i%3],Math.sin(t*5+i)*.2)}
    const ks=[[a,'MILES DE LUCES',C.yel,C.ink],[b,'MÚSICA',C.red,'#fff'],[c,'ALAS DE ÁNGEL','#fff',C.ink]];ks.forEach(([t0,s,b1,f],i)=>{const k=pop(t,t0);if(k>0)strip(s,540,690+i*130-(t>c&&i<2?0:0),88,b1,f,30+i,{rot:(i-1)*.04,s:k})})})},'side');
// S8 open the door: a song plays
shot(st(8)-.1,(t,u,lt)=>{const o=w(8,'abres')-.1,s=w(8,'suena')-.1;setCam(cam(u,[540,960,1.0],[540,980,1.12]));shake(t,s,16);L(.25,()=>bg(C.green,{rays:'rgba(0,0,0,.08)',ra:Q(t,12)*.1,ry:1100}));
  L(1,()=>potty(540,1600,950,t,{open:t>o,lit:1}));
  L(1.1,()=>{if(t>s){for(let i=0;i<7;i++){const k=((t-s)*.7+i/7)%1;note(540+Math.sin(i*2.1+k*4)*300,1150-k*800,.6+.5*(1-k),[C.ink,C.red,C.blue][i%3],Math.sin(t*6+i)*.25)}const k=pop(t,s);if(k>0)strip('♪ SUENA UNA CANCIÓN ♪',540,330,92,C.ink,C.yel,11,{rot:-.03,s:k})}})},'cut');
// S9 the turn: the nice part
shot(st(9)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.25],x=>x));L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3);const gr=g.createRadialGradient(540,1050,60,540,1050,700);gr.addColorStop(0,'rgba(255,143,179,.45)');gr.addColorStop(1,'rgba(255,143,179,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>{heart(540,1050,pop(t,st(9)+.1,.4)*5.2*(1+.04*Math.sin(t*8)),C.red)});L(1.1,()=>{const k=pop(t,w(9,'bonito')-.15);if(k>0)strip('LO BONITO',540,420,180,C.yel,C.ink,3,{rot:-.04,s:k,j:12})})});
// S10 people arrive with peanut butter and jelly
shot(st(10)-.08,(t,u,lt)=>{const pb=w(10,'cacahuate')-.3,je=w(10,'mermelada')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.25)',ra:Q(t,12)*.08,ry:1000}));
  L(.6,()=>potty(880,1400,620,t,{lit:1,chase:1}));
  L(.9,()=>{const k=out(seg(Q(t,12),st(10),st(10)+.9));visitor(lerp(-300,330,k),1900,900,t,{seed:1})});
  L(1.05,()=>{const a=pop(t,pb),b=pop(t,je);if(a>0){spr('jar',300,560,300,{ay:.5,s:a,rot:-.08});strip('CACAHUATE',300,780,78,C.ink,'#fff',13,{rot:-.03,s:a})}if(b>0){spr('jelly',800,560,300,{ay:.5,s:b,rot:.08});strip('MERMELADA',780,780,78,C.red,'#fff',14,{rot:.04,s:b})}})});
// S11 donated: backpacks with food for kids
shot(st(11)-.08,(t,u,lt)=>{const m=w(11,'mochilas')-.2,n=w(11,'niños')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>bg(C.red,{dots:.35}));
  L(.8,()=>{const k=out(seg(Q(t,12),st(11),m));for(let i=0;i<3;i++){const kk=seg(k,i*.2,.6+i*.2);if(kk>0&&kk<1)spr(i%2?'jelly':'jar',lerp(200+i*300,540,kk),lerp(400,1250,kk)-Math.sin(kk*Math.PI)*300,150,{ay:.5,rot:kk*6,sh:6})}});
  L(1,()=>{spr('backpack',540,1500,600,{rot:jit(3,t,.02),s:1+.05*Math.sin(Q(t,12)*12)*seg(t,m,m+.5)*(1-seg(t,m+.5,m+1))});
    if(t>n){for(let i=0;i<4;i++){const k=pop(t,n+i*.1);if(k>0)spr('backpack',[120,960,190,890][i],[900,920,1650,1660][i],[300,300,260,260][i],{s:k,rot:(R(i)-.5)*.2,flip:i%2})}}});
  L(1.1,()=>{const k=pop(t,n);if(k>0)strip('PARA NIÑOS',540,320,150,C.yel,C.ink,15,{rot:-.04,s:k,j:10})})},'up');
// S12 tons, according to the family
shot(st(12)-.08,(t,u,lt)=>{const tn=w(12,'toneladas')-.2;setCam(cam(u,[540,1000,1.0],[540,940,1.1]));shake(t,tn+.1,24);L(.25,()=>bg(C.pink,{dots:.3}));
  L(1,()=>{const n=Math.floor(seg(t,st(12),tn+.3)*5);for(let i=0;i<=n;i++)box([540,250,830,400,700][i],[1700,1760,1740,1240,1220][i],[1.3,1,1.05,.95,.95][i],pop(t,st(12)+i*.25),(R(i)-.5)*.08,i)});
  L(1.1,()=>{const k=pop(t,tn);if(k>0){strip('VARIAS TONELADAS',540,360,130,C.ink,C.yel,16,{rot:-.03,s:k,j:10});at(540,500,.03,k,()=>T('según la familia',0,20,58,C.ink,{f:'Marker'}))}})},'side');
// S13 ten Christmases, and yes: it works
shot(st(13)-.08,(t,u,lt)=>{const f=w(13,'funciona')-.15;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.blue,{dots:.3}));if(t<f)L(.3,()=>snow(t,40));
  L(.7,()=>{const yr=2017+Math.min(9,Math.floor(seg(t,st(13),w(13,'navidades')+.2)*9.99));calendar(t<f?540:840,t<f?700:620,t<f?1.25:.7,'AÑO',String(yr),{rot:-.05});if(t<f){const k=pop(t,w(13,'diez')-.1);if(k>0)strip('10 NAVIDADES',540,1080,120,C.yel,C.ink,17,{rot:.03,s:k})}});
  L(1,()=>{if(t>=f-.25)potty(650,1700,900,t,{open:t>f,lit:1,s:pop(t,f-.25)})});
  L(1.1,()=>{stamp('Y SÍ: FUNCIONA',540,330,110,C.red,f+.1,t,-.08)});
  T(SRC,540,1885,30,'#fff',{f:'Mono',w:700})},'cut');
// S14 question: would you take the photo… or would it gross you out?
shot(st(14)-.1,(t,u,lt)=>{const o=w(14,'cosa')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.yel,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg('#0E1230',{dots:0});stars(30,t);g.restore()});
  L(.9,()=>potty(300,960,620,t,{lit:1,chase:1}));
  L(1,()=>{visitor(780,1900,820,t,{seed:4,flip:true,s:1})});
  L(1.05,()=>{const a=pop(t,w(14,'foto')-.25,.2),b=pop(t,o,.2);if(a>0)strip('¿LA FOTO?',600,220,150,C.ink,'#fff',2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O TE DA COSA?',540,1040,130,C.red,'#fff',7,{rot:.02,s:b,j:9})});
  T(SRC,540,1170,28,C.ink,{f:'Mono',w:700})},'cut');
CY[14]=1340;CY[12]=1560;CY[2]=1580;CY[13]=1300;CY[3]=1800;CY[10]=1180;CY[4]=1580;

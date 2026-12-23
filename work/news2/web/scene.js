// "La capibara que volvió sola" — Pai, Tailandia, 16–19 dic 2026 (Khaosod English, Must Share News)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: Khaosod English · Must Share News';
// ---------- captions: whole sentence on paper strips, current word highlighted ----------
const DISP={'Kapí.':'Kapi.'};
const CH=[];P.forEach((_,i)=>{let c=null;byP[i].forEach(q=>{const d=DISP[q.w]??q.w;if(!c){c={ws:[],p:i};CH.push(c)}c.ws.push({d,s:q.s});if(/[.?…]$/.test(d)&&!/^…/.test(d))c=null})});
CH.forEach(c=>c.a=c.ws[0].s);CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={};// per-phrase caption y override
function caps(t){const c=CH.find(c=>t>=c.a-.05&&t<c.b-.03);if(!c)return;const sz=68,o={};const lines=[[]];let lw=0;
  c.ws.forEach(x=>{const s=x.d.toUpperCase(),ww=tw(s+' ',sz);if(lw+ww>840&&lines[lines.length-1].length){lines.push([]);lw=0}lines[lines.length-1].push({...x,s,ww});lw+=ww});
  const cur=c.ws.filter(x=>x.s<=t+.03).length-1;let k=0;const y0=(CY[c.p]??1560)-(lines.length-1)*44;const zi=lerp(1.08,1,out(seg(t,c.a-.05,c.a+.08)));
  lines.forEach((ln,li)=>{const tot=ln.reduce((a,x)=>a+x.ww,0)-tw(' ',sz);const y=y0+li*88;at(W/2,y,(R(li+c.p)-.5)*.02,zi,()=>{piece(0,-sz*.33,tot+40,sz*1.18,'#fff',c.p*5+li,{j:5,sh:8});let x=-tot/2;
    ln.forEach(q=>{const on=k===cur;const ww=tw(q.s,sz);if(on){g.fillStyle=C.yel;g.fillRect(x-6,-sz*.86,ww+12,sz*1.06)}T(q.s,x,0,sz,on?C.ink:'#2b2b2f',{al:'left'});x+=q.ww;k++})})})}
setEnd(END,caps);
// ---------- set pieces ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
// capybara walking: stepped bob on 12 fps
const capy=(x,y,h,t,o={})=>spr('capy',x,y-Math.abs(Math.sin(Q(t,12)*9))*h*(o.walk??0)*.05,h,{flip:o.flip,rot:(o.rot||0)+(o.walk?Math.sin(Q(t,12)*9)*.03:0),s:o.s??1,sh:o.sh});
// rescuer with a rotating siren for a head (head cut in prep)
function siren(x,y,s,t){at(x,y,0,s,()=>{const a=Q(t,12)*7;g.save();g.globalAlpha=.55;g.fillStyle='rgba(255,60,40,.6)';for(const d of[0,Math.PI]){g.beginPath();g.moveTo(0,-70);g.arc(0,-70,520,a+d-.22,a+d+.22);g.fill()}g.restore();
  g.fillStyle='#222';g.fillRect(-78,-14,156,30);g.fillStyle='#fff';g.beginPath();g.roundRect(-74,-28,148,22,6);g.fill();
  for(const[c,q]of[['#fff',10],[C.red,0]]){g.fillStyle=c;g.beginPath();g.ellipse(0,-40,62+q,60+q,0,Math.PI,0);g.fill();g.fillRect(-62-q,-42,124+2*q,18)}g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(-22,-66,12,20,-.5,0,7);g.fill()})}
function resc(n,x,y,h,t,o={}){at(x,y,(o.rot||0)+jit((o.seed||0)+1,t,.006),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});siren(0,-h+h*.02+Math.sin(t*5+(o.seed||0))*h*.006,h/900,t)})}
function beam(x,y,ang,len,t){g.save();g.globalAlpha=.32+.06*Math.sin(t*20);g.fillStyle='#FFF6B0';g.translate(x,y);g.rotate(ang);g.beginPath();g.moveTo(0,0);g.lineTo(len,-len*.28);g.lineTo(len,len*.28);g.closePath();g.fill();g.restore()}
function moon(x,y,r){g.fillStyle=C.paper;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='rgba(0,0,0,.08)';g.beginPath();g.arc(x-r*.3,y-r*.2,r*.2,0,7);g.arc(x+r*.25,y+r*.3,r*.13,0,7);g.fill()}
function stars(n,t){for(let i=0;i<n;i++){const s=2+R(i)*5*(.6+.4*Math.sin(t*3+i));g.fillStyle=C.paper;g.fillRect(R(i+3)*W,R(i+9)*900,s,s)}}
function waves(y,t,col=C.blue,amp=26){for(let r=0;r<3;r++){g.fillStyle=r%2?'#fff':col;g.beginPath();g.moveTo(-200,H+200);for(let x=-200;x<=W+200;x+=30)g.lineTo(x,y+r*70+Math.sin(x*.012+Q(t,12)*3+r)*amp);g.lineTo(W+200,H+200);g.closePath();g.fill()}}
function poster(x,y,s,t,rot=0,id=1){at(x,y,rot,s,()=>{piece(0,0,560,760,C.paper,id,{j:6,sh:16});T('SE BUSCA',0,-250,130,C.red);g.save();g.beginPath();g.rect(-230,-200,460,330);g.clip();g.fillStyle='#d8d5cc';g.fillRect(-230,-200,460,330);spr('capy',0,120,300,{sh:0});g.restore();g.strokeStyle=C.ink;g.lineWidth=4;g.strokeRect(-230,-200,460,330);T('CAPIBARA',0,225,78,C.ink);T('responde a «Nong Kapi»',0,300,46,'#444',{f:'Marker'})})}
function xmark(x,y,s,k){if(k<=0)return;mark([[x-110*s,y-110*s],[x+110*s,y+110*s]],seg(k,0,.5),26*s,C.red);mark([[x+110*s,y-110*s],[x-110*s,y+110*s]],seg(k,.5,1),26*s,C.red)}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('ANIMALES',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Capibara perdida','vuelve sola a casa','tras casi cuatro días'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,90,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-84,(ww+14)*k,104);T(s,-416,y,90,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle='#BDBAB0';g.fillRect(10,30,406,420);spr('capy',213,420,270,{sh:6});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,26,'#555',{f:'Mono',w:700})}
function bubble(x,y,ww,s,k,id){at(x,y,jit(id,0,.02),k,()=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(-ww/2+7,-52,ww,110,26);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-ww/2,-60,ww,110,26);g.fill();T(s,0,12,50,C.ink,{w:800})})}
// ---------- S0 hook: escaped… and came back ----------
shot(0,(t,u,lt)=>{const r=w(0,'regresó')-.1;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,r,20);
  L(.25,()=>bg(t<r?C.red:C.blue,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.12,ry:1000}));
  L(.5,()=>{if(t<r)big('SE ESCAPÓ',300,780,C.paper,t,.02,{size:240});else big('Y VOLVIÓ SOLITA',300,820,C.yel,t,r,{size:220})});
  L(.9,()=>spr('house',250,1420,720,{rot:-.02}));
  L(1,()=>{const k=t<r?out(seg(Q(t,12),.2,r)):1-out(seg(Q(t,12),r+.05,en(0)+.2));capy(lerp(330,880,k),1520,300,t,{walk:1,flip:t>=r})});
});
// S1 "Como si nada."
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,940,1.0],[540,900,1.14]));L(.2,()=>bg(C.yel,{rays:'rgba(240,58,34,.85)',ra:.1+Q(t,12)*.2,ry:900,n:14,dots:.18}));
  L(1,()=>spr('capy',540,1450,560,{rot:jit(3,t,.015)}));L(1.1,()=>{const k=pop(t,st(1)-.05);if(k>0)strip('COMO SI NADA',540,420,170,C.ink,C.yel,5,{rot:-.05,s:k,j:12})})});
// S2 newspaper + stamp + place
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.1,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>at(540+(1-k)*300,880+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.6)));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1160,150,C.red,ts,t,-.13);const p=pop(t,w(2,'pai')-.08);if(p>0)strip('PAI, TAILANDIA',540,300,120,C.yel,C.ink,9,{rot:.04,s:p,j:10})})},'up');
// S3 16 Dec: two capybaras leave a house
shot(st(3)-.1,(t,u,lt)=>{const e=w(3,'salieron')-.1;setCam(cam(u,[540,1000,1.15],[540,960,1.0]));L(.25,()=>bg(C.blue,{dots:.45}));
  L(.6,()=>spr('house',540,1500,900));L(.8,()=>{const k=out(seg(Q(t,12),e,e+1.1));capy(lerp(470,90,k),1640,260,t,{walk:k>0&&k<1,flip:true});capy(lerp(610,990,k),1660,270,t,{walk:k>0&&k<1})});
  L(1.1,()=>{const k=pop(t,st(3)+.02,.3);if(k>0)calendar(800,520,k*1.2,'DIC','16',{rot:.06})})},'side');
// S4 night call: volunteers
shot(st(4)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>{bg('#0E1230',{dots:.25});stars(40,t);moon(840,300,90)});
  L(.6,()=>{spr('clock',260,700,420,{rot:jit(2,t,.05,12)});const k=pop(t,st(4)+.05);if(k>0)strip('1:30 A.M.',260,820,96,C.yel,C.ink,4,{rot:-.05,s:k})});
  L(1,()=>{const k=out(seg(Q(t,12),w(4,'llamaron')-.2,w(4,'rescatistas')+.3));resc('rescuer',lerp(1400,330,k),1900,880,t,{seed:1});resc('rescuer2',lerp(1700,760,k),1900,850,t,{seed:2});beam(lerp(1700,760,k)+60,1450,-.5,700,t)})});
// S5 one caught — so big people thought it was a person
shot(st(5)-.08,(t,u,lt)=>{const p=w(5,'persona')-.12;setCam(cam(u,[540,1000,1.0],[540,960,1.12]));L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.25)',ra:Q(t,12)*.06,ry:900,dots:.2}));shake(t,w(5,'atraparon'),18);
  L(1,()=>{resc('rescuer',540,1980,1250,t,{seed:3});capy(540,1420,330,t,{rot:-.06+jit(5,t,.02)})});
  L(1.1,()=>{const k=pop(t,w(5,'grande')-.1);if(k>0)strip('TAN GRANDE…',540,260,120,C.ink,'#fff',2,{rot:-.03,s:k});if(t>w(5,'redes')-.1){bubble(260,470,380,'¿Es un señor?',pop(t,w(5,'redes')-.1),41);bubble(800,600,360,'¿¡Qué carga!?',pop(t,w(5,'creyeron')),42)}const q=pop(t,p);if(q>0)stamp('¿UNA PERSONA?',540,1180,110,C.red,p,t,.08)})});
// S6 the other… vanished
shot(st(6)-.08,(t,u,lt)=>{const d=w(6,'desapareció')-.1;setCam(cam(u,[540,960,1.0],[540,960,1.12]));L(.25,()=>bg(C.yel,{dots:.3}));
  L(1,()=>{if(t<d+.25)capy(540,1300,400,t,{s:1-seg(t,d,d+.25)});else{poster(540,980,pop(t,d+.2),t,-.04,3)}});
  L(1.1,()=>{if(t>d)mark(ring(540,1300,300,110),seg(t,d,d+.4),12,C.red)})});
// S7 search by land, water, two drones
shot(st(7)-.08,(t,u,lt)=>{const dr=w(7,'drones')-.4;setCam(cam(u,[540,960,1.0],[540,900,1.1]));L(.25,()=>bg('#3C8DDB',{dots:.3}));
  L(.6,()=>{spr('bush',160,1330,520);spr('bush',950,1310,460,{flip:true})});
  L(.8,()=>{const k=out(seg(Q(t,12),w(7,'agua')-.3,w(7,'agua')+.4));spr('boat',lerp(-300,560,k),1440+Math.sin(t*3)*8,300,{rot:Math.sin(t*2)*.03});waves(1460,t)});
  L(.9,()=>{const k=out(seg(Q(t,12),st(7),st(7)+.5));resc('rescuer2',lerp(-200,250,k),1300,640,t,{seed:4});spr('binoc',lerp(-200,250,k)+40,800,170,{rot:-.1})});
  L(1.05,()=>{for(let i=0;i<2;i++){const k=out(seg(Q(t,12),dr+i*.15,dr+.6+i*.15));spr('drone',lerp(i?1500:-400,i?780:330,k),430+i*170+Math.sin(t*6+i)*16,230,{ay:.5,rot:Math.sin(t*4+i)*.06})}const k=pop(t,dr+.3);if(k>0)strip('DOS DRONES',540,820,110,C.ink,'#fff',6,{rot:.03,s:k})})});
// S8 "Nada." — quiet, dark
shot(st(8)-.15,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,960,1.06],x=>x));tint(.85);L(.25,()=>{bg('#141418',{dots:.2});stars(26,t);moon(540,520,70)});
  L(.8,()=>spr('bush',540,1500,520,{rot:Math.sin(t*1.5)*.01}));L(1,()=>big('NADA.',820,500,C.paper,t,st(8)-.05,{size:240}))},'cut');
// S9 day one, two, three
shot(st(9)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,960,1.1]));L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.12)',ra:Q(t,12)*.1,ry:1000}));
  const ks=[w(9,'día'),w(9,'dos'),w(9,'tres')];L(.7,()=>ks.forEach((k0,i)=>{const k=pop(t,k0-.08);if(k>0)poster(220+i*320,620+(i%2)*120,k*.52,t,(R(i)-.5)*.2,10+i)}));
  L(1,()=>ks.forEach((k0,i)=>{const k=pop(t,k0-.08);if(k>0)calendar(220+i*320,1150,k*.85,'DÍA',String(i+1),{rot:(R(i+4)-.5)*.2,id:20+i})}))},'side');
// S10 the turn
shot(st(10)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.3],x=>x));L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3);const gr=g.createRadialGradient(540,1150,60,540,1150,700);gr.addColorStop(0,'rgba(255,225,0,.35)');gr.addColorStop(1,'rgba(255,225,0,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>spr('door',540,1650,900));L(1.1,()=>{const k=pop(t,w(10,'mejor')-.15);if(k>0)strip('LO MEJOR',540,420,180,C.yel,C.ink,3,{rot:-.04,s:k,j:12})})});
// S11 19 Dec, near midnight, it walks back home alone
shot(st(11)-.08,(t,u,lt)=>{const v=w(11,'volvió')-.2,so=w(11,'sola')-.04;setCam(cam(u,[540,960,1.0],[560,1000,1.12]));shake(t,so+.08,26);L(.25,()=>{bg('#16245E',{dots:.3});stars(30,t);moon(160,260,70)});
  L(.7,()=>spr('house',560,1500,1000));
  L(.95,()=>{const k=out(seg(Q(t,12),v,so));capy(lerp(1350,660,k),1640,300,t,{walk:k>0&&k<1,flip:true})});
  L(1.1,()=>{const k=pop(t,st(11)+.02);if(k>0&&t<v+.4)strip('19 DIC · 11:41 P.M.',540,330,100,C.yel,C.ink,7,{rot:-.03,s:k});stamp('SOLA',540,620,220,C.red,so,t,-.1)})},'up');
// S12 no drones, no rescuers, no map
shot(st(12)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.green,{dots:.3}));
  const it=[['drone',w(12,'drones'),540,520,300],['rescuer',w(12,'rescatistas'),270,1350,560],['map',w(12,'mapa'),790,1200,300]];
  L(1,()=>it.forEach(([n,k0,x,y,h],i)=>{const k=pop(t,k0-.25);if(k<=0)return;if(n==='rescuer')resc(n,x,y,h,t,{s:k,seed:7});else spr(n,x,y,h,{ay:.5,s:k,rot:(R(i)-.5)*.15});xmark(x,n==='rescuer'?y-h*.5:y,n==='rescuer'?1.2:1.1,seg(t,k0+.05,k0+.35))}));
  L(1.05,()=>capy(560,1830,260,t,{walk:1,flip:true}))});
// S13 its name, and nobody knows where it went
shot(st(13)-.08,(t,u,lt)=>{const n=w(13,'nadie')-.1;setCam(cam(u,[540,960,1.0],[540,920,1.1]));L(.25,()=>bg(C.pink,{dots:.25}));
  L(.6,()=>{if(t>n){spr('map',540,700,620,{ay:.5,rot:-.05});const pts=[];for(let i=0;i<=14;i++)pts.push([250+i*36+Math.sin(i*1.7)*60,860-Math.sin(i*.9)*170-i*8]);mark(pts,seg(t,n,n+1.4),9,C.red);const k=pop(t,n+1.2);if(k>0)at(780,560,0,k,()=>T('?',0,60,220,C.red,{f:'Marker'}))}});
  L(1,()=>{spr('capy',540,1450,470,{rot:jit(5,t,.012)});const k=pop(t,w(13,'llama')-.05);if(k>0)strip('NONG KAPI',540,t>n?1030:420,140,C.yel,C.ink,8,{rot:.04,s:k,j:10})});
  T(SRC,540,1885,30,C.ink,{f:'Mono',w:700})},'side');
// S14 question: drones… or leave the door open?
shot(st(14)-.1,(t,u,lt)=>{const o=w(14,'dejado')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.yel,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg(C.blue,{rays:'rgba(255,255,255,.1)',ry:520,ra:Q(t,12)*.1,dots:0});g.restore()});
  L(1,()=>{spr('drone',300,560+Math.sin(t*6)*14,300,{ay:.5,rot:Math.sin(t*4)*.05});spr('drone',800,480+Math.sin(t*6+1)*14,240,{ay:.5,rot:-Math.sin(t*4)*.05});if(t>o-.2)spr('door',760,1820,700,{s:pop(t,o-.2)});capy(320,1820,300,t,{walk:t>o?1:0})});
  L(1.05,()=>{const a=pop(t,w(14,'buscado')-.2,.2),b=pop(t,o+.1,.2);if(a>0)strip('¿CON DRONES?',540,250,140,C.ink,'#fff',2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O LA PUERTA ABIERTA?',540,1040,110,C.red,'#fff',7,{rot:.02,s:b,j:9})});
  T(SRC,540,1885,28,C.ink,{f:'Mono',w:700})},'cut');
CY[14]=1340;CY[12]=1620;CY[2]=1580;CY[5]=1700;

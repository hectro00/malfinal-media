// "La superluna de Navidad" — luna llena más cercana desde 2018 (NatGeo 17 dic, TIME 21 dic, IFLScience 17 dic, Sky at Night, The Independent 24 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: National Geographic · TIME · IFLScience · Sky at Night';
// ---------- captions ----------
const DISP={};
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
const NIGHT='#141A3A';
function glow(x,y,r,a=.5,col='255,246,200'){const gr=g.createRadialGradient(x,y,r*.3,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
// moon: photo cut-out centred at (x,y) with diameter d
function moon(x,y,d,t,o={}){if(o.glow!==false)glow(x,y,d*(o.gr||1.05),o.ga??.45);spr('moon',x,y+d*.5,d,{ay:1,sh:o.sh??10,rot:(o.rot||0)+jit(o.seed||3,t,.01)})}
function stars(t,n=40,top=0,bot=H){for(let i=0;i<n;i++){const x=R(i*2.1)*W,y=top+R(i*3.7)*(bot-top),k=.5+.5*Math.sin(t*3+i);at(x,y,0,.5+.5*k,()=>{g.fillStyle='#fff';g.beginPath();for(let j=0;j<8;j++){const r=j%2?3:12;g.lineTo(Math.cos(j*.785)*r,Math.sin(j*.785)*r)}g.fill()})}}
// person with a moon for a head (channel signature)
function mperson(n,x,y,h,t,o={}){at(x,y,jit((o.seed||0)+1,t,.008),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});const d=h*.26;moon(0,-h-d*.38,d,t,{glow:false,sh:4,rot:o.look||0,seed:(o.seed||0)+5})})}
function xtree(x,y,h){at(x,y,0,h/600,()=>{g.fillStyle='#6B4A1E';g.fillRect(-30,-60,60,60);g.fillStyle='#1E7A3A';for(let i=0;i<3;i++){const b=-60-i*150,wd=260-i*60;g.beginPath();g.moveTo(-wd,b);g.lineTo(wd,b);g.lineTo(0,b-230);g.closePath();g.fill()}for(let i=0;i<9;i++){g.fillStyle=[C.red,C.yel,'#fff'][i%3];g.beginPath();g.arc((R(i*3)-.5)*300*(1-i/12),-100-i*50,14,0,7);g.fill()}g.fillStyle=C.yel;g.beginPath();for(let j=0;j<10;j++){const r=j%2?18:44;g.lineTo(Math.cos(j*.628-1.57)*r,-560+Math.sin(j*.628-1.57)*r)}g.fill()})}
function globe(x,y,d,t){spr('router',x,y+d*.5,d,{ay:1,rot:Q(t,12)*.05})}
function city(y,col='#0A0D20'){g.fillStyle=col;for(let i=0;i<14;i++){const x=-40+i*82,hh=120+R(i*5.3)*260;g.fillRect(x,y-hh,74,hh+400);g.fillStyle='rgba(255,225,0,.6)';for(let r=0;r<4;r++)for(let c=0;c<2;c++)if(R(i*9+r*3+c)>.55)g.fillRect(x+12+c*30,y-hh+20+r*50,16,22);g.fillStyle=col}g.fillRect(-W,y,W*3,H)}
function brain(x,y,s,t){at(x,y,Math.sin(t*4)*.04,s,()=>{g.fillStyle='#F7A8C4';g.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,r=1+.08*Math.sin(a*9);g.lineTo(Math.cos(a)*200*r,Math.sin(a)*140*r-(Math.sin(a)<0?20:0))}g.closePath();g.fill();
  g.strokeStyle='#C2577E';g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(0,-150);g.bezierCurveTo(30,-80,-30,-20,0,60);g.stroke();for(let i=0;i<5;i++){g.beginPath();const xx=-150+i*70;g.moveTo(xx,-80);g.quadraticCurveTo(xx+40,-20,xx,40);g.stroke()}
  g.fillStyle='#F7A8C4';g.fillRect(-26,120,52,80)})}
function snow(t,n=34){for(let i=0;i<n;i++){const x=(R(i)*W+Math.sin(t+i)*30),y=((R(i+4)*H+Q(t,12)*120*(1+R(i)))%H);at(x,y,t+i,.6+R(i+2)*.8,()=>{g.strokeStyle='#fff';g.lineWidth=5;for(let j=0;j<3;j++){g.rotate(1.047);g.beginPath();g.moveTo(-18,0);g.lineTo(18,0);g.stroke()}})}}
function orbit(cx,cy,rx,ry,col='rgba(255,255,255,.7)'){g.strokeStyle=col;g.lineWidth=6;g.setLineDash([18,16]);g.beginPath();g.ellipse(cx,cy,rx,ry,0,0,7);g.stroke();g.setLineDash([])}
function arrow(x0,y0,x1,y1,col){g.strokeStyle=col;g.fillStyle=col;g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();const a=Math.atan2(y1-y0,x1-x0);g.beginPath();g.moveTo(x1+Math.cos(a)*30,y1+Math.sin(a)*30);g.lineTo(x1+Math.cos(a+2.4)*44,y1+Math.sin(a+2.4)*44);g.lineTo(x1+Math.cos(a-2.4)*44,y1+Math.sin(a-2.4)*44);g.closePath();g.fill()}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('CIENCIA',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['La luna llena más','cercana desde','2018'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,82,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,82,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle=NIGHT;g.fillRect(10,30,406,420);moon(213,230,280,t,{ga:.3});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,22,'#555',{f:'Mono',w:700})}
// ---------- S0 hook: the moon came closer… just before Christmas ----------
shot(0,(t,u,lt)=>{const na=w(0,'navidad')-.2,ac=w(0,'acercó')-.1;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,na,16);
  L(.25,()=>{bg(C.blue,{rays:'rgba(0,0,0,.12)',ra:Q(t,12)*.12,ry:1000});stars(t,30,0,1200)});
  L(.5,()=>{if(t<na)big('LA LUNA SE ACERCÓ',300,920,C.paper,t,.02,{size:170});else big('¡ANTES DE NAVIDAD!',300,960,C.yel,t,na,{size:160})});
  L(.8,()=>{globe(540,1650,520,t)});
  L(1,()=>{const k=out(seg(Q(t,12),ac,ac+1.2));moon(lerp(880,560,k),lerp(560,950,k),lerp(260,520,k),t)});
  L(1.1,()=>{const k=pop(t,na,.35);if(k>0)at(170,1700,-.08,k,()=>xtree(0,0,560))})});
// S1 "Como regalo."
shot(st(1)-.1,(t,u,lt)=>{const re=w(1,'regalo')-.25;setCam(cam(u,[540,960,1.0],[540,930,1.12]));L(.2,()=>bg(C.pink,{rays:'rgba(255,255,255,.35)',ra:Q(t,12)*.2,ry:1250,n:14}));
  L(.8,()=>{const k=out(seg(Q(t,12),re,re+.5));moon(540,lerp(1300,720,k),lerp(200,520,k),t)});
  L(1,()=>{spr('gift',540,1760,560,{rot:jit(2,t,.02)})});
  L(1.1,()=>{const k=pop(t,re);if(k>0){strip('COMO REGALO',540,300,170,C.ink,C.yel,5,{rot:-.05,s:k,j:12});confetti(t-re,40)}})});
// S2 newspaper + stamp + date
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.1,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>at(540+(1-k)*300,880+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.6)));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1160,150,C.red,ts,t,-.13);const p=pop(t,w(2,'veintitrés')-.08);if(p>0)calendar(900,150,p*.55,'DIC','23',{rot:.08})})},'up');
// S3 supermoon: full moon + very close (orbit diagram)
shot(st(3)-.1,(t,u,lt)=>{const su=w(3,'superluna')-.15,ll=w(3,'llena')-.2,ce=w(3,'cerquita')-.25;setCam(cam(u,[540,980,1.0],[540,960,1.08]));L(.25,()=>{bg(NIGHT,{dots:.2});stars(t,40)});
  L(.6,()=>orbit(540,1000,330,230));
  L(.9,()=>{globe(540,1000,300,t);const a=lerp(-2.2,0,out(seg(Q(t,12),st(3),ce+.3)));const r=t>ce?lerp(1,.62,out(seg(t,ce,ce+.4))):1;moon(540+Math.cos(a)*330*r,1000+Math.sin(a)*230*r,t>ll?240:200,t,{ga:t>ll?.6:.2})});
  L(1.1,()=>{const a=pop(t,su);if(a>0)strip('SUPERLUNA',540,280,170,C.yel,C.ink,4,{rot:-.04,s:a,j:12});const b=pop(t,ll);if(b>0)strip('LUNA LLENA',300,560,100,'#fff',C.ink,6,{rot:.05,s:b});const c=pop(t,ce);if(c>0){strip('¡MUY CERCA!',780,560,100,C.red,'#fff',7,{rot:-.05,s:c});arrow(780,640,760,900,C.red)}})},'side');
// S4 the closest since 2018: calendar flips
shot(st(4)-.1,(t,u,lt)=>{const di=w(4,'dieciocho')-.4;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,di+.1,14);L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.12)',ra:Q(t,12)*.1,ry:900}));
  L(.8,()=>{const yrs=['2026','2025','2024','2023','2022','2021','2020','2019','2018'];const k=Math.floor(clamp(seg(Q(t,12),st(4),di+.1))*8.99);calendar(540,1000,1.6,'AÑO',yrs[k],{rot:jit(3,t,.02)})});
  L(1,()=>{moon(860,420,260,t,{ga:.3})});
  L(1.1,()=>{const k=pop(t,di+.15);if(k>0)strip('LA MÁS CERCANA DESDE 2018',540,1340,90,C.yel,C.ink,8,{rot:-.03,s:k,j:10})})},'cut');
// S5 Cold Moon… ideal for ponche
shot(st(5)-.1,(t,u,lt)=>{const fr=w(5,'fría')-.25,po=w(5,'ponche')-.3;setCam(cam(u,[540,960,1.0],[540,920,1.1]));L(.25,()=>{bg('#8FD3FF',{dots:.2});snow(t)});
  L(.8,()=>{moon(540,700,520,t,{ga:.3});if(t>fr)at(540,960,0,pop(t,fr),()=>{g.fillStyle=C.red;g.fillRect(-260,-40,520,80);g.fillRect(150,-20,90,240);g.fillStyle='#fff';for(let i=0;i<6;i++)g.fillRect(-250+i*90,-40,40,80)})});
  L(1,()=>{const k=pop(t,po,.35);if(k>0)at(760,1720,-.05,k,()=>spr('mug',0,0,420,{}))});
  L(1.1,()=>{const a=pop(t,fr);if(a>0)strip('LUNA FRÍA',540,260,180,'#fff',C.blue,9,{rot:-.04,s:a,j:12});const b=pop(t,po);if(b>0)strip('IDEAL PARA EL PONCHE',540,1300,80,C.yel,C.ink,10,{rot:.04,s:b})})},'up');
// S6 a science magazine calculates: not this close on a Dec 24 since 1787
shot(st(6)-.1,(t,u,lt)=>{const yr=w(6,'setecientos')-.5,dic=w(6,'veinticuatro')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.green,{dots:.3}));
  L(.8,()=>{at(330,980,-.06,1,()=>{piece(0,0,470,640,'#F2EFE6',33,{j:5,sh:18});g.fillStyle=C.red;g.fillRect(-235,-320,470,90);T('CIENCIA',0,-250,72,'#fff');for(let r=0;r<4;r++){g.fillStyle='rgba(20,20,20,.45)';g.fillRect(-200,100+r*34,r===3?220:400,10)}g.save();g.beginPath();g.rect(-200,-210,400,290);g.clip();g.fillStyle=NIGHT;g.fillRect(-200,-280,400,330);moon(0,-65,220,t,{ga:.2});g.restore()})});
  L(1,()=>{const a=pop(t,st(6));if(a>0)at(540,250,.03,a,()=>T('según una revista de ciencia',0,20,76,C.ink,{f:'Marker'}));const d=pop(t,dic);if(d>0)calendar(820,820,d*.8,'DIC','24',{rot:.08})});
  L(1.1,()=>{const k=pop(t,yr,.35);if(k>0){strip('DESDE 1787',540,470,190,C.yel,C.red,11,{rot:-.04,s:k,j:12})}})},'side');
// S7 up to 30% brighter than the smallest full moon
shot(st(7)-.1,(t,u,lt)=>{const tr=w(7,'treinta')-.2,ch=w(7,'chiquita')-.25;setCam(cam(u,[540,960,1.0],[540,960,1.06]));L(.25,()=>{bg(NIGHT,{dots:.15});stars(t,30)});
  L(.8,()=>{const k=out(seg(Q(t,12),tr,tr+.4));moon(380,900,lerp(300,440,k),t,{ga:lerp(.3,.85,k),gr:1.4});const c=pop(t,ch,.3);if(c>0){g.globalAlpha=.55;moon(840,1000,220*c,t,{ga:.05,glow:false});g.globalAlpha=1}});
  L(1.1,()=>{const a=pop(t,tr);if(a>0)strip('+30% DE BRILLO',540,300,150,C.yel,C.ink,12,{rot:-.04,s:a,j:12});const b=pop(t,ch);if(b>0)strip('VS. LA MÁS CHIQUITA',780,1290,64,'#fff',C.ink,13,{rot:.05,s:b})})},'cut');
// S8 the turn (quiet): here comes the sad part
shot(st(8)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,1000,1.16],x=>x));tint(.45);L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3);glow(540,500,600,.18,'140,160,255')});
  L(1,()=>{mperson('man1',540,1900,1100,t,{seed:2,look:-.15})});
  L(1.1,()=>{const k=pop(t,w(8,'triste')-.15);if(k>0)strip('LO TRISTE',540,300,170,C.paper,C.ink,3,{rot:-.04,s:k,j:12})})},'cut');
// S9 to the naked eye, you barely notice
shot(st(9)-.1,(t,u,lt)=>{const no=w(9,'nota')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.08],x=>x));tint(.2);L(.25,()=>{bg('#2A2E4A',{dots:.15});stars(t,20)});
  L(.8,()=>{moon(300,900,330,t,{ga:.3,seed:4});moon(780,900,300,t,{ga:.25,seed:7});at(300,560,0,1,()=>T('SUPERLUNA',0,0,54,'#fff',{f:'Mono',w:700}));at(780,560,0,1,()=>T('NORMAL',0,0,54,'#fff',{f:'Mono',w:700}));if(t>no)T('≈',540,940,200,C.yel)});
  L(1.1,()=>{const k=pop(t,no);if(k>0)strip('CASI NO SE NOTA',540,1300,130,C.yel,C.ink,14,{rot:-.03,s:k,j:12})})},'up');
// S10 that's what astronomers say
shot(st(10)-.1,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.yel,{rays:'rgba(31,63,214,.8)',ra:.1+Q(t,12)*.2,ry:900,n:14,dots:.18}));
  L(.8,()=>{spr('telescope',300,1880,760,{flip:true})});
  L(1,()=>{mperson('man1',720,1900,1050,t,{seed:3,flip:true})});
  L(1.1,()=>{const k=pop(t,w(10,'astrónomos')-.25);if(k>0)strip('LOS ASTRÓNOMOS',540,300,128,C.ink,'#fff',15,{rot:-.04,s:k,j:12})})},'side');
// S11 huge at the horizon? your brain — an illusion
shot(st(11)-.1,(t,u,lt)=>{const ce=w(11,'cerebro')-.25,il=w(11,'ilusión')-.3;setCam(cam(u,[540,1000,1.0],[540,960,1.08]));
  L(.25,()=>{bg(t<ce?'#F08A5D':C.pink,{dots:.2})});
  L(.6,()=>{if(t<ce){moon(540,1150,760,t,{ga:.4,gr:1.2});city(1400)}else{moon(540,1150,300,t,{ga:.2});city(1400,'#3a2140')}});
  L(.9,()=>{if(t>ce)brain(540,700,pop(t,ce,.35)*1.3,t)});
  L(1.1,()=>{const a=pop(t,st(11));if(a>0&&t<ce)strip('¿ENORME?',540,300,170,C.yel,C.ink,16,{rot:-.04,s:a,j:12});const b=pop(t,ce);if(b>0&&t<il)strip('TU CEREBRO',540,300,160,'#fff',C.ink,17,{rot:.04,s:b,j:12});const c=pop(t,il);if(c>0)strip('ES UNA ILUSIÓN',540,300,140,C.red,'#fff',18,{rot:-.03,s:c,j:12})})},'up');
// S12 that's why your photo came out as a tiny dot
shot(st(12)-.1,(t,u,lt)=>{const pu=w(12,'puntito')-.3;setCam(cam(u,[540,960,1.0],[620,900,1.15]));L(.25,()=>bg(C.blue,{dots:.3}));
  L(.6,()=>{mperson('woman1',250,1900,1000,t,{seed:6,look:.15})});
  L(.9,()=>{at(700,1350,.06,1,()=>{spr('phone',0,0,820,{});g.fillStyle='#05060C';g.fillRect(-150,-740,300,620);if(t>pu-.2){g.fillStyle='#fff';g.beginPath();g.arc(30,-520,5,0,7);g.fill()}if(t>pu)mark(ring(30,-520,60,60),seg(t,pu,pu+.35),8,C.red)})});
  L(1.1,()=>{const k=pop(t,pu);if(k>0)strip('UN PUNTITO',540,280,170,C.yel,C.ink,19,{rot:-.04,s:k,j:12})})},'cut');
// S13 last supermoon of the year; the next, in January
shot(st(13)-.1,(t,u,lt)=>{const ul=w(13,'última')-.2,en_=w(13,'enero')-.3;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>{bg(C.red,{rays:'rgba(0,0,0,.12)',ra:Q(t,12)*.1,ry:1000});stars(t,16,0,800)});
  L(.8,()=>{moon(540,760,460,t,{ga:.35});if(t<en_)calendar(540,1350,1.1,'DIC','2026',{rot:-.04});else calendar(540,1350,1.1*pop(t,en_,.35),'ENE','2027',{rot:.05})});
  L(1.1,()=>{const a=pop(t,ul);if(a>0&&t<en_)strip('LA ÚLTIMA DEL AÑO',540,280,130,C.yel,C.ink,20,{rot:-.04,s:a,j:12});const b=pop(t,en_);if(b>0)strip('PRÓXIMA: ENERO',540,280,125,'#fff',C.ink,21,{rot:.04,s:b,j:12})})},'side');
// S14 question: giant… or just a little light bulb in the sky?
shot(st(14)-.1,(t,u,lt)=>{const gi=w(14,'gigante')-.3,fo=w(14,'foquito')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.3,()=>{bg(C.yel,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg(NIGHT,{dots:0});stars(t,20,0,950);moon(540,500,620*Math.max(.5,pop(t,gi,.35)),t,{ga:.5});g.restore()});
  L(1,()=>{const k=pop(t,fo,.35);if(k>0){at(540,1700,Math.sin(t*5)*.06,k,()=>{glow(0,-260,260,.6,'255,240,150');spr('bulb',0,0,460,{})})}});
  L(1.05,()=>{const a=pop(t,gi,.2),b=pop(t,fo,.2);if(a>0)strip('¿GIGANTE?',540,200,150,C.ink,'#fff',2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O UN FOQUITO?',540,1060,130,C.red,'#fff',7,{rot:.02,s:b,j:9})});
  T(SRC,540,1180,24,C.ink,{f:'Mono',w:700})},'cut');
CY[14]=1340;CY[2]=1580;CY[4]=1620;CY[6]=1640;CY[9]=1560;CY[11]=1640;CY[12]=1600;CY[13]=1700;CY[1]=1560;CY[3]=1560;CY[5]=1480;CY[0]=1560;CY[10]=1560;CY[7]=1600;CY[8]=1560;

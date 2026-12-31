// "Celular sin funda soltado desde casi el espacio" — Guinness World Records (29 dic) · ETV Bharat (30 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,NECK} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const LAST=P.length-1;const END=en(LAST)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SKY='#0B1238',GRASS='#3FA34D',ORA='#FF8A1F';
Object.assign(NECK,{worker:.5,woman:.5});
// ---------- captions ----------
const KEY=/celular|espacio|funda|funcionando|broma|guinness|china|inglaterra|cuatro|treinta|kilómetros|avión|tres|cincuenta|cero|soltaron|llanuras|este|equipo|tarde|bueno|rasguño|llamadas|fotos|video|récord|mundial|ojo|publicidad|marca|garantiza|aguante|techo|broma/i;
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
// screen face drawn inside the phone cut-out (centre of image, ~70% of width)
function scr(k,t,x,y,w,h,seed=0){const sw=w*.74,sh=h*.78,cx=x+w/2,cy=y+h/2;g.save();g.fillStyle=k==='off'?'#111':(k==='frost'?'#BFE6FF':'#2BC4FF');g.beginPath();g.roundRect(cx-sw/2,cy-sh/2,sw,sh,sw*.08);g.fill();
  if(k==='off'){g.restore();return}const u=sw/10;g.fillStyle=C.ink;g.strokeStyle=C.ink;g.lineCap='round';const bl=((t*.4+seed*.3)%1)<.05;
  if(k==='dizzy'){g.lineWidth=u*.35;for(const d of[-1,1]){g.beginPath();g.arc(cx+d*2.2*u,cy-u,u*.9,0,5);g.stroke()}g.beginPath();g.ellipse(cx,cy+2*u,u*.8,u*.6,0,0,7);g.fill()}
  else if(k==='shock'){for(const d of[-1,1]){g.beginPath();g.arc(cx+d*2.2*u,cy-u,u*.9,0,7);g.fill()}g.beginPath();g.ellipse(cx,cy+2.2*u,u*.9,u*1.2,0,0,7);g.fill()}
  else{for(const d of[-1,1]){g.beginPath();g.ellipse(cx+d*2.2*u,cy-u,u*.7,bl?u*.12:u*1,0,0,7);g.fill()}g.lineWidth=u*.45;g.beginPath();if(k==='flat'){g.moveTo(cx-1.6*u,cy+2*u);g.lineTo(cx+1.6*u,cy+2*u)}else g.arc(cx,cy+.6*u,2*u,.35,2.79);g.stroke();
    if(k==='happy'||k==='frost'){g.fillStyle=C.pink;for(const d of[-1,1]){g.beginPath();g.ellipse(cx+d*3.4*u,cy+.8*u,u*.8,u*.45,0,0,7);g.fill()}}}
  if(k==='frost'){g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<14;i++){g.beginPath();g.arc(cx-sw/2+R(i+seed)*sw,cy-sh/2+R(i+7+seed)*sh,u*(.2+R(i)*.4),0,7);g.fill()}}
  g.restore()}
const phone=(x,y,h,k,t,o={})=>spr('phone',x,y,h,{...o,over:(a,b,ww,hh)=>scr(k,t,a,b,ww,hh,o.seed||0)});
// person whose head is a phone (channel signature): x = feet centre, y = floor
function guy(b,x,y,h,k,t,o={}){const i=IM[b];if(!i)return;const ww=i.width*h/i.height,nx=((NECK[b]??.5)-.5)*ww*(o.flip?-1:1);
  at(x,y,(o.rot||0)+jit((o.seed||0)+1,t,.006),o.s??1,()=>{spr(b,0,0,h,{flip:o.flip,sh:o.sh});const bob=Math.sin(t*5+(o.seed||0))*h*.006;
    if(o.head)spr(o.head,nx,-h*.95+bob,h*(o.hs||.3),{rot:(o.hr||0)+jit((o.seed||0)+5,t,.03),sh:8});else phone(nx,-h*.93+bob,h*.36,k,t,{rot:(o.hr||0)+jit((o.seed||0)+5,t,.03),sh:8,seed:o.seed})})}
// cross-shaped carrier with 4 phones hanging at the arm tips + 2 little cameras
function carrier(x,y,s,t,o={}){at(x,y,o.rot||0,s,()=>{g.fillStyle=C.ink;g.fillRect(-330,-14,660,28);g.fillRect(-14,-170,28,340);piece(0,0,90,90,C.red,4,{j:3,sh:6});
  for(const[d,e] of[[-1,0],[1,0],[0,-1],[0,1]]){const px=d*330,py=e*170;if(o.drop&&o.drop>0)continue;g.fillStyle=C.ink;g.fillRect(px-4,py,8,60);phone(px,py+60+150,150,o.face||'happy',t,{ay:1,sh:6,seed:d*2+e})}
  for(const d of[-1,1])piece(d*150,-50,70,52,'#555',9+d,{j:2,sh:4,fn:()=>{g.fillStyle='#111';g.beginPath();g.arc(0,0,16,0,7);g.fill()}})})}
function stars(t,n=60){g.fillStyle='#fff';for(let i=0;i<n;i++){const s=1.5+R(i)*3.5,tw_=(Math.sin(Q(t,6)*3+i)+1)/2;g.globalAlpha=.3+.7*tw_;g.fillRect(R(i+1)*W,R(i+50)*H,s,s)}g.globalAlpha=1}
function earth(cy,r,t){g.save();g.fillStyle='#2D6BFF';g.beginPath();g.arc(540,cy+r,r,0,7);g.fill();g.fillStyle=GRASS;for(let i=0;i<6;i++){g.beginPath();g.ellipse(540+(R(i)-.5)*r*1.4+Q(t,6)*8,cy+r*(.15+R(i+3)*.3),r*.18,r*.05,R(i)*.4,0,7);g.fill()}
  g.lineWidth=26;g.strokeStyle='rgba(140,200,255,.5)';g.beginPath();g.arc(540,cy+r,r+14,0,7);g.stroke();g.restore()}
function flake(x,y,s,rot){at(x,y,rot,s,()=>{g.strokeStyle='#fff';g.lineWidth=7;g.lineCap='round';for(let i=0;i<3;i++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(-50,0);g.lineTo(50,0);g.moveTo(30,0);g.lineTo(42,-14);g.moveTo(30,0);g.lineTo(42,14);g.moveTo(-30,0);g.lineTo(-42,-14);g.moveTo(-30,0);g.lineTo(-42,14);g.stroke()}})}
function check(x,y,s){at(x,y,0,s,()=>{g.fillStyle=C.green;g.beginPath();g.arc(0,0,58,0,7);g.fill();g.strokeStyle=C.ink;g.lineWidth=14;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-26,2);g.lineTo(-6,24);g.lineTo(30,-22);g.stroke()})}
function icon(k,x,y,s,col){at(x,y,0,s,()=>{piece(0,0,220,220,col,k.length*7,{j:5,sh:10});g.fillStyle=C.ink;g.strokeStyle=C.ink;g.lineWidth=14;g.lineCap='round';
  if(k==='call'){g.beginPath();g.arc(0,0,60,2.2,4.1+2.2-2.2+1.9);g.stroke();g.fillRect(-60,-62,40,34);g.fillRect(20,32,40,34)}
  else if(k==='foto'){g.fillRect(-70,-34,140,90);g.fillRect(-28,-56,56,24);g.fillStyle=col;g.beginPath();g.arc(0,10,30,0,7);g.fill()}
  else{g.fillRect(-70,-40,100,80);g.beginPath();g.moveTo(34,0);g.lineTo(74,-34);g.lineTo(74,34);g.closePath();g.fill();g.fillStyle=C.red;g.beginPath();g.arc(-50,-60,12,0,7);g.fill()}})}
function crack(x,y,s,k){if(k<=0)return;at(x,y,0,s,()=>{g.strokeStyle='#fff';g.lineWidth=5;g.lineCap='round';for(let i=0;i<7;i++){const a=i/7*6.283+.3;g.beginPath();g.moveTo(0,0);let px=0,py=0;for(let j=1;j<=3;j++){px+=Math.cos(a+(R(i*3+j)-.5)*.8)*60*k;py+=Math.sin(a+(R(i*3+j)-.5)*.8)*80*k;g.lineTo(px,py)}g.stroke()}})}
// ---------- S0: thrown from almost space, no case ----------
shot(0,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,1000,1.12]));const fu=w(0,'funda')-.05;
  L(.2,()=>{bg(SKY,{dots:.2});stars(t)});L(.35,()=>earth(1450,1400,t));
  L(.55,()=>{big('LO SOLTARON',230,800,C.yel,t+1,0,{size:200});big('DESDE CASI EL ESPACIO',400,960,'#fff',t+1,0)});
  L(1,()=>{const y=lerp(560,1220,seg(Q(t,12),0,en(0)));phone(540+jit(3,t,8),y,560,'shock',t,{ay:.5,rot:Q(t,12)*1.4,sh:16});for(let i=0;i<4;i++)mark([[440+i*65,y-330-i*30],[440+i*65,y-520-i*30]],1,8,'rgba(255,255,255,.6)')});
  L(1.1,()=>{const k=pop(t,fu,.25);if(k>0){strip('SIN FUNDA',540,1660,150,C.red,'#fff',3,{rot:-.05,s:k,j:10})}})});
// S1 "Y siguió funcionando."
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,920,1.0],[540,900,1.12]));shake(t,st(1)-.05,22);
  L(.2,()=>bg(C.yel,{rays:'rgba(31,63,214,.9)',ra:.1+Q(t,12)*.2,ry:900,n:16,dots:.18}));
  L(1,()=>{const on=w(1,'funcionando')-.1;phone(540,1350,1050,t<on?'off':'happy',t,{rot:jit(2,t,.02),sh:20});if(t>on)for(let i=0;i<8;i++){const a=i/8*6.283;mark([[540+Math.cos(a)*420,820+Math.sin(a)*560],[540+Math.cos(a)*500,820+Math.sin(a)*660]],1,16,C.ink)}});
  L(1.1,()=>{const k=pop(t,st(1));if(k>0)strip('¡Y SIGUIÓ FUNCIONANDO!',540,1540,Math.min(150,fit('¡Y SIGUIÓ FUNCIONANDO!',900)),C.ink,'#fff',5,{rot:-.04,s:k,j:12})})});
// S2 newspaper + NO ES BROMA
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.12,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));
  L(1,()=>at(540+(1-k)*300,860+(1-k)*1500,-.03+(1-k)*.8,1,()=>{piece(0,0,930,1180,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-490,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-466,840,5);T('29 Y 30 DE DICIEMBRE DE 2026',-416,-428,25,C.ink,{f:'Playf',w:700,al:'left'});T('INGLATERRA',416,-428,25,C.ink,{f:'Playf',w:700,al:'right'});
    const ln=['Celular sin funda','cae desde casi','30 km y sigue','funcionando'];ln.forEach((s,i)=>{const y=-305+i*108,ww=tw(s,88,{f:'Playf'}),h=seg(t,st(2)+.6+i*.2,st(2)+.85+i*.2);g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*ease(h),100);T(s,-416,y,88,C.ink,{f:'Playf',al:'left'})});
    g.save();g.beginPath();g.rect(-420,150,840,400);g.clip();g.fillStyle='#BDBAB0';g.fillRect(-420,150,840,400);spr('cow',-180,520,300,{sh:6});phone(250,520,300,'happy',t,{sh:5,rot:.2});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(-420,150,840,400)}));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1190,150,C.red,ts,t,-.13);const c=pop(t,w(2,'guinness')-.1);if(c>0)strip('LO CONFIRMÓ GUINNESS',540,150,90,C.yel,C.ink,7,{rot:.05,s:c})})},'up');
// S3 a Chinese phone brand did it in England
shot(st(3)-.1,(t,u,lt)=>{setCam(cam(u,[540,1000,1.06],[540,960,1.0]));L(.25,()=>bg(C.red,{dots:.45,rays:'rgba(0,0,0,.08)',ra:Q(t,12)*.1}));
  L(.8,()=>{spr('megaphone',760,900,380,{ay:.5,rot:-.25+jit(2,t,.04)});for(let i=0;i<3;i++){const p=(lt*1.5+i/3)%1;at(960+p*80,780-p*60,-.25,1,()=>{g.strokeStyle='rgba(255,255,255,'+(1-p)+')';g.lineWidth=10;g.beginPath();g.arc(0,0,60+p*90,-.7,.7);g.stroke()})}});
  L(1,()=>guy('woman',300,1960,880,'happy',t,{seed:4}));
  L(1.1,()=>{const a=pop(t,w(3,'marca')-.1);if(a>0)strip('UNA MARCA CHINA',540,300,120,C.paper,C.ink,8,{rot:-.04,s:a});const b=pop(t,w(3,'inglaterra')-.1);if(b>0)strip('EN INGLATERRA',700,470,110,C.yel,C.ink,9,{rot:.04,s:b})})},'side');
// S4 four phones up to almost 30 km
shot(st(4)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.08]));const up=seg(t,st(4),en(4));
  L(.2,()=>{bg(lerp(0,1,up)>.5?'#16206A':'#2E57E8',{dots:.3});stars(t,Math.round(40*up))});
  L(.5,()=>{for(let i=0;i<6;i++){const y=((i*360+Q(t,12)*900)%2200)-150;g.fillStyle='rgba(255,255,255,.5)';g.beginPath();g.ellipse(R(i)*W,y,140,40,0,0,7);g.fill()}});
  L(1,()=>{carrier(540,lerp(1150,860,ease(up)),1,t,{rot:jit(2,t,.03)});const c=pop(t,w(4,'cuatro')-.1);if(c>0)strip('4 TELÉFONOS',540,250,110,C.yel,C.ink,4,{rot:-.03,s:c})});
  L(1.1,()=>{const k=ease(seg(t,w(4,'treinta')-.2,en(4)-.2));const n=Math.round(29820*k/10)*10;piece(540,430,760,190,C.ink,6,{j:5,sh:10,fn:()=>{T(n.toLocaleString('en-US')+' M',0,62,150,C.green,{f:'Mono',w:800})}});if(k>.95)strip('≈ 30 KM',800,560,90,C.red,'#fff',7,{rot:.04})})},'up');
// S5 higher than a plane: three times
shot(st(5)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,940,1.06]));L(.2,()=>bg(C.pink,{rays:'rgba(255,255,255,.25)',ra:Q(t,12)*.08,ry:1700,dots:.3}));const tr=w(5,'tres')-.1;
  L(.6,()=>{g.fillStyle=C.ink;g.fillRect(100,1600,880,10);});
  L(.9,()=>{const a=ease(seg(t,st(5),st(5)+.5)),b=ease(seg(t,tr,tr+.6));piece(330,1600-165*a,220,330*a,C.blue,3,{j:3,sh:8});piece(760,1600-495*b,220,990*b,C.red,5,{j:3,sh:8});
    spr('jet',330,1600-330*a-30,190,{ay:1,rot:-.05});if(b>.1)phone(760,1600-990*b-20,280,'happy',t,{ay:1,sh:8});
    T('AVIÓN',330,1680,70,C.ink);T('≈10 KM',330,1740,46,C.ink,{f:'Mono',w:800});if(b>.1){T('CELULARES',760,1680,70,C.ink);T('≈30 KM',760,1740,46,C.ink,{f:'Mono',w:800})}});
  L(1.1,()=>{const k=pop(t,tr,.22);if(k>0)piece(330,560,330,240,C.yel,12,{rot:-.06,j:12,s:k,fn:()=>T('×3',0,80,220,C.ink)})})});
// S6 -55 °C
shot(st(6)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.12]));const ce=w(6,'cero')-.1,ci=w(6,'cincuenta')-.1;shake(t,ce,24);L(.2,()=>bg('#7FD3FF',{rays:'rgba(255,255,255,.35)',ra:Q(t,12)*.1,ry:900,dots:.25}));
  L(.6,()=>{for(let i=0;i<10;i++){const y=((R(i)*2000+Q(t,12)*260)%2100)-100;flake(R(i+4)*W,y,.6+R(i)*.7,Q(t,12)+i)}});
  L(.9,()=>{spr('thermo',300,1700,1100,{rot:jit(3,t,.02)});const k=ease(seg(t,ci,ce+.3));g.fillStyle=C.blue;g.fillRect(286,1000+500*k,28,8)});
  L(1,()=>phone(760,1450,700,'frost',t,{rot:.06+jit(5,t,.03,12)}));
  L(1.1,()=>{const k=pop(t,ci,.25);if(k>0)piece(560,440,720,300,C.blue,14,{rot:-.04,j:10,s:k,fn:()=>T('−55 °C',0,95,250,'#fff')})})});
// S7 quiet: "and from there... they let go"
shot(st(7)-.12,(t,u,lt)=>{setCam(cam(u,[540,700,1.15],[540,960,1.0],x=>x));const so=w(7,'soltaron')-.05;
  L(.2,()=>{g.fillStyle='#05060C';g.fillRect(-W,-H,W*3,H*3);stars(t,80)});L(.35,()=>earth(1500,2200,t));
  L(1,()=>{carrier(540,520,.9,t,{drop:t>so?1:0,face:'flat'});if(t>so){const f=seg(t,so,en(7)+.3);for(const[d,e] of[[-1,0],[1,0],[0,-1],[0,1]]){const x=540+d*300*(1+f*.3),y=520+e*150+210+inn(f)*1400;phone(x,y,140,'shock',t,{ay:.5,rot:f*(d+e+1)*3,sh:6,seed:d+e})}}});
  L(1.1,()=>{const k=pop(t,so,.3);if(k>0)strip('…Y LOS SOLTARON',540,1080,120,C.paper,C.ink,9,{rot:-.03,s:k})})},'cut');
// S8 landed on the plains of eastern England (cow)
shot(st(8)-.08,(t,u,lt)=>{const la=w(8,'cayeron')+.05;setCam(cam(u,[540,960,1.0],[540,960,1.06]));shake(t,la+.25,32);
  L(.2,()=>{bg('#9EDCFF',{dots:.2});g.fillStyle=GRASS;g.fillRect(-W,1250,W*3,H)});
  L(.6,()=>spr('cow',280,1420,420,{flip:true}));
  L(1,()=>{for(let i=0;i<4;i++){const k=seg(t,la+i*.08,la+i*.08+.3),y=lerp(-200,1520+i*40,inn(k));phone(560+i*130,y,230,k<1?'shock':'dizzy',t,{ay:1,rot:k<1?k*4:(-.4+i*.25),sh:8,seed:i});if(k>=1&&t<la+1.2)mark([[560+i*130-60,1530+i*40],[560+i*130-110,1500+i*40]],1,8,'#6B4A2B')}});
  L(1.1,()=>{const a=pop(t,w(8,'llanuras')-.1);if(a>0)strip('LLANURAS DEL ESTE',540,420,110,C.yel,C.ink,8,{rot:-.04,s:a});const b=pop(t,w(8,'inglaterra')-.1);if(b>0)strip('DE INGLATERRA',540,580,110,'#fff',C.ink,9,{rot:.03,s:b})})},'side');
// S9 a team went to find them that same afternoon
shot(st(9)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,960,1.08]));L(.25,()=>bg(ORA,{rays:'rgba(255,225,0,.5)',ra:Q(t,12)*.05,ry:900,dots:.35}));
  L(.5,()=>{g.fillStyle='#FFE36B';g.beginPath();g.arc(820,560,170,0,7);g.fill();g.fillStyle=GRASS;g.fillRect(-W,1600,W*3,H)});
  L(.8,()=>{guy('worker',360,1960,900,'flat',t,{seed:3,head:'binos',hs:.24});guy('worker',760,1960,780,'flat',t,{seed:5,head:'binos',hs:.24,flip:true})});
  L(1,()=>{if(t>w(9,'tarde')-.2)phone(560+jit(4,t,6),1720,180,'happy',t,{ay:1,rot:-.4,sh:6})});
  L(1.1,()=>{const k=pop(t,w(9,'tarde')-.1,.25);if(k>0)strip('ESA MISMA TARDE',540,330,120,C.ink,'#fff',11,{rot:-.04,s:k})})},'up');
// S10 turn: "and here comes the good part"
shot(st(10)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.3],x=>x));L(.3,()=>{bg('#14131A',{dots:.3});const gr=g.createRadialGradient(540,900,100,540,900,800);gr.addColorStop(0,'rgba(255,225,0,.25)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>phone(540,1350,900,'flat',t,{seed:2}));
  L(1.1,()=>{const k=pop(t,st(10));if(k>0)strip('LO BUENO…',540,1560,130,C.yel,C.ink,4,{rot:.04,s:k})})});
// S11 not a scratch: calls, photos, video
shot(st(11)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,920,1.08]));const ra=w(11,'rasguño')-.1;shake(t,ra,26);L(.25,()=>bg(C.green,{rays:'rgba(255,255,255,.3)',ra:Q(t,12)*.1,ry:800,dots:.3}));
  L(.9,()=>{phone(540,1300,820,'happy',t,{rot:jit(2,t,.02),seed:1})});
  L(1,()=>{const k=pop(t,ra,.2);if(k>0&&t<w(11,'llamadas')-.1)strip('¡NI UN RASGUÑO!',540,300,140,C.ink,'#fff',3,{rot:-.04,s:k,j:10});
    [['call','llamadas',C.yel],['foto','fotos',C.pink],['rec','video','#7FD3FF']].forEach(([n,kw,col],i)=>{const a=pop(t,w(11,kw)-.12,.25);if(a>0){icon(n,[220,540,860][i],300,a*.9,col);if(t>w(11,kw)+.15)check([300,620,940][i],380,pop(t,w(11,kw)+.15,.2)*.8)}})})});
// S12 world record... for dropping a phone
shot(st(12)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.1]));const re=w(12,'récord')-.1,so=w(12,'soltar')-.1;L(.25,()=>bg(C.blue,{rays:'rgba(255,225,0,.25)',ra:Q(t,12)*.1,ry:1100,dots:.4}));
  L(.7,()=>{piece(540,1700,700,340,C.paper,8,{j:4,sh:12,fn:()=>T('1',0,110,280,C.red)})});
  L(.9,()=>spr('trophy',540,1530,520,{s:pop(t,re,.3)}));
  L(1,()=>{if(t>re)phone(540,1050-Math.abs(Math.sin(Q(t,12)*7))*30,330,'happy',t,{ay:1,sh:8,seed:3})});
  L(1.1,()=>{const k=pop(t,re,.25);if(k>0)strip('RÉCORD MUNDIAL',540,300,140,C.yel,C.ink,6,{rot:-.04,s:k,j:10});const b=pop(t,so,.25);if(b>0)strip('…POR SOLTAR UN CELULAR',540,470,90,'#fff',C.ink,7,{rot:.03,s:b})})},'up');
// S13 caveat: it was advertising; data from the brand and Guinness + sources
shot(st(13)-.08,(t,u,lt)=>{setCam(cam(u,[540,900,1.0],[540,900,1.08]));L(.3,()=>bg('#2A2932',{dots:.5}));const pu=w(13,'publicidad')-.1,da=w(13,'datos')-.1;
  L(.9,()=>spr('megaphone',260,1800,330,{ay:1,rot:-.3+jit(2,t,.04)}));
  L(1,()=>{at(560,640,.03,pop(t,st(13)-.05,.3),()=>{piece(0,0,820,620,'#fff',61,{j:5,sh:18});T('OJO',0,-180,120,C.red);T('Fue publicidad.',0,-60,68,C.ink,{f:'Playf',w:700});T('Los datos los dan',0,40,58,C.ink,{f:'Playf',w:700});T('la marca y Guinness',0,120,58,C.ink,{f:'Playf',w:700});
    const k=ease(seg(t,pu,pu+.4));g.fillStyle=C.yel;g.globalCompositeOperation='multiply';g.fillRect(-230,-120,460*k,80);const k2=ease(seg(t,da,da+.6));g.fillRect(-300,0,600*k2,150);g.globalCompositeOperation='source-over'})});
  L(1.1,()=>{T('Fuentes: Guinness World Records · ETV Bharat',540,1015,36,'#E8E6DE',{f:'Mono',w:700})})},'side');
// S14 that doesn't guarantee yours survives
shot(st(14)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,960,1.08]));L(.25,()=>bg(C.paper,{dots:.4,rays:'rgba(240,58,34,.15)',ra:Q(t,12)*.05,ry:900}));const ga=w(14,'garantiza')-.1,ag=w(14,'aguante')-.05;
  L(.8,()=>guy('woman',330,1960,900,ag<t?'shock':'flat',t,{seed:6}));
  L(1,()=>{const f=seg(t,ga,ag);const y=lerp(1000,1560,inn(f));phone(740,y,300,f>=1?'dizzy':'flat',t,{ay:1,rot:f*2.5,sh:8,seed:4});if(f>=1){shake(t,ag,22);crack(780,y-150,1,ease(seg(t,ag,ag+.2)))}});
  L(1.1,()=>stamp('NO GARANTIZADO',540,560,120,C.red,ga+.1,t,-.1))},'cut');
// S15 vote
shot(st(15)-.1,(t,u,lt)=>{const o=w(15,'broma')-.25;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.ink,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg(C.yel,{rays:'rgba(240,58,34,.5)',ry:520,ra:Q(t,12)*.1,dots:0});g.restore()});
  L(1,()=>{g.fillStyle=C.red;g.beginPath();g.moveTo(240,700);g.lineTo(540,520);g.lineTo(840,700);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(300,700,480,240);g.fillStyle=C.blue;g.fillRect(470,780,140,160);phone(540+Math.sin(t*4)*20,540,230,'happy',t,{ay:1,sh:8,rot:jit(3,t,.05)})});
  if(t>o-.1)L(1,()=>{const k=out(seg(Q(t,15),o-.1,o+.15));g.save();g.beginPath();const y=lerp(2000,960,k);g.moveTo(-100,y+30);for(let i=0;i<=20;i++)g.lineTo(i*60-60,y+(R(i)-.5)*40);g.lineTo(1200,2200);g.lineTo(-100,2200);g.closePath();g.fillStyle='#fff';g.save();g.translate(0,-16);g.fill();g.restore();g.clip();bg(C.red,{rays:'rgba(0,0,0,.12)',ry:1500,ra:-Q(t,12)*.1,dots:.3});phone(540,1800,620,'shock',t,{sh:10,rot:jit(2,t,.05,12)});g.restore()});
  L(1.05,()=>{const a=pop(t,w(15,'soltarías')-.2,.2),b=pop(t,o,.2);if(a>0)strip('¿LO SOLTARÍAS DEL TECHO?',540,200,Math.min(130,fit('¿LO SOLTARÍAS DEL TECHO?',920)),'#fff',C.ink,2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O NI DE BROMA?',540,1050,120,C.yel,C.ink,7,{rot:.02,s:b,j:9})})},'cut');

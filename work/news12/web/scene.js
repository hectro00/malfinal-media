// "Llovió en Lima" — EFE/Infobae, RPP, La República, Andina · 29 dic 2026
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint,NECK} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const END=en(15)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SEA='#1E9BD7',TEAL='#18A88E';
// ---------- captions ----------
const KEY=/lima|secas|llovió|bastante|broma|desierto|litro|cinco|normal|encharcadas|agua|culpa|mar|calientito|veintisiete|vapor|llovizna|niño|travieso|fenómeno|risa|fuertes|décadas|heridos|miércoles|paraguas|mojarte|perú/i;
const CH=[];P.forEach((_,i)=>{if([1,15].includes(i))return;let c=null;byP[i].forEach(q=>{const d=q.w;if(!c||(c.s+' '+d).length>17||/[.,…:?]$/.test(c.s)){c={s:d,a:q.s,p:i};CH.push(c)}else c.s+=' '+d})});
CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={7:1290,10:1290,12:1500,14:1290};
function caps(t){const c=CH.find(c=>t>=c.a-.03&&t<c.b-.03);if(!c)return;const s=c.s.replace(/[.,…:]+$/,'').toUpperCase(),i=CH.indexOf(c),z=lerp(1.16,1,out(seg(t,c.a-.03,c.a+.1)));
  const cw=byP[c.p].filter(q=>q.s>=c.a-.01&&q.s<c.b-.01);const cur=cw.filter(q=>q.s<=t+.02).pop();const hw=cur?cur.w.replace(/[.,…:¿?]+/g,'').toUpperCase():'';
  const sz=Math.min(96,fit(s,860));const y=CY[c.p]??1500;
  strip(s,W/2,y,sz,'#fff',C.ink,i*3+1,{rot:(R(i)-.5)*.045,s:z,j:7});
  // highlight current word: redraw it in yellow box over the strip
  if(hw){const words=s.split(' ');let x=-tw(s,sz)/2;const sp=tw(' ',sz);at(W/2,y,(R(i)-.5)*.045,z,()=>{for(const q of words){const ww=tw(q,sz);if(q.replace(/[¿?]+/g,'')===hw){g.fillStyle=KEY.test(q)?C.yel:'#FFD9E4';g.fillRect(x-6,-sz*.5,ww+12,sz*1.0);T(q,x+ww/2,sz*.36,sz,C.ink)}x+=ww+sp}})}}
setEnd(END,caps);
// ---------- helpers ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
// person whose head is an umbrella (the channel's object-head signature)
function umb(b,x,y,h,t,o={}){const i=IM[b];if(!i)return;const ww=i.width*h/i.height,nx=((NECK[b]??.5)-.5)*ww*(o.flip?-1:1);
  at(x,y,(o.rot||0)+jit((o.seed||0)+1,t,.006),o.s??1,()=>{spr(b,0,0,h,{flip:o.flip,sh:o.sh});const bob=Math.sin(t*5+(o.seed||0))*h*.006;if(o.head)spr(o.head,nx,-h*.97+bob,h*(o.hs||.62),{rot:(o.hr||0)+jit((o.seed||0)+5,t,.03),sh:8});else spr('umbrella',nx+h*.02,-h*1.12+bob,h*(o.hs||.5),{ay:.5,rot:.78+(o.hr||0)+jit((o.seed||0)+5,t,.03),sh:8})})}
function rain(t,n=70,col='rgba(255,255,255,.75)',sp=1,ang=.18){g.save();g.strokeStyle=col;g.lineCap='round';for(let i=0;i<n;i++){const L0=50+R(i)*70,v=(1500+R(i+3)*900)*sp,x=((R(i+7)*1400+Q(t,12)*v*ang)%1400)-160,y=((R(i+11)*2300+Q(t,12)*v)%2300)-200;g.lineWidth=5+R(i+2)*4;g.beginPath();g.moveTo(x,y);g.lineTo(x-L0*ang,y-L0);g.stroke()}g.restore()}
function waves(t,y,col,amp=26,ph=0,o={}){g.save();g.beginPath();g.moveTo(-200,H+300);for(let x=-200;x<=W+200;x+=30)g.lineTo(x,y+Math.sin(x*.012+Q(t,12)*3+ph)*amp+Math.sin(x*.031+ph)*amp*.4);g.lineTo(W+200,H+300);g.closePath();if(o.sh!==0){g.save();g.translate(0,-14);g.fillStyle='rgba(255,255,255,.9)';g.fill();g.restore()}g.fillStyle=col;g.fill();g.restore()}
function drop(x,y,s,rot=0){at(x,y,rot,s,()=>{const p=()=>{g.beginPath();g.moveTo(0,-70);g.bezierCurveTo(30,-25,50,5,50,28);g.arc(0,28,50,0,Math.PI);g.bezierCurveTo(-50,5,-30,-25,0,-70);g.closePath()};g.save();g.translate(7,8);p();g.fillStyle='rgba(0,0,0,.3)';g.fill();g.restore();p();g.lineWidth=10;g.strokeStyle='#fff';g.lineJoin='round';g.stroke();g.fillStyle=SEA;g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(-18,22,9,16,.3,0,7);g.fill()})}
function cloud(x,y,s,col='#fff',id=0){at(x,y,0,s,()=>{for(const [d,c] of [[10,'rgba(0,0,0,.28)'],[0,col]]){g.fillStyle=c;g.beginPath();[[-120,20,80],[-40,-30,105],[70,-10,95],[150,35,65],[0,45,90]].forEach(([a,b,r])=>{g.moveTo(a+d+r,b+d);g.arc(a+d,b+d,r,0,7)});g.fill()}})}
function sun(x,y,r,t){at(x,y,Q(t,12)*.3,1,()=>{g.fillStyle=C.red;for(let i=0;i<12;i++){g.save();g.rotate(i/12*6.283);g.beginPath();g.moveTo(-26,-r-10);g.lineTo(0,-r-90);g.lineTo(26,-r-10);g.fill();g.restore()}g.beginPath();g.arc(0,0,r+10,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=C.red;g.fill()})}
function skyline(x,y,s,col=C.ink){at(x,y,0,s,()=>{const B=[[-330,150,230],[-210,110,330],[-110,130,260],[0,90,420],[90,140,300],[210,120,360],[320,150,210]];for(const [d,c] of [[12,'rgba(0,0,0,.3)'],[0,'#fff'],[-1,col]]){g.fillStyle=c;B.forEach(([bx,bw,bh])=>{const q=d<0?0:d,e=d===0?10:0;g.fillRect(bx-bw/2+q-e,-bh+q-e,bw+2*e,bh+e)})}g.fillStyle=C.yel;B.forEach(([bx,bw,bh],k)=>{for(let r=0;r<Math.floor(bh/60);r++)for(let c=0;c<2;c++)if(R(k*9+r*3+c)>.35)g.fillRect(bx-bw/2+18+c*(bw/2),-bh+24+r*60,bw/2-34,26)})})}
function bars(t,t0){const D=[['1982-83',.7],['1997-98',.7],['2016-17',.7],['¿AHORA?',.7]];at(540,1140,0,1,()=>{piece(0,-300,900,860,'#fff',71,{j:5,sh:18});T('LOS NIÑOS MÁS FUERTES',0,-615,64,C.ink);g.fillStyle=C.ink;g.fillRect(-380,0,760,6);
  D.forEach(([s,v],i)=>{const k=ease(seg(t,t0+i*.32,t0+i*.32+.5)),x=-285+i*190,h=520*v*k;g.fillStyle=i===3?C.red:C.blue;g.fillRect(x-62,-h,124,h);T(s,x,58,i===3?44:40,i===3?C.red:C.ink,{f:i===3?'Archivo':'Mono',w:800})})})}
// ---------- S0: dry Lima, sun, desert ----------
shot(0,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,920,1.1]));L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.22)',ra:Q(t,12)*.1,ry:700,dots:.2}));
  L(.4,()=>sun(860,600,110,t));L(.5,()=>big('LIMA, PERÚ',300,700,C.ink,t+1,0,{size:200}));
  L(.8,()=>spr('dune',540,1880,640,{s:1.6}));L(.9,()=>skyline(540,1560,1.05));
  L(1.1,()=>{const k=pop(t,w(0,'secas')-.1);if(k>0)strip('UNA DE LAS CAPITALES MÁS SECAS',540,620,64,C.ink,'#fff',2,{rot:-.03,s:k})})});
// S0b: LLOVIÓ smash
shot(w(0,'llovi')-.1,(t,u,lt)=>{setCam(cam(u,[540,900,1.2],[540,960,1.0],out));shake(t,S[1].a+.05,34);L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.1)',ra:-Q(t,12)*.1,ry:900}));
  L(.4,()=>{cloud(300,300,1.3,'#fff');cloud(820,240,1.1,'#E4E2DB')});L(.6,()=>big('¡LLOVIÓ!',640,900,C.yel,t,S[1].a,{size:330,out:14}));
  L(.9,()=>{umb('office2',230,1880,760,t,{seed:1});umb('office1',540,1930,860,t,{seed:2,hr:.05});umb('office3',860,1880,760,t,{seed:3,hr:-.06})});L(1.2,()=>rain(t,80))});
// S1 "Y bastante."
shot(st(1)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,1000,1.12]));shake(t,st(1),20);L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.3)',ra:Q(t,12)*.15,ry:1300,dots:.2}));
  L(.8,()=>{spr('bucket',540,1700,760,{rot:jit(2,t,.02,12)});for(let i=0;i<8;i++){const p=(lt*1.4+R(i))%1;drop(380+R(i+3)*320,700+p*700,.8+R(i)*.4)}});
  L(1.1,()=>{const k=pop(t,w(1,'bastante')-.1);if(k>0)strip('Y BASTANTE',540,560,200,C.ink,C.yel,4,{rot:-.05,s:k,j:12})});L(1.2,()=>rain(t,40))});
// S2 newspaper + stamp
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('MARTES 29 DE DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('CLIMA',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Lima registra','inusual lluvia','en pleno','diciembre'];const hk=[0,1,2,3].map(i=>seg(t,u+i*.25,u+.25+i*.25));
  ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,93,{f:'Playf'});g.fillStyle=C.yel;g.fillRect(-422,y-84,(ww+14)*ease(hk[i]),104);T(s,-416,y,93,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<16;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,120+r*28,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,112,406,440);g.clip();g.fillStyle='#BDBAB0';g.fillRect(10,112,406,440);umb('office1',213,700,470,t,{seed:3,sh:6});rain(t*0+t,20,'rgba(30,30,30,.5)');g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,112,406,440)}
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,860,1.13,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>at(540+(1-k)*300,900+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.75)));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>stamp('NO ES BROMA',540,1170,158,C.red,ts,t,-.13))},'up');
// S3 desert city
shot(st(3)-.08,(t,u,lt)=>{setCam(cam(u,[540,1100,1.3],[540,960,1.0]));L(.25,()=>bg('#F2B33D',{rays:'rgba(255,255,255,.18)',ra:Q(t,12)*.06,ry:600,dots:.25}));
  L(.4,()=>sun(250,330,95,t));L(.75,()=>{spr('dune',540,1900,900,{s:1.75});skyline(560,1280,1.1)});
  L(1.1,()=>{const k=pop(t,w(3,'desierto')-.15);if(k>0)strip('EN PLENO DESIERTO',540,620,130,C.ink,C.yel,5,{rot:.03,s:k,j:10})})},'side');
// S4 normal december: 1 litre
shot(st(4)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,930,1.1]));L(.25,()=>bg(C.blue,{dots:.45}));
  L(.7,()=>{const k=pop(t,st(4));if(k>0)calendar(300,560,k*1.15,'DICIEMBRE','~1',{rot:-.06})});
  L(.9,()=>{spr('bucket',740,1620,600,{rot:.03});const k=seg(t,w(4,'litro')-.4,w(4,'litro')+.3);if(k<1)drop(720,lerp(700,1250,inn(k)),.9)});
  L(1.1,()=>{const k=pop(t,w(4,'litro')-.05);if(k>0)at(540,1040,.04,k,()=>{piece(0,0,760,150,'#fff',23,{j:8});T('1 LITRO POR M²',0,40,104,C.ink)})})},'side');
// S5 up to five
shot(st(5)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,960,1.12]));L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.12)',ra:Q(t,12)*.1,ry:1000}));
  const c=w(5,'cinco');L(.8,()=>{for(let i=0;i<5;i++){const k=pop(t,lerp(st(5)+.2,c,i/4),.25);if(k>0)spr('bucket',150+i*195,1330+(i%2)*40,330,{s:k,rot:jit(i,t,.02)})}});
  L(1.05,()=>{const n=Math.min(5,1+Math.floor(4*seg(t,st(5)+.2,c)));piece(540,620,520,380,C.yel,15,{rot:-.03,j:12,fn:()=>{T(n+'',0,100,330,C.ink)}});T('LITROS POR M²',540,900,70,'#fff');if(t>c)shake(t,c,24)});L(1.2,()=>rain(t,30))},'up');
// S6 five times normal
shot(st(6)-.08,(t,u,lt)=>{setCam(cam(u,[540,900,1.2],[540,960,1.0],out));shake(t,st(6),30);L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.85)',ra:Q(t,12)*.25,ry:900,n:14,dots:.15}));
  L(.8,()=>{for(let i=0;i<5;i++)drop(160+i*190,1350+Math.sin(t*6+i)*14,1.3)});
  L(1,()=>{const k=pop(t,st(6));if(k>0)at(540,700,-.05,k,()=>{piece(0,0,640,420,C.ink,7,{j:14});T('×5',0,130,360,C.yel)})});
  L(1.1,()=>{const k=pop(t,w(6,'normal')-.1);if(k>0)strip('LO NORMAL',540,1050,120,'#fff',C.red,3,{rot:.04,s:k})})});
// S7 flooded streets
shot(st(7)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,1060,1.12]));L(.25,()=>bg('#7FA7C9',{dots:.4}));
  L(.4,()=>skyline(540,1050,1.25,'#2B3A55'));L(.55,()=>waves(t,1150,'#3A6E9E',18,1));
  L(.8,()=>{const k=out(seg(Q(t,12),st(7)-.1,w(7,'vía')+.2));spr('car',lerp(-250,560,k),1330+Math.sin(t*4)*12,420,{rot:Math.sin(t*3)*.03});spr('duck',850,1260+Math.sin(t*5)*14,200,{rot:Math.sin(t*4)*.08,flip:true})});
  L(.95,()=>waves(t,1360,SEA,22,2.5));L(1.1,()=>rain(t,60));
  L(1.12,()=>{const k=pop(t,w(7,'calles')-.1);if(k>0)strip('CALLES ENCHARCADAS',540,330,110,C.ink,'#fff',6,{rot:-.03,s:k})})},'side');
// S8 the sea is to blame
shot(st(8)-.08,(t,u,lt)=>{const m=w(8,'mar')-.1;setCam(cam(u,[540,960,1.0],[540,1000,1.1]));shake(t,m+.05,26);L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.28)',ra:Q(t,12)*.1,ry:900,dots:.2}));
  L(.5,()=>big('¿Y LA CULPA?',420,900,C.ink,t,st(8)-.05));
  L(.85,()=>{const k=ease(seg(t,m-.3,m+.2));waves(t,lerp(2100,1250,k),SEA,34,0);waves(t,lerp(2200,1420,k),'#1673A8',30,2)});
  L(1.05,()=>{const k=pop(t,m);if(k>0){strip('DEL MAR',540,900,210,C.yel,C.ink,9,{rot:.04,s:k,j:12});mark([[760,1000],[820,1120],[780,1200]],seg(t,m+.1,m+.4),16,C.red)}})});
// S9 warm sea 27°
shot(st(9)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,930,1.12]));L(.25,()=>bg(C.red,{rays:'rgba(255,225,0,.18)',ra:Q(t,12)*.1,ry:1300,dots:.3}));
  L(.6,()=>{waves(t,1400,'#F28A2E',26,0);waves(t,1560,'#E05A1C',24,2)});
  L(.9,()=>{const k=seg(t,w(9,'calientito')-.3,w(9,'veintisiete')+.4);spr('thermo',300,1450,900,{rot:-.05+jit(3,t,.01)});at(300,0,0,1,()=>{})});
  L(1.05,()=>{const k=ease(seg(t,w(9,'calientito')-.2,w(9,'grados'))),n=Math.round(lerp(18,27,k));piece(720,720,520,360,C.yel,13,{rot:.03,j:12,fn:()=>T(n+'°C',0,100,240,C.red)});if(k>=1)shake(t,w(9,'grados'),20);
    const c=pop(t,w(9,'calientito')-.1);if(c>0)strip('CALIENTITO',720,1000,96,C.ink,'#fff',8,{rot:-.04,s:c})})},'up');
// S10 vapour -> drizzle (the sea as a kettle)
shot(st(10)-.08,(t,u,lt)=>{const a=w(10,'vapor'),b=w(10,'satura'),c=w(10,'llovizna');setCam(cam(u,[540,1000,1.0],[540,900,1.1]));L(.25,()=>bg(TEAL,{dots:.4}));
  L(.6,()=>{for(let i=0;i<9;i++){const p=((lt*.45+i/9)%1);g.globalAlpha=(1-p)*.85;cloud(520+Math.sin(i*2+t)*120,1000-p*700,.35+p*.6,'#fff');g.globalAlpha=1}});
  L(.8,()=>{const k=pop(t,b-.1);if(k>0)cloud(540,330,1.5*k,'#E9E7E0')});L(.9,()=>{spr('kettle',540,1720,620,{rot:jit(4,t,.02,12)});waves(t,1700,SEA,16,1)});
  if(t>c-.1)L(1.1,()=>rain(t,45,'rgba(255,255,255,.85)',.8));
  L(1.12,()=>{[[ 'VAPOR',a,250,980],['HUMEDAD',b,830,860],['LLOVIZNA',c,540,620]].forEach(([s,t0,x,y],i)=>{const k=pop(t,t0-.08);if(k>0)strip(s,x,y,96,i===2?C.yel:'#fff',C.ink,30+i,{rot:(i-1)*.04,s:k})})})},'side');
// S11 El Niño: not a naughty kid
shot(st(11)-.08,(t,u,lt)=>{const tr=w(11,'travieso'),f=w(11,'fenómeno')-.1;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>bg(t<f?C.yel:C.blue,{rays:t<f?'rgba(255,143,179,.6)':'rgba(255,255,255,.1)',ra:Q(t,12)*.12,ry:1000,dots:.2}));
  if(t<f){L(.9,()=>{spr('bottle',540,1700,820,{rot:Math.sin(t*4)*.06});spr('duck',820,1720,260,{rot:jit(2,t,.05)})});
    L(1.05,()=>{const k=pop(t,st(11));if(k>0)strip('EL NIÑO',540,560,200,C.red,'#fff',3,{rot:-.04,s:k,j:12});if(t>tr-.05){mark([[290,1000],[790,1650]],seg(t,tr-.05,tr+.15),34,C.red);mark([[790,1000],[290,1650]],seg(t,tr+.1,tr+.3),34,C.red)}})}
  else{L(.6,()=>{piece(540,1050,860,760,SEA,41,{j:8,sh:18,fn:()=>{const k=ease(seg(t,f,f+.6));g.fillStyle='#E8452A';g.beginPath();g.ellipse(-120,40,300*k,140*k,-.2,0,7);g.fill();g.fillStyle=C.yel;g.beginPath();g.ellipse(-150,40,150*k,60*k,-.2,0,7);g.fill();g.fillStyle='#C9B48A';g.beginPath();g.moveTo(300,-380);g.lineTo(430,-380);g.lineTo(430,380);g.lineTo(360,380);g.bezierCurveTo(330,200,260,0,300,-380);g.fill();T('PERÚ',360,-300,40,C.ink);T('OCÉANO PACÍFICO',-130,-290,48,'#fff')}})});
    L(1.05,()=>{const k=pop(t,f);if(k>0)strip('FENÓMENO DEL CLIMA',540,500,104,C.yel,C.ink,5,{rot:.03,s:k})})}});
// S12 quiet turn
shot(st(12)-.2,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.35],x=>x));tint(.85);L(.3,()=>{g.fillStyle='#101218';g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>{const gr=g.createRadialGradient(540,900,100,540,900,900);gr.addColorStop(0,'rgba(30,155,215,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3);spr('umbrella',540,900,760,{ay:.5,rot:.78+jit(1,t,.006),sh:0});rain(t,40,'rgba(200,220,255,.35)',.6)})});
// S13 forecasts: could be among the strongest in decades
shot(st(13)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,960,1.08]));L(.25,()=>bg(C.gray,{dots:.45}));
  L(1,()=>bars(t,st(13)+.3));L(1.05,()=>{const k=pop(t,w(13,'pronósticos')-.1);if(k>0)strip('SEGÚN ALGUNOS PRONÓSTICOS',540,300,70,C.ink,'#fff',4,{rot:-.02,s:k});T('Fuente: Senamhi vía EFE',540,1650,36,'#222',{f:'Mono',w:600})})},'up');
// S14 no injuries, drizzle until Wednesday
shot(st(14)-.08,(t,u,lt)=>{const m=w(14,'miércoles')-.15;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>bg(C.blue,{dots:.45,rays:'rgba(255,255,255,.07)',ra:.2}));
  L(.8,()=>{spr('boots',300,1150,470,{rot:-.04});if(t>m-.1){const k=pop(t,m-.1);if(k>0)calendar(760,620,k*1.1,'MIÉRCOLES','30',{rot:.05})}});
  L(1.05,()=>{const k=pop(t,w(14,'heridos')-.15);if(k>0)strip('SIN HERIDOS REPORTADOS',540,880,92,C.yel,C.ink,6,{rot:-.03,s:k})});L(1.1,()=>rain(t,35,'rgba(255,255,255,.6)',.7));
  L(1,()=>T('Fuentes: EFE/Infobae · RPP · La República · Andina',540,1660,36,'#FFFFFF',{f:'Mono',w:700}))},'side');
// S15 vote
shot(st(15)-.1,(t,u,lt)=>{const o=w(15,'sales')-.12,fin=en(15)+.4;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.ink,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg(C.red,{rays:'rgba(0,0,0,.14)',ry:520,ra:Q(t,12)*.1,dots:0});g.restore()});
  L(1,()=>{g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();umb('office2',540,960,640,t,{seed:2,hr:Math.sin(t*3)*.05});g.restore()});
  if(t>o-.1)L(1,()=>{const k=out(seg(Q(t,15),o-.1,o+.2));g.save();g.beginPath();const y=lerp(2000,960,k);g.moveTo(-100,y+30);for(let i=0;i<=20;i++)g.lineTo(i*60-60,y+(R(i)-.5)*40);g.lineTo(1200,2200);g.lineTo(-100,2200);g.closePath();g.fillStyle='#fff';g.save();g.translate(0,-16);g.fill();g.restore();g.clip();bg(SEA,{rays:'rgba(255,255,255,.12)',ry:1500,ra:-Q(t,12)*.1,dots:.3});
    umb('office1',420,1960,780,t,{seed:6,head:'duck',hs:.32,rot:Math.sin(t*5)*.04});spr('buoy',420,1640,330,{ay:.5,rot:Math.sin(t*4)*.1});spr('duck',800,1800,230,{rot:Math.sin(t*5)*.1});rain(t,50,'rgba(255,255,255,.85)');g.restore()});
  L(1.05,()=>{const a=pop(t,w(15,'paraguas')-.25,.2),b=pop(t,o+.05,.2);if(a>0)strip('¿SACAS EL PARAGUAS?',540,180,120,C.ink,'#fff',2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O SALES A MOJARTE?',540,1040,120,C.yel,C.ink,7,{rot:.02,s:b,j:9})})},'cut');

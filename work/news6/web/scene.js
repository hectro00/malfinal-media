// "Hipopótamos navideños" — bebé hipopótamo pigmeo nace el 21 dic 2026 en Metro Richmond Zoo (ABC News 24 dic, WTVR CBS 6 24 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: ABC News · WTVR CBS 6 (Richmond)';
// ---------- captions ----------
const DISP={'Córwin.':'Corwin.','Córwin':'Corwin'};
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
const DARK='#15131A';
function glow(x,y,r,a=.5,col='255,246,200'){const gr=g.createRadialGradient(x,y,r*.3,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
// hippos: photo cut-outs, bottom-anchored, 12 fps bob
function hippo(x,y,h,t,o={}){at(x,y,jit((o.seed||0)+1,t,.012),o.s??1,()=>spr('hippo',0,0,h,{flip:o.flip,sh:o.sh??12}))}
function baby(x,y,h,t,o={}){at(x,y+Math.sin(Q(t,12)*9+(o.seed||0))*4,jit((o.seed||0)+3,t,.02),o.s??1,()=>spr('baby',0,0,h,{flip:o.flip,sh:o.sh??10}))}
// zookeeper with a baby-hippo head (channel signature)
function hperson(n,x,y,h,t,o={}){at(x,y,jit((o.seed||0)+1,t,.008),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});const d=h*.36;at(0,-h+d*.5,o.look||0,1,()=>{spr('baby',0,0,d,{flip:o.flip,sh:4});if(o.hat)at(-d*.25,-d*.82,-.25,d/520,()=>hat())})})}
function hat(){g.fillStyle=C.red;g.beginPath();g.moveTo(-130,0);g.quadraticCurveTo(-40,-200,150,-150);g.lineTo(110,0);g.closePath();g.fill();g.fillStyle='#fff';piece(0,10,300,70,'#fff',91,{j:4,sh:4});g.beginPath();g.arc(160,-150,40,0,7);g.fill()}
function gate(){g.fillStyle='#8A5A2B';for(let i=0;i<6;i++)piece(-375+i*150,-500,130,1000,i%2?'#8A5A2B':'#7A4E24',80+i,{j:5,sh:6});g.fillStyle='#5A3A18';[-320,-680].forEach(y=>g.fillRect(-460,y+400,920,60));g.fillStyle='#333';[-300,140].forEach(y=>{g.fillRect(-470,y-40,90,50)});piece(0,-480,420,130,'#fff',95,{j:4,sh:8});T('CERRADO',0,-450,90,C.red,{f:'Marker'})}
function tag(s,x,y,t,t0,col=C.yel,id=1){const k=pop(t,t0);if(k>0)strip(s,x,y,96,col,C.ink,id,{rot:(R(id)-.5)*.12,s:k})}
function xtree(x,y,h){at(x,y,0,h/600,()=>{g.fillStyle='#6B4A1E';g.fillRect(-30,-60,60,60);g.fillStyle='#1E7A3A';for(let i=0;i<3;i++){const b=-60-i*150,wd=260-i*60;g.beginPath();g.moveTo(-wd,b);g.lineTo(wd,b);g.lineTo(0,b-230);g.closePath();g.fill()}for(let i=0;i<9;i++){g.fillStyle=[C.red,C.yel,'#fff'][i%3];g.beginPath();g.arc((R(i*3)-.5)*300*(1-i/12),-100-i*50,14,0,7);g.fill()}g.fillStyle=C.yel;g.beginPath();for(let j=0;j<10;j++){const r=j%2?18:44;g.lineTo(Math.cos(j*.628-1.57)*r,-560+Math.sin(j*.628-1.57)*r)}g.fill()})}
function snow(t,n=30){for(let i=0;i<n;i++){const x=(R(i)*W+Math.sin(t+i)*30),y=((R(i+4)*H+Q(t,12)*120*(1+R(i)))%H);at(x,y,t+i,.6+R(i+2)*.8,()=>{g.strokeStyle='#fff';g.lineWidth=5;for(let j=0;j<3;j++){g.rotate(1.047);g.beginPath();g.moveTo(-18,0);g.lineTo(18,0);g.stroke()}})}}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('ANIMALES',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Nace un bebé','hipopótamo','antes de Navidad'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,82,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,82,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle=C.green;g.fillRect(10,30,406,420);baby(213,400,260,t);g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,22,'#555',{f:'Mono',w:700})}
function counter(x,y,n,t,t0){for(let i=0;i<n;i++){const k=pop(t,t0+i*.22);if(k>0)at(x+(i-(n-1)/2)*300,y,(R(i)-.5)*.2,k,()=>{piece(0,-90,250,250,'#fff',40+i,{j:6,sh:10});T(String(i+1),0,-30,170,i===n-1?C.red:C.ink)})}}
// ---------- S0 hook: a hippo couple's weird habit: babies at Christmas ----------
shot(0,(t,u,lt)=>{const ra=w(0,'rara')-.2,na=w(0,'navidad')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,na,16);
  L(.25,()=>{bg(C.red,{rays:'rgba(0,0,0,.12)',ra:Q(t,12)*.12,ry:1000});if(t>na)snow(t,24)});
  L(.5,()=>{if(t<ra)big('UNA PAREJA DE HIPOPÓTAMOS',300,960,C.paper,t,.02,{size:120});else if(t<na)big('COSTUMBRE RARA',300,960,C.yel,t,ra,{size:170});else big('¡BEBÉS EN NAVIDAD!',300,960,C.yel,t,na,{size:150})});
  L(.8,()=>{hippo(330,1380,430,t,{seed:1});hippo(760,1380,430,t,{seed:2,flip:true})});
  L(1,()=>{const k=pop(t,na,.35);if(k>0){at(540,1260,0,k,()=>{glow(0,-150,260,.5);baby(0,0,210,t,{seed:4})});confetti(t-na,40)}});
  L(1.1,()=>{const k=pop(t,na,.35);if(k>0)at(940,980,.06,k,()=>xtree(0,0,420))})});
// S1 "Otra vez." baby pops out of a gift
shot(st(1)-.1,(t,u,lt)=>{const ov=w(1,'otra')-.2;setCam(cam(u,[540,960,1.0],[540,930,1.12]));L(.2,()=>bg(C.pink,{rays:'rgba(255,255,255,.35)',ra:Q(t,12)*.2,ry:1250,n:14}));
  L(.8,()=>{const k=out(seg(Q(t,12),ov,ov+.45));baby(540,lerp(1650,1180,k),lerp(200,520,k),t,{seed:5})});
  L(1,()=>{spr('gift',540,1900,560,{rot:jit(2,t,.02)})});
  L(1.1,()=>{const k=pop(t,ov);if(k>0){strip('OTRA VEZ',540,300,190,C.ink,C.yel,5,{rot:-.05,s:k,j:12});confetti(t-ov,40)}})});
// S2 newspaper + stamp + Virginia
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,880,1.1,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>at(540+(1-k)*300,880+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.6)));
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{stamp('NO ES BROMA',540,1160,150,C.red,ts,t,-.13);{const k=pop(t,w(2,'virginia')-.25);if(k>0)strip('VIRGINIA, EE.UU.',540,170,110,C.yel,C.ink,3,{rot:-.03,s:k})}})},'up');
// S3 born on Dec 21: pygmy hippo
shot(st(3)-.1,(t,u,lt)=>{const ve=w(3,'veintiuno')-.2,na=w(3,'nació')-.15,pi=w(3,'pigmeo')-.25;setCam(cam(u,[540,980,1.0],[540,960,1.08]));L(.25,()=>bg(C.green,{dots:.3}));
  L(.7,()=>{const p=pop(t,ve);if(p>0)calendar(800,520,p*.95,'DIC','21',{rot:.08})});
  L(1,()=>{const k=pop(t,na,.35);if(k>0)at(420,1300,0,k,()=>{glow(0,-200,330,.5);baby(0,0,430,t,{seed:6})})});
  L(1.1,()=>{const a=pop(t,na);if(a>0)strip('¡NACIÓ!',300,300,150,C.red,'#fff',4,{rot:-.05,s:a,j:12});const b=pop(t,pi);if(b>0)strip('HIPOPÓTAMO PIGMEO',540,1060,90,C.ink,C.yel,6,{rot:.03,s:b,j:10})})},'side');
// S4 male, about 6 kg: on a scale
shot(st(4)-.1,(t,u,lt)=>{const ma=w(4,'macho')-.2,ki=w(4,'kilos')-.35;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.1)',ra:Q(t,12)*.1,ry:900}));
  L(.8,()=>{spr('scale',540,1520,420,{});const k=out(seg(Q(t,12),st(4),st(4)+.5));baby(540,lerp(700,1270,k),330,t,{seed:7})});
  L(1.1,()=>{const a=pop(t,ma);if(a>0)strip('ES MACHO',540,300,170,C.yel,C.ink,8,{rot:-.04,s:a,j:12});const b=pop(t,ki,.35);if(b>0)strip('≈ 6 KG',540,620,160,'#fff',C.red,9,{rot:.05,s:b,j:12})});
  shake(t,ki+.05,12)},'cut');
// S5 parents Iris and Corwin
shot(st(5)-.1,(t,u,lt)=>{const ir=w(5,'iris')-.2,co=w(5,'córwin')-.2;setCam(cam(u,[540,960,1.0],[540,920,1.08]));L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.25)',ra:.1+Q(t,12)*.2,ry:900,n:14,dots:.18}));
  L(.8,()=>{hippo(310,1260,440,t,{seed:8});hippo(780,1260,440,t,{seed:9,flip:true})});
  L(1,()=>{tag('IRIS',310,760,t,ir,C.pink,10);tag('CORWIN',780,760,t,co,C.blue,11);const k=pop(t,st(5));if(k>0)strip('PAPÁ Y MAMÁ',540,280,150,C.ink,'#fff',12,{rot:-.03,s:k,j:12})})},'up');
// S6 already their third Christmas-season baby: 1-2-3
shot(st(6)-.1,(t,u,lt)=>{const te=w(6,'tercer')-.25,nv=w(6,'navideña')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.07]));L(.25,()=>{bg('#1E7A3A',{dots:.25});snow(t,22)});
  L(.8,()=>counter(540,760,3,t,te-.5));
  L(1,()=>{const k=pop(t,nv);if(k>0){baby(540,1300,300,t,{seed:10,s:k});at(820,1260,0,k,()=>xtree(0,0,380))}});
  L(1.1,()=>{const a=pop(t,te);if(a>0)strip('TERCER BEBÉ NAVIDEÑO',540,280,100,C.yel,C.red,13,{rot:-.04,s:a,j:12})})},'cut');
// S7 zoo: "we must be on Santa's nice list"
shot(st(7)-.1,(t,u,lt)=>{const li=w(7,'lista')-.25,sa=w(7,'santa')-.25;setCam(cam(u,[540,960,1.0],[560,920,1.1]));L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.12)',ra:Q(t,12)*.1,ry:1000}));
  L(.7,()=>{hperson('keeper',280,1900,1050,t,{seed:11,hat:t>sa})});
  L(.9,()=>{const k=out(seg(Q(t,12),li-.3,li+.3));at(760,lerp(2300,1080,k),.05,1,()=>{piece(0,0,460,640,'#F2E6C8',90,{j:6,sh:14});T('NIÑOS BUENOS',0,-170,46,C.ink,{f:'Marker'});['Poppy','Iris','Corwin','Bebé'].forEach((s,i)=>{T('✓ '+s,-150,-60+i*70,46,'#2b2b2f',{f:'Marker',al:'left'})})})});
  L(1.1,()=>{const a=pop(t,st(7));if(a>0)at(540,230,.02,a,()=>T('el zoológico dijo:',0,20,78,C.paper,{f:'Marker'}));const b=pop(t,sa);if(b>0)strip('LA LISTA DE SANTA',540,430,120,C.yel,C.ink,14,{rot:-.04,s:b,j:12})})},'side');
// S8 big sister Poppy got famous two years ago: hearts
shot(st(8)-.1,(t,u,lt)=>{const po=w(8,'poppy')-.2,fa=w(8,'famosa')-.25;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>bg(C.pink,{dots:.25}));
  L(.6,()=>{if(t>fa)for(let i=0;i<10;i++){const tt=(t-fa)*1.1+R(i)*1.2,y=1300-((tt*400)%900);heart(160+R(i*3)*760,y,.7+R(i)*.6,i%2?C.red:'#fff',(R(i)-.5)*.5)}});
  L(.8,()=>{hippo(540,1350,500,t,{seed:12});});
  L(1.1,()=>{const a=pop(t,po);if(a>0)strip('POPPY: SU HERMANA',540,280,120,C.ink,'#fff',16,{rot:-.04,s:a,j:12});const b=pop(t,fa);if(b>0)strip('FAMOSA DESDE 2024',540,500,100,C.yel,C.ink,17,{rot:.04,s:b,j:12})})},'up');
// S9 parents reunited in May; seven months later... surprise
shot(st(9)-.1,(t,u,lt)=>{const ma=w(9,'mayo')-.25,si=w(9,'siete')-.2,so=w(9,'sorpresa')-.25;setCam(cam(u,[540,960,1.0],[540,940,1.08]));shake(t,so+.05,18);
  L(.25,()=>bg(t<so?C.blue:C.yel,{rays:'rgba(255,255,255,.15)',ra:Q(t,12)*.12,ry:1000}));
  L(.7,()=>{if(t<si){const p=pop(t,ma);if(p>0)calendar(540,500,p*.95,'MAYO','2026',{rot:-.05})}else{const p=pop(t,si);calendar(540,500,p*.95,'MESES','+7',{rot:.05})}});
  L(.9,()=>{const k=out(seg(Q(t,12),st(9),ma+.6));hippo(lerp(120,380,k),1400,400,t,{seed:13});hippo(lerp(960,700,k),1400,400,t,{seed:14,flip:true});if(k>.95)heart(540,1000,1.4*pop(t,ma+.6),C.red)});
  L(1.1,()=>{const k=pop(t,so,.35);if(k>0){at(540,1500,0,k,()=>baby(0,0,330,t,{seed:15}));strip('¡SORPRESA!',540,240,170,C.red,'#fff',18,{rot:-.04,s:k,j:12});confetti(t-so,50)}})},'cut');
// S10 the turn (quiet)
shot(st(10)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,1000,1.16],x=>x));tint(.45);L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3);glow(540,900,600,.16,'140,160,255')});
  L(1,()=>{hippo(540,1450,520,t,{seed:16})});
  L(1.1,()=>{const k=pop(t,w(10,'risa')-.2);if(k>0)strip('YA NO DA RISA',540,300,150,C.paper,C.ink,3,{rot:-.04,s:k,j:12})})},'cut');
// S11 endangered
shot(st(11)-.1,(t,u,lt)=>{const pe=w(11,'peligro')-.15;setCam(cam(u,[540,960,1.0],[540,960,1.08],x=>x));tint(.2);shake(t,pe+.1,20);L(.25,()=>bg('#2A2630',{dots:.2}));
  L(.8,()=>{hippo(540,1350,520,t,{seed:17})});
  L(1.1,()=>{stamp('EN PELIGRO',540,950,170,C.red,pe,t,-.12)})},'up');
// S12 per the zoo: fewer than 2,500 in the wild
shot(st(12)-.1,(t,u,lt)=>{const se=w(12,'zoológico')-.25,mi=w(12,'quinientos')-.5,li=w(12,'libertad')-.3;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(DARK,{dots:.2}));
  L(.6,()=>{const n=Math.floor(clamp(seg(t,mi-.2,li))*40);for(let i=0;i<40;i++){if(i>=n)continue;at(110+(i%8)*123,1020+Math.floor(i/8)*120,0,.5,()=>T('●',0,0,90,i%5?'#5D5A66':C.yel))}});
  L(1,()=>{const a=pop(t,se);if(a>0)at(540,230,.02,a,()=>T('según el zoológico',0,20,78,C.paper,{f:'Marker'}));const b=pop(t,mi,.35);if(b>0)strip('MENOS DE 2,500',540,520,150,C.yel,C.ink,19,{rot:-.04,s:b,j:12});const c=pop(t,li);if(c>0)strip('EN LIBERTAD',540,760,100,'#fff',C.ink,20,{rot:.04,s:c})})},'side');
// S13 that's why every baby counts
shot(st(13)-.1,(t,u,lt)=>{const cu=w(13,'cuenta')-.3;setCam(cam(u,[540,960,1.0],[540,900,1.15]));L(.25,()=>bg(C.green,{rays:'rgba(0,0,0,.08)',ra:Q(t,12)*.1,ry:1000}));
  L(.8,()=>{glow(540,1000,420,.5);baby(540,1250,520,t,{seed:18});if(t>cu)mark(ring(540,1020,330,260),seg(t,cu,cu+.4),12,C.red)});
  L(1.1,()=>{const k=pop(t,cu);if(k>0)strip('CADA BEBÉ CUENTA',540,300,120,C.ink,C.yel,21,{rot:-.04,s:k,j:12})})},'cut');
// S14 no name yet; can't be visited yet: closed gate
shot(st(14)-.1,(t,u,lt)=>{const no=w(14,'nombre')-.3,vi=w(14,'visitar')-.35;setCam(cam(u,[540,960,1.0],[540,940,1.08]));L(.25,()=>bg(C.blue,{dots:.3}));
  L(.7,()=>{baby(540,1000,300,t,{seed:19})});L(1,()=>{if(t>no)at(540,640,-.05,pop(t,no),()=>{piece(0,0,420,130,'#fff',22,{j:5,sh:8});T('NOMBRE: ¿?',0,24,70,C.ink,{f:'Marker'})})});
  L(.9,()=>{const k=out(seg(Q(t,12),vi-.2,vi+.3));if(k>0)at(540,lerp(2900,1660,k),0,1,()=>gate())});
  L(1.1,()=>{const a=pop(t,no);if(a>0)strip('SIN NOMBRE',540,280,160,C.yel,C.ink,23,{rot:-.04,s:a,j:12});const b=pop(t,vi);if(b>0)strip('AÚN NO SE PUEDE VISITAR',540,460,84,C.red,'#fff',24,{rot:.04,s:b})})},'up');
// S15 question: Turrón... or Rosca?
shot(st(15)-.1,(t,u,lt)=>{const tu=w(15,'turrón')-.3,ro=w(15,'rosca')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.3,()=>{g.fillStyle=C.yel;g.fillRect(-W,-H,W*1.5+540,H*3);g.fillStyle=C.pink;g.fillRect(540,-H,W*2,H*3)});
  L(.8,()=>{baby(540,1150,300,t,{seed:20});const a=pop(t,tu,.35);if(a>0)at(270,800,-.06,a,()=>spr('turron',0,0,300,{}));const b=pop(t,ro,.35);if(b>0)at(810,800,.06,b,()=>spr('rosca',0,0,300,{}))});
  L(1.05,()=>{const a=pop(t,st(15));if(a>0)strip('¿CÓMO LE PONDRÍAS?',540,200,110,C.ink,'#fff',2,{rot:-.03,s:a,j:9});const b=pop(t,tu,.2),c=pop(t,ro,.2);if(b>0)strip('TURRÓN',270,920,90,C.red,'#fff',7,{rot:-.04,s:b});if(c>0)strip('ROSCA',810,920,90,C.blue,'#fff',8,{rot:.04,s:c})});
  T(SRC,540,1240,26,C.ink,{f:'Mono',w:700})},'cut');
CY[15]=1400;CY[14]=1760;

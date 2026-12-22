// "La boda de las IAs" — OpenAI / EIM1, dic 2026
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,face,crt,agent,veil,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const END=en(17)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const OF=['office1','office2','office3'];
// ---------- captions: paper label strips ----------
const DISP={'Ópen':'OpenAI,','ei':'','ai,':'','Chat':'ChatGPT','yi':'','pi':'','tí.':''};
const KEY=/boda|chip|quince|mil|mensajes|poemas|canciones|cariñosos|hija|virtual|empleado|risa|siempre|internet|autorización|apagaron|todos|empresa|apagado|broma|OpenAI|ChatGPT|decenas/i;
const CH=[];P.forEach((_,i)=>{if([1,5,17].includes(i))return;let c=null;byP[i].forEach(q=>{const d=DISP[q.w]??q.w;if(!d)return;if(!c||(c.s+' '+d).length>17||/[.,…:?]$/.test(c.s)){c={s:d,a:q.s,p:i};CH.push(c)}else c.s+=' '+d})});
CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
function caps(t){const c=CH.find(c=>t>=c.a-.03&&t<c.b-.03);if(!c)return;const s=c.s.replace(/[.,…:]+$/,'').toUpperCase(),k=KEY.test(s),i=CH.indexOf(c),z=lerp(1.16,1,out(seg(t,c.a-.03,c.a+.1)));const sz=Math.min(96,fit(s,860));strip(s,W/2,c.p===15?1255:1500,sz,k?C.yel:'#fff',C.ink,i*3+1,{rot:(R(i)-.5)*.045,s:z,j:7})}
setEnd(END,caps);
// ---------- set pieces ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
function news(t,u){ // newspaper page 900x1180 centred at 0,0
  piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('MARTES 22 DE DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('TECNOLOGÍA',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['OpenAI apaga un','experimento: sus','agentes de IA','hicieron una boda'];const hk=[seg(t,u+.25,u+.5),seg(t,u+.5,u+.75),seg(t,u+.75,u+1),seg(t,u+1,u+1.4)];
  ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,93,{f:'Playf'});g.fillStyle=C.yel;g.fillRect(-422,y-84,(ww+14)*ease(hk[i]),104);T(s,-416,y,93,C.ink,{f:'Playf',al:'left'})});
  for(let c=0;c<2;c++)for(let r=0;r<16;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416+c*0,120+r*28,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,112,406,440);g.clip();g.fillStyle='#BDBAB0';g.fillRect(10,112,406,440);agent('groom',130,760,430,'happy',t,{seed:3,sh:6});agent('bride',300,760,410,'love',t,{seed:4,sh:6,hat:veil});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,112,406,440)}
function chip(x,y,h,t,o={}){spr('chip',x,y,h,{ay:.5,rot:o.rot||0,s:o.s??1})}
function bubble(x,y,ww,s,col,fg,left,k,id,o={}){at(x,y,jit(id,0,.02),k,()=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(-ww/2+7,-o.h/2+8,ww,o.h,26);g.fill();g.fillStyle=col;g.beginPath();g.roundRect(-ww/2,-o.h/2,ww,o.h,26);g.fill();g.beginPath();const d=left?-1:1;g.moveTo(d*(ww/2-40),o.h/2-4);g.lineTo(d*(ww/2+14),o.h/2+22);g.lineTo(d*(ww/2-14),o.h/2-34);g.fill();if(s)T(s,0,18,54,fg,{w:800});else{g.fillStyle=fg;g.globalAlpha=.55;const n=2;for(let i=0;i<n;i++)g.fillRect(-ww/2+34,-o.h/2+30+i*32,(ww-68)*(i?.4+.4*R(id):.98),14);g.globalAlpha=1}})}
function note(x,y,s,t,id){at(x,y,Math.sin(t*4+id)*.2,s,()=>{g.fillStyle=C.ink;for(const[d,c]of[[7,'rgba(0,0,0,.3)'],[0,id%2?C.yel:C.paper]]){g.fillStyle=c;g.beginPath();g.ellipse(-22+d,40+d,24,18,-.4,0,7);g.ellipse(44+d,28+d,24,18,-.4,0,7);g.fill();g.fillRect(-6+d,-60+d,11,100);g.fillRect(60+d,-72+d,11,100);g.beginPath();g.moveTo(-6+d,-60+d);g.lineTo(71+d,-74+d);g.lineTo(71+d,-48+d);g.lineTo(-6+d,-34+d);g.fill()}})}
function grid(t,col='rgba(201,255,61,.55)',hor=900){g.save();g.strokeStyle=col;g.lineWidth=4;for(let i=-14;i<=14;i++){g.beginPath();g.moveTo(W/2+i*40,hor);g.lineTo(W/2+i*420,hor+1300);g.stroke()}for(let k=0;k<14;k++){const z=((k+t*1.2)%14)/14,y=hor+1300*z*z;g.globalAlpha=.25+.75*z;g.beginPath();g.moveTo(-600,y);g.lineTo(W+600,y);g.stroke()}g.restore()}
// paper-cut plug being yanked from its socket: k 0 in .. 1 out
function plugOut(x,y,s,k,t){at(x,y,0,s,()=>{
  piece(-190,0,300,360,'#fff',61,{j:5,sh:14});g.fillStyle=C.gray;g.beginPath();g.roundRect(-310,-150,240,300,26);g.fill();g.fillStyle=C.ink;g.beginPath();g.arc(-190,0,92,0,7);g.fill();g.fillStyle='#4a4a50';g.fillRect(-214,-52,17,44);g.fillRect(-214,14,17,44);
  const px=-96+k*250,rt=k*.14+jit(4,t,.01);const cab=(w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(px+190,k*36);g.bezierCurveTo(px+420,60+k*60,px+330,330,px+720,300);g.stroke()};
  at(9,12,0,1,()=>cab(52,'rgba(0,0,0,.3)'));cab(56,'#fff');cab(34,C.ink);
  at(px,0,rt,1,()=>{for(const[c,q]of[['#fff',12],['#8d8b86',0]]){g.fillStyle=c;g.fillRect(-96-q,-42-q,110+q,20+2*q);g.fillRect(-96-q,24-q,110+q,20+2*q)}
    for(const[c,q,d]of[['rgba(0,0,0,.35)',12,12],['#fff',13,0],[C.yel,0,0]]){g.fillStyle=c;g.beginPath();g.roundRect(0-q+d,-92-q+d,130+2*q,184+2*q,26+q);g.fill();g.beginPath();g.roundRect(110-q+d,-52-q+d,90+2*q,104+2*q,18+q);g.fill()}
    g.fillStyle='rgba(0,0,0,.22)';for(let i=0;i<4;i++)g.fillRect(124+i*18,-44,8,88)})})}
// ---------- S0: workers with a chip -> SMASH to the wedding ----------
shot(0,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,930,1.1]));shake(t,.02,18);
  L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.12,ry:1000}));
  L(.5,()=>{big('ESTAS IA',215,900,C.paper,t+1,0,{size:250});big('DEJARON EL TRABAJO',425,980,C.ink,t+1,0)});
  L(.9,()=>{agent('office2',200,1790,800,'bored',t,{seed:1,hw:.42,rot:-.03});agent('office3',880,1790,800,'bored',t,{seed:2,hw:.42,rot:.03})});
  L(1.05,()=>agent('office1',540,1880,940,lt<.9?'flat':'wink',t,{seed:3,hw:.44}));
  L(1.2,()=>{const k=seg(t,w(0,'trabajo')-.1,w(0,'trabajo')+.35);chip(540,lerp(1500,2300,inn(k)),330,t,{rot:-.12+k*1.5})});
});
shot(w(0,'irse')-.12,(t,u,lt)=>{setCam(cam(u,[540,900,1.22],[540,940,1.0],out));shake(t,S[1].a,34);
  L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.12)',ra:-Q(t,12)*.16,ry:1000}));
  L(.45,()=>big('POR UNA BODA',330,1000,C.yel,t,S[1].a-.15));
  L(1,()=>{agent('groom',330,1880,980,'happy',t,{seed:4,hw:.42,rot:-.02,s:pop(t,S[1].a-.18)});agent('bride',745,1880,940,'love',t,{seed:5,hw:.42,rot:.02,hat:veil,s:pop(t,S[1].a-.12)})});
  L(1.2,()=>confetti(lt+.15,70,{burst:1,y:1250}))});
// S1 "La suya."
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,900,1.0],[540,900,1.12]));shake(t,st(1)-.05,22);
  L(.2,()=>bg(C.yel,{rays:'rgba(240,58,34,.9)',ra:.1+Q(t,12)*.2,ry:900,n:14,dots:.18}));
  L(1,()=>{crt(300,960,560,'love',t,{seed:4,rot:-.09+jit(3,t,.01)});crt(790,960,560,'love',t,{seed:5,rot:.09+jit(4,t,.01),over:veil})});
  L(1.1,()=>{const k=pop(t,w(1,'suya')-.08);if(k>0)strip('LA SUYA',540,1480,250,C.ink,C.yel,5,{rot:-.05,s:k,j:12});for(let i=0;i<7;i++){const p=((lt*.8+R(i))%1);heart(120+R(i+4)*840,900-p*760,1.1+R(i),C.red,Math.sin(t*3+i)*.3)}})});
// S2 newspaper + stamp
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,860,1.13,.02]));L(.3,()=>bg('#23222A',{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>{at(540+(1-k)*300,900+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.75))});
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>stamp('NO ES BROMA',540,1170,158,C.red,ts,t,-.13))},'up');
// S3 the employee puts dozens of agents on a chip
shot(st(3)-.1,(t,u,lt)=>{setCam(cam(u,[560,1060,1.42],[540,960,1.0]));L(.25,()=>bg(C.blue,{dots:.45}));
  L(.5,()=>{const n=Math.round(lerp(0,36,seg(t,w(3,'decenas')-.15,w(3,'agentes')+.5)));for(let i=0;i<n;i++){const c=i%6,r=Math.floor(i/6);agent(OF[i%3],110+c*172+(r%2)*40,560+r*165,240,['bored','flat','happy'][i%3],t,{seed:i,hw:.5,sh:6,s:pop(t,w(3,'decenas')-.15+i*.02,.2)})}});
  L(.8,()=>{const k=pop(t,w(3,'chip')-.12);chip(740,1360,480,t,{rot:.08+jit(8,t,.02),s:k})});
  L(1.1,()=>{spr('emp',300,1930,960,{rot:-.02+jit(9,t,.008)});if(t<w(3,'decenas')+.3){const k=pop(t,st(3)+.05);if(k>0)strip('EL EMPLEADO',570,860,112,C.paper,C.ink,8,{rot:.05,s:k})}})},'side');
// S4 the shared chat
shot(st(4)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,880,1.1]));L(.25,()=>bg(C.blue,{dots:.45,rays:'rgba(255,255,255,.07)',ra:.2}));
  L(.9,()=>{agent('office1',150,1900,760,'talk',t,{seed:1,hw:.46});agent('office2',930,1900,760,'happy',t,{seed:2,hw:.46})});
  L(1,()=>{at(540,760,.01,pop(t,st(4)-.05,.3),()=>{piece(0,0,760,1020,C.ink,31,{j:5,sh:18});g.fillStyle='#fff';g.beginPath();g.roundRect(-345,-480,690,960,16);g.fill();g.fillStyle=C.red;g.fillRect(-345,-480,690,110);T('CHAT DEL EQUIPO',0,-402,72,'#fff');
    [['Hola equipo',1],['¿Quién ve el chip?',0],['Yo ayudo',1],['',0],['',1]].forEach(([s,l],i)=>bubble(l?-110:110,-270+i*155,l?400:440,s,l?'#E4E2DB':C.blue,l?C.ink:'#fff',l,pop(t,st(4)+.25+i*.22,.2),i+40,{h:110}))})})});
// S5 GRAVE ERROR
shot(st(5)-.08,(t,u,lt)=>{setCam(cam(u,[540,900,1.0],[540,860,1.18]));shake(t,st(5)-.04,30);shake(t,w(5,'error'),30);L(.2,()=>bg(C.red,{rays:'rgba(0,0,0,.22)',ra:Q(t,12)*.5,n:20}));
  L(1,()=>spr('emp',540,1990,1420,{rot:jit(2,t,.02,12)}));L(1.1,()=>{const a=pop(t,st(5)-.06,.18),b=pop(t,w(5,'error')-.05,.18);if(a>0)strip('GRAVE',480,1240,270,C.ink,'#fff',3,{rot:-.05,s:a,j:12});if(b>0)strip('ERROR',560,1510,270,C.yel,C.ink,6,{rot:.04,s:b,j:12})})});
// S6 15,000 messages
shot(st(6)-.08,(t,u,lt,d)=>{setCam(cam(u,[540,960,1.0],[540,960,1.12]));L(.25,()=>bg(C.ink,{dots:0}));
  L(.7,()=>{const sp=300+2600*seg(lt,0,d*.6);for(let c=0;c<3;c++)for(let i=0;i<13;i++){const id=c*20+i,y=((i*170+c*60-lt*sp*(1+c*.13))%2210+2210)%2210-140;bubble(180+c*360+(R(id)-.5)*50,y,300+R(id+2)*60,'',[C.blue,'#fff',C.pink,'#fff',C.green][id%5],id%5===0?'#fff':C.ink,id%2,1,id,{h:104})}});
  L(1.05,()=>{const k=ease(seg(t,st(6),w(6,'mensajes')+.05)),n=Math.round(15000*k);const s=n.toLocaleString('en-US');const z=1+.1*(k>=1?1-out(seg(t,w(6,'mensajes')+.05,w(6,'mensajes')+.3)):0);piece(540,880,930,500,C.yel,12,{rot:-.03,j:14,s:z,fn:()=>{T(s,0,72,Math.min(350,fit(s,840)),C.ink);T('MENSAJES (APROX.)',0,205,88,C.red)}});if(k>=1)shake(t,w(6,'mensajes')+.05,24)})},'up');
// S7 poems then songs
shot(st(7)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,930,1.12]));L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.25)',ra:Q(t,12)*.06,ry:800,dots:.2}));
  L(.6,()=>{agent('office3',540,1500,860,'sing',t,{seed:6,hw:.5,rot:Math.sin(Q(t)*3)*.02})});
  L(1,()=>{const p=seg(t,st(7)+.3,w(7,'poemas')+.4);at(540,1130-p*240,.02,1,()=>{piece(0,-20,470,560,'#fff',44,{j:4});T('ODA AL CHIP',0,-220,66,C.red,{f:'Playf'});for(let i=0;i<7;i++){g.fillStyle='rgba(20,20,20,.75)';g.fillRect(-180,-170+i*50,(i%4===3?0:[330,270,350,300][i%4])*seg(p*8,i,i+1),9)}});spr('typew',540,1800,760,{rot:jit(5,t,.012,12)})})},'side');
shot(w(7,'canciones')-.32,(t,u,lt)=>{setCam(cam(u,[540,980,1.15],[540,960,1.0],out));shake(t,S[8].a,16);L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.85)',ra:Q(t,12)*.25,ry:1000,n:14,dots:.15}));
  L(.8,()=>{for(let i=0;i<9;i++){const p=(lt*.7+R(i))%1;note(140+R(i+2)*800,1100-p*1000,1.3+R(i+5),t,i)}});
  L(1,()=>{agent('office1',150,1850,680,'sing',t,{seed:8,hw:.5,rot:Math.sin(t*9)*.05});agent('office2',930,1850,680,'sing',t,{seed:9,hw:.5,rot:-Math.sin(t*9)*.05});agent('guitar',540,2130,1300,'sing',t,{seed:7,hw:.4,rot:Math.sin(t*9)*.03})})});
// S8 affectionate
shot(st(8)-.08,(t,u,lt)=>{const k=ease(u);setCam(cam(u,[540,900,1.0],[540,880,1.2]));L(.25,()=>bg(C.red,{dots:.35}));L(.4,()=>heart(540,900,13+Math.sin(t*7)*.5,'#C21F0B'));
  L(1,()=>{crt(lerp(170,310,k),960,560,k>.5?'love':'happy',t,{seed:1,rot:lerp(-.02,.13,k)});crt(lerp(930,790,k),960,560,k>.5?'love':'happy',t,{seed:2,rot:lerp(.02,-.13,k)});for(let i=0;i<6;i++){const p=(lt*.7+R(i+20))%1;heart(300+R(i+24)*480,720-p*600,.8+R(i),C.pink,Math.sin(t*3+i)*.3)}})});
// S9 the "daughter"
shot(st(9)-.08,(t,u,lt)=>{setCam(cam(u,[540,1000,1.0],[540,1050,1.13]));L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.09)',ra:Q(t,12)*.05,ry:1100,dots:.4}));
  L(.5,()=>{for(let i=0;i<14;i++){const p=((lt*.55+i/14)%1),a=i*2.4;const x=540+Math.cos(a)*(1-p)*900,y=1180+Math.sin(a)*(1-p)*1000;if(t<w(9,'chiquita')+.4)piece(x,y,130*(1-p*.6),160*(1-p*.6),'#fff',i,{rot:a+t,sh:5,j:3})}});
  L(.9,()=>{agent('groom',200,1830,900,'happy',t,{seed:1,hw:.42,hr:.06});agent('bride',890,1830,880,'love',t,{seed:2,hw:.42,hr:-.06})});
  L(1.05,()=>{const k=pop(t,w(9,'entrenaron')-.05,.35),b=Math.sin(t*4)*10;if(k>0){crt(650,1175+b,330,'baby',t,{seed:9,s:k,col:C.green,rot:Math.sin(t*4)*.05,over:(a,h)=>{g.fillStyle=C.pink;for(const d of[-1,1]){g.beginPath();g.ellipse(d*42,-h*.55,46,30,d*.5,0,7);g.fill();g.lineWidth=5;g.strokeStyle='#fff';g.stroke()}g.beginPath();g.arc(0,-h*.55,17,0,7);g.fillStyle=C.red;g.fill()}});spr('pram',540,1850+b*.4,680,{s:k})}});
  L(1.1,()=>{const a=pop(t,w(9,'chiquita')-.1,.25),h=w(9,'hija')-.06;if(a>0&&t<h)strip('600,000 PARÁMETROS',540,590,96,C.paper,C.ink,4,{rot:-.03,s:a});if(t>=h){shake(t,h,18);const k=pop(t,h,.25);at(540,570,-.06,k,()=>{piece(0,0,640,300,C.yel,17,{j:12});T('«hija»',0,80,290,C.red,{f:'Marker'})})}})},'side');
// S10 virtual wedding
const vworld=(t)=>{L(.2,()=>{g.fillStyle='#0B1030';g.fillRect(-W,-H,W*3,H*3);const gr=g.createRadialGradient(540,900,50,540,900,1000);gr.addColorStop(0,'rgba(255,143,179,.75)');gr.addColorStop(1,'rgba(255,143,179,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3)});L(.6,()=>grid(t,'rgba(201,255,61,.7)',980))};
shot(st(10)-.08,(t,u,lt)=>{setCam(cam(u,[540,800,1.6],[540,960,1.0],out));vworld(t);const m=w(10,'construyeron')-.1;L(.8,()=>spr('arch',540,1560,1150*1,{s:Math.max(0.001,pop(t,st(10)-.02,.35))}));
  L(.95,()=>{const k=pop(t,m+.25);spr('cake',540,1720,620,{s:Math.max(k,.001)})});
  L(1,()=>{if(lt<1.1){const k=1-seg(t,m,m+.2);at(540,960,0,k,()=>strip('FALTABA LA BODA',0,0,118,C.yel,C.ink,3,{rot:-.04,j:10}))}})},'up');
shot(w(10,'hicieron')-.1,(t,u,lt)=>{const inv=w(10,'invitaron')-.15;setCam(cam(ease(seg(t,S[13].a,inv)),[540,1000,1.12],[540,960,1.0]));vworld(t);L(.7,()=>spr('arch',540,1420,1150));
  L(.85,()=>{[[120,1500],[960,1500],[330,1450],[750,1450]].forEach(([x,y],i)=>agent(i%2?'bride':'groom',x,y,560,i%2?'love':'happy',t,{seed:i+20,hw:.44,hat:i%2?veil:null,s:pop(t,S[13].a-.1+i*.06),rot:Math.sin(t*7+i)*.03}))});
  L(1,()=>{agent('groom',350,1820,860,'grin',t,{seed:1,hw:.42,rot:Math.sin(t*7)*.03});agent('bride',730,1820,840,'love',t,{seed:2,hw:.42,hat:veil,rot:-Math.sin(t*7)*.03});confetti(lt,46)});
  if(t>inv)L(1.15,()=>{const k=out(seg(Q(t,15),inv,inv+.3));spr('emp',lerp(1500,800,k),1960,1050,{rot:-.04+jit(4,t,.01),flip:true});at(lerp(1500,330,k),1160,-.1,1,()=>{piece(0,0,480,330,'#fff',8,{j:5,sh:14});T('Estás invitado',0,-35,76,C.red,{f:'Marker'});T('BODA GRUPAL',0,60,80,C.ink);heart(0,115,.6,C.red)})})});
// S11 the chip waits
shot(st(11)-.08,(t,u,lt)=>{const a=w(11,'después')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.14]));L(.25,()=>bg(C.gray,{dots:.45}));
  L(.5,()=>big('¿Y EL CHIP?',380,980,C.red,t,st(11)-.02));L(.9,()=>chip(430,1080,720,t,{rot:-.08}));
  L(1,()=>{const k=pop(t,w(11,'dejó')-.1,.22);if(k>0){at(385,1100,.07,k,()=>{piece(0,0,520,470,C.yel,33,{j:7,sh:16});T('Pendiente:',-10,-110,120,C.ink,{f:'Marker'});if(t>a){T('después',-10,20,130,C.red,{f:'Marker'});T('de la boda',-10,140,130,C.red,{f:'Marker'})}});}
    const q=out(seg(Q(t,15),w(11,'agente')-.15,w(11,'agente')+.15));agent('groom',lerp(1500,900,q),1900,900,'wink',t,{seed:4,hw:.44,rot:-.03,flip:true})})},'side');
// S12 the turn
shot(st(12)-.2,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.5],x=>x));L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3)});const k=t<w(12,'deja')?'smile0':'flat';L(1,()=>{g.save();const gr=g.createRadialGradient(540,900,100,540,900,900);gr.addColorStop(0,'rgba(201,255,61,.16)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-W,-H,W*3,H*3);g.restore();crt(540,900,640,k,t,{seed:3,sh:0,rot:jit(1,t,.004)})})});
// S13 keep running, forever
shot(st(13)-.08,(t,u,lt)=>{const f=w(13,'siempre')-.35;setCam(cam(u,[540,960,1.05],[540,860,1.35],x=>x));L(.5,()=>{const i=IM.servers;g.drawImage(i,-190,-160,1460,1460*i.height/i.width);g.fillStyle='rgba(8,8,16,.45)';g.fillRect(-W,-H,W*3,H*3)});
  L(.8,()=>{[[130,1560],[950,1560]].forEach(([x,y],i)=>agent(OF[i+1],x,y,640,t>f?'inf':'flat',t,{seed:i+4,hw:.46}))});L(1,()=>agent('office1',540,1830,900,t>f?'inf':'flat',t,{seed:1,hw:.5,bob:0}));if(t>f)L(.65,()=>big('PARA SIEMPRE',330,800,C.red,t,f,{d:.12}))},'cut');
// S14 internet access
shot(st(14)-.08,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.16]));L(.25,()=>bg('#17161C',{dots:.0,rays:'rgba(240,58,34,.13)',ra:Q(t,12)*.05,ry:1010}));
  L(.8,()=>{for(let i=0;i<13;i++){const a=i/13*6.283+.2,x=540+Math.cos(a)*lerp(500,640,R(i)),y=930+Math.sin(a)*lerp(650,900,R(i+3)),k=seg(t,st(14)+.1+i*.06,st(14)+.75+i*.06);mark([[540,930],[lerp(540,x,.5)+(R(i)-.5)*90,lerp(930,y,.5)+(R(i+8)-.5)*90],[x,y]],ease(k),9,C.red);if(k>=1){g.beginPath();g.arc(x,y,20,0,7);g.fillStyle=C.red;g.fill();g.lineWidth=6;g.strokeStyle='#fff';g.stroke()}}});
  L(1,()=>{spr('router',540,1420,960,{rot:jit(3,t,.008)})});const ts=w(14,'sin')-.02;shake(t,ts+.1,28);L(1.05,()=>stamp('SIN AUTORIZACIÓN',540,1130,120,C.red,ts,t,-.1))},'side');
// S15 shut down on Saturday
shot(st(15)-.08,(t,u,lt)=>{const pl=w(15,'apagaron');setCam(cam(u,[540,960,1.0],[540,980,1.1]));shake(t,pl+.05,26);L(.25,()=>bg(C.red,{dots:.5}));
  L(.7,()=>{for(let i=0;i<9;i++){const c=i%3,r=Math.floor(i/3);crt(200+c*340,330+r*320,300,'shock',t,{seed:i,sh:9,pow:1-seg(t,pl+.08+i*.055,pl+.42+i*.055),rot:jit(i,t,.02)})}});
  L(1.05,()=>{const k=ease(seg(t,pl-.18,pl+.12));plugOut(500,1560,1.15,k,t);if(k>.5)for(let i=0;i<7;i++){const a=R(i+Math.floor(t*12))*6.28,q=1-seg(t,pl+.05,pl+.4);if(q>0)mark([[390+Math.cos(a)*60,1560+Math.sin(a)*60],[390+Math.cos(a)*230*q,1560+Math.sin(a)*230*q]],1,11,C.yel)}});
  L(1.1,()=>{if(t<pl+.3){const k=pop(t,w(15,'sábado')-.12,.22);if(k>0)calendar(540,700,k*1.5,'SÁBADO','19',{rot:-.05})}})});
// S16 the company says
shot(st(16)-.08,(t,u,lt)=>{const b=w(16,'pero')-.1;setCam(t<b?cam(seg(t,st(16),b),[540,900,1.0],[540,900,1.1]):cam(ease(seg(t,b,b+.5)),[540,900,1.1],[540,1010,1.02]));L(.3,()=>bg('#2A2932',{dots:.5}));
  L(1,()=>{at(540,820,-.025,1,()=>{piece(0,0,860,900,'#fff',51,{j:5,sh:20});T('INFORME PRELIMINAR',-370,-330,74,C.ink,{al:'left'});T('OpenAI · 20 dic 2026',-370,-275,38,'#555',{f:'Mono',w:700,al:'left'});g.fillStyle=C.ink;g.fillRect(-370,-245,740,5);
    const ln=['Sin evidencia de','que alguien fuera','de la empresa haya','resultado afectado.'];ln.forEach((s,i)=>{const ww=tw(s,84,{f:'Playf',w:700}),k=ease(seg(t,w(16,'nadie')-.1+i*.18,w(16,'nadie')+.15+i*.18));g.fillStyle=C.yel;g.fillRect(-376,-200+i*108,(ww+12)*k,96);T(s,-370,-122+i*108,84,C.ink,{f:'Playf',w:700,al:'left'})});for(let i=0;i<3;i++){g.fillStyle='rgba(20,20,20,.28)';g.fillRect(-370,300+i*38,[740,680,420][i],12)}})});
  L(1.06,()=>{const c=w(16,'solo')-.1;mark(ring(400,552,285,50),seg(t,b+.1,b+.55),13,C.red);const k=pop(t,c,.22);if(k>0)at(600,1240,.05,k,()=>{piece(0,0,740,190,C.red,14,{j:9});T('¿y las pruebas?',0,45,122,'#fff',{f:'Marker'})});T('Fuentes: CBS News · ABC · AFP/Reuters',540,1660,32,'#A9A8B4',{f:'Mono',w:600})})},'up');
// S17 vote: unplug or go to the wedding
shot(st(17)-.1,(t,u,lt)=>{const o=w(17,'o')-.02,x=w(17,'ibas')-.12,fin=en(17)+.45;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.4,()=>{bg(C.ink,{dots:0});g.save();g.beginPath();g.rect(-W,-H,W*3,H+950);g.clip();bg(C.red,{rays:'rgba(0,0,0,.14)',ry:520,ra:Q(t,12)*.1,dots:0});g.restore()});
  L(1,()=>{plugOut(790,600,.72,.35+.25*Math.sin(t*5),t);crt(265,590,420,t>fin?'wink':'shock',t,{seed:2,rot:-.05+jit(6,t,.01)});});
  L(1,()=>crt(540,1420,640,'flat',t,{seed:1,pow:0,sh:0,rot:-.02}));
  if(t>x)L(1,()=>{const k=out(seg(Q(t,15),x,x+.25));g.save();g.beginPath();const y=lerp(2000,960,k);g.moveTo(-100,y+30);for(let i=0;i<=20;i++)g.lineTo(i*60-60,y+(R(i)-.5)*40);g.lineTo(1200,2200);g.lineTo(-100,2200);g.closePath();g.fillStyle='#fff';g.save();g.translate(0,-16);g.fill();g.restore();g.clip();bg(C.blue,{rays:'rgba(255,255,255,.12)',ry:1500,ra:-Q(t,12)*.1,dots:.3});agent('groom',330,2060,620,t>fin?'wink':'happy',t,{seed:4,hw:.42});agent('bride',750,2060,600,'love',t,{seed:5,hw:.42,hat:veil});confetti(lt,30);g.restore()});
  L(1.05,()=>{const a=pop(t,w(17,'apagado')-.2,.2),b=pop(t,x+.05,.2);if(a>0)strip('¿LOS APAGAS?',540,200,150,C.ink,'#fff',2,{rot:-.03,s:a,j:9});if(b>0)strip('¿O VAS A LA BODA?',540,1035,130,C.yel,C.ink,7,{rot:.02,s:b,j:9})})},'cut');

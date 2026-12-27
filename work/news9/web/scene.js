// "Un venado atropella a dos policías" — Ogden, Utah (Gephardt Daily, WHIO-TV, 25 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: Gephardt Daily · WHIO-TV (25 dic 2026)';
// ---------- captions ----------
const DISP={'Ógden,':'Ogden,'};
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
// police officer: body cut-out + flashing beacon head
function cop(n,x,y,h,t,o={}){const yy=y+(o.walk?Math.abs(Math.sin(Q(t,12)*9))*-14:0);at(x,yy,jit((o.seed||0)+1,t,.008)+(o.rot||0),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});const d=h*(o.hd||.17);
  at(0,-h+d*.40+Math.sin(t*5+(o.seed||0))*4,Math.sin(Q(t,12)*2+(o.seed||0))*.06,1,()=>{const on=Math.floor(Q(t,12)*6+(o.seed||0))%2===0;if(on)glow(0,-d*.55,d*.95,.75,'255,40,30');spr('beacon',0,0,d,{sh:4})})})}
// christmas light strand along a sagging line
function lights(x0,x1,y,sag,t,n=12){g.strokeStyle='#1d2a1d';g.lineWidth=5;g.beginPath();for(let i=0;i<=40;i++){const f=i/40;g.lineTo(lerp(x0,x1,f),y+Math.sin(f*Math.PI)*sag)}g.stroke();
  const cols=[C.red,C.yel,'#3DDC84','#4DA3FF',C.pink];for(let i=0;i<n;i++){const f=(i+.5)/n,x=lerp(x0,x1,f),yy=y+Math.sin(f*Math.PI)*sag+16;const on=(Math.floor(Q(t,12)*4)+i)%3!==0;
    if(on)glow(x,yy+10,46,.6,'255,240,180');g.fillStyle=cols[i%5];g.beginPath();g.ellipse(x,yy+12,13,20,0,0,7);g.fill();g.fillStyle='#222';g.fillRect(x-8,yy-8,16,10)}}
function fall(k,t,s0=1,sd=0){const a=out(k);cop('cop1',lerp(330,760,a),lerp(1620,1150,a),lerp(980,640,a)*s0,t,{seed:1+sd,rot:-1.45*a});cop('cop2',lerp(760,330,a),lerp(1620,1430,a),lerp(960,640,a)*s0,t,{seed:2+sd,rot:1.45*a})}
function note(x,y,s,col,rot=0){at(x,y,rot,s,()=>{g.fillStyle=col;g.strokeStyle=col;g.lineWidth=9;g.beginPath();g.ellipse(-20,40,26,19,-.4,0,7);g.fill();g.beginPath();g.ellipse(50,24,26,19,-.4,0,7);g.fill();g.fillRect(2,-60,9,100);g.fillRect(72,-76,9,100);g.beginPath();g.moveTo(2,-60);g.lineTo(81,-76);g.lineTo(81,-50);g.lineTo(2,-34);g.fill()})}
function stars(x,y,t,r=120,n=5){for(let i=0;i<n;i++){const a=t*4+i*6.283/n;at(x+Math.cos(a)*r,y+Math.sin(a)*r*.35,a,1,()=>{g.fillStyle=C.yel;g.strokeStyle=C.ink;g.lineWidth=4;g.beginPath();for(let k=0;k<10;k++){const rr=k%2?14:34,aa=k*Math.PI/5;g.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}g.closePath();g.fill();g.stroke()})}}
function speed(t,y0,y1,n=16,dir=1){g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=7;for(let i=0;i<n;i++){const y=lerp(y0,y1,R(i)),x=((R(i+3)*W*1.6+Q(t,12)*2400*dir)%(W*1.6))-W*.3,l=140+R(i+7)*260;g.beginPath();g.moveTo(x,y);g.lineTo(x-l*dir,y);g.stroke()}}
function tangle(x,y,t,s=1){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=C.red;g.lineWidth=9;g.lineCap='round';g.beginPath();for(let i=0;i<=60;i++){const a=i*.55+Q(t,12)*2,r=70+40*Math.sin(i*1.7);g.lineTo(Math.cos(a)*r*1.6,Math.sin(a)*r*.7)}g.stroke();g.restore()}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('25 DE DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('ESTADOS UNIDOS',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Venado tumba a','dos policías','que lo rescataban'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,86,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,86,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle='#1B1A22';g.fillRect(10,30,406,420);spr('deer',213,420,330,{sh:0});g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,24,'#555',{f:'Mono',w:700})}
function rednose(x,y,r,t){glow(x,y,r*2.4,.7,'255,40,30');g.fillStyle='#fff';g.beginPath();g.arc(x,y,r+8,0,7);g.fill();g.fillStyle=C.red;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(x-r*.3,y-r*.3,r*.3,0,7);g.fill()}
function bubble(x,y,ww,h,s,col,fg,k,left=true){if(k<=0)return;at(x,y,0,k,()=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(-ww/2+7,-h/2+8,ww,h,26);g.fill();g.fillStyle=col;g.beginPath();g.roundRect(-ww/2,-h/2,ww,h,26);g.fill();const d=left?-1:1;g.beginPath();g.moveTo(d*(ww/2-60),h/2-4);g.lineTo(d*(ww/2-20),h/2+40);g.lineTo(d*(ww/2-110),h/2-4);g.fill();T(s,0,h*.17,h*.5,fg)})}

// S0 hook: a deer ran over two police officers
shot(0,(t,u,lt)=>{const ve=w(0,'venado')-.15,na=w(0,'navidad')-.2;setCam(cam(u,[540,1000,1.0],[540,1060,1.06]));shake(t,ve+.25,30);
  L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.12,ry:1000}));
  L(.4,()=>{if(t>na-.1)lights(-40,1120,90,90,t,13)});
  L(.6,()=>{big('ATROPELLADOS',300,960,C.paper,t,0.05,{size:200});big('POR UN VENADO',480,960,C.ink,t,ve,{size:170})});
  L(.9,()=>{const k=seg(Q(t,12),ve+.25,ve+.5);fall(k,t);if(k>0){stars(150,1000,t,90,5);stars(950,1300,t+1,90,5)}});
  L(1.1,()=>{const k=seg(Q(t,12),ve-.1,ve+.45);if(k>0&&k<1){spr('deerrun',lerp(-500,1600,k),1300-Math.sin(k*Math.PI)*260,620)}});
  L(1.15,()=>{const k=pop(t,na);if(k>0)strip('¡EN PLENA NAVIDAD!',540,1450,92,C.yel,C.ink,3,{rot:-.04,s:k,j:9})})});
// S1 and without a sleigh
shot(st(1)-.1,(t,u,lt)=>{const tr=w(1,'trineo')-.2;setCam(cam(u,[540,900,1.12],[540,900,1.0],out));shake(t,tr+.3,16);
  L(.25,()=>bg(C.green,{rays:'rgba(0,0,0,.07)',ra:.1+Q(t,12)*.15,ry:900,n:14,dots:.2}));
  L(.8,()=>{for(let i=0;i<14;i++){const p=((lt*.25+R(i))%1);g.fillStyle='#fff';g.beginPath();g.arc(R(i+2)*W,p*1900,8+R(i)*10,0,7);g.fill()}});
  L(1,()=>{const k=out(seg(Q(t,12),st(1)-.1,st(1)+.4));spr('sled',lerp(1500,540,k),1150,520,{sh:16});mark([[220,700],[860,1260]],seg(t,tr+.2,tr+.4),30,C.red);mark([[860,700],[220,1260]],seg(t,tr+.35,tr+.55),30,C.red)});
  L(1.1,()=>{const k=pop(t,tr);if(k>0)strip('SIN TRINEO',540,380,150,C.ink,C.yel,5,{rot:-.04,s:k,j:10})})});
// S2 newspaper + stamp + where
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,860,1.1,.02]));L(.3,()=>bg(DARK,{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>{at(540+(1-k)*300,860+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.5))});
  const ts=w(2,'broma')-.02,og=w(2,'gden')-.15,ee=w(2,'estados')-.15;shake(t,ts+.1,30);L(1.05,()=>{if(t<og-.05)stamp('NO ES BROMA',540,1130,150,C.red,ts,t,-.13);const a=pop(t,og);if(a>0)strip('OGDEN, UTAH',540,1180,120,C.yel,C.ink,9,{rot:-.03,s:a,j:9});const b=pop(t,ee);if(b>0)strip('ESTADOS UNIDOS',540,1360,76,'#fff',C.ink,10,{rot:.03,s:b})})},'up');
// S3 antlers stuck in a backyard
shot(st(3)-.1,(t,u,lt)=>{const cu=w(3,'cuernos')-.2,pa=w(3,'patio')-.2;setCam(cam(u,[540,960,1.0],[560,820,1.18]));
  L(.3,()=>full('house',.25));L(.5,()=>lights(-40,1120,240,60,t,12));
  L(.9,()=>{at(540,1450,jit(3,t,.05,12),1,()=>spr('deer',0,0,760,{sh:18}))});
  L(1,()=>{if(t>cu)tangle(720,790,t,seg(t,cu,cu+.3))});
  L(1.1,()=>{const a=pop(t,cu);if(a>0)strip('¡ATORADO!',540,330,150,C.red,'#fff',11,{rot:-.04,s:a,j:12});const b=pop(t,pa);if(b>0)strip('EN UN PATIO',540,1560,90,'#fff',C.ink,12,{rot:.03,s:b})})},'side');
// S4 outlets disagree: tree or swing?
shot(st(4)-.08,(t,u,lt)=>{const ar=w(4,'árbol')-.3,co=w(4,'columpio')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.3,()=>{g.fillStyle=C.pink;g.fillRect(-W,-H,W+540,H*3);g.fillStyle=C.blue;g.fillRect(540,-H,W*2,H*3)});
  L(.9,()=>{const a=pop(t,ar-.15,.3);if(a>0)at(270,1300,-.03,a,()=>spr('tree',0,0,900));const b=pop(t,co-.15,.3);if(b>0)at(810,1300,.03,b,()=>spr('swing',0,0,700))});
  L(1.1,()=>{const k=pop(t,st(4));if(k>0)strip('LOS MEDIOS NO COINCIDEN',540,230,84,C.ink,'#fff',26,{rot:-.03,s:k});const a=pop(t,ar,.2);if(a>0)strip('¿UN ÁRBOL?',270,1420,80,C.yel,C.ink,27,{rot:-.04,s:a});const b=pop(t,co,.2);if(b>0)strip('¿UN COLUMPIO?',810,1420,76,C.yel,C.ink,28,{rot:.04,s:b})})},'cut');
// S5 two officers arrive to rescue it
shot(st(5)-.08,(t,u,lt)=>{const re=w(5,'rescatarlo')-.2;setCam(cam(u,[540,1000,1.0],[540,1000,1.08]));L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.10)',ra:Q(t,12)*.06,ry:1000,dots:.4}));
  L(.8,()=>{const k=out(seg(Q(t,12),st(5)-.08,st(5)+.9));cop('cop1',lerp(-300,300,k),1620,1000,t,{seed:3,walk:k<1});cop('cop2',lerp(1380,780,k),1620,980,t,{seed:4,walk:k<1,flip:true})});
  L(1.1,()=>{const a=pop(t,st(5));if(a>0)strip('DOS POLICÍAS',540,280,140,C.yel,C.ink,13,{rot:-.04,s:a,j:10});const b=pop(t,re);if(b>0)strip('AL RESCATE',540,450,110,C.red,'#fff',14,{rot:.03,s:b,j:10})})},'side');
// S6 but the deer didn't wait
shot(st(6)-.08,(t,u,lt)=>{const es=w(6,'esper')-.2;setCam(cam(u,[540,960,1.0],[600,900,1.2],x=>x));shake(t,es+.1,14);
  L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.85)',ra:Q(t,12)*.2,ry:900,n:14,dots:.15}));
  L(.9,()=>at(540,1500,jit(6,t,.07,12),1,()=>spr('deer',0,0,900,{sh:18})));
  L(1.1,()=>{const a=pop(t,es);if(a>0)strip('NO ESPERÓ',540,330,170,C.ink,'#fff',15,{rot:-.04,s:a,j:12})})});
// S7 freed itself and bolted straight at them
shot(st(7)-.08,(t,u,lt)=>{const so=w(7,'solt')-.2,di=w(7,'directo')-.2;setCam(cam(u,[540,960,1.0],[540,960,1.12]));shake(t,so+.1,22);
  L(.25,()=>bg(C.red,{rays:'rgba(255,255,255,.14)',ra:Q(t,12)*.3,ry:1000,n:20,dots:.2}));
  L(.5,()=>speed(t,300,1500,18,-1));
  L(.9,()=>{const k=seg(Q(t,12),so,en(7));at(540,1300,0,1,()=>spr('deerrun',0,0,lerp(380,1250,inn(k)),{flip:true,ay:.6}))});
  L(1.1,()=>{const a=pop(t,so);if(a>0&&t<di)strip('¡SE SOLTÓ SOLITO!',540,300,120,C.yel,C.ink,16,{rot:-.04,s:a,j:10});const b=pop(t,di);if(b>0)strip('DIRECTO A ELLOS',540,300,120,C.ink,'#fff',17,{rot:.03,s:b,j:10})})},'cut');
// S8 boom: both on the ground
shot(st(8)-.05,(t,u,lt)=>{const pu=st(8),su=w(8,'suelo')-.2;setCam(cam(u,[540,1000,1.15],[540,1040,1.0],out));shake(t,pu+.05,40);shake(t,su+.1,20);
  L(.25,()=>bg(C.green,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.2,ry:1200,n:18,dots:.2}));
  L(.9,()=>{const k=seg(Q(t,12),pu,pu+.35);fall(k,t,1,4);if(k>0){stars(150,1000,t,90,5);stars(950,1300,t+1,90,5)}
    const d=seg(Q(t,12),pu-.05,pu+.5);if(d<1)spr('deerrun',lerp(500,-700,d),1000,560,{flip:true})});
  L(1.1,()=>{big('¡PUM!',420,900,C.ink,t,pu,{size:330,out:12,oc:'#fff'});const b=pop(t,su);if(b>0)strip('LOS DOS, AL SUELO',540,700,100,C.red,'#fff',18,{rot:-.03,s:b,j:10})})},'cut');
// S9 quiet beat: the best part
shot(st(9)-.15,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.3],x=>x));L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>{glow(540,1000,700,.22,'255,225,0');fall(1,t,.85,6);big('Y AHORA',420,860,'#fff',t,st(9)-.05,{size:150});big('LO MEJOR',620,860,C.yel,t,w(9,'mejor')-.15,{size:150})})});
CY[9]=1700;
// S10 they got up, they're fine... and laughing
shot(st(10)-.08,(t,u,lt)=>{const le=w(10,'levantaron')-.2,bi=w(10,'bien')-.2,ri=w(10,'reían')-.3;setCam(cam(u,[540,1000,1.0],[540,960,1.08]));
  L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.22)',ra:Q(t,12)*.06,ry:900,dots:.2}));
  L(.9,()=>{fall(1-seg(Q(t,12),le,le+.6),t,1,8)});
  L(1.1,()=>{stamp('ESTÁN BIEN',540,330,130,C.blue,bi,t,-.08);bubble(280,620,330,150,'¡JA JA!','#fff',C.ink,pop(t,ri,.25),true);bubble(800,700,330,150,'¡JA JA!',C.yel,C.ink,pop(t,ri+.25,.25),false)})},'up');
// S11 a fellow officer recorded it all
shot(st(11)-.08,(t,u,lt)=>{const gr=w(11,'grabó')-.2;setCam(cam(u,[540,960,1.0],[540,960,1.1]));L(.25,()=>bg(DARK,{dots:.5}));
  L(.8,()=>{at(540,900,-.03,pop(t,st(11)-.05,.3),()=>{piece(0,0,860,1000,'#2a2a30',40,{j:4,sh:16});g.save();g.beginPath();g.rect(-400,-460,800,920);g.clip();full('house',.35);g.restore();
    spr('deer',60,380,420,{sh:0});const on=Math.floor(t*2)%2===0;if(on){g.fillStyle=C.red;g.beginPath();g.arc(-330,-400,22,0,7);g.fill()}T('REC',-290,-386,46,'#fff',{al:'left'});g.strokeStyle='#fff';g.lineWidth=8;[[-380,-440,1,1],[380,-440,-1,1],[-380,440,1,-1],[380,440,-1,-1]].forEach(([x,y,a,b])=>{g.beginPath();g.moveTo(x,y+70*b);g.lineTo(x,y);g.lineTo(x+70*a,y);g.stroke()})})});
  L(1,()=>{const k=pop(t,gr-.1,.3);if(k>0)at(860,1500,.1,k,()=>spr('bodycam',0,0,380))});
  L(1.1,()=>{const a=pop(t,gr);if(a>0)strip('¡LO GRABÓ TODO!',540,230,120,C.yel,C.ink,19,{rot:-.04,s:a,j:10})})},'side');
// S12 police posted it with music; media call it "the reindeer"
shot(st(12)-.08,(t,u,lt)=>{const mu=w(12,'musiquita')-.3,re=w(12,'reno')-.25;setCam(cam(u,[540,960,1.0],[540,900,1.1]));shake(t,re+.1,18);
  L(.25,()=>bg(t<re?C.blue:C.red,{rays:'rgba(255,255,255,.12)',ra:Q(t,12)*.1,ry:900,dots:.3}));
  L(.8,()=>{if(t>mu)for(let i=0;i<8;i++){const p=((lt*.6+R(i))%1);note(100+R(i+3)*880,1500-p*1200,.8+R(i)*.6,[C.yel,'#fff',C.pink][i%3],Math.sin(t*3+i)*.3)}});
  L(1,()=>{if(t<re){const i=IM.phone;if(!i)return;const h=1150,ww=i.width*h/i.height;at(540,900,-.04+jit(2,t,.01),pop(t,st(12)-.05,.3),()=>{spr('phone',0,h/2,h);g.save();g.beginPath();g.rect(-ww*.38,-h*.4,ww*.76,h*.8);g.clip();g.fillStyle='#222';g.fillRect(-ww,-h,ww*2,h*2);spr('deer',0,h*.15,h*.35,{sh:0});g.restore();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.moveTo(-40,-60);g.lineTo(50,0);g.lineTo(-40,60);g.fill()})}
    else{const k=pop(t,re,.3);at(540,1350,0,k,()=>{spr('deer',0,0,880,{sh:18});rednose(362,-578,40,t)});lights(-40,1120,90,80,t,13)}});
  L(1.1,()=>{const a=pop(t,mu);if(a>0&&t<re)strip('CON MUSIQUITA',540,230,120,C.yel,C.ink,20,{rot:-.04,s:a,j:10});const b=pop(t,re);if(b>0)strip('«EL RENO»',540,330,170,C.yel,C.ink,21,{rot:.03,s:b,j:12})})},'cut');
// S13 police summary: the good news / the unexpected news
shot(st(13)-.08,(t,u,lt)=>{const bu=w(13,'buena')-.25,in_=w(13,'inesperada')-.25;setCam(cam(u,[540,960,1.0],[540,940,1.06]));L(.25,()=>bg(C.paper,{dots:.4}));
  L(.7,()=>{const k=pop(t,st(13)-.05,.3),m=out(seg(Q(t,12),bu-.1,bu+.3));if(k>0)at(lerp(540,560,m),lerp(1450,1610,m),jit(5,t,.03,12),k,()=>spr('deer',0,0,lerp(900,470,m),{sh:18}))});L(.9,()=>{const a=pop(t,st(13),.3);if(a>0)at(540,300,-.02,a,()=>strip('LA POLICÍA LO RESUMIÓ',0,0,86,C.ink,'#fff',22));
    const b=pop(t,bu,.3);if(b>0)at(540,640,-.03,b,()=>{piece(0,0,900,330,'#3DDC84',23,{j:5,sh:14});T('LA BUENA:',0,-40,90,C.ink);T('EL VENADO SE LIBERÓ',0,80,80,C.ink)});
    const c=pop(t,in_,.3);if(c>0)at(540,1060,.03,c,()=>{piece(0,0,900,330,C.yel,24,{j:5,sh:14});T('LA INESPERADA:',0,-40,90,C.ink);T('SE LLEVÓ A DOS AGENTES',0,80,74,C.red)})});
  L(1,()=>{T(SRC,540,1900,26,C.ink,{f:'Mono',w:700})})},'up');
CY[13]=1720;
// S14 vote: rescue it or let it be?
shot(st(14)-.1,(t,u,lt)=>{const re=w(14,'rescatas')-.3,so=w(14,'solito')-.35;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.3,()=>{g.fillStyle=C.red;g.fillRect(-W,-H,W*3,H+950);g.fillStyle=C.blue;g.fillRect(-W,950,W*3,H*2)});
  L(.9,()=>{const a=pop(t,st(14)-.05,.3);if(a>0)at(0,0,0,1,()=>{cop('cop1',300,900,640,t,{seed:12,s:a});cop('cop2',760,900,620,t,{seed:13,s:a})});const b=pop(t,st(14)+.1,.3);if(b>0)at(540,1560,.02,b,()=>spr('deer',0,0,520))});
  L(1.1,()=>{const a=pop(t,re);if(a>0)strip('¿LO RESCATAS?',540,170,120,C.ink,'#fff',30,{rot:-.03,s:a,j:9});const b=pop(t,so,.2);if(b>0)strip('¿O LO DEJAS SOLITO?',540,1050,110,C.yel,C.ink,31,{rot:.03,s:b,j:9});T(SRC,540,1900,26,'#fff',{f:'Mono',w:700})})},'cut');
CY[14]=1720;

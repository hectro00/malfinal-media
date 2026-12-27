// "La firma de Messi, tatuada" — Rolfi Montenegro (Infobae MX, Excélsior, J. Astillero, 26 dic 2026)
import {g,W,H,C,clamp,lerp,seg,ease,out,inn,back,R,Q,jit,IM,at,spr,T,tw,fit,piece,strip,bg,confetti,heart,mark,ring,stamp,calendar,S,shot,cam,setCam,shake,L,setEnd,tint} from './collage.js';
const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
const st=i=>P[i].start,en=i=>P[i].end;const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
const w=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
const NL=P.length-1;const END=en(NL)+1.5;export const FRAMES=Math.round(END*30);
const pop=(t,t0,d=.3)=>t<t0?0:back(seg(Q(t,15)+.034,t0,t0+d));
const SRC='Fuentes: Infobae México · Excélsior (26 dic 2026)';
// ---------- captions ----------
const DISP={};
const CH=[];P.forEach((_,i)=>{let c=null;byP[i].forEach(q=>{const d=DISP[q.w]??q.w;if(!c){c={ws:[],p:i};CH.push(c)}c.ws.push({d,s:q.s});if(/[.?…:]$/.test(d)&&!/^…/.test(d))c=null})});
CH.forEach(c=>c.a=c.ws[0].s);CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.25,n?n.a:END)});
const CY={0:1760};
function caps(t){const c=CH.find(c=>t>=c.a-.05&&t<c.b-.03);if(!c)return;const sz=68;const lines=[[]];let lw=0;
  c.ws.forEach(x=>{const s=x.d.toUpperCase(),ww=tw(s+' ',sz);if(lw+ww>840&&lines[lines.length-1].length){lines.push([]);lw=0}lines[lines.length-1].push({...x,s,ww});lw+=ww});
  const cur=c.ws.filter(x=>x.s<=t+.03).length-1;let k=0;const y0=(CY[c.p]??1700)-(lines.length-1)*44;const zi=lerp(1.08,1,out(seg(t,c.a-.05,c.a+.08)));
  lines.forEach((ln,li)=>{const tot=ln.reduce((a,x)=>a+x.ww,0)-tw(' ',sz);const y=y0+li*88;at(W/2,y,(R(li+c.p)-.5)*.02,zi,()=>{piece(0,-sz*.33,tot+40,sz*1.18,'#fff',c.p*5+li,{j:5,sh:8});let x=-tot/2;
    ln.forEach(q=>{const on=k===cur;const ww=tw(q.s,sz);if(on){g.fillStyle=C.yel;g.fillRect(x-6,-sz*.86,ww+12,sz*1.06)}T(q.s,x,0,sz,on?C.ink:'#2b2b2f',{al:'left'});x+=q.ww;k++})})})}
setEnd(END,caps);
// ---------- set pieces ----------
const big=(s,y,max,col,t,t0,o={})=>{const k=pop(t,t0,o.d||.25);if(k<=0)return;const z=Math.min(o.size||900,fit(s,max));at(W/2+(o.x||0),y,o.rot||0,k,()=>T(s,0,z*.36,z,col,o))};
const DARK='#15131A';const BUL=['#FF3B30','#FFE100','#3DDC84','#4DA3FF','#FF8FB3'];

function glow(x,y,r,a=.5,col='255,246,200'){const gr=g.createRadialGradient(x,y,r*.3,x,y,r);gr.addColorStop(0,`rgba(${col},${a})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
function op(n,head,x,y,h,t,o={}){const yy=y+(o.walk?Math.abs(Math.sin(Q(t,12)*9))*-14:0);at(x,yy,jit((o.seed||0)+1,t,.008)+(o.rot||0),o.s??1,()=>{spr(n,0,0,h,{flip:o.flip,sh:o.sh});const d=h*(o.hd||.2);at(0,-h+d*.42+Math.sin(t*5+(o.seed||0))*4,o.look||Math.sin(Q(t,12)*2+(o.seed||0))*.06,1,()=>spr(head,0,0,d,{sh:4}))})}
// invented generic cursive scribble (NOT a real signature): u 0..1 reveal
const SIGP=(()=>{const p=[];for(let i=0;i<=120;i++){const q=i/120;p.push([-230+460*q+46*Math.cos(q*30),-34*Math.sin(q*30)+22*Math.sin(q*6)-30*q])}p.push([-160,62]);for(let i=0;i<=20;i++)p.push([-160+i*21,62-6*Math.sin(i*.4)]);return p})();
function sig(x,y,s,u,col=C.ink,lw=11,rot=-.08){if(u<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);mark(SIGP,u,lw/s,col);g.restore()}
function card(x,y,rot,s,t,a,b,c,o={}){at(x,y,rot,s,()=>{piece(0,0,620,400,o.col||'#fff',o.id||31,{j:5,sh:16});if(t>=a)T('Para Rolfi,',-250,-80,82,C.blue,{f:'Marker',al:'left'});if(t>=b)T('con cariño',-200,20,82,C.blue,{f:'Marker',al:'left'});sig(30,120,.5,seg(t,c,c+.8),C.ink,9)})}
function leg(x,y,s,u,t,o={}){at(x,y,o.rot||0,s,()=>{ // vector calf seen from behind, h ~1300 (top -650 .. +650)
  const P=()=>{g.beginPath();g.moveTo(-150,-650);g.bezierCurveTo(-210,-300,-250,-60,-170,240);g.bezierCurveTo(-130,420,-110,520,-120,650);g.lineTo(120,650);g.bezierCurveTo(110,520,130,420,170,240);g.bezierCurveTo(250,-60,210,-300,150,-650);g.closePath()};
  g.save();g.translate(14,16);P();g.fillStyle='rgba(0,0,0,.3)';g.fill();g.restore();P();g.lineWidth=16;g.strokeStyle='#fff';g.stroke();g.fillStyle='#D9A27E';g.fill();
  g.save();P();g.clip();g.fillStyle='rgba(0,0,0,.10)';g.fillRect(40,-650,300,1300);g.fillStyle=C.yel;g.fillRect(-300,330,600,400);g.fillStyle='rgba(0,0,0,.15)';for(let i=0;i<5;i++)g.fillRect(-300,350+i*34,600,9);g.fillStyle=C.ink;g.fillRect(-300,-650,600,90);g.restore();
  sig(0,-60,.62,u,'#2A2F3A',13,-.12);if(o.fresh&&u>.98){g.globalAlpha=.25;g.fillStyle=C.red;g.beginPath();g.ellipse(0,-60,300,120,-.12,0,7);g.fill();g.globalAlpha=1}})}
function news(t,u){piece(0,0,930,1240,'#E8E5DA',21,{j:6,sh:20});T('NOTICIA REAL',0,-520,92,C.ink,{f:'Playf'});g.fillStyle=C.ink;g.fillRect(-420,-496,840,5);g.fillRect(-420,-446,840,2);T('26 DE DICIEMBRE DE 2026',-416,-458,25,C.ink,{f:'Playf',w:700,al:'left'});T('DEPORTES',416,-458,25,C.ink,{f:'Playf',w:700,al:'right'});
  const ln=['Ex del América','se tatúa la','firma de Messi'];ln.forEach((s,i)=>{const y=-335+i*112,ww=tw(s,86,{f:'Playf'}),k=ease(seg(t,u+.25+i*.25,u+.5+i*.25));g.fillStyle=C.yel;g.fillRect(-422,y-80,(ww+14)*k,100);T(s,-416,y,86,C.ink,{f:'Playf',al:'left'})});
  for(let r=0;r<14;r++){g.fillStyle='rgba(20,20,20,.5)';g.fillRect(-416,40+r*30,r%6===5?250:390,8)}
  g.save();g.beginPath();g.rect(10,30,406,420);g.clip();g.fillStyle='#1B1A22';g.fillRect(10,30,406,420);leg(213,300,.42,1,t);g.restore();g.strokeStyle=C.ink;g.lineWidth=3;g.strokeRect(10,30,406,420);T(SRC,0,580,22,'#555',{f:'Mono',w:700})}
function bubble(x,y,ww,h,s,col,fg,k,left=true){if(k<=0)return;at(x,y,0,k,()=>{g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.roundRect(-ww/2+7,-h/2+8,ww,h,26);g.fill();g.fillStyle=col;g.beginPath();g.roundRect(-ww/2,-h/2,ww,h,26);g.fill();const d=left?-1:1;g.beginPath();g.moveTo(d*(ww/2-60),h/2-4);g.lineTo(d*(ww/2-20),h/2+40);g.lineTo(d*(ww/2-110),h/2-4);g.fill();T(s,0,h*.17,h*.5,fg)})}
function flashes(t,n=10){for(let i=0;i<n;i++){const on=(Math.floor(Q(t,12)*7+i*3)%5)===0;if(on)glow(R(i)*W,600+R(i+5)*500,90,.9,'255,255,255')}}
function full(n,dark=.4){const i=IM[n];const s=Math.max((W+400)/i.width,(H+400)/i.height);g.drawImage(i,W/2-i.width*s/2,H/2-i.height*s/2,i.width*s,i.height*s);g.fillStyle=`rgba(8,8,16,${dark})`;g.fillRect(-W,-H,W*3,H*3)}
// ---------- S0 hook: a footballer gets Messi's signature tattooed ----------
shot(0,(t,u,lt)=>{const fi=w(0,'firma')-.1;setCam(cam(u,[540,1000,1.0],[540,1060,1.05]));shake(t,fi+.05,20);
  L(.25,()=>bg(C.red,{rays:'rgba(0,0,0,.10)',ra:Q(t,12)*.12,ry:1000}));
  L(.5,()=>{big('SE TATUÓ',165,900,C.paper,t+1,0,{size:200});big('LA FIRMA DE MESSI',345,960,C.ink,t,fi,{size:150})});
  L(.9,()=>op('player','ball',540,1600,1080,t,{seed:1,hd:.19}));
  L(1.1,()=>{const k=seg(t,fi,fi+1.1);sig(560,1430,.42,k,C.ink,10);if(k>0&&k<1){const p=SIGP[Math.floor(k*(SIGP.length-1))];at(560+p[0]*.42,1430+p[1]*.42-90,.5,1,()=>spr('marker',0,0,70,{ay:.5,ax:.05,rot:-.9}))}})});
// S1 with a dedication
shot(st(1)-.1,(t,u,lt)=>{setCam(cam(u,[540,900,1.12],[540,900,1.0],out));shake(t,st(1),18);
  L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.9)',ra:.1+Q(t,12)*.2,ry:900,n:14,dots:.18}));
  L(.8,()=>{for(let i=0;i<7;i++){const p=((lt*.8+R(i))%1);heart(120+R(i+4)*840,1300-p*900,1.1+R(i),C.red,Math.sin(t*3+i)*.3)}});
  L(1,()=>card(540,900,-.05+jit(2,t,.01),pop(t,st(1)-.1,.3)*1.25,t,st(1)-.1,st(1)-.1,st(1)+.1));
  L(1.1,()=>{const k=pop(t,w(1,'dedicatoria')-.1);if(k>0)strip('CON DEDICATORIA',540,330,120,C.ink,C.yel,5,{rot:-.04,s:k,j:10})})});
// S2 newspaper + stamp + who
shot(st(2)-.12,(t,u,lt)=>{setCam(cam(u,[540,960,.98,-.01],[560,860,1.1,.02]));L(.3,()=>bg(DARK,{dots:.6}));
  const k=out(seg(t,st(2)-.12,st(2)+.3));L(1,()=>{at(540+(1-k)*300,860+(1-k)*1500,-.03+(1-k)*.8,1,()=>news(t,st(2)+.5))});
  const ts=w(2,'broma')-.02;shake(t,ts+.1,30);L(1.05,()=>{if(t<w(2,'rolfi')-.1)stamp('NO ES BROMA',540,1130,150,C.red,ts,t,-.13);const a=pop(t,w(2,'rolfi')-.1);if(a>0)strip('ROLFI MONTENEGRO',540,1180,104,C.yel,C.ink,9,{rot:-.03,s:a,j:9});const b=pop(t,w(2,'águilas')-.2);if(b>0)strip('EX JUGADOR DEL AMÉRICA',540,1350,70,'#fff',C.ink,10,{rot:.03,s:b})})},'up');
// S3 farewell match in Argentina
shot(st(3)-.1,(t,u,lt)=>{setCam(cam(u,[540,1000,1.2],[540,960,1.0],out));L(.3,()=>full('stadium',.12));L(.5,()=>flashes(t,14));
  L(.8,()=>confetti(lt,50));
  L(1.1,()=>{const a=pop(t,st(3));if(a>0)strip('DESPEDIDA DE',540,300,96,'#fff',C.ink,12,{rot:-.03,s:a});const b=pop(t,w(3,'carlos')-.1);if(b>0)strip('CARLOS TÉVEZ',540,470,140,C.yel,C.ink,13,{rot:.02,s:b,j:10});const c=pop(t,w(3,'argentina')-.1);if(c>0)strip('ARGENTINA',540,1300,110,C.blue,'#fff',14,{rot:-.05,s:c,j:10})})});
// S4 Messi signing autographs (no likeness: flying marker + cards)
shot(st(4)-.08,(t,u,lt)=>{const au=w(4,'autógrafos')-.3;setCam(cam(u,[540,960,1.0],[540,940,1.1]));L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.10)',ra:Q(t,12)*.1,ry:900,dots:.4}));
  L(.7,()=>{const n=Math.floor(Math.max(0,(t-au+.3))*9);for(let i=0;i<Math.min(n,16);i++){const a=i*2.4+.3,d=Math.min(1,(t-au+.3-i/9)*1.6),x=540+Math.cos(a)*620*out(d),y=880+Math.sin(a)*700*out(d);at(x,y,a+t*.5,.36,()=>{piece(0,0,620,400,'#fff',i+50,{j:4,sh:12});sig(0,10,.55,1,C.ink,10)})}});
  L(1,()=>{const k=pop(t,st(4)-.05);if(k>0)at(540+Math.sin(Q(t,12)*14)*60,900,-.6+Math.sin(Q(t,12)*14)*.15,k,()=>spr('marker',0,0,130,{ay:.5}))});
  L(1.1,()=>{const a=pop(t,w(4,'messi')-.15);if(a>0)strip('MESSI',540,260,170,C.yel,C.ink,15,{rot:-.04,s:a,j:12});const b=pop(t,w(4,'repartiendo')-.1);if(b>0)strip('REPARTIENDO AUTÓGRAFOS',540,1420,72,'#fff',C.ink,16,{rot:.03,s:b})})});
// S5 Rolfi gets his: "Para Rolfi, con cariño"
shot(st(5)-.08,(t,u,lt)=>{const pa=w(5,'para')-.05,ca=w(5,'cariño')-.15;setCam(cam(u,[540,960,1.0],[600,900,1.12]));L(.25,()=>bg(C.pink,{rays:'rgba(255,255,255,.22)',ra:Q(t,12)*.06,ry:800,dots:.2}));
  L(.8,()=>op('player','ball',230,1600,980,t,{seed:3,hd:.19,rot:.03}));
  L(1,()=>{card(680,900,.04,1.02*pop(t,st(5)-.05,.3),t,pa,ca,ca+.45);const p=seg(t,pa,en(5));if(p>0&&p<1)at(500+p*420,860+Math.sin(Q(t,12)*20)*40,0,1,()=>spr('marker',0,0,75,{ay:.5,ax:.05,rot:-.8}))});
  L(1.1,()=>{const a=pop(t,w(5,'suyo')-.15);if(a>0)strip('EL SUYO',540,270,150,C.ink,'#fff',17,{rot:-.04,s:a,j:12})})},'side');
// S6 instead of framing it... the tattoo artist
shot(st(6)-.08,(t,u,lt)=>{const en_=w(6,'enmarcarlo')-.2,ll=w(6,'llevó')-.1,ta=w(6,'tatuador')-.25;setCam(cam(u,[540,960,1.0],[540,960,1.08]));shake(t,ta+.1,26);
  L(.25,()=>bg(t<ta?C.green:C.ink,{rays:t<ta?'rgba(0,0,0,.06)':'rgba(240,58,34,.25)',ra:Q(t,12)*.1,ry:900,dots:.3}));
  L(.9,()=>{if(t<ta+.3){const fly=seg(t,ta,ta+.3);at(540-fly*900,880-fly*300,-.03-fly,pop(t,en_,.3),()=>{spr('frame',0,330,900);card(0,-80,0,.95,t,0,0,-1)});mark([[260,560],[820,1200]],seg(t,ll,ll+.25),26,C.red);mark([[820,560],[260,1200]],seg(t,ll+.2,ll+.45),26,C.red)}});
  L(1,()=>{const k=out(seg(Q(t,15),ta,ta+.3));if(k>0){spr('chair',lerp(1500,420,k),1450,640);at(lerp(1700,760,k),900,-.3+jit(3,t,.03,20),1,()=>spr('tatmachine',0,0,560,{ay:.5}))}});
  L(1.1,()=>{const a=pop(t,en_);if(a>0&&t<ta)strip('¿ENMARCARLO?',540,250,130,'#fff',C.ink,18,{rot:-.04,s:a,j:10});const b=pop(t,ta+.05);if(b>0)strip('¡AL TATUADOR!',540,250,140,C.yel,C.ink,19,{rot:.03,s:b,j:12})})},'cut');
// S7 forever, behind the leg
shot(st(7)-.08,(t,u,lt)=>{const pi=w(7,'pierna')-.2,si=w(7,'siempre')-.2;setCam(cam(u,[540,760,1.25],[540,900,1.0],out));L(.25,()=>bg(C.gray,{dots:.45}));
  L(1,()=>{const k=seg(t,st(7)-.05,si+.5);leg(540,880,1,k,t,{fresh:true});if(k>0&&k<1){const p=SIGP[Math.floor(k*(SIGP.length-1))];at(540+p[0]*.62,820+p[1]*.62-40,.4+jit(1,t,.04,24),1,()=>spr('tatmachine',0,0,380,{ay:.85}))}});
  L(1.1,()=>{const a=pop(t,si);if(a>0)strip('PARA SIEMPRE',540,230,140,C.red,'#fff',20,{rot:-.04,s:a,j:12});const b=pop(t,pi,.25);if(b>0){strip('ATRÁS DE LA PIERNA',540,1450,84,C.yel,C.ink,21,{rot:.03,s:b});mark([[860,1360],[900,1100],[760,900]],seg(t,pi,pi+.3),14,C.red)}})},'up');
// S8 why? a promise
shot(st(8)-.08,(t,u,lt)=>{const pr=w(8,'promesa')-.2;setCam(cam(u,[540,960,1.0],[540,920,1.12]));L(.25,()=>bg(C.ink,{dots:0,rays:'rgba(255,225,0,.10)',ra:Q(t,12)*.08,ry:900}));
  L(.8,()=>{if(t>pr)for(let i=0;i<8;i++){const p=((lt*.7+R(i))%1);heart(140+R(i+3)*800,1350-p*900,1+R(i),C.pink,Math.sin(t*3+i)*.3)}});
  L(1,()=>{big('¿POR QUÉ',430,900,'#fff',t,st(8)-.05,{size:220});big('TANTO?',650,900,C.yel,t,w(8,'tanto')-.1,{size:220});const k=pop(t,pr,.3);if(k>0)strip('UNA PROMESA',540,1050,150,C.red,'#fff',22,{rot:-.04,s:k,j:12})})});
// S9 his son wanted both of them to get it
shot(st(9)-.08,(t,u,lt)=>{const hi=w(9,'hijo')-.15,dos=w(9,'dos')-.2;setCam(cam(u,[540,1000,1.0],[540,1000,1.1]));L(.25,()=>bg(C.blue,{rays:'rgba(255,255,255,.09)',ra:Q(t,12)*.05,ry:1100,dots:.4}));
  L(.9,()=>{op('player','ball',740,1600,1060,t,{seed:5,hd:.19,rot:-.02});const k=pop(t,hi-.1,.3);if(k>0)op('kid','ball',300,1600,820*k,t,{seed:6,hd:.2,rot:.03})});
  L(1.1,()=>{const a=pop(t,hi);if(a>0)strip('SU HIJO',300,300,130,C.yel,C.ink,23,{rot:-.04,s:a,j:10});bubble(380,560,440,170,'¡LOS DOS!','#fff',C.ink,pop(t,dos,.25),true)})},'side');
// S10 promise kept
shot(st(10)-.08,(t,u,lt)=>{const cu=w(10,'cumplió')-.2;setCam(cam(u,[540,960,1.0],[540,940,1.1]));shake(t,cu+.1,26);L(.25,()=>bg(C.yel,{rays:'rgba(240,58,34,.85)',ra:Q(t,12)*.2,ry:900,n:14,dots:.15}));
  L(1,()=>{at(540,860,-.03,pop(t,st(10)-.05,.3),()=>{piece(0,0,760,620,'#fff',24,{j:5,sh:18});T('PROMESA',0,-170,120,C.ink);g.lineWidth=12;g.strokeStyle=C.ink;g.strokeRect(-260,-60,170,170);T('LOS DOS',150,60,90,C.blue,{f:'Marker'});mark([[-240,30],[-180,100],[-70,-110]],seg(t,cu,cu+.25),26,C.red)})});
  L(1.1,()=>stamp('CUMPLIDA',540,1270,150,C.red,cu+.25,t,-.1))});
// S11 he showed it off: "¡Promesa cumplida!"
shot(st(11)-.08,(t,u,lt)=>{const pc=w(11,'promesa')-.15;setCam(cam(u,[540,960,1.0],[540,900,1.1]));L(.25,()=>bg(C.red,{dots:.4}));
  L(.8,()=>{for(let i=0;i<10;i++){const p=((lt*.9+R(i))%1);heart(620+R(i+2)*360,1300-p*1000,.8+R(i),[C.pink,C.yel,'#fff'][i%3],Math.sin(t*3+i)*.3)}});
  L(1,()=>{const i=IM.phone,h=1150,ww=i.width*h/i.height;at(470,900,-.04+jit(2,t,.01),pop(t,st(11)-.05,.3),()=>{spr('phone',0,h/2,h);g.fillStyle='#fff';g.fillRect(-ww*.36,-h*.3,ww*.72,h*.2);T('¡Promesa',0,-h*.23,64,C.ink,{f:'Marker'});T('cumplida!',0,-h*.15,64,C.ink,{f:'Marker'});if(t>pc){g.save();g.beginPath();g.rect(-ww*.36,-h*.08,ww*.72,h*.3);g.clip();leg(0,h*.1,.25,1,t);g.restore()}})});
  L(1.1,()=>{const a=pop(t,w(11,'presumió')-.15);if(a>0)strip('LO PRESUMIÓ',540,230,130,C.ink,'#fff',25,{rot:-.04,s:a,j:12})})},'side');
// S12 quiet: one more detail
shot(st(12)-.15,(t,u,lt)=>{setCam(cam(u,[540,960,1.0],[540,900,1.3],x=>x));L(.3,()=>{g.fillStyle='#08080A';g.fillRect(-W,-H,W*3,H*3)});
  L(1,()=>{glow(540,900,700,.22,'255,225,0');card(540,900,Math.sin(t*.8)*.06,.9,t,0,0,-1,{col:C.paper});big('PERO FALTA',380,860,'#fff',t,st(12)-.05,{size:130});big('UN DETALLE',1240,860,C.yel,t,w(12,'detalle')-.15,{size:130})})});
CY[12]=1700;
// S13 outlets disagree: on the skin or on a sheet?
shot(st(13)-.08,(t,u,lt)=>{const pi=w(13,'piel')-.3,ot=w(13,'otros')-.1,ho=w(13,'hoja')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.3,()=>{g.fillStyle=C.pink;g.fillRect(-W,-H,W+540,H*3);g.fillStyle=C.blue;g.fillRect(540,-H,W*2,H*3)});
  L(.9,()=>{const a=pop(t,pi-.2,.3);if(a>0)at(270,850,-.04,a*.55,()=>leg(0,0,1,1,t));const b=pop(t,ho-.2,.3);if(b>0)at(810,850,.05,b,()=>{piece(0,0,420,560,'#fff',27,{j:4,sh:14});for(let r=0;r<6;r++){g.fillStyle='rgba(30,60,200,.25)';g.fillRect(-180,-220+r*60,360,3)}sig(0,60,.36,1,C.ink,8)})});
  L(1.1,()=>{const k=pop(t,st(13));if(k>0)strip('LOS MEDIOS NO COINCIDEN',540,230,84,C.ink,'#fff',26,{rot:-.03,s:k});const a=pop(t,pi,.2);if(a>0)strip('¿EN LA PIEL?',270,1350,74,C.yel,C.ink,27,{rot:-.04,s:a});const b=pop(t,ho,.2);if(b>0)strip('¿EN UNA HOJA?',810,1350,74,C.yel,C.ink,28,{rot:.04,s:b});T(SRC,540,1900,26,'#fff',{f:'Mono',w:700})})},'cut');
// S14 the tattoo is real; to see it, a mirror
shot(st(14)-.08,(t,u,lt)=>{const re=w(14,'real')-.2,es=w(14,'espejo')-.25,ve=w(14,'verlo')-.2;setCam(cam(u,[540,960,1.0],[540,900,1.1]));shake(t,re+.1,22);
  L(.25,()=>bg(t<ve?C.green:C.yel,{dots:.35,rays:'rgba(0,0,0,.07)',ra:Q(t,12)*.08,ry:900}));
  L(.9,()=>{if(t<ve)leg(540,880,.85,1,t);else{const k=pop(t,ve,.3);op('player','ball',300,1600,1000,t,{seed:7,hd:.19,rot:.04});if(k>0)at(760,860,Math.sin(t*2)*.05,k,()=>{spr('mirror',0,330,760);g.save();g.scale(-1,1);sig(0,-120,.4,1,'#2A2F3A',9,.1);g.restore()})}});
  L(1.1,()=>{if(t<ve)stamp('REAL',540,1300,190,C.red,re,t,-.12);const b=pop(t,es,.25);if(b>0)strip('NECESITA ESPEJO',540,240,120,C.ink,'#fff',29,{rot:-.04,s:b,j:12});T(SRC,540,1900,26,C.ink,{f:'Mono',w:700})})});
// S15 vote: tattoo it or keep the photo?
shot(st(15)-.1,(t,u,lt)=>{const fo=w(15,'foto')-.35,id=w(15,'ídolo')-.3;setCam(cam(u,[540,960,1.0],[540,960,1.05]));
  L(.3,()=>{g.fillStyle=C.red;g.fillRect(-W,-H,W*3,H+950);g.fillStyle=C.blue;g.fillRect(-W,950,W*3,H*2)});
  L(.9,()=>{const a=pop(t,st(15),.3);if(a>0)at(300,620,-.3+jit(4,t,.03,20),a,()=>spr('tatmachine',0,0,430,{ay:.5}));if(a>0)at(760,620,.04,a*.5,()=>leg(0,0,1,1,t));const b=pop(t,fo,.3);if(b>0)at(540,1380,.03,b,()=>{spr('frame',0,300,560);card(0,0,0,.6,t,0,0,-1)})});
  L(1.1,()=>{const a=pop(t,id);if(a>0)strip('¿TE LA TATÚAS?',540,170,120,C.ink,'#fff',30,{rot:-.03,s:a,j:9});const b=pop(t,fo,.2);if(b>0)strip('¿O LA FOTO?',540,1050,120,C.yel,C.ink,31,{rot:.03,s:b,j:9});T(SRC,540,1900,26,'#fff',{f:'Mono',w:700})})},'cut');
CY[15]=1720;

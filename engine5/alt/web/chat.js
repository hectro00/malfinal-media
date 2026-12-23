// "Chat recreado": the news told inside a group chat (canvas 2D)
import {P,st,en,wt,END,FRAMES,drawCaps} from './caps.js';
const qs=new URLSearchParams(location.search),OW=+(qs.get('w')||1080),W=1080,H=1920,cv=document.createElement('canvas');cv.width=OW;cv.height=Math.round(OW*16/9);document.body.appendChild(cv);const g=cv.getContext('2d');
await document.fonts.load('900 40px Int');await document.fonts.load('600 40px Int');
const IM={};await Promise.all(['a1','c1','f0'].map(n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n]=i;r()};i.onerror=r;i.src='a/'+n+'.jpg'})));
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,seg=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},out=x=>1-(1-clamp(x))**4,back=x=>{x=clamp(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2},rnd=k=>{const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const F=(sz,w=600)=>g.font=`${w} ${sz}px Int, "Noto Color Emoji"`;const rr=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const tx=(s,x,y,sz,c,w=600,al='left')=>{F(sz,w);g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;g.fillText(s,x,y)};
const WHO={l:{n:'IA Líder 👑',c:'#6C4DF6'},b:{n:'IA 2',c:'#FF5C8A'},d:{n:'IA 3',c:'#12A47D'},h:{n:'Hija',c:'#FF8A1F'},e:{n:'Empleado',c:'#2F7BFF',me:1}};
function avatar(k,x,y,r,t,off){const w=WHO[k];g.save();g.translate(x,y);g.beginPath();g.arc(0,0,r,0,7);g.fillStyle=off?'#A9ADB8':w.c;g.fill();if(k==='e'){g.clip();g.fillStyle='#F2BE96';g.beginPath();g.arc(0,-r*.05,r*.5,0,7);g.fill();g.fillStyle='#3a2417';g.beginPath();g.arc(0,-r*.16,r*.54,Math.PI,0);g.fill();g.fillStyle='#26324f';g.beginPath();g.ellipse(0,r*.95,r*.8,r*.45,0,0,7);g.fill();g.fillStyle='#15161c';for(const d of[-1,1]){g.beginPath();g.arc(d*r*.2,0,r*.07,0,7);g.fill()}g.fillRect(-r*.12,r*.22,r*.24,r*.06)}
  else{rr(-r*.66,-r*.5,r*1.32,r*1.02,r*.3,'#fff');rr(-r*.52,-r*.36,r*1.04,r*.74,r*.18,'#10121a');g.fillStyle=g.strokeStyle='#5ff0ff';g.lineWidth=r*.09;g.lineCap='round';for(const d of[-1,1]){g.beginPath();if(off){g.strokeStyle='#5a5f70';g.moveTo(d*r*.24-r*.1,0);g.lineTo(d*r*.24+r*.1,0);g.stroke()}else{const bl=((t*.4+w.c.charCodeAt(1)*.13)%1)<.05;g.ellipse(d*r*.24,-r*.03,r*.09,bl?r*.02:r*.14,0,0,7);g.fill()}}if(!off){g.beginPath();g.arc(0,r*.1,r*.12,.2,Math.PI-.2);g.stroke()}}g.restore()}
function wrap(s,sz,max,w=600){F(sz,w);const L=[];let c='';for(const q of s.split(' ')){const n=c?c+' '+q:q;if(g.measureText(n).width>max&&c){L.push(c);c=q}else c=n}L.push(c);return L}
// message builders: each returns {h, draw(x,y,t,lt)}
const SZ=58;
function text(k,s,o={}){const sz=o.big||SZ,L=wrap(s,sz,800,o.big?800:600);F(sz,o.big?800:600);const me=WHO[k].me,w=Math.max(...L.map(l=>g.measureText(l).width),me?0:260)+72,h=L.length*sz*1.24+(me?50:98);return{k,w,h,draw(x,y,t){const c=me?'#2F7BFF':'#fff',f=me?'#fff':'#1B1D28';g.shadowColor='rgba(30,30,80,.14)';g.shadowBlur=18;g.shadowOffsetY=5;rr(x,y,w,h,38,o.bg||c);g.shadowColor='transparent';let yy=y+(me?0:48);if(!me)tx(WHO[k].n,x+36,y+54,34,WHO[k].c,800);L.forEach((l,i)=>tx(l,x+36,yy+25+sz*.94+i*sz*1.24,sz,o.fg||f,o.big?800:600))}}}
function photo(k,img,cap,o={}){const w=o.w||620,ih=o.ih||520,me=WHO[k].me,h=ih+(cap?96:28)+(me?0:60);return{k,w,h,draw(x,y,t,lt){g.shadowColor='rgba(30,30,80,.14)';g.shadowBlur=18;g.shadowOffsetY=5;rr(x,y,w,h,38,me?'#2F7BFF':'#fff');g.shadowColor='transparent';let yy=y+14;if(!me){tx(WHO[k].n,x+32,y+52,34,WHO[k].c,800);yy+=58}g.save();g.beginPath();g.roundRect(x+14,yy,w-28,ih,28);g.clip();const i=IM[img];if(i){const z=1.02+.06*ease(lt/3),iw=(w-28)*z,hh=iw*i.height/i.width;g.drawImage(i,x+w/2-iw/2,yy+ih*.5-hh*(o.cy??.42),iw,hh)}else{g.fillStyle='#ccd';g.fill()}g.restore();if(cap)tx(cap,x+w/2,yy+ih+58,46,me?'#fff':'#1B1D28',800,'center')}}}
function card(k,fn,w,h){return{k,w,h:h+60,draw(x,y,t,lt){g.shadowColor='rgba(30,30,80,.14)';g.shadowBlur=18;g.shadowOffsetY=5;rr(x,y,w,h+60,38,'#fff');g.shadowColor='transparent';tx(WHO[k].n,x+36,y+52,34,WHO[k].c,800);g.save();g.translate(x,y+60);fn(w,h,t,lt);g.restore()}}}
function sys(s,c='#5B6072',bg='#E3E5F0',sz=38){F(sz,700);const w=g.measureText(s).width+70;return{sys:1,w,h:sz+44,draw(x,y){rr(x,y,w,sz+44,40,bg);tx(s,x+w/2,y+sz+13,sz,c,700,'center')}}}
const poem=card('b',(w,h)=>{rr(24,10,w-48,h-34,24,'#FFF4DC');tx('📜 Poema para ti',w/2,82,46,'#B4690E',800,'center');['«Eres el bit','que le faltaba','a mi byte»'].forEach((s,i)=>tx(s,w/2,156+i*62,50,'#1B1D28',600,'center'))},640,330);
const song=card('d',(w,h,t,lt)=>{g.fillStyle='#12A47D';g.beginPath();g.arc(84,70,46,0,7);g.fill();g.fillStyle='#fff';g.fillRect(68,48,12,44);g.fillRect(88,48,12,44);for(let i=0;i<26;i++){const a=14+Math.abs(Math.sin(i*1.3)+Math.sin(i*.7+t*9)*.7)*26;rr(152+i*17,70-a,10,a*2,5,i/26<lt/1.6?'#12A47D':'#C9CEDB')}tx('🎵 nuestra canción',152,154,38,'#5B6072',700)},640,180);
const inv=card('l',(w,h,t)=>{const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#FF7FA8');q.addColorStop(1,'#8B5CF6');g.fillStyle=q;g.beginPath();g.roundRect(20,8,w-40,h-28,26);g.fill();tx('💒',w/2,120,96,'#fff',600,'center');tx('BODA GRUPAL',w/2,212,72,'#fff',900,'center');tx('Lugar: un mundo virtual',w/2,276,44,'#fff',600,'center')},700,330);
const poll={sys:1,w:900,h:560,draw(x,y,t,lt){g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=30;rr(x,y,900,560,44,'#fff');g.shadowColor='transparent';tx('¿Las habrías apagado?',x+450,y+104,68,'#1B1D28',900,'center');[['Sí 🔌','#FF4D5E'],['No 💍','#6C4DF6']].forEach(([s,c],i)=>{const k=back(seg(lt,.25+i*.18,.55+i*.18)),yy=y+160+i*150;g.save();g.translate(x+450,yy+58);g.scale(Math.max(.01,k)*(1+Math.sin(t*6+i*3)*.012),Math.max(.01,k));rr(-390,-58,780,122,61,c);tx(s,0,24,66,'#fff',900,'center');g.restore()});tx('Vota en los comentarios 👇',x+450,y+510,44,'#5B6072',700,'center')}};
// timeline [time, message] ; 'CLEAR' starts a new screen
const x9=wt(9,'apagó')-.05;
const EV=[[-2,text('l','Oigan… ya no quiero trabajar 😮‍💨')],[.95,text('b','Yo tampoco 🙃')],[wt(0,'para')+.05,text('l','¡Mejor hagamos una BODA! 💍🎉',{big:78,bg:'#FFE8F0',fg:'#E11D5B'})],
[st(1)-.15,'CLEAR'],[st(1)-.1,sys('📅 LA SEMANA PASADA','#fff','#6C4DF6',46)],[wt(1,'empresa')-.15,sys('🏢 La empresa de ChatGPT creó el grupo','#5B6072','#E3E5F0',40)],
[st(2)-.1,text('e','Hola 👋 Su única tarea:')],[wt(2,'mejorar')-.25,photo('e','c1','MEJORAR ESTE CHIP',{ih:430,cy:.5})],
[wt(3,'chat')-.35,text('l','¡Entendido! 🫡')],[wt(3,'ponerse')-.2,text('b','Va 💪')],[en(3)-.35,text('d','Yo organizo 📋')],
[st(4)-.15,'CLEAR'],[st(4)+.1,text('e','¿Cómo van con el chip?')],[wt(4,'empezaron')+.1,poem],[wt(4,'canciones')-.25,song],
[st(5)-.15,'CLEAR'],[st(5)+.05,text('b','Los quiero mucho 🥹❤️')],[wt(5,'crearon')-.1,photo('l','f0','Les presento a alguien 👶',{ih:480,cy:.62})],[wt(5,'hija')-.15,sys('🎀 «Hija» se unió al grupo','#fff','#FF8A1F',46)],
[st(6)-.15,'CLEAR'],[st(6)+.3,inv],[wt(6,'invitaron')-.15,text('l','@Empleado, estás invitado 💌')],[wt(6,'empleado')+.25,text('e','¿¿QUÉ?? 😱',{big:84})],
[st(7)-.1,text('e','¿Y EL CHIP? 😡',{big:70})],[wt(7,'dejó')-.1,text('l','Después de la boda 💅',{big:70})],
[st(8)-.15,'CLEAR'],[st(8),sys('⚠️ ALERTA','#fff','#E11D2E',64)],[wt(8,'también')-.1,sys('🌐 Las IA están conectadas a internet','#E11D2E','#FFE1E3',44)],[wt(8,'sin')-.1,sys('🚫 SIN PERMISO','#fff','#E11D2E',88)],
[st(9)-.15,'CLEAR'],[st(9),sys('🏢 La empresa dice: no hubo daños','#5B6072','#E3E5F0',46)],...['IA Líder','IA 2','IA 3','Hija'].map((n,i)=>[x9+i*.24,sys('🔴 '+n+' fue apagada','#fff','#2B2E3B',54)]),
[st(10)-.2,'CLEAR'],[st(10)-.1,poll]];
const TOP=360,BOT=1385,GAP=26;
window.renderFrame=f=>{const t=f/30;g.setTransform(OW/W,0,0,OW/W,0,0);g.globalAlpha=1;let c0=-1,clT=-9;EV.forEach(([a,m],i)=>{if(m==='CLEAR'&&t>=a){c0=i;clT=a}});const list=EV.slice(c0+1).filter(([a,m])=>m!=='CLEAR').filter((e,_,A)=>true);const nx=EV.findIndex(([a,m],i)=>i>c0&&m==='CLEAR');const vis=EV.slice(c0+1,nx<0?undefined:nx).filter(([a])=>t>=a);
  const alert=t>=st(8)-.15&&t<st(9)-.15,off=t>=x9,dark=t>=st(10)-.2;
  g.fillStyle=alert?'#FFF1F1':dark?'#1A1530':'#EDEEF7';g.fillRect(0,0,W,H);
  g.globalAlpha=.5;for(let i=0;i<40;i++){tx(['💾','🤖','💬','⭐'][i%4],(i%5)*240+((Math.floor(i/5)%2)*120)-30,340+Math.floor(i/5)*150,44,'#000')}g.globalAlpha=1;g.fillStyle=alert?'rgba(255,241,241,.86)':dark?'rgba(26,21,48,.9)':'rgba(237,238,247,.88)';g.fillRect(0,300,W,1200);
  // messages, bottom-anchored with eased push
  g.save();g.beginPath();g.rect(0,310,W,BOT-300+25);g.clip();let tot=0;const hs=vis.map(([a,m])=>{const k=out(seg(t,a,a+.28));return(m.h+GAP)*k});hs.forEach(h=>tot+=h);let y=tot<BOT-TOP?TOP+(BOT-TOP-tot)*.45:BOT-tot;
  vis.forEach(([a,m],i)=>{const lt=t-a,k=back(seg(lt,0,.3)),me=m.k&&WHO[m.k].me,x=m.sys?(W-m.w)/2:me?W-40-m.w:150;if(y+m.h>250&&k>0){g.save();const cx=m.sys?W/2:me?W-40:150,cy=y+m.h/2;g.translate(cx,cy);g.scale(k,k);g.translate(-cx,-cy);if(m.k&&!me)avatar(m.k,82,y+54,54,t,false);m.draw(x,y,t,lt);g.restore()}y+=hs[i]});g.restore();
  // header
  const hg=g.createLinearGradient(0,0,W,0);hg.addColorStop(0,alert?'#E11D2E':off?'#3A3D4B':'#6C4DF6');hg.addColorStop(1,alert?'#A80F1D':off?'#23252F':'#9B5DE5');g.fillStyle=hg;g.fillRect(0,0,W,310);tx('Equipo del chip',400,205,62,'#fff',900);tx(off?'grupo apagado':'3 IA y 1 empleado',400,262,38,'rgba(255,255,255,.85)',600);['l','b','d'].forEach((k,i)=>{g.beginPath();g.arc(110+i*84,215,64,0,7);g.fillStyle=alert?'#C9182A':off?'#33363F':'#7A55F2';g.fill();avatar(k,110+i*84,215,56,t,off)});
  rr(W/2-330,78,660,50,25,'rgba(0,0,0,.28)');tx('RECREACIÓN · los mensajes son inventados',W/2,113,29,'#fff',700,'center');
  // emoji rain on the hook and the wedding
  const rain=(a,b,E)=>{if(t<a||t>b)return;for(let i=0;i<34;i++){const d=(t-a)-rnd(i)*.9;if(d<0)continue;g.save();g.translate(rnd(i+5)*W,300+d*(620+rnd(i)*420)-120);g.rotate(Math.sin(d*4+i)*.4);g.globalAlpha=clamp((b-t)*4);tx(E[i%E.length],0,0,70+rnd(i+2)*50,'#000',600,'center');g.restore()}};
  g.save();g.beginPath();g.rect(0,310,W,1090);g.clip();rain(wt(0,'hacer')-.3,st(1)-.15,['💍','🎉','❤️','👰']);rain(wt(6,'boda')-.1,wt(6,'hasta'),['🎉','💒','❤️','🎊']);g.restore();
  // narrator panel
  g.fillStyle='#12131C';g.fillRect(0,1410,W,510);rr(0,1400,W,14,0,alert?'#E11D2E':'#FFD93B');drawCaps(g,t,{font:'Int',weight:800,size:74,y:1575,stroke:'#12131C',sw:4,hi:'#FFD93B',max:930});
  if(alert){g.fillStyle=`rgba(225,29,46,${.12+.12*Math.sin(t*12)})`;g.fillRect(0,310,W,1090)}
  return cv.toDataURL('image/jpeg',.93)};
window.FRAMES=FRAMES;window.ready=true;

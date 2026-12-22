// engine5 "COLLAGE": editorial paper-collage motion engine (canvas 2D). Cut-outs move on stepped time (12 fps, hand-animated feel), camera moves at 30 fps.
const qs=new URLSearchParams(location.search);
export const W=1080,H=1920,OW=+(qs.get('w')||1080),SC=OW/W;
const cv=document.createElement('canvas');cv.width=OW;cv.height=Math.round(H*SC);document.body.appendChild(cv);
export const g=cv.getContext('2d');
export const C={red:'#F03A22',blue:'#1F3FD6',ink:'#121214',paper:'#F3F1EA',yel:'#FFE100',green:'#C9FF3D',pink:'#FF8FB3',gray:'#C9C6BD'};
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,seg=(t,a,b)=>clamp((t-a)/(b-a));
export const ease=x=>{x=clamp(x);return x<.5?4*x*x*x:1-(-2*x+2)**3/2},out=x=>1-(1-clamp(x))**4,inn=x=>clamp(x)**3;
export const back=(x,s=1.9)=>{x=clamp(x);return 1+(s+1)*(x-1)**3+s*(x-1)**2};
export const R=k=>{const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export const Q=(t,f=12)=>Math.floor(t*f+1e-6)/f;                    // stepped time
export const jit=(id,t,a=1,f=6)=>(R(id*17.3+Math.floor(t*f)*3.7)-.5)*2*a; // boiling wobble
export const IM={};
export const load=n=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[n.replace(/\.\w+$/,'')]=i;r()};i.onerror=()=>{console.log('missing',n);r()};i.src='a/'+n});
// ---------- drawing ----------
export function at(x,y,rot,s,fn){g.save();g.translate(x,y);if(rot)g.rotate(rot);if(s!==1){const [a,b]=Array.isArray(s)?s:[s,s];g.scale(a||1e-4,b||1e-4)}fn();g.restore()}
// cut-out sprite: anchor ax,ay (0..1); h = height in px; shadow offset sh
export function spr(n,x,y,h,o={}){const i=IM[n];if(!i)return;const w=i.width*h/i.height,ax=o.ax??.5,ay=o.ay??1,sh=o.sh??14;
  at(x,y,o.rot||0,[(o.flip?-1:1)*(o.s??1),o.s??1],()=>{if(sh&&IM[n+'_s']){g.globalAlpha=.42;g.drawImage(IM[n+'_s'],-w*ax+(o.flip?-sh:sh),-h*ay+sh,w,h);g.globalAlpha=1}g.drawImage(i,-w*ax,-h*ay,w,h);if(o.over)o.over(-w*ax,-h*ay,w,h)})}
export function T(s,x,y,size,col=C.ink,o={}){g.font=`${o.w||900} ${size}px ${o.f||'Archivo'}`;g.fontStretch=o.st||(o.f?'normal':'ultra-condensed');g.letterSpacing=(o.ls??(o.f?0:-size*.012))+'px';g.textAlign=o.al||'center';g.textBaseline='alphabetic';
  if(o.out){g.strokeStyle=o.oc||C.ink;g.lineWidth=o.out;g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y);const w=g.measureText(s).width;g.letterSpacing='0px';return w}
export function tw(s,size,o={}){g.font=`${o.w||900} ${size}px ${o.f||'Archivo'}`;g.fontStretch=o.st||(o.f?'normal':'ultra-condensed');g.letterSpacing=(o.ls??(o.f?0:-size*.012))+'px';const w=g.measureText(s).width;g.letterSpacing='0px';return w}
export const fit=(s,max,o={})=>max/tw(s,100,o)*100;
// scissor-cut paper piece (irregular quad)
export function piece(x,y,w,h,col,id=1,o={}){const j=o.j??5,p=[[-w/2+R(id)*j,-h/2-R(id+1)*j],[w/2-R(id+2)*j,-h/2+R(id+3)*j],[w/2+R(id+4)*j,h/2-R(id+5)*j],[-w/2-R(id+6)*j,h/2+R(id+7)*j]];
  at(x,y,o.rot||0,o.s??1,()=>{const P=(dx,dy)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0]+dx,q[1]+dy):g.moveTo(q[0]+dx,q[1]+dy));g.closePath()};if(o.sh!==0){P(o.sh??9,o.sh??10);g.fillStyle='rgba(0,0,0,.35)';g.fill()}P(0,0);g.fillStyle=col;g.fill();if(o.fn)o.fn()})}
// text on a paper strip
export function strip(s,x,y,size,bg,fg,id=1,o={}){const w=tw(s,size,o)+size*.44,h=size*(o.lh||1.06);piece(x,y,w,h,bg,id,{...o,fn:()=>T(s,0,size*.36,size,fg,o)});return w}
// CRT head (centre x,y; width w) with an animated face
const PX={eyeO:[' ## ','####','####',' ## '],eyeH:['# #  ','#####','#####',' ### ','  #  ']};
export function face(k,t,x,y,w,h,col=C.green,seed=0){const u=w/22;g.fillStyle=col;const px=(a,b,c=1,d=1)=>g.fillRect(x+w/2+a*u-.4,y+h/2+b*u-.4,c*u+.8,d*u+.8);
  const map=(m,cx,cy)=>m.forEach((r,j)=>[...r].forEach((c,i)=>c==='#'&&px(cx+i,cy+j)));const bl=((t*.37+seed*.31)%1)<.035;const lk=Math.round(Math.sin(t*1.1+seed*2)*1);
  const eyes=(m)=>{if(bl){px(-7+lk,-2,4);px(3+lk,-2,4)}else{map(m,-7+lk,-4);map(m,3+lk,-4)}};
  if(k==='bored'){px(-7+lk,-2,4,1);px(3+lk,-2,4,1);px(-6+lk,-1,2,2);px(4+lk,-1,2,2);px(-3,5,6,1)}
  else if(k==='happy'){eyes(PX.eyeO);px(-4,3);px(3,3);px(-3,4,6,1)}
  else if(k==='grin'){px(-7,-2);px(-6,-3,2);px(-4,-2);px(3,-2);px(4,-3,2);px(6,-2);px(-5,2,10,1);px(-4,3,8,2);px(-2,5,4,1)}
  else if(k==='love'){const b=Math.floor(t*3)%2?0:0;map(PX.eyeH,-8,-5+b);map(PX.eyeH,3,-5+b);px(-3,3);px(2,3);px(-2,4,4,1)}
  else if(k==='sing'){px(-7,-2);px(-6,-3,2);px(-4,-2);px(3,-2);px(4,-3,2);px(6,-2);const o=1+Math.floor(Math.abs(Math.sin(t*11))*4);px(-2,2,4,1);px(-3,3,1,o);px(2,3,1,o);px(-2,3+o,4,1)}
  else if(k==='talk'){eyes(PX.eyeO);const o=Math.floor(Math.abs(Math.sin(t*12))*3);px(-3,3,6,1+o)}
  else if(k==='shock'){map(['####','#  #','#  #','####'],-7,-5);map(['####','#  #','#  #','####'],3,-5);px(-1,2,2,1);px(-2,3,1,3);px(1,3,1,3);px(-1,6,2,1)}
  else if(k==='flat'){px(-6,-3,2,3);px(4,-3,2,3);px(-4,4,8,1)}
  else if(k==='smile0'){px(-6,-3,2,3);px(4,-3,2,3);px(-4,3);px(3,3);px(-3,4,6,1)}
  else if(k==='baby'){map(PX.eyeO,-7,-3);map(PX.eyeO,3,-3);px(-1,3,2,2)}
  else if(k==='wink'){map(PX.eyeO,-7,-4);px(3,-2,4,1);px(-4,3);px(3,3);px(-3,4,6,1)}
  else if(k==='heart'){const s=1;map([' ##  ## ','########','########',' ###### ','  ####  ','   ##   '],-4,-3)}
  else if(k==='inf'){const n=30,seen={};for(let i=0;i<n;i++){const a=i/n*6.283,q=1/(1+Math.sin(a)**2);const X=Math.round(8*Math.cos(a)*q),Y=Math.round(11*Math.sin(a)*Math.cos(a)*q);if(seen[X+','+Y])continue;seen[X+','+Y]=1;g.globalAlpha=.4+.6*((i/n+2-t*.8%1)%1);px(X-.5,Y-.5)}g.globalAlpha=1}}
export function crt(x,y,w,k,t,o={}){const i=IM.crt,h=w*i.height/i.width;at(x,y,o.rot||0,o.s??1,()=>{if(o.sh!==0){g.globalAlpha=.42;g.drawImage(IM.crt_s,-w/2+(o.sh??12),-h/2+(o.sh??12),w,h);g.globalAlpha=1}
  g.drawImage(i,-w/2,-h/2,w,h);const sx=-w/2+w*.148,sy=-h/2+h*.133,sw=w*.723,sh=h*.572;const p=o.pow??1; // pow: 1 on .. 0 off (collapses to line, dot)
  if(p>0){g.save();g.beginPath();g.roundRect(sx,sy,sw,sh,sw*.05);g.clip();const col=o.col||C.green;
    if(p<1){const a=seg(p,.45,1),b=seg(p,0,.45);g.globalAlpha=1;g.fillStyle='#fff';g.fillRect(sx+sw/2-sw/2*Math.max(b,.02),sy+sh/2-Math.max(3,sh/2*a*a),sw*Math.max(b,.02),Math.max(6,sh*a*a))}
    else{const gr=g.createRadialGradient(0,sy+sh/2,0,0,sy+sh/2,sw*.62);gr.addColorStop(0,o.scr||'rgba(80,110,20,.55)');gr.addColorStop(1,'rgba(10,20,0,.25)');g.fillStyle=gr;g.fillRect(sx,sy,sw,sh);
      if(o.draw)o.draw(sx,sy,sw,sh,col);else face(k,t,sx,sy,sw,sh,col,o.seed||0);
      g.fillStyle='rgba(0,0,0,.20)';const ls=Math.max(5,w/60);for(let q=sy;q<sy+sh;q+=ls)g.fillRect(sx,q,sw,ls*.38);const r=sy+((t*.35+(o.seed||0)*.3)%1.2-.1)*sh;g.fillStyle='rgba(255,255,255,.07)';g.fillRect(sx,r,sw,sh*.1)}
    g.globalAlpha=.55;g.fillStyle='rgba(255,255,255,.20)';g.beginPath();g.moveTo(sx+sw*.62,sy);g.lineTo(sx+sw*.93,sy);g.lineTo(sx+sw*.72,sy+sh);g.lineTo(sx+sw*.5,sy+sh);g.fill();g.restore()}
  if(o.over)o.over(w,h)})}
// person with CRT head. NECK: neck centre fraction of the body sprite. x = feet centre, y = floor, h = body height
export const NECK={groom:.486,bride:.5,office1:.5,office2:.5,office3:.5,guitar:.5};
export function agent(b,x,y,h,k,t,o={}){const i=IM[b]||IM.groom,w=i.width*h/i.height,hw=(o.hw||.44)*h,nx=((NECK[b]??.5)-.5)*w*(o.flip?-1:1),bob=o.bob??Math.sin(t*(o.bs||5)+(o.seed||0))*h*.006;
  at(x,y,(o.rot||0)+jit((o.seed||0)+1,t,.006),o.s??1,()=>{spr(IM[b]?b:'groom',0,0,h,{flip:o.flip,sh:o.sh});crt(nx,-h-hw*.36+bob+(o.hy||0)*h,hw,k,t,{...o,s:1,rot:(o.hr||0)+jit((o.seed||0)+5,t,.012),over:o.hat})})}
export function veil(w,h){g.save();g.globalAlpha=.93;g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.beginPath();g.moveTo(-w*.42,-h*.5);g.bezierCurveTo(-w*.3,-h*.86,w*.3,-h*.86,w*.42,-h*.5);g.bezierCurveTo(w*.7,-h*.2,w*.66,h*.4,w*.86,h*.95);g.lineTo(w*.56,h*.8);g.bezierCurveTo(w*.54,h*.3,w*.56,-h*.1,w*.5,-h*.36);g.lineTo(-w*.5,-h*.36);g.bezierCurveTo(-w*.56,-h*.1,-w*.54,h*.3,-w*.56,h*.8);g.lineTo(-w*.86,h*.95);g.bezierCurveTo(-w*.66,h*.4,-w*.7,-h*.2,-w*.42,-h*.5);g.fill();g.stroke();
  g.globalAlpha=1;for(let i=-3;i<=3;i++){const a=i*.2,xx=Math.sin(a)*w*.62,yy=-h*.42-Math.cos(a)*h*.17+Math.abs(i)*h*.012;for(let k=0;k<5;k++){g.beginPath();g.arc(xx+Math.cos(k*1.257)*w*.03,yy+Math.sin(k*1.257)*w*.03,w*.028,0,7);g.fillStyle='#fff';g.fill();g.stroke()}g.beginPath();g.arc(xx,yy,w*.017,0,7);g.fillStyle=C.yel;g.fill()}g.restore()}
export function bg(col,o={}){g.fillStyle=col;g.fillRect(-W,-H,W*3,H*3);if(o.rays){g.save();g.translate(o.rx??W/2,o.ry??H*.5);g.rotate(o.ra||0);g.fillStyle=o.rays;const n=o.n||16;for(let i=0;i<n;i++){g.beginPath();g.moveTo(0,0);const a=i/n*6.283;g.arc(0,0,2400,a,a+3.1416/n);g.fill()}g.restore()}if(o.dots!==0&&IM.dots){g.globalAlpha=o.dots??.3;g.drawImage(IM.dots,-60,-60,W+120,H+120);g.globalAlpha=1}}
export function confetti(t,n=60,o={}){for(let i=0;i<n;i++){const v=260+R(i)*420,x0=o.burst?W/2+(R(i+3)-.5)*1500*out(t*1.4):R(i+3)*W*1.1-50,y=o.burst?(o.y||900)-(900+R(i)*700)*t+1100*t*t+R(i+7)*200:((R(i+7)*2300+t*v)%2300)-200,a=t*(3+R(i)*5)+i;at(x0+Math.sin(t*3+i)*26,y,a,[1,Math.cos(t*7+i)],()=>{g.fillStyle=[C.paper,C.yel,C.pink,C.green,C.blue][i%5];g.fillRect(-13,-9,26,18)})}}
export function heart(x,y,s,col,rot=0){at(x,y,rot,s,()=>{const p=()=>{g.beginPath();g.moveTo(0,34);g.bezierCurveTo(-62,-8,-38,-52,0,-22);g.bezierCurveTo(38,-52,62,-8,0,34);g.closePath()};g.save();g.translate(5,6);p();g.fillStyle='rgba(0,0,0,.3)';g.fill();g.restore();p();g.lineWidth=9;g.strokeStyle='#fff';g.lineJoin='round';g.stroke();g.fillStyle=col;g.fill()})}
// marker stroke revealed 0..1 along points
export function mark(pts,u,lw=14,col=C.red){if(u<=0)return;let L=0;const d=[];for(let i=1;i<pts.length;i++){const q=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);d.push(q);L+=q}let r=L*clamp(u);g.beginPath();g.moveTo(...pts[0]);for(let i=1;i<pts.length&&r>0;i++){const k=Math.min(1,r/d[i-1]);g.lineTo(lerp(pts[i-1][0],pts[i][0],k),lerp(pts[i-1][1],pts[i][1],k));r-=d[i-1]}g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.stroke()}
export const ring=(cx,cy,rx,ry,n=40,k=1.12)=>Array.from({length:n+1},(_,i)=>{const a=-2.2+i/n*6.283*k,r=1+.05*Math.sin(i*.9)+i/n*.06;return[cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r]});
export function stamp(s,x,y,size,col,t0,t,rot=-.14){const k=seg(t,t0,t0+.14);if(k<=0)return;at(x,y,rot,lerp(2.3,1,out(k)),()=>{g.globalAlpha=clamp(k*2)*.94;const w=tw(s,size),p=size*.26;g.fillStyle=o1;g.strokeStyle=col;g.lineWidth=size*.09;g.beginPath();g.roundRect(-w/2-p,-size*.55-p*.5,w+2*p,size*1.1+p,10);g.fill();g.stroke();T(s,0,size*.36,size,col);g.globalAlpha=1})}
const o1='rgba(243,241,234,.97)';
export function calendar(x,y,s,top,big,o={}){at(x,y,o.rot||0,s,()=>{piece(0,0,340,390,C.paper,o.id||9,{j:4});g.fillStyle=C.red;g.fillRect(-170,-195,340,96);T(top,0,-126,66,'#fff');T(big,0,130,250,C.ink)})}
// ---------- shots ----------
export const S=[];export const shot=(a,fn,tr='cut')=>S.push({a,fn,tr});
export function cam(u,a,b,e=ease){const k=e(u);const z=lerp(a[2]||1,b[2]||1,k);return[lerp(a[0],b[0],k),lerp(a[1],b[1],k),z,lerp(a[3]||0,b[3]||0,k)]}
let CAM=[W/2,H/2,1,0],SHK=0;export const setCam=c=>{CAM=c};export const shake=(t,t0,a=26)=>{const d=t-t0;if(d>=0&&d<.6)SHK+=a*Math.exp(-d*9)};
export const L=(p,fn)=>{g.save();g.translate(W/2,H/2);const z=lerp(1,CAM[2],p);g.scale(z,z);g.rotate((CAM[3]||0)*p);g.translate(-W/2-(CAM[0]-W/2)*p+Math.sin(T0*91)*SHK*p,-H/2-(CAM[1]-H/2)*p+Math.cos(T0*77)*SHK*p);fn();g.restore()};
let T0=0,END=0,CAPS=null,TINT=null;export const setEnd=(e,c)=>{END=e;CAPS=c};export const tint=c=>{TINT=c};
function run(i,t){SHK=0;CAM=[W/2,H/2,1,0];TINT=null;T0=t;g.save();const s=S[i],b=S[i+1]?S[i+1].a:END;s.fn(t,clamp((t-s.a)/(b-s.a)),t-s.a,b-s.a);g.restore()}
function jag(k,dir,seed){const n=26,p=[];for(let i=0;i<=n;i++){const f=i/n,j=(R(i*3.1+seed)-.5)*46+(R(i*.7+seed)-.5)*70;p.push([f,j])}return p}
window.renderFrame=f=>{const t=f/30;g.setTransform(SC,0,0,SC,0,0);g.globalAlpha=1;let i=S.length-1;while(i>0&&t<S[i].a)i--;const s=S[i],lt=t-s.a,D=.3;
  if(s.tr!=='cut'&&i>0&&lt<D){run(i-1,s.a-.001);const k=ease((lt+.034)/D),ver=s.tr==='up';const P=jag(k,0,i*7);const lim=ver?H:W,pos=lerp(lim+90,-90,k);
    const path=o=>{g.beginPath();if(ver){g.moveTo(-60,H+60);P.forEach(([f,j])=>g.lineTo(f*W,pos+j-o*(1+R(j)*.6)));g.lineTo(W+60,H+60)}else{g.moveTo(W+60,-60);P.forEach(([f,j])=>g.lineTo(pos+j-o*(1+R(j)*.6),f*H));g.lineTo(W+60,H+60)}g.closePath()};
    g.save();g.translate(ver?0:-14,ver?-14:0);path(26);g.fillStyle='rgba(0,0,0,.35)';g.fill();g.restore();path(26);g.fillStyle='#fbfaf6';g.fill();g.save();path(0);g.clip();run(i,t);g.restore()}
  else run(i,t);
  g.setTransform(SC,0,0,SC,0,0);if(TINT){g.save();g.globalCompositeOperation='saturation';g.fillStyle=`rgba(128,128,128,${TINT})`;g.fillRect(0,0,W,H);g.restore()}
  if(CAPS)CAPS(t);
  g.save();g.globalCompositeOperation='multiply';const q=Math.floor(t*8);g.drawImage(IM.paper,-R(q)*100,-R(q+5)*100);g.restore();
  return cv.toDataURL('image/jpeg',.93)};

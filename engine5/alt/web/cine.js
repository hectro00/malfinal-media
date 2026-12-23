// "Cine IA": photoreal frames with depth-map 2.5D camera moves
import * as THREE from 'three';import {st,en,wt,END,FRAMES,drawCaps} from './caps.js';
const qs=new URLSearchParams(location.search),OW=+(qs.get('w')||1080),OH=Math.round(OW*16/9);await document.fonts.load('800 40px Arch');
const R=new THREE.WebGLRenderer({preserveDrawingBuffer:true});R.setSize(OW,OH);const out=document.createElement('canvas');out.width=OW;out.height=OH;document.body.appendChild(out);const g=out.getContext('2d');
const S=new THREE.Scene(),C=new THREE.OrthographicCamera(-1,1,1,-1,0,1),L=new THREE.TextureLoader();const TX={};const NM=['a0','a1','b0','c0','c1','d0','e0','e1','f0','g0','g1','h0','i0','j0','k0'];
await Promise.all(NM.map(async n=>{try{const a=await L.loadAsync(`a/${n}.jpg`),d=await L.loadAsync(`a/${n}_d.png`);a.minFilter=THREE.LinearFilter;d.minFilter=THREE.LinearFilter;a.wrapS=a.wrapT=THREE.MirroredRepeatWrapping;TX[n]={a,d}}catch(e){console.log('missing',n)}}));
const mat=new THREE.ShaderMaterial({uniforms:{a:{value:null},d:{value:null},o:{value:new THREE.Vector2()},c:{value:new THREE.Vector2(.5,.5)},z:{value:1},as:{value:1},f:{value:.5},ex:{value:1},tint:{value:new THREE.Vector3(1,1,1)}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}',
fragmentShader:`varying vec2 v;uniform sampler2D a,d;uniform vec2 o,c;uniform float z,as,f,ex;uniform vec3 tint;void main(){vec2 p=(v-.5)*vec2(as,1.)/z+c;vec2 q=p;for(int i=0;i<6;i++){float h=texture2D(d,q).r-f;q=p+o*h+(p-c)*h*-length(o)*.6;}vec3 k=texture2D(a,q).rgb;vec2 e=(v-.5)*.0022;k.r=texture2D(a,q+e).r;k.b=texture2D(a,q-e).b;k=clamp(pow(k,vec3(.96))*ex,0.,1.);k=mix(k,k*k*(3.-2.*k),.35)*tint;float vg=smoothstep(1.05,.35,length((v-.5)*vec2(.8,1.1)));gl_FragColor=vec4(k*mix(.45,1.,vg),1.);}`});S.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat));
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,seg=(t,a,b)=>clamp((t-a)/(b-a)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},rnd=k=>{const x=Math.sin(k*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// shot: time, image, from [cx,cy,zoom], to, parallax dir [x,y] (start->end sweeps -1..1), fx
const SH=[];const s=(a,n,f,t,o,fx)=>SH.push({a,n,f,t,o,fx});const OFF=wt(9,'apagó')-.05;
s(0,'a0',[.5,.5,1.05],[.5,.54,1.22],[.035,0]);s(wt(0,'para')-.02,'a1',[.5,.56,1.35],[.5,.5,1.05],[.03,.008],'petals');
s(st(1)-.12,'b0',[.5,.42,1.05],[.5,.5,1.2],[.025,.02],'card');
s(st(2)-.12,'c0',[.5,.55,1.3],[.5,.5,1.05],[.04,0],'dust');s(wt(2,'mejorar')-.25,'c1',[.5,.5,1.05],[.5,.5,1.4],[.035,.02],'embers');
s(st(3)-.12,'d0',[.44,.5,1.12],[.56,.5,1.18],[.045,0]);
s(st(4)-.12,'e0',[.5,.5,1.05],[.5,.48,1.3],[.035,.01],'embers');s(wt(4,'canciones')-.4,'e1',[.5,.52,1.25],[.5,.5,1.05],[.04,0],'embers');
s(st(5)-.12,'f0',[.5,.5,1.05],[.5,.5,1.16],[.03,0],'dust');s(wt(5,'pequeña')-.1,'f0',[.36,.38,1.7],[.36,.38,1.95],[.02,.01],'dust');
s(st(6)-.12,'g0',[.5,.45,1.4],[.5,.5,1.05],[.035,.01],'petals');s(wt(6,'hasta')-.5,'g1',[.5,.52,1.05],[.5,.55,1.3],[.04,0],'petals');
s(st(7)-.12,'h0',[.5,.5,1.05],[.5,.45,1.3],[.03,.01],'dust');
s(st(8)-.12,'i0',[.5,.5,1.05],[.5,.52,1.35],[.03,0],'alarm');
s(st(9)-.12,'d0',[.5,.52,1.3],[.5,.52,1.4],[.03,0]);s(OFF,'j0',[.5,.52,1.35],[.5,.5,1.05],[.04,0],'off');
s(st(10)-.15,'k0',[.5,.5,1.05],[.5,.53,1.3],[.03,0],'last');SH.forEach((q,i)=>q.b=SH[i+1]?.a??END);
window.renderFrame=f=>{const t=f/30;let i=SH.length-1;while(i>0&&t<SH[i].a)i--;const q=SH[i],u=clamp((t-q.a)/(q.b-q.a)),e=lerp(u,ease(u),.5),lt=t-q.a,T=TX[q.n]||TX.a0,U=mat.uniforms;U.a.value=T.a;U.d.value=T.d;const ia=T.a.image.width/T.a.image.height;U.as.value=(9/16)/ia;
  const punch=1+.05*(1-ease(lt/.3));U.z.value=Math.exp(lerp(Math.log(q.f[2]),Math.log(q.t[2]),e))*punch;const hx=.5-U.as.value/2/U.z.value,hy=.5-.5/U.z.value;U.c.value.set(clamp(lerp(q.f[0],q.t[0],e)+Math.sin(t*.9)*.002,.5-hx,.5+hx),clamp(lerp(q.f[1],q.t[1],e)+Math.sin(t*1.3)*.0015,.5-hy,.5+hy));const m=(e*2-1)*(i%2?-1:1);U.o.value.set(q.o[0]*m,q.o[1]*m);U.f.value=.5;
  let ex=1.12,ti=[1,1,1];if(q.fx==='alarm'){const p=.5+.5*Math.sin(t*7);ex=.85+.5*p;ti=[1.1,.8,.8]}if(q.fx==='off')ex=lt<.45?1.05*(Math.floor(lt*22)%3===1?.35:1):lerp(1.0,.13,ease((lt-.45)/.5));if(q.fx==='last')ex=lerp(.2,1.15,ease((lt)/.8));U.ex.value=ex;U.tint.value.set(...ti);
  R.render(S,C);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(R.domElement,0,0,OW,OH);g.setTransform(OW/1080,0,0,OW/1080,0,0);
  g.save();if(q.fx==='petals')for(let k=0;k<26;k++){const z=.5+rnd(k)*1.6,y=((rnd(k+3)*2300+t*230*z)%2200)-140,x=rnd(k+5)*1080+Math.sin(t*1.4+k)*70;g.save();g.translate(x,y);g.rotate(t*(1+rnd(k))+k);g.scale(1,Math.abs(Math.sin(t*2+k))*.8+.2);g.globalAlpha=.8;g.filter='none';g.fillStyle=k%3?'#ffd3de':'#fff3ee';g.beginPath();g.ellipse(0,0,15*z,9*z,0,0,7);g.fill();g.restore()}
  if(['dust','embers','last'].includes(q.fx)){g.globalCompositeOperation='lighter';for(let k=0;k<46;k++){const z=rnd(k),y=1920-((rnd(k+3)*2000+t*(24+z*70)*(q.fx==='embers'?2.4:1))%2000),x=rnd(k+7)*1080+Math.sin(t*.8+k)*46,r=1.5+z*5;const c=q.fx==='embers'?'255,150,60':'190,220,255';const gr=g.createRadialGradient(x,y,0,x,y,r*3);gr.addColorStop(0,`rgba(${c},${.35+.35*Math.sin(t*3+k)**2})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-r*3,y-r*3,r*6,r*6)}}g.restore();
  // lower gradient for legible captions
  const gr=g.createLinearGradient(0,1150,0,1920);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.55,'rgba(0,0,0,.62)');gr.addColorStop(1,'rgba(0,0,0,.8)');g.fillStyle=gr;g.fillRect(0,1150,1080,770);
  if(q.fx==='card'){const k=ease(seg(lt,.15,.5));g.globalAlpha=k;g.font='800 58px Arch';g.fontStretch='condensed';g.textAlign='left';g.fillStyle='#FFC83D';g.fillRect(90,330,10,150);g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=20;g.fillText('LA EMPRESA DE CHATGPT',126,392);g.font='600 44px Arch';g.fillStyle='#FFC83D';g.fillText('DICIEMBRE DE 2026',126,456);g.shadowColor='transparent';g.globalAlpha=1;g.fontStretch='normal'}
  if(q.fx==='alarm'&&t>wt(8,'sin')-.08){const k=ease(seg(t,wt(8,'sin')-.08,wt(8,'sin')+.1));g.save();g.translate(540,1330);g.scale(1.5-.5*k,1.5-.5*k);g.globalAlpha=k;g.fillStyle='#E5181F';g.fillRect(-390,-92,780,150);g.font='900 118px Arch';g.fontStretch='condensed';g.textAlign='center';g.fillStyle='#fff';g.fillText('SIN PERMISO',0,24);g.restore()}
  g.fontStretch='normal';drawCaps(g,t,{font:'Arch',weight:800,size:80,y:1560,hi:'#FFC83D',max:900});
  // grain + quick flash on cuts
  g.globalAlpha=.05;for(let k=0;k<500;k++){g.fillStyle=rnd(k+f)>.5?'#fff':'#000';g.fillRect(rnd(k*3+f)*1080,rnd(k*7+f*2)*1920,3,3)}g.globalAlpha=1;const fl=.35*(1-seg(lt,0,.12));if(fl>0&&i>0){g.fillStyle=`rgba(255,255,255,${fl})`;g.fillRect(0,0,1080,1920)}
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.roundRect(390,96,300,44,22);g.fill();g.font='600 26px Arch';g.textAlign='center';g.fillStyle='rgba(255,255,255,.9)';g.fillText('IMÁGENES CREADAS CON IA',540,127,270);
  return out.toDataURL('image/jpeg',.93)};
window.FRAMES=FRAMES;window.ready=true;

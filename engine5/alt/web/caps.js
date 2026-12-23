// readable captions: whole idea on screen (max 2 lines), current word highlighted
export const TM=await(await fetch('timing.json')).json(),WD=await(await fetch('words.json')).json(),P=TM.phrases;
export const st=i=>P[i].start,en=i=>P[i].end;export const byP=P.map((_,i)=>WD.filter(w=>w.p===i));
export const wt=(p,k)=>{const x=byP[p].find(q=>q.w.toLowerCase().includes(k));if(!x)console.log('noword',p,k);return x?x.s:st(p)};
export const END=en(P.length-1)+1.6,FRAMES=Math.round(END*30);
const D={Chat:'ChatGPT.',yi:'',pi:'','tí.':''};
export const CH=[];P.forEach((_,p)=>{let c=null;const ws=byP[p].map(q=>({t:D[q.w]??q.w,s:q.s})).filter(q=>q.t);
  ws.forEach((q,i)=>{const len=c?c.w.reduce((a,b)=>a+b.t.length+1,0):0;const rest=ws.slice(i).reduce((a,b)=>a+b.t.length+1,0);if(!c||(/[.,…:!?]$/.test(c.w.at(-1).t)&&len>14&&rest>9)||len+q.t.length>40){c={p,w:[],a:q.s};CH.push(c)}c.w.push(q)})});
CH.forEach((c,i)=>{const n=CH[i+1];c.b=n&&n.p===c.p?n.a:Math.min(en(c.p)+.3,n?n.a:END)});
export function drawCaps(g,t,o){const c=CH.find(c=>t>=c.a-.05&&t<c.b-.05);if(!c)return;const W=1080,sz=o.size||74;g.font=`${o.weight||800} ${sz}px ${o.font}`;g.textBaseline='alphabetic';g.textAlign='left';
  const sp=g.measureText(' ').width,ws=c.w.map((q,i)=>({...q,w:g.measureText(q.t).width,on:t>=q.s-.04&&(i===c.w.length-1||t<c.w[i+1].s-.04)}));const tot=ws.reduce((a,b)=>a+b.w+sp,-sp);const max=o.max||880;const lines=[[]];
  if(tot<=max)lines[0]=ws;else{let best=1,bd=1e9;for(let k=1;k<ws.length;k++){const a=ws.slice(0,k).reduce((x,y)=>x+y.w+sp,-sp),b=ws.slice(k).reduce((x,y)=>x+y.w+sp,-sp),d=Math.max(a,b);if(d<bd){bd=d;best=k}}lines[0]=ws.slice(0,best);lines.push(ws.slice(best))}
  const lw=l=>l.reduce((a,b)=>a+b.w+sp,-sp),mw=Math.max(...lines.map(lw)),s=Math.min(1,max/mw),k=Math.min(1,(t-c.a+.05)/.16),z=s*(1-.08*(1-k)**3);
  g.save();g.translate(W/2,o.y);g.scale(z,z);const lh=sz*1.22;lines.forEach((l,i)=>{let x=-lw(l)/2;const y=(i-(lines.length-1)/2)*lh+sz*.35;l.forEach(q=>{if(o.box&&q.on){g.fillStyle=o.box;g.beginPath();g.roundRect(x-14,y-sz*.88,q.w+28,sz*1.18,14);g.fill()}
    if(o.stroke){g.strokeStyle=o.stroke;g.lineWidth=o.sw||16;g.lineJoin='round';g.strokeText(q.t,x,y)}else{g.shadowColor='rgba(0,0,0,.85)';g.shadowBlur=22;g.shadowOffsetY=4}
    g.fillStyle=q.on?(o.hi||'#FFD93B'):(o.col||'#fff');g.fillText(q.t,x,y);g.shadowColor='transparent';x+=q.w+sp})});g.restore()}

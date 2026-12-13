/* Journey world: one fixed canvas behind the whole page.
   Scrolling is the journey: London rain -> the clouds break -> kites and sun -> dusk -> Pasar Malam night.
   The pointer is wind (it sweeps the rain, tilts the kites) and a torch (it draws the lanterns to it). */
(()=>{
const cv=document.getElementById('world');if(!cv)return;
const g=cv.getContext('2d');if(!g)return;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,ss=t=>t*t*(3-2*t);
const coarse=matchMedia('(pointer:coarse)').matches;
let W=0,H=0,D=1,A=[];
/* the state of the world at the TOP of each block; it blends linearly down to the next one, so colours never jump.
   c: sky colour, rain 0..1, sun 0..1, sky: 0 London roofs .. 1 Kuala Lumpur, night 0..1 */
const PAL=[
 {id:'about',c:[207,216,232],rain:1,sun:0,sky:0,night:0},
 {id:'history',c:[232,233,236],rain:.55,sun:.2,sky:.1,night:0},
 {id:'vision',c:[255,241,214],rain:.15,sun:.5,sky:.35,night:0},
 {id:'voices',c:[253,243,218],rain:0,sun:.75,sky:.6,night:0},
 {id:'committee',c:[251,230,184],rain:0,sun:1,sky:.85,night:0},
 {id:'dusk',sel:'.dusk',c:[240,185,138],rain:0,sun:.6,sky:1,night:.3},
 {id:'festival',c:[11,16,51],rain:0,sun:0,sky:1,night:1},
 {id:'involved',c:[24,17,74],rain:0,sun:0,sky:1,night:1}];
const END={c:[11,16,51],rain:0,sun:0,sky:1,night:1};
function measure(){const sy=scrollY;A=PAL.map(p=>{const el=p.sel?document.querySelector(p.sel):document.getElementById(p.id);if(!el)return null;return Object.assign({},p,{y:el.getBoundingClientRect().top+sy})}).filter(Boolean);A.push(Object.assign({},END,{y:document.documentElement.scrollHeight}));
 document.body.style.backgroundImage='linear-gradient(to bottom,'+A.map(a=>rgb(a.c)+' '+Math.round(a.y)+'px').join(',')+')'}
function at(Y){let i=0;while(i<A.length-2&&Y>=A[i+1].y)i++;const a=A[i],b=A[i+1],u=clamp((Y-a.y)/Math.max(1,b.y-a.y),0,1),s=ss(u);
 return{c:a.c.map((v,k)=>lerp(v,b.c[k],u)),rain:lerp(a.rain,b.rain,s),sun:lerp(a.sun,b.sun,s),sky:lerp(a.sky,b.sky,s),night:lerp(a.night,b.night,s)}}
function rainAt(Y){let i=0;while(i<A.length-2&&Y>=A[i+1].y)i++;const a=A[i],b=A[i+1],u=clamp((Y-a.y)/Math.max(1,b.y-a.y),0,1);return lerp(a.rain,b.rain,ss(u))}
const rgb=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
function size(){D=coarse?.5:Math.min(devicePixelRatio||1,1.5);Object.keys(tiles).forEach(k=>delete tiles[k]);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;g.setTransform(D,0,0,D,0,0)}
/* pointer = wind + torch */
let px=-999,py=-999,pw=0,lastPX=null;
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;if(lastPX!==null)pw=clamp(pw*.6+(e.clientX-lastPX)*.4,-16,16);lastPX=px=e.clientX;py=e.clientY},{passive:true});
document.documentElement.addEventListener('mouseleave',()=>{px=py=-999;lastPX=null});
/* rain */
const RN=coarse?55:130,rain=Array.from({length:RN},()=>({x:Math.random()*2000,y:Math.random()*1200,l:10+Math.random()*16,s:.7+Math.random()*.7}));
/* sky lanterns / fireflies */
const LN=coarse?12:34,lan=Array.from({length:LN},(_,i)=>({x:Math.random()*2000,y:Math.random()*1200,r:5+Math.random()*9,ph:Math.random()*6.28,sp:.12+Math.random()*.3,dr:Math.random()*6.28,k:i}));
/* distant wau */
const WAU=[['245,196,0',.16,.2],['10,143,143',.45,.12],['194,24,91',.78,.26]];
/* silhouettes: a London roofline that slowly becomes Kuala Lumpur */
const LD=[[0,90,70],[90,70,95],[160,80,60],[240,50,85],[340,70,75],[410,90,100],[500,60,70],[560,80,90],[640,80,65]];
const TW=720,TH=340,tiles={};
function tile(kind,col){const k=kind+col;if(tiles[k])return tiles[k];const c=document.createElement('canvas');c.width=TW*D;c.height=TH*D;const x=c.getContext('2d');x.scale(D,D);x.translate(0,TH);x.fillStyle=`rgb(${col})`;x.beginPath();
 if(kind==='L'){LD.forEach(([bx,bw,bh])=>{x.rect(bx,-bh,bw,bh);x.rect(bx+bw*.3,-bh-14,6,14);x.rect(bx+bw*.7,-bh-10,5,10)});x.rect(300,-210,30,210);x.moveTo(296,-210);x.lineTo(315,-262);x.lineTo(334,-210)}
 else{[315,395].forEach(c=>{[[15,0],[15,-170],[11,-170],[11,-220],[8,-220],[8,-260],[5,-260],[5,-285],[1,-285],[0,-325],[-1,-285],[-5,-285],[-5,-260],[-8,-260],[-8,-220],[-11,-220],[-11,-170],[-15,-170],[-15,0]].forEach(([dx,dy],n)=>n?x.lineTo(c+dx,dy):x.moveTo(c+dx,dy));x.closePath()});
  x.rect(330,-146,50,6);[40,500].forEach(h=>{x.moveTo(h-20,-70);x.lineTo(h+20,-112);x.lineTo(h+60,-70);x.closePath();x.rect(h-10,-70,60,34);x.rect(h-8,-36,4,36);x.rect(h+44,-36,4,36)})}
 x.fill();return tiles[k]=c}
function skyline(ldn,kl,night,t){const off=-(scrollY*.04)%TW,col=night>.5?'4,6,28':'20,24,58';
 [['L',ldn],['K',kl]].forEach(([kind,a])=>{if(a<.01)return;g.globalAlpha=a;const im=tile(kind,col);for(let x=off-TW;x<W+TW;x+=TW)g.drawImage(im,x,H-TH,TW,TH)});g.globalAlpha=1;
 if(q<2&&kl>.01&&night>.25)for(let x=off-TW;x<W+TW;x+=TW)for(const c of [x+315,x+395])for(let r=0;r<9;r++){const f=.5+.5*Math.sin(t*1.3+r*2.1+c);g.fillStyle=`rgba(255,214,120,${(.18+.5*f)*night*kl})`;g.fillRect(c-7,H-24-r*17,4,5);g.fillRect(c+3,H-24-r*17,4,5)}}
function kite(x,y,s,rot,col,a,t){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.globalAlpha=a;g.fillStyle=`rgb(${col})`;g.strokeStyle='rgba(11,16,51,.7)';g.lineWidth=1.4/s;
 g.beginPath();g.moveTo(0,-26);g.lineTo(15,-2);g.lineTo(0,24);g.lineTo(-15,-2);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(0,-26);g.lineTo(0,24);g.moveTo(-15,-2);g.lineTo(15,-2);g.stroke();
 g.strokeStyle='rgba(180,24,45,.9)';g.lineWidth=2.5/s;g.beginPath();g.moveTo(0,24);for(let i=1;i<=6;i++)g.lineTo(Math.sin(t*3+i)*(3+i*1.2),24+i*9);g.stroke();g.restore()}
const glow=document.createElement('canvas');glow.width=glow.height=96;{const x=glow.getContext('2d'),gg=x.createRadialGradient(48,48,0,48,48,48);gg.addColorStop(0,'rgba(255,226,140,.42)');gg.addColorStop(.25,'rgba(255,170,60,.22)');gg.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=gg;x.fillRect(0,0,96,96)}
let q=0,ema=0,nf=0; /* adaptive quality: 0 full, 1 lighter, 2 minimal. Only ever steps down, if frames are slow on this device */
let last=0,t=0,lastSY=scrollY,ready=false;
function draw(dt){
 const sy=scrollY,dy=sy-lastSY;lastSY=sy;t+=dt;
 const tops=[sy,...A.filter(a=>a.y>sy&&a.y<sy+H).map(a=>a.y),sy+H],gr=g.createLinearGradient(0,0,0,H);
 tops.forEach(Y=>gr.addColorStop(clamp((Y-sy)/H,0,1),rgb(at(Y).c)));g.fillStyle=gr;g.fillRect(0,0,W,H);
 const m=at(sy+H*.5),lit=root.classList.contains('lit')||document.body.classList.contains('lit');window.World={rain:m.rain,sun:m.sun,sky:m.sky,night:m.night};
 /* sun + slow light shafts, shifting a little with the pointer */
 if(m.sun>.02){const sx=W*.84-(px>0?(px/W-.5)*40:0),sY=H*.1;
  const rg=g.createRadialGradient(sx,sY,0,sx,sY,Math.max(W,H)*.6);rg.addColorStop(0,`rgba(255,200,70,${.5*m.sun})`);rg.addColorStop(.4,`rgba(255,170,60,${.14*m.sun})`);rg.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=rg;g.fillRect(0,0,W,H);
  if(q<2){g.save();g.translate(sx,sY);for(let i=0;i<6;i++){const a=1.2+i*.22+Math.sin(t*.25+i)*.06;g.rotate(0);g.fillStyle=`rgba(255,226,150,${.07*m.sun})`;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-.05)*H*1.6,Math.sin(a-.05)*H*1.6);g.lineTo(Math.cos(a+.05)*H*1.6,Math.sin(a+.05)*H*1.6);g.fill()}g.restore()}}
 const sk=W<700?.5:1;skyline((1-m.sky)*.16*(1-m.night)*sk,m.sky*(m.night>.5?.5:.16)*sk,m.night,t);
 /* wau drifting in the clear sky; pointer wind tilts them */
 if(q<2&&m.sun>.3&&m.night<.5){WAU.forEach(([c,fx,fy],i)=>{const a=.55*clamp((m.sun-.3)*2,0,1)*(1-m.night*2),X=W*fx+Math.sin(t*.22+i*2)*70+pw*-1.5,Y=H*fy+Math.cos(t*.3+i)*26-(sy*.03%H);kite(X,Y,.9-i*.1,Math.sin(t*.5+i)*.25+pw*.015,c,a,t)})}
 /* rain: thins out as the weather breaks; the pointer sweeps it; scrolling streaks it */
 if(!RM){g.lineCap='round';g.lineWidth=1.1;const r0=rainAt(sy),r1=rainAt(sy+H),B=[[],[],[],[]];
  for(const p of rain){const ry=lerp(r0,r1,clamp(p.y/H,0,1));p.y+=p.s*dt*620-dy*.5;p.x+=(.22*p.s+pw*.05)*dt*620*.35;
   if(px>0){const ddx=p.x-px,ddy=p.y-py,d2=ddx*ddx+ddy*ddy;if(d2<19600){const d=Math.sqrt(d2)+1;p.x+=ddx/d*2.4}}
   if(p.y>H+30){p.y=-30;p.x=Math.random()*(W+200)-100}if(p.y<-40)p.y=H+20;if(p.x>W+60)p.x=-40;if(p.x<-60)p.x=W+40;
   if(ry>=.04)B[Math.min(3,Math.floor(ry*4))].push(p)}
  B.forEach((b,i)=>{if(!b.length)return;g.strokeStyle=`rgba(60,79,138,${.34*(i+.5)/4})`;g.beginPath();for(const p of b){g.moveTo(p.x,p.y);g.lineTo(p.x-(.22*p.s+pw*.05)*p.l*.5,p.y-p.l)}g.stroke()})}
 /* night: lanterns rise, flicker and are curious about the pointer; lit = more of them, brighter */
 if(m.night>.05&&!RM){g.globalCompositeOperation='lighter';const gain=m.night*(lit?1:.55);
  for(const L of lan){L.y-=L.sp*dt*38*(lit?1.4:1);L.x+=Math.sin(t*.6+L.dr)*.25;
   if(px>0){const ddx=px-L.x,ddy=py-L.y,d=Math.hypot(ddx,ddy);if(d<220&&d>20){L.x+=ddx/d*.55;L.y+=ddy/d*.4}}
   if(L.y<-30){L.y=H+30;L.x=Math.random()*W}if(L.x<-30)L.x=W+20;if(L.x>W+30)L.x=-20;
   if((!lit&&L.k%2)||(q&&L.k%2))continue;const f=.65+.35*Math.sin(t*(1.5+L.sp*3)+L.ph),r=L.r*(lit?2.3:1.7)*3;g.globalAlpha=clamp(gain*f,0,1);g.drawImage(glow,L.x-r,L.y-r,r*2,r*2)}
 g.globalAlpha=1;
  if(px>0){const tg=g.createRadialGradient(px,py,0,px,py,170);tg.addColorStop(0,`rgba(255,214,120,${.13*m.night})`);tg.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=tg;g.fillRect(px-170,py-170,340,340)}
  g.globalCompositeOperation='source-over'}
 pw*=.93;
 if(!ready){ready=true;root.classList.add('sky')}}
function loop(ts){requestAnimationFrame(loop);const gap=q>=2?66:q===1?33:coarse?48:0;if(document.hidden||ts-last<gap)return;const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;const t0=performance.now();draw(dt);ema=ema*.85+(performance.now()-t0)*.15;if(++nf%20===0&&nf>40&&q<2&&ema>(q?22:14))q++}
function boot(){size();measure();last=performance.now();
 if(RM){draw(0);addEventListener('scroll',()=>requestAnimationFrame(()=>draw(0)),{passive:true})}else requestAnimationFrame(loop)}
addEventListener('resize',()=>{size();measure()});
addEventListener('load',measure);
let mt=0;if(window.ResizeObserver)new ResizeObserver(()=>{clearTimeout(mt);mt=setTimeout(measure,150)}).observe(document.body);
setTimeout(measure,1200);
/* start once the page content is rendered and the browser is idle, so the first paint is never blocked */
let started=false;const go=()=>{if(started)return;started=true;window.requestIdleCallback?requestIdleCallback(boot,{timeout:1200}):setTimeout(boot,300)};
addEventListener('rantau:ready',go);setTimeout(go,4000);
})();

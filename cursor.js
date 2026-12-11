/* Wau cursor. The real cursor is hidden ONLY while the kite is rendering and tracking;
   it comes back on touch, reduced motion, leaving the window, or if the kite fails to render. */
(()=>{
const el=document.getElementById('custom-cursor');
const fine=matchMedia('(hover:hover) and (pointer:fine)'),calm=matchMedia('(prefers-reduced-motion:reduce)');
if(!el||!fine.matches||calm.matches)return;
const root=document.documentElement,tilt=el.querySelector('.t'),bounce=el.querySelector('.b');
let x=0,y=0,run=false,live=false,dead=false;
const hide=()=>{live=false;ropeClear();el.classList.remove('on');root.classList.remove('wau')};
const stop=()=>{dead=true;hide()};
const show=()=>{root.classList.add('wau');el.classList.add('on');
 if(!el.querySelector('svg').getBoundingClientRect().width)stop()}; /* not rendering: keep the normal cursor */
calm.addEventListener('change',e=>e.matches&&stop());fine.addEventListener('change',e=>!e.matches&&stop());
let v=0;
const decay=()=>{v*=.82;tilt.style.transform=`rotate(${Math.max(-35,Math.min(35,v*1.6))}deg)`;if(Math.abs(v)>.2)requestAnimationFrame(decay);else{run=false;tilt.style.transform='rotate(0)'}};
addEventListener('pointermove',e=>{
 if(dead)return;if(e.pointerType==='touch'){stop();return}
 const dx=e.clientX-x;x=e.clientX;y=e.clientY; /* no smoothing: the kite head is exactly on the pointer */
 el.style.transform=`translate3d(${x}px,${y}px,0)`;ropeWake();
 if(!live){live=true;show();v=0}else{v=v*.7+dx*.3;tilt.style.transform=`rotate(${Math.max(-35,Math.min(35,v*1.6))}deg)`}
 if(!dead&&!run){run=true;requestAnimationFrame(decay)}},{passive:true});
root.addEventListener('mouseleave',hide);
/* keep the kite above modal dialogs (top layer): live inside the open dialog */
const place=()=>(document.querySelector('dialog[open]')||document.body).appendChild(el);place();
new MutationObserver(place).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
const SEL='a,button,input,label,summary,[role=button],[data-mock],[tabindex]:not([tabindex="-1"]),.tt';
document.addEventListener('pointerover',e=>{el.classList.toggle('hov',!!(e.target.closest&&e.target.closest(SEL)))},{passive:true});
document.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||dead)return;
 bounce.animate([{transform:'scale(1)'},{transform:'scale(.7)',offset:.35},{transform:'scale(1.15)',offset:.7},{transform:'scale(1)'}],{duration:320,easing:'ease-out'})});

/* Kite string: a verlet rope hanging from the kite. Scrolling fast blows it (and lifts the kite a touch);
   near the night market it is tied to the teh tarik cord. */
const cv=document.createElement('canvas');cv.id='kitestr';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
const cx=cv.getContext('2d'),kk=el.querySelector('.k'),N=11,P=Array.from({length:N},()=>({x:0,y:0,ox:0,oy:0}));
let CW=0,CH=0,Dp=1,seeded=false,sc=scrollY,sv=0,act=0,raf=0,lift=0;
const sizeC=()=>{Dp=Math.min(devicePixelRatio||1,2);CW=innerWidth;CH=innerHeight;cv.width=CW*Dp;cv.height=CH*Dp;cx.setTransform(Dp,0,0,Dp,0,0)};sizeC();addEventListener('resize',sizeC);
function ropeClear(){cx.clearRect(0,0,CW,CH);seeded=false;kk&&(kk.style.transform='')}
function ropeWake(){act=performance.now();if(!raf&&!dead)raf=requestAnimationFrame(rope)}
addEventListener('scroll',()=>{if(live)ropeWake()},{passive:true});
function rope(now){raf=0;if(dead||!live){ropeClear();return}
 if(document.querySelector('dialog[open]')){cx.clearRect(0,0,CW,CH);seeded=false;return}
 const dy=scrollY-sc;sc=scrollY;sv=sv*.85+dy*.15;
 const ax=x,ay=y+24;if(!seeded){P.forEach((p,i)=>{p.x=p.ox=ax;p.y=p.oy=ay+i*6});seeded=true}
 let tie=null;const hd=document.querySelector('#pull circle');
 if(hd){const r=hd.getBoundingClientRect();if(r.width&&r.top>0&&r.top<CH&&Math.hypot(r.left+r.width/2-x,r.top+r.height/2-y)<380)tie={x:r.left+r.width/2,y:r.top+r.height/2}}
 const L=tie?Math.max(5,Math.hypot(tie.x-ax,tie.y-ay)*1.05/(N-1)):7,up=-Math.min(1.6,Math.abs(sv)*.05),fl=Math.min(2,Math.abs(sv)*.03);
 for(let i=1;i<N;i++){const p=P[i],vx=(p.x-p.ox)*.985,vy=(p.y-p.oy)*.985;p.ox=p.x;p.oy=p.y;p.x+=vx+Math.sin(now/90+i)*fl;p.y+=vy+.4+up}
 for(let it=0;it<9;it++){P[0].x=ax;P[0].y=ay;if(tie){P[N-1].x=tie.x;P[N-1].y=tie.y}
  for(let i=0;i<N-1;i++){const a=P[i],b=P[i+1];let ddx=b.x-a.x,ddy=b.y-a.y;const d=Math.hypot(ddx,ddy)||1,k=(d-L)/d*.5,pa=i===0||false,pb=tie&&i+1===N-1;
   if(!pa){a.x+=ddx*k;a.y+=ddy*k}if(!pb){b.x-=ddx*k;b.y-=ddy*k}}}
 cx.clearRect(0,0,CW,CH);cx.lineWidth=1.3;cx.lineCap='round';cx.strokeStyle=document.body.classList.contains('dark')?'rgba(245,196,0,.8)':'rgba(11,16,51,.6)';
 cx.beginPath();cx.moveTo(P[0].x,P[0].y);for(let i=1;i<N-1;i++){cx.quadraticCurveTo(P[i].x,P[i].y,(P[i].x+P[i+1].x)/2,(P[i].y+P[i+1].y)/2)}cx.lineTo(P[N-1].x,P[N-1].y);cx.stroke();
 const tl=-Math.min(9,Math.abs(sv)*.5);lift+=(tl-lift)*.2;if(kk)kk.style.transform=`translateY(${lift.toFixed(1)}px)`;
 if(tie||now-act<2300)raf=requestAnimationFrame(rope);else if(kk)kk.style.transform=''}
})();

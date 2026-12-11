/* Chapter micro-interactions behind the content (all decorative, aria-hidden, pointer-events none):
   History   a tube line is drawn through the milestone cards as you scroll; each card becomes a station and lights up
   Vision    a bunga raya (hibiscus) blooms with scroll progress and turns a little with the pointer
   Committee a batik/songket diamond field drifts with the pointer */
(()=>{
const $=(s,r=document)=>r.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),NS='http://www.w3.org/2000/svg';
/* pointer, normalised to -1..1, exposed as CSS variables */
let mx=0,my=0,pt=false;
if(!RM)addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;if(!pt){pt=true;requestAnimationFrame(()=>{pt=false;root.style.setProperty('--mx',mx.toFixed(3));root.style.setProperty('--my',my.toFixed(3));bloom()})}},{passive:true});

/* ---------- History: a quiet route line above each row of cards ---------- */
const hs=$('#history');let T=null;
const rel=(el)=>{let x=0,y=0,e=el;while(e&&e!==hs){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:el.offsetWidth,h:el.offsetHeight}};
function tube(){const cal=hs&&$('.cal',hs);if(!cal)return false;const li=[...cal.children];if(li.length<2)return false;
 const old=$('.tube',hs);old&&old.remove();
 const rows=[];li.forEach(l=>{const o=rel(l);let r=rows.find(q=>Math.abs(q.top-o.y)<8);if(!r)rows.push(r={top:o.y,h:o.h,items:[]});r.items.push(o)});
 const W=hs.offsetWidth,H=hs.offsetHeight,lines=[],dots=[];
 if(rows[0].items.length>1){rows.forEach(r=>{const y=r.top-14,x0=r.items[0].x,x1=r.items[r.items.length-1].x+r.items[r.items.length-1].w;
   lines.push(`M${x0} ${y}H${x1}`);r.items.forEach(o=>dots.push({x:o.x+o.w/2,y,row:lines.length-1}))})}
 else{const x=Math.max(10,rows[0].items[0].x-18);rows.forEach(r=>{dots.push({x,y:r.top+22,row:0})});lines.push(`M${x} ${rows[0].top+22}V${rows[rows.length-1].top+22}`)}
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','tube');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
 svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 svg.innerHTML=lines.map(d=>`<path class="tb-line" pathLength="1" d="${d}"/>`).join('')+dots.map(s=>`<circle class="tb-st" cx="${s.x.toFixed(1)}" cy="${s.y}" r="5"/>`).join('');
 hs.appendChild(svg);
 T={paths:[...svg.querySelectorAll('.tb-line')],cs:[...svg.querySelectorAll('.tb-st')],dots,n:lines.length,y0:rows[0].top-60,y1:rows[rows.length-1].top+rows[rows.length-1].h*.4,x:dots.map(d=>d.x)};
 T.xmin=Math.min(...T.x);T.xmax=Math.max(...T.x);tubeUpdate();return true}
function tubeUpdate(){if(!T)return;
 const top=hs.getBoundingClientRect().top+scrollY,p=RM?1:clamp((scrollY+innerHeight*.72-top-T.y0)/Math.max(200,T.y1-T.y0),0,1);
 T.paths.forEach((pa,i)=>{const q=clamp(p*T.n-i,0,1);pa.style.strokeDashoffset=(1-q).toFixed(4)});
 T.cs.forEach((c,i)=>{const d=T.dots[i],q=clamp(p*T.n-d.row,0,1),f=T.n>1&&T.xmax>T.xmin?(d.x-T.xmin)/(T.xmax-T.xmin):1;c.classList.toggle('on',q>=f-.001&&q>0)})}

/* ---------- Vision: bunga raya blooms ---------- */
const vs=$('#vision');let bl=null;
if(vs){const petal='M0 0C-24-30-28-80 0-100C28-80 24-30 0 0Z',s=document.createElementNS(NS,'svg');s.setAttribute('class','bloom');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');s.setAttribute('viewBox','-130 -130 260 260');
 s.innerHTML='<g class="bl-r">'+[0,1,2,3,4].map(i=>`<g transform="rotate(${i*72})"><path class="bl-p" d="${petal}"/><path class="bl-v" d="M0-8V-70"/></g>`).join('')+'<path class="bl-s" d="M0 0Q14-40 30-66M30-66m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M22-52m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0M14-40m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/></g>';
 vs.appendChild(s);bl=s}
function bloom(){if(!bl)return;const r=vs.getBoundingClientRect(),p=RM?1:clamp((innerHeight*.85-r.top)/(r.height*.55),0,1);
 [...bl.querySelectorAll('.bl-r>g')].forEach((g,i)=>{const sc=clamp(p*1.7-i*.14,0,1);g.style.setProperty('--s',(.12+.88*sc).toFixed(3));g.style.opacity=(.15+.85*sc).toFixed(2)});
 $('.bl-r',bl).style.transform=`rotate(${(p*36+mx*7).toFixed(1)}deg)`}

/* ---------- scroll driver ---------- */
let tk=false;const frame=()=>{tk=false;tubeUpdate();bloom()};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(frame)}},{passive:true});
let n=0;const boot=setInterval(()=>{if(tube()||++n>25)clearInterval(boot)},300);
const rebuild=()=>{if(hs&&$('.cal',hs)){tube()}};
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(rebuild,200)});addEventListener('load',()=>setTimeout(rebuild,400));
if(window.ResizeObserver&&hs){let lw=0,lh=0;new ResizeObserver(()=>{if(hs.offsetWidth!==lw||hs.offsetHeight!==lh){lw=hs.offsetWidth;lh=hs.offsetHeight;clearTimeout(rt);rt=setTimeout(rebuild,200)}}).observe(hs)}
bloom();
})();

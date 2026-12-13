/* Journey transitions: train doors, teh tarik pull, stamp flight, songket weaving. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),raf2=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const jump=el=>{root.style.scrollBehavior='auto';el.scrollIntoView();root.style.scrollBehavior=''};
const replay=(el,c)=>{if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
const ORDER=[['about','About'],['history','History'],['vision','Vision & Mission'],['voices','Testimonials'],['committee','Committee'],['festival','Flagship Event'],['involved','Get involved']];
let cur='about';
if(window.Game){const gs=Game.section;Game.section=id=>{cur=id;gs(id)}}

/* 1. TRAIN DOORS: "Next stop" closes the doors, jumps while they are shut, and opens on the new station */
const doors=document.createElement('div');doors.id='doors';doors.setAttribute('aria-hidden','true');
doors.innerHTML='<i class="dl"></i><i class="dr"></i><p class="dsign"><small>Mind the gap</small><span>Next stop</span><b></b></p>';
document.body.appendChild(doors);
let busy=false;
async function ride(id,label){if(busy)return;busy=true;doors.classList.add('act');$('b',doors).textContent=label;void doors.offsetWidth;doors.classList.add('shut');
 window.Journey&&Journey.door&&Journey.door();
 await wait(430);jump(document.getElementById(id));await wait(520);
 doors.classList.remove('shut');await wait(480);doors.classList.remove('act');busy=false}
if(!RM)document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('#next')))return;e.stopImmediatePropagation();e.preventDefault();
 const i=ORDER.findIndex(o=>o[0]===cur),n=ORDER[i+1]||ORDER[0];ride(n[0],n[1])},true);

/* 2. STAMP FLIGHT: "Go to ..." in the passport sends the stamp flying to the station sign */
async function fly(btn){const id=btn.dataset.go,pg=btn.closest('.vp'),st=pg&&$('.stamp',pg),dlg=$('#pp'),tgt=document.getElementById(id);if(!st||!tgt)return;
 const r=st.getBoundingClientRect(),gh=document.createElement('div');gh.className='flystamp';gh.setAttribute('aria-hidden','true');gh.innerHTML=st.innerHTML;
 gh.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;opacity:0`;document.body.appendChild(gh);
 dlg.classList.add('closing');await wait(200);dlg.classList.remove('closing');dlg.close();gh.style.opacity='1';
 jump(tgt);await raf2();
 const dot=$('.stn .rd',tgt)||$('.stn',tgt),d=dot.getBoundingClientRect(),dx=d.left+d.width/2-(r.left+r.width/2),dy=d.top+d.height/2-(r.top+r.height/2);
 const a=gh.animate([{transform:'translate(0,0) rotate(-10deg) scale(1)',offset:0},{transform:`translate(${dx*.5}px,${dy*.5-110}px) rotate(180deg) scale(.7)`,offset:.55},{transform:`translate(${dx}px,${dy}px) rotate(350deg) scale(.2)`,offset:.92},{transform:`translate(${dx}px,${dy}px) rotate(350deg) scale(.28)`,offset:1}],{duration:850,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'});
 await a.finished.catch(()=>{});gh.remove();
 const ring=document.createElement('i');ring.className='landring';ring.style.cssText=`left:${d.left+d.width/2}px;top:${d.top+d.height/2}px`;document.body.appendChild(ring);setTimeout(()=>ring.remove(),800);
 replay($('.stn',tgt),'arrive');replay($('#ppb'),'hop');window.Journey&&Journey.rip&&Journey.rip()}
if(!RM)document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-go]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();fly(b)},true);

/* 3. TEH TARIK PULL: drag the cord down; the tea is pulled between two glasses; let go past the mark and the lights ripple on */
const dusk=$('.dusk'),pl=$('#pull');
if(dusk&&pl){
 const tea=document.createElement('div');tea.className='tea';tea.setAttribute('aria-hidden','true');
 tea.innerHTML=`<svg viewBox="0 0 240 230" width="240" height="230" overflow="visible"><g id="tg1"><path class="gl" d="M-22 0h44l-7 52h-30z"/><path class="tf" d="M-19 18h38l-5 34h-28z"/></g><g transform="translate(176 172)"><path class="gl" d="M-24 0h48l-8 50h-32z"/><path class="tf" d="M-21 22h42l-6 28h-30z"/><g id="fr"></g></g><path id="ts" class="ts" d="M0 0"/><path id="th" class="th" d="M0 0"/></svg>`;
 dusk.appendChild(tea);
 const ts=$('#ts',tea),th=$('#th',tea),tg=$('#tg1',tea),fr=$('#fr',tea),cord=$('path',pl),dots=pl.querySelectorAll('circle'),svg=$('svg',pl);
 svg.style.overflow='visible';
 let d=0,v=0,drag=false,y0=0,swallow=false,t0=performance.now(),run=0;
 const bulbs=()=>document.querySelectorAll('.pmart svg>circle.fg');
 function paint(now){const ph=(now-t0)/1000;
  cord.setAttribute('d',`M17 0v${78+d}`);dots[0].setAttribute('cy',90+d);dots[1].setAttribute('cy',90+d);
  const lift=d*.62,ang=-Math.min(38,d*.34),ux=64,uy=104-lift;
  tg.setAttribute('transform',`translate(${ux} ${uy}) rotate(${ang})`);
  const a=ang*Math.PI/180,sx=ux+22*Math.cos(a)-0*Math.sin(a),sy=uy+22*Math.sin(a),ex=176+Math.sin(ph*9)*(1+d*.02),ey=172;
  if(d>5){const wob=Math.sin(ph*11)*(2+d*.05),sw=Math.max(2.2,6-d*.03);
   const p=`M${sx} ${sy}C${sx+34} ${sy+6} ${ex-8+wob} ${ey-70-d*.28} ${ex} ${ey}`;ts.setAttribute('d',p);th.setAttribute('d',p);ts.style.strokeWidth=sw;th.style.strokeWidth=Math.max(.8,sw*.3)}
  else{ts.setAttribute('d','M0 0');th.setAttribute('d','M0 0')}
  const k=Math.round(clamp(d/110,0,1)*7);if(fr.dataset.k!=k){fr.dataset.k=k;fr.innerHTML=Array.from({length:k},(_,i)=>`<circle class="fb" cx="${-14+i*4.6}" cy="${20-(i%3)*3}" r="${5+(i%2)*2}"/>`).join('')}}
 function tick(now){if(!drag){v+=-d*.2;v*=.76;d+=v;if(Math.abs(d)<.3&&Math.abs(v)<.3){d=0;v=0;paint(now);run=0;return}}
  paint(now);run=requestAnimationFrame(tick)}
 const go=()=>{if(!run)run=requestAnimationFrame(tick)};
 const ripple=()=>{document.body.classList.add('wave');bulbs().forEach((c,i)=>c.style.setProperty('--d',i*85+'ms'));setTimeout(()=>document.body.classList.remove('wave'),2200)};
 pl.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag=true;y0=e.clientY;pl.setPointerCapture(e.pointerId);go()});
 pl.addEventListener('pointermove',e=>{if(!drag)return;const raw=Math.max(0,e.clientY-y0);d=raw<90?raw:90+(raw-90)*.3;if(navigator.vibrate&&d>60&&!pl.dataset.h){pl.dataset.h=1;navigator.vibrate(8)}});
 const end=e=>{if(!drag)return;drag=false;delete pl.dataset.h;try{pl.releasePointerCapture(e.pointerId)}catch(_){}
  if(d>6){swallow=true;setTimeout(()=>swallow=false,400)}
  if(d>=60){const willBeOn=pl.getAttribute('aria-checked')!=='true';window.Journey&&Journey.pak&&Journey.pak();pl.onclick&&pl.onclick();if(willBeOn)ripple()}
  v=0;go()};
 pl.addEventListener('pointerup',end);pl.addEventListener('pointercancel',end);
 /* a plain click or keyboard press: the same toss, automated */
 document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('#pull')))return;if(swallow){e.stopImmediatePropagation();e.preventDefault();swallow=false;return}
  const willBeOn=pl.getAttribute('aria-checked')!=='true';if(willBeOn)ripple();if(!RM){d=96;v=0;go()}},true);
 paint(performance.now());
}

/* 4. SONGKET WEAVING: the gold band is woven stitch by stitch as it scrolls into view */
const weaves=[...document.querySelectorAll('.songket')];
weaves.forEach(w=>w.classList.add('wv'));
let wt=false;
function weave(){wt=false;weaves.forEach(el=>{const r=el.getBoundingClientRect(),p=RM?1:clamp((innerHeight*.96-r.top)/(innerHeight*.42),0,1),w=el.clientWidth||600;
 el.style.setProperty('--wv',(Math.floor(p*(w+18)/18)*18)+'px')})}
addEventListener('scroll',()=>{if(!wt){wt=true;requestAnimationFrame(weave)}},{passive:true});addEventListener('resize',weave);weave();setTimeout(weave,900);

/* 5. PHONES: the two floating buttons tuck away while you scroll down and come back when you scroll up or stop */
{const mq=matchMedia('(max-width:700px)'),h=document.documentElement;let ly=scrollY,idle=0;
 addEventListener('scroll',()=>{if(!mq.matches){h.classList.remove('fab-hide');return}const y=scrollY,d=y-ly;ly=y;
  if(d>6&&y>200)h.classList.add('fab-hide');else if(d<-6)h.classList.remove('fab-hide');
  clearTimeout(idle);idle=setTimeout(()=>h.classList.remove('fab-hide'),900)},{passive:true})}
})();

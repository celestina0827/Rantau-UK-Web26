/* Pasar Malam line-art scenes, teh tarik pull, festival grounds map.
   Built as inline SVG strings; animation only runs while a figure is in view. */
window.mountScenes=(f)=>{
const $=(s,r=document)=>r.querySelector(s);
const person=(x,o={})=>{const y=95,w=o.dress?26:20;return `<g class="pp${o.r?' r':''}" style="transform-origin:${x}px 228px"><circle cx="${x}" cy="${y}" r="15"/>${o.hood?`<path class="g" d="M${x-21} ${y+9}a21 26 0 0 1 42 0v9q-21 11-42 0z"/>`:''}<circle class="f" cx="${x-5}" cy="${y-1}" r="1.600"/><circle class="f" cx="${x+5}" cy="${y-1}" r="1.600"/><path d="M${x-5} ${y+6}q5 4 10 0"/><path d="M${x-18} ${y+27}Q${x} ${y+17} ${x+18} ${y+27}L${x+w} ${y+98}H${x-w}Z"/><path d="M${x-7} ${y+98}v32M${x+7} ${y+98}v32"/>${o.arm||''}${o.extra||''}</g>`};
/* Riverside Fields: a small illustrated plan, linked to the programme by a time scrubber */
const PIC=[ /* pictograms, drawn around each zone centre: 0 Jalan Makan, 1 Pentas Utama, 2 Kampung Kids, 3 Rantau Talks, 4 Pasar Malam */
 [-1,0,1].map(k=>`<g transform="translate(${k*28} 2)"><path d="M-9 10V-3M9 10V-3"/><path class="g" d="M-12-3h24l-3-9h-18z"/></g>`).join(''),
 '<path d="M-62 14h124M-50 14V-10h100V14M-24-10v24M24-10v24"/><path class="g" d="M-50-10q50-26 100 0"/>',
 '<path class="g" d="M0-22l11 16-11 18-11-18zM0-22v34M-11-6h22"/><circle cx="-38" cy="0" r="9"/><path d="M-38 9v10M-47 19h18"/>',
 '<path d="M-28-14h56v28H-4l-12 12V14h-12z"/><path class="g" d="M-16-4h32M-16 4h20"/>',
 '<path class="g" d="M-46-20q46 14 92 0"/>'+[-1,0,1].map(k=>`<g transform="translate(${k*32} 4)"><path d="M-13 10l13-22 13 22zM-13 10h26"/></g>`).join('')];
const ZN=[['Jalan Makan',78,142],['Pentas Utama',210,50],['Kampung Kids',78,238],['Rantau Talks',342,238],['Pasar Malam',342,142]];
const zone=([n,cx,cy],i)=>{const w=i===1?84:62;return `<g class="zone" tabindex="0" role="group" aria-label="${n}" data-i="${i}" transform="translate(${cx} ${cy})"><rect class="zr" x="${-w}" y="-38" width="${w*2}" height="84" rx="14"/>${PIC[i]}<text y="34" text-anchor="middle">${n}</text></g>`};
const svg=`<svg viewBox="0 0 420 332" role="img" aria-label="Small illustrated plan of Riverside Fields with five zones: Jalan Makan, Pentas Utama, Kampung Kids, Rantau Talks and Pasar Malam"><rect class="fr" x="1" y="1" width="418" height="330" rx="18"/>
<path class="rv" d="M0 312q52-14 105 0t105 0t105 0t105 0V331H0z"/><path class="rl" d="M0 312q52-14 105 0t105 0t105 0t105 0"/>
<path class="wk" d="M210 174V94M194 182L140 150M226 182L280 150M194 198L140 232M226 198L280 232"/><circle class="pl" cx="210" cy="190" r="16"/><circle class="fg2" cx="210" cy="190" r="4"/>
${ZN.map(zone).join('')}</svg>`;
const prog=f.programme,toMin=t=>{const m=t.match(/(\d{1,2}):(\d{2})/);return +m[1]*60+ +m[2]};
const hm=f.hours.match(/(\d{2}):(\d{2})\D+(\d{2}):(\d{2})/),mn=+hm[1]*60+ +hm[2],mx=+hm[3]*60+ +hm[4];
const zoneOf=t=>/Jalan Makan|cooking/i.test(t)?0:/Rantau Talks/i.test(t)?3:/Kampung Kids/i.test(t)?2:/Pasar Malam|lantern/i.test(t)?4:/ceremony|sape|concert|orchestra|dance/i.test(t)?1:-1;
const fmt=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
$('#map').innerHTML=`<div class="printer mapcard"><h3 class="sub" id="f-map">Riverside Fields</h3><p>Illustrative map. Riverside Fields is a fictional venue.</p>
 <fieldset class="chips"><legend class="sr">Festival day</legend>${prog.map((p,i)=>`<label class="chip"><input type="radio" name="fd" value="${i}"${i?'':' checked'}><span>${p.day}</span></label>`).join('')}</fieldset>
 <div class="pm-row"><label><span class="tlh">Time <output id="tmo">${fmt(mn)}</output></span><input type="range" id="mapt" min="${mn}" max="${mx}" step="30" value="${mn}"></label></div>
 <p id="nowline" role="status"></p>
 <div class="mapbox"><figure class="mapf">${svg}</figure></div>
 <div class="zinfo" id="zinfo" role="status" aria-live="polite"><b>Select a zone</b></div></div>`;
const zi=$('#zinfo'),H=f.highlights,mp=$('#map');let day=0,mins=mn;
const showZ=z=>{const h=H[+z.dataset.i];if(!h)return;mp.querySelectorAll('.zone.sel').forEach(n=>n.classList.remove('sel'));z.classList.add('sel');zi.innerHTML=`<b>${h.title}</b> ${h.body}`};
function render(){const items=prog[day].items,idx=items.reduce((a,it,i)=>toMin(it.time)<=mins?i:a,-1),it=items[idx];
 $('#mapt').value=mins;$('#tmo').textContent=fmt(mins);mp.querySelectorAll('[name=fd]').forEach(r=>r.checked=+r.value===day);
 mp.querySelectorAll('.zone.now').forEach(n=>n.classList.remove('now'));
 const zz=it?zoneOf(it.title):-1;if(zz>=0)mp.querySelector(`.zone[data-i="${zz}"]`).classList.add('now');
 $('#nowline').textContent=it?`${it.time} · ${it.title}`:'';
 document.querySelectorAll('.day').forEach((b,di)=>b.querySelectorAll('li').forEach((li,k)=>li.classList.toggle('now',di===day&&k===idx)))}
['click','focusin','pointerover'].forEach(ev=>mp.addEventListener(ev,e=>{const z=e.target.closest&&e.target.closest('.zone');if(z)showZ(z)}));
mp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const z=e.target.closest&&e.target.closest('.zone');if(z){e.preventDefault();showZ(z)}}});
mp.addEventListener('change',e=>{if(e.target.name==='fd'){day=+e.target.value;render()}});
mp.addEventListener('input',e=>{if(e.target.id==='mapt'){mins=+e.target.value;render()}});
/* tap a session in the programme to see where it happens */
document.addEventListener('click',e=>{const li=e.target.closest&&e.target.closest('.day li');if(!li||e.target.closest('.fav,.tt'))return;const b=li.closest('.day');day=[...b.parentNode.children].indexOf(b);mins=toMin(prog[day].items[[...li.parentNode.children].indexOf(li)].time);render()});
/* on the festival days themselves, follow the real London time */
const lpNow=()=>new Intl.DateTimeFormat('en-GB',{timeZone:f.dates.timezone,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date()).reduce((o,p)=>(o[p.type]=p.value,o),{});
const follow=()=>{const p=lpNow(),iso=`${p.year}-${p.month}-${p.day}`,m=+p.hour*60+ +p.minute,di=iso===f.dates.start?0:iso===f.dates.end?1:-1;if(di>=0&&m>=mn&&m<=mx){day=di;mins=Math.floor(m/30)*30;render();return true}return false};
render();if(follow())setInterval(follow,60000);
try{
/* One wide Pasar Malam background: Malay, Chinese and Indian Malaysians shopping together */
const at=(X,k,o)=>`<g transform="translate(${X} 410) scale(${k}) translate(-100 -228)">${person(100,o)}</g>`;
const stall=(x,goods)=>`<g transform="translate(${x} 0)"><path class="g" d="M0 262h170l-18-40H18z"/><path class="g" d="M0 262${'a12.15 11 0 0 0 24.3 0'.repeat(7)}"/><path d="M8 272v138M162 272v138M0 336h170v12H0z"/><path d="M85 262v14"/><circle class="g" cx="85" cy="288" r="11"/>${goods}</g>`;
const qb=(a,b,c,t)=>(1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c;
let bulbs='';for(let i=0;i<=16;i++){const u=(i%8)/8,sg=i<8?[[0,40],[300,110],[600,50]]:[[600,50],[900,110],[1200,40]];bulbs+=`<circle class="fg" cx="${qb(sg[0][0],sg[1][0],sg[2][0],u).toFixed(0)}" cy="${qb(sg[0][1],sg[1][1],sg[2][1],u).toFixed(0)}" r="5"/>`}
const pm=`<path class="g" d="M0 40Q300 110 600 50Q900 110 1200 40"/>${bulbs}<path class="g moon" d="M1100 40a28 28 0 1 0 14 48 21 21 0 0 1-14-48z"/><path class="gr" d="M0 410h1200"/>
${stall(20,'<path d="M30 336v-24h110v24"/><path class="g" d="M45 312l20-26M75 312l20-26M105 312l20-26"/><path class="g smk" d="M55 280q-6-10 0-20t0-20M95 280q-6-10 0-20t0-20"/>')}
${stall(420,'<path d="M26 336a16 12 0 0 1 32 0M66 336a16 12 0 0 1 32 0M106 336a16 12 0 0 1 32 0"/><path class="g" d="M34 322h16M74 322h16M114 322h16"/>')}
${stall(820,'<path d="M40 336v-34h30v34M100 336v-34h30v34"/><path class="g" d="M44 312h22M104 312h22M52 302l14-14M112 302l14-14"/>')}
${at(250,.9,{hood:1,dress:1,arm:'<path d="M118 122L134 148"/><path class="g" d="M124 148q10 14 20 0M122 148h24"/>'})}
${at(345,.9,{dress:1,extra:'<circle class="g" cx="100" cy="75" r="6"/><path class="g" d="M86 91a14 14 0 0 1 28 0M94 115v9h12v-9"/>',arm:'<path d="M118 122L136 144"/><path class="g" d="M130 144h16v20h-16z"/>'})}
${at(650,.9,{dress:1,extra:'<circle class="fg" cx="100" cy="88" r="2"/><circle class="g" cx="113" cy="84" r="3.5"/><circle class="g" cx="118" cy="90" r="3"/><path class="g" d="M82 122L114 190M118 122q10 32-4 70"/>',arm:'<path d="M118 122L130 134"/><path class="g" d="M124 120h12l-2 18h-8z"/>'})}
${at(745,.9,{extra:'<path class="g" d="M89 83h22v-9H89z"/>',arm:'<path d="M118 122L130 150"/><path class="g" d="M122 150h16v18h-16z"/>'})}
${at(1045,.7,{extra:'<path class="g" d="M92 82q8-8 16 0"/>',arm:'<path d="M118 122L134 98M134 98v-14"/><circle class="g" cx="134" cy="72" r="11"/><path class="g" d="M134 61v-6M134 83v6"/>'})}
${at(1140,.9,{extra:'<path d="M93 98q7-3 14 0"/>',arm:'<path d="M118 122L128 132"/><path class="g" d="M122 118h12l-2 18h-8z"/>'})}`;
$('#festival').insertAdjacentHTML('afterbegin',`<div class="pmart" aria-hidden="true"><svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice">${pm}</svg></div>`);
}catch(e){}
/* animate only while visible */
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.2});
document.querySelectorAll('.mapf').forEach(n=>io.observe(n));
};

(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let DATA;const C=['#B4182D','#0B1033','#0a6e50','#5b3a9a','#0066a6','#a24d00','#7a1f5c'];
const SECS=[['about','About'],['history','History'],['vision','Vision & Mission'],['committee','Committee'],['festival','Flagship Event']];

/* Cultural tooltips: English glosses written for this demo */
const W={'gotong-royong':'Neighbours pitching in together, unpaid','muhibbah':'Harmony and goodwill between communities','hormat':'Respect, shown in how we speak and act','kampung':'Village; by extension, home and community','merantau':'To leave home to make your way in the world','anak rantau':'A child of the rantau: someone living away from home','nasi lemak':'Rice cooked in coconut milk, with sambal, egg and anchovies','wau':'A traditional Malaysian moon kite','kompang':'A hand drum played at celebrations','silat':'Malay martial art, often performed as a show','dikir barat':'Call-and-response group singing from Kelantan','pasar malam':'Night market','sape':'A plucked lute from Sarawak and Sabah','kuih':'Bite-sized sweet or savoury snacks','iftars':'Meals that break the Ramadan fast','hari raya':'The festival that ends Ramadan','congkak':'A traditional pit-and-marbles board game','batik':'Fabric decorated with wax-resist patterns','cendol':'Iced dessert of green jelly, coconut milk and palm sugar','laksa':'Spicy noodle soup','nasi kandar':'Rice served with a choice of curries','satay':'Grilled skewers served with peanut sauce','mamak':'Indian-Muslim Malaysian eatery','bahasa':'Language (here, Bahasa Malaysia)','masak-masak':'Playful cooking, cooking for fun','balik kampung':'Going back home to the village'};
const ICO='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7"/></svg>';
const re=new RegExp('(?<![\\w-])('+Object.keys(W).sort((a,b)=>b.length-a.length).join('|')+')(?![\\w-])','gi');
const t=s=>s.replace(re,m=>`<span class="tt" tabindex="0">${m}<span class="tip" role="tooltip"><span>${W[m.toLowerCase()]}</span><button type="button" data-say="${m}" aria-label="Hear how to say ${m}">${ICO}</button></span></span>`);
let sx;
const drum=()=>{sx=sx||new(window.AudioContext||window.webkitAudioContext)();sx.resume();[0,.28,.42,.7].forEach((d,i)=>{const t=sx.currentTime+d,o=sx.createOscillator(),g=sx.createGain(),k=i%2?0:1;o.frequency.setValueAtTime(k?210:340,t);o.frequency.exponentialRampToValueAtTime(k?85:260,t+.1);g.gain.setValueAtTime(k?.5:.25,t);g.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(g).connect(sx.destination);o.start(t);o.stop(t+.35)})};
const voice=()=>{const v=window.speechSynthesis?speechSynthesis.getVoices():[];return v.find(x=>/^ms/i.test(x.lang))||v.find(x=>/^id/i.test(x.lang))||null};
if(window.speechSynthesis)speechSynthesis.getVoices();
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;const w=b.dataset.say;
 if(/^kompang$/i.test(w))drum();
 if(!window.speechSynthesis){window.Journey&&Journey.say&&Journey.say('Audio is not available on this device');return}
 const u=new SpeechSynthesisUtterance(w),v=voice();if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';u.rate=.8;u.volume=1;speechSynthesis.cancel();speechSynthesis.speak(u)});

const net=()=>{const P=[[100,34],[140,50],[156,82],[140,114],[100,128],[60,114],[44,82],[60,50]];return `<path class="g" d="${P.map(p=>`M100 82L${p}`).join('')}"/><circle class="g" cx="100" cy="82" r="14"/>${P.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8"/>`).join('')}`};
const ART={1998:'<rect x="128" y="18" width="52" height="60" rx="3"/><path d="M154 18v60M128 48h52"/><path class="g" d="M146 32a8 8 0 1 0 6 12 6 6 0 0 1-6-12z"/><path d="M100 0v20"/><path class="g" d="M88 20h24l-6 12H94z"/><path d="M24 112h152M44 112v38M156 112v38"/><path class="g" d="M70 92h14l-2 20H72zM106 92h14l-2 20h-10zM77 86q-4-6 0-12M113 86q-4-6 0-12"/>',
2001:'<path d="M8 76L100 22l92 54"/><path d="M8 76h184"/><path d="M50 20v30M100 8v26M150 20v34"/><path class="g" d="M50 50l9 13-9 15-9-15zM100 34l9 13-9 15-9-15zM150 54l9 13-9 15-9-15z"/><path class="g" d="M8 96q92 34 184 0"/><circle cx="30" cy="140" r="7"/><circle cx="70" cy="144" r="7"/><circle cx="116" cy="140" r="7"/><circle cx="160" cy="144" r="7"/><path d="M0 154h200"/>',
2006:'<path d="M104 14l12 8-2 12 12 10-6 12 10 10-12 12-2 14-16 8-10-12 6-10-12-8 8-14-6-12 10-8z"/><path class="g" d="M112 126L104 98L98 70M104 98L92 106M98 70L108 52L100 34"/><g class="g"><circle cx="112" cy="126" r="4"/><circle cx="104" cy="98" r="4"/><circle cx="98" cy="70" r="4"/><circle cx="108" cy="52" r="4"/><circle cx="100" cy="34" r="4"/><circle cx="92" cy="106" r="4"/></g><path d="M20 120q10-8 20 0t20 0M150 60q10-8 20 0t20 0"/>',
2012:'<path d="M24 112h152M36 112v40M164 112v40"/><path class="g" d="M100 84s-20-11-20-26a11 11 0 0 1 20-5 11 11 0 0 1 20 5c0 15-20 26-20 26z"/><path d="M130 96h28v16h-28zM134 90q10-8 20 0"/><path d="M40 98h40"/>',
2017:'<path d="M0 132h200M40 132V46q0-8 10-8h10"/><circle class="g" cx="64" cy="42" r="9"/><path d="M110 62h82v70h-82zM120 74h22v22h-22zM152 74h22v22h-22z"/><circle cx="82" cy="104" r="6"/><path d="M82 110v22M74 118h16"/><path class="g" d="M96 118h14v14H96z"/><path d="M20 20v8M16 24h8M168 22v8M164 26h8M140 36v8M136 40h8M10 70v8M6 74h8"/>',
2020:'<path d="M20 44l22-20 22 20M26 44v24h32V44"/><path d="M50 40h100v62H50zM36 108h128l-8 10H44z"/><path d="M58 48h38v22H58zM104 48h38v22h-38zM58 74h38v22H58zM104 74h38v22h-38z"/><g class="g"><circle cx="77" cy="56" r="5"/><circle cx="123" cy="56" r="5"/><circle cx="77" cy="82" r="5"/><circle cx="123" cy="82" r="5"/></g>',
2023:'<path d="M0 30q50 30 100 0t100 0"/><g fill="#F5C400" stroke="none"><circle cx="25" cy="38" r="3"/><circle cx="75" cy="36" r="3"/><circle cx="125" cy="38" r="3"/><circle cx="175" cy="36" r="3"/></g><path class="g" d="M150 56l8 12-8 14-8-14z"/><path d="M0 142q50-20 100 0t100-8"/><path d="M20 120l15-26 15 26zM64 120l15-26 15 26zM108 120l15-26 15 26z"/><path d="M20 120h30M64 120h30M108 120h30"/>',
2026:net()};
const ICONS=['<path d="M4 12h16a8 8 0 0 1-16 0zM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>','<path d="M3 20h18M5 20v-9a7 7 0 0 1 14 0v9M9 20v-6M15 20v-6"/>','<path d="M12 2l6 8-6 9-6-9zM12 2v17M6 10h12M12 19c-2 1.5 2 2 0 4"/>','<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/>','<path d="M3 11l9-7 9 7zM5 11v9h14v-9M12 11v9"/>'];window.ZICONS=ICONS;
const ico=i=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[i]}</svg>`;
/* UK Tube diagram: a schematic outline (illustration, not a real map) with the seven chapters as stations on one line */
const UKLL=[[-5.0,58.6],[-3.4,58.67],[-3.05,58.62],[-3.1,58.4],[-4.0,57.85],[-3.9,57.65],[-2.6,57.7],[-1.8,57.55],[-2.05,57.15],[-2.45,56.7],[-2.85,56.45],[-2.6,56.3],[-3.0,56.05],[-2.4,56.0],[-2.0,55.75],[-1.45,55.0],[-0.6,54.5],[-0.1,54.1],[0.1,53.6],[0.35,53.1],[0.2,52.85],[0.45,52.9],[1.7,52.75],[1.75,52.45],[1.25,51.95],[0.9,51.55],[1.4,51.38],[1.35,51.1],[0.95,50.9],[0.25,50.75],[-1.1,50.8],[-2.0,50.62],[-2.45,50.55],[-3.65,50.2],[-4.6,50.35],[-5.2,49.96],[-5.7,50.05],[-5.4,50.22],[-4.55,51.0],[-4.1,51.2],[-3.0,51.2],[-2.7,51.58],[-3.2,51.45],[-4.0,51.6],[-5.1,51.7],[-5.3,51.9],[-4.2,52.15],[-4.1,52.55],[-4.75,52.8],[-4.3,53.1],[-4.6,53.4],[-3.4,53.35],[-3.1,53.3],[-3.0,53.4],[-2.9,54.0],[-3.5,54.4],[-3.3,54.9],[-4.35,54.85],[-4.85,54.63],[-5.0,54.95],[-4.65,55.45],[-4.9,55.8],[-5.8,55.3],[-5.5,56.3],[-6.2,56.73],[-5.8,57.0],[-5.6,57.4],[-5.2,57.9]],NILL=[[-5.9,54.6],[-5.8,54.85],[-6.5,55.2],[-7.3,55.0],[-7.7,54.4],[-6.3,54.1],[-5.5,54.4]];
const UKP=UKLL.map(([lo,la])=>[+(160+(lo+3)*23.5).toFixed(1),+(372-(la-50)*40).toFixed(1)]),UKNI=NILL.map(([lo,la])=>[+(160+(lo+3)*23.5).toFixed(1),+(372-(la-50)*40).toFixed(1)]);
const ukPath=pts=>{const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let d='M'+m(pts[pts.length-1],pts[0]).join(' ');pts.forEach((p,i)=>{const q=m(p,pts[(i+1)%pts.length]);d+=`Q${p.join(' ')} ${q.join(' ')}`});return d+'Z'};
const UKR='M146 132V160L197 211L176 232V246L193 263V280L228 315H192L165 342H148V284';
const UKS=[[228,315,'r'],[193,263,'r'],[176,232,'l'],[197,211,'r'],[146,132,'r'],[148,284,'l'],[148,342,'l']]; /* same order as the chapters in content.json */
const ukHTML=names=>`<div class="ukmap"><div class="ukwrap"><svg viewBox="34 0 312 400" aria-hidden="true"><path class="uko" d="${ukPath(UKP)}"/><path class="uko" d="${ukPath(UKNI)}"/><path class="ukl0" d="${UKR}"/><path class="ukl" d="${UKR}"/><path class="ukg" d="${UKR}"/>${UKS.map((s,i)=>`<g class="us" id="us${i}"><circle cx="${s[0]}" cy="${s[1]}" r="9"/><circle class="uc" cx="${s[0]}" cy="${s[1]}" r="3.5"/></g>`).join('')}</svg>${UKS.map((s,i)=>`<button type="button" class="ub ${s[2]}" data-i="${i}" aria-pressed="false" style="left:${((s[0]-34)/3.12).toFixed(2)}%;top:${(s[1]/4).toFixed(2)}%"><span>${names[i]}</span></button>`).join('')}</div><div class="cpanel" id="cpanel" aria-live="polite"></div></div>`;
const UKD=[];
const ukInit=()=>{const p=document.querySelector('.ukg');if(!p)return;const L=p.getTotalLength();UKS.forEach(s=>{let best=0,bd=1e9;for(let l=0;l<=L;l+=2){const q=p.getPointAtLength(l),d=(q.x-s[0])**2+(q.y-s[1])**2;if(d<bd){bd=d;best=l}}UKD.push(best)});p.style.strokeDasharray=L;p.style.strokeDashoffset=L};
const ROOF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12l10-8 10 8M5 10v10h14V10M10 20v-6h4v6"/></svg>',PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.500-7 12-7 12z"/><circle cx="12" cy="9" r="2.500"/></svg>';
const ini=n=>n.split(' ').filter(w=>/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join('');
const IC={Connect:'<circle cx="7" cy="12" r="4"/><circle cx="17" cy="12" r="4"/>',Support:'<path d="M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>',Celebrate:'<path d="M12 3l6 8-6 6-6-6z"/><path d="M12 17c0 2 2 2 1 5"/>','Give back':'<path d="M12 21V6M6 12l6-6 6 6"/>'};
const icon=n=>`<svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;

/* render in slices so the browser can paint (and stay responsive) between the heavy parts */
const Y=()=>new Promise(r=>setTimeout(r,0));
fetch('content.json').then(r=>r.json()).then(async d=>{
  const a=d.about,h=d.history,v=d.vision_mission,c=d.committee,f=d.flagship_event,ct=d.contact;DATA=d;const MOT=d.brand_suggestions.motifs.slice(0,4).map(s=>s.replace(/ \(.*\)/,'').replace(' geometry','').replace(' house','').replace(' and ',' & ').replace(/^./,c=>c.toUpperCase()));
  const BASES=['London','Birmingham','Manchester','Leeds','Glasgow','Cardiff','Bristol'];
  $('#meaning').innerHTML=t(a.name_meaning)+' '+a.summary;
  $('#about-body').innerHTML=`<p>${a.description}</p><p class="based">${PIN}${a.based_in}</p>
   <ul class="facts">${a.key_facts.map(k=>`<li><b>${k.value}</b><span>${k.label}</span></li>`).join('')}</ul>
   <h3 aria-level="2">${a.key_facts[2].value} ${a.key_facts[2].label}</h3>${ukHTML(a.chapters)}`;
  const idCard=(m,i,full)=>`<article class="idc${full?'':' mini'}"><span class="lan" aria-hidden="true"></span><div class="jg" aria-hidden="true"></div><div class="idb"><span class="av" aria-hidden="true" style="--c:${C[i]}">${ini(m.name)}</span><div><h4 aria-level="3">${m.name}</h4><p class="role">${m.role}</p></div></div><div class="rt"><span class="rh">${ROOF}${m.hometown}</span><i class="dots"><b></b></i><span class="rh">${PIN}${m.uk_base}</span></div>${full?`<p>${t(m.bio)}</p><blockquote>${t(m.quote)}</blockquote>`:''}</article>`;
  ukInit();
  window.showCh=i=>{const ug=document.querySelector('.ukg');if(ug&&UKD.length)ug.style.strokeDashoffset=ug.getTotalLength()-UKD[i];const ms=c.members.filter(m=>m.uk_base===BASES[i]);$$('.ub').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i));$$('.us').forEach((g,k)=>g.classList.toggle('on',k===i));
  $('#cpanel').innerHTML=`<h3 class="cph">${a.chapters[i]}</h3>`+ms.map(m=>idCard(m,i,false)).join('')+`<a class="cl" href="#committee">Committee ↓</a>`};showCh(0);
  await Y();
  $('#history-body').innerHTML=`<p class="lead">${h.intro}</p><ol class="cal">${h.milestones.map((m,i)=>`<li class="sheet" style="--c:${C[i%7]};--t:${i%2?1.2:-1.2}deg"><button type="button" class="tear" aria-label="Tear off the ${m.year} sheet"><time>${m.year}</time></button><figure class="pic" tabindex="0"><svg viewBox="0 0 200 160" role="img" aria-label="Line-art illustration: ${m.title}">${ART[m.year]||''}</svg></figure><h3>${m.title}</h3><p>${t(m.body)}</p></li>`).join('')}</ol>`;
  $('#vision-body').innerHTML=`<p class="vq">${v.vision}</p><p class="lead">${v.mission}</p>
   <ul class="grid">${v.commitments.map(x=>`<li class="com">${icon(x.title)}<h3>${x.title}</h3><p>${t(x.body)}</p></li>`).join('')}</ul>
   <dl class="vals">${v.values.map(x=>`<dt>${t(x.name)}</dt><dd>${x.meaning}</dd>`).join('')}</dl>`;
  await Y();
  $('#committee-body').innerHTML=`<p class="lead">${c.intro} Term ${c.term}.</p><ul class="grid ids">${c.members.map(m=>`<li>${idCard(m,Math.max(0,BASES.indexOf(m.uk_base)),true)}</li>`).join('')}</ul>`;
  await Y();
  const ex=d.optional_extras;
  $('#voices-body').innerHTML=`<ul class="postcards">${ex.testimonials.map(q=>`<li><figure class="pcard"><blockquote>${t(q.quote)}</blockquote><figcaption><b>${q.name}</b><span>${q.context}</span></figcaption></figure></li>`).join('')}</ul>`;
  $('#involved-body').innerHTML=`<ul class="grid">${ex.get_involved.map((g,i)=>`<li class="com"><h3>${g.title}</h3><p>${t(g.body)}</p><button class="btn" type="button" data-mock="${['join','volunteer','affiliate','partner'][i]}">${g.title}</button></li>`).join('')}</ul>`;
  await Y();
  const D=f.dates;
  $('#festival-body').innerHTML=`<div class="fhead"><div><p class="lead">${f.edition}. ${f.tagline}</p><div class="fmeta"><span class="when">${D.display}, ${f.hours}</span><span>${f.venue}</span><span class="cd" id="cd" hidden></span></div><p>${t(f.description)}</p></div>
   <ul class="facts">${f.last_year.map(k=>`<li><b>${k.value}</b><span>${k.label}</span></li>`).join('')}</ul></div>
   <nav class="subnav" aria-label="Festival sections"><a href="#f-high">Highlights</a><a href="#f-prog">Programme</a><a href="#f-tix">Tickets</a><a href="#f-pass">Festival pass</a><a href="#f-map">Riverside Fields</a></nav>
   <h3 class="sub" id="f-high">Highlights</h3>
   <ul class="grid hl">${f.highlights.map((x,i)=>`<li class="com"><span class="ic">${ico(i)}</span><h3>${x.title}</h3><p>${t(x.body)}</p></li>`).join('')}</ul>
   <h3 class="sub" id="f-prog">Programme</h3>
   <div class="days">${f.programme.map((p,i)=>`<article class="day" style="--c:${C[i?2:0]}"><header><h3>${p.day}</h3></header><ol>${p.items.map(it=>`<li data-s="${(it.time+' '+it.title).replace(/"/g,'&quot;')}"><time>${it.time}</time><span>${t(it.title)}</span><button type="button" class="fav" aria-pressed="false" aria-label="Add to my plan"></button></li>`).join('')}</ol></article>`).join('')}</div>
   <div class="plan" id="plan"></div>
   <h3 class="sub" id="f-tix">Tickets</h3>
   <ul class="tix4">${f.tickets.map((x,i)=>{const [nm,...r]=x.type.split(' (');return `<li class="tkt" style="--c:${C[[0,2,4,3][i%4]]}"><div><h3>${nm}</h3>${r.length?`<small>(${r.join(' (')}</small>`:''}</div><div class="perf"></div><b>${x.price}</b></li>`}).join('')}</ul>
   <div class="ctas">${f.ctas.map(x=>`<button class="btn" type="button" data-mock="${x.href.slice(1)}">${x.label}</button>`).join('')}</div>
   <div class="duo">
    <form class="printer" id="gf"><h3 class="sub" id="f-pass">Print your festival pass</h3><p>Made in your browser. Nothing is sent or saved.</p>
     <fieldset class="chips"><legend class="sr">Ticket type</legend>${f.tickets.map((x,i)=>`<label class="chip"><input type="radio" name="tt" value="${i}"${i?'':' checked'}><span>${x.type.split(' (')[0]} · ${x.price}</span></label>`).join('')}</fieldset>
     <fieldset class="chips"><legend class="sr">Motif</legend>${MOT.map((x,i)=>`<label class="chip"><input type="radio" name="mt" value="${i}"${i?'':' checked'}><span>${x}</span></label>`).join('')}</fieldset>
     <div class="pm-row"><label>First name<input id="nm" maxlength="24" autocomplete="off"></label><button class="btn">Generate pass</button></div>
     <p id="gerr" role="status"></p>
     <div class="pmach"><div class="pslot"><i></i></div><div class="pout"><div class="pghost"></div><canvas id="cv" width="1000" height="480" role="img" aria-label="Your demo Festival Rantau pass"></canvas></div></div>
     <p class="cta-row"><button class="btn alt" id="dl" type="button" hidden>Download pass (PNG)</button></p></form>
    <div id="map"></div></div>`;
  await Y();
  $('#foot-body').innerHTML=`<div class="fgrid"><div><b class="fb">${a.name}</b><p>${d.footer.text}</p></div><div><b class="fb">Contact</b><p>${ct.email}<br>${ct.festival_email}<br>Helpline: ${ct.helpline}<br>${ct.address}</p></div><div><b class="fb">Social</b><p>${Object.entries(ct.social).filter(([k])=>k[0]!=='_').map(([k,x])=>`<a href="#">${k}: ${x}</a>`).join('<br>')}</p></div></div>`;
  const [y0,m0,d0]=f.dates.start.split('-').map(Number),[h0,n0]=f.hours.match(/(\d{2}):(\d{2})/).slice(1).map(Number);
  const guess=Date.UTC(y0,m0-1,d0,h0,n0),lp=new Intl.DateTimeFormat('en-GB',{timeZone:f.dates.timezone,hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date(guess)).reduce((o,p)=>(o[p.type]=+p.value,o),{});
  const target=guess-(Date.UTC(lp.year,lp.month-1,lp.day,lp.hour,lp.minute)-guess),pad=n=>String(n).padStart(2,'0');
  const cdTick=()=>{if(document.hidden)return;let s=Math.floor((target-Date.now())/1000);const els=[$('#cd'),$('#cd2')];if(s<=0){els.forEach(e=>e.hidden=true);return}const dy=Math.floor(s/86400);s%=86400;const txt=`${dy}d ${pad(Math.floor(s/3600))}:${pad(Math.floor(s%3600/60))}:${pad(s%60)} to go`;els.forEach(e=>{e.hidden=false;e.textContent=txt})};
  cdTick();setInterval(cdTick,1000);
  await Y();
  renderPlan();ticketInit(f);watch();
  await Y();
  window.mountScenes&&mountScenes(f);
  await Y();
  ['history','vision','committee','festival'].forEach(id=>{const w=$('#'+id+' .w'),b=$('#'+id+'-body');if(!w||!b)return;const nodes=[$('.stn',w),$('h2',w),$('.vq',b),$('.lead',b)].filter(Boolean);const op=document.createElement('div');op.className='opener';nodes.forEach(n=>op.appendChild(n));w.prepend(op)});
  await Y();
  /* scroll life: staggered reveal, number count-up, hand-drawn history illustrations (all skipped for reduced motion) */
  const RMr=matchMedia('(prefers-reduced-motion:reduce)').matches,HIO='IntersectionObserver'in window;
  $$('.pic .g').forEach(el=>(el.tagName==='g'?[...el.children]:[el]).forEach(s=>s.setAttribute('pathLength','1')));
  $$('.facts b').forEach(el=>el.dataset.v=el.textContent);
  const countUp=el=>{const m=el.dataset.v.match(/^(\D*)([\d,]+)(.*)$/);if(!m||/^\d{4}$/.test(m[2]))return;const to=+m[2].replace(/,/g,''),cm=m[2].includes(',');let t0;el.textContent=m[1]+'0'+m[3];const f=ts=>{t0=t0||ts;const p=Math.min(1,(ts-t0)/1200),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=m[1]+(cm?v.toLocaleString('en-GB'):v)+m[3];if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  if(!RMr&&HIO){
   const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){nio.unobserve(e.target);countUp(e.target)}}),{threshold:.8});$$('.facts b').forEach(el=>nio.observe(el));
   const cal=$('.cal');if(cal){cal.classList.add('dr');const dio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('drawn');dio.unobserve(e.target)}}),{threshold:.35});$$('.sheet').forEach(s=>dio.observe(s))}
   const sel='.sheet,.com,.pcard,.ids>li,.tkt,.day,.printer';const els=$$(sel).filter(el=>!el.closest('.hl')); /* the swipeable highlights strip is never hidden */
   document.documentElement.classList.add('rv-on');
   els.forEach(el=>{el.style.setProperty('--k',Math.min([...el.parentNode.children].filter(n=>n.matches(sel)).indexOf(el),7));el.classList.add('rvl')});
   const rio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;rio.unobserve(el);el.classList.add('in');const done=()=>{el.classList.remove('rvl','in');el.style.removeProperty('--k')};el.addEventListener('transitionend',ev=>{if(ev.propertyName==='transform')done()},{once:true});setTimeout(done,1800)}),{rootMargin:'0px 0px -8% 0px',threshold:.05});els.forEach(el=>rio.observe(el))}

  dispatchEvent(new Event('rantau:ready'));
}).catch(()=>{$('#about-body').innerHTML='<p>Content failed to load. Please refresh the page.</p>';dispatchEvent(new Event('rantau:ready'))});

/* Passport: parchment booklet with a route line, compass and swipeable visa pages */
const seen=new Set(),pp=$('#pp'),pager=$('#pager'),route=$('#route'),RMq=matchMedia('(prefers-reduced-motion:reduce)').matches;let curStop='about';
const RX=[40,170,300,430,560],RP='M40 40C90 10 120 70 170 40S250 10 300 40S380 70 430 40S510 10 560 40';
route.innerHTML=`<path class="rb" d="${RP}"/><path class="rp" id="rp" pathLength="1" d="${RP}"/>${SECS.map(([id,n],i)=>`<g class="rn" id="rn-${id}" data-page="${i}" tabindex="0" role="button" aria-label="Go to page ${i+1}: ${n}"><circle cx="${RX[i]}" cy="40" r="13"/><text x="${RX[i]}" y="45" text-anchor="middle">${i+1}</text><text class="rl2" x="${RX[i]}" y="74" text-anchor="middle">${n.split(' ')[0]}</text></g>`).join('')}`;
pager.innerHTML=SECS.map(([id,n],i)=>`<article class="vp" id="v-${id}"><small>Visa page ${i+1} of 5</small><h3>${n}</h3><div class="sbox"><span class="stamp" aria-hidden="true"><b>RANTAU UK</b>ARRIVED<i id="d-${id}"></i></span></div><p class="sr" id="s-${id}">Not yet stamped</p><button class="btn go" type="button" data-go="${id}">Go to ${n}</button></article>`).join('');
const page=()=>Math.round(pager.scrollLeft/Math.max(1,pager.clientWidth));
const goPage=(i,smooth=true)=>{i=Math.max(0,Math.min(SECS.length-1,i));pager.scrollTo({left:i*pager.clientWidth,behavior:smooth&&!RMq?'smooth':'auto'})};
const sync=()=>{const p=page();$('#pgd').innerHTML=SECS.map((_,i)=>`<i class="${i===p?'on':''}"></i>`).join('');$('#pgp').disabled=p===0;$('#pgn').disabled=p===SECS.length-1;$$('.rn').forEach((n,i)=>n.classList.toggle('cur',i===p))};
pager.addEventListener('scroll',()=>requestAnimationFrame(sync),{passive:true});
$('#pgp').onclick=()=>goPage(page()-1);$('#pgn').onclick=()=>goPage(page()+1);
route.addEventListener('click',e=>{const g=e.target.closest('[data-page]');if(g)goPage(+g.dataset.page)});
route.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){const g=e.target.closest('[data-page]');if(g){e.preventDefault();goPage(+g.dataset.page)}}});
/* the passport button works on every stop: delegated, and nothing here can throw */
document.addEventListener('click',e=>{if(!e.target.closest('#ppb')||pp.open)return;const hn=$('#hint');hn&&hn.remove();
 pp.showModal();pp.classList.remove('opened');void pp.offsetWidth;pp.classList.add('opened');
 requestAnimationFrame(()=>{goPage(Math.max(0,SECS.findIndex(s=>s[0]===curStop)),false);sync()})});
setTimeout(()=>{const x=$('#hint');x&&x.remove()},12000);
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){softClose(pp,()=>document.getElementById(b.dataset.go).scrollIntoView())}});
document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))softClose(e.target.closest('dialog'));if(e.target.tagName==='DIALOG')softClose(e.target)});
const fmtD=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/London'});
function stamp(id){seen.add(id);$('#v-'+id).classList.add('on');$('#s-'+id).textContent='Stamped';$('#d-'+id).textContent=fmtD.format(new Date()).toUpperCase();$('#cnt').textContent=seen.size+'/5';
 $('#ppb').setAttribute('aria-label',`Open your Anak Rantau Passport. ${seen.size} of 5 stamps`);$('#ppsub').textContent=`${seen.size} of 5 stamps`;
 $('#rn-'+id).classList.add('on');const mx=Math.max(...[...seen].map(s=>SECS.findIndex(x=>x[0]===s)));$('#rp').style.strokeDashoffset=1-mx/4;
 const c=$('#compass');c.classList.remove('spin');void c.offsetWidth;c.classList.add('spin');
 const b=$('#ppb');b.classList.remove('ding');void b.offsetWidth;b.classList.add('ding');
 if(seen.size===5)$('#ppdone').textContent='All five stamps collected. Welcome home, anak rantau.'}
/* station-to-station transition: the arriving stop's sign slides in, the tube-line train pulses, a revisited passport hops */
const RMa=matchMedia('(prefers-reduced-motion:reduce)').matches;
function replay(el,c){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
function arrive(id){if(RMa)return;const s=document.getElementById(id);if(!s)return;replay(s.querySelector('.stn'),'arrive');replay($('#trn'),'pulse');if(seen.has(id))replay($('#ppb'),'hop')}
/* dialogs fold away softly instead of vanishing */
function softClose(d,cb){if(!d||!d.open)return;if(RMa){d.close();cb&&cb();return}d.classList.add('closing');setTimeout(()=>{d.classList.remove('closing');d.close();cb&&cb()},200)}
const dk=new Set();
function watch(){
 const io=new IntersectionObserver(es=>es.forEach(e=>{const id=e.target.id;
  if(id==='festival'||id==='involved'){e.isIntersecting?dk.add(id):dk.delete(id);document.body.classList.toggle('dark',dk.size>0)}
  if(e.isIntersecting){e.target.classList.add('seen');window.Journey&&Journey.section(id);window.Game&&Game.section(id);if(id!==curStop)arrive(id);curStop=id;if(SECS.some(s=>s[0]===id)&&!seen.has(id))stamp(id)}}),{rootMargin:'-45% 0px -45% 0px'});
 $$('.sec').forEach(s=>io.observe(s));
 const lio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('live',e.isIntersecting)));
 $$('.hero,#festival,.dusk').forEach(n=>lio.observe(n))}
/* Tube line progress (transform only, rAF-throttled) */
const fill=$('#fill');let tick=false;
const trn=$('#trn');const prog=()=>{const m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0;fill.style.transform=`scaleY(${p})`;trn.style.transform=`translate3d(0,${p*(innerHeight-59-22)}px,0)`;tick=false};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(prog)}},{passive:true});prog();

/* Mock forms: nothing is sent or stored */
const GI={join:0,volunteer:1,affiliate:2,partner:3};
const mock=$('#mock'),mf=$('#mf');
mf.insertAdjacentHTML('beforeend','<div class="slam" aria-hidden="true">TERIMA KASIH —<b>DEMO CONFIRMED</b></div>');
document.addEventListener('click',e=>{const b=e.target.closest('[data-mock]');if(!b)return;const k=b.dataset.mock;let txt='';
 if(DATA){if(k in GI)txt=DATA.optional_extras.get_involved[GI[k]].body;else if(k==='stalls')txt=DATA.flagship_event.highlights[0].body;else if(k==='tickets')txt=DATA.flagship_event.tickets.map(x=>`${x.type}: ${x.price}`).join(' · ')}
 $('#mt').textContent=b.textContent.trim();$('#mp').textContent=(txt?txt+' ':'')+'Demo only: nothing is sent or stored.';$('#mok').hidden=true;$('.slam',mf).classList.remove('go');mf.classList.remove('shake');mf.reset();mock.showModal()});
mf.onsubmit=e=>{e.preventDefault();const o=$('#mok'),s=$('.slam',mf);o.textContent='Demo confirmed. Nothing was sent or stored.';s.classList.remove('go');mf.classList.remove('shake');void s.offsetWidth;s.classList.add('go');mf.classList.add('shake');setTimeout(()=>{o.hidden=false},550)};

/* Ticket printer (native canvas: no library, no backend) */
function ticketInit(f){
 const cv=$('#cv'),x=cv.getContext('2d'),dl=$('#dl'),gf=$('#gf'),mach=$('.pmach');
 const rr=(X,Y,W,H,R)=>{x.beginPath();x.roundRect?x.roundRect(X,Y,W,H,R):x.rect(X,Y,W,H)};
 const fit=(txt,max,size,font)=>{let s=size;do{x.font=`${font.replace('#',s)}`;s-=2}while(x.measureText(txt).width>max&&s>14)};
 gf.onsubmit=e=>{e.preventDefault();const n=$('#nm').value.trim();
  if(!n){$('#gerr').textContent='Enter your first name to print your pass.';return}
  draw(n,f.tickets[+gf.elements.tt.value||0],+gf.elements.mt.value||0);
  mach.classList.remove('printing');cv.classList.remove('show');void cv.offsetWidth;mach.classList.add('printing','done');cv.classList.add('show');
  setTimeout(()=>mach.classList.remove('printing'),1200);window.Journey&&Journey.rip&&Journey.rip();
  dl.hidden=false;$('#gerr').textContent='Pass printed. You can download it below.'};
 dl.onclick=()=>cv.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='festival-rantau-pass-demo.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)});
 function draw(n,tk,mk){const W=1000,H=480,SX=740;x.textAlign='left';
  const pat=a=>{x.globalAlpha=a;for(let i=0;i<=W/40;i++)for(let j=0;j<=H/40;j++){const X=i*40,Y=j*40,g=(i+j)%2;
   if(mk===0){x.fillStyle=g?'rgba(245,196,0,.2)':'rgba(180,24,45,.4)';x.beginPath();x.moveTo(X,Y-17);x.lineTo(X+17,Y);x.lineTo(X,Y+17);x.lineTo(X-17,Y);x.fill()}
   else if(mk===1){x.fillStyle=g?'rgba(245,196,0,.35)':'rgba(180,24,45,.5)';x.beginPath();x.moveTo(X,Y-16);x.lineTo(X+10,Y-3);x.lineTo(X,Y+12);x.lineTo(X-10,Y-3);x.fill();x.fillRect(X-1,Y+12,2,8)}
   else if(mk===2){x.fillStyle=g?'rgba(245,196,0,.35)':'rgba(180,24,45,.5)';for(let p=0;p<5;p++){x.save();x.translate(X,Y);x.rotate(p*1.2566);x.beginPath();x.ellipse(0,-8,4,8,0,0,7);x.fill();x.restore()}}
   else{x.fillStyle=g?'rgba(245,196,0,.3)':'rgba(180,24,45,.5)';x.beginPath();x.moveTo(X-14,Y+8);x.lineTo(X,Y-10);x.lineTo(X+14,Y+8);x.fill();x.fillRect(X-9,Y+8,18,8)}}x.globalAlpha=1};
  x.fillStyle='#0B1033';x.fillRect(0,0,W,H);
  pat(1);
  x.fillStyle='#FBF3E0';rr(34,34,W-68,H-68,22);x.fill();
  x.fillStyle='#B4182D';x.save();rr(34,34,W-68,H-68,22);x.clip();x.fillRect(SX,34,W,H);x.beginPath();x.rect(SX,0,W,H);x.clip();pat(.3);x.restore();
  x.fillStyle='#0B1033';[34,H-34].forEach(Y=>{x.beginPath();x.arc(SX,Y,15,0,7);x.fill()});
  x.strokeStyle='rgba(255,255,255,.7)';x.setLineDash([7,8]);x.lineWidth=2;x.beginPath();x.moveTo(SX,58);x.lineTo(SX,H-58);x.stroke();x.setLineDash([]);
  /* songket strip */
  x.save();rr(34,34,W-68,H-68,22);x.clip();x.fillStyle='#0B1033';x.fillRect(34,H-58,SX-34,24);
  for(let i=0;i<(SX-34)/24;i++){x.fillStyle=i%2?'#F5C400':'#B4182D';const X=34+i*24+12,Y=H-46;x.beginPath();x.moveTo(X,Y-9);x.lineTo(X+9,Y);x.lineTo(X,Y+9);x.lineTo(X-9,Y);x.fill()}x.restore();
  x.fillStyle='#B4182D';x.font='700 20px system-ui,sans-serif';x.fillText('FESTIVAL RANTAU 2027',72,92);
  x.fillStyle='#454a70';fit(f.edition,560,20,'500 #px system-ui,sans-serif');x.fillText(f.edition,72,120);
  x.fillStyle='#0B1033';fit(n,580,72,'800 #px Georgia,serif');x.fillText(n,72,206);
  const pill=tk.type.split(' (')[0]+' · '+tk.price;x.font='700 22px system-ui,sans-serif';const pw=x.measureText(pill).width+40;
  x.fillStyle='#F5C400';rr(72,230,pw,42,21);x.fill();x.fillStyle='#0B1033';x.fillText(pill,92,258);
  x.fillStyle='#14183a';x.font='600 22px system-ui,sans-serif';
  [f.dates.display,f.hours,f.venue].forEach((t,i)=>{const Y=306+i*32;x.fillStyle='#B4182D';x.beginPath();x.moveTo(78,Y-12);x.lineTo(86,Y-5);x.lineTo(78,Y+2);x.lineTo(70,Y-5);x.fill();x.fillStyle='#14183a';x.fillText(t,100,Y)});
  /* QR (mock) */
  let hs=0;for(const ch of n+tk.type)hs=(hs*31+ch.charCodeAt(0))>>>0;const r=()=>(hs=(hs*1664525+1013904223)>>>0)/2**32,m=7,ox=781,oy=96;
  x.fillStyle='#fff';rr(ox-12,oy-12,21*m+24,21*m+24,10);x.fill();x.fillStyle='#0B1033';
  const fnd=(a,b)=>a<7&&b<7||a<7&&b>13||a>13&&b<7;
  for(let a=0;a<21;a++)for(let b=0;b<21;b++){let on;if(fnd(a,b)){const p=a%14,q=b%14,k=Math.max(Math.abs(p-3),Math.abs(q-3));on=k!==2}else on=r()>.5;if(on)x.fillRect(ox+a*m,oy+b*m,m,m)}
  x.textAlign='center';x.fillStyle='#fff';x.font='800 22px system-ui,sans-serif';x.fillText('DEMO PASS',(SX+W-34)/2,300);
  const pl=window.planItems||[],cxs=(SX+W-34)/2;
  if(pl.length){x.fillStyle='#F5C400';x.font='700 14px system-ui,sans-serif';x.fillText('MY PLAN',cxs,326);x.textAlign='left';x.fillStyle='#fff';x.font='600 14px system-ui,sans-serif';
   pl.slice(0,3).forEach((s,k)=>{let tx=s;while(x.measureText(tx).width>166&&tx.length>4)tx=tx.slice(0,-2);if(tx!==s)tx=tx.trimEnd()+'…';x.fillText(tx,SX+32,352+k*25)});
   if(pl.length>3){x.fillStyle='#F5C400';x.fillText('+'+(pl.length-3)+' more',SX+32,352+75)}}
  else{x.strokeStyle='#F5C400';x.lineWidth=3;x.beginPath();x.arc(cxs,352,30,0,7);x.stroke();x.fillStyle='#F5C400';x.beginPath();x.moveTo(cxs,330);x.lineTo(cxs+14,352);x.lineTo(cxs,374);x.lineTo(cxs-14,352);x.fill()}
  x.textAlign='left';x.fillStyle='#454a70';x.font='500 15px system-ui,sans-serif';x.fillText('Demo content — fictional organisation. Not valid for entry.',72,H-72)}
}

/* Twin-city clock */
const fmt=z=>new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:z}),fLd=fmt('Europe/London');
const hrOf=z=>+new Intl.DateTimeFormat('en-GB',{hour:'2-digit',hourCycle:'h23',timeZone:z}).format(new Date());
const tk2=()=>{const n=new Date();$('#tl').textContent=fLd.format(n);
 [['.fl.uk','Europe/London']].forEach(([q,z])=>{const el=document.querySelector(q),h=hrOf(z);if(el)el.classList.toggle('n',h<6||h>=18)})};tk2();setInterval(tk2,15000);
/* Air-mail / songket boarding-pass header for every dialog */
$$('dialog .pass').forEach((p,n)=>p.insertAdjacentHTML('afterbegin',`<div class="songband" aria-hidden="true"></div><p class="mt">Air Mail · Par Avion · Boarding Pass</p><svg class="pm" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="pm${n}" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0"/></defs><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="30"/><text><textPath href="#pm${n}">LON ⇄ MY • RANTAU NETWORK •</textPath></text><path d="M46 56h28M46 64h28"/></svg>`));
/* Chapter stations (tap/click to open on touch), calendar tear-offs */
document.addEventListener('click',e=>{const b=e.target.closest('.ub');if(b&&window.showCh){showCh(+b.dataset.i);navigator.vibrate&&navigator.vibrate(8)}
 const t2=e.target.closest('.tear');if(t2){const sh=t2.closest('.sheet');t2.classList.remove('rip');void t2.offsetWidth;t2.classList.add('rip');setTimeout(()=>sh.classList.toggle('torn'),650);window.Journey&&Journey.rip&&Journey.rip()}});
/* Pull cord: light up the Pasar Malam */
const RMo2=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pl=$('#pull');$('.lights').innerHTML=Array.from({length:18},(_,i)=>`<i style="--i:${i}"></i>`).join('');
pl.onclick=()=>{const on=pl.getAttribute('aria-checked')!=='true';pl.setAttribute('aria-checked',on);document.body.classList.toggle('lit',on);$('#pulltxt').textContent=on?'Lights on! Pull again to dim':'Pull the teh tarik to light up the Pasar Malam';pl.classList.remove('go');void pl.offsetWidth;pl.classList.add('go');
 window.Journey&&Journey.lights&&Journey.lights(on);
 const old=$('#festival .flies');old&&old.remove();
 if(on&&!RMo2){const fl=document.createElement('div');fl.className='flies';fl.setAttribute('aria-hidden','true');for(let i=0;i<10;i++){const f=document.createElement('i');f.style.cssText=`left:${(i*37+11)%92}%;top:${40+(i*53)%55}%;--x:${(i%2?1:-1)*(24+i%4*10)}px;--d:${6+i%5}s;--dl:-${i*.9}s`;fl.appendChild(f)}$('#festival').appendChild(fl)}};
/* My plan: heart the sessions you want; the count prints on your pass */
function renderPlan(){const on=$$('.fav[aria-pressed=true]'),p=$('#plan');window.planCount=on.length;window.planItems=on.map(b=>b.parentNode.dataset.s);p.innerHTML=`<b>My plan</b> <span class="pn">${on.length} saved</span>${on.length?`<ul>${on.map(b=>`<li>${b.parentNode.dataset.s}</li>`).join('')}</ul>`:'<p>Tap the heart on a session to save it. Your count prints on the pass.</p>'}`}
document.addEventListener('click',e=>{const b=e.target.closest('.fav');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Remove from my plan':'Add to my plan');renderPlan()});
})();

/* Gloss tooltip, portal edition: one floating bubble on <body>, so no card (overflow:hidden, transforms, scroll rows) can clip or cover it.
   It flips above/below the word and is clamped inside the viewport. */
(()=>{
const f=document.createElement('div');f.id='tipf';f.setAttribute('role','tooltip');document.body.appendChild(f);
let cur=null,hideT=0;
const place=()=>{if(!cur)return;
 if(innerWidth<=700){f.style.left=f.style.top='';f.classList.add('sheet');return}
 f.classList.remove('sheet');const r=cur.getBoundingClientRect(),w=f.offsetWidth,h=f.offsetHeight,m=8,gap=10;
 let x=r.left+r.width/2-w/2;x=Math.max(m,Math.min(innerWidth-w-m,x));
 const up=r.top-h-gap>=m;f.classList.toggle('below',!up);
 f.style.left=x+'px';f.style.top=(up?r.top-h-gap:r.bottom+gap)+'px';
 f.style.setProperty('--ax',Math.max(14,Math.min(w-14,r.left+r.width/2-x))+'px')};
const show=tt=>{clearTimeout(hideT);if(cur===tt)return;cur&&cur.removeAttribute('aria-describedby');
 const src=tt.querySelector('.tip');if(!src)return;cur=tt;f.innerHTML=src.innerHTML;tt.setAttribute('aria-describedby','tipf');
 f.classList.remove('on');f.style.display='flex';place();void f.offsetWidth;f.classList.add('on')};
const hide=()=>{hideT=setTimeout(()=>{f.classList.remove('on');f.style.display='none';cur&&cur.removeAttribute('aria-describedby');cur=null},140)};
const ttOf=e=>e.target.closest&&e.target.closest('.tt');
document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const t=ttOf(e);if(t)show(t);else if(e.target.closest&&e.target.closest('#tipf'))clearTimeout(hideT)});
document.addEventListener('pointerout',e=>{if(e.pointerType==='touch')return;if(ttOf(e)||(e.target.closest&&e.target.closest('#tipf')))hide()});
document.addEventListener('focusin',e=>{const t=ttOf(e);if(t)show(t)});
document.addEventListener('focusout',e=>{if(ttOf(e))hide()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur){clearTimeout(hideT);f.classList.remove('on');f.style.display='none';cur=null}});
addEventListener('scroll',()=>cur&&place(),{passive:true});addEventListener('resize',place);
f.style.display='none';
})();

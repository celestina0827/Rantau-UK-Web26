/* Journey Soundtrack: pure Web Audio (no files). London rain -> music-box "Rasa Sayang" -> Pasar Malam.
   Also the Rantau Express station announcements (chime + browser speech, only when sound is on). */
(()=>{
const btn=document.getElementById('jb'),trk=document.getElementById('trk'),live=document.getElementById('live');
if(!btn)return;
const AC=window.AudioContext||window.webkitAudioContext;
const TRACK={about:'London Rain + Flowing Piano',history:'London Rain + Flowing Piano',vision:'Rasa Sayang (music box)',voices:'Rasa Sayang (music box)',committee:'Rasa Sayang (music box)',festival:'Pasar Malam + Rasa Sayang',involved:'Pasar Malam + Rasa Sayang'};
const ANN={about:'Now arriving: About.',history:'Now arriving: History.',vision:'Now arriving: Vision and Mission.',voices:'Now arriving: Testimonials.',committee:'Now arriving: Committee.',festival:'Now arriving: Flagship Event, Festival Rantau 2027.',involved:'Now arriving: Get involved.'};
const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
/* the soundtrack follows the same weather the background canvas paints (window.World); section ids are only the fallback */
const W=id=>{const x=window.World;return x?{rain:x.rain>.04,music:x.rain<.9,market:x.night>.08}:{rain:id==='about'||id==='history',music:id!=='about'&&id!=='history',market:id==='festival'||id==='involved'}};
const trackName=()=>{const x=window.World;if(!x)return TRACK[sec];return x.night>.5?'Pasar Malam + Rasa Sayang':x.rain>.45?'London Rain + Flowing Piano':'Rasa Sayang (music box)'};
let ac,bus={},noise,on=false,sec='about',last='',timer=0,step=0,next=0,tt=0;
const hz=n=>440*2**(n/12),T=60/110/2; /* 110 bpm, eighth-note grid */
/* "Rasa Sayang" in C (numbered notation 5. 6. 1 1 2 1 | 6. 5. 3. 5. 6. 1 | 1 2 1 5. 6. | 1 1 2 1 6. 5. | 3. 5. 6. 1 3 2 | 1), as [semitones from A4, eighths] */
const G=[[[-14,1],[-12,1],[-9,1],[-9,1],[-7,1],[-9,2]],[[-12,1],[-14,1],[-17,1],[-14,1],[-12,1],[-9,2]],[[-9,1],[-7,1],[-9,1],[-14,1],[-12,2]],[[-9,1],[-9,1],[-7,1],[-9,1],[-12,1],[-14,2]],[[-17,1],[-14,1],[-12,1],[-9,1],[-5,1],[-7,2]],[[-9,6]]];
const MEL=[];G.forEach(g=>{const b=MEL.length;let k=0;g.forEach(([s,d])=>{MEL[b+k]=s;k+=d});MEL.length=b+8});
const CH=[[-21,-17,-14],[-24,-21,-17],[-21,-17,-14],[-16,-12,-9],[-24,-21,-17],[-21,-17,-14]];
const FILES={flow:'',malaysia:''}; /* optional: paths to audio you have the rights to, e.g. 'audio/flow.mp3' */
const ARP=[[-24,-17,-12,-9,-5,-9,-12,-17],[-28,-21,-16,-12,-9,-12,-16,-21],[-21,-14,-9,-5,-2,-5,-9,-14],[-26,-19,-14,-10,-7,-10,-14,-19]];
const LEAD=[[0,7,4],[4,5,2],[6,3,2],[8,0,4],[12,3,2],[14,5,2],[16,7,3],[19,10,1],[20,7,4],[24,5,6],[30,2,2]]; /* original melody: [step, semitones from A4, length] */
const KP=['d',0,'t','d',0,'t',0,'t'];
function build(){
 ac=new AC();const out=ac.createGain();out.gain.value=.85;out.connect(ac.createDynamicsCompressor()).connect(ac.destination);
 const mk=()=>{const g=ac.createGain();g.gain.value=0;g.connect(out);return g};
 bus.rain=mk();bus.music=mk();bus.market=mk();bus.sfx=ac.createGain();bus.sfx.gain.value=.5;bus.sfx.connect(out);
 noise=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const loop=(type,f,q,v,dest,lfo=[])=>{const s=ac.createBufferSource();s.buffer=noise;s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=ac.createGain();g.gain.value=v;s.connect(fl).connect(g).connect(dest);lfo.forEach(([h,dp])=>{const o=ac.createOscillator(),og=ac.createGain();o.frequency.value=h;og.gain.value=dp;o.connect(og).connect(g.gain);o.start()});s.start(0,Math.random()*2)};
 loop('highpass',1400,.5,.16,bus.rain,[[.17,.03]]);loop('bandpass',3500,.7,.11,bus.rain,[[.31,.03]]);loop('lowpass',500,.5,.07,bus.rain);
 loop('bandpass',420,.9,.34,bus.market,[[.21,.12],[.37,.08]]);loop('bandpass',1100,1.4,.14,bus.market,[[.6,.07],[1.3,.05]]);loop('highpass',5200,.6,.08,bus.market,[[7.3,.05],[11.9,.04],[17.1,.03]]);
}
const tone=(dest,f,t,dur,vol,type='sine',att=.005)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(dest);o.start(t);o.stop(t+dur+.05)};
const burst=(dest,t,dur,vol,type,f,q)=>{const s=ac.createBufferSource();s.buffer=noise;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(fl).connect(g).connect(dest);s.start(t,Math.random()*2,dur+.05)};
const box=(s,t)=>{const f=hz(s+12);tone(bus.music,f,t,1.7,.15);tone(bus.music,f*2.76,t,.45,.03);tone(bus.music,f/2,t,1.1,.06,'triangle')};
const key=(s,t,v,d)=>{tone(bus.rain,hz(s),t,d,v,'triangle',.01);tone(bus.rain,hz(s)*2,t,d*.6,v*.25,'sine',.01)};
const kompang=(k,t)=>{const o=ac.createOscillator(),g=ac.createGain(),d=k==='d';o.frequency.setValueAtTime(d?210:340,t);o.frequency.exponentialRampToValueAtTime(d?85:260,t+.1);g.gain.setValueAtTime(d?.22:.1,t);g.gain.exponentialRampToValueAtTime(.0001,t+(d?.28:.1));o.connect(g).connect(bus.market);o.start(t);o.stop(t+.35);burst(bus.market,t,.03,d?.1:.08,'highpass',2500,.7)};
function sched(){const w=W(sec);
 while(next<ac.currentTime+.35){const k=step%8,t=next,bar=Math.floor(step/8)%6;
  if(w.music&&!FILES.malaysia){const n=MEL[step%48];if(n!==undefined)box(n,t);if(k===0)CH[bar].forEach((s,i)=>tone(bus.music,hz(s),t+i*.02,2.2,.04,'sine',.04))}
  if(w.rain){if(!FILES.flow){const k=step%32;key(ARP[(k/8)|0][k%8],t,.06,1.8);const m=LEAD.find(n=>n[0]===k);if(m)key(m[1],t,.11,m[2]*T*1.6)}if(Math.random()<.4)tone(bus.rain,1400+Math.random()*1800,t+Math.random()*T,.07,.04)}
  if(w.market){if(KP[k])kompang(KP[k],t);const r=Math.random;
   if(r()<.16){const u=t+r()*T*2;burst(bus.market,u,.05,.22,'bandpass',900,2);tone(bus.market,160,u,.07,.12)}  /* cleaver tok */
   if(r()<.12)tone(bus.market,2400+r()*900,t+r()*T,.3,.05);                                              /* plate clink */
   if(r()<.4)burst(bus.market,t+r()*T,.02,.1,'highpass',3000,.6)}                                        /* oil crackle */
  step++;next+=T}}
function mix(){if(!ac)return;const x=window.World,w=W(sec),t=ac.currentTime,r=(g,v)=>g.gain.setTargetAtTime(on?v:0,t,.9);
 if(x){r(bus.rain,Math.pow(x.rain,.7));r(bus.music,cl(1-x.rain*1.1,0,1)*.9);r(bus.market,x.night)}
 else{r(bus.rain,w.rain?1:0);r(bus.music,w.music?.9:0);r(bus.market,w.market?1:0)}}
let wxT=0;const wxTick=()=>{mix();label()};
function chime(){const t=ac.currentTime;tone(bus.sfx,880,t,1.1,.3,'sine',.01);tone(bus.sfx,659,t+.45,1.4,.3,'sine',.01)}
function speak(txt){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='en-GB';u.rate=.92;u.volume=.85;const v=speechSynthesis.getVoices().find(x=>x.lang==='en-GB');if(v)u.voice=v;setTimeout(()=>speechSynthesis.speak(u),900)}
function toast(txt){if(!live)return;live.textContent=txt;live.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>live.classList.remove('on'),3200)}
const label=()=>{btn.setAttribute('aria-pressed',on);{const n='🎵 '+(on?'Now playing: '+trackName():'Journey Soundtrack');if(trk.textContent!==n)trk.textContent=n}};
const els={};
function files(go){['flow','malaysia'].forEach(k=>{if(!FILES[k])return;if(!els[k]){const el=new Audio(FILES[k]);el.loop=true;els[k]=el;ac.createMediaElementSource(el).connect(k==='flow'?bus.rain:bus.music)}go?els[k].play().catch(()=>{}):els[k].pause()})}
btn.onclick=async()=>{on=!on;if(on){if(!ac)build();await ac.resume();next=ac.currentTime+.1;step=0;clearInterval(timer);timer=setInterval(sched,100);clearInterval(wxT);wxT=setInterval(wxTick,300);files(true);mix();chime();speak(ANN[sec])}else{clearInterval(timer);clearInterval(wxT);if(ac)files(false);mix();window.speechSynthesis&&speechSynthesis.cancel();setTimeout(()=>{!on&&ac.suspend()},2500)}label()};
document.addEventListener('visibilitychange',()=>{if(on&&ac)document.hidden?ac.suspend():ac.resume()});
window.Journey={door(){if(!on||!ac)return;const t=ac.currentTime;tone(bus.sfx,1046,t,.12,.16,'square',.005);tone(bus.sfx,1046,t+.17,.12,.16,'square',.005);burst(bus.sfx,t+.36,.55,.22,'bandpass',700,.7)},pak(){if(!on||!ac)return;const t=ac.currentTime;burst(bus.sfx,t,.06,.7,'bandpass',1300,1.4);tone(bus.sfx,150,t,.14,.28,'sine',.002)},lights(go){if(!on||!ac)return;const t=ac.currentTime;burst(bus.sfx,t,.05,.7,'highpass',2000,.7);tone(bus.sfx,110,t+.06,.5,.1,'sawtooth',.02);if(go)burst(bus.sfx,t+.3,1.5,.3,'bandpass',900,.8)},say:toast,ping(){if(!on||!ac)return;const t=ac.currentTime;tone(bus.sfx,1318,t,.35,.22);tone(bus.sfx,1760,t+.08,.4,.2)},start(){if(!on)btn.click()},rip(){if(!on||!ac)return;const t=ac.currentTime;burst(bus.sfx,t,.28,.5,'highpass',1800,.8);burst(bus.sfx,t+.05,.2,.35,'bandpass',4200,1.2)},ann:id=>ANN[id],section(id){if(id===last)return;last=id;sec=id;label();if(on){toast(ANN[id]||'');mix();chime();speak(ANN[id])}}};
label();
})();

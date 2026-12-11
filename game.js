/* Story navigation: the "Next stop" button. */
(()=>{
const ORDER=[['about','About'],['history','History'],['vision','Vision & Mission'],['voices','Testimonials'],['committee','Committee'],['festival','Flagship Event'],['involved','Get involved']];
let idx=0;const nb=document.getElementById('next'),nt=document.getElementById('nt');
const label=()=>{const n=ORDER[idx+1];nb.firstChild.textContent=n?'Next stop: ':'Back to ';nt.textContent=n?n[1]:'start'};
nb.onclick=()=>{const n=ORDER[idx+1];document.getElementById(n?n[0]:'about').scrollIntoView()};
window.Game={section(id){const i=ORDER.findIndex(o=>o[0]===id);if(i>=0){idx=i;label()}}};label();
})();

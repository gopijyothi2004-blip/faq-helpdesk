const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function getTickets(){let extra=[],ov={};try{extra=JSON.parse(localStorage.getItem('hd_new')||'[]');ov=JSON.parse(localStorage.getItem('hd_ov')||'{}')}catch(e){}
 return [...extra,...TICKETS].map(t=>({...t,...(ov[t.id]||{})}));}
function saveNew(t){let a=[];try{a=JSON.parse(localStorage.getItem('hd_new')||'[]')}catch(e){}a.unshift(t);try{localStorage.setItem('hd_new',JSON.stringify(a))}catch(e){}}
function saveOv(id,p){let o={};try{o=JSON.parse(localStorage.getItem('hd_ov')||'{}')}catch(e){}o[id]={...(o[id]||{}),...p};try{localStorage.setItem('hd_ov',JSON.stringify(o))}catch(e){}}
function resetDemo(){try{localStorage.removeItem('hd_new');localStorage.removeItem('hd_ov')}catch(e){}location.reload()}
const pill=s=>`<span class="pill ${s.replace(' ','')}">${s}</span>`;

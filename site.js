// ===== EDIT your contact links here =====
const SITE={name:'GigGH',wa:'https://wa.me/233000000000',tg:'https://t.me/your_telegram',mail:'support@gigh.com'};
const NETS={MTN:{n:'MTN',c:'#fcc419',ink:'#0b1530',pre:['024','025','053','054','055','059'],tag:'The widest coverage'},
TELECEL:{n:'Telecel',c:'#e11d2e',ink:'#fff',pre:['020','050'],tag:'More for you'},
AT:{n:'AirtelTigo',c:'#1f5fe0',ink:'#fff',pre:['026','027','056','057'],tag:'Better together'}};
const money=v=>'GH₵ '+Number(v).toFixed(2);
const $=id=>document.getElementById(id);
const getPrices=()=>fetch('/api/pay').then(r=>r.json());
const flag='<svg class="flag" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.4" fill="#ce1126"/><rect y="5.3" width="24" height="5.4" fill="#fcd116"/><rect y="10.6" width="24" height="5.4" fill="#006b3f"/></svg>';
const logo='<a class="logo" href="/">Gig<b>GH</b></a>';
$('hdr').innerHTML=`<div class="wrap nav">${logo}<nav><a href="/">Home</a><a href="/#bundles">Bundles</a><a href="/#how">How it works</a><a href="${SITE.wa}">Support</a></nav><a class="btn sm" href="/buy">Buy Data</a></div>`;
$('ftr').innerHTML=`<div class="wrap fgrid"><div>${logo}<p>Your trusted data partner in Ghana. ${flag}</p></div>
<div><h4>Explore</h4><a href="/">Home</a><a href="/#bundles">Bundles</a><a href="/#how">How it works</a><a href="${SITE.wa}">Support</a></div>
<div><h4>Help</h4><a href="/#faq">FAQs</a><a href="mailto:${SITE.mail}">Contact Us</a><a href="/terms">Terms of Service</a><a href="/terms#privacy">Privacy Policy</a></div>
<div><a class="soc" href="${SITE.wa}">Chat on WhatsApp</a><a class="soc" href="${SITE.tg}">Join on Telegram</a></div></div>
<div class="wrap copy"><span>© ${new Date().getFullYear()} GigGH. All rights reserved.</span><span>Stay connected. Stay ahead. ${flag}</span></div>`;

// ===== Christmas offer: EDIT the end time here (Ghana time = UTC) =====
const PROMO={end:new Date('2027-01-07T23:59:59Z'),text:'🎄 Christmas feast offer: cheap data bundles!'};
const pad=n=>String(n).padStart(2,'0');
function left(){const t=PROMO.end-Date.now();if(t<=0)return null;const s=Math.floor(t/1000);return{d:Math.floor(s/86400),h:Math.floor(s%86400/3600),m:Math.floor(s%3600/60),s:s%60}}
if($('promo'))$('promo').innerHTML='<div class="wrap promo"><span>'+PROMO.text+'</span><b data-cd="mini"></b></div>';
function tick(){const L=left();
  document.querySelectorAll('[data-cd=mini]').forEach(e=>e.textContent=L?`Ends in ${L.d}d ${pad(L.h)}h ${pad(L.m)}m ${pad(L.s)}s`:'Offer ended');
  const box=$('cdbox');if(box)box.innerHTML=L?[['Days',L.d],['Hours',pad(L.h)],['Minutes',pad(L.m)],['Seconds',pad(L.s)]].map(([k,v])=>`<div><b>${v}</b><span>${k}</span></div>`).join(''):'<p class="ended">The Christmas offer has ended. Thank you!</p>';}
tick();setInterval(tick,1000);
const snow=$('snow');if(snow&&!matchMedia('(prefers-reduced-motion:reduce)').matches){for(let i=0;i<26;i++){const f=document.createElement('i');f.textContent='❄';f.style.cssText=`left:${Math.random()*100}%;font-size:${8+Math.random()*12}px;animation-duration:${7+Math.random()*9}s;animation-delay:-${Math.random()*12}s;opacity:${.35+Math.random()*.5}`;snow.appendChild(f)}}

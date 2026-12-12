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

(()=>{
'use strict';
const labels={web:'Web Development',software:'Software Development',data:'Data Analytics',creative:'Creative Services'};
const list=document.querySelector('#service-list'),tabs=[...document.querySelectorAll('[data-world]')];
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const preview=['localhost','127.0.0.1'].includes(location.hostname);
let products=[],billing=null;
function validCheckout(value){try{const u=new URL(value);return u.protocol==='https:'&&u.hostname==='buy.stripe.com'&&/^\/[A-Za-z0-9]+$/.test(u.pathname)&&!u.username&&!u.password&&!u.search&&!u.hash}catch{return false}}
let world=new URLSearchParams(location.search).get('world');if(!labels[world])world='web';
function render(){
 tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.world===world)));
 const entries=products.filter(p=>p.division===world&&(preview||p.pricing_status!=='proposed_team_review'));
 list.innerHTML=entries.map(p=>{
  const price=p.amount_cents===null?'Price under review':'From $'+(p.amount_cents/100).toLocaleString('en-CA',{minimumFractionDigits:0,maximumFractionDigits:2})+' CAD'+(p.billing==='monthly'?'/month':'');
  const href='/?service='+encodeURIComponent(world)+'&service_id='+encodeURIComponent(p.id)+'#start';
  const checkout=p.billing==='monthly'&&billing?.mode==='live'&&billing.live_approved===true&&billing.policy_approved===true&&billing.public_self_serve_approved===true&&validCheckout(billing.subscription_links?.[p.id])?'<p><a class="button-black" href="'+escape(billing.subscription_links[p.id])+'" rel="noopener noreferrer">SUBSCRIBE SECURELY VIA STRIPE</a></p>':'';
  return '<details class="service-item"><summary><h2>'+escape(p.name)+'</h2><span class="service-price">'+(p.pricing_status==='proposed_team_review'?'DRAFT · ':'')+price+'</span></summary><div class="service-content"><p>'+escape(p.includes)+'</p><p><strong>Outside this scope:</strong> '+escape(p.excludes)+'</p><p><strong>Estimated timing:</strong> '+escape(p.estimated_delivery)+'; confirm in your quote.</p>'+(p.pricing_status==='proposed_team_review'?'':'<a class="button-black" href="'+href+'">'+(p.billing==='monthly'?'REQUEST ONBOARDING':'REQUEST A QUOTE')+' <span aria-hidden="true">↗</span></a>')+(p.billing==='monthly'?'<p>Renews monthly until cancelled. Cancellation normally takes effect at the end of the paid billing period, subject to applicable rights. Review the <a href="/terms">terms</a> and <a href="/refund-policy">refund and cancellation policy</a> before subscribing.</p>':'')+checkout+'</div></details>';
 }).join('');
 if(!entries.length)list.textContent='Service details are being reviewed. Contact us for a quote.';
}
tabs.forEach(b=>b.addEventListener('click',()=>{world=b.dataset.world;history.replaceState(null,'','?world='+world);render()}));
Promise.all([fetch('/service-catalogue.json').then(r=>{if(!r.ok)throw Error();return r.json()}),fetch('/billing-config.json').then(r=>{if(!r.ok)throw Error();return r.json()})]).then(([data,config])=>{products=data.products;billing=config;render()}).catch(()=>{list.textContent='The service guide is temporarily unavailable. Please email us for details.'});
})();

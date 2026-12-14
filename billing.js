(()=>{
'use strict';
const mount=document.querySelector('#billing-portal');if(!mount)return;
function validPortal(value){
 try{const u=new URL(value);return u.protocol==='https:'&&u.hostname==='billing.stripe.com'&&u.pathname.startsWith('/p/login/')&&!u.username&&!u.password&&!u.search&&!u.hash}catch{return false}
}
fetch('/billing-config.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(config=>{
 if(config.mode==='live'&&config.live_approved===true&&config.policy_approved===true&&validPortal(config.portal_url)){
  const a=document.createElement('a');a.className='button-black';a.href=config.portal_url;a.rel='noopener noreferrer';a.textContent='MANAGE BILLING';mount.replaceChildren(a);
 }
}).catch(()=>{});
})();

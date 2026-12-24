(()=>{
'use strict';
const form=document.querySelector('#project-form');
if(!form)return;
const steps=Array.from(form.querySelectorAll('.form-step')),back=document.querySelector('#step-back'),next=document.querySelector('#step-next'),send=document.querySelector('#step-submit'),error=document.querySelector('#form-error'),copy=document.querySelector('#copy-brief');
const serviceMap={creative:['Graphic design','Poster or campaign concept','Short-form video','Cinematic edit','Motion graphics','Sound and colour'],data:['Data cleaning','Exploratory analysis','Interactive dashboard','Charts and reports','Statistical modelling','Python or R scripts'],web:['Website or landing page','Personal or business portfolio','Interactive experience','Website redesign','Responsive implementation','Publishing and deployment'],software:['Small web application','Workflow automation','Custom scripts','Data processing tool','API integration','Prototype and testing'],unsure:['Creative guidance','Technical guidance','Help with project scope','Cross-disciplinary project']};
const serviceLabels={creative:'Creative',data:'Data',web:'Web',software:'Software',unsure:'Not sure yet'};
let step=0;
let selectedProductId='';
const field=id=>document.querySelector('#'+id);
const checkedService=()=>form.querySelector('input[name="service"]:checked')?.value||'';
function showError(msg){error.textContent=msg;error.hidden=false;error.focus?.({preventScroll:true})}
function clearError(){error.hidden=true;error.textContent=''}
function selectService(service){
 if(!serviceMap[service])return;
 const choice=form.querySelector('input[name="service"][value="'+service+'"]');
 if(choice)choice.checked=true;
 renderDeliverables();
}
window.Project61Inquiry={selectService};
function renderDeliverables(){
 const selected=checkedService()||'unsure',list=serviceMap[selected],mount=field('deliverables');
 const previous=new Set(Array.from(mount.querySelectorAll('input:checked')).map(x=>x.value));
 mount.replaceChildren();
 list.forEach(label=>{
 const element=document.createElement('label');element.className='deliverable';
 const box=document.createElement('input');box.type='checkbox';box.name='deliverable';box.value=label;box.checked=previous.has(label);
 const text=document.createElement('span');text.textContent=label;element.append(box,text);mount.append(element);
 });
}
function chosenDeliverables(){return Array.from(form.querySelectorAll('input[name="deliverable"]:checked')).map(x=>x.value)}
function brief(){
 return {
 service:checkedService(),
 serviceId:selectedProductId,
 deliverables:chosenDeliverables(),
 other:field('other-deliverables').value.trim(),
 description:field('project-description').value.trim(),
 budget:field('project-budget').value,
 timeline:field('project-timeline').value,
 references:field('project-links').value.trim(),
 name:field('client-name').value.trim(),
 email:field('client-email').value.trim(),
 company:field('client-company').value.trim(),
 consent:field('client-consent').checked,
 website:field('website-trap').value.trim(),
 startedAt:Date.now()
 };
}
function formatBrief(data){
 return ['PROJECT 61 / CLIENT INQUIRY','', 'Service: '+(serviceLabels[data.service]||'Not selected'),
 'Catalogue service ID: '+(data.serviceId||'Not selected'),
 'Deliverables: '+(data.deliverables.length?data.deliverables.join(', '):'Not selected'),
 'Other needs: '+(data.other||'—'),'',
 'Description:',''+(data.description||'Not provided'),'', 'Budget (CAD): '+data.budget,
 'Timeline: '+data.timeline,'References: '+(data.references||'—'), '',
 'Name: '+(data.name||'—'),'Email: '+(data.email||'—'),'Organization: '+(data.company||'—')].join('\n');
}
function updateReview(){
 const data=brief(),mount=field('review-box');mount.replaceChildren();
 const rows=[['Service',serviceLabels[data.service]||'Not selected'],['Deliverables',data.deliverables.join(', ')||'Not selected'],['Project',data.description||'Not provided'],['Budget',data.budget],['Timeline',data.timeline],['References',data.references||'—']];
 rows.forEach(([label,value])=>{const row=document.createElement('div'),key=document.createElement('strong'),detail=document.createElement('span');row.className='review-row';key.textContent=label;detail.textContent=value;row.append(key,detail);mount.append(row)});
}
function validate(index){
 const data=brief();
 if(index===0&&!data.service)return 'Choose a world to continue.';
 if(index===2&&data.description.length<25)return 'Tell us a little more about your project (at least 25 characters).';
 if(index===4){
 if(data.name.length<2)return 'Enter your name.';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))return 'Enter a valid email address.';
 if(!data.consent)return 'Please agree to the inquiry privacy notice.';
 }
 return '';
}
function showStep(i){
 if(i<0||i>=steps.length)return;
 clearError();step=i;
 steps.forEach((el,j)=>{el.hidden=j!==i});
 back.hidden=i===0;next.hidden=i===4;send.hidden=i!==4;
 field('builder-current').textContent=String(i+1).padStart(2,'0');
 field('mobile-step-count').textContent='Step '+(i+1)+' of 5';
 field('rail-progress-fill').style.width=((i+1)/5*100)+'%';
 field('builder-step-title').textContent=['CHOOSE YOUR WORLD','DEFINE THE NEED','DESCRIBE THE IDEA','TIME + BUDGET','SAY HELLO'][i];
 if(i===4)updateReview();
 steps[i].querySelector('legend')?.setAttribute('tabindex','-1');
 if(i>0)steps[i].querySelector('legend')?.focus({preventScroll:true});
}
next.addEventListener('click',()=>{
 const msg=validate(step);
 if(msg){showError(msg);return}
 if(step===0)renderDeliverables();
 showStep(Math.min(4,step+1));
});
back.addEventListener('click',()=>showStep(Math.max(0,step-1)));
form.querySelectorAll('[data-edit-step]').forEach(button=>button.addEventListener('click',()=>showStep(Number(button.dataset.editStep))));
form.querySelectorAll('input[name="service"]').forEach(el=>el.addEventListener('change',()=>{selectedProductId='';renderDeliverables()}));
field('project-description').addEventListener('input',()=>{field('description-count').textContent=field('project-description').value.length+' / 2500'});
copy.addEventListener('click',async()=>{
 const value=formatBrief(brief());
 try{await navigator.clipboard.writeText(value);const prev=copy.textContent;copy.textContent='✓ COPIED TO CLIPBOARD';setTimeout(()=>copy.textContent=prev,2400)}
 catch{const a=document.createElement('textarea');a.value=value;document.body.append(a);a.select();document.execCommand('copy');a.remove();copy.textContent='✓ BRIEF COPIED'}
});
form.addEventListener('submit',e=>{
 e.preventDefault();
 const msg=validate(4);
 if(msg){showError(msg);return}
 clearError();
 const data=brief();
 const subject='Project 61 inquiry / '+serviceLabels[data.service];
 window.location.href='mailto:project61studios@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(formatBrief(data));
});
const params=new URLSearchParams(location.search);
if(serviceMap[params.get('service')])selectService(params.get('service'));else renderDeliverables();
const requestedDeliverable=params.get('deliverable');
const knownDeliverable=serviceMap[checkedService()]?.includes(requestedDeliverable);
if(knownDeliverable){renderDeliverables();const choice=[...field('deliverables').querySelectorAll('input')].find(el=>el.value===requestedDeliverable);if(choice)choice.checked=true;}
const requestedId=params.get('service_id');
if(requestedId&&/^[a-z0-9-]{1,80}$/.test(requestedId)){
 fetch('/service-catalogue.json').then(r=>r.json()).then(data=>{const product=data.products.find(p=>p.id===requestedId&&p.division===checkedService());if(product){selectedProductId=product.id;const banner=document.createElement('p');banner.className='selected-service-note';banner.textContent='Selected service: '+product.name+' · '+(product.billing==='monthly'?'Request onboarding':'Request a quote');form.prepend(banner)}}).catch(()=>{});
}
showStep(knownDeliverable?1:0);
// In-page request links should land on the builder itself, including on phones.
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href="#start"]');
 if(!link)return;
 event.preventDefault();
 if(location.hash!=='#start')history.pushState(null,'','#start');
 requestAnimationFrame(()=>field('builder').scrollIntoView({behavior:'smooth',block:'start'}));
});
// Keep the focused field above the software keyboard on browsers with a visual viewport.
const keepFieldVisible=()=>{
 const active=document.activeElement,viewport=window.visualViewport;
 if(!viewport||!active||!form.contains(active)||!active.matches('input,textarea,select'))return;
 const bounds=active.getBoundingClientRect(),bottom=viewport.offsetTop+viewport.height;
 if(bounds.bottom>bottom-24)active.scrollIntoView({block:'center',behavior:'instant'});
};
form.addEventListener('focusin',()=>requestAnimationFrame(keepFieldVisible));
window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(keepFieldVisible));
// Portfolio cards are added after the browser's initial hash jump. Align the
// request form again once that content has its final height.
if(location.hash==='#start'||location.pathname==='/start'){
 const alignRequest=()=>requestAnimationFrame(()=>field('builder').scrollIntoView({behavior:'instant',block:'start'}));
 if(window.Project61PortfolioReady)alignRequest();
 else window.addEventListener('project61:portfolio-ready',alignRequest,{once:true});
 window.addEventListener('load',alignRequest,{once:true});
}
})();

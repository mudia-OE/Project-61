(()=>{
'use strict';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const worldData={
creative:{number:'03',title:'IDEAS<br>MADE VISIBLE.',description:'Visual concepts, design and motion built around the story you want to tell. From posters and campaign studies to edits and explainers, the details should be intentional and the process straightforward.',services:['Graphic design & poster concepts','Creative direction & campaign ideas','Reels, Shorts & social video','Story-first editing','Kinetic typography & motion graphics','Sound design & colour treatment'],projects:[['larry-bird','Larry Bird Anticipate Reel'],['switchback-campaign','Switchback campaign'],['cut','Automotive Motion Edit']]},
data:{number:'02',title:'FIND<br>THE SIGNAL.',description:'From messy spreadsheets to interpretable models, we connect the numbers to the question that matters. Careful methods, clear communication, and no invented certainty.',services:['Data cleaning & preparation','Python / R analysis','Interactive dashboards','Charts & data storytelling','Exploratory & statistical analysis','Practical predictive modelling'],projects:[['haliburton','Comeback Model'],['timemachine','NBA Time Machine'],['anticipate','Anticipate Research']]},
web:{number:'01',title:'DIGITAL<br>WITH A POINT.',description:'Distinctive websites should also be useful. We design and build responsive digital experiences that are clear, accessible and grounded in what the audience actually needs.',services:['Landing pages & portfolios','Editorial and content-driven sites','Responsive UI engineering','Interactive experiences','Performance & accessibility basics','Launch and hosting support'],projects:[['anticipate','Anticipate Research'],['switchback-web','Switchback website'],['project-61','Project 61 Studio']]},
software:{number:'04',title:'MAKE IT<br>FUNCTION.',description:'Small, thoughtfully scoped tools can solve large everyday frustrations. We translate workflows into practical applications, automations and custom scripts.',services:['Lightweight custom applications','Data workflow tooling','Browser-based utilities','Automation scripts','API connections where appropriate','Prototype-to-release support'],projects:[]}
};
const projectData={
 'larry-bird':{tag:'INDEPENDENT EDITORIAL / CREATIVE',title:'The Larry Bird Anticipate Reel',lead:'A short-form Anticipate editorial project about Larry Bird, shaped through research-led storytelling and editing.',stats:[['3,987','VIEWS'],['40s','AVERAGE WATCH TIME'],['53','SHARES'],['20','FOLLOWS']],sections:[['The work','An independently published Anticipate Reel using a short-form narrative, visual pacing and editorial editing. It was not a paid client commission.'],['Observed response','As of December 24, 2026, the Reel recorded 3,987 views from 3,185 viewers, 40 seconds average watch time, 20 follows, 122 likes, 16 comments, 53 shares, 10 saves and 4 reposts.'],['How to read the results','These are observed platform metrics for one editorial post. They are not a guaranteed client outcome and do not establish that editing alone caused the response.']],links:[['Read the case study','/work/larry-bird-reel'],['View the published Reel','https://www.instagram.com/p/DfRCwRwh_RR/']],note:'Independent Anticipate editorial project. Metrics supplied by the studio owner as of December 24, 2026.',service:'creative'},
haliburton:{tag:'INDEPENDENT ANALYTICS / DATA',title:'What does recovery look like in the numbers?',lead:'An interpretable model estimating Tyrese Haliburton’s potential per-36 production after an Achilles injury, built from a small set of historical NBA cases.',stats:[['23','HISTORICAL CASES'],['1.67','CROSS-VALIDATED MAE (COMBINED)'],['23.4','PROJECTED PTS PER 36'],['10.1','PROJECTED AST PER 36']],sections:[['Method','A ridge regression model estimates changes in points, assists and rebounds per 36 minutes. Leave-one-out cross-validation evaluates prediction error given the small historical sample.'],['Why this matters','The goal is not to pretend a projection is certainty. It is to show the inputs, method, uncertainty and practical limitations transparently.'],['Limitations','Historic cases are few and may not represent every recovery. Projections are model estimates, not observed post-injury outcomes.']],links:[['Explore source code','https://github.com/mudia-OE/Hali-Predict'],['View Anticipate','https://anticipate-peak.com/']],service:'data'},
anticipate:{tag:'INDEPENDENT PUBLICATION / WEB + DATA',title:'An editorial home for evidence-led basketball stories.',lead:'Anticipate is a live, independent research publication built to make statistical basketball stories accessible, memorable and visually engaging.',sections:[['The challenge','Combine long-form research, clear visual structure and recurring editorial releases into a website readers actually want to explore.'],['What was built','A responsive research-oriented website with a featured investigation, article pages, supporting visualizations and an organized archive.'],['Scope','This is an independent publication project, not evidence of a contracted client website.']],links:[['Visit live publication','https://anticipate-peak.com/']],service:'web'},
timemachine:{tag:'INDEPENDENT RESEARCH / DATA',title:'A statistical bridge between eras.',lead:'The NBA Time Machine compares historical basketball player profiles with a modern group using standardized statistical and physical distances.',sections:[['The approach','Variables are standardized against a reference population and combined into distance measures. A smaller distance indicates greater similarity under the chosen variables and weights.'],['Interpretation','Similarity is a modelling choice, not an objective identity. Results depend on metrics, sample inclusion, era differences and feature weighting.'],['Implementation','An R-based analysis with reproducible calculations and a reader-friendly research presentation.']],links:[['Explore the publication','https://anticipate-peak.com/']],service:'data'},
cut:{tag:'INDEPENDENT SHOWCASE / CREATIVE',title:'Automotive Motion Edit',lead:'A 29-second automotive editing study built around movement, pacing and colour.',sections:[['The edit','Timed cuts, transitions and colour treatment give the short montage its pace. It is an independent editing showcase, not a client commission.'],['Display status','The source footage and music are withheld from the public portfolio while display permission is confirmed.']],note:'Independent editing showcase. Source media withheld pending display-rights confirmation.',service:'creative'}
};
window.Project61={projectData,worldData,openProject,openWorld,registerPortfolio};
const mosaic=$('#mosaic'),detail=$('#world-detail'),tiles=$$('.world-tile');
const capabilityChoices={
 creative:['Graphic design','Poster or campaign concept','Short-form video','Cinematic edit','Motion graphics','Sound and colour'],
 data:['Data cleaning','Python or R scripts','Interactive dashboard','Charts and reports','Exploratory analysis','Statistical modelling'],
 web:['Website or landing page','Personal or business portfolio','Responsive implementation','Interactive experience','Responsive implementation','Publishing and deployment'],
 software:['Small web application','Data processing tool','Small web application','Workflow automation','API integration','Prototype and testing']
};
let selectedWorld=null,lastWorldTrigger=null,lastProjectTrigger=null,dialogOldHash=null;
function openWorld(id,opts={}){
 if(!worldData[id])return;
 if(selectedWorld===id&&!opts.force){closeWorld();return}
 const data=worldData[id];selectedWorld=id;
 lastWorldTrigger=$('[data-world="'+id+'"]');
 document.body.dataset.activeWorld=id;
 mosaic.classList.add('has-selected');
 tiles.forEach(t=>{const on=t.dataset.world===id;t.classList.toggle('is-selected',on);t.setAttribute('aria-expanded',String(on))});
 $('#detail-index').textContent='WORLD '+data.number+' / 04';
 $('#detail-title').innerHTML=data.title;
 $('#detail-description').textContent=data.description;
 $('#detail-services').innerHTML=data.services.map((s,i)=>'<a class="detail-service" href="/?service='+id+'&deliverable='+encodeURIComponent(capabilityChoices[id][i])+'#start" aria-label="Start a '+s+' project request">'+s+'</a>').join('');
 $('#detail-projects').innerHTML=data.projects.length?'<div class="related-work">'+data.projects.map(([slug,label])=>'<button type="button" data-related="'+slug+'">'+label+' ↗</button>').join(' ')+'</div>':'<p class="related-empty">Ask about a scoped software project.</p>';
 $('#detail-cta').setAttribute('href','#start');
 $('#service-guide-link').setAttribute('href','/services?world='+id);
 $('#detail-cta').dataset.service=id;
 detail.hidden=false;
 if(opts.scroll!==false){requestAnimationFrame(()=>detail.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'}))}
}
function closeWorld(){
 selectedWorld=null;detail.hidden=true;
 document.body.removeAttribute('data-active-world');mosaic.classList.remove('has-selected');
 tiles.forEach(t=>{t.classList.remove('is-selected');t.setAttribute('aria-expanded','false')});
 if(lastWorldTrigger)lastWorldTrigger.focus({preventScroll:true});
}
tiles.forEach(tile=>tile.addEventListener('click',()=>openWorld(tile.dataset.world)));
$('#close-world').addEventListener('click',closeWorld);
$('#detail-projects').addEventListener('click',e=>{const btn=e.target.closest('[data-related]');if(btn)openProject(btn.dataset.related)});
$('#detail-cta').addEventListener('click',()=>window.Project61Inquiry?.selectService(selectedWorld||'unsure'));
const workGrid=$('#project-grid'),viewAllWork=$('#view-all-work');
viewAllWork.addEventListener('click',()=>{const expanded=workGrid.classList.toggle('show-all');viewAllWork.setAttribute('aria-expanded',String(expanded));viewAllWork.innerHTML=expanded?'SHOW LESS WORK <span aria-hidden="true">↑</span>':'VIEW ALL WORK <span aria-hidden="true">↗</span>'});
$$('.work-filter').forEach(b=>b.addEventListener('click',()=>{
 const category=b.dataset.filter;
 viewAllWork.hidden=category!=='all';
 if(category!=='all'){workGrid.classList.add('show-all');viewAllWork.setAttribute('aria-expanded','true');viewAllWork.innerHTML='SHOW LESS WORK <span aria-hidden="true">↑</span>'}
 $$('.work-filter').forEach(x=>{const selected=x===b;x.classList.toggle('active',selected);x.setAttribute('aria-pressed',String(selected))});
 $$('.project-card').forEach(c=>c.hidden=category!=='all'&&!c.dataset.category.split(' ').includes(category));
 $('#work-empty').hidden=$$('.project-card').some(c=>!c.hidden);
}));
const modal=$('#project-dialog'),modalContent=$('#dialog-content');
const escapeHtml=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
function registerPortfolio(entries){
 const categories={Web:'web',Software:'software',Data:'data',Creative:'creative'};
 const kindLabel={published:'INDEPENDENT PUBLICATION',internal:'STUDIO WORK',concept:'ORIGINAL STUDIO CONCEPT'};
 const grid=$('#project-grid');
 entries.forEach(entry=>{
  const worlds=entry.categories.map(category=>categories[category]).filter(Boolean);
  const id=entry.id;
  const tag=(kindLabel[entry.kind]||'PORTFOLIO')+' / '+entry.categories.join(' + ').toUpperCase();
  const sections=[];
  if(id==='project-61')sections.push(['The work','Our own responsive portfolio, four-world identity and five-step project request flow. This is studio work, not a client commission.']);
  if(id==='switchback-web')sections.push(['What we built','A responsive website for a fictional landscaping service, with irrigation, yard cleanup and patio information, direct calls to action and a four-question quote-request demo.'],['Scope','This is an original studio concept with a fictional business and sample data. The quote form shows a demo confirmation; it does not send a customer request.']);
  if(id==='switchback-campaign')sections.push(['The artwork','Folajimi Bello completed the Spring Yard Cleanup campaign design. The supplied work includes a two-panel presentation layout and a vertical story design.'],['The motion piece','The supplied 15-second yard-cleanup video combines yard footage with a campaign end card. It is displayed with playback controls and no autoplay.'],['Context','Switchback Yard Co. is fictional. This is original studio campaign work, not a client commission or evidence of real customer results.']);
  const links=(entry.links||[]).map(link=>[link.label,link.url]);
  if(id==='anticipate')links.unshift(['Read Project 61 case study','/work/anticipate']);
  if(id==='switchback-web')links.push(['Read website case study','/work/switchback-web']);
  if(id==='switchback-campaign')links.unshift(['Read campaign case study','/work/switchback-campaign']);
  if(id==='project-61')links.push(['Explore this website','/#worlds']);
  const note=id==='anticipate'?'Independent research publication.':id==='switchback-campaign'?'Artwork by Folajimi Bello. Fictional campaign; video display rights confirmed by the studio owner.':id==='switchback-web'?'Original studio concept for a fictional business.':'Independent studio portfolio work.';
  const record={tag,title:entry.title,lead:entry.description,sections,links,note,service:worlds[0]||'unsure'};
  if(entry.gallery)record.gallery=entry.gallery;
  if(id==='switchback-campaign'){
   record.video='/portfolio-demos/media/switchback-spring-cleanup.mp4';
   record.poster='/portfolio-demos/media/switchback-campaign-story.webp';
   record.videoLabel='Switchback Spring Yard Cleanup campaign video';
  }
  projectData[id]=record;
  if(id==='anticipate'||id==='switchback-web'){
   const card=$('[data-project="'+id+'"]');
   card.dataset.category=worlds.join(' ');
   if(id==='anticipate'){
    $('.project-label',card).textContent='03 / INDEPENDENT PUBLICATION · WEB + DATA';
    $('.project-name',card).firstChild.textContent='Anticipate Research ';
   }
   $('.project-subtitle',card).textContent=entry.description;
  }else{
   const card=document.createElement('button');card.type='button';
   card.className='project-card';card.dataset.project=id;card.dataset.category=worlds.join(' ');
   const cover=entry.cover?'/portfolio-demos/'+entry.cover:null;
   const poster=cover?'<img src="'+escapeHtml(cover)+'" alt="'+escapeHtml(entry.gallery?.[0]?.alt||entry.title+' preview')+'" width="1440" height="960" decoding="async" loading="lazy">':'<span class="poster-giant">'+escapeHtml(entry.title).replace(/ /g,'<br>')+'</span>';
   card.innerHTML='<span class="project-poster poster-kit poster-kit-'+escapeHtml(worlds[0])+'">'+
    '<span class="poster-top">'+escapeHtml(tag)+'</span>'+poster+
    '<span class="poster-bottom">'+escapeHtml(entry.kind==='concept'?'FICTIONAL CONCEPT':'SELECTED WORK')+'</span></span>'+
    '<span class="project-info"><span class="project-label">'+escapeHtml(tag)+'</span><span class="project-name">'+escapeHtml(entry.title)+' <span aria-hidden="true">↗</span></span>'+
    '<span class="project-subtitle">'+escapeHtml(entry.description)+'</span><span class="project-chips">'+entry.categories.map(category=>'<span>'+escapeHtml(category)+'</span>').join('')+'</span></span>';
   grid.append(card);
  }
  worlds.forEach(world=>{if(!worldData[world].projects.some(([slug])=>slug===id))worldData[world].projects.push([id,entry.title])});
 });
 $('#project-count').textContent=String($$('.project-card').length).padStart(2,'0');
 $$('.work-filter').forEach(button=>{
  if(button.dataset.filter==='all')return;
  const total=$$('.project-card').filter(card=>card.dataset.category.split(' ').includes(button.dataset.filter)).length;
  let count=$('span',button);if(!count){count=document.createElement('span');button.append(' ',count)}
  count.textContent=String(total).padStart(2,'0');
 });
 const selected=$('.work-filter.active');if(selected&&selected.dataset.filter!=='all')selected.click();
 const hash=location.hash.startsWith('#project/')?decodeURIComponent(location.hash.slice(9)):null;
 if(hash&&projectData[hash])openProject(hash,{push:false});
 window.Project61PortfolioReady=true;
 window.dispatchEvent(new Event('project61:portfolio-ready'));
}
function openProject(slug,options={}){
 const p=projectData[slug];if(!p)return;
 lastProjectTrigger=document.activeElement;
 let html='<div class="dialog-body"><div class="dialog-category">'+escapeHtml(p.tag)+'</div><h2 id="dialog-title">'+escapeHtml(p.title)+'</h2><p class="dialog-lead">'+escapeHtml(p.lead)+'</p>';
 if(p.stats){html+='<div class="dialog-grid">'+p.stats.map(([n,label])=>'<div class="dialog-stat"><strong>'+escapeHtml(n)+'</strong><span>'+escapeHtml(label)+'</span></div>').join('')+'</div>'}
 if(p.video)html+='<video class="portfolio-video" controls playsinline preload="none" poster="'+escapeHtml(p.poster)+'" src="'+escapeHtml(p.video)+'" aria-label="'+escapeHtml(p.videoLabel||p.title)+'"></video>';
 html+=p.sections.map(([heading,body])=>'<h3 class="dialog-subhead">'+escapeHtml(heading)+'</h3><p class="dialog-paragraph">'+escapeHtml(body)+'</p>').join('');
 if(p.links){html+='<div class="dialog-links">'+p.links.map(([label,url])=>'<a href="'+escapeHtml(url)+'"'+(url.startsWith('/')?'':' target="_blank" rel="noopener noreferrer"')+'>'+escapeHtml(label)+' ↗</a>').join('')+'</div>'}
 if(p.gallery)html+='<div class="portfolio-gallery">'+p.gallery.map(({label,file,alt})=>'<figure><a href="/portfolio-demos/'+escapeHtml(file)+'" target="_blank" rel="noopener noreferrer" aria-label="Open full '+escapeHtml(label)+' artwork"><img src="/portfolio-demos/'+escapeHtml(file)+'" loading="lazy" decoding="async" alt="'+escapeHtml(alt)+'"></a><figcaption>'+escapeHtml(label)+'</figcaption></figure>').join('')+'</div>';
 html+='<div class="dialog-links"><a href="#start" data-project-inquiry>START A PROJECT ↗</a></div><p class="dialog-note">'+escapeHtml(p.note||'Part of Project 61’s independent portfolio. Results are contextualized and original demonstrations are clearly labelled.')+'</p></div>';
 modalContent.innerHTML=html;
 $('#dialog-tag').textContent=p.tag;
 if(!modal.open)modal.showModal();
 if(options.push!==false){dialogOldHash=location.hash;history.replaceState(null,'','#project/'+slug)}
}
function closeProject(){
 if(!modal.open)return;
 const video=$('video',modalContent);if(video)video.pause();
 modal.close();
 if(location.hash.startsWith('#project/'))history.replaceState(null,'',dialogOldHash||'#work');
 lastProjectTrigger?.focus?.({preventScroll:true});
}
$('#project-grid').addEventListener('click',e=>{const card=e.target.closest('[data-project]');if(card)openProject(card.dataset.project)});
modal.addEventListener('click',e=>{if(e.target.closest('[data-project-inquiry]')){const service=projectData[location.hash.slice(9)]?.service||'unsure';closeProject();window.Project61Inquiry?.selectService(service)}});
$('#dialog-close').addEventListener('click',closeProject);
modal.addEventListener('cancel',e=>{e.preventDefault();closeProject()});
modal.addEventListener('click',e=>{if(e.target===modal)closeProject()});
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#project/')){const slug=decodeURIComponent(location.hash.slice(9));if(projectData[slug])openProject(slug,{push:false})}});
const menuBtn=$('#menu-toggle'),mobile=$('#mobile-menu');
menuBtn.addEventListener('click',()=>{
 const open=mobile.hidden;mobile.hidden=!open;menuBtn.setAttribute('aria-expanded',String(open));menuBtn.setAttribute('aria-label',open?'Close menu':'Open menu');
});
$$('a',mobile).forEach(a=>a.addEventListener('click',()=>{mobile.hidden=true;menuBtn.setAttribute('aria-expanded','false');menuBtn.setAttribute('aria-label','Open menu')}));
const observer= 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}})},{threshold:.06}):null;
$$('.reveal').forEach(el=>{if(observer)observer.observe(el);else el.classList.add('visible')});
if(!reduced.matches&&window.matchMedia('(pointer:fine)').matches){
 tiles.forEach(tile=>{
  let frame=0;
  tile.addEventListener('pointermove',event=>{
   if(frame)return;
   const rect=tile.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;
   frame=requestAnimationFrame(()=>{tile.style.setProperty('--pointer-x',(x*10).toFixed(1)+'px');tile.style.setProperty('--pointer-y',(y*10).toFixed(1)+'px');frame=0});
  });
  tile.addEventListener('pointerleave',()=>{tile.style.removeProperty('--pointer-x');tile.style.removeProperty('--pointer-y')});
 });

 document.body.classList.add('has-pointer');let raf=0,last=null;
 window.addEventListener('pointermove',e=>{last=e;if(raf)return;raf=requestAnimationFrame(()=>{const aura=$('#cursor-aura');aura.style.left=last.clientX+'px';aura.style.top=last.clientY+'px';raf=0})},{passive:true});
}
$('#current-year').textContent=new Date().getFullYear();
setTimeout(()=>{
 if(location.hash.startsWith('#project/')){const slug=decodeURIComponent(location.hash.slice(9));if(projectData[slug])openProject(slug,{push:false})}
 else if(location.pathname==='/work'||location.pathname.startsWith('/work/')){if(location.pathname.startsWith('/work/')){const slug=location.pathname.split('/').filter(Boolean)[1];if(projectData[slug])openProject(slug,{push:false})}else $('#work').scrollIntoView({behavior:'instant'})}
 else if(location.pathname==='/start')$('#start').scrollIntoView({behavior:'instant'});
},100);
})();

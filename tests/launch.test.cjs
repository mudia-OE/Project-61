const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,'dist',p),'utf8');

test('production build requires a confirmed canonical origin',()=>{
 assert.throws(()=>execFileSync(process.execPath,['scripts/build.mjs'],{cwd:root,env:{...process.env,SITE_URL:'',BUILD_MODE:'',VERCEL_ENV:'production'},stdio:'pipe'}),/SITE_URL/);
});
test('built pages have crawlable content, unique canonicals and a matching sitemap',()=>{
 execFileSync(process.execPath,['scripts/build.mjs'],{cwd:root,env:{...process.env,SITE_URL:'https://studio.example.com',BUILD_MODE:'',VERCEL_ENV:'production'}});
 const paths=['/','/services','/services/web-design','/services/software-automation','/services/data-analytics','/services/creative-services','/work/anticipate','/work/larry-bird-reel','/work/switchback-web','/work/switchback-campaign','/billing','/terms','/refund-policy','/privacy'];
 const actual=['index.html','services.html',...['web-design','software-automation','data-analytics','creative-services'].map(x=>'services/'+x+'.html'),...['anticipate','larry-bird-reel','switchback-web','switchback-campaign'].map(x=>'work/'+x+'.html'),...['billing','terms','refund-policy','privacy'].map(x=>x+'.html')];
 const sitemap=read('sitemap.xml');
 actual.forEach((file,i)=>{
  const html=read(file),url='https://studio.example.com'+paths[i];
  assert.ok(html.includes(`<link rel="canonical" href="${url}">`),file+' canonical');
  assert.ok(sitemap.includes(`<loc>${url}</loc>`),file+' sitemap entry');
  assert.ok(html.includes('name="twitter:card"'),file+' social card');
  assert.ok(!html.includes('noindex'),file+' should be indexable');
 });
 assert.match(read('services.html'),/WEB DESIGN FOR SMALL BUSINESSES/);
 assert.match(read('services/web-design.html'),/REQUEST A QUOTE/);
 assert.match(read('work/anticipate.html'),/No traffic, revenue, conversion or ranking result is claimed/);
 assert.match(read('work/larry-bird-reel.html'),/3,987 views/);
 assert.match(read('work/switchback-web.html'),/VIEW LIVE DEMO/);
 assert.match(read('work/switchback-campaign.html'),/Folajimi Bello/);
 assert.ok(!fs.existsSync(path.join(root,'dist/portfolio-demos/media/automotive-edit.mp4')));
 for(const old of ['northline','forma','fieldwork','stockroom','pulse','market-lens'])assert.ok(!fs.existsSync(path.join(root,'dist/portfolio-demos',old+'.html')));
 assert.match(read('robots.txt'),/Sitemap: https:\/\/studio\.example\.com\/sitemap\.xml/);
 assert.equal((sitemap.match(/<loc>/g)||[]).length,actual.length);
});
test('preview build is blocked from search without using a temporary canonical host',()=>{
 execFileSync(process.execPath,['scripts/build.mjs'],{cwd:root,env:{...process.env,SITE_URL:'',BUILD_MODE:'preview',VERCEL_ENV:'preview'}});
 for(const file of ['index.html','services.html','services/web-design.html','work/anticipate.html','work/switchback-web.html']){
  assert.match(read(file),/name="robots" content="noindex,nofollow"/);
  assert.ok(!read(file).includes('rel="canonical"'));
 }
 assert.match(read('robots.txt'),/Disallow: \/$/m);
 assert.doesNotMatch(read('sitemap.xml'),/<loc>/);
});

import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const root=new URL('../',import.meta.url);
const read=f=>readFileSync(new URL(f,root),'utf8');
const {courses}=require('../lib/catalog.js');
const sitemap=read('sitemap.xml');
const cfg=JSON.parse(read('vercel.json'));
for(const c of courses){
 const slug='course-'+c.slug,html=read(slug+'.html');
 assert.ok(html.includes('https://www.allbeesolutions.com/'+slug));
 assert.ok(html.includes('₹'+c.price.toLocaleString('en-IN')),slug+' price matches catalogue');
 assert.ok(html.toLowerCase().includes(c.duration_days+' days'),slug+' duration matches catalogue');
 assert.ok(sitemap.includes('/'+slug+'</loc>'));
 assert.ok(cfg.rewrites.some(r=>r.source==='/'+slug&&r.destination==='/'+slug+'.html'));
 assert.ok(html.includes('/contact?course='+c.slug+'#contactForm'));
}
const limits={'assets/csp-style-index-1.css':165*1024,'assets/csp-index-1.js':80*1024,'assets/site-core.css':52*1024,'assets/allbee-assistant.js':18*1024,'assets/allbee-ai-mascot.webp':60*1024};
for(const [f,limit] of Object.entries(limits))assert.ok(statSync(new URL(f,root)).size<=limit,f+' source asset budget');
assert.equal(JSON.parse(read('site.webmanifest')).shortcuts.length,4);
assert.ok(read('assets/lead-form.js').includes('field.disabled'));
console.log('Six course price/duration/route checks, manifest shortcuts and five source-asset budgets PASS');

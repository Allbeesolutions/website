#!/usr/bin/env node
// True mobile CSS viewport regression via Chrome DevTools, with external network blocked.
// Existing strict-CSP tests separately cover execution policy.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,readFileSync,existsSync,rmSync,readdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import http from 'node:http';
const root=path.resolve(import.meta.dirname,'..');
const chrome=[process.env.CHROME,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser'].find(x=>x&&existsSync(x));
assert.ok(chrome,'Chrome is required for mobile-layout checks');
assert.equal(typeof WebSocket,'function','Node.js 22+ is required for CDP WebSocket');
const profile=mkdtempSync(path.join(tmpdir(),'allbee-mobile-layout-'));
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
 try{
  const route=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(route.startsWith('/api/')){
   res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(route==='/api/health'?{ok:true,ready:false,checks:{razorpay:false,webhook:false,appsScript:true}}:{ok:true,rows:[],reviews:[]}));return;
  }
  let file=path.resolve(root,'.'+(route==='/'?'/index.html':route));
  if(!file.startsWith(root+path.sep))throw Error('invalid path');
  if(!existsSync(file)&&existsSync(file+'.html'))file+='.html';
  const data=readFileSync(file);
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});
  res.end(data);
 }catch{if(!res.headersSent)res.writeHead(404);if(!res.writableEnded)res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const proc=spawn(chrome,['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
let browserLog='',browserError=null;
proc.stderr.on('data',chunk=>{browserLog=(browserLog+String(chunk)).slice(-6000);});
proc.on('error',err=>{browserError=err;});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
let ws,serial=0,checks=0;const pending=new Map(),failures=[];
try{
 const portFile=path.join(profile,'DevToolsActivePort');
 const startupDeadline=Date.now()+45000;
 while(!existsSync(portFile)&&Date.now()<startupDeadline){
  if(browserError||proc.exitCode!==null)throw new Error('Chrome startup failed: '+(browserError||proc.exitCode)+'\n'+browserLog);
  await delay(150);
 }
 assert.ok(existsSync(portFile),'Chrome DevTools startup timed out after 45s\n'+browserLog);
 const port=readFileSync(portFile,'utf8').split('\n')[0];
 const target=(await(await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(t=>t.type==='page');
 assert.ok(target,'Chrome page target');
 ws=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});
 ws.onmessage=e=>{const d=JSON.parse(e.data);if(pending.has(d.id)){const {r,j,timer}=pending.get(d.id);pending.delete(d.id);clearTimeout(timer);d.error?j(Error(JSON.stringify(d.error))):r(d.result);}};
 const cmd=(method,params={})=>new Promise((r,j)=>{const id=++serial;const timer=setTimeout(()=>{pending.delete(id);j(Error('CDP timed out: '+method));},12000);pending.set(id,{r,j,timer});ws.send(JSON.stringify({id,method,params}));});
 async function evaluate(expression){
  const r=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||'Browser expression failed');
  return r.result.value;
 }
 await cmd('Page.enable');await cmd('Network.enable');
 await cmd('Network.setBlockedURLs',{urls:['https://*','http://fonts*']});
 await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 const pages=readdirSync(root).filter(x=>x.endsWith('.html')&&!x.startsWith('google21')&&(!process.env.MOBILE_PAGE||x===process.env.MOBILE_PAGE));
 const widths=(process.env.MOBILE_WIDTHS||'320,375,390,414,430,768,820').split(',').map(Number);
 for(const width of widths){
  await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:2,mobile:true});
  await cmd('Emulation.setTouchEmulationEnabled',{enabled:true});
  for(const page of pages){
   const url='http://127.0.0.1:'+server.address().port+'/'+page;
   try{
    await cmd('Page.navigate',{url});let loaded=false;
    for(let i=0;i<80;i++){if(await evaluate('document.readyState+" "+location.pathname')==='complete /'+page){loaded=true;break;}await delay(50);}
    assert.ok(loaded,'page did not finish loading');
    const result=await evaluate(`(async()=>{
     const errors=[],w=innerWidth,expected=${width};
     const visible=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&!e.closest('[hidden]');};
     const check=(ok,msg)=>{if(!ok)errors.push(msg);};
     const bounds=e=>{const r=e.getBoundingClientRect();return r.left>=-2&&r.right<=w+2;};
     const gridCount=e=>getComputedStyle(e).gridTemplateColumns.split(' ').filter(x=>x.endsWith('px')).length;
     const clipped=e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+5;
     check(w===expected,'actual CSS viewport '+w+' != '+expected);
     check(document.documentElement.scrollWidth<=w+2,'document horizontal overflow');
     check(document.body.textContent.trim().length>100,'missing page content');
     for(const grid of document.querySelectorAll('.srv-grid,.why-grid')){
       if(!visible(grid))continue;
       check(gridCount(grid)===(w<=600?1:2),'incorrect card grid '+grid.className+' '+getComputedStyle(grid).gridTemplateColumns);
       for(const card of grid.children){
        if(!visible(card))continue;
        check(bounds(card),'card outside viewport');
        for(const el of card.querySelectorAll('h2,h3,h4,p,.srv-who,.srv-price,.srv-cta')){
         if(visible(el))check(!clipped(el),'clipped card content: '+el.textContent.trim().slice(0,50));
        }
       }
     }
     if(location.pathname==='/about.html'&&w<=820){
      const card=document.querySelector('.tg-panel--haji');
      const img=card.querySelector('.tg-img'),name=card.querySelector('.tg-name'),social=card.querySelector('.tg-instagram-link');
      card.classList.add('is-open');
      img.loading='eager'; await img.decode(); await document.fonts.ready;
      const r=card.getBoundingClientRect(),im=img.getBoundingClientRect(),ns=getComputedStyle(name),ss=getComputedStyle(social);
      const range=document.createRange();range.selectNodeContents(name);
      check(img.naturalWidth===1122&&img.naturalHeight===898,'original portrait missing');
      check(im.height<r.height&&getComputedStyle(img).objectFit==='contain','portrait not zoomed out');
      check(Math.abs(im.bottom-r.bottom)<1&&getComputedStyle(img).objectPosition==='50% 100%','portrait not anchored to card bottom');
      check(Math.abs(im.height-r.height*.88)<1,'approved portrait scale changed');
      check(getComputedStyle(card,'::before').backgroundImage.includes('haji-team-portrait-20261002.webp'),'original background edge missing');
      check(ns.whiteSpace==='nowrap'&&range.getBoundingClientRect().width<=name.clientWidth+1,'full founder name clips');
      check(parseFloat(ss.width)===30&&parseFloat(ss.top)===8&&parseFloat(ss.right)===8,'Instagram icon not compact');
      check(card.querySelector('.tg-role').textContent==='Co-Founder & CFO'&&card.querySelector('.tg-qual').textContent==='BBA(fs), LLB(Hons)','founder caption changed');
      card.classList.remove('is-open');
     }
     if(location.pathname==='/about.html'&&w>820){
      const card=document.querySelector('.tg-panel--haji'),img=card.querySelector('.tg-img'),social=card.querySelector('.tg-instagram-link');
      const is=getComputedStyle(img),ss=getComputedStyle(social);
      check(parseFloat(is.width)>=575&&Math.abs(parseFloat(is.height)-card.clientHeight)<1,'desktop portrait framing changed');
      check(parseFloat(ss.width)===44&&parseFloat(ss.top)===18&&parseFloat(ss.right)===18,'desktop Instagram sizing changed');
     }
     const home=location.pathname==='/index.html';
     if(home&&w<=820){
      const split=document.querySelector('[data-ab-style="s0088"]');
      check(!!split&&gridCount(split)===1,'home invitation showcase not stacked');
     }
     if(location.pathname==='/courses.html'&&w<=600){
      for(const el of document.querySelectorAll('[data-ab-style="s0087"],[data-ab-style="s0089"]'))check(gridCount(el)===1,'classroom gallery not stacked');
     }
     if(location.pathname==='/portfolio.html'){
      const search=document.querySelector('#pf-search'), count=document.querySelector('#pf-result-count');
      check(!!search&&!!count,'portfolio search available');
      search.value='zzzz-no-project-999';search.dispatchEvent(new Event('input'));
      check(count.textContent.startsWith('0 '),'portfolio empty search result');
      search.value='';search.dispatchEvent(new Event('input'));
      check(document.querySelectorAll('#pf-grid .pf-card').length>0,'portfolio search reset');
     }
     for(const details of document.querySelectorAll('.ab-package-compare')){
      details.open=true;check(bounds(details),'package comparison overflow');check(document.documentElement.scrollWidth<=w+2,'comparison table escapes mobile viewport');details.open=false;
     }
     if(location.pathname==='/order.html'){
      const el=document.querySelector('#evGrid');
      if(w<=520)check(!!el&&gridCount(el)===2,'event choices not arranged in two columns');
      for(const item of el.children)if(visible(item))check(!clipped(item)&&bounds(item),'event choice clipped');
      const choice=el.querySelector('.ev');
      check(choice&&choice.getAttribute('role')==='button'&&choice.tabIndex===0,'keyboard event choice unavailable');
      choice.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
      check(choice.classList.contains('sel')&&choice.getAttribute('aria-pressed')==='true','keyboard event selection failed');
      document.getElementById('nextBtn').click();
      const format=document.querySelector('#typeGrid .opt');format.dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}));
      check(format.getAttribute('aria-pressed')==='true','keyboard format selection failed');
      document.getElementById('nextBtn').click();
      const pkg=document.querySelector('#pkgGrid .opt');pkg.click();
      check(pkg.getAttribute('aria-pressed')==='true','package selection failed');
      document.getElementById('nextBtn').click();
      const form=document.getElementById('custForm');form.name.value='Synthetic Check';form.mobile.value='9000000000';
      document.getElementById('nextBtn').click();document.getElementById('nextBtn').click();
      for(let i=0;i<12&&!document.getElementById('payBtn').textContent.includes('Save Order Request');i++)await new Promise(r=>setTimeout(r,50));
      check(document.getElementById('payBtn').textContent.includes('Save Order Request'),'disabled gateway must offer request not payment');
      check(visible(document.getElementById('payBtn'))&&bounds(document.getElementById('payBtn')),'confirmation CTA outside viewport');
      // Never submit the order or any actual customer information.
     }
     if(location.pathname==='/contact.html'){
      const interest=document.getElementById('c-interest'),fields=document.getElementById('quote-requirements');
      interest.value='Website Development';interest.dispatchEvent(new Event('change'));
      check(!fields.hidden&&visible(fields)&&bounds(fields),'project requirements unavailable');
      check([...fields.querySelectorAll('select')].every(e=>!e.disabled),'project fields disabled');
      interest.value='APN Partnership';interest.dispatchEvent(new Event('change'));
      check(fields.hidden&&[...fields.querySelectorAll('select')].every(e=>e.disabled),'unrelated enquiry exposes project fields');
     }
     if(location.pathname==='/invitation-samples.html'){
      const grid=document.getElementById('catGrid');
      const save=grid.querySelector('[data-save-id]');
      const id=save.dataset.saveId;
      const key='allbee-invitation-favorites-v1';
      if(save.getAttribute('aria-pressed')==='true')save.click();
      save.click();
      check(save.getAttribute('aria-pressed')==='true'&&JSON.parse(localStorage.getItem(key)).includes(id),'local favorites not saved');
      const favoriteFilter=document.getElementById('catSaved');
      favoriteFilter.click();
      check(grid.querySelectorAll('.is-card').length===1,'saved-only filtering failed');
      favoriteFilter.click();
      const choices=[...grid.querySelectorAll('[data-compare-id]')];
      choices[0].click();choices[1].click();choices[2].click();
      check(choices[2].getAttribute('aria-pressed')==='false','comparison exceeded two designs');
      document.getElementById('catCompareOpen').click();
      const panel=document.getElementById('catComparison');
      check(visible(panel)&&bounds(panel)&&panel.querySelectorAll('article').length===2,'comparison panel invalid');
      document.getElementById('catCompareClear').click();
      check(panel.hidden,'clear comparison failed');
      grid.querySelector('[data-save-id="'+id+'"]').click();
      check(!JSON.parse(localStorage.getItem(key)).includes(id),'favorite removal failed');
     }
     if(location.pathname.endsWith('-invitations.html')){
      const laptop=document.querySelector('.laptop');if(laptop&&visible(laptop))check(bounds(laptop),'category preview outside viewport');
      if(/housewarming-|business-launch-/.test(location.pathname)){
       const grid=document.querySelector('.grid');check(grid&&grid.querySelectorAll(':scope > article.cat-card').length>=3,'collection cards outside grid');
      }
     }
     if(w<=768){
      const burger=document.querySelector('.hamburger'),menu=document.getElementById('mobileMenu');
      if(burger&&menu&&visible(burger)){
       check(bounds(burger),'hamburger outside viewport');
       burger.click();check(menu.classList.contains('open')&&burger.getAttribute('aria-expanded')==='true','mobile menu did not open');
       burger.click();check(!menu.classList.contains('open'),'mobile menu did not close');
      }
      const brand=document.querySelector('.nav-logo');
      if(brand&&visible(brand))check(bounds(brand),'navigation brand outside viewport');
     }
     if(home){
      const consent=document.getElementById('allbee-analytics-choice');
      if(consent){const no=[...consent.querySelectorAll('button')].find(x=>x.textContent==='No thanks');no?.click();}
      const open=document.querySelector('[data-csp-click="open-modal"]'),close=document.querySelector('[data-csp-click="close-modal"]');
      if(open&&close){open.click();const modal=document.querySelector('#enrollModal .modal');check(!!modal&&visible(modal)&&bounds(modal),'quote form outside viewport');close.click();}
      const btn=document.querySelector('#allbee-assistant #chatBtn'),chat=document.querySelector('#allbee-assistant #chatWindow');
      const privacy=document.getElementById('allbee-analytics-manage');
      if(btn&&chat){
       if(privacy&&visible(privacy)&&visible(btn)&&w<=600){
        const a=privacy.getBoundingClientRect(),b=btn.getBoundingClientRect();
        check(a.right<=b.left+1||a.left>=b.right-1||a.bottom<=b.top+1||a.top>=b.bottom-1,'privacy/assistant overlap');
       }
       btn.click();check(visible(chat)&&bounds(chat),'assistant panel outside viewport');
       chat.querySelector('.ab-close')?.click();check(chat.hidden,'assistant panel did not close');
      }
     }
     return errors;
    })()`);
    assert.deepEqual(result,[]);
    checks++;
   }catch(e){failures.push(width+' '+page+': '+e.message);console.error(failures.at(-1));}
  }
  console.log('Viewport '+width+'px: '+pages.length+' public pages checked');
 }
 assert.equal(failures.length,0,failures.join('\n'));
 console.log('True mobile layout: '+checks+' page/viewport pairs PASS');
}finally{
 for(const {timer} of pending.values())clearTimeout(timer);
 ws?.close();proc.kill();server.close();
 if(proc.exitCode===null&&proc.signalCode===null)await Promise.race([new Promise(r=>proc.once('exit',r)),delay(1000)]);
 rmSync(profile,{recursive:true,force:true,maxRetries:4,retryDelay:150});
}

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
   res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:true,rows:[],reviews:[]}));return;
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
const proc=spawn(chrome,['--headless=new','--no-sandbox','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--disable-background-networking','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:'ignore'});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
let ws,serial=0,checks=0;const pending=new Map(),failures=[];
try{
 for(let i=0;i<150&&!existsSync(path.join(profile,'DevToolsActivePort'));i++)await delay(80);
 const port=readFileSync(path.join(profile,'DevToolsActivePort'),'utf8').split('\n')[0];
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
 const pages=readdirSync(root).filter(x=>x.endsWith('.html')&&!x.startsWith('google21'));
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
     const home=location.pathname==='/index.html';
     if(home&&w<=820){
      const split=document.querySelector('[data-ab-style="s0088"]');
      check(!!split&&gridCount(split)===1,'home invitation showcase not stacked');
     }
     if(location.pathname==='/courses.html'&&w<=600){
      for(const el of document.querySelectorAll('[data-ab-style="s0087"],[data-ab-style="s0089"]'))check(gridCount(el)===1,'classroom gallery not stacked');
     }
     if(location.pathname==='/order.html'&&w<=520){
      const el=document.querySelector('#evGrid');check(!!el&&gridCount(el)===2,'event choices not arranged in two columns');
      for(const item of el.children)if(visible(item))check(!clipped(item)&&bounds(item),'event choice clipped');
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

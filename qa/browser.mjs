import { chromium } from 'playwright';
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const html=await readFile('index.html','utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(js);
const sections=['hero','promise','journey','rates','dispatch','faq'];
const server=createServer((req,res)=>{if(req.url==='/favicon.ico'){res.writeHead(204);res.end();return;}res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const url='http://127.0.0.1:'+server.address().port;const out=resolve('qa-output');await mkdir(out,{recursive:true});
let browser;
try {
browser=await chromium.launch({headless:true});
for(const [width,height] of [[320,568],[390,844],[640,900],[768,1024],[1024,768],[1440,900],[844,390]]){
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url,{waitUntil:'domcontentloaded'});await page.evaluate(()=>document.fonts.ready);
 assert.equal(await page.locator('h1').count(),1);assert.deepEqual(errors,[]);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+width);
 await page.screenshot({path:out+'/full-'+width+'x'+height+'.png',fullPage:true});
 if(width===320||width===390)for(const id of sections)await page.locator('#'+id).screenshot({path:out+'/'+id+'-'+width+'.png'});
 await page.locator('[data-step="1"]').click();assert.equal(await page.locator('#elapsed').innerText(),'13:00');
 await page.locator('[data-step="3"]').click();assert.equal(await page.locator('#elapsed').innerText(),'48:00');
 await page.locator('[data-step="0"]').click();assert.equal(await page.locator('#elapsed').innerText(),'00:00');
 await page.locator('#distance').selectOption('crossing');assert.equal(await page.locator('#estimate').innerText(),'$22');
 await page.locator('#pickup').fill('North district');await page.locator('#dropoff').fill('Old town');
 await page.locator('button[type=submit]').click();assert.match(await page.locator('#slip').inputValue(),/SAMPLE ONLY/);assert.match(await page.locator('#slip').inputValue(),/\$22/);
 await page.locator('summary').first().click();assert.ok(await page.locator('details').first().getAttribute('open')!==null);
 assert.deepEqual(errors,[]);await page.close();console.log('PASS geometry and actions:',width,height);
}
const motion=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
await motion.goto(url,{waitUntil:'domcontentloaded'});
for(const [id,t] of [['stop-request','00:00'],['stop-handoff','48:00'],['stop-request','00:00']]){
 await motion.locator('#'+id).evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));await motion.waitForTimeout(150);assert.equal(await motion.locator('#elapsed').innerText(),t);
 await motion.screenshot({path:out+'/motion-'+id+'-'+t.replace(':','')+'.png'});
}
await motion.close();
const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await nojs.goto(url);assert.equal(await nojs.locator('main section').count(),6);assert.ok(await nojs.locator('#pickup').isDisabled());await nojs.screenshot({path:out+'/no-js.png',fullPage:true});await nojs.close();
const text=await browser.newPage({viewport:{width:320,height:720},reducedMotion:'reduce'});await text.route('https://fonts.googleapis.com/**',r=>r.abort());await text.route('https://fonts.gstatic.com/**',r=>r.abort());await text.goto(url);await text.screenshot({path:out+'/font-fallback.png',fullPage:true});await text.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});await text.screenshot({path:out+'/text-spacing.png',fullPage:true});await text.addStyleTag({content:'html{font-size:200%!important}'});await text.screenshot({path:out+'/text-resize-200.png',fullPage:true});await text.close();
console.log('Automated checks complete. Inspect screenshots manually; this is not an accessibility certification.');
}finally{await browser?.close();server.close();}

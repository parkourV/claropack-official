import puppeteer from 'puppeteer-core'
import {preview} from 'vite'
import {existsSync} from 'node:fs'
import assert from 'node:assert/strict'
const executablePath=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium'].find(p=>p&&existsSync(p))
const server=await preview({preview:{host:'127.0.0.1',port:4397,strictPort:true}})
const base='http://127.0.0.1:4397'
const browser=await puppeteer.launch({executablePath,headless:true})
try{
 const page=await browser.newPage()
 const errors=[]
 let outcome=503, requests=[]
 page.on('pageerror',e=>errors.push(new URL(page.url()).pathname+" "+e.message.slice(0,27)))
 page.on('console',m=>{if(m.type()==='error' && /react|hydration|Minified/i.test(m.text())) errors.push(m.text())})
 await page.setRequestInterception(true)
 page.on('request',r=>{
   if(r.url().startsWith(base+'/api/inquir') || r.url().includes('.supabase.co/rest/v1/inquiries')){
     if(r.method()==='POST') requests.push(r.postData())
     return r.respond({status:r.method()==='OPTIONS'?200:outcome,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST,OPTIONS'},contentType:'application/json',body:JSON.stringify({ok:outcome===201,request_id:JSON.parse(r.postData()||'{}').request_id})})
   }
   if(r.url().startsWith(base+'/')||r.url().startsWith('data:'))return r.continue()
   return r.respond({status:200,contentType:'image/gif',body:Buffer.from('R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=','base64')})
 })
 async function visit(url){
   await page.goto(base+url,{waitUntil:'domcontentloaded'})
   await page.waitForSelector('main h1')
   await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done))))
   const [w,n]=await page.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.querySelectorAll('script[type="application/ld+json"]').length])
   assert.equal(n,1,url+' schema')
   if(w>1)errors.push('overflow '+url+' '+w)
 }
 for (const width of [375,1366]) {
   await page.setViewport({width,height:840})
   for (const u of ['/','/custom-printed-cups/','/bubble-tea-cups/','/products/','/food-packaging/','/blog/cup-lid-compatibility-guide/','/blog/bubble-tea-cup-sizes-guide/','/products/injection-pp-cups/','/products/pet-cold-cups/']){
     await visit(u)
     if(u==='/custom-printed-cups/'){
       await page.select('#print-model','95-500 PET')
       await page.$eval('[name=print-type][value=full-color]',e=>e.click())
       await page.click('main a[href*="print=full-color"]')
       await page.waitForSelector('.quote-choice')
       assert.equal(await page.$eval('select[name=print]',e=>e.value),'full-color')
       assert.match(await page.$eval('.quote-alternatives a',e=>decodeURIComponent(e.href)),/Full-color design/)
     }
     if(u==='/blog/cup-lid-compatibility-guide/') {
       assert.ok(await page.$('.lid-actions a[href*="intent=sample"]'))
       assert.ok(await page.$('.lid-actions a[href*="category=lids"]:not([href*="intent=sample"])'))
     } else if(u.includes('guide/')) assert.ok(await page.$('.guide-samples a'))
     if(u==='/products/pet-cold-cups/'){
       await page.select('.catalog-filters select','95 mm')
       assert.equal(await page.$$eval('.catalog-table tbody tr',rows=>rows.length),6)
       await page.click('main a[href^="/contact/"][href*="95-500"]')
       await page.waitForSelector('.quote-choice',{timeout:3500})
       assert.match(await page.$eval('.quote-choice',e=>e.innerText),/95-500 PET/)
     }
   }
   await visit('/blog/bubble-tea-cup-sizes-guide/#carton-planner')
   const choices='.cp-column select'
   assert.equal(await page.$$eval('.cp-column:first-child option',rows=>rows.length),96)
   assert.equal(await page.$eval('.cp-action',a=>new URL(a.href).searchParams.has('qty')),false)
   assert.deepEqual(await page.$$eval(choices,els=>els.map(e=>e.value)),['95-500 PET','95-700 PET'])
   if(process.env.CP_CAPTURE) await (await page.$('#carton-planner')).screenshot({path:'../planner-'+width+'.png'})
   await page.select(choices,'95-500 U PP')
   await page.focus('.cp-plan input')
   await page.keyboard.down('Control');await page.keyboard.press('a');await page.keyboard.up('Control')
   await page.keyboard.type('0')
   assert.equal(await page.$('.cp-action'),null)
   await page.focus('.cp-plan input')
   await page.keyboard.down('Control');await page.keyboard.press('a');await page.keyboard.up('Control')
   await page.keyboard.type('5,801')
   assert.match(await page.$eval('.cp-math',e=>e.innerText),/12 cartons[\s\S]*199 extra/)
   await page.click('.cp-action')
   await page.waitForSelector('.quote-choice')
   assert.equal(await page.$eval('input[name=quantity]',e=>e.value),'5801')
   await page.select('select[name=closure]','Sealing film')
   assert.match(await page.$eval('.packing-note',e=>e.textContent),/199 extra/)
   await page.type('[name=name]','Carton QA')
   await page.type('[name=email]','local@example.invalid')
   outcome=201
   await page.click('.quote-send')
   await page.waitForSelector('.form-success',{timeout:5000})
   const actual=JSON.parse(requests.at(-1))
   assert.equal(actual.quantity,'5801')
   assert.equal(actual.source,'bubble-tea-cup-sizes-guide')
   assert.equal(actual.model,'95-500 U PP')
   for (const part of ['Via cup carton calculator','199 extra','Sealing film']) assert.ok(actual.message.includes(part))
   await visit('/contact/?model=92-500%20PET&via=carton&qty=-10')
   await page.waitForSelector('.quote-choice .rim-note')
   assert.equal(await page.$eval('input[name=quantity]',e=>e.value),'')
   await visit('/blog/')
   await visit('/blog/plastic-cup-oz-to-ml-chart/')
   const finder='.size-trial'
   const fld='.trial-fields input'
   const enterOz=async value=>{
     await page.focus(fld)
     await page.keyboard.down('Control');await page.keyboard.press('a');await page.keyboard.up('Control')
     await page.keyboard.type(value)
   }
   assert.match(await page.$eval(finder,e=>e.innerText),/494 mL/)
   await enterOz('0')
   assert.equal(await page.$('.trial-row'),null)
   await enterOz('55')
   assert.match(await page.$eval(finder,e=>e.innerText),/No listed drink cup/)
   await enterOz('24')
   assert.match(await page.$eval(finder,e=>e.innerText),/730 mL/)
   assert.match(await page.$eval(finder,e=>e.innerText),/95-750 Flat-Bottom PP/)
   if(process.env.CP_CAPTURE) await (await page.$(finder)).screenshot({path:'../finder-'+width+'.png'})
   await page.click('.trial-row:last-child a')
   await page.waitForSelector('.quote-choice')
   assert.match(await page.$eval('.quote-choice',e=>e.textContent),/95-750 Flat-Bottom PP/)
   assert.match(await page.$eval('[name=message]',e=>e.value),/24 US fl oz.*20 mL/)
   await page.type('[name=name]','Sizing QA')
   await page.type('[name=email]','local@example.invalid')
   outcome=201
   await page.click('.quote-send')
   await page.waitForSelector('.form-success',{timeout:5000})
   const record=JSON.parse(requests.at(-1))
   assert.equal(record.source,'plastic-cup-oz-to-ml-chart')
   assert.equal(record.inquiry_type,'Sample Request')
   assert.match(record.message,/24 US fl oz.*20 mL/)
   for (const [slug,target] of [['pe-vs-pla-lined-paper-bowls','paper bowls'],['pet-vs-pla-cold-cups','cold cups']]){
     await visit('/blog/'+slug+'/')
     assert.equal(await page.$$eval('.guide-sources a',els=>els.length),2)
     await page.click('.guide-samples__links a')
     await page.waitForFunction(target=>document.querySelector('[name=message]')?.value.includes(target),{timeout:3500},target)
     if (target==='paper bowls') assert.equal(await page.$eval('[name=category]',e=>e.value),'food')
   }
   await visit('/contact/?from=bubble-tea-cup-sizes-guide&model=95-500%20U%20PP&intent=sample')
   await page.waitForSelector('.quote-choice')
   await page.type('[name=message]','Lids & print')
   await page.type('[name=quantity]','5800')
   for(const draft of await page.$$eval('.quote-alternatives a',a=>a.map(x=>x.href))){
     const url=new URL(draft)
     const text=url.searchParams.get('body')||url.searchParams.get('text')
     assert.ok(['95-500 U PP','Sample Request','Lids & print','5800','bubble-tea-cup-sizes-guide'].every(k=>text.includes(k)))
   }
   if(await page.$('.quote-send')){
     outcome=503
     await page.type('[name=name]','Local QA')
     await page.type('[name=email]','test@example.invalid')
     await page.click('.quote-send')
     await page.waitForSelector('form [role="alert"]',{timeout:4000})
     assert.equal(await page.$eval('[name=quantity]',e=>e.value),'5800')
     outcome=201
     await page.click('.quote-send')
     await page.waitForSelector('.form-success',{timeout:5000})
     assert.equal(requests.at(-1),requests.at(-2))
     assert.equal(JSON.parse(requests.at(-1)).source,'bubble-tea-cup-sizes-guide')
     assert.ok(requests.at(-1).includes('95-500 U PP'))
   }
   await visit('/contact/?category=food&item=bowls&from=food-packaging')
   await page.waitForFunction(()=>document.querySelector('[name=packagingType]')?.selectedOptions[0].textContent==='Paper bowls',{timeout:3000})
   await visit('/contact/?model=unknown&from=Unknown')
   assert.equal(await page.$('[name=packagingType]'),null)
   assert.equal(await page.$('.quote-choice'),null)
   console.log('Passed',width,'px')
 }
 console.log('Simulated database calls:',requests.length)
 assert.deepEqual([...new Set(errors)],[])
}finally{await browser.close();server.httpServer.close()}



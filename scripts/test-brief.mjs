// Run against the existing dist/ with: node scripts/test-brief.mjs
// Set CHROME_PATH if Chrome or Edge is installed in a nonstandard location.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {existsSync} from 'node:fs'
import {createServer} from 'node:net'
import {fileURLToPath} from 'node:url'
import puppeteer from 'puppeteer-core'

const root=fileURLToPath(new URL('../',import.meta.url))
const chrome=[process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser'
].find(path=>path && existsSync(path))
assert.ok(chrome,'Set CHROME_PATH to a Chrome or Edge executable')
assert.ok(existsSync(new URL('../dist/index.html',import.meta.url)),'An existing dist/ is required')
const port=await new Promise((resolve,reject)=>{
  const server=createServer()
  server.once('error',reject)
  server.listen(0,'127.0.0.1',()=>{const port=server.address().port;server.close(()=>resolve(port))})
})
const origin='http://127.0.0.1:'+port
const preview=spawn(process.execPath,[fileURLToPath(new URL('../node_modules/vite/bin/vite.js',import.meta.url)),
  'preview','--host','127.0.0.1','--port',String(port),'--strictPort'],{cwd:root,stdio:'ignore'})
let browser
try {
  let available=false
  for(let attempt=0;attempt<100;attempt++){
    try {if((await fetch(origin+'/contact/')).ok){available=true;break}} catch {}
    if(preview.exitCode!==null) break
    await new Promise(resolve=>setTimeout(resolve,200))
  }
  assert.ok(available,'Vite preview did not start')
  browser=await puppeteer.launch({executablePath:chrome,headless:true,args:['--disable-dev-shm-usage']})
  const page=await browser.newPage()
  page.setDefaultTimeout(5000)
  const requests=[]
  await page.setRequestInterception(true)
  page.on('request',request=>{
    if(request.url()===origin+'/api/inquiries' && request.method()==='POST'){
      const payload=JSON.parse(request.postData())
      requests.push(payload)
      request.respond({status:201,contentType:'application/json',body:JSON.stringify({ok:true,request_id:payload.request_id})})
    } else if(request.url().startsWith(origin+'/') || request.url().startsWith('data:')) request.continue()
    else request.abort()
  })
  const visit=async path=>{await page.goto(origin+path,{waitUntil:'domcontentloaded'});await page.waitForSelector('form.inquiry-form')}
  const select=async (name,value)=>page.select('[name="'+name+'"]',value)
  const fill=async (name,value)=>{
    const selector='[name="'+name+'"]'
    await page.waitForSelector(selector)
    await page.$eval(selector,(el,v)=>{
      const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set
      setter.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))
    },value)
  }
  const exists=selector=>page.$(selector).then(Boolean)
  const draft=()=>page.$eval('.quote-alternatives a[href^="mailto:"]',el=>decodeURIComponent(el.getAttribute('href')))
  const whatsapp=()=>page.$eval('.quote-alternatives a[href*="wa.me/"]',el=>decodeURIComponent(el.getAttribute('href')))

  await visit('/contact/?category=lids&closure=Sealing+film')
  await page.waitForFunction(()=>document.querySelector('[name=closure]')?.value==='Sealing film')
  await fill('rim','95 mm')
  await fill('machine','Test sealer X1')
  for(const content of [await draft(),await whatsapp()]){
    assert.match(content,/Measured cup rim \(mm\): 95 mm/)
    assert.match(content,/Sealing machine brand \/ model: Test sealer X1/)
  }
  await select('closure','Flat lid')
  assert.equal(await exists('[name=machine]'),false)
  assert.doesNotMatch(await draft(),/Test sealer X1/)
  await select('category','food')
  assert.equal(await exists('[name=rim]'),false)
  assert.doesNotMatch(await draft(),/Measured cup rim|Closure: Flat lid/)

  await visit('/contact/?category=pet&intent=print&print=one-color')
  await page.waitForFunction(()=>document.querySelector('[name=inquiry_type]')?.value==='Customization / OEM')
  await fill('artworkCount','2')
  await fill('perDesign','10000 pcs')
  await select('artworkState','ready')
  for(const content of [await draft(),await whatsapp()]){
    assert.match(content,/Number of artworks: 2/)
    assert.match(content,/Quantity per design: 10000 pcs/)
    assert.match(content,/Artwork status: Vector artwork ready/)
  }
  await select('inquiry_type','Bulk Order')
  assert.equal(await exists('[name=artworkCount]'),false)
  assert.doesNotMatch(await draft(),/Number of artworks|Quantity per design|Artwork status/)
  await select('inquiry_type','Customization / OEM')
  if(await exists('[name=email]')){
    await fill('name','Local test')
    await fill('email','test@example.com')
    await page.click('button[type=submit]')
    await page.waitForSelector('.form-success')
    assert.equal(requests.length,1)
    assert.match(requests[0].message,/Number of artworks: 2/)
    assert.match(requests[0].message,/Artwork status: Vector artwork ready/)
    assert.ok(requests[0].message.length<=1500)
    assert.equal(Object.hasOwn(requests[0],'artworkCount'),false)
  }
  await visit('/contact/?category=lids&closure=unrecognized')
  await page.waitForFunction(()=>document.querySelector('[name=category]')?.value==='lids')
  assert.equal(await page.$eval('[name=closure]',el=>el.value),'')
  await visit('/contact/')
  assert.equal(await page.$eval('[name=category]',el=>el.value),'mixed')
  assert.equal(await exists('[name=artworkCount]'),false)
  assert.equal(await exists('[name=rim]'),false)
  console.log('Brief regression checks passed')
} finally {
  if(browser) await browser.close()
  preview.kill()
}

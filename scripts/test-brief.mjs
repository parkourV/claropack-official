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
  for(const width of [375,1366]){
    await page.setViewport({width,height:850})
    await page.goto(origin+'/blog/us-standard-98mm-pet-cups-guide/')
    await page.click('.guide-context-link a')
    await page.waitForSelector('.mix-review button:disabled')
    const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+page.url())
    await fits()
    await page.select('.mix-size:nth-child(2) select:first-of-type','98-500 B PET')
    await page.select('.mix-size:first-child select','Dome lid')
    await page.select('.mix-size:last-child select','Cups only')
    await fill('qty12','2,700')
    await fill('qty16','-2')
    await fill('qty20','7,900')
    assert(await exists('.mix-review button:disabled'))
    await fill('qty16','5,000')
    assert.match(await page.$eval('.mix-review',e=>e.textContent),/15,600 cups requested16 full cartons · 400 extra/)
    assert.match(await page.$eval('.mix-actions a[href*="wa.me"]',e=>decodeURIComponent(e.href)),/98-500 B PET/)
    await page.click('.mix-review a.btn')
    await page.waitForSelector('.mix-quote')
    await fits()
    assert.equal(await exists('input[name=quantity]'),false)
    for(const content of [await draft(),await whatsapp()]){
      assert.match(content,/98-380 PET .*2,700 cups, Dome lid/)
      assert.match(content,/98-500 B PET .*5,000 cups/)
      assert.match(content,/98-630 PET .*7,900 cups, Cups only/)
      assert.match(content,/Quantity: 15600/)
    }
    await page.click('.mix-quote summary')
    await fill('qty16','')
    await fill('qty12','-2')
    assert.equal(await exists('.quote-alternatives'),false)
    await fill('qty12','1800')
    await fits()
    assert.doesNotMatch(await draft(),/98-500 B PET/)
    assert.match(await whatsapp(),/Quantity: 9700/)
    if(await exists('[name=email]')){
      await fill('name','Local test')
      await fill('email','test@example.com')
      await page.click('button[type=submit]')
      await page.waitForSelector('.form-success')
      const sent=requests.at(-1)
      assert.equal(sent.quantity,'9700')
      assert.match(sent.message,/Guide: us-standard-98mm-pet-cups-guide/)
      assert.equal(sent.model,'98-380 PET, 98-630 PET')
      assert.equal(sent.source,'clear-plastic-cups-with-lids')
      assert.match(sent.message,/1,800 cups, Dome lid/)
      assert.doesNotMatch(sent.message,/98-500 B PET/)
    }
    await visit('/contact/?from=clear-plastic-cups-with-lids&category=pet&qty12=5000&lid12=Invalid')
    await page.waitForSelector('.mix-quote')
    assert.doesNotMatch(await draft(),/Invalid/)
    await select('category','food')
    assert.equal(await exists('.mix-quote'),false)
    assert.doesNotMatch(await draft(),/98-380 PET/)
    console.log(width,'mixed cup quote passed')
  }
  for(const width of [375,1366]){
    await page.setViewport({width,height:860})
    const start=async (slug)=>{
      await page.goto(origin+'/blog/'+slug+'/')
      await page.click('.guide-purchase-step a')
      await page.waitForSelector('main .buying-page, main .food-page, main .iced-coffee-grid')
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    }
    await start('custom-cup-printing-cost-guide')
    await page.select('#print-model','95-500 PET')
    await page.click('[name=print-type][value=one-color]')
    await fill('run0','15,500')
    await page.click('button.add-design')
    assert(await exists('.buying-brief button:disabled'))
    await fill('run1','4,500')
    assert.match(await page.$eval('.print-runs [role=status]',el=>el.textContent),/21 full cartons/)
    await page.click('.buying-brief a.btn')
    await page.waitForSelector('.quote-choice')
    await page.waitForSelector('[name=run1]')
    assert.match(await draft(),/Quantity: 20000/)
    assert.match(await draft(),/Guide: custom-cup-printing-cost-guide/)
    await fill('run1','4,000')
    assert.match(await whatsapp(),/Quantity: 19500/)
    assert.match(await whatsapp(),/20 full cartons/)
    await fill('run0','-3')
    assert(await exists('.quote-send:disabled'))
    await fill('run0','1000')
    const submitLocal=async()=>{
      await fill('name','Local QA')
      await fill('email','local@example.invalid')
      await page.click('.quote-send')
      await page.waitForSelector('.form-success')
      return requests.at(-1)
    }
    if(await exists('[name=email]')){
      const printed=await submitLocal()
      assert.equal(printed.quantity,'5000')
      assert.equal(printed.model,'95-500 PET')
      assert.match(printed.message,/Design 1 = 1,000, Design 2 = 4,000/)
      assert.match(printed.message,/One-color logo/)
    }
    const openTrial=async slug=>{
      await page.goto(origin+'/blog/'+slug+'/#lid-trial')
      await page.waitForSelector('.lid-trial')
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    }
    await openTrial('cup-lid-compatibility-guide')
    await fill('trial-rim','-2')
    assert(!await exists('.lid-actions'))
    await fill('trial-rim','95,5')
    await select('trial-closure','Dome lid')
    await page.click('.lid-actions a.btn')
    await page.waitForFunction(()=>document.querySelector('[name=rim]')?.value==='95.5')
    for(const d of [await draft(),await whatsapp()]) {
      assert(d.includes('Measured cup rim (mm): 95.5') && d.includes('Closure: Dome lid'))
    }
    await openTrial('cup-caliber-standardization-guide')
    await fill('trial-rim','91')
    await select('trial-model','98-500 B PET')
    await select('trial-closure','Flat lid')
    await page.click('.lid-actions .text-link')
    await page.waitForSelector('.quote-choice')
    assert((await draft()).includes('98-500 B PET'))
    assert(!(await draft()).includes('Measured cup rim'))
    await openTrial('90mm-injection-lid-selection-guide')
    await select('trial-model','90-500 U PP')
    await select('trial-closure','Sealing film')
    await page.click('.lid-actions a.btn')
    await page.waitForSelector('[name=machine]')
    assert((await draft()).includes('90-500 U PP'))
    await openTrial('cup-lid-weight-caliber-guide')
    await fill('lid-count','0')
    assert(!await exists('.lid-actions'))
    await fill('lid-count','10,000')
    assert.match(await page.$eval('.lid-trial p', e=>e.innerText),/22 kg/)
    await select('lid-style','Dome / half-round')
    assert.match(await page.$eval('.lid-trial p', e=>e.innerText),/35 kg/)
    if(process.env.LID_PREVIEW) await (await page.$('.lid-trial')).screenshot({path:root+'/../outputs/lid-'+width+'.png'})
    await page.click('.lid-actions .text-link')
    await page.waitForFunction(()=>document.querySelector('[name=quantity]')?.value==='10000')
    assert((await whatsapp()).includes('Closure: Dome lid'))
    if(await exists('[name=email]')){
      const sent=await submitLocal()
      assert.equal(sent.source,'cup-lid-weight-caliber-guide')
      assert.equal(sent.quantity,'10000')
      assert.match(sent.message,/Closure: Dome lid/)
    }
    for (const [slug,closure] of [['strawless-sipper-lids-guide','Strawless lid'],['cup-sealing-film-machine-guide','Sealing film']]) {
      await page.goto(origin+'/blog/'+slug+'/')
      await page.click('.guide-samples__links a')
      await page.waitForSelector('form.inquiry-form')
      assert.equal(new URL(page.url()).searchParams.get('from'), slug)
      await page.waitForSelector('[name=closure]',{timeout:5000})
      assert.equal(await page.$eval('[name=closure]', field=>field.value), closure)
      assert((await draft()).includes('Closure: '+closure))
      assert.equal(await exists('[name=machine]'), closure==='Sealing film')
    }
    await page.goto(origin+'/blog/bubble-tea-cup-sizes-guide/')
    await page.click('.guide-context-link a[href="/custom-printed-cups/#print-brief"]')
    await page.waitForSelector('#print-model')
    await page.select('#print-model','95-700 PET')
    assert.equal(await page.$eval('#print-model', e=>e.value),'95-700 PET')
    await fill('run0','5000')
    await page.click('.buying-brief a.btn')
    await page.waitForSelector('[name=run0]')
    assert.match(await draft(),/Guide: bubble-tea-cup-sizes-guide/)
    assert.match(await draft(),/95-700 PET/)
    assert.match(await draft(),/Quantity: 5000/)
    await start('bubble-tea-cup-sizes-guide')
    await page.select('#boba-lid','Sealing film')
    await page.click('.buying-model-group:nth-child(2) .boba-actions a:first-child')
    await page.waitForSelector('[name=machine]')
    await fill('machine','Local Sealer')
    assert.match(await draft(),/Guide: bubble-tea-cup-sizes-guide/)
    assert.match(await whatsapp(),/95-500 U PP/)
    await select('closure','Flat lid')
    assert.doesNotMatch(await draft(),/Local Sealer/)
    await start('cafe-cup-buying-guide')
    await page.select('.iced-coffee-card:first-child select','Dome lid')
    await page.click('.iced-coffee-card:first-child a[href*="intent=print"]')
    await page.waitForSelector('.quote-choice')
    assert.match(await draft(),/12 US fl oz/)
    assert.match(await draft(),/Dome lid/)
    assert.match(await draft(),/Guide: cafe-cup-buying-guide/)
    assert.match(await whatsapp(),/95-400 PET/)
    await select('category','food')
    assert.doesNotMatch(await draft(),/Dome lid|12 US fl oz|95-400 PET/)
    await start('105mm-dessert-bucket-pp-cup-guide')
    assert.equal((await page.$$('.food-model-photo img')).length,9)
    await page.click('.food-sample-cell a:last-child')
    await page.waitForSelector('.quote-choice')
    assert.match(await draft(),/400 Dessert Bucket PP/)
    assert.match(await whatsapp(),/Bulk Order/)
    assert.match(await draft(),/Guide: 105mm-dessert-bucket-pp-cup-guide/)
    await page.goto(origin+'/products/injection-pp-cups/')
    await page.click('a[aria-label="Check logo printing for 95-500 U PP"]')
    await page.waitForFunction(()=>document.querySelector('#print-model')?.value==='95-500 U PP')
    await page.reload()
    await page.waitForFunction(()=>document.querySelector('#print-model')?.value==='95-500 U PP')
    await fill('run0','10000')
    await page.click('.buying-brief a.btn')
    await page.waitForSelector('.quote-choice')
    assert.match(await draft(),/95-500 U PP/)
    assert.match(await whatsapp(),/Quantity: 10000/)
    await page.goto(origin+'/custom-printed-cups/?model=unknown#print-brief')
    await page.waitForSelector('#print-model')
    assert.equal(await page.$eval('#print-model',el=>el.value),'')
    await page.goto(origin+'/products/paper-pla-cups/')
    await page.click('.paper-guide a[href*="series=PLA"]')
    await page.waitForSelector('[name=spec0]')
    assert.equal(await page.$eval('[name=packagingType]',el=>el.value),'PLA cold cup')
    await fill('spec0','20 oz iced latte')
    await fill('spec1','flat lid')
    for(const text of [await draft(),await whatsapp()]){
      assert.match(text,/PLA cold cup/)
      assert.match(text,/20 oz iced latte/)
      assert.match(text,/flat lid/)
    }
    await select('packagingType','Paper cup')
    assert.doesNotMatch(await draft(),/PLA cold cup|20 oz iced latte|flat lid/)
    await fill('spec1','double wall')
    await select('category','food')
    assert.equal(await exists('[name=spec0]'),false)
    assert.doesNotMatch(await draft(),/double wall|Paper cup/)
    await start('105mm-dessert-bucket-pp-cup-guide')
    await page.click('a[href*="item=bowls"]')
    await page.waitForSelector('[name=spec0]')
    await fill('spec0','500 ml soup')
    await fill('spec1','vented lid')
    assert.match(await draft(),/Guide: 105mm-dessert-bucket-pp-cup-guide/)
    assert.match(await whatsapp(),/500 ml soup/)
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    if(await exists('[name=email]')){
      const food=await submitLocal()
      assert.equal(food.source,'food-packaging')
      assert.match(food.message,/Paper bowls/)
      assert.match(food.message,/500 ml soup/)
      assert.match(food.message,/vented lid/)
    }
    await visit('/contact/?category=paper&series=invalid')
    await page.waitForSelector('[name=packagingType]')
    assert.equal(await exists('[name=spec0]'),false)
    console.log(width,'catalog print, paper, PLA and food packaging paths passed')
    for (const [slug,second] of [['pet-vs-pp-cups','95-500 U PP'],['bubble-tea-cup-sizes-guide','95-700 PET']]){
      const url=origin+'/blog/'+slug+'/'
      await page.goto(url)
      await page.click('#guide-samples .btn-primary')
      await page.waitForSelector('.quote-choice')
      assert((await draft()).includes('Sample Request'))
      assert((await whatsapp()).includes('95-500 PET, '+second))
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
      await select('closure','Sealing film')
      await fill('rollWidth','130')
      await fill('filmLabel','Test film A')
      await fill('quantity','12500')
      assert.match(await draft(),/Film roll width \(mm\): 130/)
      assert.match(await whatsapp(),/Test film A/)
      assert.doesNotMatch(await draft(),/Full-carton estimate/)
      if(await exists('[name=email]')){
        const both=await submitLocal()
        assert.equal(both.model,'95-500 PET, '+second)
        assert.equal(both.source,slug)
        assert.match(both.message,/Film label or material: Test film A/)
      }
      await page.goto(url)
      await page.click('.cta-band a[href*="compare=both"]')
      await page.waitForSelector('.quote-choice')
      assert.match(await draft(),/Bulk Order/)
      await page.click('.quote-choice button')
      assert.doesNotMatch(await draft(),/95-500 PET/)
    }
    for (const [slug,model,closure] of [
      ['strawless-sipper-lids-guide','90-500 PET','Strawless lid'],
      ['cup-sealing-film-machine-guide','95-500 U PP','Sealing film']
    ]){
      await page.goto(origin+'/blog/'+slug+'/')
      await page.click('.guide-samples__links a:last-child')
      await page.waitForSelector('.quote-choice')
      assert((await draft()).includes(model))
      assert((await draft()).includes('Closure: '+closure))
      if(closure==='Sealing film'){
        await fill('rim','95')
        await fill('rollWidth','130')
        await fill('filmLabel','Trial roll')
        assert.match(await draft(),/Measured cup rim \(mm\): 95/)
        assert.match(await draft(),/Film roll width \(mm\): 130/)
        await select('closure','Flat lid')
        assert.doesNotMatch(await whatsapp(),/Trial roll|Film roll width/)
        await select('closure','Sealing film')
        assert.equal(await page.$eval('[name=rollWidth]',el=>el.value),'')
      }
    }
    await visit('/contact/?from=pet-vs-pp-cups&compare=both&category=food')
    await page.waitForSelector('[name=packagingType]')
    assert.doesNotMatch(await draft(),/95-500 PET/)
    console.log(width,'comparison sets, strawless samples and film trial passed')
    console.log(width,'print, boba, coffee and food paths passed')
  }
  console.log('Brief regression checks passed')
} finally {
  if(browser) await browser.close()
  preview.kill()
}

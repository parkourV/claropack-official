// Draw purchasing charts from catalog data. Run after updating model specifications.
import {createServer} from 'vite'
import {mkdir} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import puppeteer from 'puppeteer-core'
import {charts,chartData} from '../src/data/guideVisuals.js'
const vite = await createServer({server:{middlewareMode:true,hmr:false},appType:'custom'})
const executablePath=[process.env.CHROME_PATH,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/google-chrome','/usr/bin/chromium'].find(p=>p&&existsSync(p))
const browser = await puppeteer.launch({executablePath,headless:true})
try {
  const {categories}=await vite.ssrLoadModule('/src/data/categories.jsx')
  await mkdir('public/assets/guides',{recursive:true})
  const page=await browser.newPage()
  await page.setViewport({width:1200,height:675})
  for (const slug of Object.keys(charts)) {
    const {title,metric,label,rows}=chartData(slug,categories)
    if(rows.some(r=>!(r.number>0))) throw Error(slug)
    const max=Math.max(...rows.map(r=>r.number))
    const [bg,ink,accent]=({
      Height:['#eaf4fa','#123d59','#027694'],
      Base:['#fcf2e6','#503325','#b34e21'],
      Weight:['#e8f5ed','#113f37','#107860'],
      Carton:['#f0edfa','#2f3158','#6553a0']
    })[metric]
    await page.setContent(`<style>
      *{box-sizing:border-box}body{margin:0;background:${bg};color:${ink};font:600 42px Arial;padding:45px 60px}
      header{font-size:31px;letter-spacing:4px;text-transform:uppercase;color:${accent};display:flex;align-items:center;gap:20px}
      header::after{content:"";height:2px;background:currentColor;flex:1;opacity:.26}
      h1{font-size:59px;letter-spacing:-1.5px;margin:10px 0 0}section{height:460px;display:flex;flex-direction:column;justify-content:space-evenly}
      article{display:flex;justify-content:space-between;align-items:center}strong{color:${accent};font:700 47px Arial}
      aside{margin-top:12px;background:color-mix(in srgb,${accent} 12%,transparent);height:27px;border-radius:6px;overflow:hidden}
      div{height:100%;background:${accent};border-radius:6px}main:first-child div{background:${ink}}
    </style><header>${label}</header><h1>${title}</h1><section>${rows.map(r=>`<main><article><span>${r.code}</span><strong>${r.value}</strong></article><aside><div style="width:${r.number/max*100}%"></div></aside></main>`).join('')}</section>`)
    if(await page.evaluate(()=>document.body.scrollWidth>1200 || document.body.scrollHeight>675 || [...document.querySelectorAll('article')].some(n=>n.offsetHeight>64))) throw Error('Chart overflow '+slug)
    await page.screenshot({path:'public/assets/guides/'+slug+'.webp',quality:92,type:'webp'})
  }
  console.log(Object.keys(charts).length+' charts rendered')
}finally{await browser.close();await vite.close()}

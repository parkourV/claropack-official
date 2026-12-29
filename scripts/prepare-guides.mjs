import { readFile, writeFile, readdir } from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const images=await readFile('src/data/verifiedImages.js','utf8')
const dir='src/data/daily'
const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())
let xml=await readFile('public/sitemap.xml','utf8')
const posts=[], dates=new Set(), keywords=new Set()
const topics=['Cup sizes','Materials','Lids & delivery','Custom printing','Food packaging','Purchasing']
const keys=new Set([...xml.matchAll(/<loc>https:\/\/claropack.com\/blog\/([a-z0-9-]+)\//g)].map(m=>m[1]))
const names=(await readdir(dir)).filter(f=>f.endsWith('.json'))
for(const name of names){
  const key=name.slice(0,-5)
  assert(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(key)&&!keys.has(key)&&key!=='constructor','Duplicate or invalid slug '+key)
  const p=JSON.parse(await readFile(dir+'/'+name,'utf8'))
  const {date,keyword,content}=p
  assert(/^\d{4}-\d{2}-\d{2}$/.test(date)&&date<=today&&new Date(date+'T00:00Z').toISOString().startsWith(date)&&!dates.has(date),'Invalid, future or duplicate publishing date '+date)
  dates.add(date)
  assert(keyword?.trim()&&!keywords.has(keyword.trim().toLowerCase()),'Missing or repeated primary keyword')
  keywords.add(keyword.trim().toLowerCase())
  for(const f of ['title','description','excerpt','intro','caption'])assert(p[f]?.trim(),key+' needs '+f)
  assert(topics.includes(p.topic)&&['pet','pp','food','mixed','lids','paper'].includes(p.category),key+' topic or category')
  assert(/^[a-z]+$/.test(p.scene)&&images.includes(p.scene+': scene('),'Use a reviewed image key')
  assert(content?.some(b=>b.body)&&p.faqs?.length&&p.faqs.every(f=>f.q&&f.a)&&p.purchase?.[1]&&/^\/(products|food-packaging|clear-plastic-cups-with-lids|custom-printed-cups|bubble-tea-cups)\//.test(p.purchase[0]),key+' missing content or purchasing link')
  if(p.samples)assert(p.samples.length>0&&new Set(p.samples).size===p.samples.length,'Check sample list')
  for(const {table} of content)if(table)assert(table.rows.length&&table.rows.every(row=>row.length===table.head.length),'Malformed table')
  keys.add(key)
  posts.push({...p,key,url:'https://claropack.com/blog/'+key+'/'})
}
posts.sort((a,b)=>b.date.localeCompare(a.date))
for(const p of posts)assert(p.related?.length&&p.related.every(k=>k!==p.key&&keys.has(k)),'Missing related guide in '+p.key)
const date=posts[0].date
xml=xml.replace(/(<loc>https:\/\/claropack.com\/(?:blog\/)?<\/loc><lastmod>)[^<]+/g,(_,start)=>start+date)
const rows=posts.map(p=>'  <url><loc>'+p.url+'</loc><lastmod>'+(p.dateModified||p.date)+'</lastmod></url>')
await writeFile('dist/sitemap.xml',xml.replace('</urlset>',rows.join('\n')+'\n</urlset>'))
const base=(await readFile('public/llms.txt','utf8')).trim()
const full=await readFile('public/llms-full.txt','utf8')
const latest='\n\n## Latest buyer guides\n'+posts.slice(0,12).map(p=>'- ['+p.title+']('+p.url+')').join('\n')+'\n'
await writeFile('dist/llms.txt',base+latest)
assert(full.includes('## PET catalog'))
await writeFile('dist/llms-full.txt',base+latest+'\n'+full.slice(full.indexOf('## PET catalog')))
// Retain legacy asset aliases for clients carrying older cached HTML.
let previous=''
try{
  previous=execFileSync('git',['show','HEAD:dist/_redirects'],{encoding:'utf8',stdio:['ignore','pipe','ignore']})
  previous+='\n'+execFileSync('git',['show','HEAD:dist/index.html'],{encoding:'utf8',stdio:['ignore','pipe','ignore']})
}catch{/* Source-only archives may have no git history. */}
const assets=await readdir('dist/assets')
const redirects=[]
for(const url of new Set(previous.match(/\/assets\/index-[a-zA-Z0-9_-]+\.(?:js|css)/g)||[])){
  const target=assets.find(x=>x.startsWith('index-')&&x.endsWith('.'+url.split('.').pop()))
  if(target&&url!=='/assets/'+target)redirects.push(url+' /assets/'+target+' 302')
}
if(redirects.length)await writeFile('dist/_redirects','\n# Compatibility for previously cached pages.\n'+redirects.join('\n')+'\n',{flag:'a'})
console.log('Daily guide files checked:',posts.length,'Latest:',date)

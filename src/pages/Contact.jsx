import React, { useEffect, useState, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSEO, useJsonLd } from '../seo.jsx'
import { categories } from '../data/categories.jsx'
import {CupReference,referenceNote,measurementNote} from './ClosureMatch.jsx'
import { closureChoices, comparisonSets } from '../data/buyerGuides.js'
import {modelView} from '../data/modelViews.js'
import {DetailWindow} from './ModelView.jsx'
import { posts } from '../data/posts.jsx'
import { reviewRim, orderSize, cartonPlan } from '../data/cartons.js'
import {readCases,caseOrder,caseText} from '../data/caseOrder.js'
import {CaseFields} from './CaseOrder.jsx'
import {mixSource,readMix,mixPlan,mixDescription,format} from '../data/cupMix.js'
import {MixFields,MixTotal} from './CupMix.jsx'
import PrintRuns, {printPlan,readPrintRuns} from './PrintRuns.jsx'
import {MenuFields,menuPlan,readMenu} from './MenuPlan.jsx'
import {readFoodKit} from './FoodKit.jsx'
import {useStoreDraft} from '../data/salesRoute.js'
import {recipeRequest} from './BobaFill.jsx'
import {readStores,storePlan,StoreFields} from './StoreOrder.jsx'
import './quote.css'

const address = 'jackygary6666@gmail.com'
const chat = 'https://wa.me/8618102511685'
const types = ['Bulk Order', 'Sample Request', 'Customization / OEM']
const lines = {pet:'PET Cold Cups',pp:'Injection PP Cups',lids:'Lids & Sealing Films',paper:'Paper & PLA Cups',food:'Food Packaging',mixed:'Multiple / One-stop sourcing'}
const packaging = {
  food: {
    takeout: ['Takeout containers', 'Food and portion size', 'Rice and curry, 750 ml', 'Compartments and delivery time', 'Two sections, 30 minutes'],
    bowls: ['Paper bowls', 'Fill volume and temperature', '500 ml, hot soup', 'Lining and lid needs', 'Compare linings, vented lid'],
    deli: ['Salad and deli packaging', 'Food and portion size', 'Chilled salad, 12 oz', 'Display and closure needs', 'Clear lid, stackable'],
    portion: ['Sauce and portion cups', 'Sauce and fill volume', 'Chili oil, 2 oz', 'Closure and transport', 'Snap lid, delivery bag'],
    bakery: ['Bakery packaging', 'Baked item and dimensions', 'Cake, 18 cm wide × 9 cm high', 'Protection needs', 'Extra clearance for icing'],
    bags: ['Drink carrier bags', 'Cups per bag and cup size', 'Two 16 oz cups', 'Cup rim and base diameters', '98 mm rim, 62 mm base']
  },
  paper: {
    'Paper cup': ['Paper cup', 'Drink size and temperature', '12 oz, hot coffee', 'Wall, lining and lid needs', 'Double wall, sip lid'],
    'PLA cold cup': ['PLA cold cup', 'Drink size including ice', '16 oz, iced tea', 'Lid and documentation needs', 'Flat lid, material declaration']
  }
}
const prints = {'one-color':'One-color logo','full-color':'Full-color design',unsure:'Help me choose'}
const allLids=[...closureChoices,'Panda lid','Single-hole lid','Phone-holder lid']
const artworkStates = {'ready':'Vector artwork ready','other':'Artwork available in another format','in-progress':'Artwork in progress','help':'Need design help'}
const sources = new Set([mixSource,'bubble-tea-cups','home','products','food-packaging','custom-printed-cups',...Object.keys(categories),...Object.keys(posts)])
const models = new Map()
for (const [slug, code] of [['pet-cold-cups','pet'],['injection-pp-cups','pp']]) {
  for (const row of categories[slug].specs.rows) {
    const [name,rim,capacity,,,pack]=row
    models.set(name,{ name, code, pack, warning:reviewRim(row), details: [name,rim,/^\d/.test(capacity) ? capacity : 'capacity to confirm'].join(' · ') })
  }
}
function defaults(search) {
  const params = new URLSearchParams(search)
  const from = sources.has(params.get('from')) ? params.get('from') : 'contact'
  const pair = comparisonSets[from]
  const wantsBoth = pair && params.get('compare')==='both' && !params.has('model') && params.get('category')===pair.code
  const model = wantsBoth ? {
    code:pair.code, name:pair.models.join(', '), pair:true,
    details:pair.models.join(', ')+' · '+pair.note
  } : models.get(params.get('model'))
  const food = params.get('item')
  const item = Object.hasOwn(packaging.food,food) ? food : ''
  const code = model?.code || (item ? 'food' : Object.hasOwn(lines,params.get('category')) ? params.get('category') : 'mixed')
  const series = params.get('series')
  const packType = code==='food' ? item : code==='paper' && Object.hasOwn(packaging.paper,series) ? series : ''
  const kind = types[params.get('intent')==='sample' ? 1 : params.get('intent')==='print' ? 2 : 0]
  const print = Object.hasOwn(prints,params.get('print')) ? params.get('print') : 'unsure'
  const planner=Boolean(model && !model.pair && params.get('via')==='carton')
  const cupRef=code==='lids' && from==='lids-sealing-films' && models.has(params.get('cupRef')) ? params.get('cupRef') : ''
  const lidBrief=code==='lids' && ['lids-sealing-films','cup-lid-compatibility-guide','cup-caliber-standardization-guide','90mm-injection-lid-selection-guide','cup-lid-weight-caliber-guide'].includes(from)
  const rim=params.get('rim') || ''
  const measured=lidBrief && /^\d{1,3}(\.\d{1,2})?$/.test(rim) && Number(rim)>0 ? rim : ''
  const qty=(planner || (lidBrief && from==='cup-lid-weight-caliber-guide')) && orderSize(params.get('qty'))
  const oz=params.get('oz'), space=params.get('space')
  let brief=recipeRequest(params,from,model)
  if (['plastic-cup-oz-to-ml-chart','pet-cold-cups',mixSource,'custom-printed-cups'].includes(from) && model && /^\d{1,2}([.]\d{1,2})?$/.test(oz) && Number(oz)>0 && /^\d{1,3}$/.test(space)) {
    brief='Please check a '+Number(oz)+' US fl oz finished drink with '+Number(space)+' mL of space for the closure.'
  } else if (from==='pe-vs-pla-lined-paper-bowls' && packType==='bowls') {
    brief='Please compare PE and PLA lined paper bowls with matching lids.'
  } else if (from==='74mm-pet-dessert-cups-sourcing-guide') {
    brief='Please confirm availability and the current drawing for 74-7401 or a similar 3 oz cup.'
  } else if (from==='pet-vs-pla-cold-cups') {
    brief='Please compare PET and PLA cold cups with matching lids.'
  }
  const requested=params.get('closure')
  const closure=['pet','pp','lids'].includes(code) && (code==='lids'?allLids:closureChoices).includes(requested) ? requested : ''
  const mix=from===mixSource && code==='pet' && !model ? readMix(params) : null
  const guide=params.get('guide')
  const referredBy=guide && Object.hasOwn(posts,guide) ? 'Guide: '+guide : ''
  const menu=readMenu(params,from)
  if(menu)return {menu,code:menu.material,from,referredBy,kind,print,brief:'',quantity:'',closure:closureChoices.includes(requested)?requested:''}
  const foodKit=code==='food' && readFoodKit(params,from,item)
  if(foodKit)return {...foodKit,code,packType,from,referredBy,kind,print,closure:''}
  const items=readCases(params,from)
  if(items) return {items,code:from==='food-packaging'?'food':'pet',from,referredBy,kind,print,brief:'',closure:'',quantity:''}
  if(mix && mixPlan(mix).valid) return {mix,code,from,referredBy,kind,print,brief:'',closure:'',quantity:''}
  if(from===mixSource && !model && code==='pet' && kind===types[1]) brief='Please recommend a 98 mm PET cup and lid sample set for a 12, 16 and 20 oz menu.'
  const runs=(from==='custom-printed-cups' || (from==='bubble-tea-cups' && model)) && kind===types[2] ? readPrintRuns(params.get('runs')) : null
  if(from==='custom-printed-cups' && !model && kind===types[2]) brief='Please suggest a printable cup and quote setup, proof and production separately.'
  return {model,code,packType,from,kind,print,planner,brief,closure,referredBy,runs,measured,cupRef,stores:readStores(params,from,model),quantity:qty ? String(qty) : ''}
}

export default function Contact() {
  const {search} = useLocation()
  const [ready,setReady] = useState(false)
  useEffect(()=>setReady(true),[])
  useSEO({ title: 'Request a Plastic Cup or Food Packaging Quote | Claropack',
    description: 'Get a quote or request matched samples for PET cups, PP cups, lids and food packaging. Share your model, destination and order quantity with Claropack.' })
  useJsonLd({'@context':'https://schema.org','@type':'ContactPage',name:'Contact Claropack sales',url:'https://claropack.com/contact/'})
  return <QuoteForm key={ready ? search : ''} preset={defaults(ready ? search : '')} />
}

function QuoteForm({preset}) {
  const [items,setItems]=useState(preset.items)
  const cases=items && caseOrder(items)
  const caseNames=cases?.lines.map(v=>v.row[0]).join(', ')
  const [mix,setMix]=useState(preset.mix)
  const order=mix && mixPlan(mix)
  const mixText=order?.valid ? mixDescription(order.lines) : ''
  const [code,setCode]=useState(preset.code)
  const [chosenModel,setModel]=useState(preset.model)
  const [menu,setMenu]=useState(preset.menu)
  const planned=menu && menuPlan(menu)
  const model=planned?planned.model:chosenModel
  const [stores,setStores]=useState(preset.stores)
  const split=stores && model && storePlan(model.name,stores)
  const [kind,setKind]=useState(preset.kind)
  const [runs,setRuns]=useState(preset.runs)
  const batch=kind===types[2] && runs ? printPlan(runs,model?.pack) : null
  const incomplete=Boolean(split?.error || (planned && !planned.valid) || (cases && !cases.valid) || (order && !order.valid) || (batch && !batch.empty && !batch.valid))
  const [print,setPrint]=useState(preset.print)
  const [closure,setClosure]=useState(()=>preset.closure)
  const [briefFields,setBriefFields]=useState({artworkCount:'',perDesign:'',artworkState:'',ink:'',rim:preset.measured || '',cupRef:preset.cupRef || '',cupMaterial:'',filmFinish:'',opening:'',machine:'',rollWidth:'',filmLabel:''})
  const updateBrief=e=>{
    const {name,value}=e.target
    if (!started.current) { started.current=true; track('quote_start') }
    setBriefFields(previous=>({...previous,[name]:value}))
    setNote('')
  }
  const printLine=kind===types[2] ? [
    'Printing: '+prints[print]+(mix ? '. Please quote a logo layout, setup and proof for each cup size.' : ''),
    'Please separate printed cup, setup, proof, requested closures and freight costs. Compare first and repeat orders at the same quantity.',
    preset.from==='bubble-tea-cups' && model && closure==='Sealing film' && 'Please check the print area and arrange a trial seal for this cup and film.'
  ].filter(Boolean).join('\n') : ''
  const lastRequest=useRef(null)
  const [values,setValues]=useState({name:'',email:'',country:'',company:'',quantity:preset.quantity,message:preset.brief})
  const [status,setStatus]=useState('')
  useStoreDraft(preset.from,model?.name,status==='sent'?null:split?.text)
  const [note,setNote]=useState('')
  const started=useRef(false)
  const busy=useRef(false)
  const track=(event)=>{ window.dataLayer?.push?.({event,source_page:preset.from,product_line:code,model_code:caseNames||model?.name||'',
    guide_slug:preset.referredBy?.replace(/^Guide: /,'') || (Object.hasOwn(posts,preset.from)?preset.from:''),
    quote_path:split?'store_split':menu?'boba_menu':preset.specs && packType===preset.packType && code==='food'?'meal_order':cases?'case_order':mix?'cup_mix':'standard'
  }) }
  function change(e) {
    if (!started.current) { started.current=true; track('quote_start') }
    setValues(v=>({...v,[e.target.name]:e.target.value}))
    setNote('')
  }
  const [packType,setPackType]=useState(preset.packType || '')
  const [specs,setSpecs]=useState(preset.specs || ['',''])
  const options=packaging[code]
  const selected=options?.[packType]
  const item=selected?.[0]
  function choosePackType(next) {
    setPackType(next)
    setSpecs(['',''])
    setValues(v=>({...v,message:v.message===preset.brief?'':v.message,quantity:preset.specs && v.quantity===preset.quantity?'':v.quantity}))
    setNote('')
  }
  const plan=model?.pack && cartonPlan(values.quantity,model.pack)
  const packing=batch ? batch.packing : plan ? 'Full-carton estimate: '+plan.cartons.toLocaleString('en-US')+' × '+model.pack+' ('+plan.extra.toLocaleString('en-US')+' extra). Confirm before ordering.' : ''
  const via=[preset.planner && model && 'Via cup carton calculator',preset.referredBy].filter(Boolean).join('\n')
  const canSelectClosure=!cases && !mix && (model?.pair || ['pet','pp','lids'].includes(code))
  const closureLine=canSelectClosure && closure ? 'Closure: '+closure : ''
  const showRim=canSelectClosure && !model?.pair && (Boolean(closure) || code==='lids')
  const showMachine=canSelectClosure && closure==='Sealing film'
  const showOpening=code==='lids' && ['Flat lid','Dome lid','Single-hole lid'].includes(closure)
  const reference=code==='lids' && referenceNote(briefFields.cupRef,closure)
  const rimNote=code==='lids' && measurementNote(briefFields.rim,briefFields.cupRef,closure)
  const clean=value=>value.trim().replace(/[\r\n]+/g,' ')
  const detail=(label,value)=>clean(value) ? label+': '+clean(value) : ''
  const briefLines=[
    split?.text,
    ...(selected ? specs.map((value,i)=>detail(selected[1+2*i],value)) : []),
    ...(kind===types[2] ? [
      batch?.valid ? 'Number of artworks: '+runs.length : detail('Number of artworks',briefFields.artworkCount),
      batch?.valid ? 'Quantity per design: '+batch.counts.map((qty,i)=>'Design '+(i+1)+' = '+qty.toLocaleString('en-US')).join(', ') : detail('Quantity per design',briefFields.perDesign),
      detail('Ink colors or references',briefFields.ink),
      artworkStates[briefFields.artworkState] && 'Artwork status: '+artworkStates[briefFields.artworkState]
    ] : []),
    reference && detail('Reference only, quote closures separately',reference),
    code==='lids' && !reference && detail('Existing cup',briefFields.cupMaterial),
    showOpening && detail('Opening or straw requirement',briefFields.opening),
    showMachine && detail('Film finish or print request',briefFields.filmFinish),
    showRim && detail('Measured cup rim (mm)',briefFields.rim),
    rimNote,
    showMachine && detail('Sealing machine brand / model',briefFields.machine),
    showMachine && detail('Film roll width (mm)',briefFields.rollWidth),
    showMachine && detail('Film label or material',briefFields.filmLabel)
  ].filter(Boolean).join('\n')
  const directOnly=import.meta.env.VITE_QUOTE_BACKEND === 'direct'
  const needsDescription=!cases && !mix && !model && !item && !closureLine && !briefLines && !directOnly
  const subject=kind+' • '+(caseNames || (mix ? '98 mm PET cups by size' : model?.name||item||lines[code]))
  const listText=caseText(cases,code==='food') || mixText
  const quantity=split?.total ? String(split.total) : planned?.valid ? String(planned.total) : cases?.valid ? String(cases.total) : order?.valid ? String(order.total) : batch?.valid ? String(batch.total) : values.quantity
  const message=[listText||model?.details||item||lines[code],via,packing,closureLine,printLine,briefLines,values.message.trim(), 'Source: '+preset.from].filter(Boolean).join('\n')
  const overLimit=message.length>1500
  const draft=['Hello Claropack,',subject,listText||model?.details,via,packing,closureLine,printLine,briefLines,values.message.trim(),quantity && 'Quantity: '+quantity,values.country && 'Destination: '+values.country,values.name,values.company,values.email,'Source: '+preset.from].filter(Boolean).join('\n')
  const mail='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(draft)
  const wa=chat+'?text='+encodeURIComponent(draft)
  async function submit(e){
    e.preventDefault()
    if (busy.current || directOnly || status==='sent') return
    if (overLimit || incomplete) return
    if (!values.name.trim() || (needsDescription && !values.message.trim())) {setStatus('missing'); return}
    busy.current=true
    setStatus('sending')
    try {
      const payload={...values,quantity, name:values.name.trim(), email:values.email.trim(), message,
        inquiry_type:kind, category:lines[code], model:caseNames || (order?.valid ? order.lines.map(v=>v.row[0]).join(', ') : model?.name || ''), source:preset.from,
        website:e.currentTarget.elements.website.value}
      const signature=JSON.stringify(payload)
      if (lastRequest.current?.signature!==signature) {
        lastRequest.current={signature,id:crypto.randomUUID()}
      }
      const request_id=lastRequest.current.id
      const controller=new AbortController()
      const timer=setTimeout(()=>controller.abort(),15000)
      try {
        const res=await fetch('/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({...payload,request_id}),signal:controller.signal})
        const data=await res.json()
        if (res.status===400 && data.error==='invalid_input') {setStatus('invalid');return}
        if (![200,201].includes(res.status) || !data.ok || data.request_id!==request_id) throw new Error('Unconfirmed')
      } finally {clearTimeout(timer)}
      setStatus('sent')
      track('generate_lead')
    } catch {
      setStatus('failed')
      track('quote_unconfirmed')
    } finally { busy.current=false }
  }
  async function copy(){
    try {await navigator.clipboard.writeText(draft);setNote('Copied. Paste the request into your email or chat and send it.')}
    catch {setNote('Select and copy the request below.')}
  }
  return <section className="quote-area">
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / Contact</nav>
      <div className="contact-grid">
        <div className="quote-intro">
          <h1 id="quote-start" style={{scrollMarginTop:100}}>Get a packaging quote</h1>
          <p>Tell us what you’re packing, how many you need and where to ship. We’ll check the model, printing options and lead time.</p>
          <div className="quote-direct">
            <strong>Speak with sales</strong>
            <a className="sales-address" href={incomplete?'mailto:'+address:mail} onClick={()=>track('quote_email_open')}>{address}</a>
            <a href={incomplete?chat:wa} onClick={()=>track('quote_whatsapp_open')} target="_blank" rel="noreferrer">WhatsApp · +86 181 0251 1685</a>
          </div>
          <p className="quote-hint">Need help choosing? Include a photo of your cup rim, lid or current packaging in your email or chat.</p>
        </div>
        {status==='sent' ? <div className="form-success" role="status" ref={el=>el?.scrollIntoView({block:'nearest'})}>
          <h2>Thank you, we received your request.</h2><p>We’ll reply to {values.email} about {caseNames||model?.name||item||lines[code]}.</p>
          <Link to="/products/" className="text-link">Back to the catalog →</Link>
        </div> :
        <form className="inquiry-form" method="post" data-component="b2b-form" onSubmit={submit}>
          {!menu && model && <div className="quote-choice">{modelView(model.name) && <span className="sku-inset"><DetailWindow name={model.name} alt={model.name+' reference'} /></span>}<div><strong>{model.name}</strong><p>{model.details.split(' · ').slice(1).join(' · ')}</p>{model.warning && <p className="rim-note">{model.warning}</p>}</div><button type="button" disabled={status==='sending'} onClick={()=>{
            setModel(null)
            setStores(null)
            setValues(v=>v.message===preset.brief?{...v,message:''}:v)
            setClosure('')
            setBriefFields(v=>({...v,rim:'',cupRef:'',cupMaterial:'',machine:'',rollWidth:'',filmLabel:'',filmFinish:'',opening:''}))
            setNote('')
          }}>Remove</button></div>}
          <input type="text" hidden name="website" aria-hidden="true" tabIndex={-1} autoComplete="off"/>
          <fieldset disabled={status==='sending'}>
          {split && <fieldset className="quote-brief demand-tool">
            <legend>Compare delivery options</legend>
            <StoreFields fields={stores} plan={split} update={next=>{if(!started.current){started.current=true;track('quote_start')}setStores(next);setNote('')}}/>
            <p className="brief-hint">Include the two delivery cities or postal codes in your message for a freight comparison.</p>
            <button type="button" onClick={()=>{setStores(null);setNote('')}}>Remove store breakdown</button>
          </fieldset>}
          {menu && <fieldset className="quote-brief demand-tool">
            <legend>95 mm {menu.material.toUpperCase()} boba cups</legend>
            <MenuFields menu={menu} plan={planned} setMenu={v=>{if(!started.current){started.current=true;track('quote_start')}setMenu(v);setNote('')}}/>
            <button type="button" onClick={()=>{setMenu(null);setNote('')}}>Remove menu quantities</button>
          </fieldset>}
          {items && <fieldset className="quote-brief">
            <legend>{code==='food'?'PP bucket':'PET cup'} case order</legend>
            <CaseFields source={preset.from} items={items} setItems={v=>{
              if(!started.current){started.current=true;track('quote_start')}
              setItems(v)
              setNote('')
            }}/>
            <p className="brief-hint">The request includes separate lid pricing, confirmed case sizes and shipping weights. Add any special closure requirements below.</p>
            <button type="button" className="case-edit" onClick={()=>{setItems(null);setNote('')}}>Remove case list</button>
          </fieldset>}
          {mix && <div className="mix-quote">
            <strong>98 mm PET cups</strong>
            <ul>{order.lines.map(v=><li key={v.oz}>{v.row[0]} · {v.plan?format(v.quantity):'Check quantity'} · {v.lid}</li>)}</ul>
            <MixTotal plan={order}/>
            <details open={incomplete || undefined}>
              <summary>Edit sizes, quantities and lids</summary>
              <MixFields compact mix={mix} setMix={v=>{setMix(v);setNote('')}}/>
            </details>
            <button type="button" onClick={()=>{setMix(null);setNote('')}}>Remove cup list</button>
          </div>}
          <div className="form-row">
            <label className="form-field">Product line<select name="category" value={code} onChange={e=>{setCode(e.target.value);setStores(null);setMenu(null);setItems(null);setMix(null);setRuns(null);choosePackType('');setClosure('');setModel(null);setBriefFields(v=>({...v,rim:'',cupRef:'',cupMaterial:'',machine:'',rollWidth:'',filmLabel:'',filmFinish:'',opening:''}));setNote('')}}>
              {Object.entries(lines).map(([k,n])=><option key={k} value={k}>{n}</option>)}</select></label>
            <label className="form-field">I need<select name="inquiry_type" value={kind} onChange={e=>setKind(e.target.value)}>{types.map(t=><option key={t}>{t}</option>)}</select></label>
          </div>
          {!items && options && <fieldset className="quote-brief">
            <legend>Packaging details (optional)</legend>
            <label className="form-field">Packaging type
              <select name="packagingType" value={packType} onChange={e=>choosePackType(e.target.value)}>
                <option value="">Help me choose</option>
                {Object.entries(options).map(([key,[label]])=><option key={key} value={key}>{label}</option>)}
              </select>
            </label>
            {selected && <div className="form-row" key={packType}>
              {specs.map((value,i)=><label className="form-field" key={i}>{selected[1+2*i]}
                <input name={'spec'+i} placeholder={selected[2+2*i]} maxLength={80} value={value}
                  onChange={e=>{setSpecs(specs.map((v,j)=>i===j ? e.target.value : v));setNote('')}}/>
              </label>)}
            </div>}
          </fieldset>}
          {kind===types[2] && <label className="form-field">Printing preference<select value={print} name="print" onChange={e=>{setPrint(e.target.value);setNote('')}}>{Object.entries(prints).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>}
          {kind===types[2] && <fieldset className="quote-brief">
            <legend>Artwork details (optional)</legend>
            {batch ? <PrintRuns runs={runs} setRuns={next=>{setRuns(next);setNote('')}} pack={model?.pack}/> : <div className="form-row">
              <label className="form-field">Number of artworks<input name="artworkCount" inputMode="numeric" pattern="[0-9]+" maxLength={4} placeholder="e.g. 2" value={briefFields.artworkCount} onChange={updateBrief}/></label>
              <label className="form-field">Quantity per design<input name="perDesign" maxLength={40} placeholder="e.g. 10,000 pcs" value={briefFields.perDesign} onChange={updateBrief}/></label>
            </div>}
            <label className="form-field">Ink colors or references
              <input name="ink" type="text" maxLength={80} placeholder="e.g. 2 spot colors, navy and white" value={briefFields.ink} onChange={updateBrief}/>
            </label>
            <p className="brief-hint">Your request asks for first and repeat order costs, including separate setup, proof, closure and freight charges where applicable.</p>
            <label className="form-field">Artwork status<select name="artworkState" value={briefFields.artworkState} onChange={updateBrief}>
              <option value="">Select if known</option>
              {Object.entries(artworkStates).map(([key,label])=><option key={key} value={key}>{label}</option>)}
            </select></label>
          </fieldset>}
          {canSelectClosure && <label className="form-field">Lid or sealing film (optional)
            <select name="closure" value={closure} onChange={e=>{setClosure(e.target.value);setBriefFields(v=>({...v,machine:'',rollWidth:'',filmLabel:'',filmFinish:'',opening:''}));setNote('')}}>
              <option value="">Select if needed</option>
              {(code==='lids'?allLids:closureChoices).map(c=><option key={c}>{c}</option>)}
            </select></label>}
          {code==='lids' && <>
            <CupReference value={briefFields.cupRef} onChange={cupRef=>{
              setBriefFields(v=>({...v,cupRef,rim:'',cupMaterial:''}))
              setNote('')
            }}/>
            {reference ? <p className="brief-hint">For fit only. {reference}</p> :
              <label className="form-field">Your cup material and model (optional)
                <input name="cupMaterial" maxLength={90} placeholder="e.g. PP, 500 mL, supplier code" value={briefFields.cupMaterial} onChange={updateBrief}/>
              </label>}
          </>}
          {showOpening && <label className="form-field">Opening or straw requirement (optional)
            <input name="opening" maxLength={80} placeholder="e.g. 12 mm straw or closed top" value={briefFields.opening} onChange={updateBrief}/>
          </label>}
          {showRim && <label className="form-field">Measured cup rim in mm (optional)
            <input name="rim" maxLength={40} placeholder="e.g. 95 mm outer rim" value={briefFields.rim} onChange={updateBrief}/>
          </label>}
          {rimNote && <p className="brief-hint">{rimNote}</p>}
          {showMachine && <p className="brief-hint">Measure the width of the film from edge to edge. You can also send a photo of the label by email or WhatsApp.</p>}
          {showMachine && <label className="form-field">Sealing machine brand / model (optional)
            <input name="machine" maxLength={80} placeholder="e.g. brand and model on nameplate" value={briefFields.machine} onChange={updateBrief}/>
          </label>}
          {showMachine && <label className="form-field">Film finish or print request (optional)
            <input name="filmFinish" maxLength={100} placeholder="e.g. easy peel, logo, print repeat in mm" value={briefFields.filmFinish} onChange={updateBrief}/>
          </label>}
          {showMachine && <div className="form-row">
            <label className="form-field">Film roll width in mm (optional)
              <input name="rollWidth" maxLength={16} placeholder="Width across the film" value={briefFields.rollWidth} onChange={updateBrief}/>
            </label>
            <label className="form-field">Film label or material (optional)
              <input name="filmLabel" maxLength={60} placeholder="Code printed on the roll" value={briefFields.filmLabel} onChange={updateBrief}/>
            </label>
          </div>}
          {model?.pair && <p className="brief-hint">Enter the total quantity below. If you know the split, list the quantity for each model in your message.</p>}
          {kind===types[2] && <p className="brief-hint">For a print proof, attach your artwork in your email or WhatsApp app. This form sends text only.</p>}
          <label className="form-field">What should we quote?{needsDescription ? ' *' : ''}
            <textarea name="message" rows="3" maxLength="1000" required={needsDescription} value={values.message} onChange={change} placeholder={code==='food'?'Food type, portion size, closure and other items…':'Size, lid or film, logo printing and any other packaging…'}/></label>
          <div className="form-row">
            {!split && !menu && !cases && !mix && !batch && <label className="form-field">Order quantity<input name="quantity" maxLength="60" placeholder="e.g. 20,000 pcs" value={values.quantity} onChange={change}/></label>}
            <label className="form-field">Ship to<input name="country" autoComplete="country-name" maxLength="90" placeholder="Country or port" value={values.country} onChange={change}/></label>
          </div>
          {packing && !batch && <p className="packing-note" role="status">{packing}</p>}
          {!directOnly && <><div className="form-row">
            <label className="form-field">Name *<input required name="name" autoComplete="name" maxLength="100" value={values.name} onChange={change}/></label>
            <label className="form-field">Email *<input required name="email" autoComplete="email" type="email" maxLength="160" value={values.email} onChange={change}/></label>
          </div>
          <label className="form-field">Company (optional)<input name="company" autoComplete="organization" maxLength="120" value={values.company} onChange={change}/></label>
          {overLimit && <p role="alert">Please shorten your message by {message.length-1500} characters to send the form, or use the email draft below.</p>}
          <button type="submit" disabled={overLimit || !!incomplete} className="btn btn-primary quote-send">{status==='sending' ? 'Sending…' : status==='failed'?'Try again':'Send inquiry'}</button></>}
          </fieldset>
          {status==='invalid' && <p role="alert">Please check the email address and your request details, or send the draft below.</p>}
          {status==='missing' && <p role="alert">Please enter your name and a product or project description.</p>}
          {status==='failed' && <p role="alert">We couldn’t confirm delivery. Your details are still here. Please send your request by email or WhatsApp below.</p>}
          {!incomplete && <div className="quote-alternatives">
            <p>{directOnly ? 'Choose how to send your request.' : 'Prefer email or WhatsApp?'} Review your draft and press Send in your app.</p>
            <div><a className={'btn '+(directOnly?'btn-primary':'btn-outline')} href={mail} onClick={()=>track('quote_email_open')}>Open email draft</a>
              <a className="btn quote-whatsapp" href={wa} onClick={()=>track('quote_whatsapp_open')} rel="noreferrer" target="_blank">Open WhatsApp</a></div>
            <button type="button" onClick={copy}>Copy request</button>
            <span role="status">{note}</span>
            {note.startsWith('Select') && <textarea readOnly rows="6" aria-label="Your request" onFocus={e=>e.target.select()} value={draft}/>}
          </div>}
        </form>}
      </div>
    </div>
  </section>
}


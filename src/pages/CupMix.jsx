import React, {useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {ArrowDown} from 'lucide-react'
import {useJsonLd, useSEO} from '../seo.jsx'
import {fallbackImages,imageAltFor} from '../data/verifiedImages.js'
import {catalogLink} from '../data/modelViews.js'
import {mixSource,menuSizes,readMix,mixPlan,mixQuery,mixDescription,lidOptions,lidEstimate,format} from '../data/cupMix.js'
import {cartonPlan} from '../data/cartons.js'
import {BuyingHero} from './Buying.jsx'
import {DetailWindow} from './ModelView.jsx'
import './cup-mix.css'

const title='Wholesale Clear Plastic Cups with Lids | 12, 16 & 20 oz'
const description='Compare 98 mm PET cups for 12, 16 and 20 oz drinks. Choose lids, estimate cartons and request wholesale pricing for several cup sizes in one inquiry.'
const site='https://claropack.com'
const url=site+'/'+mixSource+'/'
const image=fallbackImages.stack
const faq=[
  ['Can the same lid fit all three sizes?', 'All four cup profiles have a listed 98 mm rim. The bead shape and lid channel also matter. Request one lid code for testing across the range and check each cup for a secure snap, leaks and easy removal.'],
  ['Which 16 oz plastic cups with lids should I compare?', 'The 98-500 B PET is 121 mm tall, 5 mm shorter than the 98-500 A PET. Both have a 62 mm base and a listed capacity of 500 mL. If shelf space is tight, measure both samples with your selected lid in place.'],
  ['Can I use a 700 mL cup for a full 24 oz drink?', 'A 24 US fl oz drink occupies about 710 mL before any gap under the lid. A 700 mL cup falls short. Measure the finished drink with ice and request a larger sample.'],
  ['Are lids included in the carton count?', 'Each listed carton contains 1,000 cups. Ask for a separate lid price, pack count and carton dimensions. Minimum quantities can vary by size, lid and print design.']
]
const schema={'@context':'https://schema.org','@graph':[
  {'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Plastic cups','/products/'],['Clear cups with lids','/'+mixSource+'/']].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:site+path}))},
  {'@type':'CollectionPage',name:title,url,description,image:site+image,mainEntity:{'@type':'ItemList',
    itemListElement:menuSizes.flatMap(v=>v.options).map(([name,rim,capacity,dims,weight,pack],i)=>({
      '@type':'ListItem',position:i+1,name,url:site+catalogLink(name),description:[capacity,rim+' rim',dims,weight,pack+' per carton'].join(' · ')
    }))}},
  {'@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}
]}

export function MixFields({mix,setMix,compact=false}){
  const change=(oz,patch)=>setMix(mix.map(v=>v.oz===oz ? {...v,...patch}:v))
  return <div className={'mix-fields'+(compact?' mix-compact':'')}>
    {mix.map(({row,qty,lid,oz},i)=>{
      const {options,ml,drink,room}=menuSizes[i]
      const [model,,,dims,weight,pack]=row
      const plan=cartonPlan(qty,pack)
      const error=!!qty.trim()&&!plan
      return <div key={oz} className="mix-size">
        {!compact && <Link className="sku-inset" target="_blank" rel="noopener" to={catalogLink(model)} aria-label={'See dimensions for '+model}><DetailWindow name={model} alt={model+' cup dimensions'}/></Link>}
        <div className="mix-size-title"><strong>{oz} oz</strong> <span>{ml} mL cup</span></div>
        {!compact && <p>{drink} mL filled · {room} mL left</p>}
        {options.length>1 ? <label>Cup profile for 16 oz
          <select value={model} onChange={e=>change(oz,{row:options.find(r=>r[0]===e.target.value)})}>
            {options.map(r=><option key={r[0]} value={r[0]}>{r[0]} · {r[3].split(' × ')[1]} mm tall</option>)}
          </select></label> : <strong className="mix-code">{model}</strong>}
        {!compact && <p>{dims} · {weight}<br/><Link className="text-link" target="_blank" rel="noopener" to={catalogLink(model)}>View size photo →</Link></p>}
        <label>Lid for {oz} oz
          <select value={lid} onChange={e=>change(oz,{lid:e.target.value})}>
            {lidOptions.map(v=><option key={v}>{v}</option>)}
          </select></label>
        <label>{oz} oz cups needed
          <input name={'qty'+oz} inputMode="numeric" placeholder="Leave blank to skip" maxLength={11} value={qty}
            aria-invalid={error} onChange={e=>change(oz,{qty:e.target.value})}/>
        </label>
        {error ? <small role="alert">Enter a positive whole quantity or clear this size.</small> :
          plan && <small>{format(plan.cartons)} {plan.cartons===1?'carton':'cartons'} · {format(plan.units)} cups packed</small>}
      </div>
    })}
  </div>
}

export function MixTotal({plan}){
  const lids=plan.valid ? lidEstimate(plan.lines) : 0
  return <div className="mix-total" aria-live="polite">{plan.valid ?
    <><strong>{format(plan.total)} cups requested</strong>
    <span>{format(plan.cartons)} full {plan.cartons===1?'carton':'cartons'} · {format(plan.extra)} extra cups if rounded up</span>
      {lids>0 && <span>{format(lids)} lids estimated at one per requested cup on lines with lids. Extra cups are excluded. Confirm lid fit and carton counts separately.</span>}</> :
    plan.lines.length ? 'Correct the quantities marked above.' : 'Enter a quantity for at least one size.'}</div>
}

export default function CupMix(){
  const [mix,setMix]=useState(()=>readMix())
  const plan=mixPlan(mix)
  const origin=useLocation().state?.guide
  const query=mixQuery(plan.lines)
  if(origin) query.set('guide',origin)
  const chat='https://wa.me/8618102511685?text='+encodeURIComponent(plan.valid ?
    'Hello Claropack, please quote the following.\n'+mixDescription(plan.lines) :
    'Hello Claropack, I need help choosing 98 mm clear cups and lids for my menu.')
  useSEO({title,description,image,imageAlt:imageAltFor(image)})
  useJsonLd(schema)
  return <div className="buying-page cup-mix">
    <BuyingHero name="Clear cups with lids" title="Wholesale Clear Plastic Cups with Lids" image={image}
      imageAlt={imageAltFor(image)} caption="Clear cold cups for cafés and beverage distributors"
      actions={<><a href="#order-sizes" className="btn btn-primary">Choose sizes and lids <ArrowDown size={18}/></a>
      <Link className="text-link" to="/contact/?from=clear-plastic-cups-with-lids&category=pet&intent=sample&closure=Help+me+match+a+closure">Ask for samples →</Link></>}>
      Build a 12, 16 and 20 oz drink menu around a 98 mm rim. Compare PET cup dimensions and request a price for each size and lid in one message.
    </BuyingHero>
    <section id="order-sizes" className="section"><div className="container">
      <h2>Compare 12, 16 and 20 oz plastic cups with lids</h2>
      <p className="mix-lead">Include ice in the finished drink. The models below leave at least 20 mL under the lid on paper. Test the actual fill line with your recipe and lid.</p>
      <div className="mix-reference">
        <div><table><caption>Listed capacity and space left after filling</caption>
        <thead><tr><th scope="col">US fl oz</th><th scope="col">Drink</th><th scope="col">Cup</th><th scope="col">Space left</th></tr></thead>
        <tbody>{menuSizes.map(v=><tr key={v.oz}><th scope="row">{v.oz} oz</th><td>{v.drink} mL</td><td>{v.ml} mL</td><td>{v.room} mL</td></tr>)}</tbody></table>
        <small>US fluid ounces × 29.57353 mL, rounded to one decimal place. <a className="text-link" href="https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8" target="_blank" rel="noreferrer">NIST conversion table</a></small></div>
        <div><h3>How much room do 20 oz cups need?</h3><p>A 20 oz drink fills about 591.5 mL. A 600 mL cup leaves only 8.5 mL. The 630 mL model leaves about 38.5 mL.</p>
        <Link className="text-link" to="/blog/plastic-cup-oz-to-ml-chart/#cup-finder">Try another fill allowance →</Link></div>
      </div>
      <h2>Request wholesale prices by size</h2>
      <p className="mix-lead">Leave unused quantities blank. Each model below packs 1,000 cups per carton. Cup dimensions show top diameter × height × base diameter.</p>
      <MixFields mix={mix} setMix={setMix}/>
      <div className="mix-review">
        <MixTotal plan={plan}/>
        <div className="mix-actions">
        <a className="text-link" href={chat} target="_blank" rel="noreferrer">{plan.valid?'Open WhatsApp draft':'Ask on WhatsApp'}</a>
        {plan.valid ? <Link className="btn btn-primary" to={'/contact/?'+query}>Review quote request →</Link> :
          <button type="button" className="btn btn-primary" disabled>Review quote request →</button>}
        </div>
      </div>
      <p className="mix-lead">Need custom printed cups with lids? {plan.valid ?
        <Link className="text-link" to={'/contact/?'+query+'&intent=print'}>Request a logo quote for these sizes →</Link> :
        'Enter at least one valid quantity to request a logo quote for your selection.'} Ask for a separate artwork proof for each size.</p>
      <p className="mix-lead">The estimate rounds each size separately. We’ll confirm minimum quantities, lid fit and lid pricing before you order.</p>
    </div></section>
    <section className="section mix-help"><div className="container">
      <h2>Which lid should you sample?</h2>
      <div className="mix-lids">
        {[
          ['Flat lid','For iced tea or coffee with a straw, check the opening against the straw diameter.'],
          ['Dome / half-round','For whipped cream or fruit, measure the topping above the rim and ask for the inside dome height.'],
          ['Sip / strawless lid','For a drink served without a straw, test flow through the sip opening and check the vent.']
        ].map(([name,text])=><div key={name}><span className="sku-inset"><DetailWindow name={name} alt={name+' profile example'}/></span><h3>{name}</h3><p>{text}</p></div>)}
      </div>
      <p>These photos illustrate lid styles. <Link className="text-link" to="/products/lids-sealing-films/">Check lid specifications</Link> before choosing a 98 mm match.</p>
      <aside className="mix-wide">
        <h3>Need 24 oz plastic cups with lids?</h3>
        <p>A full 24 US fl oz serving leaves about 40 mL in the 117-750 PET. This wide cup needs a separate lid check. Test the 92 mm base in your cup holder before you order.</p>
        <div className="mix-actions">
          <Link className="text-link" to="/blog/24-oz-plastic-cups-with-lids-95mm-vs-117mm/">Compare 95 mm and 117 mm cups for 24 oz →</Link>
          <Link className="text-link" to={catalogLink('117-750 PET')} target="_blank" rel="noopener">See the 750 mL drawing →</Link>
          <Link className="text-link" to="/contact/?from=clear-plastic-cups-with-lids&model=117-750+PET&intent=sample&closure=Help+me+match+a+closure&oz=24&space=20">Request a 24 oz trial →</Link>
        </div>
      </aside>
      <h2>Ordering cups and lids together</h2>
      {faq.map(([q,a])=><details key={q} className="faq-item"><summary>{q}</summary><p>{a}</p></details>)}
      <div className="buying-actions"><Link to="/custom-printed-cups/" className="text-link">Plan a logo print run →</Link>
        <Link to="/blog/us-standard-98mm-pet-cups-guide/" className="text-link">Compare the full 98 mm range →</Link></div>
    </div></section>
  </div>
}

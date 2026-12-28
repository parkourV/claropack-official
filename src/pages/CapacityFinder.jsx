import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data/categories.jsx'
import { mlPerOz, closureChoices } from '../data/buyerGuides.js'
import { reviewRim } from '../data/cartons.js'

const options = ['pet-cold-cups','injection-pp-cups'].map(slug=>
  categories[slug].specs.rows.filter(row=>!reviewRim(row) && !/Bucket|Torch/.test(row[0]) && /^\d/.test(row[2]))
    .map(([model,rim,capacity])=>({model,rim,ml:Number(capacity.replace(/,| ml/g,''))}))
    .sort((a,b)=>a.ml-b.ml || Math.abs(parseInt(a.rim)-95)-Math.abs(parseInt(b.rim)-95))
)

export default function CapacityFinder() {
  const [oz,setOz]=useState('16')
  const [space,setSpace]=useState('20')
  const [closure,setClosure]=useState('')
  const volume=Number(oz)*mlPerOz
  const required=Math.ceil(volume+Number(space))
  const valid=/^\d{1,2}([.]\d{1,2})?$/.test(oz) && volume>0 && /^\d{1,3}$/.test(space)
  const matches=valid ? options.map(rows=>rows.find(r=>r.ml>=required)).filter(Boolean) : []
  return <section id="cup-finder" className="size-trial" aria-labelledby="size-trial-title">
    <h2 id="size-trial-title">Find a cup for your serving</h2>
    <p>Include ice and toppings in the finished volume. Adjust the example allowance to match your lid and filling process.</p>
    <div className="trial-sizes" role="group" aria-label="Common serving sizes in US fluid ounces">
      {[8,10,12,16,20,24,32].map(n=><button type="button" key={n} aria-pressed={Number(oz)===n} onClick={()=>setOz(String(n))}>{n} oz</button>)}
    </div>
    <div className="trial-fields">
      <label>Finished drink (US fl oz)<input type="text" inputMode="decimal" maxLength={5} value={oz} onChange={e=>setOz(e.target.value)}/></label>
      <label>Space to leave (mL)<input type="text" inputMode="numeric" maxLength={3} value={space} onChange={e=>setSpace(e.target.value)}/></label>
    </div>
    <label className="trial-closure">Lid or film to test (optional)
      <select value={closure} onChange={e=>setClosure(e.target.value)}>
        <option value="">No preference</option>
        {closureChoices.map(item=><option key={item}>{item}</option>)}
      </select>
    </label>
    <div aria-live="polite">
      {valid ? <p className="trial-result">About {volume.toFixed(1)} mL of drink + {Number(space)} mL of space. <strong>Look for at least {required} mL.</strong></p> :
        <p role="alert">Enter a drink size from 0.01 to 99.99 fl oz and a whole number from 0 to 999 mL for space.</p>}
      {matches.map(r=><div className="trial-row" key={r.model}>
        <div><strong>{r.model}</strong><br/>{r.ml} mL listed · {r.rim} rim</div>
        <Link className="btn" to={'/contact/?'+new URLSearchParams({from:'plastic-cup-oz-to-ml-chart',model:r.model,intent:'sample',oz,space,...(closure ? {closure} : {})})}>Ask for this sample →</Link>
      </div>)}
      {valid && !matches.length && <Link className="text-link" to="/contact/?from=plastic-cup-oz-to-ml-chart">No listed drink cup meets that target. Ask about other sizes →</Link>}
    </div>
    <small>The tool rounds the target up to a whole mL and shows one candidate per available material. Cups with unresolved dimensions or capacities are excluded. Check actual fill and closure fit with a sample. A lid preference is a request for testing. <Link className="text-link" to="/blog/cup-lid-compatibility-guide/">How to check lid fit →</Link></small>
  </section>
}

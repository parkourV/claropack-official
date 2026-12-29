import React, {useState} from 'react'
import {Link} from 'react-router-dom'
import {categories, lidClosure} from '../data/categories.jsx'
import {closureChoices} from '../data/buyerGuides.js'
import {orderSize} from '../data/cartons.js'

const pet = categories['pet-cold-cups'].specs.rows
const pp = categories['injection-pp-cups'].specs.rows
const round = ['90-500 PET','95-500 PET','98-500 A PET','98-500 B PET']
const injection = ['90-500 Flat-Bottom PP','90-500 U PP']
const picks = {
  'cup-lid-compatibility-guide': [...round,...injection],
  'cup-caliber-standardization-guide': round,
  '90mm-injection-lid-selection-guide': injection
}
const weights = categories['lids-sealing-films'].specs.rows.filter(row=>Number.isFinite(parseFloat(row[3])))
const weightPage = 'cup-lid-weight-caliber-guide'
export const hasLidTrial = slug => slug===weightPage || Object.hasOwn(picks,slug)

function Request({slug,model,closure,rim,qty}) {
  const q=new URLSearchParams({from:slug,closure,...(model ? {model} : {category:'lids'})})
  if (rim) q.set('rim',rim)
  if (qty) q.set('qty',String(qty))
  return <div className="lid-actions">
    <Link className="btn btn-primary" to={'/contact/?'+q+'&intent=sample'}>Request samples</Link>
    <Link className="text-link" to={'/contact/?'+q}>Get a bulk quote →</Link>
  </div>
}

function LidWeight({slug}) {
  const [type,setType]=useState(weights[0][0])
  const [units,setUnits]=useState('')
  const row=weights.find(r=>r[0]===type)
  const grams=parseFloat(row[3])
  const qty=orderSize(units)
  const kg=qty && (qty*grams/1000).toLocaleString('en-US',{maximumFractionDigits:4})
  return <aside className="lid-trial" id="lid-trial" aria-labelledby="lid-heading">
    <h3 id="lid-heading">How much will the lids weigh?</h3>
    <div className="lid-fields">
      <label>Lid style<select value={type} onChange={e=>setType(e.target.value)} name="lid-style">
        {weights.map(([name])=><option key={name}>{name}</option>)}
      </select></label>
      <label>Number of lids<input inputMode="numeric" name="lid-count" maxLength={11} placeholder="e.g. 10,000" value={units}
        onChange={e=>setUnits(e.target.value)} aria-invalid={!!units && !qty}/></label>
    </div>
    <p aria-live="polite">{units && !qty ? 'Enter a whole number from 1 to 999,999,999.' :
      <><strong>{qty ? kg+' kg of lids' : grams+' g per lid'}</strong> · {qty && qty.toLocaleString('en-US')+' × '+grams+' g · '}{row[2]} · {row[1]}</>}</p>
    <small>Estimated net weight excludes bags, cartons and pallets. Ask for packed weight before booking freight.</small>
    {(!units || qty) && <Request slug={slug} closure={lidClosure(type)} qty={qty}/>}
  </aside>
}

export default function LidTrial({slug}) {
  const [model,setModel]=useState('')
  const [rim,setRim]=useState('')
  const [closure,setClosure]=useState(closureChoices.at(-1))
  if (slug===weightPage) return <LidWeight slug={slug}/>
  const row=[...pet,...pp].find(r=>r[0]===model)
  const valid=!rim || (/^\d{1,3}(\.\d{1,2})?$/.test(rim) && Number(rim)>0)
  return <aside className="lid-trial" id="lid-trial" aria-labelledby="lid-heading">
    <h3 id="lid-heading">Check a lid against your cup</h3>
    <div className="lid-fields">
      <label>Cup to test<select name="trial-model" value={model} onChange={e=>setModel(e.target.value)}>
        <option value="">My own cup</option>
        {picks[slug].map(name=><option key={name}>{name}</option>)}
      </select></label>
      <label>Preferred closure<select name="trial-closure" value={closure} onChange={e=>setClosure(e.target.value)}>
        {closureChoices.map(c=><option key={c}>{c}</option>)}
      </select></label>
      {!row && <label>Outer rim in mm (optional)<input name="trial-rim" type="text" inputMode="decimal" value={rim} maxLength={6}
        onChange={e=>setRim(e.target.value.replace(',','.'))} aria-invalid={!valid} placeholder="e.g. 95"/></label>}
    </div>
    <p aria-live="polite">{row ? <><strong>{row[1]} rim · {row[2]}</strong> · {row[3].split(' × ')[1]} mm tall</> :
      valid ? 'Measure straight across the center, from outside edge to outside edge.' : 'Enter a positive diameter in mm, such as 95 or 95.5.'}</p>
    <small>{closure==='Sealing film' ? 'Add your sealer model on the next screen so we can check the film and insert.' :
      'We’ll check your requested style against the rim profile. Test the actual pair before placing a bulk order.'}</small>
    {(row || valid) && <Request slug={slug} closure={closure} model={model} rim={row ? '' : rim}/>}
  </aside>
}

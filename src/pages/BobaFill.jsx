import React,{useState} from 'react'
import {Link} from 'react-router-dom'
import {mlPerOz,closureChoices} from '../data/buyerGuides.js'
import {categories} from '../data/categories.jsx'

const guide='bubble-tea-cup-sizes-guide'
const families=[
  ['pet-cold-cups',['95-500 PET','95-700 PET']],
  ['injection-pp-cups',['95-500 Flat-Bottom PP','95-750 Flat-Bottom PP']]
].map(([key,names])=>names.map(name=>{
  const row=categories[key].specs.rows.find(r=>r[0]===name)
  return {name,ml:parseInt(row[2]),height:row[3].split(' × ')[1]}
}))

function fillPlan(size,measured,space){
  if(!['16','22'].includes(size) || !/^(0|[1-9]\d{0,2})$/.test(space) ||
    (measured!=='' && !/^[1-9]\d{0,3}$/.test(measured)))return null
  const drink=measured?Number(measured):Number(size)*mlPerOz
  const target=Math.ceil(drink+Number(space))
  const matches=families.map(rows=>rows.find(r=>r.ml>=target)).filter(Boolean)
  const basis=measured?'Measured drink including ice and toppings':'Menu estimate including ice and toppings'
  const text=size+' US fl oz menu. '+basis+': '+Number(drink.toFixed(1))+' mL. Requested headspace: '+space+' mL. Minimum listed capacity: '+target+' mL.'
  return {drink,target,matches,text}
}

export function recipeRequest(params,from,model){
  if(from!==guide || params.get('intent')!=='sample' || !params.has('serving'))return ''
  const plan=fillPlan(params.get('serving'),params.get('measured')??'',params.get('space')??'')
  if(!plan)return ''
  if(model && plan.matches.some(r=>r.name===model.name))return plan.text+' Please confirm usable fill, closure fit and sample availability.'
  if(!model && !plan.matches.length && !params.has('model'))return plan.text+' Can you suggest a larger cup and a matching closure for a fill test?'
  return ''
}

export default function BobaFill(){
  const [size,setSize]=useState('16')
  const [measured,setMeasured]=useState('')
  const [space,setSpace]=useState('20')
  const [closure,setClosure]=useState('')
  const plan=fillPlan(size,measured,space)
  const sample=name=>'/contact/?'+new URLSearchParams({from:guide,intent:'sample',serving:size,space,
    ...(measured?{measured}:{}),...(name?{model:name}:{category:'mixed'}),...(name && closure?{closure}:{})})
  return <section className="size-trial" id="boba-fill" aria-labelledby="fill-heading" style={{scrollMarginTop:105}}>
    <h3 id="fill-heading">Which 95 mm cup should I sample?</h3>
    <p>Choose your menu size. If the ounces cover liquid alone, measure the full drink with ice and pearls in a graduated container and enter that reading below.</p>
    <div className="trial-sizes" role="group" aria-label="Milk tea menu size">
      {['16','22'].map(n=><button key={n} type="button" aria-pressed={size===n} onClick={()=>{if(n!==size){setSize(n);setMeasured('')}}}>{n} oz</button>)}
    </div>
    <div className="trial-fields">
      <label>Measured drink (mL, optional)<input inputMode="numeric" name="recipeMl" maxLength={4} placeholder={'Use '+(Number(size)*mlPerOz).toFixed(1)+' mL'} value={measured} onChange={e=>setMeasured(e.target.value)}/></label>
      <label>Space to leave (mL)<input inputMode="numeric" name="recipeSpace" maxLength={3} value={space} onChange={e=>setSpace(e.target.value)}/></label>
    </div>
    <small>20 mL is an example. Use your own clearance for the lid or film.</small>
    <div role="status">
      {plan?<p className="trial-result">{measured?'Measured':'Estimated'} drink {Number(plan.drink.toFixed(1))} mL + {space} mL of space. <strong>Allow at least {plan.target} mL.</strong>
        {plan.target>families[0][1].ml && plan.matches.length>0 && <> The largest PET option here is {plan.target-families[0][1].ml} mL short of that target.</>}
      </p>:
        <p>Use whole mL. Enter 1–9,999 for the drink or leave it blank. Enter 0–999 for space.</p>}
    </div>
    {plan && (plan.matches.length?<><label className="trial-closure">Closure to test
      <select name="recipeClosure" value={closure} onChange={e=>setClosure(e.target.value)}>
        <option value="">No preference</option>{closureChoices.map(v=><option key={v}>{v}</option>)}
      </select></label>
      {plan.matches.map(r=><div key={r.name} className="trial-row">
        <div><strong>{r.name}</strong><br/>{r.ml} mL listed · {r.height} mm tall<br/>{r.ml===plan.target?'Exactly at target':(r.ml-plan.target)+' mL above target'}</div>
        <Link className="btn" to={sample(r.name)}>Request this sample →</Link>
      </div>)}</>:<Link className="text-link" to={sample()}>These four cups are too small. Ask for a larger option →</Link>)}
    <small>We compare 500 and 700 mL PET with 500 and 750 mL flat-bottom PP and show the smallest candidate per material. Test the actual fill line, rim and machine clearance before ordering.</small>
  </section>
}

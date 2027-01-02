import React,{useState} from 'react'
import {Link} from 'react-router-dom'
import {categories} from '../data/categories.jsx'
import {useStoreDraft} from '../data/salesRoute.js'
import {orderSize} from '../data/cartons.js'
import {fmt,perCase} from '../data/caseOrder.js'
import './order-tools.css'

export const storeGuide='bulk-boba-cups-two-store-order'
const options=['95-500 PET','95-700 PET','95-500 Flat-Bottom PP','95-750 Flat-Bottom PP']
const packs=new Map([...categories['pet-cold-cups'].specs.rows,...categories['injection-pp-cups'].specs.rows]
  .filter(row=>options.includes(row[0])).map(row=>[row[0],perCase(row)]))
const cases=n=>fmt(n)+(n===1?' case':' cases')
export function storePlan(name,fields){
  const pack=packs.get(name)
  const a=orderSize(fields.a),b=orderSize(fields.b)
  const sleeve=fields.sleeve.trim()?orderSize(fields.sleeve):1
  if(!fields.a.trim() && !fields.b.trim())return {error:'Enter both shop quantities to compare shipments.'}
  if(!pack || !a || !b || a+b>999999999)return {error:'Enter a positive whole number for each shop, up to 999,999,999 cups in total.'}
  if(!sleeve || pack%sleeve!==0)return {error:'Use a sleeve count that divides evenly into the case pack, or leave it blank.'}
  const first=Math.ceil(a/pack),second=Math.ceil(b/pack)
  const x=Math.ceil(a/sleeve)*sleeve,y=Math.ceil(b/sleeve)*sleeve
  const shared=Math.ceil((x+y)/pack),separate=first+second
  const rule=fields.sleeve.trim()?fmt(sleeve)+' cups per sleeve assumed.':'Individual cups assumed for planning. Sleeve count unknown.'
  const text=[
    'Shop A needs '+fmt(a)+' cups. Shop B needs '+fmt(b)+' cups. '+rule,
    'Separate deliveries: '+cases(first)+' + '+cases(second)+' = '+cases(separate)+'.',
    'One delivery: '+cases(shared)+' ('+fmt(shared*pack)+' cups). Allocate '+fmt(x)+' and '+fmt(y)+' cups.',
    'Please compare freight for both routes and confirm sleeve count, case pack and minimums.'
  ].join('\n')
  return {first,second,separate,shared,pack,x,y,total:a+b,rule,text}
}

export function readStores(q,from,model){
  if(from!==storeGuide || !model || !packs.has(model.name) || q.get('intent')!=='bulk')return null
  const fields={a:q.get('shopA')||'',b:q.get('shopB')||'',sleeve:q.get('sleeve')||''}
  return storePlan(model.name,fields).error?null:fields
}

export function StoreFields({fields,update,plan}){
  const input=(key,label,hint)=><label>{label}
    <input inputMode="numeric" name={'store-'+key} value={fields[key]} placeholder={hint} maxLength={11}
      onChange={e=>update({...fields,[key]:e.target.value})}/>
  </label>
  return <>
    <div className="demand-grid">
      {input('a','Shop A · cups needed','e.g. 1,100')}
      {input('b','Shop B · cups needed','e.g. 900')}
    </div>
    <div className="demand-grid">
      {input('sleeve','Cups per sleeve (optional)','Unknown')}
      <span>Leave blank for a theoretical minimum. Confirm the sleeve count before allocating stock.</span>
    </div>
    <div className="demand-total" role="status">{plan.error || <>
      <strong>{plan.shared<plan.separate?'One fewer case with a shared delivery':'Same case count for both routes'}</strong>
      <span>Separate · {cases(plan.first)} + {cases(plan.second)} = {fmt(plan.separate*plan.pack)} cups</span>
      <span>Shared · {cases(plan.shared)} = {fmt(plan.shared*plan.pack)} cups</span>
      <span>Allocate {fmt(plan.x)} to A and {fmt(plan.y)} to B. Keep {fmt(plan.shared*plan.pack-plan.x-plan.y)} at the receiving point.</span>
    </>}</div>
  </>
}

export default function StoreOrder(){
  const [name,setName]=useState(options[0])
  const [fields,update]=useState({a:'',b:'',sleeve:''})
  const plan=storePlan(name,fields)
  const q=new URLSearchParams({from:storeGuide,model:name,intent:'bulk',shopA:fields.a,shopB:fields.b})
  if(fields.sleeve.trim())q.set('sleeve',fields.sleeve)
  const quote='/contact/?'+q
  useStoreDraft(storeGuide,name,plan.text,quote)
  return <aside id="store-order" className="case-sheet demand-tool" aria-labelledby="store-heading" style={{scrollMarginTop:110,marginBlock:32}}>
    <h3 id="store-heading">Compare two store orders</h3>
    <div className="demand-grid">
      <label>One cup model<select name="storeModel" value={name} onChange={e=>{setName(e.target.value);update({...fields,sleeve:''})}}>
        {options.map(code=><option key={code}>{code}</option>)}
      </select></label>
      <strong>{fmt(packs.get(name))} cups per case</strong>
    </div>
    {!fields.a && !fields.b && !fields.sleeve && <button className="case-edit" type="button" onClick={()=>update({a:'1100',b:'900',sleeve:''})}>Try the 1,100 + 900 example</button>}
    <StoreFields fields={fields} update={update} plan={plan}/>
    {!plan.error && <Link className="btn btn-primary" to={quote}>Quote both delivery options</Link>}
  </aside>
}

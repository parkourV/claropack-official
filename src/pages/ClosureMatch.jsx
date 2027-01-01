import React,{useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {categories,lidClosure} from '../data/categories.jsx'
import {reviewRim} from '../data/cartons.js'
import {useVisibleSheet} from './CaseOrder.jsx'
import './guide-quote.css'

const pet=categories['pet-cold-cups'].specs.rows
const pp=categories['injection-pp-cups'].specs.rows
const groups=[
  ['PET cold cups',pet],
  ['Injection PP cups',pp.filter(r=>!r[0].includes('Bucket'))],
  ['PP food buckets',pp.filter(r=>r[0].includes('Bucket'))]
]
const cups=new Map([...pet,...pp].map(row=>[row[0],row]))
const styles=new Map(categories['lids-sealing-films'].specs.rows.map(row=>[lidClosure(row[0]),row]))
const checks={
  'Flat lid':'Specify a closed top or straw opening. For a straw, include its outside diameter.',
  'Dome lid':'Measure how far the topping rises above the rim. Check the usable height under the dome.',
  'Strawless lid':'Check rim grip, vent position and sip flow with the drink and ice you serve.',
  'Sealing film':'Confirm the seal layer against the cup material. Check the machine insert and roll width separately.'
}

export function CupReference({value,onChange}){
  return <label className="form-field">Reference cup or bucket (optional)
    <select name="cupRef" value={value} onChange={e=>onChange(e.target.value)}>
      <option value="">My own cup or undecided</option>
      {groups.map(([group,rows])=><optgroup key={group} label={group}>
        {rows.map(([name,rim])=><option key={name} value={name}>{name} · {rim}</option>)}
      </optgroup>)}
    </select>
  </label>
}

export function measurementNote(rim,name,closure){
  const mm=Number(rim.trim().replace(',','.').replace(/\s*mm$/i,''))
  if(!Number.isFinite(mm) || mm<=0)return ''
  const cup=cups.get(name)
  if(cup && mm!==parseFloat(cup[1]))return 'Measurement differs from the nominal rim. Verify the drawing and actual sample.'
  if(!cup && outside(mm,closure))return 'Measurement outside the listed size. Ask for an alternative lid.'
  return ''
}

function outside(mm,closure){
  const fit=styles.get(closure)?.[1]
  if(!fit || closure==='Sealing film')return false
  const [min,max=min]=fit.split('–').map(v=>parseFloat(v))
  return mm<min || mm>max
}

export function referenceNote(name,closure){
  const cup=cups.get(name)
  if(!cup)return ''
  const listing=styles.get(closure)
  const fit=listing?.[1]
  const rim=parseFloat(cup[1])
  const conflict=outside(rim,closure)
  const check=conflict ? 'Outside the '+fit+'. Request an alternative lid for this rim.' :
    closure==='Sealing film' ? 'Check tooling and run a trial seal on this model.' :
    'Confirm the rim profile and test a physical sample.'
  return [cup[0]+' · nominal '+cup[1]+' · '+cup[3]+'.',reviewRim(cup),check].filter(Boolean).join(' ')
}

export default function ClosureMatch(){
  const sheet=useVisibleSheet()
  const {state}=useLocation()
  const [name,setName]=useState('')
  const [closure,setClosure]=useState(styles.has(state?.closure)?state.closure:'Flat lid')
  const [rim,setRim]=useState('')
  const value=rim.trim().replace(',','.')
  const valid=!value || (/^\d{1,3}(\.\d{1,2})?$/.test(value) && Number(value)>0)
  const row=styles.get(closure)
  const film=closure==='Sealing film'
  const query=new URLSearchParams({from:'lids-sealing-films',category:'lids',closure})
  if(name)query.set('cupRef',name)
  if(value && valid)query.set('rim',value)
  if(state?.guide)query.set('guide',state.guide)
  return <section id="match-closure" className="case-order" aria-labelledby="closure-heading">
    <div className="container case-layout">
      <div>
        <h2 id="closure-heading">Which lid or film fits your cup?</h2>
        <p>Two 500 mL cups can need different lids. The 90-500 PET has a 90 mm rim. The 95-500 PET has a 95 mm rim. Only the first is a candidate for our 90 mm sip lid.</p>
        <p>Already have cups? Measure across the outside of the rim. For film, keep the roll label and machine model handy.</p>
        <Link className="text-link" to="/blog/cup-lid-compatibility-guide/">How to measure a cup rim →</Link>
      </div>
      <div className="case-sheet" ref={sheet}>
        <CupReference value={name} onChange={v=>{setName(v);setRim('')}}/>
        <div className="lid-fields">
          <label>What do you need?
            <select name="matchStyle" value={closure} onChange={e=>setClosure(e.target.value)}>
              {[...styles].map(([key,r])=><option key={key} value={key}>{r[0]}</option>)}
            </select>
          </label>
          <label>Measured rim in mm (optional)
            <input name="matchRim" value={rim} inputMode="decimal" maxLength={8} placeholder="Outside edge to edge" aria-invalid={!valid} onChange={e=>setRim(e.target.value)}/>
          </label>
        </div>
        <div aria-live="polite" className="case-facts">
          <strong>{film?'Sealing film roll · confirm by cup and machine':row[1].replace('mm',' mm')+' · '+row[2]+' · '+row[3].replace('g (catalog table)',' g per lid')}</strong>
          {name && <span>{referenceNote(name,closure)}</span>}
          <span>{checks[closure] || 'Verify the opening, rim profile and grip on the selected cup.'}</span>
          {valid && measurementNote(value,name,closure) && <span>{measurementNote(value,name,closure)}</span>}
          {!valid && <span role="alert">Use a positive measurement in mm, such as 95 or 95.5.</span>}
        </div>
        {valid && <div className="lid-actions">
          <Link className="btn btn-primary" to={'/contact/?'+query+'&intent=sample'}>{film?'Request a film trial':'Request a lid sample'}</Link>
          <Link className="text-link" to={'/contact/?'+query}>Get a bulk quote →</Link>
        </div>}
      </div>
    </div>
  </section>
}

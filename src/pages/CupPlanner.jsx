import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories } from '../data/categories.jsx'
import { orderSize, cartonPlan, reviewRim } from '../data/cartons.js'
import './planner.css'

const groups = ['pet-cold-cups', 'injection-pp-cups'].map(key => categories[key].specs.rows)
const cups = groups.flat()
const format = value => value.toLocaleString('en-US')
const presets = {
  'bubble-tea-cup-sizes-guide': ['95-500 PET', '95-700 PET'],
  'us-standard-98mm-pet-cups-guide': ['98-500 A PET', '98-500 B PET'],
  'pet-cup-capacity-carton-planning-guide': ['90-500 PET', '95-700 PET'],
}
function CupColumn({row, side, setModel, quantity, source, typed}) {
  const [model, rim, capacity, dimensions, weight, pack] = row
  const warning = reviewRim(row)
  const plan = cartonPlan(quantity, pack)
  const params = new URLSearchParams({model, from:source, via:'carton'})
  if (plan && typed) params.set('qty', String(orderSize(quantity)))
  return <div className="cp-column">
    <label>Model {side}
      <select value={model} onChange={e=>setModel(e.target.value)}>
        {groups.map((rows,i)=><optgroup key={i} label={i===0?'PET cold cups':'Injection PP cups'}>
          {rows.map(([name])=><option key={name}>{name}</option>)}
        </optgroup>)}
      </select>
    </label>
    <div className="cp-spec">
      <strong>{/^\d/.test(capacity) ? capacity : 'Capacity unconfirmed'}</strong> · {rim} rim
      <br/>{dimensions} · {weight}
      {warning && <small>{warning}</small>}
    </div>
    <div className="cp-math">
      <span>{pack} per carton</span>
      <strong>{plan ? format(plan.cartons) + (plan.cartons===1?' carton':' cartons') : '—'}</strong>
      {plan && <span>{format(plan.units)} cups {plan.extra ? '('+format(plan.extra)+' extra)' : '(exact)'}</span>}
    </div>
    {plan && <Link className="cp-action" to={'/contact/?'+params} aria-label={'Request a quote for '+model}>Quote model {side} →</Link>}
  </div>
}
export function CupPlanner({source}) {
  const [first,second]=presets[source] || ['95-500 PET','95-500 U PP']
  const [a,setA]=useState(first)
  const [b,setB]=useState(second)
  const [qty,setQty]=useState('10,000')
  const [typed,setTyped]=useState(false)
  const valid=orderSize(qty)
  const props={quantity:qty,source,typed}
  return <section id="carton-planner" className="cp-plan" aria-labelledby="planner-title">
    <div className="cp-heading">
      <div>
        <h2 id="planner-title">How many cartons do you need?</h2>
        <p>Compare two options for the same order. Each estimate rounds up to full cartons.</p>
      </div>
      <label>{typed ? 'Cups needed' : 'Example quantity'}
        <input inputMode="numeric" value={qty} onChange={e=>{setTyped(true);setQty(e.target.value)}} onFocus={e=>e.target.select()} maxLength={11} aria-invalid={!valid} aria-describedby="cp-hint" />
      </label>
    </div>
    {!valid && <p role="alert">Enter a whole number from 1 to 999,999,999. Use commas only to separate thousands.</p>}
    <div className="cp-compare" aria-live="polite">
      <CupColumn {...props} side="A" row={cups.find(r=>r[0]===a)} setModel={setA}/>
      <CupColumn {...props} side="B" row={cups.find(r=>r[0]===b)} setModel={setB}/>
    </div>
    <p id="cp-hint">{typed ? 'Your requested quantity carries over to the quote.' : 'Enter your quantity to include it in the quote.'} Carton counts are packing estimates. Confirm the minimum order and lid fit separately.</p>
    <a className="cp-export" href="/claropack-cup-specs.csv" download>Download all {cups.length} cup specifications (CSV)</a>
  </section>
}

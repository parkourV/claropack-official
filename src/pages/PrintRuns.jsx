import React from 'react'
import {cartonPlan,orderSize} from '../data/cartons.js'
import './print-runs.css'

const fmt=n=>n.toLocaleString('en-US')
export function printPlan(runs,pack){
  const counts=runs.map(orderSize)
  const total=counts.reduce((a,b)=>a+b,0)
  const empty=runs.length===1 && !runs[0].trim()
  const valid=!empty && counts.length>0 && counts.length<=4 && counts.every(Boolean) && total<=999999999
  const cartons=valid && pack ? counts.map(n=>cartonPlan(n,pack)) : []
  const units=cartons.reduce((s,row)=>s+row.units,0)
  return {
    valid,empty,total,counts,
    query:valid ? {runs:counts.join('.')} : {},
    packing:cartons.length ? 'Packed separately by design, '+fmt(cartons.reduce((s,row)=>s+row.cartons,0))+' full cartons would hold '+fmt(units)+' cups ('+fmt(units-total)+' extra). Confirm packing and minimums per design.' : ''
  }
}
export function readPrintRuns(value){
  if(!value || !/^[1-9]\d{0,8}(?:\.[1-9]\d{0,8}){0,3}$/.test(value)) return null
  const runs=value.split('.')
  return printPlan(runs).valid ? runs : null
}
export default function PrintRuns({runs,setRuns,pack}){
  const plan=printPlan(runs,pack)
  return <fieldset className="print-runs">
    <legend>Quantity by design (optional)</legend>
    {runs.map((qty,index)=><div className="run-line" key={index}>
      <label>Design {index+1}
        <input name={'run'+index} inputMode="numeric" maxLength={11} placeholder="Cups" value={qty}
          aria-invalid={!plan.empty && !orderSize(qty)}
          onChange={e=>setRuns(runs.map((v,i)=>i===index ? e.target.value:v))}/>
      </label>
      {runs.length>1 && <button type="button" aria-label={'Remove design '+(index+1)} onClick={()=>setRuns(runs.filter((_,i)=>i!==index))}>Remove</button>}
    </div>)}
    {runs.length<4 && <button className="add-design" type="button" onClick={()=>setRuns([...runs,''])}>+ Add another design</button>}
    {!plan.empty && !plan.valid && <p role="alert">Enter whole cups for each design or remove unused designs. The maximum total is 999,999,999.</p>}
    {plan.valid && <p role="status"><strong>{fmt(plan.total)} cups across {runs.length} {runs.length===1?'design':'designs'}</strong> {plan.packing}</p>}
  </fieldset>
}

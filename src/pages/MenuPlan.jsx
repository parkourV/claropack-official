import React,{useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {categories} from '../data/categories.jsx'
import {closureChoices} from '../data/buyerGuides.js'
import {cartonPlan,orderSize} from '../data/cartons.js'
import {fmt} from '../data/caseOrder.js'
import {useVisibleSheet} from './CaseOrder.jsx'
import './order-tools.css'

const menus={
  pet:['95-500 PET','95-700 PET'],
  pp:['95-500 Flat-Bottom PP','95-750 Flat-Bottom PP']
}
const rows=[...categories['pet-cold-cups'].specs.rows,...categories['injection-pp-cups'].specs.rows]
const sizes=[16,22]

export function menuPlan({material,counts}){
  const lines=menus[material].map((name,i)=>{
    const row=rows.find(r=>r[0]===name)
    return {row,oz:sizes[i],target:orderSize(counts[i]),plan:cartonPlan(counts[i],row[5])}
  })
  const active=lines.filter(l=>l.plan)
  const sum=key=>active.reduce((n,l)=>n+l.plan[key],0)
  const total=active.reduce((n,l)=>n+l.target,0)
  const valid=total>0 && total<=999999999 && lines.every((l,i)=>l.plan || !counts[i].trim())
  const details=['95 mm bubble tea cup order',...active.map(({row,oz,target,plan})=>
    oz+' US fl oz menu — '+row[0]+' ('+row[2]+'), target '+fmt(target)+' cups. '+fmt(plan.cartons)+' cases × '+row[5]+' = '+fmt(plan.units)+' pcs.'),
    'Please confirm usable fill with ice and pearls, closure fit and MOQ for each model. Quote the requested quantities and full cases separately. Include freight and lead time.'].join('\n')
  return {lines,total,valid,extra:sum('extra'),cartons:sum('cartons'),units:sum('units'),
    model:valid?{name:active.map(l=>l.row[0]).join(', '),details,code:material}:null}
}

export function readMenu(q,from){
  const material=q.get('menu')
  if(from!=='bubble-tea-cups' || !Object.hasOwn(menus,material) || q.has('model') || q.has('item') || q.has('category'))return null
  const menu={material,counts:sizes.map(oz=>q.get('q'+oz)||'')}
  return menuPlan(menu).valid?menu:null
}

export function MenuFields({menu,setMenu,plan}){
  return <>
    <div className="demand-grid">
      {plan.lines.map(({row,oz,plan:line},i)=><label key={oz}>{oz} oz cups needed
        <input inputMode="numeric" name={'q'+oz} value={menu.counts[i]} placeholder={i?'e.g. 1,400':'e.g. 3,200'} maxLength={11}
          aria-invalid={!!menu.counts[i] && !line}
          onChange={e=>setMenu({...menu,counts:menu.counts.map((v,j)=>j===i?e.target.value:v)})}/>
        <span>{row[0]} · {row[2]}</span>
        <span>{row[5]} per case</span>
        {line && <b>{fmt(line.cartons)} {line.cartons===1?'case':'cases'} · {fmt(line.units)} pcs</b>}
      </label>)}
    </div>
    <div className="demand-total" role="status">
      {plan.valid?<><strong>{fmt(plan.total)} requested · {fmt(plan.cartons)} full cases</strong>
        <span>{fmt(plan.units)} cups in full cases, {fmt(plan.extra)} above target. Quote both quantities before ordering.</span></>:
        menu.counts.some(Boolean)?'Use positive whole numbers up to 999,999,999 cups in total. Leave unused sizes blank.':'Enter one or both quantities. Cartons are rounded up separately for each cup size.'}
    </div>
  </>
}

export default function MenuPlan({closure,setClosure}){
  const [menu,setMenu]=useState({material:'pet',counts:['','']})
  const plan=menuPlan(menu)
  const sheet=useVisibleSheet()
  const guide=useLocation().state?.guide
  const q=new URLSearchParams({from:'bubble-tea-cups',menu:menu.material,closure,...(guide?{guide}:{})})
  plan.lines.forEach(l=>{if(l.plan)q.set('q'+l.oz,String(l.target))})
  return <section className="case-order" id="menu-order" aria-labelledby="menu-heading">
    <div className="container case-layout">
      <div>
        <h2 id="menu-heading">How many cases for a 16 and 22 oz boba menu?</h2>
        <p>For 3,200 regular and 1,400 large drinks, the two PET sizes take four cases plus two. That gives you 6,000 cups for 4,600 drinks. The flat-bottom PP options take seven cases plus three, or 5,000 cups.</p>
        <p>Both pairs have 95 mm rims. The large PP option holds a listed 750 mL and stands 162 mm tall. The 700 mL PET stands 157 mm tall. Check the machine holder, film and fill line for each sample.</p>
        <p><Link className="text-link" to="/blog/bulk-boba-cups-two-store-order/#store-order">Compare a shared shipment with two store deliveries →</Link></p>
        <Link className="text-link" to="/blog/bubble-tea-cup-sizes-guide/#boba-size-chart">Compare menu ounces with cup capacity →</Link>
      </div>
      <div className="case-sheet demand-tool" ref={sheet}>
        <div className="demand-grid">
          <label>Cup series<select name="menuSeries" value={menu.material} onChange={e=>setMenu({...menu,material:e.target.value})}>
            <option value="pet">PET · 500 / 700 mL</option>
            <option value="pp">Flat PP · 500 / 750 mL</option>
          </select></label>
          <label>Lid or film<select name="menuClosure" value={closure} onChange={e=>setClosure(e.target.value)}>
            {closureChoices.map(c=><option key={c}>{c}</option>)}
          </select></label>
        </div>
        <MenuFields menu={menu} setMenu={setMenu} plan={plan}/>
        {plan.valid?<div className="lid-actions">
          <Link className="btn btn-primary" to={'/contact/?'+q+'&intent=bulk'}>Quote my sizes</Link>
          <Link className="text-link" to={'/contact/?'+q+'&intent=sample'}>Request a fit trial →</Link>
        </div>:<a className="text-link" href="#boba-models">Need individual samples first? Compare models ↓</a>}
      </div>
    </div>
  </section>
}

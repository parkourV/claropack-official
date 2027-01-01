import React,{useEffect,useRef,useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {Download} from 'lucide-react'
import {caseCatalogs,caseLimit,caseLink,caseOrder,fmt,perCase,specSheet} from '../data/caseOrder.js'
import {reviewRim} from '../data/cartons.js'
import './case-order.css'

export function DownloadSpecs({rows,name}) {
  function download(){
    const href=URL.createObjectURL(new Blob([specSheet(rows)],{type:'text/csv;charset=utf-8'}))
    const a=document.createElement('a')
    a.href=href
    a.download='Claropack-'+name+'.csv'
    document.body.append(a)
    a.click()
    window.dataLayer?.push?.({event:'catalog_download',catalog:name,model_count:rows.length})
    a.remove()
    setTimeout(()=>URL.revokeObjectURL(href),10000)
  }
  return <button type="button" className="case-download" onClick={download} disabled={!rows.length}>
    <Download size={16} aria-hidden="true"/> Download {rows.length} {rows.length===1?'model':'models'} (CSV)
  </button>
}

export function CaseFields({source,items,setItems}){
  const catalog=caseCatalogs[source]
  const order=caseOrder(items)
  const change=(index,patch)=>setItems(items.map((v,i)=>i===index?{...v,...patch}:v))
  const available=row=>!items.some(v=>v.row===row)
  return <div className="case-fields">
    {items.map(({row,count},i)=>{
      const line=order.lines[i]
      return <div className="case-line" key={i}>
        <label>Model {i+1}
          <select aria-label={'Model '+(i+1)} value={row[0]} onChange={e=>change(i,{row:catalog.find(r=>r[0]===e.target.value)})}>
            {catalog.map(r=><option key={r[0]} value={r[0]} disabled={row!==r && !available(r)}>{r[0]} · {r[2]}</option>)}
          </select>
        </label>
        <label>Cases
          <input aria-label={'Cases for '+row[0]} inputMode="numeric" autoComplete="off" maxLength={11} value={count} placeholder="Qty" aria-invalid={!!count && !line.cases} onChange={e=>change(i,{count:e.target.value})}/>
        </label>
        <div className="case-facts">
          <span className="case-mobile-model">{row[0]} · {row[2]}</span>
          <span>{row[3]} · {row[4]} each</span>
          <strong>{fmt(perCase(row))} per case{line.units?' × '+fmt(line.cases)+' = '+fmt(line.units)+' pcs':''}</strong>
          {reviewRim(row) && <span className="rim-note">{reviewRim(row)}</span>}
          {count && !line.cases && <span role="alert">Enter a positive whole number of cases.</span>}
        </div>
        {items.length>1 && <button type="button" className="case-edit" aria-label={'Remove '+row[0]} onClick={()=>setItems(items.filter((_,j)=>j!==i))}>Remove</button>}
      </div>
    })}
    {items.length<caseLimit && <button type="button" className="case-edit case-add" onClick={()=>setItems([...items,{row:catalog.find(available),count:''}])}>+ Add another model</button>}
    <div className="case-sum" role="status">{order.valid?
      <><strong>{fmt(order.total)} pieces</strong> in {fmt(order.cartons)} {order.cartons===1?'case':'cases'}</> :
      order.total>999999999?'Reduce the total to 999,999,999 pieces or fewer.':'Enter whole cases for each model to see the total.'}</div>
  </div>
}

export function useVisibleSheet(){
  const sheet=useRef(null)
  useEffect(()=>{
    if(!window.IntersectionObserver)return
    const node=sheet.current
    const observer=new IntersectionObserver(([entry])=>{
      node.toggleAttribute('data-in-view',entry.isIntersecting)
    })
    observer.observe(node)
    return ()=>observer.disconnect()
  },[])
  return sheet
}

export default function CaseOrder({source}){
  const food=source==='food-packaging'
  const catalog=caseCatalogs[source]
  const guide=useLocation().state?.guide
  const sheet=useVisibleSheet()
  const [items,setItems]=useState(()=>[{row:catalog.find(r=>r[0]===(food?'400 Dessert Bucket PP':'98-500 A PET')),count:''}])
  const order=caseOrder(items)
  return <section id="case-order" className="case-order" aria-labelledby="case-title">
    <div className="container case-layout">
      <div>
        <h2 id="case-title">{food?'Order PP dessert and fruit buckets by case':'Wholesale PET cold cups by the case'}</h2>
        <p>{food?'Two cases of 400 mL dessert buckets contain 800 pieces. Two cases of the 380 mL handled fruit bucket contain 480. Check the lid and handle height before planning your display.':'A case of 98-500 A PET holds 1,000 cups. A case of 117-750 PET holds 500. Compare the pack counts before dividing a purchase between stores.'}</p>
        <p>Choose up to three models for one quote. Case counts cover {food?'buckets':'cups'} only. Ask for matching lid codes, separate lid prices and shipping weights. Confirm minimums before ordering.</p>
        <DownloadSpecs rows={catalog} name={food?'PP-buckets':'PET-cold-cups'}/>
      </div>
      <div className="case-sheet" ref={sheet}>
        <CaseFields source={source} items={items} setItems={setItems}/>
        {order.valid?<Link className="btn btn-primary" to={caseLink(order,source,guide)}
          onClick={()=>window.dataLayer?.push?.({event:'case_quote_review',source_page:source,model_count:items.length})}>Review case quote</Link>:
          <button type="button" className="btn btn-primary" disabled>Review case quote</button>}
      </div>
    </div>
  </section>
}

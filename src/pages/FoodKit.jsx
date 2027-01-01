import React,{useState} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {useVisibleSheet} from './CaseOrder.jsx'
import {orderSize} from '../data/cartons.js'
import {fmt} from '../data/caseOrder.js'
import './order-tools.css'

const formats={
  bowls:['Paper salad bowl','Chilled salad','Compare PE and PLA linings with the same lid and paper weight'],
  soup:['Paper soup bowl','Soup','Confirm fill temperature, holding time and lid venting'],
  deli:['Clear deli container','Chilled deli portion','Check the clear lid, packed height and filled stack'],
  takeout:['Takeout meal box','Takeaway meal','Confirm compartments, lid retention and delivery time'],
  portion:['Sauce cup only','Sauce or dressing','Test a matching lid with the recipe and delivery bag']
}
const portions=['1','2','3','4']
const itemOf=key=>key==='soup'?'bowls':key
const unitOf=key=>key==='portion'?'US fl oz':'mL'

export function readFoodKit(q,from,item){
  const key=q.get('format'),side=q.get('side')||'',volume=orderSize(q.get('volume')),count=orderSize(q.get('count'))
  if(from!=='food-packaging' || !Object.hasOwn(formats,key) || item!==itemOf(key) || q.has('model') ||
     (side && (!portions.includes(side) || key==='portion')) ||
     (q.has('count') && !count) || (q.has('volume') && (!volume || volume>9999))) return null
  const [name,food,check]=formats[key]
  const sideLine=side?' Include one '+side+' US fl oz sauce cup with its own lid per meal.':''
  return {
    specs:[food+(volume?', '+volume+' '+unitOf(key):''),'Matching lid'],
    quantity:count?String(count):'',
    brief:'Please quote '+(key==='portion'?'sauce cups with matching lids':(key==='takeout'?'takeout meal boxes':name.toLowerCase()+'s')+' with matching lids')+'.'+sideLine+' '+check+'. List each container and lid separately with unit price, MOQ, pieces per case and freight. Please confirm suitability for this food and provide sample options.'
  }
}

export default function FoodKit(){
  const {state}=useLocation()
  const sheet=useVisibleSheet()
  const [key,setKey]=useState('bowls')
  const [side,setSide]=useState('')
  const [volume,setVolume]=useState('')
  const [count,setCount]=useState('')
  const single=key==='portion'
  const q=new URLSearchParams({from:'food-packaging',item:itemOf(key),format:key,...(state?.guide?{guide:state.guide}:{})})
  if(side)q.set('side',side)
  if(volume)q.set('volume',volume)
  if(count)q.set('count',count)
  const plan=readFoodKit(q,'food-packaging',itemOf(key))
  const number=orderSize(count)
  const qty=number?fmt(number)+' ':''
  return <section className="case-order" id="meal-order" aria-labelledby="meal-heading">
    <div className="container case-layout">
      <div>
        <h2 id="meal-heading">Quote food containers and lids together</h2>
        <p>For 2,000 salads with dressing on the side, request 2,000 bowls, 2,000 bowl lids and 2,000 sauce cups with 2,000 matching lids. Each part can have a different case count.</p>
        <p>Use your actual serving volume. These are sourcing requests. We’ll check available sizes, lid options and packing counts before quoting.</p>
        <Link className="food-select" to="/blog/pe-vs-pla-lined-paper-bowls/">Compare PE and PLA lined paper bowls →</Link>
      </div>
      <div className="case-sheet demand-tool" ref={sheet}>
        <div className="demand-grid">
          <label>Food packaging<select name="mealFormat" value={key} onChange={e=>{
            const next=e.target.value
            if(unitOf(next)!==unitOf(key))setVolume('')
            if(next==='portion')setSide('')
            setKey(next)
          }}>
            {Object.entries(formats).map(([id,[name]])=><option key={id} value={id}>{name}</option>)}
          </select></label>
          <label>Fill in {unitOf(key)} (optional)<input name="mealVolume" inputMode="numeric" placeholder={single?'e.g. 2':'e.g. 500'} maxLength={5} value={volume} onChange={e=>setVolume(e.target.value)}/></label>
          <label>{single?'Number of cups':'Number of meals'}<input name="mealCount" inputMode="numeric" maxLength={11} placeholder="e.g. 2,000" value={count} onChange={e=>setCount(e.target.value)}/></label>
          {!single && <label>Side cup per meal<select name="mealSide" value={side} onChange={e=>setSide(e.target.value)}>
            <option value="">None</option>
            {portions.map(n=><option key={n} value={n}>{n} US fl oz with lid</option>)}
          </select></label>}
        </div>
        <div className="demand-total" role="status">
          {plan?<><strong>{formats[key][0]}{volume?' · '+orderSize(volume)+' '+unitOf(key):''}</strong>
            {number && <span>{qty}{single?'sauce cups':'containers'} + {qty}lids</span>}
            {side && <span>{number?qty:'One '}sauce {number?'cups':'cup'} ({side} oz) {number?'+ '+qty+'lids':'with lid per meal'}</span>}
            <span>{formats[key][2]}.</span></>:'Enter a positive whole number up to 9,999 for fill and 999,999,999 for quantity. Leave unknown fields blank.'}
        </div>
        {plan && <div className="lid-actions">
          <Link className="btn btn-primary" to={'/contact/?'+q}>Get itemized pricing</Link>
          <Link className="text-link" to={'/contact/?'+q+'&intent=sample'}>Ask for samples →</Link>
        </div>}
      </div>
    </div>
  </section>
}

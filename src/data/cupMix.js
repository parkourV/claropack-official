import { categories } from './categories.jsx'
import { cartonPlan, orderSize } from './cartons.js'
import { mlPerOz, closureChoices } from './buyerGuides.js'

export const mixSource='clear-plastic-cups-with-lids'
const pet=categories['pet-cold-cups'].specs.rows
export const menuSizes=[[12,'98-380 PET'],[16,'98-500 A PET','98-500 B PET'],[20,'98-630 PET']].map(([oz,...names])=>{
  const options=names.map(name=>pet.find(r=>r[0]===name))
  const drink=oz*mlPerOz
  const ml=parseInt(options[0][2],10)
  return {oz,options,ml,drink:drink.toFixed(1),room:(ml-drink).toFixed(1)}
})
export const lidOptions=[closureChoices[4],...closureChoices.slice(0,3),'Cups only']
export const format=n=>n.toLocaleString('en-US')
export function readMix(params=new URLSearchParams()){
  return menuSizes.map(({oz,options})=>{
    const lid=params.get('lid'+oz)
    const qty=orderSize(params.get('qty'+oz))
    return {oz, row:options[oz===16 && params.get('profile')==='B'?1:0],
      qty:qty ? String(qty):'', lid:lidOptions.includes(lid)?lid:lidOptions[0]}
  })
}
export function mixPlan(mix){
  const lines=mix.filter(v=>v.qty.trim()).map(v=>({...v,quantity:orderSize(v.qty),plan:cartonPlan(v.qty,v.row[5])}))
  const valid=lines.length>0 && lines.every(v=>v.plan)
  return {lines,valid,total:valid ? lines.reduce((s,v)=>s+v.quantity,0):0,
    cartons:valid ? lines.reduce((s,v)=>s+v.plan.cartons,0):0,
    extra:valid ? lines.reduce((s,v)=>s+v.plan.extra,0):0}
}
export function mixQuery(lines){
  const params=new URLSearchParams({from:mixSource,category:'pet'})
  for(const {oz,row,quantity,lid} of lines){
    params.set('qty'+oz,String(quantity))
    params.set('lid'+oz,lid)
    if(oz===16 && row[0]==='98-500 B PET') params.set('profile','B')
  }
  return params
}
export function lidEstimate(lines){
  return lines.reduce((sum,line)=>sum+(line.lid==='Cups only' ? 0 : line.quantity),0)
}
export function mixDescription(lines){
  return ['98 mm PET order by menu size',...lines.map(({oz,row,quantity,lid})=>
    oz+' US fl oz — '+row[0]+' ('+row[2]+'), '+format(quantity)+' cups, '+lid),
    'Please confirm MOQ per size, full-carton quantities and lead time.'+
    (lidEstimate(lines) ? ' Please price '+format(lidEstimate(lines))+' lids separately (one per requested cup on lines requiring a lid). Confirm fit by model, lid code, pieces per sleeve and sleeves per carton.' : '')].join('\n')
}

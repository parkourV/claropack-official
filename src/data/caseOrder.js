import {catalogLink} from './modelViews.js'
import {categories} from './categories.jsx'
import {orderSize,reviewRim} from './cartons.js'

export const caseCatalogs={
  'pet-cold-cups':categories['pet-cold-cups'].specs.rows,
  'food-packaging':categories['injection-pp-cups'].specs.rows.filter(([name])=>/ (Dessert|Fruit) Bucket PP/.test(name))
}
export const caseLimit=3
export const fmt=n=>n.toLocaleString('en-US')
export const perCase=row=>orderSize(row[5].replace(/ pcs$/,''))
export function caseOrder(items){
  const lines=items.map(({row,count})=>{
    const cases=orderSize(count)
    const units=cases && perCase(row) ? cases*perCase(row) : 0
    return {row,cases,units}
  })
  const total=lines.reduce((n,l)=>n+l.units,0)
  const valid=lines.length>0 && lines.length<=caseLimit && lines.every(l=>l.units>0) &&
    total<=999999999 && new Set(lines.map(l=>l.row[0])).size===lines.length
  return {lines,total,valid,cartons:lines.reduce((n,l)=>n+l.cases,0)}
}
export function caseLink(order,source,guide){
  const q=new URLSearchParams({from:source,intent:'bulk',...(guide?{guide}:{})})
  for(const {row,cases} of order.lines) {
    q.append('sku',row[0])
    q.append('cases',String(cases))
  }
  return '/contact/?'+q
}
export function readCases(q,source){
  if(!Object.hasOwn(caseCatalogs,source) || q.get('intent')!=='bulk' || q.has('model') || q.has('item') || q.has('category')) return null
  const names=q.getAll('sku'),counts=q.getAll('cases')
  if(!names.length || names.length>caseLimit || counts.length!==names.length) return null
  const items=names.map((name,i)=>({row:caseCatalogs[source].find(r=>r[0]===name),count:counts[i]}))
  return items.every(item=>item.row) && caseOrder(items).valid ? items : null
}
export function caseText(order,food){
  if(!order?.valid)return ''
  return ['Planned order by case',...order.lines.map(({row,cases,units})=>
    row[0]+' ('+row[2]+', '+row[1]+') — '+fmt(cases)+' × '+fmt(perCase(row))+' = '+fmt(units)+' pcs'+(reviewRim(row)?'. Verify the rim drawing.':'')),
    'Confirm minimums by model, case dimensions and gross weight. Quote matching lids separately with fit and pack counts.',
    food?'Please confirm clearance with the lid and handle where applicable.':'Please confirm pieces per sleeve and sleeves per case.'
  ].join('\n')
}
export function specSheet(rows){
  const table=[['Model','Nominal rim','Capacity','Catalog dimensions','Weight per piece','Pieces per case','Closure check','Product reference'],
    ...rows.map(row=>[...row.slice(0,5),perCase(row),reviewRim(row)||'Confirm matching closure and packing separately','https://claropack.com'+catalogLink(row[0])])]
  return '\uFEFF'+table.map(line=>line.map(cell=>'"'+String(cell).replaceAll('"','""')+'"').join(',')).join('\r\n')
}

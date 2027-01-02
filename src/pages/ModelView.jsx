import {lidClosure} from '../data/categories.jsx'
import React, {useRef, useState} from 'react'
import {Link} from 'react-router-dom'
import {Expand, X} from 'lucide-react'
import {modelView} from '../data/modelViews.js'
import {reviewRim} from '../data/cartons.js'
import './model-view.css'

export function DetailWindow({name, alt, eager=false}) {
  const region = modelView(name)
  if(!region) return null
  const {src,left,top,w,h}=region
  return <span className="detail-window" style={{clipPath:region.clipPath,'--ratio':w/h,aspectRatio:w+'/'+h}}>
    <img src={src} alt={alt} loading={eager?'eager':'lazy'} decoding="async" width="2048" height="2048"
      style={{width:(100000/w)+'%',left:(-100*left/w)+'%',top:(-100*top/h)+'%'}}/>
  </span>
}

export function Dimensions({row}) {
  const values = row[3].replace(' mm','').split(' × ').map(Number)
  const largest = Math.max(...values)
  if(!largest) return null
  return <div className="measure-card">
    <strong>Catalog dimensions</strong>
    {['Top','Height','Base'].map((label,i)=><div key={label}>
      <span>{label}</span><b style={{width:100*values[i]/largest+'%'}}/><span>{values[i]} mm</span>
    </div>)}
    <small>Confirm the final drawing before ordering.</small>
  </div>
}

export default function ModelView({row,isCup,source,guide}) {
  const dialog=useRef(null)
  const [opened,setOpened]=useState(false)
  const [name,rim,capacity,dims]=row
  if(!modelView(name)) return isCup ? <Dimensions row={row}/> : null
  const alt=isCup ? name+' · '+capacity+' · '+dims : name+' profile example'
  const params=new URLSearchParams({from:source,intent:'sample',...(guide?{guide}:{}),...(isCup?{model:name}:{category:'lids',closure:lidClosure(name)})})
  return <>
    <button className="model-open" type="button" aria-label={'Enlarge '+name} aria-haspopup="dialog"
      onClick={()=>{setOpened(true);dialog.current.showModal()}}>
      <DetailWindow name={name} alt={alt}/>
      <span className="enlarge-model"><Expand size={16} aria-hidden="true"/></span>
    </button>
    {!isCup && <small>Profile example · Verify fit with your cup.</small>}
    <dialog onClose={()=>setOpened(false)} ref={dialog} className="model-dialog" aria-label={name} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      {opened && <div className="model-dialog-body">
        <button type="button" className="close-model" aria-label="Close preview" onClick={()=>dialog.current.close()}><X size={20}/></button>
        <div className="detail-large"><DetailWindow name={name} alt="" /></div>
        <div className="detail-info">
          <strong>{name}</strong>
          <p>{isCup ? capacity+' · '+rim+' listed rim · '+dims : 'Profile example. Send your cup dimensions for a fit check.'}</p>
          {isCup && reviewRim(row) && <p className="rim-note">{reviewRim(row)}</p>}
          <Link className="btn btn-primary" to={'/contact/?'+params}>Request a sample</Link>
        </div>
      </div>}
    </dialog>
  </>
}

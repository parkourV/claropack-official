import React from 'react'

import ModelView from './ModelView.jsx'

export default function ModelSummary({row, headings, isCup, source}) {
  const name=row[0]
  const entries=headings.map((heading,index)=>[heading,row[index]])
    .filter(([heading,value])=>!['Img','Model','Series','Lid Type'].includes(heading) && value)
  const capacity=entries.find(([heading])=>heading==='Capacity')
  const rim=entries.find(([heading])=>heading==='Caliber')
  const rest=entries.filter(entry=>entry!==capacity && entry!==rim)
  return <div className="model-summary">
    <ModelView row={row} isCup={isCup} source={source}/>
    <div className="model-summary-top">
      <h3>{name}</h3>
      {isCup && capacity && <strong className="model-capacity">{capacity[1]}</strong>}
    </div>
    {isCup && rim && <p className="model-rim">Rim diameter <strong>{rim[1]}</strong></p>}
    <dl className="model-details">
      {(isCup ? rest : entries).map(([heading,value])=><div key={heading}><dt>{heading}</dt><dd>{value}</dd></div>)}
    </dl>
  </div>
}

import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { mlPerOz, closureChoices } from '../data/buyerGuides.js'
import { catalogLink } from '../data/modelViews.js'
import { DetailWindow } from './ModelView.jsx'

const shortlist = [
  [12, '95-400 PET', 'A smaller starting point for a compact iced coffee menu. Measure the finished drink with your usual ice scoop.'],
  [16, '95-500 PET', 'A starting point for a 16 oz drink. Check the fitted lid and any foam or toppings with a sample.'],
  [20, '95-700 PET', 'A 600 mL cup falls short with this allowance. Check dispenser clearance for the taller sample.'],
  [24, '117-750 PET', 'This wide format needs a separate lid and holder check. Ask for a closure sample for the exact rim.'],
]

function contactLink(model, guide, extras = {}) {
  return '/contact/?' + new URLSearchParams({
    model, from: 'pet-cold-cups', ...extras, ...(guide ? { guide } : {}),
  }).toString()
}

function CoffeeCard({ oz, model, note, row, guide }) {
  const [closure, setClosure] = useState('Help me match a closure')
  if (!row) return null
  const [, rim, capacity, dimensions, weight, pack] = row
  const sample = contactLink(model, guide, {
    intent: 'sample', closure, oz: String(oz), space: '20',
  })
  return <article className="iced-coffee-card">
    <div className="iced-coffee-image">
      <DetailWindow name={model} alt={model + ' catalog size drawing'} />
    </div>
    <div className="iced-coffee-card-heading">
      <h3>{oz} US fl oz</h3>
      <span>{model}</span>
    </div>
    <p className="iced-coffee-target">Trial target {Math.ceil(oz * mlPerOz + 20)} mL</p>
    <dl className="iced-coffee-specs">
      <div><dt>Listed capacity</dt><dd>{capacity}</dd></div>
      <div><dt>Rim</dt><dd>{rim}</dd></div>
      <div><dt>Rim × height × base</dt><dd>{dimensions}</dd></div>
      <div><dt>Weight</dt><dd>{weight}</dd></div>
      <div><dt>Carton</dt><dd>{pack}</dd></div>
    </dl>
    <p>{note}</p>
    <label className="iced-coffee-closure">Closure preference
      <select value={closure} onChange={event => setClosure(event.target.value)}>
        {closureChoices.map(choice => <option key={choice}>{choice}</option>)}
      </select>
    </label>
    <Link className="btn btn-primary" to={sample}>Request samples</Link>
    <Link className="text-link" to={catalogLink(model)}>See full specifications</Link>
    <Link className="text-link" to={contactLink(model, guide, { intent: 'print', closure, oz: String(oz), space: '20' })}>Ask about custom printing</Link>
  </article>
}

export default function IcedCoffee({ rows }) {
  const { state } = useLocation()
  const guide = typeof state?.guide === 'string' ? state.guide : ''
  const compare = ['95-500 PET', '98-500 A PET', '98-500 B PET']
    .map(model => rows.find(row => row[0] === model)).filter(Boolean)
  return <section id="iced-coffee" className="section iced-coffee-guide">
    <div className="container">
      <div className="section-head">
        <h2>Iced coffee cups with lids</h2>
        <p>Start with the finished drink volume, including ice. These trial targets add 20 mL for the lid and round up to the next mL. Check the actual fill line with your recipe and closure.</p>
      </div>
      <div className="iced-coffee-grid">
        {shortlist.map(([oz, model, note]) => <CoffeeCard key={model} {...{ oz, model, note, guide }} row={rows.find(row => row[0] === model)} />)}
      </div>
      <aside className="iced-coffee-compare">
        <h3>Compare 500 mL cups with 95 mm and 98 mm rims</h3>
        <p>Check height and base diameter against your dispenser and cup holder. Similar capacity does not establish lid fit. Confirm the rim profile and test a physical sample.</p>
        <div className="iced-coffee-compare-grid">
          {compare.map(([model, rim, capacity, dimensions, weight, pack]) => <div key={model}>
            <Link className="text-link" to={catalogLink(model)}>{model}</Link>
            <p>{rim} rim · {capacity}</p>
            <p>{dimensions} (rim × height × base)</p>
            <p>{pack} per carton</p>
          </div>)}
        </div>
      </aside>
      <p className="iced-coffee-links"><Link className="text-link" to="/blog/plastic-cup-oz-to-ml-chart/#cup-finder">Check another drink size</Link> · <Link className="text-link" to="/custom-printed-cups/">Custom printed cups</Link></p>
    </div>
  </section>
}

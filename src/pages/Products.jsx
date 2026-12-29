import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSEO, useJsonLd } from '../seo.jsx'
import { fallbackImages, imageAltFor } from '../data/verifiedImages.js'
import ModelSummary from './ModelSummary.jsx'
import { categories, lidClosure } from '../data/categories.jsx'
import { CupPlanner } from './CupPlanner.jsx'
import { reviewRim } from '../data/cartons.js'
import './catalog.css'

const lines = [
  ['PET Cold Cups', 'pet-cold-cups', 'pet'],
  ['Injection PP Cups', 'injection-pp-cups', 'pp'],
  ['Lids & Films', 'lids-sealing-films', 'lids'],
  ['Paper & PLA Cups', 'paper-pla-cups', 'paper'],
]

export default function Products() {
  const [active, setActive] = useState(0)
  const [label, slug, category] = lines[active]
  const data = categories[slug]
  const isCup = category === 'pet' || category === 'pp'
  const inquiry = model => '/contact/?' + new URLSearchParams({
    ...(category === 'lids' && model ? { category: 'lids', closure: lidClosure(model) } : isCup && model ? { model } : { category }), from: 'products',
  }).toString()
  useJsonLd({'@context':'https://schema.org','@type':'CollectionPage',name:'Plastic cups, lids and food packaging',url:'https://claropack.com/products/'})
  useSEO({
    image: fallbackImages.pet, imageAlt: imageAltFor(fallbackImages.pet),
    title: 'Wholesale Plastic Cups, Lids & Food Packaging | Claropack',
    description: 'Compare 96 PET and PP cup models, calculate cartons for a bulk order and download the cup size chart. Request lids, sealing films and food packaging.',
  })
  return <>
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link> <span>/</span> <span aria-current="page">Products</span></nav>
        <h1>Wholesale Plastic Cups & Food Packaging</h1>
        <p>Compare PET and PP cups for bulk orders. Select a cup model to calculate full cartons, or request a quote for cups, matching lids and printed packaging.</p>
        <Link to="/contact/?category=mixed&from=products" className="btn btn-primary">Request a quote</Link>
      </div>
    </section>
    <section className="section">
      <div className="container">
        <h2>Explore product categories</h2>
        <nav className="catalog-category-links" aria-label="Product categories">
          {lines.map(([name, key]) => <Link key={key} to={`/products/${key}/`}>{name}</Link>)}
          <Link to="/clear-plastic-cups-with-lids/">Clear cups with lids</Link>
          <Link to="/bubble-tea-cups/">Bubble tea cups</Link>
          <Link to="/custom-printed-cups/">Custom printed cups</Link>
          <Link to="/food-packaging/">Food packaging</Link>
        </nav>
        <CupPlanner source="products" />
        <div className="cat-tabs" aria-label="Catalog selection">
          {lines.map(([name, key], index) => <button key={key} type="button" aria-pressed={active === index}
            className={`cat-tab${active === index ? ' active' : ''}`} onClick={() => setActive(index)}>{name}</button>)}
        </div>
        <div className="section-head">
          <h2>{label} catalog</h2>
          <p>{data.intro}</p>
          <Link to={`/products/${slug}/`}>View {label} specifications and filters</Link>
        </div>
        <div className="prod-grid">
          {data.specs.rows.map(row => <div className="prod-card" data-component="product-item" key={row[0]}>
            <div className="prod-body">
              <ModelSummary row={row} headings={data.specs.head} source="products" isCup={isCup}/>
              {isCup && reviewRim(row) && <p className="rim-note">{reviewRim(row)}</p>}
              <Link to={inquiry(row[0])} className="btn btn-primary">Request Quote</Link>
            </div>
          </div>)}
        </div>
        <h2>{label} specification table</h2>
        <div className="spec-table-wrap catalog-table">
          <table className="spec-table">
            <thead><tr>{data.specs.head.filter(h => h !== 'Img').map(h => <th key={h} scope="col">{h}</th>)}{category === 'lids' && <th scope="col">Quote</th>}</tr></thead>
            <tbody>{data.specs.rows.map(row => <tr key={row[0]}>{row.filter((_, i) => data.specs.head[i] !== 'Img').map((cell, i) => <td key={i}>{cell}</td>)}{category === 'lids' && <td><Link className="text-link" to={inquiry(row[0])}>Request Quote</Link></td>}</tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
    <section className="cta-band"><div className="container">
      <h2>Need a size you don't see here?</h2>
      <p>Share your desired format, quantity and destination to discuss availability.</p>
      <Link to={inquiry()} className="btn btn-primary">Ask Our Team</Link>
    </div></section>
  </>
}

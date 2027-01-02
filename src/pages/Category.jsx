import React, { useState, useEffect } from 'react'
import { mlPerOz } from '../data/buyerGuides.js'
import { reviewRim } from '../data/cartons.js'
import './catalog.css'
import {anchorFor, modelView, seriesImages} from '../data/modelViews.js'
import ModelSummary from './ModelSummary.jsx'
import {useSalesRoute} from '../data/salesRoute.js'
import CaseOrder,{DownloadSpecs} from './CaseOrder.jsx'
import ClosureMatch from './ClosureMatch.jsx'
import IcedCoffee from './IcedCoffee.jsx'
import { Link, useParams, useLocation, Navigate } from 'react-router-dom'
import { useSEO, useJsonLd } from '../seo.jsx'
import { categories, catalogInquiry } from '../data/categories.jsx'
import { fallbackImages, imageAltFor, getImage } from '../data/verifiedImages.js'

export default function Category() {
  const { slug } = useParams()
  const cat = categories[slug]
  const {hash}=useLocation()
  const {guide}=useSalesRoute()
  const [illustrated, setIllustrated] = useState(false)
  const [caliber, setCaliber] = useState('')
  const [capacity, setCapacity] = useState('')
  useEffect(() => { setCaliber(''); setCapacity(''); setIllustrated(false) }, [slug])
  const categoryFallback = slug === 'injection-pp-cups' ? fallbackImages.pp : slug === 'lids-sealing-films' ? fallbackImages.lids : slug === 'paper-pla-cups' ? fallbackImages.paper : fallbackImages.pet

  useSEO({
    title: cat ? cat.title : 'Products — Claropack',
    description: cat ? cat.description : '',
    image: slug==='lids-sealing-films' ? fallbackImages.sip : getImage(cat?.img, categoryFallback),
    imageAlt: imageAltFor(slug==='lids-sealing-films' ? fallbackImages.sip : categoryFallback),
  })
  useJsonLd(
    cat && {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          '@id': `https://claropack.com/products/${slug}/#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claropack.com/' },
            { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://claropack.com/products/' },
            { '@type': 'ListItem', position: 3, name: cat.name, item: `https://claropack.com/products/${slug}/` },
          ],
        },
        {
          '@type':'CollectionPage',
          name:cat.h1,
          url:'https://claropack.com/products/'+slug+'/',
          description:cat.description,
          image:[getImage(cat.img,categoryFallback),...(slug==='lids-sealing-films'?[fallbackImages.sip]:[]),...seriesImages(cat.specs.rows)].map(path=>'https://claropack.com'+path),
          mainEntity:{
            '@type':'ItemList',
            numberOfItems:cat.specs.rows.length,
            itemListElement:cat.specs.rows.map((row,index)=>({
              '@type':'ListItem',position:index+1,name:row[0],
              url:'https://claropack.com/products/'+slug+'/#'+anchorFor(row[0]),
              description:cat.specs.head.slice(1).map((h,i)=>h+' '+row[i+1]).join(' · ')
            }))
          }
        },
        {
          '@type': 'FAQPage',
          mainEntity: cat.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ].filter(Boolean),
    }
  )

  const isCup = slug === 'pet-cold-cups' || slug === 'injection-pp-cups'
  const category = slug === 'lids-sealing-films' ? 'lids' : slug === 'paper-pla-cups' ? 'paper' : slug === 'pet-cold-cups' ? 'pet' : 'pp'
  const inquiry = model => catalogInquiry(category, slug, model, guide)
  const rows = cat?.specs.rows ?? []
  const caliberIdx = cat?.specs.head.indexOf('Caliber') ?? -1
  const capacityIdx = cat?.specs.head.indexOf('Capacity') ?? -1
  const options = idx => idx < 0 ? [] : [...new Set(rows.map(row => row[idx]).filter(v=>/^\d/.test(v)))].sort((a, b) => (parseFloat(a.replace(/,/g, '')) || 0) - (parseFloat(b.replace(/,/g, '')) || 0))
  const visibleRows = rows.filter(row => (!illustrated || modelView(row[0])) && (!caliber || row[caliberIdx] === caliber) && (!capacity || row[capacityIdx] === capacity))

  if (!cat) return <Navigate to="/products/" replace />

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <Link to="/products/">Products</Link> <span>/</span> <strong>{cat.name}</strong>
          </nav>
          <h1>{cat.h1}</h1>
          <p>{cat.intro}</p>
          {['pet-cold-cups','lids-sealing-films'].includes(slug) && <p><Link className="text-link" to="/clear-plastic-cups-with-lids/">Get a combined quote for 12, 16 and 20 oz cups with lids →</Link></p>}
          {category==='lids' && <p><a className="text-link" href="#match-closure">Check your cup and request a trial ↓</a></p>}
          <a className="text-link" href="#models">Compare models and sizes ↓</a>
          {slug==='pet-cold-cups' && <p><a className="text-link" href="#case-order">Download PET cup specs or order by case ↓</a></p>}
        </div>
      </section>

      {category==='lids' && <ClosureMatch/>}
      {slug === 'pet-cold-cups' && <><IcedCoffee rows={rows} /><CaseOrder source={slug}/></>}
      <section className="section">
        <div className="container about-grid">
          <div className="sol-art" style={{ background: '#fff' }}>
              <img src={getImage(cat.img, categoryFallback)} alt={imageAltFor(categoryFallback)} width="800" height="800" style={{ width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', borderRadius: '12px' }} loading="lazy" />

          </div>
          <div>
            <h2>Key Features</h2>
            <ul className="sol-list">
              {cat.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' }}>
              <Link to={inquiry()} className="btn btn-primary">Request a Quote</Link>
              <a href="https://wa.me/8618102511685" target="_blank" rel="noreferrer" className="btn btn-outline">WhatsApp Us</a>
            </div>

            <div className="quick-facts" style={{ marginTop: 32, padding: '20px', background: '#F0F9FF', borderRadius: '12px', border: '1px solid #BAE6FD' }}>
              <h3 style={{ fontSize: '1rem', color: '#0C4A6E', marginBottom: 12 }}>Quick Facts for Sourcing</h3>
              <ul style={{ fontSize: '0.9rem', color: '#64748B', listStyle: 'none', padding: 0, display: 'grid', gap: '8px' }}>
                <li>• <strong>Order quantity:</strong> Confirm the minimum for your selected model and artwork.</li>
                <li>• <strong>Documents:</strong> Request material and food-contact reports for your destination market.</li>
                <li>• <strong>Fit:</strong> Confirm the cup, lid and sealing material with a physical sample.</li>
                <li>• <strong>Specifications:</strong> Use the series table below as a starting point; request final drawings.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {cat.why && (
        <section className="section alt">
          <div className="container" style={{ maxWidth: 860 }}>
            <div className="section-head">
              <h2>{cat.whyTitle}</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.8 }}>{cat.why}</p>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2 id="models">{cat.name} Size Reference</h2>
            <p>{isCup ? 'Open a size photo to read the measurements or request a sample. Dimensions are listed in millimeters. Confirm the drawing and closure for the selected model.' : 'Request the final specification and a physical sample before ordering.'}</p>
          </div>
          {slug==='pet-cold-cups' && <p style={{marginBottom:12}}><Link className="text-link" to="/blog/90mm-pet-cup-size-chart-260ml-600ml/">90 mm PET cup size chart · 260–600 mL, heights and cartons</Link></p>}
          {['pet-cold-cups','paper-pla-cups'].includes(slug) && <p style={{marginBottom:12}}><Link className="text-link" to="/blog/pet-vs-pla-cold-cups/">Compare clear PET and PLA cold cups</Link></p>}
          {isCup && <p style={{marginBottom:20}}><Link className="text-link" to="/bubble-tea-cups/">Compare 95 mm bubble tea cups</Link> · <Link className="text-link" to="/custom-printed-cups/">Plan a logo print run</Link> · <Link className="text-link" to="/products/#carton-planner">Calculate cartons</Link></p>}
          {category==='paper' && <aside className="paper-guide">
            <h3>Which cup should I request for my menu?</h3>
            <p><strong>Hot coffee or tea.</strong> Start with a <Link className="text-link" to={inquiry('Paper cup')}>paper cup quote</Link>. Include the fill temperature, serving volume and how long customers typically hold the drink. Compare <Link className="text-link" to="/blog/paper-cup-wall-types-guide/">wall types and sleeve options</Link> before selecting a sample.</p>
            <p><strong>Cold drinks with ice.</strong> For a clear cup, request a <Link className="text-link" to={inquiry('PLA cold cup')+'&intent=sample'}>PLA cold cup sample</Link> with the intended lid. Specify the finished volume including ice and the delivery time. <Link className="text-link" to="/blog/pet-vs-pla-cold-cups/">Compare PET and PLA cold cups</Link> for the same serving size.</p>
            <p>A paper cup with a PLA lining has a paper body. If you need a clear PLA cup, specify the body material as well as the lid.</p>
          </aside>}
          {slug==='pet-cold-cups' && (!caliber || caliber==='98 mm') && (!capacity || capacity==='500 ml') &&
            <aside id="98mm" style={{padding:20,background:'#f0f9ff',borderRadius:12,marginBottom:20}}>
              <h3>98 mm PET cups with a listed capacity of 500 ml</h3>
              <p>Both 500 ml models have a nominal 98 mm rim and a 62 mm base. The <Link className="text-link" to={inquiry('98-500 A PET')}>98-500 A PET</Link> stands 126 mm tall. The <Link className="text-link" to={inquiry('98-500 B PET')}>98-500 B PET</Link> is 121 mm tall. Check the 5 mm difference against your dispenser or cup holder. Test your lid on the selected rim before ordering.</p>
            </aside>}
          {slug==='injection-pp-cups' && (!caliber || caliber==='109 mm') && (!capacity || capacity==='1,000 ml') &&
            <aside id="torch" style={{padding:20,background:'#f0f9ff',borderRadius:12,marginBottom:20}}>
              <h3>1,000 ml PP torch cup for bulk orders</h3>
              <p>The <Link className="text-link" to={inquiry('109-1000 Torch PP')}>109-1000 Torch PP</Link> is listed at 35 g and 300 pieces per carton. The catalog groups it under 109 mm but lists dimensions of 107 × 182 × 66 mm. Request a drawing and a matched lid sample before choosing a closure.</p>
            </aside>}
          {slug==='lids-sealing-films' && <aside id="strawless" style={{padding:20,background:'#f0f9ff',borderRadius:12,marginBottom:20}}>
            <img src={fallbackImages.sip} width="100" height="100" style={{float:'right',borderRadius:10,margin:'0 0 12px 14px'}} alt={imageAltFor(fallbackImages.sip)} />
            <h3>Which cup fits a 90 mm strawless lid?</h3>
            <p>The photo illustrates the drinking opening. The catalog lists a 90 mm PET sip lid at 3.2 g. Match the rim profile and test the snap fit on your exact cup. <Link to={inquiry('Sip / strawless lid')+'&intent=sample'} className="text-link">Request a lid sample</Link> and include your cup code or dimensions.</p>
          </aside>}
          {isCup && <div className="catalog-filters" aria-label="Filter catalog">
            <label>Rim diameter<select value={caliber} onChange={e => setCaliber(e.target.value)}>
              <option value="">All diameters</option>{options(caliberIdx).map(v => <option key={v}>{v}</option>)}
            </select></label>
            <label>Capacity<select value={capacity} onChange={e => setCapacity(e.target.value)}>
              <option value="">All capacities</option>{options(capacityIdx).map(v => <option key={v}>{v}</option>)}
            </select></label>
            <label className="with-photos"><input type="checkbox" checked={illustrated} onChange={e=>setIllustrated(e.target.checked)}/> With size photos</label>
            <button type="button" className="btn btn-outline" onClick={() => { setCaliber(''); setCapacity(''); setIllustrated(false) }}>Clear filters</button>
            {slug==='pet-cold-cups' && <DownloadSpecs rows={visibleRows} name="PET-selection"/>}
            <span role="status">{visibleRows.length} of {rows.length} models</span><a className="text-link" href="#specifications">View table ↓</a>
          </div>}
          {visibleRows.length === 0 && <p role="status">No models match these filters. <button type="button" onClick={() => { setCaliber(''); setCapacity(''); setIllustrated(false) }}>Clear filters</button></p>}
          <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px', marginBottom: '48px' }}>
            {visibleRows.map((row, i) => (
              <div key={row[0]} id={anchorFor(row[0])} data-selected={hash==='#'+anchorFor(row[0]) || undefined} className="product-card" style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div className="catalog-model-body">
                  <ModelSummary guide={guide} row={row} headings={cat.specs.head} source={slug} isCup={isCup}/>
                  {isCup && reviewRim(row) && <p className="rim-note">{reviewRim(row)}</p>}
                  <Link to={inquiry(row[0])} className="btn btn-primary" style={{ marginTop: 'auto', textAlign: 'center' }}>Request Quote</Link>
                </div>
              </div>
            ))}
          </div>
          
          <div id="specifications" className="spec-table-wrap catalog-table">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Technical Specification Table</h3>
            <table className="spec-table">
              <thead>
                <tr>{cat.specs.head.filter((h) => h !== 'Img').map((h) => <th key={h}>{h}</th>)}<th>Quote</th></tr>
              </thead>
              <tbody>
                {visibleRows.map((row, i) => (
                  <tr key={i}>{row.filter((_, j) => cat.specs.head[j] !== 'Img').map((cell, j) => <td key={j}>{cell}{isCup && j===1 && reviewRim(row) && <small className="rim-note">Confirm drawing</small>}</td>)}<td><Link className="text-link" to={inquiry(row[0])}>{slug === 'lids-sealing-films' ? 'Request Quote' : 'Select →'}</Link></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="section-head">
            <h2>Frequently Asked Questions</h2>
          </div>
          {cat.faqs.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Related Product Lines</h2>
          </div>
          <div className="cat-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', maxWidth: 720, margin: '0 auto' }}>
            {cat.related.map((r) => (
              <Link to={`/products/${r}/`} className="cat-card" key={r}>
                <div className="cat-art">
                  <img src={getImage(categories[r].img, r === 'injection-pp-cups' ? fallbackImages.pp : r === 'lids-sealing-films' ? fallbackImages.lids : r === 'paper-pla-cups' ? fallbackImages.paper : fallbackImages.pet)} alt={imageAltFor(categories[r].img)} width="800" height="800" style={{ height: 110, width: 'auto', objectFit: 'contain' }} loading="lazy" />
                </div>
                <div className="cat-body">
                  <h3>{categories[r].name}</h3>
                  <p>{categories[r].intro.slice(0, 90)}…</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Buying guides</h2>
          <ul>
            <li><Link to="/blog/cup-lid-compatibility-guide/">Cup lid compatibility guide</Link></li>
            <li><Link to={slug === 'injection-pp-cups' ? '/blog/injection-pp-cup-model-weight-guide/' : slug === 'paper-pla-cups' ? '/blog/paper-vs-pla-cups-guide/' : slug === 'lids-sealing-films' ? '/blog/cup-sealing-film-machine-guide/' : '/blog/pet-cup-capacity-carton-planning-guide/'}>{slug === 'injection-pp-cups' ? 'Injection PP model and weight guide' : slug === 'paper-pla-cups' ? 'Paper vs PLA cups' : slug === 'lids-sealing-films' ? 'Sealing film and machine guide' : 'PET capacity and carton planning'}</Link></li>
            <li><Link to="/blog/cup-custom-printing-methods-guide/">Custom cup printing methods</Link></li>
          </ul>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Find the right {cat.name} specification</h2>
              <p>Share the exact model, quantity, destination and artwork requirements to request a quotation.</p>
          <Link to={inquiry()} className="btn btn-primary">Start Your Inquiry</Link>
        </div>
      </section>
    </>
  )
}

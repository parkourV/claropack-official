import React from 'react'
import { Link } from 'react-router-dom'
import { FactoryArt, PrintArt } from '../art.jsx'
import { useSEO, useJsonLd } from '../seo.jsx'
import { fallbackImages, getImage } from '../data/verifiedImages.js'

const steps = [
  { num: 1, title: 'Raw Material QC', desc: 'Food-grade PET / PP resin with traceable batch records.' },
  { num: 2, title: 'Forming & Molding', desc: 'Automated thermoforming and injection lines for stable output.' },
  { num: 3, title: 'Printing', desc: 'Multi-color offset printing with artwork proofing before mass run.' },
  { num: 4, title: 'Inspection & Packing', desc: 'Finished-product inspection and export-standard cartons.' },
]

export default function About() {
  useJsonLd({'@context':'https://schema.org','@type':'AboutPage',name:'Claropack production and quality control',url:'https://claropack.com/about/'})
  useSEO({
    title: 'PET & PP Cup Production Support | Quality Control — Claropack',
    description: 'Review Claropack partner-factory workflows in Guangdong, including material traceability, finished-product inspection and custom PET/PP cup projects.'
  })
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Factory</span>
          </nav>
          <h1>Production Partners & Quality Control</h1>
          <p>Partner factories, quality control and export management in Guangdong, China.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div>
            <h2>How Claropack works with partner factories</h2>
            <p>
              We coordinate a production workflow — from raw material review to forming, printing and
              packing — so buyers can compare specifications, inspection steps and delivery requirements.
            </p>
            <p>
              For a custom cup, tell us the target capacity, rim diameter and artwork requirements.
              Ask us to confirm the production site, available tooling and trial quantity for your model.
            </p>
            <p>
              Before ordering, request the cup drawing, a lid or film trial and an export carton breakdown.
              If your team needs inspection records or a factory review, include the destination and documentation requirements.
            </p>
          </div>
          <div className="sol-art"><FactoryArt /></div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <h2>Production Process</h2>
            <p>Review these four steps when confirming your specifications.</p>
          </div>
          <div className="process-row">
            {steps.map((s) => (
              <div className="process-step" key={s.num}>
                <div className="step-num">{s.num}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="sol-art" style={{ background: '#fff' }}>
            <img src={getImage(null, fallbackImages.pp)} alt="Clear, frosted and square drink cups" width="800" height="800" style={{ width: '100%', height: 'auto', borderRadius: '12px' }} loading="lazy" />
          </div>
          <div>
            <h2>Customization Capability</h2>
            <p>
              Send your logo and brand colors with the cup model. Ask for a digital proof,
              a physical sample and the cost of each before you approve production.
            </p>
            <ul className="sol-list">
              <li>Logo printing on PET, PP and paper cups</li>
              <li>Custom molds for exclusive cup shapes</li>
              <li>Matching lids, films, straws and carriers</li>
              <li>Private-label export packaging</li>
            </ul>
            <Link to="/contact/" className="btn btn-primary" style={{ marginTop: 8 }}>Discuss Your Project</Link>
          </div>
        </div>
      </section>
    </>
  )
}

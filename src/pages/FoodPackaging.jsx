import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSEO, useJsonLd } from '../seo.jsx'
import {caseCatalogs} from '../data/caseOrder.js'
import CaseOrder from './CaseOrder.jsx'
import { catalogLink } from '../data/modelViews.js'
import { DetailWindow } from './ModelView.jsx'
import FoodKit from './FoodKit.jsx'
import './food.css'

const bucketRows = caseCatalogs['food-packaging']
const families = [
  ['deli', 'Deli containers with lids', 'For a 16 oz deli container, specify volume in US fl oz or mL and measure the filled height with the lid. For a three-high display, stack three filled samples and compare the total height with your shelf opening.'],
  ['portion', 'Sauce & portion cups', 'For 2 oz sauce cups with lids, test about 59 mL of dressing in the sample. Leave room to close the lid. Ask for the usable fill level, lid code and case quantity of each part.'],
  ['bakery', 'Bakery packaging', 'Share product dimensions and protection requirements.'],
]

const scenes = [
  {
    item: 'takeout',
    title: 'Takeout containers',
    image: '/assets/scenes/takeout-boxes.webp',
    alt: 'Takeout food boxes for serving and transporting meals',
    detail: 'For takeaway meals. Share the food type, portion size, filling temperature and closure needs.',
  },
  {
    item: 'bowls',
    title: 'Paper salad bowls with lids',
    image: '/assets/scenes/kraft-meal.webp',
    alt: 'Round kraft paper bowl holding salad with a clear lid alongside',
    detail: 'Specify the finished portion and dressing. Compare a clear display lid with a paper lid and ask for lining options on the same bowl.',
  },
  {
    item: 'bags',
    title: 'Drink carrier bags',
    image: '/assets/scenes/cup-bags.webp',
    alt: 'Takeaway drinks in clear carrier bags',
    detail: 'For drink pickup and delivery. Share cup dimensions, number of cups per bag and handle requirements.',
  },
]

function foodInquiry(item,guide) {
  return '/contact/?' + new URLSearchParams({ category:'food', from:'food-packaging', item, ...(guide?{guide}:{}) }).toString()
}

function modelInquiry(model,guide,intent='sample') {
  return '/contact/?' + new URLSearchParams({ model, from: 'food-packaging', intent,...(guide?{guide}:{}) }).toString()
}

const bucketAnswers = [
  ['How many lids do I need for 2,000 takeout salads?', 'With one bowl and a separate dressing cup per meal, plan for 2,000 bowl lids and 2,000 portion cup lids. Check whether each container price already includes a lid. Request the packing count for each part before converting to cases.'],
  ['What size portion cup holds 2 US fl oz of sauce?', 'Two US fluid ounces is about 59 mL. If 59 mL is the actual portion, check the fill line below the closed lid. A cup rated at 59 mL to the brim may leave too little clearance for transport.'],
  ['How many PP buckets come in a case?', 'The 105 mm dessert buckets list 400 pieces per case. The 109 mm fruit buckets list 240 and the 119 mm fruit buckets list 300. Ask for the matching lid price and packing count separately.'],
  ['Which PP buckets should I compare for a small portion?', 'The 400 Dessert Bucket PP lists 400 mL and 105 × 85 × 79 mm. The handled 109-380 Fruit Bucket PP lists 380 mL and 109 × 70 × 88 mm. Compare the opening and handle clearance with your finished portion.'],
  ['How do the 1,000 mL fruit bucket A and B versions differ?', 'Both 119-1000 Fruit Bucket PP versions list 1,000 mL and 300 pieces per carton. A lists 119 × 140 × 86 mm and 45 g. B lists 119 × 147 × 86 mm and 47 g. Check the taller B sample against your shelf and carrier.'],
  ['Can I use the same lid or sealing film across these buckets?', 'A shared caliber does not establish lid or film fit. Request the exact bucket and closure samples, and confirm machine tooling, intended temperature and food-contact documentation for your application.'],
]
const bucketSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Food packaging for desserts, fruit and takeout', url: 'https://claropack.com/food-packaging/', image: scenes.map(scene => 'https://claropack.com' + scene.image),
      mainEntity: { '@type': 'ItemList', itemListElement: bucketRows.map(([name, caliber, capacity, dimensions, weight, carton], index) => ({
        '@type': 'ListItem', position: index + 1, name, url: 'https://claropack.com' + catalogLink(name),
        description: [caliber, capacity, dimensions, weight, carton + ' per carton'].join(' · '),
      })) } },
    { '@type': 'FAQPage', mainEntity: bucketAnswers.map(([name, text]) => ({
      '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
    })) },
  ],
}

export default function FoodPackaging() {
  const guide=useLocation().state?.guide
  useJsonLd(bucketSchema)
  useSEO({
    title: 'Wholesale Food Packaging | Bowls, Deli Cups & PP Buckets',
    description: 'Compare 380–1,000 mL PP buckets or request paper salad bowls, deli containers and sauce cups with lids. Plan quantities and ask for itemized case pricing.',
    image: scenes[0].image,
    imageAlt: scenes[0].alt,
  })

  return (
    <div className="food-page">
      <section className="page-hero food-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <strong>Food Packaging</strong>
          </nav>
          <div className="food-hero-content">
            <div>
              <p className="food-kicker">Food packaging sourcing</p>
              <h1>Food Packaging for Desserts, Fruit &amp; Takeout</h1>
              <p>Compare PP dessert and fruit buckets by case. For takeaway meals, request paper bowls, deli containers and sauce cups with matching lids.</p>
              <div className="hero-ctas">
                <a className="btn btn-primary" href="#bucket-catalog">Compare bucket models</a>
                <a className="btn btn-outline" href="#meal-order">Price bowls, deli &amp; portion cups</a>
                <a className="btn btn-outline" href="#case-order">Download specs &amp; plan cases</a>
              </div>
            </div>
            <aside className="food-hero-note">
              <img src="/assets/scenes/layered-dessert-cups.webp" alt="Mango and strawberry desserts layered in clear cups" width="1024" height="1024" />
              <strong>Serving fruit or desserts?</strong>
              <p>Measure a finished portion with toppings and leave room for the lid.</p>
              <Link to="/blog/pet-dessert-cups-sourcing-guide/">Check portion size →</Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="section food-scenes">
        <div className="container">
          <div className="food-section-heading">
            <div><p className="food-kicker">Packaging examples</p><h2>Choose a packaging format</h2></div>
            <p>Images illustrate packaging formats. Confirm availability, materials and specifications for your order.</p>
          </div>
          <div className="food-scene-grid">
            {scenes.map(scene => (
              <article className="food-scene" key={scene.item} id={scene.item}>
                <img src={scene.image} alt={scene.alt} width="1024" height="1024" loading="lazy" decoding="async" />
                <div className="food-scene-body">
                  <h3>{scene.title}</h3>
                  <p>{scene.detail}</p>
                  <Link className="food-select" to={foodInquiry(scene.item,guide)}>Ask about {scene.title.toLowerCase()} →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FoodKit/>
      <CaseOrder source="food-packaging"/>
      <section className="section" id="bucket-catalog">
        <div className="container">
          <div className="food-section-heading">
            <div>
              <p className="food-kicker">Catalog models</p>
              <h2>Compare PP bucket specifications</h2><Link to="/blog/pet-dessert-cups-sourcing-guide/" className="food-select">How to size a dessert portion →</Link>
            </div>
            <p>Listed dimensions and carton quantities are a starting point. Request a final drawing and confirm the closure for your selected model.</p>
          </div>
          <div className="food-bucket-compare">
            <div><h3>Dessert buckets · 105 mm</h3><p>Compare 400, 500 and 700 mL for a dessert portion. Check topping and lid clearance using the finished serving.</p></div>
            <div><h3>Handled fruit buckets · 109 mm</h3><p>Compare 380, 500 and 750 mL with an 88 mm listed base. Allow room for the handle in your display or carrier.</p></div>
            <div><h3>Handled fruit buckets · 119 mm</h3><p>Compare 700 mL and the 1,000 mL A and B versions. The B version lists 147 mm height versus 140 mm for A.</p></div>
          </div>
          <div className="food-table-wrap">
            <table className="food-table">
              <thead><tr><th scope="col">Model &amp; size photo</th><th scope="col">Caliber</th><th scope="col">Capacity</th><th scope="col">Dimensions</th><th scope="col">Weight</th><th scope="col">Carton</th><th scope="col">Inquiry</th></tr></thead>
              <tbody>
                {bucketRows.map(([model, caliber, capacity, dimensions, weight, carton]) => (
                  <tr key={model}>
                    <th scope="row">
                      <Link className="food-model-link" state={{guide}} to={catalogLink(model)}>
                        <span className="food-model-photo"><DetailWindow name={model} alt={model + ' catalog size photo'} /></span>
                        <span>{model}<small>View catalog photo</small></span>
                      </Link>
                    </th>
                    <td data-label="Caliber">{caliber}</td><td data-label="Capacity">{capacity}</td>
                    <td data-label="Dimensions">{dimensions}</td><td data-label="Weight">{weight}</td><td data-label="Carton">{carton}</td>
                    <td className="food-sample-cell"><Link className="food-select" to={modelInquiry(model,guide)} aria-label={'Request samples of ' + model}>Request samples →</Link><br/>
                      <Link className="food-select" to={modelInquiry(model,guide,'bulk')} aria-label={'Get wholesale pricing for ' + model}>Bulk quote →</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="food-footnote">Dimensions follow the catalog listing. Confirm measurement order, tolerances, food-contact documentation and use conditions before ordering.</p>
          <Link className="food-inline" to="/products/injection-pp-cups/">Explore the full injection PP cup catalog →</Link> <Link className="food-inline" to="/blog/105mm-dessert-bucket-pp-cup-guide/">105 mm dessert bucket size guide →</Link>
        </div>
      </section>

      <section className="section food-bucket-answers">
        <div className="container food-guide">
          <div><p className="food-kicker">Buyer questions</p><h2>Planning food portions, lids and cases</h2></div>
          <div className="food-guide-items">
            {bucketAnswers.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="food-section-heading">
            <div><p className="food-kicker">Additional inquiries</p><h2>Deli containers, portion cups and bakery packaging</h2></div>
            <p>These items are quoted against your requirements. Share your specifications so availability and options can be checked.</p>
          </div>
          <div className="food-family-list">
            {families.map(([item, name, description]) => (
              <div className="food-family" id={item} key={item}>
                <h3>{name}</h3><p>{description}</p>
                <Link to={foodInquiry(item,guide)}>Ask about {name.toLowerCase()} →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container food-guide">
          <div><p className="food-kicker">Purchasing guide</p><h2>Prepare a useful inquiry</h2></div>
          <div className="food-guide-items">
            <div><h3>01 · Define the application</h3><p>Describe the food, filling temperature, storage conditions and intended time in the package. Ask for written confirmation of suitability.</p></div>
            <div><h3>02 · Check fit and documentation</h3><p>Share the model or drawing, closure requirements and destination market. Request samples and relevant food-contact documents for the exact item.</p></div>
            <div><h3>03 · Specify the order</h3><p>Include quantity, delivery destination, artwork and packaging needs. Confirm MOQ, printing, lead time and carton details in the quotation.</p></div>
          </div>
        </div>
      </section>
      <section className="section alt" id="paper-bowls">
        <div className="container food-guide">
          <div><p className="food-kicker">Paper bowl sourcing</p><h2>PE vs PLA lined paper bowls</h2><p><a className="food-select" href="#meal-order">Build a bowl and dressing cup quote ↑</a></p><Link className="food-select" to="/blog/pe-vs-pla-lined-paper-bowls/">See the bowl sample checklist →</Link></div>
          <div className="food-guide-items">
            <div><h3>Which lining should I request?</h3><p>PE means polyethylene. PLA means polylactic acid. Specify the lining your buyer requires, or request a comparison for the same bowl volume, paper weight and lid. Confirm availability for each combination.</p></div>
            <div><h3>What should I compare?</h3><p>For a soup order, share the filling temperature and delivery time. For a salad, describe the dressing and chilled storage time. Request documentation for that use and test the lid and seam with your recipe.</p></div>
            <div><h3>What about disposal?</h3><p>Ask for supporting documents for the finished bowl and check local collection options before printing disposal instructions. Check the lid material separately.</p>
              <Link className="food-select" to="/contact/?from=food-packaging&item=bowls">Request a paper bowl comparison →</Link></div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <h2>Have a food packaging brief?</h2>
          <p>Send your application, quantity and destination to start the conversation.</p>
          <Link className="btn btn-primary" to="/contact/?category=food&from=food-packaging">Request a quote</Link>
        </div>
      </section>
    </div>
  )
}

import React from 'react'
import { Link } from 'react-router-dom'
import { useSEO, useJsonLd } from '../seo.jsx'
import { categories } from '../data/categories.jsx'
import './food.css'

const bucketRows = categories['injection-pp-cups'].specs.rows.filter(
  ([model]) => model.includes('Dessert Bucket PP') || model.includes('Fruit Bucket PP')
)
const families = [
  ['takeout', 'Takeout containers', 'Share the food type, portion size and closure requirements.'],
  ['bowls', 'Paper bowls', 'Specify the intended use, capacity and coating requirements.'],
  ['deli', 'Salad & deli packaging', 'Describe the food, display conditions and lid needs.'],
  ['portion', 'Sauce & portion packs', 'Provide the portion volume and preferred closure.'],
  ['bakery', 'Bakery packaging', 'Share product dimensions and protection requirements.'],
  ['bags', 'Packaging bags', 'Specify the contents, dimensions and handling needs.'],
]

function modelInquiry(model) {
  return '/contact/?' + new URLSearchParams({ model, from: 'food-packaging' }).toString()
}

export default function FoodPackaging() {
  useJsonLd({'@context':'https://schema.org','@type':'CollectionPage',name:'Food packaging for desserts, fruit and takeout',url:'https://claropack.com/food-packaging/'})
  useSEO({
    title: 'Food Packaging & PP Dessert Buckets | Claropack',
    description: 'Compare catalog PP dessert and fruit buckets by model, capacity and dimensions. Send requirements for complementary food packaging to Claropack.',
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
              <p>Start with listed bucket models for desserts and fruit, or share your requirements for complementary food packaging.</p>
              <a className="btn btn-primary" href="#bucket-catalog">Compare bucket models</a>
            </div>
            <aside className="food-hero-note">
              <strong>For cup sourcing</strong>
              <p>Explore the wider range of plastic cups, lids and sealing films.</p>
              <Link to="/products/">Browse products →</Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="section" id="bucket-catalog">
        <div className="container">
          <div className="food-section-heading">
            <div>
              <p className="food-kicker">Catalog models</p>
              <h2>Compare PP bucket specifications</h2><Link to="/blog/pet-dessert-cups-sourcing-guide/" className="food-select">How to size a dessert portion →</Link>
            </div>
            <p>Listed dimensions and carton quantities are a starting point. Request a final drawing and confirm the closure for your selected model.</p>
          </div>
          <div className="food-table-wrap">
            <table className="food-table">
              <thead><tr><th scope="col">Model</th><th scope="col">Caliber</th><th scope="col">Capacity</th><th scope="col">Dimensions</th><th scope="col">Weight</th><th scope="col">Carton</th><th scope="col">Inquiry</th></tr></thead>
              <tbody>
                {bucketRows.map(([model, caliber, capacity, dimensions, weight, carton]) => (
                  <tr key={model}>
                    <th scope="row">{model}</th><td>{caliber}</td><td>{capacity}</td><td>{dimensions}</td><td>{weight}</td><td>{carton}</td>
                    <td><Link className="food-select" to={modelInquiry(model)} aria-label={'Select ' + model}>Select model →</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="food-footnote">Dimensions follow the catalog listing. Confirm measurement order, tolerances, food-contact documentation and use conditions before ordering.</p>
          <Link className="food-inline" to="/products/injection-pp-cups/">Explore the full injection PP cup catalog →</Link> <Link className="food-inline" to="/blog/105mm-dessert-bucket-pp-cup-guide/">105 mm dessert bucket size guide →</Link>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="food-section-heading">
            <div><p className="food-kicker">Additional inquiries</p><h2>Complementary food packaging</h2></div>
            <p>These items are quoted against your requirements. Share your specifications so availability and options can be checked.</p>
          </div>
          <div className="food-family-list">
            {families.map(([item, name, description]) => (
              <div className="food-family" key={item}>
                <h3>{name}</h3><p>{description}</p>
                <Link to={'/contact/?' + new URLSearchParams({ category: 'food', from: 'food-packaging', item })}>Ask about {name.toLowerCase()} →</Link>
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
          <div><p className="food-kicker">Paper bowl sourcing</p><h2>PE vs PLA lined paper bowls</h2><Link className="food-select" to="/blog/pe-vs-pla-lined-paper-bowls/">See the bowl sample checklist →</Link></div>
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

import React, { useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../data/categories.jsx'
import { blogCovers, fallbackImages, verifiedImages } from '../data/verifiedImages.js'
import { useJsonLd, useSEO } from '../seo.jsx'
import './buying.css'

const printOrigin = 'custom-printed-cups'
const bobaOrigin = 'bubble-tea-cups'
const petCatalog = 'pet-cold-cups'
const ppCatalog = 'injection-pp-cups'

const printOptions = {
  'one-color': {
    label: 'One-color logo',
    detail: 'Send your vector logo and the desired ink color. Ask to see how the mark reads with your lightest and darkest drinks behind it.',
  },
  'full-color': {
    label: 'Full-color design',
    detail: 'Send the complete artwork. Ask which process can reproduce your colors, gradients and fine details, and whether the design needs a white ink underbase.',
  },
  unsure: {
    label: 'Help me choose',
    detail: 'Share your logo, drink menu and estimated quantity per design. Ask for a print method and placement recommendation for your chosen cup.',
  },
}

const printModels = [
  { model: '95-500 PET', catalog: petCatalog, style: 'Clear PET cold cup', note: 'Check how the design reads against the drink and condensation.' },
  { model: '95-500 U PP', catalog: ppCatalog, style: 'U-shape injection PP', note: 'Review the printable height before placing artwork near the curved base.' },
  { model: '92-500 Square PP', catalog: ppCatalog, style: 'Square injection PP', note: 'Ask for the printable area on each face and check artwork near the corners.' },
]

const bobaModels = [
  { title: 'Clear PET cold cups', catalog: petCatalog, models: ['95-500 PET', '95-700 PET'] },
  { title: 'U-shape injection PP cups', catalog: ppCatalog, models: ['95-500 U PP', '95-700 U PP'] },
]

function catalogRow(catalog, model) {
  return categories[catalog].specs.rows.find(([code]) => code === model)
}

function inquiry(from, intent, options = {}) {
  const params = new URLSearchParams({ ...options, from, intent })
  return `/contact/?${params}`
}

function BuyingImage({ src, fallback, alt, eager = false }) {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchpriority={eager ? 'high' : undefined}
      decoding="async"
      onError={fallback ? (event) => {
        const image = event.currentTarget
        if (image.getAttribute('src') !== fallback) image.setAttribute('src', fallback)
      } : undefined}
    />
  )
}

function BuyingHero({ name, title, children, actions, image, imageAlt, caption }) {
  return (
    <section className="page-hero buying-hero" aria-labelledby="buying-title">
      <div className="container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/products/">Plastic cups</Link><span aria-hidden="true">/</span>
          <strong aria-current="page">{name}</strong>
        </nav>
        <div className="buying-hero-grid">
          <div>
            <h1 id="buying-title">{title}</h1>
            <p className="buying-lead">{children}</p>
            <div className="buying-actions">{actions}</div>
          </div>
          <figure className="buying-hero-media">
            <BuyingImage src={image} alt={imageAlt} eager />
            <figcaption>{caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function BuyingSteps({ steps }) {
  return (
    <ol className="buying-steps">
      {steps.map(([title, detail]) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{detail}</p>
        </li>
      ))}
    </ol>
  )
}

function ResourceLinks({ title, links }) {
  return (
    <div className="buying-resources">
      <h2>{title}</h2>
      <ul>
        {links.map(([to, label]) => (
          <li key={to}><Link to={to}>{label}<ArrowRight size={16} aria-hidden="true" /></Link></li>
        ))}
      </ul>
    </div>
  )
}

export function PrintedCups() {
  const [print, setPrint] = useState('unsure')
  const [model, setModel] = useState('')
  const title = 'Wholesale Custom Printed Plastic Cups with Logo | Claropack'
  const description = 'Compare branded plastic cups for iced coffee and boba. Select a PET or PP model, specify quantities per design and request a wholesale quote and print proof.'
  const imageAlt = 'Clear plastic cups with example color artwork'
  const quote = (code) => inquiry(printOrigin, 'print', code ? { model: code, print } : { print })

  useSEO({ title, description, image: blogCovers.printing, imageAlt })
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Custom printed plastic cups with your logo',
    serviceType: 'Custom plastic cup printing inquiry',
    description,
    url: 'https://claropack.com/custom-printed-cups/',
    provider: { '@type': 'Organization', name: 'Claropack', url: 'https://claropack.com/' },
  })

  return (
    <div className="buying-page">
      <BuyingHero
        name="Custom printed cups"
        title="Custom Printed Plastic Cups with Your Logo"
        image={blogCovers.printing}
        imageAlt={imageAlt}
        caption="Example artwork on clear cups"
        actions={<a className="btn btn-primary" href="#print-brief">Build a print brief <ArrowDown size={17} aria-hidden="true" /></a>}
      >
        Ordering custom printed plastic cups wholesale? Choose a clear PET cup for an iced coffee logo or compare PP shapes for a boba range. Request pricing by design and a physical print proof.
      </BuyingHero>

      <section className="section" id="print-brief" aria-labelledby="print-brief-title">
        <div className="container">
          <div className="buying-brief">
            <div className="buying-section-copy">
              <h2 id="print-brief-title">What would you like to print?</h2>
              <p>Choose the closest match. Your selections carry over to the inquiry, where you can add the quantity per design and delivery destination.</p>
            </div>
            <div className="buying-controls">
              <fieldset>
                <legend>Artwork type</legend>
                <div className="buying-print-options">
                  {Object.entries(printOptions).map(([value, option]) => (
                    <label key={value}>
                      <input type="radio" name="print-type" value={value} checked={print === value} onChange={() => setPrint(value)} />
                      {option.label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="buying-option-detail" aria-live="polite">{printOptions[print].detail}</p>
              <label className="buying-model-label" htmlFor="print-model">Cup model</label>
              <select id="print-model" value={model} onChange={(event) => setModel(event.target.value)}>
                <option value="">Help me choose a model</option>
                {printModels.map(({ model: code, catalog }) => (
                  <option value={code} key={code}>{code} ({catalogRow(catalog, code)[2]})</option>
                ))}
              </select>
              <div className="buying-actions">
                <Link className="btn btn-primary" to={quote(model)}>Request a print quote <ArrowRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="print-models-title">
        <div className="container">
          <div className="buying-section-copy buying-section-head">
            <h2 id="print-models-title">Compare three cup shapes for your logo</h2>
            <p>These catalog models are starting points. Request the printable area and available methods for your exact cup. Photos show the product families.</p>
          </div>
          <div className="buying-print-models">
            {printModels.map(({ model: code, catalog, style, note }) => {
              const [, rim, capacity, , , , image] = catalogRow(catalog, code)
              return (
                <article className="buying-print-model" key={code}>
                  <div className="buying-model-media">
                    <BuyingImage src={image} fallback={catalog === petCatalog ? fallbackImages.pet : fallbackImages.pp} alt="" />
                  </div>
                  <div className="buying-model-info">
                    <h3>{code}</h3>
                    <p className="buying-model-size">{style} · {capacity} · {rim} rim</p>
                    <p>{note}</p>
                    <Link className="buying-text-link" to={quote(code)} aria-label={`Request a print quote for ${code}`}>
                      Quote this model <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="print-order-title">
        <div className="container buying-instructions">
          <div className="buying-section-copy">
            <h2 id="print-order-title">How many cups per design?</h2>
            <p>A café ordering 20,000 cups with two logos might need 15,000 of one and 5,000 of the other. List both runs so the supplier can check the minimum and setup cost for each. These are example quantities.</p>
            <Link className="buying-text-link" to="/blog/custom-cup-printing-cost-guide/">Compare printing costs and setup charges →</Link>
          </div>
          <BuyingSteps steps={[
            ['Custom iced coffee cups', 'For a 16 US fl oz finished drink, start with a 500 mL sample. Check your logo against milk and black coffee, then test the lid with the cup filled to your serving line.'],
            ['Custom boba cups', 'Keep the sealing area clear of the artwork. Check the cup in your machine with the intended film and a full serving of toppings.'],
            ['One logo across several sizes', 'Send a quantity for each size. Ask for a separate print layout and an itemized quote for cups, lids or film, setup and freight.'],
          ]} />
        </div>
      </section>
      <section className="section alt" aria-labelledby="print-proof-title">
        <div className="container buying-instructions">
          <div className="buying-section-copy">
            <h2 id="print-proof-title">What to check on a print proof</h2>
            <p>Ask for a physical proof on the production cup before approving your wholesale run.</p>
          </div>
          <BuyingSteps steps={[
            ['Approve artwork and placement', 'Share vector artwork and any brand color references. Check position, size, cup taper and the clear area near the rim. For wraparound art, check where the edges meet.'],
            ['Check color and handling', 'Fill the sample with your drink. Inspect small text, color and opacity, then check for ink transfer or rubbing under the condensation and handling you expect.'],
            ['Confirm the run details', 'Confirm the method, setup charges, minimum quantity per cup size and design, proof timing and production lead time for the selected model.'],
          ]} />
        </div>
      </section>

      <div className="container">
        <ResourceLinks title="Printing guides and cup catalogs" links={[
          ['/products/pet-cold-cups/', 'Iced coffee cups and lids'],
          ['/bubble-tea-cups/', 'Boba cups and sealing options'],
          ['/blog/custom-printed-cups-guide/', 'Custom printed cup ordering guide'],
          ['/blog/cup-custom-printing-methods-guide/', 'Cup printing methods'],
          [`/products/${ppCatalog}/`, 'Injection PP cup catalog'],
        ]} />
      </div>
    </div>
  )
}

export function BobaCups() {
  const title = 'Wholesale Bubble Tea Cups | 95 mm PET & PP | Claropack'
  const description = 'Compare 95 mm PET and U-shape injection PP bubble tea cups by catalog model. Request samples to test rim, lid, film and your sealing machine before ordering.'
  const imageAlt = 'Clear plastic cold drink cups with takeaway lids'
  const sample = (options) => inquiry(bobaOrigin, 'sample', options)

  useSEO({ title, description, image: fallbackImages.pet, imageAlt })
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Wholesale bubble tea cups',
    description,
    url: 'https://claropack.com/bubble-tea-cups/',
  })

  return (
    <div className="buying-page buying-boba">
      <BuyingHero
        name="Bubble tea cups"
        title="Wholesale Bubble Tea Cups"
        image={fallbackImages.pet}
        imageAlt={imageAlt}
        caption="Clear drink cup and lid examples"
        actions={(
          <>
            <a className="btn btn-primary" href="#boba-models">Compare 95 mm cups <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="buying-text-link" href="#boba-fit">Already have a sealer?</a>
          </>
        )}
      >
        Compare 95 mm PET cold cups and U-shape injection PP cups for your boba menu. Choose a catalog model, then test it with your lid or sealing setup before ordering in bulk.
      </BuyingHero>

      <section className="section" id="boba-models" aria-labelledby="boba-models-title">
        <div className="container">
          <div className="buying-section-copy buying-section-head">
            <h2 id="boba-models-title">Compare 95 mm PET and PP cup models</h2>
            <p>Both series include a listed 500 ml model. For a 700 ml requirement, the 95-700 PET has a listed capacity of 700 ml. Ask the factory to confirm the capacity of the 95-700 U PP.</p>
          </div>
          <div className="buying-boba-models">
            {bobaModels.map(({ title: groupTitle, catalog, models }) => (
              <div className="buying-model-group" key={catalog}>
                <h3>{groupTitle}</h3>
                {models.map((model) => {
                  const [, rim, capacity, dimensions, weight] = catalogRow(catalog, model)
                  return (
                    <article className="buying-boba-model" key={model}>
                      <h4>{model}</h4>
                      <dl>
                        <div><dt>Capacity</dt><dd>{capacity}</dd></div>
                        <div><dt>Nominal rim</dt><dd>{rim}</dd></div>
                        <div><dt>Catalog dimensions</dt><dd>{dimensions}</dd></div>
                        <div><dt>Weight</dt><dd>{weight}</dd></div>
                      </dl>
                      <Link className="buying-text-link" to={sample({ model })} aria-label={`Request a sample of ${model}`}>
                        Request this sample <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </article>
                  )
                })}
                <Link className="buying-catalog-link" to={`/products/${catalog}/`}>Browse the {catalog === petCatalog ? 'PET' : 'PP'} cup catalog <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            ))}
          </div>
          <p className="buying-fit-note">Use your actual recipe to check the serving volume. Include pearls, ice, toppings and the headspace needed to close the cup. Confirm the usable fill line even if your menu and catalog use similar size names.</p>
        </div>
      </section>

      <section className="section alt" id="boba-fit" aria-labelledby="boba-fit-title">
        <div className="container buying-instructions">
          <div className="buying-section-copy">
            <h2 id="boba-fit-title">Match the cup to your existing sealer or lid</h2>
            <p>A nominal 95 mm rim narrows the search. The cup rim profile, closure and machine tooling determine how the parts fit together.</p>
            <figure className="buying-film-media">
              <BuyingImage src={verifiedImages.petSealingFilm} fallback={fallbackImages.lids} alt="" />
            </figure>
            <div className="buying-actions">
              <Link className="btn btn-primary" to={sample({ category: 'lids', closure: 'Sealing film' })}>Request film samples <ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
          <BuyingSteps steps={[
            ['Identify the setup you already use', 'Share the sealer brand and model, a photo of the nameplate and cup-holder insert, the current film label and roll width, and the cup model or rim measurements. If you use snap-on lids, share the lid code and a photo of its edge.'],
            ['Request a matched sample set', 'Ask for the exact cup model and a matching lid or a trial roll specified for that cup material. Confirm the holder insert, available height clearance and recommended sealing settings before the trial.'],
            ['Test it on your own counter', 'Run the intended cup and film through your machine. Check for wrinkles, leaks and straw puncture with a filled cup. For a snap-on lid, check grip around the entire rim, lid retention and the fit with your boba straw.'],
          ]} />
        </div>
      </section>

      <div className="container">
        <ResourceLinks title="Bubble tea cup and closure guides" links={[
          ['/products/#carton-planner', 'Calculate cartons for a cup order'],
          ['/blog/bubble-tea-cup-sizes-guide/', 'Bubble tea cup size guide'],
          ['/custom-printed-cups/', 'Custom boba cups with your logo'],
          ['/blog/cup-sealing-film-machine-guide/', 'Cup sealing film and machine guide'],
          ['/products/lids-sealing-films/', 'Lids and sealing film catalog'],
        ]} />
      </div>
    </div>
  )
}

import React, { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { categories, printCandidate } from '../data/categories.jsx'
import { blogCovers, fallbackImages } from '../data/verifiedImages.js'
import { useJsonLd, useSEO } from '../seo.jsx'
import {catalogLink,modelView} from '../data/modelViews.js'
import {DetailWindow,Dimensions} from './ModelView.jsx'
import {closureChoices,mlPerOz} from '../data/buyerGuides.js'
import {menuSizes} from '../data/cupMix.js'
import PrintRuns,{printPlan} from './PrintRuns.jsx'
import MenuPlan from './MenuPlan.jsx'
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
  { title: 'Flat-bottom injection PP cups', catalog: ppCatalog, models: ['95-500 Flat-Bottom PP', '95-750 Flat-Bottom PP'] },
]

function catalogRow(catalog, model) {
  return categories[catalog].specs.rows.find(([code]) => code === model)
}

function inquiry(from, intent, options = {}) {
  const params = new URLSearchParams({ ...options, from, intent })
  return `/contact/?${params}`
}

export function BuyingHero({ name, title, children, actions, image, imageAlt, caption }) {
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
            <img src={image} alt={imageAlt} fetchpriority="high" decoding="async" />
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

const printFAQ=[
  ['What changes on a repeat order of custom iced coffee cups?', 'Keep the approved cup code, artwork version and ink references with your order. Ask which setup charges apply again at the same quantity. A different cup shape, logo position or ink color may require another proof.'],
  ['Which size should I order for a 16 oz iced coffee with a logo?', 'For 16 US fl oz including ice, try a 500 mL PET sample. The 98-500 A PET has about 27 mL left above a 473 mL serving on paper. Check the actual fill line and lid with your recipe, then review the logo on a filled cup.'],
  ['Can I get custom printed cups with lids?', 'Request the lid style with your cup model. Ask for the cost and packing count of the lid separately. A 117 mm cup needs its own closure check even if the rest of your menu uses 98 mm cups.'],
  ['What determines the minimum order for custom plastic cups?', 'Ask for the minimum per cup model and artwork. Two designs on the same cup can require separate setups. Request separate figures for the cup, print run, proof, packing and delivery.'],
  ['Can I print the same logo on 16 oz and 20 oz cups?', 'Start with the same vector logo and request a layout for each model. The 98-500 A PET and 98-630 PET have the same listed rim, but their bases are 62 mm and 71 mm. Check how the taper changes the artwork before approving both.'],
  ['What files should I send for a printed cup sample?', 'Send a vector logo if available, the desired print colors and a placement reference. Ask for the printable area of the chosen model before sizing wraparound artwork. Attach files to the email or WhatsApp draft after it opens.']
]
const bobaFAQ=[
  ['How many 95 mm boba cups are in a case?', 'The 95-500 PET and 95-700 PET list 1,000 cups per case. The 95-500 and 95-750 flat-bottom PP models list 500. Round up by model and ask for a separate lid count or film roll specification.'],
  ['How do I order custom boba cups for my existing sealer?', 'Choose a cup model and sealing film, then enter the number of cups for each design. Include the sealer model and roll label with your inquiry. Ask for a print proof and trial film for that cup material before approving the full run.'],
  ['Which 500 mL bubble tea cup fits a shorter machine?', 'The 95-500 U PP is 112 mm tall and the 95-500 PET is 126 mm tall. The PP base is 70 mm wide, compared with 60 mm for the PET cup. Check both the machine height and the holder opening.'],
  ['Can I use one sealing film on both PET and PP boba cups?', 'Check the film specification for both cup materials. A 95 mm rim describes the cup diameter. It does not identify the seal layer, roll width or settings. Test each material on the intended machine.'],
  ['Does a 700 mL cup hold a full 24 oz drink?', 'A 24 US fl oz serving is about 710 mL before clearance for the closure. For a 95 mm rim, ask about the 95-750 Flat-Bottom PP and verify the machine clearance, lid or seal with a sample.']
]
function Questions({questions,heading}){
  return <section className="container buying-answers">
    <h2>{heading}</h2>
    {questions.map(([q,a])=><details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}
  </section>
}
function buyerSchema(page,questions,label){
  return {'@context':'https://schema.org','@graph':[
    page,
    {'@type':'BreadcrumbList',itemListElement:[['Home','https://claropack.com/'],['Plastic cups','https://claropack.com/products/'],[label,page.url]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))},
    {'@type':'FAQPage',mainEntity:questions.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}
  ]}
}
function SizePhoto({row}){
  return <Link className="buying-size-photo" target="_blank" rel="noopener" to={catalogLink(row[0])} aria-label={'Open '+row[0]+' catalog entry in a new tab'}>
    {modelView(row[0]) ? <span className="sku-inset"><DetailWindow name={row[0]} alt={row[0]+' size chart, '+row[3]}/></span> : <Dimensions row={row}/>}
  </Link>
}
const printChoices=[petCatalog,ppCatalog].map(catalog=>categories[catalog].specs.rows.filter(printCandidate))

const printMenu = [
  ...menuSizes.map(({oz,options})=>({oz,row:options[0]})),
  {oz:24,row:catalogRow(petCatalog,'117-750 PET')}
]

export function PrintedCups() {
  const {state,search}=useLocation()
  const guide=state?.guide
  const [runs,setRuns]=useState([''])
  const batch=printPlan(runs)
  const blocked=!batch.valid && !batch.empty
  const [print, setPrint] = useState('unsure')
  const [model, setModel] = useState('')
  const [serving,setServing]=useState(null)
  const [lid,setLid]=useState('')
  function chooseCup(name,oz=null) {
    if(name!==model) setLid('')
    setModel(name)
    setServing(oz)
  }
  useEffect(()=>{
    const query=new URLSearchParams(search)
    const requested=query.get('model')
    setModel(printChoices.flat().find(row=>row[0]===requested)?.[0] || '')
    setServing(printMenu.find(({oz,row})=>row[0]===requested && String(oz)===query.get('oz'))?.oz ?? null)
    setLid('')
  },[search])
  const title = 'Custom Printed Plastic Cups with Logo & Lids | Claropack'
  const description = 'Compare 12, 16, 20 and 24 oz custom iced coffee cups with your logo. Request wholesale prices by design, separate lid costs, proof fees and repeat order terms.'
  const imageAlt = 'Clear plastic cups with example color artwork'
  const chosen=printChoices.flat().find(row=>row[0]===model)
  const quote = (code) => inquiry(printOrigin,'print',{
    ...(code?{model:code}:{}),print,...batch.query,...(guide?{guide}:{}),
    ...(code && code===model && serving ? {oz:serving,space:20} : {}),
    ...(code && code===model && lid ? {closure:lid} : {})
  })

  useSEO({ title, description, image: blogCovers.printing, imageAlt })
  useJsonLd(buyerSchema({
    '@type': 'Service',
    image:'https://claropack.com'+blogCovers.printing,
    name: 'Custom printed plastic cups with your logo',
    serviceType: 'Custom plastic cup printing inquiry',
    description,
    url: 'https://claropack.com/custom-printed-cups/',
    provider: { '@type': 'Organization', name: 'Claropack', url: 'https://claropack.com/' },
  },printFAQ,'Custom printed cups'))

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
        Choose clear plastic cups with your logo for iced coffee or select a PP cup for milk tea. Compare wholesale costs for a first print run and a repeat order.
      </BuyingHero>

      <section className="section" id="print-brief" aria-labelledby="print-brief-title">
        <div className="container">
          <div className="buying-brief">
            <div className="buying-section-copy">
              <h2 id="print-brief-title">What would you like to print?</h2>
              <p>Pick a size for custom iced coffee cups with your logo, or choose any listed PET or PP model. You can quote up to four designs on one cup.</p>
              <fieldset className="print-menu">
                <legend>Finished drink size, including ice</legend>
                <div>
                  {printMenu.map(({oz,row})=><button type="button" key={oz} aria-pressed={serving===oz}
                    onClick={()=>chooseCup(row[0],oz)}>
                    <strong>{oz} oz</strong><span>{row[2]} PET</span>
                    <span>{row[1]} rim</span>
                  </button>)}
                </div>
              </fieldset>
              <p className="print-fit" aria-live="polite">{serving && chosen ?
                <>A {serving} US fl oz drink is about {Math.round(serving*mlPerOz)} mL. That leaves about {Math.round(parseInt(chosen[2],10)-serving*mlPerOz)} mL in this listed cup. {serving===24?'Check the wider 117 mm rim and 92 mm base with your lid and carrier.':'Test the fill line with your drink and lid.'}</> :
                'These sample choices allow at least 20 mL above the drink on paper. Confirm usable fill and printable area with a sample.'}</p>
              {chosen ? <div className="print-selected">
                <SizePhoto row={chosen}/>
                <strong>{chosen[0]} · {chosen[2]}</strong>
                <p>{chosen[3]} · {chosen[5]} per carton</p>
              </div> : <p className="buying-fit-note">For a new logo, ask for the printable area, setup charges and a physical proof. For a repeat order, include your previous model and any artwork changes.</p>}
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
              <select id="print-model" value={model} onChange={(event) => chooseCup(event.target.value)}>
                <option value="">Help me choose a model</option>
                {printChoices.map((rows,i)=><optgroup key={i} label={i?'Injection PP cups':'PET cold cups'}>
                  {rows.map(([name,,capacity])=><option value={name} key={name}>{name} ({capacity})</option>)}
                </optgroup>)}
              </select>
              {chosen && <>
                <label className="buying-model-label" htmlFor="print-closure">Lid or film to check (optional)</label>
                <select id="print-closure" value={lid} onChange={event=>setLid(event.target.value)}>
                  <option value="">No preference</option>
                  {closureChoices.map(choice=><option key={choice}>{choice}</option>)}
                </select>
                {lid && <p className="buying-option-detail">We’ll check availability and fit for the {chosen[1]} rim before quoting the closure separately.</p>}
              </>}
              <PrintRuns runs={runs} setRuns={setRuns} pack={chosen?.[5]}/>
              <QuoteScope closure={lid}/>
              <div className="buying-actions">
                {blocked ? <button className="btn btn-primary" disabled>Request a print quote</button> :
                  <Link className="btn btn-primary" to={quote(model)}>Request a print quote <ArrowRight size={17} aria-hidden="true" /></Link>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" aria-labelledby="print-models-title">
        <div className="container">
          <div className="buying-section-copy buying-section-head">
            <h2 id="print-models-title">Compare three cup shapes for your logo</h2>
            <p>These catalog models are starting points. Request the printable area and available methods for your exact cup.</p>
          </div>
          <div className="buying-print-models">
            {printModels.map(({ model: code, catalog, style, note }) => {
              const [, rim, capacity] = catalogRow(catalog, code)
              return (
                <article className="buying-print-model" key={code}>
                  <SizePhoto row={catalogRow(catalog,code)}/>
                  <div className="buying-model-info">
                    <h3>{code}</h3>
                    <p className="buying-model-size">{style} · {capacity} · {rim} rim</p>
                    <p>{note}</p>
                    {blocked ? <a className="buying-text-link" href="#print-brief">Check quantities ↑</a> : <Link className="buying-text-link" to={quote(code)} aria-label={`Request a print quote for ${code}`}>
                      Quote this model <ArrowRight size={16} aria-hidden="true" />
                    </Link>}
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
            <p>Using one logo across several sizes? <Link className="text-link" to="/clear-plastic-cups-with-lids/#order-sizes" state={{guide}}>Choose quantities and lids for 12, 16 and 20 oz cups</Link> and select the printed quote option.</p>
            <p>For a 20,000-cup order, a café might split two logos into runs of 15,000 and 5,000. List both runs so the supplier can check the minimum and setup cost for each. These are example quantities.</p>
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

      <Questions questions={printFAQ} heading="Before you order printed cups"/>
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

function QuoteScope({closure}) {
  const part=closure && closure!=='Help me match a closure' ? closure : 'Lid or film'
  return <div className="cost-scope">
    <h3>What to compare in your quote</h3>
    <dl>
      <div><dt>First order</dt><dd>Printed cup price, setup by design and proof costs</dd></div>
      <div><dt>Repeat order</dt><dd>Same artwork and quantity, with any recurring fees</dd></div>
      <div><dt>{part}</dt><dd>Separate price and pack count, if requested</dd></div>
      <div><dt>Delivery</dt><dd>Freight to your destination and any exclusions</dd></div>
    </dl>
    <p>Confirm the minimum for each size and design. Carton estimates only describe packing.</p>
  </div>
}

function BobaPrint({models,closure,setClosure,request}) {
  const [model,setModel]=useState(models[0][0])
  const [runs,setRuns]=useState([''])
  const [print,setPrint]=useState('unsure')
  const row=models.find(([name])=>name===model)
  const batch=printPlan(runs,row[5])
  const film=closure==='Sealing film'
  return <section className="section alt" id="boba-print" aria-labelledby="boba-print-title">
    <div className="container buying-instructions">
      <div className="buying-section-copy">
        <h2 id="boba-print-title">Custom boba cups for your shop</h2>
        <p>Start with one cup size. If you have several store logos, enter the quantity for each design separately.</p>
        <div className="buying-controls">
        <label className="buying-model-label" htmlFor="brand-model">Cup for your logo</label>
        <select id="brand-model" value={model} onChange={e=>setModel(e.target.value)}>
          {models.map(([code,,capacity])=><option key={code} value={code}>{code} ({capacity})</option>)}
        </select>
        </div>
        <div className="print-selected" aria-live="polite">
          <SizePhoto row={row}/>
          <strong>{row[0]} · {row[2]}</strong>
          <p>{row[3]} · {row[5]} per carton</p>
        </div>
        <p>{model.endsWith('PP') ? 'Ask for a layout that keeps small text above the curved base. Confirm the usable fill line with pearls and ice.' : 'Check the logo against a light milk tea and a dark tea. Ask for the printable height below the rim.'}</p>
        <details className="boba-comparison">
          <summary>Will both 500 mL cups fit my sealer?</summary>
          <p>The PET model is 126 mm tall with a 60 mm base. The U-shaped PP model is 112 mm tall with a 70 mm base. Check the holder opening and height, then test each material with the intended film.</p>
        </details>
      </div>
      <div className="buying-controls">
        <label className="buying-model-label" htmlFor="brand-closure">Lid or film to test</label>
        <select id="brand-closure" value={closure} onChange={e=>setClosure(e.target.value)}>
          {closureChoices.map(choice=><option key={choice}>{choice}</option>)}
        </select>
        <p className="buying-option-detail" aria-live="polite">{film ? 'On the next screen, add the machine model, roll width and film label. Ask for a trial seal before the print run.' : 'Choose sealing film if you use a cup sealer. For lids, check the opening against your straw and toppings.'}</p>
        <label className="buying-model-label" htmlFor="brand-print">Artwork type</label>
        <select id="brand-print" value={print} onChange={e=>setPrint(e.target.value)}>
          {Object.entries(printOptions).map(([key,o])=><option value={key} key={key}>{o.label}</option>)}
        </select>
        <PrintRuns runs={runs} setRuns={setRuns} pack={row[5]}/>
        <div className="buying-actions">
          {!batch.empty && !batch.valid ? <button className="btn btn-primary" disabled>Request a print quote</button> :
            <Link className="btn btn-primary" to={request({model,print,...batch.query},'print')}>Request a print quote <ArrowRight size={17} aria-hidden="true"/></Link>}
        </div>
        <p className="buying-option-detail">Next, add ink references and review your request for first and repeat order pricing.</p>
      </div>
    </div>
  </section>
}

export function BobaCups() {
  const title = 'Custom Boba Cups & Wholesale Bubble Tea Cups | Claropack'
  const description = 'Plan 16 and 22 oz boba cups by case. Compare 95 mm PET and PP models, check lids or sealing film and request wholesale pricing or a custom logo proof.'
  const imageAlt = 'Bubble tea and fruit drinks served in clear cups'
  const guide=useLocation().state?.guide
  const [closure,setClosure]=useState('Help me match a closure')
  const request=(options,intent='sample')=>inquiry(bobaOrigin,intent,{closure,...options,...(guide?{guide}:{})})
  const sample = (options) => request(options)
  const models=bobaModels.flatMap(group=>group.models.map(code=>catalogRow(group.catalog,code)))

  useSEO({ title, description, image: fallbackImages.boba, imageAlt })
  useJsonLd(buyerSchema({
    '@type': 'CollectionPage',
    image:'https://claropack.com'+fallbackImages.boba,
    mainEntity:{'@type':'ItemList',numberOfItems:models.length,itemListElement:models.map(([name,rim,ml,dims,,pack],i)=>({
      '@type':'ListItem',position:i+1,name,url:'https://claropack.com'+catalogLink(name),
      description:[rim,ml,dims,pack+' per carton'].join(' · ')
    }))},
    name: 'Custom boba cups and wholesale bubble tea cups',
    description,
    url: 'https://claropack.com/bubble-tea-cups/',
  },bobaFAQ,'Bubble tea cups'))

  return (
    <div className="buying-page buying-boba">
      <BuyingHero
        name="Bubble tea cups"
        title="Custom Boba Cups & Wholesale Bubble Tea Cups"
        image={fallbackImages.boba}
        imageAlt={imageAlt}
        caption="Serving ideas for bubble tea and fruit drinks"
        actions={(
          <>
            <a className="btn btn-primary" href="#boba-models">Compare 95 mm cups <ArrowDown size={17} aria-hidden="true" /></a>
            <a className="buying-text-link" href="#menu-order">Plan 16 and 22 oz cases</a>
            <a className="buying-text-link" href="#boba-print">Get a custom logo quote</a>
            <a className="buying-text-link" href="#boba-fit">Already have a sealer?</a>
          </>
        )}
      >
        Compare 95 mm PET cold cups with flat-bottom and U-shape injection PP cups for your boba menu. Choose a catalog model, then test it with your lid or sealing setup before ordering in bulk.
      </BuyingHero>

      <MenuPlan closure={closure} setClosure={setClosure}/>
      <section className="section" id="boba-models" aria-labelledby="boba-models-title">
        <div className="container">
          <div className="buying-section-copy buying-section-head">
            <h2 id="boba-models-title">Compare 95 mm PET and PP cup models</h2>
            <p>All three series include a listed 500 mL model. For a 700 ml requirement, the 95-700 PET has a listed capacity of 700 ml. Confirm the capacity of the 95-700 U PP before planning a serving.</p>
          </div>
          <div className="closure-pick buying-controls">
            <div><label htmlFor="boba-lid" className="buying-model-label">Which closure do you need?</label>
            <select id="boba-lid" value={closure} onChange={e=>setClosure(e.target.value)}>
              {closureChoices.map(name=><option key={name}>{name}</option>)}
            </select></div>
            <p aria-live="polite">{closure==='Sealing film' ? 'Your request will include sealing film. Add the machine model and film roll details on the next screen.' :
              closure==='Dome lid' ? 'Measure the height of your toppings above the rim and check the opening against your boba straw.' :
              closure==='Flat lid' ? 'Check the straw slot with your widest straw before approving the lid.' :
              closure==='Strawless lid' ? 'Check the sip opening against your toppings. Large pearls may need a wide straw.' :
              'Choose a lid or film to include it with a cup sample or quote. Test your own recipe and equipment before ordering.'}</p>
          </div>
          <div className="buying-boba-models">
            {bobaModels.map(({ title: groupTitle, catalog, models }) => (
              <div className="buying-model-group" key={catalog}>
                <h3>{groupTitle}</h3>
                {models.map((model) => {
                  const [, rim, capacity, dimensions, weight,pack] = catalogRow(catalog, model)
                  return (
                    <article className="buying-boba-model" key={model}>
                      <SizePhoto row={catalogRow(catalog,model)}/>
                      <h4>{model}</h4>
                      <dl>
                        <div><dt>Capacity</dt><dd>{capacity}</dd></div>
                        <div><dt>Nominal rim</dt><dd>{rim}</dd></div>
                        <div><dt>Catalog dimensions</dt><dd>{dimensions}</dd></div>
                        <div><dt>Weight</dt><dd>{weight}</dd></div>
                        <div><dt>Cups per carton</dt><dd>{pack}</dd></div>
                      </dl>
                      <div className="boba-actions">
                      <Link className="btn btn-primary" to={sample({ model })} aria-label={`Request a sample of ${model}`}>
                        Request sample <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                      <Link className="buying-text-link" to={request({model},'bulk')}>Bulk quote</Link>
                      <Link className="buying-text-link" to={request({model},'print')}>Add a logo</Link>
                      </div>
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

      <BobaPrint models={models} closure={closure} setClosure={setClosure} request={request}/>

      <section className="section" id="boba-fit" aria-labelledby="boba-fit-title">
        <div className="container buying-instructions">
          <div className="buying-section-copy">
            <h2 id="boba-fit-title">Match the cup to your existing sealer or lid</h2>
            <p>A nominal 95 mm rim narrows the search. The cup rim profile, closure and machine tooling determine how the parts fit together.</p>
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

      <Questions questions={bobaFAQ} heading="Boba cup sizing and sealing questions"/>
      <div className="container">
        <ResourceLinks title="Bubble tea cup and closure guides" links={[
          [catalogLink('95-750 Flat-Bottom PP'),'Check the 750 mL flat-bottom PP cup'],
          ['/products/#carton-planner', 'Calculate cartons for a cup order'],
          ['/blog/bubble-tea-cup-sizes-guide/', 'Bubble tea cup size guide'],
          ['/custom-printed-cups/', 'Compare more printed cup shapes and sizes'],
          ['/blog/cup-sealing-film-machine-guide/', 'Cup sealing film and machine guide'],
          ['/products/lids-sealing-films/', 'Lids and sealing film catalog'],
        ]} />
      </div>
    </div>
  )
}

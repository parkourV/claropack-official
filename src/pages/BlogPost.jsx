import React from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { useSEO, useJsonLd } from '../seo.jsx'
import {dailyPosts} from '../data/daily.js'
import { posts } from '../data/posts.jsx'
import {catalogLink,modelView} from '../data/modelViews.js'
import {DetailWindow} from './ModelView.jsx'
import { categories } from '../data/categories.jsx'
import { charts, chartData, sceneNotes } from '../data/guideVisuals.js'
import { getBlogImage, getBlogAlt, guideTopic, inquiryCategory } from '../data/verifiedImages.js'
import { CupPlanner } from './CupPlanner.jsx'
import { comparisonSets } from '../data/buyerGuides.js'
import LidTrial, {hasLidTrial} from './LidTrial.jsx'
import CapacityFinder from './CapacityFinder.jsx'
import BobaFill from './BobaFill.jsx'
import StoreOrder,{storeGuide} from './StoreOrder.jsx'
import {useSalesRoute} from '../data/salesRoute.js'
import './guide-quote.css'
import './buyer-guides.css'

const plannerGuides = new Set(['bubble-tea-cup-sizes-guide','pet-vs-pp-cups','pet-cup-capacity-carton-planning-guide','us-standard-98mm-pet-cups-guide','cup-moq-small-order-guide'])
const clearCupLinks = {
  'us-standard-98mm-pet-cups-guide': ['For a multi-size menu, ', 'request a 98 mm PET cup and lid quote', ' with separate target quantities for 12, 16 and 20 US fl oz.'],
  'coffee-cup-sizes-guide': ['For iced coffee, ', 'plan a 98 mm PET cup and lid quote', ' around your 12, 16 and 20 US fl oz menu sizes.'],
  'plastic-cup-oz-to-ml-chart': ['After converting your sizes, ', 'request a clear cup and lid quote', ' with a target quantity for each 12, 16 or 20 US fl oz serving.'],
  'cup-lid-compatibility-guide': ['To compare closures across a 98 mm PET menu, ', 'request a cup and lid quote', ' and ask for fit confirmation on each selected model.'],
  'pet-cup-capacity-carton-planning-guide': ['For a 12, 16 and 20 US fl oz menu, ', 'request a multi-size PET cup and lid quote', ' to review carton counts for your target quantities.'],
  'starbucks-vs-dunkin-iced-cup-sizes': ['For your own iced coffee menu, ', 'request a 98 mm PET cup and lid quote', ' with separate quantities for the 12, 16 and 20 US fl oz sizes you plan to use.'],
}
const printGuides = new Set([
  'custom-printed-cups-guide',
  'cup-custom-printing-methods-guide',
  'pet-cup-printing-design-guide',
  'custom-cup-printing-cost-guide',
  'square-injection-pp-cups-branding',
])
const purchaseSteps = {
  'strawless-sipper-lids-guide': ['/products/lids-sealing-films/#strawless','See the 90 mm PET sip lid specification'],
  'cup-sealing-film-machine-guide': ['/bubble-tea-cups/#boba-fit','Check a cup against your sealer'],
  '95mm-pet-pp-menu-planning-guide': ['/bubble-tea-cups/#boba-models','Compare PET and PP cups with your lid or film'],
  '95mm-u-shape-pp-cup-size-chart': ['/bubble-tea-cups/#boba-fit','Check your boba cup sealer before ordering'],
  'cafe-cup-buying-guide': ['/products/pet-cold-cups/#iced-coffee','Compare four iced coffee sizes with lids'],
  '95mm-pet-cups-16oz-22oz-selection-guide': ['/products/pet-cold-cups/#iced-coffee','Compare 95 and 98 mm cups for a 16 oz iced drink'],
  'pet-cups-cold-chain-performance': ['/products/pet-cold-cups/#iced-coffee','Select an iced drink cup and lid to trial'],
  '105mm-dessert-bucket-pp-cup-guide': ['/food-packaging/#bucket-catalog','Check dessert bucket drawings and carton quantities'],
  '109mm-pp-fruit-bucket-torch-cup-size-chart': ['/food-packaging/#bucket-catalog','Compare handled fruit buckets by height'],
  '119mm-pp-cup-size-chart-700ml-1000ml': ['/food-packaging/#bucket-catalog','Choose a 1,000 mL fruit bucket profile'],
  'pet-dessert-cups-sourcing-guide': ['/food-packaging/#bucket-catalog','Compare PP alternatives for fruit and desserts'],
  'bubble-tea-cup-sizes-guide': ['/bubble-tea-cups/#boba-models', 'Compare bubble tea cup models'],
}
const printStep = ['/custom-printed-cups/#print-brief', 'Choose a cup and enter quantities by design']
const closureSamples = {
  'strawless-sipper-lids-guide': 'Strawless lid',
  'cup-sealing-film-machine-guide': 'Sealing film'
}
const sampleOptions = {
  'strawless-sipper-lids-guide': [
    {label:'Test my own cup', category:'lids'},
    {label:'Try with 90-380 PET', model:'90-380 PET'},
    {label:'Try with 90-500 PET', model:'90-500 PET'}
  ],
  'cup-sealing-film-machine-guide': [
    {label:'Test my own cup', category:'lids'},
    {label:'Trial with 95-500 PET', model:'95-500 PET'},
    {label:'Trial with 95-500 U PP', model:'95-500 U PP'}
  ],
  '82mm-square-pp-cup-size-chart': [{label:'520 mL square',model:'82-520 Square PP'},{label:'700 mL square',model:'82-700 Square PP'}],
  '92mm-square-injection-pp-cups-selection-guide': [{label:'500 mL square',model:'92-500 Square PP'},{label:'760 mL square',model:'92-760 Square PP'},{label:'960 mL square',model:'92-960 Square PP'}],
  'pet-dessert-cups-sourcing-guide': [{label:'400 mL dessert bucket',model:'400 Dessert Bucket PP'},{label:'500 mL fruit bucket',model:'109-500 Fruit Bucket PP'}],
  '74mm-pet-dessert-cups-sourcing-guide': [{label:'Check the 74-7401 reference',category:'pet'}],
  'pet-vs-pla-cold-cups': [{label:'Compare PET and PLA samples',category:'mixed'}],
  'pe-vs-pla-lined-paper-bowls': [{label:'Request bowl samples',item:'bowls'}],
  'bubble-tea-cup-sizes-guide': [
    { label: '95-500 PET', model: '95-500 PET' },
    { label: '95-700 PET', model: '95-700 PET' },
    { label: '95-500 U PP', model: '95-500 U PP' }
  ],

}

function sampleLink(slug, option = {}) {
  const params = new URLSearchParams()
  if (!option.item && !option.model && !option.category && slug !== 'pe-vs-pla-lined-paper-bowls') params.set('category',inquiryCategory(slug))
  if (slug==='74mm-pet-dessert-cups-sourcing-guide') params.set('category','pet')
  if (option.item || slug==='pe-vs-pla-lined-paper-bowls') params.set('item',option.item || 'bowls')
  if (closureSamples[slug]) {
    if (!option.model) params.set('category','lids')
    params.set('closure',closureSamples[slug])
  }
  if (option.model) params.set('model', option.model)
  if (option.category) params.set('category', option.category)
  params.set('from', slug)
  params.set('intent', 'sample')
  return `/contact/?${params.toString().replaceAll('+', '%20')}`
}

function comparisonLink(slug,intent) {
  return '/contact/?'+new URLSearchParams({from:slug,compare:'both',intent,category:comparisonSets[slug].code})
}

function GuideSamples({ slug }) {
  const pair=comparisonSets[slug]
  const trial=closureSamples[slug]
  if (slug==='plastic-cup-oz-to-ml-chart') return <CapacityFinder />
  const options = dailyPosts[slug]?.samples?.map(model=>({model,label:model})) || sampleOptions[slug] || charts[slug]?.[2].map(model => ({model, label:model})) || [{ label: 'Request samples' }]
  return (
    <aside className="guide-samples" id="guide-samples" aria-label="Request samples">
      <div className="guide-samples__copy">
        {slug==='pe-vs-pla-lined-paper-bowls' && <Link className="text-link" to="/food-packaging/#paper-bowls">Paper bowl sourcing →</Link>}
        {slug==='pet-vs-pla-cold-cups' && <nav className="guide-menu"><Link state={{guide:slug}} to="/products/pet-cold-cups/">PET catalog</Link><Link state={{guide:slug}} to="/products/paper-pla-cups/">PLA options</Link></nav>}
        <strong style={{display:'block'}}>{slug==='74mm-pet-dessert-cups-sourcing-guide' ? 'Check current availability' : pair ? 'Request one cup model or both' : trial ? 'Request a trial with your preferred cup' : 'Request a matched sample'}</strong>

        {['cup-sealing-film-machine-guide','pet-vs-pp-cups'].includes(slug) &&
          <Link className="text-link" to="/bubble-tea-cups/#boba-models" state={{guide:slug}}>Compare 95 mm PET and PP cups for bubble tea →</Link>}
        {slug==='us-standard-98mm-pet-cups-guide' && <Link className="text-link" to="/products/pet-cold-cups/#98mm">Compare two 98 mm PET cup heights →</Link>}
        <p>{slug==='pe-vs-pla-lined-paper-bowls' ? 'Tell us the recipe, portion, fill temperature and delivery time.' :
          pair ? pair.models.join(' + ')+'. '+pair.note :
          trial==='Sealing film' ? 'Include the sealer model and roll width if known. Each cup needs a separate film check.' :
          trial==='Strawless lid' ? 'Ask for a 90 mm sip lid trial. Confirm the rim profile before ordering.' :
          'Share your cup, closure and intended use so we can confirm the specification.'}</p>
      </div>
      <div className="guide-samples__links">
        {pair && <Link className="btn btn-primary" to={comparisonLink(slug,'sample')}>{pair.label}</Link>}
        {options.map(option => <Link key={option.label} to={sampleLink(slug, option)} className="btn btn-outline">{option.label}</Link>)}
      </div>
    </aside>
  )
}

const companion = {
  'large-format-30-32oz-cups-guide': '107mm-pet-jumbo-cups-30oz-32oz-guide',
  '80mm-caliber-high-foot-injection-cups': '80mm-injection-pp-cup-size-chart',
  'square-injection-pp-cups-branding': '82mm-square-pp-cup-size-chart',
  'hot-drink-cup-selection-guide': '85mm-anti-scald-screw-lid-pp-cup-chart',
  '90mm-high-foot-pp-cup-size-chart': '90mm-high-foot-pp-carton-planning-guide',
  '90mm-pet-cup-size-chart-260ml-600ml': '90mm-u-shape-pet-cup-size-chart-300ml-700ml',
  '90mm-injection-lid-selection-guide': '90mm-u-shape-pp-cup-size-chart',
  'pet-cup-size-comparison-78mm-93mm': '92mm-pet-cup-size-chart-200ml-500ml',
  'bubble-tea-cup-sizes-guide': '95mm-pet-cups-16oz-22oz-selection-guide',
  '95mm-pet-pp-menu-planning-guide': '95mm-u-shape-pp-cup-size-chart',
  'injection-vs-thermoformed-cups': 'clear-vs-frosted-pp-cups-guide',
  'cafe-cup-buying-guide': 'cup-accessories-sleeves-carriers-guide',
  'cup-lid-compatibility-guide': 'cup-caliber-standardization-guide',
  'cup-accessories-sleeves-carriers-guide': 'leak-proof-takeaway-cups-and-carriers',
  'coffee-cup-sizes-guide': 'smoothie-and-slush-cup-sizes-guide',
  'pet-cup-recycling-sustainability-guide': 'sustainable-cup-sourcing-guide',
  'u-shape-fat-cup-guide': 'u-shape-pet-vs-pp-cups-comparison',
}
const relatedGuides = {
  '74mm-pet-dessert-cups-sourcing-guide':['pet-dessert-cups-sourcing-guide','cup-lid-compatibility-guide'],
  'pet-dessert-cups-sourcing-guide':['74mm-pet-dessert-cups-sourcing-guide','105mm-dessert-bucket-pp-cup-guide','pe-vs-pla-lined-paper-bowls'],
  'plastic-cup-oz-to-ml-chart':['bubble-tea-cup-sizes-guide','coffee-cup-sizes-guide','pet-cup-capacity-carton-planning-guide'],
  'pet-vs-pla-cold-cups':['paper-vs-pla-cups-guide','pet-vs-pp-cups','plastic-cup-oz-to-ml-chart'],
  'pe-vs-pla-lined-paper-bowls':['paper-vs-pla-cups-guide','105mm-dessert-bucket-pp-cup-guide','plastic-cup-oz-to-ml-chart'],
  'coffee-cup-sizes-guide':['plastic-cup-oz-to-ml-chart','cup-lid-compatibility-guide','custom-printed-cups-guide'],
  'smoothie-and-slush-cup-sizes-guide':['plastic-cup-oz-to-ml-chart','bubble-tea-cup-sizes-guide','cup-lid-compatibility-guide'],
  'bubble-tea-cup-sizes-guide': ['cup-lid-compatibility-guide', 'plastic-cup-oz-to-ml-chart', '95mm-round-injection-pp-cups-selection-guide'],
  'cup-lid-compatibility-guide': ['90mm-injection-lid-selection-guide', 'strawless-sipper-lids-guide', 'cup-sealing-film-machine-guide'],
  'paper-vs-pla-cups-guide': ['paper-cup-wall-types-guide','pe-vs-pla-lined-paper-bowls','pet-vs-pla-cold-cups'],
  'pet-vs-pp-cups': ['95mm-pet-pp-menu-planning-guide','pet-vs-pla-cold-cups', 'pet-cup-weight-cost-guide'],
  '108mm-1000ml-injection-pp-cup-guide': ['119mm-pp-cup-size-chart-700ml-1000ml', '90mm-flat-bottom-injection-pp-cup-size-chart', 'injection-pp-cup-model-weight-guide'],
  '85mm-anti-scald-screw-lid-pp-cup-chart': ['108mm-1000ml-injection-pp-cup-guide', 'cup-lid-compatibility-guide', 'hot-drink-cup-selection-guide'],
  '109mm-pp-fruit-bucket-torch-cup-size-chart': ['119mm-pp-cup-size-chart-700ml-1000ml', '108mm-1000ml-injection-pp-cup-guide', 'injection-pp-cup-model-weight-guide'],
  '119mm-pp-cup-size-chart-700ml-1000ml': ['109mm-pp-fruit-bucket-torch-cup-size-chart', '108mm-1000ml-injection-pp-cup-guide', '95mm-round-injection-pp-cups-selection-guide'],
  '90mm-wide-foot-pp-cup-size-chart': ['90mm-high-foot-pp-cup-size-chart', '90mm-straight-pp-cup-size-chart', '90mm-flat-bottom-injection-pp-cup-size-chart'],
  '92mm-pet-cup-size-chart-200ml-500ml': ['117mm-pet-cup-sizes-330ml-1000ml'],
  '90mm-u-shape-pp-cup-size-chart': ['90mm-wide-foot-pp-cup-size-chart', '90mm-high-foot-pp-cup-size-chart'],
}

export default function BlogPost() {
  const { slug } = useParams()
  const sales=useSalesRoute()
  const post = posts[slug]
  const chart = chartData(slug, categories)
  const scene = sceneNotes[slug]
  const showSamplesWithTable = hasLidTrial(slug) || post?.samples || chart || sampleOptions[slug] || slug === 'plastic-cup-oz-to-ml-chart'
  const firstTable = post?.content.findIndex(block => block.table) ?? -1
  const firstBody = post?.content.findIndex(block => block.body) ?? -1
  const clearCupLink = clearCupLinks[slug]
  const isPrintGuide = printGuides.has(slug) || post?.topic==='Custom printing'
  const purchaseStep = post?.purchase || (isPrintGuide ? printStep : purchaseSteps[slug])
  const category = hasLidTrial(slug) ? 'lids' : inquiryCategory(slug)
  const modified = post?.dateModified || post?.date

  useSEO({
    title: post ? post.title : 'Blog — Claropack',
    description: post ? post.description : '',
    type: 'article',
    image: getBlogImage(slug),
    imageAlt: chart?.alt || getBlogAlt(slug),
  })

  useJsonLd(
    post && {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: post.title,
          ...(post.sources && {citation:post.sources.map(([,url])=>url)}),
          description: post.description,
          image: `https://claropack.com${getBlogImage(slug)}`,
          datePublished: post.date,
          dateModified: post.dateModified || post.date,
          mainEntityOfPage: `https://claropack.com/blog/${slug}/`,
          author: {
            '@type': 'Organization',
            name: 'Claropack',
            '@id': 'https://claropack.com/#organization'
          },
          publisher: {
            '@type': 'Organization',
            name: 'Claropack',
            '@id': 'https://claropack.com/#organization'
          }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `https://claropack.com/blog/${slug}/#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claropack.com/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://claropack.com/blog/' },
            { '@type': 'ListItem', position: 3, name: post.title, item: `https://claropack.com/blog/${slug}/` },
          ],
        },
        post.faqs && {
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      ].filter(Boolean),
    }
  )

  if (!post) return <Navigate to="/blog/" replace />
  const related = post.related || relatedGuides[slug] || Object.keys(posts)
    .filter(key=>guideTopic(key)===guideTopic(slug))
    .sort((a,b)=>Number(inquiryCategory(b)===category)-Number(inquiryCategory(a)===category))
  const reading = [...new Set([companion[slug], ...related.filter(k=>k!==slug).slice(0,3)])].filter(k=>k && posts[k])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span aria-hidden="true">/</span> <Link to="/blog/">Blog</Link> <span aria-hidden="true">/</span> <span aria-current="page">{post.title}</span>
          </nav>
          <div className="guide-dates"><span>{guideTopic(slug)}</span><span>Published <time dateTime={post.date}>{post.date}</time></span>
            {modified !== post.date && <span>Updated <time dateTime={modified}>{modified}</time></span>}
            <span>By {post.author}</span>
          </div>
          <h1 style={{ maxWidth: 800 }}>{post.title}</h1>
          <p className="buyer-copy">{post.intro || post.excerpt}</p>
          {slug==='bubble-tea-cup-sizes-guide' &&
            <p className="guide-menu">
              <a className="text-link" href="#boba-size-chart">See the 12–32 oz chart ↓</a>
              <a className="text-link" href="#boba-fill">Check my recipe and request a sample ↓</a>
              <Link className="text-link" to="/bubble-tea-cups/#boba-models" state={{guide:slug}}>Compare 500 and 700 mL samples →</Link>
              <Link className="text-link" to="/bubble-tea-cups/#menu-order" state={{guide:slug}}>Calculate cases for both sizes →</Link>
            </p>}
          {slug===storeGuide && <a className="text-link" href="#store-order">Calculate cases for two shops ↓</a>}
          {closureSamples[slug] && <Link className="text-link guide-closure" to="/products/lids-sealing-films/#match-closure" state={{guide:slug,closure:closureSamples[slug]}}>
            {closureSamples[slug]==='Sealing film'?'Request a film trial for your cup and sealer':'Check your cup against the 90 mm sip lid'} →
          </Link>}
          {hasLidTrial(slug) && <a className="text-link" href="#lid-trial">{slug==='cup-lid-weight-caliber-guide' ? 'Calculate lid weight' : 'Choose a cup and lid to test'} ↓</a>}
          {plannerGuides.has(slug) && <a href="#carton-planner" className="text-link">Compare cup models and calculate cartons ↓</a>}
        </div>
      </section>

      <article className={post.intro ? 'section buyer-guide' : 'section'}>
        <div className="container" style={{ maxWidth: 800 }}>
          <figure className={chart ? 'guide-figure is-chart' : 'guide-figure'}>
            <img src={getBlogImage(slug)} alt={chart?.alt || getBlogAlt(slug)} width="1200" height="675" fetchpriority="high" />
            <figcaption>
              <strong>{chart ? 'Catalog comparison' : 'Application example'}</strong>
              {chart?.note || post.caption || scene?.[1]}
            </figcaption>
          </figure>
          {((chart && chart.rows.some(r=>modelView(r.code))) || post.samples?.some(modelView)) && <aside className="photo-links">
            <h2>Check the cup dimensions</h2>
            <p>Choose a model to see the catalog measurements and request a sample.</p>
            <div>{(chart?.rows || post.samples.map(code=>({code}))).filter(r=>modelView(r.code)).map(({code})=>
              <Link key={code} state={{guide:slug}} to={catalogLink(code)}>
                <span className="sku-inset"><DetailWindow name={code} alt={code+' size detail'}/></span>
                <span>{code} →</span>
              </Link>
            )}</div>
          </aside>}
          {post.quickFacts && (
            <div className="quick-facts" style={{ marginBottom: 40, padding: '24px', background: '#F0F9FF', borderRadius: '12px', border: '1px solid #BAE6FD' }}>
              <h3 style={{ fontSize: '1.1rem', color: '#0C4A6E', marginBottom: 16 }}>Article Quick Facts</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                {post.quickFacts.map((f, i) => (
                  <div key={i}>
                    <div style={{ fontSize: '0.8rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.label}</div>
                    <div style={{ fontSize: '1rem', color: '#0F172A', fontWeight: 600 }}>{f.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="blog-content prose">
            {post.content.map((block, i) => (
              <div key={i} id={slug==='bubble-tea-cup-sizes-guide' && i===firstTable ? 'boba-size-chart' : undefined} style={{ marginBottom: 40, scrollMarginTop: 100 }}>
                {block.h2 && <h2 style={{ fontSize: '1.75rem', marginBottom: 20 }}>{block.h2}</h2>}
                {block.body && <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#334155', marginBottom: 20 }}>{block.body}</p>}
                {i===firstTable && ['95mm-pet-pp-menu-planning-guide','95mm-pet-cups-16oz-22oz-selection-guide','95mm-round-injection-pp-cups-selection-guide'].includes(slug) &&
                  <p className="guide-context-link"><Link className="text-link" to="/bubble-tea-cups/#menu-order" state={{guide:slug}}>Compare full cases for a 16 and 22 oz menu →</Link> Enter the target quantity for each size to see how many cups remain after the planned run.</p>}
                {i===firstTable && slug==='pe-vs-pla-lined-paper-bowls' &&
                  <p className="guide-context-link"><Link className="text-link" to="/food-packaging/#meal-order" state={{guide:slug}}>Price bowls, lids and side cups for one order →</Link> Choose soup or salad and enter your serving size and number of meals.</p>}
                {i===firstTable && slug===storeGuide && <StoreOrder/>}
                {block.recipeCheck && <BobaFill/>}
                {i === firstBody && purchaseStep && <p className="guide-purchase-step"><Link className="text-link" to={purchaseStep[0]} state={{guide:slug}}>{purchaseStep[1]} →</Link></p>}
                {i === firstBody && clearCupLink && <p className="guide-context-link">{clearCupLink[0]}<Link className="text-link" to="/clear-plastic-cups-with-lids/" state={{guide:slug}}>{clearCupLink[1]}</Link>{clearCupLink[2]}</p>}
                
                {block.table && (
                  <div className="spec-table-wrap" style={{ marginTop: 30, marginBottom: 30 }}>
                    <table className="spec-table">
                      <thead>
                        <tr>{block.table.head.map(h => <th key={h}>{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {block.table.rows.map((row, j) => (
                          <tr key={j}>{row.map((cell, k) => <td key={k}>{cell}</td>)}</tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {block.table && slug==='bubble-tea-cup-sizes-guide' && <Link className="text-link" to="/blog/plastic-cup-oz-to-ml-chart/#cup-finder">Convert another size and find a sample →</Link>}
                {i===firstTable && ['cup-lid-compatibility-guide','pet-vs-pp-cups'].includes(slug) &&
                  <p className="guide-context-link">Using a 90 mm rim? <Link className="text-link" to="/blog/90mm-pet-cup-size-chart-260ml-600ml/">Check heights and base widths for six PET cup sizes</Link> before comparing lids.</p>}
                {i===firstTable && slug==='cup-lid-compatibility-guide' && <p className="guide-context-link"><Link className="text-link guide-closure" to="/products/lids-sealing-films/#match-closure" state={{guide:slug,closure:'Strawless lid'}}>Check the 90 mm sip lid against your cup →</Link> · <Link className="text-link" to="/bubble-tea-cups/#boba-models" state={{guide:slug}}>Compare 95 mm PET and PP cups for bubble tea →</Link></p>}
                {block.table && showSamplesWithTable && i === firstTable && (hasLidTrial(slug)
                  ? <LidTrial key={slug} slug={slug}/> : <GuideSamples slug={slug} />)}
                {i===firstTable && ['pet-cup-capacity-carton-planning-guide','smoothie-cups-dome-lid-clearance','us-standard-98mm-pet-cups-guide'].includes(slug) &&
                  <p className="guide-context-link">Planning a wholesale order? <Link className="text-link" to="/products/pet-cold-cups/#case-order" state={{guide:slug}}>Compare PET case packs and download the model list</Link>. Ask for matching lids separately.</p>}
                {i===firstTable && ['105mm-dessert-bucket-pp-cup-guide','109mm-pp-fruit-bucket-torch-cup-size-chart','119mm-pp-cup-size-chart-700ml-1000ml','pet-dessert-cups-sourcing-guide'].includes(slug) &&
                  <p className="guide-context-link"><Link className="text-link" to="/food-packaging/#case-order" state={{guide:slug}}>Calculate pieces per order for PP dessert and fruit buckets</Link> and compare case quantities before requesting prices.</p>}
                {i===firstTable && ['cup-lid-weight-caliber-guide','smoothie-cups-dome-lid-clearance'].includes(slug) &&
                  <p className="guide-context-link"><Link className="text-link guide-closure" to="/products/lids-sealing-films/#match-closure" state={{guide:slug,closure:slug==='smoothie-cups-dome-lid-clearance'?'Dome lid':'Flat lid'}}>Request lids separately for an existing cup →</Link></p>}
                {i===firstTable && slug==='cup-sealing-film-machine-guide' &&
                  <p className="guide-context-link">Adding a logo to a sealed drink? <Link className="text-link" to="/bubble-tea-cups/#boba-print" state={{guide:slug}}>Select a 95 mm cup for a print and film trial</Link>. Choose sealing film to include the machine and roll details.</p>}
                {i===firstTable && slug==='custom-cup-printing-cost-guide' &&
                  <p className="guide-context-link">Have your quantities ready? <Link className="text-link" to="/custom-printed-cups/#print-brief" state={{guide:slug}}>Compare first and repeat print orders</Link> for the same model and artwork.</p>}
                {i===firstTable && slug==='bubble-tea-cup-sizes-guide' &&
                  <p className="guide-context-link">Using a 95 mm sealer? <Link className="text-link" to="/bubble-tea-cups/#boba-print" state={{guide:slug}}>Choose a custom boba cup and trial film</Link>. For other sizes, <Link className="text-link" to="/custom-printed-cups/#print-brief" state={{guide:slug}}>compare printed cup models</Link> and enter quantities by design.</p>}
              </div>
            ))}
          </div>

          {plannerGuides.has(slug) && <CupPlanner key={slug} source={slug} />}
          <div style={{ marginTop: 60, padding: 'clamp(18px, 4vw, 40px)', background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
            <h2 style={{ marginBottom: 20, fontSize: '1.5rem' }}>Frequently asked questions</h2>
            {post.faqs.map((f, i) => (
              <div key={i} style={{ marginBottom: 20 }}>
                <strong style={{ display: 'block', marginBottom: 8, color: '#0F172A' }}>{f.q}</strong>
                <p style={{ color: '#475569' }}>{f.a}</p>
              </div>
            ))}
          </div>

          {post.sources && <aside className="guide-sources"><strong>References</strong>{post.sources.map(([label,url])=><a key={url} href={url}>{label}</a>)}</aside>}
          {(!showSamplesWithTable || firstTable < 0) && <GuideSamples slug={slug} />}

          {slug!=='pe-vs-pla-lined-paper-bowls' && <aside style={{ marginTop: 40, padding: '28px', background: '#F8FAFC', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
            <h3 style={{ marginBottom: 14 }}>Related product specifications</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <Link state={{guide:slug}} to="/products/pet-cold-cups/" className="btn btn-outline">PET Cold Cups</Link>
              <Link state={{guide:slug}} to="/products/injection-pp-cups/" className="btn btn-outline">Injection PP Cups</Link>
              <Link state={{guide:slug}} to="/products/lids-sealing-films/" className="btn btn-outline">Lids &amp; Films</Link>
              <Link state={{guide:slug}} to="/products/paper-pla-cups/" className="btn btn-outline">Paper &amp; PLA Cups</Link>
              <Link state={{guide:slug}} to="/food-packaging/" className="btn btn-outline">Food Packaging</Link>
            </div>
          </aside>}

          <aside style={{ marginTop: 24, padding: '28px', borderTop: '1px solid #E2E8F0' }}>
            <h3 style={{ marginBottom: 14 }}>Continue reading</h3>
            <ul style={{ display: 'grid', gap: '8px', paddingLeft: '20px', color: '#0C4A6E' }}>
              {reading
                .map((relatedSlug) => (
                  <li key={relatedSlug}><Link to={`/blog/${relatedSlug}/`}>{posts[relatedSlug].title}</Link></li>
                ))}
            </ul>
          </aside>

          <div className="author-bio" style={{ marginTop: 32, padding: '30px', borderTop: '1px solid #E2E8F0', display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#0EA5E9', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', flexShrink: 0 }}>C</div>
            <div>
              <div style={{ fontWeight: 600, color: '#0F172A' }}>{`Prepared by ${post.author}`}</div>
              <p style={{ fontSize: '0.9rem', color: '#64748B', marginTop: '4px' }}>This guide is published by Claropack and is intended to help buyers compare packaging specifications before requesting a quotation.</p>
            </div>
          </div>

          <div style={{ marginTop: 60, display: 'flex', flexWrap:'wrap', gap:14, justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #E2E8F0', paddingTop: 30 }}>
            <Link to="/blog/" className="text-link">← Back to all guides</Link>
            <div style={{ display: 'flex', gap: 12 }}>
               {comparisonSets[slug] || closureSamples[slug] ? <a className="btn btn-primary" href="#guide-samples">Choose samples</a> :
                hasLidTrial(slug) ? <a href="#lid-trial" className="btn btn-primary">Select a lid for samples</a>
                 : <Link to={sampleLink(slug)} className="btn btn-primary">Request samples</Link>}
            </div>
          </div>
        </div>
      </article>

      <section className="cta-band">
        <div className="container">
          <h2>Planning a packaging order?</h2>
          <p>Send your target quantity and destination for a model-specific quote.</p>
          {comparisonSets[slug] ? <Link className="btn btn-primary" to={comparisonLink(slug,'bulk')}>Get pricing for both models</Link> :
            closureSamples[slug] ? <Link className="btn btn-primary" to={'/contact/?'+new URLSearchParams({from:slug,category:'lids',closure:closureSamples[slug]})}>Get a {closureSamples[slug].toLowerCase()} quote</Link> :
            hasLidTrial(slug) ? <a className="btn btn-primary" href="#lid-trial">Choose a lid for a quote</a> :
            <Link to={slug===storeGuide?sales.quote:'/contact/?from='+slug+(slug==='pe-vs-pla-lined-paper-bowls'?'&item=bowls':'&category='+category)+(isPrintGuide?'&intent=print':'')} state={{guide:slug}} className="btn btn-primary">{isPrintGuide ? 'Request a print quote' : 'Request a Custom Quote'}</Link>}
          <p style={{marginTop:18}}><a className="guide-chat" style={{color:'inherit',textDecoration:'underline',textUnderlineOffset:4}} href={sales.whatsapp} target="_blank" rel="noreferrer">Ask about this guide on WhatsApp →</a></p>
        </div>
      </section>
    </>
  )
}

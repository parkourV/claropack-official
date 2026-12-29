import React from 'react'
import { Link } from 'react-router-dom'
import { Package, Palette, Factory, ShieldCheck, Truck, Globe } from 'lucide-react'
import { categories as catalog } from '../data/categories.jsx'
import { useSEO, useJsonLd } from '../seo.jsx'
import { posts } from '../data/posts.jsx'
import { fallbackImages, getBlogAlt, getBlogImage, getImage } from '../data/verifiedImages.js'

const featuredGuides = ['cup-custom-printing-methods-guide', 'plastic-cup-oz-to-ml-chart', 'pe-vs-pla-lined-paper-bowls', 'us-standard-98mm-pet-cups-guide']

function verifiedArt(src, fallback, alt) {
  return <img src={getImage(src, fallback)} alt={alt} width="800" height="800" style={{ width: '100%', height: '100%', objectFit: 'contain' }} loading="lazy" />
}

const categories = [
  { title: 'PET Cold Cups', slug: 'pet-cold-cups', desc: 'Compare clear PET cups for boba, iced coffee and smoothies by rim diameter and capacity.', art: verifiedArt(fallbackImages.pet, fallbackImages.pet, 'Clear PET cold cups in multiple sizes') },
  { title: 'Injection PP Cups', slug: 'injection-pp-cups', desc: 'Compare round, U-shaped and square PP cups by model and intended use.', art: verifiedArt(fallbackImages.pp, fallbackImages.pp, 'Injection PP hard cups') },
  { title: 'Lids & Sealing Films', slug: 'lids-sealing-films', desc: 'Flat, dome and sipper lids plus PP/PET sealing films matched to each cup caliber.', art: verifiedArt(fallbackImages.lids, fallbackImages.lids, 'Flat and dome lids beside a clear cup') },
  { title: 'Paper & PLA Cups', slug: 'paper-pla-cups', desc: 'Choose a paper wall and coating or ask about PLA cold cups and matching lids.', art: verifiedArt(null, fallbackImages.paper, 'White paper cups with lids') },
]

const whyItems = [
  { icon: <Package size={22} />, title: 'Volume Pricing', desc: 'Start with a size, quantity and artwork brief that matches your sourcing plan.' },
  { icon: <Palette size={22} />, title: 'Custom Logo Printing', desc: 'PET, PP and paper cup lines can be specified for branded beverage programs.' },
  { icon: <Factory size={22} />, title: 'ODM / OEM Coordination', desc: 'Discuss custom calibers, capacities and mold requirements with our sourcing team.' },
  { icon: <ShieldCheck size={22} />, title: 'Specification-Led Sourcing', desc: 'Match material, caliber, capacity and lid style before production is arranged.' },
  { icon: <Truck size={22} />, title: 'Export Packing Support', desc: 'Plan carton quantities and container loading around the selected cup specification.' },
  { icon: <Globe size={22} />, title: 'B2B Inquiry Support', desc: 'Share your target market and use case to receive a more relevant quotation.' },
]

const solutions = [
  {
    title: 'PET Cold Cup Solutions',
    desc: 'Clear PET cups for cold beverages, with matched lids available across the core caliber range.',
    art: verifiedArt(fallbackImages.citrus, fallbackImages.pet, 'Iced citrus tea in a clear cup'),
    points: ['90 / 92 / 95 / 98 / 107 / 117 mm options', '200 to 1,000 ml listed capacities', 'Straight-wall, U-shape and dessert formats', 'Matching flat, dome and sipper lids'],
    apps: 'Bubble tea · Iced coffee · Smoothies · Desserts',
  },
  {
    title: 'Injection PP Cup Solutions',
    desc: 'Compare injection-molded PP formats by shape, capacity and serving conditions.',
    art: verifiedArt(fallbackImages.boba, fallbackImages.pp, 'Bubble tea and fruit drink serving ideas'),
    points: ['90 / 92 square / 95 mm caliber options', '260 to 1,000 ml listed capacities', 'Clear and frosted finishes', 'Sample checks for your sealing machine'],
    apps: 'Milk tea chains · Fresh juice · Yogurt drinks',
    flip: true,
  },
  {
    title: 'Lids, Films & Accessories',
    desc: 'Match lid type and sealing film to the selected cup rim before ordering.',
    art: verifiedArt(fallbackImages.sip, fallbackImages.lids, 'Raised sip lid on a strawberry drink'),
    points: ['Flat, dome, sipper and specialty lid types', 'PET and PP sealing film options', 'Straws, carriers and sleeves available', '90 / 92 / 95 / 98 / 119 mm matching options'],
    apps: 'Takeaway · Delivery platforms · Sealing machines',
  },
]

export default function Home() {
  useSEO({
    title: 'Custom Plastic Cups & Food Packaging Supplier | Claropack',
    description: 'Compare wholesale PET cold cups and injection-molded PP cups by size. Request custom printing, matching lids and takeaway food packaging in one quote.',
  })
  useJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://claropack.com/#organization',
        name: 'Claropack',
        url: 'https://claropack.com/',
        description: 'Supplier of disposable PET cold cups, injection PP cups, lids, paper cups and food packaging.',
        email: 'jackygary6666@gmail.com',
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+86-181-0251-1685', availableLanguage: ['English', 'Chinese'] },
        address: { '@type': 'PostalAddress', addressRegion: 'Guangdong', addressCountry: 'CN' },
      },
      {
        '@type': 'WebSite',
        '@id': 'https://claropack.com/#website',
        url: 'https://claropack.com/',
        name: 'Claropack',
        publisher: { '@id': 'https://claropack.com/#organization' },
      },
    ],
  })
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <h1>Custom Plastic Cups &amp; Food Packaging</h1>
            <p className="lead">
              Source PET and PP cups for your café, drink brand or distribution business. Add printed logos, matching lids and food containers to one order.
            </p>
            <div className="hero-ctas">
              <Link to="/contact/?from=home" className="btn btn-primary">Get a Quote</Link>
              <Link to="/products/" className="btn btn-outline">Explore Plastic Cups</Link>
            </div>
            <div className="hero-badges">
              <Link to="/food-packaging/">Food packaging →</Link>
              <Link to="/clear-plastic-cups-with-lids/">Cups with lids →</Link>
              <Link to="/bubble-tea-cups/">Bubble tea cups →</Link>
              <Link to="/custom-printed-cups/">Custom printing →</Link>
              
            </div>
          </div>
          <div className="hero-art"><img src="/assets/scenes/iced-lattes-plain.webp" width="1024" height="1024" fetchpriority="high" alt="Two iced lattes in clear takeaway cups" /></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Product Categories</h2>
            <p>Choose a cup, check the finish and request a lid sample for your exact model.</p>
          </div>
          <div className="cat-grid">
            {categories.map((c) => (
              <Link to={`/products/${c.slug}/`} className="cat-card" data-component="product-item" key={c.title}>
                <div className="cat-art">{c.art}</div>
                <div className="cat-body">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="food-invite"><div><h2>Serving food alongside drinks?</h2><p>Compare 400, 500 and 700 ml PP dessert buckets or get a combined quote for bowls, takeaway boxes and bags.</p></div><Link className="btn btn-outline" to="/food-packaging/">Explore food packaging →</Link></div>
          <div className="stats-row">
            <div className="stat"><h3>90–117</h3><p>mm PET cup caliber range</p></div>
            <div className="stat"><h3>200–1,000</h3><p>ml PET capacities</p></div>
            <div className="stat"><h3>260–1,000</h3><p>ml injection PP range</p></div>
            <div className="stat"><h3>{catalog['pet-cold-cups'].specs.rows.length + catalog['injection-pp-cups'].specs.rows.length}</h3><p>PET &amp; PP models</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Why Choose Us</h2>
            <p>Built for B2B buyers who need consistent quality, honest pricing and fast answers.</p>
          </div>
          <div className="why-grid">
            {whyItems.map((w) => (
              <div className="why-item" data-component="value-prop" key={w.title}>
                <div className="why-icon">{w.icon}</div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <h2>Quality You Can Verify</h2>
            <p>Ask for samples, drawings and available material documents for your chosen model.</p>
          </div>
          <div className="trust-row" data-component="trust-marquee">
            <span className="trust-badge">Material &amp; caliber guidance</span>
            <span className="trust-badge">Custom printing coordination</span>
            <span className="trust-badge">Matched lids &amp; sealing film</span>
            <span className="trust-badge">Export carton planning</span>
            <span className="trust-badge">Specification tables by product line</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Solutions by Product Line</h2>
          </div>
          {solutions.map((s, index) => (
            <div className={`solution${s.flip ? ' flip' : ''}`} key={s.title}>
              <div className="sol-art">{s.art}</div>
              <div>
                <h3>{s.title}</h3>
                <p className="sol-desc">{s.desc}</p>
                <ul className="sol-list">
                  {s.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <p style={{ fontSize: '0.88rem', color: '#64748B', marginBottom: 16 }}>
                  <strong style={{ color: '#0C4A6E' }}>Applications:</strong> {s.apps}
                </p>
                <Link to={'/contact/?from=home&category='+['pet','pp','lids'][index]} className="btn btn-primary">Get Pricing</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="section-head">
            <h2>Packaging Guides &amp; Sourcing Insights</h2>
            <p>Compare materials, calibers and sizes before you order.</p>
          </div>
          <div className="cat-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))' }}>
            {featuredGuides.map((slug) => (
              <Link to={`/blog/${slug}/`} className="cat-card" key={slug}>
                <div className="cat-art" style={{ height: 180 }}>
                  <img src={getBlogImage(slug)} alt={getBlogAlt(slug)} width="800" height="800" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px 12px 0 0' }} loading="lazy" />
                </div>
                <div className="cat-body">
                  <h3>{posts[slug].title}</h3>
                  <p>{posts[slug].excerpt}</p>
                  <span className="text-link" style={{ marginTop: 'auto', display: 'inline-block', fontWeight: 500, color: '#0EA5E9' }}>Read Guide →</span>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <Link to="/blog/" className="btn btn-outline">View All Guides</Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Ready to source your custom cups?</h2>
          <p>Send us your size, quantity and logo — our team responds within 24 hours on business days.</p>
          <Link to="/contact/?from=home" className="btn btn-primary">Start Your Inquiry</Link>
        </div>
      </section>
    </>
  )
}

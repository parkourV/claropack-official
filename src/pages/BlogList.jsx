import React from 'react'
import { Link } from 'react-router-dom'
import { useSEO, useJsonLd } from '../seo.jsx'
import { posts } from '../data/posts.jsx'
import { getBlogImage, getBlogAlt } from '../data/verifiedImages.js'

const SITE = 'https://claropack.com'
const toAbsoluteUrl = (value) => value.startsWith('http') ? value : `${SITE}${value}`

export default function BlogList() {
  useSEO({
    title: 'Cup Size Charts, Lids and Packaging Guides | Claropack',
    description: 'Compare bubble tea cup sizes, PET and PP materials, cup lid fit and paper/PLA options with practical beverage packaging guides.',
  })

  const postList = Object.entries(posts).map(([slug, data]) => ({
    slug,
    ...data
  }))

  useJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://claropack.com/blog/#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://claropack.com/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://claropack.com/blog/' },
        ],
      },
      {
        '@type': 'Blog',
        name: 'Claropack Packaging Insights',
        url: 'https://claropack.com/blog/',
        blogPost: postList.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          image: toAbsoluteUrl(getBlogImage(post.slug)),
          url: `${SITE}/blog/${post.slug}/`,
        })),
      },
    ],
  })

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <strong>Blog</strong>
          </nav>
          <h1>Cup Size Charts & Food Packaging Guides</h1>
          <p>Start with serving volume, compare materials or check a lid before ordering samples.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <nav aria-label="Find a guide" className="guide-menu">
            <strong>Popular buying questions</strong>
            <Link to="/blog/bubble-tea-cup-sizes-guide/">Which size for milk tea?</Link>
            <Link to="/blog/cup-lid-compatibility-guide/">Will my lid fit?</Link>
            <Link to="/blog/plastic-cup-oz-to-ml-chart/">How many mL?</Link>
            <Link to="/blog/pe-vs-pla-lined-paper-bowls/">Which bowl lining?</Link>
          </nav>
          <div className="cat-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))' }}>
            {postList.map((post) => (
              <Link to={`/blog/${post.slug}/`} className="cat-card" key={post.slug}>
                <div className="cat-art" style={{ height: 200 }}>
                  <img src={getBlogImage(post.slug)} alt={getBlogAlt(post.slug)} width="800" height="450" style={{ width: '100%', height: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: '12px 12px 0 0' }} loading="lazy" />
                </div>
                <div className="cat-body">
                  <div style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: 8 }}>{`${post.date} • ${post.author}`}</div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="text-link" style={{ marginTop: 'auto', display: 'inline-block', fontWeight: 500, color: '#0EA5E9' }}>Read Guide →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Need professional advice on cup materials?</h2>
          <p>Our experts help brands choose the perfect caliber and material for their menu.</p>
          <Link to="/contact/" className="btn btn-primary">Talk to an Expert</Link>
        </div>
      </section>
    </>
  )
}

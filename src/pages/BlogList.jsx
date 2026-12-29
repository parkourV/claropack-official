import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSEO, useJsonLd } from '../seo.jsx'
import { posts } from '../data/posts.jsx'
import { getBlogImage, getBlogAlt, guideTopic } from '../data/verifiedImages.js'

const SITE = 'https://claropack.com'
const toAbsoluteUrl = (value) => value.startsWith('http') ? value : `${SITE}${value}`

export default function BlogList() {
  const [topic,setTopic] = useState('All guides')
  const [query,setQuery] = useState('')
  useSEO({
    title: 'Cup Size Charts, Lids and Packaging Guides | Claropack',
    description: 'Compare bubble tea cup sizes, PET and PP materials, cup lid fit and paper/PLA options with practical beverage packaging guides.',
  })

  const postList = Object.entries(posts).map(([slug, data]) => ({
    slug,
    ...data
  }))

  postList.sort((a,b)=>b.date.localeCompare(a.date))
  const topics = ['All guides','Cup sizes','Materials','Lids & delivery','Custom printing','Food packaging','Purchasing']
  const visible = postList.filter(post =>
    (topic === 'All guides' || topic === guideTopic(post.slug)) &&
    query.trim().toLowerCase().split(/\s+/).every(word =>
      [post.title,post.excerpt,post.slug].join(' ').toLowerCase().replace(/(\d) mm/g, '$1mm').includes(word)
    )
  )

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
          dateModified: post.dateModified || post.date,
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
          <a href="/feed.xml" className="text-link">Subscribe to new guides via RSS</a>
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
          <div className="guide-index">
            <div className="guide-search">
              <label htmlFor="find-guide">Find a guide</label>
              <input id="find-guide" type="search" placeholder="Try 95 mm, PET or printing" value={query} onChange={event=>setQuery(event.target.value)} />
            </div>
            <div className="guide-picks" role="group" aria-label="Guide topics">
              {topics.map(t=><button key={t} type="button" aria-pressed={topic===t} onClick={()=>setTopic(t)}>{t}</button>)}
            </div>
            <p role="status">{visible.length} of {postList.length} guides
              {(query || topic!=='All guides') && <button type="button" onClick={()=>{setQuery('');setTopic('All guides')}}>Clear filters</button>}
            </p>
          </div>
          <div className="cat-grid guide-grid"  style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))' }}>
            {visible.map((post) => (
              <Link to={`/blog/${post.slug}/`} className="cat-card" key={post.slug}>
                <div className="cat-art">
                  <img src={getBlogImage(post.slug)} alt={getBlogAlt(post.slug)} width="800" height="450" style={{ width: '100%', height: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: '12px 12px 0 0' }} loading="lazy" />
                </div>
                <div className="cat-body">
                  <div style={{ fontSize: '0.8rem', color: '#64748B', marginBottom: 8 }}>{guideTopic(post.slug)} · {post.dateModified && post.dateModified!==post.date ? 'Updated ' + post.dateModified : post.date}</div>
                  <h2>{post.title}</h2>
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
          <h2>Need help choosing a cup?</h2>
          <p>Share the serving size, closure and order volume to compare samples for your menu.</p>
          <Link to="/contact/" className="btn btn-primary">Talk to an Expert</Link>
        </div>
      </section>
    </>
  )
}

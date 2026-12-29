import puppeteer from 'puppeteer-core'
import { preview } from 'vite'
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const base = 'http://127.0.0.1:4415'
const output = path.resolve(root, '../outputs/render-audit.json')
const executablePath = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium']
  .find(p => p && existsSync(p))
const results = []
let server, browser, fatal
try {
  if (!executablePath) throw new Error('Chrome not found; set CHROME_PATH')
  const xml = await readFile(path.join(root, 'dist/sitemap.xml'), 'utf8')
  const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => {
    const url = new URL(m[1].replaceAll('&amp;', '&'))
    if (url.origin !== 'https://claropack.com') throw new Error('Unexpected sitemap origin: ' + url.origin)
    return url.pathname + url.search
  })
  if (!routes.length || new Set(routes).size !== routes.length) throw new Error('Empty or duplicate sitemap routes')
  server = await preview({ root, preview: { host: '127.0.0.1', port: 4415, strictPort: true } })
  browser = await puppeteer.launch({ executablePath, headless: true })
  for (const width of [375, 1366]) {
    const page = await browser.newPage()
    await page.setViewport({ width, height: 840 })
    await page.setRequestInterception(true)
    let errors = []
    page.on('request', request => {
      const url = request.url()
      // Only local read-only resources may reach the preview server.
      if ((url.startsWith(base + '/') && ['GET', 'HEAD'].includes(request.method())) ||
          url.startsWith('data:') || url.startsWith('blob:')) {
        request.continue().catch(() => {})
      } else {
        request.abort().catch(() => {})
      }
    })
    page.on('pageerror', e => errors.push('pageerror: ' + e.message))
    page.on('console', m => {
      if (['error', 'warning'].includes(m.type()) && /react|hydrat|Minified|did not match|server.rendered/i.test(m.text()))
        errors.push('console: ' + m.text().slice(0, 1000))
    })
    for (const route of routes) {
      errors = []
      const issues = []
      let checks
      try {
        const response = await page.goto(base + route, { waitUntil: 'load', timeout: 30000 })
        if (!response || ![200, 304].includes(response.status())) issues.push('HTTP ' + (response?.status() ?? 'no response'))
        checks = await page.evaluate(async () => {
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
          const main = document.querySelector('main')
          const h1 = main?.querySelector('h1')
          const visible = el => {
            if (!el) return false
            const r = el.getBoundingClientRect()
            if (!r.width || !r.height || r.bottom <= 0 || r.top >= innerHeight) return false
            for (let node = el; node; node = node.parentElement) {
              const s = getComputedStyle(node)
              if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false
            }
            return true
          }
          const schema = [...document.querySelectorAll('script[type="application/ld+json"]')]
          let validJson = true
          try { schema.forEach(s => JSON.parse(s.textContent)) } catch { validJson = false }
          const article = main?.querySelector('article')
          const isBlogPost = /^\/blog\/[^/]+\/?$/.test(location.pathname)
          const quote = article && [...article.querySelectorAll('a[href]')].some(a => {
            try {
              const u = new URL(a.href)
              return u.origin === location.origin && /^\/contact\/?$/.test(u.pathname)
            } catch { return false }
          })
          const badImages = []
          // Decode lazy images too, without depending on scrolling.
          const images = [...(main?.querySelectorAll('img') || [])]
          await Promise.all(images.map(async img => {
            img.loading = 'eager'
            let timer
            try {
              await Promise.race([img.decode(), new Promise((_, reject) => {
                timer = setTimeout(() => reject(new Error('decode timeout')), 12000)
              })])
              if (!img.naturalWidth) throw new Error('zero width')
            } catch (e) { badImages.push((img.currentSrc || img.src || '(missing src)') + ' ' + e.message) }
            finally { clearTimeout(timer) }
          }))
          return {
            overflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - innerWidth,
            firstScreen: visible(h1), h1Count: document.querySelectorAll('h1').length,
            schemaCount: schema.length, validJson, isBlogPost,
            articleTextLength: article?.innerText.trim().length || 0, quote: !!quote,
            imageCount: images.length, badImages
          }
        })
        if (checks.overflow > 1) issues.push('horizontal overflow: ' + checks.overflow)
        if (!checks.firstScreen) issues.push('main H1 hidden or outside first screen')
        if (checks.h1Count !== 1) issues.push('H1 count: ' + checks.h1Count)
        if (checks.schemaCount !== 1 || !checks.validJson) issues.push('invalid JSON-LD count or content')
        if (checks.badImages.length) issues.push('undecodable body images')
        if (checks.isBlogPost && (!checks.articleTextLength || !checks.quote))
          issues.push('empty article or missing contact entry')
      } catch (e) { issues.push(e.message) }
      issues.push(...errors)
      results.push({ route, width, pass: !issues.length, issues, checks })
      console.log(width, route, issues.length ? 'FAIL ' + issues.join(' | ') : 'OK')
    }
    await page.close()
  }
} catch (e) { fatal = e.message; console.error(e) }
finally {
  await browser?.close()
  if (server) await new Promise(resolve => server.httpServer.close(resolve))
  const failed = results.filter(r => !r.pass).length
  await writeFile(output, JSON.stringify({ generatedAt: new Date().toISOString(), total: results.length, failed, fatal, results }, null, 2))
  console.log('Audit:', output, 'failed:', failed)
  if (fatal || failed) process.exitCode = 1
}

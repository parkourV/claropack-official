import { reviewRim, orderSize } from '../src/data/cartons.js'
import puppeteer from "puppeteer-core";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist");
import { existsSync } from 'node:fs'
const CHROME_PATH = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p=>p && existsSync(p))
const PORT = Number(process.env.PREVIEW_PORT || 4173);

const routes = [...(await fs.readFile(path.join(DIST_DIR,'sitemap.xml'),'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]).pathname.replace(/\/$/,'') || '/')
if(new Set(routes).size!==routes.length) throw new Error('Duplicate sitemap URL')
async function waitForPreview() {
  const deadline = Date.now() + 20000;

  while (Date.now() < deadline) {
    try {
      const response = await fetch(`http://127.0.0.1:${PORT}/`);
      if (response.ok) {
        // Give the server an extra second to settle
        await new Promise(r => setTimeout(r, 1000));
        return;
      }
    } catch {
      // The Vite preview process is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  throw new Error("Vite preview did not become ready within 20 seconds.");
}

async function stopPreview(preview) {
  if (!preview || preview.exitCode !== null || preview.killed) return;

  console.log("Stopping preview server...");
  preview.kill();
  // Ensure the process is truly dead
  try {
    process.kill(preview.pid, 0);
    preview.kill('SIGKILL');
  } catch (e) {}

  await new Promise((resolve) => {
    preview.once("exit", resolve);
    setTimeout(resolve, 2000);
  });
}

async function renderRoute(page, route, maxRetries = 2) {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      console.log(`Prerendering ${route} (Attempt ${i + 1})...`);
      await page.goto(`http://127.0.0.1:${PORT}${route}`, { 
        waitUntil: "domcontentloaded", 
        timeout: 45000 
      });
      
      await page.waitForFunction(route => document.querySelector('main h1') && document.querySelector('link[rel="canonical"]')?.href === 'https://claropack.com' + (route === '/' ? '/' : route + '/') && document.title.length > 8,{timeout:6000},route)
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
      // Preserve text-node boundaries through HTML serialization for React hydration.
      await page.evaluate(() => {
        // HTML serialization otherwise loses option selection on hydration.
        for (const select of document.querySelectorAll('#root select')) {
          const selected = select.selectedIndex
          for (const option of select.options) option.toggleAttribute('selected', option.index === selected)
        }
        for (const el of document.querySelectorAll('#root *')) {
          for (const node of [...el.childNodes]) {
            if (node.nodeType === 3 && node.previousSibling?.nodeType === 3)
              el.insertBefore(document.createComment(' '), node)
          }
        }
      })
      const html = await page.content();
      
      // Basic sanity check: content should be reasonably long and contain the brand name
      if (html.length > 2000 && html.includes("Claropack")) {
        return html;
      }
      
      console.warn(`⚠️  Render for ${route} seems too short or missing brand keyword. Retrying...`);
    } catch (err) {
      console.error(`❌  Failed to render ${route}:`, err.message);
      if (i === maxRetries) throw err;
    }
    // Exponential backoff
    await new Promise(r => setTimeout(r, 1000 * (i + 1)));
  }
}

async function run() {
  let preview;
  let browser;

  try {
    console.log("Starting preview server...");
    preview = spawn(
      process.execPath,
      [path.resolve(__dirname, "../node_modules/vite/bin/vite.js"), "preview", "--host", "127.0.0.1", "--port", PORT.toString(), "--strictPort"],
      { stdio: "inherit" }
    );
    await waitForPreview();

    browser = await puppeteer.launch({
      executablePath: CHROME_PATH,
      headless: true,
      args: ['--disable-background-networking']
    });
    const page = await browser.newPage();

    await page.setRequestInterception(true)
    page.on('request',req=>req.url().startsWith('http://127.0.0.1:'+PORT+'/') || req.url().startsWith('data:') ? req.continue() : req.respond({status:200, contentType:'image/gif',body:Buffer.from('R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=','base64')}))
    const specs = []
    const pages = []
    for (const route of routes) {
      const html = await renderRoute(page, route);
      const filePath = path.join(DIST_DIR, route === "/" ? "index.html" : `${route}/index.html`);
      if (['/products/pet-cold-cups','/products/injection-pp-cups'].includes(route)) {
        const models=await page.$$eval('.catalog-table tbody tr',rows=>rows.map(row=>
          [...row.cells].slice(0,6).map(cell=>cell.firstChild.textContent.trim())))
        for (const row of models) {
          const [model,rim,capacity,dimensions,weight,pack]=row
          const count=orderSize(pack.replace(/ pcs$/,''))
          if (!count || !model || !rim.endsWith(' mm')) throw new Error('Unexpected specification for '+model)
          specs.push([...row.slice(0,5),count,reviewRim(row) || (capacity.startsWith('Pending') ? 'Confirm capacity with factory' : 'Test closure fit with sample'),
            'https://claropack.com/contact/?from=products&model='+encodeURIComponent(model)])
        }
      }
      pages.push([filePath,html])
    }
    if (!specs.length || new Set(specs.map(r=>r[0])).size!==specs.length) throw new Error('Invalid cup export')
    const exportRows=[['Claropack model','Listed rim','Listed capacity','Catalog dimensions','Unit weight','Pieces per carton','Before ordering','Quote URL'],...specs]
    const csv=exportRows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n')
    await fs.writeFile(path.join(DIST_DIR,'claropack-cup-specs.csv'),'\uFEFF'+csv+'\r\n')
    // Only index local images visible in the static route. A series sheet is shared by multiple model cards.
    const imageUrls = []
    for (const [,markup] of pages) {
      const loc = markup.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
      const paths = new Set([...markup.matchAll(/<img [^>]*?src="(\/assets\/(?:sku|scenes|guides)\/[a-z0-9-]+\.webp)"/g)].map(m=>m[1]))
      if (!paths.size) continue
      if (!loc) throw new Error('Missing canonical for image sitemap')
      const entries = []
      for (const src of paths) {
        await fs.access(path.join(DIST_DIR,src))
        entries.push('<image:image><image:loc>https://claropack.com'+src+'</image:loc></image:image>')
      }
      imageUrls.push('<url><loc>'+loc+'</loc>'+entries.join('')+'</url>')
    }
    await fs.writeFile(path.join(DIST_DIR,'sitemap-images.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'+imageUrls.join('\n')+'\n</urlset>\n')
    const blog=pages.find(([file])=>file===path.join(DIST_DIR,'blog','index.html'))[1]
    const graph=JSON.parse(blog.match(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/)[1])['@graph']
    const list=graph.find(x=>x['@type']==='Blog').blogPost
    if(list.length!==routes.filter(route=>route.startsWith('/blog/')).length || list.some(p=>!routes.includes(new URL(p.url).pathname.slice(0,-1)))) throw Error('Blog, sitemap and article counts disagree')
    const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    const items=list.slice(0,30).map(post=>'<item><title>'+escape(post.headline)+'</title><link>'+post.url+'</link><guid>'+post.url+'</guid><description>'+escape(post.description)+'</description><pubDate>'+new Date(post.datePublished+'T00:00:00Z').toUTCString()+'</pubDate></item>')
    await fs.writeFile(path.join(DIST_DIR,'feed.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Claropack packaging guides</title><link>https://claropack.com/blog/</link><description>Buying guides for plastic cups, lids and food packaging</description><language>en-US</language>\n'+items.join('\n')+'\n</channel></rss>\n')
    // Keep the SPA shell unchanged until all routes have been rendered.
    for (const [filePath,html] of pages) {
      await fs.mkdir(path.dirname(filePath), { recursive: true });
      await fs.writeFile(filePath, html);
      console.log(`Saved to ${filePath}`);
    }
  } catch (err) {
    console.error("Prerender failed:", err);
    process.exitCode = 1;
  } finally {
    if (browser) await browser.close();
    await stopPreview(preview);
  }
}

run();

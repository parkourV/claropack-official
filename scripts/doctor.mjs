import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');

async function checkFile(filePath, route) {
    try {
        const content = await fs.readFile(filePath, 'utf-8');
        
        // 1. 检查是否为空或只有基本的 HTML 结构
        if (!content || content.length < 500) {
            throw new Error(`Content is too short (${content.length} chars). Possible prerender failure.`);
        }

        // 2. 检查关键标志：React 是否渲染出了内容
        // 如果页面只含有一个空的 #root 且没有包含品牌关键词，说明预渲染没生效
        if (content.includes('id="root"></div>') || !content.includes('<h1') || content.includes('\"@type\":\"Product\"')) {
            throw new Error(`Empty #root detected. Prerender did not capture React output.`);
        }

        // 3. Ensure each generated page exposes its canonical URL to crawlers.
        const canonical = `https://claropack.com${route === '/' ? '/' : `${route}/`}`;
        const canonicalMatches = content.match(/<link\s+rel="canonical"\s+href="[^"]+"\s*\/?\s*>/gi) || [];
        if (canonicalMatches.length !== 1 || !content.includes(`rel="canonical" href="${canonical}"`)) {
            throw new Error(`Canonical URL missing, duplicated or incorrect: ${canonical}`);
        }

        const title = content.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim() || '';
        const description = content.match(/<meta name="description" content="([^"]*)"/i)?.[1]?.trim() || '';
        if (title.length < 25 || title.length > 65) {
            console.warn(`⚠️ ${route}: title length is ${title.length}; target 25-65.`);
        }
        if (description.length < 70 || description.length > 165) {
            console.warn(`⚠️ ${route}: description length is ${description.length}; target 70-165.`);
        }

        const jsonLdBlocks = [...content.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
        if (!jsonLdBlocks.length) {
            console.warn(`⚠️ ${route}: JSON-LD is not present.`);
        }
        for (const block of jsonLdBlocks) {
            try {
                JSON.parse(block[1]);
            } catch {
                throw new Error('Invalid JSON-LD in rendered page.');
            }
        }

        // 4. Local source images prevent a third-party hotlink failure from breaking a page.
        if (content.includes('alicdn.com') || content.includes('/assets/images/prod-')) {
            throw new Error('Retired catalog image reference found. Use reviewed local assets instead.');
        }

        // A share image alone is insufficient. The same local asset must be visible in the guide.
        if (/^\/blog\/[^/]+/.test(route)) {
            const figure = content.match(/<figure class="guide-figure[^"]*">([\s\S]*?)<\/figure>/)?.[1] || '';
            const src = figure.match(/<img [^>]*src="(\/assets\/(?:guides|scenes)\/[a-z0-9-]+\.webp)"/)?.[1];
            if (!src || !figure.includes('<figcaption>') || !/alt="[^"]+"/.test(figure)) {
                throw new Error('Missing guide image, alternative text or caption.');
            }
            await fs.access(path.join(DIST_DIR, src));
            if (!content.includes('property="og:image" content="https://claropack.com' + src + '"')) {
                throw new Error('Share image and article figure disagree.');
            }
        }

        // 5. Check every rendered page retains the brand identity.
        if (!content.includes('Claropack')) {
            throw new Error(`Brand keyword "Claropack" missing.`);
        }

        // 6. Social sharing metadata must be present for rich link previews.
        if (!content.includes('property="og:image"')) {
            throw new Error('og:image missing. Social shares will render without a preview image.');
        }
        if (!content.includes('name="twitter:card"')) {
            throw new Error('twitter:card missing. X/Twitter shares will not render a large card.');
        }

        console.log(`✅ ${route} passed.`);
        return true;
    } catch (err) {
        console.error(`❌ ${route} failed: ${err.message}`);
        return false;
    }
}

async function run() {
    console.log("--- Starting Site Doctor Audit ---");

    const sitemap = await fs.readFile(path.join(DIST_DIR, 'sitemap.xml'), 'utf-8');
    const requiredSitemapUrls = [
        'https://claropack.com/food-packaging',
        'https://claropack.com/clear-plastic-cups-with-lids',
        'https://claropack.com/bubble-tea-cups',
        'https://claropack.com/custom-printed-cups',
        'https://claropack.com/blog/80mm-injection-pp-cup-size-chart',
        'https://claropack.com/blog/pet-vs-pp-cups',
        'https://claropack.com/blog/plastic-cup-oz-to-ml-chart',
        'https://claropack.com/blog/pet-vs-pla-cold-cups',
        'https://claropack.com/blog/pe-vs-pla-lined-paper-bowls',
        'https://claropack.com/blog/cup-lid-compatibility-guide',
        'https://claropack.com/blog/bubble-tea-cup-sizes-guide',
        'https://claropack.com/blog/how-to-import-plastic-cups-from-china',
        'https://claropack.com/blog/pet-cup-weight-cost-guide',
        'https://claropack.com/blog/cup-sealing-film-machine-guide',
        'https://claropack.com/blog/paper-vs-pla-cups-guide',
        'https://claropack.com/blog/cup-caliber-standardization-guide',
        'https://claropack.com/blog/square-injection-pp-cups-branding',
        'https://claropack.com/blog/pet-cup-capacity-carton-planning-guide',
        'https://claropack.com/blog/injection-pp-cup-model-weight-guide',
        'https://claropack.com/blog/cup-lid-weight-caliber-guide',
        'https://claropack.com/blog/paper-cup-wall-types-guide',
        'https://claropack.com/blog/u-shape-fat-cup-guide',
        'https://claropack.com/blog/strawless-sipper-lids-guide',
        'https://claropack.com/blog/injection-vs-thermoformed-cups',
        'https://claropack.com/blog/large-format-30-32oz-cups-guide',
        'https://claropack.com/blog/leak-proof-takeaway-cups-and-carriers',
        'https://claropack.com/blog/us-standard-98mm-pet-cups-guide',
        'https://claropack.com/blog/pet-cups-cold-chain-performance',
        'https://claropack.com/blog/hot-drink-cup-selection-guide',
        'https://claropack.com/blog/custom-printed-cups-guide',
        'https://claropack.com/blog/coffee-cup-sizes-guide',
        'https://claropack.com/blog/food-grade-cups-fda-guide',
        'https://claropack.com/blog/cup-accessories-sleeves-carriers-guide',
        'https://claropack.com/blog/clear-vs-frosted-pp-cups-guide',
        'https://claropack.com/blog/cup-moq-small-order-guide',
        'https://claropack.com/blog/smoothie-and-slush-cup-sizes-guide',
        'https://claropack.com/blog/sustainable-cup-sourcing-guide',
        'https://claropack.com/blog/cafe-cup-buying-guide',
        'https://claropack.com/blog/cup-custom-printing-methods-guide',
        'https://claropack.com/blog/pet-dessert-cups-sourcing-guide',
        'https://claropack.com/blog/u-shape-pet-vs-pp-cups-comparison',
        'https://claropack.com/blog/pet-cup-printing-design-guide',
        'https://claropack.com/blog/90mm-injection-lid-selection-guide',
        'https://claropack.com/blog/starbucks-vs-dunkin-iced-cup-sizes',
        'https://claropack.com/blog/custom-cup-printing-cost-guide',
        'https://claropack.com/blog/pet-cup-recycling-sustainability-guide',
        'https://claropack.com/blog/80mm-caliber-high-foot-injection-cups',
        'https://claropack.com/blog/78mm-pet-cups-5-5oz-8oz-selection-guide',
        'https://claropack.com/blog/93mm-pet-cups-9oz-12oz-selection-guide',
        'https://claropack.com/blog/pet-cup-size-comparison-78mm-93mm',
        'https://claropack.com/blog/95mm-pet-cups-16oz-22oz-selection-guide',
        'https://claropack.com/blog/95mm-pet-pp-menu-planning-guide',
        'https://claropack.com/blog/74mm-pet-dessert-cups-sourcing-guide',
        'https://claropack.com/blog/92mm-square-injection-pp-cups-selection-guide',
        'https://claropack.com/blog/107mm-pet-jumbo-cups-30oz-32oz-guide',
        'https://claropack.com/blog/95mm-round-injection-pp-cups-selection-guide',
        'https://claropack.com/blog/117mm-pet-cup-sizes-330ml-1000ml',
        'https://claropack.com/blog/90mm-flat-bottom-injection-pp-cup-size-chart',
        'https://claropack.com/blog/119mm-pp-cup-size-chart-700ml-1000ml',
        'https://claropack.com/blog/109mm-pp-fruit-bucket-torch-cup-size-chart',
        'https://claropack.com/blog/85mm-anti-scald-screw-lid-pp-cup-chart',
        'https://claropack.com/blog/108mm-1000ml-injection-pp-cup-guide',
        'https://claropack.com/blog/105mm-dessert-bucket-pp-cup-guide',
        'https://claropack.com/blog/82mm-square-pp-cup-size-chart',
        'https://claropack.com/blog/90mm-straight-pp-cup-size-chart',
        'https://claropack.com/blog/90mm-high-foot-pp-cup-size-chart',
        'https://claropack.com/blog/90mm-wide-foot-pp-cup-size-chart',
        'https://claropack.com/blog/92mm-pet-cup-size-chart-200ml-500ml',
        'https://claropack.com/blog/90mm-u-shape-pp-cup-size-chart',
        'https://claropack.com/blog/90mm-pet-cup-size-chart-260ml-600ml',
        'https://claropack.com/blog/90mm-u-shape-pet-cup-size-chart-300ml-700ml',
        'https://claropack.com/blog/90mm-high-foot-pp-carton-planning-guide',
        'https://claropack.com/blog/95mm-u-shape-pp-cup-size-chart'
    ];
    for (const url of requiredSitemapUrls) {
        if (!sitemap.includes(`<loc>${url}/</loc>`)) {
            throw new Error(`Sitemap is missing ${url}`);
        }
    }
    
    const checks = [
        { path: 'food-packaging/index.html', route: '/food-packaging' },
        { path: 'clear-plastic-cups-with-lids/index.html', route: '/clear-plastic-cups-with-lids' },
        { path: 'bubble-tea-cups/index.html', route: '/bubble-tea-cups' },
        { path: 'custom-printed-cups/index.html', route: '/custom-printed-cups' },
        { path: 'index.html', route: '/' },
        { path: 'products/index.html', route: '/products' },
        { path: 'products/pet-cold-cups/index.html', route: '/products/pet-cold-cups' },
        { path: 'products/injection-pp-cups/index.html', route: '/products/injection-pp-cups' },
        { path: 'products/lids-sealing-films/index.html', route: '/products/lids-sealing-films' },
        { path: 'products/paper-pla-cups/index.html', route: '/products/paper-pla-cups' },
        { path: 'about/index.html', route: '/about' },
        { path: 'contact/index.html', route: '/contact' },
        { path: 'blog/index.html', route: '/blog' },
        { path: 'blog/pet-vs-pp-cups/index.html', route: '/blog/pet-vs-pp-cups' },
        { path: 'blog/plastic-cup-oz-to-ml-chart/index.html', route: '/blog/plastic-cup-oz-to-ml-chart' },
        { path: 'blog/pet-vs-pla-cold-cups/index.html', route: '/blog/pet-vs-pla-cold-cups' },
        { path: 'blog/pe-vs-pla-lined-paper-bowls/index.html', route: '/blog/pe-vs-pla-lined-paper-bowls' },
        { path: 'blog/cup-lid-compatibility-guide/index.html', route: '/blog/cup-lid-compatibility-guide' },
        { path: 'blog/bubble-tea-cup-sizes-guide/index.html', route: '/blog/bubble-tea-cup-sizes-guide' },
        { path: 'blog/how-to-import-plastic-cups-from-china/index.html', route: '/blog/how-to-import-plastic-cups-from-china' },
        { path: 'blog/pet-cup-weight-cost-guide/index.html', route: '/blog/pet-cup-weight-cost-guide' },
        { path: 'blog/cup-sealing-film-machine-guide/index.html', route: '/blog/cup-sealing-film-machine-guide' },
        { path: 'blog/paper-vs-pla-cups-guide/index.html', route: '/blog/paper-vs-pla-cups-guide' },
        { path: 'blog/cup-caliber-standardization-guide/index.html', route: '/blog/cup-caliber-standardization-guide' },
        { path: 'blog/square-injection-pp-cups-branding/index.html', route: '/blog/square-injection-pp-cups-branding' },
        { path: 'blog/pet-cup-capacity-carton-planning-guide/index.html', route: '/blog/pet-cup-capacity-carton-planning-guide' },
        { path: 'blog/injection-pp-cup-model-weight-guide/index.html', route: '/blog/injection-pp-cup-model-weight-guide' },
        { path: 'blog/cup-lid-weight-caliber-guide/index.html', route: '/blog/cup-lid-weight-caliber-guide' },
        { path: 'blog/paper-cup-wall-types-guide/index.html', route: '/blog/paper-cup-wall-types-guide' },
        { path: 'blog/u-shape-fat-cup-guide/index.html', route: '/blog/u-shape-fat-cup-guide' },
        { path: 'blog/strawless-sipper-lids-guide/index.html', route: '/blog/strawless-sipper-lids-guide' },
        { path: 'blog/injection-vs-thermoformed-cups/index.html', route: '/blog/injection-vs-thermoformed-cups' },
        { path: 'blog/large-format-30-32oz-cups-guide/index.html', route: '/blog/large-format-30-32oz-cups-guide' },
        { path: 'blog/leak-proof-takeaway-cups-and-carriers/index.html', route: '/blog/leak-proof-takeaway-cups-and-carriers' },
        { path: 'blog/us-standard-98mm-pet-cups-guide/index.html', route: '/blog/us-standard-98mm-pet-cups-guide' },
        { path: 'blog/pet-cups-cold-chain-performance/index.html', route: '/blog/pet-cups-cold-chain-performance' },
        { path: 'blog/hot-drink-cup-selection-guide/index.html', route: '/blog/hot-drink-cup-selection-guide' },
        { path: 'blog/custom-printed-cups-guide/index.html', route: '/blog/custom-printed-cups-guide' },
        { path: 'blog/coffee-cup-sizes-guide/index.html', route: '/blog/coffee-cup-sizes-guide' },
        { path: 'blog/food-grade-cups-fda-guide/index.html', route: '/blog/food-grade-cups-fda-guide' },
        { path: 'blog/cup-accessories-sleeves-carriers-guide/index.html', route: '/blog/cup-accessories-sleeves-carriers-guide' },
        { path: 'blog/clear-vs-frosted-pp-cups-guide/index.html', route: '/blog/clear-vs-frosted-pp-cups-guide' },
        { path: 'blog/cup-moq-small-order-guide/index.html', route: '/blog/cup-moq-small-order-guide' },
        { path: 'blog/smoothie-and-slush-cup-sizes-guide/index.html', route: '/blog/smoothie-and-slush-cup-sizes-guide' },
        { path: 'blog/sustainable-cup-sourcing-guide/index.html', route: '/blog/sustainable-cup-sourcing-guide' },
        { path: 'blog/cafe-cup-buying-guide/index.html', route: '/blog/cafe-cup-buying-guide' },
        { path: 'blog/cup-custom-printing-methods-guide/index.html', route: '/blog/cup-custom-printing-methods-guide' },
        { path: 'blog/pet-dessert-cups-sourcing-guide/index.html', route: '/blog/pet-dessert-cups-sourcing-guide' },
        { path: 'blog/u-shape-pet-vs-pp-cups-comparison/index.html', route: '/blog/u-shape-pet-vs-pp-cups-comparison' },
        { path: 'blog/pet-cup-printing-design-guide/index.html', route: '/blog/pet-cup-printing-design-guide' },
        { path: 'blog/90mm-injection-lid-selection-guide/index.html', route: '/blog/90mm-injection-lid-selection-guide' },
        { path: 'blog/starbucks-vs-dunkin-iced-cup-sizes/index.html', route: '/blog/starbucks-vs-dunkin-iced-cup-sizes' },
        { path: 'blog/custom-cup-printing-cost-guide/index.html', route: '/blog/custom-cup-printing-cost-guide' },
        { path: 'blog/pet-cup-recycling-sustainability-guide/index.html', route: '/blog/pet-cup-recycling-sustainability-guide' },
        { path: 'blog/80mm-caliber-high-foot-injection-cups/index.html', route: '/blog/80mm-caliber-high-foot-injection-cups' },
        { path: 'blog/78mm-pet-cups-5-5oz-8oz-selection-guide/index.html', route: '/blog/78mm-pet-cups-5-5oz-8oz-selection-guide' },
        { path: 'blog/93mm-pet-cups-9oz-12oz-selection-guide/index.html', route: '/blog/93mm-pet-cups-9oz-12oz-selection-guide' },
        { path: 'blog/pet-cup-size-comparison-78mm-93mm/index.html', route: '/blog/pet-cup-size-comparison-78mm-93mm' },
        { path: 'blog/95mm-pet-cups-16oz-22oz-selection-guide/index.html', route: '/blog/95mm-pet-cups-16oz-22oz-selection-guide' },
        { path: 'blog/95mm-pet-pp-menu-planning-guide/index.html', route: '/blog/95mm-pet-pp-menu-planning-guide' },
        { path: 'blog/74mm-pet-dessert-cups-sourcing-guide/index.html', route: '/blog/74mm-pet-dessert-cups-sourcing-guide' },
        { path: 'blog/92mm-square-injection-pp-cups-selection-guide/index.html', route: '/blog/92mm-square-injection-pp-cups-selection-guide' },
        { path: 'blog/107mm-pet-jumbo-cups-30oz-32oz-guide/index.html', route: '/blog/107mm-pet-jumbo-cups-30oz-32oz-guide' },
        { path: 'blog/95mm-round-injection-pp-cups-selection-guide/index.html', route: '/blog/95mm-round-injection-pp-cups-selection-guide' },
        { path: 'blog/117mm-pet-cup-sizes-330ml-1000ml/index.html', route: '/blog/117mm-pet-cup-sizes-330ml-1000ml' },
        { path: 'blog/90mm-flat-bottom-injection-pp-cup-size-chart/index.html', route: '/blog/90mm-flat-bottom-injection-pp-cup-size-chart' },
        { path: 'blog/119mm-pp-cup-size-chart-700ml-1000ml/index.html', route: '/blog/119mm-pp-cup-size-chart-700ml-1000ml' },
        { path: 'blog/109mm-pp-fruit-bucket-torch-cup-size-chart/index.html', route: '/blog/109mm-pp-fruit-bucket-torch-cup-size-chart' },
        { path: 'blog/85mm-anti-scald-screw-lid-pp-cup-chart/index.html', route: '/blog/85mm-anti-scald-screw-lid-pp-cup-chart' },
        { path: 'blog/108mm-1000ml-injection-pp-cup-guide/index.html', route: '/blog/108mm-1000ml-injection-pp-cup-guide' },
        { path: 'blog/105mm-dessert-bucket-pp-cup-guide/index.html', route: '/blog/105mm-dessert-bucket-pp-cup-guide' },
        { path: 'blog/82mm-square-pp-cup-size-chart/index.html', route: '/blog/82mm-square-pp-cup-size-chart' },
        { path: 'blog/90mm-straight-pp-cup-size-chart/index.html', route: '/blog/90mm-straight-pp-cup-size-chart' },
        { path: 'blog/90mm-high-foot-pp-cup-size-chart/index.html', route: '/blog/90mm-high-foot-pp-cup-size-chart' },
        { path: 'blog/90mm-wide-foot-pp-cup-size-chart/index.html', route: '/blog/90mm-wide-foot-pp-cup-size-chart' },
        { path: 'blog/92mm-pet-cup-size-chart-200ml-500ml/index.html', route: '/blog/92mm-pet-cup-size-chart-200ml-500ml' },
        { path: 'blog/90mm-u-shape-pp-cup-size-chart/index.html', route: '/blog/90mm-u-shape-pp-cup-size-chart' },
        { path: 'blog/90mm-pet-cup-size-chart-260ml-600ml/index.html', route: '/blog/90mm-pet-cup-size-chart-260ml-600ml' },
        { path: 'blog/80mm-injection-pp-cup-size-chart/index.html', route: '/blog/80mm-injection-pp-cup-size-chart' },
        { path: 'blog/90mm-u-shape-pet-cup-size-chart-300ml-700ml/index.html', route: '/blog/90mm-u-shape-pet-cup-size-chart-300ml-700ml' },
        { path: 'blog/90mm-high-foot-pp-carton-planning-guide/index.html', route: '/blog/90mm-high-foot-pp-carton-planning-guide' },
        { path: 'blog/95mm-u-shape-pp-cup-size-chart/index.html', route: '/blog/95mm-u-shape-pp-cup-size-chart' }
    ];

    for (const [, href] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const route = new URL(href).pathname.replace(/\/$/, '') || '/'
        if (!checks.some(item=>item.route===route)) checks.push({path:route.slice(1)+'/index.html',route})
    }
    let allPassed = true;
    for (const check of checks) {
        const fullPath = path.join(DIST_DIR, check.path);
        const passed = await checkFile(fullPath, check.route);
        if (!passed) allPassed = false;
    }

    if (!allPassed) {
        console.error("--- Audit Failed! Fix prerender script before deploying. ---");
        process.exit(1);
    } else {
        console.log("--- Site Doctor Audit Passed! ---");
        process.exit(0);
    }
}

run();

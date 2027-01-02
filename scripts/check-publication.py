"""Read-only release verification. Run from repository root. Requires Python 3 and lxml."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request, urlopen
from urllib.parse import urlsplit, parse_qs, unquote
import xml.etree.ElementTree as ET
from lxml import html
import json, sys, time, re

site = 'https://claropack.com'
dist = Path('dist')
live = '--live' in sys.argv
out = Path('../outputs')
out.mkdir(exist_ok=True)
posts = {p.stem: json.loads(p.read_text('utf8')) for p in Path('src/data/daily').glob('*.json')}
newest = max(posts, key=lambda k: posts[k]['date'])
latest = '/blog/'+newest+'/'
asset = re.search(r'/assets/index-[\w-]+\.js', (dist/'index.html').read_text('utf8'))[0]
def read(path):
    assert path.startswith('/') and not path.startswith('//')
    if live:
        req = Request(site+path, headers={'User-Agent':'Claropack-Website-QA/1.0 (+https://claropack.com/)'})
        with urlopen(req, timeout=20) as response:
            assert response.status == 200 and response.geturl()==site+path, (path, response.geturl())
            assert 'noindex' not in response.headers.get('X-Robots-Tag','').lower(), path
            return response.read()
    return (dist/(path.lstrip('/')+('index.html' if path.endswith('/') else ''))).read_bytes()

def retry(action, attempts=3):
    for i in range(attempts):
        try: return action()
        except Exception:
            if not live or i+1==attempts: raise
            time.sleep(min(3+i*2,12))

def ready():
    assert asset.encode() in read(latest), 'Latest bundle not yet live'
    assert latest.encode() in read('/sitemap.xml') and latest.encode() in read('/feed.xml'), 'Missing new URL'
retry(ready, 10)
entries = ET.fromstring(read('/sitemap.xml')).findall('{*}url')
urls = [e.findtext('{*}loc') for e in entries]
modified = {e.findtext('{*}loc'): e.findtext('{*}lastmod') for e in entries}
assert len(urls)==len(set(urls)) and all(x.startswith(site+'/') for x in urls)
paths = [urlsplit(u).path for u in urls]
assert set(paths)=={'/'+p.relative_to(dist).as_posix()[:-10] for p in dist.rglob('index.html')}
def visit(path):
    def check():
        data=read(path).decode('utf8')
        page=html.fromstring(data)
        assert asset in data and len(page.xpath('//h1'))==1, path
        assert page.xpath('//link[@rel="canonical"]/@href')==[site+path],path
        assert 'noindex' not in ''.join(page.xpath('//meta[@name="robots"]/@content')).lower(),path
        blocks=page.xpath('//script[@type="application/ld+json"]/text()')
        assert len(blocks)==1 and json.loads(blocks[0]),path
        def check_snippets(node):
            if isinstance(node, list):
                for obj in node: check_snippets(obj)
            elif isinstance(node, dict):
                types = node.get('@type', [])
                if types == 'Article' and node.get('dateModified'):
                    assert (modified.get(site+path) or '') >= node['dateModified'][:10], (path,'Update sitemap lastmod for revised article')
                if 'Product' in (types if isinstance(types, list) else [types]):
                    assert any(node.get(k) for k in ('review','offers','aggregateRating')), (path,'Incomplete Product snippet')
                for obj in node.values(): check_snippets(obj)
        check_snippets(json.loads(blocks[0]))
        assert page.xpath('//link[@type="application/rss+xml"]/@href')==[site+'/feed.xml'], path
        return page
    return retry(check)
with ThreadPoolExecutor(3) as pool:
    docs=dict(zip(paths,pool.map(visit,paths)))
guides={k for k in docs if k.startswith('/blog/') and k!='/blog/'}
cards=docs['/blog/'].xpath('//a[@class="cat-card"]/@href')
assert cards and cards[0]==latest and set(cards)==guides and len(cards)==len(guides)
assert latest in docs['/'].xpath('//main//a/@href')
assert len(docs)==len(set(p.xpath('//title/text()')[0] for p in docs.values()))
assert len(docs)==len(set(p.xpath('//meta[@name="description"]/@content')[0] for p in docs.values()))
feed=ET.fromstring(read('/feed.xml'))
assert [e.text for e in feed.findall('channel/item/link')]==[site+x for x in cards[:30]]
chart='/blog/90mm-pet-cup-size-chart-260ml-600ml/'
for source in ('/products/pet-cold-cups/', '/blog/cup-lid-compatibility-guide/', '/blog/pet-vs-pp-cups/'):
    assert chart in docs[source].xpath('//main//a/@href'),source
boba=docs['/blog/bubble-tea-cup-sizes-guide/']
assert boba.xpath('//a[@href="#boba-size-chart"]') and boba.xpath('//*[@id="boba-size-chart"]//table')
robots=read('/robots.txt').decode('utf8')
assert all('Sitemap: '+site+'/'+p in robots for p in ('sitemap.xml','sitemap-images.xml'))
images=ET.fromstring(read('/sitemap-images.xml'))
allowed=set()
for group in images:
    route=group.find('{*}loc').text
    assert route in urls
    for image in group.findall('{*}image'):
        src=image.find('{*}loc').text
        assert src.startswith(site+'/assets/') and (dist/src[len(site)+1:]).is_file(),src
        allowed.add(src[len(site):])
modelset={v.text_content().strip() for p in ('pet-cold-cups','injection-pp-cups') for v in docs['/products/'+p+'/'].xpath('//div[@class="product-card"]//h3')}
print_models=set(docs['/custom-printed-cups/'].xpath('//select[@id="print-model"]/optgroup/option/@value'))
assert print_models and print_models <= modelset
linked=set()
for catalog in ('pet-cold-cups','injection-pp-cups'):
    for card in docs['/products/'+catalog+'/'].xpath('//div[@class="product-card"]'):
        name=card.xpath('.//h3')[0].text_content().strip()
        urls_for_print=card.xpath('.//a[starts-with(@href,"/custom-printed-cups/?")]/@href')
        assert len(urls_for_print)==int(name in print_models), name
        for link in urls_for_print:
            u=urlsplit(link)
            assert parse_qs(u.query).get('model')==[name] and u.fragment=='print-brief', link
            linked.add(name)
assert linked==print_models
for card in docs['/products/paper-pla-cups/'].xpath('//div[@class="product-card"]'):
    name=card.xpath('.//h3')[0].text_content().strip()
    url=card.xpath('.//a[starts-with(@href,"/contact/?")]/@href')[0]
    assert parse_qs(urlsplit(url).query).get('series')==[name], name
metrics=[]; represented=set()
for path,p in docs.items():
    local=0
    for a in p.xpath('//main//a/@href'):
        u=urlsplit(a)
        if u.scheme in ('tel','mailto') or (u.netloc and u.netloc!='claropack.com'): continue
        # Cloudflare rewrites mailto links on the edge and restores them in the browser.
        if live and u.path=='/cdn-cgi/l/email-protection' and u.fragment:
            assert p.xpath('//script[contains(@src,"cloudflare-static/email-decode")]') and re.fullmatch('[a-fA-F0-9]+',u.fragment),path
            continue
        target=u.path or path
        if target not in docs:
            assert (dist/target.lstrip('/')).is_file(),(path,a)
        elif u.fragment:
            assert docs[target].xpath('//*[@id=$id]',id=unquote(u.fragment)),(path,a)
        local+=1
        q=parse_qs(u.query)
        if target=='/contact/' and 'model' in q:
            assert q['model'][0] in modelset,(path,a)
            represented.add(q['model'][0])
    pics=p.xpath('//main//img')
    for im in pics:
        assert im.get('alt','').strip() and (dist/im.get('src','').lstrip('/')).is_file(),(path,im.get('src'))
    quotes=p.xpath('//main//a[starts-with(@href,"/contact/")]/@href')
    if path in guides:
        assert quotes and p.xpath('//article//figure//img'),path
        key=path.split('/')[2]
        for selector in ('//header','//footer'):
            destinations = p.xpath(selector+'//a[starts-with(@href,"/contact/")]/@href')
            assert destinations and all(parse_qs(urlsplit(h).query).get('from')==[key] for h in destinations), (path,'lost sales source')
        chats = p.xpath('//a[starts-with(@href,"https://wa.me/")]/@href')
        assert len(chats)>=3 and all(site+path in parse_qs(urlsplit(h).query).get('text',[''])[0] for h in chats), (path,'WhatsApp context')
        if key in posts:
            post=posts[key]
            assert post['title']==p.xpath('//h1')[0].text_content() and post['intro'] in p.text_content()
            assert post['purchase'][0] in p.xpath('//article//a/@href'),path
            assert all(model in modelset for model in post.get('samples',[]))
            assert set(post.get('samples',[]))<={parse_qs(urlsplit(h).query).get('model',[''])[0] for h in quotes}
            assert any(parse_qs(urlsplit(h).query).get('from')==[key] for h in quotes)
    metrics.append(dict(path=path,title=p.xpath('//title/text()')[0],links=local,images=len(pics),quote_links=len(quotes)))
assert represented==modelset
for slug in ('cup-lid-compatibility-guide','cup-lid-weight-caliber-guide','cup-caliber-standardization-guide','90mm-injection-lid-selection-guide'):
    trial = docs['/blog/'+slug+'/'].xpath('//*[@id="lid-trial"]//a/@href')
    assert len(trial)==2 and all(parse_qs(urlsplit(url).query).get('from')==[slug] for url in trial),slug
    assert sum('intent=sample' in url for url in trial)==1,slug
for img in docs[latest].xpath('//article//img/@src'):
    assert img in allowed and retry(lambda:read(img))==(dist/img.lstrip('/')).read_bytes(),img
assert retry(lambda:read(asset))==(dist/asset.lstrip('/')).read_bytes()
report=dict(environment='live' if live else 'local',checkedAt=time.strftime('%Y-%m-%d %H:%M:%S %z'),latest=site+latest,pages=len(docs),guides=len(guides),models=len(modelset),printModels=len(linked),images=len(allowed),links=sum(r['links'] for r in metrics),feed=len(feed.findall('channel/item')))
print(report)
(out/('publication-'+report['environment']+'.json')).write_text(json.dumps({**report,'details':metrics},ensure_ascii=False,indent=2),'utf8')

// Reviewed, locally hosted assets. Serving scenes never identify individual SKUs.
const scene = name => '/assets/scenes/' + name + '.webp'
export const fallbackImages = {
  pet: scene('pet-range'), pp: scene('pp-range'), lids: scene('lid-range'),
  paper: scene('paper-plain'), coffee: scene('iced-lattes-plain'), boba: scene('boba-drinks-plain'),
  dessert: scene('fruit-desserts'), bowls: scene('kraft-meal'), bags: scene('cup-bags'),
}
export const blogCovers = {
  printing: scene('print-study'), sustainability: scene('sustainability'), logistics: scene('logistics'),
}
const captions = {
  pet: 'Clear cold cups in different sizes',
  pp: 'Clear, frosted and square drink cups',
  lids: 'Flat and dome lids beside a clear cup',
  paper: 'Two white paper cups with takeaway lids',
  coffee: 'Two iced lattes in clear takeaway cups',
  boba: 'Bubble tea and fruit drinks in clear cups',
  dessert: 'Fruit and toppings in clear dessert cups',
  bowls: 'Kraft paper bowls with a salad and clear lids',
  bags: 'Takeaway drinks in clear carrier bags',
  printing: 'Clear cups with geometric color prints',
  sustainability: 'Clear cups beside a recycling bin',
  logistics: 'Bulk cartons and packed stacks of cups',
}
const imageAlts = new Map(Object.entries({...fallbackImages, ...blogCovers}).map(([key,url]) => [url, captions[key]]))
export const imageAltFor = url => imageAlts.get(url) || ''
export const getImage = (url, fallback) => imageAlts.has(url) ? url : fallback

export function getBlogImage(slug = '') {
  const img = fallbackImages
  if (/paper-bowl/.test(slug)) return img.bowls
  if (/carrier/.test(slug)) return img.bags
  if (/dessert|fruit-bucket/.test(slug)) return img.dessert
  if (/print|artwork/.test(slug)) return blogCovers.printing
  if (/sustainab|recycl|compost|vs-pla/.test(slug)) return blogCovers.sustainability
  if (/import|carton|shipping|freight/.test(slug)) return blogCovers.logistics
  if (/lid|sealing|closure|accessor/.test(slug)) return img.lids
  if (/paper|hot-drink/.test(slug)) return img.paper
  if (/boba|bubble-tea|milk-tea/.test(slug)) return img.boba
  if (/coffee|oz-to-ml/.test(slug)) return img.coffee
  if (/(^|-)pp(-|$)|injection|square|frosted/.test(slug)) return img.pp
  return img.pet
}
export const getBlogAlt = slug => imageAltFor(getBlogImage(slug))

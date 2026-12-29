import {dailyPosts} from './daily.js'
import { charts, sceneNotes } from './guideVisuals.js'
// Reviewed, locally hosted assets. Serving scenes never identify individual SKUs.
const scene = name => '/assets/scenes/' + name + '.webp'
export const fallbackImages = {
  citrus: scene('clear-citrus-drink-cup'), stack: scene('clear-cup-stack'), sip: scene('clear-sip-lid-iced-drink'),
  layers: scene('layered-dessert-cups'), dome: scene('fresh-fruit-dome-cups'),
  seal: scene('seal-trial'), carry: scene('carry-trial'), smoothie: scene('smoothie-trial'),
  pet: scene('pet-range'), pp: scene('pp-range'), lids: scene('lid-range'),
  paper: scene('paper-plain'), coffee: scene('iced-lattes-plain'), boba: scene('boba-drinks-plain'),
  dessert: scene('fruit-desserts'), bowls: scene('kraft-meal'), bags: scene('cup-bags'),
}
export const blogCovers = {
  printing: scene('print-study'), sustainability: scene('sustainability'), logistics: scene('logistics'),
}
const captions = {
  citrus: 'Clear takeaway cup filled with iced citrus tea',
  stack: 'Clear cups stacked beside an iced fruit drink',
  sip: 'Clear raised sip lid on a takeaway strawberry drink',
  layers: 'Layered berry and mango desserts served in clear cups',
  dome: 'Fresh fruit and layered desserts in clear cups with dome lids',
  seal: 'A milk tea cup with clear film sealed around the rim',
  carry: 'Two iced coffees with flat lids in a molded drink carrier',
  smoothie: 'Berry and mango smoothies with domed lids',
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
  if (charts[slug]) return '/assets/guides/' + slug + '.webp'
  const key = dailyPosts[slug]?.scene || sceneNotes[slug]?.[0]
  return fallbackImages[key] || blogCovers[key] || fallbackImages.pet
}

export const getBlogAlt = slug => charts[slug]
  ? charts[slug][0] + ' – ' + charts[slug][1].toLowerCase() + ' comparison'
  : imageAltFor(getBlogImage(slug))

export function guideTopic(slug) {
  if(dailyPosts[slug]) return dailyPosts[slug].topic
  if (/print|branding/.test(slug)) return 'Custom printing'
  if (/dessert|fruit-bucket|bowl/.test(slug)) return 'Food packaging'
  if (/lid|film|carrier|accessor|caliber-standard/.test(slug)) return 'Lids & delivery'
  if (/import|carton|moq|cost|cold-chain|cafe-cup/.test(slug)) return 'Purchasing'
  if (/sustainab|recycl|vs-|grade|frosted|paper|hot-drink/.test(slug)) return 'Materials'
  return 'Cup sizes'
}

export function inquiryCategory(slug) {
  if(dailyPosts[slug]) return dailyPosts[slug].category
  if (/cup-accessories|carriers|lid-selection|cup-lid|strawless|sealing-film/.test(slug)) return 'lids'
  if (/paper|hot-drink/.test(slug)) return 'paper'
  if (/pet-pp|pet-vs|vs-pp|pet-dessert|injection-vs|cup-sizes-guide|oz-to-ml/.test(slug)) return 'mixed'
  if (/pet|starbucks/.test(slug)) return 'pet'
  if (/pp|injection|u-shape/.test(slug)) return 'pp'
  return 'mixed'
}

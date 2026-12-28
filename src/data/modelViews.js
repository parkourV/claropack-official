// Windows on the original square specification sheets, in thousandths of the sheet.
// Do not infer a match from capacity alone. Differences between the sheets and
// the catalog stay unassigned until the factory confirms a specific drawing.
const views = new Map()
function band(sheet, top, bottom, edges, models) {
  models.forEach((model, i) => {
    if (!model) return
    const left = edges[i]
    views.set(model, {
      src: '/assets/sku/' + sheet + '.webp',
      left, top, w: edges[i + 1] - left, h: bottom - top
    })
  })
}
const pet90 = '90mm-pet-cold-cups'
band(pet90,25,464,[25,342,660,967],['90-260 PET','90-300 PET','90-380 PET'])
band(pet90,466,971,[25,342,660,967],['90-400 PET','90-500 PET','90-600 PET'])
band('90mm-u-pet-drink-cups',44,472,[26,342],['90-300 U PET'])
const pet93 = 'pet-portion-cups-rim-93mm'
band(pet93,100,460,[6,249,489,735,992],['92-200 PET','92-260 PET','92-340 PET','92-350 PET'])
band(pet93,462,951,[21,331,652,974],['92-400 PET','92-420 PET','92-500 PET'])
const pet95 = '95mm-pet-cold-cups'
band(pet95,38,456,[15,323,646,967],['95-260 PET','95-360 PET','95-400 PET'])
band(pet95,476,955,[15,323,646,967],['95-500 PET','95-600 PET','95-700 PET'])
const pet98 = '98mm-pet-drink-cup-profiles'
band(pet98,144,463,[0,199,399,598,797,996],['98-360 PET','98-380 PET',null,null,'98-500 A PET'])
band(pet98,472,833,[0,196,397,596,795,996],['98-500 B PET','98-530 PET','98-600 PET','98-630 PET','98-700 PET'])
const wide = '117mm-pet-dessert-cups-and-lids'
band(wide,27,288,[92,357,623,890],['117-330 PET','117-430 PET','117-480 PET'])
band(wide,289,631,[92,357,623,890],['117-550 PET','117-750 PET','117-1000 PET'])
band('105mm-pp-dessert-buckets',219,743,[18,343,660,972],['400 Dessert Bucket PP','500 Dessert Bucket PP','700 Dessert Bucket PP'])
const fruit = 'handled-pp-fruit-buckets'
band(fruit,51,488,[28,351,649,977],['109-380 Fruit Bucket PP','109-500 Fruit Bucket PP','109-750 Fruit Bucket PP'])
band(fruit,490,961,[20,338,646,980],['119-700 Fruit Bucket PP','119-1000 Fruit Bucket PP A','119-1000 Fruit Bucket PP B'])
const u = 'u-shape-pp-cups-clear-frosted'
band(u,0,338,[3,177,344,508,669,830],['90-260 U PP','90-380 U PP','90-400 U PP','90-500 U PP','90-700 U PP'])
// Neighboring height labels protrude above the wider capacity tags.
views.get('90-500 U PP').clipPath = 'polygon(0 0,95% 0,95% 78%,100% 78%,100% 100%,0 100%)'
views.get('90-700 U PP').clipPath = 'polygon(0 0,93% 0,93% 78%,100% 78%,100% 100%,3% 100%,3% 78%,0 78%)'
band(u,340,672,[41,232],['90-360 U PP'])
band(u,678,985,[289,499],['95-500 U PP'])
band('119mm-pp-cups-and-lids',8,590,[97,471],['119-1000 PP'])
band('80mm-injection-pp-cups',143,881,[318,646],['80-500 Injection PP'])
band('frosted-pp-straight-cups',145,878,[492,929],['90-700 Straight PP'])
band('90mm-clear-frosted-flat-base-pp',178,481,[8,134,255,373,492,611,730,853,985],
  [260,360,400,500,520,600,700].map(n=>'90-'+n+' Flat-Bottom PP'))
band('95mm-pp-flat-base-cups',242,775,[1,242,488,733],['95-500 Flat-Bottom PP','95-650 Flat-Bottom PP','95-750 Flat-Bottom PP'])

// Profile examples help a buyer describe a closure. No lid fit is inferred here.
band('90mm-clear-frosted-flat-base-pp',138,481,[853,985],['90-1000 Flat-Bottom PP'])
const lids = '90mm-drink-lid-styles'
band(lids,692,844,[95,306],['Flat lid'])
band(lids,523,692,[704,893],['Dome / half-round'])
band(lids,692,844,[504,692],['Sip / strawless lid'])

export const modelView = name => views.get(name)
export const anchorFor = name => 'model-' + name.toLowerCase().replace(/[^a-z0-9]+/g,'-')
export const catalogLink = name => '/products/' + (/\bPET\b/.test(name) ? 'pet-cold-cups' : 'injection-pp-cups') + '/#' + anchorFor(name)
export function seriesImages(rows) {
  return [...new Set(rows.map(([name])=>modelView(name)?.src).filter(Boolean))]
}

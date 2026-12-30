// Category page data — one primary search intent per URL.
// PET and injection PP rows below are transcribed from the latest catalogs supplied by the user.
// Fields not stated in those catalogs remain explicitly pending confirmation.
import { fallbackImages } from './verifiedImages.js'

const pending = 'Pending factory confirmation'

const petRows = [
  ['90-260 PET', '90 mm', '260 ml', '90 × 79 × 54 mm', '8 g', '1,000 pcs'],
  ['90-300 PET', '90 mm', '300 ml', '90 × 89 × 52 mm', '9.5 g', '1,000 pcs'],
  ['90-380 PET', '90 mm', '380 ml', '90 × 108 × 57 mm', '10 g', '1,000 pcs'],
  ['90-400 PET', '90 mm', '400 ml', '90 × 116 × 56 mm', '11 g', '1,000 pcs'],
  ['90-500 PET', '90 mm', '500 ml', '90 × 137 × 52 mm', '13.5 g', '1,000 pcs'],
  ['90-600 PET', '90 mm', '600 ml', '90 × 153 × 55 mm', '15 g', '1,000 pcs'],
  ['90-300 U PET', '90 mm', '300 ml', '90 × 83 × 62 mm', '9 g', '1,000 pcs'],
  ['90-360 U PET', '90 mm', '360 ml', '90 × 92 × 62 mm', '10 g', '1,000 pcs'],
  ['90-400 U PET', '90 mm', '400 ml', '90 × 98 × 62 mm', '11 g', '1,000 pcs'],
  ['90-500 U PET', '90 mm', '500 ml', '90 × 118 × 62 mm', '13.5 g', '1,000 pcs'],
  ['90-600 U PET', '90 mm', '600 ml', '90 × 140 × 60 mm', '14 g', '1,000 pcs'],
  ['90-700 U PET', '90 mm', '700 ml', '90 × 153 × 60 mm', '16.2 g', '1,000 pcs'],
  ['92-200 PET', '92 mm', '200 ml', '93 × 56 × 55 mm', '7 g', '1,000 pcs'],
  ['92-260 PET', '92 mm', '260 ml', '93 × 71 × 55 mm', '8 g', '1,000 pcs'],
  ['92-340 PET', '92 mm', '340 ml', '93 × 91 × 58 mm', '10 g', '1,000 pcs'],
  ['92-350 PET', '92 mm', '350 ml', '93 × 80 × 67 mm', '10 g', '1,000 pcs'],
  ['92-400 PET', '92 mm', '400 ml', '93 × 107 × 57 mm', '11 g', '1,000 pcs'],
  ['92-420 PET', '92 mm', '420 ml', '93 × 109 × 57 mm', '11.5 g', '1,000 pcs'],
  ['92-500 PET', '92 mm', '500 ml', '93 × 132 × 56 mm', '13.5 g', '1,000 pcs'],
  ['95-260 PET', '95 mm', '260 ml', '95 × 79 × 55 mm', '10 g', '1,000 pcs'],
  ['95-360 PET', '95 mm', '360 ml', '95 × 104 × 55 mm', '11 g', '1,000 pcs'],
  ['95-400 PET', '95 mm', '400 ml', '95 × 106 × 58 mm', '11.5 g', '1,000 pcs'],
  ['95-500 PET', '95 mm', '500 ml', '95 × 126 × 60 mm', '13.5 g', '1,000 pcs'],
  ['95-600 PET', '95 mm', '600 ml', '95 × 144 × 63 mm', '16 g', '1,000 pcs'],
  ['95-700 PET', '95 mm', '700 ml', '95 × 157 × 64 mm', '16.5 g', '1,000 pcs'],
  ['98-360 PET', '98 mm', '360 ml', '98 × 92 × 58 mm', '10 g', '1,000 pcs'],
  ['98-380 PET', '98 mm', '380 ml', '98 × 104 × 54 mm', '12 g', '1,000 pcs'],
  ['98-400 PET', '98 mm', '400 ml', '98 × 106 × 54 mm', '11.5 g', '1,000 pcs'],
  ['98-420 PET', '98 mm', '420 ml', '98 × 106 × 54 mm', '12 g', '1,000 pcs'],
  ['98-500 A PET', '98 mm', '500 ml', '98 × 126 × 62 mm', '13.5 g', '1,000 pcs'],
  ['98-500 B PET', '98 mm', '500 ml', '98 × 121 × 62 mm', '13.5 g', '1,000 pcs'],
  ['98-530 PET', '98 mm', '530 ml', '98 × 98 × 75 mm', '13.5 g', '1,000 pcs'],
  ['98-600 PET', '98 mm', '600 ml', '98 × 142 × 60 mm', '16 g', '1,000 pcs'],
  ['98-630 PET', '98 mm', '630 ml', '98 × 127 × 71 mm', '16.5 g', '1,000 pcs'],
  ['98-700 PET', '98 mm', '700 ml', '98 × 154 × 60 mm', '16.5 g', '1,000 pcs'],
  ['107-1000 PET A', '107 mm', '1,000 ml', '107 × 178 × 72 mm', '20.5 g', '600 pcs'],
  ['107-1000 PET B', '107 mm', '1,000 ml', '107 × 178 × 63 mm', '20.5 g', '600 pcs'],
  ['117-330 PET', '117 mm', '330 ml', '117 × 47 × 98 mm', '10.5 g', '500 pcs'],
  ['117-430 PET', '117 mm', '430 ml', '117 × 59 × 95 mm', '13.5 g', '500 pcs'],
  ['117-480 PET', '117 mm', '480 ml', '117 × 70 × 94 mm', '14.5 g', '500 pcs'],
  ['117-550 PET', '117 mm', '550 ml', '117 × 78 × 93 mm', '16 g', '500 pcs'],
  ['117-750 PET', '117 mm', '750 ml', '117 × 108 × 92 mm', '22.5 g', '500 pcs'],
  ['117-1000 PET', '117 mm', '1,000 ml', '117 × 148 × 82 mm', '24 g', '500 pcs'],
]

const ppRows = [
  ['80-360 Injection PP', '80 mm', '360 ml', '80 × 123 × 52 mm', '13 g', '500 pcs'],
  ['80-500 Injection PP', '80 mm', '500 ml', '80 × 161 × 57 mm', '20 g', '500 pcs'],
  ['90-260 Flat-Bottom PP', '90 mm', '260 ml', '90 × 74 × 57 mm', '8.5 g', '500 pcs'],
  ['90-360 Flat-Bottom PP', '90 mm', '360 ml', '90 × 99 × 57 mm', '10.5 g', '500 pcs'],
  ['90-400 Flat-Bottom PP', '90 mm', '400 ml', '90 × 114 × 55 mm', '13 g', '500 pcs'],
  ['90-500 Flat-Bottom PP', '90 mm', '500 ml', '90 × 135 × 57 mm', '15 g', '500 pcs'],
  ['90-520 Flat-Bottom PP', '90 mm', '520 ml', '90 × 144 × 57 mm', '17 g', '500 pcs'],
  ['90-600 Flat-Bottom PP', '90 mm', '600 ml', '90 × 155 × 57 mm', '17 g', '500 pcs'],
  ['90-700 Flat-Bottom PP', '90 mm', '700 ml', '90 × 178 × 57 mm', '22 g', '500 pcs'],
  ['90-1000 Flat-Bottom PP', '90 mm', '1,000 ml', '90 × 235 × 57 mm', '33 g', '250 pcs'],
  ['95-500 Flat-Bottom PP', '95 mm', '500 ml', '95 × 120 × 60 mm', '14.5 g', '500 pcs'],
  ['95-650 Flat-Bottom PP', '95 mm', '650 ml', '95 × 150 × 60 mm', '18 g', '500 pcs'],
  ['95-750 Flat-Bottom PP', '95 mm', '750 ml', '95 × 162 × 65 mm', '22 g', '500 pcs'],
  ['90-400 High-Foot PP', '90 mm', '400 ml', '90 × 122 × 53 mm', '13 g', '500 pcs'],
  ['90-500 High-Foot PP', '90 mm', '500 ml', '90 × 147 × 53 mm', '16.5 g', '500 pcs'],
  ['90-520 High-Foot PP', '90 mm', '520 ml', '90 × 156 × 52 mm', '17.2 g', '500 pcs'],
  ['90-600 High-Foot PP', '90 mm', '600 ml', '90 × 175 × 55 mm', '21 g', '500 pcs'],
  ['90-650 High-Foot PP', '90 mm', '650 ml', '90 × 183 × 56 mm', '24 g', '500 pcs'],
  ['90-700 High-Foot PP', '90 mm', '700 ml', '90 × 210 × 53 mm', '24.5 g', '500 pcs'],
  ['90-360 Wide-Foot PP', '90 mm', '360 ml', '90 × 97 × 56 mm', '12.8 g', '500 pcs'],
  ['90-500 Wide-Foot PP', '90 mm', '500 ml', '90 × 137 × 56 mm', '16 g', '500 pcs'],
  ['90-700 Wide-Foot PP', '90 mm', '700 ml', '90 × 183 × 55 mm', '24 g', '500 pcs'],
  ['119-1000 PP', '119 mm', '1,000 ml', '119 × 163 × 72 mm', '27 g', '500 pcs'],
  ['90-260 U PP', '90 mm', '260 ml', '90 × 62 × 60 mm', '8.5 g', '500 pcs'],
  ['90-360 U PP', '90 mm', '360 ml', '90 × 95 × 63 mm', '11 g', '500 pcs'],
  ['90-380 U PP', '90 mm', '380 ml', '90 × 95 × 65 mm', '13 g', '500 pcs'],
  ['90-400 U PP', '90 mm', '400 ml', '90 × 100 × 65 mm', '13 g', '500 pcs'],
  ['90-500 U PP', '90 mm', '500 ml', '90 × 125 × 65 mm', '15 g', '500 pcs'],
  ['90-700 U PP', '90 mm', '700 ml', '90 × 170 × 65 mm', '22 g', '500 pcs'],
  ['95-500 U PP', '95 mm', '500 ml', '95 × 112 × 70 mm', '15 g', '500 pcs'],
  ['95-700 U PP', '95 mm', pending, '95 × 155 × 70 mm', '22 g', '500 pcs'],
  ['90-500 Straight PP', '90 mm', '500 ml', '90 × 97 × 51.5 mm', '17 g', '300 pcs'],
  ['90-700 Straight PP', '90 mm', '700 ml', '90 × 152 × 68 mm', '24.5 g', '300 pcs'],
  ['108-1000 PP', '108 mm', '1,000 ml', '108 × 180 × 70 mm', '29 g', '500 pcs'],
  ['109-1000 Torch PP', '109 mm', '1,000 ml', '107 × 182 × 66 mm', '35 g', '300 pcs'],
  ['85-700 Anti-Scald PP', '85 mm', '700 ml', '85 × 175 × 57 mm', '41 g', '240 pcs'],
  ['85-500 Screw-Lid PP', '85 mm', '500 ml', '85 × 136 × 57 mm', '32 g', '300 pcs'],
  ['85-700 Screw-Lid PP', '85 mm', '700 ml', '85 × 175 × 57 mm', '38 g', '300 pcs'],
  ['82-520 Square PP', '82 mm', '520 ml', '82 × 145 × 50 mm', '17 g', '500 pcs'],
  ['82-700 Square PP', '82 mm', '700 ml', '82 × 175 × 50 mm', '23 g', '500 pcs'],
  ['92-500 Square PP', '92 mm', '500 ml', '92 × 85 × 76 mm', '26 g', '500 pcs'],
  ['92-650 Square PP', '92 mm', pending, '92 × 129 × 65 mm', '28 g', '500 pcs'],
  ['92-760 Square PP', '92 mm', '760 ml', '92 × 155 × 60 mm', '32.5 g', '500 pcs'],
  ['92-960 Square PP', '92 mm', '960 ml', '92 × 189 × 65 mm', '41.5 g', '500 pcs'],
  ['400 Dessert Bucket PP', '105 mm', '400 ml', '105 × 85 × 79 mm', '47.5 g', '400 pcs'],
  ['500 Dessert Bucket PP', '105 mm', '500 ml', '105 × 109 × 77 mm', '48.5 g', '400 pcs'],
  ['700 Dessert Bucket PP', '105 mm', '700 ml', '105 × 127 × 81 mm', '53.5 g', '400 pcs'],
  ['109-380 Fruit Bucket PP', '109 mm', '380 ml', '109 × 70 × 88 mm', '23 g', '240 pcs'],
  ['109-500 Fruit Bucket PP', '109 mm', '500 ml', '109 × 88 × 88 mm', '25 g', '240 pcs'],
  ['109-750 Fruit Bucket PP', '109 mm', '750 ml', '109 × 125 × 88 mm', '29 g', '240 pcs'],
  ['119-700 Fruit Bucket PP', '119 mm', '700 ml', '119 × 108 × 86 mm', '33 g', '300 pcs'],
  ['119-1000 Fruit Bucket PP A', '119 mm', '1,000 ml', '119 × 140 × 86 mm', '45 g', '300 pcs'],
  ['119-1000 Fruit Bucket PP B', '119 mm', '1,000 ml', '119 × 147 × 86 mm', '47 g', '300 pcs'],
]

const commonSpecHead = ['Model', 'Caliber', 'Capacity', 'Dimensions', 'Weight', 'Carton']

export const lidClosure = type => ({
  'Flat lid': 'Flat lid', 'Dome / half-round': 'Dome lid',
  'Sip / strawless lid': 'Strawless lid', 'Sealing film roll': 'Sealing film',
  'Panda lid': 'Panda lid', 'Phone-holder lid': 'Phone-holder lid', 'Single-hole lid': 'Single-hole lid',
}[type])

export const categories = {
  'pet-cold-cups': {
    name: 'PET Cold Cups',
    h1: 'Wholesale PET Cold Cups for Iced Coffee & Cold Drinks',
    title: 'Wholesale PET Iced Coffee Cups with Lids | Claropack',
    description: 'Compare clear PET iced coffee cups with lids by size and rim diameter. Shortlist 16, 20 and 24 oz options and request cup and lid samples.',
    img: fallbackImages.pet,
    intro: 'Clear PET cup models for cold beverages and desserts. The latest catalog lists 90, 92, 95, 98, 107 and 117mm series with model-level dimensions, weights and carton quantities.',
    whyTitle: 'Use the Complete Catalog Row for Sourcing',
    why: 'A rim diameter alone does not identify a cup. Compare the full model row — caliber, capacity, dimensions, weight and carton quantity — then request the final drawing and a matched lid sample. Printing, exact lid fit, production tolerance and destination-market documents are pending factory confirmation for the selected model.',
    features: ['90 / 92 / 95 / 98 / 107 / 117mm catalog series', '200ml to 1,000ml listed capacities', 'Model-level dimensions and gram weights', 'Carton quantities listed where shown in the catalog', 'Confirm exact lid and sealing-film fit by sample', 'Confirm printing, MOQ and food-contact documents per model', 'Use final drawings for production decisions'],
    specs: { head: commonSpecHead, rows: petRows },
    faqs: [
      { q:'Why does a 92 mm PET cup photo show 93 mm?', a:'The catalog uses 92 mm as the series name. The size sheets show 93 mm across the top for these models. Send the exact model and the lid drawing for a fit check before ordering.' },
      { q:'Which 98 mm PET cup is shorter at 500 mL?', a:'The 98-500 B PET is 121 mm tall. The 98-500 A PET is 126 mm tall. Both have a listed 62 mm base. Check the height of the fitted lid separately.' },
      { q: 'Which PET cups should I shortlist for iced coffee?', a: 'For 16, 20 and 24 US fl oz with 20 ml headspace, start at about 494, 612 and 730 ml respectively. Consider 95-500 PET, 95-700 PET and 117-750 PET. Test usable capacity with your ice and drink recipe, especially for the wide 117 mm rim.' },
      { q: 'Which PET calibers appear in the latest catalog?', a: 'The latest PET catalog shows 90, 92, 95, 98, 107 and 117mm series. The visible listed capacities range from 200ml to 1,000ml. Confirm the exact model, drawing and lid before ordering.' },
      { q: 'Are the catalog PET cups suitable for hot drinks?', a: 'The supplied PET catalog does not state a verified temperature rating. Treat the cups as cold-beverage products unless the factory provides a written temperature specification for the selected model.' },
      { q: 'Is the MOQ the same for every PET model?', a: 'No single MOQ is stated across all rows in the supplied PET catalog. Confirm MOQ, printing method and carton configuration for the exact model.' },
      { q: 'How should I select a PET lid?', a: 'Start with the exact cup model and nominal rim diameter, then confirm the lid profile, closure and sealing setup with a physical cup-and-lid sample.' },
    ],
    related: ['lids-sealing-films', 'injection-pp-cups'],
  },
  'injection-pp-cups': {
    name: 'Injection PP Cups',
    h1: 'Injection Molded PP Cups for Drinks & Desserts',
    title: 'Injection Molded PP Cups for Drinks & Desserts | Claropack',
    description: 'Browse the latest injection PP cup catalog by format, caliber, capacity, dimensions, weight and carton quantity. Confirm finish, lid and machine fit for each model.',
    img: fallbackImages.pp,
    intro: 'Injection PP models across flat-bottom, U-shape, high-foot, square, dessert-bucket and large-format styles. Exact finish, temperature use and fit require model confirmation.',
    whyTitle: 'How cup shape changes the fit',
    why: 'The latest PP catalog contains multiple shapes at similar calibers: flat-bottom, U-shape, high-foot, wide-foot, square and specialty formats. Use the complete row to compare capacity, dimensions, weight and carton quantity. Temperature use, lid fit, sealing-machine compatibility, printing and destination documents are pending factory confirmation unless stated in the final product documents.',
    features: ['80 / 82 / 85 / 90 / 92 / 95 / 105 / 108 / 109 / 119mm formats', '260ml to 1,000ml listed capacities', 'Round, U-shape, high-foot, square and specialty formats', 'Anti-scald, screw-lid, torch and bucket formats listed', 'Weights and carton quantities transcribed by model', 'Confirm material documents and temperature rating per model', 'Confirm lid, film and machine fit with samples'],
    specs: { head: commonSpecHead, rows: ppRows },
    faqs: [
      { q:'How do the 95 mm flat-bottom and U-shaped 500 mL PP cups differ?', a:'The flat-bottom cup is 120 mm tall with a 60 mm base. The U-shaped cup is 112 mm tall with a 70 mm base. Compare both against your cup holder and check lid fit with samples.' },
      { q:'Which handled PP fruit buckets share an 88 mm base?', a:'The 109-380, 109-500 and 109-750 Fruit Bucket PP models have an 88 mm base. Their listed heights are 70, 88 and 125 mm. Check additional clearance for the handle and lid.' },
      { q: 'What PP cup calibers are shown in the latest catalog?', a: 'The catalog shows 80, 82, 85, 90, 92, 95, 105, 108, 109 and 119mm formats. The exact shape and dimensions vary by model.' },
      { q: 'Are all PP cups suitable for hot drinks?', a: 'The supplied catalog does not provide one verified temperature rating for every PP row. Confirm hot-service suitability and food-contact documents for the exact model before production.' },
      { q: 'Which PP models are square cups?', a: 'The catalog includes 82mm square rows and 92mm square rows. Some image text requires factory confirmation, so request the final drawing for the selected model.' },
      { q: 'Can the same lid or film fit every 90mm PP cup?', a: 'No. Similar nominal calibers do not prove a shared fit. Confirm the exact rim profile, lid, film and sealing-machine tooling with a physical sample.' },
    ],
    related: ['pet-cold-cups', 'lids-sealing-films'],
  },
  'lids-sealing-films': {
    name: 'Lids & Sealing Films',
    h1: 'Plastic Cup Lids & Sealing Film Rolls',
    title: 'Dome Lids, Strawless Lids & Cup Sealing Film | Claropack',
    description: 'Compare flat lids, dome lids, strawless lids and cup sealing film. Request samples to check the cup rim, lid fit or sealing-machine setup.',
    img: fallbackImages.lids,
    intro: 'Lids and sealing films should be selected alongside the exact cup model. Use the fit information as a planning reference, not as a universal compatibility guarantee.',
    whyTitle: 'Nominal Caliber Is Only the Starting Point',
    why: 'The supplied catalogs show many cup shapes at similar nominal calibers. A reliable fit requires the actual rim profile, lid geometry, film material and machine tooling to be checked together. Exact lid weights, film specifications, printing, MOQ and compatibility are pending factory confirmation where not listed.',
    features: ['Review flat, dome, sipper and specialty lid styles', 'Match lid and film to the selected cup model', 'Check rim profile rather than caliber alone', 'Request physical cup-and-lid samples', 'Confirm PP/PET film material for the selected cup', 'Confirm artwork, MOQ and carton configuration per item'],
    specs: { head: ['Lid Type', 'Listed Fit', 'Material', 'Weight', 'Fit Status'], rows: [
      ['Flat lid', '90–98mm planning range', 'PET', '2.2g (catalog table)', pending],
      ['Dome / half-round', '90–98mm planning range', 'PET', '3.5g (catalog table)', pending],
      ['Sip / strawless lid', '90mm listing', 'PET', '3.2g (catalog table)', pending],
      ['Panda lid', '90mm listing', 'PET', '4.5g (catalog table)', pending],
      ['Single-hole lid', '119mm listing', 'PP injection', '6.6g (catalog table)', pending],
      ['Phone-holder lid', '119mm listing', 'PP injection', '9g (catalog table)', pending],
      ['Sealing film roll', 'Confirm by cup model', 'PP / PET', pending, pending],
    ] },
    faqs: [
      { q:'Should I choose a flat lid, dome lid or sip lid?', a:'For an iced drink below the rim, start with a flat lid. For fruit or cream above the rim, measure the topping height and request a dome sample. For strawless service, check the sip opening and vent. Confirm the cup and lid codes together.' },
      { q: 'When should I choose a dome or strawless lid?', a: 'A dome lid leaves room above the rim for toppings. A strawless lid offers a drinking opening. Check the available profile and test it on your exact cup.' },
      { q: 'How do I confirm which lid fits my cup?', a: 'Send the exact cup model or drawing, confirm the nominal rim, and test the cup and lid together. Final fit should not be inferred from the nominal diameter alone.' },
      { q: 'Are exact film specifications available in the latest cup catalogs?', a: 'The supplied cup catalogs do not provide a complete film specification sheet. Confirm film material, thickness, printing, sealing temperature and machine setup with the factory.' },
      { q: 'Can sealing film be custom printed?', a: 'Printing availability, MOQ and artwork requirements are pending factory confirmation for the selected film and cup combination.' },
    ],
    related: ['pet-cold-cups', 'injection-pp-cups'],
  },
  'paper-pla-cups': {
    name: 'Paper & PLA Cups',
    h1: 'Paper Cups & PLA Cold Cup Options',
    title: 'Paper Cups & PLA Cold Cups for Takeout | Claropack',
    description: 'Compare paper cups and clear PLA cold cups. Ask about lining, capacity, lids, printing and documents for your destination market.',
    img: fallbackImages.paper,
    intro: 'Tell us your serving temperature, cup size and preferred lid. We can review paper wall options and PLA cold cup requirements for your menu.',
    whyTitle: 'Choosing a Wall, Coating and Lid',
    why: 'Share your filling temperature, holding time and target market. Ask for a model drawing and check the lid on a filled sample. Confirm availability, minimum quantities and supporting documents before ordering.',
    features: ['Request current sizes for your market', 'Confirm wall construction and coating by model', 'Request food-contact and end-of-life documents', 'Confirm lid and closure compatibility with samples', 'Do not assume compostability from PLA material alone', 'Confirm printing, MOQ and carton configuration per item'],
    specs: { head: ['Series', 'Capacity', 'Wall / Material', 'Coating', 'Use'], rows: [
      ['Paper cup', pending, pending, pending, 'Confirm by model'],
      ['PLA cold cup', pending, 'PLA', pending, 'Cold use; documents on request'],
    ] },
    faqs: [
      { q: 'Are PLA cups compostable?', a: 'Compostability depends on the exact product, supporting test documentation and available local facilities. Request documents for the selected item and destination market.' },
      { q: 'What should I request for paper or PLA cups?', a: 'Ask for the exact material, coating, capacity, dimensions, carton quantity, food-contact documents, printing options and destination-market compliance documents.' },
    ],
    related: ['pet-cold-cups', 'lids-sealing-films'],
  },
}

export function printCandidate(row) {
  return !row[0].includes('Bucket') && /^\d/.test(row[2])
}

export function catalogInquiry(category, from, model) {
  let selection = { category }
  if (model) {
    if (category === 'lids') selection.closure = lidClosure(model)
    else if (category === 'paper') selection.series = model
    else selection = { model }
  }
  return '/contact/?' + new URLSearchParams({ ...selection, from })
}

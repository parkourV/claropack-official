const units = ['NIST conversion factors for US fluid ounces', 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8']
const conditions = ['FDA food types and conditions of use', 'https://www.fda.gov/food/packaging-food-contact-substances-fcs/food-types-conditions-use-food-contact-substances']
const collection = ['US EPA guidance on plastic recycling and composting', 'https://www.epa.gov/trash-free-waters/frequently-asked-questions-about-plastic-recycling-and-composting']
const byline = { author:'Claropack', date:'2026-12-28' }
export const mlPerOz = 29.57353
export const closureChoices = ['Flat lid','Dome lid','Strawless lid','Sealing film','Help me match a closure']
export const comparisonSets = {
  '24-oz-plastic-cups-with-lids-95mm-vs-117mm': {
    code:'mixed', models:['95-750 Flat-Bottom PP','117-750 PET'], label:'Compare both 750 mL cups',
    note:'Please match a lid to each rim for a 24 US fl oz drink and confirm the assembled heights.'
  },
  'bubble-tea-cup-sizes-guide': {
    code:'pet', models:['95-500 PET','95-700 PET'], label:'Compare 500 and 700 mL samples',
    note:'Check usable fill for 16 and 22 US fl oz drinks with ice and pearls. Confirm closure fit for each cup.'
  },
  'pet-vs-pp-cups': {
    code:'mixed', models:['95-500 PET','95-500 U PP'], label:'Compare PET and PP samples',
    note:'Compare two 500 mL cups with 95 mm rims. Check dispenser clearance, base width and closure fit for each.'
  }
}
const sizes = [8,10,12,14,16,18,20,22,24,30,32]
export const buyerGuides = {
  'plastic-cup-oz-to-ml-chart': {
    ...byline,
    title:'Plastic Cup Sizes in mL: 8 to 32 US fl oz Conversion Chart',
    description:'Convert US fluid ounces to mL, allow room for ice and a lid, and compare actual PET and PP cup models for your next wholesale order.',
    excerpt:'A 16 US fl oz drink is about 473 mL. Check how much room you need above the drink before choosing a 500 mL cup.',
    intro:'Multiply US fluid ounces by 29.57353 to get milliliters. A 20 fl oz drink takes up about 591 mL, leaving less than 9 mL in a cup listed at 600 mL. That small margin matters when you add ice or close the lid.',
    sources:[units],
    content:[
      {h2:'Drinking cup sizes chart for 8 to 32 US fl oz',body:'Use the finished serving volume, including anything that displaces liquid. These values use US fluid ounces, rounded to the nearest milliliter. Weight ounces and imperial fluid ounces use different conversions.',
       table:{head:['US fl oz','Approx. mL','US measuring cups (8 fl oz)'],rows:sizes.map(n=>[String(n),String(Math.round(n*mlPerOz)),String(n/8)])}},
      {h2:'Why a 24 oz serving can overflow a 700 mL cup',body:'A full 24 US fl oz serving is about 710 mL. That already exceeds a 700 mL listing before you allow room at the rim. For a recipe that occupies 710 mL and needs 25 mL of space, look for at least 735 mL on paper. The 95-750 Flat-Bottom PP is a 750 mL candidate to test.'},
      {h2:'Choosing a 500 mL cup for a 16 oz menu',body:'A 16 US fl oz serving occupies about 473.2 mL. With 20 mL of clear space, the total is about 493.2 mL. Round up to 494 mL for the initial screen. Two 95 mm options meet that initial screen. The 95-500 PET is 126 mm tall and the 95-500 U PP is 112 mm tall. Check dispenser clearance and try the closure on each cup.'},
      {h2:'Measure a real serving before a bulk order',body:'Make one drink with the usual ice scoop and toppings. Mark the level on a sample cup, empty it, then measure how much water reaches that mark. Repeat with the largest topping portion. Check whether the lid intrudes into the cup and whether the film area stays dry. Use the larger measured volume in your sample brief.'}
    ],
    faqs:[
      {q:'What size cup should I order for a 20 oz drink?',a:'A 20 US fl oz serving takes about 591.5 mL. For 20 mL of headspace, start at 612 mL. A 600 mL cup falls short of that target. Test the next size with your actual lid or film.'},
      {q:'Does a 12 oz cup size tell me which lid to order?',a:'No. The volume describes the serving. For a lid match, send the cup model, outside rim diameter and a photo of the rim profile. Ask for the cup and lid together to check the fit.'},
      {q:'How many ounces is a 500 mL cup?',a:'500 mL is about 16.91 US fl oz. Usable volume depends on the fill line and the space left for the closure.'},
      {q:'Is a 700 mL cup 22 oz or 24 oz?',a:'700 mL is about 23.67 US fl oz. A 22 fl oz serving uses about 651 mL. A full 24 fl oz serving needs about 710 mL.'},
      {q:'Does a 12 oz serving fit a 360 mL cup?',a:'12 US fl oz is about 355 mL. That leaves only about 5 mL on paper. Try the finished recipe with a lid before choosing the size.'}
    ]
  },
  'pet-vs-pla-cold-cups': {
    ...byline,
    title:'PET vs PLA Cold Cups: Which Should Your Café Order?',
    description:'Compare clear PET and PLA cold cups for iced drinks. Check sample fit, carton costs and local collection requirements before placing a bulk order.',
    excerpt:'Compare two clear cups under the same lid and recipe requirements. Find out what the café or venue can collect after use.',
    intro:'For takeaway iced drinks, start with a PET sample if your priority is matching an existing PET range. If a venue requires compostable serviceware, check what its collector accepts before requesting a documented PLA option. Neither appearance nor the resin name settles the decision.',
    sources:[collection,conditions],
    content:[
      {h2:'PET and PLA at the buying desk',body:'PET stands for polyethylene terephthalate. PLA stands for polylactic acid. Here the letters describe the body of a clear cold cup. A paper cup lined with PLA is a different product.',
       table:{head:['Buying question','PET cold cup','PLA cold cup'],rows:[
         ['What can I compare now?', 'Listed PET dimensions, weights and carton counts', 'Request a current model drawing and carton count'],
         ['Can I reuse my lid?', 'Check the rim profile against the lid code', 'Request a matched lid and trial the pair'],
         ['What goes in the bin?', 'Check if the local program accepts this cup format', 'Check finished-item certification and collector acceptance'],
         ['What should I price?', 'Cup, closure, print setup and delivery', 'The same items plus any separate collection costs']
       ]}},
      {h2:'A café counter and a closed venue have different needs',body:'A takeaway café may have little control over where a drink ends up. Ask the local program about cold cups specifically. At a stadium or event, the operator may control the bins and collection contract. Ask for the written list of accepted cups and lids before approving artwork.'},
      {h2:'How to compare two 16 oz cup quotes',body:'Send both suppliers the same finished serving volume, closure style, artwork, units per design and destination. Ask what volume reaches the intended fill line. For 10,000 drinks, the listed 95-500 PET packs 1,000 cups per carton, so the cups alone take 10 cartons. Ask for the PLA pack count and quote the lids separately.'},
      {h2:'Three checks before changing a cup line',body:'First, compare the proposed sample with the dispenser and carrier you already use. Second, fill it with the actual drink and check the lid after the normal delivery time. Finally, match any disposal claim to the exact cup, print and lid covered by the documentation. Keep the approved sample and model code for reorders.'}
    ],
    faqs:[
      {q:'Can PET and PLA go in the same recycling bin?',a:'Keep PLA out of the conventional plastics recycling stream unless your collector explicitly accepts it. Ask separately about the lid.'},
      {q:'Can I compost a PLA cup at home?',a:'An industrial composting claim does not establish home compostability. Check the product labeling and the processing route available to you.'},
      {q:'Which cup costs less per drink?',a:'Divide the delivered cost of cups, matching lids, setup and any required collection service by the number of usable sets. Compare equal order quantities and print designs.'}
    ]
  },
  'pe-vs-pla-lined-paper-bowls': {
    ...byline, dateModified:'2027-01-01',
    title:'PE vs PLA Lined Paper Bowls: A Takeout Buyer’s Guide',
    description:'Compare PE and PLA lined paper bowls for soup and salads. Use a sample checklist to specify the lining, lid, fill temperature and delivery time.',
    excerpt:'Compare paper bowls with the same portion, lid and delivery time. Use the sample checklist for soup, salads and takeaway meals.',
    intro:'PE is polyethylene and PLA is polylactic acid. Both can form a barrier on paperboard. For soup, ask about filling temperature, holding time and seam performance. For chilled salads, test the dressing and lid. If composting is required, verify the complete bowl and the local collection route.',
    sources:[conditions,collection],
    content:[
      {h2:'What changes when you switch the lining?',body:'Keep the board weight, bowl shape and lid specification constant in both requests. If any of those change, record the difference before comparing price or leakage.',
       table:{head:['Check','PE lining','PLA lining'],rows:[
         ['Construction','Confirm PE layer weight and which sides are coated','Confirm PLA grade, coating weight and coated sides'],
         ['Use with food','Ask for documented time, temperature and food types','Request the same evidence for the specific PLA construction'],
         ['Collection','Ask whether lined bowls enter the local paper stream','Verify finished-bowl certification and acceptance by the processor'],
         ['Quote','Separate the lid, artwork and delivery costs','Use the same breakdown and confirm minimums per print']
       ]}},
      {h2:'Example sample plan for a soup delivery',body:'Suppose a restaurant delivers a 500 mL portion in 35 minutes. Give the supplier the measured fill temperature and describe the recipe, including oil. Request the documented conditions of use first. Ask for a bowl that leaves room under the lid, then compare both approved samples with the same portion and delivery time.'},
      {h2:'What to record during the trial',body:'Label each sample with its bowl and lid code. Use your normal handling process and compare the same checks at packing and delivery. A useful record distinguishes a lid leak from a base seam leak.',
       table:{head:['Checkpoint','Record','If a problem appears'],rows:[
         ['At packing','Fill level, lid engagement and stacking','Check usable volume and lid code'],
         ['At handoff','Rim moisture, base seam and sidewall firmness','Note the first wet area and time'],
         ['After opening','Dressing marks, distortion or lid release','Send the sample code, photos and trial notes']
       ]}},
      {h2:'Should I order a separate dressing cup for a paper salad bowl?',body:'Pack two identical salads. Put the dressing in a sealed portion cup for one and mix it into the other. After your usual delivery time, check the base, seam and lid on both. If you put the portion cup inside the bowl, check that the lid closes without pressing it into the salad.'},
      {h2:'How do I compare lid costs when buying by the case?',body:'For 2,000 salads, compare the cost of 2,000 complete sets. If a quote lists 500 bowls per case and 1,000 lids per case, that example needs four cases of bowls and two of lids. Ask whether lids are included before adding their cost. Count a separate dressing cup and its lid as two more parts.'},
      {h2:'What to send for a comparable paper bowl quote',body:'Include the food, portion in mL, fill temperature, expected time in the bowl, lid preference, monthly units, number of print designs and destination. If a particular waste program applies, include its accepted product list. Ask for availability, carton dimensions and a sample for each proposed construction.'}
    ],
    faqs:[
      {q:'Can a PLA lined bowl hold hot soup?',a:'The lining name alone cannot answer this. Check the documented filling and holding conditions for the finished bowl and lid before running a trial.'},
      {q:'Is a PE lined paper bowl recyclable?',a:'Acceptance varies by collection and processing system. Ask about the specific coated bowl and any restrictions on food residue.'},
      {q:'Can I use the same lid when I change bowl suppliers?',a:'Confirm the rim drawing and test each proposed bowl and lid together. Equal volume does not guarantee equal rim geometry.'}
    ]
  }
}

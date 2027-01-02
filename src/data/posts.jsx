import { categories } from './categories.jsx'
const ppSelection = categories['injection-pp-cups'].specs.rows.filter(row=>['92 mm','95 mm'].includes(row[1]))
const ppSpecs = ppSelection.map(([model,rim,capacity,dimensions,weight])=>{
  const [,height,base] = dimensions.split(' × ')
  return [model,rim,capacity,height+' mm',base,weight]
})
const squareSpecs = ppSpecs.filter(row=>row[1]==='92 mm')
const processSpecs = [
  ...categories['pet-cold-cups'].specs.rows.filter(row=>['95-500 PET','95-700 PET'].includes(row[0])),
  ...ppSelection
].map(([model,rim,capacity,,weight])=>[model.includes('PET')?'Thermoformed PET':'Injection PP',model,rim,capacity,weight])
import { dailyPosts } from './daily.js'
import { buyerGuides } from './buyerGuides.js'

export const posts = {
  ...dailyPosts,
  ...buyerGuides,
  'pet-vs-pp-cups': {
    dateModified: '2026-12-30',
    title: 'PET Cup vs Regular Cup: PET vs PP Comparison Guide',
    description: 'PET is a type of plastic. Compare two 500 mL PET and PP cups with a 95 mm rim by height, base width and cartons per order before switching cups.',
    date: '2026-07-29',
    author: 'Claropack Experts',
    excerpt: 'A PET cup is a plastic cup made from polyethylene terephthalate. A “regular” plastic cup could be PET, polypropylene (PP) or another material. Check the resin on your carton before ordering a replacement.',
    quickFacts: [
      { label: 'Listed capacity', value: '500 ml each' },
      { label: 'Nominal rim', value: '95 mm each' },
      { label: 'PET range', value: '90–117 mm' },
      { label: 'PP range', value: '80–119 mm' }
    ],
    content: [
      {
        type: 'text',
        h2: 'How can I tell whether my current cup is PET or PP?',
        body: 'Start with the item code on the sleeve or carton. Ask the supplier for the material on the drawing for that code. PET means polyethylene terephthalate and PP means polypropylene. A photo of a clear cup alone cannot tell you which resin was used.'
      },
      {
        type: 'comparison',
        h2: 'PET vs PP: Key Differences at a Glance',
        body: 'Switching from the 95-500 PET to the 95-500 U PP saves 14 mm in height but adds 10 mm across the base. If your carrier has a 65 mm opening, the 70 mm PP base is already wider than that opening. Test the taper of the 60 mm PET base before approving the carrier. These dimensions belong to these two models and can vary within each material.',
        table: {
          head: ['Catalog specification', '95-500 PET', '95-500 U PP'],
          rows: [
            ['Height', '126 mm', '112 mm'],
            ['Base diameter', '60 mm', '70 mm'],
            ['Listed weight', '13.5 g', '15 g'],
            ['Carton quantity', '1,000 pcs', '500 pcs'],
            ['Cartons for 10,000 cups', '10', '20'],
            ['Closure check', 'Trial with PET sample', 'Trial with PP sample']
          ]
        }
      },
      {
        type: 'text',
        h2: 'When to Choose PET Cold Cups',
        body: 'For iced coffee, fruit tea or a layered drink, start with the 95-500 PET if you want the contents to show clearly. Test the appearance with condensation and your printed artwork. Ask for the exact lid code or film specification for that rim.'
      },
      {
        type: 'text',
        h2: 'When to Choose Injection PP Cups',
        body: 'Try the 95-500 U PP when a shorter cup or rounded base suits your menu. Check the printable area around the curve. Ask for the approved use conditions in writing and trial the cup with the intended film and machine.'
      }
    ],
    faqs: [
      { q: 'Does the PP order need twice the warehouse space?', a: 'For 10,000 cups, the two examples ship in 20 PP cartons or 10 PET cartons. Ask for the outside dimensions of each carton before comparing storage space or freight.' },
      { q: 'What is a PET cup?', a: 'A PET cup is a clear cup for cold beverages made from polyethylene terephthalate. Confirm the exact model specification and intended use before ordering.' },
      { q: 'Is a PET cup the same as a regular plastic cup?', a: 'A regular cup may itself be PET. Look for the resin name on the packaging or ask for the technical sheet before comparing alternatives.' },
      { q: 'Can I use the same lids for PET and PP cups?', a: 'Only if the caliber and rim profile match. Nominal diameter alone does not prove compatibility; confirm the selected cup and lid or sealing setup with a sample.' },
      { q: 'Is PET more environmentally friendly than PP?', a: 'PET and PP have different recycling streams. Local recycling access and the exact product specification should be checked for the destination market.' }
    ]
  },
  'cup-lid-compatibility-guide': {
    title: 'Plastic Cup Sizes Chart: 90mm, 95mm & 98mm Lid Compatibility',
    description: 'Measure your cup rim, compare 90, 95 and 98 mm lids and request a trial using your cup diameter or a 500 mL PET or PP model.',
    date: '2026-07-30',
    dateModified: '2026-12-29',
    author: 'Claropack Technical Team',
    excerpt: 'Measure across the outside edges of the cup rim through the center. Use that diameter in millimeters to shortlist a lid. A 500 mL cup can have a 90, 95 or 98 mm rim, so ordering by volume alone can leave you with the wrong lid.',
    quickFacts: [
      { label: 'Rim sizes', value: '90, 95 and 98 mm are size references' },
      { label: 'Lid styles', value: 'Flat, dome and sipper options vary by model' },
      { label: 'Fit check', value: 'Confirm rim profile and test physical samples' },
      { label: 'Sealing film', value: 'Confirm cup material, film and machine settings' }
    ],
    content: [
      { type: 'text', h2: 'Plastic Cup Sizes: Start With the Rim Diameter',
        body: 'Caliber is the nominal outer rim diameter. It is separate from cup capacity. Two cups marked with the same caliber can have different rim profiles and tolerances, so diameter alone cannot establish lid fit.' },
      { type: 'comparison', h2: 'Cup Caliber and Lid Selection Chart',
        body: 'Use these size references to start a sample request. A lid must be checked against the exact cup model and material before purchase.',
        table: { head: ['Nominal rim', 'Selection starting point', 'What to verify'],
          rows: [
            ['90 mm', 'Check model-specific flat or dome options', 'Rim profile and retention'],
            ['95 mm', 'Compare PET and PP models separately', 'Exact lid fit and material pairing'],
            ['98 mm', 'Request the corresponding lid drawing or sample', 'Rim dimensions and fit'],
            ['Other sizes', 'Confirm the exact catalog model', 'Closure availability and fit']
          ] } },
      { type: 'text', h2: 'Flat, Dome or Sipper Lid?',
        body: 'A flat lid can suit drinks without tall toppings. A dome provides extra headroom, while a sipper may allow drinking without a straw. Check opening design, local requirements and the fit of the chosen lid with the actual cup.' },
      { type: 'text', h2: 'How to Check a Sealing Film and Machine',
        body: 'Specify the cup model and material, film specification and sealing machine make and model. Ask the supplier to confirm the pairing and recommended settings, then run a sample trial for seal integrity and opening performance. Do not assume PET and PP share a film or that every sealer accepts the same cup.' },
      { type: 'text', h2: 'What to Send for a Lid Sample',
        body: 'Share the cup model or drawing, nominal rim diameter, material, preferred lid style and order quantity. If using film, include your machine details and intended drink conditions. Request written confirmation of fit and any temperature limits for the selected combination.' }
    ],
    faqs: [
      { q: 'Will any 95mm lid fit a 95mm cup?', a: 'No. The nominal diameter is a starting point. Check the rim profile and test the selected cup and lid together.' },
      { q: 'Can a 95mm lid fit a 98mm cup?', a: 'Do not assume compatibility. Request the matching lid for the exact cup model and verify it with a sample.' },
      { q: 'Can PET and PP cups use the same sealing film?', a: 'Film compatibility depends on the cup material, rim and film specification. Confirm the pairing and machine settings with the supplier and test it.' },
      { q: 'What details help a supplier quote lids?', a: 'Provide the cup model or drawing, material, rim diameter, lid style, quantity and intended use. Include machine details if you need sealing film.' }
    ]
  },
  'bubble-tea-cup-sizes-guide': {
    title: 'Bubble Tea Cup Sizes in mL and oz: 16 oz vs 22 oz Milk Tea',
    description: '16 oz vs 22 oz milk tea is about 473 vs 651 mL. See a 12–32 oz size chart, check room for ice and pearls, and calculate 500 and 700 mL cup cases.',
    date: '2026-07-31',
    dateModified: '2027-01-02',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'A 16 US fl oz milk tea holds about 473 mL. A 22 US fl oz serving holds about 651 mL, or 37.5% more. Shops use different names for regular and large, so check the volume on the menu.',
    quickFacts: [
      { label: '16 US fl oz', value: 'About 473 ml' },
      { label: '22 US fl oz', value: 'About 651 ml' },
      { label: 'Catalog options', value: '500 ml and 700 ml are listed sizes' },
      { label: 'Fit check', value: 'Verify rim, lid or film and machine together' }
    ],
    content: [
      { type: 'text', h2: '16 oz vs 22 oz milk tea cups',
        body: 'Moving from 16 to 22 oz adds 6 US fl oz, about 177 mL. If a shop sells 100 large drinks instead of regulars, that is about 17.7 L of extra finished drink volume. The extra tea needed depends on how much ice and how many pearls go into each size.' },
      { type: 'text', h2: 'How Bubble Tea Cup Sizes Are Measured',
        body: 'Menu names such as small, regular and large vary by shop. US fluid ounces measure volume, and one US fl oz is about 29.57 ml. A catalog capacity is a separate specification. Check usable fill with your recipe, including ice, pearls and headspace.' },
      { type: 'comparison', h2: 'Boba cup size chart in US fl oz and mL',
        body: 'Conversions are approximate. Listed 500 ml and 700 ml cups are possible sourcing options, not exact conversions of 16 oz and 22 oz.',
        table: { head: ['Menu reference', 'US fluid ounces', 'Approx. volume', 'Selection note'],
          rows: [
            ['Small', '12 fl oz', '355 ml', 'Check the listed cup and fill line'],
            ['Regular', '16 fl oz', '473 ml', 'Compare with a 500 ml catalog option'],
            ['Intermediate', '20 fl oz', '591 ml', 'Test with your usual ice scoop'],
            ['Large', '22 fl oz', '651 ml', 'Compare with a 700 ml catalog option'],
            ['Extra large', '24 fl oz', '710 ml', 'A 700 ml cup is too small even before headspace'],
            ['Jumbo', '32 fl oz', '946 ml', 'Confirm the specific catalog capacity']
          ] } },
      { type: 'text', h2: 'Will a 500 mL or 700 mL cup fit the recipe?', recipeCheck:true,
        body: 'If 16 oz is the total finished volume, a nominal 500 mL cup leaves about 27 mL on paper. For a 22 oz drink in a 700 mL cup, the difference is about 49 mL. If your menu ounces count only the liquid, pearls and ice still need space. Make one drink in each sample, fit the lid or film and mark the highest fill line that keeps the rim dry.' },
      { type: 'text', h2: 'How many cups should a milk tea shop order for two sizes?',
        body: 'Suppose a shop serves 160 regular and 70 large drinks per day for 20 days. That works out to 3,200 regular and 1,400 large cups before waste or existing inventory. With 1,000 cups per carton for each 95 mm PET model, four regular cases and two large cases cover the run. Combining both quantities first would suggest five cases and leave one size short.' },
      { type: 'comparison', h2: 'Will both milk tea sizes fit under the same dispenser?',
        body: 'The 700 mL example is 31 mm taller. With 150 mm of vertical clearance, the 157 mm cup will exceed the gap by 7 mm. The 126 mm cup leaves 24 mm before allowing for handling. Measure the gap above the drip tray and test how the operator removes a full drink.',
        table:{head:['Sample for a fill test','Listed size','Height','Base diameter'],rows:[
          ['95-500 PET','500 mL','126 mm','60 mm'],
          ['95-700 PET','700 mL','157 mm','64 mm']
        ]}},
      { type: 'text', h2: 'How to Choose Between PET and U-Shape PP',
        body: 'For iced drinks where clarity matters, shortlist a PET cold cup. For a rounded U-shape format, consider the listed injection PP options. Confirm the intended beverage temperature in writing for the exact model. The 95 mm label alone does not establish lid, film or machine compatibility.' },
      { type: 'text', h2: 'Plan the Menu and Request Samples',
        body: 'Test your recipe with the intended amount of ice, toppings and liquid. Ask for the exact model drawing, usable fill guidance and a matching closure sample. If you seal cups, provide the machine model and film requirements so the supplier can confirm the setup before a trial.' }
    ],
    faqs: [
      { q: 'Is a 16 oz bubble tea cup exactly 500 ml?', a: 'No. 16 US fl oz is about 473 ml. A 500 ml catalog cup is a separate listed size. Confirm usable fill with your recipe.' },
      { q: 'Is 22 oz the same as 700 ml?', a: '22 US fl oz is about 651 ml. A 700 ml catalog cup may be an option after checking the desired fill and headspace.' },
      { q: 'What sizes do Gong Cha and CoCo use?', a: 'Menu names and serving sizes can vary by market and product. Check the current local menu for the specific drink; the chart here provides US volume conversions.' },
      { q: 'Can I seal a 95mm U-shape cup on any machine?', a: 'No. Confirm the exact cup, material, film and machine model with the supplier and test the setup.' },
      { q: 'Can PET and PP cups share a lid?', a: 'A shared nominal diameter does not guarantee fit. Confirm each rim profile and test the selected lid with each cup model.' }
    ]
  },
  'how-to-import-plastic-cups-from-china': {
    dateModified: "2026-12-28",
    title: 'How to Import Plastic Cups from China: MOQ & Logistics',
    description: 'A step-by-step guide for beverage brands on importing disposable cups from China. Learn about MOQ, custom logo printing, shipping costs, and quality inspection.',
    date: '2026-08-09',
    author: 'Claropack Logistics',
    excerpt: 'Importing packaging can be complex. We simplify the process by explaining factory-direct MOQ, container loading, and how to verify food-grade quality certificates.',
    quickFacts: [
      { label: 'Custom-print MOQ', value: 'Confirm per model and artwork' },
      { label: 'Scope to confirm', value: 'Material, caliber, capacity and lid style' },
      { label: 'Sample stage', value: 'Verify fit and finish before bulk production' },
      { label: 'Shipping planning', value: 'Use carton dimensions and destination to quote freight' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why Source Directly from the Factory?',
        body: 'For brands planning recurring cup purchases, direct sourcing can make it easier to standardize material, caliber, printing and carton requirements. The right approach starts with a clear specification and a realistic minimum order requirement (MOQ).'
      },
      {
        type: 'comparison',
        h2: 'Claropack Sourcing Milestone Chart',
        body: 'From inquiry to delivery, here is what to expect when working with us.',
        table: {
          head: ['Stage', 'Action', 'Timeline', 'Goal'],
          rows: [
            ['Inquiry', 'Share size, quantity and artwork', 'Quote stage', 'Align the product specification'],
            ['Sampling', 'Review samples where needed', 'Before bulk order', 'Verify physical fit and finish'],
            ['Production', 'Confirm artwork and order details', 'Quoted per order', 'Avoid changes after production starts'],
            ['Packing', 'Confirm carton and loading requirements', 'Quoted per order', 'Plan handling and freight'],
            ['Shipping', 'Choose a suitable delivery term', 'Destination-dependent', 'Match freight to your warehouse plan']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Understanding MOQ for Custom Printing',
        body: 'For custom logo printing, request the minimum quantity for each selected model and artwork. Confirm print method, colors and setup costs in the quotation.'
      }
    ],
    faqs: [
      { q: 'What product information should I prepare before asking for a quote?', a: 'Share the material, cup caliber, capacity, order quantity, lid requirement, logo artwork and destination market. This lets the team confirm a suitable specification.' },
      { q: 'How should I plan shipping?', a: 'Confirm the destination, preferred delivery term and carton quantity with your freight partner or supplier. Freight timing and cost depend on the destination and shipment plan.' }
    ]
  },
  'pet-cup-weight-cost-guide': {
    title: "PET Cup Weight and Cost Planning Guide",
    description: "Compare listed PET cup weights and carton counts to calculate material weight and build a like-for-like purchasing cost estimate.",
    date: "2026-08-09",
    author: "Claropack R&D",
    excerpt: "Use the listed unit weight to estimate the cups alone. Request a quote and packed shipping weight to calculate the full purchase cost.",
    quickFacts: [
      {"label": "500 ml example", "value": "13.5 g"},
      {"label": "700 ml example", "value": "16.5 g"},
      {"label": "Weight calculation", "value": "Pieces × unit grams"},
      {"label": "Freight basis", "value": "Confirm packed weight"}
    ],
    content: [
      {"type": "text", "h2": "Read the unit weight", "body": "The listed weight describes one cup. Multiply by the number of pieces and divide grams by 1,000 to estimate kilograms of cups. Packaging, lids and shipping materials require separate weights."},
      {"type": "comparison", "h2": "Weight examples for 1,000 cups", "body": "These examples use the listed 95 mm PET models. Capacity changes alongside weight, so compare against the recipe requirement.", "table": {"head": ["Model", "Unit weight", "Weight of 1,000"], "rows": [["95-500 PET", "13.5 g", "13.5 kg"], ["95-600 PET", "16 g", "16 kg"], ["95-700 PET", "16.5 g", "16.5 kg"]]}},
      {"type": "text", "h2": "Build a landed cost estimate", "body": "Request unit price at the same quantity, closure price, freight and applicable destination charges. Divide the total quoted costs by the number of usable sets. Confirm whether the quote includes packing and what delivery terms apply."},
      {"type": "text", "h2": "Check handling before ordering", "body": "Weight alone does not establish how a filled cup will handle. Trial the intended recipe, lid and carrier with samples. Ask for carton gross weight and dimensions before estimating freight."}
    ],
    faqs: [
      {"q": "Can cup weight determine the price?", "a": "Unit weight can inform a material comparison. Obtain current quotes for the selected model, quantity, closure and delivery terms."}
    ],
    dateModified: "2026-12-28"
  },

  'cup-sealing-film-machine-guide': {
    title: 'Cup Sealing Film for 95 mm Cups | PET vs PP Machine Fit',
    description: 'Does your cup fit a sealing machine? Compare two 95 mm PET and PP cups, check the insert and roll width, and identify the seal layer before buying film.',
    date: "2026-08-18",
    dateModified: "2027-01-01",
    author: "Claropack Technical Team",
    excerpt: 'A 95 mm cup can fit the machine insert and still fail to seal. Check the holder against the cup drawing, then verify that the film’s seal layer bonds to the rim material. Test PET and PP cups separately.',
    quickFacts: [
      {"label": "Cup input", "value": "Exact model and material"},
      {"label": "Machine input", "value": "Make, model and tooling"},
      {"label": "Film specification", "value": "Roll width, seal layer and print repeat"}
    ],
    content: [
      {"type": "text", "h2": "What should I send for a cup and sealing film trial?", "body": "Send the cup code, rim drawing, sealer make and model, a photo of the cup holder and the current roll label. Include the roll width and, for printed film, the repeat length. Ask for a trial with the exact cup and film before approving the print run."},
      {"type": "comparison", "h2": "What to verify in a trial", "body": "Use the supplier guidance and machine instructions when planning the trial. Record the results for future orders.", "table": {"head": ["Item", "Example input", "Check"], "rows": [["Cup", "95-500 U PP", "Confirm rim drawing"], ["Alternative cup", "95-500 PET", "Confirm material and film separately"], ["Film", "Proposed roll specification", "Confirm width, repeat and material"], ["Machine", "Make and model", "Confirm tooling and settings"]]}},
      {"type":"text","h2":"Does a 95 mm cup need 95 mm wide sealing film?","body":"You cannot determine roll width from the cup diameter. Measure the cup across its outer rim and the film from one side edge to the other. For a printed roll, measure the distance between matching registration marks along the feed direction. Record all three values separately and compare them with the machine and film specifications."},
      {"type":"text","h2":"Can I switch from PP to PET on the same sealing machine?","body":"Compare the drawings before switching. The 95-500 U PP is 112 mm high with a 70 mm base. The 95-500 PET is 126 mm high with a 60 mm base. Both are listed at 500 mL with a 95 mm rim. Check the 14 mm height difference and the narrower base against the holder and supports. Ask the film supplier to identify a suitable seal layer for each cup."},
      {"type": "text", "h2": "Run a representative service check", "body": "After the supplier confirms the setup, follow the machine instructions for a sample run. Inspect the seal around the full rim and check opening behavior with the intended drink. Record the settings and any failures so the supplier can review the results."},
      {"type": "text", "h2": "Confirm the order details", "body": "Ask about roll dimensions, artwork requirements, minimum quantity and carton configuration. Film thickness and printing availability require confirmation for the selected film. Keep an approved sample and specification with the purchase record."}
    ],
    faqs: [
      {"q": "Can PET and PP use the same film?", "a": "Only use a shared roll if the film supplier confirms both materials and both cup samples pass the sealing trial. A 95 mm rim alone cannot establish compatibility."},
      {"q":"Can I seal custom printed boba cups?","a":"Ask for a production sample with your artwork and confirm where the print ends relative to the sealing surface. Have the supplier test the finished cup with the intended roll and machine insert before approving the order."},
      {"q": "What settings should I use?", "a": "Request recommended settings for the exact film, cup and machine combination."}
    ]
  },

  'paper-vs-pla-cups-guide': {
    title: 'Paper vs PLA Cups: Cost & Compliance Guide',
    description: 'Compare paper and PLA cups by wall type, coating, disposal route and compliance questions. Use this guide to plan a lower-plastic beverage packaging range.',
    date: '2026-08-18',
    author: 'Claropack Sourcing Advisor',
    dateModified:'2026-12-28',
    excerpt:'Compare a lined paper cup with a clear PLA cold cup, then check print area, lid fit and the collection route for each option.',
    quickFacts:[
      {label:'Paper cup',value:'Check board, lining and wall construction'},
      {label:'Clear PLA cup',value:'Cold drink applications'},
      {label:'Closure',value:'Test each lid separately'}
    ],
    content:[
      {h2:'Which part of the cup is PLA?',body:'A beverage buyer asking for a PLA cup may mean a paper cup with a PLA barrier or a clear cup made from PLA. Specify the body and liner separately so the quotes describe the same product.'},
      {h2:'Compare the cup you would put on the counter',table:{head:['Application','First sample to request','Checks'],rows:[
        ['Takeaway coffee','Paper cup rated for your drink','Lining, grip, seam and lid retention'],
        ['Iced tea with visible layers','Clear PLA cold cup','Fill line, condensation and lid fit'],
        ['Branded cold drink','Printed paper or clear cup','Color against the drink, printable area and setup charge']
      ]}},
      {h2:'How to compare the price of a serving',body:'Price the lid, sleeve if required, cup, shipping and artwork setup together. Divide by the number of complete servings. A quote for 10,000 cups with only 8,000 lids covers 8,000 lidded drinks until you buy the balance.'},
      {h2:'Verify collection and use',body:'Ask for documentation for the final cup, liner, ink and lid. Check the accepted products with the local collection program before you promise a disposal route. Confirm the intended temperature and holding time with the supplier.'}
    ],
    faqs:[
      {q:'Are all PLA cups suitable for home composting?',a:'No. Check the product-specific evidence and the type of collection and processing available.'},
      {q:'Can I order the same lid for both materials?',a:'Request the rim drawings and lid codes. Try each pairing with a filled sample before ordering.'}
    ]
  },
  'cup-caliber-standardization-guide': {
    title: 'Can One Lid Fit Different Cup Sizes? 90, 95 and 98 mm',
    description: 'Compare four 500 mL PET cups with three different rims. See which two models to test first for a shared lid and how to check each pair.',
    date: "2026-08-18",
    author: "Claropack Sourcing Advisor",
    excerpt: 'Two 500 mL cups can need different lids. In this comparison the rims measure 90, 95 and 98 mm. Start with 98-500 A PET and 98-500 B PET if you want to test one lid across two heights.',
    quickFacts: [
      {"label": "Catalog examples", "value": "90, 95 and 98 mm PET"},
      {"label": "Decision unit", "value": "Cup and closure pair"},
      {"label": "Verification", "value": "Physical samples"}
    ],
    content: [
      {"type": "text", "h2": "Map your menu first", "body": "List the drink recipes, actual fill volumes and headspace needs at each store. Then record the available dispenser, carrier and sealer dimensions. A common rim size can reduce the number of candidate closures, provided each selected model passes its own fit check."},
      {"type": "comparison", "h2": "Which 500 mL cups share a rim diameter?", "body": "The two 98 mm cups measure 126 and 121 mm tall. Try the same lid on each cup with your usual fill. Check rim grip after carrying and watch for drips at the edge. Keep the approved cup and lid codes together in your reorder notes.", "table": {"head": ["Model", "Rim", "Capacity"], "rows": [["90-500 PET", "90 mm", "500 ml"], ["95-500 PET", "95 mm", "500 ml"], ["98-500 A PET", "98 mm", "500 ml"], ["98-500 B PET", "98 mm", "500 ml"]]}},
      {"type": "text", "h2": "Record the differences", "body": "The two 98 mm examples list heights of 126 mm and 121 mm respectively. Even within a single nominal size, the complete model matters. Keep drawings, sample results and approved closure codes together in your purchasing records."},
      {"type": "text", "h2": "Roll out a verified pairing", "body": "Run a small service trial with staff at a representative location. Check lid engagement or seal quality using the proposed setup and document the settings supplied for that combination. Confirm carton quantities, artwork and reorder details before expanding the selection."}
    ],
    faqs: [
      {"q": "Does one caliber mean one lid?", "a": "The rim profile and closure design must also match. Verify each combination."},
      {"q": "Should capacity determine caliber?", "a": "Choose capacity from the recipe and headspace needs, then assess the available rim formats."}
    ],
    dateModified: "2026-12-30"
  },

  'square-injection-pp-cups-branding': {
    title: 'Square Injection PP Cups: 92mm Branding Guide',
    description: 'See how 92mm square injection PP cups differ from round formats. Compare catalog specifications, finishes and branding questions before ordering.',
    date: '2026-08-18',
    dateModified: '2026-12-28',
    author: 'Claropack Experts',
    excerpt: 'When every boba shop uses round cups, a square cup stops the scroll. We look at the 92mm square injection PP series and how its shape and finishes create brand differentiation.',
    quickFacts: [
      { label: 'Caliber', value: '92 mm square' },
      { label: 'Listed sizes', value: '500, 760 and 960 mL plus a model awaiting confirmation' },
      { label: 'Finishes', value: 'Clear or frosted' },
      { label: 'Material', value: 'Injection-molded PP' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why Shape Is a Branding Decision',
        body: 'In a crowded bubble tea market, most cups look the same: round, tapered and clear. A square cup breaks that pattern instantly. The injection-molded square format reads as premium and intentional, giving photo-driven brands a distinctive silhouette on shelves, in delivery bags and across social media.'
      },
      {
        type: 'comparison',
        h2: 'Square Injection PP Cup Specifications',
        body: 'Our 92mm square injection PP series is available in these configurations.',
        table: {
          head: ['Model', 'Caliber', 'Capacity', 'Height', 'Base', 'Weight'],
          rows: [
            ...squareSpecs
          ]
        }
      },
      {
        type: 'text',
        h2: 'The Premium In-Hand Feel',
        body: 'Because these cups are injection-molded, they have a thick, rigid wall that feels closer to reusable drinkware than to thin disposable cups. That heft, combined with clear or frosted finishes, supports a higher price point and reinforces a premium brand story for signature drinks.'
      },
      {
        type: 'text',
        h2: 'Planning for Square Cups Operationally',
        body: 'Square cups deliver standout branding, but plan the operational side early. Square formats use square-fit sealing rather than a standard round seal head, so confirm your sealing setup, and pair the cups with matching square-fit lids or sealing. Contact us to confirm the lid and sealing options for the square series.'
      }
    ],
    faqs: [
      { q: 'What capacities does the square cup come in?', a: 'For the 92 mm series, the catalog lists 500, 760 and 960 mL. Ask the factory to confirm the capacity of 92-650 Square PP.' },
      { q: 'Do square cups work with standard sealing machines?', a: 'Square cups use square-fit sealing rather than a standard round seal head. Confirm your machine supports square-fit sealing before ordering.' },
      { q: 'Can I get a custom square cup shape or logo?', a: 'Yes. We support custom injection molds for exclusive shapes and embossed logos. Contact us with your design to discuss mold requirements.' }
    ]
  },
  'pet-cup-capacity-carton-planning-guide': {
    title: "PET Cup Capacity and Carton Planning Guide",
    description: "Plan PET cup orders using listed capacities, carton quantities and model dimensions, with worked examples for 500 ml and 1,000 ml cups.",
    date: "2026-08-25",
    author: "Claropack Sourcing Advisor",
    excerpt: "Capacity planning starts with the recipe. Carton planning then uses the pack count for the exact model selected.",
    quickFacts: [
      {"label": "95-500 PET", "value": "1,000 pcs/carton"},
      {"label": "107-1000 PET", "value": "600 pcs/carton"},
      {"label": "Order basis", "value": "Whole cartons"},
      {"label": "Freight", "value": "Confirm carton dimensions"}
    ],
    content: [
      {"type": "text", "h2": "Measure the serving", "body": "Record liquid, ice and topping quantities for each menu item. Fill a sample to the intended service line and check closure headspace. The catalog capacity is a useful reference for selecting samples."},
      {"type": "comparison", "h2": "Carton calculations", "body": "For these examples, divide the required pieces by the listed carton count and round up to whole cartons.", "table": {"head": ["Model", "Capacity", "Pieces per carton", "Cartons for 3,000"], "rows": [["95-500 PET", "500 ml", "1,000", "3"], ["107-1000 PET A", "1,000 ml", "600", "5"], ["117-1000 PET", "1,000 ml", "500", "6"]]}},
      {"type": "text", "h2": "Account for mixed demand", "body": "If a forecast calls for 2,400 pieces of 95-500 PET, three cartons provide 3,000 pieces. Record the 600-piece balance and decide whether it can cover the next ordering period. Calculate each model separately."},
      {"type": "text", "h2": "Confirm the shipping details", "body": "Request outer carton dimensions and gross weight for every model. Ask for matching lid pack counts and lead times. Use the confirmed carton measurements to plan warehouse space and freight."}
    ],
    faqs: [
      {"q": "Does every 1,000 ml cup have the same carton count?", "a": "No. The listed 107-1000 PET A packs 600 pieces and the 117-1000 PET packs 500."}
    ],
    dateModified: "2026-12-28"
  },

  'injection-pp-cup-model-weight-guide': {
    title: 'Injection PP Cup Model and Weight Guide: 500ml to 960ml Selection',
    description: 'Compare verified injection PP cup models by caliber, capacity, height, base and weight. A practical guide for choosing round, U-shape and square formats.',
    date: '2026-08-25',
    dateModified: '2026-12-28',
    author: 'Claropack Technical Team',
    excerpt: 'Injection PP cups vary by format as well as capacity. Compare the listed 95mm round and U-shape models with the 92mm square series before choosing a cup for hot or cold service.',
    quickFacts: [
      { label: 'Listed Calibers', value: '92 mm square and 95 mm round/U-shape' },
      { label: 'Listed Capacities', value: '500 ml to 960 ml' },
      { label: 'Listed weight in this selection', value: '14.5 g to 41.5 g' },
      { label: 'Formats', value: 'Round, U-shape and square' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Choose the Format Before Comparing Weight',
        body: 'Injection PP cups are not one uniform product. The specification table includes 95mm U-shape cups, 95mm round cups and a 92mm square series. Compare models within the same format first, then review capacity, height, base and weight. A heavier value is not automatically the right choice; the final selection should match the drink, presentation and sealing setup.'
      },
      {
        type: 'comparison',
        h2: 'Verified Injection PP Model Reference',
        body: 'All rows below use the model, caliber, capacity, height, base and weight fields shown in the injection PP category data.',
        table: {
          head: ['Model', 'Caliber', 'Capacity', 'Height', 'Base', 'Weight'],
          rows: [
            ...ppSpecs
          ]
        }
      },
      {
        type: 'text',
        h2: 'Round 95mm vs Square 92mm',
        body: 'The listed round and U-shape models use a 95mm caliber, while the square series uses a 92mm square format. That difference matters for the lid and sealing setup: do not treat a 92mm square cup as interchangeable with a 92mm round cup or a 95mm round cup. Confirm square-fit lid and sealing support before ordering the square series.'
      },
      {
        type: 'text',
        h2: 'Create a Like-for-Like Supplier Request',
        body: 'When requesting a quotation, copy the complete row: model, caliber, capacity, height, base and weight. Add the required finish (clear or frosted), beverage temperature, lid or film requirement and artwork status. The catalog data does not list carton quantity for these PP rows, so leave that field open for factory confirmation rather than assuming it.'
      }
    ],
    faqs: [
      { q: 'How do two 95 mm cups compare at 500 mL?', a: 'The 95-500 Flat-Bottom PP weighs 14.5 g and the 95-500 U PP weighs 15 g. Confirm the specific model and tolerance before estimating a shipment.' },
      { q: 'Which capacities are confirmed in the 92 mm square table?', a: 'The catalog lists 500, 760 and 960 mL. The 92-650 Square PP model has no confirmed capacity.' },
      { q: 'Is carton quantity available for the PP models?', a: 'Carton quantity is not included in the visible injection PP specification table. Mark it as factory confirmation for the exact model, finish and order configuration.' }
    ]
  },
  'cup-lid-weight-caliber-guide': {
    dateModified: "2026-12-30",
    title: 'Plastic Cup Lid Weight Calculator for Flat, Dome and Sip Lids',
    description: 'Calculate net lid weight for a bulk order. Compare six PET and PP lid styles, check nominal rim sizes and request samples for your cup.',
    date: '2026-08-25',
    author: 'Claropack Technical Team',
    excerpt: 'For 10,000 lids, the listed 2.2 g flat lid adds up to 22 kg and the 3.5 g dome lid to 35 kg. That 13 kg difference excludes bags, cartons and pallets. Enter your own quantity below.',
    quickFacts: [
      { label: 'PET Lid Range', value: '2.2 g to 4.5 g for listed types' },
      { label: 'PP Injection Range', value: '6.6 g to 9 g for listed types' },
      { label: 'Listed Calibers', value: '90-98 mm PET; 119 mm injection PP' },
      { label: 'Fit Rule', value: 'Match the lid to the exact cup rim diameter' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Lid Selection Starts with Caliber',
        body: 'A lid should be selected by the cup rim diameter before its appearance or weight. The listed product data covers PET lids for 90-98mm cups, a 90mm sip lid and panda lid, and 119mm injection PP lids. Use the exact caliber from the cup specification, then choose the lid style that fits the beverage and service method.'
      },
      {
        type: 'comparison',
        h2: 'Plastic lid weights in grams',
        body: 'Multiply the unit weight in grams by the number of lids and divide by 1,000 for kilograms. The 90–98 mm range covers several sizes. Each lid needs a matching rim profile.',
        table: {
          head: ['Lid Type', 'Nominal rim', 'Material', 'Weight', 'Best For'],
          rows: [
            ['Flat lid', '90-98 mm', 'PET', '2.2 g', 'Iced coffee, takeaway'],
            ['Dome / half-round', '90-98 mm', 'PET', '3.5 g', 'Whipped-cream, desserts'],
            ['Sip / strawless lid', '90 mm', 'PET', '3.2 g', 'Strawless service'],
            ['Panda lid', '90 mm', 'PET', '4.5 g', 'Branded specialty drinks'],
            ['Single-hole lid', '119 mm', 'PP injection', '6.6 g', 'Jumbo cups'],
            ['Phone-holder lid', '119 mm', 'PP injection', '9 g', 'Promotional / novelty']
          ]
        }
      },
      {
        type: 'text',
        h2: 'PET Lid Styles for Different Drinks',
        body: 'The listed PET options support different serving needs. Flat lids come in sizes in the 90–98 mm range and suit iced coffee and takeaway service. Dome or half-round lids also cover 90-98mm and provide room for whipped cream or desserts. The 90mm sip lid supports strawless service, while the 90mm panda lid is listed for branded specialty drinks.'
      },
      {
        type: 'text',
        h2: 'When an Injection PP Lid Is the Better Match',
        body: 'The listed injection PP options are 119mm lids: single-hole at 6.6 g and phone-holder at 9 g. They should be considered for the matching 119mm cup program rather than mixed into a 90-98mm PET lid plan. Ask the factory to confirm the exact cup model and lid fit before bulk ordering.'
      }
    ],
    faqs: [
      { q: 'Does a heavier lid always prevent leaks better?', a: 'Not by itself. Fit depends first on the exact cup rim caliber and the lid design. Weight is a comparison field, but it does not replace a physical fit check.' },
      { q: 'Which listed PET lid fits a 90mm cup?', a: 'The listed 90mm options include the sip/strawless lid at 3.2 g and the panda lid at 4.5 g. The flat and dome lids are listed for the broader 90-98mm range.' },
      { q: 'Can a 119mm injection lid fit a 95mm cup?', a: 'No assumption should be made from the lid style alone. The listed injection lids are for 119mm, while the PET flat and dome range is 90-98mm. Confirm the exact cup rim and lid specification before ordering.' }
    ]
  },
  'paper-cup-wall-types-guide': {
    dateModified: "2026-12-28",
    title: 'Paper Cup Wall Types Explained: Single, Double and Ripple Wall',
    description: 'Compare single-wall, double-wall and ripple-wall paper cups by capacity, coating and use case. A sourcing guide for choosing the right hot-cup construction.',
    date: '2026-09-01',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The wall construction of a paper cup decides its insulation, grip and cost. This guide compares single, double and ripple wall using our verified paper cup specifications.',
    quickFacts: [
      { label: 'Single Wall', value: '2-32 oz, PE / PLA coating' },
      { label: 'Double Wall', value: '8-20 oz, insulated' },
      { label: 'Ripple Wall', value: '4-20 oz, premium grip' },
      { label: 'Coating Options', value: 'PE or PLA / water-based' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Wall Construction Is a Sourcing Decision',
        body: 'For hot drinks, the paper cup wall is the difference between a comfortable hold and a cup that is too hot to carry. The listed paper cup range covers single-wall, double-wall and ripple-wall construction, each with its own capacity band and best use. Choose the wall type by the drink and the customer experience you want, then confirm the coating for your destination market.'
      },
      {
        type: 'comparison',
        h2: 'Paper Cup Wall Type Reference',
        body: 'The table below uses the series, capacity, wall, coating and use fields from the paper and PLA cup category data.',
        table: {
          head: ['Series', 'Capacity', 'Wall', 'Coating', 'Use'],
          rows: [
            ['Single wall', '2-32 oz', 'Single', 'PE / PLA', 'Hot & cold'],
            ['Double wall', '8-20 oz', 'Double', 'PE / PLA', 'Hot, insulated'],
            ['Ripple wall', '4-20 oz', 'Ripple', 'PE', 'Hot, premium grip']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Single Wall: The Versatile Standard',
        body: 'The listed single-wall series spans the widest range, 2-32 oz, and is marked for hot and cold use. It is the cost-effective default for espresso sizes through to large cold servings. Single-wall cups are available with PE or PLA coating, so the same construction can be specified for either a conventional or a plastic-reduction market.'
      },
      {
        type: 'text',
        h2: 'Double and Ripple Wall for Hot Drinks',
        body: 'Double-wall cups (listed 8-20 oz) add an insulating air gap for hot drinks, reducing the need for a separate sleeve. Ripple-wall cups (listed 4-20 oz) use a textured outer layer for extra grip and a premium feel. Both are oriented to hot service; confirm the exact size, coating and lid match for your menu before ordering.'
      }
    ],
    faqs: [
      { q: 'Which paper cup wall type is best for hot coffee?', a: 'Double-wall and ripple-wall cups are oriented to hot service, adding insulation and grip. Single-wall cups also handle hot drinks and often pair with a sleeve. Match the wall type to your drink temperature and handling needs.' },
      { q: 'What capacities are available for each wall type?', a: 'The listed ranges are single wall 2-32 oz, double wall 8-20 oz and ripple wall 4-20 oz. Confirm the exact size availability for your order.' },
      { q: 'Can paper cups use a compostable coating?', a: 'The listed single-wall and double-wall series offer PE or PLA coating; ripple wall is listed with PE. PLA or water-based coating suits plastic-reduction markets. Confirm the right coating for your destination.' }
    ]
  },
  'u-shape-fat-cup-guide': {
    title: "U-Shape Fat Cups for Drinks and Desserts",
    description: "Explore U-shape cup dimensions and practical sample checks for dessert and beverage menus.",
    date: "2026-09-01",
    author: "Claropack Experts",
    excerpt: "A rounded U-shape changes the cup silhouette and counter footprint. Use model dimensions to plan a practical sample trial.",
    quickFacts: [
      {"label": "Example", "value": "90-500 U PP"},
      {"label": "Listed capacity", "value": "500 ml"},
      {"label": "Base dimension", "value": "65 mm"}
    ],
    content: [
      {"type": "text", "h2": "What buyers mean by a fat cup", "body": "A fat cup usually describes a broad, rounded silhouette. Ask for the model name and drawing because the phrase can cover several shapes. For a layered dessert drink, the rounded lower section changes how the fill line looks in a product photograph."},
      {"type": "comparison", "h2": "Compare U-shape options", "body": "These injection PP examples share a 90 mm nominal rim. Their height and base dimensions vary.", "table": {"head": ["Model", "Height", "Base", "Weight"], "rows": [["90-360 U PP", "95 mm", "63 mm", "11 g"], ["90-400 U PP", "100 mm", "65 mm", "13 g"], ["90-500 U PP", "125 mm", "65 mm", "15 g"], ["90-700 U PP", "170 mm", "65 mm", "22 g"]]}},
      {"type": "text", "h2": "Test the recipe and presentation", "body": "Fill each shortlisted size with your usual portions of fruit, ice and liquid. Mark the serving line and photograph the cup beside your menu board. Check whether staff can scoop toppings through the opening and whether the filled cup sits properly in your carrier."},
      {"type": "text", "h2": "Confirm the closure", "body": "Send the supplier the model code and your preferred lid style. If your store uses film, include the sealer make and model. Request samples of the complete combination and confirm the intended service conditions before placing a production order."}
    ],
    faqs: [
      {"q": "Is fat cup a model name?", "a": "It is a descriptive term. Specify the exact catalog model when requesting a quote."},
      {"q": "How many pieces are in a carton?", "a": "The listed 90 mm U PP examples pack 500 pieces per carton."}
    ],
    dateModified: "2026-12-28"
  },

  'strawless-sipper-lids-guide': {
    dateModified: "2027-01-01",
    title: 'What Is a Strawless Lid? 90 mm Sip Lid Fit for Iced Coffee',
    description: 'See which 380 and 500 mL cups to test with a 90 mm strawless lid. Compare sip, flat and dome lids for iced coffee, cold foam and toppings.',
    date: '2026-09-01',
    author: 'Claropack Technical Team',
    excerpt: 'A strawless lid has a built-in opening for drinking directly from the cup. For iced coffee, check both the rim grip and the flow past the ice. A 90 mm sip lid is a candidate for the 90-500 PET. The 95-500 PET holds the same volume but needs a different size.',
    quickFacts: [
      { label: 'Sip / Strawless Lid', value: '90 mm, PET, 3.2 g' },
      { label: 'Dome / Half-Round', value: '90-98 mm, PET, 3.5 g' },
      { label: 'Flat Lid', value: '90-98 mm, PET, 2.2 g' },
      { label: 'Sample check', value: 'Sip opening and rim grip' }
    ],
    content: [
      {
        type: 'text',
        h2: 'How do you test a strawless lid with iced coffee?',
        body: 'Use the same cup and ice portion for each lid. Check the edge all the way around, then take a sip with the vent clear. Record separately whether liquid escapes at the rim, splashes through the opening or stops flowing when ice reaches the slot. A tight rim can still leave an open path through the sip hole during delivery.'
      },
      {
        type: 'text',
        h2: 'When does a sip lid work better than a dome lid?',
        body: 'Try a sip lid on an iced latte served below the rim. If whipped cream rises above the rim, compare a dome lid for headroom. For boba, check whether the pearls can pass through the opening or whether the drink needs a wide straw and matching closure.'
      },
      {
        type: 'comparison',
        h2: 'Sip, flat and dome lids compared',
        body: 'The ranges below cover different lid sizes. Choose one exact lid for each rim and test the pair together.',
        table: {
          head: ['Lid Type', 'Nominal rim', 'Material', 'Weight', 'Best For'],
          rows: [
            ['Sip / strawless lid', '90 mm', 'PET', '3.2 g', 'Strawless service'],
            ['Dome / half-round', '90-98 mm', 'PET', '3.5 g', 'Whipped-cream, desserts'],
            ['Flat lid', '90-98 mm', 'PET', '2.2 g', 'Iced coffee, takeaway']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Can a 380 mL and a 500 mL cup share a strawless lid?',
        body: 'The 90-380 PET and 90-500 PET cups both have a listed 90 mm rim, so they are candidates for a shared lid trial. Request the 3.2 g PET sip lid with each cup and check the rim profile and grip separately. Another 500 mL cup, the 95-500 PET, has a 95 mm rim and needs a different lid.'
      },
      {
        type: 'text',
        h2: 'How to compare samples on the counter',
        body: 'Use the same cup and recipe for each trial. Press around the rim, carry the cup by its body and look for drips around the edge. Record any liquid coming through the sip hole separately. An open sip hole can spill even if the rim is secure.'
      }
    ],
    faqs: [
      { q: 'Is a strawless lid spillproof?', a: 'An open sip hole gives liquid a path out when the cup tilts. Check the opening and rim separately. If the drink travels in a bag, ask about a closed delivery option and test it on the intended route.' },
      { q: 'What caliber is the listed sipper lid?', a: 'The listed sip/strawless lid is a 90mm PET lid weighing 3.2 g. Align the cup caliber to 90mm for strawless drinks and confirm the exact cup model fit.' },
      { q: 'Will a 90 mm strawless lid fit a 95 mm cup?', a: 'No. Ask for a lid designed for the 95 mm rim and confirm the exact profile with a sample.' },
      { q: 'Can I offer both straw and strawless options?', a: 'Yes. Many brands keep flat and dome lids for straw-based or topping-heavy drinks and add the 90mm sipper lid where it suits the drink. Match each lid to the exact cup rim.' }
    ]
  },
  'injection-vs-thermoformed-cups': {
    title: 'Injection Molding vs Thermoforming Cups',
    description: 'Compare injection-molded PP and thermoformed PET cups by wall rigidity, listed weight and intended use, using Claropack catalog specifications.',
    date: '2026-08-28',
    dateModified: '2026-12-28',
    author: 'Claropack Technical Team',
    excerpt: 'Two cups can look similar and be made in completely different ways. This guide explains injection molding versus thermoforming and how the process shapes weight, rigidity and cost.',
    quickFacts: [
      { label: 'Injection PP', value: 'Thick-wall, hot & cold' },
      { label: 'Thermoformed PET', value: 'Thin-wall, cold only' },
      { label: 'Weight Diff', value: 'Injection is heavier' },
      { label: 'Custom Molds', value: 'Available for both' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Two Processes, Two Very Different Cups',
        body: 'Injection molding and thermoforming are the two primary ways beverage cups are made. Injection molding involves injecting molten PP into a mold to create a thick, rigid wall. Thermoforming heats a PET sheet and uses a vacuum to pull it into a shape, resulting in a thin, glass-clear cup. The process you choose determines the cup weight, rigidity and suitable beverage temperature.'
      },
      {
        type: 'comparison',
        h2: 'Weight & Process Comparison',
        body: 'The table below compares the gram weight of listed injection-molded PP cups versus thermoformed PET cups of similar caliber, using verified specifications.',
        table: {
          head: ['Process', 'Model', 'Caliber', 'Capacity', 'Weight'],
          rows: [
            ...processSpecs
          ]
        }
      },
      {
        type: 'text',
        h2: 'Choosing the Process for Your Brand',
        body: 'Choose injection-molded PP if you need a high-end "sturdy" feel, heat resistance for hot tea, or a square format. Choose thermoformed PET if you need maximum clarity for iced coffees or layered fruit teas. Both processes support custom mold development and high-quality printing, but the MOQ and lead times may vary. Confirm the exact production schedule with the factory.'
      }
    ],
    faqs: [
      { q: 'Why is an injection PP cup heavier than a PET cup?', a: 'Injection molding produces a thicker wall for rigidity and heat resistance. A 95mm injection cup can weigh 14-22g, while a similar caliber PET cup is typically 14-16g.' },
      { q: 'Can I use the same lids for both processes?', a: 'Yes, if the rim caliber (caliber) is identical, e.g. 95mm. Lid fit depends on the rim diameter, not the manufacturing process.' },
      { q: 'Which is better for hot beverages?', a: 'Ask for a model documented for your filling temperature, contact time and lid. Keep PET cold cups for cold drinks.' }
    ]
  },
  'large-format-30-32oz-cups-guide': {
    title: "Large Format PET Cups for 30 to 32oz Drinks",
    description: "Plan a large cold drink menu using 1,000 ml PET cup profiles and compare serving clearance, fill levels and carton quantities.",
    date: "2026-08-28",
    author: "Claropack Sourcing Advisor",
    excerpt: "Large drink labels need a recipe check. Start with measured fill volumes, then compare the physical cup against the station and carrier.",
    quickFacts: [
      {"label": "Reference size", "value": "1,000 ml"},
      {"label": "Rim", "value": "107 mm"},
      {"label": "Height", "value": "178 mm"},
      {"label": "Carton", "value": "600 pcs"}
    ],
    content: [
      {"type": "text", "h2": "Translate the menu into a fill line", "body": "Write down the liquid, ice and topping amounts for each large drink. Prepare a sample at your intended serving level and check the remaining space for a lid. A menu ounce label alone does not establish the usable fill line."},
      {"type": "comparison", "h2": "Station planning examples", "body": "The two 107 mm catalog profiles share the same listed volume. Use the base measurement when assessing a carrier.", "table": {"head": ["Model", "Base", "Height"], "rows": [["107-1000 PET A", "72 mm", "178 mm"], ["107-1000 PET B", "63 mm", "178 mm"]]}},
      {"type": "text", "h2": "Set up a trial", "body": "Check the filled cup under the dispenser and on the pickup shelf. Ask for a matching lid sample and verify retention with your selected model. Record the approved model code in the menu specification."},
      {"type": "text", "h2": "Estimate purchasing", "body": "For 6,000 drinks, one cup per drink would require ten cartons of 600. Add your own allowance for handling loss and separate the lid quantity from the cup count. Confirm the shipping pack before booking space."}
    ],
    faqs: [
      {"q": "Are 30oz and 32oz identical?", "a": "They represent different menu quantities. Measure your recipe and confirm the intended fill volume before selecting a cup."}
    ],
    dateModified: "2026-12-28"
  },

  'leak-proof-takeaway-cups-and-carriers': {
    title: "Takeaway Cups and Carriers for Drink Delivery",
    description: "Plan takeaway cup closures and carrier fit with PET and PP sample checks for drink delivery.",
    date: "2026-08-25",
    dateModified: "2026-12-28",
    author: "Claropack Logistics",
    excerpt: "Choose the cup, closure and carrier as a working set. A filled sample and a realistic carry trial help identify where spills can occur.",
    quickFacts: [
      {"label": "Closure", "value": "Verify the exact lid or film"},
      {"label": "Carrier fit", "value": "Check base support and spacing"},
      {"label": "Trial", "value": "Use the intended fill and route"}
    ],
    content: [
      {"type": "text", "h2": "Match the Closure to the Drink", "body": "Choose a flat or dome lid according to headroom and drinking access. For a film seal, confirm the cup material, film specification and machine tooling with the supplier. An open drinking hole can still allow liquid to escape during a tilted carry. Review the full assembled package before selecting a delivery method."},
      {"type": "comparison", "h2": "Two 500 ml Cups for a Carry Trial", "body": "These catalog examples differ in base diameter and height. Use the measurements to shortlist carrier wells, then test the filled cups with the actual carrier.", "table": {"head": ["Model", "Dimensions", "Weight", "Carton"], "rows": [["95-500 PET", "95 × 126 × 60 mm", "13.5 g", "1,000 pcs"], ["95-500 U PP", "95 × 112 × 70 mm", "15 g", "500 pcs"]]}},
      {"type": "text", "h2": "Run a Packing Checklist", "body": "Check that the lid seats evenly or the film seal is consistent. Place the filled cup in the carrier and check that its base is supported without squeezing the walls. Test the intended number of drinks, including an uneven load. Carry the packed order along a representative route and inspect for movement, drips and closure displacement. Keep the results with the model and closure codes. Ask for carrier dimensions and availability before ordering."},
      {"type": "text", "h2": "Review the Delivery Route", "body": "For a short pickup trip and a longer delivery route, record the time and handling steps separately. If the cup moves in its well, try a different carrier size and repeat the trial. Document the packing arrangement so staff can reproduce it during busy periods."}
    ],
    faqs: [
      {"q": "Is a film seal or a lid better for delivery?", "a": "The choice depends on the drink, closure opening and equipment. Trial the intended combination with a filled sample."},
      {"q": "Can one carrier hold both sample cups?", "a": "Check the carrier well dimensions against each cup and test the loaded set. Their base diameters differ."}
    ]
  },

  'us-standard-98mm-pet-cups-guide': {
    title: "98mm PET Cups for US Beverage Buyers",
    description: "Compare 98mm PET cup models by dimensions, capacity, weight and carton quantity. Plan samples for US drink menus and check lid fit.",
    date: "2026-08-28",
    dateModified: "2026-12-28",
    author: "Claropack Sourcing Advisor",
    excerpt: "For US beverage sourcing, start with the drink volume and the complete 98mm model row. Check the actual rim and closure before standardizing your menu.",
    quickFacts: [
      {"label": "Rim reference", "value": "98 mm"},
      {"label": "Listed capacities", "value": "400 to 700 ml in this selection"},
      {"label": "Carton quantity", "value": "1,000 pcs per listed model"}
    ],
    content: [
      {"type": "text", "h2": "Start With the Serving Recipe", "body": "A US menu size in fluid ounces describes volume. The catalog lists these cups in milliliters. A 16 US fl oz serving is about 473 ml and a 20 US fl oz serving is about 591 ml. Measure the liquid, ice and toppings in your finished recipe, then leave room for the closure. A nominal capacity does not establish the usable fill line."},
      {"type": "comparison", "h2": "98mm Models to Compare", "body": "Dimensions are listed as rim, height and base in millimeters. The two 500 ml options have different heights, which can matter under a dispenser or in a carrier.", "table": {"head": ["Model", "Capacity", "Dimensions", "Weight", "Carton"], "rows": [["98-400 PET", "400 ml", "98 × 106 × 54 mm", "11.5 g", "1,000 pcs"], ["98-500 A PET", "500 ml", "98 × 126 × 62 mm", "13.5 g", "1,000 pcs"], ["98-500 B PET", "500 ml", "98 × 121 × 62 mm", "13.5 g", "1,000 pcs"], ["98-530 PET", "530 ml", "98 × 98 × 75 mm", "13.5 g", "1,000 pcs"], ["98-600 PET", "600 ml", "98 × 142 × 60 mm", "16 g", "1,000 pcs"], ["98-700 PET", "700 ml", "98 × 154 × 60 mm", "16.5 g", "1,000 pcs"]]}},
      {"type": "text", "h2": "Sample Before Consolidating Lids", "body": "Ask for the exact lid profile and a sample for each shortlisted model. Check seating around the full rim, then fill the cup and carry it in your intended packaging. Share your menu sizes, closure style, order quantity and destination when requesting a quote. Confirm any printing area and production tolerances on the final drawing."},
      {"type": "text", "h2": "Plan a Menu Trial", "body": "For a two-size iced coffee menu, compare the 500 ml A and B samples with the same recipe. Record the filled height and check whether staff can remove each cup from the dispenser without catching the lid. Keep the model code with the approved artwork and lid sample."}
    ],
    faqs: [
      {"q": "Is 98mm a US standard?", "a": "It is a nominal rim size to consider. Check the requirements of your existing lids and equipment before choosing a model."},
      {"q": "Can all 98mm cups share a lid?", "a": "A shared nominal diameter does not establish fit. Test the selected lid on each model."}
    ]
  },

  'pet-cups-cold-chain-performance': {
    title: "PET Cups for Chilled Drinks and Cold Delivery",
    description: "Compare PET cold cup dimensions and carton counts for chilled service. Plan handling and sample checks before ordering.",
    date: "2026-08-29",
    dateModified: "2026-12-28",
    author: "Claropack Experts",
    excerpt: "For chilled drinks, evaluate cup fit, handling and condensation in the conditions your team actually uses. Catalog measurements help plan the trial.",
    quickFacts: [
      {"label": "Material", "value": "PET cold cup series"},
      {"label": "Planning data", "value": "Dimensions and carton counts"},
      {"label": "Temperature use", "value": "Confirm for the selected model"}
    ],
    content: [
      {"type": "text", "h2": "Define the Chilled Service Conditions", "body": "Record the drink temperature at filling, expected holding time and transport conditions. Include ice, toppings and any time spent in a chilled display. Ask the supplier for written use limits for the exact model. Freezing a filled cup is a separate condition that needs confirmation."},
      {"type": "comparison", "h2": "PET Models for Handling and Carton Planning", "body": "The listed dimensions show rim, height and base. Use these rows to compare the space needed at the counter and in a carrier.", "table": {"head": ["Model", "Capacity", "Dimensions", "Weight", "Carton"], "rows": [["95-400 PET", "400 ml", "95 × 106 × 58 mm", "11.5 g", "1,000 pcs"], ["95-500 PET", "500 ml", "95 × 126 × 60 mm", "13.5 g", "1,000 pcs"], ["98-700 PET", "700 ml", "98 × 154 × 60 mm", "16.5 g", "1,000 pcs"], ["107-1000 PET A", "1,000 ml", "107 × 178 × 72 mm", "20.5 g", "600 pcs"]]}},
      {"type": "text", "h2": "Check the Filled Sample After Holding", "body": "Fill and close samples using the intended recipe and equipment. Observe condensation on the outside, label adhesion and grip during handling. After the planned holding period, inspect the cup and closure and record any changes. Use the carton counts to estimate ordering quantities, then request carton dimensions for storage and freight planning. Confirm the selected lid and temperature specification before committing to a bulk order."},
      {"type": "text", "h2": "Plan a Small Handling Trial", "body": "Compare a freshly filled sample with one held for the planned service interval. Record the display conditions and photograph the label and closure at both points. Repeat with the carrier used on the delivery route. Keep the results with the model specification when reviewing a change in cup size."}
    ],
    faqs: [
      {"q": "Can I freeze a filled PET cup?", "a": "Ask for written confirmation for the selected model and freezing conditions before doing so."},
      {"q": "Does the carton count tell me the storage footprint?", "a": "No. Request outer carton dimensions and packing details for the selected model."}
    ]
  },

  'hot-drink-cup-selection-guide': {
    dateModified: "2026-12-28",
    title: 'Hot Drink Cup Selection: PP, Double-Wall & Ripple-Wall',
    description: 'Choose hot drink cups by material, wall construction, insulation and grip. Compare injection PP with double-wall and ripple-wall paper options.',
    date: '2026-08-31',
    author: 'Claropack Technical Team',
    excerpt: 'Choose a hot drink cup by documented filling temperature, holding time and lid fit. Compare injection PP and insulated paper options for your menu.',
    quickFacts: [
      { label: 'PP Temp Range', value: 'Confirm per model' },
      { label: 'PET Limit', value: 'Cold use only' },
      { label: 'Insulated Options', value: 'Double / ripple wall' },
      { label: 'Calibers', value: '90 / 92 / 95 mm PP' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why PET Is Not an Option for Hot Drinks',
        body: 'Use the PET cold cup range for cold drinks. For hot milk tea, coffee or cocoa, ask for a PP or insulated paper model with written confirmation covering the intended fill temperature and holding time. Check the lid separately.'
      },
      {
        type: 'comparison',
        h2: 'Hot-Drink Cup Options Compared',
        body: 'Ask which PP or paper models have documented ratings for your drink and lid.',
        table: {
          head: ['Cup Type', 'Caliber / Size', 'Heat Tolerance', 'Best For'],
          rows: [
            ['Injection PP round', '90 / 95 mm', 'Confirm model rating', 'Hot milk tea, premium hot drinks'],
            ['Injection PP square', '92 mm', 'Confirm model rating', 'Branded hot specialty drinks'],
            ['Double-wall paper', '8-20 oz', 'Hot, insulated', 'Takeaway coffee, check grip'],
            ['Ripple-wall paper', '4-20 oz', 'Hot, premium grip', 'Specialty coffee, artisan feel']
          ]
        }
      },
      {
        type: 'text',
        h2: 'PP Cups: Rigid and Reusable-Feel',
        body: 'Injection PP cups hold shape when filled with hot drinks and resist cracking during transport. They are available in 90, 92 (square) and 95mm calibers, in clear and frosted finishes, and are sealing-machine ready with PP film. This makes them the go-to for tea chains serving both hot and cold from one cup format.'
      },
      {
        type: 'text',
        h2: 'Insulated Paper: Double vs Ripple Wall',
        body: 'Double-wall paper cups add an air gap that keeps hands comfortable without a separate sleeve, available 8-20oz. Ripple-wall cups use an embossed outer layer for premium grip and a craft look, available 4-20oz. Both suit hot coffee; choose PE or PLA/water-based coating to match your destination market regulations.'
      }
    ],
    faqs: [
      { q: 'Can I use one cup for both hot and cold drinks?', a: 'Only if the exact cup and lid have documented ratings for both uses. Share your coldest and hottest filling conditions before requesting samples.' },
      { q: 'Do double-wall cups need a sleeve?', a: 'No. The double-wall construction adds an insulating air gap, so a separate cardboard sleeve is usually unnecessary.' },
      { q: 'Which is better for hot drinks, PP or paper?', a: 'PP gives a rigid, reusable feel and works with sealing machines; insulated paper offers a classic coffee-to-go format and eco-coating options. The best choice depends on your brand and market.' }
    ]
  },
  'custom-printed-cups-guide': {
    dateModified: "2026-12-28",
    title: 'Custom Printed Cups: Logo, MOQ & Artwork Guide',
    description: 'Plan custom printed PET, PP and paper cups. Review artwork, printing method, model selection and commercial details to confirm before production.',
    date: '2026-09-05',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Branded cups turn every drink into a marketing impression. This guide covers the custom-print MOQ, artwork preparation and the decisions to confirm before you place a printing order.',
    quickFacts: [
      { label: 'Custom-print MOQ', value: 'Confirm per model and artwork' },
      { label: 'Printable Lines', value: 'PET, PP and paper cups' },
      { label: 'Also Printable', value: 'Sealing film rolls' },
      { label: 'Confirm Before Order', value: 'Size, caliber, artwork and finish' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why Custom Printing Is Worth It',
        body: 'A branded cup is one of the most cost-efficient marketing surfaces a beverage brand owns. Every takeaway drink becomes a moving advertisement, and a consistent logo across cups, lids and film reinforces a premium impression. The starting point is a clear specification: cup line, size, caliber and the artwork you want to print.'
      },
      {
        type: 'comparison',
        h2: 'What to Prepare for a Custom Print Order',
        body: 'Use this checklist to align your custom-print request before requesting a quotation.',
        table: {
          head: ['Item', 'What to Provide', 'Why It Matters'],
          rows: [
            ['Cup line', 'PET / PP / paper', 'Determines printing method and finish'],
            ['Size & caliber', 'e.g. 95mm 16oz', 'Sets the print area and lid match'],
            ['Artwork', 'Vector logo / full-wrap design', 'Ensures crisp, correctly placed print'],
            ['Colors', 'Number of print colors', 'Affects tooling and cost'],
            ['Quantity', 'Units per model and artwork', 'Confirm the applicable MOQ']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Understanding the custom-print MOQ',
        body: 'A 1,000-piece run per size can be used as a planning example, subject to factory confirmation. The actual minimum depends on the model, artwork and printing setup. Ask how quantities are counted for each size and design.'
      },
      {
        type: 'text',
        h2: 'Print the Film, Not Just the Cup',
        body: 'Sealing film is prime brand real estate — it is the first thing a customer sees when a sealed drink arrives. Confirm film width, material and sealing settings for each cup before choosing printed film. Many brands combine a lightly branded cup with a boldly printed film for maximum impact.'
      }
    ],
    faqs: [
      { q: 'What is the minimum order for custom printed cups?', a: 'The minimum depends on the selected model, artwork and printing setup. Ask for a quote per size and design; plain stock cups may have different trial terms.' },
      { q: 'What artwork format should I send?', a: 'Send a vector logo or full-wrap design with your color count and placement notes. The team confirms the print area against your chosen cup size and caliber before production.' },
      { q: 'Can I print cups, lids and film together?', a: 'Ask the supplier to confirm printing options for each cup, lid or film. Film must be matched to the cup material, rim and machine.' }
    ]
  },
  'coffee-cup-sizes-guide': {
    dateModified: "2026-12-28",
    title: 'Coffee Cup Sizes Chart: 8oz vs 12oz vs 16oz',
    description: 'Compare coffee cup sizes in an 8oz, 12oz and 16oz chart. See hot paper cup and iced PET routes, then plan a clear size and lid system for your menu.',
    date: '2026-09-05',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Coffee runs on a different size language than boba. This guide covers the 8/12/16oz hot-cup standards, the PET route for iced coffee, and how to keep lids consistent across a coffee menu.',
    quickFacts: [
      { label: 'Espresso / Small', value: '8 oz' },
      { label: 'Regular', value: '12 oz' },
      { label: 'Large', value: '16 oz' },
      { label: 'Iced Coffee', value: 'PET, up to 24-32 oz' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Coffee Cup Sizes: 8oz, 12oz and 16oz',
        body: 'A practical coffee cup sizes chart starts with three hot-serving references: 8oz for smaller espresso-based drinks, 12oz for a regular coffee and 16oz for a large serving. Iced coffee uses a separate cold-cup route, so compare the drink temperature and rim format instead of treating every cup size as interchangeable.'
      },
      {
        type: 'comparison',
        h2: 'Coffee Cup Sizes Chart: 8oz vs 12oz vs 16oz',
        body: 'Use this coffee cup sizes chart to compare 8oz, 12oz and 16oz serving references before choosing the paper or PET route.',
        table: {
          head: ['Size', 'Typical Drink', 'Cup Type', 'Notes'],
          rows: [
            ['8 oz', 'Espresso, flat white, cortado', 'Paper (hot)', 'Small, often double-wall'],
            ['12 oz', 'Regular latte, cappuccino', 'Paper (hot)', 'Most common hot size'],
            ['16 oz', 'Large latte, filter coffee', 'Paper (hot)', 'Double or ripple wall for grip'],
            ['16 oz', 'Iced coffee, cold brew', 'PET (cold)', 'Clear, cold service'],
            ['24-32 oz', 'Large iced / cold brew', 'PET (cold)', '98mm or 107mm caliber']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Hot Coffee: Paper Wall Types',
        body: 'For hot coffee, choose the paper wall type by how the cup is held. Single-wall works with a separate sleeve, double-wall adds an insulating air gap so no sleeve is needed, and ripple-wall gives a premium textured grip. All three suit 8-16oz coffee service; pick the coating (PE or PLA) based on your destination market.'
      },
      {
        type: 'text',
        h2: 'Iced Coffee: The PET Route',
        body: 'Iced coffee and cold brew are best served in clear PET cups, which stay crystal clear even with condensation. Our 98mm caliber covers 12-24oz in a single lid size, which is the dominant standard in North American coffee shops. For large cold brew, the 107mm 30-32oz format handles shareable servings.'
      }
    ],
    faqs: [
      { q: 'What is the most common coffee cup size?', a: '12oz is the usual regular hot-coffee reference, with 8oz for smaller espresso-based drinks and 16oz for a large serving.' },
      { q: 'What is the difference between an 8oz, 12oz and 16oz cup?', a: 'The three sizes are commonly used as small, regular and large serving references. Confirm the actual fill level and cup specification for the selected supplier model.' },
      { q: 'Should iced coffee use paper or PET cups?', a: 'Use the material specified for the drink temperature and selected model. PET is used for cold-drink routes in this guide; confirm the exact temperature and fit requirements before ordering.' },
      { q: 'Can one lid size cover my coffee menu?', a: 'Only when the cup rims share a confirmed compatible caliber and profile. A capacity match alone does not prove lid compatibility.' }
    ]
  },
  'food-grade-cups-fda-guide': {
    title: "PET and PP Cups for Food Contact in the US",
    description: "Check food-contact documents for a specific PET or PP cup and lid. Match the product, food type, temperature and contact time to your purchase.",
    date: "2026-09-05",
    author: "Claropack Technical Team",
    excerpt: "Start with the cup code, lid code and intended food. A resin name alone cannot tell a buyer which uses the supplier has documented.",
    quickFacts: [
      {"label": "Product identity", "value": "Cup and closure codes"},
      {"label": "Conditions", "value": "Food, time and temperature"},
      {"label": "Evidence", "value": "Documents for this use"}
    ],
    content: [
      {"type": "comparison", "h2": "What should a US buyer ask for?", "body": "FDA guidance describes how to check the identity, specifications and use limitations of substances in a food-contact material. Ask the manufacturer which basis applies to the specific product and request supporting records for your intended use. A letter of guaranty is one document a buyer can ask the manufacturer to provide.", "table": {"head": ["Order detail", "What to send", "What to check"], "rows": [["Cup and lid", "Model codes and materials", "Documentation identifies the same items"], ["Contents", "Recipe and ingredients", "Scope covers the intended food"], ["Service", "Filling temperature and holding time", "Stated conditions cover your use"], ["Design changes", "Colors, decoration and liner", "Evidence applies to the final construction"]]}},
      {"type": "text", "h2": "How to review a notification reference", "body": "If the supplier cites a food contact notification, check the named manufacturer, substance and stated conditions. Ask how the material used for the proposed order relates to that notification. Record any gaps before approval."},
      {"type": "text", "h2": "What changes when the recipe changes?", "body": "An iced coffee and a hot milk drink can involve different filling and holding conditions. Send the revised recipe and temperatures with the original order code. Request an updated review for the cup, closure and any lining before using the same packaging for the new drink."}
    ],
    faqs: [
      {"q": "Does a resin code establish food-contact suitability?", "a": "No. Match the documents to the specific product and conditions of use."},
      {"q": "What if the paperwork only describes the cup?", "a": "Request the corresponding evidence for the lid and any other components that will contact the food or drink."}
    ],
    sources: [["FDA guidance on food-contact material components", "https://www.fda.gov/food/packaging-food-contact-substances-fcs/determining-regulatory-status-components-food-contact-material"]],
    dateModified: "2026-12-28"
  },

  'cup-accessories-sleeves-carriers-guide': {
    dateModified: "2026-12-28",
    title: 'Cup Accessories Guide: Sleeves, Carriers, Trays and Straws',
    description: 'A sourcing guide to cup accessories — sleeves, cup carriers, trays and straws — that complete a takeaway and delivery packaging program alongside your cups and lids.',
    date: '2026-09-05',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Cups and lids are only half the takeaway story. Sleeves, carriers, trays and straws protect drinks in delivery and lift the unboxing experience. Here is how to plan the accessory layer.',
    quickFacts: [
      { label: 'Sleeves', value: 'Grip & insulation for hot cups' },
      { label: 'Carriers', value: 'Multi-cup delivery stability' },
      { label: 'Straws', value: 'Standard and strawless options' },
      { label: 'One-stop', value: 'Supplied with cup lines' }
    ],
    content: [
      {
        type: 'text',
        h2: 'The Accessory Layer of Takeaway',
        body: 'A drink program does not end at the cup and lid. Sleeves, carriers, trays and straws are the accessory layer that keeps drinks safe in transit and makes the handover feel considered. For delivery-heavy brands, these items are the difference between a drink that arrives upright and one that spills in the bag.'
      },
      {
        type: 'comparison',
        h2: 'Takeaway Accessories at a Glance',
        body: 'How each accessory contributes to a complete takeaway and delivery setup.',
        table: {
          head: ['Accessory', 'Purpose', 'Best For'],
          rows: [
            ['Cup sleeve', 'Heat insulation and grip', 'Hot single-wall paper cups'],
            ['Cup carrier', 'Holds 2-4 cups upright', 'Delivery and multi-drink orders'],
            ['Tray', 'Flat multi-cup transport', 'Dine-in and catering'],
            ['Straw', 'Standard drinking straw', 'Iced drinks, boba (wide-bore)'],
            ['Sipper lid', 'Strawless drinking', 'Plastic-reduction markets']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Carriers Protect the Delivery Experience',
        body: 'For delivery platforms, a cup carrier is essential. It locks two to four cups in place so they do not tip during transport, which is the top cause of leaked-drink complaints. Pairing a sealed film, a secure lid and a carrier gives you three layers of spill protection from store to doorstep.'
      },
      {
        type: 'text',
        h2: 'Plan Accessories With Your Cups',
        body: 'Because we supply straws, carriers and sleeves alongside our cup lines, you can specify the whole takeaway kit in one sourcing conversation. Match the sleeve to your hot-cup diameter, the carrier to your cup count per order, and choose between standard straws or strawless sipper lids based on your market rules.'
      }
    ],
    faqs: [
      { q: 'Do you supply cup carriers and sleeves?', a: 'Yes. We provide carriers, sleeves, trays and straws alongside our cup lines so you can source a complete takeaway kit in one place.' },
      { q: 'Do I still need straws if I use sipper lids?', a: 'Not necessarily. Sipper (strawless) lids let customers drink without a straw and are increasingly required in plastic-reduction markets. Many brands offer both depending on the drink.' },
      { q: 'What keeps drinks from spilling in delivery?', a: 'Combine three layers: a heat-sealed film or secure lid, plus a cup carrier that holds cups upright. This is the most reliable setup for delivery platforms.' }
    ]
  },
  'clear-vs-frosted-pp-cups-guide': {
    dateModified: "2026-12-28",
    title: 'Clear vs Frosted PP Cups: Which Finish Fits Your Brand',
    description: 'Compare clear and frosted injection PP cups for your beverage brand. Understand how finish affects premium perception, drink visibility and shelf differentiation.',
    date: '2026-09-05',
    author: 'Claropack Experts',
    excerpt: 'Both clear and frosted injection PP cups feel premium in the hand — but they send different brand signals. This guide helps you choose the finish that fits your drinks and positioning.',
    quickFacts: [
      { label: 'Material', value: 'Injection-molded PP' },
      { label: 'Finishes', value: 'High-clarity or frosted' },
      { label: 'Calibers', value: '90 / 92 square / 95 mm' },
      { label: 'Temperature', value: 'Check the model rating' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Same Cup, Two Personalities',
        body: 'Injection PP cups come in two finishes that change the whole feel of a drink. High-clarity PP shows the beverage in full color, while frosted PP diffuses the view for a soft, matte, premium look. Both use the same rigid injection-molded wall and are hot- and cold-compatible; the choice is about brand personality, not performance.'
      },
      {
        type: 'comparison',
        h2: 'Clear vs Frosted: Decision Table',
        body: 'Use this comparison to match the finish to your brand and drink type.',
        table: {
          head: ['Factor', 'Clear PP', 'Frosted PP'],
          rows: [
            ['Drink visibility', 'Full, vivid color', 'Softened, diffused'],
            ['Brand feel', 'Fresh, playful, colorful', 'Minimal, premium, matte'],
            ['Best drinks', 'Fruit tea, layered drinks', 'Milk tea, signature drinks'],
            ['Logo contrast', 'Standard', 'High (stands out on matte)'],
            ['Rigidity / temp', 'Same rigid PP', 'Same rigid PP']
          ]
        }
      },
      {
        type: 'text',
        h2: 'When to Choose Clear',
        body: 'Choose high-clarity PP when the drink itself is the hero — fruit teas, layered lattes, colorful sodas and anything designed to look vivid on social media. Clear cups maximize the visual pop of bright ingredients and toppings, which is why fruit-forward brands favor them.'
      },
      {
        type: 'text',
        h2: 'When to Choose Frosted',
        body: 'Choose frosted PP for a minimal, high-end aesthetic. The matte surface reads as premium and makes a printed logo stand out with strong contrast. It suits milk-tea and signature-drink brands that want a restrained, design-led look rather than maximum drink visibility. Both finishes are available across the 90/92/95mm caliber range.'
      }
    ],
    faqs: [
      { q: 'Is there any performance difference between clear and frosted PP?', a: 'Compare the model drawings, weight, finish and documented service conditions. Check how each sample looks with your actual beverage and artwork.' },
      { q: 'Which finish makes a logo stand out more?', a: 'Frosted PP gives higher logo contrast because the matte surface makes printed artwork pop. Clear PP shows the drink more vividly.' },
      { q: 'Can I order both finishes?', a: 'Yes. Our 90/92/95mm injection PP series is available in both clear and frosted finishes, so you can split by drink type within one caliber system.' }
    ]
  },
  'cup-moq-small-order-guide': {
    dateModified: "2026-12-28",
    title: 'Cup MOQ Explained: How to Start Small With Custom Cups',
    description: 'Understand minimum order quantity (MOQ) for disposable cups. Learn how the custom-print MOQ works and how small brands can start lean before scaling.',
    date: '2026-09-05',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'MOQ is the number that decides whether a small brand can get branded cups at all. This guide explains how the custom-print MOQ works and how to plan a lean first order.',
    quickFacts: [
      { label: 'Custom-print MOQ', value: 'Confirm per model and artwork' },
      { label: 'Counted by', value: 'Each printed size' },
      { label: 'Stock cups', value: 'Smaller trial quantities possible' },
      { label: 'Lean tactic', value: 'Fewer sizes, shared caliber' }
    ],
    content: [
      {
        type: 'text',
        h2: 'What MOQ Means and Why It Exists',
        body: 'MOQ (minimum order quantity) is the smallest run a factory will produce for a given item. For custom-printed cups it exists because printing setup — plates, tooling and machine time — has a fixed cost that only makes sense above a certain volume. Understanding how MOQ is counted lets a small brand plan an affordable first order.'
      },
      {
        type: 'comparison',
        h2: 'How to Plan a Lean First Order',
        body: 'Tactics to keep a first custom order small without breaking the MOQ math.',
        table: {
          head: ['Tactic', 'How', 'Benefit'],
          rows: [
            ['Limit sizes', 'Launch 1-2 core sizes', 'Fewer MOQ multiples to hit'],
            ['Share a caliber', 'Pick sizes on one rim (e.g. 95mm)', 'Potentially simpler inventory after fit checks'],
            ['Print the film', 'Brand via sealing film', 'Confirm film width and material for each cup'],
            ['Start with stock', 'Plain cups + printed film', 'Lower entry volume'],
            ['Scale later', 'Add sizes as demand proves out', 'Cash-flow friendly']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Confirming the Custom-Print MOQ',
        body: 'For planning only, if the confirmed minimum is 1,000 pieces per size, two sizes would require 2,000 pieces. Ask the factory to confirm the minimum for each model and artwork before placing an order.'
      },
      {
        type: 'text',
        h2: 'A Lean Path for New Brands',
        body: 'New brands can start with plain stock cups paired with custom-printed sealing film. Confirm film width, material and machine settings for each cup. Printed film may be an option for a smaller launch, subject to its own minimum order. This keeps the first order affordable while still looking professional.'
      }
    ],
    faqs: [
      { q: 'What is the MOQ for custom printed cups?', a: 'Confirm the minimum for each printed size and artwork with the factory. Launching fewer sizes can reduce the total quantity.' },
      { q: 'Can a small brand order below the MOQ?', a: 'Ask whether a smaller run is available for the selected model and design. Plain stock cups and printed film have separate minimums and compatibility requirements.' },
      { q: 'How do I keep my first order affordable?', a: 'Limit yourself to one or two core sizes on a shared caliber, and consider branding through printed sealing film after confirming film and lid fit for each size.' }
    ]
  },
  'smoothie-and-slush-cup-sizes-guide': {
    title: "Smoothie and Slush Cup Sizes Guide",
    description: "Compare listed PET and PP capacities for smoothie and slush menus using recipe fill and headspace.",
    date: "2026-09-06",
    dateModified: "2026-12-28",
    author: "Claropack Sourcing Advisor",
    excerpt: "Choose a smoothie or slush cup by testing the actual recipe volume, topping allowance and closure.",
    quickFacts: [
      {"label": "16 US fl oz", "value": "About 473 ml"},
      {"label": "20 US fl oz", "value": "About 591 ml"},
      {"label": "24 US fl oz", "value": "About 710 ml"}
    ],
    content: [
      {"type": "text", "h2": "Measure your serving size", "body": "A menu size may refer to the drink portion or the cup capacity. For a blended smoothie, measure the finished recipe and allow room for your intended topping or lid. For a slush, test the portion using your dispensing process and normal holding conditions."},
      {"type": "comparison", "h2": "Catalog starting points", "body": "These listed capacities are useful for sample selection. Verify usable fill with your recipe.", "table": {"head": ["Model", "Capacity", "Rim"], "rows": [["95-500 PET", "500 ml", "95 mm"], ["95-600 PET", "600 ml", "95 mm"], ["95-700 PET", "700 ml", "95 mm"], ["90-700 U PP", "700 ml", "90 mm"]]}},
      {"type": "text", "h2": "Check the topping and opening", "body": "If a smoothie includes a raised topping, request a dome option for the exact cup and check the available headroom. For a slush with a wide straw, verify the opening dimensions with your selected straw. Trial the filled cup in the carrier used for takeaway orders."},
      {"type": "text", "h2": "Plan the purchase", "body": "Compare carton quantities and the price of the complete cup and closure combination. Request written use conditions for the selected model. When the drink is dispensed cold, test the actual service process before committing to a large order."}
    ],
    faqs: [
      {"q": "Is 500 ml the same as 16 US fl oz?", "a": "16 US fl oz is about 473 ml. Check headspace and usable fill with a sample."},
      {"q": "How do I choose a dome lid?", "a": "Confirm the cup rim profile and test the lid with the topping and straw."}
    ]
  },

  'sustainable-cup-sourcing-guide': {
    title: 'Sustainable Cup Sourcing for Cafés and Distributors',
    description: 'Compare PLA, paper and recyclable plastic cups. Review certification questions, disposal routes and cost trade-offs before selecting a sustainable packaging line.',
    date: '2026-09-06',
    dateModified: '2026-12-28',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Eco-conscious buyers want greener cups without blowing the budget. Here is how PLA, paper and recyclable plastic compare, and what to verify before you place a sustainable cup order.',
    quickFacts: [
      { label: 'Compostable Option', value: 'PLA-lined paper / PLA cups' },
      { label: 'Recyclable Plastic', value: 'PET (widely recycled)' },
      { label: 'Best for Hot', value: 'PLA-lined paper' },
      { label: 'Best for Cold', value: 'PET or PLA cold cups' },
      { label: 'Key Question', value: 'Ask for food-grade & compostability docs' }
    ],
    content: [
      {
        type: 'text',
        h2: 'The Main Sustainable Cup Options',
        body: 'There is no single "green" cup — the right choice depends on your drink, your market and your disposal infrastructure. The three practical routes are: PLA (a plant-based bioplastic that is compostable in industrial facilities), PLA-lined paper (paper with a compostable lining instead of standard PE plastic), and conventional PET, which is not compostable but is one of the most widely recycled plastics. Understanding the trade-offs helps you set an honest sustainability message.'
      },
      {
        type: 'comparison',
        h2: 'Sustainable Cup Material Comparison',
        body: 'How the main options compare on end-of-life, temperature and typical use. Always confirm local disposal options with your market.',
        table: {
          head: ['Material', 'End of Life', 'Hot / Cold', 'Best For'],
          rows: [
            ['PLA cold cups', 'Industrially compostable', 'Cold only', 'Iced drinks, eco-first brands'],
            ['PLA-lined paper', 'Industrially compostable', 'Hot & warm', 'Coffee, hot tea'],
            ['PE-lined paper', 'Recyclable in some streams', 'Hot & warm', 'Budget hot cups'],
            ['PET plastic', 'Widely recyclable', 'Cold only', 'Clear cold drinks']
          ]
        }
      },
      {
        type: 'text',
        h2: 'What to Verify Before a Sustainable Order',
        body: 'Green claims carry real compliance risk, so verify before you print "compostable" on a cup. Ask your supplier for food-grade documentation and, for compostable claims, look for recognized certifications such as those covering industrial compostability. Confirm whether the cups need industrial composting (most PLA does) versus home composting, since this affects what you can honestly tell customers. For a deeper material breakdown, see our paper vs PLA cups comparison, and browse verified specs on the paper & PLA cups page before requesting a quote.'
      }
    ],
    faqs: [
      { q: 'Are PLA cups really compostable?', a: 'PLA is compostable in industrial composting facilities, not typically in home compost. Always state which is required so customers dispose of them correctly.' },
      { q: 'Is PET recyclable?', a: 'Yes. PET is one of the most widely accepted plastics in recycling streams, though acceptance still varies by local facility.' },
      { q: 'Which is greener, PLA or paper?', a: 'It depends on disposal infrastructure. PLA-lined paper is compostable where industrial composting exists; recyclable PET may be better where recycling is strong but composting is not.' },
      { q: 'What certification should I ask for?', a: 'Request food-grade documentation, and for compostable claims ask for recognized compostability certifications. Avoid unverified "eco" language on packaging.' }
    ]
  },
  'cafe-cup-buying-guide': {
    title: 'Cafe Cup Buying Guide: Materials, Lids, MOQ & Suppliers',
    description: 'A procurement guide for cafes choosing materials, lids, MOQ, custom printing and suppliers. Use the separate coffee cup sizes chart for 8oz, 12oz and 16oz sizing.',
    date: '2026-09-06',
    dateModified: '2026-12-28',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Opening or restocking a cafe? This guide walks through every cup decision — material, size, lid, MOQ and branding — and links to the detailed reference for each step.',
    quickFacts: [
      { label: 'Cold Drinks', value: 'Clear PET cups' },
      { label: 'Hot Drinks', value: 'PP cups or paper cups' },
      { label: 'Core Sizes', value: '12 / 16 / 22 oz' },
      { label: 'Typical Start MOQ', value: 'From 1,000 pcs (custom print)' },
      { label: 'Inventory Tip', value: 'Standardize one caliber' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Step 1: Choose Materials Before Sizes',
        body: 'Start by splitting your menu into cold and hot, then choose the material route. Cold drinks such as iced coffee, fruit tea and smoothies can use clear PET models; hot drinks need a verified PP or insulated paper route. This procurement page focuses on material and supplier decisions, while the separate coffee cup sizes chart covers 8oz, 12oz and 16oz sizing.'
      },
      {
        type: 'comparison',
        h2: 'Quick Decision Table',
        body: 'A shortcut for the most common cafe cup decisions.',
        table: {
          head: ['Need', 'Recommended', 'Reference'],
          rows: [
            ['Iced / clear drinks', 'PET cold cups', 'PET vs PP guide'],
            ['Hot drinks', 'PP or paper cups', 'Hot drink cup guide'],
            ['Right size', '12 / 16 / 22 oz', 'Bubble tea sizes chart'],
            ['Custom logo', 'Print from 1,000 pcs', 'Custom printed cups'],
            ['Small first order', 'One or two core sizes', 'Cup MOQ guide']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Step 2: Confirm Caliber, Lid and Sample Fit',
        body: 'After choosing the menu range, confirm the exact cup caliber, rim profile and closure setup. A nominal diameter or capacity alone does not prove lid compatibility. Request a physical cup-and-lid or sealing sample before approving the final purchase specification.'
      },
      {
        type: 'text',
        h2: 'Step 3: Prepare MOQ and Branding Questions',
        body: 'For a supplier inquiry, state the exact model, material, capacity, caliber, artwork status and destination market. MOQ, price, lead time, printing method and final packing configuration remain dependent on the selected product and are Pending factory confirmation; request written terms rather than assuming a universal threshold.'
      }
    ],
    faqs: [
      { q: 'What should a cafe ask a cup supplier first?', a: 'Share the material, exact model, capacity, caliber, artwork status and destination market, then request the drawing, sample and written commercial terms.' },
      { q: 'How do I confirm cup and lid compatibility?', a: 'Match the exact rim profile and caliber, then test the cup with the intended lid or sealing setup. Do not approve fit from capacity alone.' },
      { q: 'What is the minimum order for custom cups?', a: 'MOQ depends on the selected product, printing method, size and artwork. Treat the exact MOQ as Pending factory confirmation until the supplier confirms it in writing.' },
      { q: 'Where should cafe cup size questions go?', a: 'Use this page for procurement and supplier decisions. Use the separate coffee cup sizes chart for the 8oz, 12oz and 16oz size comparison.' }
    ]
  },
  'cup-custom-printing-methods-guide': {
    title: "Offset vs Screen Printing for Custom Cups",
    description: "Compare offset and screen printing for cup artwork. Review fine detail, color matching and production samples before placing an order.",
    date: "2026-09-09",
    author: "Claropack Branding Team",
    excerpt: "Use one design and the same cup model to compare print methods. Look at fine lines, solid areas and registration on a filled cup.",
    quickFacts: [
      {"label": "Starting point", "value": "Exact cup model"},
      {"label": "Artwork", "value": "Vector file and colors"},
      {"label": "Approval", "value": "Printed sample"}
    ],
    content: [
      {"type": "comparison", "h2": "Which method should I ask about?", "body": "Start with the feature that matters most to your brand. Fine lettering, a large solid mark and a shaded illustration each put different demands on a printer. Confirm which processes are available on the material and shape you selected.", "table": {"head": ["Design feature", "Ask about", "Sample check"], "rows": [["Simple spot color logo", "Screen printing", "Edges and ink coverage"], ["Multiple colors and fine details", "Offset printing", "Registration and small type"], ["Opaque artwork on clear plastic", "White backing options", "Contrast over the filled drink"]]}},
      {"type": "text", "h2": "Test the difficult part first", "body": "Provide a small section of the artwork at actual size, including your thinnest line and smallest lettering. Compare the proof under shop lighting with the darkest and lightest drinks you plan to serve. Rotate the cup to see where the artwork meets around the back."},
      {"type": "text", "h2": "Request a production plan", "body": "Ask for the maximum printable area, color count, setup charge and minimum for each model. Request a schedule covering proof approval, physical sampling, production and dispatch. Clarify when the quoted lead time starts."}
    ],
    faqs: [
      {"q": "How many colors can I print?", "a": "Send the artwork for process review. The available number of colors and the treatment of a white base depend on the equipment and model."},
      {"q": "Can I use the same file for two sizes?", "a": "Keep one master file and request a separate layout proof for each cup profile."}
    ],
    dateModified: "2026-12-28"
  },

  'pet-dessert-cups-sourcing-guide': {
    title:'PET Dessert Cups for Parfaits, Fruit and Tasting Portions',
    description:'Choose a takeaway dessert cup by measured portion, topping height and lid profile. Compare small PET cups with larger PP dessert and fruit buckets.',
    date:'2026-09-11', dateModified:'2026-12-28', author:'Claropack',
    excerpt:'Test the spoon, topping height and takeaway lid before choosing a cup for a tasting portion, parfait or fruit dessert.',
    intro:'Choose a dessert cup by the finished portion, including fruit, yogurt and toppings. Check that the spoon reaches the base and that the lid closes without crushing the top layer. Ask for an actual sample before committing to a print run.',
    content:[
      {h2:'Which format should you sample?',body:'A tasting portion may need a shallow cup. For layered parfaits, allow room for the top layer, spoon access and a lid. The following are formats to evaluate with your own recipe.',
        table:{head:['Portion','Starting point','First check'],rows:[
          ['Tasting sample','Ask about a small PET portion cup','Tray footprint and spoon width'],
          ['Individual parfait','400 Dessert Bucket PP, 400 mL','Lid clearance above the topping'],
          ['Cut fruit','109-500 Fruit Bucket PP, 500 mL','Piece size and usable opening'],
          ['Larger dessert','700 Dessert Bucket PP, 700 mL','Filled height and bag clearance']
        ]}},
      {h2:'Portion weight and cup volume are separate measurements',body:'A 250 g dessert can occupy different volumes depending on the recipe. Assemble three portions with the usual scoop. Measure the largest occupied volume and record the width and height of the topping before choosing a sample.'},
      {h2:'Compare the packaging needed for 2,400 servings',body:'The 400 mL dessert bucket packs 400 pieces per carton, giving six cartons. The 500 mL fruit bucket packs 240 pieces per carton, giving ten. Obtain carton dimensions and lid packs separately before comparing freight.'}
    ],
    faqs:[
      {q:'Should I use a dome lid for granola?',a:'Try the lid on the finished portion and inspect the top layer after takeaway handling. Ask for the drawing and internal clearance of the proposed lid.'},
      {q:'How do I request a custom dessert cup sample?',a:'Send your measured portion volume, topping height, closure style, number of designs, quantity and delivery destination.'}
    ]
  },
  'u-shape-pet-vs-pp-cups-comparison': {
    title: "U-Shape PET vs PP Cups Comparison",
    description: "Compare listed U-shape PET and injection PP models by dimensions, weight and carton count.",
    date: "2026-09-12",
    author: "Claropack Sourcing Advisor",
    excerpt: "Compare like-sized U-shape models using their actual catalog dimensions and plan a closure trial for each material.",
    quickFacts: [
      {"label": "Example rim", "value": "90 mm"},
      {"label": "Example capacity", "value": "500 ml"},
      {"label": "Cartons", "value": "PET 1,000 pcs, PP 500 pcs"}
    ],
    content: [
      {"type": "text", "h2": "Compare the complete models", "body": "For a cold beverage program, the 90-500 U PET and 90-500 U PP provide a useful starting pair. Both list 500 ml and a 90 mm rim. Their dimensions differ, so check your carrier and dispenser using physical samples."},
      {"type": "comparison", "h2": "Catalog comparison", "body": "The carton counts affect how many cartons you need for the same number of cups.", "table": {"head": ["Specification", "90-500 U PET", "90-500 U PP"], "rows": [["Height", "118 mm", "125 mm"], ["Base", "62 mm", "65 mm"], ["Listed weight", "13.5 g", "15 g"], ["Carton quantity", "1,000 pcs", "500 pcs"], ["Cartons for 5,000 cups", "5", "10"]]}},
      {"type": "text", "h2": "Evaluate the drink presentation", "body": "For a fruit tea launch, fill both samples with the same recipe. Compare the appearance of fruit layers under your shop lighting and check the handling experience with condensation. Ask the supplier for the intended temperature conditions and relevant product documents for each model."},
      {"type": "text", "h2": "Plan separate fit checks", "body": "A shared nominal rim does not establish a shared closure. Request the proposed lid or film for each cup and test it with your equipment. Compare landed cost using actual carton dimensions, freight and any printing requirements."}
    ],
    faqs: [
      {"q": "Which example has the shorter height?", "a": "The 90-500 U PET lists 118 mm, compared with 125 mm for the PP model."},
      {"q": "Can both use one lid?", "a": "Confirm the exact rim profiles and test the proposed lid on each model."}
    ],
    dateModified: "2026-12-28"
  },

  'pet-cup-printing-design-guide': {
    title: "PET Cup Artwork Guide for Clear Plastic Cups",
    description: "Prepare artwork for a tapered PET cup. Review print width, contrast, seams and sample approval with your exact model and drink.",
    date: "2026-09-12",
    author: "Claropack Design Team",
    excerpt: "Check a logo on a filled cup before approving the print. A mark that reads well over milk can disappear over iced coffee.",
    quickFacts: [
      {"label": "Source file", "value": "Vector artwork"},
      {"label": "Layout", "value": "Model-specific template"},
      {"label": "Test", "value": "Light and dark drinks"}
    ],
    content: [
      {"type": "comparison", "h2": "How to prepare artwork for a tapered cup", "body": "Ask for the template for your exact cup model. The rim, taper and available print height determine the placement. Keep a copy of the editable artwork and send the supplier a reference PDF showing the intended appearance.", "table": {"head": ["Part of design", "What to send", "What to review"], "rows": [["Logo", "Vector file and width", "Front alignment"], ["Small type", "Outlined text", "Readability at actual size"], ["Wrap", "Seam location", "Gap or overlap"], ["Colors", "Reference swatches", "White backing and contrast"]]}},
      {"type": "text", "h2": "Check curved text and the seam", "body": "Place a paper proof around a blank sample to review the approximate size and front position. Ask the printer to apply the required distortion correction. Compare the printed sample from the front, then rotate it to check where a wrap ends."},
      {"type": "text", "h2": "Approve the filled sample", "body": "Check a light drink and a dark drink under the same lighting. Record the approved model, file version, position and colors with a photo of the signed sample. Confirm the cost of proofing and the minimum quantity per design before scheduling production."}
    ],
    faqs: [
      {"q": "Can I use a flat rectangular logo file?", "a": "Send the original vector logo and let the printer adapt it to the model template. Check the final proof on the actual cup."},
      {"q": "Will white ink be needed?", "a": "Request a comparison with and without a white base where available. Judge the contrast over the intended beverage."}
    ],
    dateModified: "2026-12-28"
  },

  '90mm-injection-lid-selection-guide': {
    title: '90 mm Cup Lids for PP Cups: Flat Base vs U-Shape',
    description: 'Compare two 500 mL PP cups with 90 mm rims. Select a cup and closure to test, including the sealing film and machine setup.',
    date: "2026-09-13",
    author: "Claropack Technical Team",
    excerpt: 'The 90-500 Flat-Bottom PP and 90-500 U PP share a nominal 90 mm rim. Their heights differ by 10 mm. Check cup support in the holder and lid grip separately before switching shapes.',
    quickFacts: [
      {"label": "Example cup", "value": "90-500 Flat-Bottom PP"},
      {"label": "Alternative", "value": "90-500 U PP"},
      {"label": "Fit check", "value": "Physical cup and lid"}
    ],
    content: [
      {"type": "text", "h2": "Identify the exact cup", "body": "The 90 mm injection PP range includes flat-bottom, U-shape and other formats. Give the supplier the full model name and drawing. A nominal rim diameter alone cannot establish whether a proposed lid will engage correctly."},
      {"type": "comparison", "h2": "Compare cup samples", "body": "These two listed cups share a nominal rim and capacity. Check each with the proposed closure.", "table": {"head": ["Model", "Height", "Base", "Weight"], "rows": [["90-500 Flat-Bottom PP", "135 mm", "57 mm", "15 g"], ["90-500 U PP", "125 mm", "65 mm", "15 g"]]}},
      {"type": "text", "h2": "Choose around the drinking method", "body": "A flat lid may suit a drink without raised toppings. A dome can provide space above the rim, while a sip opening may suit a strawless service. Ask which versions are available for your exact PP cup. The catalog also lists PET lids, so confirm material and fit for the selected item."},
      {"type": "text", "h2": "Trial the full combination", "body": "Check engagement around the rim on filled samples and observe opening and handling during normal service. If you use sealing film, provide the machine model and request a confirmed film pairing. Record the approved cup and closure codes for repeat orders."}
    ],
    faqs: [
      {"q": "Are all 90 mm lids interchangeable?", "a": "No. Confirm the rim profile and test each proposed lid with the exact cup."},
      {"q": "Are 90 mm PP lids listed here?", "a": "Lid material and availability need confirmation for the selected cup. The catalog includes a 90 mm PET sip lid listing."}
    ],
    dateModified: "2026-12-30"
  },

  'starbucks-vs-dunkin-iced-cup-sizes': {
    title: "Starbucks vs Dunkin Iced Coffee Sizes in oz and mL",
    description: "Compare US iced coffee sizes at Starbucks and Dunkin. Convert fluid ounces to mL and test an independent café recipe before choosing a takeaway cup.",
    date: "2026-09-13",
    author: "Claropack Sourcing Advisor",
    excerpt: "Starbucks Grande and Dunkin Small both list 16 US fl oz for iced coffee. Measure the finished drink, including ice, before choosing a cup for your own menu.",
    quickFacts: [
      {"label": "16 US fl oz", "value": "About 473 mL"},
      {"label": "24 US fl oz", "value": "About 710 mL"},
      {"label": "30 US fl oz", "value": "About 887 mL"},
      {"label": "32 US fl oz", "value": "About 946 mL"}
    ],
    content: [
      {"type": "comparison", "h2": "Which iced coffee sizes match?", "body": "The US menus share two volumes under different names. This comparison uses the published iced coffee sizes for each chain. Millilitres are rounded to the nearest whole number. Other drinks and markets can differ.", "table": {"head": ["US fl oz", "Approx. mL", "Starbucks", "Dunkin"], "rows": [["12", "355", "Tall", "—"], ["16", "473", "Grande", "Small"], ["24", "710", "Venti", "Medium"], ["30", "887", "Trenta", "—"], ["32", "946", "—", "Large"]]}},
      {"type": "text", "h2": "How much room should I leave for the lid?", "body": "Start by measuring the entire drink with a standard scoop of ice and any foam. If the finished portion occupies 473 mL and you allow 20 mL of headspace for a trial, you need at least 493 mL by that measurement. Check a 500 mL sample with the chosen lid. The 20 mL allowance is an example and will vary by recipe."},
      {"type": "text", "h2": "Which cup should I sample?", "body": "The 98-500 A PET and 98-500 B PET have the same listed volume but stand 126 and 121 mm tall. Try the shorter cup under a low dispenser. For a full 24 fl oz portion, even a 700 mL cup falls short before allowing any space under the lid. Check a larger model and its matching closure."},
      {"type": "text", "h2": "How to specify your own order", "body": "Send your measured fill, lid choice, holder dimensions and quantity for each size. These menu comparisons provide volume references only. They do not identify the brands’ suppliers, tooling or cup designs."}
    ],
    faqs: [
      {"q": "Is a Dunkin Medium the same volume as a Starbucks Grande?", "a": "For iced coffee in the US, Dunkin Medium is 24 fl oz and Starbucks Grande is 16 fl oz. Starbucks Venti iced coffee is the 24 fl oz comparison."},
      {"q": "Can two 16 fl oz drinks use the same lid?", "a": "Check the cup model and rim profile. A serving size alone cannot establish lid fit."}
    ],
    sources: [["Starbucks US iced coffee sizes", "https://www.starbucks.com/menu/product/2123863/iced"], ["Dunkin US Original Blend iced coffee sizes", "https://www.dunkindonuts.com/menu/categories/iced-coffee-cold-brew-espresso/coffee/original-blend-iced-coffee/"]],
    dateModified: "2026-12-28"
  },

  'custom-cup-printing-cost-guide': {
    title: "How Much Does Custom Cup Printing Cost?",
    description: "Compare two printed cup quotes by separating artwork setup, cup price, samples and delivery. See how the cost per cup changes on a repeat order.",
    date: "2026-09-13",
    author: "Claropack Finance Team",
    excerpt: "Ask for setup costs separately from the printed unit price. The cheaper price per cup can cost more on a short run.",
    quickFacts: [
      {"label": "Order basis", "value": "Per design and size"},
      {"label": "First run", "value": "Include setup and proofs"},
      {"label": "Repeat order", "value": "Confirm reuse terms"}
    ],
    content: [
      {"type": "comparison", "h2": "How to compare two print quotes", "body": "For the same cup, artwork and delivery terms, add every quoted charge and divide by the number of usable cups. These hypothetical US dollar figures illustrate the calculation. They exclude lids, freight and taxes and do not represent a Claropack offer.", "table": {"head": ["Item", "Quote A", "Quote B"], "rows": [["Printed unit price", "$0.10", "$0.08"], ["Setup charge", "$40", "$100"], ["Total for 2,000 cups", "$240", "$260"], ["Total for 5,000 cups", "$540", "$500"]]}},
      {"type": "text", "h2": "Where does the price change?", "body": "In this example the two quotes meet at 3,000 cups. Quote B saves two cents per cup but adds $60 in setup. That saving only covers the extra setup after 3,000 units. Check whether the supplier accepts the planned volume for each cup size."},
      {"type": "text", "h2": "What to ask before a reorder", "body": "Request written terms for plate storage, artwork changes, changes in cup profile and the period for which the setup remains reusable. Ask for separate costs for a digital proof, a printed sample and delivery."},
      {"type": "text", "h2": "Prepare a comparable request", "body": "Attach one artwork file with the target print width and colors. List quantities separately for each cup model. Ask for the same sample requirements, packing and delivery destination on both quotes."}
    ],
    faqs: [
      {"q": "Are repeat orders free of setup charges?", "a": "Confirm reuse and storage terms with the supplier. A change of artwork, process or cup size can require new setup."},
      {"q": "Can I combine different designs for the minimum quantity?", "a": "Ask for the minimum by model and artwork. Get written confirmation before combining quantities."}
    ],
    dateModified: "2026-12-28"
  },

  'pet-cup-recycling-sustainability-guide': {
    title: "PET Cup Recycling and What Code 1 Tells Buyers",
    description: "Check local acceptance of PET drink cups and lids before approving artwork. Learn what to request when you compare recycled-content options.",
    date: "2026-09-14",
    author: "Claropack Sustainability Team",
    excerpt: "PET resin code 1 identifies the plastic. Before adding disposal instructions to a cup, check whether the local collector takes that particular cup format.",
    quickFacts: [
      {"label": "Cup", "value": "Check the exact format"},
      {"label": "Lid", "value": "Review separately"},
      {"label": "Artwork", "value": "Confirm the collection route"}
    ],
    content: [
      {"type": "comparison", "h2": "Can customers recycle the cup locally?", "body": "The US Environmental Protection Agency advises checking which plastics the local program accepts. Ask about the type of container as well as the resin. A list of accepted beverage bottles may leave open the question of clear cold cups.", "table": {"head": ["Component", "What to identify", "Question for the collector"], "rows": [["Drink cup", "Resin and cup format", "Are these cups accepted here?"], ["Lid", "Material and shape", "Should the lid stay on or come off?"], ["Sleeve or label", "Material and adhesive", "Must it be removed?"], ["Film", "Flexible seal", "Is separate collection available?"]]}},
      {"type": "text", "h2": "Check the actual place of disposal", "body": "For a café chain, confirm how the waste contractor handles the bins at each location. A customer carrying a drink home may use a different local service. Keep a record of the accepted items and the date of the check before approving regional artwork."},
      {"type": "text", "h2": "How to ask about recycled content", "body": "Request the proposed material grade and the documented recycled fraction for the exact model. Specify whether the percentage refers to the cup body or the whole pack. Check the supporting evidence for intended food contact separately and confirm availability and commercial terms."}
    ],
    faqs: [
      {"q": "Does code 1 guarantee curbside collection?", "a": "No. Ask the local recycling provider whether it accepts this type of cup."},
      {"q": "Can I order a recycled-content version?", "a": "Send your target percentage, destination and cup specification. Request written confirmation of the material and supporting records before approving a claim."}
    ],
    sources: [["US EPA guidance on recycling common plastics", "https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables"]],
    dateModified: "2026-12-28"
  },

  '80mm-caliber-high-foot-injection-cups': {
    title: "80mm Injection PP Cups for Drink Service and Counter Clearance",
    description: "Compare 80mm injection PP cup dimensions for counter clearance, sample handling and drink service.",
    date: "2026-09-14",
    dateModified: "2026-12-28",
    author: "Claropack Engineering",
    excerpt: "The 80mm injection PP models have different heights and bases. Use their dimensions to check counter clearance and handling with your actual serving setup.",
    quickFacts: [
      {"label": "Rim", "value": "80 mm"},
      {"label": "Listed heights", "value": "123 and 161 mm"},
      {"label": "Carton quantity", "value": "500 pcs per model"}
    ],
    content: [
      {"type": "text", "h2": "Check Space Around the Cup", "body": "For a narrow counter or a dispenser, measure the opening and the vertical space available for placing and removing a cup. Include the lid height and the movement of your hand. The taller option needs more vertical clearance. Check your equipment drawing and try a physical sample before setting the workstation layout."},
      {"type": "comparison", "h2": "80mm Models for Clearance Planning", "body": "The catalog lists injection PP models at this caliber. Confirm the final drawing for any foot profile or tooling detail needed for your application.", "table": {"head": ["Model", "Capacity", "Rim × height × base", "Weight", "Carton"], "rows": [["80-360 Injection PP", "360 ml", "80 × 123 × 52 mm", "13 g", "500 pcs"], ["80-500 Injection PP", "500 ml", "80 × 161 × 57 mm", "20 g", "500 pcs"]]}},
      {"type": "text", "h2": "Trial the Menu and Carrier", "body": "For a tea or layered drink, prepare the intended recipe in each sample and check the fill line, topping space and lid seating. Compare the base with the carrier opening and observe how the filled cup sits during a carry trial. Ask for the exact lid pairing, available finish and written temperature limits for your use. Include the equipment model, order quantity and any drawing requirements in the inquiry."},
      {"type": "text", "h2": "Record the Clearance Measurements", "body": "Measure from the counter surface to the lowest obstruction and allow room for lifting the filled cup out. Check the opening width at the point where the rim passes through. Record the equipment model and a photo of the trial position so the supplier can review the same setup."}
    ],
    faqs: [
      {"q": "Are these listed as high-foot models?", "a": "The catalog names them Injection PP. Request a drawing to confirm the base profile if a high-foot shape is required."},
      {"q": "Can I use the same lid on both?", "a": "Confirm the rim profile and test the selected lid on both samples before ordering."}
    ]
  },

  '78mm-pet-cups-5-5oz-8oz-selection-guide': {
    title: "78mm PET Cups for 5.5oz to 8oz Menus",
    description: "Check a 78 mm PET cup reference against drawings and measured servings, with practical guidance for small cold drink and dessert menus.",
    date: "2026-09-15",
    author: "Claropack Sourcing Advisor",
    excerpt: "If your existing packaging says 78 mm, verify the rim and fill volume before sourcing. A nominal size alone cannot establish a replacement.",
    quickFacts: [
      {"label": "Reference rim", "value": "78 mm"},
      {"label": "Menu range", "value": "5.5 to 8oz"},
      {"label": "Catalog check", "value": "78 mm unverified"},
      {"label": "Sample check", "value": "Rim and fill line"}
    ],
    content: [
      {"type": "text", "h2": "Verify the original cup", "body": "Measure the outer rim across the top and record the base and height. Check whether the stated ounces refer to fluid volume. The current catalog reviewed here does not list a 78 mm PET model, so request confirmation before specifying that size."},
      {"type": "comparison", "h2": "Small cup reference points", "body": "These listed 90 mm models illustrate capacity choices only. They are not verified replacements for a 78 mm cup.", "table": {"head": ["Model", "Rim", "Capacity", "Height"], "rows": [["90-260 PET", "90 mm", "260 ml", "79 mm"], ["90-300 PET", "90 mm", "300 ml", "89 mm"]]}},
      {"type": "text", "h2": "Check the serving format", "body": "For a small fruit portion, measure the fruit and liquid together. For a cold beverage, record ice and the fill line. If an existing lid must be retained, send its drawing or sample and request a fit check."},
      {"type": "text", "h2": "Prepare the inquiry", "body": "Include the original cup photo, dimensions, target volume and order quantity. Ask for the exact model drawing and a sample of the proposed closure before committing to a run."}
    ],
    faqs: [
      {"q": "Is a 78 mm PET cup listed here?", "a": "The current catalog does not verify a 78 mm PET model. Ask for confirmation of the exact specification."}
    ],
    dateModified: "2026-12-28"
  },

  '93mm-pet-cups-9oz-12oz-selection-guide': {
    title: "93mm PET Cups for 9oz to 12oz Selection",
    description: "Verify a 93 mm PET cup reference for 9oz to 12oz cold servings and compare listed nearby sizes for planning only.",
    date: "2026-09-17",
    author: "Claropack Sourcing Advisor",
    excerpt: "A 93 mm reference needs a drawing and measured capacity. The listed 92 mm examples below help frame a volume discussion and require separate fit verification.",
    quickFacts: [
      {"label": "Reference rim", "value": "93 mm"},
      {"label": "Menu range", "value": "9 to 12oz"},
      {"label": "Catalog check", "value": "93 mm unverified"},
      {"label": "Listed example", "value": "92 mm"}
    ],
    content: [
      {"type": "text", "h2": "Identify the rim first", "body": "The catalog reviewed here does not list a 93 mm PET model. Measure the outer rim of the original cup and check its drawing. A one millimetre difference can matter to a closure. Keep the original lid specification with the sample."},
      {"type": "comparison", "h2": "Capacity references only", "body": "The 92 mm catalog examples show distinct volumes and heights. They are not confirmed substitutes for a 93 mm cup.", "table": {"head": ["Model", "Capacity", "Height", "Base"], "rows": [["92-260 PET", "260 ml", "71 mm", "55 mm"], ["92-340 PET", "340 ml", "91 mm", "58 mm"], ["92-350 PET", "350 ml", "80 mm", "67 mm"]]}},
      {"type": "text", "h2": "Choose a serving target", "body": "Prepare the 9oz and 12oz recipes separately. Note the volume of ice, fruit or syrup and the space needed beneath the lid. Compare the base with your carrier opening."},
      {"type": "text", "h2": "Request a matched sample", "body": "Send the measured rim, original lid and target fill line to the supplier. Ask for written confirmation of the model and closure pairing before placing a bulk order."}
    ],
    faqs: [
      {"q": "Will a 92 mm lid fit a 93 mm cup?", "a": "Fit is unverified. Check the actual rim profiles and test the intended cup and lid together."}
    ],
    dateModified: "2026-12-28"
  },

  'pet-cup-size-comparison-78mm-93mm': {
    title: "78mm vs 93mm PET Cup Size Comparison",
    description: "Compare 78 mm and 93 mm PET cup references for menu planning, including measurements to verify and catalog size limitations.",
    date: "2026-09-17",
    author: "Claropack Sourcing Advisor",
    excerpt: "Rim references help organize a size comparison. Confirm both original drawings before assigning capacities or ordering lids.",
    quickFacts: [
      {"label": "First reference", "value": "78 mm"},
      {"label": "Second reference", "value": "93 mm"},
      {"label": "Difference", "value": "15 mm nominal"},
      {"label": "Catalog status", "value": "Both unverified"}
    ],
    content: [
      {"type": "text", "h2": "Compare the actual samples", "body": "Neither rim is verified as a current PET catalog model in the material reviewed here. Measure outer rim, height and base on both samples. Record brim capacity and practical fill volume separately."},
      {"type": "comparison", "h2": "What to record", "body": "Use this worksheet when discussing the two references with your supplier.", "table": {"head": ["Check", "78 mm reference", "93 mm reference"], "rows": [["Outer rim", "Measure sample", "Measure sample"], ["Height and base", "Record both", "Record both"], ["Serving volume", "Measure recipe", "Measure recipe"], ["Closure", "Identify lid code", "Identify lid code"]]}},
      {"type": "text", "h2": "Plan the menu range", "body": "For a small portion and a larger iced drink, make each recipe and record the filled weight and headspace. A wider opening can change the portion appearance. Check whether each cup fits the same carrier and dispensing area."},
      {"type": "text", "h2": "Use catalog examples carefully", "body": "The listed 90-260 PET is 260 ml with a 90 mm rim. It can inform a discussion of capacity, but it has no verified fit with either reference. Request model-specific drawings and matching closures."}
    ],
    faqs: [
      {"q": "Can both sizes use one lid?", "a": "Do not assume shared fit. The nominal rim references differ by 15 mm and each closure needs verification."}
    ],
    dateModified: "2026-12-28"
  },

  '95mm-pet-cups-16oz-22oz-selection-guide': {
    title: "95mm PET Cups for 16oz to 22oz Cold Drinks",
    description: "Compare 95 mm PET cold cup models at 500, 600 and 700 ml for a 16oz to 22oz menu, with height and carton planning details.",
    date: "2026-09-18",
    author: "Claropack Sourcing Advisor",
    excerpt: "The 95 mm PET range includes 500, 600 and 700 ml examples. Match the actual recipe and closure clearance to the chosen model.",
    quickFacts: [
      {"label": "Rim", "value": "95 mm"},
      {"label": "Listed volumes", "value": "500 to 700 ml"},
      {"label": "Height range", "value": "126 to 157 mm"},
      {"label": "Carton", "value": "1,000 pcs"}
    ],
    content: [
      {"type": "text", "h2": "Start with the recipe", "body": "For a 16oz to 22oz menu, measure the finished drink including ice and toppings. Confirm whether the menu size describes the fill or the nominal cup. Leave space for the selected lid and test the drink at the pickup station."},
      {"type": "comparison", "h2": "Three 95 mm PET options", "body": "All three examples list the same rim size. Their heights and bases vary.", "table": {"head": ["Model", "Capacity", "Height", "Base", "Weight"], "rows": [["95-500 PET", "500 ml", "126 mm", "60 mm", "13.5 g"], ["95-600 PET", "600 ml", "144 mm", "63 mm", "16 g"], ["95-700 PET", "700 ml", "157 mm", "64 mm", "16.5 g"]]}},
      {"type": "text", "h2": "Check the counter", "body": "The 700 ml cup is 31 mm taller than the 500 ml model. Measure dispenser clearance and try the base in your carrier. Confirm lid fit with the exact model even when rim markings match."},
      {"type": "text", "h2": "Order by model", "body": "Each listed model packs 1,000 pieces per carton. Split your forecast by size and request matching lid quantities. Record approved samples and model codes for repeat orders."}
    ],
    faqs: [
      {"q": "Is 500 ml suitable for 16oz?", "a": "It is a useful sample starting point for a 16oz menu. Verify the intended fluid measure, ice and closure headspace with your recipe."}
    ],
    dateModified: "2026-12-28"
  },

  '95mm-pet-pp-menu-planning-guide': {
    title: "95mm PET and PP Cups for Menu Planning",
    description: "Compare 95 mm PET and injection PP catalog examples for cold drink menus, including dimensions, weights and sample checks.",
    date: "2026-09-20",
    author: "Claropack Sourcing Advisor",
    excerpt: "Choose a model for each recipe and confirm the closure separately for PET and PP. The 500 ml examples differ in height and base.",
    quickFacts: [
      {"label": "PET example", "value": "95-500 PET"},
      {"label": "PP example", "value": "95-500 U PP"},
      {"label": "Shared rim", "value": "95 mm"},
      {"label": "Closure", "value": "Verify by model"}
    ],
    content: [
      {"type": "text", "h2": "Map materials to recipes", "body": "For a cold drink menu, record the desired appearance, serving volume and closure method. Review the technical specification for the selected material and intended use. For any warm filling, request written temperature guidance."},
      {"type": "comparison", "h2": "500 ml model comparison", "body": "The two examples share a nominal rim. Their geometry and carton quantities differ.", "table": {"head": ["Specification", "95-500 PET", "95-500 U PP"], "rows": [["Height", "126 mm", "112 mm"], ["Base", "60 mm", "70 mm"], ["Weight", "13.5 g", "15 g"], ["Carton", "1,000 pcs", "500 pcs"]]}},
      {"type": "text", "h2": "Trial the service process", "body": "Place filled samples in your carrier and check clearance under the machine. For film sealing, provide the cup model, film specification and machine details. Confirm settings with the supplier and trial the seal."},
      {"type": "text", "h2": "Budget by menu item", "body": "For 2,000 cups the listed PET model represents two cartons and the PP model four. Request prices on the same piece quantity and include closure costs and freight in the comparison."}
    ],
    faqs: [
      {"q": "Can PET and PP use the same film?", "a": "Confirm the film and cup material pairing with the supplier and run a sample trial."}
    ],
    dateModified: "2026-12-28"
  },

  '74mm-pet-dessert-cups-sourcing-guide': {
    title:'74 mm PET Dessert Cup 74-7401: 3 oz Drawing Checks',
    description:'Check the historical 74-7401 PET tasting cup reference and the dimensions, lid code and packing details to reconfirm before a repeat order.',
    date:'2026-09-21', dateModified:'2026-12-28', author:'Claropack',
    excerpt:'Reordering a small 3 oz cup? Compare the 74-7401 reference with an approved sample and request the current rim drawing.',
    intro:'74-7401 appears in an earlier Claropack specification. It is absent from the current PET comparison table. Use the reference below to identify a past order and ask the factory to confirm availability, dimensions and carton packing.',
    content:[
      {h2:'Previous 74-7401 reference',table:{head:['Specification','Earlier listing','Reconfirm'],rows:[
        ['Rim and volume','74 mm, 3 US fl oz','Outer diameter, rim profile and fill line'],
        ['Height and base','39 mm high, 52 mm base','Check against your tray or holder'],
        ['Weight and carton','3.8 g, 2,000 pieces','Current tolerance, pack and box dimensions']
      ]}},
      {h2:'Matching an existing lid',body:'Send the code on your lid sleeve and photographs of the side profile. Compare the rim drawing with your original sample. Request a trial pair and check seating around the full rim, clearance above the dessert and retention after handling.'},
      {h2:'What to include in a repeat order',body:'Reference the prior cup and lid codes. Add the number of pieces, print requirements and delivery destination. Ask the supplier to flag any change to tooling or carton packing before you approve the order.'}
    ],
    faqs:[
      {q:'How many mL are in 3 US fluid ounces?',a:'About 89 mL. The usable fill volume depends on the cup and lid.'},
      {q:'Are 2,000 cups the minimum order?',a:'The earlier listing described a carton count. Request the current minimum for the specific cup and artwork.'}
    ]
  },
  '92mm-square-injection-pp-cups-selection-guide': {
    title: '92 mm Square PP Cups: Sizes, Weights and Lid Checks',
    description: 'Compare the 92mm square injection-molded PP cup models by capacity, height, base diameter, and weight using Claropack catalog specifications.',
    date: '2026-09-22',
    dateModified: '2026-12-28',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Compare four 92 mm square models and check the current dimensions, cup weight and fill volume before requesting a trial.',
    quickFacts: [
      { label: 'Unique Format', value: '92mm Square Injection PP' },
      { label: 'Confirmed catalog capacities', value: '500, 760 and 960 mL' },
      { label: 'Capacity to confirm', value: '92-650 Square PP' },
      { label: 'Carton count', value: '500 pieces each' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why Brands Choose Square Formats',
        body: 'Square-profile cups provide an immediate visual differentiation on the shelf and in the hand. While traditional boba and tea menus rely on round or U-shape formats, the 92mm square series is often selected for premium juice programs, dessert-heavy drinks, and limited-edition seasonal releases. Use the catalog specifications to ensure the chosen height fits your delivery and filling equipment.'
      },
      {
        type: 'comparison',
        h2: '92mm Square PP Catalog Reference',
        body: 'The following values are transcribed directly from the injection PP category table. Confirm final drawings and any custom configuration with the factory.',
        table: {
          head: ['Model', 'Caliber', 'Capacity', 'Height', 'Base', 'Weight'],
          rows: [
            ...squareSpecs
          ]
        }
      },
      {
        type: 'text',
        h2: 'Use Base Diameter for Cup Holder Planning',
        body: 'The 92-500 Square PP has a listed 76 mm base dimension. The other three have a 65 mm base dimension. Check the dispenser and carrier with the actual profile and confirm the lid drawing separately.'
      },
      {
        type: 'text',
        h2: 'What to Put in the Supplier Request',
        body: 'Send the complete model code, the intended serving volume and your current lid or film details. For 92-650 Square PP, ask for the measured capacity before confirming artwork.'
      }
    ],
    faqs: [
      { q: 'Do square cups use standard 92mm round lids?', a: 'Lids for square cups must be verified for fit. While the nominal caliber is 92mm, always confirm the matching square-fit lid model with the supplier before ordering.' },
      { q: 'Can I use the 960 mL square cup for hot drinks?', a: 'Request written confirmation covering the exact cup, closure, filling temperature and holding time.' },
      { q: 'What is the weight of 92-650 Square PP?', a: 'The listed weight is 28 g. Its capacity is pending factory confirmation.' }
    ]
  },
  '107mm-pet-jumbo-cups-30oz-32oz-guide': {
    title: "107mm PET Jumbo Cups for 30oz and 32oz Menus",
    description: "Compare the two 107 mm, 1,000 ml PET cup profiles and check fill volume, base fit and closure before ordering jumbo cold cups.",
    date: "2026-09-23",
    author: "Claropack Sourcing Advisor",
    excerpt: "A 107 mm rim can frame a large cold drink or dessert. The two listed 1,000 ml profiles have different bases, so check your holder and closure with samples.",
    quickFacts: [
      {"label": "Listed capacity", "value": "1,000 ml"},
      {"label": "Rim", "value": "107 mm"},
      {"label": "Base options", "value": "72 or 63 mm"},
      {"label": "Carton", "value": "600 pcs"}
    ],
    content: [
      {"type": "text", "h2": "Size the finished drink", "body": "For a 30oz or 32oz menu, establish whether the label refers to liquid served or the cup size. Ice, fruit and toppings occupy space. Measure your recipe in millilitres and leave room for the closure. The listed 1,000 ml size is a starting point for a sample trial."},
      {"type": "comparison", "h2": "Two 107 mm profiles", "body": "Both catalog profiles have the same height and listed weight. Their bases differ by 9 mm.", "table": {"head": ["Model", "Height", "Base", "Weight"], "rows": [["107-1000 PET A", "178 mm", "72 mm", "20.5 g"], ["107-1000 PET B", "178 mm", "63 mm", "20.5 g"]]}},
      {"type": "text", "h2": "Check the serving station", "body": "Measure the opening of your carrier and the clearance under the dispenser. Place filled samples in the holder and check stability during normal handling. Request the matching closure for the exact model and confirm the rim profile."},
      {"type": "text", "h2": "Plan the order", "body": "At 600 pieces per carton, 3,000 cups represent five cartons before any allowance for samples or waste. Confirm carton dimensions and the quantity of matching lids when requesting a quote."}
    ],
    faqs: [
      {"q": "Does 107 mm identify the capacity?", "a": "It identifies the nominal rim size. Both listed examples have a 1,000 ml capacity."}
    ],
    dateModified: "2026-12-28"
  },

  '95mm-round-injection-pp-cups-selection-guide': {
    title: "95mm Round Injection PP Cups Selection Guide",
    description: "Compare 95 mm round injection PP cup formats, dimensions and carton counts for beverage sourcing.",
    date: "2026-09-24",
    author: "Claropack Sourcing Advisor",
    excerpt: "The 95 mm PP range includes flat-bottom and U-shape formats. Compare the complete model rows before selecting a sample.",
    quickFacts: [
      {"label": "Rim reference", "value": "95 mm"},
      {"label": "500 ml formats", "value": "Flat-bottom and U-shape"},
      {"label": "Carton reference", "value": "500 pcs for listed models"}
    ],
    content: [
      {"type": "text", "h2": "Start with the cup format", "body": "For a drinks program using a 95 mm nominal rim, compare the shape and available space on your counter. The 95-500 Flat-Bottom PP and 95-500 U PP both list 500 ml. Their heights and base dimensions differ, which matters when checking a carrier or dispenser."},
      {"type": "comparison", "h2": "Compare the catalog rows", "body": "Use these listed dimensions and weights to shortlist samples. Confirm the final drawing before ordering.", "table": {"head": ["Model", "Height", "Base", "Weight"], "rows": [["95-500 Flat-Bottom PP", "120 mm", "60 mm", "14.5 g"], ["95-500 U PP", "112 mm", "70 mm", "15 g"], ["95-650 Flat-Bottom PP", "150 mm", "60 mm", "18 g"], ["95-750 Flat-Bottom PP", "162 mm", "65 mm", "22 g"]]}},
      {"type": "text", "h2": "Check the service setup", "body": "Fill a sample to your recipe line with the intended ice and toppings. Check the lid opening, rim engagement and carrier clearance during a normal handoff. For film sealing, share the machine model and request a trial with the selected cup and film."},
      {"type": "text", "h2": "Prepare the purchase request", "body": "The listed models pack 500 pieces per carton. For a trial of 5,000 cups, that suggests ten cartons before any packing changes. Confirm carton dimensions, printing, minimum order quantity and intended temperature conditions with the supplier."}
    ],
    faqs: [
      {"q": "Does every 95 mm lid fit?", "a": "Confirm the rim profile and test the selected lid on the exact cup."},
      {"q": "Which model has the wider base?", "a": "The 95-500 U PP lists a 70 mm base and the 95-500 Flat-Bottom PP lists 60 mm."}
    ],
    dateModified: "2026-12-28"
  },

  '117mm-pet-cup-sizes-330ml-1000ml': {
    title: '117mm PET Cup Size Chart: 330ml to 1,000ml | Claropack',
    description: 'Compare six listed 117mm PET cup models by capacity, dimensions, weight and carton quantity. Use the catalog rows to plan samples and confirm lid fit.',
    date: '2026-10-08',
    dateModified: '2026-12-28',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Six 117mm PET catalog rows span 330ml to 1,000ml. Compare their dimensions and weights before requesting drawings and matching-lid samples.',
    quickFacts: [
      { label: 'Catalog series', value: '117mm PET cups' },
      { label: 'Listed capacities', value: '330 / 430 / 480 / 550 / 750 / 1,000ml' },
      { label: 'Listed weights', value: '10.5 / 13.5 / 14.5 / 16 / 22.5 / 24g' },
      { label: 'Carton quantity', value: '500 pcs per listed model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why Compare the Full 117mm PET Cup Row?',
        body: 'The 117mm PET series in the current Claropack product catalog includes six capacities. A shared nominal caliber does not mean that height, base dimension or weight is the same. Choose a model by copying its full specification row into your sourcing request, then ask for the final drawing and a physical sample. These catalog values are references, not a guarantee of lid or sealing-machine compatibility.'
      },
      {
        type: 'comparison',
        h2: '117mm PET Cup Catalog Specifications',
        body: 'Dimensions are reproduced in the same three-value order shown in the PET product catalog. Request a final drawing to confirm which measurement corresponds to each part of the cup and to verify tolerances.',
        table: {
          head: ['Model', 'Caliber', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['117-330 PET', '117 mm', '330 ml', '117 × 47 × 98 mm', '10.5 g', '500 pcs'],
            ['117-430 PET', '117 mm', '430 ml', '117 × 59 × 95 mm', '13.5 g', '500 pcs'],
            ['117-480 PET', '117 mm', '480 ml', '117 × 70 × 94 mm', '14.5 g', '500 pcs'],
            ['117-550 PET', '117 mm', '550 ml', '117 × 78 × 93 mm', '16 g', '500 pcs'],
            ['117-750 PET', '117 mm', '750 ml', '117 × 108 × 92 mm', '22.5 g', '500 pcs'],
            ['117-1000 PET', '117 mm', '1,000 ml', '117 × 148 × 82 mm', '24 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'How to Shortlist the Right Capacity',
        body: 'Start with your intended fill volume, then compare the catalog dimensions and weight for the matching row. For example, the 117-330 PET row lists 330ml, 10.5g and 117 × 47 × 98mm; the 117-1000 PET row lists 1,000ml, 24g and 117 × 148 × 82mm. Do not treat these values as fill-line, carrier or lid-fit approvals. Check the physical sample against your serving and packaging setup.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Include the exact model code, capacity, catalog dimensions, weight and 500-piece carton reference in your inquiry. Ask for a final drawing, rim-profile and lid samples. Temperature rating, food-contact documents for your destination, printing method, minimum order quantity, lead time and sealing-film compatibility are Pending factory confirmation. Compare the full PET range on the PET Cold Cups product page before requesting a quotation.'
      }
    ],
    faqs: [
      { q: 'What 117mm PET capacities are listed?', a: 'The current product catalog lists 330, 430, 480, 550, 750 and 1,000ml models in the 117mm PET series.' },
      { q: 'Is the carton quantity the same across these six rows?', a: 'Each of the six listed 117mm PET rows shows 500 pieces per carton. Confirm the final packing configuration for the chosen model and order.' },
      { q: 'Can one 117mm lid fit every model?', a: 'A shared nominal caliber does not prove a compatible rim profile. Exact lid fit and any sealing-film or machine fit are Pending factory confirmation; test the selected cup and lid together.' },
      { q: 'Are these cups approved for hot drinks?', a: 'The supplied PET catalog does not state a verified temperature rating for these models. Temperature use is Pending factory confirmation.' }
    ]
  },
  '90mm-flat-bottom-injection-pp-cup-size-chart': {
    dateModified: "2026-12-28",
    title: '90mm Flat-Bottom Injection PP Cup Size Chart | Claropack',
    description: 'Compare six 90mm flat-bottom injection PP cup models from 360ml to 1,000ml using catalog dimensions, weight and carton counts. Confirm final fit before ordering.',
    date: '2026-10-08',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The 90mm flat-bottom PP catalog lists multiple capacities, but weights and carton quantities differ. Compare six clear specification rows before requesting samples.',
    quickFacts: [
      { label: 'Catalog format', value: '90mm flat-bottom injection PP cup' },
      { label: 'Compared capacities', value: '360 / 400 / 500 / 600 / 700 / 1,000ml' },
      { label: 'Listed weights', value: '10.5 / 13 / 15 / 17 / 22 / 33g' },
      { label: 'Carton quantities', value: '500 pcs; 1,000ml model: 250 pcs' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why the Full Model Row Matters',
        body: 'All six models below belong to the 90mm flat-bottom injection PP series in the supplied product catalog. The shared nominal caliber is only a starting point: capacity, catalog dimensions, weight and carton count vary by model. Compare the full row rather than ordering by rim size alone. The figures are catalog references; request the final drawing and sample before confirming an order.'
      },
      {
        type: 'comparison',
        h2: '90mm Flat-Bottom PP Cup Catalog Comparison',
        body: 'Dimensions are transcribed in the same three-value order as the supplied catalog. The catalog does not define a universal measurement convention for this summary; use the final factory drawing to confirm each dimension and tolerance.',
        table: {
          head: ['Catalog model', 'Caliber', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['90-360 Flat-Bottom PP', '90 mm', '360 ml', '90 × 99 × 57 mm', '10.5 g', '500 pcs'],
            ['90-400 Flat-Bottom PP', '90 mm', '400 ml', '90 × 114 × 55 mm', '13 g', '500 pcs'],
            ['90-500 Flat-Bottom PP', '90 mm', '500 ml', '90 × 135 × 57 mm', '15 g', '500 pcs'],
            ['90-600 Flat-Bottom PP', '90 mm', '600 ml', '90 × 155 × 57 mm', '17 g', '500 pcs'],
            ['90-700 Flat-Bottom PP', '90 mm', '700 ml', '90 × 178 × 57 mm', '22 g', '500 pcs'],
            ['90-1000 Flat-Bottom PP', '90 mm', '1,000 ml', '90 × 235 × 57 mm', '33 g', '250 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Plan Samples and Cartons by Exact Model',
        body: 'For a 500ml reference, the 90-500 row lists 90 × 135 × 57mm, 15g and 500 pieces per carton. The 1,000ml row lists 90 × 235 × 57mm, 33g and 250 pieces per carton. These are distinct purchasing and packing references even though both are nominally 90mm. Confirm the usable fill level, final packed-carton dimensions and production tolerances with the factory; the catalog values alone do not establish them.'
      },
      {
        type: 'text',
        h2: 'What to Include in a Supplier Inquiry',
        body: 'State the exact model code and copy its listed caliber, capacity, dimensions, weight and carton count. Ask for a sample cup and a final drawing before testing your lid, carrier or sealing setup. Lid and film compatibility, food-contact documents for the destination market, temperature rating, printing options, minimum order quantity, price and lead time are Pending factory confirmation. See the Injection PP Cups product page for the wider catalog and to request a quotation.'
      }
    ],
    faqs: [
      { q: 'Which 90mm flat-bottom PP capacities are compared here?', a: 'This chart compares six listed catalog models: 360, 400, 500, 600, 700 and 1,000ml. Confirm the exact model code when ordering.' },
      { q: 'Do all six models have the same carton quantity?', a: 'No. The five compared models from 360 to 700ml list 500 pieces per carton; the 1,000ml model lists 250 pieces per carton.' },
      { q: 'Does a 90mm caliber guarantee one matching lid for all models?', a: 'No. A shared nominal caliber is not proof of rim-profile or lid compatibility. Test the selected cup and lid together; the exact match is Pending factory confirmation.' },
      { q: 'Is this series suitable for hot beverages?', a: 'The supplied catalog does not verify a temperature rating for the compared models. Hot-service suitability is Pending factory confirmation.' }
    ]
  },
  '119mm-pp-cup-size-chart-700ml-1000ml': {
    dateModified: "2026-12-28",
    title: '119mm PP Cup Size Chart: 700ml and 1,000ml Formats | Claropack',
    description: 'Compare four listed 119mm PP cup models by format, capacity, dimensions, weight and carton quantity. Use the catalog rows to plan samples and confirm fit.',
    date: '2026-10-10',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The 119mm PP catalog includes a standard 1,000ml row and fruit-bucket formats at 700ml and 1,000ml. Compare their complete specification rows before requesting samples.',
    quickFacts: [
      { label: 'Catalog series', value: '119mm injection PP cups' },
      { label: 'Listed capacities', value: '700ml and 1,000ml' },
      { label: 'Listed weights', value: '27g / 33g / 45g / 47g' },
      { label: 'Carton quantities', value: '300 pcs or 500 pcs by model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why Separate 119mm PP Formats by Model?',
        body: 'The current injection PP catalog includes four 119mm rows, but they do not represent one interchangeable cup design. The standard 119-1000 PP row is listed separately from the 119-700 and two 119-1000 Fruit Bucket rows. Compare the complete row before choosing a model for a large beverage, fruit or dessert application.'
      },
      {
        type: 'comparison',
        h2: '119mm PP Cup Catalog Specifications',
        body: 'Dimensions are reproduced in the same three-value order shown in the supplied PP product catalog. Request the final drawing to confirm each measurement and production tolerance.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['119-1000 PP', 'Standard PP', '1,000 ml', '119 × 163 × 72 mm', '27 g', '500 pcs'],
            ['119-700 Fruit Bucket PP', 'Fruit Bucket PP', '700 ml', '119 × 108 × 86 mm', '33 g', '300 pcs'],
            ['119-1000 Fruit Bucket PP A', 'Fruit Bucket PP', '1,000 ml', '119 × 140 × 86 mm', '45 g', '300 pcs'],
            ['119-1000 Fruit Bucket PP B', 'Fruit Bucket PP', '1,000 ml', '119 × 147 × 86 mm', '47 g', '300 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare Capacity, Shape and Packing Together',
        body: 'The standard 119-1000 PP row lists 1,000ml, 119 × 163 × 72mm, 27g and 500 pieces per carton. The two 1,000ml Fruit Bucket rows list 119 × 140 × 86mm and 119 × 147 × 86mm, with weights of 45g and 47g and 300 pieces per carton. These catalog differences affect sample selection and carton planning; they do not establish usable fill level, carrier fit or lid compatibility.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Copy the exact model name, format, capacity, dimensions, weight and carton quantity into the supplier inquiry. Request a final drawing and a physical cup-and-lid sample. Rim-profile fit, sealing-film and machine compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which 119mm PP capacities are listed in the catalog?', a: 'The four listed 119mm rows cover one 700ml Fruit Bucket model and three 1,000ml models: one standard PP row and two Fruit Bucket rows.' },
      { q: 'Do the three 1,000ml 119mm rows have the same dimensions?', a: 'No. The standard row lists 119 × 163 × 72mm, while the two Fruit Bucket rows list 119 × 140 × 86mm and 119 × 147 × 86mm. Confirm the final drawing for the selected model.' },
      { q: 'Do all four 119mm models use the same carton quantity?', a: 'No. The standard 119-1000 PP row lists 500 pieces per carton; the three Fruit Bucket rows list 300 pieces per carton.' },
      { q: 'Can one 119mm lid fit all four models?', a: 'A shared nominal caliber does not prove a shared rim profile. Exact lid and sealing setup compatibility is pending factory confirmation; test the selected cup and lid together.' }
    ]
  },
  '109mm-pp-fruit-bucket-torch-cup-size-chart': {
    dateModified: "2026-12-28",
    title: '109mm PP Cup Chart: Fruit Bucket & Torch Models',
    description: 'Compare four listed 109mm PP rows by format, capacity, dimensions, weight and carton quantity. Confirm the Torch row with a final drawing before ordering.',
    date: '2026-10-10',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The PP catalog lists 109mm Fruit Bucket rows and a 109mm Torch row. Compare their complete model data and resolve the catalog dimension-label difference with a final drawing.',
    quickFacts: [
      { label: 'Catalog formats', value: 'Fruit Bucket PP and Torch PP' },
      { label: 'Listed capacities', value: '380 / 500 / 750 / 1,000ml' },
      { label: 'Listed weights', value: '23 / 25 / 29 / 35g' },
      { label: 'Carton quantities', value: '240 pcs or 300 pcs by model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why Compare the 109mm Format by Model?',
        body: 'The supplied PP catalog groups three Fruit Bucket rows under 109mm and also lists a 109-1000 Torch PP row. The Fruit Bucket models cover 380ml, 500ml and 750ml, while the Torch row is listed at 1,000ml. Use the exact model name and complete catalog row in a sourcing inquiry rather than treating the 109mm label as proof of one shared design.'
      },
      {
        type: 'comparison',
        h2: '109mm PP Catalog Specifications',
        body: 'The table below reproduces the supplied catalog values. The Torch row is labeled 109mm in the model name, while its visible dimensions begin with 107mm; preserve that source discrepancy and request a final drawing before making a tooling, lid or carrier decision.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['109-380 Fruit Bucket PP', 'Fruit Bucket PP', '380 ml', '109 × 70 × 88 mm', '23 g', '240 pcs'],
            ['109-500 Fruit Bucket PP', 'Fruit Bucket PP', '500 ml', '109 × 88 × 88 mm', '25 g', '240 pcs'],
            ['109-750 Fruit Bucket PP', 'Fruit Bucket PP', '750 ml', '109 × 125 × 88 mm', '29 g', '240 pcs'],
            ['109-1000 Torch PP', 'Torch PP', '1,000 ml', '107 × 182 × 66 mm', '35 g', '300 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Use Capacity and Packing Data Together',
        body: 'The three Fruit Bucket rows increase from 380ml to 750ml and list 240 pieces per carton, with weights from 23g to 29g. The Torch row lists 1,000ml, 35g and 300 pieces per carton. These are catalog references for shortlisting and carton planning; they do not establish usable fill volume, carrier fit or production tolerance.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Copy the exact model name, format, capacity, catalog dimensions, weight and carton quantity into the supplier inquiry. Ask the factory to reconcile the Torch model label and its 107mm-leading dimension in a final drawing. Rim-profile fit, lid and sealing-film compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 109mm Fruit Bucket models?', a: 'The three listed Fruit Bucket rows cover 380ml, 500ml and 750ml. Each row shows 240 pieces per carton.' },
      { q: 'What capacity is listed for the 109mm Torch PP row?', a: 'The 109-1000 Torch PP row is listed at 1,000ml, 35g and 300 pieces per carton.' },
      { q: 'Why does the Torch row show 107mm in its dimensions?', a: 'The catalog names the row 109-1000 Torch PP but shows dimensions beginning 107 × 182 × 66mm. Treat this as a source-data discrepancy and request the final factory drawing.' },
      { q: 'Can one lid fit all four models?', a: 'A shared or similar nominal caliber does not prove a shared rim profile. Exact lid and sealing setup compatibility is pending factory confirmation; test the selected cup and lid together.' }
    ]
  },
  '85mm-anti-scald-screw-lid-pp-cup-chart': {
    dateModified: "2026-12-28",
    title: '85mm PP Cup Chart: Anti-Scald & Screw-Lid Models',
    description: 'Compare three listed 85mm PP cup models by format, capacity, dimensions, weight and carton quantity. Confirm use, lid fit and final documents before ordering.',
    date: '2026-10-11',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The injection PP catalog lists one 85mm anti-scald model and two screw-lid models. Compare their complete rows before requesting a sample or quotation.',
    quickFacts: [
      { label: 'Catalog formats', value: 'Anti-Scald PP and Screw-Lid PP' },
      { label: 'Listed capacities', value: '500ml and 700ml' },
      { label: 'Listed weights', value: '32g / 38g / 41g' },
      { label: 'Carton quantities', value: '240 pcs or 300 pcs by model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why Separate 85mm PP Formats by Use and Lid Style?',
        body: 'The supplied injection PP catalog lists an 85-700 Anti-Scald PP model and two 85mm Screw-Lid PP models. The anti-scald row is listed at 700ml, while the screw-lid rows cover 500ml and 700ml. These are separate catalog formats, so compare the exact model row rather than treating the shared 85mm caliber as proof of interchangeability.'
      },
      {
        type: 'comparison',
        h2: '85mm PP Catalog Specifications',
        body: 'The table below reproduces the values shown in the supplied PP catalog. The catalog does not establish a universal temperature rating or lid interchangeability; request the final drawing and supporting documents for the selected model.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['85-700 Anti-Scald PP', 'Anti-Scald PP', '700 ml', '85 × 175 × 57 mm', '41 g', '240 pcs'],
            ['85-500 Screw-Lid PP', 'Screw-Lid PP', '500 ml', '85 × 136 × 57 mm', '32 g', '300 pcs'],
            ['85-700 Screw-Lid PP', 'Screw-Lid PP', '700 ml', '85 × 175 × 57 mm', '38 g', '300 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare Weight and Packing by Exact Model',
        body: 'The 85-700 Anti-Scald row lists 41g and 240 pieces per carton. The 85-500 and 85-700 Screw-Lid rows list 32g and 38g, with 300 pieces per carton. The two 700ml rows therefore have different listed formats, weights and carton quantities even though their catalog dimensions are both 85 × 175 × 57mm.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'State the exact model name, format, capacity, catalog dimensions, weight and carton quantity in the supplier inquiry. Ask for the final drawing, lid or closure details and written use documentation. Temperature rating, anti-scald performance, screw-lid fit, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which 85mm PP models are listed?', a: 'The catalog lists one 85-700 Anti-Scald PP model, one 85-500 Screw-Lid PP model and one 85-700 Screw-Lid PP model.' },
      { q: 'Do the anti-scald and screw-lid 700ml rows have the same weight?', a: 'No. The anti-scald row lists 41g, while the screw-lid row lists 38g. Confirm production tolerance with the factory.' },
      { q: 'Do all three 85mm models have the same carton quantity?', a: 'No. The anti-scald row lists 240 pieces per carton; both screw-lid rows list 300 pieces per carton.' },
      { q: 'Does the anti-scald label verify a temperature rating?', a: 'No. The catalog label alone does not provide a verified temperature specification or certification. Request written documents for the selected model.' }
    ]
  },
  '108mm-1000ml-injection-pp-cup-guide': {
    dateModified: "2026-12-28",
    title: '108mm 1,000ml Injection PP Cup Size Guide | Claropack',
    description: 'Review the listed 108mm 1,000ml injection PP cup specification, including catalog dimensions, weight and carton quantity, before requesting samples.',
    date: '2026-10-11',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The injection PP catalog lists one 108mm 1,000ml model. Use its complete row for sample planning and confirm the final drawing, lid fit and production documents.',
    quickFacts: [
      { label: 'Catalog model', value: '108-1000 PP' },
      { label: 'Listed capacity', value: '1,000ml' },
      { label: 'Catalog dimensions', value: '108 × 180 × 70mm' },
      { label: 'Weight / carton', value: '29g / 500 pcs' }
    ],
    content: [
      {
        type: 'text',
        h2: 'What the 108-1000 PP Row Covers',
        body: 'The supplied injection PP catalog lists one 108-1000 PP model at a nominal 108mm caliber and 1,000ml capacity. The row provides dimensions, weight and carton quantity for an initial sourcing comparison. It does not provide enough information to assume a lid, carrier, sealing machine or end-use compatibility.'
      },
      {
        type: 'comparison',
        h2: '108mm 1,000ml PP Catalog Specification',
        body: 'The following values reproduce the single 108-1000 PP row in the supplied catalog. Request a final drawing to confirm the dimension order, tolerances and production revision before placing an order.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['108-1000 PP', 'Injection PP', '1,000 ml', '108 × 180 × 70 mm', '29 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Use the Single Row for Sample Planning',
        body: 'For a first inquiry, copy the model code, 108mm caliber, 1,000ml listed capacity, 108 × 180 × 70mm catalog dimensions, 29g listed weight and 500 pieces per carton. These fields help the factory identify the intended row; they do not replace a physical sample or final technical drawing.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Request the final drawing, rim profile, lid or sealing-film match and a physical cup-and-closure sample. Usable fill level, temperature rating, food-contact documents, printing, MOQ, price, lead time and carrier or machine compatibility require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'What capacity is listed for the 108-1000 PP model?', a: 'The supplied catalog lists the 108-1000 PP model at 1,000ml.' },
      { q: 'What are the listed dimensions and weight?', a: 'The catalog lists 108 × 180 × 70mm and 29g. Confirm the dimension order, tolerance and final drawing with the factory.' },
      { q: 'How many pieces are listed per carton?', a: 'The 108-1000 PP row lists 500 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Does 108mm guarantee a matching lid?', a: 'No. Nominal caliber alone does not establish rim-profile or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },
  '105mm-dessert-bucket-pp-cup-guide': {
    dateModified: "2026-12-28",
    title: '105mm Dessert Bucket PP Cups: 400ml, 500ml & 700ml',
    description: 'Compare three listed 105mm Dessert Bucket PP cup models by capacity, dimensions, weight and carton quantity before requesting samples.',
    date: '2026-10-12',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The PP catalog lists three 105mm Dessert Bucket models from 400ml to 700ml. Compare the complete rows before checking lid, carrier and filling fit.',
    quickFacts: [
      { label: 'Catalog format', value: '105mm Dessert Bucket PP' },
      { label: 'Listed capacities', value: '400 / 500 / 700ml' },
      { label: 'Listed weights', value: '47.5 / 48.5 / 53.5g' },
      { label: 'Carton quantity', value: '400 pcs per model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Three 105mm Dessert Bucket Rows in the Catalog',
        body: 'The supplied injection PP catalog lists three 105mm Dessert Bucket models. They share the nominal caliber and 400-piece carton quantity, but capacity, catalog dimensions and weight change by model. Use the full row when planning samples, storage and the intended dessert or beverage application.'
      },
      {
        type: 'comparison',
        h2: '105mm Dessert Bucket PP Catalog Specifications',
        body: 'The values below reproduce the three supplied catalog rows. Request the final drawing to confirm dimension order, tolerances, rim profile and production revision before ordering.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['400 Dessert Bucket PP', 'Dessert Bucket PP', '400 ml', '105 × 85 × 79 mm', '47.5 g', '400 pcs'],
            ['500 Dessert Bucket PP', 'Dessert Bucket PP', '500 ml', '105 × 109 × 77 mm', '48.5 g', '400 pcs'],
            ['700 Dessert Bucket PP', 'Dessert Bucket PP', '700 ml', '105 × 127 × 81 mm', '53.5 g', '400 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare Capacity, Height and Weight Together',
        body: 'The 400ml row lists 105 × 85 × 79mm and 47.5g; the 500ml row lists 105 × 109 × 77mm and 48.5g; and the 700ml row lists 105 × 127 × 81mm and 53.5g. These are catalog references for model selection, not approval of usable fill level, carrier fit or end-use performance.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Copy the exact model, capacity, catalog dimensions, weight and 400-piece carton quantity into the supplier request. Ask for a final drawing and physical cup-and-closure sample. Rim-profile fit, lid or sealing-film compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 105mm Dessert Bucket PP series?', a: 'The catalog lists 400ml, 500ml and 700ml models.' },
      { q: 'Do all three 105mm models use the same carton quantity?', a: 'Yes. Each listed 105mm Dessert Bucket row shows 400 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Which listed model is the lightest?', a: 'The 400ml row lists 47.5g, the 500ml row lists 48.5g and the 700ml row lists 53.5g. Confirm production tolerance with the factory.' },
      { q: 'Does the 105mm caliber guarantee a matching lid?', a: 'No. Nominal caliber alone does not establish rim-profile or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },
  '82mm-square-pp-cup-size-chart': {
    title: '82mm Square PP Cups: 520ml and 700ml Size Chart',
    description: 'Compare the listed 82mm Square PP cup models by capacity, dimensions, weight and carton quantity before requesting a matched sample.',
    date: '2026-10-13',
    dateModified: '2026-12-28',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The injection PP catalog lists two 82mm Square models at 520ml and 700ml. Use the complete model rows to plan samples and confirm closure fit.',
    quickFacts: [
      { label: 'Catalog format', value: '82mm Square PP' },
      { label: 'Listed capacities', value: '520 / 700ml' },
      { label: 'Listed weights', value: '17 / 23g' },
      { label: 'Carton quantity', value: '500 pcs per model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Two 82mm Square PP Rows in the Catalog',
        body: 'The supplied injection PP catalog lists two 82mm Square PP models. Both rows use the same nominal caliber and carton quantity, while the capacity, height and listed weight change between the 520ml and 700ml formats. Compare the complete model row instead of selecting by caliber alone.'
      },
      {
        type: 'comparison',
        h2: '82mm Square PP Catalog Specifications',
        body: 'The table reproduces the two supplied 82mm Square PP rows. Request the final drawing to confirm dimension order, tolerances, rim profile and production revision before ordering.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['82-520 Square PP', 'Square PP', '520 ml', '82 × 145 × 50 mm', '17 g', '500 pcs'],
            ['82-700 Square PP', 'Square PP', '700 ml', '82 × 175 × 50 mm', '23 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare the 520ml and 700ml Formats',
        body: 'The 82-520 row lists 82 × 145 × 50mm and 17g, while the 82-700 row lists 82 × 175 × 50mm and 23g. Both rows list 500 pieces per carton. These are catalog references for selection and packing planning, not approval of usable fill level, lid fit or end-use performance.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Include the exact model code, capacity, catalog dimensions, weight and carton quantity in the supplier request. Ask for the final drawing and a physical cup-and-closure sample. Rim-profile fit, lid or sealing-film compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 82mm Square PP series?', a: 'The catalog lists a 520ml 82-520 Square PP model and a 700ml 82-700 Square PP model.' },
      { q: 'Do both 82mm Square models have the same carton quantity?', a: 'Yes. Both supplied rows list 500 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Which 82mm Square model is lighter?', a: 'The 520ml row lists 17g and the 700ml row lists 23g. Confirm production tolerance with the factory.' },
      { q: 'Does the 82mm caliber guarantee a matching lid?', a: 'No. Nominal caliber alone does not establish rim-profile or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },
  '90mm-straight-pp-cup-size-chart': {
    dateModified: "2026-12-28",
    title: '90mm Straight PP Cups: 500ml and 700ml Size Chart',
    description: 'Compare the listed 90mm Straight PP cup models by capacity, dimensions, weight and carton quantity before requesting a matched sample.',
    date: '2026-10-14',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The injection PP catalog lists two 90mm Straight models at 500ml and 700ml. Compare their dimensions and weights before confirming the final cup and closure setup.',
    quickFacts: [
      { label: 'Catalog format', value: '90mm Straight PP' },
      { label: 'Listed capacities', value: '500 / 700ml' },
      { label: 'Listed weights', value: '17 / 24.5g' },
      { label: 'Carton quantity', value: '300 pcs per model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Two 90mm Straight PP Rows in the Catalog',
        body: 'The supplied injection PP catalog lists two 90mm Straight PP models. Both rows use the same nominal caliber and carton quantity, while the capacity, height, base dimension and listed weight differ. Compare the exact model row rather than selecting by 90mm caliber alone.'
      },
      {
        type: 'comparison',
        h2: '90mm Straight PP Catalog Specifications',
        body: 'The table reproduces the two supplied 90mm Straight PP rows. Confirm dimension order, tolerances, rim profile and the current production drawing before ordering.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['90-500 Straight PP', 'Straight PP', '500 ml', '90 × 97 × 51.5 mm', '17 g', '300 pcs'],
            ['90-700 Straight PP', 'Straight PP', '700 ml', '90 × 152 × 68 mm', '24.5 g', '300 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare the 500ml and 700ml Formats',
        body: 'The 90-500 row lists 90 × 97 × 51.5mm and 17g, while the 90-700 row lists 90 × 152 × 68mm and 24.5g. Both rows list 300 pieces per carton. These values are catalog references for model selection and packing planning, not approval of usable fill level, lid fit or end-use performance.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Include the exact model code, capacity, catalog dimensions, weight and carton quantity in the supplier request. Ask for the final drawing and a physical cup-and-closure sample. Rim-profile fit, lid or sealing-film compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 90mm Straight PP series?', a: 'The catalog lists a 500ml 90-500 Straight PP model and a 700ml 90-700 Straight PP model.' },
      { q: 'Do both 90mm Straight models use the same carton quantity?', a: 'Yes. Both supplied rows list 300 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Which 90mm Straight model is lighter?', a: 'The 500ml row lists 17g and the 700ml row lists 24.5g. Confirm production tolerance with the factory.' },
      { q: 'Does the 90mm caliber guarantee a matching lid?', a: 'No. Nominal caliber alone does not establish rim-profile or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },
  '90mm-high-foot-pp-cup-size-chart': {
    dateModified: "2026-12-28",
    title: '90mm High-Foot PP Cups: 400ml to 700ml Size Chart',
    description: 'Compare six listed 90mm High-Foot PP cup models by capacity, dimensions, weight and carton quantity before requesting samples.',
    date: '2026-10-20',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The injection PP catalog lists six 90mm High-Foot models from 400ml to 700ml. Use the exact rows to compare dimensions and listed weights before ordering.',
    quickFacts: [
      { label: 'Catalog format', value: '90mm High-Foot PP' },
      { label: 'Listed capacities', value: '400–700ml' },
      { label: 'Listed weights', value: '13–24.5g' },
      { label: 'Carton quantity', value: '500 pcs per model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Six 90mm High-Foot PP Rows in the Catalog',
        body: 'The supplied injection PP catalog lists six 90mm High-Foot PP models. The rows share the same nominal caliber and carton quantity, while capacity, height, base dimension and listed weight vary. Compare the exact model row instead of treating the 90mm caliber as a complete specification.'
      },
      {
        type: 'comparison',
        h2: '90mm High-Foot PP Catalog Specifications',
        body: 'The table reproduces the six supplied 90mm High-Foot PP rows. Confirm dimension order, tolerances, rim profile, foot geometry and the current production drawing before ordering.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['90-400 High-Foot PP', 'High-Foot PP', '400 ml', '90 × 122 × 53 mm', '13 g', '500 pcs'],
            ['90-500 High-Foot PP', 'High-Foot PP', '500 ml', '90 × 147 × 53 mm', '16.5 g', '500 pcs'],
            ['90-520 High-Foot PP', 'High-Foot PP', '520 ml', '90 × 156 × 52 mm', '17.2 g', '500 pcs'],
            ['90-600 High-Foot PP', 'High-Foot PP', '600 ml', '90 × 175 × 55 mm', '21 g', '500 pcs'],
            ['90-650 High-Foot PP', 'High-Foot PP', '650 ml', '90 × 183 × 56 mm', '24 g', '500 pcs'],
            ['90-700 High-Foot PP', 'High-Foot PP', '700 ml', '90 × 210 × 53 mm', '24.5 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Capacity, Height and Listed Weight Range',
        body: 'The catalog rows span 400ml to 700ml. Listed dimensions range from 90 × 122 × 53mm for the 400ml row to 90 × 210 × 53mm for the 700ml row, while listed weights range from 13g to 24.5g. These are catalog references for model selection and packing planning, not approval of usable fill level, lid fit or end-use performance.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Include the exact model code, capacity, catalog dimensions, weight and carton quantity in the supplier request. Ask for the final drawing and a physical cup-and-closure sample. Foot geometry, rim-profile fit, lid or sealing-film compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 90mm High-Foot PP series?', a: 'The catalog lists 400ml, 500ml, 520ml, 600ml, 650ml and 700ml models.' },
      { q: 'Do all six 90mm High-Foot models use the same carton quantity?', a: 'Yes. Each supplied row lists 500 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Which 90mm High-Foot model is lightest?', a: 'The 400ml row lists 13g. The 700ml row lists 24.5g. Confirm production tolerance for the selected model.' },
      { q: 'Does the 90mm caliber guarantee a matching lid?', a: 'No. Nominal caliber and the High-Foot label do not establish rim-profile, foot or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },
  '90mm-wide-foot-pp-cup-size-chart': {
    dateModified: "2026-12-28",
    title: '90mm Wide-Foot PP Cups: 360ml, 500ml and 700ml',
    description: 'Compare three listed 90mm Wide-Foot PP cup models by capacity, dimensions, weight and carton quantity before requesting samples.',
    date: '2026-10-21',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The injection PP catalog lists three 90mm Wide-Foot models at 360ml, 500ml and 700ml. Compare the complete rows before confirming the final cup and closure setup.',
    quickFacts: [
      { label: 'Catalog format', value: '90mm Wide-Foot PP' },
      { label: 'Listed capacities', value: '360 / 500 / 700ml' },
      { label: 'Listed weights', value: '12.8 / 16 / 24g' },
      { label: 'Carton quantity', value: '500 pcs per model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Three 90mm Wide-Foot PP Rows in the Catalog',
        body: 'The supplied injection PP catalog lists three 90mm Wide-Foot PP models. They share the nominal caliber and carton quantity, while capacity, catalog dimensions and listed weight vary. Use the complete model row for sample planning rather than selecting by 90mm caliber alone.'
      },
      {
        type: 'comparison',
        h2: '90mm Wide-Foot PP Catalog Specifications',
        body: 'The table below reproduces the three supplied 90mm Wide-Foot PP rows. Confirm dimension order, tolerances, rim profile, foot geometry and the current production drawing before ordering.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['90-360 Wide-Foot PP', 'Wide-Foot PP', '360 ml', '90 × 97 × 56 mm', '12.8 g', '500 pcs'],
            ['90-500 Wide-Foot PP', 'Wide-Foot PP', '500 ml', '90 × 137 × 56 mm', '16 g', '500 pcs'],
            ['90-700 Wide-Foot PP', 'Wide-Foot PP', '700 ml', '90 × 183 × 55 mm', '24 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare Capacity, Foot Profile and Listed Weight',
        body: 'The 90-360 row lists 360ml, 90 × 97 × 56mm and 12.8g. The 90-500 row lists 500ml, 90 × 137 × 56mm and 16g. The 90-700 row lists 700ml, 90 × 183 × 55mm and 24g. All three rows list 500 pieces per carton. These are catalog references for model selection and packing planning, not approval of usable fill level, lid fit or end-use performance.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Include the exact model code, capacity, catalog dimensions, weight and carton quantity in the supplier request. Ask for the final drawing and a physical cup-and-closure sample. Foot geometry, rim-profile fit, lid or sealing-film compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 90mm Wide-Foot PP series?', a: 'The catalog lists 360ml, 500ml and 700ml models.' },
      { q: 'Do all three 90mm Wide-Foot models use the same carton quantity?', a: 'Yes. Each supplied row lists 500 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Which 90mm Wide-Foot model is lightest?', a: 'The 360ml row lists 12.8g, the 500ml row lists 16g and the 700ml row lists 24g. Confirm production tolerance for the selected model.' },
      { q: 'Does the 90mm caliber guarantee a matching lid?', a: 'No. Nominal caliber and the Wide-Foot label do not establish rim-profile, foot or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },
  '92mm-pet-cup-size-chart-200ml-500ml': {
    dateModified: "2026-12-28",
    title: '92mm PET Cups: 200ml to 500ml Catalog Size Chart',
    description: 'Compare seven listed 92mm PET cup models by capacity, catalog dimensions, weight and carton quantity; check lid fit against the selected model.',
    date: '2026-10-23',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Seven current 92mm PET catalog rows cover 200ml to 500ml. Compare the exact model, listed dimensions and weight before requesting a drawing or cup-and-lid sample.',
    quickFacts: [
      { label: 'Catalog series', value: '92mm PET' },
      { label: 'Listed capacities', value: '200 / 260 / 340 / 350 / 400 / 420 / 500ml' },
      { label: 'Listed weights', value: '7 / 8 / 10 / 10 / 11 / 11.5 / 13.5g' },
      { label: 'Carton quantity', value: '1,000 pcs per listed model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Choose a Model, Not Only a Caliber',
        body: 'The current PET catalog has seven 92mm-series cup rows, with listed capacities from 200ml to 500ml. The series name is 92mm, while the first number in each listed dimension string is 93mm. The supplied data do not explain this difference; do not infer a rim tolerance or lid specification from it. Request the final factory drawing and sample for the exact model.'
      },
      {
        type: 'comparison',
        h2: '92mm PET Cup Catalog Rows',
        body: 'The dimensions below reproduce the catalog strings without assigning an unverified order to the measurements. Weights and carton quantities are also catalog values, not production tolerances or minimum order quantities.',
        table: {
          head: ['Catalog model', 'Capacity', 'Catalog dimensions', 'Listed weight', 'Carton'],
          rows: [
            ['92-200 PET', '200 ml', '93 × 56 × 55 mm', '7 g', '1,000 pcs'],
            ['92-260 PET', '260 ml', '93 × 71 × 55 mm', '8 g', '1,000 pcs'],
            ['92-340 PET', '340 ml', '93 × 91 × 58 mm', '10 g', '1,000 pcs'],
            ['92-350 PET', '350 ml', '93 × 80 × 67 mm', '10 g', '1,000 pcs'],
            ['92-400 PET', '400 ml', '93 × 107 × 57 mm', '11 g', '1,000 pcs'],
            ['92-420 PET', '420 ml', '93 × 109 × 57 mm', '11.5 g', '1,000 pcs'],
            ['92-500 PET', '500 ml', '93 × 132 × 56 mm', '13.5 g', '1,000 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Why the 340ml and 350ml Rows Need Separate Checks',
        body: 'The 92-340 PET and 92-350 PET rows both list 10g, but their catalog dimensions differ: 93 × 91 × 58mm versus 93 × 80 × 67mm. A shared weight does not establish identical cup geometry, usable fill level or closure fit. Compare the model codes and request separate drawings and samples if both are being considered.'
      },
      {
        type: 'text',
        h2: 'What to Include in a Supplier Inquiry',
        body: 'Quote the exact catalog model, its listed capacity, dimension string, weight and 1,000-piece carton quantity. Ask the factory to confirm the dimension order and tolerance, actual rim profile, matched lid or sealing film, usable fill level, temperature rating, food-contact documents, printing, MOQ, price and lead time. Those details require confirmation; carton quantity is not an MOQ. See the current PET catalog for other sizes and compare the 90mm and 95mm series separately.'
      }
    ],
    faqs: [
      { q: 'Which 92mm PET capacities are listed?', a: 'The current catalog lists 200ml, 260ml, 340ml, 350ml, 400ml, 420ml and 500ml models in this series.' },
      { q: 'Why do the dimension strings start with 93mm?', a: 'The catalog labels this series 92mm but lists dimension strings starting with 93mm. The reason and exact rim specification require confirmation; request a final drawing and sample.' },
      { q: 'Do all seven models have the same carton quantity?', a: 'Each of the seven supplied rows lists 1,000 pcs per carton. MOQ and final packing configuration require confirmation.' },
      { q: 'Can a lid be selected from the 92mm label alone?', a: 'No. Rim profile and lid or sealing-film fit require confirmation for the exact cup model; test a physical cup-and-closure sample.' }
    ]
  },
  '90mm-u-shape-pp-cup-size-chart': {
    dateModified: "2026-12-28",
    title: '90mm U-Shape PP Cups: 260ml to 700ml Size Chart',
    description: 'Compare six listed 90mm U-Shape PP cup models by capacity, catalog dimensions, weight and carton quantity before requesting a matched sample.',
    date: '2026-10-25',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The injection PP catalog lists six 90mm U-Shape models from 260ml to 700ml. Compare the complete model rows before confirming cup, lid or sealing-film fit.',
    quickFacts: [
      { label: 'Catalog format', value: '90mm U-Shape PP' },
      { label: 'Listed capacities', value: '260 / 360 / 380 / 400 / 500 / 700ml' },
      { label: 'Listed weights', value: '8.5 / 11 / 13 / 13 / 15 / 22g' },
      { label: 'Carton quantity', value: '500 pcs per model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Six 90mm U-Shape PP Rows in the Catalog',
        body: 'The supplied injection PP catalog lists six 90mm U-Shape PP models. They share the nominal 90mm caliber and a listed carton quantity of 500 pieces, while capacities, catalog dimensions and listed weights vary. Use the exact model row for selection; the U-Shape label alone does not establish usable fill level or closure compatibility.'
      },
      {
        type: 'comparison',
        h2: '90mm U-Shape PP Catalog Specifications',
        body: 'The table reproduces the six supplied 90mm U-Shape PP rows. Confirm dimension order, tolerances, rim profile, cup geometry and the current production drawing before ordering.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['90-260 U PP', 'U-Shape PP', '260 ml', '90 × 62 × 60 mm', '8.5 g', '500 pcs'],
            ['90-360 U PP', 'U-Shape PP', '360 ml', '90 × 95 × 63 mm', '11 g', '500 pcs'],
            ['90-380 U PP', 'U-Shape PP', '380 ml', '90 × 95 × 65 mm', '13 g', '500 pcs'],
            ['90-400 U PP', 'U-Shape PP', '400 ml', '90 × 100 × 65 mm', '13 g', '500 pcs'],
            ['90-500 U PP', 'U-Shape PP', '500 ml', '90 × 125 × 65 mm', '15 g', '500 pcs'],
            ['90-700 U PP', 'U-Shape PP', '700 ml', '90 × 170 × 65 mm', '22 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare the 360ml and 380ml Rows Carefully',
        body: 'The 90-360 U PP row lists 360ml, 90 × 95 × 63mm and 11g. The 90-380 U PP row lists 380ml, 90 × 95 × 65mm and 13g. Their first two listed dimension values are the same, but the final value and weight differ. Treat them as separate catalog models and request separate drawings or samples when both are under consideration.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Include the exact model code, capacity, catalog dimensions, weight and carton quantity in the supplier request. Ask the factory to confirm dimension order and tolerance, rim profile, matched lid or sealing film, usable fill level, temperature rating, food-contact documents, printing, MOQ, price and lead time. These details require confirmation; the listed 500-piece carton quantity is not a verified MOQ.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 90mm U-Shape PP series?', a: 'The catalog lists 260ml, 360ml, 380ml, 400ml, 500ml and 700ml models.' },
      { q: 'Do all six models use the same carton quantity?', a: 'Each supplied 90mm U-Shape row lists 500 pieces per carton. Confirm final packing configuration for the ordered version.' },
      { q: 'Which 90mm U-Shape model is lightest?', a: 'The 260ml row lists 8.5g. The 700ml row lists 22g. Confirm production tolerance for the selected model.' },
      { q: 'Does the 90mm caliber guarantee a matching lid?', a: 'No. Nominal caliber and the U-Shape label do not establish rim-profile or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },
  '90mm-pet-cup-size-chart-260ml-600ml': {
    title: '90 mm PET Cup Size Chart: 260–600 mL, Heights and Packing',
    description: 'Compare six 90mm PET cup models from 260ml to 600ml by catalog dimensions, listed weight and carton quantity. Confirm final fit before ordering.',
    date: '2026-11-11',
    dateModified: '2026-12-29',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Six PET cups share a nominal 90 mm rim. Heights range from 79 to 153 mm, and each model packs 1,000 cups per carton. Check the base and height against your carrier before selecting a lid sample.',
    quickFacts: [
      { label: 'Catalog series', value: '90mm PET cups' },
      { label: 'Listed capacities', value: '260 / 300 / 380 / 400 / 500 / 600ml' },
      { label: 'Listed weights', value: '8 / 9.5 / 10 / 11 / 13.5 / 15g' },
      { label: 'Carton quantity', value: '1,000 pcs per listed model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Which 90 mm cup fits under your dispenser?',
        body: 'With 130 mm of clearance, the 116 mm tall 90-400 PET leaves 14 mm above the rim. The 137 mm tall 90-500 PET will not fit upright. Allow room to slide the cup out without tipping it and test the actual cup under the nozzle.'
      },
      {
        type: 'comparison',
        h2: '90mm PET Cup Catalog Specifications',
        body: 'Dimensions are rim diameter × height × base diameter. Compare the 380 and 400 mL cups closely. The larger cup stands 8 mm taller but has a base 1 mm narrower. Check both in the same carrier.',
        table: {
          head: ['Catalog model', 'Caliber', 'Capacity', 'Catalog dimensions', 'Listed weight', 'Carton'],
          rows: [
            ['90-260 PET', '90 mm', '260 ml', '90 × 79 × 54 mm', '8 g', '1,000 pcs'],
            ['90-300 PET', '90 mm', '300 ml', '90 × 89 × 52 mm', '9.5 g', '1,000 pcs'],
            ['90-380 PET', '90 mm', '380 ml', '90 × 108 × 57 mm', '10 g', '1,000 pcs'],
            ['90-400 PET', '90 mm', '400 ml', '90 × 116 × 56 mm', '11 g', '1,000 pcs'],
            ['90-500 PET', '90 mm', '500 ml', '90 × 137 × 52 mm', '13.5 g', '1,000 pcs'],
            ['90-600 PET', '90 mm', '600 ml', '90 × 153 × 55 mm', '15 g', '1,000 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Use Capacity and Height Together',
        body: 'The 90-260 PET row is listed at 260ml, 90 × 79 × 54mm and 8g, while the 90-600 PET row is listed at 600ml, 90 × 153 × 55mm and 15g. The intermediate rows should be compared by their own model code and dimension string rather than by capacity alone. Check the selected model against your holder, carrier and filling equipment.'
      },
      {
        type: 'text',
        h2: 'Do Not Assume Lid or Temperature Compatibility',
        body: 'The category data identifies these as 90mm PET rows and lists their catalog specifications, but it does not establish a universal lid profile, sealing-film match, temperature rating, food-contact document set, printing option, MOQ, price or lead time for every model. These details are Pending factory confirmation. Request a matched cup-and-lid sample and the final technical documents for the exact model.'
      },
      {
        type: 'text',
        h2: 'What to Include in a Supplier Inquiry',
        body: 'State the exact model code, 90mm caliber, listed capacity, catalog dimensions, listed weight and 1,000-piece carton reference. Add your intended beverage, lid or sealing requirement, artwork status and destination market. Ask the factory to confirm rim profile, closure fit, temperature use, food-contact documents, printing, MOQ, price, lead time and final packing configuration.'
      }
    ],
    faqs: [
      { q: 'Which 90mm PET capacities are listed in the catalog?', a: 'The current category data lists 260ml, 300ml, 380ml, 400ml, 500ml and 600ml models.' },
      { q: 'Do all six 90mm PET models have the same carton quantity?', a: 'Each of the six supplied rows lists 1,000 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Can I select one lid for every 90mm PET model?', a: 'No assumption should be made from the nominal caliber alone. Confirm the exact rim profile and matched lid or sealing setup with a physical sample for the selected model.' },
      { q: 'Are these 90mm PET cups suitable for hot drinks?', a: 'The supplied category data does not provide a verified temperature rating for these exact rows. Treat temperature use as Pending factory confirmation and request written documentation before ordering.' }
    ]
  },
  '80mm-injection-pp-cup-size-chart': {
    dateModified: "2026-12-28",
    title: '80mm Injection PP Cups: 360ml and 500ml Catalog Size Chart',
    description: 'Compare the two listed 80mm Injection PP cup models by capacity, catalog dimensions, weight and carton quantity before requesting a matched sample.',
    date: '2026-11-20',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The injection PP catalog lists two 80mm models at 360ml and 500ml. Compare their complete catalog rows before confirming the final cup and closure setup.',
    quickFacts: [
      { label: 'Catalog format', value: '80mm Injection PP' },
      { label: 'Listed capacities', value: '360 / 500ml' },
      { label: 'Listed weights', value: '13 / 20g' },
      { label: 'Carton quantity', value: '500 pcs per model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Two 80mm Injection PP Rows in the Catalog',
        body: 'The supplied injection PP catalog lists two 80mm Injection PP models: 80-360 Injection PP and 80-500 Injection PP. Both rows use the same nominal 80mm caliber and list 500 pieces per carton, while capacity, catalog dimensions and listed weight differ. Use the complete model row when planning a sample, menu or packing setup.'
      },
      {
        type: 'comparison',
        h2: '80mm Injection PP Catalog Specifications',
        body: 'The table reproduces the two supplied 80mm Injection PP rows. Confirm dimension order, tolerances, rim profile and the current production drawing before ordering.',
        table: {
          head: ['Catalog model', 'Format', 'Capacity', 'Catalog dimensions', 'Weight', 'Carton'],
          rows: [
            ['80-360 Injection PP', 'Injection PP', '360 ml', '80 × 123 × 52 mm', '13 g', '500 pcs'],
            ['80-500 Injection PP', 'Injection PP', '500 ml', '80 × 161 × 57 mm', '20 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare Capacity, Height and Listed Weight',
        body: 'The 80-360 row lists 360ml, 80 × 123 × 52mm and 13g. The 80-500 row lists 500ml, 80 × 161 × 57mm and 20g. Both rows list 500 pieces per carton. These are catalog references for model selection and packing planning, not approval of usable fill level, lid fit or end-use performance.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Include the exact model code, capacity, catalog dimensions, weight and carton quantity in the supplier request. Ask for the final drawing and a physical cup-and-closure sample. Rim-profile fit, lid or sealing-film compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 80mm Injection PP series?', a: 'The catalog lists a 360ml 80-360 Injection PP model and a 500ml 80-500 Injection PP model.' },
      { q: 'Do both 80mm models use the same carton quantity?', a: 'Yes. Both supplied rows list 500 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Which 80mm model is lighter?', a: 'The 360ml row lists 13g and the 500ml row lists 20g. Confirm production tolerance with the factory.' },
      { q: 'Does the 80mm caliber guarantee a matching lid?', a: 'No. Nominal caliber alone does not establish rim-profile or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },
  '90mm-u-shape-pet-cup-size-chart-300ml-700ml': {
    title: '90mm U-Shape PET Cups: 300ml to 700ml Catalog Size Chart',
    description: 'Compare six listed 90mm U-shape PET cup models from 300ml to 700ml by catalog dimensions, weight and carton quantity. Confirm final fit before ordering.',
    date: '2026-11-21',
    dateModified: '2026-12-28',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The PET catalog lists six 90mm U-shape models from 300ml to 700ml. Compare each complete row before requesting a drawing, matched lid sample or quotation.',
    quickFacts: [
      { label: 'Catalog format', value: '90mm U-shape PET cups' },
      { label: 'Listed capacities', value: '300 / 360 / 400 / 500 / 600 / 700ml' },
      { label: 'Listed weights', value: '9 / 10 / 11 / 13.5 / 14 / 16.2g' },
      { label: 'Carton quantity', value: '1,000 pcs per listed model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'What the 90mm U-Shape PET Series Covers',
        body: 'The current PET catalog lists six 90mm U-shape models from 300ml to 700ml. The rounded format can be evaluated for cold-drink menus that need a distinctive profile, but the complete catalog row still matters: capacity, dimensions, listed weight and carton quantity vary by model. Use the exact model code in a supplier inquiry.'
      },
      {
        type: 'comparison',
        h2: '90mm U-Shape PET Cup Catalog Specifications',
        body: 'The table below reproduces the six 90mm U-shape PET rows from the current category data. Confirm dimension order, tolerances, rim profile and the current production drawing before ordering.',
        table: {
          head: ['Catalog model', 'Caliber', 'Capacity', 'Catalog dimensions', 'Listed weight', 'Carton'],
          rows: [
            ['90-300 U PET', '90 mm', '300 ml', '90 × 83 × 62 mm', '9 g', '1,000 pcs'],
            ['90-360 U PET', '90 mm', '360 ml', '90 × 92 × 62 mm', '10 g', '1,000 pcs'],
            ['90-400 U PET', '90 mm', '400 ml', '90 × 98 × 62 mm', '11 g', '1,000 pcs'],
            ['90-500 U PET', '90 mm', '500 ml', '90 × 118 × 62 mm', '13.5 g', '1,000 pcs'],
            ['90-600 U PET', '90 mm', '600 ml', '90 × 140 × 60 mm', '14 g', '1,000 pcs'],
            ['90-700 U PET', '90 mm', '700 ml', '90 × 153 × 60 mm', '16.2 g', '1,000 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare Capacity, Height and Listed Weight Together',
        body: 'The 90-300 U PET row is listed at 300ml, 90 × 83 × 62mm and 9g, while the 90-700 U PET row is listed at 700ml, 90 × 153 × 60mm and 16.2g. The intermediate models should be selected by their own model code and dimension string rather than by capacity alone. Check the selected model against your holder, carrier and filling equipment.'
      },
      {
        type: 'text',
        h2: 'Do Not Infer Lid or Temperature Compatibility',
        body: 'The category data identifies these as 90mm U-shape PET rows and lists their catalog specifications, but it does not establish a universal lid profile, sealing-film match, temperature rating, food-contact document set, printing option, MOQ, price or lead time for every model. These details are Pending factory confirmation. Request a matched cup-and-lid sample and the final technical documents for the exact model.'
      },
      {
        type: 'text',
        h2: 'What to Include in a Supplier Inquiry',
        body: 'State the exact model code, 90mm caliber, listed capacity, catalog dimensions, listed weight and 1,000-piece carton reference. Add your intended beverage, lid or sealing requirement, artwork status and destination market. Ask the factory to confirm rim profile, closure fit, temperature use, food-contact documents, printing, MOQ, price, lead time and final packing configuration.'
      }
    ],
    faqs: [
      { q: 'Which 90mm U-shape PET capacities are listed in the catalog?', a: 'The current category data lists 300ml, 360ml, 400ml, 500ml, 600ml and 700ml U-shape PET models.' },
      { q: 'Do all six 90mm U-shape PET models have the same carton quantity?', a: 'Each of the six supplied rows lists 1,000 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Can I select one lid for every 90mm U-shape PET model?', a: 'No assumption should be made from the nominal caliber alone. Confirm the exact rim profile and matched lid or sealing setup with a physical sample for the selected model.' },
      { q: 'Are these 90mm U-shape PET cups suitable for hot drinks?', a: 'The supplied category data does not provide a verified temperature rating for these exact rows. Treat temperature use as Pending factory confirmation and request written documentation before ordering.' }
    ]
  },
  '90mm-high-foot-pp-carton-planning-guide': {
    title: '90mm High-Foot PP Cups: Carton Planning by Model',
    description: 'Compare six 90mm high-foot injection PP cup models from 400ml to 700ml by catalog dimensions, listed weight and carton quantity.',
    date: '2026-11-26',
    dateModified: '2026-12-28',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'The high-foot PP catalog includes six 90mm models with different capacities, dimensions and listed weights. Use the full row to plan samples and cartons before ordering.',
    quickFacts: [
      { label: 'Catalog format', value: '90mm High-Foot PP' },
      { label: 'Listed capacities', value: '400 / 500 / 520 / 600 / 650 / 700ml' },
      { label: 'Listed weights', value: '13 / 16.5 / 17.2 / 21 / 24 / 24.5g' },
      { label: 'Carton quantity', value: '500 pcs per listed model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'Why the High-Foot Format Needs a Complete Row',
        body: 'The injection PP catalog lists six high-foot models at a shared 90mm caliber. Capacity, catalog dimensions, listed weight and carton quantity still vary by model, so the nominal rim is not enough for a sourcing request. Copy the exact model row into your inquiry and request the current production drawing.'
      },
      {
        type: 'comparison',
        h2: '90mm High-Foot PP Catalog Specifications',
        body: 'These values reproduce the high-foot rows in the injection PP category data. Confirm dimension order, tolerances, rim profile and the final production revision before ordering.',
        table: {
          head: ['Catalog model', 'Caliber', 'Capacity', 'Catalog dimensions', 'Listed weight', 'Carton'],
          rows: [
            ['90-400 High-Foot PP', '90 mm', '400 ml', '90 × 122 × 53 mm', '13 g', '500 pcs'],
            ['90-500 High-Foot PP', '90 mm', '500 ml', '90 × 147 × 53 mm', '16.5 g', '500 pcs'],
            ['90-520 High-Foot PP', '90 mm', '520 ml', '90 × 156 × 52 mm', '17.2 g', '500 pcs'],
            ['90-600 High-Foot PP', '90 mm', '600 ml', '90 × 175 × 55 mm', '21 g', '500 pcs'],
            ['90-650 High-Foot PP', '90 mm', '650 ml', '90 × 183 × 56 mm', '24 g', '500 pcs'],
            ['90-700 High-Foot PP', '90 mm', '700 ml', '90 × 210 × 53 mm', '24.5 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Plan Cup Holders, Carriers and Storage by Model',
        body: 'The listed 400ml row is 90 × 122 × 53mm and 13g, while the listed 700ml row is 90 × 210 × 53mm and 24.5g. These differences matter when checking holder clearance, carrier fit, shelf height and storage density. The catalog values are references for model selection, not approval of usable fill level or end-use performance.'
      },
      {
        type: 'text',
        h2: 'What Remains Pending Factory Confirmation',
        body: 'The category data does not establish a universal lid or sealing-film match, temperature rating, food-contact document set, printing option, MOQ, price or lead time for every high-foot model. Treat these fields as Pending factory confirmation and request a matched cup-and-closure sample plus the final technical documents.'
      },
      {
        type: 'text',
        h2: 'What to Include in a Supplier Inquiry',
        body: 'State the exact model code, 90mm caliber, listed capacity, catalog dimensions, listed weight and 500-piece carton reference. Add your intended beverage, lid or sealing requirement, artwork status and destination market, then ask the factory to confirm the missing commercial and technical fields.'
      }
    ],
    faqs: [
      { q: 'Which capacities are listed for the 90mm high-foot PP series?', a: 'The current category data lists 400ml, 500ml, 520ml, 600ml, 650ml and 700ml high-foot PP models.' },
      { q: 'Do the six listed high-foot models use the same carton quantity?', a: 'Each supplied high-foot row lists 500 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Does the 90mm caliber guarantee one lid for every high-foot model?', a: 'No. Nominal caliber alone does not establish rim-profile or closure compatibility. Test the selected cup and lid or sealing setup together.' },
      { q: 'Are these high-foot PP cups suitable for hot drinks?', a: 'The supplied category data does not provide a verified temperature rating for these exact rows. Treat temperature use as Pending factory confirmation and request written documentation.' }
    ]
  },
  '95mm-u-shape-pp-cup-size-chart': {
    title: '95mm U-Shape PP Cups: Model Dimensions and Weights',
    description: 'Compare the two listed 95mm U-shape injection PP cup models by capacity, catalog dimensions, weight and carton quantity before requesting a matched sample.',
    date: '2026-12-27',
    dateModified: '2026-12-29',
    author: 'Claropack Sourcing Advisor',
    excerpt: 'Compare the 500 ml model with the taller 95-700 U PP, whose capacity needs confirmation. Compare their complete rows before confirming the final cup and closure setup.',
    quickFacts: [
      { label: 'Catalog format', value: '95mm U-Shape PP' },
      { label: '95-500 U PP capacity', value: '500 ml' },
      { label: 'Listed weights', value: '15 / 22g' },
      { label: 'Carton quantity', value: '500 pcs per listed model' }
    ],
    content: [
      {
        type: 'text',
        h2: 'What the 95mm U-Shape PP Rows Show',
        body: 'The injection PP category data lists two 95mm U-shape models: 95-500 U PP and 95-700 U PP. Both have a nominal 95 mm rim and pack 500 pieces per carton. The taller model is 155 mm high and weighs 22 g. Its capacity is pending factory confirmation. Ask for the drawing and a filled sample by model code.'
      },
      {
        type: 'comparison',
        h2: '95mm U-Shape PP Catalog Specifications',
        body: 'The table reproduces the two 95mm U-shape rows from the injection PP category data. Confirm dimension order, tolerances, rim profile and the current production drawing before ordering.',
        table: {
          head: ['Catalog model', 'Caliber', 'Capacity', 'Catalog dimensions', 'Listed weight', 'Carton'],
          rows: [
            ['95-500 U PP', '95 mm', '500 ml', '95 × 112 × 70 mm', '15 g', '500 pcs'],
            ['95-700 U PP', '95 mm', 'Pending factory confirmation', '95 × 155 × 70 mm', '22 g', '500 pcs']
          ]
        }
      },
      {
        type: 'text',
        h2: 'Compare the Complete Model Row Before Sampling',
        body: 'The 95-500 U PP row lists 500ml, 95 × 112 × 70mm and 15g. The 95-700 U PP row lists 95 × 155 × 70mm and 22g, while the supplied category data leaves its capacity as Pending factory confirmation. These references help identify the intended model, but they do not establish usable fill level, closure compatibility or end-use performance.'
      },
      {
        type: 'text',
        h2: 'What to Confirm Before Ordering',
        body: 'Include the exact model code, nominal caliber, listed capacity or the missing capacity confirmation, catalog dimensions, listed weight and carton quantity in the supplier request. Ask for the final drawing and a physical cup-and-closure sample. Rim-profile fit, lid or sealing-film compatibility, temperature rating, food-contact documents, printing, MOQ, price and lead time require confirmation for the selected model.'
      }
    ],
    faqs: [
      { q: 'Which 95mm U-shape PP capacities are listed?', a: 'The category data lists a 500ml 95-500 U PP model. The 95-700 U PP row has a pending capacity field and should be confirmed with the factory.' },
      { q: 'Do both 95mm U-shape models use the same carton quantity?', a: 'Yes. Both supplied rows list 500 pieces per carton. Confirm the final packing configuration for the ordered version.' },
      { q: 'Which 95mm U-shape model is lighter?', a: 'The 95-500 U PP row lists 15g, while the 95-700 U PP row lists 22g. Confirm production tolerance for the selected model.' },
      { q: 'Does the 95mm caliber guarantee a matching lid?', a: 'No. Nominal caliber alone does not establish rim-profile or closure compatibility. Test the selected cup and lid or sealing setup together.' }
    ]
  },

}

export type Category =
  | 'Passenger & School'
  | 'Medical & Emergency'
  | 'Commercial & Utility'
  | 'Truck & Van Bodies'

export type Product = {
  slug: string
  name: string
  shortName: string
  category: Category
  application: string
  summary: string
  description: string
  highlights: string[]
  requirements: string
  image: string
  featured?: boolean
  tag?: string
}

export type WorkshopService = {
  slug: string
  name: string
  image: string
  shortSummary: string
  description: string
  bestFor: string
  included: string[]
  whatToShare: string
}

export type Industry = {
  id: string
  name: string
  headline: string
  description: string
  needs: string[]
  recommendedSlugs: string[]
  recommendedServices?: string[]
  image: string
}

export type Guide = {
  slug: string
  category: string
  title: string
  readTime: string
  summary: string
  image: string
  sections: {
    heading: string
    body: string
    points?: string[]
  }[]
  checklist: string[]
}

export type FaqItem = {
  question: string
  answer: string
  topic: 'Fabrication' | 'Repairs' | 'Orders & Billing'
}

export const business = {
  name: 'A. M. Automobiles',
  proprietor: 'Abish Das',
  role: 'Proprietor',
  city: 'Kolkata',
  state: 'West Bengal',
  country: 'India',
  locationFull: 'Kanganberia, Kolkata, West Bengal 743503, India',
  phoneDisplay: '+91 79426 72778',
  phoneRaw: '07942672778',
  phoneHref: 'tel:+917942672778',
  natureOfBusiness: 'Manufacturer',
  legalStatus: 'Proprietorship',
  yearsInBusiness: '16+',
  teamSize: '26 to 50 People',
  gstNumber: '19AAIPD1715D1Z7',
  gstSince: '2017',
  rating: '5.0',
  ratingCount: 4,
  responseRate: '87%',
  qualityScore: '100%',
  deliveryScore: '100%',
  responseScore: '100%',
  workingDays: 'Monday to Saturday',
  hsnCodes: [
    {
      code: '86040000',
      label: 'Service & Maintenance Vehicles',
      note: 'Workshop vans, maintenance bodies, and special-purpose service vehicles.',
    },
    {
      code: '7607',
      label: 'Aluminium Foil Packaging',
      note: 'Listed separately alongside our core vehicle fabrication business.',
    },
  ],
} as const

export const categories: Category[] = [
  'Passenger & School',
  'Medical & Emergency',
  'Commercial & Utility',
  'Truck & Van Bodies',
]

export const products: Product[] = [
  {
    slug: 'school-bus',
    name: 'School Bus Body Fabrication',
    shortName: 'School Bus Body',
    image: 'bus',
    category: 'Passenger & School',
    application: 'Daily school routes',
    tag: 'Most Requested',
    featured: true,
    summary: 'Safe, sturdy school bus bodies built around your passenger count and daily route.',
    description:
      'We build complete school bus bodies on your chosen chassis with strong framing, wide visibility for the driver, safe entry steps, window safety bars, and neat bag storage.',
    highlights: [
      'Strong steel body frame with neat exterior paint finish',
      'Wide driver windshield and clean side mirrors for city traffic',
      'Easy entry steps and hand rails sized for school children',
      'Window safety grills and clean interior roof racks',
    ],
    requirements: 'Chassis model, number of seats needed, and daily route conditions',
  },
  {
    slug: 'school-bus-interior',
    name: 'School Bus Interior Fit-Out',
    shortName: 'School Bus Interior',
    image: 'seats',
    category: 'Passenger & School',
    application: 'Student seating & cabin upgrade',
    featured: true,
    summary: 'Durable bus seating, clear walking aisles, safety window bars, and overhead bag racks.',
    description:
      'Whether fitting out a new bus or refreshing an older fleet, we plan the seat rows, aisle width, grab handles, anti-slip flooring, and bag racks so students can board and sit comfortably.',
    highlights: [
      'Cushioned, easy-to-clean seats with sturdy metal seat frames',
      'Overhead parcel racks for school bags and water bottles',
      'Full-length ceiling grab rails and protected window bars',
      'Hard-wearing floor matting built for monsoon shoes and daily cleaning',
    ],
    requirements: 'Current bus floor plan, seat count, and storage preferences',
  },
  {
    slug: 'water-tanker',
    name: 'Water Tanker Van Body Fabrication',
    shortName: 'Water Tanker Body',
    image: 'tanker',
    category: 'Commercial & Utility',
    application: 'Water supply & distribution',
    tag: 'Heavy Duty',
    featured: true,
    summary: 'Well-balanced water tanker bodies with rear ladders, side rails, and practical outlet valves.',
    description:
      'Built for municipal teams, construction sites, and water delivery operators. Each tank body is mounted securely on the chassis with top access hatches, safe climbing ladders, side guard rails, and clean rear discharge outlets.',
    highlights: [
      'Heavy-gauge tank body with neat welded seams and protective paint',
      'Rear access ladder and top rails for safe filling and inspection',
      'Rear valve bay built for quick hose connection and clean discharge',
      'Side safety rails, mud flaps, and rear light protection',
    ],
    requirements: 'Required tank volume, chassis model, water use, and outlet setup',
  },
  {
    slug: 'ambulance-interior',
    name: 'Ambulance Interior Fabrication',
    shortName: 'Ambulance Interior',
    image: 'medical',
    category: 'Medical & Emergency',
    application: 'Patient transport & emergency care',
    tag: 'Verified Buyer Favourite',
    featured: true,
    summary: 'Practical ambulance cabins with smooth stretcher loading, attendant seating, and medical storage.',
    description:
      'We fit out ambulance interiors so paramedics can reach supplies without losing time. Every layout balances stretcher placement, side bench seating, storage cabinets, and wipe-clean flooring.',
    highlights: [
      'Sturdy stretcher platform with locking guide and rear ramp clearance',
      'Side attendant bench with cushioned backrest and under-seat space',
      'Built-in medical storage cabinets and oxygen cylinder mounts',
      'Joint-free, wipe-clean vinyl flooring and bright interior cabin lighting',
    ],
    requirements: 'Base van model, stretcher type, oxygen/equipment list, and attendant seats',
  },
  {
    slug: 'mobile-workshop-van',
    name: 'Mobile Workshop Van Body Fabrication',
    shortName: 'Mobile Workshop Van',
    image: 'van',
    category: 'Commercial & Utility',
    application: 'On-site field service & repairs',
    featured: true,
    summary: 'Enclosed travelling workshops built to carry tools, spare parts, and repair crews directly to the job.',
    description:
      'Designed for utility teams, machinery dealers, and road service crews who need a working bay on wheels. We build solid enclosed bodies with workbenches, tool racks, ventilation windows, and safe walking space.',
    highlights: [
      'Full enclosed metal body protecting tools from rain and dust',
      'Custom interior racks, shelves, and workbench layouts',
      'Side windows and cabin airflow for comfortable on-site work',
      'Wide rear or side doors for loading heavy equipment',
    ],
    requirements: 'Crew size, list of tools or machines carried, and onboard power needs',
  },
  {
    slug: 'ambulance',
    name: 'Ambulance Van Body Fabrication',
    shortName: 'Ambulance Van Body',
    image: 'ambulance',
    category: 'Medical & Emergency',
    application: 'Hospital & emergency response',
    summary: 'Complete ambulance van bodies for hospitals, nursing homes, and civic emergency services.',
    description:
      'Full exterior and interior ambulance conversion including body fabrication, warning light mounts, clear rear doors for stretcher loading, cabin insulation, and custom medical markings.',
    highlights: [
      'Built for patient transfer vans, basic life support, or cardiac setups',
      'Wide-opening rear doors and safe rear step for quick stretcher entry',
      'Roof beacon wiring, siren mounts, and clean reflective livery paint',
      'Insulated patient cabin ready for rear AC cooling',
    ],
    requirements: 'Base van model, patient service level, and required equipment layout',
  },
  {
    slug: 'mobile-hospital',
    name: 'Mobile Hospital Van Body Fabrication',
    shortName: 'Mobile Hospital Van',
    image: 'mobile-hospital',
    category: 'Medical & Emergency',
    application: 'Outreach clinics & health camps',
    summary: 'Walk-in mobile medical vans with consultation space, storage cabinets, and patient privacy.',
    description:
      'Made for healthcare trusts, government health drives, and hospital outreach programmes. We divide the interior cleanly into check-up zones, medicine storage, wash area, and patient entry steps.',
    highlights: [
      'Dedicated check-up table area and doctor seating',
      'Lockable medicine shelves, lab counter space, and power points',
      'Easy entry steps with grab rails for elderly patients',
      'Ventilation, cabin AC readiness, and exterior clinic branding',
    ],
    requirements: 'Clinical services offered, staff count, privacy partitions, and power needs',
  },
  {
    slug: 'cash-van',
    name: 'Cash Van Body Fabrication',
    shortName: 'Cash Van Body',
    image: 'cash-van',
    category: 'Commercial & Utility',
    application: 'Secure cash & valuables transport',
    summary: 'Reinforced compartment vans built for cash logistics teams, banks, and ATM replenishment routes.',
    description:
      'Strong enclosed bodies with separate driver, guard, and cash vault sections. Built cleanly to match your crew size and operational checklist without unnecessary weight.',
    highlights: [
      'Separate reinforced cash box compartment with secure locking points',
      'Dedicated guard seating with clear visibility and safe entry',
      'Mesh-protected windows and heavy-duty door hinges',
      'Clean exterior paint ready for fleet markings',
    ],
    requirements: 'Base vehicle model, crew count, and general compartment layout',
  },
  {
    slug: 'hearse-van-with-freezer',
    name: 'Hearse Van with Freezer',
    shortName: 'Hearse Van with Freezer',
    image: 'hearse',
    category: 'Medical & Emergency',
    application: 'Dignified last-journey transport',
    summary: 'Respectful, well-finished hearse vans fitted with a freezer box platform and family seating.',
    description:
      'Carefully built hearse vehicles with a level freezer box mount, smooth rear loading rollers, neat side seating for accompanying family members, and clean interior lighting.',
    highlights: [
      'Dedicated platform and power connection for a freezer cabinet',
      'Smooth loading track and secure locking latches',
      'Clean glass side panels with curtain rails and side bench seating',
      'Neat, dignified exterior finish and reliable interior illumination',
    ],
    requirements: 'Base van model, freezer box dimensions, and seating preference',
  },
  {
    slug: 'mini-truck-body',
    name: 'Mini-Truck Body Fabrication',
    shortName: 'Mini-Truck Body',
    image: 'mini-truck',
    category: 'Truck & Van Bodies',
    application: 'Local city goods delivery',
    summary: 'Compact, strong cargo bodies built for narrow Kolkata lanes and daily commercial loads.',
    description:
      'Open or closed cargo bodies built to fit popular mini-trucks. Designed to keep dead weight reasonable while standing up to daily loading, unloading, and wet weather.',
    highlights: [
      'Available in open tray, half-body, or fully closed box styles',
      'Strong floor deck and side walls built for regular cargo weight',
      'Easy-open rear drop gate or double swing doors',
      'Anti-rust primer coat under final commercial paint',
    ],
    requirements: 'Mini-truck model, typical cargo weight, and open or closed body preference',
  },
  {
    slug: 'truck-body',
    name: 'Truck Body Fabrication',
    shortName: 'Truck Body',
    image: 'truck',
    category: 'Truck & Van Bodies',
    application: 'Highway & regional freight',
    summary: 'Full-size commercial truck load bodies built for long-distance freight and heavy daily work.',
    description:
      'We build open cargo decks, high-side bodies, and enclosed container-style truck bodies matched to your chassis length and cargo loading method.',
    highlights: [
      'Heavy cross-members and sturdy side framing for steady load support',
      'Rear or side loading doors matched to your warehouse setup',
      'Clean driver cabin finishing and weatherproof roof sheets where needed',
      'Protective underbody treatment against monsoon rust',
    ],
    requirements: 'Truck chassis model, cargo type, load size, and rear or side access',
  },
  {
    slug: 'van-body',
    name: 'Van Body Fabrication',
    shortName: 'Van Body',
    image: 'van-body',
    category: 'Truck & Van Bodies',
    application: 'Enclosed delivery & equipment',
    summary: 'Weatherproof enclosed van bodies for parcels, catering, equipment, and commercial fleets.',
    description:
      'Solid closed bodies that keep goods dry and safe in transit. Door widths, interior tie-down rails, and shelving can be arranged around the largest items you carry.',
    highlights: [
      'Leak-checked roof and sealed door edges for monsoon protection',
      'Optional interior shelving, tie-down hooks, and cabin light',
      'Double rear doors or side access door options',
      'Smooth exterior sides suited for company paint or decals',
    ],
    requirements: 'Base vehicle model, largest cargo dimensions, and door placement',
  },
  {
    slug: 'bus-and-coach-body',
    name: 'Bus and Coach Body Fabrication',
    shortName: 'Bus & Coach Body',
    image: 'coach',
    category: 'Passenger & School',
    application: 'Staff buses & group travel',
    summary: 'Comfortable passenger bus bodies for staff transport, institutions, and intercity group travel.',
    description:
      'From daily factory staff buses to long-route passenger coaches, we build practical bodies balancing seat spacing, luggage room, window airflow, and easy maintenance.',
    highlights: [
      'Flexible seating layouts (2x2 or 3x2) based on passenger count',
      'Dedicated under-floor or interior luggage storage options',
      'Sturdy emergency exit, clean roof lining, and bright passenger lamps',
      'Smooth exterior finish built to last across daily routes',
    ],
    requirements: 'Chassis model, passenger capacity, route length, and luggage space',
  },
]

export const workshopServices: WorkshopService[] = [
  {
    slug: 'accident-vehicle-repairs',
    name: 'Accident Vehicle Repairs',
    image: 'accident',
    shortSummary: 'Structural straightening, damaged panel replacement, glass fitting, and full body restoration.',
    description:
      'When a commercial van, school bus, or passenger car suffers collision damage, our workshop team restores the frame alignment, replaces crushed panels, checks door fitting, and repaints the repaired area cleanly.',
    bestFor: 'Cars, ambulances, buses, and commercial vans after road accidents',
    included: [
      'Body frame and front-end straightening',
      'Replacement of damaged sheet metal panels, bumpers, and doors',
      'Windshield and window glass refitting',
      'Full primer, color matching, and final finishing',
    ],
    whatToShare: 'Vehicle model, photos or notes on damaged panels, and whether it can be driven in',
  },
  {
    slug: 'car-denting-and-painting',
    name: 'Car Denting and Painting Service',
    image: 'denting',
    shortSummary: 'Clean dent removal, smooth surface prep, and color-matched exterior painting.',
    description:
      'From minor parking dents and door scratches to full-side panel work, we pull dents cleanly, prepare the metal surface properly, apply rust protection, and match your vehicle color evenly.',
    bestFor: 'Private cars, fleet sedans, SUVs, and commercial vans',
    included: [
      'Careful dent pulling and panel reshaping',
      'Sanding, putty levelling, and anti-rust primer coat',
      'Matched color painting with smooth clear finish',
      'Final polish and panel alignment check',
    ],
    whatToShare: 'Car make and model, affected panels (door, fender, bumper, roof), and color',
  },
  {
    slug: 'car-body-repair-and-painting',
    name: 'Car Body Repair and Painting Service',
    image: 'body-repair',
    shortSummary: 'Rust patch repair, worn panel replacement, full-body repainting, and fleet refresh.',
    description:
      'Kolkata humidity and monsoon roads take a toll on lower doors, wheel arches, and floor pans. We cut out rusted metal, weld in clean patches, seal the seams, and give your vehicle a fresh paint coat.',
    bestFor: 'Older cars, fleet vehicles needing a refresh, and rust-affected bodies',
    included: [
      'Rust removal and fresh sheet-metal patch welding',
      'Door hinge, lock, and rubber beading refurbishment',
      'Full exterior or multi-panel repainting',
      'Underbody protective coating option',
    ],
    whatToShare: 'Vehicle age, model, areas showing rust or peeling paint, and desired scope',
  },
  {
    slug: 'car-ac-repairing',
    name: 'Car AC Repairing Service',
    image: 'car-ac',
    shortSummary: 'Cooling checks, leak testing, gas refilling, and cabin AC repairs for cars and vans.',
    description:
      'Beat Kolkata summer heat with reliable cabin cooling. We inspect weak airflow, locate leaks, service compressors and condensers, clean coils, and recharge AC gas properly.',
    bestFor: 'Private cars, ambulance cabins, staff vans, and commercial vehicles',
    included: [
      'Complete cooling and pressure check',
      'Leak detection across hoses, coils, and joints',
      'Compressor, blower motor, and condenser servicing',
      'Gas top-up and vent temperature test before handover',
    ],
    whatToShare: 'Vehicle model, whether the AC blows warm air or weak airflow, and any unusual noise',
  },
  {
    slug: 'custom-body-alterations',
    name: 'Interior Upgrades & Fleet Maintenance',
    image: 'alterations',
    shortSummary: 'Seat refitting, rack additions, door repairs, and periodic bodywork for running fleets.',
    description:
      'Already have a working vehicle that needs practical updates? We re-cushion bus seats, add storage racks to service vans, repair jammed rear doors, and keep your fleet road-ready.',
    bestFor: 'Schools, hospitals, delivery fleets, and institutional vehicles',
    included: [
      'Seat re-upholstery and frame welding',
      'Adding shelves, grab rails, steps, or partitions',
      'Rear door, lock, and flooring replacement',
      'Periodic touch-up painting before school or season starts',
    ],
    whatToShare: 'Vehicle type, fleet size if multiple, and the upgrades you want carried out',
  },
]

export const services = workshopServices.map((s) => s.name)

export const industries: Industry[] = [
  {
    id: 'schools',
    name: 'Schools & Colleges',
    headline: 'Safe, comfortable student transport built for daily city routes.',
    description:
      'We build new school bus bodies and refresh existing school bus interiors with strong window bars, easy boarding steps, neat bag racks, and seats that stand up to daily use.',
    needs: [
      'Seat layouts planned for student age groups and safe aisle movement',
      'Window safety grills, ceiling grab rails, and wide driver visibility',
      'Quick repainting and seat repairs during school holidays',
    ],
    recommendedSlugs: ['school-bus', 'school-bus-interior', 'bus-and-coach-body'],
    recommendedServices: ['Interior Upgrades & Fleet Maintenance'],
    image: 'bus',
  },
  {
    id: 'healthcare',
    name: 'Hospitals & Clinics',
    headline: 'Clean, practical medical vehicles ready for emergency response and outreach.',
    description:
      'From basic patient transfer ambulances to full mobile clinics and freezer-equipped hearse vans, we build interiors where staff can load stretchers quickly and reach supplies easily.',
    needs: [
      'Stretcher locking platforms and comfortable attendant seating',
      'Easy-to-wipe floors, medical cabinets, and oxygen cylinder mounts',
      'Reliable rear cabin AC servicing and bright LED lighting',
    ],
    recommendedSlugs: ['ambulance', 'ambulance-interior', 'mobile-hospital', 'hearse-van-with-freezer'],
    recommendedServices: ['Car AC Repairing Service'],
    image: 'medical',
  },
  {
    id: 'water-civic',
    name: 'Water Supply & Civic Teams',
    headline: 'Heavy-duty water tankers built for steady daily delivery runs.',
    description:
      'Our water tanker bodies are welded, balanced, and finished with rear access ladders, side guard rails, and practical rear discharge valves for quick filling and delivery.',
    needs: [
      'Strong tank mounting suited for rough roads and full loads',
      'Safe rear ladders, top manholes, and clean valve placement',
      'Rust-resistant paintwork that holds up in wet conditions',
    ],
    recommendedSlugs: ['water-tanker', 'truck-body'],
    recommendedServices: ['Accident Vehicle Repairs'],
    image: 'tanker',
  },
  {
    id: 'field-service',
    name: 'Field Service & Utilities',
    headline: 'Mobile workshops that bring your tools and crew straight to the site.',
    description:
      'Stop wasting trips back to the depot. We turn commercial vans and chassis into organized travelling workshops with enclosed storage, workbenches, and protected windows.',
    needs: [
      'Weatherproof closed bodies that keep expensive tools dry and locked',
      'Custom racks, bins, and workbench height matched to your trade',
      'Side windows and ventilation so crews can work inside comfortably',
    ],
    recommendedSlugs: ['mobile-workshop-van', 'van-body'],
    recommendedServices: ['Interior Upgrades & Fleet Maintenance'],
    image: 'van',
  },
  {
    id: 'banks-logistics',
    name: 'Banks, Cash & Cargo Fleets',
    headline: 'Reinforced cash vans and hard-working commercial load bodies.',
    description:
      'Whether moving cash between branches or delivering goods across Kolkata and West Bengal, we build secure enclosed bodies, mini-truck bodies, and full truck decks.',
    needs: [
      'Separate driver, guard, and secure cargo sections for cash vans',
      'Leak-checked enclosed van bodies for parcels and dry goods',
      'Compact mini-truck bodies built for tight local streets',
    ],
    recommendedSlugs: ['cash-van', 'mini-truck-body', 'truck-body', 'van-body'],
    recommendedServices: ['Car Body Repair and Painting Service'],
    image: 'cash-van',
  },
  {
    id: 'car-owners',
    name: 'Car & Fleet Owners',
    headline: 'Honest accident repair, denting, painting, and car AC servicing in Kolkata.',
    description:
      'Alongside large vehicle fabrication, our 26 to 50 person workshop team handles everyday passenger car accident repairs, denting, color-matched painting, rust work, and AC repair.',
    needs: [
      'Proper panel alignment and smooth color matching after accidents',
      'Rust patching and full-body repainting for Kolkata monsoon weather',
      'Fast AC cooling checks, leak fixes, and gas servicing',
    ],
    recommendedSlugs: ['van-body', 'mini-truck-body'],
    recommendedServices: [
      'Accident Vehicle Repairs',
      'Car Denting and Painting Service',
      'Car Body Repair and Painting Service',
      'Car AC Repairing Service',
    ],
    image: 'denting',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Share Your Job & Chassis',
    description:
      'Tell us what the vehicle needs to carry, how many people ride inside, and whether you already have a chassis or van.',
  },
  {
    step: '02',
    title: 'Plan Layout & Quote',
    description:
      'We confirm doors, seating, racks, tank size, or repair scope in plain language and share a clear GST-billed estimate.',
  },
  {
    step: '03',
    title: 'Build in Our Kolkata Workshop',
    description:
      'Our 26 to 50 person team handles steel framing, sheet metal, interior fittings, wiring points, and smooth paint finishing.',
  },
  {
    step: '04',
    title: 'Inspect, Deliver & Support',
    description:
      'We walk through every door, latch, seat, and finish with you at handover, and stay available for future repairs or AC care.',
  },
]

export const faqs: FaqItem[] = [
  {
    topic: 'Fabrication',
    question: 'Do I need to supply the vehicle chassis or base van?',
    answer:
      'In most cases, yes. Customers bring or deliver the chassis or base van (such as Tata, Ashok Leyland, Swaraj Mazda, Force, or Maruti) to our Kolkata workshop, and we fabricate the custom body or interior onto it. If you are still deciding which chassis fits your job best, we can guide you before you buy.',
  },
  {
    topic: 'Fabrication',
    question: 'Can you customize the interior layout of a school bus or ambulance?',
    answer:
      'Yes. Every school bus, ambulance, mobile hospital, and workshop van is built around how your team actually uses it. You can specify seat row counts, bag racks, stretcher side, oxygen cylinder mounts, cabinets, or extra doors before fabrication begins.',
  },
  {
    topic: 'Repairs',
    question: 'Do you repair private cars as well as large commercial vehicles?',
    answer:
      'Yes. Along with commercial body building, our workshop handles accident vehicle repairs, car denting and painting, rust bodywork, and car AC repairing for private cars, SUVs, and fleet vehicles in Kolkata.',
  },
  {
    topic: 'Orders & Billing',
    question: 'Do you provide GST invoices for schools, hospitals, and companies?',
    answer:
      'Yes. A. M. Automobiles is a registered proprietorship manufacturer in West Bengal (GST Number: 19AAIPD1715D1Z7, registered since 2017). We provide proper GST billing suitable for institutional, corporate, and fleet accounts.',
  },
  {
    topic: 'Orders & Billing',
    question: 'How do I get a price estimate for my vehicle or repair job?',
    answer:
      'Because chassis size, body length, steel thickness, and interior fittings vary from job to job, we quote each build individually. Use our Quote Builder or Contact form to share your vehicle model and basic requirements, and we will prepare a clear estimate.',
  },
  {
    topic: 'Repairs',
    question: 'Can you refurbish an older school bus or ambulance interior without building a whole new body?',
    answer:
      'Yes. If your outer body is still solid, we can replace worn seats, lay fresh non-slip flooring, add overhead bag racks, repair doors and window channels, service the AC, and repaint the exterior to extend the vehicle life.',
  },
]

export const buyerReviews = [
  {
    name: 'Papia',
    location: 'Kolkata, West Bengal',
    date: 'September 2024',
    service: 'Ambulance Interior Fabrication',
    rating: 5,
    tags: ['Quality', 'Delivery', 'Response'],
    note: 'Verified 5-star buyer rating for Ambulance Interior Fabrication.',
    sellerReply: 'Thank you for your feedback.',
  },
  {
    name: 'Mr. Kumar',
    location: 'South 24 Parganas, West Bengal',
    date: 'September 2024',
    service: 'Vehicle Fabrication & Service',
    rating: 5,
    tags: ['Quality', 'Delivery', 'Response'],
    note: 'Verified 5-star buyer rating across quality, delivery, and response.',
  },
]

export const guides: Guide[] = [
  {
    slug: 'planning-a-school-bus-body',
    category: 'Passenger & School',
    title: 'How to Plan a School Bus Body and Seating Layout',
    readTime: '3 min read',
    summary:
      'Simple checks on student count, aisle space, bag racks, and entry steps before you place an order for a new school bus body.',
    image: 'bus',
    sections: [
      {
        heading: 'Start with student age and daily route',
        body: 'A bus carrying primary school children needs lower, easier entry steps and closer grab handles than a college bus. Narrow Kolkata lanes also affect how wide the side mirrors and door swing should be.',
      },
      {
        heading: 'Keep the aisle clear and bags off the floor',
        body: 'School bags piled in the aisle slow down boarding and make trips risky. Overhead parcel racks on both sides keep heavy backpacks safely tucked away while leaving legroom clear.',
        points: [
          'Choose cushioned seats with rounded metal grab bars so there are no sharp edges.',
          'Fit full horizontal window guard bars along every student window.',
          'Use grippy, washable floor matting that handles wet monsoon footwear.',
        ],
      },
      {
        heading: 'Plan maintenance before the body is painted',
        body: 'Good rust primer under the yellow coat and accessible wiring hatches save hours during yearly school holiday checks. Ask for neat panel joints so water does not collect around window rubber.',
      },
    ],
    checklist: [
      'Exact chassis model and wheelbase length',
      'Target number of student seats plus attendant seat',
      'Preference for overhead bag racks and first-aid box mount',
      'School name, phone numbers, and yellow livery paint details',
    ],
  },
  {
    slug: 'ambulance-interior-layout-checklist',
    category: 'Medical & Emergency',
    title: 'What to Check Before Fitting Out an Ambulance Interior',
    readTime: '3 min read',
    summary:
      'Practical tips for hospitals and clinics planning stretcher space, attendant seats, oxygen mounts, and easy-clean surfaces.',
    image: 'medical',
    sections: [
      {
        heading: 'Measure the stretcher first, build everything around it',
        body: 'Before cutting cabinets or benches, confirm the exact length and wheel track of your stretcher. Rear doors must open cleanly with enough height and lock clearance so staff never struggle while loading a patient.',
      },
      {
        heading: 'Keep daily medical gear within arm reach',
        body: 'An attendant sitting on the side bench should be able to reach the oxygen regulator, drip hook, and basic supply drawer without standing up in moving traffic.',
        points: [
          'Use smooth, joint-free vinyl flooring that wipes clean quickly between trips.',
          'Mount oxygen cylinders firmly with quick-release clamps near the front bulkhead.',
          'Fit bright white LED cabin lights and ensure rear AC vents reach the patient bed.',
        ],
      },
      {
        heading: 'Think about long-term hygiene and airflow',
        body: 'Avoid raw wood or loose fabric trims that trap moisture. Clean laminated cabinets, sealed floor corners, and a reliable rear AC unit keep the patient cabin cool and hygienic all year.',
      },
    ],
    checklist: [
      'Base van model (for example Maruti Eeco, Force Traveller, or Tata Winger)',
      'Basic patient transport or advanced life support equipment list',
      'Number of oxygen cylinders and cabinet drawer needs',
      'Rear AC and inverter or electrical point requirements',
    ],
  },
  {
    slug: 'protecting-vehicles-in-kolkata-monsoon',
    category: 'Workshop & Care',
    title: 'Keeping Commercial Vehicles and Cars Rust-Free in Kolkata Weather',
    readTime: '3 min read',
    summary:
      'Why humidity and waterlogged streets cause body rust, and simple workshop habits that keep paint and AC systems healthy.',
    image: 'tanker',
    sections: [
      {
        heading: 'Catch small paint chips before the rains arrive',
        body: 'Once a stone chip or door scratch reaches bare metal, Kolkata humidity starts rust underneath the paint within weeks. Quick denting and touch-up painting prevents expensive panel replacements later.',
      },
      {
        heading: 'Check lower doors, wheel arches, and water drains',
        body: 'Mud trapped inside wheel arches and blocked door drain holes hold water after every rain shower. Washing under the chassis and checking rubber door beadings keeps water out of the cabin.',
        points: [
          'Inspect water tanker rails, school bus wheel wells, and van sills twice a year.',
          'Fix bubbling paint early by cutting out rust and applying proper primer.',
          'Service car and van AC coils before peak summer so cooling stays strong in traffic.',
        ],
      },
      {
        heading: 'Restore accident damage properly, not just on the surface',
        body: 'Quick cosmetic putty over a bent frame causes doors to rattle and leak during storms. Proper straightening, sealed weld seams, and even paint coats protect both safety and resale value.',
      },
    ],
    checklist: [
      'Walk around wheel arches and lower door edges for paint bubbles',
      'Test door rubbers and windshield seals before June rains',
      'Check AC vent cooling and unusual compressor sounds before summer',
      'Schedule fleet touch-ups during off-peak or holiday weeks',
    ],
  },
]

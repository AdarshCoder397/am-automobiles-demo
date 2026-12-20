export type Product = {
  slug: string
  name: string
  category: string
  application: string
  description: string
  requirements: string
  image?: string
}

export const categories: string[] = [
  'Passenger transport',
  'Commercial vehicles',
  'Medical vehicles',
  'Special-purpose vehicles',
  'Vehicle bodies',
]

const [passenger, commercial, medical, special, bodies] = categories

// Proposed range from the client brief, pending sign-off. Keep slugs stable for saved selections.
export const products: Product[] = [
  {
    slug: 'school-bus',
    name: 'School bus',
    image: 'bus',
    category: passenger,
    application: 'School transport',
    description:
      'A passenger body for daily school routes. The number of pupils and the stops along the route help shape the seating plan and entry layout.',
    requirements: 'Chassis model, passenger count and route conditions',
  },
  {
    slug: 'school-bus-interior',
    name: 'School bus interior',
    image: 'seats',
    category: passenger,
    application: 'School transport',
    description:
      'An interior layout for school travel. Consider how pupils will reach their seats, move along the aisle and stow bags.',
    requirements: 'Existing floor plan, seating needs and storage preferences',
  },
  {
    slug: 'water-tanker',
    name: 'Water tanker',
    image: 'tanker',
    category: commercial,
    application: 'Water distribution',
    description:
      'A tank body for moving water between a fill point and delivery sites. Describe how water will be loaded and discharged at each stop.',
    requirements: 'Water use, required volume, chassis and discharge method',
  },
  {
    slug: 'mobile-workshop-van',
    name: 'Mobile workshop van',
    image: 'van',
    category: special,
    application: 'Field service',
    description:
      'A travelling workspace for service crews. A list of tools and the jobs carried out on site helps establish storage and working space.',
    requirements: 'Crew size, tool inventory, work area and power needs',
  },
  {
    slug: 'ambulance-interior',
    name: 'Ambulance interior',
    image: 'medical',
    category: medical,
    application: 'Patient transport',
    description:
      'A patient compartment planned around the vehicle shell. Identify the equipment your team needs to reach and the space required for patient transfer.',
    requirements: 'Vehicle model, equipment layout and attendant seating',
  },
  {
    slug: 'cash-van',
    name: 'Cash van',
    category: special,
    application: 'Cash transport',
    description:
      'A vehicle body for cash movement. Outline the crew and cargo space needed without sharing sensitive operational details.',
    requirements: 'Base vehicle, crew size and general storage needs',
  },
  {
    slug: 'mini-truck-body',
    name: 'Mini-truck body',
    category: bodies,
    application: 'Goods transport',
    description:
      'A compact load body for local deliveries. The size of each consignment and the way it is handled help determine access requirements.',
    requirements: 'Mini-truck model, cargo dimensions and loading method',
  },
  {
    slug: 'truck-body',
    name: 'Truck body',
    category: bodies,
    application: 'Goods transport',
    description:
      'A commercial load body for freight routes. Describe the goods carried and whether loading takes place from the rear or the side.',
    requirements: 'Chassis, cargo type, typical load and access requirements',
  },
  {
    slug: 'ambulance',
    name: 'Ambulance',
    category: medical,
    application: 'Patient transport',
    description:
      'A vehicle for patient transfers. Describe the intended service and the clinical requirements your organisation needs to meet.',
    requirements: 'Service type, vehicle preference and equipment list',
  },
  {
    slug: 'van-body',
    name: 'Van body',
    category: bodies,
    application: 'Goods transport',
    description:
      'An enclosed body for deliveries or equipment transport. The largest item carried is a useful starting point for planning door openings.',
    requirements: 'Base vehicle, item dimensions and door preferences',
  },
  {
    slug: 'mobile-hospital',
    name: 'Mobile hospital',
    category: medical,
    application: 'Clinical outreach',
    description:
      'A mobile workspace for visiting healthcare teams. Describe how patients would enter, move between consultation areas and leave.',
    requirements: 'Clinical activities, staffing, privacy and utility needs',
  },
  {
    slug: 'hearse-van-with-freezer',
    name: 'Hearse van with freezer',
    category: special,
    application: 'Funeral transport',
    description:
      'A hearse layout with space for a freezer unit. The unit dimensions and loading arrangement guide the interior plan.',
    requirements: 'Vehicle model, freezer dimensions and loading preferences',
  },
  {
    slug: 'bus-and-coach-body',
    name: 'Bus and coach body',
    category: bodies,
    application: 'Group travel',
    description:
      'A passenger body for group journeys. Journey length and luggage needs help determine how to divide space between seating and storage.',
    requirements: 'Chassis, passenger count, journey type and luggage space',
  },
]

export const services = ['Accident repair', 'Denting', 'Painting', 'AC repair', 'Other vehicle work']

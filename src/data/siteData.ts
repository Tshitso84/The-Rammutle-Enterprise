import heroBuildImg from '../assets/images/hero_modern_vaal_build_1798403787777.jpg';
import commercialOfficeImg from '../assets/images/project_commercial_office_1798403788641.jpg';
import aboutTeamImg from '../assets/images/about_architectural_team_1798403200358.jpg';
import partnerCeoImg from '../assets/images/portrait_partner_ceo_1798403788923.jpg';
import partnerDesignerImg from '../assets/images/portrait_partner_designer_1798403788757.jpg';
import partnerMdImg from '../assets/images/portrait_partner_md_1798403789235.jpg';

import buildingServiceImg from '../assets/photos/pixasquare-4ojhpgKpS68-unsplash.jpg';
import paintingServiceImg from '../assets/photos/deborah-cortelazzi-gREquCUXQLI-unsplash.jpg';
import remodelingServiceImg from '../assets/photos/zac-gudakov-Z8GlHfdn118-unsplash.jpg';
import residentialBuildImg from '../assets/photos/etienne-beauregard-riverin-B0aCvAVSX8E-unsplash.jpg';
import siteWorksImg from '../assets/photos/ivan-henao-04rZ7R1fKhY-unsplash.jpg';
import interiorRemodelImg from '../assets/photos/milivoj-kuhar-Te48TPzdcU8-unsplash.jpg';
import facadeRefurbImg from '../assets/photos/brian-babb-XbwHrt87mQ0-unsplash.jpg';

export type ProjectCategory =
  | 'Building'
  | 'Renovations'
  | 'Painting'
  | 'Remodeling & Repairs';

export interface StatHighlight {
  target: number;
  suffix: string;
  label: string;
  subtext: string;
}

export interface CapabilityRow {
  num: string;
  title: string;
  summary: string;
  scope: string;
  to: string;
}

export interface ServiceDetail {
  id: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  quoteLabel: string;
  serviceParam: string;
  reverse?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  cardMeta: string;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface StandardItem {
  title: string;
  description: string;
}

export interface PartnerProfile {
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
  whatsappGreeting: string;
}

export const COMPANY = {
  legalName: 'The Rammutle Enterprise (Pty) Ltd',
  phoneDisplay: '(+27) 83 856 1252',
  phoneHref: 'tel:+27838561252',
  whatsappNumber: '27838561252',
  addressLine1: '3088 Bophelong Extension 5',
  addressLine2: 'Vanderbijlpark, 1913',
  fullAddress: '3088 Bophelong Extension 5, Vanderbijlpark, 1913',
  hoursShort: 'Mon–Fri: 9am – 5pm',
  serviceArea: 'Vanderbijlpark, Vereeniging, Sasolburg, Meyerton & greater Gauteng'
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MEDIA = {
  heroBuild: heroBuildImg,
  aboutTeam: aboutTeamImg
};

export const STATS: StatHighlight[] = [
  { target: 10, suffix: '+', label: 'Years Combined Experience', subtext: 'Leadership & site trades' },
  { target: 50, suffix: '+', label: 'Projects Completed', subtext: 'Residential & commercial' },
  { target: 20, suffix: '+', label: 'Vetted Contractors', subtext: 'Specialist tradespeople' },
  { target: 1, suffix: ' day', label: 'Quote Turnaround', subtext: 'Itemized written scope' }
];

export const CAPABILITIES: CapabilityRow[] = [
  {
    num: '01',
    title: 'Building & Extensions',
    summary: 'Ground-up residential builds, home additions, concrete slabs, boundary walls, and structural brickwork.',
    scope: 'Residential · Extensions · Walls',
    to: '/services#building'
  },
  {
    num: '02',
    title: 'Interior & Exterior Painting',
    summary: 'Proper surface preparation, damp proofing, priming, color consulting, and durable weather-resistant coatings.',
    scope: 'Interior · Exterior · Damp Prep',
    to: '/services#painting'
  },
  {
    num: '03',
    title: 'Remodeling & Repairs',
    summary: 'Kitchen and bathroom upgrades, tiling, laminate flooring, carpentry, plumbing, and dependable maintenance.',
    scope: 'Kitchens · Baths · Carpentry',
    to: '/services#remodeling'
  },
  {
    num: '04',
    title: 'Commercial Renovations',
    summary: 'Office partitioning, ceilings, lighting layouts, and retail fit-outs scheduled around minimal business downtime.',
    scope: 'Offices · Retail · Fit-Outs',
    to: '/services#commercial'
  }
];

export const SERVICES: ServiceDetail[] = [
  {
    id: 'building',
    kicker: '01 · Structural & Civil',
    title: 'Building & Extensions',
    description:
      'Ground-up residential builds, second-wing additions, concrete slabs, and perimeter walls engineered to withstand local soil and climate conditions.',
    image: buildingServiceImg,
    imageAlt: 'Residential home construction framing and exterior brickwork',
    bullets: [
      'New residential homes & room additions',
      'Foundations, slabs & structural brickwork',
      'Boundary, retaining walls & paving',
      'Roofing coordination & exterior plastering'
    ],
    quoteLabel: 'Quote Building Work',
    serviceParam: 'Building'
  },
  {
    id: 'painting',
    kicker: '02 · Coatings & Finishes',
    title: 'Interior & Exterior Painting',
    description:
      'Clean lines, durable finishes, and thorough surface preparation. We address cracks and damp before opening a tin of topcoat so your walls hold their finish for years.',
    image: paintingServiceImg,
    imageAlt: 'Freshly painted sunlit residential living space with crisp white walls',
    bullets: [
      'Full interior rooms, ceilings & trim',
      'Weather-resistant exterior facades',
      'Damp proofing, crack filling & priming',
      'Color pairing & low-odor residential paints'
    ],
    quoteLabel: 'Quote Painting Work',
    serviceParam: 'Painting',
    reverse: true
  },
  {
    id: 'remodeling',
    kicker: '03 · Interiors & Maintenance',
    title: 'Remodeling & Repairs',
    description:
      'Targeted upgrades and dependable general maintenance that modernize dated kitchens, bathrooms, and floors without unnecessary disruption to your home.',
    image: remodelingServiceImg,
    imageAlt: 'Interior remodeling carpentry, tiling, and kitchen fixture upgrade',
    bullets: [
      'Kitchen & bathroom modernization',
      'Porcelain tiling & laminate flooring',
      'Custom carpentry, doors & cabinetry',
      'Plumbing fixtures & general repairs'
    ],
    quoteLabel: 'Quote Remodeling',
    serviceParam: 'Remodeling & Repairs'
  },
  {
    id: 'commercial',
    kicker: '04 · Workspaces & Retail',
    title: 'Commercial Renovations',
    description:
      'Practical office fit-outs, retail refurbishments, and workspace reconfigurations scheduled around keeping your team productive and your doors open.',
    image: commercialOfficeImg,
    imageAlt: 'Modern commercial office fit-out with steel glass partitions and concrete ceiling',
    bullets: [
      'Glass, drywall & steel office partitioning',
      'Suspended ceilings & lighting layouts',
      'Commercial flooring & reception upgrades',
      'Phased schedules with minimal downtime'
    ],
    quoteLabel: 'Quote Commercial Work',
    serviceParam: 'Renovations',
    reverse: true
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: '1',
    title: 'Modern Residential Build & Additions',
    category: 'Building',
    location: 'Residential',
    cardMeta: 'Building · Residential',
    image: residentialBuildImg,
    imageAlt: 'Modern residential build exterior',
    description:
      'Ground-up structural building, room additions, roofing coordination, and exterior finishing tailored to modern family living and long-term durability.',
    highlights: [
      'Brickwork & structural framing',
      'Roofing & waterproofing',
      'Plastering & exterior finishes',
      'Site supervision & cleanup'
    ],
    featured: true
  },
  {
    id: '2',
    title: 'Commercial Office Fit-Out & Renovation',
    category: 'Renovations',
    location: 'Commercial',
    cardMeta: 'Renovations · Commercial',
    image: commercialOfficeImg,
    imageAlt: 'Renovated commercial office with glass partitions and concrete ceiling',
    description:
      'Modern commercial workspace renovation featuring exposed architectural concrete, black steel glass partitions, oak flooring, and bright daylight interiors.',
    highlights: [
      'Glass & steel partitioning',
      'Architectural concrete finish',
      'Durable oak flooring layout',
      'Phased minimal-downtime build'
    ],
    featured: true
  },
  {
    id: '3',
    title: 'Precision Structural & Site Works',
    category: 'Building',
    location: 'Residential & Commercial',
    cardMeta: 'Building · Site Works',
    image: siteWorksImg,
    imageAlt: 'Construction crew executing structural site works',
    description:
      'Dedicated on-site execution including foundations, retaining walls, paving, boundary walls, and general civil repairs handled by experienced crews.',
    highlights: [
      'Foundations & concrete slabs',
      'Boundary & retaining walls',
      'Quality material sourcing',
      'Dedicated safety oversight'
    ],
    featured: true
  },
  {
    id: '4',
    title: 'Interior Remodeling, Tiling & Finishes',
    category: 'Remodeling & Repairs',
    location: 'Residential',
    cardMeta: 'Remodeling · Interiors',
    image: interiorRemodelImg,
    imageAlt: 'Interior remodeling and finishing carpentry',
    description:
      'Kitchen and bathroom upgrades, custom carpentry, tiling, plumbing fixtures, and interior repainting that modernize every room of your home.',
    highlights: [
      'Kitchen & bath upgrades',
      'Tiling & laminate flooring',
      'Carpentry & built-in units',
      'Surface prep & interior paint'
    ],
    featured: true
  },
  {
    id: '5',
    title: 'Exterior Facade Refurbishment & Cladding',
    category: 'Renovations',
    location: 'Residential & Commercial',
    cardMeta: 'Renovations · Exterior',
    image: facadeRefurbImg,
    imageAlt: 'Refurbished residential exterior facade',
    description:
      'Comprehensive exterior renovation combining plaster restoration, architectural facade detailing, perimeter improvements, and protective weatherproof coatings.',
    highlights: [
      'Facade repair & replastering',
      'Protective exterior coatings',
      'Trim & window sealing',
      'Curb-appeal modernization'
    ]
  },
  {
    id: '6',
    title: 'Full Interior Repaint & Damp Preparation',
    category: 'Painting',
    location: 'Residential',
    cardMeta: 'Painting · Interior',
    image: paintingServiceImg,
    imageAlt: 'Freshly painted residential living room interior',
    description:
      'Complete interior painting program covering living areas, ceilings, doors, and trim after thorough crack repairs, sanding, damp treatment, and priming.',
    highlights: [
      'Crack filling & sanding',
      'Damp barrier priming',
      'Two-coat washable acrylic',
      'Protected floors & crisp edges'
    ]
  }
];

export const PROJECT_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Building',
  'Renovations',
  'Painting',
  'Remodeling & Repairs'
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Site Consultation',
    description:
      'Call, WhatsApp, or send your details online. We meet on site to assess the space, scope, and priorities.'
  },
  {
    num: '02',
    title: 'Itemized Quote',
    description:
      'Receive a written breakdown of materials, labor, and realistic milestones before any work begins.'
  },
  {
    num: '03',
    title: 'Site Execution',
    description:
      'Our vetted crews work cleanly and safely with regular progress updates throughout the build.'
  },
  {
    num: '04',
    title: 'Walkthrough & Handover',
    description:
      'We inspect every finish alongside you to confirm quality standards are met prior to final sign-off.'
  }
];

export const STANDARDS: StandardItem[] = [
  {
    title: 'Direct Partner Oversight',
    description: 'Company directors stay actively involved from initial measurement through final quality sign-off.'
  },
  {
    title: 'Itemized Pricing',
    description: 'Clear line-by-line breakdowns for labor and materials so you know exactly where every rand goes.'
  },
  {
    title: 'Vetted Local Trades',
    description: 'Access to over 20 specialist bricklayers, painters, tilers, carpenters, and plumbers across the Vaal.'
  },
  {
    title: 'Clean Site Discipline',
    description: 'Protected furniture, safe staging, and thorough debris removal before final handover.'
  }
];

export const VALUES: StandardItem[] = [
  {
    title: 'Accountability',
    description:
      'We measure honestly, quote in writing, and take ownership of every trade working under our name from day one to handover.'
  },
  {
    title: 'Craftsmanship',
    description:
      'Durability lives in the preparation—proper foundations, square framing, crack filling, and weather-ready priming before final finishes.'
  },
  {
    title: 'Respect for Schedule',
    description:
      'We plan realistic timelines around material lead times and communicate clearly so homes and businesses stay informed at every stage.'
  }
];

export const PARTNERS: PartnerProfile[] = [
  {
    name: 'Matshidiso P. Rammutle',
    role: 'Founder · Partner · CEO',
    bio: 'Sets company direction, client partnerships, and quality standards across residential builds and commercial renovations in Gauteng.',
    image: partnerCeoImg,
    imageAlt: 'Portrait of Matshidiso P. Rammutle, Founder and CEO',
    whatsappGreeting: 'Hi Matshidiso, I would like to discuss a project.'
  },
  {
    name: 'Tshitso Makunyane',
    role: 'Partner · Head Designer',
    bio: 'Leads spatial planning, architectural detailing, finish palettes, and interior remodeling concepts so every build feels cohesive and purposeful.',
    image: partnerDesignerImg,
    imageAlt: 'Portrait of Tshitso Makunyane, Partner and Head Designer',
    whatsappGreeting: 'Hi Tshitso, I would like to discuss a design or remodel.'
  },
  {
    name: 'Molefe Sefatsa',
    role: 'Partner · Managing Director',
    bio: 'Oversees day-to-day site operations, contractor scheduling, material procurement, safety compliance, and on-time project handovers.',
    image: partnerMdImg,
    imageAlt: 'Portrait of Molefe Sefatsa, Partner and Managing Director',
    whatsappGreeting: 'Hi Molefe, I would like to schedule a site visit.'
  }
];

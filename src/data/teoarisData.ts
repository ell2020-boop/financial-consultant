export type PageRoute =
  | '/'
  | '/about-us'
  | '/case-studies'
  | '/services'
  | '/contact-us';

export const BUSINESS_INFO = {
  name: 'Teoaris Consulting',
  tagline: 'Bridging Ambition and Disciplined Execution',
  addressLine1: '12 Joseph Odunlami Street, Off Thomas Salako Street',
  addressLine2: 'Ogba, Ikeja, Lagos, Nigeria',
  shortAddress: '12 Joseph Odunlami Street, Ogba, Ikeja, Lagos',
  phones: ['+234 905 625 2929', '+234 706 179 7947'],
  email: 'info@teoaris.com',
  website: 'https://teoaris.com',
  mapsShareUrl: 'https://maps.app.goo.gl/1qYtzEL7KK4QYpvd6',
  coordinates: {
    lat: 6.6350405,
    lng: 3.3399345,
  },
  workingHours: [
    { days: 'Monday – Friday', hours: '8:00 AM – 8:00 PM' },
    { days: 'Saturday', hours: '11:00 AM – 2:00 PM' },
    { days: 'Sunday', hours: 'Closed' },
  ],
};

export const GENERATED_IMAGES = {
  boardroom: '/src/assets/images/hero_boardroom_strategy_1796696629969.jpg',
  workshop: '/src/assets/images/hero_transformation_workshop_1796696630202.jpg',
  lagosHq: '/src/assets/images/hero_lagos_skyline_1796696631200.jpg',
  advisory: '/src/assets/images/practice_executive_advisory_1796696630978.jpg',
  atrium: '/src/assets/images/contact_parallax_banner_1796696631495.jpg',
};

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  captionTitle: string;
  captionSubtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-strategy',
    image: GENERATED_IMAGES.boardroom,
    alt: 'Executive leadership team in a boardroom strategy session in Lagos',
    captionTitle: 'Strategy Development & Execution',
    captionSubtitle: 'Boardroom alignment for sustainable enterprise growth',
  },
  {
    id: 'slide-transformation',
    image: GENERATED_IMAGES.workshop,
    alt: 'Senior management consultants conducting a business transformation workshop',
    captionTitle: 'Business Transformation',
    captionSubtitle: 'Process architecture and commercial performance turnaround',
  },
  {
    id: 'slide-lagos',
    image: GENERATED_IMAGES.lagosHq,
    alt: 'Contemporary commercial headquarters in Ikeja, Lagos at golden hour',
    captionTitle: 'West African Market Advisory',
    captionSubtitle: 'Feasibility, market entry, and institutional capability',
  },
];

export interface PracticePillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  offerings: string[];
  deliverableNote: string;
}

export const SERVICE_PILLARS: PracticePillar[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'Strategy',
    summary:
      'We partner with founders, boards, and executive committees to formulate rigorous, market-tested strategies and translate boardroom direction into disciplined operational execution.',
    image: GENERATED_IMAGES.boardroom,
    imageAlt: 'Strategic planning session inside a modern Lagos conference room',
    offerings: [
      'Strategy Development and Execution Consulting',
      'Strategic Retreats and Executive Workshops',
      'Business Plan and Feasibility Studies',
      'West Africa & Nigeria Market Entry Strategy',
    ],
    deliverableNote: 'Board-ready roadmaps backed by financial modeling and execution governance.',
  },
  {
    id: 'business-transformation',
    index: '02',
    title: 'Business Transformation',
    summary:
      'We re-engineer core workflows, commercial funnels, and operating models so organizations improve unit economics, shorten cycle times, and scale predictably.',
    image: GENERATED_IMAGES.workshop,
    imageAlt: 'Consultants mapping commercial and operational transformation workflows',
    offerings: [
      'Business Process Improvement & Re-engineering',
      'Commercial & Revenue Transformation',
      'Interim Executive Management',
      'Operating Model Redesign & Cost Discipline',
    ],
    deliverableNote: 'Hands-on turnaround sprints focused on measurable margin and throughput gains.',
  },
  {
    id: 'organisation-and-people',
    index: '03',
    title: 'Organisation & People',
    summary:
      'High-performing strategies fail without aligned leadership and capable teams. We build performance architectures, leadership depth, and resilient workplace cultures.',
    image: GENERATED_IMAGES.advisory,
    imageAlt: 'Two corporate executives conducting a leadership advisory conversation',
    offerings: [
      'Executive and Leadership Advisory',
      'Performance Management Frameworks (OKRs & KPIs)',
      'Capability Development & Training Architecture',
      'Culture Transformation & Change Management',
      'Talent Recruitment and Executive Search',
    ],
    deliverableNote: 'Competency models, incentive alignment, and vetted C-suite placement.',
  },
];

export interface PracticeSpotlight {
  id: string;
  name: string;
  role: string;
  credentials: string[];
  focus: string;
  image: string;
  imageAlt: string;
}

export const PRACTICE_LEADS: PracticeSpotlight[] = [
  {
    id: 'strategy-practice',
    name: 'Corporate Strategy & Market Entry',
    role: 'Advisory Practice · Ogba, Ikeja',
    credentials: [
      'Multi-year corporate growth roadmaps & capital allocation frameworks',
      'Bankable feasibility studies & West African market expansion',
    ],
    focus: 'Equipping boards and founders to navigate macroeconomic volatility with clarity.',
    image: GENERATED_IMAGES.boardroom,
    imageAlt: 'Strategy advisory team reviewing corporate expansion plans',
  },
  {
    id: 'transformation-practice',
    name: 'Transformation & People Advisory',
    role: 'Execution Practice · Lagos & Regional',
    credentials: [
      'End-to-end process optimization, commercial turnaround & interim leadership',
      'Performance management, executive search & culture alignment',
    ],
    focus: 'Turning strategic intent into measurable quarterly operating discipline.',
    image: GENERATED_IMAGES.advisory,
    imageAlt: 'Transformation and executive advisory partners in consultation',
  },
];

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'engagements',
    value: 65,
    suffix: '+',
    label: 'Mandates Delivered',
    context: 'Across Nigeria and West Africa',
  },
  {
    id: 'clients',
    value: 40,
    suffix: '+',
    label: 'Partner Organizations',
    context: 'Startups, mid-market & enterprises',
  },
  {
    id: 'retention',
    value: 92,
    suffix: '%',
    label: 'Strategy Adoption',
    context: 'Tracked at 12-month post-engagement review',
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const ENGAGEMENT_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Diagnostic & Discovery',
    description:
      'Teoaris Consulting begins with structured executive interviews, financial diagnostics, and operational audits to isolate root constraints rather than surface symptoms.',
  },
  {
    step: '02',
    title: 'Strategic Architecture',
    description:
      'We co-create a prioritized strategic roadmap, financial model, and target operating structure with transparent milestones and accountable executive owners.',
  },
  {
    step: '03',
    title: 'Execution & Capability Transfer',
    description:
      'Our consultants embed alongside leadership teams to redesign processes, deploy KPI cadences, coach managers, and close critical talent gaps.',
  },
  {
    step: '04',
    title: 'Performance Governance',
    description:
      'Quarterly review rituals and clear scorecard metrics verify that transformation gains stick long after formal advisory handover.',
  },
];

export interface FirmPrinciple {
  number: string;
  title: string;
  content: string[];
}

export const FIRM_PRINCIPLES: FirmPrinciple[] = [
  {
    number: '01',
    title: 'Our Vision',
    content: [
      'To be the premier African management consulting partner known for turning strategic ambition into durable institutional performance.',
    ],
  },
  {
    number: '02',
    title: 'Our Values',
    content: [
      'Uncompromising analytical rigor and intellectual honesty',
      'Practical execution over abstract slide decks',
      'Accountability and measurable client impact at every milestone',
      'Collaborative capability building that outlives our engagement',
    ],
  },
  {
    number: '03',
    title: 'Our Mission',
    content: [
      'To empower ambitious startups, scale-ups, and established enterprises to solve complex organizational challenges, optimize operations, and thrive through disciplined execution.',
    ],
  },
];

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  category: 'Strategy' | 'Business Transformation' | 'Organisation & People' | 'Market Entry';
  sector: string;
  location: string;
  timeframe: string;
  headlineMetric: string;
  summary: string;
  challenge: string;
  intervention: string[];
  outcomes: string[];
  image?: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    slug: 'fmcg-commercial-turnaround',
    title: 'Commercial & Distribution Turnaround for Regional FMCG Manufacturer',
    category: 'Business Transformation',
    sector: 'Consumer Goods & Distribution',
    location: 'Lagos & Ogun State',
    timeframe: '9 Months · 2025',
    headlineMetric: '+34% Wholesale Revenue',
    summary:
      'Redesigned route-to-market territories, distributor credit controls, and sales force KPIs for a multi-plant Nigerian consumer goods business.',
    challenge:
      'Margin erosion from fragmented distributor territories, rising working-capital lockup, and inconsistent regional sales target visibility.',
    intervention: [
      'Segmented 140+ wholesale partners into tiered performance cohorts with standardized rebate structures.',
      'Rebuilt weekly sales-and-operations planning (S&OP) cadence across Ikeja and Ogun depots.',
      'Deployed interim commercial governance and role-specific sales scorecards.',
    ],
    outcomes: [
      '+34% wholesale revenue growth within 9 months of rollout',
      '22% reduction in overdue trade receivables',
      '18-day improvement in inventory turn across core SKUs',
    ],
    image: GENERATED_IMAGES.workshop,
  },
  {
    id: 'cs-2',
    slug: 'fintech-scaleup-strategy',
    title: 'Five-Year Growth Strategy & Operating Model for Payments Scale-Up',
    category: 'Strategy',
    sector: 'Financial Technology',
    location: 'Lagos, Nigeria',
    timeframe: '16 Weeks · 2025',
    headlineMetric: '2.4x Enterprise Pipeline',
    summary:
      'Partnered with founders and board directors to define B2B expansion strategy, unit-economic guardrails, and executive accountability.',
    challenge:
      'Rapid early transaction growth had outpaced organizational structure, creating overlapping product priorities and rising customer acquisition cost.',
    intervention: [
      'Facilitated two-day executive strategy retreat to align C-suite on three core B2B merchant verticals.',
      'Constructed three-scenario financial feasibility and capital allocation model.',
      'Designed quarterly OKR governance linking product delivery to net revenue retention.',
    ],
    outcomes: [
      '2.4x increase in qualified enterprise merchant pipeline over 2 quarters',
      '19% reduction in monthly burn-to-revenue ratio',
      'Clear 12-month hiring and governance charter adopted by the board',
    ],
    image: GENERATED_IMAGES.boardroom,
  },
  {
    id: 'cs-3',
    slug: 'healthcare-group-org-design',
    title: 'Performance Management & Leadership Architecture for Multi-Site Healthcare Group',
    category: 'Organisation & People',
    sector: 'Healthcare & Diagnostics',
    location: 'Ikeja & Victoria Island, Lagos',
    timeframe: '6 Months · 2024',
    headlineMetric: '-41% Key Staff Turnover',
    summary:
      'Overhauled clinical and administrative reporting lines, competency frameworks, and executive recruitment across four Lagos facilities.',
    challenge:
      'High turnover among senior clinical managers and inconsistent service standards across newly acquired diagnostic centers.',
    intervention: [
      'Conducted firm-wide organizational diagnostic and span-of-control review across 180 staff.',
      'Designed structured performance appraisal, progression bands, and clinical-admin dual leadership model.',
      'Executed executive search for Head of Operations and Finance Controller roles.',
    ],
    outcomes: [
      '41% reduction in annualized key-role attrition within 12 months',
      '96% completion rate on quarterly capability & performance reviews',
      'Unified SOP compliance across all four Lagos branches',
    ],
    image: GENERATED_IMAGES.advisory,
  },
  {
    id: 'cs-4',
    slug: 'agro-industrial-market-entry',
    title: 'Nigeria Market Entry & Feasibility Blueprint for Agro-Processing Venture',
    category: 'Market Entry',
    sector: 'Agribusiness & Industrial Supply',
    location: 'Lagos & Oyo Corridor',
    timeframe: '12 Weeks · 2024',
    headlineMetric: '$4.2M Capex Validated',
    summary:
      'Delivered bankable feasibility study, regulatory licensing roadmap, and off-taker commercial strategy for a new processing facility.',
    challenge:
      'International sponsors needed ground-level validation of raw-material supply security, FX sensitivity, and domestic distribution channels.',
    intervention: [
      'Mapped smallholder aggregation hubs and transport cost curves across South-West Nigeria.',
      'Built stress-tested financial feasibility models under multiple FX and input-cost assumptions.',
      'Structured joint-venture commercial terms with three anchor industrial off-takers.',
    ],
    outcomes: [
      'Bankable feasibility dossier approved by development finance lenders for $4.2M facility capex',
      '70% of Year-1 plant capacity secured via pre-launch off-take agreements',
      'Zero regulatory delays during incorporation and site licensing',
    ],
    image: GENERATED_IMAGES.lagosHq,
  },
  {
    id: 'cs-5',
    slug: 'logistics-process-improvement',
    title: 'Fleet & Dispatch Process Optimization for Commercial Logistics Operator',
    category: 'Business Transformation',
    sector: 'Logistics & Supply Chain',
    location: 'Apapa & Ikeja, Lagos',
    timeframe: '5 Months · 2024',
    headlineMetric: '+28% Asset Utilization',
    summary:
      'Eliminated dispatch bottlenecks, standardized maintenance scheduling, and implemented real-time turnaround metrics.',
    challenge:
      'Chronic empty-backhaul mileage and unscheduled fleet downtime were compressing operating margins below industry benchmarks.',
    intervention: [
      'Mapped end-to-end order-to-delivery cycle across dispatch, warehousing, and billing.',
      'Introduced preventive maintenance gates and route-pairing incentives for dispatch supervisors.',
    ],
    outcomes: [
      '+28% improvement in revenue-generating fleet utilization',
      '31% drop in unscheduled roadside maintenance delays',
    ],
  },
  {
    id: 'cs-6',
    slug: 'energy-services-culture',
    title: 'Post-Merger Culture Integration & Capability Program for Energy Services Firm',
    category: 'Organisation & People',
    sector: 'Energy & Industrial Services',
    location: 'Lagos & Port Harcourt',
    timeframe: '6 Months · 2025',
    headlineMetric: '100% Leadership Retention',
    summary:
      'Harmonized compensation structures, management rituals, and client-delivery standards following a two-company domestic merger.',
    challenge:
      'Two legacy engineering and field-service cultures risked slowing cross-selling and creating friction in project bidding.',
    intervention: [
      'Ran cross-regional culture alignment workshops across 12 department heads.',
      'Harmonized grade structures, bonus metrics, and unified bid-review governance.',
    ],
    outcomes: [
      '100% retention of top-tier technical directors through 12-month post-merger window',
      '2.1x increase in joint cross-unit contract bids won',
    ],
  },
];

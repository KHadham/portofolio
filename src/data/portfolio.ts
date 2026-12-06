export type ModeKey = 'swe' | 'field' | 'media';

export interface MetricItem {
  value: string;
  label: string;
  note: string;
}

export interface ToolkitGroup {
  title: string;
  items: string[];
}

export interface ModeConfig {
  subtitle: string;
  badge: string;
  shapeLabel: string;
  title: string;
  desc: string;
  primaryCta: string;
  secondaryCta: string;
  workEyebrow: string;
  workHeading: string;
  workSub: string;
  dossierTag: string;
  dossierTitle: string;
  dossierBody: string;
  dossierBullets: string[];
  toolkitTitle: string;
  toolkitSub: string;
  toolkitBadge: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDesc: string;
  metrics: MetricItem[];
  toolkit: ToolkitGroup[];
}

export interface ProjectItem {
  id: string;
  pillars: ModeKey[];
  pillarLabel: string;
  badgeColor: string;
  title: string;
  summary: string;
  image: string;
  fallback: string;
  problem: string;
  outcome: string;
  details: string;
  tags: string[];
}

export interface ExperienceItem {
  role: string;
  period: string;
  periodClass: string;
  dotClass: string;
  company: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  period: string;
  periodClass: string;
  institution: string;
}

export interface AdditionalAppItem {
  name: string;
  summary: string;
}

export const CONTACT_EMAIL = 'kh.adham01@gmail.com';
export const WHATSAPP_NUMBER = '6289643849077';
export const WHATSAPP_PREFILL: Record<ModeKey, string> = {
  swe: "Hi Khadam, I'd like to discuss a Senior React Native / Fullstack engineering role or project.",
  field:
    "Hi Khadam, I'd like to inquire about a private mountain trip, overland journey, or outdoor gear rental.",
  media:
    "Hi Khadam, I'd like to inquire about outdoor photography, drone coverage, or video editing.",
};

export const MODE_ORDER: Record<ModeKey, number> = {
  swe: 0,
  field: 1,
  media: 2,
};

export const MODE_HASH: Record<ModeKey, string> = {
  swe: 'SWE',
  field: 'FieldsOps',
  media: 'Media',
};

export const HASH_ALIASES: Record<string, ModeKey> = {
  swe: 'swe',
  field: 'field',
  fieldops: 'field',
  fieldsops: 'field',
  media: 'media',
};

/**
 * Resolves a URL hash (e.g. `#SWE`, `#FieldsOps`, `#Media`) to a valid ModeKey.
 */
export function resolveModeFromHash(rawHash: string): ModeKey | null {
  const normalized = (rawHash || '').replace(/^#/, '').trim().toLowerCase();
  return HASH_ALIASES[normalized] ?? null;
}

export const PROFILE_META: Record<
  ModeKey,
  { shortLabel: string; caption: string; spikeLabel: string; spikeSub: string; dotClass: string }
> = {
  swe: {
    shortLabel: 'React Native & Fullstack',
    caption: 'Weekday mode: architecting offline-first mobile apps, GIS systems & fullstack APIs.',
    spikeLabel: 'SWE',
    spikeSub: 'Laptop & Code',
    dotClass: 'bg-sky-400',
  },
  field: {
    shortLabel: 'Field Ops',
    caption: 'Weekend mode: jungle hat on, 60L carrier loaded, leading mountain & overland trips.',
    spikeLabel: 'Field Ops',
    spikeSub: 'Jungle Hat & Carrier',
    dotClass: 'bg-amber-400',
  },
  media: {
    shortLabel: 'Media Prod',
    caption: 'On-trail mode: camera rigged, drone airborne, capturing 4K mountain stories.',
    spikeLabel: 'Media',
    spikeSub: 'Camera & Drone',
    dotClass: 'bg-rose-400',
  },
};

export const MODE_CONFIG: Record<ModeKey, ModeConfig> = {
  swe: {
    subtitle: 'Senior React Native & Fullstack Dev · ID',
    badge: 'Active Shape: Senior React Native & Fullstack SWE',
    shapeLabel: 'Vertical Spike #1 · Tech',
    title:
      'Senior React Native & Fullstack Developer building offline-first, GIS, and real-time systems.',
    desc: 'Over 5 years delivering complex mobile and web solutions across enterprise, government, agritech, and e-commerce—combining robust offline-first & GIS engineering, automated CI/CD pipelines, and founder-level product sense at Safa Outdoors.',
    primaryCta: 'Inspect Shipped Systems',
    secondaryCta: 'Discuss Role / Contract',
    workEyebrow: 'Verified Production Case Studies',
    workHeading: 'Mobile, Fullstack & GIS Systems Delivered',
    workSub:
      'Selected highlights from 20+ shipped applications across MitraTech Indonesia, Safa Outdoors, Telkom Indonesia, and enterprise clients.',
    dossierTag: 'Static Recruiter Dossier',
    dossierTitle: 'Built for Real-World Constraints, Not Hype',
    dossierBody:
      'I architect software that has to work when cellular signals vanish—from remote palm oil plantations and emergency fire dispatches to QR-tracked camping gear warehouses. As Technical Co-Founder of Safa Outdoors, I bridge deep mobile/backend engineering directly with real business revenue.',
    dossierBullets: [
      '5+ years shipping production React Native, TypeScript, Next.js, Node.js, and NestJS apps',
      'Specialized in offline-first data sync, GIS mapping (Mapbox/Leaflet), QR/GPS & real-time dashboards',
      'Hands-on DevOps release automation with Fastlane, GitHub Actions, CodePush, and Docker',
    ],
    toolkitTitle: 'Technical Skills & Architecture Stack',
    toolkitSub: 'Production technologies verified across mobile, backend, web, and field-ready GIS.',
    toolkitBadge: 'Mon–Fri Core',
    ctaEyebrow: 'Mobile & Fullstack Engineering',
    ctaTitle: 'Need a Senior React Native & Fullstack Engineer who ships resilient products?',
    ctaDesc:
      'Available for senior mobile/fullstack roles, offline-first & GIS architecture consulting, or end-to-end product builds.',
    metrics: [
      { value: '5+ Yrs', label: 'Senior Mobile & Fullstack', note: 'React Native · Node · Next.js' },
      { value: '20+ Apps', label: 'Production Systems', note: 'Gov, Enterprise, AgriTech' },
      { value: 'GIS + Sync', label: 'Offline-First Specialty', note: 'Mapbox, Leaflet, GPS, QR' },
      { value: 'Co-Founder', label: 'Safa Outdoors Tech', note: 'Jandira & SewaCamp' },
    ],
    toolkit: [
      {
        title: 'Mobile Development',
        items: [
          'React Native & TypeScript',
          'Redux Toolkit',
          'Offline-First Architecture',
          'Firebase & CodePush',
        ],
      },
      {
        title: 'Backend & Databases',
        items: [
          'Node.js & NestJS',
          'GraphQL, REST & WebSockets',
          'PostgreSQL, MySQL & Redis',
          'Laravel / PHP & Firestore',
        ],
      },
      {
        title: 'Web Development',
        items: [
          'Next.js & React',
          'Remix Framework',
          'Tailwind CSS & Responsive UI',
          'jQuery & Legacy Integrations',
        ],
      },
      {
        title: 'DevOps, Cloud & GIS',
        items: [
          'GitHub Actions & Fastlane',
          'Docker Containers',
          'GIS · Mapbox & Leaflet',
          'Basic AWS & GCP',
        ],
      },
    ],
  },

  field: {
    subtitle: 'Mountain Guide & Overland Ops · ID',
    badge: 'Active Shape: Field & Travel Specialist',
    shapeLabel: 'Vertical Spike #2 · Field Ops',
    title: 'Mountain guiding, overland transport, and outdoor gear logistics built on safety.',
    desc: 'Weekends and long holidays belong in the field. I lead small-group mountain treks, manage porter and camp logistics, drive long-haul overland routes, and operate an independent outdoor equipment rental fleet across Indonesia.',
    primaryCta: 'View Field Operations',
    secondaryCta: 'Plan a Trip or Rental',
    workEyebrow: 'Field Track Record',
    workHeading: 'Expeditions, Logistics & Gear Fleet',
    workSub:
      'Hands-on operational execution in unpredictable terrain where reliability and clear leadership matter most.',
    dossierTag: 'Field Readiness',
    dossierTitle: 'Calm Execution When Plans Break',
    dossierBody:
      "Weather shifts, vehicles break down, and altitudes test hikers' stamina. Running real-world trips teaches decisive triage, empathetic client communication, and strict safety margins that no classroom can replicate.",
    dossierBullets: [
      'End-to-end trip management: route planning, permits, porter coordination, and camp setup',
      'Experienced overland driver for multi-day Java–Bali–Lombok itineraries',
      'Direct-to-traveler outdoor gear rental with inspected tents, sleeping systems, and packs',
    ],
    toolkitTitle: 'Operational Capabilities & Fleet',
    toolkitSub: 'Field roles and logistics handled directly without middlemen.',
    toolkitBadge: 'Weekend & Holiday',
    ctaEyebrow: 'Expeditions & Gear',
    ctaTitle: 'Planning a private mountain trip or overland journey?',
    ctaDesc:
      'Book guiding, transport, porter coordination, and inspected outdoor gear directly from one accountable operator.',
    metrics: [
      { value: '136+', label: 'Documented Trips', note: 'Verified Google Photos Archive' },
      { value: '30K+', label: 'Field Photos & Clips', note: '2016 – 2025 Expedition Log' },
      { value: '100%', label: 'Safe Return Record', note: 'Strict Weather Protocols' },
      { value: '60+ Units', label: 'Maintained Rental Gear', note: 'Tents, Carriers, Stoves' },
    ],
    toolkit: [
      {
        title: 'Mountain Leadership',
        items: [
          'Route & Pace Management',
          'Weather Risk Assessment',
          'Basic Wilderness First Aid',
          'Camp & Hydration Ops',
        ],
      },
      {
        title: 'Transport & Logistics',
        items: [
          'Long-Haul Overland Driving',
          'Permit & Basecamp Liaison',
          'Porter Team Coordination',
          'Emergency Rerouting',
        ],
      },
      {
        title: 'Outdoor Rental Fleet',
        items: [
          'Ultralight 2P/4P Tents',
          '55L–70L Ergonomic Packs',
          'Cold-Weather Sleeping Bags',
          'Cooksets & Navigation Gear',
        ],
      },
      {
        title: 'Client Experience',
        items: [
          'Private & Small Groups',
          'Beginner-Friendly Briefing',
          'Custom Flexible Itineraries',
          'Transparent Direct Pricing',
        ],
      },
    ],
  },

  media: {
    subtitle: 'Drone Pilot & Visual Producer · ID',
    badge: 'Active Shape: Aerial & Travel Media',
    shapeLabel: 'Vertical Spike #3 · Media',
    title: 'Capturing raw mountain expeditions from summit ridge to final color-graded cut.',
    desc: "I don't just operate cameras in controlled studios—I carry drones, mirrorless rigs, and stabilizers up 3,000m ridges in wind and cold to document authentic outdoor stories, travel brands, and expedition aftermovies.",
    primaryCta: 'Browse Visual Reel & Projects',
    secondaryCta: 'Book Media Coverage',
    workEyebrow: 'Selected Productions',
    workHeading: 'Aerial Cinematography, Photo & Edit',
    workSub: 'Full-pipeline visual storytelling produced under rugged outdoor field conditions.',
    dossierTag: 'Production Pipeline',
    dossierTitle: 'Shoot in the Elements, Deliver Clean Edits',
    dossierBody:
      "Most videographers struggle with steep elevation gain, and most guides don't know exposure triangles or color grading. Combining physical mountain endurance with media production lets me capture angles few crews can reach.",
    dossierBullets: [
      'High-altitude & mountain ridge drone operations with disciplined battery/wind management',
      'Documentary-style photography capturing candid human moments and vast landscapes',
      'Complete post-production: narrative pacing, sound design, and color grading',
    ],
    toolkitTitle: 'Camera, Drone & Post-Production Kit',
    toolkitSub: 'Lightweight, weather-sealed kit optimized for expedition weight limits.',
    toolkitBadge: 'Capture to Final Cut',
    ctaEyebrow: 'Visual Documentation',
    ctaTitle: 'Need authentic outdoor photography, drone footage, or an aftermovie?',
    ctaDesc: 'Available for expedition documentation, outdoor brand campaigns, and travel story editing.',
    metrics: [
      { value: '4K / 60', label: 'Aerial & Ground Capture', note: '10-Bit Color Pipeline' },
      { value: '3,000m+', label: 'High-Altitude Flight Ops', note: 'Mountain Wind Tested' },
      { value: 'Full-Cycle', label: 'Shoot · Sound · Color', note: 'Single-Operator Agility' },
      { value: '72 Hr', label: 'Highlight Turnaround', note: 'Fast Post-Trip Delivery' },
    ],
    toolkit: [
      {
        title: 'Aerial Operations',
        items: [
          'Compact Mountain Drone',
          'ND Filter Exposure Control',
          'Ridge & Tracking Shots',
          'Safe Airspace Planning',
        ],
      },
      {
        title: 'Photo & Video Capture',
        items: [
          'Weather-Sealed Mirrorless',
          'Wide Landscape & Prime Glass',
          'Compact Gimbal Stabilization',
          'Field Audio Capture',
        ],
      },
      {
        title: 'Post-Production',
        items: [
          'DaVinci Resolve Color',
          'Premiere Pro Editing',
          'Lightroom Photo Grading',
          'Sound Design & Pacing',
        ],
      },
      {
        title: 'Deliverables',
        items: [
          'Expedition Aftermovies',
          'Vertical Reels / Shorts',
          'High-Res Photo Galleries',
          'Outdoor Gear Lookbooks',
        ],
      },
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sewacamp-safa',
    pillars: ['swe', 'field'],
    pillarLabel: 'SWE + Field Ops · Co-Founder',
    badgeColor: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/15',
    title: 'SewaCamp — Safa Outdoors Rental & Inventory System',
    summary:
      'End-to-end outdoor gear rental and inventory management app featuring QR/barcode tracking, automated scheduling, and photo-verified damage reporting.',
    image:
      'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/121821/34d399?text=SewaCamp+Safa+Outdoors',
    problem:
      'Manual spreadsheet tracking for tents, carriers, and camping kits caused double bookings during holiday peaks and made it hard to audit returned gear damage.',
    outcome:
      'Automated end-to-end inventory and booking workflows for Safa Outdoors, drastically cutting manual administrative work and eliminating scheduling conflicts.',
    details:
      'Built as Technical Co-Founder using React Native and Firebase (Firestore/Realtime Database). Includes real-time QR/barcode check-in/out scanning, automated rental scheduling, and structured damage reports with photo uploads.',
    tags: ['React Native', 'Firebase', 'QR/Barcode', 'Inventory Ops', 'Safa Outdoors'],
  },
  {
    id: 'jandira-safa',
    pillars: ['swe', 'field'],
    pillarLabel: 'SWE + Field Ops · Co-Founder',
    badgeColor: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/15',
    title: 'Jandira — Travel Management & Itinerary Booking App',
    summary:
      'Direct-to-traveler trip platform for Safa Outdoors enabling users to build multi-destination itineraries, pay securely, and receive WhatsApp notifications.',
    image:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/121821/38bdf8?text=Jandira+Travel+Platform',
    problem:
      'Relying on third-party travel marketplaces cut margins and disconnected customer communication across fragmented manual chats.',
    outcome:
      'Empowered hikers and travelers to discover camping spots, customize itineraries, and complete verified bookings directly with automated WhatsApp alerts.',
    details:
      'Designed and engineered the multi-destination itinerary builder, secure booking & payment gateway integration, and automated WhatsApp notification gateway to keep travelers and guides aligned.',
    tags: ['Fullstack', 'Payment Gateway', 'WhatsApp API', 'Itinerary Builder', 'Safa Outdoors'],
  },
  {
    id: 'ispn-agree-gis',
    pillars: ['swe'],
    pillarLabel: 'Offline-First GIS · MitraTech & Telkom',
    badgeColor: 'text-sky-300 border-sky-400/30 bg-sky-500/15',
    title: 'ISPN & Agree Field Assistant — Offline GIS Land Surveyors',
    summary:
      'Field-hardened mobile surveying platforms for palm oil plantations (ISPN) and agricultural plots (Agree Field Assistant) engineered for zero-signal zones.',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/111827/38bdf8?text=Offline+GIS+Surveyor',
    problem:
      'Field surveyors in remote plantations and farmland lacked reliable cellular coverage, causing lost survey forms and inaccurate manual land measurements.',
    outcome:
      'Enabled accurate GPS plot boundary drawing and offline crop/land data collection with resilient background synchronization to central web dashboards.',
    details:
      'Architected offline-first local storage and conflict-safe sync engines integrated with GIS/Mapbox/Leaflet boundary drawing tools and live GPS telemetry for enterprise and AgriTech teams.',
    tags: ['React Native', 'Offline-First', 'GIS / Mapbox', 'GPS Mapping', 'Data Sync'],
  },
  {
    id: 'sipilu-simpadam',
    pillars: ['swe'],
    pillarLabel: 'Real-Time Civic GIS · MitraTech',
    badgeColor: 'text-sky-300 border-sky-400/30 bg-sky-500/15',
    title: 'Sipilu & SIMPADAM PRO — Election & Fire Dispatch Systems',
    summary:
      'High-reliability government and public safety apps covering real-time election quick counts (Sipilu) and live fire department incident dispatch (SIMPADAM PRO).',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/111827/818cf8?text=Civic+GIS+Real-Time',
    problem:
      'Time-critical civic operations—election tabulation and emergency fire response—cannot tolerate stale location data, delayed alerts, or fragile sync.',
    outcome:
      'Delivered live quick-count dashboards, GIS polling station locators, and photo+GPS public incident reporting with real-time station dispatch tracking.',
    details:
      'Led mobile and fullstack architecture at MitraTech Indonesia using React Native, real-time WebSockets/push notifications, voter lookup APIs, and geospatial station proximity routing.',
    tags: ['Real-Time', 'GIS Locator', 'WebSockets', 'GovTech', 'MitraTech'],
  },
  {
    id: 'gofeat-uncle',
    pillars: ['swe'],
    pillarLabel: 'Enterprise Ops · Patra Badak Arun Solusi',
    badgeColor: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/15',
    title: 'GO Feat & UNCLE — Field Project & Debt Management Suite',
    summary:
      'Connected enterprise tools combining offline-first field task & expense approvals (GO Feat) with unbilled cycle tracking and invoicing (UNCLE).',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/111827/818cf8?text=Enterprise+Finance+Ops',
    problem:
      'Disconnected field progress reports and delayed manual billing created unbilled project cycles, slow expense approvals, and overdue receivable visibility gaps.',
    outcome:
      'Unified mobile-first field progress/budget workflows with automated invoice generation, outstanding project debt dashboards, and payment reminder notifications.',
    details:
      'Implemented offline-capable mobile data collection for field agents, multi-tier expense approval flows, and financial monitoring dashboards tailored for energy/engineering project operations.',
    tags: ['TypeScript', 'Offline-First', 'Finance Ops', 'Invoicing', 'Enterprise'],
  },
  {
    id: 'telkom-ecosystem',
    pillars: ['swe'],
    pillarLabel: 'Scale & CI/CD · Telkom Indonesia',
    badgeColor: 'text-sky-300 border-sky-400/30 bg-sky-500/15',
    title: 'Telkom Mobile Suite — Agree Mart, Sooltan Cashier & MyIndiHome',
    summary:
      'Shipped and iterated on 5+ consumer, AgriTech marketplace, and POS apps—backed by automated Fastlane & GitHub Actions mobile release pipelines.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/111827/38bdf8?text=Telkom+Mobile+Suite',
    problem:
      'Managing frequent feature releases across diverse verticals—farmer marketplaces, Bluetooth POS cashiers, and telco support—made manual builds slow and error-prone.',
    outcome:
      'Delivered reliable direct-from-farmer commerce, Bluetooth thermal receipt printing, bill/quota tracking, and faster automated app releases via CI/CD.',
    details:
      "Contributed across Telkom Indonesia's flagship mobile portfolio (Agree Mart, Sooltan Cashier, MyIndiHome, Bonum, Haioo, Palapa ONE) while establishing Fastlane, CodePush, and GitHub Actions pipelines.",
    tags: ['React Native', 'Fastlane CI/CD', 'Bluetooth POS', 'E-Commerce', 'Telkom'],
  },
  {
    id: 'rinjani-overland',
    pillars: ['field'],
    pillarLabel: 'Field Ops',
    badgeColor: 'text-amber-300 border-amber-400/30 bg-amber-500/15',
    title: 'Zero-Failure Outdoor Gear Maintenance & Rental Ops',
    summary:
      'Standardized inspection, waterproofing, and rapid-turnaround maintenance system for 60+ pieces of expedition-grade camping equipment at Safa Outdoors.',
    image:
      'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/161c16/84cc16?text=Outdoor+Gear+Fleet',
    problem:
      'Budget rental shops frequently hand out broken zippers, damp tents, or missing tent pegs—ruining trips once hikers are already at 2,500m elevation.',
    outcome:
      'Built high repeat-customer trust through QR-serialized gear tagging in SewaCamp, mandatory post-trip drying/seam inspection, and spare-part repair kits in every pack.',
    details:
      'Combines physical equipment discipline with QR/barcode logs inside SewaCamp so worn-out hardware is retired before it fails on a mountain.',
    tags: ['Gear Fleet', 'Quality Control', 'Equipment Repair', 'Safa Outdoors'],
  },
  {
    id: 'volcanic-aerial',
    pillars: ['media'],
    pillarLabel: 'Media Prod',
    badgeColor: 'text-rose-300 border-rose-400/30 bg-rose-500/15',
    title: 'Field-Tested Outdoor Apparel & Gear Visual Series',
    summary:
      'On-location editorial photography and product motion clips showcasing rain shells, packs, and camp stoves in actual mist and highland terrain.',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/191418/fbbf24?text=Outdoor+Product+Photography',
    problem:
      'Local outdoor gear makers struggled to produce rugged mountain campaign assets affordably without sacrificing technical product clarity.',
    outcome:
      'Produced a full seasonal catalog and short-form motion reels over a single weekend trip, pairing authentic trail utility with crisp commercial framing.',
    details:
      'Handled location scouting, natural golden-hour lighting, macro detail shots of waterproof stitching, and consistent filmic color grading across photo and video deliverables.',
    tags: ['Photography', 'Videography', 'Color Grading', 'Outdoor Campaigns'],
  },
  {
    id: 'overland-visual-journal',
    pillars: ['media', 'field'],
    pillarLabel: 'Field + Media',
    badgeColor: 'text-rose-300 border-rose-400/30 bg-rose-500/15',
    title: 'Trans-Java Overland Roadtrip Visual Documentation',
    summary:
      'Dual-role execution as lead overland driver and sole visual documentarian for a 1,400km coastal-to-highland private expedition.',
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80',
    fallback: 'https://placehold.co/900x600/191418/fb7185?text=Overland+Documentary',
    problem:
      'Private travelers wanted a stress-free roadtrip with professional candid memories—without feeling awkwardly followed by a commercial camera crew.',
    outcome:
      'Delivered an unforgettable multi-day itinerary plus a polished private film archive that drove word-of-mouth referrals for subsequent holiday bookings.',
    details:
      'Planned scenic sunrise stops directly into the driving timetable, captured rolling aerial highway shots safely during rest stops, and delivered curated photo galleries before clients landed home.',
    tags: ['Overland Ops', 'Drone Tracking', 'Storytelling', 'Fast Turnaround'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Senior Fullstack Developer',
    period: 'Apr 2023 – Mar 2025',
    periodClass: 'text-sky-300',
    dotClass: 'bg-sky-400',
    company: 'MitraTech Indonesia · Full-Time',
    description:
      'Architected and led critical mobile solutions for government and enterprise partners—centering on offline-first architectures and real-time GIS mapping for systems such as Sipilu, ISPN, SIMPADAM PRO, and Simpus.',
  },
  {
    role: 'Technical Co-Founder',
    period: '2021 – 2025',
    periodClass: 'text-emerald-300',
    dotClass: 'bg-emerald-400',
    company: 'Safa Outdoors · Concurrent Venture',
    description:
      "Founded and engineered Safa Outdoors' core digital stack: SewaCamp (QR/barcode gear rental & inventory via React Native + Firebase) and Jandira (multi-destination trip booking with payment & WhatsApp gateways).",
  },
  {
    role: 'Mobile Developer',
    period: 'Nov 2019 – Feb 2023',
    periodClass: 'text-indigo-300',
    dotClass: 'bg-indigo-400',
    company: 'Telkom Indonesia · Full-Time',
    description:
      'Shipped and iterated on 5+ production apps across e-commerce, AgriTech, POS, and consumer telco (Agree Mart, Agree Field Assistant, Sooltan Cashier, MyIndiHome, Haioo, Bonum, Palapa ONE). Automated mobile releases using Fastlane & GitHub Actions.',
  },
  {
    role: 'Junior PHP Developer',
    period: 'May 2018 – Mar 2019',
    periodClass: 'text-slate-400',
    dotClass: 'bg-slate-500',
    company: 'Lefgrin Tekno Kreatif',
    description:
      "Built server-side PHP / LAMP applications including BKPM's public service queue system with text-to-voice announcements, Smart Tani farmer loan workflows, and Grand Mall Batam's interactive tenant directory.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Sc Computer Science',
    period: '2021 – 2025',
    periodClass: 'text-sky-300',
    institution: 'Universitas Indraprasta PGRI',
  },
  {
    degree: 'Digital Programming Bootcamp',
    period: '2019',
    periodClass: 'text-slate-400',
    institution: 'Arkademy',
  },
];

export const ADDITIONAL_APPS: AdditionalAppItem[] = [
  { name: 'Simpus', summary: 'IoT Device Monitor' },
  { name: 'MGRM Mobile', summary: 'HR & Payslip' },
  { name: 'Andomus', summary: 'Field Canvassing' },
  { name: 'Allo.GG', summary: 'Kanban & Team Chat' },
  { name: 'Haioo', summary: 'Social Travel Feed' },
  { name: 'Palapa ONE', summary: 'QR Event Ticketing' },
  { name: 'Bonum', summary: 'POS & Sales Reports' },
  { name: 'Smart Tani', summary: 'Farmer E-Sign Loans' },
  { name: 'BKPM', summary: 'Voice Queue System' },
  { name: 'Grand Mall Batam', summary: 'Map Directory' },
];

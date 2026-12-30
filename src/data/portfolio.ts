export interface QuestScreen {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

export interface QuestProject {
  id: string;
  stageCode: string;
  shortCode: string;
  worldName: string;
  title: string;
  shortTitle: string;
  questClass: string;
  status: string;
  year: string;
  role: string;
  liveUrl: string;
  liveLabel: string;
  repoUrl?: string;
  serviceMatch: string;
  summary: string;
  challenge: string;
  craft: string;
  outcome: string;
  highlights: string[];
  stack: string[];
  screens: QuestScreen[];
}

export interface ServiceItem {
  id: string;
  index: string;
  badge: string;
  title: string;
  serviceMatch: string;
  turnaround: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface PlaybookStep {
  id: string;
  index: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
  communication: string;
}

export interface ArmoryItem {
  name: string;
  role: string;
  note: string;
  questIds: string[];
}

export interface ArmoryGroup {
  category: string;
  items: ArmoryItem[];
}

export interface DialogueChoice {
  id: string;
  label: string;
  reply: string;
  ctaLabel: string;
  targetId: string;
  serviceMatch?: string;
}

export const STUDIO = {
  brand: 'bypan.',
  founder: 'Muhammad Irfan Niesa Razis',
  shortName: 'Irfan Niesa',
  location: 'Penang, Malaysia',
  timezone: 'Asia/Kuala_Lumpur',
  email: 'irfanniesa7@gmail.com',
  phoneDisplay: '+60 16-466 4977',
  phoneDigits: '60164664977',
  githubUrl: 'https://github.com/ArtoriaSeiba',
  linkedinUrl: 'https://www.linkedin.com/in/irfanniesa',
  domain: 'https://bypan.my',
  availability: 'Available for freelance projects',
  replyWindow: 'Replies within 24h · EN & BM',
  languages: 'English & Bahasa Malaysia',
};

export const DIALOGUE_CHOICES: DialogueChoice[] = [
  {
    id: 'build',
    label: 'I need a website built',
    reply:
      'Let’s build it cleanly. I craft fast business websites and custom web apps with clear scopes and direct founder-to-developer communication. Open the Quest Board to pick your timeline and budget.',
    ctaLabel: 'Open Quest Board',
    targetId: 'contact',
    serviceMatch: 'Business Website & CMS',
  },
  {
    id: 'quests',
    label: 'Inspect the 4 quests',
    reply:
      'Each quest pairs sharp, unpixelated live screenshots with the challenge, engineering craft, and outcome, plus a direct link so you can click through the live site yourself.',
    ctaLabel: 'Jump to the 4 Quests',
    targetId: 'quests',
  },
  {
    id: 'armory',
    label: 'View the armory',
    reply:
      'Want to check the stack behind these builds? Select any tool inside The Armory to see how it supports client projects and which of the 4 quests runs on it.',
    ctaLabel: 'Inspect The Armory',
    targetId: 'armory',
  },
];

/**
 * Curated 4-project lineup: ONLY the 4 approved live projects.
 * Note: GigSpot strictly displays internal application screens (NO landing page).
 */
export const QUESTS: QuestProject[] = [
  {
    id: 'dennburger',
    stageCode: 'STAGE 01',
    shortCode: 'Q1',
    worldName: 'Grill District',
    title: 'DennBurger | Char-grilled Burgers in Kuala Kedah',
    shortTitle: 'DennBurger',
    questClass: 'F&B Commerce · Live Web App',
    status: 'Live',
    year: '2026',
    role: 'UI/UX Redesign & React Build',
    liveUrl: 'https://dennburger.vercel.app/#top',
    liveLabel: 'dennburger.vercel.app',
    serviceMatch: 'Business Website & CMS',
    summary:
      'A fast, appetizing burger storefront and interactive ordering flow built for a late-evening char-grill kitchen in Kampung Sematang, Kuala Kedah.',
    challenge:
      'Late-night chat orders slow down small F&B kitchens and lead to missed add-ons. DennBurger needed a mobile-first storefront where guests browse clearly and build orders before hitting the counter.',
    craft:
      'Rebuilt in React 19, TypeScript, Tailwind CSS v4, and Motion with live open/closed hours, item customization sheets, a persistent mobile cart bar, counter ticket checkout, and a staff portal preview.',
    outcome:
      'Turns casual browsers into clear, ready-to-grill orders in seconds with sharp typography, legible RM pricing, and zero friction across phones and desktops.',
    highlights: [
      'Real-time Kuala Kedah opening-hours indicator and pickup status',
      'Interactive menu grid with customization sheets and instant cart totals',
      'Persistent mobile cart bar plus counter ticket checkout workflow',
      'Built-in staff order management view for kitchen rush simulation',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'Motion'],
    screens: [
      {
        id: 'hero',
        label: 'Storefront Hero',
        caption: 'Live DennBurger hero with Kampung Sematang details, open hours pill, and cart readout',
        src: '/assets/projects/dennburger-live-hero.png',
        alt: 'DennBurger live storefront hero showing char-grilled burgers in Kuala Kedah',
      },
      {
        id: 'menu',
        label: 'Menu & Ordering',
        caption: 'Live "Tonight’s grill" interactive menu grid with filters, search, RM pricing, and Add controls',
        src: '/assets/projects/dennburger-live-menu.png',
        alt: 'DennBurger live interactive menu grid showing burger cards, prices, and Add buttons',
      },
    ],
  },
  {
    id: 'sprout-land',
    stageCode: 'STAGE 02',
    shortCode: 'Q2',
    worldName: 'Verdant Hollow',
    title: 'Sprout Land: Tales of the Verdant Hollow (v2.0)',
    shortTitle: 'Sprout Land v2.0',
    questClass: 'Interactive Game & Showcase · v2.0',
    status: 'Live',
    year: '2026',
    role: 'Game Systems & Web Showcase Build',
    liveUrl: 'https://sproutland.vercel.app/#showcase',
    liveLabel: 'sproutland.vercel.app',
    serviceMatch: 'Interactive Experience / Prototype',
    summary:
      'A cozy pixel-art farming RPG (v2.0) paired with a high-converting showcase featuring story chapters, real gameplay captures, and direct downloads.',
    challenge:
      'Great indie builds lose momentum when buried inside raw repo folders. Sprout Land v2.0 needed a vivid web home that proves real gameplay immediately and makes downloading effortless.',
    craft:
      'Built the 2D farming game using Python, Pygame, PyTMX, and Tiled (5 story chapters, 5 heirloom crops, 3 tool tiers, 10 achievements), then launched a crisp showcase gallery with direct Windows/source downloads.',
    outcome:
      'Demonstrates interactive engineering depth paired with product storytelling that invites visitors to explore real frames and launch the build right away.',
    highlights: [
      '5 story chapters, 5 heirloom crops, fishing, spirits, and 3 tool tiers',
      'Tile-based world authored in Tiled and powered by Pygame + PyTMX',
      'Interactive web showcase gallery with real 1280×720 in-game captures',
      'Direct Windows build (11.12 MB) and source archive download flow',
    ],
    stack: ['Python', 'Pygame', 'PyTMX', 'Tiled', 'HTML / CSS / JS', 'Vercel'],
    screens: [
      {
        id: 'launch',
        label: 'v2.0 Launch Hero',
        caption: 'Live Sprout Land v2.0 launch page highlighting story chapters, crops, tool tiers, and downloads',
        src: '/assets/projects/sproutland-live-hero.png',
        alt: 'Sprout Land Tales of the Verdant Hollow v2.0 landing page hero',
      },
      {
        id: 'showcase',
        label: 'In-Game Showcase',
        caption: 'Live showcase gallery displaying real 1280×720 gameplay with quest log, minimap, and dialogue',
        src: '/assets/projects/sproutland-live-showcase.png',
        alt: 'Sprout Land v2.0 in-game capture showcase with Elder Moss dialogue and quest log',
      },
    ],
  },
  {
    id: 'gigspot',
    stageCode: 'STAGE 03',
    shortCode: 'Q3',
    worldName: 'Backstage Hub',
    title: 'GigSpot | Modern Gig Management & WebAR Rehearsal',
    shortTitle: 'GigSpot',
    questClass: 'Full-Stack SaaS + WebAR',
    status: 'Live',
    year: '2026',
    role: 'Solo Product Design & Full-Stack Build',
    liveUrl: 'https://mygigspot.vercel.app/dashboard',
    liveLabel: 'mygigspot.vercel.app/dashboard',
    repoUrl: 'https://github.com/ArtoriaSeiba/GigSpot',
    serviceMatch: 'Custom Web Application',
    summary:
      'A role-based band operations workspace combining gig scheduling, gear and task tracking, a live Stage View, and browser-based WebAR guitar rehearsal.',
    challenge:
      'Live bands scatter setlists, gig logistics, gear checklists, and chord charts across chats and PDFs. Practising voicings and staying aligned on show day needed one dependable hub.',
    craft:
      'Engineered end-to-end with Next.js, TypeScript, Tailwind CSS, Prisma, and MySQL. Integrated ArUco fretboard calibration and MediaPipe hand tracking for browser WebAR rehearsal, plus Stage View autoscroll.',
    outcome:
      'Replaces fragmented spreadsheets with a crisp role-based dashboard, proving bypan. delivers complex full-stack apps with real-time tools and computer vision.',
    highlights: [
      'Role-based band workspace covering gigs, tasks, repertoire, gear, and finances',
      'WebAR rehearsal studio powered by ArUco markers and MediaPipe hand tracking',
      'Stage View interface with chord charts, tempo autoscroll, and setlist drawer',
      'Normalized MySQL schema managed via Prisma, deployed live on Vercel',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'MySQL', 'MediaPipe', 'ArUco'],
    screens: [
      {
        id: 'dashboard',
        label: 'Band Dashboard',
        caption: 'Internal admin dashboard showing next gig card, open tasks, gear count, and active band workspace',
        src: '/assets/gigspot-dashboard.jpg',
        alt: 'GigSpot internal admin dashboard with upcoming gig RFC MCR Tribute and open tasks',
      },
      {
        id: 'ar',
        label: 'WebAR Rehearsal',
        caption: 'Internal AR rehearsal studio calibrating the guitar fretboard with ArUco and MediaPipe tracking',
        src: '/assets/gigspot-ar.jpg',
        alt: 'GigSpot WebAR rehearsal studio internal screen',
      },
      {
        id: 'stage',
        label: 'Stage View',
        caption: 'Internal Stage View performance screen with chord chart, autoscroll controls, and setlist drawer',
        src: '/assets/gigspot-stage.jpg',
        alt: 'GigSpot internal Stage View interface showing chord chart and setlist',
      },
    ],
  },
  {
    id: 'pestify',
    stageCode: 'STAGE 04',
    shortCode: 'Q4',
    worldName: 'Botanical Lab',
    title: 'Pestify Sdn. Bhd. | Innovating Nature',
    shortTitle: 'Pestify Sdn. Bhd.',
    questClass: 'Client Website · Custom WordPress',
    status: 'Preview Live',
    year: '2026',
    role: 'Freelance Web Design & WordPress Build',
    liveUrl: 'https://pestify-preview.s3-tastewp.com/',
    liveLabel: 'pestify-preview.s3-tastewp.com',
    serviceMatch: 'Business Website & CMS',
    summary:
      'A bespoke corporate website and B2B enquiry catalogue built for Pestify, a USM biotechnology spin-off commercializing patented Bio-BacChi™ enzyme pest management.',
    challenge:
      'Biotech breakthroughs often stay trapped inside dense PDFs or generic corporate templates. Pestify needed credible scientific storytelling, simple WordPress editing, and direct WhatsApp enquiry flows.',
    craft:
      'Designed and coded a custom Kadence child theme with modular CSS tokens, zero page-builder bloat, an interactive 4-stage biological mechanism stepper, and a custom PHP settings manager.',
    outcome:
      'Positions a patented Malaysian biotech brand with clarity and authority, pairing active product proof (10% chitinase, ~8-day window, NPC verified) with frictionless B2B enquiries.',
    highlights: [
      'Custom Kadence child theme crafted around Pestify’s botanical brand identity',
      'Interactive 4-stage Bio-BacChi™ biological mechanism stepper with safety proof',
      'Custom PHP site settings & WooCommerce B2B catalogue without checkout clutter',
      'Direct WhatsApp and spec-request enquiry flows tuned for Malaysian buyers',
    ],
    stack: ['WordPress', 'PHP', 'Kadence Child Theme', 'WooCommerce', 'CSS Tokens', 'JavaScript'],
    screens: [
      {
        id: 'hero',
        label: 'Biotech Hero',
        caption: 'Live TasteWP preview featuring Bio-BacChi™ cutout, key active stats, and direct enquiry CTA',
        src: '/assets/projects/pestify-live-hero.png',
        alt: 'Pestify Sdn. Bhd. live preview hero showing Bio-BacChi product and stats',
      },
      {
        id: 'story',
        label: '4-Stage Bio Story',
        caption: 'Interactive 4-stage biological precision module detailing colony transfer and safety verification',
        src: '/assets/projects/pestify-live-story.png',
        alt: 'Pestify 4-stage Bio-BacChi mechanism interactive section',
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'business-websites',
    index: '01',
    badge: 'Popular',
    title: 'Business Websites & CMS',
    serviceMatch: 'Business Website & CMS',
    turnaround: '2–4 weeks',
    summary:
      'Custom-designed, fast-loading company websites and product catalogues with clean editing controls your team can update directly.',
    deliverables: [
      'Tailored visual direction, never generic cookie-cutter templates',
      'Custom WordPress child theme or lightweight React/Vite build',
      'WhatsApp & enquiry flows tuned for Malaysian customers',
      'Mobile-first QA, speed optimization & technical SEO basics',
    ],
    idealFor: 'SMEs, biotech/tech spin-offs, F&B brands, and service studios.',
  },
  {
    id: 'web-apps',
    index: '02',
    badge: 'Full-Stack',
    title: 'Custom Web Applications',
    serviceMatch: 'Custom Web Application',
    turnaround: '3–6 weeks',
    summary:
      'Dashboards, booking portals, ordering workflows, and internal web tools engineered around how your business actually runs.',
    deliverables: [
      'Full-stack build (Next.js, React, TypeScript, Laravel, Prisma, MySQL)',
      'Role-based authentication & clean relational database design',
      'Responsive UI verified sharply on desktop and mobile screens',
      'Cloud deployment, SSL setup & straightforward handover docs',
    ],
    idealFor: 'Founders, growing operations, and teams replacing spreadsheets.',
  },
  {
    id: 'interactive',
    index: '03',
    badge: 'Launch',
    title: 'Interactive & Launch Sites',
    serviceMatch: 'Interactive Experience / Prototype',
    turnaround: '1–3 weeks',
    summary:
      'Memorable story-driven product launches, interactive showcases, playable prototypes, and high-craft redesigns that stand out.',
    deliverables: [
      'Story-led landing pages with tactile UI motion and crisp visuals',
      'Interactive galleries, product demos, or WebAR/prototype embeds',
      'Accessibility & reduced-motion polish built in from day one',
      'Fast static deployment ready for custom domain cutover',
    ],
    idealFor: 'Indie launches, campaigns, and brands tired of boring pages.',
  },
];

export const PLAYBOOK_STEPS: PlaybookStep[] = [
  {
    id: 'discovery',
    index: '01',
    title: 'Discovery',
    duration: 'Days 1–3',
    summary:
      'We align on your business goal, audience, required features, and launch window over WhatsApp or a short call. You receive a clear written scope and fixed quote before any code is written.',
    deliverables: [
      'Written project scope & priorities',
      'Page flow & feature checklist',
      'Fixed quote & milestone dates',
    ],
    communication: 'Direct WhatsApp or email in English or Bahasa Malaysia. Replies within 24 hours.',
  },
  {
    id: 'build',
    index: '02',
    title: 'Build',
    duration: 'Weeks 1–4',
    summary:
      'I shape the interface, wire the real frontend, backend database or CMS editing tools, and share live staging links at each milestone so you can test early on laptop and phone.',
    deliverables: [
      'Shareable staging previews early',
      'Production frontend, backend & CMS',
      'Core security, speed & mobile polish',
    ],
    communication: 'Short milestone check-ins with live links and numbered feedback rounds.',
  },
  {
    id: 'launch',
    index: '03',
    title: 'Launch',
    duration: 'Final week',
    summary:
      'We run final cross-device QA, verify zero console or link errors, connect your domain and SSL, and walk your team through making updates confidently after go-live.',
    deliverables: [
      'Cross-device QA & zero-error check',
      'Domain, DNS & SSL live cutover',
      'Simple handover guide & launch tweaks',
    ],
    communication: 'Friendly post-launch walkthrough plus a support window for quick tweaks.',
  },
];

export const CREDENTIALS = [
  {
    label: 'Studio Role',
    value: 'Independent Web & Product Developer',
    meta: 'Direct design, engineering & launch with zero agency bloat',
  },
  {
    label: 'Core Focus',
    value: 'Web apps, custom WordPress & interactive UI',
    meta: 'From fast F&B ordering to patented biotech brands',
  },
  {
    label: 'Communication',
    value: 'Former Programming Trainer · Aimsity',
    meta: 'Plain-language updates in English & Bahasa Malaysia',
  },
  {
    label: 'Security Craft',
    value: 'Top 5, UiTM Capture The Flag (CTF)',
    meta: 'OWASP-minded builds, hardened queries & auth',
  },
];

export const ARMORY_GROUPS: ArmoryGroup[] = [
  {
    category: 'Frontend Armory',
    items: [
      {
        name: 'React 19',
        role: 'Interactive UI',
        note: 'Powers snappy state updates, drawers, and mobile ordering flows.',
        questIds: ['dennburger'],
      },
      {
        name: 'Next.js',
        role: 'Full-stack framework',
        note: 'Server routes, role-based dashboards, and fast production bundling.',
        questIds: ['gigspot'],
      },
      {
        name: 'TypeScript',
        role: 'Type safety',
        note: 'Keeps complex forms, carts, and band permissions predictable and bug-free.',
        questIds: ['dennburger', 'gigspot'],
      },
      {
        name: 'Tailwind CSS',
        role: 'Design system styling',
        note: 'Consistent spacing, sharp pixel frames, and responsive mobile layouts.',
        questIds: ['dennburger', 'gigspot'],
      },
      {
        name: 'Motion',
        role: 'Tactile micro-interactions',
        note: 'Crisp 60fps transitions with full reduced-motion accessibility.',
        questIds: ['dennburger'],
      },
    ],
  },
  {
    category: 'Backend & CMS',
    items: [
      {
        name: 'WordPress',
        role: 'Client CMS',
        note: 'Easy editing controls so your team updates copy and products directly.',
        questIds: ['pestify'],
      },
      {
        name: 'PHP',
        role: 'Custom theme logic',
        note: 'Bespoke Kadence child-theme settings without bloated page builders.',
        questIds: ['pestify'],
      },
      {
        name: 'WooCommerce',
        role: 'B2B catalogue',
        note: 'Structured product showcase tuned for enquiry flows without checkout clutter.',
        questIds: ['pestify'],
      },
      {
        name: 'Prisma & MySQL',
        role: 'Relational database',
        note: 'Clean schemas connecting bands, gigs, setlists, tasks, and gear inventory.',
        questIds: ['gigspot'],
      },
    ],
  },
  {
    category: 'Interactive & Special',
    items: [
      {
        name: 'MediaPipe / WebAR',
        role: 'Browser computer vision',
        note: 'Real-time fretting hand tracking directly inside the browser camera view.',
        questIds: ['gigspot'],
      },
      {
        name: 'ArUco Markers',
        role: 'Pose calibration',
        note: 'Anchors virtual chord diagrams accurately onto a physical guitar fretboard.',
        questIds: ['gigspot'],
      },
      {
        name: 'Python & Pygame',
        role: '2D game engine',
        note: 'Drives Sprout Land v2.0’s farming loop, chapters, and achievements.',
        questIds: ['sprout-land'],
      },
      {
        name: 'Tiled & PyTMX',
        role: 'Level & map authoring',
        note: 'Tile-based world design with layered collisions and NPC zones.',
        questIds: ['sprout-land'],
      },
    ],
  },
  {
    category: 'Deploy & Craft',
    items: [
      {
        name: 'Vercel',
        role: 'Edge hosting',
        note: 'Instant HTTPS previews, fast global CDN, and zero-downtime launches.',
        questIds: ['dennburger', 'sprout-land', 'gigspot'],
      },
      {
        name: 'Vite',
        role: 'Build tooling',
        note: 'Ultra-fast dev feedback and lean production JavaScript bundles.',
        questIds: ['dennburger'],
      },
      {
        name: 'CSS Design Tokens',
        role: 'Maintainable theming',
        note: 'Cohesive color, spacing, and typography tokens across every breakpoint.',
        questIds: ['pestify'],
      },
      {
        name: 'JavaScript',
        role: 'Progressive enhancement',
        note: 'Interactive story steppers, galleries, and lightweight UI controls.',
        questIds: ['sprout-land', 'pestify'],
      },
    ],
  },
];

export const BRIEF_PROJECT_TYPES = [
  'Business Website & CMS',
  'Custom Web Application',
  'Interactive Experience / Prototype',
  'Redesign Existing Site',
  'Speed / Security Audit',
  'Maintenance / Retainer',
];

export const BRIEF_TIMELINES = [
  'Urgent (1–2 weeks)',
  'Standard (3–6 weeks)',
  'Flexible / Next quarter',
];

export const BRIEF_BUDGETS = [
  'Under RM 2,000',
  'RM 2,000 – RM 5,000',
  'RM 5,000 – RM 10,000',
  'RM 10,000+',
  'Let’s discuss scope',
];

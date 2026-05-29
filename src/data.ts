import { Project, ApproachStep } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'thesis-recommender',
    title: 'Research Field & Adviser Matcher System',
    category: 'Software Development',
    focus: 'TF-IDF Text Calculations, Academic NLP Modeling, Relational Databases',
    summary: 'Developed an intelligent research category matching engine using the TF-IDF algorithm to recommend thesis supervisors for university students.',
    duration: '2 Years (Sept 2023 – Sept 2025)',
    role: 'Main Lead Developer',
    description: 'This search and evaluation engine was created as my major thesis project at Paulus Indonesia Christian University. The thesis investigated text similarity matching to classify student thesis drafts and suggest highly congruent thesis supervisors automatically, significantly streamlining administrative paper queues.',
    imageSeed: 'thesis',
    imageSrc: '',
    colorTheme: '#1f4fff',
    tags: ['NLP Matching Engine', 'TF-IDF Algorithm', 'MySQL Database', 'Research Classification'],
    challenge: 'Students experienced choice congestion and advisor mismatch due to lack of a unified indexing directory for faculty research papers and advisor historical fields of interest, leading to project delays.',
    solution: 'Engineered a text processing workflow with TF-IDF algorithms and keyword filters. The analyzer strips, tokenizes, and weights abstract segments, matching them with high probability against lecturer research indexes stored in the system database.',
    deliverables: [
      'Tokenization & TF-IDF Extraction Pipeline',
      'Lecturer Academic Profile Database Scheme',
      'Responsive Search & Submission Web Utility',
      'Unified Administrative Control Dashboard'
    ]
  },
  {
    id: 'tindog-ui',
    title: 'TinDog UI — Modern Matching Layout',
    category: 'UI/UX Design',
    focus: 'User-Centered Interface Layouts, Vector Logo Sets, Responsive Prototyping',
    summary: 'Designed and coded an elegant pet-discovery website concept featuring dynamic vector lines, responsive card stacks, and custom illustrations.',
    duration: '1 Month (Winter 2025)',
    role: 'UX Designer & Front-End Developer',
    description: 'An interactive exploration of pet-discovery interface flows. Designed in-depth wireframes in Figma, created graphic vector emblems in Inkscape and Photopea, and developed the final high-definition mobile-first responsive layout.',
    imageSeed: 'tindog',
    imageSrc: '',
    colorTheme: '#6f8cff',
    tags: ['Mobile UI Layouts', 'Inkscape Illustration', 'Front-End Development', 'Interaction Design'],
    challenge: 'Standard pet-matching platforms suffer from cluttered layouts, making registration and contact funnels confusing for mobile-first users.',
    solution: 'Styled a touch-friendly card stack grid that prioritizes pet profiles and primary navigation actions, ensuring high page loading benchmarks and visual layout balance.',
    deliverables: [
      'High-Fidelity Figma Web Mockup Frames',
      'Custom Brand Logotype & Vector Pack',
      'Responsive Mobile-First Booking Interface',
      'Interaction Flow and Usability Audits'
    ]
  },
  {
    id: 'rgarage-system',
    title: 'RGarage Modification IT Systems Design',
    category: 'Operational IT',
    focus: 'Transaction documentation, records tracking, system administration',
    summary: 'Optimized parts inventory trackers, finance ledger schemas, and client correspondence channels for RGagage Modification.',
    duration: 'Ongoing Over 5 Years',
    role: 'Administrator & Finance Officer',
    description: 'Engineered a suite of structured local data systems to support customized automotive operations at RGarage Modification. Developed streamlined records tracking, material stock control, and invoice reporting procedures.',
    imageSeed: 'rgarage',
    imageSrc: '',
    colorTheme: '#ef4444',
    tags: ['Inventory Tracking', 'IT System Administration', 'Invoice Ledger Schemes', 'Records Auditing'],
    challenge: 'Automotive workshops handle complex supplier workflows, custom client order changes, and varying material stock lists, making paper invoicing error-prone.',
    solution: 'Designed and deployed systematic client billing formats and materials tracking lists, reducing data handling errors and improving administrative clarity across regional teams.',
    deliverables: [
      'Digital Transaction Form layouts',
      'Materials Inventory Logging Schemes',
      'Vendor Contact Database Sheets',
      'Financial Reporting & Operations Checklists'
    ]
  }
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Troubleshoot & Analyze',
    description: 'Starting with absolute diagnostics of hardware, software, or business operational requirements to locate core problems and define structural solutions.',
    detailedPoints: [
      'Diagnosing systemic database, network, and application crashes.',
      'Documenting exact client or student goals to create aligned project maps.',
      'Sifting through legacy administrative backlogs to discover process bottlenecks.'
    ],
    iconName: 'Compass'
  },
  {
    number: '02',
    title: 'Architect Clean Systems',
    description: 'Designing modular, reusable data schemes, clean-code web interfaces, and high-clarity graphic materials that maintain structural grids.',
    detailedPoints: [
      'Normalizing databases and setting query pathways like TF-IDF indexes.',
      'Shaping tactile interactive UI mockups and drawing vector silhouettes.',
      'Enforcing strict graphic typographies for clear branding communication.'
    ],
    iconName: 'Layers'
  },
  {
    number: '03',
    title: 'Validate & Deliver',
    description: 'Subjecting all prototypes or operation checklists to rigorous debugging, performance benchmarks, and feedback loops to guarantee outcomes.',
    detailedPoints: [
      'Conducting browser loading audits and refactoring code bases.',
      'Verifying technical documentation sheets, ledger precision, and print alignments.',
      'Performing database transaction checks to minimize regional team friction.'
    ],
    iconName: 'RefreshCw'
  }
];

export const DESIGN_SKILLS = [
  {
    name: 'IT Support & Diagnostics',
    description: 'Expertise in computer systems repair, OS installation, network configuration, local software testing, and helpdesk user assistance.',
    tools: 'Hardware diagnostic rigs, operating system deployment, database troubleshooting',
    efficiency: 95
  },
  {
    name: 'Software Development',
    description: 'Coded database recommendation systems and modern web portals using clean, semantic elements and logical processing algorithms.',
    tools: 'PHP, HTML, CSS, JavaScript, Basic Web Architecture, Database Matching',
    efficiency: 88
  },
  {
    name: 'UI/UX Design',
    description: 'Certified builder of tactile design wireframes and human-centered user interactions centered on absolute layout clarity.',
    tools: 'Figma, CODEPOLITAN UI/UX certified foundations, layout grids, components',
    efficiency: 90
  },
  {
    name: 'Digital & Print Design',
    description: 'Specialist in custom vector asset creation, catalog graphics, digital marketing artwork, and restaurant digital/print menus.',
    tools: 'Inkscape, Adobe Illustrator, Photopea, Adobe Photoshop, CapCut',
    efficiency: 92
  },
  {
    name: 'Productivity & Database Control',
    description: 'Highly proficient manager of relational spreadsheet engines, word reporting processors, financial transaction documents, and MySQL databases.',
    tools: 'Microsoft Office (Word, Excel, PowerPoint), MySQL, Document Archiving databases',
    efficiency: 96
  }
];

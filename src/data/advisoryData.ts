import type { CaseStudy, CoreValueTile, ExecutionModule } from '../types/advisory';

export const PERSONAL_NAME = 'Yassine';
export const BRAND_NAME = 'Lift Off Nexus';

export const DEFAULT_HERO_PORTRAIT_URL =
  '/assets/aistudio/yassine_hero_portrait_1797530498499.webp';

export const BIOGRAPHY_IMAGE_URL =
  '/assets/aistudio/yassine_biography_workspace_1797530498392_474049c9.webp';

export const CORE_VALUE_TILES: CoreValueTile[] = [
  {
    id: 'plan',
    index: '01',
    title: 'A Clear Plan',
    line: 'Financial logic and high-leverage inputs—zero guesswork or hype.',
  },
  {
    id: 'structure',
    index: '02',
    title: 'Real Structure',
    line: 'Calm internal ecosystems where people, process, and goals align.',
  },
  {
    id: 'deals',
    index: '03',
    title: 'Closed Deals',
    line: 'Authority positioning and sales policy built to convert trust into revenue.',
  },
];

export const OPTIONAL_EXECUTION_CAPABILITIES: string[] = [
  'Paid acquisition & advertising strategy',
  'Conversion websites, editorial positioning & funnels',
  'GoHighLevel CRM & lifecycle automation ecosystems',
  'Sales scripting, pitching architecture & closing systems',
];

export const EXECUTION_EXECUTIVE_POSITIONING =
  'Yassine leads the commercial strategy, sales policy, and key partnerships directly—never selling personal tactical labor. When approved architecture requires implementation, this optional execution arm is deployed strictly by my dedicated team.';

export const EXECUTION_MODULAR_PAIRING_NOTE =
  'Scoped as an optional team-deployed add-on: activate 1 module individually or bundle up to 6 modules inside a broader executive partnership.';

export const EXECUTION_MODULES: ExecutionModule[] = [
  {
    number: '01',
    slug: 'ai-buying-assistant',
    route: '/execution/ai-buying-assistant',
    title: 'Marketing AI — Buying Assistant',
    shortDropdownSubtitle:
      'Assists buyer decisions—not a replacement for marketers. Human-led only.',
    outcomeStatement:
      'Adds a calm, structured buying-guidance layer inside an existing human-led marketing system—helping qualified buyers navigate options and reach real people faster.',
    imageUrl: '/assets/aistudio/execution_ai_cx_1797535539524_b6982610.webp',
    imageAlt:
      'Quiet luxury travertine lounge representing structured buyer guidance and human-led conversion',
    costlyMyth: {
      headline: 'Software alone cannot create demand, replace marketers, or generate revenue.',
      detail:
        'Installing generic chat widgets onto an unclear offer adds noise without closing deals. First human leadership defines positioning, qualification rules, and offer architecture; then our team deploys a focused buying-assistant layer that supports buyers and hands off cleanly to real staff.',
    },
    scopeCovers: [
      'Focused conversion assistant trained strictly on approved commercial rules and offer boundaries',
      'Guided buyer FAQ, availability triage, and structured pre-call readiness',
      'Immediate handoff to real account, sales, or concierge team members without friction',
    ],
    executivePositioningNote: EXECUTION_EXECUTIVE_POSITIONING,
    modularPairingNote: EXECUTION_MODULAR_PAIRING_NOTE,
  },
  {
    number: '02',
    slug: 'team-workflow-platforms',
    route: '/execution/team-workflow-platforms',
    title: 'Custom Team Workflow Platforms',
    shortDropdownSubtitle:
      'Internal request & department routing that organizes real teams. Structure, not leverage.',
    outcomeStatement:
      'Organizes how real people submit requests, approve milestones, and hand off work across departments—built to serve executive judgment, never substitute for it.',
    imageUrl: '/assets/aistudio/execution_ai_executive_1797535539765_8d671fda.webp',
    imageAlt:
      'Minimalist dark walnut strategy room representing cross-department clarity and human-led workflow architecture',
    costlyMyth: {
      headline: 'A platform without clear human ownership only accelerates internal confusion.',
      detail:
        'Off-the-shelf trackers and automated dashboards do not create leadership, margin, or accountability on their own. Strategy defines who owns every decision and approval gate; then our team builds a tailored internal workflow platform around your actual departments.',
    },
    scopeCovers: [
      'Bespoke request intake, milestone tracking, and cross-department approval queues',
      'Role-specific internal views reducing status meetings and lost email threads',
      'Lightweight micro-process documentation keeping real teams aligned under clear leadership',
    ],
    executivePositioningNote: EXECUTION_EXECUTIVE_POSITIONING,
    modularPairingNote: EXECUTION_MODULAR_PAIRING_NOTE,
  },
  {
    number: '03',
    slug: 'funnels-crm-automation',
    route: '/execution/funnels-crm-automation',
    title: 'Funnels, CRM & Automation',
    shortDropdownSubtitle:
      'Connected pipelines built after your sales policy exists. Never standalone.',
    outcomeStatement:
      'Replaces scattered tools and broken handoffs with one connected commercial engine—engineered to execute an executive sales policy, never to substitute for one.',
    imageUrl: '/assets/aistudio/capability_funnels_crm_1797531188635_2204e249.webp',
    imageAlt:
      'Architectural studio desk with brushed bronze lamp and dark plaster wall representing structured CRM architecture',
    costlyMyth: {
      headline: 'Buying software subscriptions does not create commercial direction.',
      detail:
        'Founders layer landing pages, CRM logins, and AI auto-responders on top of an undefined sales sequence—expecting tools to think for them. I lock the qualification policy and commercial sequence first; then our execution team builds the technical infrastructure to enforce it.',
    },
    scopeCovers: [
      'Conversion websites and structured sales funnels',
      'Complete CRM architecture and pipeline logic (GoHighLevel-style ecosystems)',
      'Automated follow-up, qualification, and reporting workflows',
    ],
    executivePositioningNote: EXECUTION_EXECUTIVE_POSITIONING,
    modularPairingNote: EXECUTION_MODULAR_PAIRING_NOTE,
  },
  {
    number: '04',
    slug: 'traffic-acquisition',
    route: '/execution/traffic-acquisition',
    title: 'Paid & Organic Traffic',
    shortDropdownSubtitle:
      'Distribution deployed once the commercial plan is locked. No shortcuts.',
    outcomeStatement:
      'Stops burning capital on loud, desperate ads and deploys media only after unit economics, buyer targeting, and commercial margins are locked.',
    imageUrl: '/assets/aistudio/capability_traffic_acquisition_1797531188746.webp',
    imageAlt:
      'Warm limestone architectural colonnade with rhythmic shadows representing disciplined paid and organic distribution',
    costlyMyth: {
      headline: 'Louder ad spend and vanity impressions never repair a weak offer.',
      detail:
        'Buying cheap clicks or chasing platform volume attracts low-intent shoppers who drain calendars and pressure pricing. Direction determines which buyers you attract; my team activates paid and organic channels strictly around high-margin commercial targets.',
    },
    scopeCovers: [
      'Paid advertising architecture across core platforms',
      'Organic reach strategy and algorithm-aligned distribution',
      'Buyer-intent targeting and conversion tracking',
    ],
    executivePositioningNote: EXECUTION_EXECUTIVE_POSITIONING,
    modularPairingNote: EXECUTION_MODULAR_PAIRING_NOTE,
  },
  {
    number: '05',
    slug: 'brand-sales-policy',
    route: '/execution/brand-sales-policy',
    title: 'Brand Structure & Sales Policy',
    shortDropdownSubtitle:
      'Positioning and deal-closing architecture for real buyers. Judgment first.',
    outcomeStatement:
      'Eliminates weak positioning where founders stay busy online while struggling to close high-ticket buyers without discounting.',
    imageUrl: '/assets/aistudio/234235345e_516ab04d.webp',
    imageAlt:
      'Yassine in his private workspace mapping brand positioning, qualification, and price-floor policy on a whiteboard while aligning four remote execution specialists',
    costlyMyth: {
      headline: 'Visibility without commercial posture turns principals into unpaid advisors.',
      detail:
        'Frequent posting or nervous discounting weakens buyer confidence and forces teams to improvise on sales calls. Buyers hate being sold and love to buy when market posture, pricing boundaries, and deal-closing policies are unmistakably clear.',
    },
    scopeCovers: [
      'Executive brand positioning and market differentiation',
      'Sales politics, pitching frameworks, and objection handling',
      'Buyer-psychology CTA structure designed to close deals',
    ],
    executivePositioningNote: EXECUTION_EXECUTIVE_POSITIONING,
    modularPairingNote: EXECUTION_MODULAR_PAIRING_NOTE,
  },
  {
    number: '06',
    slug: 'operational-team-systems',
    route: '/execution/operational-team-systems',
    title: 'Operational Team & Systems',
    shortDropdownSubtitle:
      'Clear team roles and right-sized micro-processes. Support, not the engine.',
    outcomeStatement:
      'Exposes the myth that hiring cheaper bodies, replacing judgment with AI, or cutting corners creates compounding margin.',
    imageUrl: '/assets/aistudio/capability_team_systems_1797531189333_112c41b0.webp',
    imageAlt:
      'Minimalist warm oak and blackened steel architectural corridor representing aligned internal systems',
    costlyMyth: {
      headline: 'Adding cheap labor or brittle shortcuts multiplies internal friction.',
      detail:
        'Stacking overloaded roles or cutting corners creates silent handoff failures, staff turnover, and reactive firefighting. After strategic direction sets the priorities, our systems arm helps install crisp team scopes and repeatable micro-processes.',
    },
    scopeCovers: [
      'Clear employee role boundaries and realistic execution scopes',
      'Internal micro-processes, SOPs, and accountability loops',
      'Right-sized team direction eliminating churn-and-burn cycles',
    ],
    executivePositioningNote: EXECUTION_EXECUTIVE_POSITIONING,
    modularPairingNote: EXECUTION_MODULAR_PAIRING_NOTE,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    number: '01',
    slug: 'aura-dental-collective',
    route: '/work/aura-dental-collective',
    industry: 'Aesthetic Dentistry',
    name: 'Aura Dental Collective',
    kind: 'b2b',
    imageUrl: '/assets/aistudio/venture_aura_dental_1797530499544_2518f78e.webp',
    imageAlt: 'Minimalist warm travertine and oak private aesthetic dental consultation lounge',
    summary:
      'Replaced discount-driven churn with a structured financial plan, consultation positioning, and high-trust patient acquisition model.',
    executiveHeadline:
      'Restoring Case Margin and Clinical Authority by Removing Discount Acquisition',
    horizon: '9-Month Strategic Mandate',
    engagementModel: 'Planification + Commercial Architecture',
    snapshot: [
      { label: 'Case Acceptance', value: '34% → 68%' },
      { label: 'Discounted Consults', value: '46% → 0%' },
      { label: 'Margin / Chair Hour', value: '+41% in 6 Mo' },
      { label: 'Front-Desk Turnover', value: '3 / Yr → 0' },
    ],
    behindClosedDoors: {
      heading: '01. Behind Closed Doors',
      narrative: [
        'Aura Dental Collective had clinical mastery and loyal patient referrals, yet revenue stalled while the founding dentist spent evenings auditing ad spend and managing front-desk burnout.',
        'Low-cost coordinators were overloaded with social posting, insurance verification, and cosmetic follow-ups, while promotional voucher ads flooded the schedule with price shoppers.',
      ],
      disconnectedInputs: [
        'Campaigns optimized for raw inquiry volume instead of restorative treatment readiness.',
        'Front-desk coordinators forced to pitch high-ticket plans without buying alignment.',
        'Clinical capacity booked without a per-chair-hour financial floor.',
      ],
    },
    planningDiagnosis: {
      heading: '02. Planning & Financial Diagnosis',
      narrative: [
        'Twelve months of clinic ledgers revealed a techniques-over-outcomes bottleneck: the practice did not lack patient demand; it lacked input selection and pricing structure.',
        'Eliminating low-margin promotions freed 14 clinical hours weekly and redirected commercial focus strictly toward pre-qualified aesthetic and implant consultations.',
      ],
      inputToOutputShift: [
        {
          priorInput: 'Broad voucher ads attracting discount shoppers',
          restructuredInput: 'Educational case briefs & transparent investment range up front',
          commercialOutput: 'Qualified aesthetic patients arriving pre-aligned on fee range',
        },
        {
          priorInput: 'Overloaded coordinator juggling ads, phones & follow-up',
          restructuredInput: 'Clear separation between intake triage and treatment concierge',
          commercialOutput: 'Zero front-desk churn and 68% case acceptance',
        },
        {
          priorInput: 'Ad-hoc monthly marketing spend with no margin rule',
          restructuredInput: 'Weekly input-to-output ledger tied to chair utilization',
          commercialOutput: '+41% net margin per clinical hour within two quarters',
        },
      ],
    },
    ecosystemAndSalesPolicy: {
      heading: '03. Ecosystem & Sales Policy Built',
      narrative: [
        'The founder returned strictly to the Artist seat—clinical artistry and patient trust—while Yassine governed commercial positioning, consultation flow, and role boundaries.',
      ],
      structuralPillars: [
        'Replaced discount offers with a refundable diagnostic reserve for cosmetic consultations.',
        'Defined single-lane scopes across clinical assistants, coordinators, and creative contractors.',
        'Built a calm post-consult follow-up cadence aligned to buyer decisions rather than pressure.',
      ],
    },
    compoundingOutcome: {
      heading: '04. Compounding Commercial Outcome',
      narrative: [
        'Within six months, Aura Dental Collective generated higher net profit across fewer total appointments while reclaiming two clinical afternoons per week.',
      ],
      verifiedOutcomes: [
        'Case acceptance doubled from 34% to 68% on restorative and aesthetic plans.',
        'Zero promotional discounting across inbound channels.',
        'Zero staff turnover over the following 12 months.',
      ],
    },
    optionalExecutionBuildout: OPTIONAL_EXECUTION_CAPABILITIES,
  },
  {
    number: '02',
    slug: 'accenture-song',
    route: '/work/accenture-song',
    industry: 'Enterprise & B2B Commerce',
    name: 'Accenture Song',
    kind: 'b2b',
    imageUrl: '/assets/aistudio/venture_accenture_song_1797698579149_bac285f1.webp',
    imageAlt:
      'Minimalist warm limestone showroom interior with oak seating and tablet displaying spatial layout geometry',
    summary:
      'Directed a nine-month commercial interactive-commerce initiative uniting real-scale product visualization with enterprise retail checkout—turning remote hesitation into confident purchasing.',
    executiveHeadline:
      'Closing the Confidence Gap Between Online Browsing and High-Intent Retail Conversion',
    horizon: '9-Month Commercial Mandate',
    engagementModel: 'Executive Project Direction & Go-To-Market',
    seoTitle:
      'Accenture Song — Enterprise & B2B Commerce Strategy | Yassine — Lift Off Nexus',
    seoDescription:
      'How Yassine led a nine-month enterprise commerce initiative at Accenture Song (Wayfair flagship adoption), connecting interactive 3D and spatial buying layers directly to conversion and retention.',
    seoKeywords: [
      'Accenture Song',
      'enterprise commerce strategy',
      'B2B commercial direction',
      'Wayfair retail conversion',
      'interactive buying experience',
      'Lift Off Nexus',
      'Yassine',
    ],
    referenceBrandsLabel: 'Retailers Referenced Under This Content Standard',
    referenceBrands: [
      'Wayfair',
      'Walmart',
      'Target',
      'The Home Depot',
      'Modway',
      'Art.com',
      'Island Stone',
    ],
    disconnectedInputsLabel: 'Commercial Friction Identified',
    tableHeaders: ['Prior Buying Gap', 'Strategic Commercial Shift', 'Buyer & Revenue Logic'],
    verifiedOutcomesLabel: 'Reported Commercial Impact (Source Validation)',
    hideOptionalExecution: true,
    snapshot: [
      { label: 'Mandate Duration', value: '9 Months' },
      { label: 'Prefer AR Stores', value: '61% Shoppers' },
      { label: 'Repeat Visits', value: '71% Return' },
      { label: 'Price Willingness', value: '+40% Pay More' },
    ],
    behindClosedDoors: {
      heading: '01. The Business Challenge',
      narrative: [
        'Accenture—a global professional services firm reaching a $177B valuation in January 2025 with over 721,000 people serving clients in more than 120 countries—needed a stronger commercial layer to bridge physical retail assurance with online buying.',
        'Major furniture and home-goods retailers such as Wayfair faced a familiar revenue bottleneck: online shoppers hesitated to commit to high-consideration purchases—flooring, seating, and room furnishings—when they could only evaluate static photographs disconnected from their real living spaces.',
      ],
      disconnectedInputs: [
        'Static product photography left remote buyers guessing on scale, proportion, and material fit—delaying checkout decisions.',
        'Physical samples created a broken handoff between offline reassurance and online store purchasing.',
        'Enterprise retail catalogs lacked an interactive commercial layer capable of defending premium pricing and reducing buyer hesitation.',
      ],
    },
    planningDiagnosis: {
      heading: '02. Market Research & Strategic Direction',
      narrative: [
        'Directing the commercial direction alongside software engineering, art direction, front-end, photography, 3D production, quality assurance, and project management teams, Yassine anchored the initiative around buyer psychology—not technology for its own sake.',
        'Market research on Wayfair’s core buyer base—median income $75,000, aged 35–65, with 45% of sales generated by buyers aged 31–50—confirmed what actually moved deals: faster buying confidence, seamless full-room context, and less friction from first impression to checkout.',
      ],
      inputToOutputShift: [
        {
          priorInput: 'Static, isolated product catalog imagery',
          restructuredInput: 'Interactive real-scale 3D & AR room visualization ("Cover Layer")',
          commercialOutput: 'Buyers validate fit and aesthetics before committing to purchase',
        },
        {
          priorInput: 'Disconnected physical sample cards & online checkout',
          restructuredInput: 'Unified storefront pathway linking physical samples to live online visualization',
          commercialOutput: 'Shorter evaluation cycle and stronger cross-channel engagement',
        },
        {
          priorInput: 'Category-by-category flooring & furniture guesswork',
          restructuredInput: 'Full-space AR flooring & customizable interior viewing in a single flow',
          commercialOutput: 'Higher perceived value with 40% willing to pay more for pre-purchase interaction',
        },
      ],
    },
    ecosystemAndSalesPolicy: {
      heading: '03. Go-To-Market & Sales Architecture',
      narrative: [
        'Rather than pitching a standalone novelty feature, the offer was structured as a commercially deployable retail package—aligning production assets, cross-department teams, and sales-enablement materials under one clear value proposition for enterprise buyers.',
      ],
      structuralPillars: [
        'Positioned Augmented Reality directly as a conversion and return-reduction lever for enterprise retail leadership—not a speculative tech add-on.',
        'Built repeatable commercial showcase assets spanning interactive product layers, full-space flooring visualization, and mobile-ready buying demos.',
        'Streamlined the buying path so shoppers move seamlessly from exploring options inside their own room directly to e-commerce purchase.',
      ],
    },
    compoundingOutcome: {
      heading: '04. Commercial Impact & Revenue',
      narrative: [
        'By connecting full-space visualization directly with e-commerce checkout, the finished commercial model extended the buyer journey beyond static listings and physical samples—strengthening retail confidence, retention, and pricing power across major home-goods brands.',
      ],
      verifiedOutcomes: [
        '61% of shoppers reported preferring stores equipped with AR buying tools.',
        '71% indicated they return more often to interactive storefronts.',
        '40% reported willingness to pay more when given interactive pre-purchase validation.',
      ],
    },
    visualLayout: {
      heroImage: {
        src: '/assets/aistudio/Accenture_Song_AR_Flooring.mp4',
        alt: 'Animated mobile augmented reality flooring demo showing full-room tile surface previews in real time',
        label: 'Full-Space AR Flooring · Live AR Demo',
        caption:
          'Allowing shoppers to preview real-scale flooring transformations across their entire room before committing to checkout.',
        fit: 'contain',
        surface: 'white',
        backdropSrc: '/assets/aistudio/Accenture_Song_Case_Study_Background_516439dd_28d36cce.webp',
      },
      brandsStrip: {
        src: '/assets/aistudio/client-brands-strip_6bd8dd58.webp',
        alt: 'Retailer logos referenced under the Accenture Song content standard: Walmart, Target, Modway, Art.com, Wayfair, The Home Depot, and Island Stone',
        heading: 'Retailers Referenced Under This Content Standard · Source PDF',
      },
      contextVisual: {
        src: '/assets/aistudio/Accenture_Song_Cover_45d5fe23.webp',
        alt: 'Workspace proof of concept showing real-scale augmented reality product metadata overlaid on an Accenture desk environment',
        label: 'Real-World Spatial Prototype · Source PDF',
        caption:
          'Early commercial proof demonstrating live material, dimension, and weight specifications anchored directly onto physical environments.',
        fit: 'cover',
        objectPosition: 'object-center',
      },
      galleryEyebrow: 'Archive Visuals · Source PDF',
      galleryHeading: 'Production Scale, Spatial Tools & Cross-Functional Delivery',
      galleryRowOne: [
        {
          src: '/assets/aistudio/Accenture_Song_Cover_Layer.mp4',
          alt: 'Animated Cover Layer production workspace demonstrating reusable room templates for scalable furniture staging',
          label: 'Cover Layer Production System · Live Demo',
          caption:
            'Reusable room templates turning static catalog photography into realistic, editable environments that help shoppers evaluate fit before buying.',
          fit: 'contain',
          surface: 'white',
        },
        {
          src: '/assets/aistudio/Accenture_Song_Augmented_Reality.mp4',
          alt: 'Animated mobile augmented reality demo placing a real-scale furniture piece inside a living room space',
          label: 'Interactive Product AR Demo',
          caption:
            'Real-scale product placement in live room environments helping shoppers confirm proportions, materials, and fit before checkout.',
          fit: 'contain',
          surface: 'white',
        },
      ],
      galleryRowTwo: [
        {
          src: '/assets/aistudio/Accenture_Song_memories_1_92a4d714.webp',
          alt: 'Minimalist commercial photography studio equipped with softbox lighting and workstation rigs for 3D asset capture',
          label: 'Commercial Capture Studio',
          caption:
            'Physical lighting and product capture workflow feeding accurate textures and geometry into enterprise retail storefronts.',
          fit: 'cover',
          objectPosition: 'object-top',
        },
        {
          src: '/assets/aistudio/Accenture_Song_memories_3_b725046d.webp',
          alt: 'Accenture Song cross-departmental delivery team standing outdoors after project milestone delivery',
          label: 'Cross-Departmental Delivery Team',
          caption:
            'Nine-month execution uniting engineering, art direction, 3D production, photography, quality assurance, and project leadership.',
          fit: 'cover',
          objectPosition: 'object-top',
        },
      ],
      showcaseBanner: {
        src: '/assets/aistudio/venture_accenture_song_1797698579149_bac285f1.webp',
        alt: 'Minimalist warm limestone showroom interior with oak seating and spatial layout tablet representing enterprise retail deployment',
        label: 'Enterprise Retail Deployment · Commercial Architecture',
        caption:
          'Packaging 3D, Cover Layer, and AR visualization as a single conversion and return-reduction offer for enterprise retail decision-makers.',
        fit: 'cover',
        objectPosition: 'object-center',
      },
      featuredVideo: {
        embedUrl: 'https://www.youtube.com/embed/ujf0botIvHY?rel=0',
        title: 'Accenture Song Production Studios — Seamless Augmented Reality',
        label: 'Commercial Showcase Film · Accenture Song Production Studios',
        heading: 'Scaling Enterprise Content & Seamless Augmented Reality',
        caption:
          'Full commercial walkthrough illustrating how Accenture Song Production Studios scaled real-time augmented reality product visualization across enterprise retail.',
      },
      impactMetrics: [
        {
          figure: '61%',
          label: 'of shoppers report preferring stores equipped with AR buying tools',
        },
        {
          figure: '71%',
          label: 'indicate they return more often to interactive storefronts',
        },
        {
          figure: '40%',
          label: 'report willingness to pay more with interactive pre-purchase validation',
        },
      ],
    },
  },
  {
    number: '03',
    slug: 'creativedrive',
    route: '/work/creativedrive',
    industry: 'Commercial & E-Commerce',
    name: 'CreativeDrive',
    kind: 'b2b',
    imageUrl: '/assets/aistudio/venture_creativedrive_1797698578913_27f24ddb.webp',
    imageAlt:
      'Sunlit modern residential loft interior with plaster walls, linen seating, terracotta vessel, and architectural floor plan table',
    summary:
      'Led a four-month commercial solution for Loft inside CreativeDrive’s $500M studio network—unifying property tours, interior customization, and floor plans to lift conversion 26%.',
    executiveHeadline:
      'Eliminating Multi-Vendor Friction to Accelerate Remote Real Estate Sales at Scale',
    horizon: '4-Month Commercial Mandate',
    engagementModel: 'Executive Project Lead & Commercial Framing',
    seoTitle:
      'CreativeDrive (Loft Mandate) — Commercial & E-Commerce Strategy | Yassine — Lift Off Nexus',
    seoDescription:
      'Executive direction for CreativeDrive’s four-month commercial solution for Loft in Brazil ($2.2B valuation), delivering 12+ CGI scenes per property, +26% desktop conversion, and +45% buyer engagement.',
    seoKeywords: [
      'CreativeDrive',
      'Loft real estate commerce',
      'commercial strategy',
      'e-commerce conversion',
      'single-platform sales architecture',
      'Lift Off Nexus',
      'Yassine',
    ],
    referenceBrandsLabel: 'Brands Aligned to This Content Standard',
    referenceBrands: [
      'Loft',
      'Overstock',
      'Portobello',
      'Tok&Stok',
      'Big Lots!',
      'Mobly',
      'Trademark Global',
      'Leroy Merlin',
    ],
    disconnectedInputsLabel: 'Commercial Bottlenecks Identified',
    tableHeaders: ['Prior Market Friction', 'Commercial Solution Built', 'Verified Sales Impact'],
    verifiedOutcomesLabel: 'Reported Commercial Impact (Source Validation)',
    hideOptionalExecution: true,
    snapshot: [
      { label: 'Mandate Duration', value: '4 Months' },
      { label: 'Desktop Conversion', value: '+26% Lift' },
      { label: 'Buyer Engagement', value: '+45% Session' },
      { label: 'Scenes / Property', value: '12+ CGI Views' },
    ],
    behindClosedDoors: {
      heading: '01. The Business Challenge',
      narrative: [
        'CreativeDrive—which generated $500M in revenue prior to its integration into Accenture Song—operated one of the largest global production studio networks serving major commercial brands.',
        'For flagship client Loft, which transformed buying and selling residential real estate in Brazil to reach a $2.2B valuation, growth was constrained by slow, bureaucratic property evaluation and fragmented vendor workflows that made remote buyers hesitate before booking or transacting.',
      ],
      disconnectedInputs: [
        'International and remote buyers lacked a single trusted view to verify layout, finish quality, and budget compatibility.',
        'Managing separate vendors for photography, floor plans, and interior concepts added time, cost, and coordination drag.',
        'High-value residential decisions stalled online when listings could not present move-in-ready commercial clarity.',
      ],
    },
    planningDiagnosis: {
      heading: '02. Market Research & Strategic Direction',
      narrative: [
        'Yassine led strategic direction across engineering, art direction, front-end, architecture, photography, 3D production, and project leadership—framing every decision around reducing buyer uncertainty and collapsing multi-vendor sales cycles.',
        'Research into Loft’s worldwide buyer and investor audience proved one priority above all else: making a complex, high-ticket property commitment feel simpler, faster, safer, and far less bureaucratic from the very first online visit.',
      ],
      inputToOutputShift: [
        {
          priorInput: 'Scattered third-party media & disconnected listing vendors',
          restructuredInput: 'One consolidated commercial platform inside CreativeDrive’s studio pipeline',
          commercialOutput: 'Saved time and production spend by eliminating multi-vendor handoffs',
        },
        {
          priorInput: 'Empty or static apartment photos lacking commercial context',
          restructuredInput: 'Budget-aware customizable interiors ("Cover Layer") showing move-in-ready homes',
          commercialOutput: 'Buyers visualize lifestyle & furnishing fit instantly before committing',
        },
        {
          priorInput: 'Flat listing galleries missing spatial orientation',
          restructuredInput: 'Interactive "View on Plan" delivering 12+ realistic CGI scenes per property',
          commercialOutput: '+26% desktop conversion rate and +45% longer engagement across global buyers',
        },
      ],
    },
    ecosystemAndSalesPolicy: {
      heading: '03. Go-To-Market & Sales Architecture',
      narrative: [
        'The finished offering was positioned as a complete end-to-end commercial sales asset—combining interior aspiration, realistic budget framing, and architectural plan clarity into a single buying flow ready to scale across multiple property tiers and international markets.',
      ],
      structuralPillars: [
        'Integrated photos, video, customizable interiors, floor plan, and Q&A into one disciplined property-evaluation screen.',
        'Built scalable production standards capable of delivering 12+ realistic CGI scenes per residence without stalling launch timelines.',
        'Structured the presentation strictly around buyer reassurance so remote investors and homeowners advance faster toward booking and purchase.',
      ],
    },
    compoundingOutcome: {
      heading: '04. Commercial Impact & Revenue',
      narrative: [
        'Replacing fragmented vendors with a single streamlined property platform turned digital listings into reliable commercial closers—delivering measurable lift in both conversion rate and international buyer attention.',
      ],
      verifiedOutcomes: [
        'Unified platform removed the need for multiple competing production vendors, cutting cost and turnaround time.',
        '26% increase in conversion rate among desktop buyers.',
        '45% improvement in session length and engagement across clients from different continents.',
      ],
    },
  },
  {
    number: '04',
    slug: 'green-zone-traffic-madrid',
    route: '/work/green-zone-traffic-madrid',
    industry: 'Market & Mobility Solution',
    name: 'Green Zone Traffic Madrid',
    kind: 'b2b',
    imageUrl: '/assets/aistudio/venture_greenzone_madrid_1797698580568_e1ffa7c1.webp',
    imageAlt:
      'Sunlit classical limestone boulevard in Madrid with lush plane trees and sleek electric urban sedan',
    summary:
      'Built a 12-week urban mobility venture concept from scratch—translating Madrid Central’s complex low-emission regulations into instant mobile and in-car routing guidance.',
    executiveHeadline:
      'Turning Dense Municipal Emissions Law Into Clear, Market-Ready Driver Guidance',
    horizon: '12-Week Concept-to-Market Mandate',
    engagementModel: 'Project Development & Market Strategy',
    seoTitle:
      'Green Zone Traffic Madrid — Market & Mobility Strategy | Yassine — Lift Off Nexus',
    seoDescription:
      'How Yassine directed a 12-week urban mobility solution from scratch for Madrid Central’s low-pollution zone, translating Spain’s 4-tier vehicle rules into scalable mobile and in-car guidance.',
    seoKeywords: [
      'Green Zone Traffic Madrid',
      'urban mobility strategy',
      'Madrid Central ZBE',
      'market research product concept',
      'regulatory technology commercialization',
      'Lift Off Nexus',
      'Yassine',
    ],
    disconnectedInputsLabel: 'Market Gap Identified',
    tableHeaders: ['Regulatory Friction', 'Strategic Product Frame', 'Market Adoption Logic'],
    verifiedOutcomesLabel: 'Project Scope & Market Readiness',
    hideOptionalExecution: true,
    snapshot: [
      { label: 'Mandate Duration', value: '12 Weeks' },
      { label: 'Vehicle Categories', value: '4 Official Tiers' },
      { label: 'Target Surfaces', value: 'Mobile + In-Car' },
      { label: 'Spain Android Share', value: '70% Market' },
    ],
    behindClosedDoors: {
      heading: '01. The Business Challenge',
      narrative: [
        'In late 2018, Madrid Central introduced strict low-pollution traffic regulations across the city center, supported by Spain’s July 2018 national environmental classification framework assigning vehicles into 4 color-coded categories.',
        'While the environmental mandate was clear on paper, official prefecture documents were written as dense descriptive texts—leaving both tourists and everyday local drivers unable to determine quickly which streets their specific vehicle was legally allowed to enter during live traffic.',
      ],
      disconnectedInputs: [
        'Written municipal regulations offered zero real-time guidance for drivers navigating live central Madrid traffic.',
        'Physical vehicle classification badges created unnecessary adoption friction for visitors and multi-vehicle drivers.',
        'Existing general navigation tools did not automatically reconcile destination routing against Madrid’s vehicle-tier rules.',
      ],
    },
    planningDiagnosis: {
      heading: '02. Market Research & Strategic Direction',
      narrative: [
        'Partnering directly with software engineering over 12 weeks, Yassine led the project conception, live-situation market research, regulatory analysis, and roadmap strategy from a blank slate—bridging two realities: the real human stress of drivers on the road and official traffic-law data.',
        'Field research confirmed a clear market opening: a simple, regulation-accurate solution built around Spain’s dominant mobile ecosystem—where 70% of drivers use Android—plus in-car display compatibility for effortless adoption while driving.',
      ],
      inputToOutputShift: [
        {
          priorInput: 'Dense written prefecture rules unsuited to live driving',
          restructuredInput: 'Real-time regulation-aware roadmap translating official law into clear visual routes',
          commercialOutput: 'Instant legal-path clarity for both daily locals and visiting tourists',
        },
        {
          priorInput: 'Manual lookup requiring physical environmental window badges',
          restructuredInput: 'Automated vehicle classification from basic make, model, year, and engine details',
          commercialOutput: 'Zero sticker barrier to entry across all 4 official Spanish vehicle categories',
        },
        {
          priorInput: 'Isolated navigation detached from central-zone destinations',
          restructuredInput: 'Integrated Green Zone directory highlighting permitted landmarks & local categories',
          commercialOutput: 'Built-in utility driving repeat daily use across Madrid Central',
        },
      ],
    },
    ecosystemAndSalesPolicy: {
      heading: '03. Go-To-Market & Sales Architecture',
      narrative: [
        'Rather than building a bloated municipal portal, the offer was framed around immediate, everyday utility—packaging vehicle classification, legal routing, and local Green Zone discovery into one clean commercial product story built for both driver adoption and future mobility partnerships.',
      ],
      structuralPillars: [
        'Designed the launch scope for dual distribution: smartphones (prioritizing the 70% Android share in Spain) and integrated in-car tablet displays.',
        'Removed onboarding friction completely by automating Spain’s July 2018 4-category vehicle classification without requiring physical badges.',
        'Paired compliance navigation with a curated Green Zone destination guide (including central areas like El Retiro Park and Western Park) to widen commercial relevance for urban tourism and local commerce.',
      ],
    },
    compoundingOutcome: {
      heading: '04. Commercial Impact & Revenue',
      narrative: [
        'By converting regulatory confusion into a frictionless utility, the initiative positioned Green Zone Traffic Madrid as a credible, scalable mobility concept—grounded in real urban demand, clear market differentiation, and practical partnership potential with municipal, tourism, and automotive stakeholders.',
      ],
      verifiedOutcomes: [
        'Complete 12-week concept-to-roadmap package validated directly against Madrid’s live traffic conditions and official environmental law.',
        'Badge-free automated classification covering Spain’s 4-tier vehicle environmental system introduced in July 2018.',
        'Market-aligned multi-device footprint positioned around smartphones (70% Android reach in Spain) and in-car displays.',
      ],
    },
  },
  {
    number: '05',
    slug: 'lift-off-finance-app',
    route: '/work/lift-off-finance-app',
    industry: 'Venture Built From Scratch · B2C',
    name: 'Personal Finance Planning App',
    kind: 'b2c_app',
    imageAlt: 'Structured annual, monthly, paycheck, and tax allocation ledger interface',
    summary:
      'A standalone personal finance planning product built from scratch—applying executive financial planification to annual budgeting, monthly cashflow, paycheck allocation, and tax reserves.',
    executiveHeadline:
      'Applying Executive Financial Planification to Personal Capital & Tax Clarity',
    horizon: 'Independent B2C Product Venture',
    engagementModel: 'Built From Scratch · Symbolic Access',
    snapshot: [
      { label: 'Core Planning Views', value: '4 Ledgers' },
      { label: 'Pricing Philosophy', value: '$19 One-Time' },
      { label: 'Tax Isolation', value: 'Per Deposit' },
      { label: 'Subscription Bloat', value: '$0 / Mo' },
    ],
    behindClosedDoors: {
      heading: '01. Why It Was Built',
      narrative: [
        'Most personal budgeting software tracks past spending after money has already left the account. Individuals and independent professionals rarely lack expense categories—they lack forward planification before income arrives.',
        'Built from scratch under Lift Off Nexus, this tool brings the same input-to-output discipline used in B2B executive engagements down to individual annual, monthly, paycheck, and tax planning.',
      ],
      disconnectedInputs: [
        'Reactive expense trackers focused on guilt rather than forward allocation.',
        'Quarterly tax bills treated as annual emergencies instead of per-paycheck sweeps.',
        'Recurring SaaS subscriptions charging monthly fees for basic spreadsheet clarity.',
      ],
    },
    planningDiagnosis: {
      heading: '02. Product & Financial Architecture',
      narrative: [
        'Every incoming deposit passes through a single deterministic hierarchy: tax reserve first, fixed living commitments second, wealth reserve third, and guilt-free discretionary margin last.',
      ],
      inputToOutputShift: [
        {
          priorInput: 'Retroactive bank-feed categorization after spending',
          restructuredInput: 'Forward annual & monthly allocation rules set before spending',
          commercialOutput: 'Zero month-end cashflow surprises',
        },
        {
          priorInput: 'Unplanned April tax liabilities',
          restructuredInput: 'Automated percentage tax isolation per paycheck cadence',
          commercialOutput: 'Quarterly estimated taxes funded automatically',
        },
        {
          priorInput: 'Bloated multi-tier consumer fintech subscriptions',
          restructuredInput: 'Clean single-license symbolic access model',
          commercialOutput: 'High organic trust bridging users back to Lift Off Nexus',
        },
      ],
    },
    ecosystemAndSalesPolicy: {
      heading: '03. Design & Distribution Discipline',
      narrative: [
        'Offered at a symbolic price via organic search and educational distribution—zero artificial scarcity timers, zero upsell traps, and complete numerical clarity.',
      ],
      structuralPillars: [
        'Annual Budget ledger mapping 12-month tax, fixed, and wealth ceilings.',
        'Monthly operating cadence synchronized directly to annual goals.',
        'Paycheck splitter supporting bi-weekly (26), semi-monthly (24), and monthly (12) deposits.',
      ],
    },
    compoundingOutcome: {
      heading: '04. Venture Outcome',
      narrative: [
        'Demonstrates firsthand that disciplined financial planification works identically whether governing a multi-million-dollar practice or a personal household ledger.',
      ],
      verifiedOutcomes: [
        'Four unified planning views operating from one deterministic calculation engine.',
        'Zero recurring subscription overhead for end users.',
        'Direct showcase of executive financial structure applied to software.',
      ],
    },
  },
];

export const FINANCE_APP_MODULES = [
  {
    key: 'annual' as const,
    label: 'Annual Budget',
    subtitle: 'Full-Year Capital Allocation',
    description:
      'See the complete 12-month financial architecture before spending a dollar—separating tax reserves, fixed living commitments, wealth reserves, and discretionary margin.',
  },
  {
    key: 'monthly' as const,
    label: 'Monthly Budget',
    subtitle: 'Steady Operating Cadence',
    description:
      'Translate annual targets into calm monthly ceilings so recurring obligations and wealth reserves run automatically without guesswork.',
  },
  {
    key: 'paycheck' as const,
    label: 'Paycheck Budget',
    subtitle: 'Per-Deposit Distribution Rules',
    description:
      'Assign every incoming paycheck—bi-weekly, semi-monthly, or monthly—into pre-planned buckets the moment funds arrive.',
  },
  {
    key: 'tax' as const,
    label: 'Tax Planning',
    subtitle: 'Quarterly & Annual Reserve Discipline',
    description:
      'Eliminate April surprises by isolating effective tax obligations per deposit and projecting quarterly estimated payments cleanly.',
  },
];

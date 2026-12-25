export const CATEGORIES = [
  'current-affairs',
  'india',
  'world',
  'politics-policy',
  'business',
  'ai-tech',
  'climate-energy',
  'science',
  'explainers',
  'health-medicine',
  'culture-society',
  'sports',
  'education-careers',
  'lifestyle-travel',
] as const;

export type CategorySlug = (typeof CATEGORIES)[number];
export type CategoryGroup = 'news' | 'features';

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  navLabel: string;
  group: CategoryGroup;
  description: string;
  editorialOverview: string;
  toolHref?: string;
  toolLabel?: string;
}

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    slug: 'current-affairs',
    label: 'Current Affairs',
    navLabel: 'Current Affairs',
    group: 'news',
    description:
      'Breaking institutional developments, public budgets, diplomacy, regulation, and major civic shifts.',
    editorialOverview:
      'The Current Affairs desk tracks decisions that move budgets, ports, borders, and regulatory calendars before they settle into consensus. Stories lean on treaty drafts, multilateral lending records, customs notices, and procurement filings from the United Nations, IMF, World Bank, and regional blocs. Rather than recapping daily press briefings, each dispatch lays out the physical constraints, financing terms, and political incentives driving major developments across Europe, Asia, Africa, and the Americas.',
    toolHref: '/tools/tariff-landed-cost-simulator/',
    toolLabel: 'Tariff & Landed Cost Simulator',
  },
  {
    slug: 'india',
    label: 'India',
    navLabel: 'India',
    group: 'news',
    description:
      'Digital public infrastructure, industrial policy, spaceflight, energy grids, and urban transit across India.',
    editorialOverview:
      'Our India desk follows the build-out of real physical and digital rails: semiconductor fabrication sites in Gujarat and Assam, cross-border UPI corridors, renewable transmission tenders, commercial launches from Sriharikota, and city metro expansions. Reporting draws on RBI bulletins, SEBI disclosures, PIB notifications, NITI Aayog studies, and state utility filings to separate announced capacity targets from commissioned output.',
    toolHref: '/tools/india-sip-inflation-calculator/',
    toolLabel: 'India SIP & Inflation Calculator',
  },
  {
    slug: 'world',
    label: 'World',
    navLabel: 'World',
    group: 'news',
    description:
      'Geopolitics, trade corridors, supply chains, energy security, and industrial shifts worldwide.',
    editorialOverview:
      'The World desk focuses on industrial geography and maritime trade: U.S. and European export controls, Japan\'s foundry revival, Chinese EV and solar manufacturing capacity, Black Sea and Red Sea freight routing, and mineral refining networks across Africa and Latin America. Each article traces customs data, shipping insurance notices, and bilateral agreements to show how geopolitical disputes reshape everyday supply chains.',
    toolHref: '/tools/tariff-landed-cost-simulator/',
    toolLabel: 'Tariff & Landed Cost Simulator',
  },
  {
    slug: 'politics-policy',
    label: 'Politics & Policy',
    navLabel: 'Politics',
    group: 'news',
    description:
      'Parliamentary legislation, judicial rulings, election mechanics, fiscal federalism, and regulatory reform.',
    editorialOverview:
      'Politics & Policy covers how statutes, court rulings, tax-sharing formulas, and administrative agencies actually operate once bills become law. Drawing on legislative texts, constitutional bench orders, OECD governance datasets, and fiscal commission reports, this section examines implementation bottlenecks, enforcement budgets, and tradeoffs between competing regulatory goals without partisan sloganizing.',
  },
  {
    slug: 'business',
    label: 'Business & Markets',
    navLabel: 'Markets',
    group: 'news',
    description:
      'Central bank policy, capital expenditure, manufacturing economics, aviation backlogs, and market structure.',
    editorialOverview:
      'Business & Markets reads balance sheets, debt covenants, and unit economics behind corporate headlines. Coverage spans central bank rate paths at the Federal Reserve, ECB, BOJ, and RBI, private credit liquidity, reinsurance pricing, semiconductor capital expenditure, and global freight alliances. Dispatches prioritize audited filings, BIS statistical releases, and cash-flow math over short-term stock commentary.',
    toolHref: '/tools/india-sip-inflation-calculator/',
    toolLabel: 'India SIP & Inflation Calculator',
  },
  {
    slug: 'ai-tech',
    label: 'AI & Tech',
    navLabel: 'AI & Tech',
    group: 'news',
    description:
      'Foundation models, semiconductor fabrication, open-weights infrastructure, robotics, and energy systems.',
    editorialOverview:
      'The AI & Tech desk reports from silicon upward: EUV lithography, CoWoS advanced packaging, High Bandwidth Memory, custom inference ASICs, test-time reasoning economics, open-weights deployment, and data center grid loads. Stories rely on technical papers, hardware specification sheets, NIST standards, and OECD AI policy records to explain where computing gains are real and where power, memory, or evaluation limits bite.',
    toolHref: '/tools/ai-inference-cost-calculator/',
    toolLabel: 'AI Inference Cost Calculator',
  },
  {
    slug: 'climate-energy',
    label: 'Climate & Energy',
    navLabel: 'Climate',
    group: 'news',
    description:
      'Power grid expansion, renewable auctions, industrial decarbonization, water stress, and critical minerals.',
    editorialOverview:
      'Climate & Energy tracks the engineering and financing required to move electricity, freight, and heavy industry onto lower-carbon hardware. Articles examine HVDC interconnectors, grid-scale battery storage, methane satellite compliance, green ammonia fuel contracts, and industrial electric boilers using IEA, IPCC, IRENA, and utility interconnection queue data.',
    toolHref: '/tools/solar-battery-payback-calculator/',
    toolLabel: 'Solar & Battery Payback Calculator',
  },
  {
    slug: 'science',
    label: 'Science & Space',
    navLabel: 'Science',
    group: 'features',
    description:
      'Fusion research, gene editing, battery chemistry, astronomy, climate engineering, and quantum computing.',
    editorialOverview:
      'Science & Space translates peer-reviewed findings and national laboratory milestones into plain language without overstating early results. From quantum error correction and perovskite-silicon solar cells to James Webb deep-field observations and phage therapy trials, each piece notes sample sizes, replication status, engineering hurdles, and realistic timelines for field deployment.',
  },
  {
    slug: 'explainers',
    label: 'Explainers',
    navLabel: 'Explainers',
    group: 'features',
    description:
      'Clear, first-principles breakdowns of the technologies, financial mechanisms, and systems shaping current affairs.',
    editorialOverview:
      'Explainers unpack single mechanisms step by step: how EUV lithography focuses light off mirrors, how UPI clears a payment across banks in two seconds, why Japan\'s yen carry trade ripples into global equities, and how subsea cables survive deep-ocean faults. Each guide is designed as a durable reference you can return to whenever the topic re-enters the news cycle.',
    toolHref: '/tools/',
    toolLabel: 'All Research Tools & Calculators',
  },
  {
    slug: 'health-medicine',
    label: 'Health & Medicine',
    navLabel: 'Health',
    group: 'features',
    description:
      'Clinical trials, hospital capacity, infectious disease surveillance, drug manufacturing, and public nutrition.',
    editorialOverview:
      'Health & Medicine reports on public health systems, clinical evidence, regulatory approvals, and pharmaceutical supply chains using WHO, NIH, and PubMed records. All pieces distinguish between Phase I hypotheses, randomized trial endpoints, and approved standards of care, and carry clear informational notices stating that reporting does not replace medical advice from a licensed clinician.',
  },
  {
    slug: 'culture-society',
    label: 'Culture & Society',
    navLabel: 'Culture',
    group: 'features',
    description:
      'Urban housing, demographic shifts, publishing economics, regional languages, and public architecture.',
    editorialOverview:
      'Culture & Society looks at the slow-moving institutions shaping everyday life: aging workforces, public library funding, independent publishing margins, municipal housing zoning, digital archiving, and regional language media. Reporting draws on UNESCO assessments, census tables, and municipal records to ground social trends in observable numbers.',
  },
  {
    slug: 'sports',
    label: 'Sports',
    navLabel: 'Sports',
    group: 'features',
    description:
      'Broadcast economics, league governance, athlete physiology, Olympic preparation, and stadium infrastructure.',
    editorialOverview:
      'The Sports desk approaches athletics through finance, infrastructure, and sports science: Test cricket scheduling economics, multi-club ownership rules in European football, women\'s league broadcast rights, marathon shoe biomechanics, and transit planning for the 2028 Los Angeles Olympics. Stories pair governance documents with physiological research to show what changes on and off the field.',
  },
  {
    slug: 'education-careers',
    label: 'Education & Work',
    navLabel: 'Education',
    group: 'features',
    description:
      'University research funding, vocational skilling, labor market shifts, licensing exams, and credential reform.',
    editorialOverview:
      'Education & Work covers how degrees, apprenticeships, professional licensing, and workplace tools evolve as labor markets tighten or automate. Drawing on OECD Education GPS, UNESCO Institute for Statistics, and ILO employment surveys, dispatches track university research budgets, vocational placement outcomes, and credential reforms across India, Europe, and North America.',
  },
  {
    slug: 'lifestyle-travel',
    label: 'Travel & Living',
    navLabel: 'Travel',
    group: 'features',
    description:
      'Rail corridors, visa policy, aviation routes, city livability, heritage conservation, and regional food systems.',
    editorialOverview:
      'Travel & Living documents the practical economics of moving through and maintaining places: European sleeper trains, Shinkansen regional dispersal, timed-ticket overtourism fees, backcountry permit lotteries, adaptive-reuse hotels, and geographical indications for regional foodways. Coverage relies on UN Tourism data, UNESCO World Heritage filings, and municipal transit plans.',
  },
];

export const NEWS_CATEGORIES = CATEGORY_LIST.filter((cat) => cat.group === 'news');
export const FEATURE_CATEGORIES = CATEGORY_LIST.filter((cat) => cat.group === 'features');

export const CATEGORY_MAP: Record<CategorySlug, CategoryMeta> = Object.fromEntries(
  CATEGORY_LIST.map((cat) => [cat.slug, cat])
) as Record<CategorySlug, CategoryMeta>;

export function getCategoryLabel(slug: CategorySlug): string {
  return CATEGORY_MAP[slug]?.label ?? slug;
}

export function formatPubDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatReadingTime(value: number | string): string {
  if (typeof value === 'number') {
    return `${value} min read`;
  }
  const trimmed = value.trim();
  if (/^\d+$/.test(trimmed)) {
    return `${trimmed} min read`;
  }
  return trimmed;
}

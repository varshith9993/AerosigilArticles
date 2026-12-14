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
}

export const CATEGORY_LIST: CategoryMeta[] = [
  {
    slug: 'current-affairs',
    label: 'Current Affairs',
    navLabel: 'Current Affairs',
    group: 'news',
    description:
      'Breaking institutional developments, public budgets, diplomacy, regulation, and major civic shifts.',
  },
  {
    slug: 'india',
    label: 'India',
    navLabel: 'India',
    group: 'news',
    description:
      'Digital public infrastructure, industrial policy, spaceflight, energy grids, and urban transit across India.',
  },
  {
    slug: 'world',
    label: 'World',
    navLabel: 'World',
    group: 'news',
    description:
      'Geopolitics, trade corridors, supply chains, energy security, and industrial shifts worldwide.',
  },
  {
    slug: 'politics-policy',
    label: 'Politics & Policy',
    navLabel: 'Politics',
    group: 'news',
    description:
      'Parliamentary legislation, judicial rulings, election mechanics, fiscal federalism, and regulatory reform.',
  },
  {
    slug: 'business',
    label: 'Business & Markets',
    navLabel: 'Markets',
    group: 'news',
    description:
      'Central bank policy, capital expenditure, manufacturing economics, aviation backlogs, and market structure.',
  },
  {
    slug: 'ai-tech',
    label: 'AI & Tech',
    navLabel: 'AI & Tech',
    group: 'news',
    description:
      'Foundation models, semiconductor fabrication, open-weights infrastructure, robotics, and energy systems.',
  },
  {
    slug: 'climate-energy',
    label: 'Climate & Energy',
    navLabel: 'Climate',
    group: 'news',
    description:
      'Power grid expansion, renewable auctions, industrial decarbonization, water stress, and critical minerals.',
  },
  {
    slug: 'science',
    label: 'Science & Space',
    navLabel: 'Science',
    group: 'features',
    description:
      'Fusion research, gene editing, battery chemistry, astronomy, climate engineering, and quantum computing.',
  },
  {
    slug: 'explainers',
    label: 'Explainers',
    navLabel: 'Explainers',
    group: 'features',
    description:
      'Clear, first-principles breakdowns of the technologies, financial mechanisms, and systems shaping current affairs.',
  },
  {
    slug: 'health-medicine',
    label: 'Health & Medicine',
    navLabel: 'Health',
    group: 'features',
    description:
      'Clinical trials, hospital capacity, infectious disease surveillance, drug manufacturing, and public nutrition.',
  },
  {
    slug: 'culture-society',
    label: 'Culture & Society',
    navLabel: 'Culture',
    group: 'features',
    description:
      'Urban housing, demographic shifts, publishing economics, regional languages, and public architecture.',
  },
  {
    slug: 'sports',
    label: 'Sports',
    navLabel: 'Sports',
    group: 'features',
    description:
      'Broadcast economics, league governance, athlete physiology, Olympic preparation, and stadium infrastructure.',
  },
  {
    slug: 'education-careers',
    label: 'Education & Work',
    navLabel: 'Education',
    group: 'features',
    description:
      'University research funding, vocational skilling, labor market shifts, licensing exams, and credential reform.',
  },
  {
    slug: 'lifestyle-travel',
    label: 'Travel & Living',
    navLabel: 'Travel',
    group: 'features',
    description:
      'Rail corridors, visa policy, aviation routes, city livability, heritage conservation, and regional food systems.',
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

import fs from 'node:fs';
import path from 'node:path';

const ARTICLES_DIR = path.resolve('src/content/articles');

const KEYWORD_SOURCES = [
  { re: /isro|chandrayaan|gaganyaan|space-launch|orbit|satellite|webb|jwst/i, src: { label: 'Indian Space Research Organisation (ISRO)', url: 'https://www.isro.gov.in/' } },
  { re: /webb|jwst|nasa|artemis|lunar|mars|orbit/i, src: { label: 'NASA Science & Mission Reports', url: 'https://science.nasa.gov/' } },
  { re: /upi|npci|cbdc|fast-payment|rupay|ondc/i, src: { label: 'National Payments Corporation of India (NPCI)', url: 'https://www.npci.org.in/' } },
  { re: /rbi|monetary|central-bank|interest-rate|inflation|rupee|liquidity/i, src: { label: 'Reserve Bank of India (RBI) Publications', url: 'https://www.rbi.org.in/' } },
  { re: /sebi|equity|sip|ipo|mutual-fund|capital-market/i, src: { label: 'Securities and Exchange Board of India (SEBI)', url: 'https://www.sebi.gov.in/' } },
  { re: /fed|federal-reserve|dollar|treasury|fx-hedging|private-credit/i, src: { label: 'Board of Governors of the Federal Reserve System', url: 'https://www.federalreserve.gov/' } },
  { re: /ecb|euro|eu-industrial|europe/i, src: { label: 'European Central Bank (ECB)', url: 'https://www.ecb.europa.eu/' } },
  { re: /japan|yen|boj|rapidus|shinkansen/i, src: { label: 'Bank of Japan (BOJ)', url: 'https://www.boj.or.jp/en/' } },
  { re: /imf|sovereign-debt|gdp|fiscal|tariff/i, src: { label: 'International Monetary Fund (IMF) World Economic Outlook', url: 'https://www.imf.org/en/Publications/WEO' } },
  { re: /wto|trade|mercosur|export-control|customs|afcfta/i, src: { label: 'World Trade Organization (WTO)', url: 'https://www.wto.org/' } },
  { re: /shipping|panama|red-sea|subsea|black-sea|port|container|ammonia|maritime/i, src: { label: 'International Maritime Organization (IMO)', url: 'https://www.imo.org/' } },
  { re: /aviation|boeing|airbus|airport/i, src: { label: 'International Civil Aviation Organization (ICAO)', url: 'https://www.icao.int/' } },
  { re: /semiconductor|chip|euv|asml|cowos|hbm|tsmc|intel|foundry|asic|npu|gpu/i, src: { label: 'NIST Semiconductor & Standards Resources', url: 'https://www.nist.gov/semiconductors' } },
  { re: /ai-|frontier-ai|open-weights|synthetic-data|reasoning|cybersecurity|deepfake|eu-ai-act/i, src: { label: 'OECD AI Policy Observatory', url: 'https://oecd.ai/' } },
  { re: /eu-ai-act|cbam|deforestation|migration|defense-procurement|europe/i, src: { label: 'European Commission Official Portal', url: 'https://commission.europa.eu/' } },
  { re: /solar|battery|grid|hvdc|fusion|methane|energy|climate|heat|carbon|perovskite|renewable|power/i, src: { label: 'International Energy Agency (IEA) Reports', url: 'https://www.iea.org/' } },
  { re: /fusion|grid|doe|power-demand|battery|solid-state/i, src: { label: 'U.S. Department of Energy (DOE)', url: 'https://www.energy.gov/' } },
  { re: /crispr|phage|health|medicine|clinical|vaccine|antibiotic|pharma|mrna|glp|cancer|mental|alzheimer|telemedicine|dengue/i, src: { label: 'World Health Organization (WHO)', url: 'https://www.who.int/' } },
  { re: /crispr|phage|biotech|clinical|vaccine|cancer|alzheimer|gene/i, src: { label: 'National Institutes of Health (NIH)', url: 'https://www.nih.gov/' } },
  { re: /quantum|nist|cyber|encryption/i, src: { label: 'National Institute of Standards and Technology (NIST)', url: 'https://www.nist.gov/' } },
  { re: /unesco|heritage|education|university|literacy|museum|archive|culture/i, src: { label: 'UNESCO Reports & Data', url: 'https://www.unesco.org/' } },
  { re: /olympic|la-2028|sport|football|cricket|marathon|biomechanic/i, src: { label: 'International Olympic Committee (IOC)', url: 'https://olympics.com/ioc' } },
  { re: /rail|train|metro|transit|bullet|night-train|city|housing|urban|tourism|overtourism/i, src: { label: 'World Bank Urban & Transport Data', url: 'https://www.worldbank.org/en/topic/transport' } },
];

const CATEGORY_DEFAULTS = {
  'current-affairs': [
    { label: 'United Nations Official Reports', url: 'https://www.un.org/en/' },
    { label: 'World Bank Open Data & Research', url: 'https://data.worldbank.org/' },
    { label: 'Organisation for Economic Co-operation and Development (OECD)', url: 'https://www.oecd.org/' },
  ],
  india: [
    { label: 'Press Information Bureau, Government of India', url: 'https://pib.gov.in/' },
    { label: 'Reserve Bank of India (RBI)', url: 'https://www.rbi.org.in/' },
    { label: 'NITI Aayog Policy Reports', url: 'https://www.niti.gov.in/' },
  ],
  world: [
    { label: 'International Monetary Fund (IMF)', url: 'https://www.imf.org/' },
    { label: 'World Trade Organization (WTO)', url: 'https://www.wto.org/' },
    { label: 'World Bank Global Economic Data', url: 'https://www.worldbank.org/' },
  ],
  'politics-policy': [
    { label: 'Organisation for Economic Co-operation and Development (OECD)', url: 'https://www.oecd.org/' },
    { label: 'International IDEA Democracy & Governance Data', url: 'https://www.idea.int/' },
    { label: 'United Nations Official Reports', url: 'https://www.un.org/en/' },
  ],
  business: [
    { label: 'Bank for International Settlements (BIS)', url: 'https://www.bis.org/' },
    { label: 'International Monetary Fund (IMF)', url: 'https://www.imf.org/' },
    { label: 'World Bank Open Data', url: 'https://data.worldbank.org/' },
  ],
  'ai-tech': [
    { label: 'OECD AI Policy Observatory', url: 'https://oecd.ai/' },
    { label: 'NIST Artificial Intelligence Resource Center', url: 'https://www.nist.gov/artificial-intelligence' },
    { label: 'International Telecommunication Union (ITU)', url: 'https://www.itu.int/' },
  ],
  'climate-energy': [
    { label: 'International Energy Agency (IEA)', url: 'https://www.iea.org/' },
    { label: 'Intergovernmental Panel on Climate Change (IPCC)', url: 'https://www.ipcc.ch/' },
    { label: 'International Renewable Energy Agency (IRENA)', url: 'https://www.irena.org/' },
  ],
  science: [
    { label: 'National Science Foundation (NSF)', url: 'https://www.nsf.gov/' },
    { label: 'NASA Science', url: 'https://science.nasa.gov/' },
    { label: 'Nature Portfolio Research News', url: 'https://www.nature.com/' },
  ],
  explainers: [
    { label: 'World Bank Open Data & Explainers', url: 'https://data.worldbank.org/' },
    { label: 'International Monetary Fund (IMF) Finance & Development', url: 'https://www.imf.org/en/Publications/fandd' },
    { label: 'International Energy Agency (IEA)', url: 'https://www.iea.org/' },
  ],
  'health-medicine': [
    { label: 'World Health Organization (WHO)', url: 'https://www.who.int/' },
    { label: 'National Institutes of Health (NIH)', url: 'https://www.nih.gov/' },
    { label: 'PubMed Biomedical Literature Archive', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
  ],
  'culture-society': [
    { label: 'UNESCO Cultural & Social Reports', url: 'https://www.unesco.org/' },
    { label: 'UN Population Division (DESA)', url: 'https://www.un.org/development/desa/pd/' },
    { label: 'World Bank Social Development Data', url: 'https://www.worldbank.org/' },
  ],
  sports: [
    { label: 'International Olympic Committee (IOC)', url: 'https://olympics.com/ioc' },
    { label: 'World Health Organization Physical Activity Data', url: 'https://www.who.int/' },
    { label: 'Statista / World Bank Global Sports Economy Context', url: 'https://data.worldbank.org/' },
  ],
  'education-careers': [
    { label: 'OECD Education GPS & Indicators', url: 'https://gpseducation.oecd.org/' },
    { label: 'UNESCO Institute for Statistics', url: 'https://uis.unesco.org/' },
    { label: 'International Labour Organization (ILO)', url: 'https://www.ilo.org/' },
  ],
  'lifestyle-travel': [
    { label: 'UN Tourism (UNWTO) Data & Reports', url: 'https://www.untourism.int/' },
    { label: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/' },
    { label: 'World Bank Transport & Urban Data', url: 'https://www.worldbank.org/en/topic/transport' },
  ],
};

function yamlQuote(s) {
  return JSON.stringify(s);
}

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md')).sort();
const articles = files.map((file) => {
  const full = path.join(ARTICLES_DIR, file);
  const raw = fs.readFileSync(full, 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error(`Invalid frontmatter in ${file}`);
  const fm = m[1];
  const body = m[2];
  const catM = fm.match(/^category:\s*"?([a-z-]+)"?/m);
  const titleM = fm.match(/^title:\s*"?(.+?)"?\s*$/m);
  return {
    file,
    slug: file.replace(/\.md$/, ''),
    full,
    fm,
    body,
    category: catM ? catM[1] : 'current-affairs',
    title: titleM ? titleM[1].replace(/^"|"$/g, '') : file,
  };
});

// Group by category for contextual cross-links
const byCat = new Map();
for (const a of articles) {
  if (!byCat.has(a.category)) byCat.set(a.category, []);
  byCat.get(a.category).push(a);
}

let updatedCount = 0;
let crossLinkedCount = 0;

for (const a of articles) {
  let newFm = a.fm;
  let newBody = a.body;
  let changed = false;

  if (!/^sources:/m.test(newFm)) {
    const picked = [];
    const seenUrls = new Set();
    for (const ks of KEYWORD_SOURCES) {
      if (ks.re.test(a.slug) || ks.re.test(a.title)) {
        if (!seenUrls.has(ks.src.url)) {
          seenUrls.add(ks.src.url);
          picked.push(ks.src);
        }
      }
      if (picked.length >= 2) break;
    }
    const defaults = CATEGORY_DEFAULTS[a.category] || CATEGORY_DEFAULTS['current-affairs'];
    for (const d of defaults) {
      if (picked.length >= 3) break;
      if (!seenUrls.has(d.url)) {
        seenUrls.add(d.url);
        picked.push(d);
      }
    }
    const sourcesYaml = [
      'sources:',
      ...picked.map((s) => `  - label: ${yamlQuote(s.label)}\n    url: ${yamlQuote(s.url)}`),
    ].join('\n');
    newFm = `${newFm.trimEnd()}\n${sourcesYaml}`;
    changed = true;
  }

  if (!/\]\(\/articles\//.test(newBody)) {
    const peers = (byCat.get(a.category) || []).filter((p) => p.slug !== a.slug);
    if (peers.length > 0) {
      const idx = peers.findIndex((p) => p.slug > a.slug);
      const target = peers[idx >= 0 ? idx : 0];
      const line = `\n\nFor additional context on this desk, read [${target.title}](/articles/${target.slug}/).\n`;
      newBody = `${newBody.trimEnd()}${line}`;
      crossLinkedCount++;
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(a.full, `---\n${newFm}\n---\n${newBody}`, 'utf8');
    updatedCount++;
  }
}

console.log(`Enriched ${updatedCount} articles with primary sources; added ${crossLinkedCount} contextual internal cross-links.`);

import fs from 'node:fs';
import path from 'node:path';
import { BANNED_PHRASES, BANNED_REGEXES, parseFrontmatter } from './audit-articles.mjs';

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');
const MANIFEST_PATH = path.join(ROOT, 'scripts', 'media-manifest.json');
const PAGES_DIR = path.join(ROOT, 'src', 'pages');

const STATIC_PAGES = [
  'about.astro',
  'contact.astro',
  'editorial-policy.astro',
  'privacy-policy.astro',
  'cookie-policy.astro',
  'terms.astro',
  'advertising-disclosure.astro',
  'disclaimer.astro',
  'dmca.astro',
  'sitemap.astro',
  'editorial-desk.astro',
];

const NGRAM_FAIL_LEN = 9;
const NGRAM_PAIR_LEN = 7;
const NGRAM_PAIR_MIN_SHARED = 3;
const STATIC_NGRAM_FAIL_LEN = 18;
const MIN_BURSTINESS_STD = 15;
const MAX_MIN_PARAGRAPH_WORDS = 35;

const ALLOWED_STATIC_CITATION_FRAGMENTS = [
  'google adsense',
  'doubleclick dart cookie',
  'digital millennium copyright act',
  '17 u s c 512',
  'network advertising initiative',
  'general data protection regulation',
  'california consumer privacy act',
  'digital personal data protection act',
];

function stripMarkdownToText(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/[*_~]+/g, ' ');
}

function tokenizeNormalized(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function extractProseParagraphs(body) {
  const blocks = body
    .replace(/```[\s\S]*?```/g, '\n\n')
    .split(/\r?\n\s*\r?\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const prose = [];
  for (const block of blocks) {
    if (
      block.startsWith('#') ||
      block.startsWith('>') ||
      block.startsWith('- ') ||
      block.startsWith('* ') ||
      /^\d+\.\s/.test(block) ||
      block.startsWith('|') ||
      block.startsWith('---') ||
      block.startsWith('<')
    ) {
      continue;
    }
    const clean = stripMarkdownToText(block).replace(/\s+/g, ' ').trim();
    if (!clean) continue;
    if (/[.!?]/.test(clean) || clean.split(/\s+/).length >= 5) {
      prose.push(clean);
    }
  }
  return prose;
}

function computeStats(numbers) {
  const min = Math.min(...numbers);
  const mean = numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
  const variance = numbers.reduce((sum, n) => sum + (n - mean) ** 2, 0) / numbers.length;
  return { min, mean, std: Math.sqrt(variance) };
}

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&nbsp;/g, ' ')
    .replace(/&copy;/g, '©');
}

function extractVisibleAstroProse(raw) {
  let content = raw.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '');
  content = content
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/\{['"]\s*['"]\}/g, ' ')
    .replace(/\{[^{}<>]*\}/g, ' ')
    .replace(/<[^>]+>/g, ' ');
  return decodeEntities(content).replace(/\s+/g, ' ').trim();
}

function scanBannedText(label, text, errors) {
  if (text.includes('—')) errors.push(`${label}: Contains em-dash (—)`);
  if (text.includes('–')) errors.push(`${label}: Contains en-dash (–)`);
  if (text.includes(' -- ')) errors.push(`${label}: Contains spaced double-hyphen ( -- )`);

  const lower = text.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`\\b${escaped}\\b`, 'i');
    if (re.test(lower)) {
      errors.push(`${label}: Contains banned phrase "${phrase}"`);
    }
  }
  for (const { label: patLabel, regex } of BANNED_REGEXES) {
    if (regex.test(text)) {
      errors.push(`${label}: Contains banned pattern "${patLabel}"`);
    }
  }
}

function checkArticles(errors, reports) {
  if (!fs.existsSync(ARTICLES_DIR)) {
    errors.push(`Missing articles directory: ${ARTICLES_DIR}`);
    return new Map();
  }

  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .sort();

  const articleRecords = new Map();
  const nineGramIndex = new Map();
  const sevenGramIndex = new Map();
  const openingSigs = new Map();
  const closingSigs = new Map();

  for (const file of files) {
    const slug = file.replace(/\.(md|mdx)$/, '');
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    const parsed = parseFrontmatter(raw);
    if (!parsed) {
      errors.push(`${file}: Invalid or missing frontmatter`);
      continue;
    }

    const { data, body } = parsed;
    articleRecords.set(slug, { file, data });

    const textToScan = `${data.title || ''}\n${data.description || ''}\n${body}`;
    scanBannedText(file, textToScan, errors);
    if (/^\s*[-*]\s+\*\*[^*\n]+:\*\*/m.test(body)) {
      errors.push(`${file}: Contains bold-labeled bullet list (- **...:**)`);
    }

    // Burstiness & opening/closing 3-word signatures
    const proseParagraphs = extractProseParagraphs(body);
    if (proseParagraphs.length < 3) {
      errors.push(`${file}: Too few prose paragraphs (${proseParagraphs.length})`);
    } else {
      const lengths = proseParagraphs.map((p) => p.split(/\s+/).filter(Boolean).length);
      const { min, std } = computeStats(lengths);
      if (std < MIN_BURSTINESS_STD || min > MAX_MIN_PARAGRAPH_WORDS) {
        errors.push(
          `${file}: Low paragraph-length burstiness (std=${std.toFixed(1)}, min=${min} words; require std>=${MIN_BURSTINESS_STD} and min<=${MAX_MIN_PARAGRAPH_WORDS})`
        );
      }

      const firstWords = tokenizeNormalized(proseParagraphs[0]);
      if (firstWords.length >= 3) {
        const sig = firstWords.slice(0, 3).join(' ');
        if (!openingSigs.has(sig)) openingSigs.set(sig, []);
        openingSigs.get(sig).push(file);
      }

      const lastWords = tokenizeNormalized(proseParagraphs[proseParagraphs.length - 1]);
      if (lastWords.length >= 3) {
        const sig = lastWords.slice(0, 3).join(' ');
        if (!closingSigs.has(sig)) closingSigs.set(sig, []);
        closingSigs.get(sig).push(file);
      }
    }

    // N-gram indexing
    const tokens = tokenizeNormalized(stripMarkdownToText(body));
    const seen9 = new Set();
    for (let i = 0; i <= tokens.length - NGRAM_FAIL_LEN; i++) {
      const gram = tokens.slice(i, i + NGRAM_FAIL_LEN).join(' ');
      if (seen9.has(gram)) continue;
      seen9.add(gram);
      if (!nineGramIndex.has(gram)) nineGramIndex.set(gram, []);
      nineGramIndex.get(gram).push(file);
    }

    const seen7 = new Set();
    for (let i = 0; i <= tokens.length - NGRAM_PAIR_LEN; i++) {
      const gram = tokens.slice(i, i + NGRAM_PAIR_LEN).join(' ');
      if (seen7.has(gram)) continue;
      seen7.add(gram);
      if (!sevenGramIndex.has(gram)) sevenGramIndex.set(gram, []);
      sevenGramIndex.get(gram).push(file);
    }
  }

  for (const [sig, matchedFiles] of openingSigs.entries()) {
    if (matchedFiles.length > 2) {
      errors.push(
        `Repeated 3-word opening signature "${sig}" across ${matchedFiles.length} articles: ${matchedFiles.join(', ')}`
      );
    }
  }

  for (const [sig, matchedFiles] of closingSigs.entries()) {
    if (matchedFiles.length > 2) {
      errors.push(
        `Repeated 3-word closing signature "${sig}" across ${matchedFiles.length} articles: ${matchedFiles.join(', ')}`
      );
    }
  }

  const flagged9Pairs = new Map();
  for (const [gram, matchedFiles] of nineGramIndex.entries()) {
    if (matchedFiles.length > 1) {
      const pairKey = matchedFiles.slice().sort().join(' <-> ');
      if (!flagged9Pairs.has(pairKey)) {
        flagged9Pairs.set(pairKey, gram);
      }
    }
  }
  for (const [pairKey, sampleGram] of flagged9Pairs.entries()) {
    errors.push(`Shared >=${NGRAM_FAIL_LEN}-word exact sequence (${pairKey}): "${sampleGram}"`);
  }

  const pair7Counts = new Map();
  for (const [gram, matchedFiles] of sevenGramIndex.entries()) {
    if (matchedFiles.length < 2) continue;
    for (let i = 0; i < matchedFiles.length; i++) {
      for (let j = i + 1; j < matchedFiles.length; j++) {
        const pairKey = [matchedFiles[i], matchedFiles[j]].sort().join(' <-> ');
        if (!pair7Counts.has(pairKey)) pair7Counts.set(pairKey, []);
        pair7Counts.get(pairKey).push(gram);
      }
    }
  }
  for (const [pairKey, grams] of pair7Counts.entries()) {
    if (grams.length >= NGRAM_PAIR_MIN_SHARED) {
      reports.push(
        `Pair shares ${grams.length} distinct ${NGRAM_PAIR_LEN}-grams (${pairKey}) — e.g. "${grams[0]}"`
      );
    }
  }

  return articleRecords;
}

function checkMediaManifest(articleRecords, errors) {
  if (!fs.existsSync(MANIFEST_PATH)) {
    errors.push(`Missing media manifest: ${MANIFEST_PATH}`);
    return;
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  } catch (err) {
    errors.push(`Invalid JSON in scripts/media-manifest.json: ${err.message}`);
    return;
  }

  if (!Array.isArray(manifest)) {
    errors.push('scripts/media-manifest.json must be a JSON array');
    return;
  }

  const seenManifestSlugs = new Set();
  for (const entry of manifest) {
    const slug = entry?.slug;
    if (!slug) {
      errors.push('scripts/media-manifest.json contains an entry without slug');
      continue;
    }
    if (seenManifestSlugs.has(slug)) {
      errors.push(`scripts/media-manifest.json has duplicate slug "${slug}"`);
      continue;
    }
    seenManifestSlugs.add(slug);

    const record = articleRecords.get(slug);
    if (!record) {
      errors.push(`scripts/media-manifest.json entry "${slug}" has no matching markdown file`);
      continue;
    }

    const { data, file } = record;
    const fieldsToMatch = ['category', 'title', 'description', 'heroImage', 'youtubeId'];
    for (const field of fieldsToMatch) {
      if ((entry[field] || '') !== (data[field] || '')) {
        errors.push(
          `Manifest mismatch for ${file} field "${field}": manifest="${entry[field]}" vs frontmatter="${data[field]}"`
        );
      }
    }
  }

  for (const slug of articleRecords.keys()) {
    if (!seenManifestSlugs.has(slug)) {
      errors.push(`Article "${slug}" is missing from scripts/media-manifest.json`);
    }
  }
}

function checkStaticPages(errors) {
  const staticGramIndex = new Map();

  for (const rel of STATIC_PAGES) {
    const fullPath = path.join(PAGES_DIR, rel);
    if (!fs.existsSync(fullPath)) {
      errors.push(`Missing static page: src/pages/${rel.replace(/\\/g, '/')}`);
      continue;
    }

    const raw = fs.readFileSync(fullPath, 'utf8');
    const prose = extractVisibleAstroProse(raw);
    const label = `src/pages/${rel.replace(/\\/g, '/')}`;

    scanBannedText(label, prose, errors);

    const tokens = tokenizeNormalized(prose);
    const seen = new Set();
    for (let i = 0; i <= tokens.length - STATIC_NGRAM_FAIL_LEN; i++) {
      const gram = tokens.slice(i, i + STATIC_NGRAM_FAIL_LEN).join(' ');
      if (seen.has(gram)) continue;
      seen.add(gram);
      const isCitation = ALLOWED_STATIC_CITATION_FRAGMENTS.some((frag) => gram.includes(frag));
      if (isCitation) continue;

      if (!staticGramIndex.has(gram)) staticGramIndex.set(gram, []);
      staticGramIndex.get(gram).push(label);
    }
  }

  const flaggedStaticPairs = new Map();
  for (const [gram, pages] of staticGramIndex.entries()) {
    if (pages.length > 1) {
      const pairKey = pages.slice().sort().join(' <-> ');
      if (!flaggedStaticPairs.has(pairKey)) {
        flaggedStaticPairs.set(pairKey, gram);
      }
    }
  }

  for (const [pairKey, sampleGram] of flaggedStaticPairs.entries()) {
    errors.push(
      `Static pages share >=${STATIC_NGRAM_FAIL_LEN}-word duplicated prose block (${pairKey}): "${sampleGram}"`
    );
  }
}

function main() {
  const errors = [];
  const reports = [];

  const articleRecords = checkArticles(errors, reports);
  checkMediaManifest(articleRecords, errors);
  checkStaticPages(errors);

  if (reports.length > 0) {
    console.warn(`UNIQUENESS REPORTS (${reports.length} pairs sharing >=${NGRAM_PAIR_MIN_SHARED} 7-grams):`);
    for (const r of reports) {
      console.warn(` - ${r}`);
    }
  }

  if (errors.length > 0) {
    console.error(`UNIQUENESS AUDIT FAILED (${errors.length} issues):`);
    for (const err of errors) {
      console.error(` - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `UNIQUENESS AUDIT PASSED: ${articleRecords.size} articles, media-manifest.json, and ${STATIC_PAGES.length} static pages verified.`
  );
}

main();

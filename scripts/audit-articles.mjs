import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, 'src', 'content', 'articles');
const PUBLIC_DIR = path.join(ROOT, 'public');

const CATEGORIES = [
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
];

const NEWS_CATEGORIES = new Set([
  'current-affairs',
  'india',
  'world',
  'politics-policy',
  'business',
  'ai-tech',
  'climate-energy',
]);

const LAYOUT_STYLES = ['feature', 'briefing', 'analysis', 'explainer'];
const VIDEO_PLACEMENTS = ['top', 'mid', 'bottom'];
const MIN_TOTAL_ARTICLES = 148;
const MIN_CURRENT_AFFAIRS = 16;
const MIN_PER_CATEGORY = 8;
const MIN_WORD_COUNT = 1700;
const MIN_HERO_IMAGE_BYTES = 15360;

export const BANNED_PHRASES = [
  'delve',
  'testament',
  'tapestry',
  'beacon',
  'paramount',
  'furthermore',
  'in conclusion',
  'leverage',
  'landscape',
  'rapidly transforming',
  'dynamic',
  'crucial',
  'pivotal',
  'nestle',
  'foster',
  'vibrant',
  'underscore',
  'resonate',
  'moreover',
  'notably',
  'game-changer',
  'seamless',
  'stands as a',
  'serves as a',
  'at its core',
  "let's dive",
  "here's the thing",
  'the real question is',
  'ultimately',
  'in summary',
  'to summarize',
  'so next time',
  'prepare to be',
  'thrilling',
  'groundbreaking',
  'game changing',
  'cutting-edge',
  'innovative',
  'unlock',
  'moving forward',
  'paradigm shift',
  'ever-evolving',
  'double-edged sword',
  'it is worth noting',
  "it's worth noting",
];

export const BANNED_REGEXES = [
  { label: 'not just ... but', regex: /\bnot\s+just\b[^.!?\n]{1,80}\bbut\b/i },
  { label: 'not merely ... but', regex: /\bnot\s+merely\b[^.!?\n]{1,80}\bbut\b/i },
  { label: 'not only ... but also', regex: /\bnot\s+only\b[^.!?\n]{1,80}\bbut\s+also\b/i },
];

export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return null;
  const fmRaw = match[1];
  const body = match[2];
  const data = {};

  const lines = fmRaw.split(/\r?\n/);
  let currentKey = null;
  for (const line of lines) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      let val = kv[2].trim();
      if (val === '') {
        data[currentKey] = [];
      } else if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        data[currentKey] = val.slice(1, -1);
      } else if (val.startsWith('[') && val.endsWith(']')) {
        data[currentKey] = val
          .slice(1, -1)
          .split(',')
          .map((s) => s.trim().replace(/^["']|["']$/g, ''))
          .filter(Boolean);
      } else {
        data[currentKey] = val;
      }
    } else if (currentKey && line.trim().startsWith('- ')) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(line.trim().slice(2).replace(/^["']|["']$/g, ''));
    }
  }
  return { data, body };
}

function countWords(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#*_>\[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function isJpegBuffer(buf) {
  return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
}

async function checkYouTubeOEmbed(id) {
  const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${encodeURIComponent(id)}&format=json`;
  try {
    const res = await fetch(url);
    return res.status === 200;
  } catch {
    return false;
  }
}

async function main() {
  const errors = [];

  if (!fs.existsSync(ARTICLES_DIR)) {
    console.error(`FAIL: Missing directory ${ARTICLES_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
    .sort();

  if (files.length < MIN_TOTAL_ARTICLES) {
    errors.push(`Expected at least ${MIN_TOTAL_ARTICLES} articles total, found ${files.length}`);
  }

  const categoryCounts = Object.fromEntries(CATEGORIES.map((c) => [c, 0]));
  const layoutCounts = Object.fromEntries(LAYOUT_STYLES.map((s) => [s, 0]));
  const videoPlacementCounts = Object.fromEntries(VIDEO_PLACEMENTS.map((p) => [p, 0]));
  const warnings = [];
  const seenTitles = new Map();
  const seenSlugs = new Map();
  const seenDescriptions = new Map();
  const seenImageHashes = new Map();
  const seenYoutubeIds = new Map();
  const ytChecks = [];

  for (const file of files) {
    const slug = file.replace(/\.(md|mdx)$/, '');
    const filePath = path.join(ARTICLES_DIR, file);
    const raw = fs.readFileSync(filePath, 'utf8');
    const parsed = parseFrontmatter(raw);

    if (!parsed) {
      errors.push(`${file}: Invalid or missing frontmatter`);
      continue;
    }

    const { data, body } = parsed;
    const category = data.category;

    if (!CATEGORIES.includes(category)) {
      errors.push(`${file}: Invalid category "${category}"`);
    } else {
      categoryCounts[category] += 1;
    }

    // Duplicates
    if (seenSlugs.has(slug)) {
      errors.push(`${file}: Duplicate slug "${slug}"`);
    }
    seenSlugs.set(slug, file);

    const titleKey = (data.title || '').toLowerCase().trim();
    if (!titleKey) {
      errors.push(`${file}: Missing title`);
    } else if (seenTitles.has(titleKey)) {
      errors.push(`${file}: Duplicate title with ${seenTitles.get(titleKey)}`);
    } else {
      seenTitles.set(titleKey, file);
    }

    const descKey = (data.description || '').toLowerCase().trim();
    if (!descKey) {
      errors.push(`${file}: Missing description`);
    } else if (seenDescriptions.has(descKey)) {
      errors.push(`${file}: Duplicate description with ${seenDescriptions.get(descKey)}`);
    } else {
      seenDescriptions.set(descKey, file);
    }

    // Word count
    const words = countWords(body);
    if (words < MIN_WORD_COUNT) {
      errors.push(`${file}: Word count ${words} < ${MIN_WORD_COUNT}`);
    }

    // Layout variety tracking
    const layoutStyle = data.layoutStyle || 'feature';
    if (!LAYOUT_STYLES.includes(layoutStyle)) {
      errors.push(`${file}: Invalid layoutStyle "${layoutStyle}"`);
    } else {
      layoutCounts[layoutStyle] += 1;
    }

    const videoPlacement = data.videoPlacement || 'mid';
    if (!VIDEO_PLACEMENTS.includes(videoPlacement)) {
      errors.push(`${file}: Invalid videoPlacement "${videoPlacement}"`);
    } else {
      videoPlacementCounts[videoPlacement] += 1;
    }

    // Dash check across title, description, body
    const textToScan = `${data.title || ''}\n${data.description || ''}\n${body}`;
    if (textToScan.includes('—')) errors.push(`${file}: Contains em-dash (—)`);
    if (textToScan.includes('–')) errors.push(`${file}: Contains en-dash (–)`);
    if (textToScan.includes(' -- ')) errors.push(`${file}: Contains spaced double-hyphen ( -- )`);

    // Banned AI words/phrases
    const lowerText = textToScan.toLowerCase();
    for (const phrase of BANNED_PHRASES) {
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`\\b${escaped}\\b`, 'i');
      if (re.test(lowerText)) {
        errors.push(`${file}: Contains banned phrase "${phrase}"`);
      }
    }

    for (const { label, regex } of BANNED_REGEXES) {
      if (regex.test(textToScan)) {
        errors.push(`${file}: Contains banned pattern "${label}"`);
      }
    }

    // Bold-labeled bullet lists
    if (/^\s*[-*]\s+\*\*[^*\n]+:\*\*/m.test(body)) {
      errors.push(`${file}: Contains bold-labeled bullet list (- **...:**)`);
    }

    // Hero image check: exists, > 15 KB, JPEG magic bytes, unique SHA-256 hash
    const heroImage = data.heroImage || '';
    if (!heroImage) {
      errors.push(`${file}: Missing heroImage`);
    } else {
      const rel = heroImage.replace(/^\/+/, '');
      const imgPath = path.join(PUBLIC_DIR, rel);
      if (!fs.existsSync(imgPath)) {
        errors.push(`${file}: Missing image file public/${rel}`);
      } else {
        const buf = fs.readFileSync(imgPath);
        if (buf.length <= MIN_HERO_IMAGE_BYTES) {
          errors.push(`${file}: Image public/${rel} is too small (${buf.length} bytes <= 15 KB)`);
        }
        if (!isJpegBuffer(buf)) {
          errors.push(`${file}: Image public/${rel} does not have valid JPEG magic bytes (FF D8 FF)`);
        }
        const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
        if (seenImageHashes.has(sha256)) {
          errors.push(
            `${file}: Duplicate hero image SHA-256 hash with ${seenImageHashes.get(sha256)}`
          );
        } else {
          seenImageHashes.set(sha256, file);
        }
      }
    }

    // YouTube ID check: non-empty, unique, oEmbed HTTP 200
    const ytId = data.youtubeId || '';
    if (!ytId) {
      errors.push(`${file}: Missing youtubeId`);
    } else if (seenYoutubeIds.has(ytId)) {
      errors.push(`${file}: Duplicate youtubeId "${ytId}" with ${seenYoutubeIds.get(ytId)}`);
    } else {
      seenYoutubeIds.set(ytId, file);
      ytChecks.push({ file, ytId });
    }
  }

  let newsGroupCount = 0;
  let featuresGroupCount = 0;
  for (const cat of CATEGORIES) {
    const count = categoryCounts[cat];
    const minNeeded = cat === 'current-affairs' ? MIN_CURRENT_AFFAIRS : MIN_PER_CATEGORY;
    if (count < minNeeded) {
      errors.push(`Category "${cat}" has ${count} articles (expected >= ${minNeeded})`);
    }
    if (NEWS_CATEGORIES.has(cat)) newsGroupCount += count;
    else featuresGroupCount += count;
  }

  if (newsGroupCount <= featuresGroupCount) {
    errors.push(
      `News group count (${newsGroupCount}) must exceed features group count (${featuresGroupCount})`
    );
  }

  // Run YouTube oEmbed checks in batches of 8
  for (let i = 0; i < ytChecks.length; i += 8) {
    const batch = ytChecks.slice(i, i + 8);
    const results = await Promise.all(
      batch.map(async ({ file, ytId }) => ({
        file,
        ytId,
        ok: await checkYouTubeOEmbed(ytId),
      }))
    );
    for (const r of results) {
      if (!r.ok) {
        errors.push(`${r.file}: YouTube oEmbed failed (non-200) for ID "${r.ytId}"`);
      }
    }
  }

  const usedLayouts = Object.values(layoutCounts).filter((n) => n > 0).length;
  if (usedLayouts < LAYOUT_STYLES.length) {
    warnings.push(
      `Not all layoutStyle values are used (${JSON.stringify(layoutCounts)}). Expect variety across feature/briefing/analysis/explainer.`
    );
  }

  const usedVideoPlacements = Object.values(videoPlacementCounts).filter((n) => n > 0).length;
  if (usedVideoPlacements < VIDEO_PLACEMENTS.length) {
    warnings.push(
      `Not all videoPlacement values are used (${JSON.stringify(videoPlacementCounts)}). Expect variety across top/mid/bottom.`
    );
  }

  if (warnings.length > 0) {
    console.warn(`AUDIT WARNINGS (${warnings.length}):`);
    for (const w of warnings) {
      console.warn(` - ${w}`);
    }
  }

  if (errors.length > 0) {
    console.error(`AUDIT FAILED (${errors.length} issues):`);
    for (const err of errors) {
      console.error(` - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `AUDIT PASSED: ${files.length} articles verified across all ${CATEGORIES.length} categories (news=${newsGroupCount}, features=${featuresGroupCount}). Layouts=${JSON.stringify(layoutCounts)} Video=${JSON.stringify(videoPlacementCounts)}`
  );
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('audit-articles.mjs')) {
  main();
}

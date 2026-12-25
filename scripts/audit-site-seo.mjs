import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist');
const SITE_URL = 'https://aerosigil.com';

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function distAssetExists(urlPath) {
  const clean = urlPath.split('?')[0].split('#')[0];
  if (!clean.startsWith('/')) return true;
  const rel = clean.slice(1);
  if (clean === '/') return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  const direct = path.join(DIST_DIR, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return true;
  const asIndex = path.join(DIST_DIR, rel, 'index.html');
  if (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile()) return true;
  return false;
}

function getMeta(html, attr, key) {
  const re = new RegExp(`<meta[^>]+${attr}=["']${key}["'][^>]*content=["']([^"']*)["'][^>]*>|<meta[^>]+content=["']([^"']*)["'][^>]*${attr}=["']${key}["'][^>]*>`, 'i');
  const m = html.match(re);
  return m ? (m[1] ?? m[2] ?? '').trim() : null;
}

const htmlFiles = walkHtml(DIST_DIR);
const errors = [];
const titles = new Map();
const descriptions = new Map();

for (const file of htmlFiles) {
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    errors.push(`${rel}: missing <title>`);
  } else if (titles.has(title)) {
    errors.push(`${rel}: duplicate <title> "${title}" (also in ${titles.get(title)})`);
  } else {
    titles.set(title, rel);
  }

  const desc = getMeta(html, 'name', 'description');
  if (!desc) {
    errors.push(`${rel}: missing or empty <meta name="description">`);
  } else if (descriptions.has(desc)) {
    errors.push(`${rel}: duplicate <meta name="description"> (also in ${descriptions.get(desc)})`);
  } else {
    descriptions.set(desc, rel);
  }

  const keywords = getMeta(html, 'name', 'keywords');
  if (!keywords) errors.push(`${rel}: missing or empty <meta name="keywords">`);

  const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  const canonical = canonicalMatch ? canonicalMatch[1].trim() : null;
  if (!canonical) {
    errors.push(`${rel}: missing <link rel="canonical">`);
  } else if (canonical.startsWith(SITE_URL)) {
    const canPath = canonical.slice(SITE_URL.length) || '/';
    if (canPath !== '/' && !/\.[a-z0-9]+$/i.test(canPath) && !canPath.endsWith('/')) {
      errors.push(`${rel}: canonical missing trailing slash (${canonical})`);
    }
  }

  const ogUrl = getMeta(html, 'property', 'og:url');
  if (!ogUrl) errors.push(`${rel}: missing og:url`);
  else if (canonical && ogUrl !== canonical) {
    errors.push(`${rel}: og:url (${ogUrl}) !== canonical (${canonical})`);
  }

  if (!getMeta(html, 'property', 'og:title')) errors.push(`${rel}: missing og:title`);
  if (!getMeta(html, 'property', 'og:description')) errors.push(`${rel}: missing og:description`);

  const ogImage = getMeta(html, 'property', 'og:image');
  if (!ogImage) {
    errors.push(`${rel}: missing og:image`);
  } else if (ogImage.startsWith(SITE_URL)) {
    const assetPath = ogImage.slice(SITE_URL.length) || '/';
    if (!distAssetExists(assetPath)) errors.push(`${rel}: og:image target missing in dist: ${assetPath}`);
  }

  if (!getMeta(html, 'name', 'twitter:card')) errors.push(`${rel}: missing twitter:card`);
  if (!/<link[^>]+rel=["']icon["']/i.test(html)) errors.push(`${rel}: missing <link rel="icon">`);

  const htmlNoScripts = html.replace(/<script[\s\S]*?<\/script>/gi, '');

  for (const m of htmlNoScripts.matchAll(/<img[^>]+src=["'](\/[^"']+)["']/gi)) {
    if (!distAssetExists(m[1])) errors.push(`${rel}: broken <img src="${m[1]}">`);
  }

  for (const m of htmlNoScripts.matchAll(/<a[^>]+href=["'](\/[^"']*)["']/gi)) {
    if (!distAssetExists(m[1])) errors.push(`${rel}: broken internal link href="${m[1]}"`);
  }

  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${rel}: invalid JSON-LD (${e.message})`);
    }
  }
}

if (errors.length > 0) {
  console.error(`SEO AUDIT FAILED (${errors.length} issues across ${htmlFiles.length} HTML files):`);
  for (const err of errors) console.error(' -', err);
  process.exit(1);
}

console.log(`SEO AUDIT PASSED: ${htmlFiles.length} HTML files verified (unique titles/descriptions, keywords, canonical=og:url, icons, JSON-LD, 0 broken links/images).`);

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');

function loadJson(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
}

const wholeFiles = [
  'content/fruits/indian-heritage.json',
  'content/fruits/rare-indian.json',
  'content/fruits/exotic.json',
  'content/fruits/seasonal.json'
];

const whole = wholeFiles.flatMap(loadJson);
const cut = loadJson('content/fruits/cut-fruit.json');
const allSkus = [...whole, ...cut];

let failures = 0;
function fail(cond, msg, detail = '') {
  failures++;
  console.error(`[FAIL ${cond}] ${msg}${detail ? ' -> ' + detail : ''}`);
}

// ── Condition F: Catalog Data Integrity ──
const slugSet = new Set();
const nameSet = new Set();
const idSet = new Set();
const imagePathSet = new Set();
const arrayRefSet = new Set();

for (const sku of allSkus) {
  const uniqueKey = `${sku.type}/${sku.category}/${sku.slug}`;
  if (slugSet.has(uniqueKey)) fail('F', 'Duplicate slug', uniqueKey);
  if (nameSet.has(sku.name)) fail('F', 'Duplicate name', sku.name);
  if (idSet.has(sku.id)) fail('F', 'Duplicate ID', sku.id);
  slugSet.add(uniqueKey);
  nameSet.add(sku.name);
  idSet.add(sku.id);

  if (arrayRefSet.has(sku.images)) fail('F', 'Shallow-copied images array reference', sku.slug);
  arrayRefSet.add(sku.images);

  const expectedPrefix = sku.type === 'fruits'
    ? `/images/fruits/${sku.category}/${sku.slug}/`
    : `/images/cut-fruit/${sku.slug}/`;

  if (!Array.isArray(sku.images) || sku.images.length !== 4) {
    fail('E/F', 'Expected 4 image paths in SKU', sku.slug);
  }
  for (const img of sku.images) {
    if (!img.startsWith(expectedPrefix)) fail('C/F', 'Image path outside SKU folder', `${sku.slug}: ${img}`);
    if (imagePathSet.has(img)) fail('F', 'Shared image path across SKUs', img);
    imagePathSet.add(img);
  }

  // Mangosteen cross-contamination check in catalog data
  const allowedMangosteen = ['mangosteen', 'thai-mangosteen', 'santol-wild-mangosteen'];
  if (!allowedMangosteen.includes(sku.slug)) {
    const raw = JSON.stringify({ image: sku.image, images: sku.images, alt: sku.alt, name: sku.name }).toLowerCase();
    if (raw.includes('mangosteen') || raw.includes('exotic_fruits_luxury')) {
      fail('B', 'Mangosteen leaked into non-Mangosteen SKU metadata', sku.slug);
    }
  }
}

// ── Condition A: SHA-256 Uniqueness on Disk ──
const hashMap = new Map();
for (const dir of ['images/fruits', 'images/cut-fruit']) {
  const walk = (p) => {
    if (!fs.existsSync(p)) return;
    for (const ent of fs.readdirSync(p, { withFileTypes: true })) {
      const full = path.join(p, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (ent.isFile()) {
        const buf = fs.readFileSync(full);
        const h = crypto.createHash('sha256').update(buf).digest('hex');
        const rel = path.relative(ROOT, full);
        if (!hashMap.has(h)) hashMap.set(h, []);
        hashMap.get(h).push(rel);
      }
    }
  };
  walk(path.join(ROOT, dir));
}

let totalWebps = 0;
for (const [h, files] of hashMap.entries()) {
  totalWebps += files.length;
  if (files.length > 1) {
    fail('A', `Duplicate SHA-256 (${h.slice(0, 12)}) across files`, files.join(', '));
  }
}

// ── Condition B & C: Rendered HTML & JSON-LD Audit ──
const wave1Whole = whole.filter(x => x.wave === 1);
const wave1Cut = cut.filter(x => x.wave === 1);

const wave1Pages = [...wave1Whole, ...wave1Cut];
const qaTable = [];

for (const sku of wave1Pages) {
  const relHtml = sku.urlPath.replace(/^\//, '') + '.html';
  const htmlPath = path.join(ROOT, relHtml);
  if (!fs.existsSync(htmlPath)) {
    fail('C', 'Missing Wave 1 HTML file', relHtml);
    continue;
  }
  const html = fs.readFileSync(htmlPath, 'utf8');

  // Check zero exotic_fruits_luxury / luxury_fruit_basket / box-tropical-1 / cat-standard
  for (const banned of ['exotic_fruits_luxury.jpg', 'luxury_fruit_basket.jpg', 'box-tropical-1.jpg', 'cat-standard.jpg']) {
    if (html.includes(banned)) fail('B/D', `Shared/contaminated fallback ${banned} found in`, relHtml);
  }

  // Check <img> src belongs to SKU folder
  const expectedPrefix = sku.type === 'fruits'
    ? `/images/fruits/${sku.category}/${sku.slug}/`
    : `/images/cut-fruit/${sku.slug}/`;
  const imgSrcMatches = [...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map(m => m[1]);
  for (const src of imgSrcMatches) {
    if (!src.startsWith(expectedPrefix)) {
      fail('C', `Rendered <img> outside SKU folder (${expectedPrefix})`, `${relHtml} -> ${src}`);
    }
    if (!fs.existsSync(path.join(ROOT, src.replace(/^\//, '')))) {
      fail('C', 'Rendered <img> file missing on disk', `${relHtml} -> ${src}`);
    }
  }

  // Check Mangosteen image leak on non-Mangosteen pages
  if (!['mangosteen', 'thai-mangosteen'].includes(sku.slug)) {
    for (const src of imgSrcMatches) {
      if (src.toLowerCase().includes('mangosteen')) fail('B', 'Mangosteen <img> on non-Mangosteen page', relHtml);
    }
  }

  // Check Product JSON-LD
  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/g)];
  let productLd = null;
  for (const m of ldBlocks) {
    const parsed = JSON.parse(m[1]);
    if (parsed['@type'] === 'Product') productLd = parsed;
  }
  if (!productLd) {
    fail('C', 'Missing Product JSON-LD', relHtml);
  } else if (productLd.image) {
    const imgs = Array.isArray(productLd.image) ? productLd.image : [productLd.image];
    if (imgs.some(u => !u.includes(expectedPrefix) || !fs.existsSync(path.join(ROOT, u.replace('https://www.fruitflex.in/', ''))))) {
      fail('C/E', 'Product.image contains URL outside SKU folder or missing on disk', relHtml);
    }
  }

  // Track slots present on disk for Wave 1 QA table
  const presentSlots = sku.images.filter(im => fs.existsSync(path.join(ROOT, im.replace(/^\//, ''))));
  qaTable.push({
    id: sku.id,
    slug: sku.urlPath,
    name: sku.name,
    slotsOnDisk: `${presentSlots.length}/4`,
    schemaImages: `${presentSlots.length} live (4/4 JSON)`
  });
}

// Check Store, Hubs, and index.html for any contaminated fallbacks
for (const pageRel of ['index.html', 'preorder.html', 'store.html', 'fruits/indian.html', 'fruits/rare-indian.html', 'fruits/exotic.html', 'fruits/seasonal.html', 'cut-fruit.html']) {
  const html = fs.readFileSync(path.join(ROOT, pageRel), 'utf8');
  for (const banned of ['exotic_fruits_luxury.jpg', 'luxury_fruit_basket.jpg', 'box-tropical-1.jpg', 'cat-standard.jpg']) {
    if (html.includes(banned)) fail('B/D', `Contaminated fallback ${banned} found in ${pageRel}`);
  }
}

console.log(`Checked ${allSkus.length} catalog SKUs, ${totalWebps} unique WebP files on disk, ${wave1Pages.length} Wave 1 HTML pages.`);
console.log(`Audit failures: ${failures}`);
console.table(qaTable);

if (failures > 0) process.exit(1);

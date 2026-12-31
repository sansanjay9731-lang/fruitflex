const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.fruitflex.in';
const ROOT = __dirname;
const CONTENT_DIR = path.join(ROOT, 'content', 'blog');
const OUT_DIR = path.join(ROOT, 'blog');
const TODAY = '2026-12-15';

const DISPLAY_CATEGORY = {
  'GEO Local Lifestyle': 'Yelahanka & Local',
  'AEO Health & Nutrition': 'Health & Nutrition',
  'B2B Corporate Wellness': 'Office Wellness',
  'Product Education': 'Box Guides'
};
function formatCat(cat) {
  return DISPLAY_CATEGORY[cat] || cat || 'Guide';
}

// Lightweight YAML-like frontmatter parser for structured Markdown posts
function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const fmLines = match[1].split('\n');
  const meta = {};
  let currentKey = null;
  let currentList = null;
  let currentFaq = null;

  for (const line of fmLines) {
    if (/^\s*$/.test(line)) continue;
    if (currentKey === 'faqs') {
      const qMatch = line.match(/^\s*-\s+q:\s*(.+)$/);
      const aMatch = line.match(/^\s+a:\s*(.+)$/);
      if (qMatch) {
        currentFaq = { q: stripQuotes(qMatch[1]), a: '' };
        meta.faqs.push(currentFaq);
        continue;
      }
      if (aMatch && currentFaq) {
        currentFaq.a = stripQuotes(aMatch[1]);
        continue;
      }
    }
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (kv) {
      currentKey = kv[1];
      const val = kv[2].trim();
      if (currentKey === 'faqs') {
        meta.faqs = [];
        currentList = null;
      } else if (val === '') {
        meta[currentKey] = [];
        currentList = meta[currentKey];
      } else {
        meta[currentKey] = stripQuotes(val);
        currentList = null;
      }
    } else if (currentList && line.match(/^\s*-\s+(.+)$/)) {
      currentList.push(stripQuotes(line.match(/^\s*-\s+(.+)$/)[1]));
    }
  }
  return { meta, body: match[2].trim() };
}

function stripQuotes(s) {
  return s.replace(/^["']|["']$/g, '').trim();
}

// Clean Markdown -> HTML converter (supports h2, h3, tables, lists, bold, links, paragraphs)
function mdToHtml(md) {
  const lines = md.split('\n');
  let html = '';
  let inList = false;
  let inTable = false;
  let tableHeaderDone = false;

  const inline = (txt) =>
    txt
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="inline-link">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const closeList = () => {
    if (inList) { html += '</ul>\n'; inList = false; }
  };
  const closeTable = () => {
    if (inTable) { html += '</tbody></table></div>\n'; inTable = false; tableHeaderDone = false; }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) {
      closeList();
      closeTable();
      continue;
    }

    // Markdown Table
    if (line.startsWith('|') && line.endsWith('|')) {
      closeList();
      const cells = line.slice(1, -1).split('|').map(c => c.trim());
      if (cells.every(c => /^[-:]+$/.test(c))) {
        tableHeaderDone = true;
        continue;
      }
      if (!inTable) {
        inTable = true;
        tableHeaderDone = false;
        html += '<div class="table-wrap"><table><thead><tr>' +
          cells.map(c => `<th>${inline(c)}</th>`).join('') +
          '</tr></thead><tbody>\n';
      } else {
        html += '<tr>' + cells.map(c => `<td>${inline(c)}</td>`).join('') + '</tr>\n';
      }
      continue;
    }
    closeTable();

    // Headings
    if (line.startsWith('## ')) {
      closeList();
      html += `<h2>${inline(line.slice(3))}</h2>\n`;
      continue;
    }
    if (line.startsWith('### ')) {
      closeList();
      html += `<h3>${inline(line.slice(4))}</h3>\n`;
      continue;
    }

    // Unordered list
    if (line.startsWith('- ')) {
      if (!inList) { html += '<ul>\n'; inList = true; }
      html += `<li>${inline(line.slice(2))}</li>\n`;
      continue;
    }
    closeList();

    // Blockquote (BLUF highlight)
    if (line.startsWith('> ')) {
      html += `<div class="bluf-box">${inline(line.slice(2))}</div>\n`;
      continue;
    }

    // Paragraph
    html += `<p>${inline(line)}</p>\n`;
  }
  closeList();
  closeTable();
  return html;
}

function renderBlogPost(slug, meta, bodyHtml) {
  const canonical = `${BASE_URL}/blog/${slug}`;
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: meta.title,
      description: meta.description,
      author: {
        '@type': 'Person',
        name: 'Prema',
        url: `${BASE_URL}/about/prema`
      },
      publisher: { '@type': 'Organization', name: 'FruitFlex' },
      datePublished: meta.datePublished || TODAY,
      dateModified: meta.dateModified || TODAY,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical }
    }
  ];

  if (meta.faqs && meta.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    });
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${meta.title} | FruitFlex Journal</title>
  <meta name="description" content="${meta.description}">
  <link rel="canonical" href="${canonical}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  ${schemas.map(s => `<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`).join('\n  ')}
  <style>
    :root {
      --leaf: #164A36; --leaf-dark: #0F3325; --papaya: #F78B56; --papaya-dark: #E26E35;
      --cream: #FFF7E7; --guava: #D7E7A8; --surface: #FFFFFF; --surface-subtle: #FAF6ED;
      --border: rgba(22,74,54,0.12); --r-pill: 9999px; --r-card: 20px;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { overflow-x: hidden; max-width: 100%; }
    body {
      background: var(--cream); color: var(--leaf);
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      line-height: 1.65; -webkit-font-smoothing: antialiased;
    }
    a { color: inherit; text-decoration: none; }
    .inline-link { color: var(--papaya-dark); font-weight: 700; text-decoration: underline; }
    .nav {
      position: sticky; top: 0; z-index: 100;
      background: rgba(255,247,231,0.95); backdrop-filter: blur(14px);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      max-width: 1120px; margin: 0 auto; padding: 12px 18px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
    }
    .brand { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 16px; }
    .nav-links { display: none; gap: 22px; font-size: 13px; font-weight: 700; opacity: 0.85; }
    @media (min-width: 768px) { .nav-links { display: flex; } }
    .cta-pill {
      background: var(--leaf); color: var(--cream);
      padding: 9px 18px; border-radius: var(--r-pill);
      font-size: 12.5px; font-weight: 800; white-space: nowrap;
    }
    .container { max-width: 820px; margin: 0 auto; padding: clamp(28px, 5vw, 52px) 18px 72px; }
    .breadcrumb { font-size: 12px; font-weight: 700; opacity: 0.65; margin-bottom: 14px; }
    .eyebrow {
      display: inline-block; background: var(--guava); color: var(--leaf);
      font-size: 10.5px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;
      padding: 4px 12px; border-radius: var(--r-pill); margin-bottom: 12px;
    }
    h1 { font-size: clamp(27px, 4.8vw, 42px); font-weight: 800; line-height: 1.12; letter-spacing: -1px; margin-bottom: 14px; }
    .meta-line { font-size: 12.5px; font-weight: 600; opacity: 0.7; margin-bottom: 24px; }
    .bluf-box {
      background: var(--surface); border-left: 4px solid var(--papaya);
      border-radius: 16px; padding: 18px 20px; margin-bottom: 24px;
      box-shadow: 0 4px 16px rgba(22,74,54,0.06); font-size: 15px; font-weight: 500;
    }
    .article-body {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--r-card); padding: clamp(20px, 4vw, 34px); margin-bottom: 24px;
    }
    .article-body h2 { font-size: clamp(19px, 3vw, 24px); font-weight: 800; margin: 24px 0 10px; line-height: 1.25; }
    .article-body h2:first-child { margin-top: 0; }
    .article-body h3 { font-size: 16.5px; font-weight: 800; margin: 18px 0 8px; }
    .article-body p { margin-bottom: 12px; font-size: 15px; }
    .article-body ul { margin: 10px 0 16px 20px; display: flex; flex-direction: column; gap: 6px; font-size: 14.5px; }
    .table-wrap { overflow-x: auto; margin: 16px 0 20px; }
    table { width: 100%; border-collapse: collapse; background: var(--surface-subtle); border-radius: 12px; overflow: hidden; border: 1px solid var(--border); }
    th, td { padding: 11px 12px; text-align: left; font-size: 13px; border-bottom: 1px solid var(--border); }
    th { background: var(--leaf); color: var(--cream); font-weight: 800; }
    .faq-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--r-card); padding: 24px; margin-bottom: 24px;
    }
    .faq-card h2 { font-size: 20px; font-weight: 800; margin-bottom: 12px; }
    .faq-item { border-bottom: 1px solid var(--border); padding: 14px 0; }
    .faq-item:last-child { border-bottom: none; }
    .faq-item h3 { font-size: 15.5px; font-weight: 800; margin-bottom: 6px; }
    .faq-item p { font-size: 14px; opacity: 0.88; }
    .internal-links-box {
      background: var(--surface-subtle); border: 1px solid var(--border);
      border-radius: 16px; padding: 18px 20px; margin-bottom: 24px;
    }
    .internal-links-box h3 { font-size: 13px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; opacity: 0.75; }
    .link-pills { display: flex; flex-wrap: wrap; gap: 8px; }
    .link-pill {
      background: var(--surface); border: 1px solid var(--border);
      padding: 7px 14px; border-radius: var(--r-pill); font-size: 12.5px; font-weight: 700;
    }
    .cta-banner {
      background: linear-gradient(135deg, var(--leaf-dark), var(--leaf)); color: var(--cream);
      border-radius: 22px; padding: 24px; display: flex; flex-wrap: wrap;
      align-items: center; justify-content: space-between; gap: 16px;
    }
    .btn-accent {
      background: var(--papaya); color: var(--leaf); padding: 13px 22px;
      border-radius: var(--r-pill); font-weight: 800; font-size: 14px; white-space: nowrap;
    }
    footer { background: var(--leaf-dark); color: var(--cream); padding: 32px 18px; font-size: 12.5px; }
    .footer-inner { max-width: 1120px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; }
  </style>
</head>
<body>
  <nav class="nav">
    <div class="nav-inner">
      <a href="/" class="brand">
        <svg viewBox="0 0 60 60" width="28" height="28" fill="none"><circle cx="30" cy="30" r="30" fill="#164A36"/><path d="M14 30 Q14 14 30 14 Q46 14 46 30 Q46 52 14 52 Z" fill="#FFF7E7"/><path d="M30 14 C30 4 39 -2 50 2 C50 16 41 22 30 14Z" fill="#D7E7A8"/><circle cx="22" cy="40" r="4.5" fill="#F78B56"/></svg>
        <span>fruitflex</span>
      </a>
      <div class="nav-links">
        <a href="/#custom-builder">Build Box</a>
        <a href="/delivery/yelahanka-new-town">Yelahanka</a>
        <a href="/boxes/exotic-fruit-box">Exotic Box</a>
        <a href="/learn/faq">FAQ</a>
        <a href="/blog">Journal</a>
      </div>
      <a href="/#custom-builder" class="cta-pill">Order Now →</a>
    </div>
  </nav>

  <main class="container">
    <div class="breadcrumb"><a href="/">Home</a> / <a href="/blog">Journal</a> / ${formatCat(meta.category)}</div>
    <span class="eyebrow">${formatCat(meta.category)}</span>
    <h1>${meta.title}</h1>
    <div class="meta-line">By <a href="/about/prema" class="inline-link">Prema, Founder</a> · Updated ${meta.dateModified || TODAY} · Yelahanka, Bangalore North</div>

    <article class="article-body">
      ${bodyHtml}
    </article>

    ${meta.faqs && meta.faqs.length > 0 ? `
      <section class="faq-card">
        <h2>Frequently Asked Questions</h2>
        ${meta.faqs.map(f => `
          <div class="faq-item">
            <h3>${f.q}</h3>
            <p>${f.a}</p>
          </div>
        `).join('')}
      </section>
    ` : ''}

    <div class="internal-links-box">
      <h3>Recommended FruitFlex Pages</h3>
      <div class="link-pills">
        <a class="link-pill" href="${meta.deliveryLink || '/delivery/yelahanka-new-town'}">Delivery: ${(meta.deliveryLabel || 'Yelahanka New Town')}</a>
        <a class="link-pill" href="${meta.productLink || '/boxes/exotic-fruit-box'}">Product: ${(meta.productLabel || 'Exotic Fruit Box')}</a>
        <a class="link-pill" href="${meta.faqLink || '/learn/faq'}">FAQ &amp; Delivery Slots</a>
      </div>
    </div>

    <div class="cta-banner">
      <div>
        <div style="font-size:18px;font-weight:800;margin-bottom:4px;">Order Fresh-Cut Morning Boxes in Bangalore North</div>
        <div style="font-size:13px;opacity:0.85;">Lite (500g) &amp; Regular (1000g) · Slots: 8–9 AM · 9–10 AM · 11 AM–12 PM</div>
      </div>
      <a href="/#custom-builder" class="btn-accent">Build Your Box →</a>
    </div>
  </main>

  <footer>
    <div class="footer-inner">
      <div><strong>FruitFlex</strong> · Yelahanka New Town, Bengaluru 560064</div>
      <div><a href="/blog" style="text-decoration:underline;">All Journal Posts</a> · <a href="/learn/faq" style="text-decoration:underline;">FAQ</a></div>
    </div>
  </footer>
</body>
</html>`;
}

function renderBlogIndex(posts) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>FruitFlex Journal · Yelahanka Health, Nutrition &amp; Office Wellness</title>
  <meta name="description" content="20 hyperlocal guides on fresh-cut fruit breakfasts, Yelahanka morning routines, Manyata Tech Park office wellness, and nutrition comparisons.">
  <link rel="canonical" href="${BASE_URL}/blog">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "FruitFlex Journal",
    "url": "${BASE_URL}/blog"
  }
  </script>
  <style>
    :root {
      --leaf: #164A36; --leaf-dark: #0F3325; --papaya: #F78B56; --papaya-dark: #E26E35;
      --cream: #FFF7E7; --guava: #D7E7A8; --surface: #FFFFFF; --border: rgba(22,74,54,0.12);
      --r-pill: 9999px; --r-card: 20px;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { overflow-x: hidden; max-width: 100%; }
    body { background: var(--cream); color: var(--leaf); font-family: 'Plus Jakarta Sans', system-ui, sans-serif; line-height: 1.55; }
    a { color: inherit; text-decoration: none; }
    .nav { position: sticky; top: 0; z-index: 100; background: rgba(255,247,231,0.95); backdrop-filter: blur(14px); border-bottom: 1px solid var(--border); }
    .nav-inner { max-width: 1200px; margin: 0 auto; padding: 12px 18px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .brand { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 16px; }
    .cta-pill { background: var(--leaf); color: var(--cream); padding: 9px 18px; border-radius: var(--r-pill); font-size: 12.5px; font-weight: 800; }
    .container { max-width: 1200px; margin: 0 auto; padding: clamp(28px, 5vw, 52px) 18px 72px; }
    h1 { font-size: clamp(28px, 5vw, 44px); font-weight: 800; letter-spacing: -1px; margin-bottom: 10px; }
    .sub { font-size: 15px; opacity: 0.78; max-width: 680px; margin-bottom: 24px; }
    .tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 28px; }
    .tab { padding: 8px 16px; border-radius: var(--r-pill); background: var(--surface); border: 1px solid var(--border); font-size: 12.5px; font-weight: 700; cursor: pointer; color: var(--leaf); }
    .tab.active { background: var(--leaf); color: var(--cream); }
    .grid { display: grid; grid-template-columns: 1fr; gap: 18px; }
    @media (min-width: 640px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (min-width: 1024px) { .grid { grid-template-columns: repeat(3, 1fr); } }
    .card {
      background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-card);
      padding: 22px; display: flex; flex-direction: column; gap: 10px;
      transition: transform 0.2s ease;
    }
    .card:hover { transform: translateY(-3px); border-color: var(--leaf); }
    .cat-tag {
      align-self: flex-start; background: var(--guava); color: var(--leaf);
      font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;
      padding: 4px 10px; border-radius: var(--r-pill);
    }
    .card h2 { font-size: 17.5px; font-weight: 800; line-height: 1.3; }
    .card p { font-size: 13px; opacity: 0.78; flex: 1; }
    .read-more { font-size: 12.5px; font-weight: 800; color: var(--papaya-dark); }
  </style>
</head>
<body>
  <nav class="nav">
    <div class="nav-inner">
      <a href="/" class="brand">
        <svg viewBox="0 0 60 60" width="28" height="28" fill="none"><circle cx="30" cy="30" r="30" fill="#164A36"/><path d="M14 30 Q14 14 30 14 Q46 14 46 30 Q46 52 14 52 Z" fill="#FFF7E7"/><path d="M30 14 C30 4 39 -2 50 2 C50 16 41 22 30 14Z" fill="#D7E7A8"/><circle cx="22" cy="40" r="4.5" fill="#F78B56"/></svg>
        <span>fruitflex</span>
      </a>
      <a href="/#custom-builder" class="cta-pill">Build Box →</a>
    </div>
  </nav>

  <main class="container">
    <h1>FruitFlex Journal · Bangalore North</h1>
    <p class="sub">Hyperlocal morning guides, nutrition comparisons, and corporate wellness resources for Yelahanka, Sahakaranagar, Jakkur, Hebbal, and Manyata Tech Park.</p>

    <div class="tabs">
      <button class="tab active" onclick="filterPosts('All', this)">All (${posts.length})</button>
      <button class="tab" onclick="filterPosts('GEO Local Lifestyle', this)">Yelahanka &amp; Local</button>
      <button class="tab" onclick="filterPosts('AEO Health & Nutrition', this)">Health &amp; Nutrition</button>
      <button class="tab" onclick="filterPosts('B2B Corporate Wellness', this)">Office Wellness</button>
      <button class="tab" onclick="filterPosts('Product Education', this)">Box Guides</button>
    </div>

    <div class="grid" id="blogGrid">
      ${posts.map(p => `
        <a class="card" href="/blog/${p.slug}" data-cat="${p.meta.category}">
          <span class="cat-tag">${formatCat(p.meta.category)}</span>
          <h2>${p.meta.title}</h2>
          <p>${p.meta.description}</p>
          <span class="read-more">Read guide →</span>
        </a>
      `).join('')}
    </div>
  </main>

  <script>
    function filterPosts(cat, btn) {
      document.querySelectorAll('.tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('#blogGrid .card').forEach(card => {
        card.style.display = (cat === 'All' || card.dataset.cat === cat) ? 'flex' : 'none';
      });
    }
  </script>
</body>
</html>`;
}

function buildAllBlogs() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error('Missing content/blog directory');
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const files = fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.md')).sort();
  const posts = [];

  for (const file of files) {
    const slug = file.replace(/\.md$/, '');
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
    const { meta, body } = parseFrontmatter(raw);
    const bodyHtml = mdToHtml(body);
    fs.writeFileSync(path.join(OUT_DIR, `${slug}.html`), renderBlogPost(slug, meta, bodyHtml), 'utf8');
    posts.push({ slug, meta });
  }

  // Update /blog.html index
  fs.writeFileSync(path.join(ROOT, 'blog.html'), renderBlogIndex(posts), 'utf8');

  // Dynamically regenerate sitemap-blog.xml preserving base learn/compare/local + all /blog/[slug]
  const baseBlogUrls = [
    `${BASE_URL}/blog`,
    `${BASE_URL}/learn/faq`,
    `${BASE_URL}/learn/fruit-box-vs-cereal-box`,
    `${BASE_URL}/learn/pause-subscription`,
    `${BASE_URL}/learn/healthier-than-home-prep`,
    `${BASE_URL}/learn/avoid-fruit-boredom-seasonal-rotation`,
    `${BASE_URL}/learn/daily-fruit-vegetable-portions`,
    `${BASE_URL}/learn/breakfast-box-weight-maintenance`,
    `${BASE_URL}/learn/pause-resume-subscription`,
    `${BASE_URL}/learn/light-breakfast-less-sluggish`,
    `${BASE_URL}/learn/sustainable-daily-fruit-habit`,
    `${BASE_URL}/compare/rockys-fruit-cafe`,
    `${BASE_URL}/compare/grocery-apps`,
    `${BASE_URL}/compare/fruit-subscription-vs-diy-home-prep`,
    `${BASE_URL}/local/yelahanka-morning-walks`
  ];
  const postUrls = posts.map(p => `${BASE_URL}/blog/${p.slug}`);
  const allBlogUrls = [...new Set([...baseBlogUrls, ...postUrls])];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allBlogUrls
    .map(u => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap-blog.xml'), sitemapXml, 'utf8');

  console.log(`Built ${posts.length} Markdown blog posts into /blog/[slug].html and updated sitemap-blog.xml (${allBlogUrls.length} URLs).`);
}

buildAllBlogs();

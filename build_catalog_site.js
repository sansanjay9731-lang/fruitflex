const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const BASE_URL = 'https://www.fruitflex.in';
const TODAY = '2026-12-25';

const PREMA_AUTHOR = {
  '@type': 'Person',
  name: 'Prema',
  url: `${BASE_URL}/about/prema`
};

const ALL_BENGALURU_AREAS = [
  'Bengaluru', 'Yelahanka', 'Hebbal', 'Jakkur', 'Sahakaranagar',
  'Indiranagar', 'Koramangala', 'HSR Layout', 'Whitefield',
  'Jayanagar', 'JP Nagar', 'Malleswaram', 'Sadashivanagar', 'Electronic City'
];

function loadJson(relPath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), 'utf8'));
}

const INDIAN_FRUITS = loadJson('content/fruits/indian-heritage.json');
const RARE_FRUITS = loadJson('content/fruits/rare-indian.json');
const EXOTIC_FRUITS = loadJson('content/fruits/exotic.json');
const SEASONAL_FRUITS = loadJson('content/fruits/seasonal.json');
const CUT_FRUITS = loadJson('content/fruits/cut-fruit.json');

const ALL_WHOLE = [...INDIAN_FRUITS, ...RARE_FRUITS, ...EXOTIC_FRUITS, ...SEASONAL_FRUITS];
const WAVE1_WHOLE = ALL_WHOLE.filter(x => x.wave === 1);
const WAVE1_CUT = CUT_FRUITS.filter(x => x.wave === 1);

function resolveValidImages(item) {
  return (item.images || []).filter(im => fs.existsSync(path.join(ROOT, im.replace(/^\//, ''))));
}

function resolveHeroImage(item) {
  const valid = resolveValidImages(item);
  return valid.length > 0 ? valid[0] : null;
}

function placeholderHtml(name, label) {
  return `<div class="cream-ph" role="img" aria-label="${name} — ${label} studio placeholder"><svg viewBox="0 0 60 60" width="44" height="44" fill="none" aria-hidden="true"><circle cx="30" cy="30" r="30" fill="#164A36"/><path d="M14 30 Q14 14 30 14 Q46 14 46 30 Q46 52 14 52 Z" fill="#FFF7E7"/><path d="M30 14 C30 4 39 -2 50 2 C50 16 41 22 30 14Z" fill="#D7E7A8"/><circle cx="22" cy="40" r="4.5" fill="#F78B56"/></svg><span>${name}</span><small>24h Pre-Order · Studio Shot Queued</small></div>`;
}

function localStoreSchema(areas) {
  const mergedAreas = Array.from(new Set([...(areas || []), ...ALL_BENGALURU_AREAS]));
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'FruitFlex — Indian, Rare & Exotic Fruits Store Bengaluru',
    description: 'Pre-order-only Indian heritage, rare regional, and exotic fruits store serving all of Bengaluru with 24-hour fresh harvest delivery from our Yelahanka hub, plus plain minimal cut-fruit tubs.',
    url: BASE_URL,
    founder: PREMA_AUTHOR,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Yelahanka New Town (Central Curation & Dispatch Hub)',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      postalCode: '560064',
      addressCountry: 'IN'
    },
    areaServed: mergedAreas.map(a => ({ '@type': 'Place', name: a })),
    openingHours: 'Mo-Sa 06:30-19:00'
  };
}

function fruitProductSchema(item) {
  const props = [
    { '@type': 'PropertyValue', name: 'Origin Region', value: item.originRegion },
    { '@type': 'PropertyValue', name: 'Season', value: item.season },
    { '@type': 'PropertyValue', name: 'Ripeness Indicator', value: item.ripeness },
    { '@type': 'PropertyValue', name: 'Storage', value: item.storage },
    { '@type': 'PropertyValue', name: 'Order Model', value: '24-hour fresh harvest pre-order across Bengaluru' }
  ];
  if (item.giTag) {
    props.push({ '@type': 'PropertyValue', name: 'GI / Heritage Status', value: item.giTag });
  }
  const validSchemasImgs = resolveValidImages(item).map(im => `${BASE_URL}${im}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.name,
    category: item.categoryLabel,
    countryOfOrigin: item.category === 'exotic' ? 'Imported / India-Grown' : 'India',
    description: `${item.name} (${item.categoryLabel}) from ${item.originRegion}. Peak season: ${item.season}. 24-hour fresh harvest pre-order across Bengaluru.`,
    ...(validSchemasImgs.length > 0 ? { image: validSchemasImgs } : {}),
    brand: { '@type': 'Brand', name: 'FruitFlex' },
    additionalProperty: props,
    offers: {
      '@type': 'Offer',
      availability: item.availability || 'https://schema.org/PreOrder',
      priceCurrency: 'INR',
      price: 'PRICE_PENDING_APPROVAL'
    }
  };
}

function cutProductSchema(item) {
  const validSchemasImgs = resolveValidImages(item).map(im => `${BASE_URL}${im}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.name,
    category: 'Minimal Cut Fruit',
    countryOfOrigin: 'India',
    description: `${item.name} — plain chilled ${item.cutStyle.toLowerCase()} (${item.composition.join(', ')}). ${item.hygieneNote}`,
    ...(validSchemasImgs.length > 0 ? { image: validSchemasImgs } : {}),
    brand: { '@type': 'Brand', name: 'FruitFlex' },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Portion Sizes', value: item.portionSizes.join(' / ') },
      { '@type': 'PropertyValue', name: 'Cut Style', value: item.cutStyle },
      { '@type': 'PropertyValue', name: 'Shelf Life', value: item.shelfLife },
      { '@type': 'PropertyValue', name: 'Hygiene Standard', value: item.hygieneNote },
      { '@type': 'PropertyValue', name: 'Delivery', value: `${item.delivery.preorder}; ${item.delivery.sameMorning}` }
    ],
    offers: {
      '@type': 'Offer',
      availability: item.availability || 'https://schema.org/PreOrder',
      priceCurrency: 'INR',
      price: 'PRICE_PENDING_APPROVAL'
    }
  };
}

const SHARED_CSS = `
  :root {
    --leaf: #164A36; --leaf-dark: #0F3325; --papaya: #F78B56; --papaya-dark: #E26E35;
    --cream: #FFF7E7; --guava: #D7E7A8; --surface: #FFFFFF; --surface-subtle: #FAF6ED;
    --border: rgba(22,74,54,0.12); --r-pill: 9999px; --r-card: 20px;
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { overflow-x: hidden; max-width: 100%; -webkit-text-size-adjust: 100%; }
  body {
    background: var(--cream); color: var(--leaf);
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    line-height: 1.65; -webkit-font-smoothing: antialiased;
    padding-bottom: calc(74px + env(safe-area-inset-bottom, 0px));
  }
  @media (min-width: 860px) { body { padding-bottom: 0; } }
  a, button, select, input { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
  input, select { font-size: 16px; font-family: inherit; }
  a { color: inherit; text-decoration: none; }
  .inline-link { color: var(--papaya-dark); font-weight: 700; text-decoration: underline; }
  .nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(255,247,231,0.95); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
  }
  .nav-inner {
    max-width: 1180px; margin: 0 auto;
    padding: 10px max(16px, env(safe-area-inset-right, 16px)) 10px max(16px, env(safe-area-inset-left, 16px));
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
  }
  .brand { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 16px; min-height: 44px; }
  .nav-links { display: none; gap: 16px; font-size: 13px; font-weight: 700; opacity: 0.85; }
  @media (min-width: 860px) { .nav-links { display: flex; } }
  .cta-pill {
    background: var(--leaf); color: var(--cream); min-height: 44px;
    padding: 9px 16px; border-radius: var(--r-pill);
    display: inline-flex; align-items: center; justify-content: center;
    font-size: 12.5px; font-weight: 800; white-space: nowrap;
  }
  .container { max-width: 1020px; margin: 0 auto; padding: clamp(26px, 5vw, 48px) 18px 72px; }
  .eyebrow {
    display: inline-block; background: var(--guava); color: var(--leaf);
    font-size: 10.5px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;
    padding: 4px 12px; border-radius: var(--r-pill); margin-bottom: 12px;
  }
  h1 { font-size: clamp(27px, 4.8vw, 42px); font-weight: 800; line-height: 1.1; letter-spacing: -1px; margin-bottom: 16px; }
  .hero-img {
    width: 100%; max-height: 420px; object-fit: cover; border-radius: 20px;
    margin-bottom: 22px; border: 1px solid var(--border); background: var(--cream);
  }
  .bluf-box {
    background: var(--surface); border-left: 4px solid var(--papaya);
    border-radius: 16px; padding: 18px 22px; margin-bottom: 20px;
    box-shadow: 0 4px 16px rgba(22,74,54,0.06); font-size: 15.5px;
  }
  .stat-strip {
    background: var(--leaf); color: var(--cream);
    border-radius: 16px; padding: 14px 18px; margin-bottom: 24px;
    font-size: 13.5px; font-weight: 700; display: flex; align-items: center; gap: 10px;
  }
  .stat-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--guava); flex-shrink: 0; }
  .section-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--r-card); padding: 24px; margin-bottom: 20px;
  }
  h2 { font-size: clamp(19px, 3vw, 24px); font-weight: 800; line-height: 1.25; margin-bottom: 12px; }
  h3 { font-size: 16px; font-weight: 800; margin-bottom: 6px; }
  p + p { margin-top: 10px; }
  .table-wrap { overflow-x: auto; margin-top: 12px; }
  table { width: 100%; border-collapse: collapse; background: var(--surface-subtle); border-radius: 12px; overflow: hidden; border: 1px solid var(--border); }
  th, td { padding: 11px 14px; text-align: left; font-size: 13.5px; border-bottom: 1px solid var(--border); }
  th { background: var(--leaf); color: var(--cream); font-weight: 800; }
  .faq-item { border-bottom: 1px solid var(--border); padding: 14px 0; }
  .faq-item:last-child { border-bottom: none; }
  .cta-banner {
    background: linear-gradient(135deg, var(--leaf-dark), var(--leaf)); color: var(--cream);
    border-radius: 22px; padding: 26px 24px; margin-top: 28px;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
  }
  .btn-accent {
    display: inline-flex; align-items: center; justify-content: center; min-height: 48px;
    background: var(--papaya); color: var(--leaf); padding: 13px 22px;
    border-radius: var(--r-pill); font-weight: 800; font-size: 14px; white-space: nowrap; border: none; cursor: pointer;
  }
  .silo-links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
  .silo-chip {
    background: var(--surface); border: 1px solid var(--border); min-height: 40px;
    display: inline-flex; align-items: center;
    padding: 7px 14px; border-radius: var(--r-pill); font-size: 12px; font-weight: 700;
  }
  .grid-cards { display: grid; grid-template-columns: 1fr; gap: 16px; margin-top: 18px; }
  @media (min-width: 640px) { .grid-cards { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 960px) { .grid-cards { grid-template-columns: repeat(3, 1fr); } }
  .p-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 18px;
    overflow: hidden; display: flex; flex-direction: column;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .p-card:hover { transform: translateY(-2px); box-shadow: 0 10px 26px rgba(22,74,54,0.1); }
  .p-card-img { aspect-ratio: 4 / 5; background: var(--cream); position: relative; overflow: hidden; }
  .p-card-img img { width: 100%; height: 100%; object-fit: cover; }
  .cream-ph { width: 100%; height: 100%; min-height: 220px; background: var(--cream); border-bottom: 1px solid var(--border); display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 20px; gap: 10px; color: var(--leaf); }
  .cream-ph span { font-size: 14px; font-weight: 800; line-height: 1.25; }
  .cream-ph small { font-size: 11px; font-weight: 600; opacity: 0.65; }
  .p-card-body { padding: 16px; display: flex; flex-direction: column; flex: 1; gap: 6px; }
  .badge { display: inline-block; font-size: 10.5px; font-weight: 800; padding: 3px 9px; border-radius: 99px; background: var(--guava); color: var(--leaf); }
  .badge-soon { background: #EFE6D5; color: #5B5347; }
  .gallery-wrap { display: grid; grid-template-columns: 1fr; gap: 22px; margin-bottom: 24px; }
  @media (min-width: 780px) { .gallery-wrap { grid-template-columns: 1fr 1fr; align-items: start; } }
  .main-shot { border-radius: 20px; overflow: hidden; border: 1px solid var(--border); background: var(--cream); aspect-ratio: 4/5; }
  .main-shot img { width: 100%; height: 100%; object-fit: cover; }
  .thumb-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 10px; }
  .thumb-btn { border: 2px solid transparent; border-radius: 12px; overflow: hidden; cursor: pointer; background: var(--cream); aspect-ratio: 4/5; padding: 0; }
  .thumb-btn.active { border-color: var(--leaf); }
  .thumb-btn img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .portion-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0 16px; }
  .portion-btn { min-height: 44px; padding: 9px 16px; border-radius: 99px; border: 1.5px solid var(--border); background: var(--surface-subtle); font-weight: 800; font-size: 13px; color: var(--leaf); cursor: pointer; font-family: inherit; }
  .portion-btn.active { background: var(--leaf); color: var(--cream); border-color: var(--leaf); }
  .filter-tabs { display: flex; gap: 8px; margin: 18px 0; overflow-x: auto; padding-bottom: 6px; scrollbar-width: none; }
  .filter-tabs::-webkit-scrollbar { display: none; }
  .f-tab { min-height: 44px; white-space: nowrap; padding: 9px 16px; border-radius: 99px; border: 1px solid var(--border); background: var(--surface); font-size: 13px; font-weight: 800; color: var(--leaf); cursor: pointer; font-family: inherit; }
  .f-tab.active { background: var(--leaf); color: var(--cream); }
  .f-input { width: 100%; min-height: 46px; padding: 11px 13px; border-radius: 12px; border: 1px solid var(--border); background: var(--surface-subtle); color: var(--leaf); font-size: 16px; font-weight: 600; }
  .sub-mobile-bar {
    position: fixed; bottom: 0; left: 0; right: 0; z-index: 150;
    background: rgba(255,247,231,0.97); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    border-top: 1px solid var(--border);
    padding: 10px max(14px, env(safe-area-inset-right, 14px)) max(10px, env(safe-area-inset-bottom, 10px)) max(14px, env(safe-area-inset-left, 14px));
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
  }
  @media (min-width: 860px) { .sub-mobile-bar { display: none; } }
  @media (max-width: 480px) { .cta-banner .btn-accent { width: 100%; } }
  footer { background: var(--leaf-dark); color: var(--cream); padding: 34px 18px; font-size: 12.5px; }
  .footer-inner { max-width: 1180px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px; }
`;

function renderShell({ canonical, title, metaDesc, schemas, bodyHtml, extraScript = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${title}</title>
  <meta name="description" content="${metaDesc}">
  <link rel="canonical" href="${canonical}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  ${schemas.map(s => `<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`).join('\n  ')}
  <style>${SHARED_CSS}</style>
</head>
<body>
  <nav class="nav">
    <div class="nav-inner">
      <a href="/" class="brand">
        <svg viewBox="0 0 60 60" width="28" height="28" fill="none"><circle cx="30" cy="30" r="30" fill="#164A36"/><path d="M14 30 Q14 14 30 14 Q46 14 46 30 Q46 52 14 52 Z" fill="#FFF7E7"/><path d="M30 14 C30 4 39 -2 50 2 C50 16 41 22 30 14Z" fill="#D7E7A8"/><circle cx="22" cy="40" r="4.5" fill="#F78B56"/></svg>
        <span>fruitflex</span>
      </a>
      <div class="nav-links">
        <a href="/preorder">Pre-Order Funnel</a>
        <a href="/store">All Store (149)</a>
        <a href="/fruits/indian">Indian Heritage</a>
        <a href="/fruits/rare-indian">Rare Indian</a>
        <a href="/fruits/exotic">Exotic</a>
        <a href="/cut-fruit">Minimal Cut</a>
        <a href="/delivery/bengaluru">Bengaluru 24h</a>
      </div>
      <a href="/preorder" class="cta-pill">Pre-Order Funnel →</a>
    </div>
  </nav>

  <main class="container">
    ${bodyHtml}
    <div class="cta-banner">
      <div>
        <div style="font-size:18px;font-weight:800;margin-bottom:4px;">Indian, Rare &amp; Exotic Fruits · Whole Bengaluru</div>
        <div style="font-size:13px;opacity:0.85;">24-hour fresh harvest delivery strictly on a pre-order basis + plain minimal cut-fruit tubs.</div>
      </div>
      <a href="/preorder" class="btn-accent">Start 3-Step Pre-Order →</a>
    </div>

    <div class="silo-links">
      <a class="silo-chip" href="/preorder">3-Step Pre-Order Funnel</a>
      <a class="silo-chip" href="/store">Full Store Catalog</a>
      <a class="silo-chip" href="/fruits/indian">Indian Heritage (40)</a>
      <a class="silo-chip" href="/fruits/rare-indian">Rare Indian (26)</a>
      <a class="silo-chip" href="/fruits/exotic">Exotic Fruits (61)</a>
      <a class="silo-chip" href="/fruits/seasonal">Seasonal Fruits (13)</a>
      <a class="silo-chip" href="/cut-fruit">Minimal Cut Fruit (9)</a>
      <a class="silo-chip" href="/delivery/bengaluru">All Bengaluru Delivery</a>
      <a class="silo-chip" href="/seasonal-calendar">Seasonal Calendar</a>
      <a class="silo-chip" href="/about/prema">About Prema</a>
    </div>
  </main>

  <div class="sub-mobile-bar">
    <a href="/store" style="font-size:12.5px;font-weight:800;padding:10px 12px;border-radius:99px;background:var(--surface);border:1px solid var(--border);min-height:44px;display:inline-flex;align-items:center;">Catalog (149)</a>
    <a href="/preorder" class="btn-accent" style="flex:1;min-height:44px;padding:10px 14px;font-size:13px;">3-Step Pre-Order →</a>
  </div>

  <footer>
    <div class="footer-inner">
      <div><strong>FruitFlex</strong> · Indian, Rare &amp; Exotic Fruits Store · Pre-Order Across All Bengaluru (Dispatch Hub: Yelahanka 560064)</div>
      <div>Curated by <a href="/about/prema" style="text-decoration:underline;">Prema</a> · <a href="/learn/faq" style="text-decoration:underline;">FAQ</a></div>
    </div>
  </footer>
  ${extraScript}
</body>
</html>`;
}

function renderStandardPage(cfg) {
  const schemas = [...(cfg.schemaJson || [])];
  if (cfg.faqs && cfg.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: cfg.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    });
  }
  const bodyHtml = `
    <span class="eyebrow">${cfg.eyebrow}</span>
    <h1>${cfg.h1}</h1>
    ${cfg.image ? `<img src="${cfg.image}" alt="${cfg.alt || cfg.h1}" class="hero-img">` : ''}
    <div class="bluf-box">${cfg.bluf}</div>
    ${cfg.firstPartyStat ? `<div class="stat-strip"><span class="stat-dot"></span><span>${cfg.firstPartyStat}</span></div>` : ''}
    ${cfg.attrsTable ? `
      <section class="section-card">
        <h2>Fruit Profile &amp; Handling</h2>
        <div class="table-wrap"><table><tbody>
          ${cfg.attrsTable.map(([k, v]) => `<tr><th style="width:36%;background:var(--surface-subtle);color:var(--leaf);">${k}</th><td>${v}</td></tr>`).join('')}
        </tbody></table></div>
      </section>
    ` : ''}
    ${(cfg.sections || []).map(s => `
      <section class="section-card"><h2>${s.h2}</h2>${s.body}</section>
    `).join('')}
    ${cfg.compareTable ? `
      <section class="section-card">
        <h2>${cfg.compareTable.h2}</h2>
        <div class="table-wrap"><table>
          <thead><tr>${cfg.compareTable.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${cfg.compareTable.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table></div>
      </section>
    ` : ''}
    ${cfg.faqs && cfg.faqs.length > 0 ? `
      <section class="section-card">
        <h2>Frequently Asked Questions</h2>
        ${cfg.faqs.map(f => `<div class="faq-item"><h3>${f.q}</h3><p>${f.a}</p></div>`).join('')}
      </section>
    ` : ''}
  `;
  return renderShell({
    canonical: `${BASE_URL}${cfg.urlPath}`,
    title: cfg.title,
    metaDesc: cfg.metaDesc,
    schemas,
    bodyHtml
  });
}

function renderWholeFruitPage(item) {
  const shortName = item.name.split(' (')[0];
  const bluf = `${item.name} (${item.categoryLabel}) is sourced from ${item.originRegion}, peaking during ${item.season}. ${item.taste} Strictly on a pre-order basis, FruitFlex delivers freshly harvested batches across all of Bengaluru within 24 hours of harvest—with clear ripeness and storage guidance.`;
  const faqs = [
    { q: `When is ${shortName} in season in India?`, a: `${shortName} peaks during ${item.season}, sourced from ${item.originRegion} when natural sweetness and aroma are highest.` },
    { q: `How do I know if ${shortName} is ripe?`, a: `${item.ripeness} Avoid cutting early if firm; rest at room temperature until aromatic.` },
    { q: `How should I store ${shortName}?`, a: `${item.storage}` },
    { q: `What does ${shortName} taste like?`, a: `${item.taste}` },
    { q: `Is ${shortName} available across Bengaluru on pre-order?`, a: `Yes. During ${item.season}, FruitFlex curates batches strictly on a pre-order basis, delivering across all of Bengaluru within 24 hours of harvest from our Yelahanka hub.` }
  ];
  const validImgs = resolveValidImages(item);
  const schemas = [
    fruitProductSchema(item),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];
  const mediaHtml = validImgs.length > 0
    ? `<div>
        <div class="main-shot"><img id="mainWholeImg" src="${validImgs[0]}" alt="${item.alt}"></div>
        ${validImgs.length > 1 ? `<div class="thumb-row">${validImgs.map((s, idx) => `<button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" onclick="setWholeShot('${s}', this)"><img src="${s}" alt="${item.alt} (${idx + 1})"></button>`).join('')}</div>` : ''}
      </div>`
    : `<div class="main-shot">${placeholderHtml(item.name, item.categoryLabel)}</div>`;
  const bodyHtml = `
    <span class="eyebrow">${item.categoryLabel} · Wave 1 Flagship (${item.id})</span>
    <h1>${item.name}</h1>
    <div class="gallery-wrap">
      ${mediaHtml}
      <div class="section-card" style="margin-bottom:0;">
        <h2 style="font-size:20px;">Pre-Order Details</h2>
        <p style="font-size:14px;opacity:0.85;margin-bottom:14px;">Batch pricing is shared per orchard drop on WhatsApp confirmation (<strong>Price: Pending Approval</strong>).</p>
        <div class="table-wrap"><table><tbody>
          <tr><th>Origin Region</th><td>${item.originRegion}</td></tr>
          <tr><th>Peak Season</th><td>${item.season}</td></tr>
          <tr><th>GI / Heritage</th><td>${item.giTag || 'Regional / Seasonal Cultivar'}</td></tr>
          <tr><th>Order Model</th><td>Pre-Order Only · 24h Fresh Harvest Across Bengaluru</td></tr>
          <tr><th>Availability</th><td>Seasonal Pre-Order (<code>PreOrder</code>)</td></tr>
        </tbody></table></div>
        <div style="margin-top:16px;">
          <a href="/?preorder=${encodeURIComponent(item.slug)}#whole-fruits" class="btn-accent" style="width:100%;">Reserve ${shortName} on Pre-Order →</a>
        </div>
      </div>
    </div>
    <div class="bluf-box">${bluf}</div>
    <div class="stat-strip"><span class="stat-dot"></span><span>Pre-order batches are inspected by Founder Prema at our Yelahanka hub before 24-hour Bengaluru dispatch.</span></div>
    <section class="section-card">
      <h2>Ripeness, Storage &amp; Nutrition Profile</h2>
      <div class="table-wrap"><table><tbody>
        <tr><th style="width:32%;background:var(--surface-subtle);color:var(--leaf);">Ripeness Indicator</th><td>${item.ripeness}</td></tr>
        <tr><th style="background:var(--surface-subtle);color:var(--leaf);">Storage Guide</th><td>${item.storage}</td></tr>
        <tr><th style="background:var(--surface-subtle);color:var(--leaf);">Taste &amp; Texture</th><td>${item.taste}</td></tr>
        <tr><th style="background:var(--surface-subtle);color:var(--leaf);">Nutrition Notes</th><td>${item.nutrition}</td></tr>
      </tbody></table></div>
    </section>
    <section class="section-card">
      <h2>How do you enjoy ${shortName} at home?</h2>
      <p>${item.howToEat}</p>
    </section>
    <section class="section-card">
      <h2>Frequently Asked Questions</h2>
      ${faqs.map(f => `<div class="faq-item"><h3>${f.q}</h3><p>${f.a}</p></div>`).join('')}
    </section>
  `;
  const extraScript = validImgs.length > 1
    ? `<script>function setWholeShot(src,btn){document.getElementById('mainWholeImg').src=src;document.querySelectorAll('.thumb-btn').forEach(b=>b.classList.remove('active'));if(btn)btn.classList.add('active');}</script>`
    : '';
  return renderShell({
    canonical: `${BASE_URL}${item.urlPath}`,
    title: `${item.name} · Origin, Season, Ripeness & 24h Pre-Order | FruitFlex Bengaluru`,
    metaDesc: `${item.name} (${item.categoryLabel}) at FruitFlex Bengaluru. Origin: ${item.originRegion}. Season: ${item.season}. 24-hour fresh harvest delivery on pre-order.`,
    schemas,
    bodyHtml,
    extraScript
  });
}

function renderCutFruitPage(item) {
  const validImgs = resolveValidImages(item);
  const schemas = [
    cutProductSchema(item),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: item.faqs.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];
  const mediaHtml = validImgs.length > 0
    ? `<div>
        <div class="main-shot">
          <img id="mainCutImg" src="${validImgs[0]}" alt="${item.alt}">
        </div>
        ${validImgs.length > 1 ? `
          <div class="thumb-row">
            ${validImgs.map((s, idx) => `<button type="button" class="thumb-btn ${idx === 0 ? 'active' : ''}" onclick="setShot('${s}', this)"><img src="${s}" alt="${item.alt} view ${idx + 1}"></button>`).join('')}
          </div>
        ` : ''}
      </div>`
    : `<div class="main-shot">${placeholderHtml(item.name, 'Minimal Cut Fruit')}</div>`;
  const bodyHtml = `
    <span class="eyebrow">Minimal Cut Fruit · ${item.id} · Pre-Order Side Offering</span>
    <h1>${item.name}</h1>
    <div class="gallery-wrap">
      ${mediaHtml}
      <div class="section-card" style="margin-bottom:0;">
        <h2 style="font-size:20px;">Simple Chilled Cut Fruit — Zero Add-Ons</h2>
        <p style="font-size:14px;opacity:0.86;">${item.composition.join(', ')}. Plain cut fruit only—<strong>no salads, no sprouts, no dressings, no sugar, no salt, no chaat masala</strong>.</p>
        <div style="margin-top:14px;font-size:13px;font-weight:800;">Select Portion Size:</div>
        <div class="portion-row">
          ${item.portionSizes.map((p, idx) => `<button type="button" class="portion-btn ${idx === 0 ? 'active' : ''}" onclick="setPortion(this, '${p}')">${p}</button>`).join('')}
        </div>
        <div class="table-wrap"><table><tbody>
          <tr><th>Cut Style</th><td>${item.cutStyle}</td></tr>
          <tr><th>Shelf Life</th><td>${item.shelfLife}</td></tr>
          <tr><th>Delivery</th><td>${item.delivery.preorder}; ${item.delivery.sameMorning}</td></tr>
          <tr><th>Pricing</th><td>Batch confirmation on WhatsApp (<code>PRICE_PENDING_APPROVAL</code>)</td></tr>
        </tbody></table></div>
        <div style="margin-top:16px;">
          <a href="/?preorder=${encodeURIComponent(item.slug)}#minimal-cut" class="btn-accent" style="width:100%;">Pre-Order ${item.name} →</a>
        </div>
      </div>
    </div>
    <div class="bluf-box">${item.name} is a simple, chilled ${item.cutStyle.toLowerCase()} tub prepared fresh from ${item.composition.join(' and ')} with zero added sugar, salt, chaat masala, or dressing. Available on 24-hour fresh harvest pre-order across Bengaluru, with same-morning Yelahanka and Bangalore North slots before daily cut-off.</div>
    <section class="section-card">
      <h2>Preparation &amp; Hygiene Standard</h2>
      <p>${item.hygieneNote}</p>
      <p>Consume the same day; keep the sealed tub refrigerated if not eaten immediately.</p>
      <p style="margin-top:12px;font-size:13.5px;">Explore related: <a class="inline-link" href="${item.linkedWhole}">Source Whole Fruit Details</a> · <a class="inline-link" href="/store">Full Store Catalog</a> · <a class="inline-link" href="/delivery/yelahanka-new-town">Yelahanka Same-Morning Hub</a> · <a class="inline-link" href="/learn/faq">FAQ</a></p>
    </section>
    <section class="section-card">
      <h2>Frequently Asked Questions</h2>
      ${item.faqs.map(f => `<div class="faq-item"><h3>${f.q}</h3><p>${f.a}</p></div>`).join('')}
    </section>
  `;
  const extraScript = `
  <script>
    function setShot(src, btn) {
      document.getElementById('mainCutImg').src = src;
      document.querySelectorAll('.thumb-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
    }
    function setPortion(btn, size) {
      document.querySelectorAll('.portion-btn').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
    }
  </script>`;
  return renderShell({
    canonical: `${BASE_URL}${item.urlPath}`,
    title: `${item.name} (${item.portionSizes.join(' / ')}) · Plain Chilled Cut Fruit | FruitFlex Bengaluru`,
    metaDesc: `${item.name}: ${item.composition.join(', ')}. ${item.hygieneNote} Available on 24-hour pre-order across Bengaluru.`,
    schemas,
    bodyHtml,
    extraScript
  });
}

function renderCategoryHub({ urlPath, title, metaDesc, eyebrow, h1, bluf, items, isCut = false }) {
  const wave1Count = items.filter(x => x.wave === 1).length;
  const cardsHtml = items.map(item => {
    const isLive = item.wave === 1;
    const heroPath = resolveHeroImage(item);
    const metaLine = isCut
      ? `${item.portionSizes.join(' / ')} · ${item.cutStyle}`
      : `${item.originRegion} · ${item.season}`;
    const imgBox = heroPath
      ? `<img src="${heroPath}" alt="${item.alt}" loading="lazy">`
      : placeholderHtml(item.name, item.categoryLabel);
    const inner = `
      <div class="p-card">
        <div class="p-card-img">${imgBox}</div>
        <div class="p-card-body">
          <div><span class="badge ${isLive ? '' : 'badge-soon'}">${isLive ? `Wave 1 Live · ${item.id}` : `Catalog Pre-Order · ${item.id}`}</span></div>
          <h3 style="margin-top:4px;">${item.name}</h3>
          <div style="font-size:12.5px;opacity:0.78;">${metaLine}</div>
          <div style="margin-top:auto;padding-top:8px;font-size:12.5px;font-weight:800;color:var(--papaya-dark);">
            ${isLive ? 'Open Guide & Pre-Order →' : 'Catalog Scheduled (Wave 2–3) · Pre-Order via Store'}
          </div>
        </div>
      </div>
    `;
    return isLive ? `<a href="${item.urlPath}">${inner}</a>` : inner;
  }).join('');

  const bodyHtml = `
    <span class="eyebrow">${eyebrow} · ${items.length} Total (${wave1Count} Wave 1 Live)</span>
    <h1>${h1}</h1>
    <div class="bluf-box">${bluf}</div>
    <div class="stat-strip"><span class="stat-dot"></span><span>Strict 24-Hour Fresh Harvest Pre-Order across all of Bengaluru. Showing all ${items.length} catalog entries (${wave1Count} Wave 1 detail pages live now).</span></div>
    <div class="grid-cards">${cardsHtml}</div>
  `;
  return renderShell({
    canonical: `${BASE_URL}${urlPath}`,
    title,
    metaDesc,
    schemas: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: h1, url: `${BASE_URL}${urlPath}` }],
    bodyHtml
  });
}

function renderStorePage() {
  const allItems = [...ALL_WHOLE, ...CUT_FRUITS];
  const serialized = allItems.map(it => {
    const isCut = it.category === 'minimal-cut-fruit';
    const live = it.wave === 1;
    const heroPath = resolveHeroImage(it);
    return {
      id: it.id,
      name: it.name,
      category: it.category,
      categoryLabel: it.categoryLabel,
      wave: it.wave,
      live,
      urlPath: live ? it.urlPath : (isCut ? '/cut-fruit' : `/fruits/${it.category}`),
      img: heroPath,
      alt: it.alt,
      meta: isCut ? `${it.portionSizes.join(' / ')} · Plain chilled ${it.cutStyle.toLowerCase()}` : `${it.originRegion} · ${it.season}`
    };
  });

  const bodyHtml = `
    <span class="eyebrow">Master Catalog · 140 Whole Fruits + 9 Minimal Cut SKUs (149 Total)</span>
    <h1>FruitFlex Complete Catalog — Bengaluru 24h Pre-Order</h1>
    <div class="bluf-box">Browse all 149 FruitFlex varieties: 40 Indian Heritage &amp; GI fruits, 26 Rare Indian fruits, 61 Exotic fruits, 13 Melons &amp; Seasonal fruits, and 9 plain Minimal Cut Fruit tubs. Wave 1's 30 flagship product pages are live now, with Waves 2–3 rolling out progressively. Everything operates strictly on 24-hour fresh harvest pre-order across Bengaluru.</div>
    <div class="filter-tabs" id="storeTabs">
      <button class="f-tab active" onclick="filterStore('wave1', this)">Wave 1 Live Flagships (30)</button>
      <button class="f-tab" onclick="filterStore('all', this)">All Catalog (149)</button>
      <button class="f-tab" onclick="filterStore('indian', this)">Indian Heritage (40)</button>
      <button class="f-tab" onclick="filterStore('rare-indian', this)">Rare Indian (26)</button>
      <button class="f-tab" onclick="filterStore('exotic', this)">Exotic (61)</button>
      <button class="f-tab" onclick="filterStore('seasonal', this)">Seasonal (13)</button>
      <button class="f-tab" onclick="filterStore('minimal-cut-fruit', this)">Minimal Cut (9)</button>
    </div>
    <div class="grid-cards" id="storeGrid"></div>
  `;

  const extraScript = `
  <script>
    const ITEMS = ${JSON.stringify(serialized)};
    function neutralPh(it) {
      return '<div class="cream-ph"><svg viewBox="0 0 60 60" width="40" height="40" fill="none" aria-hidden="true"><circle cx="30" cy="30" r="30" fill="#164A36"/><path d="M14 30 Q14 14 30 14 Q46 14 46 30 Q46 52 14 52 Z" fill="#FFF7E7"/><path d="M30 14 C30 4 39 -2 50 2 C50 16 41 22 30 14Z" fill="#D7E7A8"/><circle cx="22" cy="40" r="4.5" fill="#F78B56"/></svg><span>' + it.name + '</span><small>24h Pre-Order · Studio Shot Queued</small></div>';
    }
    function filterStore(mode, btn) {
      document.querySelectorAll('#storeTabs .f-tab').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const filtered = mode === 'all' ? ITEMS : (mode === 'wave1' ? ITEMS.filter(x => x.live) : ITEMS.filter(x => x.category === mode));
      document.getElementById('storeGrid').innerHTML = filtered.map(it => \`
        <a href="\${it.urlPath}" class="p-card">
          <div class="p-card-img">
            \${it.img ? \`<img src="\${it.img}" alt="\${it.alt}" loading="lazy">\` : neutralPh(it)}
          </div>
          <div class="p-card-body">
            <div><span class="badge \${it.live ? '' : 'badge-soon'}">\${it.live ? 'Wave 1 Live · ' + it.id : it.categoryLabel + ' · ' + it.id}</span></div>
            <h3 style="margin-top:4px;">\${it.name}</h3>
            <div style="font-size:12.5px;opacity:0.78;">\${it.meta}</div>
            <div style="margin-top:auto;padding-top:8px;font-size:12.5px;font-weight:800;color:var(--papaya-dark);">
              \${it.live ? 'Open Page & Pre-Order →' : 'View Category Hub →'}
            </div>
          </div>
        </a>
      \`).join('');
    }
    filterStore('wave1', document.querySelector('#storeTabs .f-tab'));
  </script>`;

  return renderShell({
    canonical: `${BASE_URL}/store`,
    title: 'FruitFlex Catalog (149 Fruits & Minimal Cut SKUs) | 24h Pre-Order Bengaluru',
    metaDesc: 'Filter 140 Indian heritage, rare Indian, exotic & seasonal whole fruits plus 9 minimal cut-fruit SKUs delivered within 24h of harvest across Bengaluru.',
    schemas: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'FruitFlex Master Fruit Catalog', url: `${BASE_URL}/store` }],
    bodyHtml,
    extraScript
  });
}

// ── NON-FRUIT SILO PAGES (Core, Compare, Learn, Delivery, Gifting) ──
const STATIC_SILO_PAGES = [
  {
    silo: 'pages',
    urlPath: '/seasonal-calendar',
    title: 'Indian & Karnataka Seasonal Fruit Calendar | FruitFlex Bengaluru',
    metaDesc: 'Month-by-month guide to when Alphonso, Kesar, Jamun, Sitaphal, Ramphal, Mangosteen, and Lakshman Phal peak in Karnataka and India.',
    eyebrow: 'Seasonal Guide',
    h1: 'When are Indian, Rare & Exotic Fruits in Peak Season?',
    bluf: 'Eating regional Indian fruits at their true harvest window means deeper aroma and natural sweetness without artificial ripening. Use our Karnataka and all-India seasonal calendar to track Alphonso, Kesar, Jamun, Ramphal, Sitaphal, and Indian Mangosteen availability on pre-order across Bengaluru.',
    firstPartyStat: '78% of first-time rare fruit buyers in Bengaluru ask when Ramphal, Jamun, and Alphonso actually peak.',
    compareTable: {
      h2: 'What is in season across the year in India & Karnataka?',
      headers: ['Season Window', 'Indian Heritage & GI', 'Rare Indian Regional', 'Exotic Picks'],
      rows: [
        ['March – May (Summer)', 'Alphonso (Hapus), Kesar, Banganapalli, Watermelon', 'Ice Apple (Nungu), Karonda, Phalsa', 'Imported Kiwi, Dragon Fruit'],
        ['June – August (Monsoon)', 'Jamun (Rajamun), Pomegranate, Guava', 'Mangosteen (Nilgiris/Kerala), Ramphal (early)', 'Hass Avocado (Coorg), Passion Fruit'],
        ['September – November', 'Balanagar Custard Apple, Dinkla Figs, Guava', 'Ramphal (Bull’s Heart), Lakshman Phal', 'Dragon Fruit (India-grown), Persimmon'],
        ['December – February (Winter)', 'Coorg/Nagpur Orange, Nashik Grapes, Umran Ber', 'Lakshman Phal, Amla, Khirni', 'Mahabaleshwar Strawberry, Blueberries, Hass Avocado']
      ]
    },
    faqs: [{ q: 'Why are rare Indian fruits like Ramphal and Jamun not available year-round?', a: 'True regional Indian varieties are harvest-bound and short-lived. Rather than holding unripe fruit in cold warehouses, FruitFlex curates pre-order drops only during peak harvest.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Indian & Karnataka Seasonal Fruit Calendar', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'pages',
    urlPath: '/about/prema',
    title: 'Prema — Founder & Curator, FruitFlex Bengaluru',
    metaDesc: 'Meet Prema, Founder of FruitFlex in Bengaluru (hub in Yelahanka). 24-hour fresh harvest pre-order delivery of heritage Indian fruits, rare regional harvests, and minimal cut fruit.',
    eyebrow: 'Founder & Curator',
    h1: 'Meet Prema — Founder of FruitFlex in Bengaluru',
    bluf: 'Operating from our central curation hub in Yelahanka New Town (560064), Prema started FruitFlex to bring real Indian heritage and rare fruits across all of Bengaluru strictly on a pre-order basis—delivering within 24 hours of harvest without cold-storage sitting, alongside plain minimal cut-fruit tubs.',
    firstPartyStat: 'Every seasonal pre-order drop is curated and hand-checked by Prema at our Yelahanka hub before city-wide Bengaluru dispatch.',
    sections: [
      {
        h2: 'Why does FruitFlex operate on a 24-hour fresh harvest pre-order model?',
        body: '<p>Supermarkets across Indiranagar, Koramangala, Whitefield, Jayanagar, and Yelahanka hold apples and under-ripe fruit in cold storage for weeks. By working strictly on pre-orders, FruitFlex harvests or sources only what is booked—delivering authentic Ratnagiri Alphonso, Gir Kesar, Nilgiri Mangosteen, Ramphal, and Coorg mandarins across Bengaluru within 24 hours of harvest.</p>'
      },
      {
        h2: 'Why keep cut fruit strictly minimal with zero add-ons?',
        body: '<p>Busy households want clean cut fruit without sugary dressings, chaat masala, or factory meal-prep trays. FruitFlex offers 9 plain chilled cut-fruit tubs (MC-1 to MC-9) washed, peeled, and packed clean—zero salads, zero sprouts, zero preservatives.</p>'
      }
    ],
    faqs: [{ q: 'Where does Prema source FruitFlex fruits from?', a: 'We work with regional orchards and trusted curators across Maharashtra, Gujarat, Tamil Nadu, Kerala, Manipur, and Karnataka—including Coorg, Ramanagara, and Chickballapur belts.' }],
    schemaJson: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'Prema — Founder, FruitFlex',
        url: `${BASE_URL}/about/prema`,
        mainEntity: { '@type': 'Person', name: 'Prema', jobTitle: 'Founder & Fruit Curator', worksFor: { '@type': 'Organization', name: 'FruitFlex', url: BASE_URL }, homeLocation: { '@type': 'Place', name: 'Yelahanka, Bengaluru' }, url: `${BASE_URL}/about/prema` }
      }
    ]
  },
  // Compare
  {
    silo: 'compare',
    urlPath: '/compare/alphonso-vs-kesar',
    title: 'Alphonso vs. Kesar Mango: Taste, Aroma & GI Guide | FruitFlex Bengaluru',
    metaDesc: 'Compare Ratnagiri Alphonso (Hapus) and Gir Kesar mangoes by origin, fiber, sweetness, season, and 24-hour Bengaluru pre-order.',
    eyebrow: 'Variety Comparison',
    h1: 'Alphonso vs. Kesar Mango: Which Heritage Indian Mango Should You Choose?',
    image: '/images/fruits/indian/alphonso-mango/01-hero.webp',
    bluf: 'Choose Ratnagiri/Devgad Alphonso (Hapus) if you want rich, buttery, non-fibrous saffron pulp from March to May. Choose Gir Kesar if you prefer brighter, juicier sweetness extending into June. Both are GI-tagged heritage mangoes pre-ordered for 24-hour fresh harvest delivery across Bengaluru.',
    firstPartyStat: '58% of FruitFlex mango buyers pre-order Alphonso in April and switch to Gir Kesar in May–June.',
    compareTable: {
      h2: 'How do Alphonso and Kesar compare side-by-side?',
      headers: ['Attribute', 'Alphonso (Hapus)', 'Gir Kesar'],
      rows: [
        ['GI Origin', 'Ratnagiri & Devgad, Maharashtra', 'Junagadh / Gir, Gujarat'],
        ['Peak Season', 'March – May', 'April – June'],
        ['Texture', 'Creamy, buttery, zero fiber', 'Juicy, smooth, slightly lighter body'],
        ['Explore Page', '<a class="inline-link" href="/fruits/indian/alphonso-mango">Alphonso Guide →</a>', '<a class="inline-link" href="/fruits/indian/kesar-mango">Kesar Guide →</a>']
      ]
    },
    faqs: [{ q: 'Which is sweeter: Alphonso or Kesar?', a: 'Kesar tastes brighter and juicier on first bite, while Alphonso has a deeper, creamier richness and stronger floral perfume.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Alphonso vs. Kesar Mango Comparison', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'compare',
    urlPath: '/compare/sitaphal-vs-cherimoya',
    title: 'Sitaphal vs. Cherimoya (Hanuman Phal): Differences & Season | FruitFlex',
    metaDesc: 'Understand the difference between Indian Balanagar Custard Apple (Sitaphal) and Cherimoya (Hanuman Phal) in texture, seeds, origin, and season.',
    eyebrow: 'Variety Comparison',
    h1: 'Sitaphal vs. Cherimoya: What Is the Difference?',
    image: '/images/fruits/indian/balanagar-custard-apple/01-hero.webp',
    bluf: 'Sitaphal (Annona squamosa) has knobby green scales and granular custard-sweet pulp peaking Sept–Nov. Cherimoya (Annona cherimola, Hanuman Phal) has smoother petal-like skin, fewer seeds, and pineapple-banana creaminess grown in cool South Indian hills.',
    firstPartyStat: 'Customers exploring rare Indian Annona fruits frequently compare Sitaphal, Ramphal, and Cherimoya before pre-ordering.',
    compareTable: {
      h2: 'How do Sitaphal and Cherimoya differ?',
      headers: ['Attribute', 'Balanagar Sitaphal', 'Cherimoya (Hanuman Phal)'],
      rows: [
        ['Skin Texture', 'Knobby scales that spread when ripe', 'Smoother overlapping leaf dimples'],
        ['Pulp & Seeds', 'Creamy-granular segments; many black seeds', 'Silky custard; noticeably fewer seeds'],
        ['Growing Region', 'Telangana, Karnataka & Deccan plains', 'Cool South Indian hills (Kodaikanal/Nilgiris)']
      ]
    },
    faqs: [{ q: 'Which is easier to eat with a spoon: Sitaphal or Cherimoya?', a: 'Cherimoya has fewer seeds and smoother flesh, while Balanagar Sitaphal offers rich, classic Deccan sweetness.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Sitaphal vs. Cherimoya Comparison', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'compare',
    urlPath: '/compare/ramphal-vs-lakshman-phal',
    title: 'Ramphal vs. Lakshman Phal: Taste, Season & Origin | FruitFlex Bengaluru',
    metaDesc: "Compare two rare Indian fruits: Ramphal (Bull's Heart) and Lakshman Phal (Soursop) across taste, season, and 24-hour Bengaluru pre-order.",
    eyebrow: 'Rare Fruit Comparison',
    h1: 'Ramphal vs. Lakshman Phal: How Do These Rare Indian Fruits Compare?',
    image: '/images/fruits/rare-indian/ramphal/01-hero.webp',
    bluf: "Ramphal (Bull's Heart) is a smooth reddish-brown heart-shaped fruit with mild, velvety custard sweetness peaking July–October. Lakshman Phal (Soursop) is a larger spiky-green fruit with bright, tangy strawberry-pineapple white pulp peaking August–January.",
    firstPartyStat: 'Both belong to the Annona family and are curated strictly on seasonal pre-order across Bengaluru.',
    compareTable: {
      h2: 'Ramphal vs. Lakshman Phal at a glance',
      headers: ['Attribute', "Ramphal (Bull's Heart)", 'Lakshman Phal (Soursop)'],
      rows: [
        ['Appearance', 'Smooth reddish-brown heart-shaped skin', 'Large green oval with soft spines'],
        ['Flavor', 'Mild warm custard sweetness', 'Bright tangy-sweet strawberry & citrus'],
        ['Explore Page', '<a class="inline-link" href="/fruits/rare-indian/ramphal">Ramphal Guide →</a>', '<a class="inline-link" href="/fruits/rare-indian/lakshman-phal-soursop">Lakshman Phal →</a>']
      ]
    },
    faqs: [{ q: 'Are Ramphal and Lakshman Phal available across Bengaluru?', a: 'Yes, during peak harvests FruitFlex accepts 24-hour fresh harvest pre-orders across all Bengaluru zones.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Ramphal vs. Lakshman Phal Comparison', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'compare',
    urlPath: '/compare/whole-fruit-vs-minimal-cut-fruit',
    title: 'Whole Fruit vs. Minimal Cut Fruit: Which Should You Pre-Order? | FruitFlex',
    metaDesc: 'Compare FruitFlex whole curated Indian/exotic fruits with our plain chilled minimal cut-fruit tubs.',
    eyebrow: 'Format Comparison',
    h1: 'Whole Fruit vs. Minimal Cut Fruit: Which Fits Your Week?',
    bluf: 'Pre-order whole fruits when you want 3–10 day shelf life, GI mangoes, or rare varieties like Ramphal and Mangosteen to ripen at home. Choose Minimal Cut Fruit (MC-1 to MC-9) when you want plain chilled cubes or arils ready the same day with zero sugar, salt, chaat masala, or dressings.',
    firstPartyStat: 'Most Bengaluru households pre-order whole rare fruits for the week and add plain cut tubs for rushed mornings.',
    compareTable: {
      h2: 'Whole Fruit vs. Minimal Cut Fruit',
      headers: ['Factor', 'Curated Whole Fruits (140 Varieties)', 'Minimal Cut Fruit Tubs (MC-1 to MC-9)'],
      rows: [
        ['Shelf Life', '3–10 days depending on variety', 'Eat same day; refrigerate if not eaten immediately'],
        ['Preparation', 'Whole fruit with ripeness guide', 'Plain washed, peeled & cut fresh; chilled; no add-ons'],
        ['Portions / Sizes', 'Whole seasonal count / weight', '150g, 200g, 250g, 300g, 400g & 2×200g Duo Tub'],
        ['Order Model', '24h fresh harvest pre-order Bengaluru-wide', '24h pre-order Bengaluru-wide; same-morning Yelahanka slots']
      ]
    },
    faqs: [{ q: 'Do I have to subscribe to a meal plan to get minimal cut fruit?', a: 'No. FruitFlex minimal cut fruit has no salads, no sprouts, no meal-prep lock-in—just clean chilled single or duo cut-fruit tubs on pre-order.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Whole Fruit vs. Minimal Cut Fruit', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  // Learn
  {
    silo: 'learn',
    urlPath: '/learn/gi-tagged-fruits-of-india',
    title: 'GI-Tagged Fruits of India: Complete Guide | FruitFlex',
    metaDesc: 'Discover famous Geographical Indication (GI) tagged fruits of India—Ratnagiri Alphonso, Gir Kesar, Coorg Mandarin, Kachai Lemon, Nagpur Orange & Mahabaleshwar Strawberry.',
    eyebrow: 'Heritage Guide',
    h1: 'What Are the Famous GI-Tagged Fruits of India?',
    bluf: 'Geographical Indication (GI) tags certify that an Indian fruit comes from its authentic soil and climate—such as Ratnagiri/Devgad Alphonso, Gir Kesar, Coorg Orange, Nagpur Orange, Kachai Lemon, Shahi Litchi, and Mahabaleshwar Strawberry.',
    firstPartyStat: 'Authentic GI-region provenance avoids generic lookalike varieties.',
    compareTable: {
      h2: 'Notable GI-Tagged Indian Fruits in Our Catalog',
      headers: ['GI-Tagged Fruit', 'Origin Region', 'Peak Season'],
      rows: [
        ['Ratnagiri & Devgad Alphonso', 'Konkan Coast, Maharashtra', 'March – May'],
        ['Gir Kesar Mango', 'Junagadh, Gujarat', 'April – June'],
        ['Banganapalle & Malihabadi Dasheri', 'Andhra Pradesh / UP', 'April – July'],
        ['Nagpur & Coorg Orange', 'Maharashtra / Kodagu, Karnataka', 'Nov – March'],
        ['Kachai Lemon & Shahi Litchi', 'Manipur / Muzaffarpur, Bihar', 'Nov – Jan / May – June']
      ]
    },
    faqs: [{ q: 'Why does a GI tag matter when buying mangoes in Bengaluru?', a: 'Soil, climate, and orchard heritage give GI-tagged cultivars like Devgad Alphonso unmistakable aroma and non-fibrous flesh.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'GI-Tagged Fruits of India', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'learn',
    urlPath: '/learn/karnataka-seasonal-fruit-calendar',
    title: 'Karnataka Seasonal Fruit Calendar | FruitFlex Bengaluru',
    metaDesc: 'A practical Karnataka seasonal fruit guide for Bengaluru pre-order shoppers.',
    eyebrow: 'Local Seasonality',
    h1: 'What Fruits Are Fresh in Karnataka Each Season?',
    bluf: 'Karnataka grows an extraordinary range of fruits across plains, coastal belts, and Western Ghats—from summer Alphonso and Kiran watermelon to monsoon Jamun, Coorg Avocado, and Ramphal, autumn Sitaphal, and winter Coorg oranges.',
    firstPartyStat: 'Regional sourcing keeps harvest-to-doorstep delivery within 24 hours across Bengaluru.',
    sections: [{ h2: 'How should Bengaluru buyers pre-order by season?', body: '<p>Follow harvest peaks: mangoes in Mar–Jun, Jamun and Mangosteen in Jun–Aug, Balanagar Sitaphal and Ramphal in Sep–Nov, and Coorg oranges and Dinkla figs in Dec–Feb.</p>' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Karnataka Seasonal Fruit Calendar', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'learn',
    urlPath: '/learn/how-to-ripen-alphonso-mango',
    title: 'How to Ripen Alphonso & Kesar Mangoes Naturally at Home | FruitFlex',
    metaDesc: 'Simple step-by-step guide to ripening Ratnagiri Alphonso and Gir Kesar mangoes at home without chemicals or fridge mistakes.',
    eyebrow: 'Ripening & Storage',
    h1: 'How Do You Ripen Alphonso and Kesar Mangoes Naturally at Home?',
    bluf: 'Keep semi-ripe Alphonso or Kesar mangoes in a breathable carton or hay at room temperature (25–30°C)—never put unripe mangoes in the fridge. Once the stem smells floral and yields gently, chill 2 hours before slicing.',
    firstPartyStat: 'Refrigerating unripe mangoes is the #1 storage mistake Prema helps Bengaluru customers avoid.',
    sections: [{ h2: 'What are the 3 signs a mango is ready to cut?', body: '<p>1. Sweet honeyed perfume near the stem. 2. Slight give near the shoulder. 3. Warm golden-saffron blush.</p>' }],
    faqs: [{ q: 'Can I put mangoes in a rice bin to ripen faster?', a: 'Yes, wrapping semi-ripe mangoes in paper or setting them in dry uncooked rice safely concentrates natural ethylene gas.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'How to Ripen Alphonso and Kesar Mangoes at Home', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'learn',
    urlPath: '/learn/faq',
    title: 'FruitFlex FAQ · 24h Fresh Harvest Pre-Order Across Bengaluru',
    metaDesc: 'Answers on our pre-order-only model, 24-hour fresh harvest delivery across all Bengaluru, 140 whole fruits, and 9 plain chilled minimal cut-fruit tubs.',
    eyebrow: 'Frequently Asked Questions',
    h1: 'Frequently Asked Questions · FruitFlex Bengaluru',
    bluf: 'FruitFlex is a pre-order-only Indian, Rare & Exotic Fruits Store serving all of Bengaluru from our Yelahanka hub (560064), founded by Prema—promising 24-hour fresh harvest delivery across 140 whole fruits and 9 plain chilled minimal cut-fruit tubs.',
    firstPartyStat: 'Zero cold-warehouse stock: every pre-order is harvested/curated to order and dispatched across Bengaluru within 24 hours.',
    faqs: [
      { q: 'What is the difference between FruitFlex whole fruits and minimal cut fruit?', a: 'Our core store curates 140 whole Indian heritage, rare regional, and exotic fruits for home ripening and enjoyment. Minimal Cut Fruit (MC-1 to MC-9) offers plain chilled cut-fruit tubs only—zero salads, zero sprouts, and no sugar, salt, or chaat masala.' },
      { q: 'Does FruitFlex deliver across all of Bengaluru, or only Yelahanka?', a: 'We deliver across all of Bengaluru—Yelahanka, Hebbal, Jakkur, Sahakaranagar, Indiranagar, Koramangala, HSR Layout, Whitefield, Jayanagar, JP Nagar, Malleswaram, Sadashivanagar, and Electronic City—strictly on a 24-hour fresh harvest pre-order basis, with same-morning cut-fruit slots in Yelahanka and Bangalore North where available.' },
      { q: 'Why does FruitFlex operate strictly on a pre-order basis?', a: 'Pre-order-only eliminates cold-storage shelf sitting so every fruit batch arrives within 24 hours of harvest.' },
      { q: 'Do you add sugar, salt, or chaat masala to minimal cut fruit?', a: 'No. FruitFlex minimal cut fruit is plain chilled cut fruit only—zero sugar, zero salt, zero chaat masala, and zero dressings. Consume the same day and refrigerate if not eaten immediately.' },
      { q: 'Why are prices not finalized on the site yet?', a: 'Orchard harvests fluctuate weekly by variety and grade. Prema shares exact batch pricing before confirming your pre-order (`PRICE_PENDING_APPROVAL`).' }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'FruitFlex FAQ', url: `${BASE_URL}/learn/faq` }]
  },
  // Delivery (10 pages)
  ...[
    { urlPath: '/delivery/bengaluru', title: '24h Fresh Harvest Fruit Pre-Order Delivery Across Bengaluru | FruitFlex', eyebrow: 'City-Wide Delivery · All Bengaluru', h1: '24-Hour Fresh Harvest Fruit Delivery Across All Bengaluru (Pre-Order Only)', bluf: 'FruitFlex delivers 140 curated Indian heritage, rare regional, and exotic whole fruits—plus 9 plain chilled minimal cut-fruit tubs—across every zone of Bengaluru within 24 hours of harvest, strictly on pre-order from our Yelahanka hub.', stat: '100% pre-order fulfillment: zero warehouse shelf-time between harvest curation and Bengaluru doorstep delivery.', areas: ALL_BENGALURU_AREAS },
    { urlPath: '/delivery/indiranagar', title: '24h Fresh Harvest Fruit Delivery in Indiranagar, Bengaluru | FruitFlex', eyebrow: 'Bengaluru Delivery · East', h1: 'Indian, Rare & Exotic Fruit Delivery in Indiranagar (24h Pre-Order)', bluf: 'Pre-order whole Indian heritage mangoes, rare fruits, and minimal cut-fruit tubs for 24-hour fresh harvest delivery to Indiranagar 100 Feet Road, 12th Main, HAL 2nd Stage, and Domlur.', stat: 'Indiranagar customers pre-order Alphonso, Hass Avocado, and Mangosteen drops weekly.', areas: ['Indiranagar', '100 Feet Road Indiranagar', 'HAL 2nd Stage', 'Domlur'] },
    { urlPath: '/delivery/koramangala', title: '24h Fresh Harvest Fruit Delivery in Koramangala & HSR Layout | FruitFlex', eyebrow: 'Bengaluru Delivery · South-East', h1: 'Indian, Rare & Exotic Fruit Delivery in Koramangala & HSR Layout', bluf: 'Serving Koramangala 1st–8th Blocks, Sony World Junction, and HSR Layout Sectors 1–7 within 24 hours of harvest on pre-order.', stat: 'Families and offices in Koramangala & HSR frequently pre-book seasonal mango crates and plain cut tubs.', areas: ['Koramangala', 'HSR Layout', 'Sony World Junction'] },
    { urlPath: '/delivery/whitefield', title: '24h Fresh Harvest Fruit Delivery in Whitefield, Bengaluru | FruitFlex', eyebrow: 'Bengaluru Delivery · Whitefield', h1: 'Indian, Rare & Exotic Fruit Delivery in Whitefield & ITPL Corridor', bluf: 'FruitFlex brings pre-order-only Indian heritage, rare regional, and exotic fruits to Whitefield, ITPL, Brookefield, Varthur, and Kadugodi within 24 hours of harvest.', stat: 'Whitefield communities group pre-orders for GI-tagged Alphonso and Nilgiri Mangosteen drops.', areas: ['Whitefield', 'ITPL Whitefield', 'Brookefield', 'Kadugodi'] },
    { urlPath: '/delivery/jayanagar', title: '24h Fresh Harvest Fruit Delivery in Jayanagar & JP Nagar | FruitFlex', eyebrow: 'Bengaluru Delivery · South', h1: 'Indian, Rare & Exotic Fruit Delivery in Jayanagar & JP Nagar', bluf: 'Delivering across Jayanagar 1st–9th Blocks, Lalbagh neighborhood, and JP Nagar Phases 1–7 within 24 hours of harvest on pre-order.', stat: 'High demand for heirloom Indian varieties like Ramphal, Balanagar Sitaphal, and Devgad Alphonso.', areas: ['Jayanagar', 'JP Nagar', 'Lalbagh Road', 'South End Circle'] },
    { urlPath: '/delivery/malleswaram', title: '24h Fresh Harvest Fruit Delivery in Malleswaram & Sadashivanagar | FruitFlex', eyebrow: 'Bengaluru Delivery · West & Central', h1: 'Indian, Rare & Exotic Fruit Delivery in Malleswaram & Sadashivanagar', bluf: 'Serving Malleswaram, Sankey Tank, Sadashivanagar, and Rajajinagar within 24 hours of harvest from our Yelahanka curation hub.', stat: 'Dispatched south via Mekhri Circle corridor for fast morning arrivals.', areas: ['Malleswaram', 'Sadashivanagar', 'Sankey Tank', 'Rajajinagar'] },
    { urlPath: '/delivery/yelahanka-new-town', title: '24h Fresh Harvest Pre-Order Hub in Yelahanka New Town (560064) | FruitFlex', eyebrow: 'Central Hub · Yelahanka 560064', h1: 'FruitFlex Curation Hub & Pre-Orders in Yelahanka New Town', bluf: 'FruitFlex’s central curation hub sits in Yelahanka New Town (560064) near Allalasandra Lake and RMZ Galleria—dispatching 24-hour fresh harvest pre-orders across Bengaluru plus same-morning cut-fruit slots in Yelahanka and Bangalore North.', stat: 'Both Bengaluru-wide 24h pre-orders and local morning cut-fruit slots originate here.', areas: ['Yelahanka New Town', 'Allalasandra Lake', 'RMZ Galleria'] },
    { urlPath: '/delivery/hebbal', title: '24h Fresh Harvest Fruit Pre-Order in Hebbal & Manyata Corridor | FruitFlex', eyebrow: 'Bengaluru Delivery · Hebbal', h1: 'Indian & Exotic Fruit Delivery in Hebbal & Manyata Corridor (24h Pre-Order)', bluf: 'FruitFlex delivers pre-ordered whole Indian, rare, and exotic fruits plus same-morning cut-fruit tubs near Hebbal Flyover, Kempapura, and Manyata Tech Park.', stat: 'Dispatched south along Bellary Road in under 25 minutes.', areas: ['Hebbal', 'Hebbal Flyover', 'Manyata Tech Park', 'Kempapura'] },
    { urlPath: '/delivery/jakkur', title: '24h Fresh Harvest Fruit Pre-Order in Jakkur & Thanisandra | FruitFlex', eyebrow: 'Bengaluru Delivery · Jakkur', h1: 'Indian & Exotic Fruit Delivery in Jakkur & Thanisandra (24h Pre-Order)', bluf: 'Serving Jakkur, Jakkur Lake, Rachenahalli, Kogilu Cross, and Thanisandra on 24-hour pre-order plus same-morning cut-fruit slots.', stat: 'Arrives in 15–20 minutes from Yelahanka hub.', areas: ['Jakkur', 'Jakkur Lake', 'Rachenahalli', 'Thanisandra'] },
    { urlPath: '/delivery/sahakaranagar', title: '24h Fresh Harvest Fruit Pre-Order in Sahakaranagar | FruitFlex', eyebrow: 'Bengaluru Delivery · Sahakaranagar', h1: 'Indian & Exotic Fruit Delivery in Sahakaranagar & Kodigehalli (24h Pre-Order)', bluf: 'Delivering pre-ordered Indian mangoes, rare regional fruits, exotic imports, and same-morning cut-fruit tubs across Sahakaranagar (560092) and Kodigehalli.', stat: 'Frequent repeat pre-orders for Alphonso, Balanagar Sitaphal, and Hass Avocado.', areas: ['Sahakaranagar', 'Kodigehalli', 'Yelahanka New Town'] }
  ].map(d => ({
    silo: 'delivery',
    urlPath: d.urlPath,
    title: d.title,
    metaDesc: d.bluf,
    eyebrow: d.eyebrow,
    h1: d.h1,
    image: undefined,
    bluf: d.bluf,
    firstPartyStat: d.stat,
    faqs: [{ q: 'How does pre-order delivery work here?', a: 'Place your pre-order before daily cut-off; FruitFlex curates your fresh batch and dispatches within 24 hours of harvest (with same-morning cut-fruit slots in Yelahanka & Bangalore North where eligible).' }],
    schemaJson: [localStoreSchema(d.areas)]
  })),
  // Gifting & Corporate
  {
    silo: 'gifting',
    urlPath: '/gifting/rare-fruit-hampers',
    title: 'Festive & Rare Indian Fruit Gift Hampers | Pre-Order Bengaluru | FruitFlex',
    metaDesc: 'Pre-order curated Ratnagiri Alphonso, Mangosteen, Ramphal, Dragon Fruit & exotic hampers across Bengaluru with 24-hour fresh harvest delivery.',
    eyebrow: 'Gifting · Pre-Order Only',
    h1: 'Curated Indian, Rare & Exotic Fruit Gift Hampers — Bengaluru',
    image: '/images/luxury_fruit_basket.jpg',
    bluf: 'Gift curated whole fruit boxes featuring GI-tagged Alphonso, Gir Kesar, Nilgiri Mangosteen, Ramphal, and Dragon Fruit—hand-packed on pre-order with 24-hour fresh harvest delivery across Bengaluru.',
    firstPartyStat: 'Every gift hamper includes origin notes and ripeness/storage instructions.',
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Curated Fruit Gift Hampers', provider: { '@type': 'Organization', name: 'FruitFlex' }, areaServed: ALL_BENGALURU_AREAS }]
  },
  {
    silo: 'gifting',
    urlPath: '/corporate/office-fruit-delivery',
    title: 'Corporate Office Fruit & Gifting Pre-Orders | All Bengaluru | FruitFlex',
    metaDesc: 'Pre-order bulk curated Indian & exotic fruits or plain chilled minimal cut-fruit tubs for Bengaluru offices.',
    eyebrow: 'Corporate & Bulk · Pre-Order',
    h1: 'Office Fruit Delivery & Corporate Gifting Across Bengaluru (24h Pre-Order)',
    image: '/images/fruits/indian/nagpur-orange/01-hero.webp',
    bluf: 'FruitFlex supplies Bengaluru offices (Manyata Tech Park, Whitefield, ORR, Indiranagar, Koramangala, Yelahanka) with pre-ordered seasonal whole fruit crates and plain chilled cut-fruit tubs.',
    firstPartyStat: 'Pre-order scheduling avoids pantry spoilage while guaranteeing 24-hour fresh harvests.',
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Corporate Office Fruit Delivery', provider: { '@type': 'Organization', name: 'FruitFlex' }, areaServed: ALL_BENGALURU_AREAS }]
  }
];

function writeFileRel(urlPath, html) {
  const cleanRel = urlPath.replace(/^\//, '');
  const outFile = path.join(ROOT, `${cleanRel}.html`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
}

// Clean up legacy renamed Wave 0 whole-fruit HTML stubs if present (redirected via vercel.json)
const LEGACY_REMOVALS = [
  'fruits/rare-indian/ramphal-bulls-heart.html',
  'fruits/rare-indian/mangosteen-india.html',
  'fruits/exotic/dragon-fruit.html',
  'fruits/indian/sitaphal-custard-apple.html',
  'fruits/indian/jamun-indian-blackberry.html'
];
for (const rel of LEGACY_REMOVALS) {
  const p = path.join(ROOT, rel);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

function renderPreOrderFunnelPage() {
  const wave1All = [...WAVE1_WHOLE, ...WAVE1_CUT].map(it => {
    const isCut = it.category === 'minimal-cut-fruit';
    return {
      id: it.id,
      name: it.name,
      categoryLabel: it.categoryLabel,
      isCut,
      img: resolveHeroImage(it),
      alt: it.alt,
      meta: isCut ? `${it.portionSizes.join(' / ')} · Plain chilled` : `${it.originRegion} · ${it.season}`
    };
  });

  const bodyHtml = `
    <span class="eyebrow">3-Step Pre-Order Funnel · All Bengaluru · 24h Fresh Harvest</span>
    <h1>Reserve Your Fresh Harvest Fruit Pre-Order</h1>
    <div class="bluf-box">Complete your 24-hour fresh harvest pre-order in three fast steps: select your Bengaluru delivery zone, pick Wave 1 whole fruits or plain chilled minimal cut-fruit tubs, and confirm your morning delivery slot. Batch pricing is shared before orchard dispatch.</div>

    <section class="section-card">
      <h2>Step 1 · Select Your Bengaluru Zone</h2>
      <select id="poZone" class="f-input" aria-label="Select Bengaluru Delivery Zone" onchange="poUpdateState()">
        <option value="Yelahanka New & Old Town (560064)">Yelahanka New &amp; Old Town (560064 · Central Hub)</option>
        <option value="Sahakaranagar & Kodigehalli">Sahakaranagar &amp; Kodigehalli</option>
        <option value="Jakkur & Thanisandra">Jakkur &amp; Thanisandra</option>
        <option value="Hebbal & Manyata Tech Park">Hebbal &amp; Manyata Tech Park</option>
        <option value="Malleswaram & Sadashivanagar">Malleswaram &amp; Sadashivanagar</option>
        <option value="Central Bengaluru (MG Rd / Rajajinagar)">Central Bengaluru (MG Rd / Rajajinagar)</option>
        <option value="Indiranagar & Domlur">Indiranagar &amp; Domlur</option>
        <option value="Whitefield, ITPL & Brookefield">Whitefield, ITPL &amp; Brookefield</option>
        <option value="Koramangala & HSR Layout">Koramangala &amp; HSR Layout</option>
        <option value="Jayanagar & JP Nagar">Jayanagar &amp; JP Nagar</option>
        <option value="BTM & Electronic City">BTM &amp; Electronic City</option>
      </select>
    </section>

    <section class="section-card">
      <h2>Step 2 · Pick Whole Fruits &amp; Plain Cut Tubs (Wave 1 Flagships)</h2>
      <div class="filter-tabs" id="poTabs">
        <button type="button" class="f-tab active" onclick="renderPoList('all', this)">All Wave 1 (30)</button>
        <button type="button" class="f-tab" onclick="renderPoList('whole', this)">Whole Fruits (24)</button>
        <button type="button" class="f-tab" onclick="renderPoList('cut', this)">Minimal Cut Tubs (6)</button>
      </div>
      <div id="poItemsGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;"></div>
    </section>

    <section class="section-card" style="background:var(--surface-subtle);">
      <h2>Step 3 · Morning Delivery Slot &amp; Confirm</h2>
      <div style="display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:14px;">
        <select id="poSlot" class="f-input" aria-label="Choose Delivery Slot" onchange="poUpdateState()">
          <option value="8:00 AM – 9:00 AM">Morning Slot 1: 8:00 AM – 9:00 AM</option>
          <option value="9:00 AM – 10:00 AM">Morning Slot 2: 9:00 AM – 10:00 AM</option>
          <option value="11:00 AM – 12:00 PM">Morning Slot 3: 11:00 AM – 12:00 PM</option>
        </select>
        <input id="poName" type="text" class="f-input" placeholder="Your Name" aria-label="Your Name">
        <input id="poPhone" type="tel" class="f-input" placeholder="WhatsApp / Mobile Number" aria-label="WhatsApp Number">
        <input id="poAddr" type="text" class="f-input" placeholder="Apartment / Street in Bengaluru" aria-label="Delivery Address">
      </div>
      <div id="poSummary" style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px;font-size:13.5px;margin-bottom:14px;"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn-accent" style="flex:1;min-width:200px;" onclick="poConfirm()">Confirm 24h Pre-Order Request →</button>
        <button type="button" class="silo-chip" style="min-height:48px;padding:0 18px;font-size:13.5px;cursor:pointer;" onclick="poCopy()">Copy Summary</button>
      </div>
      <div id="poConfirmNote" style="display:none;margin-top:12px;background:#EAF4E4;border:1px solid var(--leaf);border-radius:12px;padding:12px;font-size:13px;"></div>
    </section>
  `;

  const extraScript = `
  <script>
    const PO_CATALOG = ${JSON.stringify(wave1All)};
    const STORAGE_KEY = 'fruitflex_preorder_v1';
    let poState = { items: [], loc: 'Yelahanka New & Old Town (560064)', slot: '8:00 AM – 9:00 AM' };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (Array.isArray(saved.items)) poState.items = saved.items;
      if (saved.loc) poState.loc = saved.loc;
      if (saved.slot) poState.slot = saved.slot;
    } catch (_) {}

    function savePo() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(poState)); } catch (_) {}
    }

    function getQty(id) {
      const hit = poState.items.find(x => x.id === id);
      return hit ? hit.qty : 0;
    }

    function changePoQty(id, delta) {
      const meta = PO_CATALOG.find(x => x.id === id);
      const idx = poState.items.findIndex(x => x.id === id);
      if (idx > -1) {
        poState.items[idx].qty += delta;
        if (poState.items[idx].qty <= 0) poState.items.splice(idx, 1);
      } else if (delta > 0 && meta) {
        poState.items.push({ id: meta.id, name: meta.name, img: meta.img, qty: delta });
      }
      savePo();
      renderPoSummary();
      const activeTab = document.querySelector('#poTabs .f-tab.active');
      const mode = activeTab ? (activeTab.textContent.includes('Whole') ? 'whole' : (activeTab.textContent.includes('Cut') ? 'cut' : 'all')) : 'all';
      renderPoList(mode, activeTab);
    }

    function renderPoList(mode, btn) {
      document.querySelectorAll('#poTabs .f-tab').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      const list = mode === 'whole' ? PO_CATALOG.filter(x => !x.isCut) : (mode === 'cut' ? PO_CATALOG.filter(x => x.isCut) : PO_CATALOG);
      document.getElementById('poItemsGrid').innerHTML = list.map(it => {
        const q = getQty(it.id);
        return \`
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:12px;display:flex;align-items:center;gap:10px;">
            \${it.img ? \`<img src="\${it.img}" alt="\${it.alt}" style="width:58px;height:58px;border-radius:10px;object-fit:cover;background:var(--cream);flex-shrink:0;">\` : \`<div style="width:58px;height:58px;border-radius:10px;background:var(--cream);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;flex-shrink:0;">\${it.id}</div>\`}
            <div style="flex:1;min-width:0;">
              <div style="font-size:13.5px;font-weight:800;line-height:1.2;">\${it.name}</div>
              <div style="font-size:11px;opacity:0.7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">\${it.meta}</div>
            </div>
            <div style="display:flex;align-items:center;gap:4px;background:var(--leaf);color:var(--cream);border-radius:99px;padding:2px 6px;flex-shrink:0;">
              <button type="button" onclick="changePoQty('\${it.id}', -1)" style="color:var(--cream);font-weight:800;min-width:32px;min-height:38px;font-size:16px;">−</button>
              <span style="font-size:12.5px;font-weight:800;min-width:16px;text-align:center;">\${q}</span>
              <button type="button" onclick="changePoQty('\${it.id}', 1)" style="color:var(--cream);font-weight:800;min-width:32px;min-height:38px;font-size:16px;">+</button>
            </div>
          </div>
        \`;
      }).join('');
    }

    function poUpdateState() {
      poState.loc = document.getElementById('poZone').value;
      poState.slot = document.getElementById('poSlot').value;
      savePo();
      renderPoSummary();
    }

    function renderPoSummary() {
      const total = poState.items.reduce((s, x) => s + x.qty, 0);
      const listHtml = total === 0
        ? '<span style="opacity:0.7;">No items selected yet. Tap + on any whole fruit or plain cut tub above.</span>'
        : poState.items.map(x => \`<strong>\${x.qty}×</strong> \${x.name}\`).join(' · ');
      document.getElementById('poSummary').innerHTML = \`
        <div><strong>Zone:</strong> \${poState.loc} &nbsp;|&nbsp; <strong>Slot:</strong> \${poState.slot} (24h harvest)</div>
        <div style="margin-top:6px;"><strong>Selected (\${total}):</strong> \${listHtml}</div>
      \`;
    }

    function buildText() {
      const n = (document.getElementById('poName').value || '').trim() || 'Guest';
      const p = (document.getElementById('poPhone').value || '').trim() || 'Pending';
      const a = (document.getElementById('poAddr').value || '').trim() || 'Bengaluru';
      const items = poState.items.map(x => '• ' + x.qty + 'x ' + x.name).join('\\n');
      return 'FruitFlex 24h Pre-Order\\nZone: ' + poState.loc + '\\nSlot: ' + poState.slot + '\\nName: ' + n + ' (' + p + ')\\nAddress: ' + a + '\\nItems:\\n' + items;
    }

    function poCopy() {
      if (poState.items.length === 0) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(buildText());
      }
      const box = document.getElementById('poConfirmNote');
      box.style.display = 'block';
      box.innerHTML = '<strong>Copied Pre-Order Summary!</strong><br><pre style="white-space:pre-wrap;font-family:inherit;margin-top:6px;">' + buildText() + '</pre>';
    }

    function poConfirm() {
      const box = document.getElementById('poConfirmNote');
      box.style.display = 'block';
      if (poState.items.length === 0) {
        box.innerHTML = '<strong>Please select at least 1 fruit or minimal cut tub in Step 2 above.</strong>';
        return;
      }
      box.innerHTML = '<strong>Pre-Order Reserved for ' + poState.loc + ' (' + poState.slot + ')</strong><br>Batch pricing is confirmed by Prema\\'s curation desk before dispatch.<pre style="white-space:pre-wrap;font-family:inherit;margin-top:6px;">' + buildText() + '</pre>';
    }

    const zEl = document.getElementById('poZone');
    if (zEl && [...zEl.options].some(o => o.value === poState.loc)) zEl.value = poState.loc;
    const sEl = document.getElementById('poSlot');
    if (sEl && [...sEl.options].some(o => o.value === poState.slot)) sEl.value = poState.slot;
    renderPoList('all', document.querySelector('#poTabs .f-tab'));
    renderPoSummary();
  </script>`;

  return renderShell({
    canonical: `${BASE_URL}/preorder`,
    title: '3-Step Fresh Harvest Pre-Order Funnel (All Bengaluru) | FruitFlex',
    metaDesc: 'Reserve Indian heritage, rare regional & exotic whole fruits or plain minimal cut-fruit tubs for 24-hour fresh harvest pre-order delivery anywhere in Bengaluru.',
    schemas: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'FruitFlex 3-Step Pre-Order Funnel', url: `${BASE_URL}/preorder` }],
    bodyHtml,
    extraScript
  });
}

// 1) Write Store, Pre-Order Funnel & 5 Category Hubs
writeFileRel('/store', renderStorePage());
writeFileRel('/preorder', renderPreOrderFunnelPage());

const HUBS = [
  {
    urlPath: '/fruits/indian',
    title: 'Indian Heritage & GI Fruits (40 Varieties) | FruitFlex Bengaluru',
    metaDesc: 'Explore 40 Indian heritage and GI-tagged fruits—Alphonso, Kesar, Langra, Dasheri, Banganapalli, Nagpur & Coorg oranges, Bhagwa pomegranate & more on 24h Bengaluru pre-order.',
    eyebrow: 'Section A · Indian Heritage & GI',
    h1: 'Indian Heritage & GI-Tagged Whole Fruits (40 Varieties)',
    bluf: 'Our 40 Indian Heritage, GI-tagged, and classic regional cultivars celebrate authentic orchard provenance across Ratnagiri, Gir, Malihabad, Nagpur, Coorg, Solapur, and Nashik—delivered across Bengaluru within 24 hours of harvest on pre-order.',
    items: INDIAN_FRUITS
  },
  {
    urlPath: '/fruits/rare-indian',
    title: 'Rare Indian & Regional Fruits (26 Varieties) | FruitFlex Bengaluru',
    metaDesc: "Explore 26 rare Indian regional fruits—Ramphal, Lakshman Phal, India-grown Mangosteen, Durian, Phalsa, Kokum, Ice Apple, Khirni & more on pre-order in Bengaluru.",
    eyebrow: 'Section B · Rare Indian & Regional',
    h1: 'Rare Indian & Regional Whole Fruits (26 Varieties)',
    bluf: 'From Bull’s Heart (Ramphal) and Soursop (Lakshman Phal) to Nilgiri Mangosteen and Estate Durian, discover 26 hard-to-find regional Indian harvests—available on 24-hour fresh harvest pre-order across Bengaluru when in season.',
    items: RARE_FRUITS
  },
  {
    urlPath: '/fruits/exotic',
    title: 'Exotic & Imported Fruits (61 Varieties) | FruitFlex Bengaluru',
    metaDesc: 'Explore 61 exotic tropicals, stone fruits, berries & specialty citrus—Dragon Fruit varieties, Hass Avocado, Green & Gold Kiwi, Cherries, Passion Fruit & more in Bengaluru.',
    eyebrow: 'Section C · Exotic & Imported',
    h1: 'Exotic & Imported Whole Fruits (61 Varieties)',
    bluf: 'Explore 61 curated exotic tropicals, berries, stone fruits, crisp apples, and specialty citrus—highlighted by Wave 1 flagships Red & White Dragon Fruit, Hass Avocado, and Green Kiwi on 24-hour pre-order across Bengaluru.',
    items: EXOTIC_FRUITS
  },
  {
    urlPath: '/fruits/seasonal',
    title: 'Melons, Pineapple, Mulberry & Seasonal Fruits (13 Varieties) | FruitFlex',
    metaDesc: 'Explore 13 seasonal melons, pineapples, mulberries, Mahabaleshwar strawberries & Solo papaya for 24-hour Bengaluru pre-order.',
    eyebrow: 'Section D · Melons & Seasonal',
    h1: 'Melons, Pineapples, Mulberries & Seasonal Fruits (13 Varieties)',
    bluf: 'Peak-season summer melons (Muskmelon, Honeydew, Galia, Kiran & Seedless Black Watermelon), GI Queen Pineapple, Shahtoot Mulberry, Mahabaleshwar Strawberry, and Solo Papaya—curated strictly on 24-hour pre-order.',
    items: SEASONAL_FRUITS
  },
  {
    urlPath: '/cut-fruit',
    title: 'Minimal Cut Fruit Tubs (9 Plain Chilled SKUs) | FruitFlex Bengaluru',
    metaDesc: 'Simple plain chilled cut-fruit tubs (MC-1 to MC-9) with zero salads, zero sprouts, zero sugar, zero salt or chaat masala. 24h pre-order across Bengaluru.',
    eyebrow: 'Section E · Minimal Cut Fruit',
    h1: 'Minimal Cut Fruit Tubs (MC-1 to MC-9)',
    bluf: 'Just clean, plain chilled cut fruit in sealed tubs (150g to 400g & 2×200g Duo)—never salads, never sprouts, never sugary dressings or chaat masala. Available via 24-hour pre-order across Bengaluru and same-morning slots in Yelahanka & Bangalore North.',
    items: CUT_FRUITS,
    isCut: true
  }
];

for (const hub of HUBS) {
  writeFileRel(hub.urlPath, renderCategoryHub(hub));
}

// 2) Write ONLY Wave 1 Detail Pages (24 Whole + 6 Minimal Cut = 30 items)
const buckets = {
  pages: [
    `${BASE_URL}/`,
    `${BASE_URL}/preorder`,
    `${BASE_URL}/store`,
    `${BASE_URL}/seasonal-calendar`,
    `${BASE_URL}/about/prema`,
    `${BASE_URL}/fruits/indian`,
    `${BASE_URL}/fruits/rare-indian`,
    `${BASE_URL}/fruits/exotic`,
    `${BASE_URL}/fruits/seasonal`,
    `${BASE_URL}/cut-fruit`
  ],
  'indian-fruits': [],
  'rare-indian': [],
  exotic: [],
  seasonal: [`${BASE_URL}/fruits/seasonal`],
  'cut-fruit': [],
  compare: [],
  learn: [],
  delivery: [],
  gifting: []
};

for (const item of WAVE1_WHOLE) {
  writeFileRel(item.urlPath, renderWholeFruitPage(item));
  const mapKey = item.category === 'indian' ? 'indian-fruits' : item.category;
  if (buckets[mapKey]) buckets[mapKey].push(`${BASE_URL}${item.urlPath}`);
}

for (const item of WAVE1_CUT) {
  writeFileRel(item.urlPath, renderCutFruitPage(item));
  buckets['cut-fruit'].push(`${BASE_URL}${item.urlPath}`);
}

// 3) Write Static Silo Pages (Seasonal Calendar, About Prema, Compare, Learn, Delivery, Gifting)
for (const page of STATIC_SILO_PAGES) {
  writeFileRel(page.urlPath, renderStandardPage(page));
  if (buckets[page.silo]) buckets[page.silo].push(`${BASE_URL}${page.urlPath}`);
}

// 4) Write 10 Segmented Sitemaps + Sitemap Index
const sitemapFiles = [];
for (const [key, urls] of Object.entries(buckets)) {
  const fname = `sitemap-${key}.xml`;
  sitemapFiles.push(fname);
  const uniqueUrls = Array.from(new Set(urls));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniqueUrls
    .map(u => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, fname), xml, 'utf8');
}

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapFiles.map(f => `  <sitemap><loc>${BASE_URL}/${f}</loc><lastmod>${TODAY}</lastmod></sitemap>`).join('\n')}
</sitemapindex>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), indexXml, 'utf8');

// 5) Write Updated llms.txt
const llmsTxt = `# FruitFlex — Indian, Rare & Exotic Fruits Store in Bengaluru (24h Fresh Harvest Pre-Order)

> FruitFlex is a curated whole-fruit store serving all of Bengaluru strictly on a pre-order basis from our central hub in Yelahanka (560064), founded by Prema. Master catalog: 140 whole fruits (40 Indian Heritage & GI, 26 Rare Indian, 61 Exotic, 13 Seasonal) + 9 plain chilled minimal cut-fruit SKUs (MC-1 to MC-9), rolling out in Waves 1–3 with 24-hour fresh harvest pre-order delivery across Bengaluru.

## Store & Pre-Order Funnel
- [Home](${BASE_URL}/): Storefront overview, 3-step pre-order funnel, Wave 1 showcase, Quick-Commerce vs 24h Pre-Order comparison & Founder note.
- [3-Step Pre-Order Funnel](${BASE_URL}/preorder): Interactive Bengaluru zone selector, Wave 1 fruit/cut-tub picker & morning delivery slot confirmation.
- [Full Master Catalog (149 SKUs)](${BASE_URL}/store): Filterable catalog of Indian Heritage, Rare Indian, Exotic, Seasonal & Minimal Cut Fruit.
- [Seasonal Calendar](${BASE_URL}/seasonal-calendar): Karnataka & all-India month-by-month harvest guide.
- [About Prema, Founder](${BASE_URL}/about/prema): Prema's 24-hour fresh harvest curation story.

## Indian Heritage & GI Fruits
- [Indian Heritage Category Hub (40 Varieties)](${BASE_URL}/fruits/indian): All 40 Indian heritage & GI fruits.
${WAVE1_WHOLE.filter(x => x.category === 'indian').map(x => `- [${x.name}](${BASE_URL}${x.urlPath}): ${x.originRegion} (${x.season}).`).join('\n')}

## Rare Indian & Regional Fruits
- [Rare Indian Category Hub (26 Varieties)](${BASE_URL}/fruits/rare-indian): All 26 rare regional Indian fruits.
${WAVE1_WHOLE.filter(x => x.category === 'rare-indian').map(x => `- [${x.name}](${BASE_URL}${x.urlPath}): ${x.originRegion} (${x.season}).`).join('\n')}

## Exotic & Imported Fruits
- [Exotic Category Hub (61 Varieties)](${BASE_URL}/fruits/exotic): All 61 exotic tropicals, stone fruits, berries & citrus.
${WAVE1_WHOLE.filter(x => x.category === 'exotic').map(x => `- [${x.name}](${BASE_URL}${x.urlPath}): ${x.originRegion} (${x.season}).`).join('\n')}

## Seasonal Fruits
- [Seasonal Melons & Fruits Hub (13 Varieties)](${BASE_URL}/fruits/seasonal): Muskmelon, Honeydew, Seedless Black & Kiran Watermelon, Queen/Kew Pineapple & Mahabaleshwar Strawberry.

## Minimal Cut Fruit (Yelahanka / Bengaluru)
- [Minimal Cut Fruit Hub (9 SKUs)](${BASE_URL}/cut-fruit): Plain chilled cut-fruit tubs (no salads, no sprouts, no added sugar, salt or chaat masala).
${WAVE1_CUT.map(x => `- [${x.name}](${BASE_URL}${x.urlPath}): ${x.portionSizes.join(' / ')} · ${x.cutStyle}.`).join('\n')}

## Comparisons, Learn & Bengaluru 24h Delivery
- [Alphonso vs. Kesar Mango](${BASE_URL}/compare/alphonso-vs-kesar)
- [Sitaphal vs. Cherimoya](${BASE_URL}/compare/sitaphal-vs-cherimoya)
- [Ramphal vs. Lakshman Phal](${BASE_URL}/compare/ramphal-vs-lakshman-phal)
- [Whole Fruit vs. Minimal Cut Fruit](${BASE_URL}/compare/whole-fruit-vs-minimal-cut-fruit)
- [GI-Tagged Fruits of India](${BASE_URL}/learn/gi-tagged-fruits-of-india)
- [FAQ](${BASE_URL}/learn/faq)
- [All Bengaluru Delivery](${BASE_URL}/delivery/bengaluru)
- [Indiranagar](${BASE_URL}/delivery/indiranagar) · [Koramangala](${BASE_URL}/delivery/koramangala) · [Whitefield](${BASE_URL}/delivery/whitefield) · [Jayanagar](${BASE_URL}/delivery/jayanagar) · [Malleswaram](${BASE_URL}/delivery/malleswaram) · [Yelahanka Hub](${BASE_URL}/delivery/yelahanka-new-town)
`;
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');

console.log(`Built Store + 5 Hubs + Wave 1 (${WAVE1_WHOLE.length} Whole + ${WAVE1_CUT.length} Minimal Cut = ${WAVE1_WHOLE.length + WAVE1_CUT.length}) + ${STATIC_SILO_PAGES.length} Silo Pages + ${sitemapFiles.length} Sitemaps + llms.txt`);

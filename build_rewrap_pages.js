const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.fruitflex.in';
const ROOT = __dirname;
const TODAY = '2026-12-25';

const PREMA_AUTHOR = {
  '@type': 'Person',
  name: 'Prema',
  url: `${BASE_URL}/about/prema`
};

function renderPage({
  urlPath,
  title,
  metaDesc,
  eyebrow,
  h1,
  bluf,
  firstPartyStat,
  image,
  attrsTable = null,
  sections = [],
  compareTable = null,
  faqs = [],
  schemaJson = []
}) {
  const canonical = `${BASE_URL}${urlPath}`;
  const schemas = [...schemaJson];

  if (faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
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
  <title>${title}</title>
  <meta name="description" content="${metaDesc}">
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
    .nav-links { display: none; gap: 20px; font-size: 13px; font-weight: 700; opacity: 0.85; }
    @media (min-width: 860px) { .nav-links { display: flex; } }
    .cta-pill {
      background: var(--leaf); color: var(--cream);
      padding: 9px 18px; border-radius: var(--r-pill);
      font-size: 12.5px; font-weight: 800; white-space: nowrap;
    }
    .container { max-width: 920px; margin: 0 auto; padding: clamp(28px, 5vw, 52px) 18px 72px; }
    .eyebrow {
      display: inline-block; background: var(--guava); color: var(--leaf);
      font-size: 10.5px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase;
      padding: 4px 12px; border-radius: var(--r-pill); margin-bottom: 12px;
    }
    h1 { font-size: clamp(28px, 5vw, 44px); font-weight: 800; line-height: 1.1; letter-spacing: -1px; margin-bottom: 18px; }
    .hero-img {
      width: 100%; max-height: 360px; object-fit: cover; border-radius: 20px;
      margin-bottom: 22px; border: 1px solid var(--border);
    }
    .bluf-box {
      background: var(--surface); border-left: 4px solid var(--papaya);
      border-radius: 16px; padding: 18px 22px; margin-bottom: 20px;
      box-shadow: 0 4px 16px rgba(22,74,54,0.06); font-size: 15.5px;
    }
    .stat-strip {
      background: var(--leaf); color: var(--cream);
      border-radius: 16px; padding: 14px 18px; margin-bottom: 26px;
      font-size: 13.5px; font-weight: 700; display: flex; align-items: center; gap: 10px;
    }
    .stat-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--guava); flex-shrink: 0; }
    .section-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--r-card); padding: 24px; margin-bottom: 20px;
    }
    h2 { font-size: clamp(19px, 3vw, 25px); font-weight: 800; line-height: 1.25; margin-bottom: 12px; }
    h3 { font-size: 16.5px; font-weight: 800; margin-bottom: 6px; }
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
      display: inline-flex; align-items: center; justify-content: center;
      background: var(--papaya); color: var(--leaf); padding: 13px 22px;
      border-radius: var(--r-pill); font-weight: 800; font-size: 14px; white-space: nowrap;
    }
    .silo-links { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
    .silo-chip {
      background: var(--surface); border: 1px solid var(--border);
      padding: 7px 14px; border-radius: var(--r-pill); font-size: 12px; font-weight: 700;
    }
    footer { background: var(--leaf-dark); color: var(--cream); padding: 34px 18px; font-size: 12.5px; }
    .footer-inner { max-width: 1120px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px; }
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
        <a href="/store">Whole Fruits</a>
        <a href="/seasonal-calendar">Seasonal Calendar</a>
        <a href="/cut-fruit/minimal-cut-seasonal-mix">Minimal Cut Fruit</a>
        <a href="/delivery/bengaluru">Bengaluru Delivery</a>
        <a href="/about/prema">Founder</a>
      </div>
      <a href="/store" class="cta-pill">Pre-Order Fruits →</a>
    </div>
  </nav>

  <main class="container">
    <span class="eyebrow">${eyebrow}</span>
    <h1>${h1}</h1>

    ${image ? `<img src="${image}" alt="${h1}" class="hero-img">` : ''}

    <div class="bluf-box">${bluf}</div>

    ${firstPartyStat ? `<div class="stat-strip"><span class="stat-dot"></span><span>${firstPartyStat}</span></div>` : ''}

    ${attrsTable ? `
      <section class="section-card">
        <h2>Fruit Profile &amp; Handling</h2>
        <div class="table-wrap">
          <table>
            <tbody>
              ${attrsTable.map(([k, v]) => `<tr><th style="width:36%;background:var(--surface-subtle);color:var(--leaf);">${k}</th><td>${v}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>
    ` : ''}

    ${sections.map(s => `
      <section class="section-card">
        <h2>${s.h2}</h2>
        ${s.body}
      </section>
    `).join('')}

    ${compareTable ? `
      <section class="section-card">
        <h2>${compareTable.h2}</h2>
        <div class="table-wrap">
          <table>
            <thead><tr>${compareTable.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
            <tbody>${compareTable.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
      </section>
    ` : ''}

    ${faqs.length > 0 ? `
      <section class="section-card">
        <h2>Frequently Asked Questions</h2>
        ${faqs.map(f => `
          <div class="faq-item">
            <h3>${f.q}</h3>
            <p>${f.a}</p>
          </div>
        `).join('')}
      </section>
    ` : ''}

    <div class="cta-banner">
      <div>
        <div style="font-size:18px;font-weight:800;margin-bottom:4px;">Indian, Rare &amp; Exotic Fruits · Whole Bengaluru</div>
        <div style="font-size:13px;opacity:0.85;">24-hour fresh harvest delivery strictly on a pre-order basis + a minimal cut-fruit option.</div>
      </div>
      <a href="/store" class="btn-accent">Pre-Order Whole Fruits →</a>
    </div>

    <div class="silo-links">
      <a class="silo-chip" href="/delivery/bengaluru">All Bengaluru Delivery</a>
      <a class="silo-chip" href="/fruits/indian/alphonso-mango">Alphonso Mango</a>
      <a class="silo-chip" href="/fruits/rare-indian/ramphal-bulls-heart">Ramphal</a>
      <a class="silo-chip" href="/fruits/rare-indian/lakshman-phal-soursop">Lakshman Phal</a>
      <a class="silo-chip" href="/fruits/exotic/dragon-fruit">Dragon Fruit</a>
      <a class="silo-chip" href="/compare/alphonso-vs-kesar">Alphonso vs Kesar</a>
      <a class="silo-chip" href="/seasonal-calendar">Seasonal Calendar</a>
      <a class="silo-chip" href="/cut-fruit/minimal-cut-seasonal-mix">Minimal Cut Fruit</a>
      <a class="silo-chip" href="/about/prema">About Prema</a>
    </div>
  </main>

  <footer>
    <div class="footer-inner">
      <div><strong>FruitFlex</strong> · Indian, Rare &amp; Exotic Fruits Store · Pre-Order Across All Bengaluru (Dispatch Hub: Yelahanka 560064)</div>
      <div>Curated by <a href="/about/prema" style="text-decoration:underline;">Prema</a> · <a href="/learn/faq" style="text-decoration:underline;">FAQ</a></div>
    </div>
  </footer>
</body>
</html>`;
}

function fruitProductSchema({ name, category, countryOfOrigin, description, image, originRegion, season, giTag, ripeness, storage }) {
  const props = [
    { '@type': 'PropertyValue', name: 'Origin Region', value: originRegion },
    { '@type': 'PropertyValue', name: 'Season', value: season },
    { '@type': 'PropertyValue', name: 'Ripeness Indicator', value: ripeness },
    { '@type': 'PropertyValue', name: 'Storage', value: storage }
  ];
  if (giTag) {
    props.push({ '@type': 'PropertyValue', name: 'GI Tag', value: giTag });
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    category,
    countryOfOrigin: countryOfOrigin || 'India',
    description,
    image: image ? `${BASE_URL}${image}` : `${BASE_URL}/images/exotic_fruits_luxury.jpg`,
    brand: { '@type': 'Brand', name: 'FruitFlex' },
    additionalProperty: props,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'INR',
      price: 'PRICE_PENDING_APPROVAL'
    }
  };
}

function buildFruitPage(cfg) {
  return {
    silo: cfg.silo,
    urlPath: cfg.urlPath,
    title: `${cfg.name} · Origin, Season, Ripeness & 24h Pre-Order | FruitFlex Bengaluru`,
    metaDesc: `${cfg.name} (${cfg.category}) at FruitFlex Bengaluru. Origin: ${cfg.originRegion}. Season: ${cfg.season}. 24-hour fresh harvest delivery on pre-order across Bengaluru.`,
    eyebrow: cfg.category,
    h1: cfg.name,
    image: cfg.image,
    bluf: cfg.bluf,
    firstPartyStat: cfg.stat,
    attrsTable: [
      ['Origin Region', cfg.originRegion],
      ['Peak Season', cfg.season],
      ['GI / Heritage Status', cfg.giTag || 'Regional / Seasonal Selection'],
      ['Ripeness Indicator', cfg.ripeness],
      ['Storage Guide', cfg.storage],
      ['Taste & Texture', cfg.taste],
      ['Nutrition Notes', cfg.nutrition],
      ['Bengaluru Pre-Order Delivery', cfg.availability]
    ],
    sections: [
      {
        h2: `What does ${cfg.shortName} taste like and how do you eat it?`,
        body: `<p>${cfg.howToEat}</p>`
      }
    ],
    faqs: [
      { q: `When is ${cfg.shortName} in season in India?`, a: `${cfg.shortName} peaks during ${cfg.season}, sourced from ${cfg.originRegion} when natural sweetness and aroma are highest.` },
      { q: `How do I know if ${cfg.shortName} is ripe?`, a: `${cfg.ripeness} Avoid cutting too early if firm; let it rest at room temperature until aromatic.` },
      { q: `How should I store ${cfg.shortName}?`, a: `${cfg.storage}` },
      { q: `What does ${cfg.shortName} taste like?`, a: `${cfg.taste}` },
      { q: `Is ${cfg.shortName} available across Bengaluru on pre-order?`, a: `Yes. During ${cfg.season}, FruitFlex harvests and curates batches strictly on a pre-order basis, delivering across all of Bengaluru within 24 hours of harvest from our Yelahanka hub.` }
    ],
    schemaJson: [fruitProductSchema(cfg)]
  };
}

const ALL_BENGALURU_AREAS = [
  'Bengaluru', 'Yelahanka', 'Hebbal', 'Jakkur', 'Sahakaranagar',
  'Indiranagar', 'Koramangala', 'HSR Layout', 'Whitefield',
  'Jayanagar', 'JP Nagar', 'Malleswaram', 'Sadashivanagar', 'Electronic City'
];

function localStoreSchema(areas) {
  const mergedAreas = Array.from(new Set([...(areas || []), ...ALL_BENGALURU_AREAS]));
  return {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'FruitFlex — Indian, Rare & Exotic Fruits Store Bengaluru',
    description: 'Pre-order-only Indian heritage, rare regional, and exotic fruits store serving all of Bengaluru with 24-hour fresh harvest delivery from our Yelahanka hub, plus a minimal cut-fruit option.',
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

const PAGES = [
  // ═══ SILO A: CORE PAGES (sitemap-pages.xml) ═══
  {
    silo: 'pages',
    urlPath: '/store',
    title: 'Whole Fruit Store · 24h Fresh Harvest Pre-Order Across Bengaluru | FruitFlex',
    metaDesc: 'Pre-order curated whole Indian heritage mangoes, GI-tagged regional fruits, rare Indian fruits like Ramphal & Lakshman Phal, and exotic picks across all Bengaluru with 24-hour fresh harvest delivery.',
    eyebrow: 'Whole Fruit Store · Pre-Order Only',
    h1: 'Curated Indian, Rare & Exotic Whole Fruits — Across All Bengaluru',
    image: '/images/exotic_fruits_luxury.jpg',
    bluf: 'FruitFlex operates strictly on a pre-order basis across all of Bengaluru—promising 24-hour fresh harvest delivery from orchard curation to your doorstep. Browse Indian heritage fruits (Alphonso, Kesar, Sitaphal, Jamun), rare regional varieties (Ramphal, Lakshman Phal, Indian Mangosteen), and exotic picks, plus minimal cut-fruit tubs.',
    firstPartyStat: 'Zero cold-warehouse stock: every pre-ordered batch is inspected at our Yelahanka hub (560064) and dispatched within 24 hours of harvest across Bengaluru.',
    compareTable: {
      h2: 'Which whole fruit categories does FruitFlex curate on pre-order?',
      headers: ['Category', 'Featured Varieties', 'Harvest & Delivery', 'Explore'],
      rows: [
        ['Indian Heritage & GI', 'Alphonso, Kesar, Sitaphal, Jamun, Bhagwa Pomegranate', 'Pre-order · 24h fresh harvest across Bengaluru', '<a class="inline-link" href="/fruits/indian/alphonso-mango">Alphonso</a> · <a class="inline-link" href="/fruits/indian/sitaphal-custard-apple">Sitaphal</a>'],
        ['Rare Indian Regional', 'Ramphal, Lakshman Phal, Mangosteen, Ice Apple', 'Pre-order · Limited orchard drops', '<a class="inline-link" href="/fruits/rare-indian/ramphal-bulls-heart">Ramphal</a> · <a class="inline-link" href="/fruits/rare-indian/lakshman-phal-soursop">Lakshman Phal</a>'],
        ['Exotic Imports & India-Grown', 'Dragon Fruit, Hass Avocado, Kiwi, Passion Fruit', 'Pre-order · Weekly fresh harvests', '<a class="inline-link" href="/fruits/exotic/dragon-fruit">Dragon Fruit</a> · <a class="inline-link" href="/fruits/exotic/hass-avocado">Avocado</a>'],
        ['Minimal Cut Fruit (Side)', 'Papaya, Pineapple, Seasonal Mix tubs', 'Pre-order · Fresh-cut morning slots across Bengaluru', '<a class="inline-link" href="/cut-fruit/minimal-cut-seasonal-mix">Minimal Cut Tubs</a>']
      ]
    },
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'FruitFlex Whole Fruit Store Bengaluru', url: `${BASE_URL}/store` }]
  },
  {
    silo: 'pages',
    urlPath: '/seasonal-calendar',
    title: 'Indian & Karnataka Seasonal Fruit Calendar | FruitFlex Bengaluru',
    metaDesc: 'Month-by-month guide to when Alphonso, Kesar, Jamun, Sitaphal, Ramphal, Mangosteen, and Lakshman Phal peak in Karnataka and India.',
    eyebrow: 'Seasonal Guide',
    h1: 'When are Indian, Rare & Exotic Fruits in Peak Season?',
    bluf: 'Eating regional Indian fruits at their true harvest window means deeper aroma and natural sweetness without artificial ripening. Use our Karnataka and all-India seasonal calendar to track Alphonso, Kesar, Jamun, Ramphal, Sitaphal, and Indian Mangosteen availability in Yelahanka, Bengaluru.',
    firstPartyStat: '78% of first-time rare fruit buyers in Yelahanka ask when Ramphal, Jamun, and Alphonso actually peak.',
    compareTable: {
      h2: 'What is in season across the year in India & Karnataka?',
      headers: ['Season Window', 'Indian Heritage & GI', 'Rare Indian Regional', 'Exotic Picks'],
      rows: [
        ['March – May (Summer)', 'Alphonso (Hapus), Kesar, Banganapalli, Watermelon', 'Ice Apple (Nungu), Karonda, Phalsa', 'Imported Kiwi, Dragon Fruit'],
        ['June – August (Monsoon)', 'Jamun (Navalur), Pomegranate, Guava', 'Mangosteen (Nilgiris/Kerala), Ramphal (early)', 'Hass Avocado (Kodaikanal/Coorg), Passion Fruit'],
        ['September – November', 'Sitaphal (Custard Apple), Pune Anjeer, Guava', 'Ramphal (Bull’s Heart), Lakshman Phal', 'Dragon Fruit (India-grown), Persimmon'],
        ['December – February (Winter)', 'Coorg/Nagpur Orange, Nashik Grapes, Ber', 'Lakshman Phal, Amla, Khirni', 'Strawberries, Blueberries, Hass Avocado']
      ]
    },
    faqs: [
      { q: 'Why are rare Indian fruits like Ramphal and Jamun not available year-round?', a: 'True regional Indian varieties are harvest-bound and short-lived. Rather than storing unripe fruit in cold warehouses for months, FruitFlex sources them only during their natural seasonal window.' }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Indian & Karnataka Seasonal Fruit Calendar', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'pages',
    urlPath: '/about/prema',
    title: 'Prema — Founder & Curator, FruitFlex Bengaluru',
    metaDesc: 'Meet Prema, Founder of FruitFlex in Bengaluru (hub in Yelahanka). 24-hour fresh harvest pre-order delivery of heritage Indian fruits, rare regional harvests, and minimal cut fruit.',
    eyebrow: 'Founder & Curator',
    h1: 'Meet Prema — Founder of FruitFlex in Bengaluru',
    bluf: 'Operating from our central curation hub in Yelahanka New Town (560064), Prema started FruitFlex to bring real Indian heritage and rare fruits across all of Bengaluru strictly on a pre-order basis—delivering within 24 hours of harvest without cold-storage sitting, alongside a minimal cut-fruit tub option.',
    firstPartyStat: 'Every seasonal pre-order drop is curated and hand-checked by Prema at our Yelahanka hub before city-wide Bengaluru dispatch.',
    sections: [
      {
        h2: 'Why does FruitFlex operate on a 24-hour fresh harvest pre-order model?',
        body: '<p>Most neighborhood supermarkets across Indiranagar, Koramangala, Whitefield, Jayanagar, and Yelahanka hold apples and under-ripe fruit in cold warehouses for weeks. By working strictly on pre-orders, FruitFlex harvests or sources only what is booked—bringing authentic Ratnagiri Alphonso, Gir Kesar, Nilgiri Mangosteen, Ramphal, and Coorg mandarins to your door across Bengaluru within 24 hours of harvest.</p>'
      },
      {
        h2: 'Why keep cut fruit as a minimal side offering?',
        body: '<p>Chopping fruit on busy weekday mornings is still a chore. Instead of building a complicated meal-prep factory, FruitFlex offers 1–2 simple, ozone-washed morning cut-fruit tubs for pre-order customers across Bengaluru who want zero prep alongside their whole fruit orders.</p>'
      }
    ],
    faqs: [
      { q: 'Where does Prema source FruitFlex fruits from?', a: 'We work with regional orchards and trusted wholesale curators across Maharashtra, Gujarat, Tamil Nadu, Kerala, and Karnataka—including Coorg, Ramanagara, and Chickballapur belts.' }
    ],
    schemaJson: [
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'Prema — Founder, FruitFlex',
        url: `${BASE_URL}/about/prema`,
        mainEntity: {
          '@type': 'Person',
          name: 'Prema',
          jobTitle: 'Founder & Fruit Curator',
          worksFor: { '@type': 'Organization', name: 'FruitFlex', url: BASE_URL },
          homeLocation: { '@type': 'Place', name: 'Yelahanka, Bengaluru' },
          url: `${BASE_URL}/about/prema`
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Prema',
        jobTitle: 'Founder',
        worksFor: { '@type': 'Organization', name: 'FruitFlex' },
        url: `${BASE_URL}/about/prema`
      }
    ]
  },

  // ═══ SILO B: INDIAN HERITAGE & GI FRUITS (5 Flagship Pages) ═══
  buildFruitPage({
    silo: 'indian-fruits',
    urlPath: '/fruits/indian/alphonso-mango',
    name: 'Alphonso Mango (Hapus)',
    shortName: 'Alphonso Mango',
    category: 'Indian Heritage & GI Fruit',
    image: '/images/alphonso.jpg',
    originRegion: 'Ratnagiri & Devgad, Konkan Coast (Maharashtra)',
    season: 'March – May',
    giTag: 'GI-Tagged Ratnagiri & Devgad Alphonso',
    ripeness: 'Rich saffron-gold skin, sweet floral aroma near the stem, gentle give under light thumb press.',
    storage: 'Ripen in breathable hay/carton at room temperature; once ripe, refrigerate up to 3–4 days.',
    taste: 'Non-fibrous, buttery saffron pulp with intense honeyed aroma and balanced tart-sweet depth.',
    nutrition: 'Rich in Vitamin A (beta-carotene), Vitamin C, and natural digestive enzymes.',
    availability: 'Pre-order only across all Bengaluru (Yelahanka, Indiranagar, Koramangala, Whitefield, Jayanagar) · 24h fresh harvest delivery.',
    bluf: 'Ratnagiri and Devgad Alphonso (Hapus) is India’s flagship GI-tagged mango, prized for its non-fibrous buttery saffron flesh and floral aroma. Peaking from March to May, FruitFlex curates naturally ripened batches strictly on pre-order across Bengaluru with 24-hour fresh harvest delivery and clear ripeness guidance.',
    stat: 'Alphonso and Kesar account for over 65% of FruitFlex’s summer mango inquiries across Yelahanka and Sahakaranagar.',
    howToEat: 'Slice cheeks parallel to the flat seed and score into cubes, or scoop chilled halves with a spoon—best enjoyed at cool room temperature for peak fragrance.'
  }),
  buildFruitPage({
    silo: 'indian-fruits',
    urlPath: '/fruits/indian/kesar-mango',
    name: 'Gir Kesar Mango',
    shortName: 'Kesar Mango',
    category: 'Indian Heritage & GI Fruit',
    image: '/images/alphonso.jpg',
    originRegion: 'Junagadh & Gir Foothills, Gujarat',
    season: 'April – June',
    giTag: 'GI-Tagged Gir Kesar',
    ripeness: 'Golden-yellow blush over olive-green skin with a pronounced sweet, spicy-honey aroma.',
    storage: 'Keep in ventilated box at room temperature until fragrant; chill 2 hours before slicing.',
    taste: 'Bright saffron-orange pulp, juicier than Alphonso with vibrant sweetness and gentle citrus notes.',
    nutrition: 'High in Vitamin C, potassium, and antioxidant carotenoids.',
    availability: 'Pre-order only across all Bengaluru · 24-hour fresh harvest delivery from Yelahanka hub.',
    bluf: 'Gir Kesar is a GI-tagged heritage mango from Junagadh, Gujarat, recognized by its deep saffron pulp and bright, juicy sweetness. Arriving from April to June, Kesar pairs intense flavor with slightly higher juiciness than Alphonso—curated on pre-order for 24-hour fresh harvest delivery across Bengaluru.',
    stat: 'Many Bangalore North families order Kesar alongside Alphonso to extend fresh mango season into June.',
    howToEat: 'Chill slightly, slice into wedges, or blend into pure pulp (aamras) with zero added sugar.'
  }),
  buildFruitPage({
    silo: 'indian-fruits',
    urlPath: '/fruits/indian/sitaphal-custard-apple',
    name: 'Sitaphal (Indian Custard Apple)',
    shortName: 'Sitaphal',
    category: 'Indian Heritage Fruit',
    image: '/images/categories/cat-standard.jpg',
    originRegion: 'Karnataka & Deccan Plateau Belts',
    season: 'September – November',
    giTag: 'Regional Karnataka / Deccan Harvest',
    ripeness: 'Scales spread slightly apart revealing creamy-white seams; yields softly to gentle palm pressure.',
    storage: 'Never refrigerate unripe Sitaphal (it turns hard and black). Ripen at room temp; eat within 1–2 days once soft.',
    taste: 'Creamy, granular custard-sweet flesh with hints of vanilla and tropical pear.',
    nutrition: 'Rich in Vitamin B6, Vitamin C, magnesium, and dietary fiber.',
    availability: 'Peak autumn pre-order across all Bengaluru · 24-hour fresh harvest delivery.',
    bluf: 'Sitaphal (Indian Custard Apple) is a beloved autumn fruit across Karnataka, known for its creamy, custard-like segments surrounding glossy black seeds. Peaking from September to November, FruitFlex pre-orders plump, naturally cracking-ripe Sitaphal delivered within 24 hours of harvest across Bengaluru.',
    stat: 'Not knowing how to pick ripe Sitaphal without squishing it is one of the top 3 questions Prema hears from customers.',
    howToEat: 'Break open gently with both hands when soft, scoop the creamy segments with a spoon, and discard the smooth black seeds.'
  }),
  buildFruitPage({
    silo: 'indian-fruits',
    urlPath: '/fruits/indian/jamun-indian-blackberry',
    name: 'Jamun (Indian Blackberry)',
    shortName: 'Jamun',
    category: 'Indian Heritage Fruit',
    image: '/images/items/exo-grapes.jpg',
    originRegion: 'Karnataka & Maharashtra Monsoon Groves',
    season: 'June – August',
    giTag: 'Regional Monsoon Specialty (Rajamun / Navalur)',
    ripeness: 'Deep glossy purple-black skin, plump and firm without wrinkling.',
    storage: 'Highly perishable; refrigerate unwashed in a breathable box and rinse just before eating within 2 days.',
    taste: 'Unique sweet-tart astringency that leaves a pleasant dry finish and purple tongue.',
    nutrition: 'Low glycemic index; rich in anthocyanins, iron, and Vitamin C.',
    availability: 'Monsoon pre-order drops across all Bengaluru · 24-hour fresh harvest delivery.',
    bluf: 'Jamun (Indian Blackberry) is a fleeting monsoon delicacy prized across India for its deep purple anthocyanins, low glycemic profile, and sweet-tart flavor. Because Jamun bruises easily and lasts only 2 days, FruitFlex curates hand-packed pre-order batches delivered across Bengaluru within 24 hours of harvest.',
    stat: 'Monsoon Jamun batches in Yelahanka typically sell out the same morning due to their short 6-week harvest window.',
    howToEat: 'Rinse gently in cold water, pat dry, and enjoy whole with a pinch of rock salt (kala namak) if desired.'
  }),
  buildFruitPage({
    silo: 'indian-fruits',
    urlPath: '/fruits/indian/bhagwa-pomegranate',
    name: 'Bhagwa Pomegranate',
    shortName: 'Bhagwa Pomegranate',
    category: 'Indian Heritage Fruit',
    image: '/images/items/exo-pomegranate.jpg',
    originRegion: 'Solapur & Nashik, Maharashtra / North Karnataka',
    season: 'Available most of year; peak Aug–Feb',
    giTag: 'Solapur Bhagwa Variety',
    ripeness: 'Heavy for its size with taut, deep saffron-red glossy rind and flattened sides.',
    storage: 'Whole fruits keep 2 weeks in a cool dry spot or 4 weeks chilled; arils keep 3–4 days refrigerated.',
    taste: 'Soft-seeded, deeply sweet ruby arils with crisp juice and minimal bitterness.',
    nutrition: 'High in punicalagin antioxidants, Vitamin K, and potassium.',
    availability: 'Pre-order whole or in minimal cut-fruit seasonal tubs across Bengaluru · 24h harvest dispatch.',
    bluf: 'Bhagwa Pomegranate is India’s premier soft-seeded pomegranate variety, prized for its bright ruby arils and sweet, low-acid juice. Available across most months with peak sweetness from August to February, FruitFlex delivers pre-ordered whole Bhagwa pomegranates across all of Bengaluru within 24 hours of harvest.',
    stat: 'Deseeding pomegranate is one of the most cited morning prep chores among Yelahanka households.',
    howToEat: 'Score the rind into quarters, open underwater in a bowl to separate ruby arils cleanly, or eat straight by the spoonful.'
  }),

  // ═══ SILO C: RARE INDIAN FRUITS (3 Flagship Pages) ═══
  buildFruitPage({
    silo: 'rare-indian',
    urlPath: '/fruits/rare-indian/ramphal-bulls-heart',
    name: "Ramphal (Bull's Heart Fruit)",
    shortName: 'Ramphal',
    category: 'Rare Indian Fruit',
    image: '/images/luxury_fruit_basket.jpg',
    originRegion: 'Western Ghats, Karnataka & Maharashtra Homesteads',
    season: 'July – October (Late Monsoon)',
    giTag: 'Rare Heirloom Annona Variety',
    ripeness: 'Smooth, heart-shaped skin shifts from dull green to reddish-brown/orange blush and yields softly to light pressure.',
    storage: 'Ripen at room temperature away from direct sun; once soft, refrigerate and consume within 2–3 days.',
    taste: 'Velvety, mildly grainy custard sweetness—less sugary than Sitaphal with subtle berry-spiced notes.',
    nutrition: 'Rich in Vitamin C, dietary fiber, iron, and natural antioxidants.',
    availability: 'Limited seasonal pre-order drops across Bengaluru · 24h fresh harvest delivery.',
    bluf: "Ramphal (Bull's Heart, Annona reticulata) is a rare heirloom Indian fruit from Western Ghats and Karnataka homesteads with smooth reddish-brown skin and sweet custard-like flesh. Rarely stocked by supermarkets, FruitFlex curates peak-season Ramphal strictly on pre-order with 24-hour fresh harvest delivery across Bengaluru.",
    stat: 'Ramphal is one of the top rare Indian queries in Bengaluru because local mandis rarely stock ripe, undamaged fruit.',
    howToEat: 'Wait until the entire heart-shaped fruit feels softly yielding, slice in half, and scoop the creamy pale-pink/ivory pulp away from the black seeds.'
  }),
  buildFruitPage({
    silo: 'rare-indian',
    urlPath: '/fruits/rare-indian/lakshman-phal-soursop',
    name: 'Lakshman Phal (Soursop)',
    shortName: 'Lakshman Phal',
    category: 'Rare Indian Fruit',
    image: '/images/exotic_fruits_luxury.jpg',
    originRegion: 'Coastal Karnataka, Kerala & Konkan Groves',
    season: 'August – January',
    giTag: 'Rare Tropical Indian Annona',
    ripeness: 'Spiky green skin lightens to yellowish-green and gives gently when pressed near the stem.',
    storage: 'Ripen whole at room temp; refrigerate cut flesh in a glass container for up to 2–3 days.',
    taste: 'Juicy, fibrous snow-white pulp tasting like a bright blend of strawberry, pineapple, and citrus cream.',
    nutrition: 'Source of Vitamin C, potassium, magnesium, and natural plant fiber.',
    availability: 'Pre-order only across Bengaluru · dispatched within 24 hours of orchard harvest.',
    bluf: 'Lakshman Phal (Soursop / Graviola) is a rare spiky-green Indian tropical fruit grown in Coastal Karnataka and Kerala, celebrated for its tangy-sweet strawberry-pineapple aroma. Hard to source reliably in cities, FruitFlex delivers pre-ordered Lakshman Phal batches across Bengaluru within 24 hours of harvest.',
    stat: 'Lakshman Phal completes the rare Indian Annona trio alongside Sitaphal and Ramphal.',
    howToEat: 'Cut lengthwise when soft, pull apart the fragrant white fibrous segments, remove the dark seeds, and eat chilled or blend into fresh juice.'
  }),
  buildFruitPage({
    silo: 'rare-indian',
    urlPath: '/fruits/rare-indian/mangosteen-india',
    name: 'Indian Mangosteen (Nilgiris & Kerala)',
    shortName: 'Mangosteen',
    category: 'Rare Indian Fruit',
    image: '/images/luxury_fruit_basket.jpg',
    originRegion: 'Nilgiris (Tamil Nadu), Wayanad & Courtallam',
    season: 'June – September',
    giTag: 'South Indian Hill-Grown Mangosteen',
    ripeness: 'Deep burgundy-purple rind that gives slightly when squeezed gently; bright green calyx leaves on top.',
    storage: 'Store in a cool spot or refrigerator crisper for 4–5 days; avoid dry heat which hardens the rind.',
    taste: 'Silky snow-white segments with delicate floral sweetness and crisp citrus acidity—called the Queen of Fruits.',
    nutrition: 'Rich in xanthones, Vitamin C, and folate.',
    availability: 'Peak monsoon hill-harvest pre-order across all Bengaluru · 24h fresh harvest delivery.',
    bluf: 'While most people think Mangosteen only comes from Thailand, South India’s Nilgiris and Kerala hills harvest exceptional fresh Mangosteen from June to September. FruitFlex sources these short-window hill batches on pre-order and delivers across Bengaluru within 24 hours of harvest.',
    stat: 'Hill-grown Indian Mangosteen reaches Bengaluru days fresher than sea-freighted imports.',
    howToEat: 'Press gently around the middle of the purple rind until it cracks, lift the top half, and enjoy the glossy white cloves inside.'
  }),

  // ═══ SILO D: EXOTIC FRUITS (2 Flagship Pages) ═══
  buildFruitPage({
    silo: 'exotic',
    urlPath: '/fruits/exotic/dragon-fruit',
    name: 'Dragon Fruit (Red, White & Yellow)',
    shortName: 'Dragon Fruit',
    category: 'Exotic Fruit',
    image: '/images/items/exo-dragon.jpg',
    originRegion: 'Karnataka & Gujarat Farms / Imported Yellow',
    season: 'June – November (India-grown); Year-round select batches',
    giTag: 'India-Grown & Exotic Varieties',
    ripeness: 'Bright magenta or yellow skin with slightly wilted tips; yields slightly without mushy spots.',
    storage: 'Store whole at cool room temp 2–3 days or refrigerate up to 5 days; refrigerate cut cubes 2 days.',
    taste: 'White is mild and crisp; Red is juicier and berry-sweet; Yellow is the sweetest with honey notes.',
    nutrition: 'Prebiotic oligosaccharides, magnesium, and Vitamin C (~60 kcal per 100g).',
    availability: 'Pre-order whole fruit & morning cut-fruit tubs across Bengaluru · 24h fresh harvest.',
    bluf: 'Dragon Fruit (Pitahaya) is available across Red, White, and Yellow varieties—with Karnataka and Gujarat orchards now producing crisp, freshly harvested fruit alongside exotic yellow imports. FruitFlex delivers pre-ordered batches across all Bengaluru within 24 hours of harvest.',
    stat: 'Yellow and Red-flesh dragon fruits are the top repeat exotic requests in Yelahanka New Town.',
    howToEat: 'Slice lengthwise in half and scoop with a spoon, or peel back the leathery skin and cube chilled.'
  }),
  buildFruitPage({
    silo: 'exotic',
    urlPath: '/fruits/exotic/hass-avocado',
    name: 'Hass Avocado (Coorg & Imported)',
    shortName: 'Hass Avocado',
    category: 'Exotic Fruit',
    image: '/images/exotic_fruits_luxury.jpg',
    originRegion: 'Kodaikanal / Coorg Hills & Select Imports',
    season: 'July – October (Indian Hill); Year-round',
    giTag: 'Pebbled Creamy Hass Variety',
    ripeness: 'Pebbled skin darkens from green to deep purplish-black and yields gently near the stem.',
    storage: 'Ripen on counter (place with a banana to speed up 24h); refrigerate once ripe for 3–4 days.',
    taste: 'Rich, nutty, buttery creaminess with zero bitterness when properly ripened.',
    nutrition: 'Heart-healthy monounsaturated fats, potassium, folate, and 7g fiber per half.',
    availability: 'Pre-order ripe-ready or ripen-at-home Hass avocados across all Bengaluru · 24h delivery.',
    bluf: 'Nothing is more frustrating than buying an unripe supermarket avocado that stays rock-hard or turns brown inside. FruitFlex curates creamy Hass avocados—including South Indian hill-grown and select imported harvests—strictly on pre-order with 24-hour fresh harvest delivery across Bengaluru.',
    stat: 'We label Hass avocados by ripeness stage (Eat Today vs. Ripen in 2 Days) so none go to waste.',
    howToEat: 'Halve lengthwise around the pit, twist open, scoop onto sourdough toast with lemon and sea salt, or slice into salads.'
  }),

  // ═══ SILO E: COMPARISONS (4 Flagship Pages) ═══
  {
    silo: 'compare',
    urlPath: '/compare/alphonso-vs-kesar',
    title: 'Alphonso vs. Kesar Mango: Taste, Aroma, GI Tag & Price Guide | FruitFlex',
    metaDesc: 'Compare Ratnagiri Alphonso (Hapus) and Gir Kesar mangoes by origin, fiber, sweetness, season, and best culinary uses in Bengaluru.',
    eyebrow: 'Variety Comparison',
    h1: 'Alphonso vs. Kesar Mango: Which Heritage Indian Mango Should You Choose?',
    image: '/images/alphonso.jpg',
    bluf: 'Choose Ratnagiri/Devgad Alphonso (Hapus) if you want rich, buttery, non-fibrous saffron pulp and intense floral aroma from March to May. Choose Gir Kesar if you prefer brighter, juicier sweetness with vibrant citrus notes extending into June. Both are GI-tagged heritage mangoes curated in Yelahanka.',
    firstPartyStat: '58% of FruitFlex Yelahanka mango buyers order Alphonso in April and switch to Gir Kesar in May–June.',
    compareTable: {
      h2: 'How do Alphonso and Kesar compare side-by-side?',
      headers: ['Attribute', 'Alphonso (Hapus)', 'Gir Kesar'],
      rows: [
        ['GI Origin', 'Ratnagiri & Devgad, Maharashtra', 'Junagadh / Gir, Gujarat'],
        ['Peak Season', 'March – May', 'April – June'],
        ['Texture', 'Creamy, buttery, zero fiber', 'Juicy, smooth, slightly lighter body'],
        ['Flavor Profile', 'Deep honeyed richness & floral aroma', 'Bright saffron sweetness with gentle tang'],
        ['Best For', 'Eating fresh in slices or chilled halves', 'Fresh slices, smoothies & traditional aamras']
      ]
    },
    faqs: [
      { q: 'Which is sweeter: Alphonso or Kesar?', a: 'Kesar often tastes brighter and juicier on first bite, while Alphonso has a deeper, creamier richness and stronger perfume.' },
      { q: 'How do I tell naturally ripened Alphonso from carbide-ripened mangoes?', a: 'Naturally ripened Alphonso develops uneven golden-green mottling and intense stem aroma, whereas chemical-ripened fruit looks uniformly bright yellow with little scent.' }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Alphonso vs. Kesar Mango Comparison', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'compare',
    urlPath: '/compare/sitaphal-vs-cherimoya',
    title: 'Sitaphal vs. Cherimoya (Hanuman Phal): Differences & Season | FruitFlex',
    metaDesc: 'Understand the difference between Indian Sitaphal (Custard Apple) and Cherimoya (Hanuman Phal) in texture, seeds, origin, and season.',
    eyebrow: 'Variety Comparison',
    h1: 'Sitaphal vs. Cherimoya: What Is the Difference?',
    bluf: 'Sitaphal (Annona squamosa) has bumpy, easily separated green scales and granular custard-sweet pulp peaking Sept–Nov across Karnataka. Cherimoya (Annona cherimola, often called Hanuman Phal) has smoother, overlapping petal-like skin, fewer seeds, and tangier pineapple-banana creaminess grown in cool hill belts.',
    firstPartyStat: 'Customers exploring rare Indian Annona varieties frequently compare Sitaphal, Ramphal, and Cherimoya before ordering.',
    compareTable: {
      h2: 'How do Sitaphal and Cherimoya differ?',
      headers: ['Attribute', 'Sitaphal (Custard Apple)', 'Cherimoya (Hanuman Phal)'],
      rows: [
        ['Skin Texture', 'Knobby, bumpy scales that separate when ripe', 'Smoother overlapping leaf-like dimples'],
        ['Pulp & Seeds', 'Creamy-granular segments; many black seeds', 'Silky-smooth custard; noticeably fewer seeds'],
        ['Flavor', 'Pure sweet vanilla custard', 'Creamy banana-pineapple with mild tang'],
        ['Growing Region', 'Karnataka, Maharashtra & Deccan plains', 'Cool South Indian hills (Nilgiris/Coorg)']
      ]
    },
    faqs: [{ q: 'Which is easier to eat with a spoon: Sitaphal or Cherimoya?', a: 'Cherimoya has fewer seeds and smoother flesh, making it easier to spoon-eat, while Sitaphal offers nostalgic Indian sweetness.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Sitaphal vs. Cherimoya Comparison', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'compare',
    urlPath: '/compare/ramphal-vs-lakshman-phal',
    title: 'Ramphal vs. Lakshman Phal: Taste, Season & Origin | FruitFlex',
    metaDesc: 'Compare two rare Indian fruits: Ramphal (Bull’s Heart) and Lakshman Phal (Soursop) across taste, season, and availability in Bengaluru.',
    eyebrow: 'Rare Fruit Comparison',
    h1: 'Ramphal vs. Lakshman Phal: How Do These Rare Indian Fruits Compare?',
    bluf: 'Ramphal (Bull’s Heart) is a smooth, reddish-brown heart-shaped fruit with mild, velvety custard sweetness peaking July–October. Lakshman Phal (Soursop) is a larger spiky-green tropical fruit with juicy, tangy strawberry-pineapple white pulp peaking August–January. FruitFlex curates both seasonally in Yelahanka.',
    firstPartyStat: 'Both fruits belong to the Annona family and are among the hardest regional varieties to find ripe in North Bengaluru.',
    compareTable: {
      h2: 'Ramphal vs. Lakshman Phal at a glance',
      headers: ['Attribute', "Ramphal (Bull's Heart)", 'Lakshman Phal (Soursop)'],
      rows: [
        ['Appearance', 'Smooth reddish-brown heart-shaped skin', 'Large green oval with soft spines'],
        ['Flavor', 'Mild, warm custard sweetness', 'Bright, tangy-sweet strawberry & citrus'],
        ['Texture', 'Soft, slightly grainy cream', 'Juicy, fibrous snow-white segments'],
        ['Peak Season', 'July – October', 'August – January']
      ]
    },
    faqs: [{ q: 'Are Ramphal and Lakshman Phal available in Yelahanka?', a: 'Yes, during their respective harvest windows, FruitFlex announces small-batch drops for Yelahanka and Bangalore North.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Ramphal vs. Lakshman Phal Comparison', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'compare',
    urlPath: '/compare/whole-fruit-vs-minimal-cut-fruit',
    title: 'Whole Fruit vs. Minimal Cut Fruit: Which Should You Pre-Order? | FruitFlex Bengaluru',
    metaDesc: 'Compare FruitFlex pre-order whole curated Indian/exotic fruits with our minimal fresh-cut fruit tubs delivered within 24 hours of harvest across Bengaluru.',
    eyebrow: 'Format Comparison',
    h1: 'Whole Fruit vs. Minimal Cut Fruit: Which Fits Your Week?',
    bluf: 'Pre-order whole fruits when you want peak shelf life (3–10 days), heritage mangoes, or rare varieties like Ramphal and Mangosteen to ripen at home. Choose our Minimal Cut Fruit tubs only on busy mornings when washing and chopping feels like a chore—delivered fresh across Bengaluru within 24 hours of harvest.',
    firstPartyStat: 'Most Bengaluru households pre-order whole rare fruits for the week and add 1–2 minimal cut tubs for busy weekday mornings.',
    compareTable: {
      h2: 'Chore vs. Convenience: Whole Fruit vs. Minimal Cut Fruit',
      headers: ['Factor', 'Curated Whole Fruits (Core)', 'Minimal Cut Fruit Tub (Side)'],
      rows: [
        ['Shelf Life', '3–10 days depending on variety', 'Eat same day (cut fresh that morning)'],
        ['Best Varieties', 'Alphonso, Kesar, Ramphal, Sitaphal, Avocado', 'Papaya, Pineapple, Seasonal Mix'],
        ['Prep Required', 'Ripen & slice at home', 'Zero prep — triple ozone-washed & ready'],
        ['Order Model', 'Pre-order only · 24h fresh harvest across Bengaluru', 'Pre-order only · Morning slots across Bengaluru']
      ]
    },
    faqs: [{ q: 'Do I have to subscribe to a full meal plan to get minimal cut fruit?', a: 'No. Minimal cut fruit is a simple, pared-back pre-order tub option—no complicated meal-prep plans required.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Whole Fruit vs. Minimal Cut Fruit', author: PREMA_AUTHOR, dateModified: TODAY }]
  },

  // ═══ SILO F: LEARN / AEO GUIDES (4 Flagship Pages) ═══
  {
    silo: 'learn',
    urlPath: '/learn/gi-tagged-fruits-of-india',
    title: 'GI-Tagged Fruits of India: Complete Guide | FruitFlex',
    metaDesc: 'Discover famous Geographical Indication (GI) tagged fruits of India—Ratnagiri Alphonso, Gir Kesar, Coorg Mandarin, and Mahabaleshwar Strawberry.',
    eyebrow: 'Heritage Guide',
    h1: 'What Are the Famous GI-Tagged Fruits of India?',
    bluf: 'Geographical Indication (GI) tags certify that an Indian fruit comes from its authentic soil and climate—such as Ratnagiri/Devgad Alphonso, Gir Kesar, Coorg Mandarin, and Mahabaleshwar Strawberry. FruitFlex prioritizes true GI-region sourcing over generic lookalikes for Yelahanka and Bengaluru buyers.',
    firstPartyStat: 'Authentic GI-region provenance ensures genuine aroma and avoids bland lookalike varieties.',
    compareTable: {
      h2: 'Notable GI-Tagged Indian Fruits & Where They Grow',
      headers: ['GI-Tagged Fruit', 'Origin State / Region', 'Typical Peak Season'],
      rows: [
        ['Ratnagiri & Devgad Alphonso', 'Konkan Coast, Maharashtra', 'March – May'],
        ['Gir Kesar Mango', 'Junagadh, Gujarat', 'April – June'],
        ['Coorg Mandarin', 'Kodagu, Karnataka', 'November – February'],
        ['Mahabaleshwar Strawberry', 'Satara, Maharashtra', 'December – March'],
        ['Kachai Lemon', 'Ukhrul, Manipur', 'November – January']
      ]
    },
    faqs: [{ q: 'Why does a GI tag matter when buying mangoes in Bengaluru?', a: 'Soil, coastal breeze, and orchard heritage give GI-tagged mangoes like Devgad Alphonso distinct aroma and non-fibrous texture that generic mangoes lack.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'GI-Tagged Fruits of India', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'learn',
    urlPath: '/learn/karnataka-seasonal-fruit-calendar',
    title: 'Karnataka Seasonal Fruit Calendar · What Grows Fresh Each Month | FruitFlex',
    metaDesc: 'A practical Karnataka seasonal fruit guide for Yelahanka and Bengaluru shoppers—mangoes, jamun, sitaphal, ramphal, and coorg oranges.',
    eyebrow: 'Local Seasonality',
    h1: 'What Fruits Are Fresh in Karnataka Each Season?',
    bluf: 'Karnataka grows an extraordinary range of fruits across plains, coastal belts, and Western Ghats—from summer Alphonso and watermelon to monsoon Jamun and Ramphal, autumn Sitaphal, and winter Coorg oranges. Knowing the local calendar helps you avoid unripe off-season stock.',
    firstPartyStat: 'Sourcing inside Karnataka and neighboring belts keeps transit short for Yelahanka 560064.',
    sections: [
      { h2: 'How should Bengaluru buyers shop by season?', body: '<p>Follow harvest peaks: mangoes in Mar–Jun, Jamun and Mangosteen in Jun–Aug, Sitaphal and Ramphal in Sep–Nov, and Coorg mandarins and figs in Dec–Feb.</p>' }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Karnataka Seasonal Fruit Calendar', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'learn',
    urlPath: '/learn/how-to-ripen-alphonso-mango',
    title: 'How to Ripen Alphonso & Kesar Mangoes at Home Naturally | FruitFlex',
    metaDesc: 'Simple step-by-step guide to ripening Ratnagiri Alphonso and Gir Kesar mangoes at home without chemicals or fridge mistakes.',
    eyebrow: 'Ripening & Storage',
    h1: 'How Do You Ripen Alphonso and Kesar Mangoes Naturally at Home?',
    bluf: 'Keep semi-ripe Alphonso or Kesar mangoes in a breathable cardboard box or hay at room temperature (25–30°C)—never put unripe mangoes in the refrigerator, as cold halts aroma development. Once the stem smells floral and yields gently to light pressure, chill for 2 hours and slice.',
    firstPartyStat: 'Refrigerating unripe mangoes is the #1 storage mistake Prema helps Yelahanka customers avoid.',
    sections: [
      { h2: 'What are the 3 signs a mango is ready to cut?', body: '<p>1. Sweet honeyed perfume near the stem. 2. Slight give when pressed gently near the shoulder. 3. Warm golden-saffron color shift.</p>' }
    ],
    faqs: [{ q: 'Can I put mangoes in a rice bin to ripen faster?', a: 'Yes, burying semi-ripe mangoes in dry uncooked rice or wrapping in paper traps natural ethylene gas safely and speeds ripening by 1–2 days.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'How to Ripen Alphonso and Kesar Mangoes at Home', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'learn',
    urlPath: '/learn/faq',
    title: 'FruitFlex FAQ · 24h Fresh Harvest Pre-Order Across Bengaluru | Indian, Rare & Exotic Fruits',
    metaDesc: 'Answers on our pre-order-only model, 24-hour fresh harvest delivery across all Bengaluru, sourcing rare Indian fruits, ripeness & storage, and minimal cut fruit.',
    eyebrow: 'Frequently Asked Questions',
    h1: 'Frequently Asked Questions · FruitFlex Bengaluru',
    bluf: 'FruitFlex is a pre-order-only Indian, Rare & Exotic Fruits Store serving all of Bengaluru from our Yelahanka hub (560064), founded by Prema—promising 24-hour fresh harvest delivery plus a minimal cut-fruit tub option. Below are direct answers on pre-orders, Bengaluru delivery zones, ripeness, ozone hygiene, and batch pricing.',
    firstPartyStat: 'Zero cold-warehouse stock: every pre-order is sourced to order, checked by Founder Prema, and delivered across Bengaluru within 24 hours of harvest.',
    faqs: [
      { q: 'What is the difference between FruitFlex whole fruits and minimal cut fruit?', a: 'Our core store curates whole Indian heritage, rare regional, and exotic fruits (Alphonso, Ramphal, Sitaphal, Dragon Fruit, Avocado) for home ripening and enjoying over days. Minimal Cut Fruit is a small, simple pre-order side option—only 1–2 freshly cut tubs (papaya, pineapple, seasonal mix) for busy Bengaluru mornings.' },
      { q: 'Does FruitFlex deliver across all of Bengaluru, or only Yelahanka?', a: 'We serve all of Bengaluru—including Yelahanka, Hebbal, Jakkur, Sahakaranagar, Indiranagar, Koramangala, HSR Layout, Whitefield, Jayanagar, JP Nagar, Malleswaram, Sadashivanagar, and Electronic City—dispatched from our central curation hub in Yelahanka (560064).' },
      { q: 'Why does FruitFlex operate strictly on a pre-order basis?', a: 'Pre-order-only allows us to promise true 24-hour fresh harvest delivery with zero cold-warehouse holding. Instead of stocking fruit on shelves for days, we harvest and curate only what is pre-booked, keeping aroma, texture, and nutrition intact.' },
      { q: 'How do I know if rare fruits like Ramphal or Sitaphal are ripe?', a: 'Every rare fruit page and box includes a clear ripeness and storage guide. Generally, Annona fruits (Sitaphal, Ramphal, Lakshman Phal) ripen at room temperature until softly yielding—never refrigerate them while hard.' },
      { q: 'How do you clean the minimal cut-fruit tubs?', a: 'Minimal cut-fruit tubs (papaya, pineapple, seasonal mix) are prepared to pre-order in small morning batches using filtered water rinsing and triple ozone purification with zero preservatives.' },
      { q: 'What are the delivery timings for Bengaluru pre-orders?', a: 'Every pre-order is dispatched within 24 hours of harvest across Bengaluru. Morning minimal cut-fruit and early dispatch slots run 8:00–9:00 AM, 9:00–10:00 AM, and 11:00 AM–12:00 PM Monday to Saturday.' },
      { q: 'Why are prices not listed on every seasonal rare fruit yet?', a: 'Rare and GI-tagged Indian fruit harvests fluctuate by orchard week and grading. Prema shares exact batch pricing per seasonal drop directly on WhatsApp before confirming your pre-order.' }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'FruitFlex FAQ', url: `${BASE_URL}/learn/faq` }]
  },

  // ═══ SILO G: HYPERLOCAL & CITY-WIDE BENGALURU DELIVERY (10 Pages) ═══
  {
    silo: 'delivery',
    urlPath: '/delivery/bengaluru',
    title: '24h Fresh Harvest Fruit Pre-Order Delivery Across Bengaluru | FruitFlex',
    metaDesc: 'Pre-order Indian heritage mangoes, rare regional fruits, exotic picks & minimal morning cut fruit delivered anywhere in Bengaluru within 24 hours of harvest.',
    eyebrow: 'City-Wide Delivery · All Bengaluru',
    h1: '24-Hour Fresh Harvest Fruit Delivery Across All Bengaluru (Pre-Order Only)',
    image: '/images/exotic_fruits_luxury.jpg',
    bluf: 'FruitFlex delivers curated Indian heritage, rare regional, and exotic whole fruits—plus minimal cut-fruit tubs—across every zone of Bengaluru within 24 hours of harvest, strictly on a pre-order basis. From our Yelahanka curation hub (560064), we dispatch daily to North, Central, East, and South Bengaluru.',
    firstPartyStat: '100% pre-order fulfillment: zero warehouse shelf-time between harvest curation and Bengaluru doorstep delivery.',
    compareTable: {
      h2: 'Which Bengaluru neighborhoods does FruitFlex deliver to within 24 hours?',
      headers: ['Bengaluru Zone', 'Areas Covered', 'Promise & Slots'],
      rows: [
        ['North Bengaluru (Hub)', 'Yelahanka New & Old Town, Sahakaranagar, Jakkur, Hebbal, Manyata Tech Park, Thanisandra', '24h Fresh Harvest · Pre-Order Only (8 AM–12 PM slots)'],
        ['Central & West', 'Malleswaram, Sadashivanagar, Rajajinagar, MG Road, Cunningham Road', '24h Fresh Harvest · Pre-Order Only'],
        ['East Bengaluru', 'Indiranagar, CV Raman Nagar, Whitefield, Hoodi, Brookefield, Marathahalli', '24h Fresh Harvest · Pre-Order Only'],
        ['South Bengaluru', 'Koramangala, HSR Layout, Jayanagar, JP Nagar, BTM, Electronic City', '24h Fresh Harvest · Pre-Order Only']
      ]
    },
    sections: [{
      h2: 'How does FruitFlex 24-hour fresh harvest pre-order work?',
      body: '<p>Place your pre-order request for whole Indian/rare/exotic fruits or minimal cut-fruit tubs before our daily harvest cutoff. Founder Prema’s team curates your batch directly from orchard/market arrivals in Yelahanka and dispatches across Bengaluru within 24 hours of harvest.</p>'
    }],
    faqs: [
      { q: 'Is same-day walk-in stock available without pre-ordering?', a: 'No. FruitFlex works strictly on a pre-order basis so every mango, Ramphal, Sitaphal, and minimal cut-fruit tub is harvested and packed fresh to order—never pulled from old cold storage.' },
      { q: 'Which delivery slots do you offer across Bengaluru?', a: 'Morning delivery slots run 8:00–9:00 AM, 9:00–10:00 AM, and 11:00 AM–12:00 PM Monday to Saturday, within 24 hours of harvest.' }
    ],
    schemaJson: [localStoreSchema(['Bengaluru', 'Indiranagar', 'Koramangala', 'Whitefield', 'Jayanagar', 'Malleswaram'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/indiranagar',
    title: '24h Fresh Harvest Fruit Delivery in Indiranagar, Bengaluru | FruitFlex',
    metaDesc: 'Pre-order curated Alphonso mangoes, Ramphal, Sitaphal, exotic fruits & minimal morning cut fruit delivered to Indiranagar, Bengaluru within 24 hours of harvest.',
    eyebrow: 'Bengaluru Delivery · East',
    h1: 'Indian, Rare & Exotic Fruit Delivery in Indiranagar (24h Pre-Order)',
    bluf: 'FruitFlex delivers pre-ordered Indian heritage, rare regional, and exotic whole fruits—plus minimal cut-fruit tubs—to Indiranagar 100 Feet Road, 12th Main, HAL 2nd Stage, and Domlur within 24 hours of harvest from our Yelahanka hub.',
    firstPartyStat: 'Indiranagar customers pre-order Ratnagiri Alphonso, Hass Avocado, and Mangosteen drops weekly.',
    sections: [{
      h2: 'Which Indiranagar and East Bengaluru landmarks do we cover?',
      body: '<p>We cover 100 Feet Road, 12th Main, CMH Road, HAL 2nd &amp; 3rd Stage, Defence Colony, and Domlur with morning pre-order delivery slots (8–9 AM, 9–10 AM, 11 AM–12 PM).</p>'
    }],
    faqs: [{ q: 'How quickly do Indiranagar pre-orders arrive after harvest?', a: 'Every Indiranagar order is harvested to pre-order and delivered within 24 hours of harvest.' }],
    schemaJson: [localStoreSchema(['Indiranagar', '100 Feet Road Indiranagar', 'HAL 2nd Stage', 'Domlur'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/koramangala',
    title: '24h Fresh Harvest Fruit Delivery in Koramangala & HSR Layout | FruitFlex',
    metaDesc: 'Pre-order curated Indian mangoes, rare regional fruits & exotic picks delivered across Koramangala and HSR Layout within 24 hours of harvest.',
    eyebrow: 'Bengaluru Delivery · South-East',
    h1: 'Indian, Rare & Exotic Fruit Delivery in Koramangala & HSR Layout',
    bluf: 'Serving Koramangala 1st–8th Blocks, Sony World Junction, Forum Mall corridor, and HSR Layout Sectors 1–7 strictly on a pre-order basis. Receive freshly harvested Alphonso, Ramphal, Sitaphal, and minimal cut-fruit tubs within 24 hours of harvest.',
    firstPartyStat: 'Startup teams and families in Koramangala & HSR frequently pre-book seasonal mango crates and minimal morning tubs.',
    faqs: [{ q: 'Can Koramangala and HSR Layout households pre-order both whole fruits and minimal cut tubs?', a: 'Yes, both whole curated Indian/exotic fruits and minimal morning cut-fruit tubs are available across Koramangala and HSR Layout within 24 hours of harvest.' }],
    schemaJson: [localStoreSchema(['Koramangala', 'HSR Layout', '80 Feet Road Koramangala', 'Sony World Junction'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/whitefield',
    title: '24h Fresh Harvest Fruit Delivery in Whitefield, Bengaluru | FruitFlex',
    metaDesc: 'Pre-order authentic Indian heritage mangoes, rare fruits & exotic picks delivered across Whitefield, ITPL & Brookefield within 24 hours of harvest.',
    eyebrow: 'Bengaluru Delivery · Whitefield',
    h1: 'Indian, Rare & Exotic Fruit Delivery in Whitefield & ITPL Corridor',
    bluf: 'FruitFlex brings pre-order-only Indian heritage, rare regional, and exotic fruits to Whitefield Main Road, ITPL, Brookefield, Varthur, and Kadugodi within 24 hours of harvest—helping Whitefield households skip week-old cold-storage supermarket fruit.',
    firstPartyStat: 'Whitefield gated communities regularly group pre-orders for GI-tagged Alphonso, Gir Kesar, and Nilgiri Mangosteen drops.',
    faqs: [{ q: 'How does pre-order delivery to Whitefield stay fresh?', a: 'Because we operate strictly on pre-order, fruit is sourced only after your slot is confirmed and dispatched across Bengaluru within 24 hours of harvest.' }],
    schemaJson: [localStoreSchema(['Whitefield', 'ITPL Whitefield', 'Brookefield', 'Kadugodi'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/jayanagar',
    title: '24h Fresh Harvest Fruit Delivery in Jayanagar & JP Nagar | FruitFlex',
    metaDesc: 'Pre-order GI-tagged Alphonso, Sitaphal, Ramphal, Coorg Mandarin & exotic fruits delivered across Jayanagar and JP Nagar within 24 hours of harvest.',
    eyebrow: 'Bengaluru Delivery · South',
    h1: 'Indian, Rare & Exotic Fruit Delivery in Jayanagar & JP Nagar',
    bluf: 'Delivering across Jayanagar 1st–9th Blocks, South End Circle, Lalbagh neighborhood, and JP Nagar Phases 1–7 within 24 hours of harvest on a pre-order basis. Ideal for families seeking genuine Sitaphal, Ramphal, Alphonso, and Bhagwa Pomegranate.',
    firstPartyStat: 'Traditional South Bengaluru neighborhoods show the highest demand for heirloom Indian varieties like Ramphal and Devgad Alphonso.',
    faqs: [{ q: 'When should Jayanagar residents place their pre-order?', a: 'Place your pre-order before our daily harvest cutoff to receive your curated fruits within 24 hours during our morning Bengaluru delivery slots.' }],
    schemaJson: [localStoreSchema(['Jayanagar', 'JP Nagar', 'Lalbagh Road', 'South End Circle'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/malleswaram',
    title: '24h Fresh Harvest Fruit Delivery in Malleswaram & Sadashivanagar | FruitFlex',
    metaDesc: 'Pre-order heritage Indian mangoes, rare regional fruits & exotic picks delivered across Malleswaram, Sadashivanagar and Rajajinagar within 24h of harvest.',
    eyebrow: 'Bengaluru Delivery · West & Central',
    h1: 'Indian, Rare & Exotic Fruit Delivery in Malleswaram & Sadashivanagar',
    bluf: 'Serving Malleswaram (Margosa Road, Sampige Road, 8th Cross), Sankey Tank, Sadashivanagar, and Rajajinagar within 24 hours of harvest—dispatched just 20–25 minutes down Bellary Road from our Yelahanka curation hub.',
    firstPartyStat: 'Dispatched south via Mekhri Circle and Sankey Tank corridor for fast morning arrivals across Malleswaram.',
    faqs: [{ q: 'Are rare Indian fruits like Mangosteen and Lakshman Phal delivered to Malleswaram?', a: 'Yes, all seasonal rare Indian and exotic drops are delivered to Malleswaram and Sadashivanagar within 24 hours of harvest on pre-order.' }],
    schemaJson: [localStoreSchema(['Malleswaram', 'Sadashivanagar', 'Sankey Tank', 'Rajajinagar'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/yelahanka-new-town',
    title: '24h Fresh Harvest Fruit Pre-Order in Yelahanka New Town (560064) | FruitFlex',
    metaDesc: 'Pre-order curated Alphonso mangoes, Ramphal, Sitaphal, exotic fruits & minimal morning cut fruit from our Yelahanka New Town 560064 hub—dispatched across Bengaluru within 24h of harvest.',
    eyebrow: 'Central Hub · Yelahanka 560064',
    h1: 'Indian, Rare & Exotic Fruit Pre-Order Hub in Yelahanka New Town',
    bluf: 'FruitFlex’s central curation and dispatch hub sits in Yelahanka New Town (560064), near Allalasandra Lake, RMZ Galleria, and Mother Dairy Circle. Strictly pre-order only, we promise 24-hour fresh harvest delivery across Yelahanka and every neighborhood in Bengaluru.',
    firstPartyStat: 'From our Yelahanka hub, pre-orders reach local 560064 homes and cross-city Bengaluru corridors within 24 hours of harvest.',
    sections: [{
      h2: 'Which Yelahanka New Town landmarks and corridors do we serve?',
      body: '<p>We dispatch directly to Yelahanka New Town 4th &amp; 5th Phase, Purva Venezia, Prestige Monte Carlo, Allalasandra Lake neighborhoods, RMZ Galleria, and out across all Bengaluru zones on morning pre-order slots.</p>'
    }],
    faqs: [
      { q: 'Do I still need to pre-order if I live in Yelahanka New Town?', a: 'Yes—FruitFlex is strictly pre-order only so every whole fruit box and minimal cut-fruit tub is harvested fresh to order within 24 hours, with zero stale shelf stock.' },
      { q: 'What delivery slots apply for minimal cut-fruit tubs?', a: 'Minimal cut papaya, pineapple, and seasonal mix tubs deliver on morning slots (8–9 AM, 9–10 AM, and 11 AM–12 PM) within 24 hours of harvest.' }
    ],
    schemaJson: [localStoreSchema(['Yelahanka New Town', 'Yelahanka Old Town', 'Allalasandra Lake', 'RMZ Galleria'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/hebbal',
    title: '24h Fresh Harvest Fruit Pre-Order in Hebbal & Manyata Corridor | FruitFlex',
    metaDesc: 'Pre-order curated Indian mangoes, rare regional fruits, and exotic picks delivered near Hebbal Flyover, Kempapura & Manyata Tech Park within 24 hours of harvest.',
    eyebrow: 'Bengaluru Delivery · Hebbal',
    h1: 'Indian & Exotic Fruit Delivery in Hebbal & Manyata Corridor (24h Pre-Order)',
    bluf: 'FruitFlex delivers pre-ordered whole Indian, rare, and exotic fruits from our Yelahanka hub to Hebbal, Hebbal Flyover neighborhoods, Kempapura, and Manyata Tech Park within 24 hours of harvest—plus minimal morning cut-fruit tubs.',
    firstPartyStat: 'Dispatched south along Bellary Road in under 25 minutes from our Yelahanka hub.',
    faqs: [{ q: 'Do you deliver pre-ordered Alphonso boxes and exotic fruits to Hebbal?', a: 'Yes, Hebbal, Kempapura, and Manyata Tech Park receive 24-hour fresh harvest pre-order delivery alongside all of Bengaluru.' }],
    schemaJson: [localStoreSchema(['Hebbal', 'Hebbal Flyover', 'Manyata Tech Park', 'Kempapura'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/jakkur',
    title: '24h Fresh Harvest Fruit Pre-Order in Jakkur & Thanisandra | FruitFlex',
    metaDesc: 'Pre-order fresh heritage mangoes, rare Indian fruits, and minimal morning cut fruit delivered near Jakkur Lake, Kogilu Cross & Thanisandra within 24h of harvest.',
    eyebrow: 'Bengaluru Delivery · Jakkur',
    h1: 'Indian & Exotic Fruit Delivery in Jakkur & Thanisandra (24h Pre-Order)',
    bluf: 'Serving Jakkur, Jakkur Lake neighborhoods, Rachenahalli, Kogilu Cross, and Thanisandra strictly on pre-order from our Yelahanka hub (560064). Receive whole Indian heritage fruits, rare seasonal drops like Ramphal and Mangosteen, or minimal morning cut fruit within 24 hours of harvest.',
    firstPartyStat: 'Jakkur Lake and Thanisandra pre-orders arrive within 15–20 minutes of Yelahanka dispatch.',
    faqs: [{ q: 'Which neighborhoods around Jakkur are covered?', a: 'We serve Jakkur Plantation, Jakkur Lake Road, Rachenahalli, Kogilu Cross, and Thanisandra on pre-order.' }],
    schemaJson: [localStoreSchema(['Jakkur', 'Jakkur Lake', 'Rachenahalli', 'Thanisandra'])]
  },
  {
    silo: 'delivery',
    urlPath: '/delivery/sahakaranagar',
    title: '24h Fresh Harvest Fruit Pre-Order in Sahakaranagar | FruitFlex',
    metaDesc: 'Pre-order curated whole fruits and minimal morning cut-fruit tubs delivered in Sahakaranagar (560092) and Kodigehalli within 24 hours of harvest.',
    eyebrow: 'Bengaluru Delivery · Sahakaranagar',
    h1: 'Indian & Exotic Fruit Delivery in Sahakaranagar & Kodigehalli (24h Pre-Order)',
    bluf: 'FruitFlex delivers pre-ordered whole Indian heritage mangoes, rare regional fruits, and exotic imports across Sahakaranagar (560092) and Kodigehalli within 24 hours of harvest from our Yelahanka hub.',
    firstPartyStat: 'Sahakaranagar families frequently pre-book seasonal Ratnagiri Alphonso, Sitaphal, and Hass Avocado drops.',
    faqs: [{ q: 'Is minimal cut fruit available in Sahakaranagar on pre-order?', a: 'Yes, Sahakaranagar (560092) and Kodigehalli receive pre-order morning cut-fruit tubs within 24 hours of harvest.' }],
    schemaJson: [localStoreSchema(['Sahakaranagar', 'Kodigehalli', 'Hebbal Flyover', 'Yelahanka New Town'])]
  },

  // ═══ SILO H: MINIMAL CUT FRUIT SIDE-SILO (3 Flagship Pages) ═══
  {
    silo: 'cut-fruit',
    urlPath: '/cut-fruit/minimal-cut-papaya',
    name: 'Minimal Cut Papaya Tub',
    shortName: 'Minimal Cut Papaya',
    siloType: 'cut',
    title: 'Minimal Cut Papaya Tub (24h Fresh Harvest Pre-Order Bengaluru) | FruitFlex',
    metaDesc: 'Simple, ozone-washed fresh cut papaya tub delivered across Bengaluru within 24 hours of harvest on a pre-order basis. Zero prep, no complex meal plans.',
    eyebrow: 'Minimal Cut Fruit · Pre-Order Side Offering',
    h1: 'Minimal Cut Papaya Tub — 24h Fresh Harvest Pre-Order (Bengaluru)',
    image: '/images/items/std-papaya.jpg',
    bluf: 'For busy mornings when peeling and deseeding a whole papaya is a chore, FruitFlex offers a simple Minimal Cut Papaya tub strictly on pre-order—triple ozone-washed, freshly cubed from 24-hour fresh harvests, and delivered across Bengaluru morning slots with zero complicated subscription rules.',
    firstPartyStat: 'Prepared strictly to pre-order in small batches at our Yelahanka hub—zero overnight warehouse storage.',
    attrsTable: [
      ['Format', 'Simple single cut-fruit tub (small pre-order batch)'],
      ['Preparation', 'Triple ozone-washed, zero preservatives'],
      ['Delivery Scope', 'All of Bengaluru · 24-hour fresh harvest promise'],
      ['Morning Slots', '8:00–9:00 AM · 9:00–10:00 AM · 11:00 AM–12:00 PM']
    ],
    faqs: [
      { q: 'Why does FruitFlex keep cut fruit minimal instead of full meal-prep boxes?', a: 'Cut fruit is designed purely as a clean, zero-prep morning convenience on pre-order for Bengaluru customers—keeping our main focus on curating whole Indian, rare, and exotic fruits.' },
      { q: 'How long does minimal cut papaya stay fresh?', a: 'Enjoy the same day; keep refrigerated until ready to eat.' }
    ],
    schemaJson: [fruitProductSchema({
      name: 'Minimal Cut Papaya Tub',
      category: 'Minimal Cut Fruit',
      description: 'Simple pre-order ozone-washed cut papaya tub with 24-hour fresh harvest delivery across Bengaluru.',
      image: '/images/items/std-papaya.jpg',
      originRegion: 'Karnataka',
      season: 'Year-round',
      ripeness: 'Cut at peak sweetness',
      storage: 'Refrigerate and eat same day'
    })]
  },
  {
    silo: 'cut-fruit',
    urlPath: '/cut-fruit/minimal-cut-pineapple',
    title: 'Minimal Cut Pineapple Tub (24h Pre-Order Bengaluru) | FruitFlex',
    metaDesc: 'Cored, peeled, and sliced fresh pineapple tub delivered across Bengaluru within 24 hours of harvest on pre-order.',
    eyebrow: 'Minimal Cut Fruit · Pre-Order Side Offering',
    h1: 'Minimal Cut Pineapple Tub — Zero Peeling, 24h Fresh Harvest Pre-Order',
    image: '/images/box-tropical-1.jpg',
    bluf: 'Peeling and coring a whole pineapple takes patience on a weekday morning. Pre-order our Minimal Cut Pineapple tub for sweet, cored golden pineapple spears cut from 24-hour fresh harvests and delivered chilled across Bengaluru.',
    firstPartyStat: 'Pineapple is our most pre-ordered cut-fruit tub specifically because coring whole pineapples at home is messy.',
    attrsTable: [
      ['Format', 'Simple cored & sliced pineapple tub (pre-order only)'],
      ['Preparation', 'Ozone-washed exterior before peeling; zero preservatives'],
      ['Delivery Scope', 'All of Bengaluru · 24-hour fresh harvest promise'],
      ['Morning Slots', '8:00–9:00 AM · 9:00–10:00 AM · 11:00 AM–12:00 PM']
    ],
    faqs: [{ q: 'Do I have to pre-order minimal cut pineapple in advance?', a: 'Yes—FruitFlex runs strictly on a pre-order basis so every pineapple is cored fresh from 24-hour harvests and delivered across Bengaluru with zero preservatives.' }],
    schemaJson: [fruitProductSchema({
      name: 'Minimal Cut Pineapple Tub',
      category: 'Minimal Cut Fruit',
      description: 'Freshly cored and sliced pineapple tub for 24-hour fresh harvest pre-order delivery across Bengaluru.',
      image: '/images/box-tropical-1.jpg',
      originRegion: 'Karnataka / Kerala',
      season: 'Year-round',
      ripeness: 'Cut golden-sweet',
      storage: 'Refrigerate and eat same day'
    })]
  },
  {
    silo: 'cut-fruit',
    urlPath: '/cut-fruit/minimal-cut-seasonal-mix',
    title: 'Minimal Cut Seasonal Fruit Tub (24h Pre-Order Bengaluru) | FruitFlex',
    metaDesc: 'A small, simple seasonal mix of 2–3 fresh-cut fruits delivered across Bengaluru within 24 hours of harvest on pre-order.',
    eyebrow: 'Minimal Cut Fruit · Pre-Order Side Offering',
    h1: 'Minimal Cut Seasonal Mix — Simple Morning Cut Fruit (Bengaluru)',
    image: '/images/categories/cat-standard.jpg',
    bluf: 'When you want 2–3 seasonal fruits (such as papaya, watermelon, guava, or pineapple) ready in one clean tub without buying whole kilos, pre-order our Minimal Cut Seasonal Mix for 24-hour fresh harvest delivery across Bengaluru morning slots.',
    firstPartyStat: 'Prepared strictly on pre-order in small batches—no complex meal plans, no heavy dressings, just fresh cut fruit.',
    attrsTable: [
      ['Format', 'Small seasonal mix tub (2–3 fresh fruits · pre-order)'],
      ['Preparation', 'Triple ozone-washed; zero sugar or coatings'],
      ['Delivery Scope', 'All of Bengaluru · 24-hour fresh harvest delivery'],
      ['Morning Slots', '8:00–9:00 AM · 9:00–10:00 AM · 11:00 AM–12:00 PM']
    ],
    faqs: [{ q: 'What fruits are inside the seasonal mix tub?', a: 'Depending on what is harvested sweetest that week—typically combinations of ripe papaya, watermelon, pineapple, guava, or pomegranate.' }],
    schemaJson: [fruitProductSchema({
      name: 'Minimal Cut Seasonal Fruit Tub',
      category: 'Minimal Cut Fruit',
      description: 'Small-batch seasonal cut-fruit tub for 24-hour fresh harvest pre-order delivery across Bengaluru.',
      image: '/images/categories/cat-standard.jpg',
      originRegion: 'Karnataka & Regional Orchards',
      season: 'Rotating weekly',
      ripeness: 'Cut fresh at peak maturity',
      storage: 'Refrigerate and eat same day'
    })]
  },

  // ═══ SILO I: GIFTING & B2B (2 Flagship Pages) ═══
  {
    silo: 'gifting',
    urlPath: '/gifting/rare-fruit-hampers',
    title: 'Festive & Rare Indian Fruit Gift Hampers | Pre-Order Bengaluru | FruitFlex',
    metaDesc: 'Pre-order curated Ratnagiri Alphonso, Mangosteen, Ramphal, Dragon Fruit & exotic hampers across all Bengaluru with 24-hour fresh harvest delivery.',
    eyebrow: 'Gifting · Pre-Order Only',
    h1: 'Curated Indian, Rare & Exotic Fruit Gift Hampers — Bengaluru',
    image: '/images/luxury_fruit_basket.jpg',
    bluf: 'Replace generic sugary mithai hampers with curated whole fruit gift boxes featuring seasonal Ratnagiri Alphonso, Gir Kesar, Indian Mangosteen, Dragon Fruit, Kiwi, and Bhagwa Pomegranate—pre-ordered and hand-packed by Prema’s team with 24-hour fresh harvest delivery across all Bengaluru.',
    firstPartyStat: 'Seasonal mango and exotic gift boxes are our most pre-ordered festive hampers across Bengaluru.',
    sections: [{
      h2: 'What makes a curated rare fruit hamper memorable?',
      body: '<p>Every hamper is harvested to pre-order within 24 hours of dispatch and includes tasting and ripeness notes for each variety so recipients enjoy their fruit at peak flavor.</p>'
    }],
    faqs: [{ q: 'Can I customize varieties in a festive fruit hamper?', a: 'Yes, you can pre-order Indian Heritage, Rare Regional, or Exotic fruit mixes based on what is in season for delivery anywhere in Bengaluru.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Curated Fruit Gift Hampers', provider: { '@type': 'Organization', name: 'FruitFlex' }, areaServed: ['Bengaluru', 'Indiranagar', 'Koramangala', 'Whitefield', 'Jayanagar', 'Yelahanka'] }]
  },
  {
    silo: 'gifting',
    urlPath: '/corporate/office-fruit-delivery',
    title: 'Corporate Office Fruit & Gifting Pre-Orders | All Bengaluru | FruitFlex',
    metaDesc: 'Pre-order bulk curated Indian & exotic fruits or minimal morning cut-fruit tubs for offices across Manyata Tech Park, Whitefield, Koramangala, Indiranagar & Bengaluru.',
    eyebrow: 'Corporate & Bulk · Pre-Order',
    h1: 'Office Fruit Delivery & Corporate Gifting Across Bengaluru (24h Pre-Order)',
    image: '/images/exotic_fruits_luxury.jpg',
    bluf: 'FruitFlex supplies offices across Manyata Tech Park, Whitefield, Outer Ring Road, Indiranagar, Koramangala, and Yelahanka with seasonal whole fruit crates and minimal morning cut-fruit tubs—strictly pre-ordered for 24-hour fresh harvest delivery.',
    firstPartyStat: 'Pre-order scheduling lets office admins lock in peak orchard harvests without cold-stored pantry waste.',
    sections: [{
      h2: 'How do Bengaluru offices pre-order seasonal fruit crates or minimal cut tubs?',
      body: '<p>Message our Bengaluru desk with your office location, team headcount, and preferred morning slot (8–9 AM, 9–10 AM, or 11 AM–12 PM) to reserve your 24-hour fresh harvest batch.</p>'
    }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Corporate Office Fruit Delivery', provider: { '@type': 'Organization', name: 'FruitFlex' }, areaServed: ['Bengaluru', 'Manyata Tech Park', 'Whitefield', 'Koramangala', 'Indiranagar', 'Hebbal', 'Yelahanka'] }]
  }
];

// Bucket URLs into the 9 segmented sitemaps
const buckets = {
  pages: [`${BASE_URL}/`],
  'indian-fruits': [],
  'rare-indian': [],
  exotic: [],
  compare: [],
  learn: [],
  delivery: [],
  'cut-fruit': [],
  gifting: []
};

for (const page of PAGES) {
  const cleanRel = page.urlPath.replace(/^\//, '');
  const outFile = path.join(ROOT, `${cleanRel}.html`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, renderPage(page), 'utf8');
  if (buckets[page.silo]) {
    buckets[page.silo].push(`${BASE_URL}${page.urlPath}`);
  }
}

// Write 9 child sitemaps + 1 index sitemap.xml
const sitemapFiles = [];
for (const [key, urls] of Object.entries(buckets)) {
  const fname = `sitemap-${key}.xml`;
  sitemapFiles.push(fname);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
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

console.log(`Built ${PAGES.length} Tier-1 Rewrap Pages + ${sitemapFiles.length} segmented sitemaps + sitemap.xml`);

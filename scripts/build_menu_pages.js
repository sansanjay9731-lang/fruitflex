const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const menuData = JSON.parse(
  fs.readFileSync(path.join(ROOT, 'content/menu/daily-fresh-menu.json'), 'utf8')
);
const { brand, tagline, menu } = menuData;

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const SHARED_CSS = `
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
    line-height: 1.6; -webkit-font-smoothing: antialiased;
  }
  a { color: inherit; text-decoration: none; }
  .nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(255,247,231,0.95); backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
  }
  .nav-inner {
    max-width: 1200px; margin: 0 auto; padding: 12px 18px;
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
  }
  .brand { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 17px; }
  .brand-tag { font-size: 11px; font-weight: 700; opacity: 0.72; display: none; }
  @media (min-width: 960px) { .brand-tag { display: inline; } }
  .nav-links { display: none; gap: 18px; font-size: 13px; font-weight: 700; opacity: 0.88; }
  @media (min-width: 820px) { .nav-links { display: flex; } }
  .nav-links a:hover { color: var(--papaya-dark); }
  .cta-pill {
    background: var(--leaf); color: var(--cream);
    padding: 9px 18px; border-radius: var(--r-pill);
    font-size: 12.5px; font-weight: 800; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px;
  }
  .cta-pill:hover { background: var(--leaf-dark); }
  .cta-papaya {
    background: var(--papaya); color: var(--leaf-dark);
    padding: 12px 22px; border-radius: var(--r-pill);
    font-size: 14px; font-weight: 800; display: inline-flex; align-items: center; gap: 8px;
  }
  .cta-papaya:hover { background: var(--papaya-dark); color: #fff; }
  .cta-outline {
    border: 1.5px solid var(--leaf); color: var(--leaf); background: transparent;
    padding: 10px 18px; border-radius: var(--r-pill);
    font-size: 13px; font-weight: 800; display: inline-flex; align-items: center; gap: 6px;
  }
  .container { max-width: 1200px; margin: 0 auto; padding: clamp(24px, 4vw, 48px) 18px 72px; }
  .eyebrow {
    font-size: 11px; font-weight: 800; letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--papaya-dark); margin-bottom: 8px;
  }
  h1 { font-size: clamp(28px, 4.5vw, 46px); font-weight: 800; line-height: 1.1; letter-spacing: -1px; margin-bottom: 14px; }
  h2 { font-size: clamp(22px, 3vw, 30px); font-weight: 800; line-height: 1.2; letter-spacing: -0.5px; }
  .lead { font-size: clamp(15px, 1.8vw, 17px); opacity: 0.85; max-width: 680px; }
  .section-head {
    display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between;
    gap: 12px; margin: 44px 0 18px; padding-bottom: 10px; border-bottom: 1px solid var(--border);
  }
  .note-banner {
    background: var(--guava); color: var(--leaf-dark);
    padding: 10px 16px; border-radius: 12px; font-size: 13px; font-weight: 700;
    margin-bottom: 18px; display: inline-block;
  }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 18px; }
  .card {
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--r-card);
    overflow: hidden; display: flex; flex-direction: column;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .card:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(22,74,54,0.08); }
  .card-img { width: 100%; aspect-ratio: 4/5; object-fit: cover; background: var(--cream); display: block; }
  .card-body { padding: 16px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
  .card-title { font-size: 17px; font-weight: 800; line-height: 1.25; }
  .card-desc { font-size: 13px; opacity: 0.78; }
  .price-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; padding-top: 6px; }
  .price-chip {
    background: var(--surface-subtle); border: 1px solid var(--border);
    border-radius: 10px; padding: 6px 10px; font-size: 12.5px; font-weight: 800;
  }
  .price-chip span { color: var(--papaya-dark); }
  .card-actions { display: flex; gap: 8px; margin-top: 6px; }
  .btn-card {
    flex: 1; text-align: center; padding: 9px 12px; border-radius: var(--r-pill);
    font-size: 12.5px; font-weight: 800; background: var(--leaf); color: var(--cream);
  }
  .btn-card-alt {
    padding: 9px 12px; border-radius: var(--r-pill);
    font-size: 12.5px; font-weight: 800; border: 1px solid var(--border); background: var(--surface-subtle);
  }
  .faq-list { display: grid; gap: 12px; margin-top: 18px; }
  .faq-item { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 16px 18px; }
  .faq-item h3 { font-size: 15px; font-weight: 800; margin-bottom: 6px; }
  .faq-item p { font-size: 13.5px; opacity: 0.85; }
  .footer {
    background: var(--leaf-dark); color: var(--cream); padding: 40px 18px; margin-top: 60px;
  }
  .footer-inner {
    max-width: 1200px; margin: 0 auto; display: flex; flex-wrap: wrap;
    justify-content: space-between; gap: 24px; font-size: 13px;
  }
`;

function renderHeader(activePath) {
  return `
  <header class="nav">
    <div class="nav-inner">
      <a href="/" class="brand">
        <svg width="26" height="26" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="#164A36"/>
          <path d="M16 14C24 14 32 18 32 26C32 32 26 36 18 34C14 33 12 28 14 22C15 18 14 14 16 14Z" fill="#D7E7A8"/>
          <circle cx="22" cy="40" r="4.5" fill="#F78B56"/>
        </svg>
        <span>fruitflex</span>
        <span class="brand-tag">· ${esc(tagline)}</span>
      </a>
      <nav class="nav-links" aria-label="Primary">
        <a href="/menu"${activePath === '/menu' ? ' style="color:var(--papaya-dark);"' : ''}>Daily Fresh Menu</a>
        <a href="/builder"${activePath === '/builder' ? ' style="color:var(--papaya-dark);"' : ''}>Bowl Builder</a>
        <a href="/store">Whole Fruit Store (149)</a>
        <a href="/cut-fruit">Minimal Cut</a>
        <a href="/preorder">Pre-Order</a>
        <a href="/about/prema">Founder</a>
      </nav>
      <a href="/builder" class="cta-pill">Build Your Bowl →</a>
    </div>
  </header>`;
}

function renderFooter() {
  return `
  <footer class="footer">
    <div class="footer-inner">
      <div>
        <strong style="font-size:17px;">fruitflex</strong> — <span style="color:var(--guava);font-weight:700;">${esc(tagline)}</span>
        <p style="opacity:0.8;max-width:420px;margin-top:6px;">Dual-pillar Bengaluru fruit house founded by <a href="/about/prema" style="text-decoration:underline;color:var(--guava);">Prema</a>: Pillar 1 Whole Indian, Rare &amp; Exotic Fruits (149 SKUs) &amp; Pillar 2 Daily Fresh Cut Combos, Salads &amp; Overnight Oats.</p>
      </div>
      <div style="display:flex;gap:24px;flex-wrap:wrap;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <strong>Daily Fresh Menu</strong>
          <a href="/menu">Full Fresh Menu</a>
          <a href="/builder">Interactive Bowl Builder</a>
          <a href="/menu/overnight-oats">Overnight Oats</a>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <strong>Whole Fruit Store</strong>
          <a href="/store">149-SKU Catalog</a>
          <a href="/cut-fruit">Minimal Cut Tubs</a>
          <a href="/preorder">24h Pre-Order Funnel</a>
        </div>
      </div>
    </div>
  </footer>`;
}

// ── 1. Generate /menu (menu.html) ──
function buildMainMenuPage() {
  const menuSections = [
    {
      '@type': 'MenuSection',
      name: 'Fresh Fruit Combos',
      description: 'Freshly cut fruit combos in 250 g and 500 g portions.',
      hasMenuItem: menu.fresh_fruit_combos.map(c => ({
        '@type': 'MenuItem',
        name: `${c.name} (${c.ingredients.join(', ')})`,
        description: `Ingredients: ${c.ingredients.join(', ')}. Available in 250 g and 500 g.`,
        image: `https://www.fruitflex.in${c.image}`,
        offers: c.sizes.map(s => ({
          '@type': 'Offer',
          name: s.label,
          priceCurrency: 'INR',
          price: s.price,
          availability: 'https://schema.org/InStock'
        }))
      }))
    },
    {
      '@type': 'MenuSection',
      name: 'Fresh Salads',
      description: `Freshly prepared salads in Regular (200 g) and Large (300 g). ${menu.salad_note}`,
      hasMenuItem: menu.fresh_salads.map(s => ({
        '@type': 'MenuItem',
        name: s.name,
        description: `${s.description} ${menu.salad_note}`,
        image: `https://www.fruitflex.in${s.image}`,
        offers: s.sizes.map(sz => ({
          '@type': 'Offer',
          name: sz.label,
          priceCurrency: 'INR',
          price: sz.price,
          availability: 'https://schema.org/InStock'
        }))
      }))
    },
    {
      '@type': 'MenuSection',
      name: 'Protein Add-ons',
      description: menu.protein_note,
      hasMenuItem: menu.protein_addons.map(p => ({
        '@type': 'MenuItem',
        name: p.name,
        description: `${p.portion}. ${menu.protein_note}`,
        image: `https://www.fruitflex.in${p.image}`,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: p.price,
          availability: 'https://schema.org/InStock'
        }
      }))
    },
    {
      '@type': 'MenuSection',
      name: 'Overnight Oats',
      description: `Base ingredients: ${menu.oats_base_ingredients.join(', ')}.`,
      hasMenuItem: menu.overnight_oats.map(o => ({
        '@type': 'MenuItem',
        name: o.name,
        description: `${o.portion}. Base ingredients: ${menu.oats_base_ingredients.join(', ')}.`,
        image: `https://www.fruitflex.in${o.image}`,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: o.price,
          availability: 'https://schema.org/InStock'
        }
      }))
    },
    {
      '@type': 'MenuSection',
      name: 'Fresh Fruit Add-ons (25 g)',
      hasMenuItem: menu.fresh_fruit_addons.map(f => {
        const item = {
          '@type': 'MenuItem',
          name: `${f.name} (${f.portion})`,
          image: `https://www.fruitflex.in${f.image}`
        };
        if (typeof f.price === 'number') {
          item.offers = {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: f.price,
            availability: 'https://schema.org/InStock'
          };
        } else {
          item.description = `${f.portion} — ${f.price}`;
        }
        return item;
      })
    },
    {
      '@type': 'MenuSection',
      name: 'Dry Fruit and Nut Add-ons (10 g)',
      hasMenuItem: menu.dry_fruit_nut_addons.map(d => ({
        '@type': 'MenuItem',
        name: `${d.name} (${d.portion})`,
        image: `https://www.fruitflex.in${d.image}`,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: d.price,
          availability: 'https://schema.org/InStock'
        }
      }))
    },
    {
      '@type': 'MenuSection',
      name: 'Dressing Options',
      description: menu.dressing_note,
      hasMenuItem: menu.dressing_options.map(dr => ({
        '@type': 'MenuItem',
        name: dr.name,
        description: `Optional dressing (${dr.price})`,
        image: `https://www.fruitflex.in${dr.image}`
      }))
    }
  ];

  const menuLd = {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: 'FruitFlex Daily Fresh Menu',
    description: 'Approved Daily Fresh Menu: Fresh Fruit Combos, Fresh Salads, Protein Add-ons, Overnight Oats, Fresh Fruit Add-ons, Dry Fruit & Nut Add-ons, and Dressings.',
    url: 'https://www.fruitflex.in/menu',
    hasMenuSection: menuSections
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How are FruitFlex Fresh Fruit Combos, Salads, and Overnight Oats prepared?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Every bowl is prepared fresh to pre-order in small morning batches at our Yelahanka hub using triple-washed produce, filtered water rinsing, and zero preservatives.'
        }
      },
      {
        '@type': 'Question',
        name: 'What is the pre-order cut-off and morning delivery schedule?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Orders are prepared strictly on a pre-order basis for morning delivery across Bengaluru (Monday–Saturday slots: 8:00–9:00 AM, 9:00–10:00 AM, and 11:00 AM–12:00 PM).'
        }
      },
      {
        '@type': 'Question',
        name: 'Are salad dressings and pickled onions included?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Protein servings include 30 g pickled onions at no extra cost. Salad dressings (Olive oil/lemon/pepper/salt, Mint yoghurt, Chilli/lemon/yoghurt) are optional and charged separately (pricing to be finalized).'
        }
      }
    ]
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>Daily Fresh Menu — Cut Fruit Combos, Salads &amp; Overnight Oats | FruitFlex</title>
  <meta name="description" content="Explore FruitFlex's Daily Fresh Menu: Fresh Fruit Combos (from ₹89), Fresh Salads (from ₹49), Protein Add-ons, Overnight Oats (from ₹50), and custom add-ons. Fresh • Flexible • Feel Good.">
  <link rel="canonical" href="https://www.fruitflex.in/menu">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script type="application/ld+json">${JSON.stringify(menuLd)}</script>
  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
  <style>${SHARED_CSS}</style>
</head>
<body>
  ${renderHeader('/menu')}
  <main class="container">
    <div class="eyebrow">Pillar 2 · Daily Fresh Menu · ${esc(tagline)}</div>
    <h1>Fresh Cut Combos, Salads &amp; Overnight Oats</h1>
    <p class="lead">Prepared fresh to pre-order every morning in Bengaluru. Pick a signature combo, crisp salad, or creamy overnight oats—or customize your own bowl with protein, fruit, and dry-fruit add-ons.</p>
    <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;">
      <a href="/builder" class="cta-papaya">Open Interactive Bowl Builder →</a>
      <a href="/store" class="cta-outline">Browse 149-SKU Whole Fruit Store</a>
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Section 1</div>
        <h2>Fresh Fruit Combos (Cut Fruit)</h2>
      </div>
      <span style="font-size:13px;font-weight:700;opacity:0.75;">250 g &amp; 500 g portions</span>
    </div>
    <div class="grid">
      ${menu.fresh_fruit_combos.map(c => `
      <article class="card">
        <img class="card-img" src="${esc(c.image)}" alt="${esc(c.alt)}" loading="lazy">
        <div class="card-body">
          <div class="card-title">${esc(c.name)}</div>
          <div class="card-desc">${esc(c.ingredients.join(', '))}</div>
          <div class="price-row">
            ${c.sizes.map(s => `<div class="price-chip">${esc(s.label)}: <span>₹${s.price}</span></div>`).join('')}
          </div>
          <div class="card-actions">
            <a href="/builder?base=${esc(c.id)}" class="btn-card">Customize →</a>
            <a href="/menu/${esc(c.slug)}" class="btn-card-alt">Details</a>
          </div>
        </div>
      </article>`).join('')}
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Section 2</div>
        <h2>Fresh Salads</h2>
      </div>
      <span style="font-size:13px;font-weight:700;opacity:0.75;">Regular (200 g) &amp; Large (300 g)</span>
    </div>
    <div class="note-banner">🥗 ${esc(menu.salad_note)}</div>
    <div class="grid">
      ${menu.fresh_salads.map(s => `
      <article class="card">
        <img class="card-img" src="${esc(s.image)}" alt="${esc(s.alt)}" loading="lazy">
        <div class="card-body">
          <div class="card-title">${esc(s.name)}</div>
          <div class="card-desc">${esc(s.description)}</div>
          <div class="price-row">
            ${s.sizes.map(sz => `<div class="price-chip">${esc(sz.label)}: <span>₹${sz.price}</span></div>`).join('')}
          </div>
          <div class="card-actions">
            <a href="/builder?base=${esc(s.id)}" class="btn-card">Customize →</a>
            <a href="/menu/${esc(s.slug)}" class="btn-card-alt">Details</a>
          </div>
        </div>
      </article>`).join('')}
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Section 3</div>
        <h2>Protein Add-ons</h2>
      </div>
      <span style="font-size:13px;font-weight:700;opacity:0.75;">High-protein upgrades</span>
    </div>
    <div class="note-banner">🧅 ${esc(menu.protein_note)}</div>
    <div class="grid">
      ${[
        { title: 'Ghee-roasted chicken', img: '/images/menu/protein-chicken/01-hero.png', items: menu.protein_addons.filter(p => p.group === 'Ghee-roasted chicken') },
        { title: 'Ghee-roasted organic paneer', img: '/images/menu/protein-paneer/01-hero.png', items: menu.protein_addons.filter(p => p.group === 'Ghee-roasted organic paneer') },
        { title: 'Boiled eggs', img: '/images/menu/protein-eggs/01-hero.png', items: menu.protein_addons.filter(p => p.group === 'Boiled eggs') }
      ].map(g => `
      <article class="card">
        <img class="card-img" src="${esc(g.img)}" alt="${esc(g.title)} with 30 g pickled onions" loading="lazy">
        <div class="card-body">
          <div class="card-title">${esc(g.title)}</div>
          <div class="card-desc">${esc(menu.protein_note)}</div>
          <div class="price-row">
            ${g.items.map(i => `<div class="price-chip">${esc(i.portion)}: <span>₹${i.price}</span></div>`).join('')}
          </div>
          <div class="card-actions">
            <a href="/builder" class="btn-card">Add to Bowl →</a>
          </div>
        </div>
      </article>`).join('')}
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Section 4</div>
        <h2>Overnight Oats</h2>
      </div>
      <span style="font-size:13px;font-weight:700;opacity:0.75;">Regular 200 ml · Large 400 ml</span>
    </div>
    <div class="grid">
      <article class="card" style="grid-column: 1 / -1; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));">
        <img class="card-img" src="/images/menu/overnight-oats/01-hero.png" alt="Overnight Oats with chia seeds, honey, and mixed seeds" loading="lazy" style="height:100%;max-height:360px;">
        <div class="card-body" style="padding:24px;justify-content:center;">
          <div class="card-title" style="font-size:22px;">Overnight Oats</div>
          <div class="card-desc" style="font-size:14.5px;"><strong>Base ingredients:</strong> ${esc(menu.oats_base_ingredients.join(', '))}.</div>
          <div class="price-row">
            ${menu.overnight_oats.map(o => `<div class="price-chip" style="font-size:14px;padding:8px 14px;">${esc(o.name.replace('Overnight Oats – ', ''))} (${esc(o.portion)}): <span>₹${o.price}</span></div>`).join('')}
          </div>
          <div class="card-actions" style="max-width:340px;margin-top:12px;">
            <a href="/builder?base=oats-regular" class="btn-card">Customize Oats →</a>
            <a href="/menu/overnight-oats" class="btn-card-alt">Details</a>
          </div>
        </div>
      </article>
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Section 5</div>
        <h2>Fresh Fruit Add-ons (25 g each)</h2>
      </div>
    </div>
    <div class="grid">
      ${menu.fresh_fruit_addons.map(f => `
      <article class="card">
        <img class="card-img" src="${esc(f.image)}" alt="${esc(f.name)} 25 g portion" loading="lazy">
        <div class="card-body">
          <div class="card-title">${esc(f.name)}</div>
          <div class="card-desc">Portion: ${esc(f.portion)}</div>
          <div class="price-row">
            <div class="price-chip">${typeof f.price === 'number' ? `<span>₹${f.price}</span>` : `<span>${esc(f.price)}</span>`}</div>
          </div>
        </div>
      </article>`).join('')}
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Section 6</div>
        <h2>Dry Fruit &amp; Nut Add-ons (10 g each)</h2>
      </div>
    </div>
    <div class="grid">
      ${menu.dry_fruit_nut_addons.map(d => `
      <article class="card">
        <img class="card-img" src="${esc(d.image)}" alt="${esc(d.name)} 10 g portion" loading="lazy">
        <div class="card-body">
          <div class="card-title">${esc(d.name)}</div>
          <div class="card-desc">Portion: ${esc(d.portion)}</div>
          <div class="price-row">
            <div class="price-chip"><span>₹${d.price}</span></div>
          </div>
        </div>
      </article>`).join('')}
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Section 7</div>
        <h2>Dressing Options</h2>
      </div>
    </div>
    <div class="note-banner">🍋 ${esc(menu.dressing_note)}</div>
    <div class="grid">
      ${menu.dressing_options.map(dr => `
      <article class="card">
        <img class="card-img" src="${esc(dr.image)}" alt="${esc(dr.name)} dressing" loading="lazy">
        <div class="card-body">
          <div class="card-title">${esc(dr.name)}</div>
          <div class="card-desc">Serving: ${esc(dr.serving)}</div>
          <div class="price-row">
            <div class="price-chip"><span>${esc(dr.price)}</span></div>
          </div>
        </div>
      </article>`).join('')}
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Pre-Order &amp; Hygiene</div>
        <h2>Frequently Asked Questions</h2>
      </div>
    </div>
    <div class="faq-list">
      ${faqLd.mainEntity.map(q => `
      <div class="faq-item">
        <h3>${esc(q.name)}</h3>
        <p>${esc(q.acceptedAnswer.text)}</p>
      </div>`).join('')}
    </div>
  </main>
  ${renderFooter()}
</body>
</html>`;

  fs.writeFileSync(path.join(ROOT, 'menu.html'), html, 'utf8');
  console.log('Generated menu.html');
}

// ── 2. Generate individual /menu/{slug}.html pages ──
function buildMenuSubpages() {
  const items = [];

  for (const c of menu.fresh_fruit_combos) {
    items.push({
      slug: c.slug,
      id: c.id,
      category: 'Fresh Fruit Combo',
      name: `${c.name} Cut Fruit Combo`,
      shortName: c.name,
      description: `Freshly cut ${c.ingredients.join(', ')} prepared to pre-order in hygienic 250 g and 500 g tubs.`,
      image: c.image,
      alt: c.alt,
      details: [
        `Ingredients: ${c.ingredients.join(', ')}`,
        'Sizes: 250 g (₹' + c.sizes[0].price + ') and 500 g (₹' + c.sizes[1].price + ')',
        'Zero preservatives, triple-washed & ozone-purified'
      ],
      offers: c.sizes.map(s => ({ label: s.label, price: s.price })),
      note: 'Customize with protein, fresh fruit, or dry fruit add-ons in our Bowl Builder.'
    });
  }

  for (const s of menu.fresh_salads) {
    items.push({
      slug: s.slug,
      id: s.id,
      category: 'Fresh Salad',
      name: `${s.name} Salad`,
      shortName: s.name,
      description: `${s.description} Available in Regular (200 g) and Large (300 g).`,
      image: s.image,
      alt: s.alt,
      details: [
        s.description,
        'Sizes: Regular 200 g (₹' + s.sizes[0].price + ') and Large 300 g (₹' + s.sizes[1].price + ')',
        menu.salad_note
      ],
      offers: s.sizes.map(sz => ({ label: sz.label, price: sz.price })),
      note: menu.salad_note
    });
  }

  items.push({
    slug: 'overnight-oats',
    id: 'oats-regular',
    category: 'Overnight Oats',
    name: 'Overnight Oats',
    shortName: 'Overnight Oats',
    description: `Creamy chilled overnight oats made with ${menu.oats_base_ingredients.join(', ')}. Available in Regular (200 ml) and Large (400 ml).`,
    image: '/images/menu/overnight-oats/01-hero.png',
    alt: 'Overnight Oats with chia seeds, honey, and mixed seeds',
    details: [
      `Base ingredients: ${menu.oats_base_ingredients.join(', ')}`,
      'Regular (200 ml): ₹50 · Large (400 ml): ₹90',
      'Prepared fresh overnight for morning pre-order delivery'
    ],
    offers: menu.overnight_oats.map(o => ({ label: o.portion, price: o.price })),
    note: 'Add fresh fruit (25 g) or dry fruit & nuts (10 g) in the Bowl Builder.'
  });

  const menuDir = path.join(ROOT, 'menu');
  if (!fs.existsSync(menuDir)) fs.mkdirSync(menuDir, { recursive: true });

  for (const item of items) {
    const url = `https://www.fruitflex.in/menu/${item.slug}`;
    const productLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: item.name,
      description: item.description,
      image: `https://www.fruitflex.in${item.image}`,
      brand: { '@type': 'Brand', name: 'FruitFlex' },
      offers: item.offers.map(o => ({
        '@type': 'Offer',
        name: o.label,
        priceCurrency: 'INR',
        price: o.price,
        availability: 'https://schema.org/InStock',
        url
      }))
    };

    const faqLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `What sizes and prices are available for ${item.shortName}?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.offers.map(o => `${o.label}: ₹${o.price}`).join(' | ') + '.'
          }
        },
        {
          '@type': 'Question',
          name: `How is ${item.shortName} prepared and delivered in Bengaluru?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Prepared fresh to pre-order in small morning batches at our Yelahanka hub using triple-washed produce, with Monday–Saturday morning delivery slots across Bengaluru.'
          }
        }
      ]
    };

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>${esc(item.name)} | FruitFlex Daily Fresh Menu</title>
  <meta name="description" content="${esc(item.description)}">
  <link rel="canonical" href="${url}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script type="application/ld+json">${JSON.stringify(productLd)}</script>
  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
  <style>${SHARED_CSS}</style>
</head>
<body>
  ${renderHeader('/menu')}
  <main class="container">
    <div style="margin-bottom:16px;font-size:13px;font-weight:700;opacity:0.75;">
      <a href="/menu">← Back to Daily Fresh Menu</a>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:28px;align-items:start;">
      <div style="background:var(--surface);border:1px solid var(--border);border-radius:24px;overflow:hidden;">
        <img src="${esc(item.image)}" alt="${esc(item.alt)}" style="width:100%;aspect-ratio:4/5;object-fit:cover;display:block;">
      </div>
      <div>
        <div class="eyebrow">${esc(item.category)} · ${esc(tagline)}</div>
        <h1>${esc(item.name)}</h1>
        <p class="lead">${esc(item.description)}</p>
        <div class="price-row" style="margin:20px 0;">
          ${item.offers.map(o => `<div class="price-chip" style="font-size:14px;padding:10px 14px;">${esc(o.label)}: <span>₹${o.price}</span></div>`).join('')}
        </div>
        <div class="note-banner">${esc(item.note)}</div>
        <ul style="margin:14px 0 24px 18px;display:grid;gap:8px;font-size:14px;">
          ${item.details.map(d => `<li>${esc(d)}</li>`).join('')}
        </ul>
        <div style="display:flex;flex-wrap:wrap;gap:12px;">
          <a href="/builder?base=${esc(item.id)}" class="cta-papaya">Customize in Bowl Builder →</a>
          <a href="/menu" class="cta-outline">Full Fresh Menu</a>
        </div>
      </div>
    </div>

    <div class="section-head">
      <div>
        <div class="eyebrow">Questions</div>
        <h2>${esc(item.shortName)} FAQ</h2>
      </div>
    </div>
    <div class="faq-list">
      ${faqLd.mainEntity.map(q => `
      <div class="faq-item">
        <h3>${esc(q.name)}</h3>
        <p>${esc(q.acceptedAnswer.text)}</p>
      </div>`).join('')}
    </div>
  </main>
  ${renderFooter()}
</body>
</html>`;

    fs.writeFileSync(path.join(menuDir, `${item.slug}.html`), html, 'utf8');
  }
  console.log(`Generated ${items.length} /menu/* subpages.`);
}

buildMainMenuPage();
buildMenuSubpages();

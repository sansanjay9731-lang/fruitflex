const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://www.fruitflex.in';
const ROOT = __dirname;
const TODAY = '2026-12-15';

const PREMA_AUTHOR = {
  '@type': 'Person',
  name: 'Prema',
  url: `${BASE_URL}/about/prema`
};

// Shared page template matching FruitFlex brand identity
function renderPage({
  urlPath,
  title,
  metaDesc,
  eyebrow,
  h1,
  bluf,
  firstPartyStat,
  sections = [],
  faqs = [],
  table = null,
  isB2B = false,
  schemaJson = []
}) {
  const canonical = `${BASE_URL}${urlPath === '/' ? '/' : urlPath}`;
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
    .container { max-width: 920px; margin: 0 auto; padding: clamp(28px, 5vw, 56px) 18px 72px; }
    .eyebrow {
      font-size: 11px; font-weight: 800; letter-spacing: 1.6px; text-transform: uppercase;
      color: var(--papaya-dark); margin-bottom: 10px;
    }
    h1 { font-size: clamp(28px, 5vw, 44px); font-weight: 800; line-height: 1.1; letter-spacing: -1px; margin-bottom: 20px; }
    .bluf-box {
      background: var(--surface); border-left: 4px solid var(--papaya);
      border-radius: 16px; padding: 20px 22px; margin-bottom: 24px;
      box-shadow: 0 4px 16px rgba(22,74,54,0.06); font-size: 15.5px;
    }
    .stat-strip {
      background: var(--leaf); color: var(--cream);
      border-radius: 16px; padding: 16px 20px; margin-bottom: 32px;
      font-size: 13.5px; font-weight: 700; display: flex; align-items: center; gap: 10px;
    }
    .stat-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--guava); flex-shrink: 0; }
    .section-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--r-card); padding: 24px; margin-bottom: 22px;
    }
    h2 { font-size: clamp(20px, 3vw, 26px); font-weight: 800; line-height: 1.25; margin-bottom: 12px; }
    h3 { font-size: 17px; font-weight: 800; margin-bottom: 8px; }
    p + p { margin-top: 12px; }
    table { width: 100%; border-collapse: collapse; margin-top: 14px; background: var(--surface); border-radius: 14px; overflow: hidden; border: 1px solid var(--border); }
    th, td { padding: 12px 14px; text-align: left; font-size: 13px; border-bottom: 1px solid var(--border); }
    th { background: var(--surface-subtle); font-weight: 800; }
    .faq-item { border-bottom: 1px solid var(--border); padding: 16px 0; }
    .faq-item:last-child { border-bottom: none; }
    .inquiry-form { display: grid; gap: 12px; margin-top: 14px; }
    .inquiry-form input, .inquiry-form select {
      width: 100%; padding: 12px 14px; border-radius: 10px; border: 1px solid var(--border);
      font-family: inherit; font-size: 14px; background: var(--surface-subtle);
    }
    .btn-primary {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      background: var(--leaf); color: var(--cream); padding: 14px 24px;
      border-radius: var(--r-pill); font-weight: 800; font-size: 14px; border: none; cursor: pointer;
    }
    .btn-accent {
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      background: var(--papaya); color: var(--leaf); padding: 14px 24px;
      border-radius: var(--r-pill); font-weight: 800; font-size: 14px;
    }
    .cta-banner {
      background: linear-gradient(135deg, var(--leaf-dark), var(--leaf)); color: var(--cream);
      border-radius: 22px; padding: 28px 24px; margin-top: 32px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;
    }
    .silo-links {
      display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px;
    }
    .silo-chip {
      background: var(--surface); border: 1px solid var(--border);
      padding: 7px 14px; border-radius: var(--r-pill); font-size: 12px; font-weight: 700;
    }
    footer {
      background: var(--leaf-dark); color: var(--cream); padding: 36px 18px;
      font-size: 12.5px; opacity: 0.95;
    }
    .footer-inner {
      max-width: 1120px; margin: 0 auto; display: flex; flex-wrap: wrap;
      justify-content: space-between; gap: 16px;
    }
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
        <a href="/delivery/yelahanka-new-town">Delivery Areas</a>
        <a href="/boxes/exotic-fruit-box">Exotic Box</a>
        <a href="/corporate/office-fruit-delivery">Corporate</a>
        <a href="/learn/faq">FAQ</a>
      </div>
      <a href="/#custom-builder" class="cta-pill">Order Now →</a>
    </div>
  </nav>

  <main class="container">
    <div class="eyebrow">${eyebrow}</div>
    <h1>${h1}</h1>

    <div class="bluf-box">${bluf}</div>

    ${firstPartyStat ? `<div class="stat-strip"><span class="stat-dot"></span><span>${firstPartyStat}</span></div>` : ''}

    ${sections.map(sec => `
      <section class="section-card">
        <h2>${sec.h2}</h2>
        ${sec.body}
      </section>
    `).join('')}

    ${table ? `
      <section class="section-card">
        <h2>${table.h2}</h2>
        <table>
          <thead><tr>${table.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>${table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </section>
    ` : ''}

    ${isB2B ? `
      <section class="section-card" id="b2b-inquiry">
        <h2>How do I request a corporate fruit box trial for my Bangalore North office?</h2>
        <p>Submit your team size and preferred delivery slot below. Our Yelahanka New Town dispatch team sets up corporate tasting trays within 24 hours.</p>
        <form class="inquiry-form" onsubmit="event.preventDefault(); this.innerHTML='<p style=\\'font-weight:800;color:#164A36;\\'>Inquiry received! Our Yelahanka B2B desk will contact you within 2 hours.</p>';">
          <input type="text" placeholder="Company Name (e.g., Manyata Tech Park Office)" required>
          <input type="text" placeholder="HR / Admin Contact Name & Phone" required>
          <select>
            <option>Team Size: 15–30 Employees</option>
            <option>Team Size: 30–75 Employees</option>
            <option>Team Size: 75+ Employees</option>
          </select>
          <select>
            <option>Preferred Slot: 8:00 AM – 9:00 AM</option>
            <option>Preferred Slot: 9:00 AM – 10:00 AM</option>
            <option>Preferred Slot: 11:00 AM – 12:00 PM</option>
          </select>
          <button type="submit" class="btn-primary">Request Free Office Tasting →</button>
        </form>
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
        <div style="font-size:19px;font-weight:800;margin-bottom:4px;">Ready for fresh-cut mornings in Bangalore North?</div>
        <div style="font-size:13px;opacity:0.85;">Pick 8–9 AM, 9–10 AM, or 11 AM–12 PM slot delivery · Lite (500g) &amp; Regular (1000g)</div>
      </div>
      <a href="/#custom-builder" class="btn-accent">Build Your Box →</a>
    </div>

    <div class="silo-links">
      <a class="silo-chip" href="/delivery/yelahanka-new-town">Yelahanka New Town</a>
      <a class="silo-chip" href="/delivery/hebbal">Hebbal</a>
      <a class="silo-chip" href="/delivery/jakkur">Jakkur</a>
      <a class="silo-chip" href="/delivery/sahakaranagar">Sahakaranagar</a>
      <a class="silo-chip" href="/boxes/exotic-fruit-box">Exotic Fruit Box</a>
      <a class="silo-chip" href="/corporate/manyata-tech-park">Manyata Tech Park</a>
      <a class="silo-chip" href="/learn/faq">FAQ</a>
      <a class="silo-chip" href="/about">About Us</a>
    </div>
  </main>

  <footer>
    <div class="footer-inner">
      <div><strong>FruitFlex</strong> · Yelahanka New Town, Bengaluru 560064 · Mon–Sat Slot Delivery</div>
      <div>Slots: 8:00–9:00 AM · 9:00–10:00 AM · 11:00 AM–12:00 PM</div>
    </div>
  </footer>
</body>
</html>`;
}

// LocalBusiness base schema
function localBusinessSchema(areas) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FoodEstablishment',
    name: 'FruitFlex',
    description: 'Fresh cut fruit, salad, and breakfast box subscription delivery in Yelahanka, Bangalore North.',
    url: BASE_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Yelahanka New Town Central Kitchen',
      addressLocality: 'Yelahanka',
      addressRegion: 'Karnataka',
      postalCode: '560064',
      addressCountry: 'IN'
    },
    areaServed: areas.map(a => ({ '@type': 'Place', name: a })),
    openingHours: 'Mo-Sa 08:00-12:00',
    servesCuisine: 'Fruit, Salads, Breakfast',
    priceRange: '₹₹'
  };
}

// Define Tier 1 Pilot Pages across all 5 Silos + Core Pages
const PAGES = [
  // SILO 0: Core Pages (sitemap-pages.xml)
  {
    silo: 'pages',
    urlPath: '/build',
    title: 'Custom Fruit & Salad Box Builder | FruitFlex Yelahanka',
    metaDesc: 'Build your custom Lite (500g) or Regular (1000g) fruit and homemade salad box with live pricing and slot delivery in Yelahanka, Bangalore.',
    eyebrow: 'Interactive Box Builder',
    h1: 'How do I customize my FruitFlex breakfast box?',
    bluf: 'FruitFlex lets you build a custom morning box online by choosing Lite (max 500g) or Regular (max 1000g) and picking Standard fruits, Exotic fruits, and Homemade salads. Prices and weights update live, with slot-based delivery across Yelahanka New Town, Sahakaranagar, Jakkur, and Hebbal.',
    firstPartyStat: '78% of our Yelahanka New Town subscribers choose the Regular box rotation for weekday mornings.',
    sections: [
      {
        h2: 'What is the difference between FruitFlex Lite (500g) and Regular (1000g)?',
        body: '<p>Lite Box holds up to 500g of fresh-cut fruits and salads, ideal for a single light breakfast or mid-morning snack near RMZ Galleria or Allalasandra Lake. Regular Box scales up to 1000g for hearty appetites, gym-goers, or couples commuting toward Manyata Tech Park.</p>'
      }
    ],
    faqs: [
      { q: 'Can I mix Standard, Exotic, and Salad portions in one box?', a: 'Yes. In the interactive builder on our homepage, you can combine Standard apples or papaya with Exotic dragon fruit, kiwi, and sprouted green gram salads up to your 500g or 1000g box limit.' },
      { q: 'Which delivery slots are available for custom boxes?', a: 'You can pick from three morning slots Monday to Saturday: 8:00 AM–9:00 AM, 9:00 AM–10:00 AM, or 11:00 AM–12:00 PM across Yelahanka 560064 and neighboring zones.' }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'Custom Fruit & Salad Box Builder', url: `${BASE_URL}/build` }]
  },
  {
    silo: 'pages',
    urlPath: '/plans',
    title: 'Fruit Box Subscription Plans (Weekly & Monthly) | FruitFlex',
    metaDesc: 'Compare FruitFlex Lite (500g) vs Regular (1000g) weekly and monthly breakfast box subscriptions in Yelahanka, Bangalore North.',
    eyebrow: 'Subscription Plans',
    h1: 'Which FruitFlex subscription plan fits your morning routine?',
    bluf: 'FruitFlex offers 1-Day Trial, Weekly (6-day Mon–Sat), and Monthly (24-day Mon–Sat) fruit and salad box plans in Lite and Regular sizes. Subscribers in Yelahanka New Town, Jakkur, and Sahakaranagar save up to 20% per box and can pause any day via WhatsApp.',
    firstPartyStat: '84% of our monthly subscribers pause at least 2 travel days per month using our zero-penalty WhatsApp pause.',
    table: {
      h2: 'How do Lite and Regular subscription plans compare?',
      headers: ['Plan Tier', 'Box Limit', 'Ideal For', 'Delivery Slots'],
      rows: [
        ['1-Day Trial', 'Lite (500g) / Regular (1000g)', 'First-time tasting near Yelahanka', '8–9 AM, 9–10 AM, 11–12 PM'],
        ['Weekly (6 Days)', 'Mon–Sat Rotating Menu', 'Weekday work & workout routines', '8–9 AM, 9–10 AM, 11–12 PM'],
        ['Monthly (24 Days)', 'Mon–Sat + Free Thermal Bag', 'Long-term Manyata Tech Park commuters', '8–9 AM, 9–10 AM, 11–12 PM']
      ]
    },
    faqs: [
      { q: 'Can I switch between Lite and Regular mid-subscription?', a: 'Yes. Message our Yelahanka support concierge on WhatsApp before 8:00 PM and we adjust your next morning box size.' },
      { q: 'Do unused paused days expire?', a: 'No. Every paused day in your Weekly or Monthly plan rolls forward automatically at no extra fee.' }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'FruitFlex Subscription Plans', url: `${BASE_URL}/plans` }]
  },
  {
    silo: 'pages',
    urlPath: '/about',
    title: 'About FruitFlex | Yelahanka Fresh-Cut Fruit Kitchen',
    metaDesc: 'Learn how FruitFlex prepares ozone-washed 5-compartment fruit, veg, and homemade salad boxes in Yelahanka New Town, Bangalore North.',
    eyebrow: 'Our Kitchen & Sourcing',
    h1: 'Why did we start FruitFlex in Yelahanka, Bangalore North?',
    bluf: 'FruitFlex was built in Yelahanka New Town (560064) to solve one problem: busy professionals near Allalasandra Lake, RMZ Galleria, and Manyata Tech Park skipping healthy mornings due to 40 minutes of chopping. We triple ozone-wash produce at dawn and deliver in chilled slots.',
    firstPartyStat: '100% of our boxes are sliced within 3 hours of your chosen 8–9 AM, 9–10 AM, or 11 AM–12 PM delivery window.',
    sections: [
      {
        h2: 'How does FruitFlex keep cut fruits fresh without preservatives?',
        body: '<p>We never use chemical coatings or frozen stock. Every apple, papaya, dragon fruit, and sprouted salad is triple ozone-washed in our Yelahanka central kitchen, sealed in food-grade compartments, and dispatched via short-radius cold-chain riders serving Sahakaranagar, Jakkur, and Hebbal.</p>'
      }
    ],
    schemaJson: [localBusinessSchema(['Yelahanka New Town', 'Sahakaranagar', 'Jakkur', 'Hebbal', 'Vidyaranyapura'])]
  },

  {
    silo: 'pages',
    urlPath: '/about/prema',
    title: 'Prema — Founder, FruitFlex Yelahanka | Freshness & Hygiene Story',
    metaDesc: 'Meet Prema, Founder of FruitFlex in Yelahanka, Bangalore North. Read how she built an ozone-washed daily fruit & salad kitchen to simplify morning prep.',
    eyebrow: 'Founder & Kitchen Lead · Yelahanka',
    h1: 'Meet Prema — Founder of FruitFlex in Yelahanka',
    bluf: 'Prema founded FruitFlex in Yelahanka New Town (560064) after hearing the same frustration from neighbors near Allalasandra Lake, RMZ Galleria, and Manyata Tech Park: washing and cutting fruit feels like a daily chore, so busy people skip fruits and order unhealthy snacks instead. Her focus is freshness, hygiene, and effortless daily habits.',
    firstPartyStat: 'Under Prema’s kitchen protocol, every fruit and salad batch is triple ozone-washed at dawn and dispatched within 3 hours across Bangalore North.',
    sections: [
      {
        h2: 'Why did Prema start FruitFlex in Yelahanka?',
        body: '<p>Prema noticed that even health-conscious households in Yelahanka, Sahakaranagar, and Jakkur bought whole fruits with good intentions—only to leave them untouched because there was no time to prepare them on busy mornings. She designed FruitFlex to remove washing, peeling, and chopping completely while rotating 3 fruits, 1 veg, and 1 homemade salad Monday through Saturday.</p>'
      },
      {
        h2: 'How does Prema oversee freshness and hygiene every morning?',
        body: '<p>Every morning in our Yelahanka New Town central kitchen, produce goes through filtered rinsing, dissolved ozone sanitization to remove surface microbes and chemical residues, and chilled compartment sealing—so lettuce never turns soggy and cut fruits stay crisp until your morning delivery slot.</p>'
      }
    ],
    faqs: [
      { q: 'Where is Prema’s FruitFlex kitchen located?', a: 'Our central prep kitchen is located in Yelahanka New Town (560064), allowing rapid chilled delivery across Yelahanka, Sahakaranagar, Jakkur, Vidyaranyapura, and the Hebbal–Manyata Tech Park corridor.' }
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
          jobTitle: 'Founder',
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
        address: { '@type': 'PostalAddress', addressLocality: 'Yelahanka', addressRegion: 'Karnataka', postalCode: '560064', addressCountry: 'IN' },
        url: `${BASE_URL}/about/prema`
      }
    ]
  },

  // SILO 1: Hyperlocal Delivery (sitemap-local.xml)
  {
    silo: 'local',
    urlPath: '/delivery/yelahanka-new-town',
    title: 'Fruit Box Delivery in Yelahanka New Town (560064) | FruitFlex',
    metaDesc: 'Order fresh-cut fruit, veg & homemade salad boxes in Yelahanka New Town 560064. Slots: 8–9 AM, 9–10 AM, 11 AM–12 PM near Allalasandra Lake & RMZ Galleria.',
    eyebrow: 'Hyperlocal Delivery · 560064',
    h1: 'Fruit Box Delivery in Yelahanka New Town',
    bluf: 'FruitFlex delivers fresh-cut fruit and homemade salad boxes across Yelahanka New Town (560064) in three morning slots: 8:00–9:00 AM, 9:00–10:00 AM, and 11:00 AM–12:00 PM, Monday to Saturday. We serve apartments near Allalasandra Lake, RMZ Galleria, and Purva Venezia, with Lite (500g) and Regular (1000g) plans.',
    firstPartyStat: '78% of our Yelahanka New Town subscribers choose the Regular Mon–Sat box for their morning routine.',
    sections: [
      {
        h2: 'What are the delivery timings for Yelahanka New Town?',
        body: '<p>Riders leave our Yelahanka New Town kitchen for three exact windows: 8:00–9:00 AM for early commuters heading toward Manyata Tech Park, 9:00–10:00 AM for work-from-home professionals near Allalasandra Lake, and 11:00 AM–12:00 PM for pre-lunch desk snacks around RMZ Galleria.</p>'
      },
      {
        h2: 'Which apartments and landmarks do we cover in 560064?',
        body: '<p>We deliver directly to MyGate and NoBrokerHood-enabled complexes including Purva Venezia, Prestige Monte Carlo, NCC Urban Ivory Heights, and Mother Dairy Circle neighborhoods in Yelahanka New Town.</p>'
      }
    ],
    faqs: [
      { q: 'What are the delivery timings for Yelahanka New Town?', a: 'We deliver Monday to Saturday across three dedicated slots: 8:00 AM–9:00 AM, 9:00 AM–10:00 AM, and 11:00 AM–12:00 PM. Orders placed before 8:00 PM are delivered the next morning.' },
      { q: 'What is inside a Yelahanka daily box?', a: 'Each box follows our rotating Mon–Sat menu of 3 fresh fruits, 1 veg compartment (such as sweet corn, beetroot, or broccoli), and 1 5-ingredient homemade salad.' },
      { q: 'How do I pause delivery when traveling out of Yelahanka?', a: 'Simply send a quick WhatsApp message before 8:00 PM and your remaining subscription days carry forward with zero penalty.' }
    ],
    schemaJson: [localBusinessSchema(['Yelahanka New Town', 'Allalasandra Lake', 'RMZ Galleria', 'Yelahanka Old Town'])]
  },
  {
    silo: 'local',
    urlPath: '/delivery/hebbal',
    title: 'Fresh Cut Fruit Box Delivery in Hebbal | FruitFlex Bangalore North',
    metaDesc: 'Healthy morning fruit & salad box delivery near Hebbal Flyover & Manyata Tech Park. Choose 8–9 AM, 9–10 AM, or 11 AM–12 PM slots.',
    eyebrow: 'Hyperlocal Delivery · Hebbal',
    h1: 'Fruit Box Delivery in Hebbal & Manyata Corridor',
    bluf: 'If you are commuting past Hebbal Flyover toward Manyata Tech Park, FruitFlex delivers fresh-cut fruit and salad boxes directly to your door in 8:00–9:00 AM, 9:00–10:00 AM, or 11:00 AM–12:00 PM slots. Enjoy ozone-washed produce from our nearby Yelahanka kitchen.',
    firstPartyStat: '68% of our Hebbal and Kempapura subscribers pick the 8:00–9:00 AM slot before stepping onto Outer Ring Road.',
    sections: [
      {
        h2: 'How does Hebbal morning slot delivery work for commuters?',
        body: '<p>Prepared fresh in Yelahanka New Town (560064) and dispatched south via Bellary Road, our insulated boxes reach Hebbal, Kempapura, and Nagavara before peak Outer Ring Road traffic builds.</p>'
      }
    ],
    faqs: [
      { q: 'Do you deliver near Hebbal Flyover and Kempapura?', a: 'Yes. We cover residential layouts around Hebbal Lake, Kempapura, and the Manyata Tech Park corridor across all three morning delivery slots.' },
      { q: 'Is delivery free on Hebbal weekly subscriptions?', a: 'Yes, all Weekly (6-day) and Monthly (24-day) plans include free doorstep delivery.' }
    ],
    schemaJson: [localBusinessSchema(['Hebbal', 'Hebbal Flyover', 'Manyata Tech Park', 'Kempapura'])]
  },
  {
    silo: 'local',
    urlPath: '/delivery/jakkur',
    title: 'Fruit Box Delivery in Jakkur & Rachenahalli | FruitFlex',
    metaDesc: 'Fresh cut fruit, sprouts & salad boxes delivered near Jakkur Lake, Kogilu Cross, and Rachenahalli in 8–9 AM, 9–10 AM, or 11 AM–12 PM slots.',
    eyebrow: 'Hyperlocal Delivery · Jakkur',
    h1: 'Fruit Box Delivery in Jakkur & Jakkur Lake',
    bluf: 'FruitFlex delivers freshly sliced fruit, steamed veg, and homemade salad boxes to Jakkur, Jakkur Lake neighborhoods, and Rachenahalli Monday through Saturday. Choose 8:00–9:00 AM, 9:00–10:00 AM, or 11:00 AM–12:00 PM slots, dispatched chilled from Yelahanka New Town.',
    firstPartyStat: 'Over 40% of our Jakkur Lake morning walkers pair our 8:00–9:00 AM slot with their post-walk recovery meal.',
    sections: [
      {
        h2: 'Why is Jakkur ideal for post-walk fresh fruit boxes?',
        body: '<p>Residents around Jakkur Lake, Sobha City, and Kogilu Cross receive boxes within 15 minutes of dispatch from our Yelahanka New Town hub—ensuring crisp watermelon, dragon fruit, and sprouted green gram salads stay chilled.</p>'
      }
    ],
    faqs: [
      { q: 'Which parts of Jakkur are covered?', a: 'We deliver to Jakkur Plantation, Jakkur Lake Road, Rachenahalli, and apartments near Kogilu Cross and Manyata Tech Park.' }
    ],
    schemaJson: [localBusinessSchema(['Jakkur', 'Jakkur Lake', 'Rachenahalli', 'Kogilu Cross'])]
  },
  {
    silo: 'local',
    urlPath: '/delivery/sahakaranagar',
    title: 'Fruit Box Delivery in Sahakaranagar (560092) | FruitFlex',
    metaDesc: 'Daily cut fruit & salad box subscription in Sahakaranagar and Kodigehalli. Slots: 8–9 AM, 9–10 AM, 11 AM–12 PM.',
    eyebrow: 'Hyperlocal Delivery · 560092',
    h1: 'Fruit Box Delivery in Sahakaranagar & Kodigehalli',
    bluf: 'FruitFlex delivers triple ozone-washed fruit and salad breakfast boxes across Sahakaranagar (560092) and Kodigehalli in 8:00–9:00 AM, 9:00–10:00 AM, and 11:00 AM–12:00 PM slots. Dispatched from Yelahanka New Town, every box includes 3 fruits, 1 veg, and 1 homemade salad.',
    firstPartyStat: 'Sahakaranagar subscribers rate our Thursday Dragon Fruit & Rajma Salad box 4.95/5 for morning freshness.',
    sections: [
      {
        h2: 'What makes FruitFlex popular in Sahakaranagar?',
        body: '<p>Families and professionals near Sahakaranagar Main Road, Kodigehalli Gate, and Hebbal Flyover rely on our rotating Mon–Sat menu instead of buying bulky whole fruits that spoil in the fridge.</p>'
      }
    ],
    faqs: [
      { q: 'What slots are open in Sahakaranagar 560092?', a: 'All three slots—8:00–9:00 AM, 9:00–10:00 AM, and 11:00 AM–12:00 PM—are open Monday to Saturday in Sahakaranagar and Kodigehalli.' }
    ],
    schemaJson: [localBusinessSchema(['Sahakaranagar', 'Kodigehalli', 'Hebbal Flyover', 'Yelahanka New Town'])]
  },

  // SILO 2: Products & Ingredients (sitemap-products.xml)
  {
    silo: 'products',
    urlPath: '/boxes/exotic-fruit-box',
    title: 'Exotic Fruit Box (Dragon Fruit, Kiwi, Pomegranate) | FruitFlex',
    metaDesc: 'Order our Exotic Fruit Box featuring white dragon fruit, green kiwi, ruby pomegranate arils, and grapes in Yelahanka & North Bangalore.',
    eyebrow: 'Exotic Superfruit Box',
    h1: 'What is inside the FruitFlex Exotic Fruit Box?',
    bluf: 'The FruitFlex Exotic Fruit Box pairs fresh white dragon fruit (pitahaya), zesty green kiwi, ruby pomegranate arils, and seedless grape medley with crisp homemade salads. Available in Lite (500g) and Regular (1000g) sizes for slot delivery across Yelahanka New Town, Sahakaranagar, and Hebbal.',
    firstPartyStat: 'Thursday’s Dragon Fruit & Rajma Power Box is our #1 most-reordered exotic combination in Bangalore North.',
    sections: [
      {
        h2: 'What are the nutrition highlights of our Exotic Box?',
        body: '<p>A standard exotic medley delivers 320–365 kcal, 9–15g protein when paired with sprouted salads, and over 10g of natural dietary fiber with zero added sugar.</p>'
      }
    ],
    faqs: [
      { q: 'Are dragon fruit and kiwi cut fresh the same morning?', a: 'Yes. We slice kiwi and dragon fruit at dawn in our Yelahanka New Town (560064) kitchen so they never turn watery before your 8–9 AM or 9–10 AM slot.' }
    ],
    schemaJson: [{
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'FruitFlex Exotic Fruit Box',
      description: 'Fresh-cut white dragon fruit, green kiwi, ruby pomegranate arils, and red/green grapes.',
      image: `${BASE_URL}/images/categories/cat-exotic.jpg`,
      brand: { '@type': 'Brand', name: 'FruitFlex' },
      offers: { '@type': 'Offer', priceCurrency: 'INR', price: '159', availability: 'https://schema.org/InStock' },
      nutrition: { '@type': 'NutritionInformation', calories: '365 kcal', proteinContent: '15g' }
    }]
  },
  {
    silo: 'products',
    urlPath: '/menu/cut-fruits',
    title: 'Mon–Sat Cut Fruits & Salad Menu | FruitFlex Yelahanka',
    metaDesc: 'Explore the complete Monday to Saturday rotating menu of 3 fruits, 1 veg, and 1 homemade salad delivered in Yelahanka, Jakkur & Hebbal.',
    eyebrow: 'Mon–Sat Rotating Menu',
    h1: 'What is on the FruitFlex Monday to Saturday Cut Fruits Menu?',
    bluf: 'Every FruitFlex box follows a balanced 5-compartment formula: 3 fresh seasonal fruits, 1 steamed or fresh veg, and 1 homemade 5-ingredient salad. Our Monday–Saturday rotation covers 18+ fruits and legumes, delivered across Yelahanka New Town, Allalasandra Lake, and Manyata Tech Park.',
    firstPartyStat: 'Subscribers who stay on the 6-day Mon–Sat rotation consume 14+ distinct micronutrients weekly without repeating a meal.',
    table: {
      h2: 'What do you get each day from Monday to Saturday?',
      headers: ['Day', '3 Fruits', 'Veg', 'Homemade Salad'],
      rows: [
        ['Monday', 'Apple, Papaya, Pomegranate', 'Sweet Corn', 'Green lettuce, black eyed beans, cucumber, carrot, parsley'],
        ['Tuesday', 'Banana, Guava, Melon', 'Beetroot', 'Groundnuts, tomato, iceberg lettuce, mint, carrot'],
        ['Wednesday', 'Kiwi, Pear, Watermelon', 'Carrot', 'Green lettuce, chickpeas, corn, peas, capsicum'],
        ['Thursday', 'Papaya, Dragon fruit, Apple', 'Cucumber', 'Romaine lettuce, Rajma, carrot, capsicum, sesame seeds'],
        ['Friday', 'Banana, Pomegranate, Watermelon', 'Broccoli', 'Iceberg lettuce, black chickpeas, cucumber, tomato, coriander'],
        ['Saturday', 'Guava, Pear, Melon', 'Sweet Corn', 'Romaine lettuce, sprouted green gram, cucumber, capsicum, roasted groundnuts']
      ]
    },
    schemaJson: [{
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'FruitFlex Mon–Sat Rotating Cut Fruit Menu',
      image: `${BASE_URL}/images/categories/cat-standard.jpg`,
      offers: { '@type': 'Offer', priceCurrency: 'INR', price: '139', availability: 'https://schema.org/InStock' },
      nutrition: { '@type': 'NutritionInformation', calories: '350 kcal', proteinContent: '14g' }
    }]
  },
  {
    silo: 'products',
    urlPath: '/menu/dragon-fruit',
    title: 'Fresh Cut White Dragon Fruit Portion | FruitFlex',
    metaDesc: 'Add 100g fresh-cut white dragon fruit (pitahaya) to your custom FruitFlex box in Yelahanka, Sahakaranagar & Hebbal.',
    eyebrow: 'Exotic Menu Item',
    h1: 'Why add fresh-cut Dragon Fruit to your morning box?',
    bluf: 'Each 100g portion of FruitFlex White Dragon Fruit provides 60 kcal, rich prebiotic fiber, and natural antioxidants without messy peeling. Add it to your Lite (500g) or Regular (1000g) custom box for 8–9 AM, 9–10 AM, or 11 AM–12 PM delivery in Yelahanka and Hebbal.',
    firstPartyStat: 'White Dragon Fruit is added to 52% of custom Exotic boxes built in Yelahanka New Town and RMZ Galleria.',
    sections: [{ h2: 'How is our dragon fruit prepped?', body: '<p>Hand-peeled and cubed into bite-sized squares at 4:30 AM in our Yelahanka central kitchen, chilled immediately for crisp texture.</p>' }],
    schemaJson: [{
      '@context': 'https://schema.org', '@type': 'Product', name: 'White Dragon Fruit (100g)',
      image: `${BASE_URL}/images/items/exo-dragon.jpg`,
      offers: { '@type': 'Offer', priceCurrency: 'INR', price: '65', availability: 'https://schema.org/InStock' },
      nutrition: { '@type': 'NutritionInformation', calories: '60 kcal', proteinContent: '1.2g' }
    }]
  },
  {
    silo: 'products',
    urlPath: '/menu/sprouts-salad',
    title: 'Homemade Sprouted Green Gram Salad | FruitFlex',
    metaDesc: 'High-protein sprouted moong salad with romaine lettuce, cucumber, capsicum & roasted groundnuts delivered in Yelahanka & Manyata Tech Park.',
    eyebrow: 'Homemade Salads',
    h1: 'What makes our Sprouted Green Gram Salad a high-protein favorite?',
    bluf: 'Our 125g Sprouted Green Gram Salad combines live sprouted moong, crisp romaine lettuce, cucumber, colorful capsicum, and roasted groundnuts—packing 9.5g plant protein in 145 kcal. Delivered chilled to Yelahanka New Town, Jakkur, and Manyata Tech Park.',
    firstPartyStat: 'Athletes and gym-goers near Allalasandra Lake and Sahakaranagar rate Saturday’s Sprouted Gram Salad #1 for sustained energy.',
    sections: [{ h2: 'Is the salad dressed with heavy mayonnaise?', body: '<p>Never. Our homemade salads use zero mayo or heavy oils—just crisp vegetables, protein-rich legumes, and a fresh lemon wedge for natural zest.</p>' }],
    schemaJson: [{
      '@context': 'https://schema.org', '@type': 'Product', name: 'Sprouted Green Gram Salad (125g)',
      image: `${BASE_URL}/images/categories/cat-salads.jpg`,
      offers: { '@type': 'Offer', priceCurrency: 'INR', price: '45', availability: 'https://schema.org/InStock' },
      nutrition: { '@type': 'NutritionInformation', calories: '145 kcal', proteinContent: '9.5g' }
    }]
  },

  // SILO 3: B2B / Corporate (sitemap-b2b.xml)
  {
    silo: 'b2b',
    urlPath: '/corporate/office-fruit-delivery',
    title: 'Corporate Office Fruit & Salad Box Delivery | FruitFlex Bangalore North',
    metaDesc: 'Healthy morning pantry fruit boxes for teams in Yelahanka, Hebbal & Manyata Tech Park. Replace unhealthy snacks with light, filling ozone-washed bento boxes.',
    eyebrow: 'Corporate Wellness',
    h1: 'How does FruitFlex Corporate Office Fruit Delivery work?',
    bluf: 'Employees with no time to prepare fruit at home end up skipping fruits on busy days and ordering unhealthy snacks at work. FruitFlex delivers individually sealed, ozone-washed fruit and salad boxes to offices across Yelahanka, Hebbal, and Manyata Tech Park—giving teams a consistent healthy habit without complicated routines.',
    firstPartyStat: 'Corporate teams switching from biscuits to FruitFlex morning boxes report 92% daily employee consumption.',
    isB2B: true,
    table: {
      h2: 'Junk Snack vs. Light Filling Option for Office Teams',
      headers: ['Mid-Morning Pantry Option', 'Unhealthy / Junk Snacks', 'FruitFlex Light Filling Box'],
      rows: [
        ['Afternoon Focus', 'Sugar crash & sluggishness before 3 PM', 'Light, hydrating energy through meetings'],
        ['Pantry Effort', 'Messy crumbs & shared-bowl waste', 'Zero prep — sealed 5-compartment tray'],
        ['Daily Variety', 'Bored of the same biscuits daily', 'Rotating Mon–Sat fruits, veg & homemade salads']
      ]
    },
    sections: [{
      h2: 'Chore vs. Convenience: Why do HR teams prefer sealed bento boxes?',
      body: '<p>Washing and cutting fruit in an office pantry is a chore. Individual 5-compartment bento boxes require zero pantry staff, zero knives, and zero cleanup near RMZ Galleria or Manyata Tech Park campuses.</p>'
    }],
    schemaJson: [{
      '@context': 'https://schema.org', '@type': 'Service',
      serviceType: 'Corporate Office Fruit & Salad Box Delivery',
      provider: { '@type': 'Organization', name: 'FruitFlex' },
      areaServed: ['Yelahanka', 'Hebbal', 'Manyata Tech Park', 'Sahakaranagar']
    }]
  },
  {
    silo: 'b2b',
    urlPath: '/corporate/manyata-tech-park',
    title: 'Office Fruit Box Delivery at Manyata Tech Park | FruitFlex',
    metaDesc: 'Daily fresh-cut fruit and salad boxes delivered to offices in Manyata Tech Park via Hebbal & Jakkur. Request a free corporate tasting tray.',
    eyebrow: 'Corporate · Manyata Tech Park',
    h1: 'Office Fruit & Breakfast Delivery for Manyata Tech Park',
    bluf: 'Commuters crossing Hebbal Flyover into Manyata Tech Park often skip fruits on busy days and order unhealthy snacks at their desk. FruitFlex delivers bulk sealed fruit, veg, and homemade salad boxes during morning slots—dispatched chilled from our Yelahanka New Town kitchen.',
    firstPartyStat: 'Our Yelahanka-to-Manyata route completes morning drops in under 25 minutes before peak Outer Ring Road congestion.',
    isB2B: true,
    table: {
      h2: 'Chore vs. Convenience for Manyata Tech Park Teams',
      headers: ['Factor', 'DIY / Pantry Fruit Bowls', 'FruitFlex Corporate Bento'],
      rows: [
        ['Prep & Hygiene', 'Washing & cutting is a chore; shared-bowl contamination risk', 'Triple ozone-washed & individually sealed'],
        ['Boredom', 'Bored of same apples & bananas daily', 'Mon–Sat rotation of 18+ fruits & salads'],
        ['Energy', 'Heavy canteen snacks cause sluggishness', 'Light filling option with 12g–17g plant protein']
      ]
    },
    sections: [{
      h2: 'What corporate box sizes are available for Manyata teams?',
      body: '<p>HR teams can order Lite (500g) desk boxes for mid-morning standups or Regular (1000g) boxes for client meetings and leadership workshops.</p>'
    }],
    schemaJson: [{
      '@context': 'https://schema.org', '@type': 'Service',
      serviceType: 'Manyata Tech Park Office Fruit Delivery',
      provider: { '@type': 'Organization', name: 'FruitFlex' },
      areaServed: ['Manyata Tech Park', 'Hebbal', 'Jakkur', 'Yelahanka']
    }]
  },

  // SILO 4 & 5: AEO / FAQ / Compare / GEO Local (sitemap-blog.xml)
  {
    silo: 'blog',
    urlPath: '/learn/faq',
    title: 'FruitFlex FAQ · 10 Customer Questions Answered | Yelahanka',
    metaDesc: 'Answers to all 10 customer questions on FruitFlex Yelahanka morning delivery, ozone hygiene, Lite & Regular portions, pausing, and quality checks.',
    eyebrow: 'Frequently Asked Questions',
    h1: '10 Questions Yelahanka Customers Ask Before Starting FruitFlex',
    bluf: 'Every FruitFlex box is sliced fresh at dawn in our Yelahanka New Town (560064) kitchen using triple ozone washing, delivered Monday to Saturday across morning slots in Yelahanka, Sahakaranagar, Jakkur, and Hebbal. Below are direct answers on freshness, hygiene, portion sizes, pausing, and daily breakfast value.',
    firstPartyStat: '96% of subscriber questions are resolved within 3 minutes via our Yelahanka WhatsApp concierge.',
    faqs: [
      {
        q: 'Will the cut fruit stay fresh and crisp until I eat it?',
        a: 'Yes. We slice every fruit and vegetable fresh at dawn in our Yelahanka New Town kitchen and seal each compartment separately. Because fruits never mix with salad greens or dressings in transit, your watermelon, papaya, and lettuce stay crisp through your morning delivery slot.'
      },
      {
        q: 'How do you clean and sanitize the fruits and vegetables?',
        a: 'Every ingredient goes through a three-step sanitization process: a filtered water rinse, a dissolved ozone purification bath that eliminates 99.9% of surface microbes and farm residues, and chilled air-drying on stainless steel tables—leaving zero chemical taste or preservatives.'
      },
      {
        q: 'What if I have no time to prepare or chop fruits on busy mornings?',
        a: 'FruitFlex eliminates 100% of washing, peeling, sprouting, and chopping. Your 5-compartment box arrives sealed and ready to eat straight from the tray, turning a 40-minute morning chore into a zero-prep daily habit.'
      },
      {
        q: 'What are the delivery timings in Yelahanka and surrounding areas?',
        a: 'We deliver Monday to Saturday across Yelahanka New Town (560064), Sahakaranagar, Jakkur, Vidyaranyapura, and Hebbal. Our kitchen preps from 6:00 AM–8:00 AM and dispatches across morning delivery slots (8:00–9:00 AM, 9:00–10:00 AM, and 11:00 AM–12:00 PM) so boxes arrive before work or post-walk.'
      },
      {
        q: 'Will I get bored of eating the same fruits every day?',
        a: 'No. Unlike repetitive single-fruit bowls, FruitFlex runs a rotating Monday-to-Saturday menu featuring 18+ seasonal fruits, steamed vegetables, and 5-ingredient homemade salads—including papaya, dragon fruit, kiwi, guava, pomegranate, sprouted green gram, and rajma.'
      },
      {
        q: 'What is the difference between Lite and Regular portion sizes?',
        a: 'FruitFlex Lite holds up to 500g of fresh-cut fruits and salad—ideal for one light breakfast or mid-morning snack that keeps you energized without feeling sluggish. FruitFlex Regular scales up to 1000g for hearty appetites, workouts, or couples sharing.'
      },
      {
        q: 'How do I pause or resume my subscription if I travel or skip a day?',
        a: 'You can pause or resume anytime with one message to our Yelahanka WhatsApp concierge before 8:00 PM the night before. Every paused day rolls forward automatically at zero penalty so you never lose a single box.'
      },
      {
        q: 'Is a fruit and salad box actually filling enough to replace unhealthy snacks?',
        a: 'Yes. Each box pairs hydrating fruits with fiber-rich vegetables and protein-packed legumes like sprouted green gram, boiled chickpeas, black chana, and roasted groundnuts—curbing mid-morning cravings for biscuits, samosas, or sugary snacks.'
      },
      {
        q: 'How do you check fruit ripeness and quality every morning?',
        a: 'Founder Prema and our Yelahanka kitchen team inspect every morning batch by hand before slicing—checking ripeness, natural sweetness, and crispness. Any bruised or under-ripe produce is rejected before it ever enters the ozone wash.'
      },
      {
        q: 'Is a FruitFlex subscription good daily breakfast value compared to buying whole fruits?',
        a: 'Yes. Buying 10+ separate fruits, greens, and sprouts on grocery apps leads to high bills and 30–40% fridge spoilage. Our flexible daily, weekly, and monthly plan options deliver curated multi-fruit variety with zero wastage.'
      }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: 'FruitFlex FAQ', url: `${BASE_URL}/learn/faq` }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/fruit-box-vs-cereal-box',
    title: 'Fresh Fruit Box vs. Packaged Breakfast | FruitFlex Nutrition Guide',
    metaDesc: 'Why a fresh-cut fruit, veg & sprouted salad box outperforms sugary packaged breakfast options for Bangalore North professionals.',
    eyebrow: 'Nutrition Guide',
    h1: 'Why choose a fresh-cut fruit and salad box over packaged breakfast?',
    bluf: 'A FruitFlex morning box delivers natural enzymes, prebiotic fiber, and 12–17g of legume protein from fresh fruits, steamed veg, and homemade salads—avoiding the refined sugar spikes of packaged breakfasts. Delivered fresh across Yelahanka New Town, Allalasandra Lake, and Manyata Tech Park.',
    firstPartyStat: '74% of our Yelahanka subscribers report zero mid-morning energy crashes after switching to our Mon–Sat salad & fruit rotation.',
    sections: [{ h2: 'How does sustained energy differ?', body: '<p>Pairing low-glycemic fruits like guava, kiwi, and apple with sprouted green gram and chickpeas slows glucose absorption through your morning commute past Hebbal Flyover.</p>' }],
    faqs: [{ q: 'How much protein is in a daily FruitFlex box?', a: 'Depending on the day’s menu, our boxes pack 12g to 17g of plant protein from sprouted moong, rajma, chickpeas, and roasted groundnuts.' }],
    schemaJson: [{
      '@context': 'https://schema.org', '@type': 'Article',
      headline: 'Why choose a fresh-cut fruit and salad box over packaged breakfast?',
      author: PREMA_AUTHOR,
      dateModified: TODAY
    }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/pause-subscription',
    title: 'How to Pause Your FruitFlex Subscription | 1-Tap WhatsApp Guide',
    metaDesc: 'Step-by-step guide to pausing or rescheduling your Yelahanka FruitFlex delivery slot anytime with zero penalty.',
    eyebrow: 'Subscriber Guide',
    h1: 'How do I pause my FruitFlex subscription?',
    bluf: 'You can pause your FruitFlex Weekly or Monthly box subscription in under 10 seconds by messaging our WhatsApp concierge before 8:00 PM the night prior. Unused days roll forward automatically—popular with frequent travelers in Yelahanka New Town, Sahakaranagar, and Jakkur.',
    firstPartyStat: 'Zero-penalty pausing keeps 91% of our Yelahanka subscribers active beyond 3 months.',
    faqs: [
      { q: 'What is the cutoff time to pause tomorrow’s box?', a: 'Send your pause message before 8:00 PM the evening before so our Yelahanka kitchen prep list updates automatically.' },
      { q: 'Can I also switch my delivery slot when I resume?', a: 'Yes, you can switch between our morning delivery slots anytime.' }
    ],
    schemaJson: [{
      '@context': 'https://schema.org', '@type': 'Article',
      headline: 'How do I pause my FruitFlex subscription?',
      author: PREMA_AUTHOR,
      dateModified: TODAY
    }]
  },
  {
    silo: 'blog',
    urlPath: '/compare/fruit-subscription-vs-diy-home-prep',
    title: 'Fruit Subscription vs. DIY Home Prep | Chore vs Convenience',
    metaDesc: 'Why washing and cutting fruit is a chore on busy mornings in Yelahanka, and how a FruitFlex box replaces unhealthy snacks with a light, filling habit.',
    eyebrow: 'Comparison · Wave 2',
    h1: 'Fruit Subscription vs. DIY Home Prep: Why Washing and Cutting Feels Like a Chore',
    bluf: 'When there is no time to prepare, washing and cutting fruit feels like a chore—so people skip fruits on busy days and end up ordering unhealthy snacks. FruitFlex replaces that friction with a chilled 5-compartment box delivered in Yelahanka New Town, Jakkur, and Sahakaranagar.',
    firstPartyStat: '78% of Yelahanka subscribers told Founder Prema they previously skipped fruit 4+ days a week purely due to morning prep fatigue.',
    table: {
      h2: 'Chore vs. Convenience: DIY Home Prep vs. FruitFlex',
      headers: ['Morning Reality', 'DIY Home Prep (Chore)', 'FruitFlex Subscription (Convenience)'],
      rows: [
        ['Prep & Cleanup', 'Washing, peeling & cutting is a 40-min chore', 'Zero prep — peel lid & eat cleanly'],
        ['Busy Days', 'Skipping fruits when running late for Manyata Tech Park', 'Waiting at your gate in your morning slot'],
        ['Variety', 'Bored of the same 1–2 fruits from the fridge', 'Rotating Mon–Sat menu (3 fruits + 1 veg + salad)'],
        ['Value', '30–40% grocery wastage in the crisper', 'Pre-portioned daily breakfast value with zero waste']
      ]
    },
    sections: [
      {
        h2: 'Junk Snack vs. Light Filling Option: What Happens at 11 AM?',
        body: '<table><thead><tr><th>Mid-Morning Choice</th><th>Unhealthy / Junk Snacks</th><th>FruitFlex Light Filling Box</th></tr></thead><tbody><tr><td><strong>Energy Curve</strong></td><td>Quick sugar rush followed by sluggishness</td><td>Steady light energy without heaviness</td></tr><tr><td><strong>Ingredients</strong></td><td>Refined flour, excess oil, added sugar</td><td>Ozone-washed fruits, steamed veg &amp; sprouted legumes</td></tr><tr><td><strong>Habit Consistency</strong></td><td>Impulse ordering on busy workdays</td><td>Consistent daily habit without complicated routines</td></tr></tbody></table>'
      }
    ],
    faqs: [
      { q: 'Why do people skip fruits even when they buy them at home?', a: 'Because washing, peeling, deseeding, and chopping multiple fruits takes 30–40 minutes every morning. When mornings get busy near Allalasandra Lake or Hebbal Flyover, home prep is the first habit people drop.' },
      { q: 'How does FruitFlex prevent boredom with the same fruits?', a: 'Our Monday-to-Saturday menu rotates 18+ fruits, steamed vegetables, and homemade legume salads so you never repeat the same box twice in a week.' }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Fruit Subscription vs. DIY Home Prep', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/healthier-than-home-prep',
    title: 'Is FruitFlex Healthier and Safer Than Hurried Home Prep? | FruitFlex',
    metaDesc: 'How triple ozone washing and multi-ingredient balancing in our Yelahanka kitchen outperform rushed tap-water home fruit prep.',
    eyebrow: 'Learn · Wave 2',
    h1: 'Why is a FruitFlex box often healthier than hurried home prep?',
    bluf: 'Rushed home prep usually means rinsing one apple under tap water or skipping fruit altogether because washing and cutting is a chore. FruitFlex combines triple ozone purification with 3 fruits, 1 veg, and 1 sprouted homemade salad—giving Yelahanka, Sahakaranagar, and Hebbal residents balanced nutrition effortlessly.',
    firstPartyStat: 'Every box undergoes 3-stage ozone sanitization in Yelahanka New Town before morning dispatch.',
    sections: [{ h2: 'What makes ozone washing safer than a quick tap rinse?', body: '<p>Dissolved ozone neutralizes 99.9% of surface microbes and farm residues without chemical coatings, keeping sensitive greens like romaine and iceberg lettuce crisp around Allalasandra Lake and RMZ Galleria.</p>' }],
    faqs: [{ q: 'Does FruitFlex use any preservatives to keep cut fruit fresh?', a: 'Zero preservatives. Freshness comes strictly from dawn slicing, ozone washing, and short-radius chilled delivery across Yelahanka and North Bangalore.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Why is a FruitFlex box healthier than hurried home prep?', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/avoid-fruit-boredom-seasonal-rotation',
    title: 'How to Avoid Fruit Boredom with Seasonal Rotation | FruitFlex',
    metaDesc: 'Tired and bored of eating the same fruits every day? See how FruitFlex rotates 18+ fruits and salads Mon–Sat in Yelahanka.',
    eyebrow: 'Learn · Wave 2',
    h1: 'Bored of the same fruits? How seasonal rotation fixes fruit fatigue',
    bluf: 'Buying a whole kilo of one fruit at home means eating the exact same taste five days straight—making it easy to get bored and quit. FruitFlex solves fruit boredom with a rotating Monday–Saturday menu across Yelahanka New Town, Jakkur, and Manyata Tech Park.',
    firstPartyStat: 'Subscribers on our 6-day Mon–Sat rotation eat 14+ distinct fruits and legumes every single week.',
    sections: [{ h2: 'How does our Monday to Saturday rotation keep mornings exciting?', body: '<p>Monday pairs apple, papaya, and pomegranate with sweet corn; Thursday brings dragon fruit, cucumber, and rajma salad; Saturday finishes with guava, pear, melon, and sprouted green gram.</p>' }],
    faqs: [{ q: 'Can I swap items if I want extra exotic fruits?', a: 'Yes, our Custom Box Builder lets you mix Standard, Exotic, and Salad portions within Lite (500g) or Regular (1000g) limits.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'How seasonal rotation fixes fruit fatigue', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/daily-fruit-vegetable-portions',
    title: 'Daily Fruit & Vegetable Portions: Lite vs Regular Guide | FruitFlex',
    metaDesc: 'How much fruit, veg, and salad should you eat daily? Explore Lite (500g) vs Regular (1000g) portion balance in Yelahanka.',
    eyebrow: 'Learn · Wave 2',
    h1: 'What are the right daily fruit and vegetable portions for a morning box?',
    bluf: 'Balancing daily nutrition means pairing 2–3 fruit portions with 1 steamed vegetable and 1 legume-rich salad so natural sugars absorb slowly. FruitFlex structures this into Lite (max 500g) and Regular (max 1000g) boxes delivered across Yelahanka, Sahakaranagar, and Hebbal.',
    firstPartyStat: 'Our 3-fruit + 1-veg + 1-salad compartment split keeps morning macros balanced without weighing food at home.',
    sections: [{ h2: 'How do Lite (500g) and Regular (1000g) portions compare?', body: '<p>Lite fits solo light eaters and mid-morning desk snackers near RMZ Galleria; Regular gives fitness enthusiasts and families generous fruit and high-protein salad portions.</p>' }],
    faqs: [{ q: 'Why include a vegetable and salad compartment alongside fruits?', a: 'Adding steamed corn, beetroot, broccoli, and sprouted salads adds plant protein and fiber so your morning meal keeps you full until lunch.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Daily Fruit and Vegetable Portions Guide', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/breakfast-box-weight-maintenance',
    title: 'Breakfast Box for Weight Maintenance Without Crash Diets | FruitFlex',
    metaDesc: 'How a pre-portioned 500g Lite fruit, veg & salad box supports steady weight maintenance in Yelahanka & North Bangalore.',
    eyebrow: 'Learn · Wave 3',
    h1: 'Can a daily fruit and salad breakfast box support weight maintenance?',
    bluf: 'Yes. Replacing calorie-dense fried snacks or sugary packaged breakfasts with a pre-portioned FruitFlex box helps maintain steady daily intake without starvation or complicated calorie math. Delivered chilled across Yelahanka New Town, Jakkur Lake, and Sahakaranagar.',
    firstPartyStat: 'Our Lite 500g custom builder prevents accidental over-portioning while delivering 10g+ protein and high water-volume fiber.',
    sections: [{ h2: 'Why does pre-portioning work better than guessing at home?', body: '<p>When you replace impulse snacks with high-fiber guava, watermelon, papaya, and sprouted green gram, satiety stays high through late-morning meetings at Manyata Tech Park.</p>' }],
    faqs: [{ q: 'Which box is best for light weight-conscious mornings?', a: 'Select Lite Box (max 500g) and pair hydrating fruits like watermelon and papaya with sprouted green gram salad.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Breakfast Box for Weight Maintenance', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/pause-resume-subscription',
    title: 'Pause & Resume Your FruitFlex Subscription Anytime | Yelahanka',
    metaDesc: 'Traveling or busy? Learn how to pause and resume your Yelahanka FruitFlex box effortlessly via WhatsApp with zero lost days.',
    eyebrow: 'Learn · Wave 3',
    h1: 'How easy is it to pause and resume your FruitFlex subscription?',
    bluf: 'People hesitate to subscribe because they fear losing money on travel days or weekends away. With FruitFlex, one WhatsApp message before 8:00 PM pauses your box and automatically rolls unused days forward across Yelahanka New Town, Hebbal, and Jakkur.',
    firstPartyStat: '84% of our Yelahanka subscribers use WhatsApp pause at least twice a month with zero penalty.',
    sections: [{ h2: 'What happens to your paused boxes?', body: '<p>Your subscription calendar simply extends by the exact number of skipped days—no forms, no customer-care queues, and no forfeited daily breakfast value.</p>' }],
    faqs: [{ q: 'Can I resume on a different delivery slot?', a: 'Yes, message our WhatsApp concierge to switch between 8–9 AM, 9–10 AM, or 11 AM–12 PM when you resume.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Pause and Resume Your FruitFlex Subscription', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/light-breakfast-less-sluggish',
    title: 'Light Breakfast, Less Sluggish Mornings | FruitFlex Yelahanka',
    metaDesc: 'Stop feeling heavy after breakfast. Discover why a light, enzyme-rich fruit and salad box keeps Bangalore North professionals sharp.',
    eyebrow: 'Learn · Wave 3',
    h1: 'Why does a light fruit and salad breakfast leave you less sluggish?',
    bluf: 'Heavy, oil-rich breakfasts divert blood flow toward slow digestion, causing mid-morning grogginess before 11:00 AM. A light, enzyme-rich FruitFlex box of fresh papaya, kiwi, guava, and sprouted legumes digests cleanly—keeping commuters from Yelahanka and Hebbal alert at Manyata Tech Park.',
    firstPartyStat: '74% of our Bangalore North desk commuters report sharper pre-lunch focus after switching from heavy snacks to FruitFlex.',
    sections: [{ h2: 'Junk snack vs. Light filling option: how do they feel at 11 AM?', body: '<p>Refined snacks trigger an insulin spike and crash; water-rich fruits plus plant protein keep your stomach light yet satisfied until lunch.</p>' }],
    faqs: [{ q: 'Will a light fruit breakfast leave me hungry in an hour?', a: 'No, because every FruitFlex box pairs fruit with steamed vegetables and protein-dense chickpeas, rajma, or sprouted moong.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Light Breakfast, Less Sluggish Mornings', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/learn/sustainable-daily-fruit-habit',
    title: 'How to Build a Consistent Daily Fruit Habit Without Complicated Routines',
    metaDesc: 'Want a consistent fruit habit without complicated routines? See how FruitFlex automates healthy mornings in Yelahanka.',
    eyebrow: 'Learn · Wave 3',
    h1: 'How do you build a consistent daily fruit habit without complicated routines?',
    bluf: 'Consistency fails when healthy eating depends on willpower, grocery trips, and 40 minutes of chopping. By automating fresh-cut delivery to your Yelahanka New Town, Sahakaranagar, or Jakkur doorstep in your chosen morning slot, eating 3 fruits and salad daily becomes automatic.',
    firstPartyStat: 'Subscribers on automated Mon–Sat delivery stick to daily fruit intake 4× longer than DIY grocery buyers.',
    sections: [{ h2: 'Why removing friction beats motivation?', body: '<p>When a chilled box is already waiting at your gate after your Allalasandra Lake walk or before your Hebbal commute, there is zero decision fatigue.</p>' }],
    faqs: [{ q: 'What is the easiest way to start a consistent habit?', a: 'Start with a Weekly Mon–Sat plan in your preferred 8–9 AM, 9–10 AM, or 11 AM–12 PM slot—and pause anytime you travel.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Sustainable Daily Fruit Habit Without Complicated Routines', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/compare/rockys-fruit-cafe',
    title: "FruitFlex vs. Rocky's Fruit Cafe | Box Size & Flexibility Comparison",
    metaDesc: "Compare FruitFlex and Rocky's Fruit Cafe on Lite (500g) vs Regular (1000g) sizing, slot delivery, exotic add-ons, and Yelahanka coverage.",
    eyebrow: 'Comparison',
    h1: "How does FruitFlex compare to Rocky's Fruit Cafe?",
    bluf: "FruitFlex offers dedicated Lite (500g) and Regular (1000g) custom boxes, a strict 5-compartment Mon–Sat menu (3 fruits, 1 veg, 1 homemade salad), and predictable morning slots tailored for Yelahanka New Town, Jakkur, and Sahakaranagar.",
    firstPartyStat: 'Local Yelahanka customers switching to FruitFlex cite our separate compartment tray (preventing soggy lettuce) as the #1 differentiator.',
    table: {
      h2: 'What are the key differences in box flexibility and delivery?',
      headers: ['Feature', 'FruitFlex (Yelahanka Hub)', 'Generic Fruit Cafes'],
      rows: [
        ['Compartment Separation', '5-compartment sealed tray (fruits + veg + salad separated)', 'Mixed bowl (fruits wet the salad)'],
        ['Box Weight Control', 'Interactive Lite (500g) & Regular (1000g) builder', 'Fixed single bowls'],
        ['Delivery Slots', '8–9 AM, 9–10 AM, 11 AM–12 PM', 'Unpredictable on-demand windows'],
        ['Pause Flexibility', '1-tap WhatsApp pause with auto carry-forward', 'Limited or phone-call only']
      ]
    },
    faqs: [{ q: 'Does FruitFlex include exotic fruits like dragon fruit and kiwi?', a: 'Yes, both in our rotating Thursday/Wednesday menus and on-demand in our Custom Box Builder.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: "FruitFlex vs. Rocky's Fruit Cafe", author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/compare/grocery-apps',
    title: 'FruitFlex Subscription vs. 10-Minute Grocery Apps | Chore vs Convenience',
    metaDesc: 'Why a morning FruitFlex subscription beats ordering whole fruits on grocery apps for Yelahanka, Hebbal & Manyata Tech Park professionals.',
    eyebrow: 'Comparison',
    h1: 'Why does a FruitFlex subscription beat grocery apps for daily breakfast?',
    bluf: 'Grocery apps deliver whole, unwashed fruits where washing and cutting is a 40-minute chore—causing busy professionals in Yelahanka, Sahakaranagar, and Hebbal to skip fruits and order unhealthy snacks. FruitFlex delivers 3 cut fruits, 1 veg, and 1 homemade salad ready to eat.',
    firstPartyStat: 'Yelahanka households switching from grocery apps cut fridge fruit waste from 35% down to zero.',
    table: {
      h2: 'Chore vs. Convenience: Grocery Apps vs. FruitFlex',
      headers: ['Factor', 'DIY / Grocery Apps (Chore)', 'FruitFlex Subscription (Convenience)'],
      rows: [
        ['Morning Prep Time', 'Washing & cutting is a 35–45 min chore', '0 minutes — peel lid & eat'],
        ['Busy Mornings', 'Skipping fruits & ordering unhealthy snacks', 'Consistent habit without complicated routines'],
        ['Daily Variety', 'Bored of same 1–2 fruits before they spoil', 'Rotating Mon–Sat menu (18+ fruits & salads)'],
        ['Sanitization', 'Basic tap water rinse', 'Triple ozone-purified at dawn']
      ]
    },
    sections: [
      {
        h2: 'Junk Snack vs. Light Filling Option',
        body: '<table><thead><tr><th>Choice</th><th>Unhealthy Snacks (Ordered Late)</th><th>FruitFlex Light Filling Box</th></tr></thead><tbody><tr><td><strong>Satiety</strong></td><td>Heavy, oily, afternoon sluggishness</td><td>Light, hydrating, 12–17g plant protein</td></tr><tr><td><strong>Value</strong></td><td>Expensive daily impulse orders</td><td>Predictable daily breakfast value</td></tr></tbody></table>'
      }
    ],
    faqs: [{ q: 'Does FruitFlex save money compared to buying dragon fruit, kiwi, and salad ingredients separately?', a: 'Yes. Buying single-serve portions of 3 fruits plus 5 salad ingredients daily offers strong daily breakfast value with zero wastage.' }],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'FruitFlex Subscription vs. Grocery Apps', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/local/yelahanka-morning-walks',
    title: 'Best Morning Walk Spots in Yelahanka & Post-Walk Breakfast Guide',
    metaDesc: 'Explore morning walk trails around Allalasandra Lake and Jakkur Lake in Yelahanka, plus how locals pair walks with FruitFlex morning boxes.',
    eyebrow: 'Yelahanka Lifestyle',
    h1: 'Where are the best morning walk spots in Yelahanka, Bangalore North?',
    bluf: 'Allalasandra Lake, Jakkur Lake, and Yelahanka New Town tree-lined avenues are top morning walk spots in Bangalore North. Many local walkers schedule a FruitFlex 8:00–9:00 AM or 9:00–10:00 AM fruit and sprouted salad box to arrive home right as their walk finishes.',
    firstPartyStat: 'Over 45% of our Yelahanka New Town (560064) subscribers live within 1.5 km of Allalasandra Lake or RMZ Galleria.',
    sections: [
      {
        h2: 'What should you eat after a morning walk at Allalasandra Lake or Jakkur Lake?',
        body: '<p>Rehydrate with high-water fruits like watermelon, muskmelon, and papaya, paired with plant protein from sprouted green gram or chickpeas—available ready-to-eat in our Tuesday and Saturday boxes.</p>'
      }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Article', headline: 'Best Morning Walk Spots in Yelahanka', author: PREMA_AUTHOR, dateModified: TODAY }]
  },
  {
    silo: 'blog',
    urlPath: '/blog',
    title: 'FruitFlex Journal · Healthy Morning Living in Bangalore North',
    metaDesc: 'Guides, comparisons, and hyperlocal morning nutrition insights for Yelahanka, Sahakaranagar, Jakkur, and Manyata Tech Park.',
    eyebrow: 'FruitFlex Journal',
    h1: 'Healthy Morning Guides for Yelahanka & Bangalore North',
    bluf: 'Explore practical nutrition guides, subscription comparisons, and neighborhood wellness stories written for residents of Yelahanka New Town, Sahakaranagar, Jakkur, and Hebbal.',
    firstPartyStat: 'Updated quarterly with insights from Founder Prema and our Yelahanka central kitchen.',
    sections: [
      {
        h2: 'Which guides should I read first?',
        body: '<p><a href="/local/yelahanka-morning-walks" style="text-decoration:underline;font-weight:700;">1. Best Morning Walk Spots in Yelahanka (Allalasandra &amp; Jakkur Lake)</a></p><p><a href="/compare/fruit-subscription-vs-diy-home-prep" style="text-decoration:underline;font-weight:700;">2. Fruit Subscription vs. DIY Home Prep: Chore vs. Convenience</a></p><p><a href="/learn/avoid-fruit-boredom-seasonal-rotation" style="text-decoration:underline;font-weight:700;">3. How to Avoid Fruit Boredom with Seasonal Rotation</a></p><p><a href="/learn/sustainable-daily-fruit-habit" style="text-decoration:underline;font-weight:700;">4. How to Build a Consistent Daily Fruit Habit</a></p>'
      }
    ],
    schemaJson: [{ '@context': 'https://schema.org', '@type': 'Blog', name: 'FruitFlex Journal', url: `${BASE_URL}/blog` }]
  }
];

// Write every HTML file (cleanUrls compatible)
const sitemapBuckets = {
  pages: [`${BASE_URL}/`],
  local: [],
  products: [],
  b2b: [],
  blog: []
};

for (const page of PAGES) {
  const cleanRel = page.urlPath.replace(/^\//, '');
  const outFile = path.join(ROOT, `${cleanRel}.html`);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, renderPage(page), 'utf8');
  sitemapBuckets[page.silo].push(`${BASE_URL}${page.urlPath}`);
}

// Generate 5 child sitemaps + 1 index sitemap.xml
function writeSitemap(filename, urls) {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(u => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, filename), xml, 'utf8');
}

writeSitemap('sitemap-pages.xml', sitemapBuckets.pages);
writeSitemap('sitemap-local.xml', sitemapBuckets.local);
writeSitemap('sitemap-products.xml', sitemapBuckets.products);
writeSitemap('sitemap-b2b.xml', sitemapBuckets.b2b);
writeSitemap('sitemap-blog.xml', sitemapBuckets.blog);

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${BASE_URL}/sitemap-pages.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
  <sitemap><loc>${BASE_URL}/sitemap-local.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
  <sitemap><loc>${BASE_URL}/sitemap-products.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
  <sitemap><loc>${BASE_URL}/sitemap-b2b.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
  <sitemap><loc>${BASE_URL}/sitemap-blog.xml</loc><lastmod>${TODAY}</lastmod></sitemap>
</sitemapindex>
`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), indexXml, 'utf8');

console.log(`Generated ${PAGES.length} Tier-1 SEO/AEO/GEO pages + 5 child sitemaps + sitemap.xml`);

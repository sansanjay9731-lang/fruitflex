const fs = require('fs');

const FRUITS = [
  {
    id: "alphonso",
    num: "01",
    name: "Ratnagiri Alphonso Mango",
    shortName: "Alphonso",
    tagline: "RATNAGIRI–DEVGAD COASTAL BELT",
    headline: "KING OF MANGOES",
    description: "Naturally tree-ripened in hay chambers under Konkan sea breezes. Non-carbide, silky saffron non-fibrous flesh with intensely fragrant honeyed nectar.",
    category: "Regional",
    color: "#F59E0B",
    deep: "#451A03",
    glow: "#FCD34D",
    accent: "#FEF3C7",
    ink: "#000000",
    price: 1200,
    unit: "per dozen",
    brix: "18–22° Brix",
    sweetness: "High",
    origin: "Ratnagiri, Maharashtra",
    grade: "Class 1 · Export Grade",
    img: "/images/alphonso.jpg",
    fallbackImg: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900",
    slice: "https://images.unsplash.com/photo-1582655299221-2b6bff351df0?auto=format&fit=crop&q=80&w=600",
    packs: [
      { label: "Half-dozen", price: 650, sub: "6 pcs" },
      { label: "Dozen", price: 1200, sub: "12 pcs", def: true },
      { label: "Box of 24", price: 2300, sub: "24 pcs" }
    ]
  },
  {
    id: "kiwi",
    num: "02",
    name: "New Zealand Kiwi",
    shortName: "Kiwi",
    tagline: "BAY OF PLENTY, NEW ZEALAND",
    headline: "EMERALD CITRUS POP",
    description: "Sun-grown in rich volcanic soil and cold-chain air-flown. Firm, sweet-tart emerald flesh packed with triple the Vitamin C of an orange.",
    category: "Imported",
    color: "#22C55E",
    deep: "#14532D",
    glow: "#86EFAC",
    accent: "#DCFCE7",
    ink: "#000000",
    price: 240,
    unit: "box of 6",
    brix: "14–16° Brix",
    sweetness: "Medium",
    origin: "Bay of Plenty, NZ",
    grade: "Class 1 · Air-Flown",
    img: "https://frutafresca.in/img/kiwi.jpg",
    slice: "https://frutafresca.in/img/kiwi-3.jpg",
    packs: [
      { label: "Box of 6", price: 240, sub: "6 pcs", def: true },
      { label: "Twin Box", price: 450, sub: "12 pcs" }
    ]
  },
  {
    id: "fuji",
    num: "03",
    name: "Imported Fuji Apple",
    shortName: "Fuji Apple",
    tagline: "WASHINGTON STATE, USA",
    headline: "CRISP DENSE SWEETNESS",
    description: "Dense, super-crispy flesh with a fine-grained honeycomb cell structure that snaps with clean, refreshing cider-sweet juice.",
    category: "Imported",
    color: "#EF4444",
    deep: "#7F1D1D",
    glow: "#FCA5A5",
    accent: "#FEE2E2",
    ink: "#FFFFFF",
    price: 320,
    unit: "per kg",
    brix: "15–17° Brix",
    sweetness: "High",
    origin: "Washington, USA",
    grade: "Class 1 · Extra Fancy",
    img: "https://frutafresca.in/img/fuji.jpg",
    slice: "https://frutafresca.in/img/fuji.jpg",
    packs: [
      { label: "500g", price: 160, sub: "0.5 kg" },
      { label: "1 kg", price: 320, sub: "1 kg", def: true },
      { label: "2 kg", price: 600, sub: "2 kg" }
    ]
  },
  {
    id: "dragon",
    num: "04",
    name: "Red Dragon Fruit",
    shortName: "Dragon Fruit",
    tagline: "MEKONG DELTA, VIETNAM",
    headline: "EXOTIC NEON PITAYA",
    description: "Intense magenta-beetroot flesh studded with fine poppy seeds. Refreshing, mildly sweet, loaded with betalains and prebiotic digestive fibre.",
    category: "Exotic",
    color: "#E11D48",
    deep: "#4C0519",
    glow: "#FB7185",
    accent: "#FFE4E6",
    ink: "#FFFFFF",
    price: 180,
    unit: "pc (~400g)",
    brix: "12–14° Brix",
    sweetness: "Medium",
    origin: "Mekong Delta, Vietnam",
    grade: "Class 1 · Exotic Red",
    img: "https://frutafresca.in/img/dragon.jpg",
    slice: "https://frutafresca.in/img/dragon.jpg",
    packs: [
      { label: "Single pc", price: 180, sub: "1 pc" },
      { label: "Pack of 4", price: 680, sub: "4 pcs", def: true },
      { label: "Pack of 8", price: 1300, sub: "8 pcs" }
    ]
  },
  {
    id: "pomegranate",
    num: "05",
    name: "Bhagwa Pomegranate",
    shortName: "Pomegranate",
    tagline: "SOLAPUR BELT, MAHARASHTRA",
    headline: "RUBY JEWEL NECTAR",
    description: "World-renowned GI Bhagwa variety. Glossy crimson rind housing tender soft-seeded arils bursting with deep sweet antioxidant juice.",
    category: "Regional",
    color: "#DC2626",
    deep: "#450A0A",
    glow: "#F87171",
    accent: "#FEE2E2",
    ink: "#FFFFFF",
    price: 280,
    unit: "per kg",
    brix: "16–18° Brix",
    sweetness: "High",
    origin: "Solapur, Maharashtra",
    grade: "Class 1 · GI Certified",
    img: "https://frutafresca.in/img/pomegranates.jpg",
    slice: "https://frutafresca.in/img/pomegranates.jpg",
    packs: [
      { label: "500g", price: 140, sub: "0.5 kg" },
      { label: "1 kg", price: 280, sub: "1 kg", def: true },
      { label: "2 kg", price: 530, sub: "2 kg" }
    ]
  },
  {
    id: "avocado",
    num: "06",
    name: "Imported Hass Avocado",
    shortName: "Avocado",
    tagline: "MICHOACÁN, MEXICO",
    headline: "VELVETY GREEN BUTTER",
    description: "Genuine pebbled-skin Hass avocados with a rich, nutty finish and 22% healthy oleic fat content. Buttery smooth texture with zero stringiness.",
    category: "Imported",
    color: "#65A30D",
    deep: "#1A2E05",
    glow: "#BEF264",
    accent: "#ECFCCB",
    ink: "#000000",
    price: 420,
    unit: "2 pcs",
    brix: "22% Oleic Fat",
    sweetness: "Nutty",
    origin: "Michoacán, Mexico",
    grade: "Class 1 · Hass Variety",
    img: "https://frutafresca.in/img/avocado.jpg",
    slice: "https://frutafresca.in/img/avocado.jpg",
    packs: [
      { label: "2 pcs", price: 420, sub: "2 pcs", def: true },
      { label: "4 pcs", price: 800, sub: "4 pcs" }
    ]
  },
  {
    id: "blueberry",
    num: "07",
    name: "Organic Jumbo Blueberry",
    shortName: "Blueberries",
    tagline: "NILGIRIS / PERU VALLEYS",
    headline: "TAUT INDIGO PEARLS",
    description: "Hand-harvested jumbo berries with natural silvery bloom intact. Crisp pop with balanced sweet-tart notes and concentrated anthocyanins.",
    category: "Organic",
    color: "#3B82F6",
    deep: "#172554",
    glow: "#93C5FD",
    accent: "#DBEAFE",
    ink: "#FFFFFF",
    price: 340,
    unit: "punnet (125g)",
    brix: "13–15° Brix",
    sweetness: "Medium",
    origin: "Nilgiris, Tamil Nadu",
    grade: "Organic Certified",
    img: "https://frutafresca.in/img/blueberry.jpg",
    slice: "https://frutafresca.in/img/blueberry.jpg",
    packs: [
      { label: "125g", price: 340, sub: "125g", def: true },
      { label: "Twin Punnet", price: 650, sub: "250g" }
    ]
  },
  {
    id: "litchi",
    num: "08",
    name: "Muzaffarpur Shahi Litchi",
    shortName: "Litchi",
    tagline: "MUZAFFARPUR, BIHAR",
    headline: "PERFUMED ROYAL NECTAR",
    description: "Authentic GI Shahi Litchi from the Gandak river basin. Translucent pearlescent arils with floral rose-water notes and small flat stones.",
    category: "Seasonal",
    color: "#F43F5E",
    deep: "#881337",
    glow: "#FDA4AF",
    accent: "#FFE4E6",
    ink: "#FFFFFF",
    price: 380,
    unit: "500g",
    brix: "19–21° Brix",
    sweetness: "Very High",
    origin: "Muzaffarpur, Bihar",
    grade: "Class 1 · GI Shahi",
    img: "https://frutafresca.in/img/litchi.jpg",
    slice: "https://frutafresca.in/img/litchi.jpg",
    packs: [
      { label: "500g", price: 380, sub: "500g", def: true },
      { label: "1 kg", price: 720, sub: "1 kg" }
    ]
  },
  {
    id: "orange",
    num: "09",
    name: "Nagpur Mandarin Orange",
    shortName: "Nagpur Orange",
    tagline: "NAGPUR, MAHARASHTRA",
    headline: "BURSTING CITRUS ESSENCE",
    description: "Loose-jacket Nagpur santra with glistening juice sacs that explode with aromatic sweet-tangy sunshine. Vitamin C powerhouse.",
    category: "Regional",
    color: "#EA580C",
    deep: "#7C2D12",
    glow: "#FDBA74",
    accent: "#FFEDD5",
    ink: "#000000",
    price: 180,
    unit: "per kg",
    brix: "12–14° Brix",
    sweetness: "Medium",
    origin: "Nagpur, Maharashtra",
    grade: "Class 1 · GI Santra",
    img: "https://frutafresca.in/img/oranges.jpg",
    slice: "https://frutafresca.in/img/oranges.jpg",
    packs: [
      { label: "500g", price: 90, sub: "0.5 kg" },
      { label: "1 kg", price: 180, sub: "1 kg", def: true },
      { label: "2 kg", price: 340, sub: "2 kg" }
    ]
  },
  {
    id: "strawberry",
    num: "10",
    name: "Mahabaleshwar Strawberry",
    shortName: "Strawberry",
    tagline: "MAHABALESHWAR VALLEY",
    headline: "CRIMSON WINTER PERFUME",
    description: "Harvested at dawn in mountain mist. Heart-shaped deep ruby berries with natural intoxicating sweetness and floral perfume.",
    category: "Regional",
    color: "#E11D48",
    deep: "#4C0519",
    glow: "#FDA4AF",
    accent: "#FFE4E6",
    ink: "#FFFFFF",
    price: 260,
    unit: "box (250g)",
    brix: "11–13° Brix",
    sweetness: "High",
    origin: "Mahabaleshwar, Maharashtra",
    grade: "Class 1 · Red Gauntlet",
    img: "https://frutafresca.in/img/strawberry.jpg",
    slice: "https://frutafresca.in/img/strawberry.jpg",
    packs: [
      { label: "Box (250g)", price: 260, sub: "250g", def: true },
      { label: "Twin Box (500g)", price: 490, sub: "500g" }
    ]
  },
  {
    id: "guava",
    num: "11",
    name: "Allahabad Safeda Guava",
    shortName: "Safeda Guava",
    tagline: "PRAYAGRAJ, UTTAR PRADESH",
    headline: "CREAMY WHITE DELICACY",
    description: "Famed Allahabad Safeda with smooth yellow-tinged skin and buttery white, soft-seeded pulp bursting with rich tropical musk.",
    category: "Regional",
    color: "#84CC16",
    deep: "#365314",
    glow: "#BEF264",
    accent: "#ECFCCB",
    ink: "#000000",
    price: 160,
    unit: "per kg",
    brix: "13–15° Brix",
    sweetness: "High",
    origin: "Prayagraj, Uttar Pradesh",
    grade: "Class 1 · GI Safeda",
    img: "https://frutafresca.in/img/guava.jpg",
    slice: "https://frutafresca.in/img/guava.jpg",
    packs: [
      { label: "500g", price: 80, sub: "0.5 kg" },
      { label: "1 kg", price: 160, sub: "1 kg", def: true },
      { label: "2 kg", price: 300, sub: "2 kg" }
    ]
  },
  {
    id: "sitaphal",
    num: "12",
    name: "Custard Apple (Sitaphal)",
    shortName: "Sitaphal",
    tagline: "BEED–BALAGHAT, MAHARASHTRA",
    headline: "SUGAR-APPLE CREAM",
    description: "Lumpy green knobby exterior opening into lush, velvety cream-coloured flakes with intense sweet vanilla custard flavour.",
    category: "Regional",
    color: "#10B981",
    deep: "#064E3B",
    glow: "#6EE7B7",
    accent: "#D1FAE5",
    ink: "#000000",
    price: 220,
    unit: "per kg",
    brix: "20–24° Brix",
    sweetness: "Very High",
    origin: "Beed, Maharashtra",
    grade: "Class 1 · Balanagar",
    img: "https://frutafresca.in/img/sitaphal.jpg",
    slice: "https://frutafresca.in/img/sitaphal.jpg",
    packs: [
      { label: "500g", price: 110, sub: "0.5 kg" },
      { label: "1 kg", price: 220, sub: "1 kg", def: true },
      { label: "2 kg", price: 410, sub: "2 kg" }
    ]
  },
  {
    id: "banana",
    num: "13",
    name: "Elaichi Banana (Yellaki)",
    shortName: "Elaichi Banana",
    tagline: "JALGAON, MAHARASHTRA",
    headline: "HONEY CARDAMOM BITES",
    description: "Petite, thin-skinned Golden Yellaki bananas. Incredibly sweet with creamy dense texture and subtle natural cardamom-honey finish.",
    category: "Regional",
    color: "#EAB308",
    deep: "#713F12",
    glow: "#FDE047",
    accent: "#FEF08A",
    ink: "#000000",
    price: 120,
    unit: "per dozen",
    brix: "22–25° Brix",
    sweetness: "Very High",
    origin: "Jalgaon, Maharashtra",
    grade: "Class 1 · GI Yellaki",
    img: "https://frutafresca.in/img/banana.jpg",
    slice: "https://frutafresca.in/img/banana.jpg",
    packs: [
      { label: "Half-dozen", price: 65, sub: "6 pcs" },
      { label: "Dozen", price: 120, sub: "12 pcs", def: true },
      { label: "2 Dozen", price: 230, sub: "24 pcs" }
    ]
  },
  {
    id: "apple-shimla",
    num: "14",
    name: "Shimla Royal Apple",
    shortName: "Shimla Apple",
    tagline: "KOTGARH, HIMACHAL PRADESH",
    headline: "HIMALAYAN ORCHARD CRUNCH",
    description: "Grown at 7,000 feet elevation fed by snowmelt. Flushed red skin, fine juicy crispness, and balanced tart-sweet mountain flavor.",
    category: "Regional",
    color: "#DC2626",
    deep: "#7F1D1D",
    glow: "#FCA5A5",
    accent: "#FEE2E2",
    ink: "#FFFFFF",
    price: 260,
    unit: "per kg",
    brix: "14–16° Brix",
    sweetness: "High",
    origin: "Shimla, Himachal Pradesh",
    grade: "Class 1 · Royal Delicious",
    img: "https://frutafresca.in/img/apple.jpg",
    slice: "https://frutafresca.in/img/apple.jpg",
    packs: [
      { label: "500g", price: 130, sub: "0.5 kg" },
      { label: "1 kg", price: 260, sub: "1 kg", def: true },
      { label: "2 kg", price: 490, sub: "2 kg" }
    ]
  },
  {
    id: "green-apple",
    num: "15",
    name: "Washington Granny Smith",
    shortName: "Green Apple",
    tagline: "YAKIMA VALLEY, WASHINGTON",
    headline: "ELECTRIC TART SNAP",
    description: "Vibrant emerald green skin with an invigorating, ultra-crisp bite and sharp tart-sweet balance. Perfect for fresh juicing and salads.",
    category: "Imported",
    color: "#22C55E",
    deep: "#14532D",
    glow: "#86EFAC",
    accent: "#DCFCE7",
    ink: "#000000",
    price: 340,
    unit: "per kg",
    brix: "12–14° Brix",
    sweetness: "Tart-Sweet",
    origin: "Washington, USA",
    grade: "Class 1 · Granny Smith",
    img: "https://frutafresca.in/img/green-apple.jpg",
    slice: "https://frutafresca.in/img/green-apple.jpg",
    packs: [
      { label: "500g", price: 170, sub: "0.5 kg" },
      { label: "1 kg", price: 340, sub: "1 kg", def: true },
      { label: "2 kg", price: 640, sub: "2 kg" }
    ]
  },
  {
    id: "fig",
    num: "16",
    name: "Pune Fresh Anjeer (Fig)",
    shortName: "Pune Fig",
    tagline: "PURANDAR, MAHARASHTRA",
    headline: "SYRUPY PURPLE HONEY",
    description: "GI-tagged Purandar figs with dusky violet skin and luscious jammy red interior filled with crunchy micro-seeds and natural honey syrup.",
    category: "Regional",
    color: "#8B5CF6",
    deep: "#4C1D95",
    glow: "#C4B5FD",
    accent: "#EDE9FE",
    ink: "#FFFFFF",
    price: 240,
    unit: "box of 500g",
    brix: "18–20° Brix",
    sweetness: "Very High",
    origin: "Pune, Maharashtra",
    grade: "Class 1 · GI Purandar",
    img: "https://frutafresca.in/img/fig-1.jpg",
    slice: "https://frutafresca.in/img/fig-1.jpg",
    packs: [
      { label: "500g", price: 240, sub: "500g", def: true },
      { label: "1 kg", price: 460, sub: "1 kg" }
    ]
  },
  {
    id: "cherry",
    num: "17",
    name: "Imported Bing Cherries",
    shortName: "Cherries",
    tagline: "HOOD RIVER, OREGON / USA",
    headline: "MAHOGANY SWEET JEWELS",
    description: "Dark mahogany, plump cherries with green stems attached. Snappy skin that gives way to deeply sweet, stain-your-fingers juice.",
    category: "Imported",
    color: "#881337",
    deep: "#380512",
    glow: "#FDA4AF",
    accent: "#FFE4E6",
    ink: "#FFFFFF",
    price: 650,
    unit: "box (250g)",
    brix: "18–21° Brix",
    sweetness: "Very High",
    origin: "Washington / Oregon, USA",
    grade: "Class 1 · Jumbo Bing",
    img: "https://frutafresca.in/img/cherries.jpg",
    slice: "https://frutafresca.in/img/cherries.jpg",
    packs: [
      { label: "250g", price: 650, sub: "250g", def: true },
      { label: "Twin Box (500g)", price: 1240, sub: "500g" }
    ]
  },
  {
    id: "tangerine",
    num: "18",
    name: "Spanish Imported Tangerine",
    shortName: "Tangerine",
    tagline: "MURCIA, SPAIN",
    headline: "SUNSHINE EASY-PEEL",
    description: "Loose-skinned, seedless Mediterranean clementines. Intense orange oil perfume on the peel and bursting with sweet, seedless juice segments.",
    category: "Imported",
    color: "#F97316",
    deep: "#7C2D12",
    glow: "#FDBA74",
    accent: "#FFEDD5",
    ink: "#000000",
    price: 310,
    unit: "per kg",
    brix: "13–15° Brix",
    sweetness: "High",
    origin: "Murcia, Spain",
    grade: "Class 1 · Seedless",
    img: "https://frutafresca.in/img/tangerine.jpg",
    slice: "https://frutafresca.in/img/tangerine.jpg",
    packs: [
      { label: "500g", price: 155, sub: "0.5 kg" },
      { label: "1 kg", price: 310, sub: "1 kg", def: true },
      { label: "2 kg", price: 590, sub: "2 kg" }
    ]
  },
  {
    id: "grapefruit",
    num: "19",
    name: "Ruby Red Grapefruit",
    shortName: "Ruby Grapefruit",
    tagline: "RIO GRANDE VALLEY, TEXAS",
    headline: "CRIMSON CITRUS SPARK",
    description: "Deep rosy red pulp with an invigorating sweet-tart profile. Rich in lycopene, refreshing breakfast staple.",
    category: "Exotic",
    color: "#F43F5E",
    deep: "#881337",
    glow: "#FDA4AF",
    accent: "#FFE4E6",
    ink: "#FFFFFF",
    price: 120,
    unit: "each (~350g)",
    brix: "11–13° Brix",
    sweetness: "Sweet-Tart",
    origin: "Texas, USA",
    grade: "Class 1 · Ruby Red",
    img: "https://frutafresca.in/img/exotice11.jpg",
    slice: "https://frutafresca.in/img/exotice11.jpg",
    packs: [
      { label: "Single pc", price: 120, sub: "1 pc" },
      { label: "Pack of 4", price: 450, sub: "4 pcs", def: true },
      { label: "Pack of 8", price: 860, sub: "8 pcs" }
    ]
  },
  {
    id: "watermelon",
    num: "20",
    name: "Seedless Sugar Watermelon",
    shortName: "Watermelon",
    tagline: "SOLAPUR, MAHARASHTRA",
    headline: "CRISP HYDRATION CRUNCH",
    description: "Dark striped rind housing dense, seedless crimson flesh with a satisfying crisp snap and high mineral hydration.",
    category: "Seasonal",
    color: "#10B981",
    deep: "#064E3B",
    glow: "#6EE7B7",
    accent: "#D1FAE5",
    ink: "#000000",
    price: 190,
    unit: "each (~2.5kg)",
    brix: "12–14° Brix",
    sweetness: "High",
    origin: "Solapur, Maharashtra",
    grade: "Class 1 · Seedless Sugar",
    img: "https://frutafresca.in/img/watermelon-1.jpg",
    slice: "https://frutafresca.in/img/watermelon-1.jpg",
    packs: [
      { label: "1 Whole Fruit", price: 190, sub: "~2.5 kg", def: true },
      { label: "2 Fruits", price: 360, sub: "~5 kg" }
    ]
  },
  {
    id: "lemon",
    num: "21",
    name: "Kagzi Fresh Lemon",
    shortName: "Fresh Lemon",
    tagline: "VIJAYAPURA, KARNATAKA",
    headline: "PURE CITRUS ZEST",
    description: "Paper-thin yellow rind with extreme juice yield and clean, bright acidity. Untreated, organic certified.",
    category: "Organic",
    color: "#EAB308",
    deep: "#713F12",
    glow: "#FEF08A",
    accent: "#FEF9C3",
    ink: "#000000",
    price: 80,
    unit: "500g (~8-10 pcs)",
    brix: "8–9° Brix",
    sweetness: "Zesty-Tart",
    origin: "Vijayapura, Karnataka",
    grade: "Organic Certified · Kagzi",
    img: "https://frutafresca.in/img/lemon.jpg",
    slice: "https://frutafresca.in/img/lemon.jpg",
    packs: [
      { label: "500g", price: 80, sub: "500g", def: true },
      { label: "1 kg", price: 150, sub: "1 kg" }
    ]
  }
];

const DRYFRUITS = [
  {
    id: "mamra-badam",
    num: "DF01",
    name: "Kashmiri Mamra Almonds",
    shortName: "Mamra Almonds",
    tagline: "KASHMIR VALLEY ORCHARD",
    headline: "ROYAL HERITAGE BADAM",
    description: "Pure organically grown Kashmiri Mamra almonds. 100% natural oil content intact with zero chemical polish, high Vitamin E, and exceptional crunch.",
    category: "DryFruits",
    color: "#D97706",
    deep: "#451A03",
    glow: "#FDE68A",
    accent: "#FEF3C7",
    price: 950,
    unit: "500g",
    grade: "Grade A · 100% Oil Intact",
    origin: "Kashmir, India",
    brix: "50% Natural Oil",
    img: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&q=80&w=800",
    slice: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&q=80&w=800",
    packs: [
      { label: "250g", price: 490, sub: "0.25 kg" },
      { label: "500g", price: 950, sub: "0.5 kg", def: true },
      { label: "1 kg", price: 1850, sub: "1 kg" }
    ]
  },
  {
    id: "akhrot-walnut",
    num: "DF02",
    name: "Kashmiri Snow White Walnuts",
    shortName: "Snow Walnuts",
    tagline: "ANANTNAG, KASHMIR",
    headline: "HAND-CRACKED BRAIN FOOD",
    description: "Vacuum-sorted whole halves (2 pieces) of extra-light amber Kashmiri walnuts. Rich in natural neuro-protective plant Omega-3 ALA.",
    category: "DryFruits",
    color: "#B45309",
    deep: "#3B1804",
    glow: "#FED7AA",
    accent: "#FFEDD5",
    price: 750,
    unit: "500g",
    grade: "Extra Light Halves",
    origin: "Anantnag, Kashmir",
    brix: "High Omega-3",
    img: "https://images.unsplash.com/photo-1558818498-28c1e002b655?auto=format&fit=crop&q=80&w=800",
    slice: "https://images.unsplash.com/photo-1558818498-28c1e002b655?auto=format&fit=crop&q=80&w=800",
    packs: [
      { label: "250g", price: 390, sub: "0.25 kg" },
      { label: "500g", price: 750, sub: "0.5 kg", def: true },
      { label: "1 kg", price: 1450, sub: "1 kg" }
    ]
  },
  {
    id: "king-cashew",
    num: "DF03",
    name: "Royal Jumbo W180 King Cashews",
    shortName: "King Cashews",
    tagline: "GOA / MANGALORE COAST",
    headline: "JUMBO WHITE WHOPPERS",
    description: "The largest export grade of cashews (W180 - King of Cashews). Plump, buttery, naturally sweet whole kernels roasted with gentle dry heat.",
    category: "DryFruits",
    color: "#EAB308",
    deep: "#422006",
    glow: "#FEF08A",
    accent: "#FEF9C3",
    price: 650,
    unit: "500g",
    grade: "Grade W180 · Jumbo",
    origin: "Goa, India",
    brix: "Buttery Sweet",
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800",
    slice: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800",
    packs: [
      { label: "250g", price: 340, sub: "0.25 kg" },
      { label: "500g", price: 650, sub: "0.5 kg", def: true },
      { label: "1 kg", price: 1250, sub: "1 kg" }
    ]
  },
  {
    id: "iranian-pista",
    num: "DF04",
    name: "Authentic Iranian Salted Pistachios",
    shortName: "Iranian Pista",
    tagline: "KERMAN, IRAN",
    headline: "NATURALLY OPEN SMILE PISTA",
    description: "Long-kernel jumbo Akbari pistachios gently roasted with pure Himalayan rock salt. Vibrant emerald green kernel inside a naturally split shell.",
    category: "DryFruits",
    color: "#65A30D",
    deep: "#1A2E05",
    glow: "#BEF264",
    accent: "#ECFCCB",
    price: 850,
    unit: "500g",
    grade: "Akbari Grade 1",
    origin: "Kerman, Iran",
    brix: "Himalayan Salted",
    img: "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?auto=format&fit=crop&q=80&w=800",
    slice: "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?auto=format&fit=crop&q=80&w=800",
    packs: [
      { label: "250g", price: 450, sub: "0.25 kg" },
      { label: "500g", price: 850, sub: "0.5 kg", def: true },
      { label: "1 kg", price: 1650, sub: "1 kg" }
    ]
  },
  {
    id: "afghan-anjeer",
    num: "DF05",
    name: "Kandahar Dried Anjeer (Organic Figs)",
    shortName: "Dried Anjeer",
    tagline: "KANDAHAR, AFGHANISTAN",
    headline: "SUN-DRIED JUMBO FIGS",
    description: "Naturally sun-cured garland figs with sweet chewy skin and crunchy sesame-like seeds. Zero added sugar or sulphur, rich in dietary fiber and iron.",
    category: "DryFruits",
    color: "#7C3AED",
    deep: "#2E1065",
    glow: "#DDD6FE",
    accent: "#EDE9FE",
    price: 700,
    unit: "500g",
    grade: "Jumbo Garland · Chemical-Free",
    origin: "Kandahar, Afghanistan",
    brix: "High Natural Fiber",
    img: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&q=80&w=800",
    slice: "https://images.unsplash.com/photo-1582293041079-7814c2f12063?auto=format&fit=crop&q=80&w=800",
    packs: [
      { label: "250g", price: 370, sub: "0.25 kg" },
      { label: "500g", price: 700, sub: "0.5 kg", def: true },
      { label: "1 kg", price: 1350, sub: "1 kg" }
    ]
  },
  {
    id: "medjool-dates",
    num: "DF06",
    name: "Royal Medjool King Dates",
    shortName: "Medjool Dates",
    tagline: "JORDAN VALLEY",
    headline: "CARAMEL QUEEN OF DATES",
    description: "Extra-large succulent Medjool dates with wrinkled dark mahogany skin and a luscious, melt-in-the-mouth natural caramel sweetness.",
    category: "DryFruits",
    color: "#78350F",
    deep: "#291003",
    glow: "#FDE68A",
    accent: "#FEF3C7",
    price: 620,
    unit: "500g",
    grade: "Super Jumbo Choice",
    origin: "Jordan Valley",
    brix: "Rich Caramel",
    img: "https://images.unsplash.com/photo-1562088287-bde35a1ea917?auto=format&fit=crop&q=80&w=800",
    slice: "https://images.unsplash.com/photo-1562088287-bde35a1ea917?auto=format&fit=crop&q=80&w=800",
    packs: [
      { label: "250g", price: 330, sub: "0.25 kg" },
      { label: "500g", price: 620, sub: "0.5 kg", def: true },
      { label: "1 kg", price: 1200, sub: "1 kg" }
    ]
  },
  {
    id: "afghan-kishmish",
    num: "DF07",
    name: "Afghan Long Green Kishmish",
    shortName: "Green Kishmish",
    tagline: "HERAT, AFGHANISTAN",
    headline: "SHADOW-DRIED SEEDLESS SULTANAS",
    description: "Slender, elongated green raisins naturally shadow-dried in traditional Afghan Kishmish Khana rooms. Fragrant floral sweet-sour tang.",
    category: "DryFruits",
    color: "#84CC16",
    deep: "#365314",
    glow: "#BEF264",
    accent: "#ECFCCB",
    price: 320,
    unit: "500g",
    grade: "Grade A · Shadow Cured",
    origin: "Herat, Afghanistan",
    brix: "Natural Energy",
    img: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=800",
    slice: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&q=80&w=800",
    packs: [
      { label: "250g", price: 170, sub: "0.25 kg" },
      { label: "500g", price: 320, sub: "0.5 kg", def: true },
      { label: "1 kg", price: 580, sub: "1 kg" }
    ]
  },
  {
    id: "royal-trail-mix",
    num: "DF08",
    name: "Artisan Royal Nut & Berry Medley",
    shortName: "Berry Trail Mix",
    tagline: "ORCHARD RESERVE BLEND",
    headline: "7-SUPERFOOD POWER CRUNCH",
    description: "Roasted almonds, cashews, pistachios, whole walnuts, dried blueberries, cranberries, and pumpkin seeds with zero artificial additives.",
    category: "DryFruits",
    color: "#E11D48",
    deep: "#4C0519",
    glow: "#FDA4AF",
    accent: "#FFE4E6",
    price: 590,
    unit: "500g",
    grade: "Handcrafted 7-Superfood",
    origin: "Orchard Reserve Blend",
    brix: "Clean Energy",
    img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800",
    slice: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800",
    packs: [
      { label: "250g", price: 310, sub: "0.25 kg" },
      { label: "500g", price: 590, sub: "0.5 kg", def: true },
      { label: "1 kg", price: 1150, sub: "1 kg" }
    ]
  }
];

const HAMPERS = [
  {
    id: "classic",
    name: "The Classic Crate",
    tagline: "EVERYDAY LUXURY SELECTION",
    price: 1499,
    img: "https://frutafresca.in/img/hamper2.jpg",
    desc: "A curated everyday selection of six seasonal fruits in an artisanal pine kraft crate with wood-wool bedding.",
    items: ["Alphonso Mango", "Fuji Apple", "Pomegranate", "Kiwi", "Elaichi Banana", "Valencia Orange"],
    badge: "Popular Gift"
  },
  {
    id: "festive",
    name: "Festive Premium Hamper",
    tagline: "ROYAL CELEBRATION BOX",
    price: 3299,
    img: "https://frutafresca.in/img/exotic_1.jpg",
    desc: "Exotic and regional best-sellers paired with Iranian pistachios and Medjool dates in a keepsake gold-embossed chest.",
    items: ["Dragon Fruit", "Hass Avocado", "Blueberries", "Alphonso Mango", "Shahi Litchi", "Premium Dry Fruits"],
    badge: "Bestseller"
  },
  {
    id: "getwell",
    name: "Get Well Soon Box",
    tagline: "IMMUNITY & VITALITY RECOVERY",
    price: 1199,
    img: "https://frutafresca.in/img/bowl.jpg",
    desc: "Light, immune-boosting high-vitamin fruits accompanied by organic floral honey and a personalized calligraphy note.",
    items: ["Zespri Kiwi", "Bhagwa Pomegranate", "Organic Blueberries", "Washington Green Apple"],
    badge: "Care Package"
  }
];

const SUBSCRIPTIONS = [
  {
    id: "daily",
    name: "Daily Fresh Cut Bowl",
    tagline: "COLD-PRESSED MORNING DETOX",
    price: 199,
    cadence: "per day",
    img: "https://frutafresca.in/img/exotic-6.jpg",
    blurb: "A 400g single-serve bowl of peeled, cut, ready-to-eat seasonal fruits delivered at your doorstep every morning before 8 AM.",
    perks: ["Guaranteed before 8:00 AM", "Zero preparation or peeling", "Skip or pause anytime with 1 tap", "Eco-friendly compostable bowl"]
  },
  {
    id: "weekly",
    name: "Weekly Seasonal Harvest Box",
    tagline: "FAMILY ESSENTIAL ORCHARD CRATE",
    price: 899,
    cadence: "per week",
    img: "https://frutafresca.in/img/exotice45.jpg",
    blurb: "5 to 7 kg of hand-picked seasonal fruits custom-curated every Sunday. Feeds a family of 3–4 for the full week.",
    popular: true,
    perks: ["Free 2°C temperature delivery", "Customise fruit preferences", "Pause while traveling", "Refractometer certified sweetness"]
  },
  {
    id: "monthly",
    name: "Monthly Exotic Discovery Crate",
    tagline: "RARE AIR-FLOWN CONNOISSEUR CLUB",
    price: 2499,
    cadence: "per month",
    img: "https://frutafresca.in/img/dragon.jpg",
    blurb: "Exclusive access to rare imports, limited-harvest exotics, and first-batch heirloom varieties with chef tasting guides.",
    perks: ["First access to rare imports", "Collector fruit tasting card", "Direct grower provenance story", "Complimentary gift packaging"]
  }
];

// Combine all items for universal catalog filtering
const ALL_CATALOG_ITEMS = [...FRUITS, ...DRYFRUITS];

console.log("Ready to assemble HTML with Fruits:", FRUITS.length, "DryFruits:", DRYFRUITS.length);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <title>Fruta Fresca — 3D Orchard Harvest Experience | Purveyors of Fine Fruits & Dry Fruits</title>
  <meta name="description" content="Experience Fruta Fresca: Farm-to-table Ratnagiri Alphonso mangoes, royal dry fruits & nuts, exotic dragon fruit, custom 3-pack crates, and artisan hampers." />
  <link rel="icon" href="https://frutafresca.in/img/bowl.jpg" />

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,400&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700;800;900&display=swap" rel="stylesheet" />

  <!-- External Libraries -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"></script>

  <style>
    /* ========================================================
       FUTURISTIC DESIGN SYSTEM & THEME VARIABLES
       ======================================================== */
    :root {
      --fruit-color: #F59E0B;
      --fruit-deep: #451A03;
      --fruit-glow: #FCD34D;
      --fruit-accent: #FEF3C7;
      --fruit-ink: #FFFFFF;
      --bg-dark: #0A0F0D;
      --paper: #FFFFFF;
      --ink: #101813;
      --muted: rgba(255, 255, 255, 0.65);
      --green-brand: #225739;
      --leaf-bright: #34D399;
      --gold-dryfruit: #D97706;
      --font-display: 'Space Grotesk', -apple-system, sans-serif;
      --font-serif: 'Fraunces', Georgia, serif;
      --font-sans: 'Plus Jakarta Sans', -apple-system, sans-serif;
      --safe-header-height: 74px;
      --transition-smooth: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    html {
      font-family: var(--font-sans);
      background: var(--bg-dark);
      color: #fff;
      overflow-x: hidden;
      user-select: none;
      scroll-behavior: smooth;
    }

    body {
      position: relative;
      min-height: 100vh;
      min-height: 100dvh;
      background-color: var(--bg-dark);
      color: #fff;
      overflow-x: hidden;
      touch-action: pan-y;
    }

    /* Fixed 3D WebGL Canvas */
    #webgl-canvas-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      z-index: 1;
      pointer-events: none;
      touch-action: pan-y;
    }

    /* Concentric Dynamic Radial Background Rings */
    .fruit-rings-bg {
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 140vmax;
      height: 140vmax;
      border-radius: 50%;
      z-index: 0;
      pointer-events: none;
      background: radial-gradient(circle, 
        var(--fruit-deep) 0%, 
        rgba(15, 23, 18, 0.96) 42%, 
        var(--bg-dark) 72%);
      transition: background 0.75s cubic-bezier(0.16, 1, 0.3, 1);
      will-change: background;
    }

    .fruit-rings-bg::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: repeating-radial-gradient(
        circle at center,
        transparent 0,
        transparent 48px,
        rgba(255, 255, 255, 0.028) 49px,
        transparent 50px
      );
      opacity: 0.9;
    }

    /* Top Guidance Floating Bar */
    .top-guidance-pill {
      position: fixed;
      top: 86px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 90;
      background: rgba(18, 28, 22, 0.85);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 100px;
      padding: 6px 18px;
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.88);
      pointer-events: none;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
      transition: opacity 0.3s;
    }

    /* Site Header */
    .site-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: var(--safe-header-height);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 4vw;
      z-index: 100;
      background: rgba(10, 15, 13, 0.88);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: 12px;
      text-decoration: none;
      color: #fff;
    }

    .brand-icon-leaf {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      background: linear-gradient(135deg, #225739 0%, #34D399 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 14px rgba(52, 211, 153, 0.35);
    }

    .brand-text h1 {
      font-family: var(--font-display);
      font-size: 1.35rem;
      font-weight: 900;
      letter-spacing: -0.02em;
      line-height: 1;
    }

    .brand-text span {
      font-size: 0.62rem;
      letter-spacing: 0.18em;
      color: #34D399;
      font-weight: 800;
      display: block;
      margin-top: 3px;
    }

    .nav-pills {
      display: flex;
      align-items: center;
      gap: 6px;
      background: rgba(255, 255, 255, 0.05);
      padding: 5px;
      border-radius: 100px;
      border: 1px solid rgba(255, 255, 255, 0.08);
    }

    .nav-pill {
      padding: 7px 15px;
      border-radius: 100px;
      font-size: 0.76rem;
      font-weight: 700;
      color: rgba(255, 255, 255, 0.7);
      text-decoration: none;
      transition: all 0.2s;
      white-space: nowrap;
    }

    .nav-pill:hover, .nav-pill.active {
      color: #000;
      background: #FFFFFF;
      box-shadow: 0 4px 12px rgba(255, 255, 255, 0.25);
    }

    .nav-pill.dryfruits-pill {
      color: #FDE68A;
      border: 1px solid rgba(217, 119, 6, 0.4);
    }
    .nav-pill.dryfruits-pill:hover {
      background: #D97706;
      color: #FFF;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .sound-toggle-btn {
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 100px;
      padding: 8px 14px;
      display: flex;
      align-items: center;
      gap: 8px;
      color: #fff;
      font-size: 0.72rem;
      font-weight: 800;
      cursor: pointer;
      transition: all 0.25s;
    }

    .sound-toggle-btn.active {
      background: rgba(52, 211, 153, 0.18);
      border-color: #34D399;
      color: #34D399;
    }

    .sound-waves {
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 12px;
    }

    .sound-waves span {
      width: 2px;
      background: currentColor;
      border-radius: 2px;
      animation: sound-wave 0.8s ease-in-out infinite alternate;
    }

    .sound-waves span:nth-child(1) { height: 4px; }
    .sound-waves span:nth-child(2) { height: 12px; animation-delay: 0.2s; }
    .sound-waves span:nth-child(3) { height: 7px; animation-delay: 0.4s; }

    @keyframes sound-wave {
      0% { height: 3px; }
      100% { height: 12px; }
    }

    .cart-btn {
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 100px;
      padding: 8px 16px;
      display: flex;
      align-items: center;
      gap: 8px;
      color: #fff;
      cursor: pointer;
      font-weight: 800;
      font-size: 0.82rem;
      transition: all 0.25s;
    }

    .cart-btn:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: #fff;
    }

    .cart-counter {
      background: #E11D48;
      color: #fff;
      font-size: 0.7rem;
      font-weight: 900;
      padding: 2px 7px;
      border-radius: 100px;
    }

    .first-dibs-btn {
      background: #FFFFFF;
      color: #0A0F0D;
      border: none;
      border-radius: 100px;
      padding: 10px 20px;
      font-size: 0.8rem;
      font-weight: 900;
      letter-spacing: 0.04em;
      cursor: pointer;
      transition: all 0.25s;
      box-shadow: 0 4px 16px rgba(255, 255, 255, 0.25);
    }

    .first-dibs-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(255, 255, 255, 0.4);
    }

    /* Main Container */
    main {
      position: relative;
      z-index: 10;
    }

    /* SECTION 1: HERO 3D FRUIT CAROUSEL ARC */
    .hero-section {
      position: relative;
      width: 100vw;
      height: 100vh;
      height: 100dvh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: calc(var(--safe-header-height) + 24px) 5vw 40px;
      pointer-events: none;
    }

    #hero-carousel-trigger {
      position: absolute;
      inset: 0;
      pointer-events: auto;
      cursor: grab;
      z-index: 5;
    }

    #hero-carousel-trigger:active {
      cursor: grabbing;
    }

    .carousel-nav-controls {
      position: absolute;
      top: 52%;
      left: 0;
      right: 0;
      transform: translateY(-50%);
      display: flex;
      justify-content: space-between;
      padding: 0 3vw;
      z-index: 20;
      pointer-events: none;
    }

    .carousel-arrow {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      background: rgba(18, 28, 22, 0.8);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.4rem;
      cursor: pointer;
      pointer-events: auto;
      transition: all 0.25s;
    }

    .carousel-arrow:hover {
      background: #FFFFFF;
      color: #000;
      transform: scale(1.1);
      box-shadow: 0 8px 24px rgba(255, 255, 255, 0.35);
    }

    .hero-content {
      position: relative;
      z-index: 15;
      text-align: center;
      margin-top: 10px;
      pointer-events: auto;
    }

    .hero-fruit-tagline {
      font-size: clamp(0.75rem, 1.4vw, 0.95rem);
      font-weight: 800;
      letter-spacing: 0.25em;
      color: var(--fruit-glow);
      text-transform: uppercase;
      margin-bottom: 8px;
    }

    .hero-title-huge {
      font-family: var(--font-display);
      font-size: clamp(2.8rem, 8vw, 6.2rem);
      font-weight: 900;
      line-height: 0.94;
      letter-spacing: -0.03em;
      text-transform: uppercase;
      text-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
      background: linear-gradient(180deg, #FFFFFF 30%, rgba(255, 255, 255, 0.75) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-bottom-bar {
      position: relative;
      z-index: 15;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      pointer-events: auto;
    }

    .hero-num-huge {
      font-family: var(--font-display);
      font-size: clamp(3.2rem, 7.5vw, 6rem);
      font-weight: 900;
      line-height: 0.85;
      color: rgba(255, 255, 255, 0.2);
      letter-spacing: -0.05em;
    }

    .autoplay-pill {
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 100px;
      padding: 10px 20px;
      font-size: 0.75rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      color: #fff;
      cursor: pointer;
      transition: all 0.25s;
    }

    .autoplay-pill:hover, .autoplay-pill.active {
      background: rgba(255, 255, 255, 0.2);
      border-color: var(--fruit-glow);
    }

    /* SECTION 2: INSIDE STORY / COLD-CHAIN PINNED SECTION */
    .story-section {
      position: relative;
      min-height: 100vh;
      width: 100vw;
      background: #0D1612;
      z-index: 15;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 100px 6vw;
      box-shadow: 0 -20px 50px rgba(0, 0, 0, 0.5);
    }

    .story-container {
      width: 100%;
      max-width: 1240px;
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .chapter-badge-row {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 22px;
    }

    .chapter-step-badge {
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 100px;
      padding: 4px 12px;
      font-size: 0.72rem;
      font-weight: 800;
      color: #fff;
    }

    .chapter-progress-bar {
      width: 130px;
      height: 4px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 4px;
      overflow: hidden;
    }

    .chapter-progress-fill {
      width: 25%;
      height: 100%;
      background: var(--fruit-glow);
      transition: width 0.4s;
    }

    .chapter-subtitle {
      font-size: 0.8rem;
      letter-spacing: 0.22em;
      font-weight: 800;
      color: var(--fruit-glow);
      text-transform: uppercase;
    }

    .story-heading {
      font-family: var(--font-display);
      font-size: clamp(2.4rem, 5.2vw, 4.4rem);
      font-weight: 900;
      line-height: 1.02;
      letter-spacing: -0.01em;
      margin-bottom: 20px;
      text-transform: uppercase;
    }

    .story-copy {
      font-size: 1.1rem;
      line-height: 1.65;
      color: var(--muted);
      margin-bottom: 32px;
      max-width: 520px;
    }

    .chapters-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .chapter-nav-item {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 18px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.07);
      cursor: pointer;
      transition: all 0.25s;
    }

    .chapter-nav-item:hover, .chapter-nav-item.active {
      background: rgba(255, 255, 255, 0.14);
      border-color: var(--fruit-glow);
    }

    .chapter-nav-item span.c-num {
      font-weight: 900;
      color: var(--fruit-glow);
    }

    .story-right-inspection {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 520px;
    }

    .inspection-fruit-wrapper {
      position: relative;
      width: min(340px, 80vw);
      height: min(480px, 65vh);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .inspection-fruit-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 28px;
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.9);
      border: 2px solid rgba(255, 255, 255, 0.15);
      transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Hotspots */
    .hotspot-pin {
      position: absolute;
      z-index: 30;
      cursor: pointer;
    }

    .hotspot-dot {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #FFFFFF;
      box-shadow: 0 0 0 5px rgba(255, 255, 255, 0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      animation: pulse-pin 2s infinite;
    }

    @keyframes pulse-pin {
      0% { transform: scale(1); box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.4); }
      50% { transform: scale(1.15); box-shadow: 0 0 0 8px rgba(255, 255, 255, 0.15); }
      100% { transform: scale(1); box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.4); }
    }

    .hotspot-card {
      position: absolute;
      top: -10px;
      left: 32px;
      width: 230px;
      background: rgba(15, 23, 18, 0.94);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 12px;
      padding: 12px 14px;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.6);
      pointer-events: none;
      transition: all 0.3s;
    }

    .hotspot-card h5 {
      font-size: 0.74rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      color: var(--fruit-glow);
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .hotspot-card p {
      font-size: 0.78rem;
      line-height: 1.35;
      color: rgba(255, 255, 255, 0.88);
    }

    /* SECTION 3: THE FRUIT WALL & ALL HARVESTS COLLECTION */
    .fruit-wall-section {
      position: relative;
      min-height: 100vh;
      width: 100vw;
      background: #F7F5EE;
      color: #121A15;
      z-index: 20;
      padding: 100px 5vw;
    }

    .wall-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      margin-bottom: 30px;
      gap: 20px;
      flex-wrap: wrap;
    }

    .wall-header h2 {
      font-family: var(--font-display);
      font-size: clamp(2.8rem, 7.5vw, 5.8rem);
      font-weight: 900;
      line-height: 0.95;
      letter-spacing: -0.02em;
      text-transform: uppercase;
    }

    .wall-header p {
      font-size: 1.05rem;
      color: #555;
      max-width: 540px;
      line-height: 1.5;
    }

    /* Category Filter Pills & Search Toolbar */
    .wall-toolbar {
      background: #FFFFFF;
      padding: 16px 20px;
      border-radius: 20px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
      margin-bottom: 34px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .filter-pills-row {
      display: flex;
      align-items: center;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 4px;
      -webkit-overflow-scrolling: touch;
    }

    .filter-pills-row::-webkit-scrollbar {
      display: none;
    }

    .filter-pill {
      background: #F1EFEA;
      color: #333;
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 100px;
      padding: 8px 18px;
      font-size: 0.78rem;
      font-weight: 800;
      cursor: pointer;
      white-space: nowrap;
      transition: all 0.2s;
    }

    .filter-pill:hover {
      background: #E5E3DD;
    }

    .filter-pill.active {
      background: #121A15;
      color: #FFFFFF;
      border-color: #121A15;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
    }

    .filter-pill.gold-pill {
      border: 1px solid rgba(217, 119, 6, 0.4);
      color: #B45309;
    }
    .filter-pill.gold-pill.active {
      background: #B45309;
      color: #FFF;
      border-color: #B45309;
    }

    .search-sort-row {
      display: flex;
      align-items: center;
      gap: 14px;
      flex-wrap: wrap;
    }

    .search-box-wrapper {
      flex: 1;
      min-width: 260px;
      position: relative;
    }

    .search-input {
      width: 100%;
      background: #F8F7F4;
      border: 1px solid rgba(0, 0, 0, 0.12);
      border-radius: 12px;
      padding: 12px 18px 12px 42px;
      font-size: 0.9rem;
      font-weight: 600;
      color: #121A15;
      outline: none;
      transition: border-color 0.2s;
    }

    .search-input:focus {
      border-color: #225739;
      background: #FFF;
    }

    .search-icon {
      position: absolute;
      top: 50%;
      left: 14px;
      transform: translateY(-50%);
      color: #888;
      pointer-events: none;
    }

    .sort-select {
      background: #F8F7F4;
      border: 1px solid rgba(0, 0, 0, 0.12);
      border-radius: 12px;
      padding: 12px 16px;
      font-size: 0.85rem;
      font-weight: 700;
      color: #121A15;
      outline: none;
      cursor: pointer;
    }

    .catalog-count-badge {
      font-size: 0.82rem;
      font-weight: 800;
      color: #666;
    }

    /* Grid of All Cards */
    .wall-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 28px;
    }

    .wall-card {
      position: relative;
      background: #FFFFFF;
      border-radius: 26px;
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
      cursor: pointer;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s;
      transform-style: preserve-3d;
      border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .wall-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 24px 50px rgba(0, 0, 0, 0.15);
    }

    .wall-card.dryfruit-card {
      border-top: 4px solid #D97706;
    }

    .wall-card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 12px;
      position: relative;
      z-index: 5;
    }

    .wall-card-origin {
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      color: #666;
      text-transform: uppercase;
    }

    .wall-card-tag {
      background: rgba(34, 87, 57, 0.12);
      color: #225739;
      font-size: 0.7rem;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 100px;
    }

    .wall-card-tag.dryfruit-tag {
      background: rgba(217, 119, 6, 0.15);
      color: #B45309;
    }

    .wall-card-title {
      font-family: var(--font-display);
      font-size: 1.65rem;
      font-weight: 900;
      line-height: 1.1;
      text-transform: uppercase;
      color: #121A15;
      margin-bottom: 8px;
      position: relative;
      z-index: 5;
    }

    .wall-card-desc {
      font-size: 0.84rem;
      line-height: 1.45;
      color: #555;
      margin-bottom: 14px;
      position: relative;
      z-index: 5;
    }

    .wall-card-fruit-container {
      position: relative;
      width: 100%;
      height: 240px;
      border-radius: 20px;
      overflow: hidden;
      margin-bottom: 16px;
      background: #F4F2EC;
    }

    .wall-card-fruit-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .wall-card:hover .wall-card-fruit-img {
      transform: scale(1.08);
    }

    /* Fruity slice peek floating from behind on hover */
    .wall-card-slice-peek {
      position: absolute;
      bottom: 24px;
      right: -20px;
      width: 110px;
      height: 110px;
      border-radius: 50%;
      overflow: hidden;
      opacity: 0;
      transform: scale(0.6) rotate(20deg);
      transition: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
      border: 4px solid #FFFFFF;
      z-index: 6;
      pointer-events: none;
    }

    .wall-card-slice-peek img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .wall-card:hover .wall-card-slice-peek,
    .wall-card.active-peek .wall-card-slice-peek {
      opacity: 1;
      transform: scale(1) rotate(0deg);
      right: 15px;
    }

    /* Pack Selection Pills */
    .wall-pack-selector {
      display: flex;
      gap: 6px;
      margin-bottom: 16px;
      position: relative;
      z-index: 5;
      flex-wrap: wrap;
    }

    .pack-pill {
      background: #F1EFEA;
      color: #333;
      border: 1px solid rgba(0, 0, 0, 0.08);
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 0.72rem;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
    }

    .pack-pill:hover {
      background: #E5E3DD;
    }

    .pack-pill.active {
      background: #225739;
      color: #FFFFFF;
      border-color: #225739;
    }

    .pack-pill.gold-pack.active {
      background: #D97706;
      border-color: #D97706;
      color: #FFF;
    }

    /* Price and Action Row */
    .wall-card-bottom {
      position: relative;
      z-index: 5;
      display: flex;
      flex-direction: column;
      gap: 12px;
      border-top: 1px solid rgba(0, 0, 0, 0.06);
      padding-top: 14px;
    }

    .wall-price-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
    }

    .wall-price-huge {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 900;
      color: #121A15;
    }

    .wall-price-unit {
      font-size: 0.75rem;
      font-weight: 700;
      color: #777;
      margin-left: 4px;
    }

    .wall-actions-row {
      display: grid;
      grid-template-columns: 100px 1fr 48px;
      gap: 8px;
      align-items: center;
    }

    /* Quantity Stepper */
    .qty-stepper {
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #F1EFEA;
      border-radius: 100px;
      padding: 4px 8px;
    }

    .qty-btn {
      background: none;
      border: none;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      cursor: pointer;
      font-weight: 900;
      font-size: 0.95rem;
      color: #121A15;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .qty-btn:hover {
      background: #E0DDD5;
    }

    .qty-val {
      font-weight: 800;
      font-size: 0.85rem;
    }

    .card-add-cart-btn {
      background: #121A15;
      color: #FFFFFF;
      border: none;
      border-radius: 100px;
      padding: 10px 14px;
      font-size: 0.78rem;
      font-weight: 900;
      letter-spacing: 0.04em;
      cursor: pointer;
      transition: all 0.25s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
    }

    .card-add-cart-btn:hover {
      background: #225739;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(34, 87, 57, 0.3);
    }

    .card-add-cart-btn.gold-btn:hover {
      background: #D97706;
      box-shadow: 0 4px 12px rgba(217, 119, 6, 0.35);
    }

    .card-whatsapp-quick-btn {
      background: #25D366;
      color: #FFF;
      border: none;
      border-radius: 50%;
      width: 42px;
      height: 42px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.25s;
    }

    .card-whatsapp-quick-btn:hover {
      transform: scale(1.1);
      box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
    }

    /* SECTION: ROYAL DRY FRUITS DEDICATED SHOWCASE */
    .dryfruits-section {
      position: relative;
      background: #140E0A;
      color: #FFF;
      z-index: 24;
      padding: 100px 5vw;
      border-top: 1px solid rgba(217, 119, 6, 0.2);
    }

    .dryfruits-hero-banner {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      gap: 40px;
      align-items: center;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(217, 119, 6, 0.3);
      border-radius: 28px;
      padding: 36px 40px;
      margin-bottom: 50px;
    }

    .dryfruits-hero-img {
      width: 100%;
      height: 340px;
      object-fit: cover;
      border-radius: 20px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
    }

    .dryfruits-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 26px;
    }

    /* SECTION 4: BUILD YOUR FRUIT CRATE (BUILD-A-BOX) */
    .builder-section {
      position: relative;
      min-height: 100vh;
      width: 100vw;
      background: #0E1612;
      color: #FFFFFF;
      z-index: 25;
      padding: 100px 5vw;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .builder-header {
      margin-bottom: 40px;
    }

    .builder-header span.concept-tag {
      font-size: 0.78rem;
      letter-spacing: 0.22em;
      font-weight: 800;
      color: var(--fruit-glow);
      text-transform: uppercase;
    }

    .builder-header h2 {
      font-family: var(--font-display);
      font-size: clamp(2.4rem, 5.5vw, 4.6rem);
      font-weight: 900;
      line-height: 1;
      text-transform: uppercase;
      margin-top: 8px;
    }

    .builder-layout {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 40px;
      align-items: center;
    }

    .builder-flavors-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(105px, 1fr));
      gap: 12px;
      max-height: 520px;
      overflow-y: auto;
      padding-right: 8px;
    }

    .builder-flavors-grid::-webkit-scrollbar {
      width: 4px;
    }
    .builder-flavors-grid::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.2);
      border-radius: 4px;
    }

    .box-picker-btn {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 10px 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      transition: all 0.25s;
    }

    .box-picker-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.3);
    }

    .box-picker-btn.active {
      border-color: var(--fruit-glow);
      background: rgba(255, 255, 255, 0.1);
    }

    .picker-thumb-wrapper {
      width: 60px;
      height: 72px;
      border-radius: 10px;
      overflow: hidden;
      margin-bottom: 6px;
    }

    .picker-thumb-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .picker-name {
      font-size: 0.68rem;
      font-weight: 700;
      text-align: center;
      margin-bottom: 6px;
      height: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1.1;
    }

    .picker-counter {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.8rem;
      font-weight: 800;
    }

    .box-picker-btn.active .picker-counter {
      background: #FFFFFF;
      color: var(--bg-dark);
    }

    /* Platter & Tray */
    .builder-tray-display {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
    }

    .circular-tray-platter {
      position: relative;
      width: 100%;
      max-width: 520px;
      height: 440px;
      background: radial-gradient(circle at center, rgba(34, 87, 57, 0.6) 0%, rgba(14, 28, 20, 0.9) 70%, transparent 100%);
      border-radius: 50%;
      border: 1px dashed rgba(255, 255, 255, 0.18);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
      padding: 0 16px;
    }

    .tray-slot {
      width: 120px;
      height: 260px;
      border-radius: 18px;
      border: 2px dashed rgba(255, 255, 255, 0.22);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      transition: all 0.3s;
    }

    .tray-slot-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      color: rgba(255, 255, 255, 0.4);
    }

    .tray-slot-empty .slot-num {
      font-family: var(--font-display);
      font-size: 1.6rem;
      font-weight: 800;
    }

    .tray-slot-empty .slot-placeholder {
      font-size: 0.62rem;
      letter-spacing: 0.1em;
      font-weight: 700;
    }

    .tray-fruit-wrapper {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .tray-fruit-img {
      width: 100%;
      height: 80%;
      object-fit: cover;
      border-radius: 14px;
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.6);
    }

    .tray-fruit-label {
      font-size: 0.7rem;
      font-weight: 800;
      text-transform: uppercase;
      margin-top: 6px;
      text-align: center;
    }

    .slot-remove-btn {
      position: absolute;
      top: -8px;
      right: -8px;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: #000;
      border: 1px solid rgba(255, 255, 255, 0.3);
      color: #fff;
      font-size: 0.8rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
    }

    .slot-remove-btn:hover {
      background: #E11D48;
    }

    .builder-bottom-cta {
      width: 100%;
      max-width: 520px;
      margin-top: 24px;
    }

    .tray-checkout-action-btn {
      width: 100%;
      background: rgba(255, 255, 255, 0.15);
      color: rgba(255, 255, 255, 0.5);
      border: none;
      border-radius: 100px;
      padding: 16px 28px;
      font-size: 0.95rem;
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: not-allowed;
      transition: all 0.3s;
    }

    .tray-checkout-action-btn.ready {
      background: var(--fruit-color);
      color: #000;
      cursor: pointer;
      box-shadow: 0 10px 30px rgba(245, 158, 11, 0.4);
    }

    .tray-checkout-action-btn.ready:hover {
      transform: translateY(-2px);
      filter: brightness(1.1);
    }

    /* SECTION 5: THE ORCHARD RACK */
    .rack-section {
      position: relative;
      min-height: 100vh;
      width: 100vw;
      background: #EFECE6;
      color: #121A15;
      z-index: 28;
      padding: 80px 0;
      overflow: hidden;
    }

    .rack-header {
      padding: 0 6vw;
      margin-bottom: 30px;
    }

    .rack-header span.tag {
      font-size: 0.76rem;
      font-weight: 800;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: #666;
    }

    .rack-header h2 {
      font-family: var(--font-display);
      font-size: clamp(2.6rem, 6.5vw, 5.2rem);
      font-weight: 900;
      text-transform: uppercase;
      line-height: 0.95;
      margin-top: 6px;
    }

    .rack-rail-container {
      position: relative;
      width: 100%;
      overflow-x: auto;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch;
      scroll-snap-type: x mandatory;
      padding: 40px 6vw;
    }

    .rack-rail-container::-webkit-scrollbar {
      display: none;
    }

    .rack-hanging-bar {
      position: absolute;
      top: 75px;
      left: 0;
      right: 0;
      height: 6px;
      background: linear-gradient(180deg, #b0b0b0 0%, #d4d4d4 50%, #8c8c8c 100%);
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
      z-index: 1;
    }

    .rack-track {
      display: flex;
      gap: 40px;
      position: relative;
      z-index: 2;
      width: max-content;
    }

    .rack-item {
      width: 210px;
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      cursor: grab;
      scroll-snap-align: center;
    }

    .rack-hook {
      margin-bottom: -10px;
    }

    .rack-tag {
      background: #FFFFFF;
      border-radius: 6px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
      padding: 4px 10px;
      display: flex;
      align-items: center;
      gap: 6px;
      font-weight: 800;
      font-size: 0.72rem;
      margin-bottom: 10px;
    }

    .rack-tag .tag-brix {
      color: #E89824;
    }

    .rack-fruit-wrapper {
      width: 170px;
      height: 280px;
      border-radius: 18px;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      transform-origin: top center;
      cursor: pointer;
      box-shadow: 0 16px 30px rgba(0, 0, 0, 0.25);
    }

    .rack-fruit-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .rack-meta {
      text-align: center;
      margin-top: 16px;
    }

    .rack-flavor-num {
      font-size: 0.72rem;
      font-weight: 700;
      color: #777;
      letter-spacing: 0.15em;
    }

    .rack-flavor-name {
      font-family: var(--font-display);
      font-size: 1.15rem;
      font-weight: 900;
      text-transform: uppercase;
      margin: 4px 0 10px;
    }

    .rack-taste-btn {
      background: transparent;
      border: 1px solid #121A15;
      border-radius: 100px;
      padding: 6px 16px;
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      cursor: pointer;
      transition: all 0.25s;
    }

    .rack-taste-btn:hover {
      background: #121A15;
      color: #FFFFFF;
    }

    .rack-dial-wrapper {
      position: relative;
      max-width: 800px;
      margin: 24px auto 0;
      padding: 0 30px;
    }

    .rack-dial-ticks {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      height: 36px;
      border-bottom: 2px solid rgba(0, 0, 0, 0.15);
      position: relative;
      cursor: pointer;
    }

    .dial-tick {
      width: 1px;
      height: 10px;
      background: rgba(0, 0, 0, 0.3);
      position: relative;
    }

    .dial-tick.major {
      height: 22px;
      width: 2px;
      background: #000;
    }

    .dial-tick.major span {
      position: absolute;
      top: -16px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 0.65rem;
      font-weight: 800;
    }

    #rack-dial-cursor {
      position: absolute;
      bottom: 0;
      left: 0%;
      width: 4px;
      height: 28px;
      background: #E89824;
      border-radius: 2px;
      box-shadow: 0 0 10px rgba(232, 152, 36, 0.6);
      pointer-events: none;
    }

    /* SECTION 6: CURATED HAMPERS */
    .hampers-section {
      position: relative;
      background: #101914;
      color: #FFF;
      z-index: 30;
      padding: 100px 5vw;
    }

    .hampers-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 32px;
      margin-top: 40px;
    }

    .hamper-card {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.3s, border-color 0.3s;
    }

    .hamper-card:hover {
      transform: translateY(-6px);
      border-color: #34D399;
    }

    .hamper-img-wrapper {
      width: 100%;
      height: 240px;
      position: relative;
    }

    .hamper-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .hamper-badge {
      position: absolute;
      top: 14px;
      right: 14px;
      background: #E11D48;
      color: #fff;
      font-size: 0.72rem;
      font-weight: 900;
      padding: 4px 12px;
      border-radius: 100px;
      text-transform: uppercase;
    }

    .hamper-body {
      padding: 24px;
      display: flex;
      flex-direction: column;
      flex: 1;
      justify-content: space-between;
    }

    .hamper-items-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 16px 0 20px;
    }

    .hamper-item-tag {
      background: rgba(255, 255, 255, 0.08);
      font-size: 0.7rem;
      padding: 4px 10px;
      border-radius: 6px;
      color: #ccc;
    }

    /* SECTION 7: SUBSCRIPTIONS */
    .subscriptions-section {
      position: relative;
      background: #0A0F0D;
      color: #FFF;
      z-index: 32;
      padding: 100px 5vw;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
    }

    .sub-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 32px;
      margin-top: 40px;
    }

    .sub-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 24px;
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      position: relative;
      transition: all 0.3s;
    }

    .sub-card.popular {
      border-color: #F59E0B;
      background: rgba(245, 158, 11, 0.04);
    }

    .sub-popular-pill {
      position: absolute;
      top: -12px;
      left: 50%;
      transform: translateX(-50%);
      background: #F59E0B;
      color: #000;
      font-size: 0.68rem;
      font-weight: 900;
      padding: 4px 14px;
      border-radius: 100px;
      letter-spacing: 0.1em;
    }

    /* PRELOADER */
    #preloader {
      position: fixed;
      inset: 0;
      background: #060B08;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px;
      transition: opacity 0.8s ease, visibility 0.8s;
    }

    .preloader-brand {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 6vw, 3.4rem);
      font-weight: 900;
      letter-spacing: 0.08em;
      margin-bottom: 12px;
      text-align: center;
    }

    .preloader-bar-bg {
      width: min(300px, 80vw);
      height: 4px;
      background: rgba(255, 255, 255, 0.15);
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 14px;
    }

    #preloader-bar-fill {
      width: 0%;
      height: 100%;
      background: linear-gradient(90deg, #F59E0B, #10B981);
      transition: width 0.2s;
    }

    #preloader-text {
      font-size: 0.74rem;
      letter-spacing: 0.2em;
      color: rgba(255, 255, 255, 0.7);
      font-weight: 800;
      text-align: center;
    }

    /* SLIDE-OVER CART DRAWER */
    #cart-drawer {
      position: fixed;
      top: 0;
      right: -480px;
      width: 100%;
      max-width: 440px;
      height: 100vh;
      height: 100dvh;
      background: #111A14;
      box-shadow: -15px 0 45px rgba(0, 0, 0, 0.6);
      z-index: 200;
      padding: 24px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    #cart-drawer.open {
      right: 0;
    }

    .cart-drawer-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .cart-drawer-close {
      background: none;
      border: none;
      color: #fff;
      font-size: 1.4rem;
      cursor: pointer;
    }

    /* Free Delivery Progress Bar */
    .free-delivery-bar-wrapper {
      background: rgba(255, 255, 255, 0.05);
      padding: 12px 14px;
      border-radius: 12px;
      margin: 14px 0 10px;
    }

    .free-delivery-text {
      font-size: 0.74rem;
      font-weight: 700;
      color: #34D399;
      margin-bottom: 6px;
      display: flex;
      justify-content: space-between;
    }

    .free-delivery-track {
      width: 100%;
      height: 5px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 10px;
      overflow: hidden;
    }

    .free-delivery-fill {
      height: 100%;
      background: #34D399;
      transition: width 0.3s;
    }

    /* Cart Items List */
    .cart-items-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 14px 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .cart-item-row {
      display: flex;
      align-items: center;
      gap: 12px;
      background: rgba(255, 255, 255, 0.04);
      padding: 10px 12px;
      border-radius: 14px;
    }

    .cart-item-thumb {
      width: 50px;
      height: 50px;
      border-radius: 10px;
      object-fit: cover;
    }

    .cart-item-info {
      flex: 1;
    }

    .cart-item-name {
      font-size: 0.85rem;
      font-weight: 800;
      color: #FFF;
    }

    .cart-item-sub {
      font-size: 0.72rem;
      color: #888;
    }

    .cart-item-price {
      font-size: 0.88rem;
      font-weight: 800;
      color: #34D399;
    }

    .cart-item-delete {
      background: none;
      border: none;
      color: #777;
      cursor: pointer;
      font-size: 0.9rem;
      padding: 4px;
    }

    .cart-item-delete:hover {
      color: #E11D48;
    }

    .cart-drawer-footer {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 16px;
    }

    .cart-totals-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.85rem;
      color: #AAA;
      margin-bottom: 6px;
    }

    .cart-totals-row.grand {
      font-size: 1.15rem;
      font-weight: 900;
      color: #FFF;
      margin: 10px 0 14px;
    }

    .btn-whatsapp-cart {
      background: #25D366;
      color: #fff;
      border: none;
      border-radius: 100px;
      padding: 14px;
      font-weight: 800;
      font-size: 0.92rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      margin-top: 10px;
      transition: all 0.25s;
    }

    .btn-whatsapp-cart:hover {
      background: #1EBE5D;
    }

    /* TASTE MODAL */
    #flavor-modal {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      z-index: 300;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    #flavor-modal.open {
      display: flex;
    }

    .flavor-modal-card {
      background: #141F18;
      border-radius: 26px;
      max-width: 760px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      padding: 36px 30px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      display: grid;
      grid-template-columns: 240px 1fr;
      gap: 30px;
      position: relative;
    }

    .modal-close-btn {
      position: absolute;
      top: 18px;
      right: 18px;
      background: rgba(255, 255, 255, 0.1);
      border: none;
      color: #fff;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
    }

    /* Site Footer */
    .site-footer {
      background: #060B08;
      padding: 60px 5vw 40px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      color: #666;
      font-size: 0.85rem;
    }

    .footer-top {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 30px;
      margin-bottom: 40px;
    }

    .footer-col h4 {
      color: #FFF;
      font-size: 0.95rem;
      margin-bottom: 12px;
      font-family: var(--font-display);
    }

    .footer-col ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .footer-col a {
      color: #888;
      text-decoration: none;
      transition: color 0.2s;
    }

    .footer-col a:hover {
      color: #34D399;
    }

    /* Mobile Adaptations */
    @media (max-width: 768px) {
      .site-header { padding: 0 16px; }
      .nav-pills { display: none; }
      .story-container, .builder-layout, .dryfruits-hero-banner { grid-template-columns: 1fr; }
      .flavor-modal-card { grid-template-columns: 1fr; }
      .circular-tray-platter { max-width: 340px; height: 320px; gap: 8px; }
      .tray-slot { width: 95px; height: 210px; }
      .hero-title-huge { font-size: clamp(2.2rem, 9.5vw, 3.5rem); }
      .hero-num-huge { font-size: 3rem; }
      .top-guidance-pill { font-size: 0.62rem; top: 72px; padding: 4px 10px; }
      .wall-actions-row { grid-template-columns: 85px 1fr 38px; }
    }
  </style>
</head>
<body>

  <!-- WebGL 3D Canvas -->
  <div id="webgl-canvas-container"></div>

  <!-- Concentric Dynamic Radial Background Rings -->
  <div class="fruit-rings-bg" id="fruit-rings-bg"></div>

  <!-- Top Guidance Pill -->
  <div class="top-guidance-pill">
    <span>✦ 21 FRESH HARVESTS + 8 ROYAL DRY FRUITS</span>
    <span>•</span>
    <span>DRAG 3D ORBIT</span>
    <span>•</span>
    <span>HOVER SLICE PEEK ✦</span>
  </div>

  <!-- Site Header -->
  <header class="site-header">
    <a href="#" class="brand-logo">
      <div class="brand-icon-leaf">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"/>
        </svg>
      </div>
      <div class="brand-text">
        <h1>FRUTA FRESCA</h1>
        <span>FINE FRUITS & DRY FRUITS</span>
      </div>
    </a>

    <nav class="nav-pills">
      <a href="#hero-section" class="nav-pill active">3D Orbit</a>
      <a href="#section-inside" class="nav-pill">Cold-Chain</a>
      <a href="#section-wall" class="nav-pill">All 29 Harvests</a>
      <a href="#section-dryfruits" class="nav-pill dryfruits-pill">Royal Dry Fruits</a>
      <a href="#section-builder" class="nav-pill">Build Crate</a>
      <a href="#section-rack" class="nav-pill">The Rack</a>
      <a href="#section-hampers" class="nav-pill">Hampers</a>
      <a href="#section-subscriptions" class="nav-pill">Subscriptions</a>
    </nav>

    <div class="header-actions">
      <button class="sound-toggle-btn active" id="sound-toggle-btn" title="Toggle Fruity Sound FX">
        <div class="sound-waves">
          <span></span><span></span><span></span>
        </div>
        <span id="sound-state-text">AUDIO ON</span>
      </button>

      <button class="cart-btn" id="nav-cart-btn" title="View Basket">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <path d="M16 10a4 4 0 0 1-8 0"></path>
        </svg>
        <span class="cart-counter" id="nav-cart-counter">000</span>
      </button>

      <button class="first-dibs-btn" id="header-cta-btn">CUSTOM CRATE</button>
    </div>
  </header>

  <!-- Preloader Screen -->
  <div id="preloader">
    <div class="brand-icon-leaf" style="width: 54px; height: 54px; margin-bottom: 20px;">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="#FFFFFF">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"/>
      </svg>
    </div>
    <div class="preloader-brand">FRUTA FRESCA</div>
    <div class="preloader-bar-bg">
      <div id="preloader-bar-fill"></div>
    </div>
    <div id="preloader-text">CALIBRATING REFRACTOMETER BRIX 0%</div>
  </div>

  <main>
    <!-- SECTION 1: HERO 3D FRUIT CAROUSEL ARC -->
    <section class="hero-section" id="hero-section">
      <div id="hero-carousel-trigger" title="Drag or swipe to rotate fruits"></div>

      <!-- Carousel Navigation Arrows -->
      <div class="carousel-nav-controls">
        <button class="carousel-arrow" id="hero-prev-btn" title="Previous Fruit">←</button>
        <button class="carousel-arrow" id="hero-next-btn" title="Next Fruit">→</button>
      </div>

      <div class="hero-content">
        <div class="hero-fruit-tagline" id="hero-tagline">RATNAGIRI–DEVGAD COASTAL BELT</div>
        <h1 class="hero-title-huge" id="hero-fruit-title">RATNAGIRI ALPHONSO</h1>
      </div>

      <div class="hero-bottom-bar">
        <div class="hero-num-huge" id="hero-fruit-num">01 / 21</div>
        <button class="autoplay-pill active" id="autoplay-toggle-btn">
          <span class="icon">❚❚</span>
          <span>AUTOPLAY</span>
        </button>
      </div>
    </section>

    <!-- SECTION 2: INSIDE / COLD-CHAIN STORY CHAPTERS -->
    <section class="story-section" id="section-inside">
      <div class="story-container">
        <div class="story-left">
          <div class="chapter-badge-row">
            <span class="chapter-step-badge" id="story-step-indicator">01 / 04</span>
            <div class="chapter-progress-bar">
              <div class="chapter-progress-fill" id="story-progress-fill"></div>
            </div>
            <span class="chapter-subtitle" id="story-chapter-label">CHAPTER 01 — TREE RIPENING</span>
          </div>

          <h2 class="story-heading" id="story-heading">ZERO CARBIDE RIPENED</h2>
          <p class="story-copy" id="story-copy">
            Every fruit is harvested at peak maturity and ripened in natural hay chambers under Konkan sea breezes. Zero chemical carbide, preserving maximum honeyed aromatics.
          </p>

          <div class="chapters-list">
            <div class="chapter-nav-item active" data-chapter="0">
              <span class="c-num">01</span>
              <span class="c-title">Natural Tree Ripening</span>
            </div>
            <div class="chapter-nav-item" data-chapter="1">
              <span class="c-num">02</span>
              <span class="c-title">2°C Cold-Chain Thermal Lock</span>
            </div>
            <div class="chapter-nav-item" data-chapter="2">
              <span class="c-num">03</span>
              <span class="c-title">18°+ Brix Refractometer Sweetness</span>
            </div>
            <div class="chapter-nav-item" data-chapter="3">
              <span class="c-num">04</span>
              <span class="c-title">Living Antioxidant Enzymes</span>
            </div>
          </div>
        </div>

        <div class="story-right-inspection">
          <div class="inspection-fruit-wrapper">
            <img src="/images/alphonso.jpg" onerror="this.src='https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'" alt="Inspection Fruit" id="inspection-fruit-img" class="inspection-fruit-img" />

            <!-- Interactive Hotspots -->
            <div class="hotspot-pin" style="top: 15%; left: 45%;">
              <div class="hotspot-dot"></div>
              <div class="hotspot-card">
                <h5>Green Stem Seal</h5>
                <p>Harvested with green stems intact to prevent moisture loss.</p>
              </div>
            </div>

            <div class="hotspot-pin" style="top: 50%; right: -10px;">
              <div class="hotspot-dot"></div>
              <div class="hotspot-card" style="left: -240px;">
                <h5>18°–22° Brix Sweetness</h5>
                <p>Individual refractometer sugar test guarantees royal nectar.</p>
              </div>
            </div>

            <div class="hotspot-pin" style="top: 80%; left: 15%;">
              <div class="hotspot-dot"></div>
              <div class="hotspot-card">
                <h5>Cold-Chain Insulated</h5>
                <p>Thermal box shipping ensures zero bruising.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: THE FRUIT WALL & ALL 29 HARVESTS COLLECTION -->
    <section class="fruit-wall-section" id="section-wall">
      <div class="wall-header">
        <div>
          <span style="font-size: 0.8rem; letter-spacing: 0.2em; font-weight: 800; color: #225739;">COMPLETE ORCHARD & RESERVE CATALOG</span>
          <h2>ALL 29 HARVESTS</h2>
        </div>
        <p>Featuring 21 farm-fresh fruits + 8 royal dryfruits. High-definition commercial photography powered by Nano Banana & Unsplash. Select pack sizes, peek juicy slices, and order via 1-click WhatsApp.</p>
      </div>

      <!-- Filter Toolbar -->
      <div class="wall-toolbar">
        <div class="filter-pills-row" id="filter-pills-container">
          <button class="filter-pill active" data-cat="all">All Items (29)</button>
          <button class="filter-pill gold-pill" data-cat="DryFruits">Royal Dry Fruits (8) ✨</button>
          <button class="filter-pill" data-cat="Regional">Regional Heritage (8)</button>
          <button class="filter-pill" data-cat="Imported">Imported Fresh (7)</button>
          <button class="filter-pill" data-cat="Exotic">Exotic Rarities (3)</button>
          <button class="filter-pill" data-cat="Organic">Organic Certified (2)</button>
          <button class="filter-pill" data-cat="Seasonal">Seasonal Peaks (4)</button>
        </div>

        <div class="search-sort-row">
          <div class="search-box-wrapper">
            <span class="search-icon">🔍</span>
            <input type="text" id="catalog-search-input" class="search-input" placeholder="Search mango, Mamra badam, kiwi, kaju, pista, walnuts, dates..." />
          </div>
          <select id="catalog-sort-select" class="sort-select">
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="brix">Sweetness / Nutrition</option>
          </select>
          <div class="catalog-count-badge" id="catalog-count-badge">Showing 29 items</div>
        </div>
      </div>

      <!-- Dynamic Product Grid -->
      <div class="wall-grid" id="fruit-wall-grid">
        <!-- Rendered dynamically -->
      </div>
    </section>

    <!-- SECTION: ROYAL DRY FRUITS & NUTS SHOWCASE -->
    <section class="dryfruits-section" id="section-dryfruits">
      <div style="max-width: 1240px; margin: 0 auto;">
        <!-- Luxury Hero Banner from Nano Banana -->
        <div class="dryfruits-hero-banner">
          <div>
            <span style="font-size: 0.8rem; font-weight: 800; color: #F59E0B; letter-spacing: 0.22em; text-transform: uppercase;">THE ROYAL RESERVE</span>
            <h2 style="font-family: var(--font-display); font-size: clamp(2.4rem, 5.5vw, 4.2rem); font-weight: 900; line-height: 1; margin: 8px 0 16px;">
              HAND-CRACKED NUTS & DRIED FRUITS
            </h2>
            <p style="color: rgba(255,255,255,0.78); line-height: 1.6; font-size: 1.05rem; margin-bottom: 24px;">
              From the high-altitude orchards of Kashmir to the oasis groves of the Jordan Valley. 100% natural, unpolished, sun-cured, and nitrogen-sealed for crisp, buttery freshness.
            </p>
            <div style="display: flex; gap: 14px; flex-wrap: wrap;">
              <span style="background: rgba(217, 119, 6, 0.2); border: 1px solid rgba(217, 119, 6, 0.4); padding: 6px 14px; border-radius: 100px; font-size: 0.78rem; font-weight: 800; color: #FDE68A;">
                ✓ 100% Zero Chemical Polish
              </span>
              <span style="background: rgba(217, 119, 6, 0.2); border: 1px solid rgba(217, 119, 6, 0.4); padding: 6px 14px; border-radius: 100px; font-size: 0.78rem; font-weight: 800; color: #FDE68A;">
                ✓ Vacuum Sealed Aromatics
              </span>
              <span style="background: rgba(217, 119, 6, 0.2); border: 1px solid rgba(217, 119, 6, 0.4); padding: 6px 14px; border-radius: 100px; font-size: 0.78rem; font-weight: 800; color: #FDE68A;">
                ✓ Export Grade Jumbo Kernels
              </span>
            </div>
          </div>
          <div>
            <img src="/images/luxury_dry_fruits.jpg" onerror="this.src='https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800'" alt="Royal Dry Fruits Platter" class="dryfruits-hero-img" />
          </div>
        </div>

        <!-- Dry Fruits Cards Grid -->
        <div class="dryfruits-grid" id="dryfruits-cards-container">
          <!-- Rendered dynamically -->
        </div>
      </div>
    </section>

    <!-- SECTION 4: BUILD YOUR FRUIT CRATE (BUILD-A-BOX) -->
    <section class="builder-section" id="section-builder">
      <div class="builder-header">
        <span class="concept-tag">ORCHARD LAB — CUSTOM BUNDLE</span>
        <h2>BUILD YOUR 3 PACK & SAVE ₹150</h2>
        <p style="color: #999; margin-top: 6px;">Pick any 3 items from our fresh fruits or royal dry fruits reserve to create your bespoke insulated crate with instant ₹150 discount.</p>
      </div>

      <div class="builder-layout">
        <!-- Left: Quick Picker Matrix (ALL 29 ITEMS) -->
        <div class="builder-flavors-grid" id="builder-picker-grid">
          <!-- Rendered dynamically -->
        </div>

        <!-- Right: Circular Tray Platter -->
        <div class="builder-tray-display">
          <div class="circular-tray-platter">
            <div class="tray-slot" id="tray-slot-0"></div>
            <div class="tray-slot" id="tray-slot-1"></div>
            <div class="tray-slot" id="tray-slot-2"></div>
          </div>

          <div class="builder-bottom-cta">
            <button class="tray-checkout-action-btn" id="tray-checkout-btn">
              <span>SELECT 3 ITEMS TO BUILD BUNDLE</span>
            </button>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 14px; font-size: 0.85rem; color: #888;">
              <span id="tray-discount-badge" style="display: none; color: #34D399; font-weight: 800;">✓ ₹150 CRATE SAVINGS APPLIED</span>
              <span style="margin-left: auto;">Total: <strong id="tray-total-price" style="color: #fff; font-size: 1.1rem;">₹0</strong></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: THE ORCHARD RACK -->
    <section class="rack-section" id="section-rack">
      <div class="rack-header">
        <span class="tag">THE RACK — SIGNATURE HARVEST RAIL</span>
        <h2>PICK YOUR HARVEST</h2>
        <p style="color: #666; max-width: 480px; margin-top: 8px;">Drag the rail to browse. Hover to swing the fruits on their hooks. Click one to spin 360°.</p>
      </div>

      <div class="rack-hanging-bar"></div>

      <div class="rack-rail-container" id="rack-rail-container">
        <div class="rack-track" id="rack-track">
          <!-- Rendered dynamically -->
        </div>
      </div>

      <!-- Scrubbable Dial Ticker -->
      <div class="rack-dial-wrapper" id="rack-dial-wrapper">
        <div class="rack-dial-ticks" id="rack-dial-ticks"></div>
        <div id="rack-dial-cursor"></div>
        <div style="display: flex; justify-content: space-between; margin-top: 10px; font-size: 0.78rem; font-weight: 800; color: #555;">
          <span id="rack-current-num">01 / 21</span>
          <span>DRAG THE WHEEL TO ROTATE</span>
        </div>
      </div>
    </section>

    <!-- SECTION 6: CURATED HAMPERS -->
    <section class="hampers-section" id="section-hampers">
      <div style="max-width: 1240px; margin: 0 auto;">
        <span style="color: #34D399; font-weight: 800; font-size: 0.8rem; letter-spacing: 0.2em; text-transform: uppercase;">ARTISAN GIFTING</span>
        <h2 style="font-family: var(--font-display); font-size: clamp(2.4rem, 6vw, 4.4rem); font-weight: 900; margin-top: 6px;">CURATED HAMPERS</h2>
        <p style="color: #888; max-width: 540px; margin-top: 8px;">Handcrafted luxury fruit and dry fruit boxes with custom satin ribbons, calligraphed notes, and temperature-controlled delivery.</p>

        <div class="hampers-grid" id="hampers-grid">
          <!-- Rendered dynamically -->
        </div>
      </div>
    </section>

    <!-- SECTION 7: SUBSCRIPTIONS -->
    <section class="subscriptions-section" id="section-subscriptions">
      <div style="max-width: 1240px; margin: 0 auto;">
        <span style="color: #F59E0B; font-weight: 800; font-size: 0.8rem; letter-spacing: 0.2em; text-transform: uppercase;">DAILY & WEEKLY HABIT</span>
        <h2 style="font-family: var(--font-display); font-size: clamp(2.4rem, 6vw, 4.4rem); font-weight: 900; margin-top: 6px;">HARVEST SUBSCRIPTIONS</h2>
        <p style="color: #888; max-width: 540px; margin-top: 8px;">Fresh, peeled bowls and weekly family crates delivered like clockwork. Pause or cancel anytime.</p>

        <div class="sub-grid" id="subscriptions-grid">
          <!-- Rendered dynamically -->
        </div>
      </div>
    </section>
  </main>

  <!-- Slide-Over Cart Drawer -->
  <aside id="cart-drawer">
    <div class="cart-drawer-header">
      <h3 style="font-family: var(--font-display); font-size: 1.35rem;">YOUR BASKET</h3>
      <button class="cart-drawer-close" id="cart-drawer-close-btn">✕</button>
    </div>

    <!-- Free Delivery Progress Bar -->
    <div class="free-delivery-bar-wrapper">
      <div class="free-delivery-text">
        <span id="free-delivery-label">Add ₹200 more for FREE 2°C Delivery</span>
        <span id="free-delivery-percent">80%</span>
      </div>
      <div class="free-delivery-track">
        <div class="free-delivery-fill" id="free-delivery-fill" style="width: 80%;"></div>
      </div>
    </div>

    <div class="cart-items-scroll" id="cart-items-list">
      <!-- Populated dynamically -->
    </div>

    <div class="cart-drawer-footer">
      <div class="cart-totals-row">
        <span>Subtotal</span>
        <span id="cart-subtotal-val">₹0</span>
      </div>
      <div class="cart-totals-row">
        <span>Cold-Chain Delivery</span>
        <span id="cart-delivery-val" style="color: #34D399;">FREE</span>
      </div>
      <div class="cart-totals-row" id="cart-discount-row" style="display: none; color: #34D399;">
        <span>Bundle / Promo Savings</span>
        <span id="cart-savings-val">-₹150</span>
      </div>
      <div class="cart-totals-row grand">
        <span>Total Due</span>
        <span id="cart-grand-val">₹0</span>
      </div>

      <button class="first-dibs-btn" style="width: 100%; padding: 16px; font-size: 1rem; border-radius: 14px;" id="cart-final-checkout-btn">
        PROCEED TO SECURE CHECKOUT
      </button>
      <button class="btn-whatsapp-cart" id="cart-whatsapp-btn">
        <span>1-Click Order via WhatsApp 💬</span>
      </button>
    </div>
  </aside>

  <!-- Taste It Modal -->
  <div id="flavor-modal">
    <div class="flavor-modal-card">
      <button class="modal-close-btn" id="modal-close-btn">✕</button>
      <div style="display: flex; align-items: center; justify-content: center;">
        <img src="" alt="" id="modal-fruit-img" style="max-height: 320px; width: 100%; object-fit: cover; border-radius: 20px; box-shadow: 0 15px 30px rgba(0,0,0,0.6);" />
      </div>
      <div>
        <span id="modal-origin-tag" style="font-size: 0.78rem; font-weight: 800; color: var(--fruit-glow); letter-spacing: 0.15em;"></span>
        <h3 id="modal-fruit-name" style="font-family: var(--font-display); font-size: 2.2rem; font-weight: 900; text-transform: uppercase; margin: 6px 0 14px;"></h3>
        <p id="modal-fruit-desc" style="color: rgba(255,255,255,0.75); line-height: 1.6; margin-bottom: 20px;"></p>

        <div style="display: flex; gap: 14px; margin-bottom: 28px;">
          <div style="background: rgba(255,255,255,0.06); padding: 10px 16px; border-radius: 12px; text-align: center;">
            <span style="font-size: 0.65rem; color: #888; display: block;">SWEETNESS / PROFILE</span>
            <strong id="modal-sweetness" style="font-size: 1rem; color: var(--fruit-glow);">High</strong>
          </div>
          <div style="background: rgba(255,255,255,0.06); padding: 10px 16px; border-radius: 12px; text-align: center;">
            <span style="font-size: 0.65rem; color: #888; display: block;">GRADE / BRIX</span>
            <strong id="modal-brix" style="font-size: 1rem; color: #34D399;">18°</strong>
          </div>
          <div style="background: rgba(255,255,255,0.06); padding: 10px 16px; border-radius: 12px; text-align: center;">
            <span style="font-size: 0.65rem; color: #888; display: block;">PRICE</span>
            <strong id="modal-price" style="font-size: 1rem;">₹1,200</strong>
          </div>
        </div>

        <button class="first-dibs-btn" id="modal-add-to-box-btn" style="padding: 12px 28px;">
          + ADD TO BASKET
        </button>
      </div>
    </div>
  </div>

  <!-- Site Footer -->
  <footer class="site-footer">
    <div class="footer-top">
      <div>
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
          <div class="brand-icon-leaf" style="width: 32px; height: 32px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFFF">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z"/>
            </svg>
          </div>
          <h3 style="color: #fff; font-family: var(--font-display); font-size: 1.2rem;">FRUTA FRESCA</h3>
        </div>
        <p style="max-width: 380px; line-height: 1.6;">Purveyors of ultra-grade heritage fruits, royal dry fruits & vacuum-cracked nuts. Non-carbide tree ripened, optical refractometer tested.</p>
        <p style="margin-top: 10px; color: #34D399; font-weight: 700;">WhatsApp Orders: +91 98200 12345</p>
      </div>

      <div class="footer-col">
        <h4>Harvest Collections</h4>
        <ul>
          <li><a href="#section-wall">Fresh Fruits (21 varieties)</a></li>
          <li><a href="#section-dryfruits">Royal Dry Fruits & Nuts</a></li>
          <li><a href="#section-wall">Regional Heritage</a></li>
          <li><a href="#section-wall">Imported Cold-Chain</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Experiences</h4>
        <ul>
          <li><a href="#section-builder">Build-a-Crate (Save ₹150)</a></li>
          <li><a href="#section-rack">The Orchard Rack</a></li>
          <li><a href="#section-hampers">Curated Luxury Hampers</a></li>
          <li><a href="#section-subscriptions">Morning Fruit Bowls</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4>Quality Guarantee</h4>
        <ul>
          <li>100% Non-Carbide Ripened</li>
          <li>2°C Cold-Chain Thermal Seal</li>
          <li>Zero Chemical Polish on Nuts</li>
          <li>FSSAI Lic: 11522998000234</li>
        </ul>
      </div>
    </div>

    <div style="border-top: 1px solid rgba(255,255,255,0.06); padding-top: 24px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 14px; font-size: 0.78rem;">
      <span>© 2026 Fruta Fresca Pvt. Ltd. All rights reserved. Mumbai, India.</span>
      <span>Authentic Photography with Nano Banana Commercial Studio Integration</span>
    </div>
  </footer>

  <script>
    /* ========================================================
       MASTER CATALOG DATA (ALL 29 ITEMS + HAMPERS + SUBS)
       ======================================================== */
    const FRUITS = ${JSON.stringify(FRUITS, null, 2)};
    const DRYFRUITS = ${JSON.stringify(DRYFRUITS, null, 2)};
    const ALL_ITEMS = ${JSON.stringify(ALL_CATALOG_ITEMS, null, 2)};
    const HAMPERS = ${JSON.stringify(HAMPERS, null, 2)};
    const SUBSCRIPTIONS = ${JSON.stringify(SUBSCRIPTIONS, null, 2)};

    /* ========================================================
       PROCEDURAL WEB AUDIO SYNTHESIZER (JUICY FRUIT SLICE)
       ======================================================== */
    class FruitAudio {
      constructor() {
        this.ctx = null;
        this.enabled = true;
      }
      init() {
        if (!this.ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      }
      toggle() {
        this.enabled = !this.enabled;
        if (this.enabled) this.init();
        return this.enabled;
      }
      playSlice() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const bufferSize = this.ctx.sampleRate * 0.09;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let j = 0; j < bufferSize; j++) {
          data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.2));
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2800, t);
        filter.Q.setValueAtTime(4.0, t);
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.35, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(t);
      }
      playClick() {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(950, t);
        osc.frequency.exponentialRampToValueAtTime(320, t + 0.05);
        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.05);
      }
    }
    const sound = new FruitAudio();

    /* ========================================================
       3D THREE.JS WEBGL CAROUSEL ARC SCENE
       ======================================================== */
    class Fruit3DScene {
      constructor(container) {
        this.container = container;
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.container.appendChild(this.renderer.domElement);

        this.items = [];
        this.activeIdx = 0;
        this.carouselOffset = 0;
        this.targetOffset = 0;
        this.isDragging = false;
        this.startX = 0;
        this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

        this.initLights();
        this.initFloatingOrchard();
        this.loadFruitMeshes();
        this.updateCameraForViewport();
        this.bindEvents();
        this.animate();
      }

      updateCameraForViewport() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const aspect = w / h;
        this.camera.aspect = aspect;

        if (aspect < 0.6) {
          this.camera.position.set(0, 0.45, 11.5);
          this.camera.fov = 48;
        } else if (aspect < 1.0) {
          this.camera.position.set(0, 0.35, 9.6);
          this.camera.fov = 46;
        } else {
          this.camera.position.set(0, 0.1, 7.6);
          this.camera.fov = 45;
        }
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(w, h);
      }

      initLights() {
        this.ambient = new THREE.AmbientLight(0xffffff, 1.5);
        this.scene.add(this.ambient);

        this.dirLight1 = new THREE.DirectionalLight(0xffffff, 2.2);
        this.dirLight1.position.set(5, 10, 7);
        this.scene.add(this.dirLight1);

        this.flavorLight = new THREE.PointLight(0xF59E0B, 3.5, 20);
        this.flavorLight.position.set(0, 0, 3.5);
        this.scene.add(this.flavorLight);
      }

      initFloatingOrchard() {
        const count = window.innerWidth < 768 ? 20 : 36;
        this.particlesGroup = new THREE.Group();
        const leafGeo = new THREE.DodecahedronGeometry(0.12, 1);
        const leafMat = new THREE.MeshStandardMaterial({ color: 0x34D399, roughness: 0.6 });

        this.particleMeshes = [];
        for (let i = 0; i < count; i++) {
          const mesh = new THREE.Mesh(leafGeo, leafMat);
          const angle = (i / count) * Math.PI * 2;
          const dist = 2.5 + Math.random() * 4.5;
          mesh.position.set(
            Math.cos(angle) * dist,
            (Math.random() - 0.5) * 7,
            -1 + (Math.random() - 0.5) * 5
          );
          const s = 0.5 + Math.random() * 0.9;
          mesh.scale.set(s, s * 0.6, s);
          mesh.userData = {
            speedY: (Math.random() * 0.003 + 0.001) * (Math.random() > 0.5 ? 1 : -1),
            rotSpeed: Math.random() * 0.015 + 0.005
          };
          this.particlesGroup.add(mesh);
          this.particleMeshes.push(mesh);
        }
        this.scene.add(this.particlesGroup);
      }

      loadFruitMeshes() {
        const loader = new THREE.TextureLoader();
        this.carouselGroup = new THREE.Group();
        this.carouselGroup.position.set(0, 0.2, 0);
        this.scene.add(this.carouselGroup);

        const cardWidth = 1.8;
        const cardHeight = 2.5;
        const geo = new THREE.PlaneGeometry(cardWidth, cardHeight, 16, 16);

        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          pos.setZ(i, (1 - (x / (cardWidth / 2)) ** 2) * 0.16);
        }
        geo.computeVertexNormals();

        FRUITS.forEach((fruit, idx) => {
          const group = new THREE.Group();
          const tex = loader.load(fruit.img, undefined, undefined, () => {
            if (fruit.fallbackImg) {
              group.children[0].material.map = loader.load(fruit.fallbackImg);
            }
          });
          tex.colorSpace = THREE.SRGBColorSpace;

          const mat = new THREE.MeshStandardMaterial({
            map: tex,
            transparent: true,
            roughness: 0.3,
            metalness: 0.1,
            side: THREE.DoubleSide
          });

          const mesh = new THREE.Mesh(geo, mat);
          group.add(mesh);

          group.userData = { idx, fruit };
          this.carouselGroup.add(group);
          this.items.push(group);
        });

        this.updateLayout(0);
      }

      updateLayout(damp = 0.08) {
        if (!this.items.length) return;
        const N = this.items.length;
        const isMobile = window.innerWidth < 768;
        const arcRadius = isMobile ? 3.4 : 4.4;

        this.carouselOffset += (this.targetOffset - this.carouselOffset) * damp;

        this.items.forEach((item, i) => {
          let rel = (i - this.carouselOffset) % N;
          if (rel > N / 2) rel -= N;
          if (rel < -N / 2) rel += N;

          const angle = (rel / (N / 2)) * (Math.PI * 0.5);
          const targetX = Math.sin(angle) * (arcRadius * 0.95);
          const targetZ = Math.cos(angle) * (arcRadius * 0.75) - arcRadius * 0.65;
          const targetRotY = -angle * 0.45;

          const dist = Math.abs(rel);
          const scale = Math.max(0.6, 1.0 - dist * 0.18);
          const opacity = Math.max(0.15, 1.0 - dist * 0.35);

          item.position.x = targetX;
          item.position.z = targetZ;
          item.position.y = (1.0 - scale) * -0.25 + (dist < 0.3 ? Math.sin(Date.now() * 0.002) * 0.05 : 0);
          item.rotation.y = targetRotY;
          item.scale.set(scale, scale, scale);

          if (item.children[0] && item.children[0].material) {
            item.children[0].material.opacity = opacity;
          }
        });
      }

      setActiveFruit(index, cb) {
        const N = FRUITS.length;
        this.activeIdx = ((index % N) + N) % N;

        let diff = (this.activeIdx - (this.targetOffset % N)) % N;
        if (diff > N / 2) diff -= N;
        if (diff < -N / 2) diff += N;
        this.targetOffset += diff;

        const fruit = FRUITS[this.activeIdx];
        if (this.flavorLight) {
          this.flavorLight.color.set(fruit.color);
        }
        if (cb) cb(fruit, this.activeIdx);
      }

      bindEvents() {
        window.addEventListener('resize', () => this.updateCameraForViewport());

        window.addEventListener('mousemove', (e) => {
          this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
          this.mouse.targetY = -(e.clientY / window.innerHeight - 0.5) * 2;
        });

        const onStart = (clientX) => {
          this.isDragging = true;
          this.startX = clientX;
          this.dragStartOffset = this.targetOffset;
        };

        const onMove = (clientX) => {
          if (!this.isDragging) return;
          const deltaX = clientX - this.startX;
          const sens = window.innerWidth < 768 ? 0.0055 : 0.0035;
          this.targetOffset = this.dragStartOffset - deltaX * sens;
        };

        const onEnd = () => {
          if (!this.isDragging) return;
          this.isDragging = false;
          const closest = Math.round(this.targetOffset);
          this.setActiveFruit(closest, window.onFruitChangedGlobal);
        };

        const trigger = document.getElementById('hero-carousel-trigger');
        if (trigger) {
          trigger.addEventListener('mousedown', (e) => onStart(e.clientX));
          trigger.addEventListener('touchstart', (e) => {
            if (e.touches.length > 0) onStart(e.touches[0].clientX);
          }, { passive: true });
        }

        window.addEventListener('mousemove', (e) => onMove(e.clientX));
        window.addEventListener('touchmove', (e) => {
          if (this.isDragging && e.touches.length > 0) onMove(e.touches[0].clientX);
        }, { passive: true });

        window.addEventListener('mouseup', onEnd);
        window.addEventListener('touchend', onEnd);
      }

      animate() {
        requestAnimationFrame(() => this.animate());

        this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
        this.camera.position.x = this.mouse.x * (window.innerWidth < 768 ? 0.15 : 0.35);

        this.updateLayout(this.isDragging ? 0.22 : 0.08);

        this.particleMeshes.forEach((mesh) => {
          mesh.position.y += mesh.userData.speedY;
          if (mesh.position.y > 4.2) mesh.position.y = -4.2;
          if (mesh.position.y < -4.2) mesh.position.y = 4.2;
          mesh.rotation.x += mesh.userData.rotSpeed;
          mesh.rotation.y += mesh.userData.rotSpeed * 0.7;
        });

        this.renderer.render(this.scene, this.camera);
      }
    }

    /* ========================================================
       SHOPPING BASKET / CART CONTROLLER
       ======================================================== */
    class CartManager {
      constructor() {
        this.items = []; // { id, name, packLabel, price, qty, img }
        this.crateBundles = []; // Array of arrays of 3 items
        this.freeDeliveryThreshold = 999;
      }

      addItem(item, packLabel, price, qty = 1) {
        sound.playSlice();
        const existing = this.items.find(i => i.id === item.id && i.packLabel === packLabel);
        if (existing) {
          existing.qty += qty;
        } else {
          this.items.push({
            id: item.id,
            name: item.name,
            shortName: item.shortName,
            packLabel: packLabel,
            price: price,
            qty: qty,
            img: item.img
          });
        }
        this.updateBadge();
        this.renderDrawer();
      }

      addCrateBundle(bundleItems) {
        sound.playSlice();
        this.crateBundles.push([...bundleItems]);
        this.updateBadge();
        this.renderDrawer();
      }

      removeItem(index) {
        sound.playClick();
        this.items.splice(index, 1);
        this.updateBadge();
        this.renderDrawer();
      }

      removeBundle(index) {
        sound.playClick();
        this.crateBundles.splice(index, 1);
        this.updateBadge();
        this.renderDrawer();
      }

      updateQty(index, delta) {
        sound.playClick();
        if (this.items[index]) {
          this.items[index].qty += delta;
          if (this.items[index].qty <= 0) {
            this.items.splice(index, 1);
          }
          this.updateBadge();
          this.renderDrawer();
        }
      }

      getTotalItemsCount() {
        const singleCount = this.items.reduce((sum, item) => sum + item.qty, 0);
        const bundleCount = this.crateBundles.length * 3;
        return singleCount + bundleCount;
      }

      updateBadge() {
        const count = this.getTotalItemsCount();
        const el = document.getElementById('nav-cart-counter');
        if (el) el.textContent = count.toString().padStart(3, '0');
      }

      calculateTotals() {
        let subtotal = 0;
        this.items.forEach(i => subtotal += i.price * i.qty);

        let bundleSavings = 0;
        this.crateBundles.forEach(bundle => {
          const bSub = bundle.reduce((s, f) => s + f.price, 0);
          const bundlePrice = Math.max(499, bSub - 150);
          subtotal += bundlePrice;
          bundleSavings += 150;
        });

        const isFreeDelivery = subtotal >= this.freeDeliveryThreshold || subtotal === 0;
        const deliveryFee = isFreeDelivery ? 0 : 99;
        const grandTotal = subtotal + deliveryFee;

        return { subtotal, bundleSavings, deliveryFee, grandTotal, isFreeDelivery };
      }

      renderDrawer() {
        const listEl = document.getElementById('cart-items-list');
        const { subtotal, bundleSavings, deliveryFee, grandTotal, isFreeDelivery } = this.calculateTotals();

        // Update Free Delivery Progress Bar
        const barFill = document.getElementById('free-delivery-fill');
        const barLabel = document.getElementById('free-delivery-label');
        const barPercent = document.getElementById('free-delivery-percent');

        if (subtotal >= this.freeDeliveryThreshold) {
          barFill.style.width = '100%';
          barLabel.textContent = '🎉 You unlocked FREE 2°C Cold Delivery!';
          barPercent.textContent = '100%';
        } else {
          const needed = this.freeDeliveryThreshold - subtotal;
          const pct = Math.min(100, Math.round((subtotal / this.freeDeliveryThreshold) * 100));
          barFill.style.width = pct + '%';
          barLabel.textContent = 'Add ₹' + needed + ' more for FREE Cold-Chain Delivery';
          barPercent.textContent = pct + '%';
        }

        // Populate Items
        if (this.items.length === 0 && this.crateBundles.length === 0) {
          listEl.innerHTML = `
            <div style="text-align: center; color: #888; padding: 40px 20px;">
              <div style="font-size: 2.2rem; margin-bottom: 10px;">🧺</div>
              Your basket is empty.<br/>Browse our 29 fresh harvests & dryfruits or custom crate!
            </div>
          `;
        } else {
          let html = '';

          // Render Custom Crate Bundles
          this.crateBundles.forEach((bundle, bIdx) => {
            const bSub = bundle.reduce((s, f) => s + f.price, 0);
            const bundlePrice = Math.max(499, bSub - 150);
            html += `
              <div style="background: rgba(34, 87, 57, 0.15); border: 1px solid rgba(52, 211, 153, 0.3); border-radius: 16px; padding: 12px; margin-bottom: 10px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                  <strong style="font-size: 0.88rem; color: #34D399;">Custom 3-Pack Crate #${bIdx + 1}</strong>
                  <button onclick="cartManager.removeBundle(${bIdx})" style="background:none; border:none; color:#E11D48; cursor:pointer; font-weight:800;">✕</button>
                </div>
                <div style="display: flex; gap: 8px; margin-bottom: 8px;">
                  ${bundle.map(f => `
                    <div style="flex: 1; text-align: center; background: rgba(0,0,0,0.3); border-radius: 8px; padding: 6px 4px;">
                      <img src="${f.img}" onerror="this.src='https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'" style="width: 100%; height: 48px; object-fit: cover; border-radius: 6px;"/>
                      <div style="font-size: 0.65rem; color: #ccc; margin-top: 4px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${f.shortName}</div>
                    </div>
                  `).join('')}
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 0.82rem;">
                  <span style="color: #34D399;">✓ ₹150 Savings Included</span>
                  <strong>₹${bundlePrice}</strong>
                </div>
              </div>
            `;
          });

          // Render Individual Items
          this.items.forEach((item, idx) => {
            html += `
              <div class="cart-item-row">
                <img src="${item.img}" onerror="this.src='https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'" class="cart-item-thumb" alt="${item.name}"/>
                <div class="cart-item-info">
                  <div class="cart-item-name">${item.shortName}</div>
                  <div class="cart-item-sub">${item.packLabel}</div>
                  <div class="cart-item-price">₹${item.price}</div>
                </div>
                <div class="qty-stepper" style="padding: 2px 6px;">
                  <button class="qty-btn" onclick="cartManager.updateQty(${idx}, -1)">-</button>
                  <span class="qty-val" style="margin: 0 6px;">${item.qty}</span>
                  <button class="qty-btn" onclick="cartManager.updateQty(${idx}, 1)">+</button>
                </div>
                <button class="cart-item-delete" onclick="cartManager.removeItem(${idx})">✕</button>
              </div>
            `;
          });

          listEl.innerHTML = html;
        }

        // Update Totals
        document.getElementById('cart-subtotal-val').textContent = '₹' + subtotal.toLocaleString('en-IN');
        document.getElementById('cart-delivery-val').textContent = deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee;

        const savingsRow = document.getElementById('cart-discount-row');
        if (bundleSavings > 0) {
          savingsRow.style.display = 'flex';
          document.getElementById('cart-savings-val').textContent = '-₹' + bundleSavings;
        } else {
          savingsRow.style.display = 'none';
        }

        document.getElementById('cart-grand-val').textContent = '₹' + grandTotal.toLocaleString('en-IN');
      }

      openWhatsAppOrder() {
        const { subtotal, bundleSavings, deliveryFee, grandTotal } = this.calculateTotals();
        if (this.items.length === 0 && this.crateBundles.length === 0) {
          return alert('Your basket is empty. Add fruits or dry fruits to generate WhatsApp order.');
        }

        let msg = '*NEW ORDER — FRUTA FRESCA FINE FRUITS & DRY FRUITS*\\n\\n';

        if (this.crateBundles.length > 0) {
          msg += '*CUSTOM 3-PACK CRATES:*\\n';
          this.crateBundles.forEach((bundle, i) => {
            const names = bundle.map(f => f.name).join(' + ');
            msg += '• Crate #' + (i+1) + ': ' + names + ' (Bundle: ₹' + Math.max(499, bundle.reduce((s,f)=>s+f.price,0) - 150) + ')\\n';
          });
          msg += '\\n';
        }

        if (this.items.length > 0) {
          msg += '*INDIVIDUAL ITEMS:*\\n';
          this.items.forEach((item, i) => {
            msg += '• ' + item.name + ' (' + item.packLabel + ') × ' + item.qty + ' = ₹' + (item.price * item.qty) + '\\n';
          });
          msg += '\\n';
        }

        msg += '*ORDER SUMMARY:*\\n';
        msg += '• Subtotal: ₹' + subtotal + '\\n';
        if (bundleSavings > 0) msg += '• Bundle Savings: -₹' + bundleSavings + '\\n';
        msg += '• 2°C Cold-Chain Delivery: ' + (deliveryFee === 0 ? 'FREE' : '₹' + deliveryFee) + '\\n';
        msg += '• *TOTAL DUE: ₹' + grandTotal + '*\\n\\n';
        msg += '*Delivery City:* Mumbai Metro\\n';
        msg += 'Please reply with confirmation & delivery address!';

        const url = 'https://wa.me/919820012345?text=' + encodeURIComponent(msg);
        window.open(url, '_blank');
      }
    }
    const cartManager = new CartManager();

    /* ========================================================
       BUILD-A-CRATE CONTROLLER (ALL 29 ITEMS)
       ======================================================== */
    class FruitBoxBuilder {
      constructor() {
        this.slots = [null, null, null];
        this.init();
      }

      init() {
        this.renderSlots();
        this.renderPicker();
        document.getElementById('tray-checkout-btn').addEventListener('click', () => this.checkout());
      }

      renderPicker() {
        const grid = document.getElementById('builder-picker-grid');
        grid.innerHTML = ALL_ITEMS.map(f => `
          <button class="box-picker-btn" data-fruit="${f.id}">
            <div class="picker-thumb-wrapper">
              <img src="${f.img}" onerror="this.src='https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'" alt="${f.name}" class="picker-thumb-img" />
            </div>
            <div class="picker-name">${f.shortName}</div>
            <div class="picker-counter">+</div>
          </button>
        `).join('');

        grid.querySelectorAll('.box-picker-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            this.addFruit(btn.dataset.fruit);
          });
        });
      }

      addFruit(id) {
        const item = ALL_ITEMS.find(f => f.id === id);
        if (!item) return;

        let empty = this.slots.findIndex(s => s === null);
        if (empty === -1) empty = 2; // replace last

        this.slots[empty] = item;
        sound.playSlice();
        this.renderSlots();

        if (this.slots.every(s => s !== null)) {
          if (window.confetti) {
            confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
          }
        }
      }

      removeSlot(idx) {
        if (this.slots[idx]) {
          this.slots[idx] = null;
          sound.playClick();
          this.renderSlots();
        }
      }

      renderSlots() {
        const filled = this.slots.filter(Boolean);
        const slotEls = [
          document.getElementById('tray-slot-0'),
          document.getElementById('tray-slot-1'),
          document.getElementById('tray-slot-2')
        ];

        this.slots.forEach((item, idx) => {
          const el = slotEls[idx];
          if (!el) return;
          if (item) {
            el.innerHTML = `
              <div class="tray-fruit-wrapper">
                <button class="slot-remove-btn" onclick="boxBuilder.removeSlot(${idx})">✕</button>
                <img src="${item.img}" onerror="this.src='https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'" alt="${item.name}" class="tray-fruit-img" />
                <div class="tray-fruit-label">${item.shortName}</div>
              </div>
            `;
          } else {
            el.innerHTML = `
              <div class="tray-slot-empty">
                <span class="slot-num">0${idx + 1}</span>
                <span class="slot-placeholder">SELECT ITEM</span>
              </div>
            `;
          }
        });

        const totalEl = document.getElementById('tray-total-price');
        const badgeEl = document.getElementById('tray-discount-badge');
        const btn = document.getElementById('tray-checkout-btn');

        if (filled.length === 3) {
          const subtotal = filled.reduce((s, f) => s + f.price, 0);
          const bundle = Math.max(499, subtotal - 150);
          totalEl.innerHTML = '<span style="text-decoration: line-through; opacity: 0.5; margin-right: 6px;">₹' + subtotal + '</span> ₹' + bundle;
          badgeEl.style.display = 'inline-block';
          btn.classList.add('ready');
          btn.innerHTML = '<span>ADD 3-PACK CRATE TO BASKET • ₹' + bundle + '</span>';
        } else if (filled.length > 0) {
          const subtotal = filled.reduce((s, f) => s + f.price, 0);
          totalEl.textContent = '₹' + subtotal;
          badgeEl.style.display = 'none';
          btn.classList.remove('ready');
          btn.innerHTML = '<span>PICK ' + (3 - filled.length) + ' MORE TO UNLOCK ₹150 OFF</span>';
        } else {
          totalEl.textContent = '₹0';
          badgeEl.style.display = 'none';
          btn.classList.remove('ready');
          btn.innerHTML = '<span>SELECT 3 ITEMS TO BUILD BUNDLE</span>';
        }

        // Update picker counters
        document.querySelectorAll('.box-picker-btn').forEach(btn => {
          const fid = btn.dataset.fruit;
          const count = this.slots.filter(s => s && s.id === fid).length;
          const cEl = btn.querySelector('.picker-counter');
          if (cEl) {
            cEl.textContent = count > 0 ? count : '+';
            btn.classList.toggle('active', count > 0);
          }
        });
      }

      checkout() {
        const filled = this.slots.filter(Boolean);
        if (filled.length < 3) return alert('Please select 3 items to build your custom crate bundle.');

        cartManager.addCrateBundle(filled);
        this.slots = [null, null, null];
        this.renderSlots();

        document.getElementById('cart-drawer').classList.add('open');
      }
    }

    /* ========================================================
       THE ORCHARD RACK CONTROLLER
       ======================================================== */
    class OrchardRack {
      constructor() {
        this.container = document.getElementById('rack-rail-container');
        this.rail = document.getElementById('rack-track');
        this.dial = document.getElementById('rack-dial-cursor');
        this.dialTicks = document.getElementById('rack-dial-ticks');
        this.currentIndex = 0;
        this.init();
      }

      init() {
        this.render();
        this.renderDial();
        this.bind();
      }

      render() {
        this.rail.innerHTML = FRUITS.map((fruit, idx) => `
          <div class="rack-item" data-idx="${idx}" id="rack-item-${idx}">
            <div class="rack-hook">
              <svg width="22" height="38" viewBox="0 0 24 42" fill="none">
                <path d="M12 0V18C12 24 7 28 4 33C1 38 6 42 11 41C16 40 18 36 18 30" stroke="#888888" stroke-width="3" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="rack-tag">
              <span>${fruit.num}</span>
              <span class="tag-brix">${fruit.brix}</span>
            </div>
            <div class="rack-fruit-wrapper">
              <img src="${fruit.img}" onerror="this.src='https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'" alt="${fruit.name}" class="rack-fruit-img" />
            </div>
            <div class="rack-meta">
              <div class="rack-flavor-num">${fruit.num} / 21</div>
              <h4 class="rack-flavor-name">${fruit.shortName}</h4>
              <button class="rack-taste-btn" data-fruit="${fruit.id}">
                TASTE NOTES <span>→</span>
              </button>
            </div>
          </div>
        `).join('');
      }

      renderDial() {
        let h = '';
        const count = 48;
        for (let i = 0; i < count; i++) {
          const isMajor = i % 4 === 0;
          const idx = Math.floor(i / 2.3);
          h += '<div class="dial-tick ' + (isMajor ? 'major' : '') + '" data-tick="' + i + '">' +
            (isMajor && idx < 21 ? '<span>' + (idx + 1) + '</span>' : '') +
          '</div>';
        }
        this.dialTicks.innerHTML = h;
      }

      bind() {
        document.querySelectorAll('.rack-item').forEach(item => {
          const wrap = item.querySelector('.rack-fruit-wrapper');
          item.addEventListener('mouseenter', () => {
            sound.playClick();
            gsap.to(wrap, {
              rotationZ: 7, duration: 0.2, ease: 'power2.out',
              onComplete: () => gsap.to(wrap, { rotationZ: 0, duration: 1.1, ease: 'elastic.out(1.2, 0.25)' })
            });
          });

          wrap.addEventListener('click', () => {
            sound.playSlice();
            gsap.to(wrap, { rotationY: '+=360', duration: 0.85, ease: 'power2.inOut' });
          });

          const btn = item.querySelector('.rack-taste-btn');
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(btn.dataset.fruit);
          });
        });

        this.container.addEventListener('scroll', () => {
          const rect = this.container.getBoundingClientRect();
          const mid = rect.left + rect.width / 2;
          let closest = 0, minDist = Infinity;
          document.querySelectorAll('.rack-item').forEach((item, i) => {
            const r = item.getBoundingClientRect();
            const d = Math.abs(mid - (r.left + r.width / 2));
            if (d < minDist) { minDist = d; closest = i; }
          });
          if (closest !== this.currentIndex) {
            this.currentIndex = closest;
            this.dial.style.left = ((closest / 20) * 100) + '%';
            document.getElementById('rack-current-num').textContent = String(closest + 1).padStart(2, '0') + ' / 21';
          }
        }, { passive: true });
      }
    }

    /* ========================================================
       MODAL CONTROLLER
       ======================================================== */
    function openModal(id) {
      const item = ALL_ITEMS.find(f => f.id === id);
      if (!item) return;

      sound.playClick();
      const modal = document.getElementById('flavor-modal');
      const modalImg = document.getElementById('modal-fruit-img');
      modalImg.src = item.img;
      modalImg.onerror = () => { modalImg.src = item.fallbackImg || 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'; };

      document.getElementById('modal-fruit-name').textContent = item.name;
      document.getElementById('modal-fruit-desc').textContent = item.description;
      document.getElementById('modal-origin-tag').textContent = item.origin + ' • ' + (item.brix || item.grade);
      document.getElementById('modal-sweetness').textContent = item.sweetness || 'Pure Harvest';
      document.getElementById('modal-brix').textContent = item.brix || item.grade;
      document.getElementById('modal-price').textContent = '₹' + item.price;

      const addBtn = document.getElementById('modal-add-to-box-btn');
      addBtn.onclick = () => {
        const defPack = item.packs ? (item.packs.find(p => p.def) || item.packs[0]) : { label: item.unit, price: item.price };
        cartManager.addItem(item, defPack.label, defPack.price, 1);
        modal.classList.remove('open');
        document.getElementById('cart-drawer').classList.add('open');
      };

      modal.classList.add('open');
    }

    /* Master Catalog (All 29 Items + Filters + Search + Steppers) */
    function initWall() {
      const grid = document.getElementById('fruit-wall-grid');
      let activeCategory = 'all';
      let searchQuery = '';
      let sortMode = 'featured';

      const cardStates = {};
      ALL_ITEMS.forEach(f => {
        const defPack = f.packs ? (f.packs.find(p => p.def) || f.packs[0]) : { label: f.unit, price: f.price };
        cardStates[f.id] = {
          packLabel: defPack.label,
          price: defPack.price,
          qty: 1
        };
      });

      function renderGrid() {
        let list = [...ALL_ITEMS];

        // Category Filter
        if (activeCategory !== 'all') {
          list = list.filter(f => f.category === activeCategory);
        }

        // Search Query
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase().trim();
          list = list.filter(f => 
            f.name.toLowerCase().includes(q) || 
            f.shortName.toLowerCase().includes(q) || 
            f.origin.toLowerCase().includes(q) ||
            f.category.toLowerCase().includes(q)
          );
        }

        // Sorting
        if (sortMode === 'price-asc') {
          list.sort((a, b) => a.price - b.price);
        } else if (sortMode === 'price-desc') {
          list.sort((a, b) => b.price - a.price);
        } else if (sortMode === 'brix') {
          list.sort((a, b) => parseInt(b.brix || 0) - parseInt(a.brix || 0));
        }

        document.getElementById('catalog-count-badge').textContent = 'Showing ' + list.length + ' of ' + ALL_ITEMS.length + ' items';

        if (list.length === 0) {
          grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: #888;">
              <h3>No matching items found for "${searchQuery}"</h3>
              <p style="margin-top: 8px;">Try searching "Alphonso", "Mamra", "Kiwi", "Walnuts" or clear your filter.</p>
            </div>
          `;
          return;
        }

        grid.innerHTML = list.map(item => {
          const state = cardStates[item.id];
          const isDryFruit = item.category === 'DryFruits';
          return `
            <div class="wall-card ${isDryFruit ? 'dryfruit-card' : ''}" data-fruit="${item.id}">
              <div class="wall-card-top">
                <span class="wall-card-origin">${item.origin}</span>
                <span class="wall-card-tag ${isDryFruit ? 'dryfruit-tag' : ''}">${item.brix || item.grade}</span>
              </div>

              <h3 class="wall-card-title">${item.name}</h3>
              <p class="wall-card-desc">${item.tagline}</p>

              <div class="wall-card-fruit-container">
                <img src="${item.img}" onerror="this.src='${item.fallbackImg || 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'}'" alt="${item.name}" class="wall-card-fruit-img" loading="lazy" />
              </div>

              <!-- Raw Slice / Kernel Peek Hover -->
              <div class="wall-card-slice-peek">
                <img src="${item.slice}" onerror="this.src='${item.img}'" alt="${item.name} peek" />
              </div>

              <!-- Pack Selection Pills -->
              <div class="wall-pack-selector">
                ${(item.packs || [{ label: item.unit, price: item.price, def: true }]).map(p => `
                  <button class="pack-pill ${isDryFruit ? 'gold-pack' : ''} ${p.label === state.packLabel ? 'active' : ''}" 
                    data-fruit="${item.id}" 
                    data-pack="${p.label}" 
                    data-price="${p.price}">
                    ${p.label} · ₹${p.price}
                  </button>
                `).join('')}
              </div>

              <!-- Bottom Price, Stepper & Action Buttons -->
              <div class="wall-card-bottom">
                <div class="wall-price-row">
                  <div class="wall-price-huge">₹${state.price * state.qty}</div>
                  <div class="wall-price-unit">${state.packLabel} (₹${state.price} ea)</div>
                </div>

                <div class="wall-actions-row">
                  <div class="qty-stepper">
                    <button class="qty-btn card-stepper-minus" data-fruit="${item.id}">-</button>
                    <span class="qty-val" id="qty-val-${item.id}">${state.qty}</span>
                    <button class="qty-btn card-stepper-plus" data-fruit="${item.id}">+</button>
                  </div>

                  <button class="card-add-cart-btn ${isDryFruit ? 'gold-btn' : ''}" data-fruit="${item.id}">
                    <span>ADD BASKET</span> 🛒
                  </button>

                  <button class="card-whatsapp-quick-btn" data-fruit="${item.id}" title="Instant Order via WhatsApp">
                    💬
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('');

        attachCardEvents();
      }

      function attachCardEvents() {
        grid.querySelectorAll('.wall-card').forEach(card => {
          const isMobile = window.innerWidth < 768;
          if (!isMobile) {
            card.addEventListener('mousemove', (e) => {
              const r = card.getBoundingClientRect();
              const x = e.clientX - r.left - r.width / 2;
              const y = e.clientY - r.top - r.height / 2;
              const rotX = (-(y / (r.height / 2)) * 6).toFixed(1);
              const rotY = ((x / (r.width / 2)) * 6).toFixed(1);
              card.style.transform = 'perspective(800px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-8px)';
            });
            card.addEventListener('mouseleave', () => {
              card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            });
          }

          card.addEventListener('click', (e) => {
            if (e.target.closest('button') || e.target.closest('input')) return;
            const fid = card.dataset.fruit;
            if (isMobile) {
              card.classList.toggle('active-peek');
              setTimeout(() => openModal(fid), 150);
            } else {
              openModal(fid);
            }
          });
        });

        grid.querySelectorAll('.pack-pill').forEach(pill => {
          pill.addEventListener('click', (e) => {
            e.stopPropagation();
            sound.playClick();
            const fid = pill.dataset.fruit;
            const pack = pill.dataset.pack;
            const price = parseInt(pill.dataset.price, 10);
            cardStates[fid].packLabel = pack;
            cardStates[fid].price = price;
            renderGrid();
          });
        });

        grid.querySelectorAll('.card-stepper-minus').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            sound.playClick();
            const fid = btn.dataset.fruit;
            if (cardStates[fid].qty > 1) {
              cardStates[fid].qty -= 1;
              renderGrid();
            }
          });
        });

        grid.querySelectorAll('.card-stepper-plus').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            sound.playClick();
            const fid = btn.dataset.fruit;
            cardStates[fid].qty += 1;
            renderGrid();
          });
        });

        grid.querySelectorAll('.card-add-cart-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const fid = btn.dataset.fruit;
            const item = ALL_ITEMS.find(f => f.id === fid);
            const state = cardStates[fid];
            cartManager.addItem(item, state.packLabel, state.price, state.qty);

            document.getElementById('cart-drawer').classList.add('open');
          });
        });

        grid.querySelectorAll('.card-whatsapp-quick-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const fid = btn.dataset.fruit;
            const item = ALL_ITEMS.find(f => f.id === fid);
            const state = cardStates[fid];
            const total = state.price * state.qty;

            const msg = '*INSTANT ORDER — FRUTA FRESCA*\\n\\n' +
              'Item: *' + item.name + '*\\n' +
              'Pack: ' + state.packLabel + '\\n' +
              'Qty: ' + state.qty + '\\n' +
              'Total: ₹' + total + '\\n' +
              'Delivery: Mumbai Metro\\n' +
              'Please confirm delivery slot.';
            window.open('https://wa.me/919820012345?text=' + encodeURIComponent(msg), '_blank');
          });
        });
      }

      document.querySelectorAll('#filter-pills-container .filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          sound.playClick();
          document.querySelectorAll('#filter-pills-container .filter-pill').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          activeCategory = btn.dataset.cat;
          renderGrid();
        });
      });

      const searchInput = document.getElementById('catalog-search-input');
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderGrid();
      });

      const sortSelect = document.getElementById('catalog-sort-select');
      sortSelect.addEventListener('change', (e) => {
        sortMode = e.target.value;
        sound.playClick();
        renderGrid();
      });

      renderGrid();
    }

    /* Dedicated Dryfruits Grid Renderer */
    function initDedicatedDryfruits() {
      const grid = document.getElementById('dryfruits-cards-container');
      const dfStates = {};
      DRYFRUITS.forEach(df => {
        const defPack = df.packs.find(p => p.def) || df.packs[0];
        dfStates[df.id] = { packLabel: defPack.label, price: defPack.price, qty: 1 };
      });

      function renderDF() {
        grid.innerHTML = DRYFRUITS.map(df => {
          const s = dfStates[df.id];
          return `
            <div class="wall-card dryfruit-card" data-fruit="${df.id}">
              <div class="wall-card-top">
                <span class="wall-card-origin">${df.origin}</span>
                <span class="wall-card-tag dryfruit-tag">${df.brix}</span>
              </div>

              <h3 class="wall-card-title" style="font-size: 1.45rem;">${df.name}</h3>
              <p class="wall-card-desc" style="font-size: 0.82rem;">${df.tagline}</p>

              <div class="wall-card-fruit-container" style="height: 200px;">
                <img src="${df.img}" alt="${df.name}" class="wall-card-fruit-img" loading="lazy" />
              </div>

              <!-- Pack Selection Pills -->
              <div class="wall-pack-selector">
                ${df.packs.map(p => `
                  <button class="pack-pill gold-pack ${p.label === s.packLabel ? 'active' : ''}" 
                    data-fruit="${df.id}" 
                    data-pack="${p.label}" 
                    data-price="${p.price}">
                    ${p.label} · ₹${p.price}
                  </button>
                `).join('')}
              </div>

              <div class="wall-card-bottom">
                <div class="wall-price-row">
                  <div class="wall-price-huge" style="color: #F59E0B;">₹${s.price * s.qty}</div>
                  <div class="wall-price-unit">${s.packLabel} (₹${s.price} ea)</div>
                </div>

                <div class="wall-actions-row">
                  <div class="qty-stepper">
                    <button class="qty-btn df-stepper-minus" data-fruit="${df.id}">-</button>
                    <span class="qty-val" id="df-qty-${df.id}">${s.qty}</span>
                    <button class="qty-btn df-stepper-plus" data-fruit="${df.id}">+</button>
                  </div>

                  <button class="card-add-cart-btn gold-btn" data-fruit="${df.id}">
                    <span>ADD BASKET</span> 🛒
                  </button>

                  <button class="card-whatsapp-quick-btn" data-fruit="${df.id}" title="Instant Order via WhatsApp">
                    💬
                  </button>
                </div>
              </div>
            </div>
          `;
        }).join('');

        // Attach events
        grid.querySelectorAll('.pack-pill').forEach(pill => {
          pill.addEventListener('click', (e) => {
            e.stopPropagation();
            sound.playClick();
            const fid = pill.dataset.fruit;
            dfStates[fid].packLabel = pill.dataset.pack;
            dfStates[fid].price = parseInt(pill.dataset.price, 10);
            renderDF();
          });
        });

        grid.querySelectorAll('.df-stepper-minus').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            sound.playClick();
            const fid = btn.dataset.fruit;
            if (dfStates[fid].qty > 1) {
              dfStates[fid].qty -= 1;
              renderDF();
            }
          });
        });

        grid.querySelectorAll('.df-stepper-plus').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            sound.playClick();
            const fid = btn.dataset.fruit;
            dfStates[fid].qty += 1;
            renderDF();
          });
        });

        grid.querySelectorAll('.card-add-cart-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const fid = btn.dataset.fruit;
            const item = DRYFRUITS.find(d => d.id === fid);
            const s = dfStates[fid];
            cartManager.addItem(item, s.packLabel, s.price, s.qty);
            document.getElementById('cart-drawer').classList.add('open');
          });
        });

        grid.querySelectorAll('.card-whatsapp-quick-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const fid = btn.dataset.fruit;
            const item = DRYFRUITS.find(d => d.id === fid);
            const s = dfStates[fid];
            const msg = '*INSTANT ORDER — ROYAL DRY FRUITS*\\n\\n' +
              'Item: *' + item.name + '*\\n' +
              'Pack: ' + s.packLabel + '\\n' +
              'Qty: ' + s.qty + '\\n' +
              'Total: ₹' + (s.price * s.qty) + '\\n' +
              'Delivery: Mumbai Metro\\n' +
              'Please confirm delivery slot.';
            window.open('https://wa.me/919820012345?text=' + encodeURIComponent(msg), '_blank');
          });
        });

        grid.querySelectorAll('.wall-card').forEach(card => {
          card.addEventListener('click', (e) => {
            if (e.target.closest('button')) return;
            openModal(card.dataset.fruit);
          });
        });
      }

      renderDF();
    }

    /* Curated Hampers Renderer */
    function initHampers() {
      const grid = document.getElementById('hampers-grid');
      grid.innerHTML = HAMPERS.map(h => `
        <div class="hamper-card">
          <div class="hamper-img-wrapper">
            <img src="${h.img}" alt="${h.name}" class="hamper-img" />
            <div class="hamper-badge">${h.badge}</div>
          </div>
          <div class="hamper-body">
            <div>
              <span style="font-size: 0.72rem; font-weight: 800; color: #34D399; letter-spacing: 0.15em; text-transform: uppercase;">${h.tagline}</span>
              <h3 style="font-family: var(--font-display); font-size: 1.55rem; font-weight: 900; margin: 6px 0 10px;">${h.name}</h3>
              <p style="font-size: 0.88rem; color: #aaa; line-height: 1.5;">${h.desc}</p>
              <div class="hamper-items-list">
                ${h.items.map(item => `<span class="hamper-item-tag">✓ ${item}</span>`).join('')}
              </div>
            </div>
            <div style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 16px; display: flex; justify-content: space-between; align-items: center;">
              <div>
                <span style="font-size: 0.7rem; color: #888; display: block;">INCLUDES KRAFT CHEST</span>
                <strong style="font-size: 1.5rem; color: #FFF;">₹${h.price.toLocaleString('en-IN')}</strong>
              </div>
              <button class="first-dibs-btn" onclick="orderHamper('${h.id}')">
                ORDER HAMPER
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }

    window.orderHamper = function(id) {
      const h = HAMPERS.find(x => x.id === id);
      if (!h) return;
      cartManager.addItem({ id: h.id, name: h.name, shortName: h.name, img: h.img }, 'Artisan Keepsake Chest', h.price, 1);
      document.getElementById('cart-drawer').classList.add('open');
    };

    /* Subscriptions Renderer */
    function initSubscriptions() {
      const grid = document.getElementById('subscriptions-grid');
      grid.innerHTML = SUBSCRIPTIONS.map(s => `
        <div class="sub-card ${s.popular ? 'popular' : ''}">
          ${s.popular ? '<div class="sub-popular-pill">MOST LOVED PLAN</div>' : ''}
          <div>
            <div style="width: 100%; height: 180px; border-radius: 16px; overflow: hidden; margin-bottom: 16px;">
              <img src="${s.img}" alt="${s.name}" style="width: 100%; height: 100%; object-fit: cover;" />
            </div>
            <span style="font-size: 0.72rem; font-weight: 800; color: #F59E0B; letter-spacing: 0.15em; text-transform: uppercase;">${s.tagline}</span>
            <h3 style="font-family: var(--font-display); font-size: 1.55rem; font-weight: 900; margin: 6px 0 10px;">${s.name}</h3>
            <p style="font-size: 0.88rem; color: #aaa; line-height: 1.5; margin-bottom: 18px;">${s.blurb}</p>
            <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px;">
              ${s.perks.map(p => `
                <div style="display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: #ddd;">
                  <span style="color: #34D399; font-weight: 900;">✓</span> ${p}
                </div>
              `).join('')}
            </div>
          </div>
          <div style="border-top: 1px solid rgba(255,255,255,0.08); padding-top: 18px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <strong style="font-size: 1.55rem; color: #FFF;">₹${s.price}</strong>
              <span style="font-size: 0.72rem; color: #888; display: block;">${s.cadence}</span>
            </div>
            <button class="first-dibs-btn" onclick="subscribePlan('${s.id}')">
              SUBSCRIBE NOW
            </button>
          </div>
        </div>
      `).join('');
    }

    window.subscribePlan = function(id) {
      const s = SUBSCRIPTIONS.find(x => x.id === id);
      if (!s) return;
      cartManager.addItem({ id: s.id, name: s.name, shortName: s.name, img: s.img }, 'Subscription (' + s.cadence + ')', s.price, 1);
      document.getElementById('cart-drawer').classList.add('open');
    };

    /* ========================================================
       APPLICATION BOOT & STORY CHAPTERS
       ======================================================== */
    let exp3d, boxBuilder, rack;

    function onFruitChange(fruit, idx) {
      document.documentElement.style.setProperty('--fruit-color', fruit.color);
      document.documentElement.style.setProperty('--fruit-deep', fruit.deep);
      document.documentElement.style.setProperty('--fruit-glow', fruit.glow);
      document.documentElement.style.setProperty('--fruit-accent', fruit.accent);

      const titleEl = document.getElementById('hero-fruit-title');
      const tagEl = document.getElementById('hero-tagline');
      const numEl = document.getElementById('hero-fruit-num');

      gsap.killTweensOf([titleEl, tagEl, numEl]);
      gsap.fromTo([tagEl, titleEl], 
        { opacity: 0, y: 14, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out' }
      );

      titleEl.textContent = fruit.name;
      tagEl.textContent = fruit.tagline;
      numEl.textContent = fruit.num + ' / 21';

      const inspImg = document.getElementById('inspection-fruit-img');
      inspImg.src = fruit.img;
      inspImg.onerror = () => { inspImg.src = fruit.fallbackImg || 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=900'; };
    }
    window.onFruitChangedGlobal = onFruitChange;

    function initPreloader() {
      const bar = document.getElementById('preloader-bar-fill');
      const text = document.getElementById('preloader-text');
      const p = document.getElementById('preloader');
      let prog = 0;
      const t = setInterval(() => {
        prog += Math.floor(Math.random() * 20) + 12;
        if (prog >= 100) {
          prog = 100;
          clearInterval(t);
          bar.style.width = '100%';
          text.textContent = 'REFRACTOMETER SUGAR BRIX VERIFIED 100%';
          setTimeout(() => {
            sound.playSlice();
            gsap.to(p, { opacity: 0, duration: 0.7, onComplete: () => p.style.display = 'none' });
          }, 350);
        } else {
          bar.style.width = prog + '%';
          text.textContent = 'CALIBRATING REFRACTOMETER BRIX ' + prog + '%';
        }
      }, 90);
    }

    function initStory() {
      const chapters = [
        { step: "01 / 04", label: "CHAPTER 01 — TREE RIPENING", title: "ZERO CARBIDE RIPENED", copy: "Every fruit is harvested at peak maturity and ripened in natural hay chambers under Konkan sea breezes. Zero chemical carbide, preserving maximum honeyed floral aromatics.", fill: "25%" },
        { step: "02 / 04", label: "CHAPTER 02 — THE COLD-CHAIN", title: "2°C TEMPERATURE LOCK", copy: "Air-flown in double-insulated cold-chain boxes that protect humidity and chill. Never exposed to tarmac heat, arriving as crisp as when plucked.", fill: "50%" },
        { step: "03 / 04", label: "CHAPTER 03 — BRIX SWEETNESS", title: "18°+ BRIX SUGAR PEAK", copy: "Each batch undergoes optical refractometer testing to certify high soluble sugar solids (Brix). Guaranteed intense sweetness with zero flat or watery notes.", fill: "75%" },
        { step: "04 / 04", label: "CHAPTER 04 — NUTRITION FUEL", title: "LIVING SUPERFOOD", copy: "Untreated, unpasteurized natural enzymes, high dietary polyphenols, potassium, and vitamins directly to your family table.", fill: "100%" }
      ];

      const navs = document.querySelectorAll('.chapter-nav-item');
      const update = (i) => {
        const c = chapters[i];
        document.getElementById('story-step-indicator').textContent = c.step;
        document.getElementById('story-chapter-label').textContent = c.label;
        document.getElementById('story-heading').textContent = c.title;
        document.getElementById('story-copy').textContent = c.copy;
        document.getElementById('story-progress-fill').style.width = c.fill;
        navs.forEach((n, idx) => n.classList.toggle('active', idx === i));
      };

      navs.forEach(n => {
        n.addEventListener('click', () => {
          sound.playClick();
          update(parseInt(n.dataset.chapter, 10));
        });
      });

      if (window.ScrollTrigger) {
        ScrollTrigger.create({
          trigger: '#section-inside',
          start: 'top top',
          end: '+=1400',
          pin: true,
          scrub: 0.5,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(3, Math.floor(p * 4));
            update(idx);
          }
        });
      }
    }

    window.addEventListener('DOMContentLoaded', () => {
      initPreloader();
      exp3d = new Fruit3DScene(document.getElementById('webgl-canvas-container'));
      boxBuilder = new FruitBoxBuilder();
      rack = new OrchardRack();
      initWall();
      initDedicatedDryfruits();
      initHampers();
      initSubscriptions();
      initStory();

      // Carousel navigation buttons
      document.getElementById('hero-prev-btn').addEventListener('click', () => {
        sound.playClick();
        exp3d.setActiveFruit(exp3d.activeIdx - 1, onFruitChange);
      });
      document.getElementById('hero-next-btn').addEventListener('click', () => {
        sound.playClick();
        exp3d.setActiveFruit(exp3d.activeIdx + 1, onFruitChange);
      });

      // Autoplay
      let auto = true;
      const autoBtn = document.getElementById('autoplay-toggle-btn');
      autoBtn.addEventListener('click', () => {
        auto = !auto;
        autoBtn.classList.toggle('active', auto);
        sound.playClick();
      });
      setInterval(() => {
        if (auto && exp3d) exp3d.setActiveFruit(exp3d.activeIdx + 1, onFruitChange);
      }, 4500);

      // Sound toggle
      const sndBtn = document.getElementById('sound-toggle-btn');
      sndBtn.addEventListener('click', () => {
        const on = sound.toggle();
        sndBtn.classList.toggle('active', on);
        document.getElementById('sound-state-text').textContent = on ? 'AUDIO ON' : 'AUDIO OFF';
        if (on) sound.playSlice();
      });

      // Cart Drawer triggers
      document.getElementById('nav-cart-btn').addEventListener('click', () => {
        sound.playClick();
        document.getElementById('cart-drawer').classList.add('open');
        cartManager.renderDrawer();
      });
      document.getElementById('header-cta-btn').addEventListener('click', () => {
        sound.playClick();
        document.getElementById('section-builder').scrollIntoView({ behavior: 'smooth' });
      });
      document.getElementById('cart-drawer-close-btn').addEventListener('click', () => {
        sound.playClick();
        document.getElementById('cart-drawer').classList.remove('open');
      });
      document.getElementById('modal-close-btn').addEventListener('click', () => {
        sound.playClick();
        document.getElementById('flavor-modal').classList.remove('open');
      });

      // WhatsApp Checkout in Drawer
      document.getElementById('cart-whatsapp-btn').addEventListener('click', () => {
        cartManager.openWhatsAppOrder();
      });

      document.getElementById('cart-final-checkout-btn').addEventListener('click', () => {
        if (cartManager.getTotalItemsCount() === 0) return alert('Your basket is empty.');
        sound.playSlice();
        if (window.confetti) confetti({ particleCount: 80, spread: 90, origin: { y: 0.6 } });
        alert('Thank you for ordering with Fruta Fresca! Your fresh harvest & dry fruit crate is being packed for delivery.');
      });
    });
  </script>
</body>
</html>
`;

fs.writeFileSync('/Users/apple/.gemini/antigravity/playground/crimson-horizon/index.html', html);
console.log("Successfully compiled index.html with Fruits and Dry Fruits! Size:", html.length);

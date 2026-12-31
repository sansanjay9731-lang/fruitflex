const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'content', 'fruits');
fs.mkdirSync(OUT_DIR, { recursive: true });

const BASE_WHOLE_SUFFIX = 'Placed on a warm cream (#FFF7E7) matte surface with soft natural side light and gentle shadow. Ultra-clean minimal food photography, macro texture detail, authentic natural skin imperfections, fresh cut cross-section if applicable. Centered 1:1 composition with generous negative space, 85mm lens, f/4, crisp focus, appetizing natural color, no props clutter, no hands, no text, no logos, no watermark, no plastic sheen, no CGI look.';
const NEGATIVE_WHOLE = 'text, watermark, logo, label, hands, human, packaging box, cartoon, illustration, neon colors, oversaturated, plastic texture, fake dew drops, distorted fruit anatomy, duplicate fruit, blurry, low resolution, dark background, collage.';

const BASE_CUT_SUFFIX = 'ultra-realistic editorial food photography, natural morning light, shallow depth of field, 85mm lens, cream #FFF7E7 background with leaf green #164A36 accent, clean sealed transparent tub with blank cream label, premium organic e-commerce, 4:5 aspect ratio, no text, no watermark';
const NEGATIVE_CUT = 'cartoon, illustration, plastic wrap glare, neon colors, messy background, deformed fruit, text, watermark, hands with jewelry, added sugar, chaat masala, dressing';

const WAVE1_SLUGS = new Set([
  'indian/alphonso-mango',
  'indian/kesar-mango',
  'indian/langra-mango',
  'indian/dasheri-mango',
  'indian/banganapalli-mango',
  'indian/imam-pasand-mango',
  'indian/bhagwa-pomegranate',
  'indian/nashik-red-globe-grapes',
  'indian/nagpur-orange',
  'indian/allahabad-safeda-guava',
  'indian/kalipatti-sapota',
  'indian/balanagar-custard-apple',
  'indian/red-lady-papaya',
  'indian/nendran-banana',
  'indian/mosambi',
  'indian/indian-pomelo',
  'rare-indian/ramphal',
  'rare-indian/lakshman-phal-soursop',
  'rare-indian/mangosteen',
  'rare-indian/durian',
  'exotic/red-dragon-fruit',
  'exotic/white-dragon-fruit',
  'exotic/hass-avocado',
  'exotic/green-kiwi'
]);

const WAVE1_CUT_SLUGS = new Set([
  'minimal-cut-papaya',
  'minimal-cut-pineapple',
  'minimal-cut-watermelon',
  'minimal-cut-muskmelon',
  'minimal-cut-seasonal-mix',
  'minimal-cut-duo-tub'
]);

function makeWholeEntry([num, name, fullSlug, visualCue, originRegion, season, giTag, ripeness, storage, taste, nutrition, howToEat]) {
  const [catFolder, slug] = fullSlug.split('/');
  const catNames = {
    indian: 'Indian Heritage & GI',
    'rare-indian': 'Rare Indian & Regional',
    exotic: 'Exotic & Imported',
    seasonal: 'Melons & Seasonal'
  };
  const wave = WAVE1_SLUGS.has(fullSlug) ? 1 : (num <= 90 ? 2 : 3);
  const wholeImgs = [
    `/images/fruits/${fullSlug}/01-hero.webp`,
    `/images/fruits/${fullSlug}/02-cut.webp`,
    `/images/fruits/${fullSlug}/03-origin.webp`,
    `/images/fruits/${fullSlug}/04-pack.webp`
  ];
  return {
    id: `FF-${String(num).padStart(3, '0')}`,
    catalogNumber: num,
    type: 'fruits',
    name,
    slug,
    fullSlug,
    urlPath: `/fruits/${fullSlug}`,
    category: catFolder,
    categoryLabel: catNames[catFolder],
    wave,
    originRegion,
    season,
    giTag: giTag || null,
    ripeness,
    storage,
    taste,
    nutrition,
    howToEat,
    delivery: {
      scope: 'Bengaluru',
      preorder: '24-hour fresh harvest pre-order across Bengaluru'
    },
    price: 'PRICE_PENDING_APPROVAL',
    availability: 'https://schema.org/PreOrder',
    visualCue,
    imagePrompt: `Editorial studio product photograph of ${name}, ${visualCue}. ${BASE_WHOLE_SUFFIX}`,
    negativePrompt: NEGATIVE_WHOLE,
    images: wholeImgs,
    image: wholeImgs[0],
    alt: `${name} — ${catNames[catFolder]} fruit at FruitFlex, Yelahanka, Bengaluru`
  };
}

// ── A. INDIAN HERITAGE, GI & CLASSIC FRUITS (40) ──
const INDIAN_DATA = [
  [1, 'Alphonso Mango (Hapus)', 'indian/alphonso-mango', 'one whole saffron-yellow mango with green shoulder, one halved showing dense fibreless golden pulp', 'Ratnagiri & Devgad, Maharashtra', 'March – May', 'GI-Tagged Ratnagiri & Devgad Alphonso', 'Rich saffron-gold skin, sweet floral aroma at the stem, and gentle yield under light pressure.', 'Ripen in breathable hay or carton at room temperature; once ripe, refrigerate up to 3–4 days.', 'Non-fibrous, buttery saffron pulp with intense honeyed aroma and balanced tart-sweet depth.', 'Rich in Vitamin A (beta-carotene), Vitamin C, and natural prebiotic fiber.', 'Slice cheeks parallel to the flat seed and score into cubes, or scoop chilled halves with a spoon.'],
  [2, 'Kesar Mango', 'indian/kesar-mango', 'whole bright saffron-orange mango with smooth skin, halved showing deep orange pulp', 'Junagadh & Gir Foothills, Gujarat', 'April – June', 'GI-Tagged Gir Kesar', 'Golden-saffron blush over olive-green skin with pronounced spicy-sweet honey perfume.', 'Keep in a ventilated carton at room temp until aromatic; chill 2 hours before slicing.', 'Deep orange pulp, slightly juicier than Alphonso with vibrant sweetness and gentle citrus notes.', 'High in Vitamin C, potassium, and antioxidant carotenoids.', 'Chill lightly, slice into wedges, or churn into smooth unsweetened aamras.'],
  [3, 'Langra Mango', 'indian/langra-mango', 'whole greenish-yellow oblong mango, halved showing juicy yellow pulp', 'Varanasi & North India Belts', 'June – July', 'Banarasi Langra Heritage', 'Stays olive-green even when fully ripe; softens evenly and releases sharp citrusy-sweet scent.', 'Ripen at room temperature; refrigerate only once soft and consume within 3 days.', 'Fibreless, extraordinarily sweet lemon-yellow pulp with a crisp tangy finish.', 'Good source of Vitamin C, folate, and dietary fiber.', 'Cut gently near the thin stone and enjoy chilled wedges for late-summer freshness.'],
  [4, 'Dasheri Mango', 'indian/dasheri-mango', 'whole pale yellow-green elongated mango, halved showing sweet fibreless pulp', 'Malihabad & Lucknow Belt, Uttar Pradesh', 'June – July', 'GI-Tagged Malihabadi Dasheri', 'Skin turns pale warm yellow-green and yields softly from shoulder to tip.', 'Store in cool airy basket until soft; refrigerate up to 3 days once ripe.', 'Honey-sweet, narrow-stoned, completely fibreless golden pulp with cooling aroma.', 'Contains Vitamin A, Vitamin C, and natural simple fruit sugars.', 'Peel back thin skin gently or slice cleanly along the slim flat seed.'],
  [5, 'Chausa Mango', 'indian/chausa-mango', 'whole flattened oval yellow-orange mango, halved showing thick pulp', 'North India Late-Season Groves', 'July – August', null, 'Bright canary-yellow skin with light brown sugar spots and rich syrupy scent.', 'Ripen at room temp away from moisture; refrigerate once soft and eat within 2 days.', 'Luscious, nectar-sweet juicy flesh prized as the finale of Indian mango season.', 'Rich in polyphenols, Vitamin C, and potassium.', 'Suck gently as traditional chausa or slice into cold dessert cubes.'],
  [6, 'Banganapalli Mango', 'indian/banganapalli-mango', 'large whole yellow mango, halved showing firm golden pulp', 'Kurnool & Andhra / Telangana Belts', 'April – June', 'GI-Tagged Banganapalle Mango', 'Uniform unblemished golden-yellow skin with a firm yet yielding feel.', 'Hold at room temp 2–3 days if firm; keeps well refrigerated up to 5 days when ripe.', 'Clean, mild, firm fibreless yellow flesh with pleasant honey sweetness and low acidity.', 'Source of Vitamin A, Vitamin C, and minerals.', 'Ideal for neat diced mango bowls, slicing cleanly with zero stringy fibers.'],
  [7, 'Totapuri Mango', 'indian/totapuri-mango', 'whole parrot-beak shaped green-yellow mango, halved showing tangy yellow flesh', 'Krishnagiri & South Karnataka Belts', 'April – July', null, 'Distinctive pointed tip turns sunlit yellow-orange with mild fresh scent.', 'Stores longer than sweet mangoes; keep cool dry 4–5 days or refrigerate 1 week.', 'Crisp, firm, mildly sweet-tangy flesh ideal for raw-ripe snacking and chutneys.', 'High in Vitamin C and refreshing organic acids.', 'Slice into crisp batons and pair with a pinch of salt or slice over fresh bowls.'],
  [8, 'Imam Pasand Mango', 'indian/imam-pasand-mango', 'large whole green-yellow mango, halved showing rich saffron pulp', 'Tamil Nadu & Andhra Heritage Orchards', 'May – June', 'Royal Heritage Variety', 'Thin green-yellow skin gives slightly under palm warmth and emits delicate musky perfume.', 'Handle carefully to avoid bruising; ripen in single layer at room temp, eat promptly.', 'Silky, melting custard-like saffron pulp with exotic citrus undertones—considered a connoisseur cultivar.', 'Rich in antioxidants, beta-carotene, and Vitamin C.', 'Spoon-scoop chilled halves gently so none of the aromatic juice is lost.'],
  [9, 'Mallika Mango', 'indian/mallika-mango', 'whole slender yellow-green hybrid mango, halved showing deep orange fibreless flesh', 'Karnataka & South Indian Orchards', 'May – July', 'Neelum × Dasheri Heritage Cross', 'Rich apricot-yellow color shift and soft skin without wrinkling.', 'Ripen in paper wrap at room temp; refrigerate 3–4 days once sweet-smelling.', 'Ultra-dense, high-brix honey-citrus flavor with thick deep orange pulp.', 'High in Vitamin A carotenoids and Vitamin C.', 'Cube thick cheeks for clean slices without stringy threads.'],
  [10, 'Neelam Mango', 'indian/neelam-mango', 'small whole yellow-red blush mango, halved showing sweet golden pulp', 'South India Late-Summer Orchards', 'June – August', null, 'Deep saffron-orange skin with soft blush and spicy floral scent.', 'Durable late-season mango; store cool dry until aromatic, then refrigerate 4–5 days.', 'Firm, moderately sweet, tangy-aromatic deep orange pulp.', 'Rich in Vitamin C and beta-carotene.', 'Slice wedges or blend into chilled mango lassi and smoothies.'],
  [11, 'Sindhura Mango', 'indian/sindhura-mango', 'whole crimson-blushed mango, halved showing bright orange pulp', 'Andhra & Karnataka Belts', 'April – June', null, 'Vermilion blush glows over golden base and softens cleanly near stem.', 'Ripen at room temp 2–3 days; refrigerate once soft.', 'Sweet-tangy, aromatic juicy pulp with vibrant honey fragrance.', 'Source of Vitamin A, Vitamin C, and fiber.', 'Great eaten chilled in halves or hand-squeezed fresh juice.'],
  [12, 'Fazli Mango', 'indian/fazli-mango', 'very large pale green-yellow mango, halved showing juicy pulp', 'Malda & Eastern Indian Groves', 'July – August', 'GI-Tagged Malda Fazli', 'Massive fruit softens slightly across green-yellow skin with mild aroma.', 'Ripen in ventilated tray at room temp; refrigerate after ripening.', 'Lightly sweet, refreshing juicy yellow pulp in generous yield.', 'Rich in potassium and Vitamin C.', 'Share family-sized slices across cold fruit platters.'],
  [13, 'Lakshmanbhog Mango', 'indian/lakshmanbhog-mango', 'whole yellow-orange mango, halved showing smooth orange flesh', 'Malda, West Bengal', 'June – July', 'GI-Tagged Malda Lakshmanbhog', 'Warm golden-amber blush with gentle give and fruity fragrance.', 'Keep unrefrigerated until soft; consume within 3 days of peak ripeness.', 'Richly sweet, velvety smooth golden-orange flesh with low fiber.', 'High in Vitamin A and antioxidant flavonoids.', 'Slice cheeks into bite-sized pieces and serve cool.'],
  [14, 'Bhagwa Pomegranate', 'indian/bhagwa-pomegranate', 'whole deep red pomegranate, split open showing ruby arils', 'Solapur, Nashik & North Karnataka', 'Year-round (Peak Aug – Feb)', 'Solapur Bhagwa Variety', 'Heavy feel for its size with taut, glossy saffron-red rind.', 'Keeps 2 weeks at cool dry temp or 4 weeks in fridge; arils last 3–4 days chilled.', 'Soft-seeded, deeply sweet ruby arils with low acidity and juicy crunch.', 'High in punicalagin antioxidants, Vitamin K, and potassium.', 'Score crown lightly, split underwater in a bowl to release clean ruby arils.'],
  [15, 'Nashik Red Globe Grapes', 'indian/nashik-red-globe-grapes', 'cluster of large red-purple grapes with natural bloom', 'Nashik Valley, Maharashtra', 'December – April', 'Nashik Valley Table Grapes', 'Plump, firm cherry-sized berries with silvery natural bloom and green woody stems.', 'Store unwashed in breathable bag in refrigerator crisper; rinse right before eating.', 'Crisp bite, sweet mild juice, and very large meaty berries.', 'Rich in resveratrol, Vitamin K, and hydration.', 'Chill well and enjoy straight off the stem as a crisp afternoon snack.'],
  [16, 'Nashik Thompson Seedless Grapes', 'indian/nashik-thompson-grapes', 'cluster of pale green translucent seedless grapes', 'Nashik & Sangli, Maharashtra', 'December – April', 'GI-Tagged Nashik Grapes', 'Translucent amber-green berries attached tightly to fresh green stems.', 'Keep dry and unwashed in refrigerator crisper up to 7 days.', 'Snappy texture with classic bright sweet-tart green grape flavor and zero seeds.', 'Contains Vitamin C, Vitamin K, and natural flavonoids.', 'Serve washed and chilled on fruit boards or freeze for icy snacks.'],
  [17, 'Nagpur Orange', 'indian/nagpur-orange', 'whole bright orange santra with one peeled half showing segments', 'Nagpur & Vidarbha, Maharashtra', 'Nov – Mar & Monsoon Mrig Crop', 'GI-Tagged Nagpur Orange', 'Vibrant orange, puffy loose rind with aromatic citrus oil pores.', 'Keep cool and airy for 5–6 days or refrigerate up to 2 weeks.', 'Juicy, sweet-tart segments with uplifting citrus aroma and easy-peel skin.', 'High in Vitamin C, hesperidin bioflavonoids, and fiber.', 'Peel by hand effortlessly and pull apart whole segments.'],
  [18, 'Coorg Orange', 'indian/coorg-orange', 'small whole deep orange-green citrus, halved showing juicy segments', 'Kodagu (Coorg), Karnataka', 'November – February', 'GI-Tagged Coorg Mandarin', 'Tight, thin greenish-orange skin rich in fragrant oils and heavy for its size.', 'Store in cool dry spot 5 days or refrigerate 10–14 days.', 'Tangy-sweet, intensely aromatic heritage mandarin with lively acidity.', 'Loaded with Vitamin C and natural citrus essential oils.', 'Peel thin skin and enjoy segments fresh or squeeze morning citrus juice.'],
  [19, 'Kachai Lemon', 'indian/kachai-lemon', 'whole oblong rough-skinned aromatic yellow-green GI lemon, one halved', 'Ukhrul, Manipur', 'November – January', 'GI-Tagged Kachai Lemon', 'Turned greenish-yellow, aromatic rough peel heavy with ascorbic-rich juice.', 'Refrigerate up to 2–3 weeks in breathable pouch.', 'Ultra-zesty, extraordinarily high Vitamin C juice with floral lemon oil.', 'Famous for unusually high ascorbic acid (51%+ juice yield).', 'Squeeze fresh over warm morning water, fruits, or fresh salads.'],
  [20, 'Kagzi Lime', 'indian/kagzi-lime', 'whole small thin-skinned green limes, one halved showing juice', 'Karnataka & Maharashtra Orchards', 'Year-round', null, 'Paper-thin bright green-yellow skin that yields slightly when squeezed.', 'Refrigerate in closed container for 2–3 weeks.', 'Bright, sharp citrus tartness with paper-thin rind and generous juice.', 'Vitamin C and citric acid antioxidant support.', 'Halve and squeeze over warm water, papaya, or dishes.'],
  [21, 'Allahabad Safeda Guava', 'indian/allahabad-safeda-guava', 'whole pale yellow-green guava, halved showing white crisp flesh', 'Prayagraj Belt & Karnataka Farms', 'October – March', 'GI-Tagged Allahabad Surkha / Safeda Heritage', 'Pale green shifting to creamy yellow-green with sweet musky guava aroma.', 'Ripen on counter 1–2 days; refrigerate 3–4 days once lightly yielding.', 'Crunchy-creamy snow-white interior, sweet floral flavor, and mild seeds.', '4x Vitamin C of an orange plus high soluble pectin fiber.', 'Slice into crisp wedges and eat skin-on for maximum fiber.'],
  [22, 'Sardar Guava', 'indian/sardar-guava', 'large whole light green guava, halved showing thick white-pink flesh', 'Maharashtra & Karnataka Orchards', 'September – February', 'L-49 Sardar Cultivar', 'Round heavy green-yellow fruit with soft aroma and mild give.', 'Store at cool room temp 2 days; chill 3–4 days once ripe.', 'Thick, juicy, rich sweet flesh with balanced tartness and pleasant crunch.', 'Rich in dietary fiber, potassium, and Vitamin C.', 'Quarter skin-on and eat fresh crisp wedges.'],
  [23, 'Thai Pink Guava', 'indian/thai-pink-guava', 'whole light green guava, halved showing vivid pink center', 'Karnataka & Andhra Farms', 'Year-round', null, 'Crisp green exterior, slightly heavier feel, fresh mild scent.', 'Refrigerate up to 5–7 days while firm and crunchy.', 'Firm apple-like crunch with delicate pale-pink core sweetness and minimal seediness.', 'High in lycopene, Vitamin C, and fiber.', 'Slice thin crisp wedges straight from the fridge.'],
  [24, 'Kalipatti Sapota (Chiku)', 'indian/kalipatti-sapota', 'whole matte brown oval sapota, halved showing caramel-brown pulp', 'Gholvad (Maharashtra) & Karnataka', 'November – April', 'GI-Tagged Dahanu Gholvad / Kalipatti Heritage', 'Matte sandy-brown skin gives easily when pressed gently near the stem.', 'Ripen at room temperature in paper bag; eat within 2 days once soft.', 'Deep malty brown-sugar sweetness with rich grainy caramel pulp.', 'Source of dietary fiber, iron, and natural energy.', 'Halve lengthwise, lift out flat black seeds, and scoop caramel pulp with a spoon.'],
  [25, 'Cricket Ball Sapota', 'indian/cricket-ball-sapota', 'large round brown sapota, halved showing sweet grainy pulp', 'Tamil Nadu & Karnataka Farms', 'December – April', null, 'Large spherical brown fruit yields gently all over without mushy cracks.', 'Ripen on counter until soft; chill briefly and eat fresh.', 'Sweet, juicy granular pulp with classic mild vanilla-caramel flavor.', 'Rich in fiber, potassium, and copper.', 'Quarter or halve ripe fruit and scoop fresh flesh.'],
  [26, 'Dinkla Figs (Anjeer)', 'indian/dinkla-figs', 'whole purple-green fresh figs with stem, one halved showing pink seeded interior', 'Purandar / Pune & Karnataka', 'December – May', 'Purandar / Pune Fig Belt', 'Drooping teardrop neck, velvety purple-green skin yielding softly to touch.', 'Very delicate; refrigerate immediately in padded tray and eat within 2–3 days.', 'Jammy honey-berry sweetness with delicate edible tiny seeds and supple skin.', 'High in calcium, potassium, prebiotic fiber, and iron.', 'Rinse gently right before eating, halve lengthwise, and eat skin and all.'],
  [27, 'Umran Ber', 'indian/umran-ber', 'glossy pale green-yellow oval Indian jujube fruits', 'Maharashtra, Rajasthan & Karnataka', 'January – March', null, 'Smooth glossy pale lime-gold skin, crisp and firm to touch.', 'Refrigerate unwashed for up to 7–10 days.', 'Apple-like crisp crunch with mild floral sweetness and a clean finish.', 'High in Vitamin C and polyphenols.', 'Rinse and bite straight into the crisp flesh around the central stone.'],
  [28, 'Amla (Indian Gooseberry)', 'indian/amla', 'whole translucent pale green ribbed amla fruits', 'Pratapgarh & Karnataka Groves', 'November – February', 'GI-Tagged Pratapgarh / Desi Heritage', 'Firm, glossy six-ribbed translucent pale green skin.', 'Refrigerate in breathable bag for 2–3 weeks.', 'Brisk sour-astringent burst followed by a famously sweet watery aftertaste.', 'One of nature’s richest whole-food Vitamin C and polyphenol sources.', 'Bite raw wedges, grate fresh, or press small morning shots.'],
  [29, 'Bael (Wood Apple)', 'indian/bael-wood-apple', 'whole hard brown-green shell fruit, cracked open showing aromatic pulp', 'North & Central Indian Belts', 'March – May', null, 'Hard woody shell turns olive-yellow with rich tamarind-rosewood aroma.', 'Whole uncut shell keeps 2 weeks cool dry; scoop and refrigerate pulp 3 days.', 'Fragrant, spiced marmalade-like sweet resinous pulp.', 'Traditional cooling digestive fiber, tannins, and riboflavin.', 'Crack hard shell cleanly, scoop pulp, soak in cool water, strain seeds for bael sharbat.'],
  [30, 'Jamun (Rajamun)', 'indian/rajamun-jamun', 'cluster of deep purple-black oblong jamun fruits with natural bloom', 'Karnataka & Maharashtra Monsoon Groves', 'June – August', 'Large-Fruited Rajamun / Navalur', 'Deep glossy purple-black skin, plump and firm without wrinkling.', 'Perishable; store unwashed in chilled breathable box and eat within 2 days.', 'Distinctive sweet-tart astringent finish packed with juicy purple pulp.', 'Low glycemic index; rich in anthocyanins and iron.', 'Rinse gently, pat dry, and enjoy fresh whole.'],
  [31, 'White Jamun', 'indian/white-jamun', 'cluster of pale white-green oval jamun fruits', 'Konkan & South Indian Homesteads', 'May – July', null, 'Creamy ivory-green plump berries with delicate translucent sheen.', 'Keep chilled unwashed and consume within 2 days of arrival.', 'Milder, sweeter, less astringent than purple jamun with refreshing wateriness.', 'Hydrating Vitamin C and gentle trace minerals.', 'Rinse lightly and eat chilled right out of hand.'],
  [32, 'Balanagar Custard Apple', 'indian/balanagar-custard-apple', 'whole knobby green sitaphal, split open showing creamy white segmented pulp', 'Telangana & Karnataka Deccan Belts', 'September – November', 'GI-Style Balanagar Sitaphal Cultivar', 'Scales widen slightly revealing creamy-white seams; yields softly in your palm.', 'NEVER refrigerate hard unripe fruit. Ripen at room temp; eat within 1–2 days once soft.', 'Extra-meaty, intensely creamy vanilla-pear custard segments with fewer seeds.', 'Rich in Vitamin B6, magnesium, Vitamin C, and fiber.', 'Break open softly with both hands and spoon the sweet white segments.'],
  [33, 'Red Lady Papaya', 'indian/red-lady-papaya', 'whole green-yellow papaya, halved showing deep red-orange flesh and black seeds', 'Karnataka & Andhra Farms', 'Year-round', null, 'Skin shifts 50–70% golden-yellow with gentle thumb yield at blossom end.', 'Ripen on counter 1–2 days; once ripe, store whole in fridge 4 days or cut cubes 2 days.', 'Rich red-orange, fragrant, smooth non-musky honey sweetness.', 'Source of papain digestive enzymes, Vitamin A, and Vitamin C.', 'Halve lengthwise, scoop glossy black seeds cleanly, and slice or cube chilled.'],
  [34, 'Tainung Papaya', 'indian/tainung-papaya', 'large whole papaya, halved showing thick orange-red flesh', 'Karnataka Orchards', 'Year-round', null, 'Large fruit turns golden-amber in streaks and yields gently.', 'Ripen at room temperature; refrigerate once cut in sealed glass or food-grade box.', 'Thick firm-soft juicy orange flesh with mild sweet flavor.', 'High in beta-carotene, folate, and digestive fiber.', 'Peel skin, deseed, and cube for morning fruit bowls.'],
  [35, 'Elaichi Banana', 'indian/elaichi-banana', 'small aromatic yellow-green bananas in a small bunch', 'Maharashtra & Karnataka Homesteads', 'Year-round', 'Small Sweet Heritage Banana', 'Bright butter-yellow skin with tiny sugar freckles and paper-thin peel.', 'Hang or store on cool counter 3–4 days; avoid freezing cold.', 'Intensely fragrant, custard-sweet compact bite with lingering cardamom-like richness.', 'Quick potassium, Vitamin B6, and prebiotic energy.', 'Peel thin skin and enjoy 1–2 small fruits cleanly at breakfast.'],
  [36, 'Nendran Banana', 'indian/nendran-banana', 'thick pale yellow-green Kerala banana with one peeled showing cream flesh', 'Kerala & Coastal Karnataka', 'Year-round', 'GI-Tagged Chengalikodan / Kerala Nendran Heritage', 'Large curved ridges turn deep golden yellow with black tips.', 'Store cool airy; cooks well when golden-firm and eats sweet when spotted.', 'Dense, firm cream-salmon flesh with balanced starchy sweetness and rich aroma.', 'Rich in resistant starch, potassium, and Vitamin A.', 'Enjoy steamed in morning slices or ripe straight from the peel.'],
  [37, 'Yelakki Banana', 'indian/yelakki-banana', 'small bright yellow fragrant bananas in bunch', 'Mysuru, Nanjangud & Bengaluru Rural', 'Year-round', 'Karnataka Native Small Banana', 'Vibrant golden-yellow thin peel with soft honeyed scent.', 'Keep at room temperature away from direct sun for 3–4 days.', 'Sweet, creamy, non-starchy texture loved across Bengaluru homes.', 'Natural potassium, B6, and easy morning energy.', 'Peel and enjoy whole or sliced over fruit bowls.'],
  [38, 'Robusta Banana', 'indian/robusta-banana', 'classic bright yellow robusta bananas in a bunch', 'South Indian Farms', 'Year-round', null, 'Clean golden-yellow peel with green tip transitioning to yellow.', 'Store cool dry 3–5 days at room temperature.', 'Soft, smooth mild sweetness ideal for blending or everyday snacking.', 'Rich in potassium, magnesium, and carbohydrates.', 'Peel fresh or slice into smoothies and bowls.'],
  [39, 'Mosambi (Sweet Lime)', 'indian/mosambi', 'whole pale green-yellow sweet limes, one halved showing pale juicy pulp', 'Marathwada & Andhra Belts', 'August – March', null, 'Heavy for size, smooth thin skin turning pale golden-green.', 'Keeps 1 week cool dry or 2–3 weeks refrigerated.', 'Low-acid, ultra-hydrating delicate sweet citrus juice.', 'High in Vitamin C and electrolytes without harsh acidity.', 'Halve and press gently for cold-pressed juice or slice segments.'],
  [40, 'Indian Pomelo (Chakotra)', 'indian/indian-pomelo', 'whole pale yellow-green giant pomelo, one segmented half showing pink-white flesh', 'Devanahalli, Karnataka & North East', 'September – December', 'Devanahalli Chakotra Heritage', 'Thick spongy rind turns pale chartreuse-yellow with fresh citrus aroma.', 'Whole uncut fruit keeps 2–3 weeks at cool room temperature!', 'Crisp, juicy ruby-pink vesicles that pop cleanly—sweet-tart with subtle floral bitterness.', 'Rich in Vitamin C, potassium, and naringenin antioxidants.', 'Score the thick pith deeply, peel back petals, and remove tough segment membranes to enjoy pure pink pearls.'],
];

// ── B. RARE INDIAN & REGIONAL FRUITS (26) ──
const RARE_INDIAN_DATA = [
  [41, "Ramphal (Bull's Heart)", 'rare-indian/ramphal', 'whole heart-shaped knobby green-red fruit, split showing creamy custard pulp with dark seeds', 'Western Ghats, Karnataka & Konkan', 'July – October', 'Rare Heirloom Annona Reticulata', 'Smooth reddish-brown blush over dull green skin; yields softly across entire palm.', 'Ripen at room temperature; once soft, refrigerate and eat within 2 days.', 'Velvety smooth mild custard sweetness with subtle berry-spiced warmth.', 'Source of Vitamin C, iron, and dietary fiber.', 'Slice open when uniformly soft and spoon creamy ivory-pink flesh away from smooth black seeds.'],
  [42, 'Lakshman Phal (Soursop)', 'rare-indian/lakshman-phal-soursop', 'whole spiky green soursop, cut half showing fibrous white cotton-like pulp', 'Coastal Karnataka, Kerala & Konkan', 'August – January', 'Rare Tropical Annona Muricata', 'Spiky dark green rind softens to yellowish-green and yields gently near the stem.', 'Ripen whole at room temp; refrigerate cut flesh in sealed glass up to 2–3 days.', 'Juicy, tangy-sweet snow-white segments tasting like strawberry meets pineapple and citrus.', 'Rich in Vitamin C, potassium, and magnesium.', 'Halve ripe fruit, lift out fragrant white segments, discard large seeds, eat chilled or blend.'],
  [43, 'Mangosteen (India-Grown)', 'rare-indian/mangosteen', 'whole deep purple round mangosteen with green calyx, split showing white segmented flesh', 'Nilgiris, Wayanad & Courtallam Hills', 'June – September', 'South Indian Hill-Grown Mangosteen', 'Deep burgundy-purple shell with bright green calyx and slight springy give.', 'Store cool or in crisper 4–5 days; avoid hot dry air which hardens the shell.', 'Silky snow-white segments balancing delicate floral perfume and bright citrus melt.', 'Celebrated for xanthone antioxidants, folate, and Vitamin C.', 'Press gently along the equator of the purple rind to crack open cleanly into white cloves.'],
  [44, 'Durian (India-Grown Rare)', 'rare-indian/durian', 'whole spiky green-brown durian, opened section showing creamy yellow pods', 'Nilgiris, Kanyakumari & Kerala Estates', 'June – September', 'Rare South Indian Estate Harvest', 'Seams along base begin parting slightly; intense unmistakable rich savory-sweet scent.', 'Eat pods same day once opened; refrigerate sealed airtight up to 2 days.', 'Decadent, thick cheesecake-like custard pods with notes of caramel, almond, and cream.', 'Dense energy, potassium, B vitamins, and healthy plant fats.', 'Pry open along natural seam lines and scoop creamy golden pods around large seeds.'],
  [45, 'Rambutan (Kerala-Grown)', 'rare-indian/rambutan', 'cluster of red hairy rambutan fruits, one peeled showing translucent white flesh', 'Pathanamthitta, Kottayam & Coorg', 'July – October', 'Homegrown Kerala Red Rambutan', 'Vibrant crimson-red flexible spines (not dry black) with fresh snap.', 'Refrigerate in ventilated container wrapped lightly in damp paper towel for 4–5 days.', 'Crisp, juicy, lychee-like grape sweetness clinging cleanly to a smooth oval seed.', 'Rich in Vitamin C, copper, and hydration.', 'Score the skin gently around the middle and pop out the translucent white pearl.'],
  [46, 'Longan (India-Grown)', 'rare-indian/longan', 'cluster of small tan round longan fruits, one peeled showing glossy white flesh', 'South India & West Bengal Groves', 'July – September', null, 'Dry crisp sandy-tan shell that cracks cleanly to reveal shiny dark seed ("dragon eye").', 'Store in refrigerator bag up to 1 week.', 'Floral, honey-musky translucent flesh—sweeter and less tart than litchi.', 'Contains Vitamin C, potassium, and polyphenols.', 'Pinch thin tan shell with thumb and pop out glossy white fruit.'],
  [47, 'Shahi Litchi', 'rare-indian/shahi-litchi', 'cluster of crimson-red litchi fruits with leaves, one peeled showing white juicy flesh', 'Muzaffarpur, Bihar', 'May – June', 'GI-Tagged Shahi Litchi', 'Deep rosy-crimson bumpy shell that yields slightly without leaking.', 'Refrigerate promptly in breathable bag and consume within 3–4 days.', 'Perfumed rose-water sweetness, meltingly juicy translucent aril, tiny seed.', 'High in Vitamin C, potassium, and oligonol polyphenols.', 'Peel from stem end and enjoy deeply chilled.'],
  [48, 'Muzaffarpur Litchi', 'rare-indian/muzaffarpur-litchi', 'small bright red litchis, one peeled showing translucent white pulp', 'North Bihar Orchards', 'May – June', null, 'Bright red aromatic skin with crisp feel and clean white interior.', 'Keep chilled in fridge crisper; eat within 3 days for peak perfume.', 'Bright floral-sweet burst of summer juice around a dark seed.', 'Rich in Vitamin C and hydration.', 'Serve ice-cold straight from the shell.'],
  [49, 'Coorg Avocado (Indian Hass)', 'rare-indian/coorg-avocado', 'dark pebbled green-black Indian avocado, halved showing creamy yellow-green flesh', 'Coorg & Kodaikanal Hills', 'July – October', 'Hill-Grown Indian Hass', 'Pebbled skin darkens toward deep purple-black and yields gently at the stem.', 'Ripen on counter (speed up with banana); refrigerate once ripe up to 4 days.', 'Nutty, buttery, dense creaminess harvested days fresher than sea-freighted avocados.', 'Monounsaturated fats, potassium, folate, and 7g fiber per half.', 'Halve lengthwise around stone, twist open, scoop onto toast or salads.'],
  [50, 'Ice Apple / Nungu', 'rare-indian/ice-apple-nungu', 'translucent pale jelly-like toddy palm fruit pieces in natural shell', 'Tamil Nadu, Coastal Karnataka & Andhra', 'March – June', 'Summer Toddy Palm Delicacy', 'Cool, taut, translucent white-gold jellies bursting with clear palm nectar inside.', 'Ultra-perishable; keep chilled and eat within 24 hours of peeling.', 'Cool, delicately sweet tender coconut-water jelly that melts effortlessly.', 'Naturally cooling summer electrolytes, B vitamins, and zero fat.', 'Peel off the thin yellowish skin or bite straight into chilled tender kernels.'],
  [51, 'Kokum', 'rare-indian/kokum', 'small deep purple-red kokum fruits with sticky natural texture', 'Konkan Coast & Uttara Kannada', 'April – May', 'Western Ghats Native Garcinia', 'Plump deep magenta-crimson globes yielding slightly with bright tang scent.', 'Eat fresh within 2 days chilled, or sun-dry rinds for traditional solkadhi.', 'Intense, cooling berry-citrus sourness with sweet inner pulp around seeds.', 'Rich in hydroxycitric acid (HCA) and garcinol antioxidants.', 'Eat sweet-tart pulp around seeds fresh or steep rinds into cooling kokum sharbat.'],
  [52, 'Karonda', 'rare-indian/karonda', 'small glossy red-green oval karonda berries', 'Western Ghats & Semi-Arid India', 'July – September', null, 'Blushed pink-crimson crisp berries with milky sap at stem.', 'Keep refrigerated 4–5 days.', 'Sharply tart, cranberry-like zing prized in Indian preserves and summer coolers.', 'High in iron and Vitamin C.', 'Stew lightly with jaggery, pickle fresh, or blend tangy coolers.'],
  [53, 'Phalsa', 'rare-indian/phalsa', 'small dark purple-red phalsa berries with slight bloom', 'North & Central Indian Orchards', 'May – June', 'Fleeting Summer Micro-Berry', 'Deep dusky-violet plump berries with sweet tangy fragrance.', 'Eat within 24–48 hours kept chilled in single layer.', 'Vibrant sour-sweet grape-berry sparkle with cooling summer kick.', 'Cooling electrolytes, iron, and anthocyanins.', 'Sprinkle lightly with rock salt or blend fresh phalsa sharbat.'],
  [54, 'Khirni (Rayan)', 'rare-indian/khirni', 'small brownish-green oval khirni fruits, one halved showing sweet pulp', 'Gujarat, Rajasthan & Madhya Pradesh', 'April – June', 'Ancient Forest Heritage Fruit', 'Smooth golden-amber oval berries softening gently.', 'Eat within 2–3 days kept cool.', 'Ultra-sweet, chiku-meets-dates creamy bite with tiny milky warmth.', 'Rich in Vitamin A, calcium, and natural carbohydrates.', 'Rinse clean and snack whole straight off the twig, discarding tiny seed.'],
  [55, 'Pilu', 'rare-indian/pilu', 'small pale green-yellow Pilu fruits in a small cluster', 'Kutch & Arid Gujarat / Rajasthan', 'April – June', 'Desert Heritage Berry', 'Pea-sized translucent pale green-pink berries.', 'Consume within 2 days refrigerated.', 'Peppermint-spicy sweet tang with mustard-like tickle—uniquely regional.', 'Traditional arid-zone antioxidants and trace minerals.', 'Enjoy fresh by the handful washed in cool water.'],
  [56, 'Gular (Cluster Fig)', 'rare-indian/gular-cluster-fig', 'cluster of small green-pink soft figs on a tiny twig', 'All-India Riverbank & Homestead Trees', 'March – June', 'Ficus Racemosa Native Fig', 'Soft blushing rosy-pink fig clusters yielding lightly.', 'Consume promptly within 1–2 days chilled.', 'Earthy, mild honeyed wild-fig sweetness with crisp tiny achenes.', 'Rich in dietary fiber and traditional Ayurveda phytonutrients.', 'Split carefully to check interior cleanly and enjoy fresh or gently stewed.'],
  [57, 'Jangli Jalebi', 'rare-indian/jangli-jalebi', 'curled spiral pale green-white sweet pulp pods', 'Maharashtra, Karnataka & Tamil Nadu', 'March – May', 'Madras Thorn / Kodukkapuli', 'Curled green-red pods splitting naturally to reveal puffy white-pink arils.', 'Keep cool dry 2–3 days or chilled 4 days.', 'Marshmallows meet crisp sweet pea-chestnut crunch inside powdery pods.', 'High in Vitamin C, protein, and dietary fiber.', 'Twist open curled pods, pop out fluffy white pulp around shiny black seeds.'],
  [58, 'Chironji Fruit', 'rare-indian/chironji-fruit', 'small dark olive-brown chironji fruits with one split showing almond-like seed', 'Central India & Western Ghats Forests', 'April – June', 'Buchanania Lanzan Wild Fruit', 'Black-violet thin skin around sweet-tart juicy pulp enclosing the chironji nut.', 'Keep refrigerated 3 days.', 'Juicy plum-like tartness outside with nutty sweet kernel inside.', 'Protein-rich seed core and Vitamin C outer fruit.', 'Enjoy sweet-tart flesh fresh and crack dried pits later for chironji nuts.'],
  [59, 'Mahua Fruit', 'rare-indian/mahua-fruit', 'small pale green-yellow oval mahua fruits', 'Central & Eastern India Forests', 'May – July', null, 'Yellowish-green oval drupes softening with sweet herbal scent.', 'Eat promptly within 2 days cool.', 'Mildly sweet, musky wild forest flavor.', 'Natural sugars, calcium, and iron.', 'Consume sweet flesh around seed fresh in season.'],
  [60, 'Velvet Apple (Kamagong)', 'rare-indian/velvet-apple', 'matte brownish-red velvet-skinned round fruit, halved showing white flesh', 'South India & Tropical Estates', 'July – October', null, 'Fuzzy mahogany-red skin softens gently with distinctive rosy-cheese aroma.', 'Ripen on counter until soft; eat chilled within 2 days.', 'Moist, mealy-sweet creamy white flesh tasting like spiced apple and banana.', 'Good source of fiber, potassium, and Vitamin C.', 'Peel fuzzy skin thinly and slice crisp-soft white flesh away from seeds.'],
  [61, 'Elephant Apple (Chalta)', 'rare-indian/elephant-apple-chalta', 'large hard greenish-yellow textured round fruit', 'Assam, Bengal & Western Ghats', 'October – January', null, 'Heavy overlapping green-yellow sepal petals tightly cupped.', 'Stores 1–2 weeks in cool dry corner.', 'Bracingly sour, crisp green-apple zest prized in dals, chutneys, and pickles.', 'Rich in Vitamin C and digestive tannins.', 'Peel thick outer sepals to slice tart fleshy inner petals for cooking or tangy infusions.'],
  [62, 'Bilimbi (Tree Sorrel)', 'rare-indian/bilimbi', 'cluster of glossy pale green-yellow ribbed bilimbi fruits', 'Coastal Karnataka & Kerala Gardens', 'Year-round Peak Monsoon', null, 'Translucent lime-green cucumber-shaped fruits crisp to snap.', 'Refrigerate 4–5 days in breathable box.', 'Sharp, mouth-watering green-mango sourness with crisp watery crunch.', 'Rich in oxalic acid, Vitamin C, and antioxidants.', 'Slice into coastal fish curries, pickles, or muddle for fiery tangy coolers.'],
  [63, 'Abiu (Yellow Star Apple)', 'rare-indian/abiu', 'smooth bright yellow round fruit, halved showing translucent jelly-like white pulp', 'Coorg & Kerala Rare Orchards', 'August – November', 'Rare Tropical Estate Fruit', 'Smooth bright canary-yellow skin with mild give and zero green patches.', 'Keep cool; once cut, eat immediately before latex oxidizes.', 'Silky caramelized flan / coconut jelly sweetness with zero acidity.', 'Source of Vitamin C, calcium, and phosphorus.', 'Rub a drop of neutral oil on knife blade before halving; scoop jelly pulp with spoon, avoiding skin rind.'],
  [64, 'Starfruit (Kamrakh)', 'rare-indian/starfruit-kamrakh', 'whole yellow-green starfruit with distinct ridges, one sliced showing star cross-section', 'Maharashtra, Karnataka & Kerala', 'Sept – Feb', null, 'Waxy translucent golden-yellow ridges with light brown edges at peak sweetness.', 'Keep 3 days counter or 1 week in refrigerator.', 'Crisp, ultra-juicy blend of green grape, pear, and gentle citrus snap.', 'High in Vitamin C and low in calories (~31 kcal/100g).', 'Slice crosswise into crisp 5-pointed edible stars with skin on.'],
  [65, 'Red Banana (Chenkadali)', 'rare-indian/red-banana', 'thick reddish-purple banana with one peeled showing pinkish-cream flesh', 'Kanyakumari & Kerala Belts', 'Year-round', 'GI-Style Hill / Coastal Red Banana', 'Deep brick-red to maroon skin gives softly near the top.', 'Ripen on counter until deep burgundy-soft; do not refrigerate.', 'Creamy, rich raspberry-tinged banana sweetness far deeper than yellow Cavendish.', 'Beta-carotene, potassium, and Vitamin C.', 'Peel ripe deep-maroon fruit and enjoy whole.'],
  [66, 'Rasbhari (Cape Gooseberry)', 'rare-indian/rasbhari-cape-gooseberry', 'bright orange round berries inside papery lantern husks, one open', 'Uttarakhand, UP & Nilgiris', 'December – March', null, 'Beige papery husk dries crisp, revealing glossy marigold-orange berries.', 'Keep inside intact husks in fridge up to 10–14 days!', 'Vibrant sweet-tart burst combining cherry tomato snap with pineapple and mango.', 'Loaded with Vitamin A, C, and withanolides.', 'Peel back papery lantern and pop whole golden berry into your mouth.'],
];

// ── C. EXOTIC & IMPORTED TROPICALS / STONE FRUITS / CITRUS (61) ──
const EXOTIC_DATA = [
  [67, 'Red Dragon Fruit', 'exotic/red-dragon-fruit', 'whole magenta dragon fruit with green-tipped scales, halved showing white flesh with black seeds', 'Karnataka, Gujarat & Imports', 'June – Nov (India) / Year-round', null, 'Vibrant magenta skin with slightly wilted scale tips and soft thumb give.', 'Store cool dry 2–3 days or fridge 5 days.', 'Crisp, subtly sweet watermelon-pear hydration dotted with crunchy black seeds.', 'Prebiotic oligosaccharides, magnesium, and Vitamin C.', 'Halve lengthwise and spoon straight out or cube chilled.'],
  [68, 'White Dragon Fruit', 'exotic/white-dragon-fruit', 'whole pink-red dragon fruit, halved showing white flesh and black seeds', 'Karnataka & Maharashtra Farms', 'June – Nov / Year-round', null, 'Bright fuchsia skin yields slightly without soft dark bruises.', 'Refrigerate whole up to 5 days.', 'Clean, mildly sweet, crisp refreshing snow-white flesh with nutty micro-seeds.', 'Low calorie (~60 kcal/100g), fiber, and iron.', 'Slice half-moons or cube chilled for light hydration.'],
  [69, 'Yellow Dragon Fruit', 'exotic/yellow-dragon-fruit', 'whole bright yellow knobby pitahaya with slight spines, halved showing translucent white pulp', 'Ecuador / Specialty Imports', 'Seasonal Drops', 'Sweetest Pitahaya Cultivar', 'Deep golden-yellow skin turns bright canary with slight softness.', 'Keep cool or chill up to 5 days.', 'Significantly sweeter than red/white dragon fruit—honey-tropical floral nectar.', 'Vitamin C, B vitamins, and natural prebiotic fiber.', 'Cut in half and scoop sweet translucent white flesh chilled.'],
  [70, 'Purple Dragon Fruit', 'exotic/purple-dragon-fruit', 'whole deep magenta fruit, halved showing vivid magenta-purple flesh', 'Maharashtra, Karnataka & Vietnam', 'June – Nov / Year-round', null, 'Deep ruby-magenta rind yields softly without shriveling.', 'Store cool 3 days or fridge 5 days.', 'Richest berry-like juiciness of the red-skinned pitahayas with vibrant crimson stain.', 'Betacyanin antioxidants, iron, and magnesium.', 'Halve cleanly and spoon vibrant purple cubes straight from rind.'],
  [71, 'Hass Avocado (Imported)', 'exotic/hass-avocado', 'pebbled dark green-black Hass avocado, halved showing creamy pale green-yellow flesh and seed', 'Peru, Chile, Tanzania & New Zealand', 'Year-round Seasonal Origins', 'Global Gold-Standard Hass', 'Pebbled skin shifts from forest green to deep charcoal-plum and yields gently near stem.', 'Ripen on counter (with banana to speed 24h); chill 3–4 days once ripe.', 'Dense, buttery, nutty creaminess with zero watery stringiness.', 'Monounsaturated fatty acids, folate, potassium, and fiber.', 'Halve lengthwise around pit, twist, slice onto sourdough or salads.'],
  [72, 'Green Kiwi', 'exotic/green-kiwi', 'fuzzy brown whole kiwi, one halved showing vibrant green flesh and black seeds', 'New Zealand, Chile & Himachal Hills', 'Year-round', null, 'Plump brown fuzzy skin gives slightly like a ripe peach when squeezed gently.', 'Hold on counter to soften; refrigerate up to 2 weeks once ripe.', 'Zesty bright sweet-tart emerald flesh balancing citrus tang and berry sweetness.', 'Over 100% daily Vitamin C + actinidin protein-digesting enzyme.', 'Halve cleanly and spoon out emerald flesh or slice wheels.'],
  [73, 'Gold Kiwi', 'exotic/gold-kiwi', 'smooth bronze-skin golden kiwi, halved showing yellow-gold flesh', 'New Zealand (SunGold) & Imports', 'May – December', null, 'Smooth hairless bronze skin yields gently under thumb warmth.', 'Refrigerate ripe gold kiwi up to 10–14 days.', 'Significantly sweeter and less acidic than green kiwi—tropical mango-apricot honey notes.', 'Double the Vitamin C of oranges plus potassium and Vitamin E.', 'Scoop golden flesh directly with a spoon—skin is smooth enough to eat too.'],
  [74, 'Purple Passion Fruit', 'exotic/purple-passion-fruit', 'wrinkled deep purple passion fruit whole, one cut showing yellow juicy seeded pulp', 'Coorg, Nilgiris & North East India', 'July – December', null, 'Deep purple shell is ACTUALLY sweetest once delightfully dimpled and wrinkled!', 'Keep on counter to wrinkle for max sugar; chill up to 1 week.', 'Explosively aromatic, intense sweet-tart tropical nectar with crunchy edible seeds.', 'Rich in Vitamin A, Vitamin C, and polyphenol antioxidants.', 'Slice open equatorially and spoon fragrant golden seeds directly or drizzle over curd.'],
  [75, 'Yellow Passion Fruit', 'exotic/yellow-passion-fruit', 'smooth bright yellow passion fruit, cut showing aromatic pulp', 'Kerala & Tamil Nadu Farms', 'Year-round Peak Summer/Monsoon', null, 'Glossy canary-yellow larger orb yields slightly at stem.', 'Keep cool dry 4–5 days or fridge 10 days.', 'Bold, citrus-bright, sharply tangy tropical fragrance ideal for juices and dressings.', 'Vitamin C, iron, and dietary fiber.', 'Scoop golden pulp and dilute slightly or blend into passion fruit coolers.'],
  [76, 'Kiwano (Horned Melon)', 'exotic/kiwano-horned-melon', 'orange spiky horned melon whole, halved showing lime-green jelly pulp', 'Specialty Imports / Hydroponic Drops', 'Seasonal Exotic Arrivals', null, 'Horns turn vivid burnt-orange all over with firm bouncy feel.', 'Stays fresh at room temp for 2–3 weeks without refrigeration!', 'Refreshing lime-green cucumber-meets-banana and kiwi jelly around edible seeds.', 'Hydrating Vitamin C, zinc, and magnesium.', 'Halve crosswise and spoon out jewel-green gel with a squeeze of lime.'],
  [77, 'Thai Mangosteen', 'exotic/thai-mangosteen', 'dark purple mangosteen with thick green stem, one open showing snow-white segments', 'Thailand Seasonal Air-Freight', 'March – June', null, 'Fresh green stem calyx with deep purple shell yielding cleanly to light squeeze.', 'Keep chilled in crisper 4–5 days.', 'Flawlessly sweet, tangy-floral porcelain-white cloves.', 'Xanthones, folate, and dietary fiber.', 'Crack middle gently with fingers and lift snow-white cloves.'],
  [78, 'Monthong Durian', 'exotic/monthong-durian', 'spiky golden-green durian, one cut section showing thick creamy yellow flesh', 'Chanthaburi / Thailand Air-Freight', 'April – July', 'Prized Monthong Cultivar', 'Golden-olive thorns slightly supple at tips with buttery sweet perfume.', 'Keep sealed airtight chilled up to 2–3 days once opened.', 'Thick, mild-odored ultra-creamy custard pods known as "Golden Pillow" for sweet balance.', 'Rich in potassium, B6, and healthy lipids.', 'Enjoy chilled thick golden pillows directly.'],
  [79, 'Thai Rambutan', 'exotic/thai-rambutan', 'bunch of bright red soft-spined rambutans, one peeled showing white flesh', 'Thailand Imports', 'May – August', null, 'Lush green-tipped crimson spines with plump firm fruit.', 'Store cool and humid in fridge 4–5 days.', 'Crisp, clean grape-like sweet white orb.', 'Vitamin C, manganese, and copper.', 'Nick thin rind around equator and pop out sweet pearl.'],
  [80, 'Thai Longan', 'exotic/thai-longan', 'bunch of small round tan longans, one peeled translucent white', 'Thailand Imports', 'June – September', null, 'Uniform golden-tan shell without cracking or darkening.', 'Refrigerate up to 7 days.', 'Extra-plump, musky honey-sweet flesh snapping off a small round pit.', 'Vitamin C and iron.', 'Crack thin brittle shell between thumb and forefinger.'],
  [81, 'Imported Lychee', 'exotic/imported-lychee', 'plump pinkish-red lychees, one peeled showing juicy white flesh', 'Thailand / China / Madagascar Drops', 'Seasonal Imports', null, 'Bright rosy-red pebble skin fresh and firm.', 'Refrigerate promptly and eat within 3–4 days.', 'Sweet juicy floral white pulp.', 'Vitamin C and polyphenols.', 'Peel chilled and enjoy whole away from pit.'],
  [82, 'Dark Sweet Cherries', 'exotic/dark-sweet-cherries', 'glossy deep burgundy cherries with green stems and slight natural dimple', 'USA, Chile, Turkey & Kashmir', 'May – Aug & Dec – Jan', null, 'Deep mahogany-burgundy glossy skin with crisp green stems.', 'Keep unwashed in cold fridge crisper; rinse right before snacking.', 'Rich dark wine-berry sweetness with snappy crisp flesh.', 'Anthocyanins, natural melatonin, and potassium.', 'Eat stems-on straight out of the fridge bowl.'],
  [83, 'Blueberries', 'exotic/blueberries', 'small handful of fresh dusty-blue blueberries with bloom', 'Peru, Chile, Morocco & Indian Hills', 'Year-round', null, 'Indigo berries coated in intact silvery natural wax bloom, firm and dry.', 'Refrigerate unwashed in vented clamshell up to 7–10 days.', 'Popping juicy crispness balancing gentle floral sweetness and soft tart edge.', 'Renowned anthocyanin, Vitamin K, and manganese powerhouse.', 'Rinse right before eating by the handful or over morning oats.'],
  [84, 'Blackberries', 'exotic/blackberries', 'glossy deep black-purple clustered blackberries', 'Mexico, USA & Mahabaleshwar', 'Winter – Spring Drops', null, 'Jet-black shiny drupelets completely dry without leaking juice.', 'Delicate; refrigerate cold and consume within 2–3 days.', 'Earthy, rich dark wine-tart berry complexity.', 'High fiber (8g/cup), Vitamin C, and anthocyanins.', 'Rinse gently just before serving fresh.'],
  [85, 'Raspberries', 'exotic/raspberries', 'soft ruby-red raspberries with velvety drupelets', 'Spain, Morocco & Nilgiris', 'Seasonal Air-Freighted', null, 'Velvety ruby-crimson cones dry and intact without flattening.', 'Ultra-delicate; refrigerate at 2–4°C and eat within 1–2 days.', 'Delicate tart-sweet floral brightness melting cleanly.', 'High ellagic acid antioxidants, fiber, and Vitamin C.', 'Eat fresh at cool room temperature or gently toss on bowls.'],
  [86, 'Fresh Strawberries', 'exotic/fresh-strawberries', 'bright red strawberries with green leafy tops and tiny seeds', 'Mahabaleshwar & Imported', 'November – March', null, 'Fully red right up to the fresh green leafy calyx with sweet berry fragrance.', 'Store unwashed on paper-lined tray in fridge; rinse only before eating.', 'Juicy, candy-bright sweet berry flavor with tender texture.', 'Vitamin C, folate, and pelargonidin antioxidants.', 'Rinse, hull leafy caps, and slice or dip dark chocolate.'],
  [87, 'Persimmon (Kaki)', 'exotic/persimmon-kaki', 'smooth orange-red tomato-shaped persimmon whole, one halved showing jelly orange flesh', 'Spain, Israel & Himachal (Fuyu/Rojo)', 'October – January', null, 'Fuyu eats crisp like an apple while orange; Hachiya must feel jelly-soft before eating.', 'Store Fuyu at cool room temp 5 days or chill; ripen Hachiya till jelly-soft.', 'Honeyed apricot-meets-cinnamon richness with zero sourness when ripe.', 'Rich in Vitamin A, soluble fiber, and manganese.', 'Eat crisp non-astringent Fuyu sliced skin-on like a pear.'],
  [88, 'White Peach', 'exotic/white-peach', 'pale cream-pink fuzzy whole peach, halved showing white flesh and red pit', 'Chile, USA, Himachal & Kashmir', 'May – September', null, 'Velvety cream-blush skin yields gently near stem seam with rose-peach scent.', 'Ripen on counter 1–2 days; refrigerate 3 days once soft.', 'Low-acid, ultra-fragrant floral white nectar sweetness.', 'Vitamin C, potassium, and polyphenols.', 'Wash fuzz lightly and bite straight into juicy halves.'],
  [89, 'Yellow Peach', 'exotic/yellow-peach', 'golden-yellow blushed fuzzy peach, halved showing juicy yellow flesh', 'South Africa, USA & Himalayan Belts', 'June – August', null, 'Warm sunset-gold skin gives gently under thumb without green shoulders.', 'Ripen on counter; refrigerate once fragrant.', 'Classic tangy-sweet balanced sunshine peach flavor.', 'Vitamin A, Vitamin C, and niacin.', 'Slice wedges over morning bowls or grill lightly.'],
  [90, 'Nectarine', 'exotic/nectarine', 'smooth glossy red-yellow nectarine, halved showing yellow flesh', 'Chile, Spain & Kashmir', 'May – September', null, 'Smooth, fuzz-free ruby-amber skin yields lightly at the crease.', 'Ripen 1–2 days room temp; chill up to 4 days.', 'Slightly firmer, crisper, and punchier sweet-tart intensity than fuzzy peaches.', 'Vitamin C, beta-carotene, and potassium.', 'Eat whole skin-on crisp or soft.'],
  [91, 'Black Amber Plum', 'exotic/black-amber-plum', 'deep purple-black smooth plum with natural mist bloom', 'Chile, South Africa & Himachal', 'May – September', null, 'Inky-black skin with light misty bloom yields subtly to finger press.', 'Ripen on counter till lightly soft; chill 4–5 days.', 'Rich ruby-amber crisp flesh—juicy sweetness balanced by tart plum skin.', 'Vitamin C, Vitamin K, and sorbitol natural digestive aid.', 'Bite skin-on cleanly or slice into wedges.'],
  [92, 'Red Plum', 'exotic/red-plum', 'glossy crimson-red plum, one halved showing amber-red flesh', 'Himachal, Chile & South Africa', 'May – August', null, 'Deep crimson skin turns glossy with gentle give.', 'Keep cool until ripe, then refrigerate 4–5 days.', 'Crisp-juicy amber flesh with refreshing sweet-tart zing.', 'Antioxidants, Vitamin C, and fiber.', 'Eat whole skin-on chilled.'],
  [93, 'Asian Pear (Nashi)', 'exotic/asian-pear-nashi', 'round golden-tan speckled Asian pear, halved showing crisp white flesh', 'Korea, China & Himachal', 'August – December', null, 'Even golden-russet speckled orb firm like a crisp apple.', 'Stores wonderfully refrigerated 2–3 weeks without browning.', 'Audibly crunchy, ultra-juicy, crisp water-chestnut meets honeyed pear sweetness.', 'High dietary fiber, potassium, and Vitamin K.', 'Slice crisp chilled rounds skin-on.'],
  [94, 'Red Anjou Pear', 'exotic/red-anjou-pear', 'deep red-russet pear with short neck, halved showing white flesh', 'USA, Belgium & South Africa', 'September – April', null, 'Press gently near the stem neck ("Check the Neck"); slight give means ripe!', 'Ripen at room temp till neck yields; refrigerate 5–7 days.', 'Buttery, smooth, delicately honeyed white flesh.', 'Soluble pectin fiber and Vitamin C.', 'Eat sliced crisp-tender or soft and melting.'],
  [95, 'Green Anjou Pear', 'exotic/green-anjou-pear', 'smooth bright green pear with soft yellow blush', 'USA, Chile & South Africa', 'Year-round Seasonal Origins', null, 'Green skin rarely changes color—test gentle thumb softness right near the stem.', 'Ripen 2–3 days on counter; chill once soft.', 'Clean, subtly lemon-floral juicy sweetness.', 'Fiber, copper, and Vitamin C.', 'Slice cleanly with skin on for sweet juicy crunch.'],
  [96, 'Pink Lady Apple', 'exotic/pink-lady-apple', 'bright pink-red blushed apple with natural lenticels, halved', 'Australia, New Zealand & Chile', 'Year-round', null, 'Vibrant rosy-pink blush over chartreuse base, rock-firm snap.', 'Store cold in fridge crisper up to 3–4 weeks.', 'Effervescent, crisp champagne-sweetness balanced by snappy tart crunch.', 'High quercetin polyphenols and pectin fiber.', 'Slice crisp wedges—slow to brown naturally.'],
  [97, 'Fuji Apple', 'exotic/fuji-apple', 'striped red-yellow apple, one whole and one halved showing crisp cream flesh', 'Japan, USA & Kinnaur Belts', 'Year-round', null, 'Dense, heavy orb with honey-speckled red streaks.', 'Refrigerate crisper 3–4 weeks for peak snap.', 'Famous for dense, ultra-sweet, honeyed crisp crunch.', 'Dietary fiber and Vitamin C.', 'Ideal everyday crunchy eating apple.'],
  [98, 'Royal Gala Apple', 'exotic/royal-gala-apple', 'red-orange striped Gala apple', 'New Zealand, Italy & Himachal', 'Year-round', null, 'Warm sunset red-gold striping with thin crisp skin.', 'Keep refrigerated 2–3 weeks.', 'Light, floral, mild honey sweetness—kid-friendly crisp bite.', 'Antioxidant flavonoids and soluble fiber.', 'Rinse and enjoy whole or quartered.'],
  [99, 'Granny Smith Apple', 'exotic/granny-smith-apple', 'vivid green apple with glossy natural skin, halved', 'Chile, USA & Europe', 'Year-round', null, 'Vivid emerald skin, firm and dense.', 'Holds cold crisper crunch up to 4 weeks.', 'Sharp, bracingly tart citrus-green crunch with low sugar feel.', 'Lower glycemic apple rich in fiber and polyphenols.', 'Slice thin crisp rounds with almond or peanut butter.'],
  [100, 'Red Delicious Apple', 'exotic/red-delicious-apple', 'deep crimson elongated apple with five-lobed base', 'Washington USA & Kashmir', 'October – April', null, 'Deep ruby-crimson skin with crisp firm feel.', 'Refrigerate promptly so flesh stays crisp instead of soft.', 'Mild sweet apple flavor with classic delicate crunch.', 'Anthocyanins concentrated in deep red skin.', 'Chill well and slice fresh skin-on.'],
  [101, 'Blood Orange', 'exotic/blood-orange', 'dark blushed orange whole, halved showing ruby-red streaked flesh', 'Italy (Sicily/Moro) & Australia', 'January – March & Aug – Oct', null, 'Ruby-blushed rind heavy with juice and rich berry fragrance.', 'Refrigerate up to 2 weeks.', 'Vibrant sweet citrus infused with unmistakable raspberry-cranberry notes.', 'Anthocyanins plus high Vitamin C.', 'Slice into ruby wheels or press dramatic crimson morning juice.'],
  [102, 'Cara Cara Orange', 'exotic/cara-cara-orange', 'bright orange navels, one cut showing pink-red flesh', 'USA, South Africa & Egypt', 'December – May', null, 'Bright navel orange outside with dramatic salmon-pink grapefruit-toned flesh inside.', 'Store cool dry 5 days or chill 2 weeks.', 'Low-acid, sweet cranberry-cherry orange flavor without bitterness.', 'Lycopene, Vitamin A, and high Vitamin C.', 'Peel or slice segments right out of hand.'],
  [103, 'Navel Orange', 'exotic/navel-orange', 'bright orange whole with navel mark, one peeled showing segments', 'Egypt, South Africa & Australia', 'Year-round', null, 'Thick bright pebble-textured skin with signature "navel" at base; heavy for size.', 'Keeps 1–2 weeks in refrigerator crisper.', 'Classic seedless, easy-peel sweet sunny orange segments.', 'Vitamin C, thiamine, and folate.', 'Peel easily and enjoy seedless segments.'],
  [104, 'Thai Pomelo', 'exotic/thai-pomelo', 'large pale green-yellow pomelo, sectioned showing pale pink juicy pulp', 'Thailand (Tabtim Siam / Honey)', 'Year-round Imports', null, 'Heavy pear-shaped citrus turning light chartreuse-yellow.', 'Stays fresh at room temp 1–2 weeks or fridge 1 month.', 'Crisp, clean, honey-sweet ruby or ivory vesicles without grapefruit bitterness.', 'Rich in Vitamin C, potassium, and fiber.', 'Peel thick rind and pull out crisp membrane-free citrus sacs.'],
  [105, 'Ruby Red Grapefruit', 'exotic/ruby-red-grapefruit', 'yellow-orange grapefruit, halved showing ruby-red flesh', 'South Africa, Turkey & USA', 'Year-round', null, 'Smooth blushing yellow-pink rind heavy in hand.', 'Refrigerate up to 2–3 weeks.', 'Juicy ruby-pink bitterness softened by bright sweet tang.', 'Rich in lycopene, naringin, and Vitamin C.', 'Halve crosswise and spoon segments or juice fresh.'],
  [106, 'Cactus Fig (Prickly Pear)', 'exotic/cactus-fig-prickly-pear', 'magenta-red oblong prickly pear fruit with tiny natural dots', 'Sicily / Rajasthan / Specialty Farms', 'August – November', null, 'Deep coral-magenta oval despined fruit giving gently.', 'Keep chilled up to 4–5 days.', 'Watermelon meets bubblegum-berry sweet pulp studded with crisp tiny seeds.', 'Betalains, magnesium, and Vitamin C.', 'Slice ends, slit lengthwise, and roll back skin carefully to eat sweet core.'],
  [107, 'Guinep (Spanish Lime)', 'exotic/guinep-spanish-lime', 'cluster of small green-yellow round guinep fruits, one cracked showing salmon pulp', 'Specialty Caribbean / Tropical Drops', 'Summer Arrivals', null, 'Leathery lime-green skin cracks cleanly to reveal juicy peach-salmon pulp.', 'Keep cool 4–5 days.', 'Sweet-tart lychee-meets-lime tang sucked cleanly off the big round stone.', 'Vitamin C and natural phosphorus.', 'Bite or pinch open green shell and enjoy tangy salmon pulp.'],
  [108, 'Feijoa (Pineapple Guava)', 'exotic/feijoa-pineapple-guava', 'dull green oval feijoa whole, halved showing translucent jelly center', 'New Zealand & Nilgiri Estates', 'April – July', null, 'Matte sage-green oval gives gently when pressed like an avocado.', 'Refrigerate 4–5 days once soft.', 'Effervescent perfume of pineapple, wild strawberry, and spearmint jelly.', 'Rich in Vitamin C, iodine trace minerals, and fiber.', 'Halve crosswise and scoop translucent jelly interior with a spoon.'],
  [109, 'Loquat', 'exotic/loquat', 'small oval golden-orange loquats in small cluster', 'Himachal, UP & Nilgiris', 'March – May', null, 'Warm golden-apricot thin skin yields lightly.', 'Keep chilled in padded tray; eat within 3 days.', 'Juicy tart-sweet blend of peach, citrus, and plum.', 'High in beta-carotene, potassium, and Vitamin B6.', 'Peel thin skin gently from stem end and eat flesh around glossy brown seeds.'],
  [110, 'Kumquat', 'exotic/kumquat', 'small bright orange oval kumquats with edible skin', 'Specialty Citrus & North East Farms', 'November – March', null, 'Bright tangerine-orange glossy skin firm and aromatic.', 'Refrigerate up to 2 weeks.', 'Opposite of normal citrus: the SKIN is sweet and candy-floral while the center is sharply tangy!', 'High in fiber, Vitamin C, and limonene citrus oils.', 'Pop the whole washed fruit straight in—peel and all!'],
  [111, 'Santol (Wild Mangosteen)', 'exotic/santol-wild-mangosteen', 'tan velvety round santol fruit, opened showing white cotton segments', 'South East Asia & Rare Estates', 'July – October', null, 'Velvety golden-ochre skin softens with light bruised blush.', 'Store cool dry 4–5 days.', 'Cottony snow-white segments tasting sweet-tart like mangosteen and peach.', 'Antioxidant catechins and fiber.', 'Cut open thick rind and eat sweet cottony cloves around seeds.'],
  [112, 'Rose Apple (Water Apple)', 'rare-indian/.. -> exotic/rose-apple-water-apple'.replace(/.*-> /,''), 'glossy pale green-pink bell-shaped rose apple, one halved showing watery flesh', 'Kerala, Bengal & Assam Homesteads', 'April – July', null, 'Crisp translucent ivory-rose bells glossy and firm.', 'Keep refrigerated 3–4 days and eat cold.', 'Ultra-crisp watery crunch perfumed faintly with rosewater.', 'Hydrating summer fiber and Vitamin C.', 'Rinse and bite whole bell crisp-chilled.'],
  [113, 'Wax Apple (Java Apple)', 'exotic/wax-apple-java-apple', 'bright red bell-shaped wax apple with crisp translucent white interior', 'Thailand, Taiwan & South India', 'April – August', null, 'Glossy scarlet bell skin with crunchy white spongy core.', 'Refrigerate unwashed 4–5 days.', 'Refreshing watery apple-meets-pear crunch with zero sourness.', 'Low calorie (~25 kcal/100g), hydrating Vitamin C.', 'Eat whole chilled or slice into crisp rounds.'],
  [114, 'Sugar Apple (Sweetsop)', 'exotic/sugar-apple-sweetsop', 'knobby green scaly sugar apple, opened showing sweet white segments', 'Thailand / Specialty Green Cultivars', 'September – December', null, 'Segmented green scales spread apart and soften easily.', 'Ripen on counter; never refrigerate unripe.', 'Creamy sugar-custard cloves sweeter and cleaner than wild custard apple.', 'Magnesium, Vitamin B6, and Vitamin C.', 'Pull open ripe scales and enjoy chilled creamy segments.'],
  [115, 'Mamey Sapote', 'exotic/mamey-sapote', 'rough brown oval sapote, halved showing dense salmon-orange pulp', 'Specialty Tropical Estates', 'Seasonal Exotic Drops', null, 'Nick tiny spot near stem—bright salmon-red beneath means ready; softens like avocado.', 'Ripen on counter 3–5 days; chill once soft.', 'Rich, velvety sweet potato pie meets roasted almond, honey, and pumpkin spice.', 'Vitamin E, B6, and carotenoids.', 'Halve around large glossy seed and scoop salmon cream.'],
  [116, 'Canistel (Egg Fruit)', 'exotic/canistel-egg-fruit', 'yellow-orange pointed oval fruit, halved showing egg-yolk textured flesh', 'Kerala Rare Estates & Tropical Farms', 'November – March', null, 'Glossy marigold-yellow skin turns dead-soft like a ripe banana.', 'Ripen at room temp until uniformly soft—never eat hard!', 'Thick, custardy baked sweet-potato / egg-custard richness.', 'Very high beta-carotene and niacin.', 'Halve ripe soft fruit and scoop rich golden mousse.'],
  [117, 'Purple Star Apple', 'exotic/purple-star-apple', 'deep purple round star apple, halved showing star pattern translucent pulp', 'Kerala & South East Asia Estates', 'February – May', null, 'Glossy deep purple skin yields slightly with slight dulling of shine.', 'Chill and eat within 3–4 days.', 'Sweet grape-meets-lychee milky gel arranged in an 8-point star.', 'Calcium, phosphorus, and polyphenols.', 'Halve crosswise (avoid biting outer milky rind) and spoon out the starry translucent gel.'],
  [118, 'Breadfruit', 'exotic/breadfruit', 'large green pebbled breadfruit with natural segments', 'Coastal Karnataka, Kerala & Konkan', 'June – November', null, 'Large pebbled pale green-yellow orb—firm for savory cooking, slightly soft for sweet.', 'Keep cool 2–3 days.', 'Nutty, starchy artichoke-meets-fresh-baked-bread culinary staple.', 'Complex carbohydrates, fiber, and potassium.', 'Slice and pan-roast, fry crisp chips, or simmer in coconut curries.'],
  [119, 'Salak (Snake Fruit)', 'exotic/salak-snake-fruit', 'reddish-brown scaly snake-skin oval fruits, one peeled showing cream flesh', 'Indonesia / Thailand Exotic Drops', 'Year-round Seasonal Air-Freight', null, 'Crisp reddish-brown overlapping scales peel cleanly to ivory garlic-clove segments.', 'Refrigerate up to 7–10 days.', 'Snappy crisp apple crunch tasting like pineapple, banana, and tangy honey.', 'Iron, beta-carotene, and tannins.', 'Pinch tip of scaly skin and peel back cleanly to reveal crisp cream cloves.'],
  [120, 'Tamarillo (Tree Tomato)', 'exotic/tamarillo-tree-tomato', 'smooth egg-shaped red-purple tamarillo with pointed stem', 'Nilgiris, Kodaikanal & Imports', 'September – February', null, 'Glossy ruby-burgundy egg skin yields gently when pressed.', 'Refrigerate 5–7 days.', 'Tangy, savory-sweet blend of passion fruit, kiwi, and heirloom tomato.', 'Vitamin A, C, E, and anthocyanins.', 'Halve and spoon out juicy seed pulp with a sprinkle of honey, or blend tangy sauces.'],
  [121, 'Pepino Melon', 'exotic/pepino-melon', 'cream-yellow teardrop melon with purple stripes', 'Ooty / Nilgiris & South America', 'Summer & Autumn Drops', null, 'Pale cream skin deepens to golden-ivory with vivid purple streaks and light scent.', 'Store cool 4–5 days or fridge 1 week.', 'Crisp juicy honeydew-meets-cucumber and mild pear sweetness.', 'Vitamin C and beta-carotene.', 'Peel thin skin, halve to scoop tiny core, and chill slices.'],
  [122, "Buddha's Hand Citron", 'exotic/buddhas-hand-citron', 'bright yellow fingered citron fruit', 'Specialty Exotic Air-Freight', 'November – February', null, 'Intensely fragrant bright canary-yellow fingered citrus—contains ZERO juice/pulp!', 'Keeps 1–2 weeks at cool room temperature.', 'Pure aromatic sweet lemon zest and pith—zero bitterness or sour juice.', 'Rich in aromatic citrus terpenes and Vitamin C peel oils.', 'Zest finely over desserts, steep in warm tea, or candy the fragrant fingers.'],
  [123, 'Finger Lime', 'exotic/finger-lime', 'small slender dark green-purple finger limes, one cut showing pearl citrus vesicles', 'Australian Specialty Imports', 'Winter – Spring Drops', 'Citrus Caviar Delicacy', 'Firm cylindrical pods snap cleanly to spill sparkling lime-green citrus pearls.', 'Refrigerate sealed up to 10–14 days.', 'Effervescent popping pearls bursting with bright key-lime & pomelo zing.', 'Vitamin C, folate, and potassium.', 'Halve across and squeeze sparkling "citrus caviar" pearls over dishes or drinks.'],
  [124, 'Miyazaki Mango (Luxury Anchor)', 'exotic/miyazaki-mango', 'perfectly ripe deep ruby-red Japanese mango with glossy skin and stem, luxury presentation', 'Miyazaki Japan / Select Indian Connoisseur', 'May – July (Ultra-Limited Pre-Order)', 'Taiyo no Tamago Luxury Anchor', 'Uniform glowing ruby-crimson skin with radiant stem perfume.', 'Keep cool; eat at cool room temperature within 2–3 days.', 'Extraordinary sugar concentration (15+ Brix) with silky coconut-vanilla mango melt.', 'Concentrated carotenoids and Vitamin C.', 'Slice delicately with a sharp blade and savor chilled halves unadorned.'],
  [125, 'Shine Muscat Grapes', 'exotic/shine-muscat-grapes', 'large translucent emerald-green grapes in neat cluster', 'Japan, Korea & China Air-Freight', 'August – December', 'Cultivar Luxury Table Grape', 'Huge emerald-jade orbs glossy and taut with zero seeds and crisp edible skin.', 'Keep unwashed in chilled breathable box up to 7–10 days.', 'Snappy pop revealing intense floral muscat-mango jelly sweetness (~18–20 Brix).', 'Resveratrol, Vitamin K, and potassium.', 'Rinse cold and bite straight off the stem—no peeling needed.'],
  [126, 'Japanese White Peach', 'exotic/japanese-white-peach', 'pale pink-blushed flawless round peach with soft fuzz', 'Okayama / Air-Freighted Luxury Drops', 'July – August', 'Luxury White Peach Cultivar', 'Porcelain-ivory fuzzy orb yields ever so gently near stem.', 'Handle with care; chill only 1 hour before eating.', 'Meltingly delicate, drip-juicy floral nectar with ultra-low acidity.', 'Potassium, Vitamin C, and delicate polyphenols.', 'Slip thin skin gently and savor chilled wedges.'],
  [127, 'Cherimoya (India-Grown)', 'exotic/cherimoya', 'green scaly heart-shaped cherimoya, split showing creamy white custard pulp', 'Kodaikanal & Nilgiri Hills', 'October – January', 'Hanuman Phal / Hill Annona', 'Green leaf-like dimpled skin dulls slightly and yields softly to thumb press.', 'Ripen on counter; NEVER refrigerate unripe; eat within 2 days once soft.', 'Mark Twain called it "deliciousness itself"—banana, pineapple, and vanilla ice cream.', 'Vitamin B6, potassium, and fiber.', 'Halve soft fruit and spoon silky custard around large dark seeds.'],
];

// ── D. MELONS, PINEAPPLE, MULBERRY & SEASONAL (13) ──
const SEASONAL_DATA = [
  [128, 'Muskmelon (Kharbooja)', 'seasonal/muskmelon', 'whole netted tan-green muskmelon, one wedge showing orange aromatic flesh', 'Karnataka & Andhra Riverbeds', 'February – June', null, 'Creamy tan netting smells sweet and musky at blossom end; slight give.', 'Store whole counter 2 days; once cut, chill cubes cleanly up to 2–3 days.', 'Juicy, intensely fragrant orange flesh with classic Indian summer cooling sweetness.', 'Rich in beta-carotene, potassium, and hydration.', 'Halve, scoop web of seeds, and cube chilled.'],
  [129, 'Honeydew Melon', 'seasonal/honeydew-melon', 'smooth pale green-cream round melon, one wedge showing pale green flesh', 'Karnataka & Specialty Farms', 'February – July', null, 'Waxy ivory-cream skin sounds hollow and feels slightly velvety near stem.', 'Keep whole counter till aromatic; chill cut wedges 3–4 days.', 'Clean, crisp pale-emerald sweetness—lighter and less musky than cantaloupe.', 'Vitamin C, potassium, and Vitamin B6.', 'Deseeed and slice crisp chilled wedges.'],
  [130, 'Galia Melon', 'seasonal/galia-melon', 'round netted yellow-green melon, halved showing light green flesh and seed cavity', 'Karnataka Specialty Melons', 'March – June', null, 'Golden netted rind shifts from green to warm straw with spicy-sweet perfume.', 'Keep cool; refrigerate cut halves up to 3 days.', 'Combines cantaloupe perfume with crisp, honey-sweet green honeydew flesh.', 'Vitamin C, carotenoids, and electrolytes.', 'Halve, remove seeds, and spoon or cube cold.'],
  [131, 'Canary Melon', 'seasonal/canary-melon', 'bright yellow smooth oval melon, one wedge showing white flesh', 'Karnataka & Maharashtra Farms', 'March – June', null, 'Vivid smooth canary-yellow rind feels slightly waxy and yields gently at tip.', 'Keep whole 5–7 days cool; chill cut pieces 3 days.', 'Crisp ivory-white flesh tasting tangy-sweet like a cross between pear and honeydew.', 'Potassium, Vitamin C, and fiber.', 'Slice neat chilled moons skin-on for hand eating.'],
  [132, 'Rockmelon', 'seasonal/rockmelon', 'rough netted cantaloupe, halved showing deep salmon-orange flesh', 'South Indian Farms & Imported', 'February – July', null, 'Raised beige lace netting over olive-gold rind with sweet floral scent.', 'Ripen counter 1–2 days; refrigerate cut cubes sealed.', 'Dense deep salmon-orange flesh with rich honeyed cantaloupe sweetness.', 'High Vitamin A and Vitamin C.', 'Cube chilled or wrap crisp wedges.'],
  [133, 'Seedless Black Watermelon', 'seasonal/seedless-black-watermelon', 'dark green striped whole watermelon, wedge showing crisp deep red seedless flesh', 'Karnataka & Tamil Nadu Farms', 'Year-round Peak Feb – June', null, 'Dark emerald shell with crisp creamy-yellow field spot and deep hollow thump.', 'Store uncut cool 1 week; refrigerate sealed cubes 2–3 days.', 'Ultra-crisp, ruby-crimson sweetness completely free of hard black seeds.', 'Rich in lycopene, L-citrulline, and 92% hydration.', 'Cube chilled or slice refreshing triangles.'],
  [134, 'Kiran Watermelon', 'seasonal/kiran-watermelon', 'pale green striped round watermelon, one triangular slice showing red flesh', 'Karnataka & Andhra Belts', 'Year-round Peak Summer', null, 'Taut emerald-striped orb heavy for size with pale creamy underside spot.', 'Store cool dry 5–7 days; chill cut fruit cleanly.', 'Extra-sweet, crisp grainy ruby flesh famous across Bengaluru summer tables.', 'Lycopene, electrolytes, and Vitamin C.', 'Chill thoroughly before slicing crisp triangles.'],
  [135, 'Yellow Watermelon', 'seasonal/yellow-watermelon', 'green striped melon, wedge showing bright yellow flesh', 'Specialty Karnataka Farms', 'March – June', null, 'Classic green-striped shell hiding surprising glowing golden-yellow core.', 'Chill cut wedges in sealed container 2–3 days.', 'Honeyed, lighter apricot-toned watermelon sweetness crisp and juicy.', 'Rich in beta-carotene instead of lycopene.', 'Serve chilled yellow wedges alongside red for contrast.'],
  [136, 'Shahtoot Mulberry', 'seasonal/shahtoot-mulberry', 'elongated white and deep red mulberries in small clusters', 'Maharashtra, Karnataka & North India', 'March – May', null, 'Long plump fingers soft and deeply sweet (white stays sweet-honey; red is tangy-sweet).', 'Highly perishable; keep refrigerated single layer and eat within 2 days.', 'Honeyed green-white mulberry nectar or wine-sweet crimson jaminess.', 'Resveratrol, iron, and Vitamin C.', 'Rinse gently in cold water and eat whole stalks-on.'],
  [137, 'Mahabaleshwar Strawberry', 'seasonal/mahabaleshwar-strawberry', 'small deep red Indian strawberries with green calyx', 'Panchgani & Mahabaleshwar, Satara', 'December – March', 'GI-Tagged Mahabaleshwar Strawberry', 'Small-to-medium glossy crimson cones with aromatic berry perfume.', 'Store unwashed cold on paper towel; wash right before eating within 2–3 days.', 'Concentrated tart-sweet Indian heritage strawberry flavor far punchier than huge bland berries.', 'Vitamin C, anthocyanins, and manganese.', 'Eat fresh whole, halved with cream, or sliced on morning oats.'],
  [138, 'Pineapple (Queen)', 'seasonal/pineapple-queen', 'small spiky golden-green Queen pineapple, one sliced showing bright yellow eyes', 'Tripura, Meghalaya & Kerala', 'Peak Summer & Monsoon', 'GI-Tagged Tripura Queen Pineapple', 'Deep golden-amber shell with bright tropical fragrance at base.', 'Keep upright on counter 1–2 days; chill cut spears 2–3 days.', 'Deep gold, ultra-sweet honey aroma, smaller crisp edible core.', 'Rich in bromelain enzyme, Vitamin C, and manganese.', 'Peel deeply enough to clear eyes and cut sweet crisp golden spears.'],
  [139, 'Pineapple (Kew)', 'seasonal/pineapple-kew', 'large cylindrical green-gold Kew pineapple with crown', 'Vazhakulam (Kerala) & Karnataka', 'Year-round', 'GI-Tagged Vazhakulam Mauritus / Kew Tradition', 'Large heavy fruit turning golden-yellow up from the base with fragrant smell.', 'Store cool dry 2–3 days; refrigerate peeled spears 3 days.', 'Ultra-juicy, bright sweet-tangy golden flesh great for juicing and eating fresh.', 'Bromelain digestive enzyme and Vitamin C.', 'Core and slice generous fresh spears or cold-press juice.'],
  [140, 'Papaya (Solo)', 'seasonal/papaya-solo', 'small pear-shaped yellow-green Solo papaya, halved showing salmon-orange flesh', 'Karnataka & Andhra Specialty Farms', 'Year-round', null, 'Single-serving pear orb turns 70% sunny golden-yellow with gentle thumb give.', 'Ripen on counter 1–2 days; keep ripe whole papaya chilled 3–4 days.', 'Silky, rich, subtly floral salmon-orange pulp with concentrated sweetness.', 'Papain enzymes, Vitamin A, and folate.', 'Halve lengthwise, scoop glossy black seeds cleanly, and eat straight from the half with a spoon!'],
];

// Clean slug #112 fix
EXOTIC_DATA[45][2] = 'exotic/rose-apple-water-apple';

const indianList = INDIAN_DATA.map(makeWholeEntry);
const rareList = RARE_INDIAN_DATA.map(makeWholeEntry);
const exoticList = EXOTIC_DATA.map(makeWholeEntry);
const seasonalList = SEASONAL_DATA.map(makeWholeEntry);

// ── E. MINIMAL CUT FRUIT SIDE CATALOG (9 SKUs) ──
const CUT_SPECS = [
  {
    id: 'MC-1',
    name: 'Minimal Cut Papaya',
    slug: 'minimal-cut-papaya',
    composition: ['Ripe Red Lady papaya'],
    portionSizes: ['200g', '300g'],
    cutStyle: 'Cubes',
    linkedWhole: '/fruits/indian/red-lady-papaya',
    hygieneNote: 'Washed, peeled, and cubed in a clean prep area, chilled packing; no added sugar, salt, chaat masala, or dressing.',
    cues: [
      'sealed transparent tub of bright orange-red ripe papaya cubes, top-down view',
      'close-up macro shot of juicy orange-red papaya cubes with clean bamboo fork and natural juice droplets',
      'two clean sealed transparent tubs side by side showing 200g and 300g portion sizes with blank cream labels',
      'chilled insulated delivery pouch with cold gel pack, sealed papaya tub with blank cream label and leaf green #164A36 accent band'
    ]
  },
  {
    id: 'MC-2',
    name: 'Minimal Cut Pineapple',
    slug: 'minimal-cut-pineapple',
    composition: ['Ripe Queen/Kew pineapple'],
    portionSizes: ['200g', '300g'],
    cutStyle: 'Chunks (core removed)',
    linkedWhole: '/fruits/seasonal/pineapple-queen',
    hygieneNote: 'Exterior washed before peeling, cored and cut into clean golden chunks; chilled; no added sugar, salt, or dressing.',
    cues: [
      'sealed transparent tub of bright golden-yellow cored pineapple chunks, top-down angle',
      'close-up macro view of crisp fibrous golden pineapple chunks glistening lightly with natural juice',
      'two clean sealed transparent tubs side by side showing 200g and 300g pineapple portions with blank cream labels',
      'chilled insulated delivery pouch with gel pack and sealed pineapple tub with blank cream label and leaf green #164A36 accent'
    ]
  },
  {
    id: 'MC-3',
    name: 'Minimal Cut Watermelon',
    slug: 'minimal-cut-watermelon',
    composition: ['Seedless red watermelon'],
    portionSizes: ['250g', '400g'],
    cutStyle: 'Cubes (rind removed)',
    linkedWhole: '/fruits/seasonal/seedless-black-watermelon',
    hygieneNote: 'Rind removed cleanly, cubed crisp from seedless red melons; chilled; zero chaat masala or preservatives.',
    cues: [
      'sealed transparent tub of deep crimson-red seedless watermelon cubes',
      'close-up macro shot of crisp wet seedless watermelon cubes with zero black seeds',
      'two clean sealed transparent tubs side by side showing 250g and 400g watermelon portions with blank cream labels',
      'chilled insulated delivery pouch with gel pack and sealed watermelon tub with blank cream label and leaf green #164A36 accent'
    ]
  },
  {
    id: 'MC-4',
    name: 'Minimal Cut Muskmelon',
    slug: 'minimal-cut-muskmelon',
    composition: ['Ripe netted muskmelon'],
    portionSizes: ['200g', '300g'],
    cutStyle: 'Cubes (seeds & rind removed)',
    linkedWhole: '/fruits/seasonal/muskmelon',
    hygieneNote: 'Rind and seeds removed, cubed fresh in clean prep area; chilled; plain cut fruit with zero add-ons.',
    cues: [
      'sealed transparent tub of fragrant pale-orange muskmelon cubes',
      'close-up macro view of soft juicy orange muskmelon cubes',
      'two clean sealed transparent tubs side by side showing 200g and 300g muskmelon portions with blank cream labels',
      'chilled insulated pouch with gel pack and sealed muskmelon tub with blank cream label and leaf green #164A36 accent'
    ]
  },
  {
    id: 'MC-5',
    name: 'Minimal Cut Pomegranate',
    slug: 'minimal-cut-pomegranate',
    composition: ['Bhagwa pomegranate arils'],
    portionSizes: ['150g', '250g'],
    cutStyle: 'Freshly deseeded ruby arils',
    linkedWhole: '/fruits/indian/bhagwa-pomegranate',
    hygieneNote: 'Hand-deseeded Bhagwa pomegranate arils only with zero pith; chilled; no added salt or chaat masala.',
    cues: [
      'sealed transparent tub packed with glossy ruby-red Bhagwa pomegranate arils',
      'close-up macro shot of jewel-like ruby pomegranate arils with crisp light highlights',
      'two clean sealed transparent tubs side by side showing 150g and 250g aril portions with blank cream labels',
      'chilled insulated pouch with gel pack and sealed pomegranate tub with blank cream label and leaf green #164A36 accent'
    ]
  },
  {
    id: 'MC-6',
    name: 'Minimal Cut Guava',
    slug: 'minimal-cut-guava',
    composition: ['Ripe Allahabad Safeda / Thai Pink guava'],
    portionSizes: ['200g', '300g'],
    cutStyle: 'Wedges (seeds optionally removed)',
    linkedWhole: '/fruits/indian/allahabad-safeda-guava',
    hygieneNote: 'Washed, sliced into crisp clean wedges; chilled; strictly no added salt, chili powder, or chaat masala.',
    cues: [
      'sealed transparent tub of crisp pale green-white and blush-pink guava wedges',
      'close-up macro view of fresh crisp guava wedges showing delicate texture',
      'two clean sealed transparent tubs side by side showing 200g and 300g guava wedge portions with blank cream labels',
      'chilled insulated pouch with gel pack and sealed guava tub with blank cream label and leaf green #164A36 accent'
    ]
  },
  {
    id: 'MC-7',
    name: 'Minimal Cut Seasonal Mix',
    slug: 'minimal-cut-seasonal-mix',
    composition: ['Papaya + pineapple + watermelon or muskmelon (2–3 fruits, seasonal)'],
    portionSizes: ['250g', '400g'],
    cutStyle: 'Mixed clean cubes',
    linkedWhole: '/fruits/indian/red-lady-papaya',
    hygieneNote: 'Same-morning seasonal mix of 2–3 plain cut fruits; chilled; zero dressings, zero sprouts, zero sugar or salt.',
    cues: [
      'sealed transparent tub filled with neat colourful papaya, golden pineapple, and red watermelon cubes',
      'close-up macro view of mixed papaya, pineapple, and melon cubes with delicate natural juice droplets',
      'two clean sealed transparent tubs side by side showing 250g and 400g seasonal mix portions with blank cream labels',
      'chilled insulated delivery pouch with gel pack and sealed seasonal mix tub with blank cream label and leaf green #164A36 accent'
    ]
  },
  {
    id: 'MC-8',
    name: 'Minimal Cut Dragon Fruit',
    slug: 'minimal-cut-dragon-fruit',
    composition: ['Red or white dragon fruit'],
    portionSizes: ['150g', '250g'],
    cutStyle: 'Cubes (skin removed)',
    linkedWhole: '/fruits/exotic/white-dragon-fruit',
    hygieneNote: 'Leathery skin peeled cleanly, cubed fresh; chilled; zero dressings or sweeteners.',
    cues: [
      'sealed transparent tub of crisp white dragon fruit cubes dotted with black seeds',
      'close-up macro view of translucent white pitahaya cubes with fine black seeds',
      'two clean sealed transparent tubs side by side showing 150g and 250g portions with blank cream labels',
      'chilled insulated pouch with gel pack and sealed dragon fruit tub with blank cream label and leaf green #164A36 accent'
    ]
  },
  {
    id: 'MC-9',
    name: 'Minimal Cut Duo Tub',
    slug: 'minimal-cut-duo-tub',
    composition: ['Two 200g tubs: choose 2 from papaya, pineapple, watermelon, muskmelon'],
    portionSizes: ['2 × 200g'],
    cutStyle: 'Paired single-fruit tubs',
    linkedWhole: '/fruits/seasonal/muskmelon',
    hygieneNote: 'Two sealed 200g tubs packed fresh same morning so flavors never mix before eating; chilled; no dressing.',
    cues: [
      'two sealed transparent 200g tubs side by side showing contrasting bright red watermelon cubes and golden pineapple chunks',
      'overhead angle of two open minimal cut fruit tubs filled with fresh single-fruit cubes',
      'paired 2x200g transparent tub bundle set neatly on warm cream #FFF7E7 stone with blank cream labels',
      'insulated chilled delivery pouch holding two 200g tubs with gel pack, blank cream label and leaf green #164A36 accent'
    ]
  }
];

const CUT_FAQS = [
  {
    q: 'Is FruitFlex minimal cut fruit safe to eat?',
    a: 'FruitFlex minimal cut fruit is washed, peeled, cut in a clean preparation area, packed in a sealed chilled tub, and delivered fresh. We do not add sugar, salt, chaat masala, or dressing. Consume the same day and refrigerate if not eaten immediately.'
  },
  {
    q: 'How long does minimal cut fruit last?',
    a: 'Minimal cut fruit is intended for same-day consumption. If you cannot eat it immediately, keep the sealed tub refrigerated and consume within a few hours. It is not meant for multi-day storage.'
  },
  {
    q: 'When is minimal cut fruit delivered in Bengaluru?',
    a: 'Minimal cut fruit is available on 24-hour fresh harvest pre-order across Bengaluru, with same-morning delivery slots in Yelahanka and Bangalore North when ordered before the daily cut-off.'
  },
  {
    q: 'What portion sizes are available for minimal cut fruit?',
    a: 'Portions vary by fruit: 150g or 250g for pomegranate and dragon fruit, 200g or 300g for papaya, pineapple, muskmelon, and guava, 250g or 400g for watermelon and seasonal mix, and a 2x200g duo tub.'
  },
  {
    q: 'Do you add sugar, salt, or chaat masala to cut fruit?',
    a: 'No. FruitFlex minimal cut fruit is plain chilled cut fruit. We do not add sugar, salt, chaat masala, dressing, or preservatives.'
  }
];

const cutFruitList = CUT_SPECS.map(spec => {
  const wave = WAVE1_CUT_SLUGS.has(spec.slug) ? 1 : 2;
  const filenames = ['01-hero.webp', '02-macro.webp', '03-portion.webp', '04-pack.webp'];
  return {
    id: spec.id,
    type: 'cut-fruit',
    name: spec.name,
    slug: spec.slug,
    urlPath: `/cut-fruit/${spec.slug}`,
    category: 'minimal-cut-fruit',
    categoryLabel: 'Minimal Cut Fruit',
    wave,
    composition: [...spec.composition],
    portionSizes: [...spec.portionSizes],
    cutStyle: spec.cutStyle,
    shelfLife: 'Same day; refrigerate if not eaten immediately',
    hygieneNote: spec.hygieneNote,
    linkedWhole: spec.linkedWhole,
    delivery: {
      scope: 'Bengaluru',
      preorder: '24-hour fresh harvest pre-order Bengaluru-wide',
      sameMorning: 'Yelahanka / Bangalore North morning slots when ordered before cut-off'
    },
    price: 'PRICE_PENDING_APPROVAL',
    availability: 'https://schema.org/PreOrder',
    imagePrompts: spec.cues.map(cue => `${cue}, ${BASE_CUT_SUFFIX}`),
    negativePrompt: NEGATIVE_CUT,
    images: filenames.map(f => `/images/cut-fruit/${spec.slug}/${f}`),
    image: `/images/cut-fruit/${spec.slug}/01-hero.webp`,
    alt: `${spec.name} minimal cut fruit tub — FruitFlex, Yelahanka, Bengaluru`,
    faqs: CUT_FAQS.map(f => ({ ...f }))
  };
});

fs.writeFileSync(path.join(OUT_DIR, 'indian-heritage.json'), JSON.stringify(indianList, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'rare-indian.json'), JSON.stringify(rareList, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'exotic.json'), JSON.stringify(exoticList, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'seasonal.json'), JSON.stringify(seasonalList, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'cut-fruit.json'), JSON.stringify(cutFruitList, null, 2));

const allWhole = [...indianList, ...rareList, ...exoticList, ...seasonalList];
const wave1Whole = allWhole.filter(x => x.wave === 1);
const wave1Cut = cutFruitList.filter(x => x.wave === 1);

fs.writeFileSync(
  path.join(OUT_DIR, 'catalog-summary.json'),
  JSON.stringify(
    {
      totalWhole: allWhole.length,
      totalCut: cutFruitList.length,
      grandTotal: allWhole.length + cutFruitList.length,
      countsByCategory: {
        indian: indianList.length,
        'rare-indian': rareList.length,
        exotic: exoticList.length,
        seasonal: seasonalList.length,
        'minimal-cut-fruit': cutFruitList.length
      },
      wave1Count: {
        whole: wave1Whole.length,
        cut: wave1Cut.length,
        total: wave1Whole.length + wave1Cut.length
      },
      wave1WholeSlugs: wave1Whole.map(x => x.fullSlug),
      wave1CutSlugs: wave1Cut.map(x => x.slug)
    },
    null,
    2
  )
);

console.log(
  `Generated catalog JSONs: ${indianList.length} Indian + ${rareList.length} Rare Indian + ${exoticList.length} Exotic + ${seasonalList.length} Seasonal = ${allWhole.length} Whole Fruits + ${cutFruitList.length} Minimal Cut = ${allWhole.length + cutFruitList.length} Total. Wave 1: ${wave1Whole.length} whole + ${wave1Cut.length} cut = ${wave1Whole.length + wave1Cut.length}.`
);

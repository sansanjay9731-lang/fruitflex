import os
import shutil
from PIL import Image, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ART = '/Users/apple/.gemini/antigravity/brain/a21d7a83-be2b-45a0-a728-6ac4118e4882'

# 1. Wipe previously written mixed/placeholder outputs in images/fruits and images/cut-fruit
for d in ['images/fruits', 'images/cut-fruit']:
    p = os.path.join(ROOT, d)
    if os.path.exists(p):
        shutil.rmtree(p)
    os.makedirs(p, exist_ok=True)

# 2. Save ONLY visually verified bespoke #FFF7E7 studio renders in strict per-SKU folders
VERIFIED_WHOLE_MULTI = {
    'indian/alphonso-mango/01-hero.webp': f'{ART}/wave1_indian_alphonso_mango_1798215194714.jpg',
    'indian/kesar-mango/01-hero.webp': f'{ART}/wave1_indian_kesar_mango_1798215204016.jpg',
    'indian/dasheri-mango/01-hero.webp': f'{ART}/wave1_indian_dasheri_mango_1798215202550.jpg',
    'indian/banganapalli-mango/01-hero.webp': f'{ART}/wave1_indian_banganapalli_mango_1798215211225.jpg',
    'indian/bhagwa-pomegranate/01-hero.webp': f'{ART}/wave1_indian_bhagwa_pomegranate_1798215198116.jpg',
    'indian/nashik-red-globe-grapes/01-hero.webp': f'{ART}/wave1_indian_nashik_red_globe_grapes_1798215206400.jpg',
    'indian/nagpur-orange/01-hero.webp': f'{ART}/wave1_indian_nagpur_orange_1798215222032.jpg',
    'indian/balanagar-custard-apple/01-hero.webp': f'{ART}/wave1_indian_balanagar_custard_apple_1798215200283.jpg',
    'indian/indian-pomelo/01-hero.webp': f'{ART}/wave1_indian_indian_pomelo_1798215196744.jpg',
    'rare-indian/ramphal/01-hero.webp': f'{ART}/ramphal_01_hero_1798547771414.jpg',
    'rare-indian/ramphal/02-cut.webp': f'{ART}/ramphal_02_cut_1798547788771.jpg',
    'rare-indian/ramphal/03-origin.webp': f'{ART}/ramphal_03_origin_1798547801963.jpg',
    'exotic/red-dragon-fruit/01-hero.webp': f'{ART}/reddragon_01_hero_1798548560336.jpg',
    'exotic/red-dragon-fruit/02-cut.webp': f'{ART}/reddragon_02_cut_1798548569540.jpg',
    'exotic/hass-avocado/01-hero.webp': f'{ART}/hassavocado_01_hero_1798548631118.jpg',
    'exotic/hass-avocado/02-cut.webp': f'{ART}/hassavocado_02_cut_1798548640356.jpg',
}

VERIFIED_CUT_FILES = {
    'minimal-cut-papaya/01-hero.webp': f'{ART}/mc1_papaya_01_hero_1798549390913.jpg',
    'minimal-cut-papaya/02-macro.webp': f'{ART}/mc1_papaya_02_macro_1798549400042.jpg',
    'minimal-cut-pineapple/01-hero.webp': f'{ART}/mc2_pineapple_01_hero_1798215255213.jpg',
    'minimal-cut-pineapple/02-macro.webp': f'{ART}/mc2_pineapple_02_macro_1798215276914.jpg',
    'minimal-cut-pineapple/03-portion.webp': f'{ART}/mc2_pineapple_03_portion_1798215219432.jpg',
    'minimal-cut-pineapple/04-pack.webp': f'{ART}/mc2_pineapple_04_pack_1798215230349.jpg',
    'minimal-cut-watermelon/01-hero.webp': f'{ART}/mc3_watermelon_01_hero_1798549454564.jpg',
    'minimal-cut-watermelon/02-macro.webp': f'{ART}/mc3_watermelon_02_macro_1798549470360.jpg',
    'minimal-cut-muskmelon/01-hero.webp': f'{ART}/mc4_muskmelon_01_hero_1798549542645.jpg',
}

for rel_path, src in VERIFIED_WHOLE_MULTI.items():
    im = Image.open(src).convert('RGB')
    hero = ImageOps.fit(im, (1024, 1024), method=Image.Resampling.LANCZOS)
    out = os.path.join(ROOT, 'images', 'fruits', rel_path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    hero.save(out, 'WEBP', quality=88, method=6)

for rel_path, src in VERIFIED_CUT_FILES.items():
    im = Image.open(src).convert('RGB')
    shot = ImageOps.fit(im, (800, 1000), method=Image.Resampling.LANCZOS)
    out = os.path.join(ROOT, 'images', 'cut-fruit', rel_path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    shot.save(out, 'WEBP', quality=88, method=6)

print(f'Clean isolated folders populated: {len(VERIFIED_WHOLE_MULTI)} whole fruit WebPs + {len(VERIFIED_CUT_FILES)} cut-fruit WebPs.')

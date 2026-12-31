import os
from PIL import Image, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
ART = '/Users/apple/.gemini/antigravity/brain/a21d7a83-be2b-45a0-a728-6ac4118e4882'

WHOLE_GENERATED = {
    'indian/alphonso-mango': f'{ART}/wave1_indian_alphonso_mango_1798215194714.jpg',
    'indian/kesar-mango': f'{ART}/wave1_indian_kesar_mango_1798215204016.jpg',
    'indian/dasheri-mango': f'{ART}/wave1_indian_dasheri_mango_1798215202550.jpg',
    'indian/banganapalli-mango': f'{ART}/wave1_indian_banganapalli_mango_1798215211225.jpg',
    'indian/bhagwa-pomegranate': f'{ART}/wave1_indian_bhagwa_pomegranate_1798215198116.jpg',
    'indian/nashik-red-globe-grapes': f'{ART}/wave1_indian_nashik_red_globe_grapes_1798215206400.jpg',
    'indian/nagpur-orange': f'{ART}/wave1_indian_nagpur_orange_1798215222032.jpg',
    'indian/balanagar-custard-apple': f'{ART}/wave1_indian_balanagar_custard_apple_1798215200283.jpg',
    'indian/indian-pomelo': f'{ART}/wave1_indian_indian_pomelo_1798215196744.jpg',
}

# Exact fruit matches from existing high-res photography already verified in workspace
WHOLE_EXISTING_EXACT = {
    'indian/allahabad-safeda-guava': f'{ROOT}/images/items/std-guava.jpg',
    'indian/red-lady-papaya': f'{ROOT}/images/items/std-papaya.jpg',
    'indian/nendran-banana': f'{ROOT}/images/items/std-banana.jpg',
    'exotic/white-dragon-fruit': f'{ROOT}/images/items/exo-dragon.jpg',
    'exotic/green-kiwi': f'{ROOT}/images/items/exo-kiwi.jpg',
}

CUT_GENERATED_MC2 = {
    'minimal-cut-pineapple/01-hero.webp': f'{ART}/mc2_pineapple_01_hero_1798215255213.jpg',
    'minimal-cut-pineapple/02-macro.webp': f'{ART}/mc2_pineapple_02_macro_1798215276914.jpg',
    'minimal-cut-pineapple/03-portion.webp': f'{ART}/mc2_pineapple_03_portion_1798215219432.jpg',
    'minimal-cut-pineapple/04-pack.webp': f'{ART}/mc2_pineapple_04_pack_1798215230349.jpg',
}

CUT_EXISTING_EXACT = {
    'minimal-cut-papaya/01-hero.webp': f'{ROOT}/images/items/std-papaya.jpg',
    'minimal-cut-watermelon/01-hero.webp': f'{ROOT}/images/items/std-watermelon.jpg',
    'minimal-cut-muskmelon/01-hero.webp': f'{ROOT}/images/items/std-melon.jpg',
    'minimal-cut-seasonal-mix/01-hero.webp': f'{ROOT}/images/categories/cat-standard.jpg',
    'minimal-cut-duo-tub/01-hero.webp': f'{ROOT}/images/box-tropical-1.jpg',
}


def save_whole(slug_path, src):
    im = Image.open(src).convert('RGB')
    master = ImageOps.fit(im, (1024, 1024), method=Image.Resampling.LANCZOS)
    card = ImageOps.fit(im, (800, 1000), method=Image.Resampling.LANCZOS)

    out_master = os.path.join(ROOT, 'images', 'fruits', f'{slug_path}.webp')
    out_card = os.path.join(ROOT, 'images', 'fruits', f'{slug_path}-card.webp')
    os.makedirs(os.path.dirname(out_master), exist_ok=True)
    master.save(out_master, 'WEBP', quality=88, method=6)
    card.save(out_card, 'WEBP', quality=86, method=6)


def save_cut(rel_path, src):
    im = Image.open(src).convert('RGB')
    card = ImageOps.fit(im, (800, 1000), method=Image.Resampling.LANCZOS)
    out = os.path.join(ROOT, 'images', 'cut-fruit', rel_path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    card.save(out, 'WEBP', quality=88, method=6)


for k, src in {**WHOLE_GENERATED, **WHOLE_EXISTING_EXACT}.items():
    if os.path.exists(src):
        save_whole(k, src)
    else:
        print(f'MISSING whole src: {src}')

for k, src in {**CUT_GENERATED_MC2, **CUT_EXISTING_EXACT}.items():
    if os.path.exists(src):
        save_cut(k, src)
    else:
        print(f'MISSING cut src: {src}')

print(
    f'Processed {len(WHOLE_GENERATED)} new studio + {len(WHOLE_EXISTING_EXACT)} existing whole fruits, '
    f'and {len(CUT_GENERATED_MC2)} new MC-2 + {len(CUT_EXISTING_EXACT)} existing cut-fruit WebPs.'
)

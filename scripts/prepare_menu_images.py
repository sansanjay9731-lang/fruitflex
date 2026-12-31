import os
import glob
import hashlib
from PIL import Image, ImageDraw, ImageFilter, ImageOps

ROOT = r"e:\AG projects\fruitflex"
ARTIFACTS = r"C:\Users\Sanjay Yellar\.gemini\antigravity\brain\f976e0a5-d9f7-4f34-9312-d4b0cd45a68c"
MENU_IMG_ROOT = os.path.join(ROOT, "images", "menu")
W, H = 800, 1000
CREAM = (255, 247, 231)
LEAF = (22, 74, 54)
PAPAYA = (247, 139, 86)

def save_4x5_png(img: Image.Image, slug: str):
    out_dir = os.path.join(MENU_IMG_ROOT, slug)
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "01-hero.png")
    img = ImageOps.fit(img.convert("RGB"), (W, H), method=Image.Resampling.LANCZOS)
    img.save(out_path, "PNG", optimize=True)
    return out_path

# 1. Convert the 12 generated studio photos from artifacts
GEN_MAP = {
    "classic-fresh": "classic_fresh_01_hero_*.jpg",
    "garden-fresh-combo": "garden_fresh_combo_01_hero_*.jpg",
    "garden-fresh-salad": "garden_fresh_salad_01_hero_*.jpg",
    "chickpea-crunch": "chickpea_crunch_01_hero_*.jpg",
    "sprout-power": "sprout_power_01_hero_*.jpg",
    "mediterranean-fresh": "mediterranean_fresh_01_hero_*.jpg",
    "protein-chicken": "protein_chicken_01_hero_*.jpg",
    "protein-paneer": "protein_paneer_01_hero_*.jpg",
    "addon-washington-apple": "addon_washington_apple_hero_*.jpg",
    "addon-mango": "addon_mango_hero_*.jpg",
    "addon-dates": "addon_dates_01_hero_*.jpg",
    "dressing-olive-oil-lemon": "dressing_olive_oil_lemon_01_hero_*.jpg",
}

for slug, pattern in GEN_MAP.items():
    matches = glob.glob(os.path.join(ARTIFACTS, pattern))
    if matches:
        with Image.open(matches[0]) as im:
            save_4x5_png(im, slug)
            print(f"Converted generated photo -> {slug}")

# 2. Composite real non-mangosteen fruit photos onto #FFF7E7 studio canvas
def make_studio_medley(slug: str, rel_paths: list[str]):
    canvas = Image.new("RGB", (W, H), CREAM)
    if len(rel_paths) == 1:
        with Image.open(os.path.join(ROOT, rel_paths[0])) as im:
            tile = ImageOps.fit(im.convert("RGB"), (640, 760), Image.Resampling.LANCZOS)
            mask = Image.new("L", (640, 760), 0)
            ImageDraw.Draw(mask).rounded_rectangle((0, 0, 639, 759), radius=48, fill=255)
            canvas.paste(tile, (80, 120), mask)
    else:
        # 3-circle editorial composition on cream
        coords = [(230, 320, 175), (560, 360, 165), (390, 660, 185)]
        for rel, (cx, cy, r) in zip(rel_paths, coords):
            with Image.open(os.path.join(ROOT, rel)) as im:
                d = r * 2
                tile = ImageOps.fit(im.convert("RGB"), (d, d), Image.Resampling.LANCZOS)
                mask = Image.new("L", (d, d), 0)
                ImageDraw.Draw(mask).ellipse((0, 0, d - 1, d - 1), fill=255)
                # soft shadow
                sh = Image.new("RGBA", (d + 24, d + 24), (0, 0, 0, 0))
                ImageDraw.Draw(sh).ellipse((12, 16, d + 12, d + 16), fill=(22, 74, 54, 28))
                sh = sh.filter(ImageFilter.GaussianBlur(10))
                canvas.paste(sh, (cx - r - 12, cy - r - 8), sh)
                canvas.paste(tile, (cx - r, cy - r), mask)
    save_4x5_png(canvas, slug)
    print(f"Composited studio medley -> {slug}")

make_studio_medley("exotic-fusion", [
    "images/items/exo-kiwi.jpg",
    "images/items/exo-dragon.jpg",
    "images/cut-fruit/minimal-cut-pineapple/01-hero.webp",
])
make_studio_medley("tropical-delight", [
    "images/items/std-watermelon.jpg",
    "images/items/std-papaya.jpg",
    "images/items/std-banana.jpg",
])
make_studio_medley("addon-banana", ["images/items/std-banana.jpg"])
make_studio_medley("addon-papaya", ["images/items/std-papaya.jpg"])
make_studio_medley("addon-sweet-grapes", ["images/items/exo-grapes.jpg"])
make_studio_medley("corn-pea-garden-crunch", [
    "images/items/sal-broccoli.jpg",
    "images/items/sal-moong.jpg",
    "images/items/sal-chickpea.jpg",
])
make_studio_medley("seasonal-special-harvest-bowl", [
    "images/items/sal-rajma.jpg",
    "images/items/sal-kalachana.jpg",
    "images/items/sal-broccoli.jpg",
])

# 3. Clean bespoke editorial studio illustrations for remaining 9 items
def draw_bowl_base(draw: ImageDraw.ImageDraw, cx=400, cy=560, rx=220, ry=150, rim_color=(245, 240, 230)):
    draw.ellipse((cx - rx - 10, cy - ry + 26, cx + rx + 10, cy + ry + 36), fill=(230, 218, 198))
    draw.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=rim_color, outline=(210, 200, 185), width=4)
    draw.ellipse((cx - rx + 18, cy - ry + 16, cx + rx - 18, cy + ry - 16), fill=(238, 231, 218))

def make_bespoke_item(slug: str, draw_fn):
    im = Image.new("RGB", (W, H), CREAM)
    draw = ImageDraw.Draw(im)
    draw_fn(draw)
    save_4x5_png(im, slug)
    print(f"Rendered studio illustration -> {slug}")

def draw_eggs(d):
    draw_bowl_base(d)
    for (x, y) in [(320, 520), (470, 530), (395, 615)]:
        d.ellipse((x - 62, y - 48, x + 62, y + 48), fill=(255, 253, 248), outline=(225, 220, 210), width=2)
        d.ellipse((x - 30, y - 24, x + 30, y + 24), fill=(246, 178, 42))
    # 30g pickled onions accent
    for (x, y) in [(270, 590), (295, 615), (320, 600)]:
        d.arc((x - 24, y - 14, x + 24, y + 14), 0, 210, fill=(214, 58, 118), width=6)

def draw_oats(d):
    # Tall glass jar silhouette
    d.rounded_rectangle((250, 250, 550, 790), radius=48, fill=(248, 243, 233), outline=(215, 205, 190), width=4)
    d.rounded_rectangle((268, 360, 532, 770), radius=36, fill=(237, 224, 201))
    # Chia + seeds topping
    for i in range(45):
        px = 290 + (i * 37) % 210
        py = 365 + (i * 19) % 40
        d.ellipse((px, py, px + 6, py + 6), fill=(62, 58, 52))
    # Honey drizzle
    d.line([(300, 355), (360, 395), (430, 365), (495, 405)], fill=(226, 148, 32), width=10)

def draw_berries(d, color, highlight, count=18):
    draw_bowl_base(d, rx=180, ry=125)
    for i in range(count):
        px = 285 + (i * 47) % 230
        py = 485 + (i * 31) % 140
        r = 24 + (i % 3) * 4
        d.ellipse((px - r, py - r, px + r, py + r), fill=color)
        d.ellipse((px - r // 2, py - r // 2, px, py), fill=highlight)

def draw_chikoo(d):
    draw_bowl_base(d, rx=180, ry=125)
    for (x, y) in [(340, 520), (445, 515), (390, 595), (320, 585), (465, 590)]:
        d.pieslice((x - 52, y - 44, x + 52, y + 44), 20, 175, fill=(168, 108, 62), outline=(120, 74, 40), width=2)

def draw_almonds(d):
    draw_bowl_base(d, rx=175, ry=120)
    for i in range(14):
        px = 290 + (i * 43) % 215
        py = 495 + (i * 29) % 125
        d.ellipse((px - 22, py - 13, px + 22, py + 13), fill=(176, 112, 54), outline=(138, 82, 34), width=2)

def draw_cashews(d):
    draw_bowl_base(d, rx=175, ry=120)
    for i in range(12):
        px = 295 + (i * 47) % 205
        py = 495 + (i * 31) % 125
        d.arc((px - 24, py - 18, px + 24, py + 18), 20, 220, fill=(234, 198, 134), width=14)

def draw_dressing(d, base_col, accent_col):
    draw_bowl_base(d, rx=165, ry=115, rim_color=(252, 250, 245))
    d.ellipse((260, 465, 540, 655), fill=base_col)
    for i in range(10):
        px = 310 + (i * 39) % 180
        py = 510 + (i * 23) % 90
        d.ellipse((px, py, px + 10, py + 10), fill=accent_col)

make_bespoke_item("protein-eggs", draw_eggs)
make_bespoke_item("overnight-oats", draw_oats)
make_bespoke_item("addon-chikoo", draw_chikoo)
make_bespoke_item("addon-blueberries", lambda d: draw_berries(d, (54, 72, 132), (105, 128, 196), 20))
make_bespoke_item("addon-raisins", lambda d: draw_berries(d, (168, 114, 34), (218, 164, 68), 22))
make_bespoke_item("addon-roasted-almonds", draw_almonds)
make_bespoke_item("addon-roasted-cashews", draw_cashews)
make_bespoke_item("dressing-mint-yoghurt", lambda d: draw_dressing(d, (198, 232, 178), (46, 124, 68)))
make_bespoke_item("dressing-chilli-lemon-yoghurt", lambda d: draw_dressing(d, (248, 224, 198), (214, 64, 42)))

# 4. Verify SHA-256 uniqueness across all images/menu
hashes = {}
for root, _, files in os.walk(MENU_IMG_ROOT):
    for f in files:
        p = os.path.join(root, f)
        with open(p, "rb") as fp:
            h = hashlib.sha256(fp.read()).hexdigest()
        hashes.setdefault(h, []).append(os.path.relpath(p, ROOT))

dups = {h: paths for h, paths in hashes.items() if len(paths) > 1}
print(f"Total menu images: {sum(len(v) for v in hashes.values())}, Duplicate hashes: {len(dups)}")
if dups:
    raise SystemExit(f"Duplicate hashes found: {dups}")

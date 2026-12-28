from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
CANVAS = (1600, 900)
BACKGROUND = (245, 243, 243)


def make_mask(image: Image.Image) -> Image.Image:
    hsv = image.convert('HSV')
    _, saturation, value = hsv.split()
    # Safety-footwear sources are largely dark or coloured; this removes the
    # white/grey catalogue backdrops while preserving upper, sole and trim.
    return Image.frombytes('L', image.size, bytes(
        255 if (s > 28 or v < 205) else 0
        for s, v in zip(saturation.get_flattened_data(), value.get_flattened_data())
    )).filter(ImageFilter.GaussianBlur(0.55))


def normalize(source_path: Path, target_path: Path):
    source = Image.open(source_path).convert('RGB')
    mask = make_mask(source)
    bbox = mask.getbbox() or (0, 0, source.width, source.height)
    pad = max(8, round(min(source.size) * 0.015))
    bbox = (max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(source.width, bbox[2] + pad), min(source.height, bbox[3] + pad))
    shoe = source.crop(bbox)
    cutout = mask.crop(bbox)

    scale = min(1240 / shoe.width, 610 / shoe.height)
    size = (round(shoe.width * scale), round(shoe.height * scale))
    shoe = shoe.resize(size, Image.Resampling.LANCZOS)
    cutout = cutout.resize(size, Image.Resampling.LANCZOS)

    canvas = Image.new('RGB', CANVAS, BACKGROUND).convert('RGBA')
    left = (CANVAS[0] - size[0]) // 2
    top = (CANVAS[1] - size[1]) // 2 + 45

    shadow_alpha = Image.new('L', CANVAS, 0)
    shadow_draw = ImageDraw.Draw(shadow_alpha)
    shadow_draw.ellipse((left + round(size[0] * .08), top + round(size[1] * .72), left + round(size[0] * .92), top + round(size[1] * .95)), fill=78)
    shadow = Image.new('RGBA', CANVAS, (34, 38, 42, 0))
    shadow.putalpha(shadow_alpha.filter(ImageFilter.GaussianBlur(22)))
    canvas = Image.alpha_composite(canvas, shadow)
    canvas.alpha_composite(Image.composite(shoe.convert('RGBA'), Image.new('RGBA', size, (0, 0, 0, 0)), cutout), (left, top))

    target_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert('RGB').save(target_path, optimize=True)


def run_folder(source: Path, target: Path):
    for path in source.iterdir():
        if path.is_file() and path.suffix.lower() in {'.png', '.jpg', '.jpeg', '.webp'}:
            normalize(path, target / path.name)


run_folder(ROOT / 'src' / 'assets' / 'product-library', ROOT / 'src' / 'assets' / 'product-library-unified')

PRODUCT_FILES = (
    'n101-standardized.png', 'n8008-standardized.png', 'n638-standardized.png',
    'n636-standardized.png', 'n3036-standardized.png', 'n906-standardized.png',
    'n919-white.png', 'n719-reference.png', 'n019-reference.png',
    'n868-reference.png', 'n9210-reference.png', 'n9001-reference.png', 'n066-hero.png',
)
products_source = ROOT / 'src' / 'assets' / 'products'
products_target = ROOT / 'src' / 'assets' / 'products-unified'
for filename in PRODUCT_FILES:
    normalize(products_source / filename, products_target / filename)

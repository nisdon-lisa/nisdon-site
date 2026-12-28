from pathlib import Path

from PIL import Image, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
PRODUCTS = ROOT / 'src' / 'assets' / 'products'
MODELS = ('n101-studio', 'n8008-studio', 'n638-studio', 'n636-source', 'n3036-source', 'n906-source')
CANVAS = (1600, 900)
MAX_SHOE = (1250, 800)
MANUAL_BOUNDS = {
    # This black model uses a darker grey studio background, so its foreground mask includes the backdrop.
    'n3036-source': (120, 115, 1550, 900),
}


def foreground_mask(image: Image.Image):
    hsv = image.convert('HSV')
    _, saturation, value = hsv.split()
    # Product materials are either saturated or considerably darker than the neutral studio backdrop.
    saturation_values = saturation.get_flattened_data()
    value_values = value.get_flattened_data()
    return Image.frombytes('L', image.size, bytes(
        255 if (s > 28 or v < 198) else 0
        for s, v in zip(saturation_values, value_values)
    ))


def product_bounds(mask: Image.Image):
    mask = mask.filter(ImageFilter.MaxFilter(9))
    bounds = mask.getbbox()
    if not bounds:
        return (0, 0, image.width, image.height)
    left, top, right, bottom = bounds
    pad_x, pad_y = 24, 18
    return (max(0, left - pad_x), max(0, top - pad_y), min(image.width, right + pad_x), min(image.height, bottom + pad_y))


for model in MODELS:
    source = PRODUCTS / f'{model}.png'
    image = Image.open(source).convert('RGB')
    mask = foreground_mask(image)
    bounds = MANUAL_BOUNDS.get(model, product_bounds(mask))
    shoe = image.crop(bounds)
    shoe_mask = mask.crop(bounds).filter(ImageFilter.GaussianBlur(1.1))
    ratio = min(MAX_SHOE[0] / shoe.width, MAX_SHOE[1] / shoe.height)
    size = (round(shoe.width * ratio), round(shoe.height * ratio))
    scaled = shoe.resize(size, Image.Resampling.LANCZOS)
    scaled_mask = shoe_mask.resize(size, Image.Resampling.LANCZOS)
    canvas = Image.new('RGB', CANVAS, (255, 255, 255))
    left = (CANVAS[0] - scaled.width) // 2
    top = (CANVAS[1] - scaled.height) // 2 + 24
    canvas.paste(scaled, (left, top), scaled_mask)
    canvas.save(PRODUCTS / f'{model.split("-")[0]}-standardized.png', optimize=True)

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
PRODUCTS = ROOT / 'src' / 'assets' / 'products'
MODELS = ('n919', 'n719', 'n019', 'n868', 'n9210', 'n9001')
CANVAS = (1672, 941)
SOURCE_FILES = {
    'n919': 'n919-reference.png',
    'n719': 'n719-source.png',
    'n019': 'n019-source.png',
    'n868': 'n868-source.png',
    'n9210': 'n9210-source.png',
    'n9001': 'n9001-source.png',
}


def shoe_mask(image: Image.Image) -> Image.Image:
    hsv = image.convert('HSV')
    _, saturation, value = hsv.split()
    # The supplied source photos are on white; retain all material, stitching and dark outsole detail.
    raw = Image.frombytes('L', image.size, bytes(
        255 if (s > 35 or v < 210) else 0
        for s, v in zip(saturation.get_flattened_data(), value.get_flattened_data())
    ))
    # The shoe occupies the centre of every supplied catalogue shot. Keep that
    # connected object only, dropping isolated background specks from the source.
    ImageDraw.floodfill(raw, (image.width // 2, image.height // 2), 128, thresh=12)
    return raw.point(lambda value: 255 if value == 128 else 0).filter(ImageFilter.GaussianBlur(0.7))


def warm_background():
    image = Image.new('RGB', CANVAS)
    pixels = image.load()
    for y in range(CANVAS[1]):
        shade = round(255 - (y / (CANVAS[1] - 1)) * 7)
        for x in range(CANVAS[0]):
            pixels[x, y] = (shade, shade, max(0, shade - 1))
    return image


for model in MODELS:
    source = Image.open(PRODUCTS / SOURCE_FILES[model]).convert('RGB')
    mask = shoe_mask(source)
    bbox = mask.getbbox() or (0, 0, source.width, source.height)
    pad = 8
    bbox = (max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(source.width, bbox[2] + pad), min(source.height, bbox[3] + pad))
    shoe = source.crop(bbox)
    cutout = mask.crop(bbox)

    # Match the 706 reference: broad product footprint, complete outsole, generous clean margins.
    scale = min(1320 / shoe.width, 760 / shoe.height)
    size = (round(shoe.width * scale), round(shoe.height * scale))
    shoe = shoe.resize(size, Image.Resampling.LANCZOS)
    cutout = cutout.resize(size, Image.Resampling.LANCZOS)

    canvas = warm_background()
    left = (CANVAS[0] - size[0]) // 2
    top = (CANVAS[1] - size[1]) // 2 + 54

    # A single soft studio shadow reads cleaner than the hard halo included in
    # some catalogue exports, while keeping a believable contact point at sole level.
    shadow_alpha = Image.new('L', CANVAS, 0)
    shadow_draw = ImageDraw.Draw(shadow_alpha)
    shadow_draw.ellipse((
        left + round(size[0] * 0.07),
        top + round(size[1] * 0.73),
        left + round(size[0] * 0.93),
        top + round(size[1] * 0.94),
    ), fill=108)
    shadow = Image.new('RGBA', CANVAS, (35, 38, 40, 0))
    shadow.putalpha(shadow_alpha.filter(ImageFilter.GaussianBlur(19)))
    canvas = Image.alpha_composite(canvas.convert('RGBA'), shadow)
    canvas.alpha_composite(Image.composite(shoe.convert('RGBA'), Image.new('RGBA', size, (0, 0, 0, 0)), cutout), (left, top))
    output_name = 'n919-white.png' if model == 'n919' else f'{model}-reference.png'
    canvas.convert('RGB').save(PRODUCTS / output_name, quality=94, optimize=True)

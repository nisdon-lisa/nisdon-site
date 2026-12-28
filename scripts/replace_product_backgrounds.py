"""Replace only connected studio backdrops while preserving each product's framing."""

from __future__ import annotations

import argparse
import shutil
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter


ROOT = Path(__file__).resolve().parents[1]
# Sampled from the approved N-IMG-106 reference: a neutral, lightly blue-grey studio field.
BACKGROUND = (245, 246, 250)
IMAGE_TYPES = {'.png', '.jpg', '.jpeg', '.webp'}


def foreground_mask(source: Image.Image) -> Image.Image:
    """Remove only light pixels connected to an outer image edge.

    Flood-filling the source from its corners protects light soles, stitching and
    reflective panels that are enclosed by the shoe silhouette.
    """
    probe = source.convert('RGB').copy()
    marker = (255, 0, 255)
    width, height = probe.size
    for point in ((0, 0), (width - 1, 0), (0, height - 1), (width - 1, height - 1)):
        ImageDraw.floodfill(probe, point, marker, thresh=48)
    marked = ImageChops.difference(probe, Image.new('RGB', probe.size, marker))
    background = marked.point(lambda value: 255 if value == 0 else 0).convert('L')
    return ImageChops.invert(background).filter(ImageFilter.GaussianBlur(0.5))


def replace_background(path: Path, target: Path | None = None) -> None:
    source = Image.open(path).convert('RGB')
    mask = foreground_mask(source)
    canvas = Image.new('RGBA', source.size, (*BACKGROUND, 255))
    product = source.convert('RGBA')
    product.putalpha(mask)
    canvas.alpha_composite(product)
    target = target or path
    temporary = target.with_suffix('.background-replacing.tmp.png')
    canvas.convert('RGB').save(temporary, optimize=True)
    temporary.replace(target)


def files_in(folder: Path) -> list[Path]:
    return [path for path in folder.iterdir() if path.is_file() and path.suffix.lower() in IMAGE_TYPES and '.background-replacing.tmp.' not in path.name and '-background-unified' not in path.stem]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument('--apply', action='store_true', help='Write replacements; otherwise report the scope only.')
    parser.add_argument('--offset', type=int, default=0, help='Zero-based start for a bounded processing run.')
    parser.add_argument('--limit', type=int, default=0, help='Maximum files to process; zero means all.')
    parser.add_argument('--sidecar', action='store_true', help='Write a sibling -background-unified image instead of replacing the source.')
    parser.add_argument('--names', nargs='*', default=[], help='Optional exact source filenames to process.')
    args = parser.parse_args()
    folders = (
        (ROOT / 'src' / 'assets' / 'product-library-unified', 'product-library-unified-backup-before-background-replacement'),
        (ROOT / 'src' / 'assets' / 'products-unified', 'products-unified-backup-before-background-replacement'),
    )
    records: list[tuple[Path, str]] = []
    for folder, backup_name in folders:
        records.extend((path, backup_name) for path in files_in(folder))
    if args.names:
        records = [record for record in records if record[0].name in args.names]
    selected = records[args.offset:] if args.limit == 0 else records[args.offset:args.offset + args.limit]
    if args.apply:
        backed_up: set[str] = set()
        for path, backup_name in selected:
            if backup_name not in backed_up:
                backup = path.parent.parent / backup_name
                if not backup.exists():
                    shutil.copytree(path.parent, backup)
                backed_up.add(backup_name)
            target = path.with_name(f'{path.stem}-background-unified{path.suffix}') if args.sidecar else None
            replace_background(path, target)
    print(f'Product images found: {len(records)}; backgrounds replaced: {len(selected) if args.apply else 0}.')


if __name__ == '__main__':
    main()

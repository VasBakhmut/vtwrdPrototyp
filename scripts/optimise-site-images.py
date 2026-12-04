"""Create WebP delivery copies of PNG assets, without changing dimensions or composition.
Original files remain untouched. Run from any directory with Pillow installed.
"""
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1] / 'public' / 'images'
before = after = count = 0
for source in sorted(root.rglob('*.png')):
    target = source.with_suffix('.webp')
    if not target.exists() or target.stat().st_mtime < source.stat().st_mtime:
        with Image.open(source) as image:
            image.save(target, 'WEBP', quality=86, method=6)
    before += source.stat().st_size
    after += target.stat().st_size
    count += 1
print(f'{count} assets: {before:,} bytes PNG -> {after:,} bytes WebP ({(1-after/before)*100:.1f}% smaller)')
